# LotsDirectory

Launch once, get found everywhere: a product page built for search and AI, run from your AI agent.

This plugin connects your AI agent to the LotsDirectory MCP server and adds its skill, which teaches the agent LotsDirectory's tools, rules and conventions so it works correctly without step-by-step prompting. It is built for Claude and Claude Code, and it also carries the Agent Plugins files that other agents read.

## Install

In Claude Code:

```
/plugin install lots-directory --marketplace lotstech/plugins
```

The skill alone, for any agent: `npx skills add lotstech/plugins --skill lots-directory`.

## What it contains

- MCP server: `https://api.lots.directory/mcp` (remote, Streamable HTTP). Sign in with your LotsDirectory account (OAuth) when your agent asks.
- `lots-directory`: List and launch a product on LotsDirectory through its MCP server: a public product page with images and a badge, weekly launches, directory submissions and answers to visitors' questions. Use when the user wants their product listed, launched or submitted to directories.

## What it runs and sends

Nothing runs on your computer: the plugin has no local code. Your agent sends its requests to `https://api.lots.directory/mcp`, which LotsTech runs, and it acts in your LotsDirectory account only after you sign in and allow it. See the [privacy policy](https://www.lotstech.com/privacy-policy) and [terms](https://www.lotstech.com/terms-of-service).

## Links

- [LotsDirectory](https://lots.directory)
- [Help](https://lots.directory/help)
- [All LotsTech plugins](https://github.com/lotstech/plugins)
