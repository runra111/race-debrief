/* Race Debrief — Forge backend.
   - resolver: storage for the Confluence macro (Forge KVS), weather and place lookup (Open-Meteo)
   - Rovo actions: the "Race Engineer" agent lists sessions, compares laps and files Jira tasks */
import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';
import { kvs, WhereConditions } from '@forge/kvs';
import * as T from './shared/telemetry.js';

const META = 'meta:', LAP = 'lap:';
const MAX_LAPS = 60;
const lapKey = (id, n) => `${LAP}${id}:${n}`;
const uid = () => 's-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* ---------------- storage ---------------- */
async function listMeta() {
  const out = []; let cursor;
  do {
    let q = kvs.query().where('key', WhereConditions.beginsWith(META)).limit(100);
    if (cursor) q = q.cursor(cursor);
    const r = await q.getMany();
    out.push(...r.results.map(x => x.value)); cursor = r.nextCursor;
  } while (cursor);
  return out.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
}
async function getSession(id) {
  const meta = await kvs.get(META + id); if (!meta) return null;
  const laps = (await Promise.all((meta.laps || []).map(l => kvs.get(lapKey(id, l.n))))).filter(Boolean);
  return { meta, laps };
}
async function saveSession({ meta, laps }) {
  if (!Array.isArray(laps) || !laps.length) throw new Error('No laps to save.');
  if (laps.length > MAX_LAPS) throw new Error(`At most ${MAX_LAPS} laps per session — split the file.`);
  const id = meta.id || uid();
  for (const l of laps) await kvs.set(lapKey(id, l.n), T.fitLap(l));          // stays under the 240 KiB value limit
  const m = { ...meta, id, laps: laps.map(l => ({ n: l.n, T: l.T })), gap: laps.some(l => l.gap), created: meta.created || new Date().toISOString() };
  await kvs.set(META + id, m);
  return m;
}
async function deleteSession(id) {
  const meta = await kvs.get(META + id); if (!meta) return false;
  for (const l of meta.laps || []) await kvs.delete(lapKey(id, l.n));
  await kvs.delete(META + id); return true;
}

/* ---------------- weather ---------------- */
async function weather({ lat, lon, date }) {
  if (lat == null || lon == null || !date) throw new Error('Location and date are required.');
  const r = await api.fetch(T.weatherUrl(lat, lon, date));
  if (!r.ok) throw new Error('Weather service error ' + r.status);
  return T.pickWeather(await r.json(), date);
}
async function geocode({ q }) {
  const r = await api.fetch(T.geocodeUrl(String(q || '').slice(0, 80)));
  if (!r.ok) throw new Error('Place search error ' + r.status);
  const j = await r.json();
  return (j.results || []).map(p => ({ name: p.name, region: [p.admin1, p.country].filter(Boolean).join(', '), lat: p.latitude, lon: p.longitude }));
}

/* findings tracked for "did the fix work": keep only the known fields */
function cleanFindings(list) {
  if (!Array.isArray(list)) return [];
  return list.slice(0, 50).map(f => ({
    key: String(f.key || '').slice(0, 40), corner: +f.corner || 0, loss: +f.loss || 0, refId: String(f.refId || '').slice(0, 60),
    refLap: +f.refLap || null, lap: +f.lap || null, created: String(f.created || '').slice(0, 25),
  })).filter(f => f.corner && f.refId);
}

/* ---------------- resolver for the Custom UI ---------------- */
const resolver = new Resolver();
resolver.define('listSessions', () => listMeta());
resolver.define('getSession', ({ payload }) => getSession(payload.id));
resolver.define('saveSession', ({ payload }) => saveSession(payload));
resolver.define('updateMeta', async ({ payload }) => {
  const { id, patch } = payload, cur = await kvs.get(META + id);
  if (!cur) throw new Error('Session not found.');
  const { laps, gap, created, ...safe } = patch || {};
  if ('findings' in safe) safe.findings = cleanFindings(safe.findings);
  const next = { ...cur, ...safe, id };
  await kvs.set(META + id, next); return next;
});
resolver.define('deleteSession', ({ payload }) => deleteSession(payload.id));
resolver.define('loadDemo', async () => { for (const s of T.demoSessions()) await saveSession(s); return true; });
resolver.define('weather', ({ payload }) => weather(payload));
resolver.define('geocode', ({ payload }) => geocode(payload));
export const handler = resolver.getDefinitions();

/* ---------------- Rovo actions ---------------- */
async function findSession(q) {
  const all = await listMeta(), s = String(q || '').toLowerCase().trim();
  if (!s) return null;
  return all.find(m => m.id === q) || all.find(m => m.name.toLowerCase() === s)
    || all.find(m => m.name.toLowerCase().includes(s)) || all.find(m => s.split(/\s+/).every(w => m.name.toLowerCase().includes(w)))
    || all.find(m => (m.driver || '').toLowerCase() === s) || null;
}
async function analysed(meta) {
  const s = await getSession(meta.id), an = s.laps.map(T.analyzeLap);
  return { meta: s.meta, an, stats: T.sessionStats(an) };
}
const pickLap = (S, n) => { const k = parseInt(n, 10); return S.an.find(a => a.n === k) || S.an.find(a => a.n === S.stats.best) || S.an[0]; };
const describe = m => {
  const c = m.conditions || {}, w = c.weather || {}, bits = [];
  if (w.temp != null) bits.push(`air ${Math.round(w.temp)} °C`);
  if (c.trackTemp != null) bits.push(`track ${Math.round(c.trackTemp)} °C`);
  if (c.surface) bits.push(c.surface);
  if ((w.precip || 0) > 0.1) bits.push(`rain ${w.precip} mm/h`);
  if (c.tyre) bits.push(`tyres: ${c.tyre}`);
  if (c.setup) bits.push(`setup: ${c.setup}`);
  return bits.join(', ');
};

export async function listSessionsAction() {
  const all = await listMeta();
  if (!all.length) return 'No telemetry sessions are stored yet. Add the Race Debrief macro to a Confluence page and import a CSV (or load the demo sessions).';
  return all.map(m => {
    const best = Math.min(...(m.laps || []).map(l => l.T));
    return `- "${m.name}" (id ${m.id}) — driver ${m.driver || '?'}, ${m.track || 'unknown track'}, ${m.date || 'no date'}; ${m.laps.length} laps, best ${T.fmtLap(best)}` +
      (describe(m) ? `; ${describe(m)}` : '') + (m.issue ? `; linked issue ${m.issue}` : '') + (m.notes ? `; notes: ${m.notes}` : '') + (m.demo ? ' [demo data]' : '');
  }).join('\n');
}

export async function compareLapsAction(payload) {
  const ma = await findSession(payload.sessionA), mb = await findSession(payload.sessionB);
  if (!ma || !mb) return `Could not find ${!ma ? `session A "${payload.sessionA}"` : ''}${!ma && !mb ? ' and ' : ''}${!mb ? `session B "${payload.sessionB}"` : ''}. Use list-sessions to see the names.`;
  const SA = await analysed(ma), SB = await analysed(mb), A = pickLap(SA, payload.lapA), B = pickLap(SB, payload.lapB);
  if (SA.meta.track && SB.meta.track && SA.meta.track !== SB.meta.track) return `These sessions are on different tracks (${SA.meta.track} vs ${SB.meta.track}); a lap comparison would not be meaningful.`;
  const c = T.compareLaps(A, B);
  return T.debriefText(SA.meta, A, SB.meta, B, c) + (SB.meta.notes ? `\n\nB's notes: ${SB.meta.notes}` : '') + (SA.meta.notes ? `\nA's notes: ${SA.meta.notes}` : '');
}

export async function sessionSummaryAction(payload) {
  const m = await findSession(payload.session);
  if (!m) return `Could not find session "${payload.session}". Use list-sessions to see the names.`;
  const S = await analysed(m), st = S.stats, best = S.an.find(a => a.n === st.best);
  const lines = [`${m.name} — ${m.driver || 'unknown driver'}, ${m.track || 'unknown track'}, ${m.date || ''}`];
  if (describe(m)) lines.push('Conditions: ' + describe(m));
  lines.push(`Laps: ${S.an.map(a => `${a.n}: ${T.fmtLap(a.T)}${st.valid.includes(a.n) ? '' : ' (out/in lap)'}${a.traffic > 0.05 ? ` (traffic ${Math.round(a.traffic * 100)}%)` : ''}`).join(', ')}`);
  lines.push(`Best lap ${st.best} — ${T.fmtLap(st.bestT)}; theoretical best from 20 mini-sectors ${T.fmtLap(st.theoretical?.T)} (${(st.bestT - (st.theoretical?.T || st.bestT)).toFixed(3)} s left on the table); consistency ±${(st.sd || 0).toFixed(3)} s over ${st.valid.length} valid laps.`);
  if (best) lines.push(`Best lap: top speed ${Math.round(best.top)} km/h, peak braking ${(-best.gmin).toFixed(2)} g, ${best.corners.length} braking zones.`);
  if (m.issue) lines.push('Linked Jira issue: ' + m.issue);
  if (m.notes) lines.push('Notes: ' + m.notes);
  return lines.join('\n');
}

export async function createJiraTaskAction(payload) {
  const { projectKey, summary, description } = payload;
  if (!projectKey || !summary) return 'A project key and a summary are needed to create the task.';
  const tr = await api.asUser().requestJira(route`/rest/api/3/issue/createmeta/${projectKey}/issuetypes`);
  const tj = tr.ok ? await tr.json() : {};
  const type = T.pickIssueType(tj.issueTypes || tj.values || []);
  if (!type) return `Could not find an issue type in project ${projectKey}. Check the key and your permissions.`;
  const body = {
    fields: {
      project: { key: projectKey }, summary: String(summary).slice(0, 250), issuetype: { id: type.id }, labels: ['race-debrief'],
      description: { type: 'doc', version: 1, content: String(description || '').split('\n').map(l => (l ? { type: 'paragraph', content: [{ type: 'text', text: l }] } : { type: 'paragraph', content: [] })) },
    },
  };
  const r = await api.asUser().requestJira(route`/rest/api/3/issue`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json();
  if (!r.ok) return 'Jira refused the task: ' + ((j.errorMessages || []).concat(Object.values(j.errors || {})).join(' ') || r.status);
  return `Created ${j.key}: ${summary}` + await trackFinding(payload, j.key);
}

/* link a task the agent created to fix tracking, when it says which comparison and corner it is about */
async function trackFinding({ sessionA, sessionB, lapA, lapB, corner }, key) {
  const n = parseInt(String(corner || '').replace(/^\s*t/i, ''), 10);
  if (!sessionA || !sessionB || !n) return '. Not added to fix tracking (give sessionA, sessionB and corner to track it).';
  const ma = await findSession(sessionA), mb = await findSession(sessionB);
  if (!ma || !mb || ma.id === mb.id) return '. Not added to fix tracking: the sessions were not found.';
  const SA = await analysed(ma), SB = await analysed(mb), A = pickLap(SA, lapA), B = pickLap(SB, lapB);
  const c = T.compareLaps(A, B).corners.find(x => x.n === n);
  if (!c) return `. Not added to fix tracking: there is no corner T${n}.`;
  const cur = await kvs.get(META + mb.id), old = cur.findings || [];
  const i = old.findIndex(x => !x.key && x.corner === n && x.refId === ma.id);
  const f = { key, corner: n, loss: Math.round(c.loss * 1000) / 1000, refId: ma.id, refLap: A.n, lap: B.n, created: new Date().toISOString().slice(0, 16) };
  await kvs.set(META + mb.id, { ...cur, findings: cleanFindings(i < 0 ? [...old, f] : old.map((x, k) => (k === i ? { ...x, key } : x))) });
  return `. Added to fix tracking: T${n} in "${mb.name}" vs "${ma.name}" (${T.fmtDelta(c.loss)} s); it is re-checked after ${mb.driver || 'the driver'}'s next session on this track.`;
}

/* Rovo: did the actions on tracked findings work? Loads only the sessions involved. */
export async function checkFixesAction() {
  const all = await listMeta(), withF = all.filter(m => (m.findings || []).length);
  if (!withF.length) return 'No findings are tracked yet. Create a Jira task from a finding in the Race Debrief macro; after the same driver\'s next session on that track it is re-checked automatically.';
  const need = new Set();
  for (const m of withF) {
    need.add(m.id); for (const f of m.findings) need.add(f.refId);
    for (const o of all) if (o.driver === m.driver && o.track === m.track && (o.date || '') > (m.date || '')) need.add(o.id);
  }
  const list = [];
  for (const id of need) { const meta = all.find(m => m.id === id); if (meta) list.push(await analysed(meta)); }
  const fx = T.fixChecks(list);
  return 'Tracked findings (corner time vs the reference before and after the change):\n' + fx.map(f => '- ' + T.fixText(f)).join('\n') +
    '\n\nVerdicts: fixed = within 0.05 s of the reference now; improved / worse = changed by more than 0.05 s against the session where it was found. Conditions that changed are listed because they may explain part of the difference.';
}
