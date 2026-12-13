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

test('fix tracking: the demo T4 finding (no Jira key yet) is checked against the later FP2 session', () => {
  const list = demo.map(s => { const an = s.laps.map(T.analyzeLap); return { meta: s.meta, an, stats: T.sessionStats(an) }; });
  const fx = T.fixChecks(list);
  console.log(fx.map(T.fixText).join('\n'));
  assert.equal(fx.length, 1); assert.equal(fx[0].key, '');
  assert.match(T.fixText(fx[0]), /^No Jira issue yet · T4:/);
  assert.equal(fx[0].after.id, 'demo-fp2-b');
  assert.ok(fx[0].vsBefore < -0.1, 'T4 got faster after the change');
  assert.ok(['improved', 'fixed'].includes(fx[0].verdict));
});

test('GPS track closes into a loop and pedals are logged', () => {
  const l = demo[0].laps[1];
  const d = (i, j) => Math.hypot((l.lat[i] - l.lat[j]) * 111320, (l.lon[i] - l.lon[j]) * 111320 * Math.cos(l.lat[0] * Math.PI / 180));
  assert.ok(d(0, l.lat.length - 1) < 80, 'start and finish meet: ' + d(0, l.lat.length - 1).toFixed(1));
  assert.ok(l.thr.some(x => x >= 0.95) && l.brk.some(x => x > 0.5));
  const A = T.analyzeLap(demo[0].laps[1]), B = T.analyzeLap(demo[1].laps[1]);
  const c = T.compareLaps(A, B);
  assert.ok(c.lat && c.thrA && c.brkB);
  const t6 = c.corners[5]; console.log('T6 throttle', t6.thrA, t6.thrB, t6.causes);
  assert.ok(t6.causes.some(x => /full throttle/.test(x)));
});

test('CSV headers with units, metadata lines and pedals in %', () => {
  const rows = Array.from({ length: 40 }, (_, i) => `${i * 100},${(30 + i * 0.1).toFixed(2)},${i < 20 ? 0 : 100},${i < 20 ? 80 : 0},52.1,-0.9`);
  const csv = 'Session export v2\nTrack: Somewhere\nTime (ms),Speed (m/s),Throttle (%),Brake (%),Latitude,Longitude\n' + rows.join('\n');
  const p = T.parseCSV(csv);
  assert.equal(p.rows[1].t, 0.1); assert.equal(p.rows[0].v, 108); assert.equal(p.rows[25].thr, 1); assert.equal(p.rows[0].brk, 1);
  assert.ok(p.has.lat && p.has.thr);
  const laps = T.splitLaps(p); assert.equal(laps[0].lat[0], 52.1);
});

test('Confluence storage and CSV export', () => {
  const A = T.analyzeLap(demo[0].laps[1]), B = T.analyzeLap(demo[1].laps[1]), c = T.compareLaps(A, B);
  const html = T.debriefStorage(demo[0].meta, A, demo[1].meta, B, c, { when: '14 Nov' });
  assert.match(html, /<h2>Corner by corner<\/h2><table>/); assert.ok(!/<script/i.test(html));
  const csv = T.sessionToCSV(demo[1].laps);
  assert.match(csv.split('\n')[0], /^time_s,speed_kmh,lap,gap_ahead_s,throttle,brake,lat,lon$/);
  const back = T.splitLaps(T.parseCSV(csv));
  assert.equal(back.length, 4); assert.ok(Math.abs(back[1].T - demo[1].laps[1].T) < 0.11);
});

test('Jira issue type: Task in any language, never an epic', () => {
  const ru = [{ id: '1', name: 'Эпик', subtask: false, hierarchyLevel: 1 }, { id: '2', name: 'Задача', subtask: false, hierarchyLevel: 0 }, { id: '3', name: 'Подзадача', subtask: true, hierarchyLevel: -1 }];
  assert.equal(T.pickIssueType(ru).id, '2');
  assert.equal(T.pickIssueType([{ id: '9', name: 'Epic', subtask: false }, { id: '8', name: 'Bug', subtask: false }]).id, '8');
  assert.equal(T.pickIssueType([{ id: '1', name: 'Epic', subtask: false, hierarchyLevel: 1 }]), null);
});
