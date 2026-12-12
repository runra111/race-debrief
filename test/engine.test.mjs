import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../src/shared/telemetry.js';

const demo = T.demoSessions();
const an = s => s.laps.map(T.analyzeLap);

test('demo laps: sensible lap times, corners and the 107% rule', () => {
  for (const s of demo) {
    const A = an(s), st = T.sessionStats(A);
    console.log(s.meta.name, A.map(a => T.fmtLap(a.T) + ' ' + a.corners.length + 'c ' + Math.round(a.dist) + 'm').join(' | '), 'best', st.best, 'valid', st.valid, 'sd', st.sd.toFixed(3), 'theo', T.fmtLap(st.theoretical.T));
    assert.ok(!st.valid.includes(1), 'out lap must be excluded');
    for (const a of A.slice(1)) { assert.equal(a.corners.length, 8); assert.ok(Math.abs(a.dist - 3600) < 40); }
    assert.ok(st.theoretical.T <= st.bestT + 1e-9);
  }
});

test('comparison finds the planted problems', () => {
  const A = an(demo[0]), B = an(demo[1]);
  const a = A[T.sessionStats(A).best - 1], b = B[T.sessionStats(B).best - 1];
  const c = T.compareLaps(a, b);
  console.log(T.debriefText(demo[0].meta, a, demo[1].meta, b, c));
  const sum = c.corners.reduce((p, x) => p + x.loss, 0);
  assert.ok(Math.abs(sum - c.delta[c.delta.length - 1]) < 1e-9, 'corner losses add up to the total');
  const top = c.findings.map(f => f.n);
  assert.ok(top.includes(4), 'T4 braking problem found');
  assert.ok(c.corners[3].brakeDiff < -5, 'T4 brakes earlier');
  assert.ok(c.corners[1].apexDiff < -2, 'T2 apex slower');
});

test('traffic lap is flagged', () => {
  const B = an(demo[1]);
  console.log('traffic per lap', B.map(b => b.traffic.toFixed(2)));
  assert.ok(B[2].traffic > 0.2 && B[3].traffic < 0.05);
});

test('CSV round trip with header and decimal commas', () => {
  const csv = 'time_s;speed_kmh;lap\n' + Array.from({ length: 60 }, (_, i) => `${(i * 0.1).toFixed(1).replace('.', ',')};${(100 + i).toString()},5;${i < 30 ? 1 : 2}`).join('\n');
  const laps = T.splitLaps(T.parseCSV(csv));
  assert.equal(laps.length, 2); assert.equal(laps[1].t[0], 0); assert.equal(laps[0].v[0], 100.5);
  assert.throws(() => T.parseCSV('a,b\n1,2'), /time and speed/);
});
