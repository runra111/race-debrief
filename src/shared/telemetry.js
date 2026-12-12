/* Race Debrief — telemetry engine.
   Shared by the Custom UI (bundled with esbuild) and the Forge backend (Rovo actions).
   Pure functions, no DOM, no Forge APIs.

   The maths:
     acceleration  a(t) = dv/dt            central differences after light smoothing
     distance      s(t) = ∫ v dt           trapezoid rule
     time delta    Δ(s) = ∫ (1/v_B − 1/v_A) ds, read off the two laps' t(s) curves
     brake point   where a(t) first drops below the braking threshold (onset walked back)
     apex          where v′ changes sign from − to +: v′ = 0, v″ > 0 (minimum speed)
*/

export const G = 9.81;
export const TRAFFIC_GAP_S = 1.0;      // within 1 s of the car ahead counts as "in traffic" (dirty air)
const SECTORS = 20;                    // mini-sectors for the theoretical best lap

/* ---------------- CSV import ---------------- */
const ALIASES = {
  t: ['t', 'time', 'time_s', 'timestamp', 'sec', 'seconds', 'session_time'],
  v: ['v', 'speed', 'speed_kmh', 'kmh', 'speed_km/h', 'velocity', 'gps_speed'],
  vms: ['speed_ms', 'speed_m/s', 'v_ms'],
  vmph: ['speed_mph', 'mph'],
  lap: ['lap', 'lap_number', 'lapnumber', 'lap_no', 'lap_num'],
  gap: ['gap', 'gap_ahead', 'gap_ahead_s', 'gap_s', 'interval', 'gap_to_car_ahead'],
};

export function parseCSV(text) {
  const lines = String(text).split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#'));
  if (!lines.length) throw new Error('The file is empty.');
  const first = lines[0];
  const sep = first.includes('\t') ? '\t' : first.includes(';') ? ';' : first.includes(',') ? ',' : /\s+/;
  const decimalComma = sep === ';' || sep === '\t';
  const cells = l => l.split(sep).map(c => c.trim().replace(/^"|"$/g, ''));
  const num = c => (c === undefined || c === '' ? NaN : +(decimalComma ? String(c).replace(',', '.') : c));
  const head = cells(first);
  let start = 0, idx = { t: 0, v: 1 }, scale = 1;
  if (!head.every(c => isFinite(num(c)) && c !== '')) {
    start = 1; idx = {};
    head.forEach((h, i) => {
      const k = h.toLowerCase().replace(/\s+/g, '_');
      for (const [key, al] of Object.entries(ALIASES)) if (al.includes(k) && !(key in idx)) idx[key] = i;
    });
    if (!('v' in idx) && 'vms' in idx) { idx.v = idx.vms; scale = 3.6; }
    if (!('v' in idx) && 'vmph' in idx) { idx.v = idx.vmph; scale = 1.609344; }
    if (!('t' in idx) || !('v' in idx)) throw new Error('Could not find time and speed columns. Use a header like "time_s, speed_kmh" (optional: lap, gap_ahead_s).');
  }
  const hasLap = 'lap' in idx, hasGap = 'gap' in idx, rows = [];
  for (let i = start; i < lines.length; i++) {
    const c = cells(lines[i]);
    const t = num(c[idx.t]), v = num(c[idx.v]) * scale;
    if (!isFinite(t) || !isFinite(v)) continue;
    const r = { t, v };
    if (hasLap) r.lap = num(c[idx.lap]);
    if (hasGap) { const g = num(c[idx.gap]); r.gap = isFinite(g) ? g : null; }
    rows.push(r);
  }
  if (rows.length < 20) throw new Error('Need at least 20 rows of data.');
  return { rows, hasLap, hasGap };
}

/* Split rows into laps: by the lap column, or where the clock restarts. Times are rebased to 0. */
export function splitLaps({ rows, hasLap, hasGap }) {
  const laps = [];
  let cur = null, prev = null;
  for (const r of rows) {
    const restart = prev && r.t < prev.t;
    if (!cur || restart || (hasLap && r.lap !== prev.lap)) {
      if (cur && !restart) cur.T = r.t - cur.t0;          // continuous logging: lap ends where the next starts
      cur = { n: hasLap && isFinite(r.lap) ? r.lap : laps.length + 1, t0: r.t, t: [], v: [], gap: hasGap ? [] : null };
      laps.push(cur);
    }
    cur.t.push(round(r.t - cur.t0, 3)); cur.v.push(round(r.v, 2));
    if (hasGap) cur.gap.push(r.gap == null ? null : round(r.gap, 2));
    prev = r;
  }
  for (const l of laps) {
    if (l.T == null) { const n = l.t.length; l.T = l.t[n - 1] + (n > 1 ? l.t[n - 1] - l.t[n - 2] : 0); }
    l.T = round(l.T, 3); delete l.t0;
  }
  return laps.filter(l => l.t.length >= 20);
}

/* ---------------- one lap ---------------- */
const round = (x, d) => { const p = 10 ** d; return Math.round(x * p) / p; };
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

  const gmin = Math.min(...g), gmax = Math.max(...g);
  const thr = Math.max(0.3, 0.35 * Math.abs(gmin));                    // braking threshold adapts to the car
  const zones = []; let z = null;
  for (let i = 0; i < n; i++) {
    if (g[i] < -thr) { if (!z) z = { i0: i, i1: i }; else z.i1 = i; }
    else if (z && t[i] - t[z.i1] > 0.3) { zones.push(z); z = null; }
  }
  if (z) zones.push(z);
  const corners = zones.filter(z => t[z.i1] - t[z.i0] >= 0.25).map((z, k) => {
    let b = z.i0; while (b > 0 && g[b - 1] < -0.25 * thr && t[z.i0] - t[b - 1] < 1.5) b--;      // brake onset
    let j = z.i1; while (j < n - 1 && !(g[j] < 0 && g[j + 1] >= 0) && t[j] - t[z.i1] < 4) j++;    // v′: − → +
    let a = j; for (let q = Math.max(z.i0, j - 5); q <= Math.min(n - 1, j + 5); q++) if (v1[q] < v1[a]) a = q;
    let pk = z.i0; for (let q = z.i0; q <= z.i1; q++) if (g[q] < g[pk]) pk = q;
    return { n: k + 1, ib: b, ia: a, brake: s[b], vin: v[b] * 3.6, apex: s[a], vapex: v1[a] * 3.6, bzone: s[z.i1] - s[b], gpeak: -g[pk] };
  });
  let it = 0; v.forEach((x, i) => { if (x > v[it]) it = i; });
  let traffic = 0;
  if (lap.gap) for (let i = 1; i < n; i++) if (lap.gap[i] != null && lap.gap[i] < TRAFFIC_GAP_S) traffic += s[i] - s[i - 1];
  const dist = s[n - 1];
  return { n: lap.n, t, v, v1, g, s, gap: lap.gap || null, T: lap.T ?? t[n - 1], dist, corners, top: v[it] * 3.6, topAt: s[it], gmin, gmax, traffic: dist ? traffic / dist : 0 };
}

/* time at a distance along the lap (own distance units) */
function at(an, S, arr) {
  const s = an.s; if (S <= 0) return arr[0]; if (S >= s[s.length - 1]) return arr[arr.length - 1];
  let lo = 0, hi = s.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (s[m] <= S) lo = m; else hi = m; }
  const f = (S - s[lo]) / (s[hi] - s[lo] || 1);
  return arr[lo] + (arr[hi] - arr[lo]) * f;
}
function gapAt(an, S) {
  if (!an.gap) return null;
  const s = an.s; let lo = 0, hi = s.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (s[m] <= S) lo = m; else hi = m; }
  return an.gap[lo];
}

/* ---------------- session ---------------- */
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

/* ---------------- comparison: B against reference A ---------------- */
export function compareLaps(A, B) {
  const L = A.dist, ds = 2, N = Math.floor(L / ds) + 1, kB = B.dist / L;      // B's distance is normalised to A's
  const s = [], tA = [], tB = [], vA = [], vB = [], gapB = [], gapA = [];
  for (let i = 0; i < N; i++) {
    const S = Math.min(i * ds, L); s.push(S);
    tA.push(at(A, S, A.t)); vA.push(at(A, S, A.v) * 3.6); gapA.push(gapAt(A, S));
    tB.push(at(B, S * kB, B.t)); vB.push(at(B, S * kB, B.v) * 3.6); gapB.push(gapAt(B, S * kB));
  }
  const delta = tB.map((x, i) => x - tA[i]);                          // > 0: B is behind
  const idx = S => Math.max(0, Math.min(N - 1, Math.round(S / ds)));
  const cs = A.corners;
  const corners = cs.map((c, i) => {
    const b0 = i === 0 ? 0 : (cs[i - 1].apex + c.apex) / 2, b1 = i === cs.length - 1 ? L : (c.apex + cs[i + 1].apex) / 2;
    const m = B.corners.map(x => ({ x, d: Math.abs(x.apex / kB - c.apex) })).sort((p, q) => p.d - q.d)[0];
    const mb = m && m.d < Math.max(60, 0.02 * L) ? m.x : null;
    const i0 = idx(b0), i1 = idx(b1), ia = idx(c.apex);
    const inTraffic = arr => { let k = 0, c2 = 0; for (let q = i0; q <= i1; q++) { c2++; if (arr[q] != null && arr[q] < TRAFFIC_GAP_S) k++; } return c2 ? k / c2 : 0; };
    return {
      n: c.n, from: b0, to: b1,
      loss: delta[i1] - delta[i0], lossEntry: delta[ia] - delta[i0], lossExit: delta[i1] - delta[ia],
      brakeA: c.brake, brakeB: mb ? mb.brake / kB : null, brakeDiff: mb ? mb.brake / kB - c.brake : null,
      apexA: c.vapex, apexB: mb ? mb.vapex : null, apexDiff: mb ? mb.vapex - c.vapex : null,
      gA: c.gpeak, gB: mb ? mb.gpeak : null, trafficA: inTraffic(gapA), trafficB: inTraffic(gapB),
    };
  });
  for (const c of corners) c.causes = causes(c);
  const findings = corners.filter(c => c.loss > 0.04).sort((p, q) => q.loss - p.loss).slice(0, 4);
  const gains = corners.filter(c => c.loss < -0.04).sort((p, q) => p.loss - q.loss).slice(0, 3);
  return { L, ds, s, vA, vB, delta, gapB, gapA, corners, findings, gains, total: B.T - A.T };
}

function causes(c) {
  const out = [], r = Math.round;
  if (c.brakeDiff != null && c.brakeDiff < -6) out.push(`brakes ${r(-c.brakeDiff)} m earlier`);
  if (c.brakeDiff != null && c.brakeDiff > 6 && c.loss > 0) out.push(`brakes ${r(c.brakeDiff)} m later but does not carry the speed`);
  if (c.apexDiff != null && c.apexDiff < -2) out.push(`${r(-c.apexDiff)} km/h slower at the apex (${r(c.apexB)} vs ${r(c.apexA)})`);
  if (c.gB != null && c.gA - c.gB > 0.25 && c.brakeDiff != null && c.brakeDiff < -6) out.push(`peak braking ${c.gB.toFixed(1)} g vs ${c.gA.toFixed(1)} g — not using the full grip on entry`);
  if (c.loss > 0 && c.lossExit > 0.03 && c.lossExit > c.lossEntry) out.push('most of the loss is on the exit — later or more cautious on the throttle');
  if (c.trafficB > 0.3) out.push(`within ${TRAFFIC_GAP_S} s of a car ahead for ${r(c.trafficB * 100)}% of this corner — dirty air may explain part of the loss`);
  return out;
}

/* ---------------- context: conditions that may explain a difference ---------------- */
export function contextNotes(a = {}, b = {}) {
  const ca = a.conditions || {}, cb = b.conditions || {}, wa = ca.weather || {}, wb = cb.weather || {}, out = [];
  const cmp = (x, y, lim, label, unit) => {
    if (x == null || y == null || Math.abs(x - y) < lim) return;
    out.push(`${label} was ${Math.abs(y - x).toFixed(0)} ${unit} ${y < x ? 'lower' : 'higher'} for B (${(+y).toFixed(0)} vs ${(+x).toFixed(0)} ${unit})`);
  };
  cmp(wa.temp, wb.temp, 4, 'Air temperature', '°C');
  cmp(ca.trackTemp, cb.trackTemp, 5, 'Track temperature', '°C');
  cmp(wa.wind, wb.wind, 12, 'Wind', 'km/h');
  if (ca.surface && cb.surface && ca.surface !== cb.surface) out.push(`Surface differs: ${ca.surface} for A, ${cb.surface} for B`);
  if ((wa.precip || 0) > 0.1 || (wb.precip || 0) > 0.1) out.push(`Rain recorded: ${(wa.precip || 0).toFixed(1)} mm/h for A, ${(wb.precip || 0).toFixed(1)} mm/h for B`);
  if (ca.tyre && cb.tyre && ca.tyre !== cb.tyre) out.push(`Different tyres: "${ca.tyre}" vs "${cb.tyre}"`);
  if (ca.setup && cb.setup && ca.setup !== cb.setup) out.push(`Different setup: "${ca.setup}" vs "${cb.setup}"`);
  return out;
}

/* ---------------- weather (Open-Meteo, no API key) ---------------- */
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

/* ---------------- text ---------------- */
export const fmtLap = T => (T == null || !isFinite(T) ? '—' : `${Math.floor(T / 60)}:${(T % 60).toFixed(3).padStart(6, '0')}`);
export const fmtDelta = d => (d >= 0 ? '+' : '−') + Math.abs(d).toFixed(3);

export function findingText(c) {
  return `T${c.n}: ${fmtDelta(c.loss)} s` + (c.causes.length ? ` — ${c.causes.join('; ')}` : '');
}

/* plain-text debrief, used by the Rovo agent */
export function debriefText(metaA, A, metaB, B, cmp) {
  const lines = [];
  lines.push(`Reference A: ${metaA.name}, lap ${A.n} — ${fmtLap(A.T)}`);
  lines.push(`Compared B: ${metaB.name}, lap ${B.n} — ${fmtLap(B.T)} (${fmtDelta(cmp.total)} s)`);
  lines.push('');
  lines.push(cmp.findings.length ? 'Where B loses time (largest first):' : 'B loses no more than 0.04 s in any corner.');
  for (const c of cmp.findings) lines.push('- ' + findingText(c));
  if (cmp.gains.length) { lines.push(''); lines.push('Where B is faster:'); for (const c of cmp.gains) lines.push(`- T${c.n}: ${fmtDelta(c.loss)} s` + (c.apexDiff != null ? ` (apex ${Math.round(c.apexB)} vs ${Math.round(c.apexA)} km/h)` : '')); }
  const ctx = contextNotes(metaA, metaB);
  if (B.traffic > 0.05) ctx.push(`B spent ${Math.round(B.traffic * 100)}% of the lap within ${TRAFFIC_GAP_S} s of a car ahead (dirty air)`);
  if (ctx.length) { lines.push(''); lines.push('Context that may explain part of the difference (correlation, not proof):'); for (const x of ctx) lines.push('- ' + x); }
  lines.push(''); lines.push('Per corner (brake point m A/B · apex km/h A/B · time):');
  for (const c of cmp.corners) lines.push(`T${c.n}: ${Math.round(c.brakeA)}/${c.brakeB == null ? '—' : Math.round(c.brakeB)} · ${Math.round(c.apexA)}/${c.apexB == null ? '—' : Math.round(c.apexB)} · ${fmtDelta(c.loss)} s`);
  return lines.join('\n');
}

/* ---------------- demo data: simulated, not real team telemetry ---------------- */
const TRACK = {
  name: 'Demo Circuit', L: 3600, lat: 52.07, lon: -1.02,
  corners: [[420, 88], [900, 145], [1230, 98], [1760, 72], [2200, 165], [2640, 110], [3080, 82], [3400, 140]],
};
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
  const acc = (v, s) => Math.max(0.4, 8.5 * (1 - (v / vmax) ** 2)) * (sinceApex[s] < 160 ? (prof.exit?.[prevC[s]] || 1) : 1);
  const brk = (v, s) => (12.5 + 0.0016 * v * v) * (prof.brake?.[nextC[s]] || 1);
  const v = new Float64Array(2 * n); v[0] = opts.v0 || 40;
  for (let i = 0; i < 2 * n - 1; i++) v[i + 1] = Math.min(cap[i + 1], Math.sqrt(v[i] * v[i] + 2 * acc(v[i], i)));
  for (let i = 2 * n - 2; i >= 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] * v[i + 1] + 2 * brk(v[i + 1], i + 1)));
  return opts.outLap ? Array.from(v.slice(0, n)).map(x => x * 0.93) : Array.from(v.slice(n, 2 * n));
}
function lapRows(vs, rnd, lapNo, t0, gapFn) {
  const n = vs.length, t = [0];
  for (let i = 1; i < n; i++) t.push(t[i - 1] + 2 / (vs[i] + vs[i - 1]));
  const T = t[n - 1] + 2 / (vs[n - 1] + vs[0]), rows = [];
  for (let k = 0, j = 0; k * 0.1 < T; k++) {
    const tt = k * 0.1; while (j < n - 2 && t[j + 1] < tt) j++;
    const f = Math.min(1, Math.max(0, (tt - t[j]) / (t[j + 1] - t[j]))), vv = vs[j] + (vs[j + 1] - vs[j]) * f;
    const r = { t: round(t0 + tt, 2), v: round(vv * 3.6 + rnd() * 1.0, 1), lap: lapNo };
    if (gapFn) r.gap = round(gapFn(j, rnd), 2);
    rows.push(r);
  }
  return { rows, T };
}
function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647 - 0.5; }
function buildSession(meta, prof, laps, seed, gapPlan) {
  const rnd = rng(seed); let t0 = 0, rows = [];
  laps.forEach((o, i) => {
    const vs = simLap(prof, rnd, o);
    const gapFn = gapPlan ? (s, r) => (o.traffic && s >= o.traffic[0] && s <= o.traffic[1] ? 0.65 + r() * 0.4 : 3 + Math.abs(r()) * 4 + (s / 900)) : null;
    const out = lapRows(vs, rnd, i + 1, t0, gapFn); rows = rows.concat(out.rows); t0 += out.T;
  });
  return { meta, laps: splitLaps({ rows, hasLap: true, hasGap: !!gapPlan }) };
}
export function demoSessions() {
  const base = { track: TRACK.name, lat: TRACK.lat, lon: TRACK.lon, demo: true };
  return [
    buildSession({ ...base, id: 'demo-fp1-a', name: 'FP1 · Driver A', driver: 'Driver A', date: '2026-11-14T10:30',
      conditions: { weather: { temp: 21, humidity: 55, precip: 0, wind: 9, cloud: 20, source: 'sample' }, trackTemp: 33, surface: 'dry', tyre: 'Soft (new)', setup: 'Baseline' },
      notes: 'Reference run. Car balanced, slight understeer in T6.', issue: '' },
      {}, [{ outLap: true, v0: 15 }, {}, {}, {}], 11),
    buildSession({ ...base, id: 'demo-fp1-b', name: 'FP1 · Driver B', driver: 'Driver B', date: '2026-11-14T10:30',
      conditions: { weather: { temp: 22, humidity: 53, precip: 0, wind: 10, cloud: 20, source: 'sample' }, trackTemp: 34, surface: 'dry', tyre: 'Soft (new)', setup: 'Baseline' },
      notes: 'Rear felt nervous on entry to T4. Stuck behind car #12 on lap 3.', issue: '' },
      { brake: { 3: 0.78, 6: 0.86 }, apex: { 1: -0.05 }, exit: { 5: 0.82 } }, [{ outLap: true, v0: 15 }, {}, { traffic: [1500, 2800] }, {}], 23, true),
    buildSession({ ...base, id: 'demo-fp2-b', name: 'FP2 · Driver B — rear wing +1', driver: 'Driver B', date: '2026-11-14T15:00',
      conditions: { weather: { temp: 14, humidity: 71, precip: 0, wind: 24, cloud: 90, source: 'sample' }, trackTemp: 21, surface: 'dry', tyre: 'Soft (used, 6 laps)', setup: 'Rear wing +1, brake bias 58% → 56%' },
      notes: 'Entry to T4 much more stable after the change. Track cold, tyres slow to warm up.', issue: 'RACE-12' },
      { brake: { 3: 0.95, 6: 0.9 }, apex: { 1: -0.04 }, exit: { 5: 0.9 }, vmax: 0.99 }, [{ outLap: true, v0: 15, cold: 0.97 }, { cold: 0.985 }, {}, {}], 37, true),
  ];
}
