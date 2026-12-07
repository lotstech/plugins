# LotsNotes

Business context every AI agent reads: positioning, customers, decisions and rules in shared notes.

This plugin connects your AI agent to the LotsNotes MCP server and adds its skill, which teaches the agent LotsNotes's tools, rules and conventions so it works correctly without step-by-step prompting. It is built for Claude and Claude Code, and it also carries the Agent Plugins files that other agents read.

## Install

In Claude Code:

```
/plugin install lots-notes --marketplace lotstech/plugins
```

The skill alone, for any agent: `npx skills add lotstech/plugins --skill lots-notes`.

## What it contains

- MCP server: `https://api.lotsnotes.com/mcp` (remote, Streamable HTTP). Sign in with your LotsNotes account (OAuth) when your agent asks.
- `lots-notes`: Read and keep the user's shared business context in LotsNotes through its MCP server. Use when the user asks you to read their AGENTS.md or business notes before working, find a note, save a decision, or organize notes into workspaces and folders.

## What it runs and sends

Nothing runs on your computer: the plugin has no local code. Your agent sends its requests to `https://api.lotsnotes.com/mcp`, which LotsTech runs, and it acts in your LotsNotes account only after you sign in and allow it. See the [privacy policy](https://www.lotstech.com/privacy-policy) and [terms](https://www.lotstech.com/terms-of-service).

## Links

- [LotsNotes](https://lotsnotes.com)
- [Help](https://lotsnotes.com/help)
- [All LotsTech plugins](https://github.com/lotstech/plugins)
