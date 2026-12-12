# Race Debrief

**Lap telemetry → team decisions, inside Confluence, Jira and Rovo.**

Professional racing teams have dedicated telemetry software and data engineers. Most teams don't: Formula Student squads, karting and club racing teams, and sim-racing teams usually work out from a spreadsheet where a driver lost time, and the decisions they take get lost in chat.

Race Debrief is an Atlassian Forge app that closes that loop:

1. **Import** a CSV from a data logger, a lap-timer app or a racing sim into a Confluence page.
2. **See** where time is lost, corner by corner. Every result is tied to the conditions it was recorded in (weather, track temperature, tyres, setup, traffic).
3. **Act**: turn a finding into a Jira task with one click, or ask the **Race Engineer** Rovo agent: *"Where does Driver B lose time to Driver A?"*, *"Did the rear wing change help?"*

## Features

| | |
|---|---|
| **Session library** | Every run the team imports is stored once (Forge storage) and shared by every page and the Rovo agent. |
| **Lap comparison** | Overlays the speed traces of any two laps by distance, plots the time delta Δt(s), and colours a strip of 20 mini-sectors by which lap is faster. |
| **Corner-by-corner debrief** | For each corner: brake point, apex speed, peak braking g, and time gained or lost on entry and on exit. The largest losses come with plain-language reasons, for example *"brakes 26 m earlier; peak braking 1.4 g vs 1.7 g"*. |
| **Conditions** | Weather fetched automatically for the track location and session time (Open-Meteo, no API key), plus manual track temperature, surface, tyres and setup. |
| **Traffic and dirty air** | If the CSV has a `gap_ahead_s` channel, laps and corners driven within 1 s of a car ahead are shaded and flagged. |
| **Honest context** | Conditions are *recorded*, not modelled. The app lists what differed between two runs as possible explanations ("correlation, not proof"); it never invents a physics coefficient. |
| **Session stats** | Out- and in-laps are dropped with the 107 % rule. The app also gives the theoretical best lap (best mini-sectors combined) and consistency (spread of lap times). |
| **Jira** | "Create Jira task" on any finding pre-fills the summary and a description with the numbers, the context and a link back to the debrief page. The issue is linked to the session. |
| **Rovo agent** | *Race Engineer* has four actions: `list-sessions`, `compare-laps`, `session-summary` and `create-jira-task`. Rovo asks for confirmation before it creates anything. |

## The maths

All of it is computed from just time and speed:

- acceleration: `a(t) = dv/dt` — central differences after light smoothing;
- distance: `s(t) = ∫ v dt` — trapezoid rule;
- brake point: onset of the zone where `a(t)` drops below a threshold that adapts to the car (35 % of its peak braking);
- apex: `v′ = 0`, `v″ > 0` — the minimum speed of the corner;
- time delta: `Δ(s) = ∫ (1/v_B − 1/v_A) ds`. Lap B's distance is first scaled to lap A's. Each corner owns the stretch of track between the midpoints to its neighbouring apexes, so the corner losses add up exactly to the lap gap.

## CSV format

```
time_s, speed_kmh, lap, gap_ahead_s
0.0, 212.4, 1, 3.8
0.1, 214.0, 1, 3.7
```

- `time_s` and `speed_kmh` are required. `speed_ms` and `speed_mph` are converted automatically.
- `lap` is optional: without it, a restart of the clock starts a new lap.
- `gap_ahead_s` is optional and enables the traffic analysis.
- Comma, semicolon or tab separators all work; decimal commas are accepted with `;`.

## Project layout

```
manifest.yml               Confluence macro, Rovo agent, 4 Rovo actions, scopes, egress
src/shared/telemetry.js    the engine (pure functions, shared by UI and backend) + demo data
src/index.js               Forge resolver (KVS storage, weather, geocoding) and Rovo action handlers
src/frontend/              Custom UI (vanilla JS, bundled with esbuild into static/app/build)
static/app/                Custom UI resource (index.html, style.css, build/app.js)
test/                      node:test suites for the engine and for the backend with mocked Forge APIs
```

## Run it

```bash
npm install
npm run build      # bundle the Custom UI
npm test           # engine + backend tests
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

Then add the **Race Debrief** macro to a Confluence page and click **Load demo sessions**. Open Rovo to chat with **Race Engineer**.

## Demo data

The three demo sessions are **simulated**: a fictional 3.6 km circuit, a club single-seater model with drag-limited acceleration and aero-assisted braking, and 10 Hz logging with sensor noise. Driver B has deliberate weaknesses: earlier braking into T4 and T7, a slower T2 apex, a cautious T6 exit and one lap in traffic. The FP2 session shows the effect of a setup change on a colder track. None of it is real team telemetry.

## Notes

- Built for Codegeist 2026 (Atlassian Forge).
- Inspired by the Atlassian Williams Racing partnership, but aimed at teams without a data department.
- License: MIT.
