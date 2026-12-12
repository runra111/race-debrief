/* race-debrief-mcp as a library: the same engine as the Forge app, plus file helpers.

   import { loadSession, compareFiles } from 'race-debrief-mcp';
   const s = loadSession('fp1.csv');            // { name, laps, an, stats }
   const c = compareFiles('fp1.csv', 'fp2.csv'); // { A, B, cmp, text }
*/
import { readFileSync, statSync } from 'node:fs';
import { basename, extname } from 'node:path';
import * as T from './telemetry.js';
export * from './telemetry.js';

const MAX_BYTES = 60 * 1024 * 1024;

export function readCSV(path) {
  const st = statSync(path);
  if (!st.isFile()) throw new Error(`${path} is not a file.`);
  if (st.size > MAX_BYTES) throw new Error(`${path} is larger than 60 MB.`);
  return readFileSync(path, 'utf8');
}

/* Parse, split into laps and analyse one CSV file. */
export function loadSession(path, name) {
  const parsed = T.parseCSV(readCSV(path)), laps = T.splitLaps(parsed);
  if (!laps.length) throw new Error('No complete laps found (each lap needs at least 20 rows).');
  const an = laps.map(T.analyzeLap);
  return { name: name || basename(path, extname(path)), path, has: parsed.has, laps, an, stats: T.sessionStats(an) };
}

export const pickLap = (S, n) => S.an.find(a => a.n === Number(n)) || S.an.find(a => a.n === S.stats.best) || S.an[0];

/* Compare lap B of file B with reference lap A of file A. */
export function compareFiles(pathA, pathB, { lapA, lapB, nameA, nameB } = {}) {
  const SA = loadSession(pathA, nameA), SB = loadSession(pathB, nameB);
  const A = pickLap(SA, lapA), B = pickLap(SB, lapB), cmp = T.compareLaps(A, B);
  return { SA, SB, A, B, cmp, text: T.debriefText({ name: SA.name }, A, { name: SB.name }, B, cmp) };
}

const r = (x, d = 1) => (x == null || !isFinite(x) ? null : Math.round(x * 10 ** d) / 10 ** d);

/* Plain JSON for code and notebooks: no raw sample arrays, only the results. */
export function sessionJSON(S) {
  return {
    name: S.name, channels: Object.keys(S.has || {}).filter(k => S.has[k]),
    stats: { bestLap: S.stats.best, bestTime: r(S.stats.bestT, 3), validLaps: S.stats.valid, mean: r(S.stats.mean, 3), sd: r(S.stats.sd, 3), theoretical: r(S.stats.theoretical?.T, 3) },
    laps: S.an.map(a => ({
      lap: a.n, time: r(a.T, 3), valid: S.stats.valid.includes(a.n), distance: r(a.dist, 0), topSpeed: r(a.top), maxBrakingG: r(-a.gmin, 2), traffic: r(a.traffic, 2),
      corners: a.corners.map(c => ({ corner: c.n, brakePoint: r(c.brake, 0), entrySpeed: r(c.vin), apexAt: r(c.apex, 0), apexSpeed: r(c.vapex), brakingZone: r(c.bzone, 0), peakG: r(c.gpeak, 2), fullThrottleAfterApex: r(c.fullThr, 0) })),
    })),
  };
}
export function compareJSON(res) {
  const { SA, SB, A, B, cmp } = res;
  return {
    reference: { session: SA.name, lap: A.n, time: r(A.T, 3) }, compared: { session: SB.name, lap: B.n, time: r(B.T, 3) }, gap: r(cmp.total, 3),
    corners: cmp.corners.map(c => ({ corner: c.n, loss: r(c.loss, 3), lossEntry: r(c.lossEntry, 3), lossExit: r(c.lossExit, 3), brakeA: r(c.brakeA, 0), brakeB: r(c.brakeB, 0), apexSpeedA: r(c.apexA), apexSpeedB: r(c.apexB), peakGA: r(c.gA, 2), peakGB: r(c.gB, 2), fullThrottleA: r(c.thrA, 0), fullThrottleB: r(c.thrB, 0), causes: c.causes })),
    findings: cmp.findings.map(c => c.n), gains: cmp.gains.map(c => c.n),
  };
}
