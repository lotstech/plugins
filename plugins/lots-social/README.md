# LotsSocial

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/lots-social-1c3e91d3/badge.svg)](https://www.tensorblock.co/mcp/servers/lots-social-1c3e91d3)

Schedule, publish and track social posts on 11 networks from any AI agent, with a full dashboard.

This plugin connects your AI agent to the LotsSocial MCP server and adds its skill, which teaches the agent LotsSocial's tools, rules and conventions so it works correctly without step-by-step prompting. It is built for Claude and Claude Code, and it also carries the Agent Plugins files that other agents read.

## Install

In Claude Code:

```
/plugin install lotssocial --marketplace lotstech/plugins
```

The skill alone, for any agent: `npx skills add lotstech/plugins --skill lots-social`.

## What it contains

- MCP server: `https://api.lots.social/mcp` (remote, Streamable HTTP). Sign in with your LotsSocial account (OAuth) when your agent asks.
- `lots-social`: Connect social accounts, create and schedule social media posts, manage drafts and media, and check analytics through LotsSocial MCP or REST API. Use when the user wants their AI agent to run their social media.

## What it runs and sends

Nothing runs on your computer: the plugin has no local code. Your agent sends its requests to `https://api.lots.social/mcp`, which LotsTech runs, and it acts in your LotsSocial account only after you sign in and allow it. See the [privacy policy](https://lots.social/privacy-policy) and [terms](https://lots.social/terms-of-service).

## Links

- [LotsSocial](https://lots.social)
- [Help](https://lots.social/help)
- [All LotsTech plugins](https://github.com/lotstech/plugins)
