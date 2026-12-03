<p align="center"><img src="assets/icon.png" width="96" alt="freddy"></p>

# freddy MCP server

Your health and performance memory: 100+ sources and your lab results, for any AI app.

freddy is a health and performance memory and planning platform. Connect your watch, ring, scale, gym log and training apps once, upload your lab results, and freddy keeps all of it as one history. Your AI app reads that history through freddy's MCP server, so it answers your questions and plans your training from your own numbers.

**Server:** `https://freddy.coach/mcp` (Streamable HTTP, OAuth)\
**Account:** [start free](https://freddy.coach/?utm_source=github&utm_medium=mcp-directory&utm_campaign=listings), no card needed\
**Sources:** [freddy.coach/sources](https://freddy.coach/sources?utm_source=github&utm_medium=mcp-directory&utm_campaign=listings)

## What it reads

Connect with a sign-in or a key:

- **Training:** Garmin, Polar, Suunto, Wahoo, Intervals.icu, Concept2, Runalyze
- **Sleep and recovery:** Oura, Ultrahuman, Withings, Garmin
- **Strength:** Hevy, Lyfta
- **Body and air:** Withings, Airthings

Through Apple Health (iPhone) or Health Connect (Android) with the freddy app: many more, such as Zwift, Stryd, Eight Sleep, Renpho and Samsung Health.
- **Lab results:** upload a lab report and your AI saves each reading with its unit and the lab's range (beta, Pro)

WHOOP: new connections are on a waitlist. Strava and COROS are not supported.

## Tools

| Tool | What it does |
|---|---|
| `get_profile` | Your account, your connected sources and what data each one holds |
| `list_metrics` | Every metric you have, with counts, date ranges, units and devices |
| `query_metrics` | Readings for chosen metrics and dates, or figures per day, week or month |
| `connect_source` | Connects a source; you sign in on freddy or the provider, never in chat |
| `sync_source` | Starts a sync of a connected source |
| `disconnect_source` | Stops a source, and can delete its data; asks you first |
| `write_metrics` | Saves the readings of a lab report you gave your AI |
| `preview_chart`, `edit_page`, `list_pages`, `open_pages` | Build, save and show pages of charts from your data |
| `accept_terms` | Records your yes to updated terms, only after you say it |

## Setup by client

### Claude (claude.ai, Claude Desktop)

freddy is in Claude's connector directory: [claude.ai/directory/freddy](https://claude.ai/directory/freddy). Select Connect and sign in.\
Guide: [Connect freddy to Claude](https://freddy.coach/help/connect-claude?utm_source=claude&utm_medium=mcp-directory&utm_campaign=listings)

### ChatGPT

Install the [freddy plugin](https://chatgpt.com/plugins/plugin_asdk_app_6a322b52a82c8191b7fb653f9e9f7891) and sign in.\
Guide: [Connect freddy from ChatGPT](https://freddy.coach/help/connect-chatgpt?utm_source=chatgpt&utm_medium=mcp-directory&utm_campaign=listings)

### Claude Code

```bash
claude mcp add --transport http freddy https://freddy.coach/mcp
```

Then run `/mcp` in Claude Code and sign in.

### Cursor

[![Add freddy to Cursor](https://cursor.com/deeplink/mcp-install-dark.svg)](https://cursor.com/en/install-mcp?name=freddy&config=eyJ1cmwiOiJodHRwczovL2ZyZWRkeS5jb2FjaC9tY3AifQ%3D%3D)

Cursor asks you to sign in on first use. This repo is also a Cursor plugin (`.cursor-plugin/plugin.json`).

### VS Code (GitHub Copilot)

```bash
code --add-mcp '{"name":"freddy","type":"http","url":"https://freddy.coach/mcp"}'
```

### Gemini CLI

```bash
gemini extensions install https://github.com/reThrive-Labs/freddy-mcp-listing
```

Then run `/mcp auth freddy` and sign in.

### OpenClaw

```bash
openclaw mcp set freddy '{"url":"https://freddy.coach/mcp","transport":"streamable-http","auth":"oauth"}'
openclaw mcp login freddy
```

The matching skill: `clawhub install freddy`.

### Hermes Agent

```bash
hermes plugins install reThrive-Labs/freddy-mcp-listing
hermes plugins enable freddy
```

### Any other MCP client

URL `https://freddy.coach/mcp`, transport Streamable HTTP, OAuth with dynamic client registration. For clients that cannot refresh a token, use your direct URL and MCP key: [Connect freddy from any AI agent](https://freddy.coach/help/connect-from-agents?utm_source=github&utm_medium=mcp-directory&utm_campaign=listings).

## Privacy

freddy runs no AI on your data and never trains on it. You choose what to connect, and you can disconnect a source or delete your data at any time. [Privacy policy](https://freddy.coach/privacy). freddy shows your own recorded data; it is not medical advice.

## What is in this repo

Manifests only. The server is hosted by freddy; nothing here runs on your machine.

| File | For |
|---|---|
| `server.json` | [Official MCP Registry](https://registry.modelcontextprotocol.io) |
| `gemini-extension.json`, `GEMINI.md` | Gemini CLI extension gallery (repo topic `gemini-cli-extension`) |
| `plugin.json`, `mcp.json`, `skills/` | Agent Plugins package (Hermes Agent, Cursor) |
| `.cursor-plugin/plugin.json` | Cursor plugin |
| `clawhub/freddy/SKILL.md` | ClawHub skill for OpenClaw |
| `glama.json` | Glama ownership of this repo |
| `docker/server.yaml` | Docker MCP Catalog (copied into a PR to docker/mcp-registry) |
| `canonical/`, `build/build.mjs` | The one description, and the script that renders the JSON files from it |

Made by reThrive Labs LLC. Support: support@freddy.coach
