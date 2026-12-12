import test from 'node:test';
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { fileURLToPath } from 'node:url';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import * as RD from '../lib/index.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const ex = f => join(root, 'examples', f);

test('MCP server over stdio', async () => {
  const client = new Client({ name: 'test', version: '1.0.0' });
  await client.connect(new StdioClientTransport({ command: process.execPath, args: [join(root, 'server.js')], cwd: root }));
  try {
    const { tools } = await client.listTools();
    assert.deepEqual(tools.map(t => t.name).sort(), ['analyze_session', 'compare_laps', 'list_csv_files', 'session_json', 'write_demo_files']);
    const call = async (name, args) => { const r = await client.callTool({ name, arguments: args }); assert.ok(!r.isError, r.content[0].text); return r; };
    const ls = await call('list_csv_files', { dir: join(root, 'examples') });
    assert.match(ls.content[0].text, /fp1-driver-a\.csv/);
    const an = await call('analyze_session', { path: ex('fp1-driver-b.csv') });
    console.log(an.content[0].text);
    assert.match(an.content[0].text, /Best lap 2 — 1:15\.8/); assert.match(an.content[0].text, /\(out\/in\)/); assert.match(an.content[0].text, /full throttle after apex/);
    const cmp = await call('compare_laps', { pathA: ex('fp1-driver-a.csv'), pathB: ex('fp1-driver-b.csv') });
    console.log(cmp.content[0].text);
    assert.match(cmp.content[0].text, /T4: \+0\.2\d\d s — brakes \d+ m earlier/);
    const js = await call('compare_laps', { pathA: ex('fp1-driver-a.csv'), pathB: ex('fp1-driver-b.csv'), format: 'json' });
    assert.equal(js.structuredContent.findings[0], 4);
    const cf = await call('compare_laps', { pathA: ex('fp1-driver-a.csv'), pathB: ex('fp1-driver-b.csv'), format: 'confluence' });
    assert.match(cf.content[0].text, /^<p><strong>/);
    const sj = await call('session_json', { path: ex('fp2-driver-b-rear-wing.csv') });
    assert.equal(sj.structuredContent.laps.length, 4); assert.ok(sj.structuredContent.laps[2].corners.length === 8);
    const dir = mkdtempSync(join(tmpdir(), 'rd-'));
    try {
      await call('write_demo_files', { dir });
      writeFileSync(join(dir, 'bad.csv'), 'hello\nworld\n');
      const bad = await client.callTool({ name: 'analyze_session', arguments: { path: join(dir, 'bad.csv') } });
      assert.ok(bad.isError); assert.match(bad.content[0].text, /No numeric rows/);
    } finally { rmSync(dir, { recursive: true, force: true }); }
    const { prompts } = await client.listPrompts(); assert.equal(prompts[0].name, 'debrief');
  } finally { await client.close(); }
});

test('library: fitLap keeps a 100 Hz lap under the KVS limit', () => {
  const n = 12000, lap = { n: 1, T: 120, t: [], v: [], thr: [], brk: [], lat: [], lon: [] };
  for (let i = 0; i < n; i++) { lap.t.push(+(i / 100).toFixed(2)); lap.v.push(150 + 50 * Math.sin(i / 500)); lap.thr.push(0.5); lap.brk.push(0); lap.lat.push(52.123456); lap.lon.push(-1.123456); }
  const f = RD.fitLap(lap);
  assert.ok(JSON.stringify(f).length <= 200000); assert.equal(f.T, 120); assert.ok(f.t.length >= 1500);
});
