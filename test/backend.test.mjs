import test from 'node:test';
import assert from 'node:assert/strict';
import * as B from './.backend.mjs';

test('resolver + Rovo actions end to end', async () => {
  await B.handler.loadDemo({ payload: {} });
  const list = await B.listSessionsAction();
  console.log(list);
  assert.match(list, /FP1 · Driver A/);
  const cmp = await B.compareLapsAction({ sessionA: 'FP1 driver a', sessionB: 'FP1 · Driver B' });
  console.log('\n' + cmp);
  assert.match(cmp, /T4: \+0\.2\d\d s/);
  const fix = await B.compareLapsAction({ sessionA: 'FP1 · Driver B', sessionB: 'rear wing' });
  assert.match(fix, /Where B is faster:\n- T4/);
  const sum = await B.sessionSummaryAction({ session: 'FP2' });
  console.log('\n' + sum);
  assert.match(sum, /theoretical best/);
  const miss = await B.compareLapsAction({ sessionA: 'nope', sessionB: 'FP2' });
  assert.match(miss, /Could not find session A/);
  const j = await B.createJiraTaskAction({ projectKey: 'RACE', summary: 'T4 - brakes early', description: 'line 1\nline 2' });
  assert.equal(j, 'Created RACE-13: T4 - brakes early');
  const upd = await B.handler.updateMeta({ payload: { id: 'demo-fp1-a', patch: { notes: 'x', laps: [] } } });
  assert.equal(upd.notes, 'x'); assert.equal(upd.laps.length, 4, 'laps index cannot be overwritten');
  assert.equal(await B.handler.deleteSession({ payload: { id: 'demo-fp1-a' } }), true);
  assert.equal((await B.handler.listSessions({})).length, 2);
});
