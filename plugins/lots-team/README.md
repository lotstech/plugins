# LotsTeam

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/lots-team-6dff83e2/badge.svg)](https://www.tensorblock.co/mcp/servers/lots-team-6dff83e2)

Turn user requests and support messages into tasks and tell users what shipped, from any AI agent.

This plugin connects your AI agent to the LotsTeam MCP server and adds its skill, which teaches the agent LotsTeam's tools, rules and conventions so it works correctly without step-by-step prompting. It is built for Claude and Claude Code, and it also carries the Agent Plugins files that other agents read.

## Install

In Claude Code:

```
/plugin install lotsteam --marketplace lotstech/plugins
```

The skill alone, for any agent: `npx skills add lotstech/plugins --skill lots-team`.

## What it contains

- MCP server: `https://api.lots.team/mcp` (remote, Streamable HTTP). Sign in with your LotsTeam account (OAuth) when your agent asks.
- `lots-team`: Work in a LotsTeam workspace (posts, tasks, support cases and changelog) from ChatGPT, Claude, or another MCP client. Use this skill when a founder or teammate asks you to handle product-ops work in lots.team.

## What it runs and sends

Nothing runs on your computer: the plugin has no local code. Your agent sends its requests to `https://api.lots.team/mcp`, which LotsTech runs, and it acts in your LotsTeam account only after you sign in and allow it. See the [privacy policy](https://www.lotstech.com/privacy-policy) and [terms](https://www.lotstech.com/terms-of-service).

## Links

- [LotsTeam](https://lots.team)
- [Help](https://lots.team/help)
- [All LotsTech plugins](https://github.com/lotstech/plugins)
