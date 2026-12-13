// Copied from ../src/shared/telemetry.js by `npm run sync`. Edit the original.
/* Race Debrief — telemetry engine.
   Shared by the Custom UI (bundled with esbuild), the Forge backend (Rovo actions)
   and the MCP server. Pure functions: no DOM, no Forge APIs, no Node APIs.

   The maths:
     acceleration  a(t) = dv/dt            central differences after light smoothing
     distance      s(t) = ∫ v dt           trapezoid rule
     time delta    Δ(s) = ∫ (1/v_B − 1/v_A) ds, read off the two laps' t(s) curves
     brake point   brake pedal > 8 % if logged, otherwise the onset of a(t) < threshold
     apex          where v′ changes sign from − to +: v′ = 0, v″ > 0 (minimum speed)
*/

export const G = 9.81;
export const TRAFFIC_GAP_S = 1.0;      // within 1 s of the car ahead counts as "in traffic" (dirty air)
const SECTORS = 20;                    // mini-sectors for the theoretical best lap
const round = (x, d) => { const p = 10 ** d; return Math.round(x * p) / p; };

/* ======================= CSV import ======================= */
const ALIASES = {
  t: ['t', 'time', 'time_s', 'timestamp', 'sec', 'seconds', 'session_time', 'elapsed_time', 'laptime_running'],
  v: ['v', 'speed', 'speed_kmh', 'kmh', 'kph', 'velocity', 'gps_speed', 'ground_speed', 'vehicle_speed', 'speed_gps'],
  vms: ['speed_ms', 'speed_m/s', 'v_ms'],
  vmph: ['speed_mph', 'mph'],
  lap: ['lap', 'lap_number', 'lapnumber', 'lap_no', 'lap_num', 'lap_#'],
  gap: ['gap', 'gap_ahead', 'gap_ahead_s', 'gap_s', 'interval', 'gap_to_car_ahead'],
  thr: ['throttle', 'throttle_pos', 'throttle_position', 'throttle_pct', 'tps', 'accelerator', 'gas', 'pedal_throttle'],
  brk: ['brake', 'brake_pos', 'brake_position', 'brake_pct', 'brake_pressure', 'brake_press', 'pedal_brake'],
  lat: ['lat', 'latitude', 'gps_lat', 'gps_latitude', 'position_lat'],
  lon: ['lon', 'lng', 'long', 'longitude', 'gps_lon', 'gps_long', 'gps_lng', 'gps_longitude', 'position_long'],
};
const CHANNELS = ['gap', 'thr', 'brk', 'lat', 'lon'];

function headerName(h) {
  const raw = String(h).toLowerCase().trim();
  const unit = ((raw.match(/[([]\s*([^)\]]+?)\s*[)\]]/) || [])[1] || '').replace(/\s/g, '');
  const name = raw.replace(/[([][^)\]]*[)\]]/g, '').trim().replace(/[\s\-.]+/g, '_').replace(/_+$/, '');
  return { name, unit };
}

export function parseCSV(text) {
  const all = String(text).split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#'));
  if (!all.length) throw new Error('The file is empty.');
  const sepOf = l => (l.includes('\t') ? '\t' : l.includes(';') ? ';' : l.includes(',') ? ',' : /\s+/);
  const isNumRow = l => { const s = sepOf(l); const c = l.split(s).map(x => x.trim().replace(/^"|"$/g, '')); return c.filter(x => x !== '' && isFinite(+(s === ';' || s === '\t' ? x.replace(',', '.') : x))).length >= 2; };
  const firstData = all.findIndex(isNumRow);
  if (firstData < 0) throw new Error('No numeric rows found.');
  const headerLine = firstData > 0 ? all[firstData - 1] : null;      // metadata lines above the header are skipped
  const sep = sepOf(all[firstData]);
  const decimalComma = sep === ';' || sep === '\t';
  const cells = l => l.split(sep).map(c => c.trim().replace(/^"|"$/g, ''));
  const num = c => (c === undefined || c === '' ? NaN : +(decimalComma ? String(c).replace(',', '.') : c));
  let idx = { t: 0, v: 1 }, vScale = 1, tScale = 1;
  if (headerLine) {
    idx = {};
    cells(headerLine).forEach((h, i) => {
      const { name, unit } = headerName(h);
      for (const [key, al] of Object.entries(ALIASES)) {
        if (!al.includes(name) || key in idx) continue;
        idx[key] = i;
        if (key === 'v' && /m\/s|mps/.test(unit)) vScale = 3.6;
        if (key === 'v' && /mph/.test(unit)) vScale = 1.609344;
        if (key === 't' && unit === 'ms') tScale = 0.001;
      }
    });
    if (!('v' in idx) && 'vms' in idx) { idx.v = idx.vms; vScale = 3.6; }
    if (!('v' in idx) && 'vmph' in idx) { idx.v = idx.vmph; vScale = 1.609344; }
    if (!('t' in idx) || !('v' in idx)) throw new Error('Could not find time and speed columns. Use a header like "time_s, speed_kmh" (optional: lap, gap_ahead_s, throttle, brake, lat, lon).');
  }
  const has = Object.fromEntries(['lap', ...CHANNELS].map(k => [k, k in idx]));
  if (has.lat !== has.lon) has.lat = has.lon = false;
  const rows = [];
  for (let i = firstData; i < all.length; i++) {
    const c = cells(all[i]);
    const t = num(c[idx.t]) * tScale, v = num(c[idx.v]) * vScale;
    if (!isFinite(t) || !isFinite(v)) continue;
    const r = { t, v };
    if (has.lap) r.lap = num(c[idx.lap]);
    for (const k of CHANNELS) if (has[k]) { const x = num(c[idx[k]]); r[k] = isFinite(x) ? x : null; }
    rows.push(r);
  }
  if (rows.length < 20) throw new Error('Need at least 20 rows of data.');
  // pedals: throttle in % → 0..1; brake (% or pressure) → 0..1 of its maximum
  if (has.thr) { const m = Math.max(...rows.map(r => r.thr ?? 0)); if (m > 1.5) rows.forEach(r => { if (r.thr != null) r.thr /= 100; }); }
  if (has.brk) { const m = Math.max(...rows.map(r => r.brk ?? 0)); if (m > 0) rows.forEach(r => { if (r.brk != null) r.brk /= m; }); }
  return { rows, hasLap: has.lap, hasGap: has.gap, has };
}

/* Split rows into laps: by the lap column, or where the clock restarts. Times are rebased to 0. */
export function splitLaps(parsed) {
  const { rows, hasLap } = parsed, has = parsed.has || { gap: parsed.hasGap };
  const chans = CHANNELS.filter(k => has[k]);
  const dig = { gap: 2, thr: 2, brk: 2, lat: 6, lon: 6 };
  const laps = [];
  let cur = null, prev = null;
  for (const r of rows) {
    const restart = prev && r.t < prev.t;
    if (!cur || restart || (hasLap && r.lap !== prev.lap)) {
      if (cur && !restart) cur.T = r.t - cur.t0;          // continuous logging: lap ends where the next starts
      cur = { n: hasLap && isFinite(r.lap) ? r.lap : laps.length + 1, t0: r.t, t: [], v: [] };
      for (const k of chans) cur[k] = [];
      laps.push(cur);
    }
    cur.t.push(round(r.t - cur.t0, 3)); cur.v.push(round(r.v, 2));
    for (const k of chans) cur[k].push(r[k] == null ? null : round(r[k], dig[k]));
    prev = r;
  }
  for (const l of laps) {
    if (l.T == null) { const n = l.t.length; l.T = l.t[n - 1] + (n > 1 ? l.t[n - 1] - l.t[n - 2] : 0); }
    l.T = round(l.T, 3); delete l.t0;
  }
  return laps.filter(l => l.t.length >= 20);
}

/* ======================= one lap ======================= */
function smooth(a, w) {
  const n = a.length, out = new Array(n);
  for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let j = Math.max(0, i - w); j <= Math.min(n - 1, i + w); j++) { s += a[j]; c++; } out[i] = s / c; }
  return out;
}

export function analyzeLap(lap) {
  const t = lap.t, n = t.length, raw = lap.v.map(x => x / 3.6);
  const v = smooth(raw, 2), v1 = smooth(raw, 1);
  const acc = v.map((_, i) => { const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1); return (v[b] - v[a]) / (t[b] - t[a] || 1e-9); }); // a = dv/dt
  const g = smooth(acc, 2).map(a => a / G);
  const s = [0]; for (let i = 1; i < n; i++) s.push(s[i - 1] + (v[i] + v[i - 1]) / 2 * (t[i] - t[i - 1]));       // s = ∫ v dt
  const brk = lap.brk || null, thr = lap.thr || null;

  const gmin = Math.min(...g), gmax = Math.max(...g);
  const thr0 = Math.max(0.3, 0.35 * Math.abs(gmin));                   // braking threshold adapts to the car
  const zones = []; let z = null;
  for (let i = 0; i < n; i++) {
    if (g[i] < -thr0) { if (!z) z = { i0: i, i1: i }; else z.i1 = i; }
    else if (z && t[i] - t[z.i1] > 0.3) { zones.push(z); z = null; }
  }
  if (z) zones.push(z);
  const corners = zones.filter(z => t[z.i1] - t[z.i0] >= 0.25).map((z, k) => {
    let b = z.i0;
    if (brk && brk[z.i0] != null && brk[z.i0] > 0.08) { while (b > 0 && (brk[b - 1] ?? 0) > 0.08 && t[z.i0] - t[b - 1] < 2) b--; }   // pedal onset
    else while (b > 0 && g[b - 1] < -0.25 * thr0 && t[z.i0] - t[b - 1] < 1.5) b--;                                                // decel onset
    let j = z.i1; while (j < n - 1 && !(g[j] < 0 && g[j + 1] >= 0) && t[j] - t[z.i1] < 4) j++;    // v′: − → +
    let a = j; for (let q = Math.max(z.i0, j - 5); q <= Math.min(n - 1, j + 5); q++) if (v1[q] < v1[a]) a = q;
    let pk = z.i0; for (let q = z.i0; q <= z.i1; q++) if (g[q] < g[pk]) pk = q;
    let fullThr = null;
    if (thr) { let q = a; while (q < n - 1 && (thr[q] ?? 0) < 0.95 && t[q] - t[a] < 8) q++; if ((thr[q] ?? 0) >= 0.95) fullThr = s[q] - s[a]; }
    return { n: k + 1, ib: b, ia: a, brake: s[b], vin: v[b] * 3.6, apex: s[a], vapex: v1[a] * 3.6, bzone: s[z.i1] - s[b], gpeak: -g[pk], fullThr };
  });
  let it = 0; v.forEach((x, i) => { if (x > v[it]) it = i; });
  let traffic = 0;
  if (lap.gap) for (let i = 1; i < n; i++) if (lap.gap[i] != null && lap.gap[i] < TRAFFIC_GAP_S) traffic += s[i] - s[i - 1];
  const dist = s[n - 1];
  return {
    n: lap.n, t, v, v1, g, s, gap: lap.gap || null, thr, brk, lat: lap.lat || null, lon: lap.lon || null,
    T: lap.T ?? t[n - 1], dist, corners, top: v[it] * 3.6, topAt: s[it], gmin, gmax, traffic: dist ? traffic / dist : 0,
  };
}

/* value of a channel at distance S along the lap (own distance units) */
function locate(an, S) {
  const s = an.s; if (S <= 0) return [0, 0, 0]; if (S >= s[s.length - 1]) return [s.length - 1, s.length - 1, 0];
  let lo = 0, hi = s.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (s[m] <= S) lo = m; else hi = m; }
  return [lo, hi, (S - s[lo]) / (s[hi] - s[lo] || 1)];
}
function at(an, S, arr) {
  if (!arr) return null;
  const [lo, hi, f] = locate(an, S), a = arr[lo], b = arr[hi];
  if (a == null || b == null) return a ?? b ?? null;
  return a + (b - a) * f;
}
const near = (an, S, arr) => (arr ? arr[locate(an, S)[0]] : null);

/* ======================= session ======================= */
export function sessionStats(analyses) {
  if (!analyses.length) return { valid: [], best: null };
  const dists = analyses.map(a => a.dist).sort((a, b) => a - b), dMed = dists[dists.length >> 1];
  const full = analyses.filter(a => Math.abs(a.dist - dMed) / dMed < 0.05);
  const bestT = Math.min(...full.map(a => a.T));
  const valid = full.filter(a => a.T <= bestT * 1.07);                 // the 107 % rule drops out- and in-laps
  const times = valid.map(a => a.T), mean = times.reduce((p, x) => p + x, 0) / (times.length || 1);
  const sd = Math.sqrt(times.reduce((p, x) => p + (x - mean) ** 2, 0) / (times.length || 1));
  const best = valid.find(a => a.T === bestT) || null;
  return { valid: valid.map(a => a.n), best: best ? best.n : null, bestT, mean, sd, theoretical: theoreticalBest(valid) };
}

/* best mini-sector times across laps, summed */
export function theoreticalBest(analyses, K = SECTORS) {
  if (!analyses.length) return null;
  const sectors = [];
  for (let k = 0; k < K; k++) {
    let best = Infinity, from = null;
    for (const a of analyses) {
      const t0 = at(a, a.dist * k / K, a.t), t1 = k === K - 1 ? a.T : at(a, a.dist * (k + 1) / K, a.t);
      if (t1 - t0 < best) { best = t1 - t0; from = a.n; }
    }
    sectors.push({ k: k + 1, t: best, lap: from });
  }
  return { T: sectors.reduce((p, x) => p + x.t, 0), sectors };
}

/* ======================= comparison: B against reference A ======================= */
export function compareLaps(A, B) {
  const L = A.dist, ds = 2, N = Math.floor(L / ds) + 1, kB = B.dist / L;      // B's distance is normalised to A's
  const pedals = !!(A.thr && B.thr), brakes = !!(A.brk && B.brk), gps = !!(A.lat && A.lon);
  const o = { s: [], tA: [], tB: [], vA: [], vB: [], gapA: [], gapB: [], thrA: [], thrB: [], brkA: [], brkB: [], lat: [], lon: [] };
  for (let i = 0; i < N; i++) {
    const S = Math.min(i * ds, L), SB = S * kB; o.s.push(S);
    o.tA.push(at(A, S, A.t)); o.vA.push(at(A, S, A.v) * 3.6); o.gapA.push(near(A, S, A.gap));
    o.tB.push(at(B, SB, B.t)); o.vB.push(at(B, SB, B.v) * 3.6); o.gapB.push(near(B, SB, B.gap));
    if (pedals) { o.thrA.push(at(A, S, A.thr)); o.thrB.push(at(B, SB, B.thr)); }
    if (brakes) { o.brkA.push(at(A, S, A.brk)); o.brkB.push(at(B, SB, B.brk)); }
    if (gps) { o.lat.push(at(A, S, A.lat)); o.lon.push(at(A, S, A.lon)); }
  }
  const delta = o.tB.map((x, i) => x - o.tA[i]);                     // > 0: B is behind
  const idx = S => Math.max(0, Math.min(N - 1, Math.round(S / ds)));
  const cs = A.corners;
  const corners = cs.map((c, i) => {
    const b0 = i === 0 ? 0 : (cs[i - 1].apex + c.apex) / 2, b1 = i === cs.length - 1 ? L : (c.apex + cs[i + 1].apex) / 2;
    const m = B.corners.map(x => ({ x, d: Math.abs(x.apex / kB - c.apex) })).sort((p, q) => p.d - q.d)[0];
    const mb = m && m.d < Math.max(60, 0.02 * L) ? m.x : null;
    const i0 = idx(b0), i1 = idx(b1), ia = idx(c.apex);
    const inTraffic = arr => { let k = 0, c2 = 0; for (let q = i0; q <= i1; q++) { c2++; if (arr[q] != null && arr[q] < TRAFFIC_GAP_S) k++; } return c2 ? k / c2 : 0; };
    return {
      n: c.n, from: b0, to: b1, apex: c.apex,
      loss: delta[i1] - delta[i0], lossEntry: delta[ia] - delta[i0], lossExit: delta[i1] - delta[ia],
      brakeA: c.brake, brakeB: mb ? mb.brake / kB : null, brakeDiff: mb ? mb.brake / kB - c.brake : null,
      apexA: c.vapex, apexB: mb ? mb.vapex : null, apexDiff: mb ? mb.vapex - c.vapex : null,
      gA: c.gpeak, gB: mb ? mb.gpeak : null, bzA: c.bzone, bzB: mb ? mb.bzone / kB : null, trafficA: inTraffic(o.gapA), trafficB: inTraffic(o.gapB),
      thrA: c.fullThr, thrB: mb ? mb.fullThr : null,
    };
  });
  for (const c of corners) c.causes = causes(c);
  const findings = corners.filter(c => c.loss > 0.04).sort((p, q) => q.loss - p.loss).slice(0, 4);
  const gains = corners.filter(c => c.loss < -0.04).sort((p, q) => p.loss - q.loss).slice(0, 3);
  return {
    L, ds, s: o.s, vA: o.vA, vB: o.vB, delta, gapA: o.gapA, gapB: o.gapB,
    thrA: pedals ? o.thrA : null, thrB: pedals ? o.thrB : null, brkA: brakes ? o.brkA : null, brkB: brakes ? o.brkB : null,
    lat: gps ? o.lat : null, lon: gps ? o.lon : null, corners, findings, gains, total: B.T - A.T,
  };
}

function causes(c) {
  const out = [], r = Math.round;
  if (c.brakeDiff != null && c.brakeDiff < -6) out.push(`brakes ${r(-c.brakeDiff)} m earlier`);
  if (c.brakeDiff != null && c.brakeDiff > 6 && c.loss > 0) out.push(`brakes ${r(c.brakeDiff)} m later but does not carry the speed`);
  if (c.apexDiff != null && c.apexDiff < -2) out.push(`${r(-c.apexDiff)} km/h slower at the apex (${r(c.apexB)} vs ${r(c.apexA)})`);
  if (c.gB != null && c.gA - c.gB > 0.25 && c.brakeDiff != null && c.brakeDiff < -6) out.push(`peak braking ${c.gB.toFixed(1)} g vs ${c.gA.toFixed(1)} g — not using the full grip on entry`);
  else if (c.gB != null && c.loss > 0 && c.lossEntry > c.lossExit && c.gA - c.gB > 0.15) out.push(`softer on the brakes: peak ${c.gB.toFixed(1)} g vs ${c.gA.toFixed(1)} g, braking zone ${r(c.bzB)} m vs ${r(c.bzA)} m`);
  if (c.thrA != null && c.thrB != null && c.thrB - c.thrA > 15 && c.lossExit > 0.02) out.push(`full throttle ${r(c.thrB - c.thrA)} m later after the apex (${r(c.thrB)} vs ${r(c.thrA)} m)`);
  else if (c.loss > 0 && c.lossExit > 0.03 && c.lossExit > c.lossEntry) out.push('most of the loss is on the exit — later or more cautious on the throttle');
  if (c.trafficB > 0.3) out.push(`within ${TRAFFIC_GAP_S} s of a car ahead for ${r(c.trafficB * 100)}% of this corner — dirty air may explain part of the loss`);
  return out;
}

/* ======================= context: conditions that may explain a difference ======================= */
export function contextNotes(a = {}, b = {}) {
  const ca = a.conditions || {}, cb = b.conditions || {}, wa = ca.weather || {}, wb = cb.weather || {}, out = [];
  const cmp = (x, y, lim, label, unit) => {
    if (x == null || y == null || x === '' || y === '' || Math.abs(x - y) < lim) return;
    out.push(`${label} was ${Math.abs(y - x).toFixed(0)} ${unit} ${y < x ? 'lower' : 'higher'} for B (${(+y).toFixed(0)} vs ${(+x).toFixed(0)} ${unit})`);
  };
  cmp(wa.temp, wb.temp, 4, 'Air temperature', '°C');
  cmp(ca.trackTemp, cb.trackTemp, 5, 'Track temperature', '°C');
  cmp(wa.wind, wb.wind, 12, 'Wind', 'km/h');
  if (ca.surface && cb.surface && ca.surface !== cb.surface) out.push(`Surface differs: ${ca.surface} for A, ${cb.surface} for B`);
  if ((wa.precip || 0) > 0.1 || (wb.precip || 0) > 0.1) out.push(`Rain recorded: ${(wa.precip || 0).toFixed(1)} mm/h for A, ${(wb.precip || 0).toFixed(1)} mm/h for B`);
  if (ca.tyre && cb.tyre && ca.tyre !== cb.tyre) out.push(`Different tyres: "${ca.tyre}" for A, "${cb.tyre}" for B`);
  if (ca.setup && cb.setup && ca.setup !== cb.setup) out.push(`Different setup: "${ca.setup}" for A, "${cb.setup}" for B`);
  return out;
}

/* ======================= fix tracking: did the action on a finding help? =======================
   A finding is stored on the session where it was found: { key, corner, loss, refId, lap, refLap, created }.
   The check compares that corner in the same driver's later sessions on the same track. */
export function bestLap(S) { return S.an.find(a => a.n === S.stats.best) || S.an[0]; }
function cornerLossAt(A, B, apexA) {
  const c = compareLaps(A, B);
  return c.corners.find(x => apexA >= x.from && apexA <= x.to) || null;
}
export function fixChecks(list) {
  const byId = Object.fromEntries(list.map(S => [S.meta.id, S])), out = [];
  for (const X of list) for (const f of X.meta.findings || []) {
    const ref = byId[f.refId];
    const item = { key: f.key || '', corner: f.corner, loss: f.loss, lap: f.lap, refLap: f.refLap, found: X.meta, ref: ref ? ref.meta : null, after: null, nowRef: null, vsBefore: null, verdict: 'waiting', ctx: [] };
    out.push(item);
    if (!ref) { item.verdict = 'reference deleted'; continue; }
    const later = list.filter(Y => Y !== X && Y.meta.driver === X.meta.driver && Y.meta.track === X.meta.track && (Y.meta.date || '') > (X.meta.date || ''))
      .sort((p, q) => (p.meta.date || '').localeCompare(q.meta.date || ''));
    if (!later.length) continue;
    const Y = later[later.length - 1], R = ref.an.find(a => a.n === f.refLap) || bestLap(ref), XL = X.an.find(a => a.n === f.lap) || bestLap(X), YL = bestLap(Y);
    const rc = R.corners.find(c => c.n === f.corner); if (!rc) continue;
    const now = cornerLossAt(R, YL, rc.apex), xApex = rc.apex * XL.dist / R.dist, vs = cornerLossAt(XL, YL, xApex);
    item.after = Y.meta; item.nowRef = now ? now.loss : null; item.vsBefore = vs ? vs.loss : null; item.ctx = contextNotes(X.meta, Y.meta);
    item.verdict = item.nowRef != null && item.nowRef <= 0.05 ? 'fixed' : item.vsBefore != null && item.vsBefore < -0.05 ? 'improved' : item.vsBefore != null && item.vsBefore > 0.05 ? 'worse' : 'no change';
  }
  return out;
}
/* context notes of a fix check: A is the session where it was found, B the later one */
export const fixCtx = c => c.replace(/ for B\b/g, ' afterwards').replace(/ for A\b/g, ' before');
export function fixText(f) {
  const head = `${f.key || 'No Jira issue yet'} · T${f.corner}: found in "${f.found.name}" (${fmtDelta(f.loss)} s vs "${f.ref ? f.ref.name : '?'}")`;
  if (!f.after) return `${head} — ${f.verdict === 'waiting' ? 'waiting for a newer session of the same driver on this track' : f.verdict}`;
  return `${head} → in "${f.after.name}": ${f.nowRef == null ? '?' : fmtDelta(f.nowRef)} s vs the reference, ${f.vsBefore == null ? '?' : fmtDelta(f.vsBefore)} s vs before — ${f.verdict.toUpperCase()}` +
    (f.ctx.length ? `. Conditions changed too: ${f.ctx.map(fixCtx).join('; ')}` : '');
}

/* ======================= weather (Open-Meteo, no API key) ======================= */
export function weatherUrl(lat, lon, isoDateTime) {
  const day = String(isoDateTime).slice(0, 10);
  const ageDays = (Date.now() - new Date(day).getTime()) / 864e5;
  const host = ageDays > 80 ? 'https://archive-api.open-meteo.com/v1/archive' : 'https://api.open-meteo.com/v1/forecast';
  return `${host}?latitude=${(+lat).toFixed(4)}&longitude=${(+lon).toFixed(4)}&start_date=${day}&end_date=${day}` +
    '&hourly=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,cloud_cover&timezone=auto';
}
export function pickWeather(json, isoDateTime) {
  const h = json && json.hourly; if (!h || !h.time || !h.time.length) throw new Error('No weather data for that date and place.');
  const want = String(isoDateTime).slice(0, 13);
  let i = h.time.findIndex(x => x.slice(0, 13) === want); if (i < 0) i = 12;
  const val = k => (h[k] && h[k][i] != null ? h[k][i] : null);
  return { temp: val('temperature_2m'), humidity: val('relative_humidity_2m'), precip: val('precipitation'), wind: val('wind_speed_10m'), cloud: val('cloud_cover'), time: h.time[i], source: 'Open-Meteo' };
}
export const geocodeUrl = q => `https://geocoding-api.open-meteo.com/v1/search?count=5&language=en&format=json&name=${encodeURIComponent(q)}`;

/* ======================= text ======================= */
export const fmtLap = T => (T == null || !isFinite(T) ? '—' : `${Math.floor(T / 60)}:${(T % 60).toFixed(3).padStart(6, '0')}`);
export const fmtDelta = d => (d >= 0 ? '+' : '−') + Math.abs(d).toFixed(3);
export const findingText = c => `T${c.n}: ${fmtDelta(c.loss)} s` + (c.causes.length ? ` — ${c.causes.join('; ')}` : '');

function contextFor(metaA, A, metaB, B) {
  const ctx = contextNotes(metaA, metaB);
  if (B.traffic > 0.05) ctx.push(`B spent ${Math.round(B.traffic * 100)}% of the lap within ${TRAFFIC_GAP_S} s of a car ahead (dirty air)`);
  if (A.traffic > 0.05) ctx.push(`A spent ${Math.round(A.traffic * 100)}% of the lap within ${TRAFFIC_GAP_S} s of a car ahead (dirty air)`);
  return ctx;
}

/* plain-text debrief (Rovo agent, MCP server) */
export function debriefText(metaA, A, metaB, B, cmp) {
  const lines = [];
  lines.push(`Reference A: ${metaA.name}, lap ${A.n} — ${fmtLap(A.T)}`);
  lines.push(`Compared B: ${metaB.name}, lap ${B.n} — ${fmtLap(B.T)} (${fmtDelta(cmp.total)} s)`);
  lines.push('');
  lines.push(cmp.findings.length ? 'Where B loses time (largest first):' : 'B loses no more than 0.04 s in any corner.');
  for (const c of cmp.findings) lines.push('- ' + findingText(c));
  if (cmp.gains.length) { lines.push(''); lines.push('Where B is faster:'); for (const c of cmp.gains) lines.push(`- T${c.n}: ${fmtDelta(c.loss)} s` + (c.apexDiff != null ? ` (apex ${Math.round(c.apexB)} vs ${Math.round(c.apexA)} km/h)` : '')); }
  const ctx = contextFor(metaA, A, metaB, B);
  if (ctx.length) { lines.push(''); lines.push('Context that may explain part of the difference (correlation, not proof):'); for (const x of ctx) lines.push('- ' + x); }
  lines.push(''); lines.push('Per corner (brake point m A/B · apex km/h A/B · time):');
  for (const c of cmp.corners) lines.push(`T${c.n}: ${Math.round(c.brakeA)}/${c.brakeB == null ? '—' : Math.round(c.brakeB)} · ${Math.round(c.apexA)}/${c.apexB == null ? '—' : Math.round(c.apexB)} · ${fmtDelta(c.loss)} s`);
  return lines.join('\n');
}

/* Confluence storage format (XHTML) — the debrief as real page content */
const x = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function debriefStorage(metaA, A, metaB, B, cmp, extra = {}) {
  const r0 = v => (v == null || !isFinite(v) ? '—' : String(Math.round(v)));
  const row = cells => '<tr>' + cells.map(c => `<td><p>${c}</p></td>`).join('') + '</tr>';
  const head = cells => '<tr>' + cells.map(c => `<th><p>${c}</p></th>`).join('') + '</tr>';
  const ca = metaA.conditions || {}, cb = metaB.conditions || {}, wa = ca.weather || {}, wb = cb.weather || {};
  const ctx = contextFor(metaA, A, metaB, B);
  return [
    `<p><strong>${x(metaB.name)}</strong> lap ${B.n} (${fmtLap(B.T)}) against reference <strong>${x(metaA.name)}</strong> lap ${A.n} (${fmtLap(A.T)}): <strong>${fmtDelta(cmp.total)} s</strong>.</p>`,
    '<h2>Where B loses time</h2>',
    cmp.findings.length ? '<ol>' + cmp.findings.map(c => `<li><p><strong>T${c.n}: ${fmtDelta(c.loss)} s</strong>${c.causes.length ? ' — ' + x(c.causes.join('; ')) : ''}</p></li>`).join('') + '</ol>' : '<p>No corner costs more than 0.04 s.</p>',
    cmp.gains.length ? '<h2>Where B is faster</h2><ul>' + cmp.gains.map(c => `<li><p>T${c.n}: ${fmtDelta(c.loss)} s</p></li>`).join('') + '</ul>' : '',
    ctx.length ? '<h2>Context (correlation, not proof)</h2><ul>' + ctx.map(c => `<li><p>${x(c)}</p></li>`).join('') + '</ul>' : '',
    '<h2>Corner by corner</h2><table><tbody>',
    head(['Corner', 'Brake A, m', 'Brake B, m', 'Apex A, km/h', 'Apex B, km/h', 'Time B − A, s']),
    ...cmp.corners.map(c => row([`T${c.n}`, r0(c.brakeA), r0(c.brakeB), r0(c.apexA), r0(c.apexB), fmtDelta(c.loss)])),
    '</tbody></table>',
    '<h2>Conditions</h2><table><tbody>',
    head(['', 'A', 'B']),
    row(['Air', wa.temp != null ? r0(wa.temp) + ' °C' : '—', wb.temp != null ? r0(wb.temp) + ' °C' : '—']),
    row(['Track', ca.trackTemp != null ? r0(ca.trackTemp) + ' °C' : '—', cb.trackTemp != null ? r0(cb.trackTemp) + ' °C' : '—']),
    row(['Surface', x(ca.surface || '—'), x(cb.surface || '—')]),
    row(['Tyres', x(ca.tyre || '—'), x(cb.tyre || '—')]),
    row(['Setup', x(ca.setup || '—'), x(cb.setup || '—')]),
    row(['Notes', x(metaA.notes || '—'), x(metaB.notes || '—')]),
    '</tbody></table>',
    extra.fixes && extra.fixes.length ? '<h2>Fix tracking</h2><ul>' + extra.fixes.map(f => `<li><p>${x(fixText(f))}</p></li>`).join('') + '</ul>' : '',
    `<p><em>Generated by Race Debrief${extra.when ? ' on ' + x(extra.when) : ''}. Brake points come from the pedal trace or a(t) = dv/dt, apexes from v′ = 0, corner times from Δ(s) = ∫(1/v_B − 1/v_A) ds.</em></p>`,
  ].join('');
}

/* CSV export (template, examples) */
export function sessionToCSV(laps) {
  const has = k => laps.some(l => l[k] && l[k].some(v => v != null));
  const cols = [['time_s', null], ['speed_kmh', null], ['lap', null], ...[['gap', 'gap_ahead_s'], ['thr', 'throttle'], ['brk', 'brake'], ['lat', 'lat'], ['lon', 'lon']].filter(([k]) => has(k))];
  const out = [cols.map(c => c[1] || c[0]).join(',')]; let t0 = 0;
  for (const l of laps) {
    for (let i = 0; i < l.t.length; i++) {
      const row = [round(t0 + l.t[i], 2), l.v[i], l.n];
      for (const [k] of cols.slice(3)) row.push(l[k] && l[k][i] != null ? (k === 'thr' || k === 'brk' ? Math.round(l[k][i] * 100) : l[k][i]) : '');
      out.push(row.join(','));
    }
    t0 += l.T;
  }
  return out.join('\n') + '\n';
}

/* ======================= demo data: simulated, not real team telemetry ======================= */
const TRACK = {
  name: 'Demo Circuit', L: 3600, lat: 52.2, lon: -0.88,
  //         dist, apex km/h, turn (deg, + right)
  corners: [[420, 88, 90], [900, 145, 45], [1230, 98, -70], [1760, 72, 150], [2200, 165, 30], [2640, 110, 80], [3080, 82, -120], [3400, 140, 60]],
};
let GEOM = null;
function trackGeometry() {                       // centreline from corner curvature, closed into a loop
  if (GEOM) return GEOM;
  const { L, corners } = TRACK, n = L;
  const R = corners.filter(c => c[2] > 0).reduce((p, c) => p + c[2], 0), Lf = corners.filter(c => c[2] < 0).reduce((p, c) => p - c[2], 0);
  const k = (360 + Lf) / R;                      // scale right-handers so the lap turns exactly 360°
  const kap = new Float64Array(n);
  for (const [d, v, deg] of corners) {
    const ang = (deg > 0 ? deg * k : deg) * Math.PI / 180, r = (v / 3.6) ** 2 / (1.8 * G), arc = Math.abs(ang) * r;
    const w = Math.max(20, arc);
    for (let s = Math.floor(d - w); s <= Math.ceil(d + w); s++) {
      const u = (s - d) / w; if (Math.abs(u) > 1) continue;
      kap[(s + n) % n] += ang / w * 0.5 * (1 + Math.cos(Math.PI * u));       // raised cosine with ∫ = ang
    }
  }
  const xs = [0], ys = [0]; let th = 0;
  for (let s = 1; s < n; s++) { th += kap[s - 1]; xs.push(xs[s - 1] + Math.sin(th)); ys.push(ys[s - 1] + Math.cos(th)); }
  const ex = xs[n - 1] + Math.sin(th) - xs[0], ey = ys[n - 1] + Math.cos(th) - ys[0];
  const m = 111320, lat = [], lon = [];
  for (let s = 0; s < n; s++) {
    const X = xs[s] - ex * s / n, Y = ys[s] - ey * s / n;
    lat.push(TRACK.lat + Y / m); lon.push(TRACK.lon + X / (m * Math.cos(TRACK.lat * Math.PI / 180)));
  }
  return (GEOM = { lat, lon });
}
function simLap(prof, rnd, opts = {}) {
  const { L, corners } = TRACK, n = L, vmax = 68 * (prof.vmax || 1);
  const nextC = new Int16Array(2 * n), prevC = new Int16Array(2 * n), sinceApex = new Float64Array(2 * n);
  const cap = new Float64Array(2 * n).fill(vmax);
  corners.forEach(([d, v], i) => {
    let f = 1 + (prof.apex?.[i] || 0) + rnd() * 0.012;
    if (opts.traffic && d >= opts.traffic[0] && d <= opts.traffic[1]) f -= 0.04;
    if (opts.cold) f *= opts.cold;
    cap[d] = cap[d + n] = (v / 3.6) * f;
  });
  for (let s = 0; s < 2 * n; s++) {
    const p = s % n; let k = corners.findIndex(([d]) => d >= p); if (k < 0) k = 0; nextC[s] = k;
    let j = -1; corners.forEach(([d], i) => { if (d <= p) j = i; });
    prevC[s] = j < 0 ? corners.length - 1 : j; sinceApex[s] = j < 0 ? p + n - corners[corners.length - 1][0] : p - corners[j][0];
  }
  const accN = v => Math.max(0.4, 8.5 * (1 - (v / vmax) ** 2));
  const acc = (v, s) => accN(v) * (sinceApex[s] < 160 ? (prof.exit?.[prevC[s]] || 1) : 1);
  const brk = (v, s) => (12.5 + 0.0016 * v * v) * (prof.brake?.[nextC[s]] || 1);
  const v = new Float64Array(2 * n); v[0] = opts.v0 || 40;
  for (let i = 0; i < 2 * n - 1; i++) v[i + 1] = Math.min(cap[i + 1], Math.sqrt(v[i] * v[i] + 2 * acc(v[i], i)));
  for (let i = 2 * n - 2; i >= 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] * v[i + 1] + 2 * brk(v[i + 1], i + 1)));
  const off = opts.outLap ? 0 : n, vs = Array.from(v.slice(off, off + n)).map(x => (opts.outLap ? x * 0.93 : x));
  // pedals from the speed profile: braking → brake pressure, accelerating → throttle relative to what the car can do
  const thr = [], brkp = [];
  for (let s = 0; s < n; s++) {
    const a = (vs[(s + 1) % n] ** 2 - vs[s] ** 2) / 2;
    if (a < -1) { brkp.push(Math.min(1, -a / 20)); thr.push(0); }
    else { brkp.push(0); const want = Math.min(1, Math.max(0.12, 0.12 + 0.88 * a / accN(vs[s]))); thr.push(Math.min(want, (thr[s - 1] ?? 0) + 0.025)); }   // pedal ramps up over ~40 m
  }
  return { vs, thr, brk: brkp };
}
function lapRows(sim, rnd, lapNo, t0, gapFn) {
  const { vs, thr, brk } = sim, n = vs.length, t = [0], g = trackGeometry();
  for (let i = 1; i < n; i++) t.push(t[i - 1] + 2 / (vs[i] + vs[i - 1]));
  const T = t[n - 1] + 2 / (vs[n - 1] + vs[0]), rows = [];
  for (let k = 0, j = 0; k * 0.1 < T; k++) {
    const tt = k * 0.1; while (j < n - 2 && t[j + 1] < tt) j++;
    const f = Math.min(1, Math.max(0, (tt - t[j]) / (t[j + 1] - t[j]))), vv = vs[j] + (vs[j + 1] - vs[j]) * f;
    const r = { t: round(t0 + tt, 2), v: round(vv * 3.6 + rnd() * 1.0, 1), lap: lapNo, thr: round(thr[j], 2), brk: round(brk[j], 2), lat: round(g.lat[j] + rnd() * 2e-6, 6), lon: round(g.lon[j] + rnd() * 3e-6, 6) };
    if (gapFn) r.gap = round(gapFn(j, rnd), 2);
    rows.push(r);
  }
  return { rows, T };
}
function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647 - 0.5; }
function buildSession(meta, prof, laps, seed, gapPlan) {
  const rnd = rng(seed); let t0 = 0, rows = [];
  laps.forEach((o, i) => {
    const sim = simLap(prof, rnd, o);
    const gapFn = gapPlan ? (s, r) => (o.traffic && s >= o.traffic[0] && s <= o.traffic[1] ? 0.65 + r() * 0.4 : 3 + Math.abs(r()) * 4 + (s / 900)) : null;
    const out = lapRows(sim, rnd, i + 1, t0, gapFn); rows = rows.concat(out.rows); t0 += out.T;
  });
  return { meta, laps: splitLaps({ rows, hasLap: true, has: { gap: !!gapPlan, thr: true, brk: true, lat: true, lon: true } }) };
}
export function demoSessions() {
  const base = { track: TRACK.name, lat: TRACK.lat, lon: TRACK.lon, demo: true };
  const list = [
    buildSession({ ...base, id: 'demo-fp1-a', name: 'FP1 · Driver A', driver: 'Driver A', date: '2026-11-14T10:30',
      conditions: { weather: { temp: 21, humidity: 55, precip: 0, wind: 9, cloud: 20, source: 'sample' }, trackTemp: 33, surface: 'dry', tyre: 'Soft (new)', setup: 'Baseline' },
      notes: 'Reference run. Car balanced, slight understeer in T6.', issue: '', findings: [] },
      {}, [{ outLap: true, v0: 15 }, {}, {}, {}], 11),
    buildSession({ ...base, id: 'demo-fp1-b', name: 'FP1 · Driver B', driver: 'Driver B', date: '2026-11-14T10:30',
      conditions: { weather: { temp: 22, humidity: 53, precip: 0, wind: 10, cloud: 20, source: 'sample' }, trackTemp: 34, surface: 'dry', tyre: 'Soft (new)', setup: 'Baseline' },
      notes: 'Rear felt nervous on entry to T4. Stuck behind car #12 on lap 3.', issue: '',
      findings: [{ key: '', corner: 4, loss: 0.287, refId: 'demo-fp1-a', refLap: 2, lap: 2, created: '2026-11-14T12:10' }] },
      { brake: { 3: 0.78, 6: 0.86 }, apex: { 1: -0.05 }, exit: { 5: 0.82 } }, [{ outLap: true, v0: 15 }, {}, { traffic: [1500, 2800] }, {}], 23, true),
    buildSession({ ...base, id: 'demo-fp2-b', name: 'FP2 · Driver B — rear wing +1', driver: 'Driver B', date: '2026-11-14T15:00',
      conditions: { weather: { temp: 14, humidity: 71, precip: 0, wind: 24, cloud: 90, source: 'sample' }, trackTemp: 21, surface: 'dry', tyre: 'Soft (used, 6 laps)', setup: 'Rear wing +1, brake bias 58% → 56%' },
      notes: 'Entry to T4 much more stable after the change. Track cold, tyres slow to warm up.', issue: '', findings: [] },
      { brake: { 3: 0.95, 6: 0.9 }, apex: { 1: -0.04 }, exit: { 5: 0.9 }, vmax: 0.99 }, [{ outLap: true, v0: 15, cold: 0.97 }, { cold: 0.985 }, {}, {}], 37, true),
  ];
  // the T4 finding records the loss exactly as the app measures it. It has no Jira key yet:
  // "Create Jira task" in fix tracking links it to a real issue on whatever site the demo runs on.
  const f = list[1].meta.findings[0], A = analyzeLap(list[0].laps[f.refLap - 1]), B = analyzeLap(list[1].laps[f.lap - 1]);
  const c = compareLaps(A, B).corners.find(x => x.n === f.corner); if (c) f.loss = round(c.loss, 3);
  return list;
}

/* Keep one lap under the storage limit (Forge KVS: 240 KiB per value) by halving the sample rate.
   Lap time T is kept exactly; analysis needs ~5 Hz or more, which a 100 Hz logger keeps easily. */
export const LAP_FIELDS = ['n', 'T', 't', 'v', ...CHANNELS];
export function fitLap(lap, maxChars = 200000) {
  let l = Object.fromEntries(LAP_FIELDS.filter(k => lap[k] != null).map(k => [k, lap[k]]));
  while (JSON.stringify(l).length > maxChars && l.t.length > 200) {
    const half = {};
    for (const [k, v] of Object.entries(l)) half[k] = Array.isArray(v) ? v.filter((_, i) => i % 2 === 0) : v;
    l = half;
  }
  return l;
}

/* Jira issue type for a finding: a standard (level 0) type, preferring "Task" in any site language.
   Never an epic (level 1) or a sub-task (level -1), whatever order Jira lists them in. */
export function pickIssueType(types = []) {
  const std = types.filter(t => !t.subtask && (t.hierarchyLevel == null ? !/epic|эпик/i.test(t.name) : t.hierarchyLevel === 0));
  return std.find(t => /^(task|задача|tâche|aufgabe|tarea|tarefa|attività|zadanie|görev)$/i.test(t.name.trim()))
    || std.find(t => /story|история/i.test(t.name)) || std[0] || null;
}
