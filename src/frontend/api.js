/* Data adapter. Inside Atlassian it talks to the Forge backend through @forge/bridge;
   opened as a plain web page it keeps everything in localStorage, so the UI can be
   previewed and demoed without a Forge site. */
// @forge/bridge throws on import outside Atlassian, so it is loaded only inside Forge.
let B = null;
const bridge = async () => B || (B = await import('@forge/bridge'));
const invoke = async (k, p) => (await bridge()).invoke(k, p);
const requestJira = async (u, o) => (await bridge()).requestJira(u, o);
import { demoSessions, weatherUrl, pickWeather, geocodeUrl, fitLap } from '../shared/telemetry.js';

export const inForge = typeof window !== 'undefined' && !!window.__bridge;

const LS = 'race-debrief:v1';
const load = () => { try { return JSON.parse(localStorage.getItem(LS)) || { meta: {}, laps: {} }; } catch { return { meta: {}, laps: {} }; } };
const save = db => { try { localStorage.setItem(LS, JSON.stringify(db)); } catch (e) { throw new Error('Browser storage is full — delete a session first.'); } };
const uid = () => 's-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const lapIndex = laps => laps.map(l => ({ n: l.n, T: l.T }));

const local = {
  async listSessions() { return Object.values(load().meta).sort((a, b) => (b.date || '').localeCompare(a.date || '')); },
  async getSession(id) { const db = load(); return db.meta[id] ? { meta: db.meta[id], laps: db.laps[id] || [] } : null; },
  async saveSession({ meta, laps }) {
    const db = load(), id = meta.id || uid();
    db.meta[id] = { ...meta, id, laps: lapIndex(laps), gap: laps.some(l => l.gap), created: meta.created || new Date().toISOString() };
    db.laps[id] = laps.map(l => fitLap(l, 120000)); save(db); return db.meta[id];
  },
  async updateMeta(id, patch) { const db = load(); if (!db.meta[id]) throw new Error('Session not found'); db.meta[id] = { ...db.meta[id], ...patch, id }; save(db); return db.meta[id]; },
  async deleteSession(id) { const db = load(); delete db.meta[id]; delete db.laps[id]; save(db); return true; },
  async loadDemo() { for (const s of demoSessions()) await local.saveSession(s); return true; },
  async weather({ lat, lon, date }) { const r = await fetch(weatherUrl(lat, lon, date)); if (!r.ok) throw new Error('Weather service error ' + r.status); return pickWeather(await r.json(), date); },
  async geocode({ q }) { const r = await fetch(geocodeUrl(q)); const j = await r.json(); return (j.results || []).map(p => ({ name: p.name, region: [p.admin1, p.country].filter(Boolean).join(', '), lat: p.latitude, lon: p.longitude })); },
};

const forge = {
  listSessions: () => invoke('listSessions'),
  getSession: id => invoke('getSession', { id }),
  saveSession: s => invoke('saveSession', s),
  updateMeta: (id, patch) => invoke('updateMeta', { id, patch }),
  deleteSession: id => invoke('deleteSession', { id }),
  loadDemo: () => invoke('loadDemo'),
  weather: p => invoke('weather', p),
  geocode: p => invoke('geocode', p),
};

export const api = inForge ? forge : local;

/* ---------- Jira (runs as the signed-in user inside Atlassian) ---------- */
export async function jiraProjects() {
  if (!inForge) return [{ key: 'RACE', name: 'Race Engineering (preview)' }];
  const r = await requestJira('/rest/api/3/project/search?maxResults=50&orderBy=name');
  if (!r.ok) throw new Error('Could not load Jira projects (' + r.status + ')');
  return ((await r.json()).values || []).map(p => ({ key: p.key, name: p.name }));
}

const adf = lines => ({
  type: 'doc', version: 1,
  content: lines.map(l => (l.startsWith('- ')
    ? { type: 'bulletList', content: [{ type: 'listItem', content: [{ type: 'paragraph', content: [{ type: 'text', text: l.slice(2) }] }] }] }
    : l ? { type: 'paragraph', content: [{ type: 'text', text: l }] } : { type: 'paragraph', content: [] })),
});

export async function createJiraIssue({ projectKey, summary, lines }) {
  if (!inForge) return { key: projectKey + '-?', preview: true };
  const tr = await requestJira(`/rest/api/3/issue/createmeta/${encodeURIComponent(projectKey)}/issuetypes`);
  const tj = tr.ok ? await tr.json() : {};
  const types = (tj.issueTypes || tj.values || []).filter(t => !t.subtask);
  const type = types.find(t => /^task$/i.test(t.name)) || types[0];
  if (!type) throw new Error('No issue type available in ' + projectKey);
  const r = await requestJira('/rest/api/3/issue', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ fields: { project: { key: projectKey }, summary, issuetype: { id: type.id }, labels: ['race-debrief'], description: adf(lines) } }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error((j.errorMessages || []).concat(Object.values(j.errors || {})).join(' ') || 'Jira error ' + r.status);
  return { key: j.key };
}

/* ---------- Jira status for tracked findings ---------- */
export async function jiraStatuses(keys) {
  if (!inForge || !keys.length) return {};
  const out = {};
  await Promise.all(keys.map(async k => {
    try { const r = await requestJira(`/rest/api/3/issue/${encodeURIComponent(k)}?fields=status`); if (r.ok) { const j = await r.json(); out[k] = { name: j.fields.status.name, cat: j.fields.status.statusCategory?.key }; } } catch { /* issue may be gone */ }
  }));
  return out;
}

/* ---------- Confluence: publish the debrief as a child page of the current page ---------- */
export async function publishPage({ title, storage }) {
  if (!inForge) return { preview: true };
  const b = await bridge(), c = await b.view.getContext(), pageId = c.extension?.content?.id;
  if (!pageId) throw new Error('Open the macro on a saved Confluence page to publish.');
  const pr = await b.requestConfluence(`/wiki/api/v2/pages/${pageId}`);
  if (!pr.ok) throw new Error('Could not read this page (' + pr.status + ')');
  const page = await pr.json();
  const r = await b.requestConfluence('/wiki/api/v2/pages', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ spaceId: page.spaceId, status: 'current', title, parentId: pageId, body: { representation: 'storage', value: storage } }),
  });
  const j = await r.json();
  if (!r.ok) throw new Error((j.errors || []).map(e => e.title || e.detail).join(' ') || 'Confluence error ' + r.status);
  return { id: j.id, url: (c.siteUrl || '') + '/wiki' + (j._links?.webui || '') };
}
export async function openUrl(url) { if (inForge) (await bridge()).router.open(url); else window.open(url, '_blank', 'noopener'); }

export async function pageLink() {
  if (!inForge) return '';
  try { const c = await (await bridge()).view.getContext(); const id = c.extension?.content?.id; return id && c.siteUrl ? `${c.siteUrl}/wiki/pages/viewpage.action?pageId=${id}` : ''; } catch { return ''; }
}
export async function openIssue(key) { if (inForge) (await bridge()).router.open('/browse/' + key); }
