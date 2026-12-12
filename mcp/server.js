#!/usr/bin/env node
/* race-debrief-mcp — lets Claude (or any MCP client) analyse lap telemetry CSV files directly.
   Runs locally over stdio and only reads the files you point it at; nothing is uploaded anywhere. */
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { readdirSync, statSync, writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import * as RD from './lib/index.js';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
const server = new McpServer({ name: 'race-debrief', version: pkg.version });

const ok = (text, data) => ({ content: [{ type: 'text', text }], ...(data ? { structuredContent: data } : {}) });
const fail = e => ({ content: [{ type: 'text', text: 'Error: ' + (e.message || String(e)) }], isError: true });
const lapNo = z.number().int().positive().optional().describe('Lap number. Leave empty to use the best lap.');
const readOnly = { readOnlyHint: true, openWorldHint: false };

server.registerTool('list_csv_files', {
  title: 'List telemetry files',
  description: 'Lists CSV/TXT files in a folder (default: the current folder), newest first, so you can pick sessions to analyse.',
  inputSchema: { dir: z.string().optional().describe('Folder to look in. Defaults to the server working directory.') },
  annotations: readOnly,
}, async ({ dir }) => {
  try {
    const d = resolve(dir || '.');
    const files = readdirSync(d).filter(f => /\.(csv|txt)$/i.test(f)).map(f => ({ f, s: statSync(join(d, f)) })).filter(x => x.s.isFile())
      .sort((a, b) => b.s.mtimeMs - a.s.mtimeMs);
    if (!files.length) return ok(`No .csv or .txt files in ${d}.`);
    return ok(`${d}\n` + files.map(x => `- ${x.f} (${Math.round(x.s.size / 1024)} KB, ${x.s.mtime.toISOString().slice(0, 16).replace('T', ' ')})`).join('\n'));
  } catch (e) { return fail(e); }
});

server.registerTool('analyze_session', {
  title: 'Analyse one session',
  description: 'Reads one telemetry CSV (time + speed required; lap, gap_ahead_s, throttle, brake, lat, lon optional) and returns lap times with out/in laps marked, best and theoretical best lap, consistency, and per-corner brake points, apex speeds and peak braking g of the chosen lap.',
  inputSchema: { path: z.string().describe('Path to the CSV file.'), lap: lapNo, name: z.string().optional().describe('Display name for the session.') },
  annotations: readOnly,
}, async ({ path, lap, name }) => {
  try {
    const S = RD.loadSession(path, name), L = RD.pickLap(S, lap), st = S.stats;
    const lines = [
      `${S.name}: ${S.an.length} laps; channels: time, speed${Object.keys(S.has).filter(k => S.has[k]).map(k => ', ' + ({ lap: 'lap', gap: 'gap ahead', thr: 'throttle', brk: 'brake', lat: 'GPS lat', lon: 'GPS lon' }[k])).join('')}`,
      'Laps: ' + S.an.map(a => `${a.n}: ${RD.fmtLap(a.T)}${st.valid.includes(a.n) ? '' : ' (out/in)'}${a.traffic > 0.05 ? ` (traffic ${Math.round(a.traffic * 100)}%)` : ''}`).join(', '),
      `Best lap ${st.best} — ${RD.fmtLap(st.bestT)}; theoretical best ${RD.fmtLap(st.theoretical?.T)} (${(st.bestT - (st.theoretical?.T ?? st.bestT)).toFixed(3)} s from the best of 20 mini-sectors); consistency ±${(st.sd || 0).toFixed(3)} s over ${st.valid.length} valid laps.`,
      '', `Lap ${L.n} (${RD.fmtLap(L.T)}): ${Math.round(L.dist)} m, top speed ${Math.round(L.top)} km/h, peak braking ${(-L.gmin).toFixed(2)} g.`,
      'Corner: brake point m · entry km/h → apex km/h · braking zone m · peak g' + (L.thr ? ' · full throttle after apex m' : ''),
      ...L.corners.map(c => `T${c.n}: ${Math.round(c.brake)} · ${Math.round(c.vin)} → ${Math.round(c.vapex)} · ${Math.round(c.bzone)} · ${c.gpeak.toFixed(2)}` + (L.thr ? ` · ${c.fullThr == null ? '—' : Math.round(c.fullThr)}` : '')),
    ];
    return ok(lines.join('\n'));
  } catch (e) { return fail(e); }
});

server.registerTool('compare_laps', {
  title: 'Compare two laps',
  description: 'Compares lap B (file B) with reference lap A (file A) on the same track: total gap, corners where B loses or gains time and the likely reason (brake point, softer braking, apex speed, late throttle, traffic), and a per-corner table. format "json" returns structured data, "confluence" returns Confluence storage XHTML ready to publish as a page.',
  inputSchema: {
    pathA: z.string().describe('Reference session CSV (A).'), pathB: z.string().describe('Compared session CSV (B). May be the same file as A to compare two laps of one session.'),
    lapA: lapNo, lapB: lapNo, nameA: z.string().optional(), nameB: z.string().optional(),
    format: z.enum(['text', 'json', 'confluence']).optional().describe('text (default), json, or confluence.'),
  },
  annotations: readOnly,
}, async ({ pathA, pathB, lapA, lapB, nameA, nameB, format }) => {
  try {
    const res = RD.compareFiles(pathA, pathB, { lapA, lapB, nameA, nameB });
    if (Math.abs(res.A.dist - res.B.dist) / res.A.dist > 0.05) res.text = `Warning: lap lengths differ by more than 5 % (${Math.round(res.A.dist)} vs ${Math.round(res.B.dist)} m) — probably different tracks or an incomplete lap.\n\n` + res.text;
    if (format === 'json') { const j = RD.compareJSON(res); return ok(JSON.stringify(j, null, 1), j); }
    if (format === 'confluence') return ok(RD.debriefStorage({ name: res.SA.name }, res.A, { name: res.SB.name }, res.B, res.cmp, { when: new Date().toISOString().slice(0, 16).replace('T', ' ') }));
    return ok(res.text);
  } catch (e) { return fail(e); }
});

server.registerTool('session_json', {
  title: 'Session as JSON',
  description: 'Machine-readable analysis of one CSV for code, notebooks or spreadsheets: per lap time, validity, top speed, traffic share and every corner (brake point, entry/apex speed, braking zone, peak g, full-throttle distance), plus session stats. No raw samples.',
  inputSchema: { path: z.string().describe('Path to the CSV file.'), name: z.string().optional() },
  annotations: readOnly,
}, async ({ path, name }) => {
  try { const j = RD.sessionJSON(RD.loadSession(path, name)); return ok(JSON.stringify(j, null, 1), j); } catch (e) { return fail(e); }
});

server.registerTool('write_demo_files', {
  title: 'Write demo CSV files',
  description: 'Writes three simulated demo sessions (Driver A reference, Driver B, Driver B after a setup change) as CSV files into a folder, to try the other tools or to see the expected CSV format.',
  inputSchema: { dir: z.string().describe('Folder to write into; created if missing.') },
  annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false },
}, async ({ dir }) => {
  try {
    const d = resolve(dir); mkdirSync(d, { recursive: true });
    const names = ['fp1-driver-a.csv', 'fp1-driver-b.csv', 'fp2-driver-b-rear-wing.csv'], out = [];
    RD.demoSessions().forEach((s, i) => {
      const p = join(d, names[i]);
      writeFileSync(p, `# Race Debrief demo data (simulated, not real telemetry): ${s.meta.name}\n` + RD.sessionToCSV(s.laps)); out.push(p);
    });
    return ok('Wrote:\n' + out.map(p => '- ' + p).join('\n') + '\nTry compare_laps with fp1-driver-a.csv as A and fp1-driver-b.csv as B.');
  } catch (e) { return fail(e); }
});

server.registerPrompt('debrief', {
  title: 'Debrief two sessions',
  description: 'Asks for a garage-style debrief of lap B against reference lap A.',
  argsSchema: { pathA: z.string().describe('Reference CSV'), pathB: z.string().describe('Compared CSV') },
}, ({ pathA, pathB }) => ({
  messages: [{ role: 'user', content: { type: 'text', text: `Use compare_laps with ${pathA} as A and ${pathB} as B, then give me a short debrief: the three corners where B loses most time with the likely reason and one concrete thing to try in each. Treat traffic and conditions as possible explanations, not proof.` } }],
}));

await server.connect(new StdioServerTransport());
