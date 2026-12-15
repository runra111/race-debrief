# Race Debrief: Privacy Policy

Last updated: 15 December 2026

This policy covers the Race Debrief app for Atlassian Confluence and Jira, its public browser demo and the local MCP server in this repository. Race Debrief is an independent open-source project, published at https://github.com/runra111/race-debrief. It is not an Atlassian product.

## In short

- Your telemetry stays in Atlassian's Forge storage for your site. The app has no server of its own and no code that sends your telemetry to the developer.
- No ads, analytics or tracking. We do not sell data.
- The only outside service the app calls is Open-Meteo, for weather and place search, and only when someone presses a button.

## What the app stores

The app stores what your team enters or imports, in Forge hosted storage:

- **Telemetry:** time, speed, lap numbers and, if your file has them, throttle, brake, gap to the car ahead and GPS position.
- **Session details:** session name, driver name, track, date, track coordinates, weather, tyres, setup and notes.
- **Fix tracking:** the corner, the time lost, the laps compared and the Jira issue key.

The app does not store Atlassian account IDs, email addresses or passwords.

**Some of this can be personal data.** A driver's name, notes about a driver, or GPS and driving data linked to a driver can identify a person. You decide what to enter. You can use a code such as "Driver A" instead of a name. If you enter data about other people, make sure you are allowed to.

In your browser, the app remembers two settings: whether you have seen the tour and the last Jira project you chose.

## Who can see it

Sessions are shared across the installation. Anyone on your site who can use the macro can see, edit and delete all stored sessions, and people who can use the Race Engineer agent or its tools can read them. The app has no separate per-session permissions, so do not store anything that some of those people should not see.

Jira issues and Confluence pages created with the app follow your normal Jira and Confluence permissions.

## Where data goes

| Service | What is sent | When |
|---|---|---|
| Atlassian (Forge, Confluence, Jira) | Everything listed above. Findings also go into the Jira issues and Confluence pages you create. | When you use the app |
| Atlassian Rovo | Your question and the results of the app's actions, such as session names, driver names and lap comparisons | When you use the Race Engineer agent |
| Open-Meteo | The place name you search for, or the track coordinates and session date. No names, notes or telemetry. | When you press Search or Fetch weather |
| An MCP client you connect, such as Claude | The results of the tools it calls | Only if your site admin enables the tools and a user connects the client |

Each service handles data under its own terms: [Atlassian privacy policy](https://www.atlassian.com/legal/privacy-policy) and [Open-Meteo terms](https://open-meteo.com/en/terms). Open-Meteo says it keeps request logs, which may include IP addresses and coordinates, for 90 days. In the installed app these requests come from Atlassian's servers, not from your browser.

## What the app can access

- **Forge storage:** to keep your sessions.
- **Jira, read and write:** to list projects and issue types, show the status of linked issues and create issues.
- **Confluence pages, read and write:** to read the current page's details and publish a debrief as a child page.

Jira and Confluence requests are made as the signed-in user, so the app cannot do more there than that user can.

## Deleting data

- **One session:** press Delete next to it. This removes its details and all its laps from the app's storage.
- **Everything:** delete the sessions, or ask your site admin to uninstall the app. After an uninstall, Atlassian keeps Forge data for a limited time before deleting it. See [Atlassian's Forge data lifecycle](https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/).
- Jira issues and Confluence pages created with the app stay until you delete them there.

To see, correct or delete data about you, ask the team that entered it or your site admin.

## Browser demo and local MCP server

- **Browser demo** (https://runra111.github.io/race-debrief/): sessions stay in your browser's local storage. Clear the site data to remove them. Weather and place requests go from your browser straight to Open-Meteo, which can see your IP address. GitHub hosts the page under the [GitHub privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
- **Local MCP server** (the `mcp/` folder): reads files on your computer. The results go to the MCP client you connect it to.

## Changes and contact

Changes to this policy are published in this file, and its history is public on GitHub.

Questions: open an issue at https://github.com/runra111/race-debrief/issues. Issues are public, so do not include personal data or telemetry.
