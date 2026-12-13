import * as T from '../shared/telemetry.js';
import { api, inForge, jiraProjects, createJiraIssue, jiraStatuses, publishPage, openUrl, pageLink, openIssue } from './api.js';

/* ---------------- state ---------------- */
const st = { sessions: [], cache: {}, ref: null, cmp: null, view: null, hoverS: null, statuses: {} };
const $ = s => document.querySelector(s);
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const r0 = x => (x == null || !isFinite(x) ? '—' : String(Math.round(x)));
const localNow = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16); };
const fmtDate = d => (d ? new Date(d).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—');
const TOUR_KEY = 'race-debrief:tour-done';
const PROJ_KEY = 'race-debrief:jira-project'; // last Jira project picked for a task

function toast(msg, bad) { const t = $('#toast'); t.textContent = msg; t.className = 'show' + (bad ? ' bad' : ''); clearTimeout(toast.h); toast.h = setTimeout(() => (t.className = ''), 3800); }
async function guard(fn) { try { return await fn(); } catch (e) { console.error(e); toast(e.message || String(e), true); } }

/* ---------------- data ---------------- */
async function session(id) {
  if (!st.cache[id]) {
    const s = await api.getSession(id); if (!s) return null;
    const an = s.laps.map(T.analyzeLap);
    st.cache[id] = { meta: s.meta, laps: s.laps, an, stats: T.sessionStats(an) };
  }
  return st.cache[id];
}
const lapOf = (s, n) => s.an.find(a => a.n === n) || s.an[0];

async function refresh() {
  st.sessions = await api.listSessions();
  const ids = st.sessions.map(m => m.id);
  for (const k of Object.keys(st.cache)) if (!ids.includes(k)) delete st.cache[k];
  for (const m of st.sessions) if (st.cache[m.id]) st.cache[m.id].meta = m;
  if (!st.sessions.length) { st.ref = st.cmp = null; return render(); }
  await Promise.all(ids.map(session));
  const pick = (cur, id0) => {
    const id = cur && ids.includes(cur.id) ? cur.id : id0, s = st.cache[id];
    return { id, lap: cur && cur.id === id && s.an.some(a => a.n === cur.lap) ? cur.lap : s.stats.best ?? s.an[0].n };
  };
  const order = [...st.sessions].sort((a, b) => (a.date || '').localeCompare(b.date || '')).map(m => m.id);
  st.ref = pick(st.ref, order[0]); st.cmp = pick(st.cmp, order[1] ?? order[0]);
  const keys = [...new Set(st.sessions.flatMap(m => (m.findings || []).map(f => f.key)).filter(Boolean))];
  st.statuses = await jiraStatuses(keys).catch(() => ({}));
  render();
  let seen = false; try { seen = !!localStorage.getItem(TOUR_KEY); } catch { /* storage blocked */ }
  if (!seen && !refresh.tourShown) { refresh.tourShown = true; setTimeout(() => tour(0), 400); }
}

/* ---------------- shell ---------------- */
function shell() {
  document.body.innerHTML = `
  <header class="bar">
    <div class="brand"><span class="logo" aria-hidden="true"><i></i><i></i><i></i></span><div><b>Race Debrief</b><small>Lap telemetry → team decisions</small></div></div>
    <div class="acts"><button class="pri" data-act="import">Import CSV</button><button data-act="demo">Load demo sessions</button><button data-act="tour" aria-label="Guided tour" title="Guided tour">?</button></div>
  </header>
  ${inForge ? '' : '<p class="note">Standalone preview. Data stays in this browser. Inside Confluence the same app stores sessions for the whole team, creates real Jira issues and pages, and answers questions through a Rovo agent.</p>'}
  <main>
    <section id="sessions"></section>
    <section id="fixes"></section>
    <section id="compare"></section>
    <section id="results"></section>
  </main>
  <dialog id="dlg"></dialog><div id="toast" role="status"></div><div id="tour" hidden></div>`;
  document.body.addEventListener('click', onClick);
  document.body.addEventListener('change', onChange);
}
function render() { renderSessions(); renderFixes(); renderCompare(); renderResults(); }

/* ---------------- sessions ---------------- */
function chips(m) {
  const c = m.conditions || {}, w = c.weather || {}, out = [];
  if (w.temp != null) out.push(`Air ${r0(w.temp)} °C`);
  if (c.trackTemp != null && c.trackTemp !== '') out.push(`Track ${r0(c.trackTemp)} °C`);
  if (c.surface) out.push(c.surface[0].toUpperCase() + c.surface.slice(1));
  if ((w.precip || 0) > 0.1) out.push(`Rain ${(+w.precip).toFixed(1)} mm/h`);
  if (c.tyre) out.push(c.tyre);
  return out.map(x => `<span class="chip">${esc(x)}</span>`).join('') + (m.issue ? `<span class="chip iss" title="Change applied in this session">${esc(m.issue)}</span>` : '');
}
function channels(id) {
  const s = st.cache[id]; if (!s) return '';
  const l = s.laps[0] || {}, out = [];
  if (l.gap) out.push('gap'); if (l.thr) out.push('throttle'); if (l.brk) out.push('brake'); if (l.lat) out.push('GPS');
  return out.length ? `<small class="chan">+ ${out.join(' · ')}</small>` : '';
}
function renderSessions() {
  const el = $('#sessions');
  if (!st.sessions.length) {
    el.innerHTML = `<div class="empty"><h2>No sessions yet</h2>
      <ol class="how"><li><b>Load the demo</b> to see a full debrief of three simulated sessions.</li><li><b>Import a CSV</b> from your data logger, lap-timer app or sim — only time and speed are required.</li><li><b>Compare laps</b>, turn findings into Jira tasks and let Race Debrief check whether the fix worked.</li></ol>
      <div class="acts"><button class="pri" data-act="demo">Load demo sessions</button><button data-act="import">Import CSV</button><button data-act="template">Download CSV template</button></div></div>`;
    return;
  }
  el.innerHTML = `<div class="card" id="libcard"><div class="chead"><h3>Session library</h3><span class="muted">${st.sessions.length} session${st.sessions.length === 1 ? '' : 's'}</span></div>
    <div class="scroll"><table class="lib"><thead><tr><th>Session</th><th>Track · date</th><th>Conditions</th><th class="num">Laps</th><th class="num">Best</th><th></th></tr></thead><tbody>
    ${st.sessions.map(m => {
      const s = st.cache[m.id], best = s ? s.stats.bestT : Math.min(...(m.laps || []).map(l => l.T));
      const roles = (st.ref?.id === m.id ? '<span class="role a">A</span>' : '') + (st.cmp?.id === m.id ? '<span class="role b">B</span>' : '');
      return `<tr><td>${roles}<b>${esc(m.name)}</b><small>${esc(m.driver || '')}${m.demo ? ' · demo data' : ''}</small>${channels(m.id)}</td>
        <td>${esc(m.track || '—')}<small>${fmtDate(m.date)}</small></td><td><div class="chips">${chips(m)}</div></td>
        <td class="num">${(m.laps || []).length}</td><td class="num mono">${T.fmtLap(best)}</td>
        <td class="r nowrap"><button data-act="edit" data-id="${m.id}">Edit</button> <button class="ghost" data-act="del" data-id="${m.id}" aria-label="Delete ${esc(m.name)}">Delete</button></td></tr>`;
    }).join('')}</tbody></table></div></div>`;
}

/* ---------------- fix tracking ---------------- */
let FIXES = [];
function renderFixes() {
  const el = $('#fixes'); if (!st.sessions.length) { el.innerHTML = ''; FIXES = []; return; }
  FIXES = T.fixChecks(Object.values(st.cache));
  const badge = v => `<span class="verdict v-${v.replace(/\s/g, '-')}">${esc(v)}</span>`;
  const status = k => { const s = st.statuses[k]; return s ? `<span class="jst ${s.cat === 'done' ? 'done' : ''}">${esc(s.name)}</span>` : ''; };
  el.innerHTML = `<div class="card" id="fixcard"><div class="chead"><h3>Fix tracking</h3><span class="muted">Did the action on a finding actually help?</span></div>
    ${FIXES.length ? `<div class="scroll"><table class="fixes"><thead><tr><th>Issue</th><th>Corner</th><th>Found in</th><th class="num">Then vs ref</th><th>Checked in</th><th class="num">Now vs ref</th><th class="num">Change</th><th>Verdict</th></tr></thead><tbody>
      ${FIXES.map(f => `<tr><td>${f.key ? `<span class="chip iss">${esc(f.key)}</span> ${status(f.key)}` : (f.ref ? `<button data-act="jira-fix" data-sid="${esc(f.found.id)}" data-lap="${f.lap || ''}" data-ref="${esc(f.ref.id)}" data-rlap="${f.refLap || ''}" data-c="${f.corner}">Create Jira task</button>` : '<span class="muted">no issue</span>')}</td><td><b>T${f.corner}</b></td><td>${esc(f.found.name)}<small>vs ${esc(f.ref ? f.ref.name : '—')}</small></td>
        <td class="num mono loss">${T.fmtDelta(f.loss)}</td><td>${f.after ? esc(f.after.name) : '<span class="muted">no newer session yet</span>'}</td>
        <td class="num mono">${f.nowRef == null ? '—' : T.fmtDelta(f.nowRef)}</td><td class="num mono ${f.vsBefore < 0 ? 'gain' : f.vsBefore > 0 ? 'loss' : ''}">${f.vsBefore == null ? '—' : T.fmtDelta(f.vsBefore)}</td><td>${badge(f.verdict)}</td></tr>
        ${f.ctx.length ? `<tr class="sub"><td colspan="8">Conditions also changed: ${esc(f.ctx.map(T.fixCtx).join(' · '))} — so part of the change may come from them.</td></tr>` : ''}`).join('')}
      </tbody></table></div>` : '<p class="muted">Create a Jira task from a finding below. After the same driver\'s next session on this track, Race Debrief checks that corner again and tells you whether the fix worked.</p>'}</div>`;
}

/* ---------------- compare bar ---------------- */
function lapOptions(s, cur) {
  return s.an.map(a => {
    const valid = s.stats.valid.includes(a.n), best = s.stats.best === a.n;
    return `<option value="${a.n}" ${a.n === cur ? 'selected' : ''}>Lap ${a.n} — ${T.fmtLap(a.T)}${best ? ' · best' : ''}${valid ? '' : ' · out/in lap'}${a.traffic > 0.05 ? ' · traffic' : ''}</option>`;
  }).join('');
}
function renderCompare() {
  const el = $('#compare'); if (!st.ref) { el.innerHTML = ''; return; }
  const A = st.cache[st.ref.id], B = st.cache[st.cmp.id];
  const sel = (role, cur) => `<select data-pick="${role}-id" aria-label="${role === 'ref' ? 'Reference' : 'Compared'} session">${st.sessions.map(m => `<option value="${m.id}" ${m.id === cur ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select>`;
  el.innerHTML = `<div class="cmpbar">
    <div class="pick a"><span class="tag">A · reference</span>${sel('ref', st.ref.id)}<select data-pick="ref-lap" aria-label="Reference lap">${lapOptions(A, st.ref.lap)}</select></div>
    <button class="swap" data-act="swap" aria-label="Swap A and B" title="Swap A and B">⇄</button>
    <div class="pick b"><span class="tag">B · compare</span>${sel('cmp', st.cmp.id)}<select data-pick="cmp-lap" aria-label="Compared lap">${lapOptions(B, st.cmp.lap)}</select></div>
  </div>`;
}

/* ---------------- results ---------------- */
let CMP = null;
function contextList(SA, SB, A, B) {
  const ctx = T.contextNotes(SA.meta, SB.meta);
  if (B.traffic > 0.05) ctx.push(`B spent ${r0(B.traffic * 100)}% of this lap within ${T.TRAFFIC_GAP_S} s of a car ahead (dirty air)`);
  if (A.traffic > 0.05) ctx.push(`A spent ${r0(A.traffic * 100)}% of this lap within ${T.TRAFFIC_GAP_S} s of a car ahead (dirty air)`);
  return ctx;
}
function gainWhy(g) {
  const w = [];
  if (g.brakeDiff != null && g.brakeDiff > 6) w.push(`brakes ${r0(g.brakeDiff)} m later`);
  if (g.apexDiff != null && g.apexDiff > 2) w.push(`${r0(g.apexDiff)} km/h faster at the apex`);
  if (g.thrA != null && g.thrB != null && g.thrA - g.thrB > 15) w.push(`full throttle ${r0(g.thrA - g.thrB)} m earlier`);
  else if (g.lossExit < -0.03 && g.lossExit < g.lossEntry) w.push('better exit');
  return w.length ? ' · ' + w.join(', ') : '';
}
function renderResults() {
  const el = $('#results'); if (!st.ref) { el.innerHTML = ''; CMP = null; return; }
  const SA = st.cache[st.ref.id], SB = st.cache[st.cmp.id], A = lapOf(SA, st.ref.lap), B = lapOf(SB, st.cmp.lap);
  const c = T.compareLaps(A, B); CMP = { c, SA, SB, A, B };
  if (!st.view || st.view.L !== c.L) st.view = { L: c.L, x0: 0, x1: c.L };
  const ctx = contextList(SA, SB, A, B), sb = SB.stats, same = SA.meta.track && SA.meta.track === SB.meta.track;
  const trackedKey = n => ((SB.meta.findings || []).find(x => x.corner === n && x.refId === SA.meta.id) || {}).key;
  const findings = c.findings.map(f => `<li class="find"><div class="fh"><b>T${f.n}</b><span class="loss mono">${T.fmtDelta(f.loss)} s</span>
      ${trackedKey(f.n) ? `<span class="chip iss" title="Tracked in fix tracking">${esc(trackedKey(f.n))}</span>` : `<button data-act="jira" data-c="${f.n}">Create Jira task</button>`}</div>
      <ul>${(f.causes.length ? f.causes : ['time is lost evenly through the corner — compare lines on video']).map(x => `<li>${esc(x)}</li>`).join('')}</ul></li>`).join('');
  el.innerHTML = `
  <div class="kpis">
    <div class="kpi a"><span>Lap A</span><b class="mono">${T.fmtLap(A.T)}</b><small>${esc(SA.meta.name)}, lap ${A.n}</small></div>
    <div class="kpi b"><span>Lap B</span><b class="mono">${T.fmtLap(B.T)}</b><small>${esc(SB.meta.name)}, lap ${B.n}</small></div>
    <div class="kpi"><span>Gap B − A</span><b class="mono ${c.total > 0 ? 'loss' : 'gain'}">${T.fmtDelta(c.total)} s</b><small>${c.total > 0 ? 'B is slower' : 'B is faster'}</small></div>
    <div class="kpi"><span>Theoretical best · B</span><b class="mono">${T.fmtLap(sb.theoretical?.T)}</b><small>best of 20 mini-sectors, ${sb.valid.length} laps</small></div>
    <div class="kpi"><span>Consistency · B</span><b class="mono">±${(sb.sd || 0).toFixed(3)} s</b><small>spread of valid lap times</small></div>
  </div>
  ${same ? '' : '<p class="warn">These sessions are on different tracks — the comparison is only meaningful on the same circuit.</p>'}
  <div class="card chartcard" id="chartcard">
    <div class="chead"><h3>Speed${c.thrA ? ', pedals' : ''} and time delta along the lap</h3><div class="legend"><span class="la">A</span><span class="lb">B</span><span class="lt">B in traffic (&lt; ${T.TRAFFIC_GAP_S} s)</span>${c.thrA ? '<span class="lp">throttle solid · brake dashed</span>' : ''}<span class="ld">Δ time: above 0 = B losing</span></div></div>
    <div class="cvwrap"><canvas id="cv" aria-label="Speed, pedals and time delta of both laps along the lap"></canvas><div id="readout" hidden></div></div>
    <div class="strip" id="strip" aria-label="Mini-sectors: who is faster"></div>
    <p class="hint">Mini-sectors: blue = A faster, amber = B faster. Ctrl + wheel to zoom, drag to pan, double-click to reset.</p>
  </div>
  <div class="grid2">
    <div class="card" id="debrief"><div class="chead"><h3>Debrief</h3><button data-act="publish">Publish to Confluence</button></div>
      ${c.findings.length ? `<p class="lead">Where B loses time, largest first:</p><ol class="finds">${findings}</ol>` : '<p class="lead">B loses no more than 0.04 s in any corner.</p>'}
      ${c.gains.length ? `<p class="lead">Where B is faster:</p><ul class="gains">${c.gains.map(g => `<li><b>T${g.n}</b> <span class="gain mono">${T.fmtDelta(g.loss)} s</span>${gainWhy(g)}</li>`).join('')}</ul>` : ''}
      ${ctx.length ? `<div class="ctx"><p class="lead">Context that may explain part of the difference</p><ul>${ctx.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="muted small">Correlation, not proof: the app records conditions next to the data so the team can judge, it does not model their effect.</p></div>` : ''}
    </div>
    <div class="stack">
      ${c.lat ? `<div class="card" id="mapcard"><div class="chead"><h3>Track map</h3><div class="legend"><span class="la">A faster</span><span class="lb">B faster</span></div></div><div class="mapwrap"><canvas id="map" aria-label="Track map coloured by which lap is faster"></canvas></div><p class="hint">From the GPS channel of lap A. Hover the map or the chart — both follow.</p></div>` : ''}
      <div class="card"><h3>Conditions and notes</h3>${condTable(SA.meta, SB.meta, A, B)}</div>
    </div>
  </div>
  <div class="card"><h3>Corner by corner</h3><div class="scroll"><table class="corners"><thead><tr><th>Corner</th><th class="num">Brake A, m</th><th class="num">Brake B, m</th><th class="num">Apex A, km/h</th><th class="num">Apex B, km/h</th><th class="num">Peak g A / B</th>${c.thrA ? '<th class="num">Full throttle after apex A / B, m</th>' : ''}<th class="num">Time B − A</th></tr></thead><tbody>
    ${c.corners.map(x => `<tr><td><b>T${x.n}</b></td><td class="num">${r0(x.brakeA)}</td><td class="num">${r0(x.brakeB)}</td><td class="num">${r0(x.apexA)}</td><td class="num">${r0(x.apexB)}</td><td class="num">${x.gA.toFixed(1)} / ${x.gB == null ? '—' : x.gB.toFixed(1)}</td>${c.thrA ? `<td class="num">${r0(x.thrA)} / ${r0(x.thrB)}</td>` : ''}<td class="num mono ${x.loss > 0.04 ? 'loss' : x.loss < -0.04 ? 'gain' : ''}">${T.fmtDelta(x.loss)}</td></tr>`).join('')}
    </tbody></table></div>
    <p class="muted small">Brake point: brake pedal above 8 % when logged, otherwise the onset of braking in a(t) = dv/dt. Apex: v′ = 0 with v″ &gt; 0, the slowest point. Corner times come from Δ(s) = ∫(1/v<sub>B</sub> − 1/v<sub>A</sub>) ds over each corner's stretch of track, so they add up to the lap gap.</p></div>`;
  strip(); setupChart(); setupMap();
}

function condTable(ma, mb, A, B) {
  const ca = ma.conditions || {}, cb = mb.conditions || {}, wa = ca.weather || {}, wb = cb.weather || {};
  const row = (k, a, b) => `<tr><th>${k}</th><td>${a ?? '—'}</td><td>${b ?? '—'}</td></tr>`;
  const deg = x => (x == null || x === '' ? null : `${r0(x)} °C`);
  const src = w => (w.source && w.source !== 'manual' ? `<small>${esc(w.source)}</small>` : '');
  return `<div class="scroll"><table class="cond"><thead><tr><th></th><th class="ha">A</th><th class="hb">B</th></tr></thead><tbody>
    ${row('Air', deg(wa.temp) && deg(wa.temp) + src(wa), deg(wb.temp) && deg(wb.temp) + src(wb))}
    ${row('Track', deg(ca.trackTemp), deg(cb.trackTemp))}
    ${row('Surface', esc(ca.surface), esc(cb.surface))}
    ${row('Wind', wa.wind != null ? r0(wa.wind) + ' km/h' : null, wb.wind != null ? r0(wb.wind) + ' km/h' : null)}
    ${row('Rain', wa.precip != null ? (+wa.precip).toFixed(1) + ' mm/h' : null, wb.precip != null ? (+wb.precip).toFixed(1) + ' mm/h' : null)}
    ${row('Tyres', esc(ca.tyre), esc(cb.tyre))}
    ${row('Setup', esc(ca.setup), esc(cb.setup))}
    ${row('In traffic', A.gap ? r0(A.traffic * 100) + '% of lap' : 'no gap data', B.gap ? r0(B.traffic * 100) + '% of lap' : 'no gap data')}
    ${row('Change applied', ma.issue ? `<span class="chip iss">${esc(ma.issue)}</span>` : null, mb.issue ? `<span class="chip iss">${esc(mb.issue)}</span>` : null)}
    ${row('Notes', esc(ma.notes), esc(mb.notes))}
  </tbody></table></div><button class="link" data-act="edit" data-id="${mb.id}">Edit B's conditions and notes</button>`;
}

function strip() {
  const { c } = CMP, K = 20, el = $('#strip'), di = s => c.delta[Math.min(c.delta.length - 1, Math.round(s / c.ds))];
  const cells = []; let mx2 = 0;
  for (let k = 0; k < K; k++) { const d = di(c.L * (k + 1) / K) - di(c.L * k / K); cells.push(d); mx2 = Math.max(mx2, Math.abs(d)); }
  el.innerHTML = cells.map((d, k) => `<i class="${Math.abs(d) < 0.01 ? 'fe' : d > 0 ? 'fa' : 'fb'}" style="--k:${(0.25 + 0.75 * Math.abs(d) / (mx2 || 1)).toFixed(2)}" title="Mini-sector ${k + 1}: ${d > 0 ? 'A' : 'B'} faster by ${Math.abs(d).toFixed(3)} s"></i>`).join('');
}

/* ---------------- chart ---------------- */
let cv, cx, W = 0, H = 0, dpr = 1, ro, drag = null, geo = { padL: 44, padR: 10 };
const css = v => getComputedStyle(document.body).getPropertyValue(v).trim();
const colors = () => ({ a: css('--a'), b: css('--b'), fg: css('--fg'), mut: css('--mut'), line: css('--line'), traffic: css('--traffic'), card: css('--card'), lab: css('--lab') });
const pxToS = px => st.view.x0 + Math.max(0, px - geo.padL) / (W - geo.padL - geo.padR) * (st.view.x1 - st.view.x0);
function setupChart() {
  cv = $('#cv'); cx = cv.getContext('2d');
  ro?.disconnect(); ro = new ResizeObserver(() => { sizeChart(); sizeMap(); }); ro.observe(cv.parentElement);
  cv.onmousemove = e => {
    const r = cv.getBoundingClientRect();
    if (drag) { const dx = (e.clientX - drag.x) / (W - geo.padL - geo.padR) * (drag.x1 - drag.x0); setView(drag.x0 - dx, drag.x1 - dx); return; }
    const px = e.clientX - r.left; st.hoverS = px > geo.padL ? pxToS(px) : null; redraw();
  };
  cv.onmouseleave = () => { st.hoverS = null; drag = null; redraw(); };
  cv.onmousedown = e => { drag = { x: e.clientX, x0: st.view.x0, x1: st.view.x1 }; };
  window.onmouseup = () => { drag = null; };
  cv.ondblclick = () => setView(0, st.view.L);
  cv.onwheel = e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); const r = cv.getBoundingClientRect(), f = Math.max(0, (e.clientX - r.left - geo.padL) / (W - geo.padL - geo.padR)), span = st.view.x1 - st.view.x0, ns = Math.min(st.view.L, Math.max(150, span * (e.deltaY > 0 ? 1.25 : 0.8))), c0 = st.view.x0 + f * span; setView(c0 - f * ns, c0 - f * ns + ns); };
  cv.ontouchstart = e => { const r = cv.getBoundingClientRect(); st.hoverS = pxToS(e.touches[0].clientX - r.left); redraw(); };
  cv.ontouchmove = cv.ontouchstart;
  sizeChart();
}
function redraw() { drawChart(); drawMap(); }
function setView(a, b) { const L = st.view.L, w = b - a; a = Math.max(0, Math.min(L - w, a)); st.view.x0 = a; st.view.x1 = a + w; drawChart(); }
function sizeChart() { if (!cv) return; const r = cv.parentElement.getBoundingClientRect(); dpr = window.devicePixelRatio || 1; W = r.width; H = Math.max(330, Math.min(500, W * (CMP?.c.thrA ? 0.58 : 0.5))); cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr; drawChart(); }
function drawChart() {
  if (!CMP || !cx || !W) return;
  const { c } = CMP, { x0, x1 } = st.view, col = colors();
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
  const padL = 44, padR = 10, top = 22, bottom = 22, gap = 22, ped = !!c.thrA;
  const avail = H - top - bottom - gap * (ped ? 2 : 1), h1 = Math.round(avail * (ped ? 0.52 : 0.62)), hp = ped ? Math.round(avail * 0.16) : 0, h2 = avail - h1 - hp;
  const yP = top + h1 + gap, y2top = ped ? yP + hp + gap : top + h1 + gap;
  geo = { padL, padR };
  const X = s => padL + (s - x0) / (x1 - x0) * (W - padL - padR);
  const i0 = Math.max(0, Math.floor(x0 / c.ds)), i1 = Math.min(c.s.length - 1, Math.ceil(x1 / c.ds));
  let vmin = Infinity, vmax = -Infinity, dmax = 0.05;
  for (let i = i0; i <= i1; i++) { vmin = Math.min(vmin, c.vA[i], c.vB[i]); vmax = Math.max(vmax, c.vA[i], c.vB[i]); }
  const base = x0 > 0 ? c.delta[i0] : 0; for (let i = i0; i <= i1; i++) dmax = Math.max(dmax, Math.abs(c.delta[i] - base));
  vmin = Math.max(0, Math.floor((vmin - 10) / 20) * 20); vmax = Math.ceil((vmax + 10) / 20) * 20;
  const Y1 = v => top + h1 - (v - vmin) / (vmax - vmin) * h1, YP = p => yP + hp - p * hp;
  const y2c = y2top + h2 / 2, Y2 = d => y2c - (d - base) / dmax * (h2 / 2);
  cx.font = `500 11px ${col.lab}`; cx.lineWidth = 1;
  cx.fillStyle = col.traffic;
  for (let i = i0; i <= i1; i++) if (c.gapB[i] != null && c.gapB[i] < T.TRAFFIC_GAP_S) cx.fillRect(X(c.s[i]) - 0.5, top, Math.max(1, X(c.s[i] + c.ds) - X(c.s[i])) + 0.5, h1);
  cx.strokeStyle = col.line; cx.fillStyle = col.mut;
  for (let v = vmin; v <= vmax; v += vmax - vmin > 160 ? 40 : 20) { const y = Y1(v); cx.beginPath(); cx.moveTo(padL, y); cx.lineTo(W - padR, y); cx.stroke(); cx.fillText(String(v), 4, y + 4); }
  const step = [50, 100, 200, 250, 500, 1000].find(s => (x1 - x0) / s < 9) || 1000;
  for (let s = Math.ceil(x0 / step) * step; s <= x1; s += step) { const x = X(s); cx.beginPath(); cx.moveTo(x, top); cx.lineTo(x, H - bottom); cx.stroke(); cx.fillText(s + ' m', x + 3, H - 6); }
  cx.fillText('km/h', 4, top - 8); cx.fillText('Δ s', 4, y2top - 6); if (ped) cx.fillText('pedals', 4, yP - 6);
  for (const k of CMP.A.corners) {
    const x = X(k.apex); if (x < padL || x > W - padR) continue;
    cx.fillStyle = col.fg; cx.font = `600 11px ${col.lab}`; cx.fillText('T' + k.n, x - 7, top - 8);
    cx.strokeStyle = col.line; cx.setLineDash([3, 4]); cx.beginPath(); cx.moveTo(x, top); cx.lineTo(x, top + h1); cx.stroke(); cx.setLineDash([]);
  }
  cx.font = `500 11px ${col.lab}`;
  const line = (arr, color, w, Y, dash) => { if (!arr) return; cx.strokeStyle = color; cx.lineWidth = w; cx.lineJoin = 'round'; cx.setLineDash(dash || []); cx.beginPath(); let on = false; for (let i = i0; i <= i1; i++) { if (arr[i] == null) { on = false; continue; } const x2 = X(c.s[i]), y = Y(arr[i]); on ? cx.lineTo(x2, y) : cx.moveTo(x2, y); on = true; } cx.stroke(); cx.setLineDash([]); };
  line(c.vA, col.a, 2, Y1); line(c.vB, col.b, 2, Y1);
  if (ped) {
    cx.strokeStyle = col.line; cx.strokeRect(padL, yP, W - padL - padR, hp);
    line(c.thrA, col.a, 1.4, YP); line(c.thrB, col.b, 1.4, YP); line(c.brkA, col.a, 1.4, YP, [4, 3]); line(c.brkB, col.b, 1.4, YP, [4, 3]);
  }
  cx.strokeStyle = col.mut; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(padL, y2c); cx.lineTo(W - padR, y2c); cx.stroke();
  cx.fillStyle = col.mut; cx.fillText('+' + dmax.toFixed(2), 4, y2c - h2 / 2 + 10); cx.fillText('−' + dmax.toFixed(2), 4, y2c + h2 / 2);
  for (const [sign, color] of [[1, col.b], [-1, col.a]]) {
    cx.fillStyle = color; cx.globalAlpha = 0.28; cx.beginPath(); cx.moveTo(X(c.s[i0]), y2c);
    for (let i = i0; i <= i1; i++) { const d = c.delta[i] - base; cx.lineTo(X(c.s[i]), sign * d > 0 ? Y2(c.delta[i]) : y2c); }
    cx.lineTo(X(c.s[i1]), y2c); cx.closePath(); cx.fill(); cx.globalAlpha = 1;
  }
  line(c.delta, col.fg, 1.6, Y2);
  const ro2 = $('#readout');
  if (st.hoverS != null && st.hoverS >= x0 && st.hoverS <= x1) {
    const i = Math.max(0, Math.min(c.s.length - 1, Math.round(st.hoverS / c.ds))), hx = X(c.s[i]);
    cx.strokeStyle = col.fg; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(hx, top); cx.lineTo(hx, H - bottom); cx.stroke();
    for (const [arr, color] of [[c.vA, col.a], [c.vB, col.b]]) { cx.fillStyle = color; cx.beginPath(); cx.arc(hx, Y1(arr[i]), 4, 0, 7); cx.fill(); }
    const pct = v => (v == null ? '—' : Math.round(v * 100) + '%');
    ro2.hidden = false;
    ro2.innerHTML = `<b>${r0(c.s[i])} m</b><span class="ra">A ${c.vA[i].toFixed(0)} km/h${ped ? ` · thr ${pct(c.thrA[i])}${c.brkA ? ' · brk ' + pct(c.brkA[i]) : ''}` : ''}</span><span class="rb">B ${c.vB[i].toFixed(0)} km/h${ped ? ` · thr ${pct(c.thrB[i])}${c.brkB ? ' · brk ' + pct(c.brkB[i]) : ''}` : ''}</span><span>Δ ${T.fmtDelta(c.delta[i])} s</span>${c.gapB[i] != null ? `<span>B gap ahead ${c.gapB[i].toFixed(2)} s</span>` : ''}`;
    const w = ro2.offsetWidth || 190, left = hx + 14 + w > W ? hx - w - 14 : hx + 14; ro2.style.left = left + 'px'; ro2.style.top = (top + 6) + 'px';
  } else ro2.hidden = true;
}

/* ---------------- track map ---------------- */
let mv, mx, MW = 0, MH = 0, mproj = null;
function setupMap() {
  mv = $('#map'); if (!mv) { mx = null; return; }
  mx = mv.getContext('2d');
  mv.onmousemove = e => {
    if (!mproj) return; const r = mv.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
    let best = -1, bd = 400; mproj.pts.forEach(([x, y], i) => { const d = (x - px) ** 2 + (y - py) ** 2; if (d < bd) { bd = d; best = i; } });
    st.hoverS = best >= 0 ? CMP.c.s[best] : null; redraw();
  };
  mv.onmouseleave = () => { st.hoverS = null; redraw(); };
  sizeMap();
}
function sizeMap() { if (!mv || !mx) return; const r = mv.parentElement.getBoundingClientRect(); MW = r.width; MH = Math.max(220, Math.min(340, MW * 0.75)); mv.style.height = MH + 'px'; mv.width = MW * dpr; mv.height = MH * dpr; drawMap(); }
function drawMap() {
  if (!mx || !MW || !CMP?.c.lat) return;
  const { c } = CMP, col = colors(), lat0 = c.lat[0] * Math.PI / 180;
  const xs = c.lon.map(v => v * 111320 * Math.cos(lat0)), ys = c.lat.map(v => v * 111320);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys), pad = 22;
  const k = Math.min((MW - 2 * pad) / (maxX - minX || 1), (MH - 2 * pad) / (maxY - minY || 1));
  const ox = (MW - (maxX - minX) * k) / 2, oy = (MH - (maxY - minY) * k) / 2;
  const pts = xs.map((x, i) => [ox + (x - minX) * k, MH - (oy + (ys[i] - minY) * k)]);
  mproj = { pts };
  mx.setTransform(dpr, 0, 0, dpr, 0, 0); mx.clearRect(0, 0, MW, MH);
  mx.lineCap = 'round'; mx.lineJoin = 'round';
  mx.strokeStyle = col.line; mx.lineWidth = 11; mx.beginPath(); pts.forEach(([x, y], i) => (i ? mx.lineTo(x, y) : mx.moveTo(x, y))); mx.closePath(); mx.stroke();
  const w = 6, n = pts.length;
  for (let i = 0; i < n - 1; i++) {
    const d = c.delta[Math.min(n - 1, i + w)] - c.delta[Math.max(0, i - w)];
    mx.strokeStyle = Math.abs(d) < 0.003 ? col.mut : d > 0 ? col.a : col.b; mx.globalAlpha = Math.abs(d) < 0.003 ? 0.45 : 1;
    mx.lineWidth = 5; mx.beginPath(); mx.moveTo(pts[i][0], pts[i][1]); mx.lineTo(pts[i + 1][0], pts[i + 1][1]); mx.stroke();
  }
  mx.globalAlpha = 1;
  mx.fillStyle = col.fg; mx.fillRect(pts[0][0] - 2, pts[0][1] - 8, 4, 16);
  mx.font = `600 11px ${col.lab}`;
  for (const k2 of CMP.A.corners) {
    const i = Math.min(n - 1, Math.round(k2.apex / c.ds)), [x, y] = pts[i], j = Math.min(n - 1, i + 3), nx = -(pts[j][1] - y), ny = pts[j][0] - x, l = Math.hypot(nx, ny) || 1;
    mx.fillStyle = col.fg; mx.fillText('T' + k2.n, x + nx / l * 14 - 7, y + ny / l * 14 + 4);
  }
  if (st.hoverS != null) { const i = Math.max(0, Math.min(n - 1, Math.round(st.hoverS / c.ds))); mx.fillStyle = col.card; mx.strokeStyle = col.fg; mx.lineWidth = 2.5; mx.beginPath(); mx.arc(pts[i][0], pts[i][1], 6, 0, 7); mx.fill(); mx.stroke(); }
}

/* ---------------- events ---------------- */
async function onClick(e) {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, id = b.dataset.id;
  if (act === 'demo') return guard(async () => { b.disabled = true; await api.loadDemo(); st.ref = st.cmp = null; await refresh(); toast('Loaded 3 demo sessions (simulated data).'); b.disabled = false; });
  if (act === 'import') return importDialog();
  if (act === 'template') return downloadTemplate();
  if (act === 'tour') return st.sessions.length ? tour(0) : toast('Load the demo sessions first — the tour walks through a real debrief.');
  if (act === 'edit') return editDialog(id);
  if (act === 'del') {
    const m = st.sessions.find(x => x.id === id);
    if (!confirm(`Delete "${m?.name}"? Its laps and notes are removed for everyone.`)) return;
    return guard(async () => { await api.deleteSession(id); delete st.cache[id]; await refresh(); toast('Session deleted.'); });
  }
  if (act === 'swap') { [st.ref, st.cmp] = [st.cmp, st.ref]; return render(); }
  if (act === 'jira') return jiraDialog(+b.dataset.c);
  if (act === 'jira-fix') { // open the comparison the finding came from, then the same dialog
    const d = b.dataset; st.ref = { id: d.ref, lap: +d.rlap || null }; st.cmp = { id: d.sid, lap: +d.lap || null };
    const fix = s => s.lap && st.cache[s.id]?.an.some(a => a.n === s.lap) ? s : { id: s.id, lap: st.cache[s.id].stats.best }; st.ref = fix(st.ref); st.cmp = fix(st.cmp);
    render(); return jiraDialog(+d.c);
  }
  if (act === 'publish') return publishDialog();
  if (act === 'close') return $('#dlg').close();
}
async function onChange(e) {
  const p = e.target.dataset.pick; if (!p) return;
  const [role, what] = p.split('-'), slot = role === 'ref' ? 'ref' : 'cmp';
  await guard(async () => {
    if (what === 'id') { const s = await session(e.target.value); st[slot] = { id: e.target.value, lap: s.stats.best ?? s.an[0].n }; }
    else st[slot] = { ...st[slot], lap: +e.target.value };
    render();
  });
}

/* ---------------- CSV template ---------------- */
function templateCSV() { return T.sessionToCSV(T.demoSessions()[0].laps.slice(1, 2)); }
function downloadTemplate() {
  try {
    const url = URL.createObjectURL(new Blob([templateCSV()], { type: 'text/csv' }));
    const a = document.createElement('a'); a.href = url; a.download = 'race-debrief-template.csv'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000); toast('Template downloaded: one demo lap with every supported column.');
  } catch { toast('Download blocked here — open Import CSV and use "Fill with sample data".', true); }
}

/* ---------------- dialogs ---------------- */
function openDlg(html) { const d = $('#dlg'); d.innerHTML = html; d.showModal(); return d; }
const field = (id, label, val = '', type = 'text', extra = '') => `<label class="f"><span>${label}</span><input id="${id}" type="${type}" value="${esc(val)}" ${extra}></label>`;

function importDialog() {
  const d = openDlg(`<form method="dialog" class="dlg"><h2>Import telemetry</h2>
    <p class="muted">Required columns: <code>time_s</code> and <code>speed_kmh</code> (m/s, mph and headers with units like <code>Speed (m/s)</code> work too). Optional: <code>lap</code>, <code>gap_ahead_s</code> (traffic), <code>throttle</code> and <code>brake</code> (pedal traces), <code>lat</code> and <code>lon</code> (track map).</p>
    <details class="help"><summary>Where do I get a CSV?</summary><ul>
      <li><b>Phone lap-timer apps</b> with GPS usually export a session as CSV with time, speed and position.</li>
      <li><b>Data loggers</b> (for example AiM or MoTeC software): export the channels time, speed and, if you have them, throttle, brake and GPS to CSV.</li>
      <li><b>Racing sims</b>: most telemetry tools for sims can export a lap to CSV.</li>
      <li>One lap or a whole session both work. Without a <code>lap</code> column, a restart of the clock starts a new lap.</li></ul></details>
    <div class="row2">${field('i-name', 'Session name', '', 'text', 'required placeholder="FP1 · Driver A"')}${field('i-driver', 'Driver', '')}</div>
    <div class="row2">${field('i-track', 'Track', st.sessions[0]?.track || '')}${field('i-date', 'Date and time', localNow(), 'datetime-local')}</div>
    <label class="f"><span>CSV file</span><input id="i-file" type="file" accept=".csv,.txt,text/csv"></label>
    <label class="f"><span>…or paste the data</span><textarea id="i-text" rows="6" spellcheck="false" placeholder="time_s, speed_kmh, lap&#10;0.0, 212.4, 1&#10;0.1, 214.0, 1"></textarea></label>
    <div class="row-btns"><button type="button" data-act="template">Download CSV template</button><button type="button" id="i-sample">Fill with sample data</button></div>
    <p id="i-prev" class="prev" role="status"></p>
    <div class="dacts"><button type="button" data-act="close">Cancel</button><button type="button" class="pri" id="i-save" disabled>Save session</button></div></form>`);
  let parsed = null;
  const prev = () => {
    const txt = $('#i-text').value; parsed = null; $('#i-save').disabled = true; if (!txt.trim()) { $('#i-prev').textContent = ''; return; }
    try {
      const p = T.parseCSV(txt), laps = T.splitLaps(p), an = laps.map(T.analyzeLap), stt = T.sessionStats(an);
      const ch = ['gap', 'thr', 'brk', 'lat'].filter(k => p.has[k]).map(k => ({ gap: 'gap ahead', thr: 'throttle', brk: 'brake', lat: 'GPS' }[k]));
      parsed = laps; $('#i-save').disabled = false; $('#i-prev').className = 'prev ok';
      $('#i-prev').textContent = `${laps.length} lap${laps.length === 1 ? '' : 's'} found: ${an.map(a => T.fmtLap(a.T) + (stt.valid.includes(a.n) ? '' : ' (out/in)')).join(', ')} · ${an[0].corners.length} braking zones on lap ${an[0].n}${ch.length ? ' · extra channels: ' + ch.join(', ') : ''}.`;
    } catch (err) { $('#i-prev').className = 'prev bad'; $('#i-prev').textContent = err.message; }
  };
  $('#i-text').oninput = prev;
  $('#i-sample').onclick = () => { $('#i-text').value = templateCSV(); if (!$('#i-name').value) $('#i-name').value = 'Sample lap'; prev(); };
  $('#i-file').onchange = async e => { const f = e.target.files[0]; if (!f) return; $('#i-text').value = await f.text(); if (!$('#i-name').value) $('#i-name').value = f.name.replace(/\.[^.]+$/, ''); prev(); };
  $('#i-save').onclick = () => guard(async () => {
    if (!parsed) return; const name = $('#i-name').value.trim() || 'Untitled session';
    const meta = await api.saveSession({ meta: { name, driver: $('#i-driver').value.trim(), track: $('#i-track').value.trim(), date: $('#i-date').value, conditions: {}, notes: '', issue: '', findings: [] }, laps: parsed });
    d.close(); st.cmp = { id: meta.id, lap: null }; await refresh(); toast(`Saved "${name}". Add weather and notes with Edit.`);
  });
}

function editDialog(id) {
  const m = st.sessions.find(x => x.id === id); if (!m) return;
  const c = m.conditions || {}, w = c.weather || {};
  const d = openDlg(`<form method="dialog" class="dlg"><h2>Edit session</h2>
    <div class="row2">${field('e-name', 'Session name', m.name)}${field('e-driver', 'Driver', m.driver)}</div>
    <div class="row2">${field('e-track', 'Track', m.track)}${field('e-date', 'Date and time', (m.date || '').slice(0, 16), 'datetime-local')}</div>
    <fieldset><legend>Weather</legend>
      <div class="row3">${field('e-place', 'Find the track location', '', 'text', 'placeholder="e.g. Silverstone"')}<button type="button" id="e-find">Search</button></div>
      <div id="e-places" class="places"></div>
      <div class="row3">${field('e-lat', 'Latitude', m.lat ?? '', 'number', 'step="0.0001"')}${field('e-lon', 'Longitude', m.lon ?? '', 'number', 'step="0.0001"')}<button type="button" id="e-wx">Fetch weather for this date</button></div>
      <div class="row4">${field('e-temp', 'Air, °C', w.temp ?? '', 'number', 'step="0.1"')}${field('e-wind', 'Wind, km/h', w.wind ?? '', 'number', 'step="1"')}${field('e-rain', 'Rain, mm/h', w.precip ?? '', 'number', 'step="0.1"')}${field('e-hum', 'Humidity, %', w.humidity ?? '', 'number', 'step="1"')}</div>
      <p id="e-wxmsg" class="muted small">${w.source ? 'Source: ' + esc(w.source) + (w.time ? ', ' + esc(w.time) : '') : 'Fetch from Open-Meteo by location and date, or type the values.'}</p>
    </fieldset>
    <fieldset><legend>Track and car</legend>
      <div class="row3">${field('e-ttemp', 'Track temp, °C', c.trackTemp ?? '', 'number', 'step="0.5"')}<label class="f"><span>Surface</span><select id="e-surf">${['', 'dry', 'damp', 'wet'].map(x => `<option ${x === (c.surface || '') ? 'selected' : ''} value="${x}">${x || '—'}</option>`).join('')}</select></label>${field('e-tyre', 'Tyres', c.tyre)}</div>
      ${field('e-setup', 'Setup', c.setup, 'text', 'placeholder="e.g. rear wing +1, brake bias 56%"')}
    </fieldset>
    <div class="row2">${field('e-issue', 'Change applied in this session (Jira key)', m.issue, 'text', 'placeholder="e.g. RACE-12"')}<span></span></div>
    <label class="f"><span>Driver and engineer notes</span><textarea id="e-notes" rows="3">${esc(m.notes)}</textarea></label>
    <div class="dacts"><button type="button" data-act="close">Cancel</button><button type="button" class="pri" id="e-save">Save</button></div></form>`);
  let source = w.source || 'manual', wtime = w.time || '';
  $('#e-find').onclick = () => guard(async () => {
    const q = $('#e-place').value.trim(); if (!q) return;
    const res = await api.geocode({ q });
    $('#e-places').innerHTML = res.length ? res.map((p, i) => `<button type="button" data-i="${i}">${esc(p.name)}<small>${esc(p.region)}</small></button>`).join('') : '<span class="muted small">No places found.</span>';
    $('#e-places').querySelectorAll('button').forEach(bt => (bt.onclick = () => { const p = res[+bt.dataset.i]; $('#e-lat').value = p.lat; $('#e-lon').value = p.lon; $('#e-places').innerHTML = `<span class="muted small">Using ${esc(p.name)}, ${esc(p.region)}</span>`; }));
  });
  $('#e-wx').onclick = () => guard(async () => {
    const lat = $('#e-lat').value, lon = $('#e-lon').value, date = $('#e-date').value;
    if (!lat || !lon || !date) throw new Error('Set the location and the date first.');
    $('#e-wxmsg').textContent = 'Fetching…';
    const wx = await api.weather({ lat, lon, date });
    $('#e-temp').value = wx.temp ?? ''; $('#e-wind').value = wx.wind ?? ''; $('#e-rain').value = wx.precip ?? ''; $('#e-hum').value = wx.humidity ?? '';
    source = wx.source; wtime = wx.time; $('#e-wxmsg').textContent = `Source: ${wx.source}, ${wx.time} local time.`;
  });
  ['e-temp', 'e-wind', 'e-rain', 'e-hum'].forEach(k => ($('#' + k).oninput = () => { source = 'manual'; }));
  $('#e-save').onclick = () => guard(async () => {
    const n = k => { const v = $('#' + k).value; return v === '' ? null : +v; };
    const patch = {
      name: $('#e-name').value.trim() || m.name, driver: $('#e-driver').value.trim(), track: $('#e-track').value.trim(), date: $('#e-date').value,
      lat: n('e-lat'), lon: n('e-lon'), issue: $('#e-issue').value.trim().toUpperCase(), notes: $('#e-notes').value.trim(),
      conditions: { weather: { temp: n('e-temp'), wind: n('e-wind'), precip: n('e-rain'), humidity: n('e-hum'), source, time: wtime }, trackTemp: n('e-ttemp'), surface: $('#e-surf').value, tyre: $('#e-tyre').value.trim(), setup: $('#e-setup').value.trim() },
    };
    await api.updateMeta(id, patch);
    d.close(); await refresh(); toast('Session updated.');
  });
}

async function jiraDialog(cornerN) {
  const { c, SA, SB, A, B } = CMP, f = c.corners.find(x => x.n === cornerN);
  const summary = `T${f.n}: ${SB.meta.driver || 'B'} loses ${f.loss.toFixed(2)} s vs ${SA.meta.driver || 'A'}` + (f.causes[0] ? ` — ${f.causes[0]}` : '');
  const link = await pageLink();
  const lines = [
    `Found by Race Debrief comparing ${SB.meta.name} lap ${B.n} (${T.fmtLap(B.T)}) with reference ${SA.meta.name} lap ${A.n} (${T.fmtLap(A.T)}).`, '',
    `Corner T${f.n}: B loses ${f.loss.toFixed(3)} s (entry ${f.lossEntry.toFixed(3)} s, exit ${f.lossExit.toFixed(3)} s).`,
    ...f.causes.map(x => '- ' + x),
    `- brake point A ${r0(f.brakeA)} m, B ${r0(f.brakeB)} m; apex A ${r0(f.apexA)} km/h, B ${r0(f.apexB)} km/h`, '',
    ...(() => { const n = contextList(SA, SB, A, B); return n.length ? ['Context (correlation, not proof):', ...n.map(x => '- ' + x)] : []; })(),
    '', 'Race Debrief will re-check this corner after the next session of the same driver on this track.',
    ...(link ? ['', 'Debrief page: ' + link] : []),
  ];
  openDlg(`<form method="dialog" class="dlg"><h2>Create Jira task</h2>
    <label class="f"><span>Project</span><select id="j-proj"><option>Loading…</option></select></label>
    ${field('j-sum', 'Summary', summary)}
    <label class="f"><span>Description</span><textarea id="j-desc" rows="9">${esc(lines.join('\n'))}</textarea></label>
    ${inForge ? '' : '<p class="warn">Preview: in this standalone page no Jira issue is created. The finding is still tracked under a preview key so you can see fix tracking work.</p>'}
    <p id="j-msg" class="prev" role="status"></p>
    <div class="dacts"><button type="button" data-act="close">Close</button><button type="button" class="pri" id="j-go">Create task</button></div></form>`);
  guard(async () => {
    const ps = await jiraProjects(); let last = ''; try { last = localStorage.getItem(PROJ_KEY) || ''; } catch { /* storage blocked */ }
    $('#j-proj').innerHTML = ps.map(p => `<option value="${esc(p.key)}" ${p.key === last ? 'selected' : ''}>${esc(p.name)} (${esc(p.key)})</option>`).join('') || '<option value="">No projects</option>';
  });
  $('#j-go').onclick = () => guard(async () => {
    const key = $('#j-proj').value; if (!key) throw new Error('Pick a Jira project.');
    try { localStorage.setItem(PROJ_KEY, key); } catch { /* storage blocked */ }
    $('#j-go').disabled = true;
    const res = await createJiraIssue({ projectKey: key, summary: $('#j-sum').value.trim(), lines: $('#j-desc').value.split('\n') });
    const issueKey = res.preview ? `${key}-P${Math.floor(Math.random() * 900 + 100)}` : res.key;
    const finding = { key: issueKey, corner: f.n, loss: +f.loss.toFixed(3), refId: SA.meta.id, refLap: A.n, lap: B.n, created: localNow() };
    // a finding already tracked without an issue (the demo one) gets the key instead of a duplicate
    const old = SB.meta.findings || [], i = old.findIndex(x => !x.key && x.corner === f.n && x.refId === SA.meta.id);
    const findings = i < 0 ? [...old, finding] : old.map((x, j) => j === i ? { ...x, key: issueKey } : x);
    await api.updateMeta(SB.meta.id, { findings });
    $('#j-msg').className = 'prev ok';
    $('#j-msg').innerHTML = res.preview ? `Preview: tracked as <b>${esc(issueKey)}</b> (no Jira issue is created outside Atlassian).` : `Created <b>${esc(issueKey)}</b> and added it to fix tracking. <button type="button" class="link" id="j-open">Open in Jira</button>`;
    $('#j-open')?.addEventListener('click', () => openIssue(issueKey));
    await refresh();
  });
}

async function publishDialog() {
  const { c, SA, SB, A, B } = CMP, when = new Date().toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const fixes = FIXES.filter(f => f.found.id === SB.meta.id || f.after?.id === SB.meta.id);
  const storage = T.debriefStorage(SA.meta, A, SB.meta, B, c, { when, fixes });
  openDlg(`<form method="dialog" class="dlg wide"><h2>Publish debrief to Confluence</h2>
    <p class="muted">Creates a child page of this page with the debrief as normal Confluence content — searchable, commentable, and readable by Rovo and by AI tools connected to Confluence.</p>
    ${field('p-title', 'Page title', `Debrief — ${SB.meta.name} lap ${B.n} vs ${SA.meta.name} lap ${A.n} (${when})`)}
    <div class="pagepreview">${storage}</div>
    ${inForge ? '' : '<p class="warn">Preview: publishing works inside Confluence. Here you see exactly what the page will contain.</p>'}
    <p id="p-msg" class="prev" role="status"></p>
    <div class="dacts"><button type="button" data-act="close">Close</button><button type="button" class="pri" id="p-go" ${inForge ? '' : 'disabled'}>Publish page</button></div></form>`);
  $('#p-go').onclick = () => guard(async () => {
    $('#p-go').disabled = true;
    const r = await publishPage({ title: $('#p-title').value.trim(), storage });
    $('#p-msg').className = 'prev ok'; $('#p-msg').innerHTML = 'Page published. <button type="button" class="link" id="p-open">Open it</button>';
    $('#p-open').onclick = () => openUrl(r.url);
  });
}

/* ---------------- guided tour ---------------- */
const STEPS = [
  ['#libcard', 'Session library', 'Every run your team imports lives here, with weather, tyres, setup, notes and the extra channels it has. The library is shared by the whole space and by the Rovo agent.'],
  ['#compare .cmpbar', 'Pick two laps', 'A is the reference, B is the lap you examine. Out- and in-laps are marked automatically (107 % rule), laps in traffic too.'],
  ['#chartcard', 'Where the time goes', 'Speed of both laps along the track, throttle and brake, and the time delta. Where the bottom line climbs, B is losing time. Grey shading means B was within 1 s of a car ahead. Hover to read values.'],
  ['#mapcard', 'Track map', 'Drawn from GPS and coloured by who is faster on each stretch. It follows your mouse together with the chart.'],
  ['#debrief', 'The debrief', 'Corners where B loses time, largest first, with the likely reason: braking too early, slower apex, late on the throttle, dirty air. One click turns a finding into a Jira task, another publishes the debrief as a Confluence page.'],
  ['#fixcard', 'Did the fix work?', 'Every finding that became a Jira task is re-checked after the same driver\'s next session on this track: fixed, improved, no change or worse — with the conditions that changed, so nobody fools themselves.'],
  ['.bar [data-act=import]', 'Your turn', 'Import your own CSV. Only time and speed are required; there is a template inside. Press ? any time to see this tour again.'],
];
function tour(i) {
  const el = $('#tour');
  const steps = STEPS.filter(s => document.querySelector(s[0]));
  if (i >= steps.length || i < 0) { el.hidden = true; el.innerHTML = ''; try { localStorage.setItem(TOUR_KEY, '1'); } catch { /* ignore */ } return; }
  const [sel, title, text] = steps[i], target = document.querySelector(sel);
  target.scrollIntoView({ block: 'center', behavior: 'instant' });
  const r = target.getBoundingClientRect(), pad = 6;
  el.hidden = false;
  el.innerHTML = `<div class="hole" style="left:${r.left - pad}px;top:${r.top - pad}px;width:${r.width + 2 * pad}px;height:${r.height + 2 * pad}px"></div>
    <div class="tip" role="dialog" aria-label="${esc(title)}"><span class="step">${i + 1} / ${steps.length}</span><h2>${esc(title)}</h2><p>${esc(text)}</p>
    <div class="dacts"><button type="button" id="t-skip" class="ghost">Skip tour</button>${i ? '<button type="button" id="t-back">Back</button>' : ''}<button type="button" class="pri" id="t-next">${i === steps.length - 1 ? 'Finish' : 'Next'}</button></div></div>`;
  const tip = el.querySelector('.tip'), th = tip.offsetHeight, tw = tip.offsetWidth;
  let top = r.bottom + 14; if (top + th > innerHeight - 10) top = r.top - th - 14; if (top < 10) top = Math.max(10, innerHeight - th - 10);
  tip.style.top = top + 'px'; tip.style.left = Math.max(10, Math.min(innerWidth - tw - 10, r.left)) + 'px';
  $('#t-next').onclick = () => tour(i + 1); $('#t-skip').onclick = () => tour(-1); if ($('#t-back')) $('#t-back').onclick = () => tour(i - 1);
  $('#t-next').focus();
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#tour').hidden) tour(-1); });

/* ---------------- boot ---------------- */
shell();
guard(refresh);
