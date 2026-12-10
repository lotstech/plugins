# LotsCRM
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/lotscrm-com-d6b345f9/badge.svg)](https://www.tensorblock.co/mcp/servers/lotscrm-com-d6b345f9)


The CRM that stays up to date: contacts, companies, deals, pipelines and follow-ups.

This plugin connects your AI agent to the LotsCRM MCP server and adds its skill, which teaches the agent LotsCRM's tools, rules and conventions so it works correctly without step-by-step prompting. It is built for Claude and Claude Code, and it also carries the Agent Plugins files that other agents read.

## Install

In Claude Code:

```
/plugin install lotscrm --marketplace lotstech/plugins
```

The skill alone, for any agent: `npx skills add lotstech/plugins --skill lots-crm`.

## What it contains

- MCP server: `https://api.lotscrm.com/mcp` (remote, Streamable HTTP). Sign in with your LotsCRM account (OAuth) when your agent asks.
- `lots-crm`: Run a LotsCRM sales workspace (contacts, companies, deals, pipelines, activity history and follow-ups) through its MCP server. Use when the user wants you to add leads, log conversations, move deals, plan follow-ups or report on their pipeline.

## What it runs and sends

Nothing runs on your computer: the plugin has no local code. Your agent sends its requests to `https://api.lotscrm.com/mcp`, which LotsTech runs, and it acts in your LotsCRM account only after you sign in and allow it. See the [privacy policy](https://www.lotstech.com/privacy-policy) and [terms](https://www.lotstech.com/terms-of-service).

## Links

- [LotsCRM](https://lotscrm.com)
- [Help](https://lotscrm.com/help)
- [All LotsTech plugins](https://github.com/lotstech/plugins)
