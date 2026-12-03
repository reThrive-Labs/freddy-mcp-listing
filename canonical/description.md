# freddy: the one description every listing uses

Source of truth for every directory text. Facts checked on 3 Dec 2026 against
freddy.coach, freddy.coach/sources and the live tool list (as Glama reads it).
Change a fact here first, then run `node build/build.mjs` and copy the text into
the form-based directories (see `submissions/`).

## Name

freddy

## Short (100 characters at most; the MCP Registry limit)

Your health and performance memory: 100+ sources and your lab results, for any AI app.

## One line (for awesome lists)

Health and performance memory and planning platform: 100+ wearables and training apps plus uploaded lab results in one history, read over OAuth by any AI app.

## Long

freddy is a health and performance memory and planning platform. Connect your watch, ring, scale, gym log and training apps once, upload your lab results, and freddy keeps all of it as one history. Your AI app reads that history through freddy's MCP server, so it answers your questions and plans your training from your own numbers.

- **100+ sources.** Garmin, Polar, Suunto, Wahoo, Oura, Withings, Ultrahuman, Intervals.icu, Hevy and more connect with a sign-in. Apple Health on iPhone and Health Connect on Android bring in many more through the freddy app. The full list: https://freddy.coach/sources
- **Lab results.** Give your AI a lab report and it saves each reading to freddy with its unit and the lab's range (beta, Pro).
- **Pages.** Your AI builds pages of charts from your data. freddy saves them and they update as new data arrives.
- **Any AI app.** Claude and ChatGPT list freddy in their directories. Gemini, Grok, Cursor, Claude Code, OpenClaw and any other MCP client connect with the server URL.

Free with one connected source; Pro adds more sources and your full history.
freddy runs no AI on your data and never trains on it. It shows your own recorded data and is not medical advice.

## Connection

- Server URL: https://freddy.coach/mcp (Streamable HTTP, one URL for every account)
- Sign-in: OAuth 2.1 with PKCE and dynamic client registration. Nothing to copy in a client that supports MCP OAuth.
- For clients that cannot refresh a token: the MCP key and direct URL under Connections, Connect your AI, Direct URL. Help: https://freddy.coach/help/connect-from-agents

## Tools (live list, 3 Dec 2026)

| Tool | What it does |
|---|---|
| `get_profile` | The account, its connected sources and what data each one holds |
| `list_metrics` | Every metric the user has, with counts, date ranges, units and devices |
| `query_metrics` | Readings for chosen metrics and dates, or figures per day, week or month |
| `connect_source` | Connects a source. The sign-in happens on freddy or the provider, never in chat |
| `sync_source` | Starts a sync of a connected source |
| `disconnect_source` | Stops a source; with `delete_data` also deletes its data. Asks the user first |
| `write_metrics` | Saves the readings of a lab report the user gave the AI (not in the ChatGPT plugin) |
| `preview_chart` | Draws one chart from the user's data |
| `edit_page` | Creates, changes or deletes a page of charts |
| `list_pages` | Lists the user's pages |
| `open_pages` | Shows a page in the chat |
| `accept_terms` | Records the user's yes to updated terms, only after they say it |

Two more tools (`connection_status`, `resume_question`) are helpers for the in-chat connection card; the AI never calls them.

## Do not claim (Tom and the Captain, 3 Dec 2026)

- Nothing is sent to a watch or a calendar yet. Workout write-back is in development and is not in any listing text.
- WHOOP: new connections are on a waitlist. Do not list WHOOP as a source to connect.
- Strava and COROS are not supported.
- Never "blood tests" or "blood work": users "upload lab results".
- Never call freddy or a connection "read-only". Never claim HIPAA.
- The ChatGPT plugin listing keeps its own approved text (no lab or glucose words; OpenAI review rule, docs/architecture/mcp.md). Do not copy this text into it.

## Links per directory (one UTM each)

`https://freddy.coach/?utm_source=<directory>&utm_medium=mcp-directory&utm_campaign=listings`
