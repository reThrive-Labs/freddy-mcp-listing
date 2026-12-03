# Form and pull-request texts

Nothing here is submitted. Each item waits for Tom's yes (a registration with a third party).
Every text comes from canonical/description.md.

## awesome-remote-mcp-servers (pull request to github.com/jaw9c/awesome-remote-mcp-servers)

Add one row to the table in README.md, in alphabetical order, in the section that fits (Health or Other):

| freddy | Health | `https://freddy.coach/mcp` | OAuth2.1 | [reThrive Labs](https://freddy.coach) |

PR title: `Add freddy (health and performance data)`
PR body: Health and performance memory: 100+ wearables and training apps plus uploaded lab results, read over OAuth 2.1 (PKCE, dynamic client registration). Listed in the official MCP Registry as coach.freddy/freddy.

Check the table's column order in the current README before the PR.

## punkpeye/awesome-mcp-servers

Skip: the list takes servers with source code, and freddy is remote-only (Tracert, 7 Nov 2026). Revisit if the list adds a remote section.

## mcp.so (form at mcp.so/submit)

- Type: Remote server
- Name: freddy
- URL: https://github.com/reThrive-Labs/freddy-mcp-listing (the form asks for a repository)
- Server URL: https://freddy.coach/mcp
- Description: the Short text, then the Long text
- Free tier only. The paid tier (39 USD, quoted by mentionagent.ai on 13 Sep 2026) is a money decision for Tom.

## mcpservers.org (form at mcpservers.org/submit)

- Website: https://freddy.coach/?utm_source=mcpservers-org&utm_medium=mcp-directory&utm_campaign=listings
- Remote: yes
- Contact email: support@freddy.coach
- Description: the One line text
- Free review (about 2 weeks, per Tracert, 7 Nov 2026). The 39 USD premium is a money decision for Tom.

## MCP Market (mcpmarket.com)

freddy already has a page (mcpmarket.com/server/freddy, title "Freddy: Connect Wearables & Health Data to AI Assistants"). Its text is old and uses a capital F. Claim it with the listing repo and replace the text with the Short and Long texts.

## LobeHub (lobehub.com/mcp)

Publish with the `lhm` CLI (@lobehub/market-cli), signed in with the GitHub account that owns the listing repo. Use the Long text.

## Cursor directory (cursor.directory/plugins)

Sign in on cursor.directory and submit the listing repo as a plugin (`.cursor-plugin/plugin.json`). The company account question is open on Cursor's forum; submit from the reThrive-Labs org owner.

## ClawHub

`clawhub publish clawhub/freddy` from the listing repo, signed in with GitHub.

## Hermes Agent marketplace

The repo is an Agent Plugins v1 package, so `hermes plugins install reThrive-Labs/freddy-mcp-listing` works once the repo is public. How a package gets onto hermes-agent.nousresearch.com/marketplace was not confirmed; check their docs first.

## Gemini CLI extension gallery

No form. Add the GitHub topic `gemini-cli-extension` to the listing repo; Google crawls tagged repos daily (geminicli.com/docs/extensions/releasing).

## Glama

The connector coach.freddy/freddy is already listed with ownership verified. Optional: add the listing repo on Glama so the repo page also shows freddy; `glama.json` names the maintainer.

## Official MCP Registry (update, not a new listing)

`mcp-publisher publish` with the new `server.json` (version 1.1.0: icon, repository, UTM website URL, new description). The namespace coach.freddy is proved by domain (DNS TXT or https://freddy.coach/.well-known/mcp-registry-auth). Whoever published 1.0.0 on 13 Jun 2026 holds that key; find it before the update.
