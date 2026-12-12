// Copies the shared engine from the Forge app and regenerates the example CSVs.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const here = p => new URL(p, import.meta.url);
const src = readFileSync(here('../../src/shared/telemetry.js'), 'utf8');
writeFileSync(here('../lib/telemetry.js'), '// Copied from ../src/shared/telemetry.js by `npm run sync`. Edit the original.\n' + src);
const T = await import(here('../lib/telemetry.js').href + '?' + Date.now());
mkdirSync(here('../examples/'), { recursive: true });
const files = { 'demo-fp1-a': 'fp1-driver-a.csv', 'demo-fp1-b': 'fp1-driver-b.csv', 'demo-fp2-b': 'fp2-driver-b-rear-wing.csv' };
for (const s of T.demoSessions()) {
  const head = `# Race Debrief demo data (simulated, not real telemetry): ${s.meta.name}, ${s.meta.track}, ${s.meta.date}\n`;
  writeFileSync(here('../examples/' + files[s.meta.id]), head + T.sessionToCSV(s.laps));
}
console.log('synced engine and', Object.keys(files).length, 'example files');
