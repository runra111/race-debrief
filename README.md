# Race Debrief

**Lap telemetry → team decisions, inside Confluence, Jira and Rovo.**

Professional racing teams have dedicated telemetry software and data engineers. Most teams don't: Formula Student squads, karting and club racing teams, and sim-racing teams usually work out from a spreadsheet where a driver lost time, and the decisions they take get lost in chat.

Race Debrief is an Atlassian Forge app that closes that loop:

1. **Import** a CSV from a data logger, a lap-timer app or a racing sim into a Confluence page.
2. **See** where time is lost, corner by corner. Every result is tied to the conditions it was recorded in (weather, track temperature, tyres, setup, traffic).
3. **Act**: turn a finding into a Jira task with one click, publish the debrief as a Confluence page, or ask the **Race Engineer** Rovo agent: *"Where does Driver B lose time to Driver A?"*, *"Did the rear wing change help?"*
4. **Check**: after the driver's next session, Race Debrief measures that corner again and says whether the fix worked.

**Live demo (standalone, simulated data):** https://runra111.github.io/race-debrief/

## Features

| | |
|---|---|
| **Session library** | Every run the team imports is stored once (Forge storage) and shared by every page and the Rovo agent. |
| **Lap comparison** | Overlays the speed traces of any two laps by distance, plots throttle and brake when logged, plots the time delta Δt(s), and colours a strip of 20 mini-sectors by which lap is faster. |
| **Track map** | Drawn from the GPS channel and coloured by which lap is faster on each stretch; hovering the map or the chart moves both. |
| **Corner-by-corner debrief** | For each corner: brake point, apex speed, peak braking g, and time gained or lost on entry and on exit. The largest losses come with plain-language reasons, for example *"brakes 15 m earlier; peak braking 1.4 g vs 1.7 g"* or *"full throttle 126 m later after the apex"*. |
| **Conditions** | Weather fetched automatically for the track location and session time (Open-Meteo, no API key), plus manual track temperature, surface, tyres and setup. |
| **Traffic and dirty air** | If the CSV has a `gap_ahead_s` channel, laps and corners driven within 1 s of a car ahead are shaded and flagged. |
| **Honest context** | Conditions are *recorded*, not modelled. The app lists what differed between two runs as possible explanations ("correlation, not proof"); it never invents a physics coefficient. |
| **Session stats** | Out- and in-laps are dropped with the 107 % rule. The app also gives the theoretical best lap (best mini-sectors combined) and consistency (spread of lap times). |
| **Jira** | "Create Jira task" on any finding pre-fills the summary and a description with the numbers, the context and a link back to the debrief page. The finding is then tracked. |
| **Fix tracking** | For every tracked finding, the corner is re-measured in the same driver's next session on that track: *fixed* (within 0.05 s of the reference), *improved*, *no change* or *worse*, with the Jira status and the conditions that also changed. |
| **Confluence pages** | "Publish to Confluence" writes the debrief as a child page in normal Confluence content: searchable, commentable, and readable by Rovo and by AI tools connected to Confluence. |
| **Rovo agent** | *Race Engineer* has five actions: `list-sessions`, `compare-laps`, `session-summary`, `check-fixes` and `create-jira-task`. Rovo asks for confirmation before it creates anything. A task created with the sessions and corner is added to fix tracking. |
| **Forge MCP server** | The app's `rovo:mcp` module exposes the same five actions as MCP tools: to custom agents in Rovo Studio, and to any MCP client (Claude, Cursor, …) at `https://mcp.atlassian.com/forge/e90d6445-b2b0-48ed-a8fe-d191a1b2d4c9` once a site admin turns the tools on. They work on the team's stored sessions with the user's own Jira permissions. |
| **Local MCP server** | [`mcp/`](mcp/) runs the same engine on your machine for CSV files that are not in Atlassian yet: analyse and compare them, get JSON for code, or Confluence-ready output. |
| **Onboarding** | A skippable 7-step guided tour on first use (the **?** button replays it), a CSV template, sample data and export tips for loggers, apps and sims. |

## The maths

All of it works from just time and speed; extra channels make it sharper:

- acceleration: `a(t) = dv/dt` — central differences after light smoothing;
- distance: `s(t) = ∫ v dt` — trapezoid rule;
- brake point: the brake pedal above 8 % when logged; otherwise the onset of the zone where `a(t)` drops below a threshold that adapts to the car (35 % of its peak braking);
- throttle: distance from the apex to full throttle (≥ 95 %), when logged;
- apex: `v′ = 0`, `v″ > 0` — the minimum speed of the corner;
- time delta: `Δ(s) = ∫ (1/v_B − 1/v_A) ds`. Lap B's distance is first scaled to lap A's. Each corner owns the stretch of track between the midpoints to its neighbouring apexes, so the corner losses add up exactly to the lap gap.

## CSV format

```
time_s,speed_kmh,lap,gap_ahead_s,throttle,brake,lat,lon
0.0,212.4,1,3.8,100,0,52.071234,-1.016542
0.1,214.0,1,3.7,100,0,52.071301,-1.016610
```

- `time_s` and `speed_kmh` are required. Headers with units work too: `Time (ms)`, `Speed (m/s)`, `speed_mph`.
- Optional: `lap` (otherwise a restart of the clock starts a new lap), `gap_ahead_s` (traffic analysis), `throttle` and `brake` (0–1 or %; brake pressure in any unit), `lat` and `lon` (track map).
- Logger metadata lines above the header and lines starting with `#` are skipped.
- Comma, semicolon, tab or space separators; decimal commas are accepted with `;` or tab.
- Long, high-rate laps are thinned automatically to stay within Forge storage limits.
- The import dialog has a downloadable template and sample data; [`mcp/examples/`](mcp/examples/) has three full sessions.

## Project layout

```
manifest.yml               Confluence macro, Rovo agent, 5 Rovo actions, scopes, egress
src/shared/telemetry.js    the engine (pure functions, shared by UI and backend) + demo data
src/index.js               Forge resolver (KVS storage, weather, geocoding) and Rovo action handlers
src/frontend/              Custom UI (vanilla JS, bundled with esbuild into static/app/build)
static/app/                Custom UI resource (index.html, style.css, build/app.js)
test/                      node:test suites for the engine and for the backend with mocked Forge APIs
mcp/                       race-debrief-mcp: MCP server + library over the same engine, example CSVs
```

## Run it

```bash
npm install
npm run build      # bundle the Custom UI
npm test           # engine + backend tests
cd mcp && npm install && npm test   # MCP server, called through a real MCP client
```

**Standalone preview**: serve `static/app/` with any static server and open it. Outside Atlassian the UI keeps data in `localStorage` and shows Jira actions as a preview.

**Deploy to Atlassian** (needs your own Atlassian developer site and API token):

```bash
forge login
forge register            # writes your app id into manifest.yml
forge deploy
forge install --product confluence
forge install --product jira    # same site — needed for Jira task creation
```

The app asks for `storage:app`, `read:jira-work`, `write:jira-work`, `read:page:confluence` and `write:page:confluence`, and may call only Open-Meteo for weather.

Then add the **Race Debrief** macro to a Confluence page and click **Load demo sessions**. Open Rovo to chat with **Race Engineer**.

**Use the tools from an MCP client** (Rovo must be on for the site):

1. In Atlassian Administration go to *Apps → Sites → your site → Connected apps*, open **Race Debrief** and turn on the tools you want to expose.
2. Add the remote server to your client, for example in Claude Code:
   ```bash
   claude mcp add --transport http race-debrief https://mcp.atlassian.com/forge/e90d6445-b2b0-48ed-a8fe-d191a1b2d4c9
   ```
3. Connect (`/mcp` in Claude Code), pick the site in the OAuth consent screen and approve.

In Rovo Studio the same tools are under *Create agent → Add tools → Connected apps → Race Debrief*.

## Demo data

The three demo sessions are **simulated**: a fictional 3.6 km circuit, a club single-seater model with drag-limited acceleration and aero-assisted braking, and 10 Hz logging with sensor noise. Throttle, brake and GPS traces are derived from the same model. Driver B has deliberate weaknesses: earlier braking into T4, softer braking into T7, a slower T2 apex, a late throttle at the T6 exit and one lap in traffic. The FP2 session shows the effect of a setup change (the T4 finding, which starts without a Jira issue: "Create Jira task" in fix tracking links it to a real one on your site) on a colder track. None of it is real team telemetry.

## Notes

- Built for Codegeist 2026 (Atlassian Forge).
- Inspired by the Atlassian Williams Racing partnership, but aimed at teams without a data department.
- [Privacy Policy](PRIVACY.md) · [Terms of Service](TERMS.md) · License: MIT.
