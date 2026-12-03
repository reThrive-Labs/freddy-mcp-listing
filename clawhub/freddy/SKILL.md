---
name: freddy
description: Read the user's own health and performance history (training, sleep, heart rate, body measurements, lab results from Garmin, Oura, Polar, Apple Health, Health Connect and 100+ more sources) through the freddy MCP server. Use when the user asks about their workouts, sleep, recovery, body, lab results, or wants a plan built from their history.
metadata: {"openclaw": {"homepage": "https://freddy.coach/help/connect-openclaw?utm_source=clawhub&utm_medium=mcp-directory&utm_campaign=listings"}}
---

# freddy

freddy is a hosted MCP server that gives you one user's own health and performance history, collected from the sources they connected at freddy.coach: watches, rings, scales, training apps, Apple Health, Health Connect, and lab results they uploaded. Use it instead of guessing or asking the user to paste numbers.

## When to use it

- "How did I sleep this week compared with last month?"
- "What did my training look like before my last race?"
- "Plan my next two weeks from my recent training and sleep."
- "Chart my resting heart rate since January."
- "Save the readings from this lab report."

## How

1. `get_profile`: which sources are connected and what each holds.
2. `list_metrics`: the exact metric names, date ranges and devices.
3. `query_metrics`: the readings, or figures per day, week or month.
4. No data for the question: `connect_source` with the source the user names. The sign-in happens on freddy or the provider, never in chat.
5. Charts the user keeps: `edit_page`, then `open_pages`.

Confirm with the user before `disconnect_source` (it can delete data) and before `write_metrics`. Report numbers with their source. freddy shows recorded data and is not medical advice.

## Connect (OpenClaw)

```bash
openclaw mcp set freddy '{"url":"https://freddy.coach/mcp","transport":"streamable-http","auth":"oauth"}'
openclaw mcp login freddy
```

The URL is the same for every account and holds no token. No account yet: https://freddy.coach/?utm_source=clawhub&utm_medium=mcp-directory&utm_campaign=listings
