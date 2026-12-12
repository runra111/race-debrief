# race-debrief-mcp

An MCP server that lets Claude (or any MCP client) analyse lap telemetry CSV files on your computer, using the same engine as the Race Debrief Forge app.

Ask things like:

- "Compare my best lap in `fp1.csv` with Alex's in `fp1-alex.csv`. Where do I lose time?"
- "Summarise every session in `~/karting/2026-11` and tell me which one was the most consistent."
- "Give me the corner data of `fp2.csv` as JSON and plot apex speeds per lap."
- "Write the debrief as Confluence storage format", then publish it with the Atlassian MCP server.

It runs locally over stdio and only reads the files you name. Nothing is uploaded.

## Tools

| Tool | What it does |
|---|---|
| `list_csv_files` | Lists CSV/TXT files in a folder, newest first |
| `analyze_session` | Lap times with out/in laps marked, best and theoretical best lap, consistency, and per-corner brake point, entry/apex speed, braking zone, peak g and full-throttle distance |
| `compare_laps` | Lap B against reference lap A: gap, where B loses or gains time and the likely reason. `format`: `text`, `json` or `confluence` |
| `session_json` | Machine-readable results for code, notebooks and spreadsheets |
| `write_demo_files` | Writes three simulated sessions to try it out |

There is also a `debrief` prompt.

## Install

Requires Node.js 18 or newer.

```bash
git clone https://github.com/runra111/race-debrief.git
cd race-debrief/mcp
npm install
```

**Claude Code**

```bash
claude mcp add race-debrief -- node /absolute/path/to/race-debrief/mcp/server.js
```

**Claude Desktop**: add this to `claude_desktop_config.json` and restart the app.

```json
{
  "mcpServers": {
    "race-debrief": {
      "command": "node",
      "args": ["/absolute/path/to/race-debrief/mcp/server.js"]
    }
  }
}
```

Try it with the bundled files: *"Compare examples/fp1-driver-a.csv with examples/fp1-driver-b.csv"* (give the full path).

## CSV format

Only time and speed are required. A header row is recommended; lines before it (logger metadata) and lines starting with `#` are skipped.

| Column | Names it recognises | Notes |
|---|---|---|
| time | `time_s`, `time`, `timestamp`, `Time (ms)` | seconds, or milliseconds when the header says `(ms)` |
| speed | `speed_kmh`, `speed`, `Speed (m/s)`, `speed_mph` | km/h unless the header names m/s or mph |
| lap | `lap`, `lap_number` | otherwise a restart of the clock starts a new lap |
| gap ahead | `gap_ahead_s`, `gap`, `interval` | seconds to the car ahead; below 1 s counts as traffic |
| throttle | `throttle`, `tps`, `Throttle (%)` | 0–1 or 0–100 |
| brake | `brake`, `brake_pressure`, `Brake (%)` | any unit; scaled to its maximum |
| GPS | `lat`/`latitude`, `lon`/`longitude` | |

Separators: comma, semicolon, tab or spaces; decimal commas work with semicolon or tab.

## Use it as a library

```js
import { compareFiles, compareJSON, loadSession, sessionJSON } from './lib/index.js';

const res = compareFiles('fp1-a.csv', 'fp1-b.csv');   // best laps by default
console.log(res.text);                                 // the debrief
console.table(compareJSON(res).corners);               // corner by corner

const s = sessionJSON(loadSession('fp2.csv'));
```

## How it works

- Acceleration: a = dv/dt by central differences after light smoothing.
- Distance: s = ∫ v dt by the trapezoid rule.
- Brake point: the brake pedal above 8 % when logged, otherwise the onset of deceleration.
- Apex: where v′ changes sign from − to +.
- Time delta along the lap: Δ(s) = t_B(s) − t_A(s) on a common distance axis.
- Corners run from midpoint to midpoint between apexes, so the corner times add up to the lap gap.

## Development

`npm run sync` copies the engine from `../src/shared/telemetry.js` and regenerates `examples/`. `npm test` starts the server and calls every tool through the MCP client.

The demo data is simulated, not real team telemetry.
