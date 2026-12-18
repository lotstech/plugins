# LotsLink

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/lots-link-d08404a2/badge.svg)](https://www.tensorblock.co/mcp/servers/lots-link-d08404a2)

Free, unlimited short links, QR codes and click analytics your AI agent can create and track.

This plugin connects your AI agent to the LotsLink MCP server and adds its skill, which teaches the agent LotsLink's tools, rules and conventions so it works correctly without step-by-step prompting. It is built for Claude and Claude Code, and it also carries the Agent Plugins files that other agents read.

## Install

In Claude Code:

```
/plugin install lotslink --marketplace lotstech/plugins
```

The skill alone, for any agent: `npx skills add lotstech/plugins --skill lots-link`.

## What it contains

- MCP server: `https://api.lots.link/mcp` (remote, Streamable HTTP). Sign in with your LotsLink account (OAuth) when your agent asks.
- `lots-link`: Manage LotsLink short links, QR codes, campaign projects, branded domains and click analytics through its MCP server. Use when the user wants you to create, organize or measure their links or make QR codes for them.

## What it runs and sends

Nothing runs on your computer: the plugin has no local code. Your agent sends its requests to `https://api.lots.link/mcp`, which LotsTech runs, and it acts in your LotsLink account only after you sign in and allow it. See the [privacy policy](https://www.lotstech.com/privacy-policy) and [terms](https://www.lotstech.com/terms-of-service).

## Links

- [LotsLink](https://lots.link)
- [Help](https://lots.link/help)
- [All LotsTech plugins](https://github.com/lotstech/plugins)
