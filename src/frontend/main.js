import * as T from '../shared/telemetry.js';
import { api, inForge, jiraProjects, createJiraIssue, pageLink, openIssue } from './api.js';

/* ---------------- state ---------------- */
const st = { sessions: [], cache: {}, ref: null, cmp: null, view: null, hover: null, busy: false };
const $ = s => document.querySelector(s);
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const r0 = x => (x == null || !isFinite(x) ? '—' : String(Math.round(x)));
const localNow = () => { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 16); };
const fmtDate = d => (d ? new Date(d).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—');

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
  if (!st.sessions.length) { st.ref = st.cmp = null; return render(); }
  const pick = async (cur, fallbackIdx) => {
    const id = cur && ids.includes(cur.id) ? cur.id : ids[Math.min(fallbackIdx, ids.length - 1)];
    const s = await session(id); const n = cur && cur.id === id && s.an.some(a => a.n === cur.lap) ? cur.lap : s.stats.best ?? s.an[0].n;
    return { id, lap: n };
  };
  const byDateAsc = [...st.sessions].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  const order = byDateAsc.map(m => m.id);
  st.ref = await pick(st.ref, ids.indexOf(order[0]));
  st.cmp = await pick(st.cmp, ids.indexOf(order[1] ?? order[0]));
  render();
}

/* ---------------- shell ---------------- */
function shell() {
  document.body.innerHTML = `
  <header class="bar">
    <div class="brand"><span class="logo" aria-hidden="true"><i></i><i></i><i></i></span><div><b>Race Debrief</b><small>Lap telemetry → team decisions</small></div></div>
    <div class="acts"><button class="pri" data-act="import">Import CSV</button><button data-act="demo">Load demo sessions</button></div>
  </header>
  ${inForge ? '' : '<p class="note">Standalone preview. Data stays in this browser. Inside Confluence the same app stores sessions for the whole team, creates real Jira issues and answers questions through a Rovo agent.</p>'}
  <main>
    <section id="sessions"></section>
    <section id="compare"></section>
    <section id="results"></section>
  </main>
  <dialog id="dlg"></dialog><div id="toast" role="status"></div>`;
  document.body.addEventListener('click', onClick);
  document.body.addEventListener('change', onChange);
}

function render() { renderSessions(); renderCompare(); renderResults(); }

/* ---------------- sessions ---------------- */
function chips(m) {
  const c = m.conditions || {}, w = c.weather || {}, out = [];
  if (w.temp != null) out.push(`Air ${r0(w.temp)} °C`);
  if (c.trackTemp != null && c.trackTemp !== '') out.push(`Track ${r0(c.trackTemp)} °C`);
  if (c.surface) out.push(c.surface[0].toUpperCase() + c.surface.slice(1));
  if ((w.precip || 0) > 0.1) out.push(`Rain ${(+w.precip).toFixed(1)} mm/h`);
  if (c.tyre) out.push(c.tyre);
  if (m.gap) out.push('Gap-ahead data');
  return out.map(x => `<span class="chip">${esc(x)}</span>`).join('') + (m.issue ? `<span class="chip iss">${esc(m.issue)}</span>` : '');
}
function renderSessions() {
  const el = $('#sessions');
  if (!st.sessions.length) {
    el.innerHTML = `<div class="empty"><h2>No sessions yet</h2><p>Import a CSV export from your data logger or sim (columns: <code>time_s, speed_kmh</code>, optional <code>lap</code> and <code>gap_ahead_s</code>), or load three demo sessions to see a full debrief.</p>
      <div class="acts"><button class="pri" data-act="demo">Load demo sessions</button><button data-act="import">Import CSV</button></div></div>`;
    return;
  }
  el.innerHTML = `<div class="card"><div class="chead"><h3>Session library</h3><span class="muted">${st.sessions.length} session${st.sessions.length === 1 ? '' : 's'}</span></div>
    <div class="scroll"><table class="lib"><thead><tr><th>Session</th><th>Track · date</th><th>Conditions</th><th class="num">Laps</th><th class="num">Best</th><th></th></tr></thead><tbody>
    ${st.sessions.map(m => {
      const s = st.cache[m.id], best = s ? s.stats.bestT : Math.min(...(m.laps || []).map(l => l.T));
      const role = st.ref?.id === m.id ? '<span class="role a">A</span>' : '', role2 = st.cmp?.id === m.id ? '<span class="role b">B</span>' : '';
      return `<tr><td>${role}${role2}<b>${esc(m.name)}</b><small>${esc(m.driver || '')}${m.demo ? ' · demo data' : ''}</small></td>
        <td>${esc(m.track || '—')}<small>${fmtDate(m.date)}</small></td><td><div class="chips">${chips(m)}</div></td>
        <td class="num">${(m.laps || []).length}</td><td class="num mono">${T.fmtLap(best)}</td>
        <td class="r nowrap"><button data-act="edit" data-id="${m.id}">Edit</button> <button class="ghost" data-act="del" data-id="${m.id}" aria-label="Delete ${esc(m.name)}">Delete</button></td></tr>`;
    }).join('')}</tbody></table></div></div>`;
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
function renderResults() {
  const el = $('#results'); if (!st.ref) { el.innerHTML = ''; CMP = null; return; }
  const SA = st.cache[st.ref.id], SB = st.cache[st.cmp.id], A = lapOf(SA, st.ref.lap), B = lapOf(SB, st.cmp.lap);
  const c = T.compareLaps(A, B); CMP = { c, SA, SB, A, B };
  if (!st.view || st.view.L !== c.L) st.view = { L: c.L, x0: 0, x1: c.L };
  const ctx = T.contextNotes(SA.meta, SB.meta);
  if (B.traffic > 0.05) ctx.push(`B spent ${r0(B.traffic * 100)}% of this lap within ${T.TRAFFIC_GAP_S} s of a car ahead (dirty air)`);
  if (A.traffic > 0.05) ctx.push(`A spent ${r0(A.traffic * 100)}% of this lap within ${T.TRAFFIC_GAP_S} s of a car ahead (dirty air)`);
  const sb = SB.stats, same = SA.meta.track && SA.meta.track === SB.meta.track;
  const findings = c.findings.map(f => `<li class="find"><div class="fh"><b>T${f.n}</b><span class="loss mono">${T.fmtDelta(f.loss)} s</span>
      <button data-act="jira" data-c="${f.n}">Create Jira task</button></div>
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
  <div class="card chartcard">
    <div class="chead"><h3>Speed and time delta along the lap</h3><div class="legend"><span class="la">A speed</span><span class="lb">B speed</span><span class="lt">B in traffic (&lt; ${T.TRAFFIC_GAP_S} s)</span><span class="ld">Δ time: above 0 = B losing</span></div></div>
    <div class="cvwrap"><canvas id="cv" aria-label="Speed of both laps and the time delta along the lap"></canvas><div id="readout" hidden></div></div>
    <div class="strip" id="strip" aria-label="Mini-sectors: who is faster"></div>
    <p class="hint">Mini-sectors: blue = A faster, amber = B faster. Ctrl + wheel to zoom, drag to pan, double-click to reset.</p>
  </div>
  <div class="grid2">
    <div class="card"><h3>Debrief</h3>
      ${c.findings.length ? `<p class="lead">Where B loses time, largest first:</p><ol class="finds">${findings}</ol>` : '<p class="lead">B loses no more than 0.04 s in any corner.</p>'}
      ${c.gains.length ? `<p class="lead">Where B is faster:</p><ul class="gains">${c.gains.map(g => `<li><b>T${g.n}</b> <span class="gain mono">${T.fmtDelta(g.loss)} s</span>${gainWhy(g)}</li>`).join('')}</ul>` : ''}
      ${ctx.length ? `<div class="ctx"><p class="lead">Context that may explain part of the difference</p><ul>${ctx.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="muted small">Correlation, not proof: the app records conditions next to the data so the team can judge, it does not model their effect.</p></div>` : ''}
    </div>
    <div class="card"><h3>Conditions and notes</h3>${condTable(SA.meta, SB.meta, A, B)}</div>
  </div>
  <div class="card"><h3>Corner by corner</h3><div class="scroll"><table class="corners"><thead><tr><th>Corner</th><th class="num">Brake A, m</th><th class="num">Brake B, m</th><th class="num">Apex A, km/h</th><th class="num">Apex B, km/h</th><th class="num">Peak g A / B</th><th class="num">Time B − A</th></tr></thead><tbody>
    ${c.corners.map(x => `<tr><td><b>T${x.n}</b></td><td class="num">${r0(x.brakeA)}</td><td class="num">${r0(x.brakeB)}</td><td class="num">${r0(x.apexA)}</td><td class="num">${r0(x.apexB)}</td><td class="num">${x.gA.toFixed(1)} / ${x.gB == null ? '—' : x.gB.toFixed(1)}</td><td class="num mono ${x.loss > 0.04 ? 'loss' : x.loss < -0.04 ? 'gain' : ''}">${T.fmtDelta(x.loss)}</td></tr>`).join('')}
    </tbody></table></div>
    <p class="muted small">Brake point: onset of braking, read from a(t) = dv/dt. Apex: v′ = 0 with v″ &gt; 0, the slowest point. Corner times come from Δ(s) = ∫(1/v<sub>B</sub> − 1/v<sub>A</sub>) ds over each corner's stretch of track, so they add up to the lap gap.</p></div>`;
  strip(); setupChart();
}

function gainWhy(g) {
  const w = [];
  if (g.brakeDiff != null && g.brakeDiff > 6) w.push(`brakes ${r0(g.brakeDiff)} m later`);
  if (g.apexDiff != null && g.apexDiff > 2) w.push(`${r0(g.apexDiff)} km/h faster at the apex`);
  if (g.lossExit < -0.03 && g.lossExit < g.lossEntry) w.push('better exit');
  return w.length ? ' · ' + w.join(', ') : '';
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
    ${row('Linked issue', ma.issue ? `<span class="chip iss">${esc(ma.issue)}</span>` : null, mb.issue ? `<span class="chip iss">${esc(mb.issue)}</span>` : null)}
    ${row('Notes', esc(ma.notes), esc(mb.notes))}
  </tbody></table></div><button class="link" data-act="edit" data-id="${mb.id}">Edit B's conditions and notes</button>`;
}

function strip() {
  const { c } = CMP, K = 20, el = $('#strip'), di = s => c.delta[Math.min(c.delta.length - 1, Math.round(s / c.ds))];
  const cells = []; let mx = 0;
  for (let k = 0; k < K; k++) { const d = di(c.L * (k + 1) / K) - di(c.L * k / K); cells.push(d); mx = Math.max(mx, Math.abs(d)); }
  el.innerHTML = cells.map((d, k) => `<i class="${Math.abs(d) < 0.01 ? 'fe' : d > 0 ? 'fa' : 'fb'}" style="--k:${(0.25 + 0.75 * Math.abs(d) / (mx || 1)).toFixed(2)}" title="Mini-sector ${k + 1}: ${d > 0 ? 'A' : 'B'} faster by ${Math.abs(d).toFixed(3)} s"></i>`).join('');
}

/* ---------------- chart ---------------- */
let cv, cx, W = 0, H = 0, dpr = 1, ro, drag = null;
const css = v => getComputedStyle(document.body).getPropertyValue(v).trim();
function setupChart() {
  cv = $('#cv'); cx = cv.getContext('2d');
  ro?.disconnect(); ro = new ResizeObserver(sizeChart); ro.observe(cv.parentElement);
  cv.onmousemove = e => { const r = cv.getBoundingClientRect(); if (drag) { const dx = (e.clientX - drag.x) / W * (drag.x1 - drag.x0); setView(drag.x0 - dx, drag.x1 - dx); return; } st.hover = e.clientX - r.left; drawChart(); };
  cv.onmouseleave = () => { st.hover = null; drag = null; drawChart(); };
  cv.onmousedown = e => { drag = { x: e.clientX, x0: st.view.x0, x1: st.view.x1 }; };
  window.onmouseup = () => { drag = null; };
  cv.ondblclick = () => setView(0, st.view.L);
  cv.onwheel = e => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); const r = cv.getBoundingClientRect(), f = (e.clientX - r.left) / W, span = st.view.x1 - st.view.x0, ns = Math.min(st.view.L, Math.max(150, span * (e.deltaY > 0 ? 1.25 : 0.8))), c0 = st.view.x0 + f * span; setView(c0 - f * ns, c0 - f * ns + ns); };
  cv.ontouchstart = e => { const t = e.touches[0]; st.hover = t.clientX - cv.getBoundingClientRect().left; drawChart(); };
  cv.ontouchmove = cv.ontouchstart;
  sizeChart();
}
function setView(a, b) { const L = st.view.L, w = b - a; a = Math.max(0, Math.min(L - w, a)); st.view.x0 = a; st.view.x1 = a + w; drawChart(); }
function sizeChart() { const r = cv.parentElement.getBoundingClientRect(); dpr = window.devicePixelRatio || 1; W = r.width; H = Math.max(300, Math.min(440, W * 0.5)); cv.style.height = H + 'px'; cv.width = W * dpr; cv.height = H * dpr; drawChart(); }
function drawChart() {
  if (!CMP || !cx) return;
  const { c, SA } = CMP, { x0, x1 } = st.view, col = { a: css('--a'), b: css('--b'), fg: css('--fg'), mut: css('--mut'), line: css('--line'), traffic: css('--traffic'), loss: css('--b'), gain: css('--a') };
  cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
  const padL = 44, padR = 10, top = 22, h1 = Math.round((H - top) * 0.62) - 18, gapH = 26, h2 = H - top - h1 - gapH - 22;
  const X = s => padL + (s - x0) / (x1 - x0) * (W - padL - padR);
  const i0 = Math.max(0, Math.floor(x0 / c.ds)), i1 = Math.min(c.s.length - 1, Math.ceil(x1 / c.ds));
  let vmin = Infinity, vmax = -Infinity, dmax = 0.05;
  for (let i = i0; i <= i1; i++) { vmin = Math.min(vmin, c.vA[i], c.vB[i]); vmax = Math.max(vmax, c.vA[i], c.vB[i]); }
  const d0 = c.delta[i0]; for (let i = i0; i <= i1; i++) dmax = Math.max(dmax, Math.abs(c.delta[i] - (x0 > 0 ? d0 : 0)));
  vmin = Math.max(0, Math.floor((vmin - 10) / 20) * 20); vmax = Math.ceil((vmax + 10) / 20) * 20;
  const Y1 = v => top + h1 - (v - vmin) / (vmax - vmin) * h1;
  const base = x0 > 0 ? d0 : 0, y2c = top + h1 + gapH + h2 / 2, Y2 = d => y2c - (d - base) / dmax * (h2 / 2);
  cx.font = `500 11px ${css('--lab')}`; cx.lineWidth = 1;
  // traffic shading (B within 1 s of the car ahead)
  cx.fillStyle = col.traffic;
  for (let i = i0; i <= i1; i++) if (c.gapB[i] != null && c.gapB[i] < T.TRAFFIC_GAP_S) cx.fillRect(X(c.s[i]) - 0.5, top, Math.max(1, X(c.s[i] + c.ds) - X(c.s[i])) + 0.5, h1);
  // grid
  cx.strokeStyle = col.line; cx.fillStyle = col.mut;
  for (let v = vmin; v <= vmax; v += vmax - vmin > 160 ? 40 : 20) { const y = Y1(v); cx.beginPath(); cx.moveTo(padL, y); cx.lineTo(W - padR, y); cx.stroke(); cx.fillText(String(v), 4, y + 4); }
  const step = [50, 100, 200, 250, 500, 1000].find(s => (x1 - x0) / s < 9) || 1000;
  for (let s = Math.ceil(x0 / step) * step; s <= x1; s += step) { const x = X(s); cx.beginPath(); cx.moveTo(x, top); cx.lineTo(x, H - 20); cx.stroke(); cx.fillText(s + ' m', x + 3, H - 6); }
  cx.fillText('km/h', 4, top - 8); cx.fillText('Δ s', 4, top + h1 + gapH - 4);
  // corners
  for (const k of CMP.A.corners) {
    const x = X(k.apex); if (x < padL || x > W - padR) continue;
    cx.fillStyle = col.fg; cx.font = `600 11px ${css('--lab')}`; cx.fillText('T' + k.n, x - 7, top - 8);
    cx.strokeStyle = col.line; cx.setLineDash([3, 4]); cx.beginPath(); cx.moveTo(x, top); cx.lineTo(x, top + h1); cx.stroke(); cx.setLineDash([]);
  }
  cx.font = `500 11px ${css('--lab')}`;
  // speed lines
  const line = (arr, color, w) => { cx.strokeStyle = color; cx.lineWidth = w; cx.lineJoin = 'round'; cx.beginPath(); for (let i = i0; i <= i1; i++) { const x = X(c.s[i]), y = Y1(arr[i]); i === i0 ? cx.moveTo(x, y) : cx.lineTo(x, y); } cx.stroke(); };
  line(c.vA, col.a, 2); line(c.vB, col.b, 2);
  // delta panel
  cx.strokeStyle = col.mut; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(padL, y2c); cx.lineTo(W - padR, y2c); cx.stroke();
  cx.fillStyle = col.mut; cx.fillText('+' + dmax.toFixed(2), 4, y2c - h2 / 2 + 10); cx.fillText('−' + dmax.toFixed(2), 4, y2c + h2 / 2);
  for (const [sign, color] of [[1, col.loss], [-1, col.gain]]) {
    cx.fillStyle = color; cx.globalAlpha = 0.28; cx.beginPath(); cx.moveTo(X(c.s[i0]), y2c);
    for (let i = i0; i <= i1; i++) { const d = c.delta[i] - base; cx.lineTo(X(c.s[i]), sign * d > 0 ? Y2(c.delta[i]) : y2c); }
    cx.lineTo(X(c.s[i1]), y2c); cx.closePath(); cx.fill(); cx.globalAlpha = 1;
  }
  cx.strokeStyle = col.fg; cx.lineWidth = 1.6; cx.beginPath();
  for (let i = i0; i <= i1; i++) { const x = X(c.s[i]), y = Y2(c.delta[i]); i === i0 ? cx.moveTo(x, y) : cx.lineTo(x, y); } cx.stroke();
  // hover readout
  const ro2 = $('#readout');
  if (st.hover != null && st.hover > padL) {
    const S = x0 + (st.hover - padL) / (W - padL - padR) * (x1 - x0), i = Math.max(0, Math.min(c.s.length - 1, Math.round(S / c.ds)));
    cx.strokeStyle = col.fg; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(st.hover, top); cx.lineTo(st.hover, H - 20); cx.stroke();
    for (const [arr, color] of [[c.vA, col.a], [c.vB, col.b]]) { cx.fillStyle = color; cx.beginPath(); cx.arc(st.hover, Y1(arr[i]), 4, 0, 7); cx.fill(); }
    ro2.hidden = false;
    ro2.innerHTML = `<b>${r0(c.s[i])} m</b><span class="ra">A ${c.vA[i].toFixed(0)} km/h</span><span class="rb">B ${c.vB[i].toFixed(0)} km/h</span><span>Δ ${T.fmtDelta(c.delta[i])} s</span>${c.gapB[i] != null ? `<span>B gap ahead ${c.gapB[i].toFixed(2)} s</span>` : ''}`;
    const left = st.hover + 14 + 170 > W ? st.hover - 184 : st.hover + 14; ro2.style.left = left + 'px'; ro2.style.top = (top + 6) + 'px';
  } else ro2.hidden = true;
}

/* ---------------- events ---------------- */
async function onClick(e) {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const act = b.dataset.act, id = b.dataset.id;
  if (act === 'demo') return guard(async () => { b.disabled = true; await api.loadDemo(); st.ref = st.cmp = null; await refresh(); toast('Loaded 3 demo sessions (simulated data).'); b.disabled = false; });
  if (act === 'import') return importDialog();
  if (act === 'edit') return editDialog(id);
  if (act === 'del') {
    const m = st.sessions.find(x => x.id === id);
    if (!confirm(`Delete "${m?.name}"? Its laps and notes are removed for everyone.`)) return;
    return guard(async () => { await api.deleteSession(id); delete st.cache[id]; await refresh(); toast('Session deleted.'); });
  }
  if (act === 'swap') { [st.ref, st.cmp] = [st.cmp, st.ref]; return render(); }
  if (act === 'jira') return jiraDialog(+b.dataset.c);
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

/* ---------------- dialogs ---------------- */
function openDlg(html) { const d = $('#dlg'); d.innerHTML = html; d.showModal(); return d; }
const field = (id, label, val = '', type = 'text', extra = '') => `<label class="f"><span>${label}</span><input id="${id}" type="${type}" value="${esc(val)}" ${extra}></label>`;

function importDialog() {
  const d = openDlg(`<form method="dialog" class="dlg"><h2>Import telemetry</h2>
    <p class="muted">CSV from a data logger, lap timer app or racing sim. Needs <code>time_s</code> and <code>speed_kmh</code> (m/s and mph headers work too). Optional: <code>lap</code> to split laps, <code>gap_ahead_s</code> for traffic and dirty-air analysis.</p>
    <div class="row2">${field('i-name', 'Session name', '', 'text', 'required placeholder="FP1 · Driver A"')}${field('i-driver', 'Driver', '')}</div>
    <div class="row2">${field('i-track', 'Track', st.sessions[0]?.track || '')}${field('i-date', 'Date and time', localNow(), 'datetime-local')}</div>
    <label class="f"><span>CSV file</span><input id="i-file" type="file" accept=".csv,.txt,text/csv"></label>
    <label class="f"><span>…or paste the data</span><textarea id="i-text" rows="6" spellcheck="false" placeholder="time_s, speed_kmh, lap&#10;0.0, 212.4, 1&#10;0.1, 214.0, 1"></textarea></label>
    <p id="i-prev" class="prev" role="status"></p>
    <div class="dacts"><button type="button" data-act="close">Cancel</button><button type="button" class="pri" id="i-save" disabled>Save session</button></div></form>`);
  let parsed = null;
  const prev = () => {
    const txt = $('#i-text').value; parsed = null; $('#i-save').disabled = true; if (!txt.trim()) { $('#i-prev').textContent = ''; return; }
    try {
      const p = T.parseCSV(txt), laps = T.splitLaps(p), an = laps.map(T.analyzeLap), stt = T.sessionStats(an);
      parsed = laps; $('#i-save').disabled = false; $('#i-prev').className = 'prev ok';
      $('#i-prev').textContent = `${laps.length} lap${laps.length === 1 ? '' : 's'} found: ${an.map(a => T.fmtLap(a.T) + (stt.valid.includes(a.n) ? '' : ' (out/in)')).join(', ')} · ${an[0].corners.length} braking zones on lap ${an[0].n}${p.hasGap ? ' · gap-ahead channel found' : ''}.`;
    } catch (err) { $('#i-prev').className = 'prev bad'; $('#i-prev').textContent = err.message; }
  };
  $('#i-text').oninput = prev;
  $('#i-file').onchange = async e => { const f = e.target.files[0]; if (!f) return; $('#i-text').value = await f.text(); if (!$('#i-name').value) $('#i-name').value = f.name.replace(/\.[^.]+$/, ''); prev(); };
  $('#i-save').onclick = () => guard(async () => {
    if (!parsed) return; const name = $('#i-name').value.trim() || 'Untitled session';
    const meta = await api.saveSession({ meta: { name, driver: $('#i-driver').value.trim(), track: $('#i-track').value.trim(), date: $('#i-date').value, conditions: {}, notes: '', issue: '' }, laps: parsed });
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
    <div class="row2">${field('e-issue', 'Linked Jira issue', m.issue, 'text', 'placeholder="e.g. RACE-12"')}<span></span></div>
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
    await api.updateMeta(id, patch); if (st.cache[id]) st.cache[id].meta = { ...st.cache[id].meta, ...patch };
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
    ...(() => { const n = T.contextNotes(SA.meta, SB.meta); return n.length ? ['Context (correlation, not proof):', ...n.map(x => '- ' + x)] : []; })(),
    ...(link ? ['', 'Debrief page: ' + link] : []),
  ];
  const d = openDlg(`<form method="dialog" class="dlg"><h2>Create Jira task</h2>
    <label class="f"><span>Project</span><select id="j-proj"><option>Loading…</option></select></label>
    ${field('j-sum', 'Summary', summary)}
    <label class="f"><span>Description</span><textarea id="j-desc" rows="9">${esc(lines.join('\n'))}</textarea></label>
    ${inForge ? '' : '<p class="warn">Preview: in this standalone page no issue is created. Inside Atlassian the task is created in Jira as you.</p>'}
    <p id="j-msg" class="prev" role="status"></p>
    <div class="dacts"><button type="button" data-act="close">Close</button><button type="button" class="pri" id="j-go">Create task</button></div></form>`);
  guard(async () => { const ps = await jiraProjects(); $('#j-proj').innerHTML = ps.map(p => `<option value="${esc(p.key)}">${esc(p.name)} (${esc(p.key)})</option>`).join('') || '<option value="">No projects</option>'; });
  $('#j-go').onclick = () => guard(async () => {
    const key = $('#j-proj').value; if (!key) throw new Error('Pick a Jira project.');
    $('#j-go').disabled = true;
    const res = await createJiraIssue({ projectKey: key, summary: $('#j-sum').value.trim(), lines: $('#j-desc').value.split('\n') });
    if (res.preview) { $('#j-msg').className = 'prev ok'; $('#j-msg').textContent = `Preview only — this would create a task in ${key}.`; $('#j-go').disabled = false; return; }
    if (!SB.meta.issue) { await api.updateMeta(SB.meta.id, { issue: res.key }); SB.meta.issue = res.key; }
    $('#j-msg').className = 'prev ok'; $('#j-msg').innerHTML = `Created <b>${esc(res.key)}</b>. <button type="button" class="link" id="j-open">Open in Jira</button>`;
    $('#j-open').onclick = () => openIssue(res.key);
    refresh();
  });
}

/* ---------------- boot ---------------- */
shell();
guard(refresh);
