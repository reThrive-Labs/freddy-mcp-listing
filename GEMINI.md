# freddy

The `freddy` MCP server holds this user's own health and performance history: training, sleep, heart rate, body measurements and lab results from the sources they connected at freddy.coach (Garmin, Polar, Suunto, Oura, Withings, Intervals.icu, Apple Health, Health Connect and 100+ more). When they ask about their training, sleep, recovery, body or lab results, or ask for a plan, call its tools instead of guessing or asking them to paste numbers.

- Start with `get_profile` to see which sources are connected, then `list_metrics` for the exact metric names, then `query_metrics`.
- If a source is missing, call `connect_source`; the user signs in on freddy or the provider, never in this chat.
- `disconnect_source` with `delete_data` deletes data. Confirm with the user first.
- Report the numbers as freddy returns them, with their source. freddy's data is not medical advice.
