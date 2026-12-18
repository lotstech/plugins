# LotsInvoice

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/lotsinvoice-com-7530f81a/badge.svg)](https://www.tensorblock.co/mcp/servers/lotsinvoice-com-7530f81a)

Professional invoicing: exact invoices and estimates, a client portal and reminders, from any agent.

This plugin connects your AI agent to the LotsInvoice MCP server and adds its skill, which teaches the agent LotsInvoice's tools, rules and conventions so it works correctly without step-by-step prompting. It is built for Claude and Claude Code, and it also carries the Agent Plugins files that other agents read.

## Install

In Claude Code:

```
/plugin install lotsinvoice --marketplace lotstech/plugins
```

The skill alone, for any agent: `npx skills add lotstech/plugins --skill lots-invoice`.

## What it contains

- MCP server: `https://api.lotsinvoice.com/mcp` (remote, Streamable HTTP). Sign in with your LotsInvoice account (OAuth) when your agent asks.
- `lots-invoice`: Create, send, track and chase invoices, estimates and credit notes in LotsInvoice through its MCP server. Use when the user wants to bill a client, send a quote, record a payment, see who owes money, send reminders, set up a monthly retainer, change how their invoices look (columns, codes, taxes, templates), or get invoicing reports.

## What it runs and sends

Nothing runs on your computer: the plugin has no local code. Your agent sends its requests to `https://api.lotsinvoice.com/mcp`, which LotsTech runs, and it acts in your LotsInvoice account only after you sign in and allow it. See the [privacy policy](https://www.lotstech.com/privacy-policy) and [terms](https://www.lotstech.com/terms-of-service).

## Links

- [LotsInvoice](https://lotsinvoice.com)
- [Help](https://lotsinvoice.com/help)
- [All LotsTech plugins](https://github.com/lotstech/plugins)
