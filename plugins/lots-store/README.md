# LotsStore
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/lotsstore-app-8777ceae/badge.svg)](https://www.tensorblock.co/mcp/servers/lotsstore-app-8777ceae)


Your online store: products, stock, orders, customers and payments into your own account.

This plugin connects your AI agent to the LotsStore MCP server and adds its skill, which teaches the agent LotsStore's tools, rules and conventions so it works correctly without step-by-step prompting. It is built for Claude and Claude Code, and it also carries the Agent Plugins files that other agents read.

## Install

In Claude Code:

```
/plugin install lotsstore --marketplace lotstech/plugins
```

The skill alone, for any agent: `npx skills add lotstech/plugins --skill lots-store`.

## What it contains

- MCP server: `https://api.lotsstore.app/mcp` (remote, Streamable HTTP). Sign in with your LotsStore account (OAuth) when your agent asks.
- `lots-store`: Run a LotsStore online store (products, stock, orders, customers, discounts, payments and domains) through its MCP server. Use when the user wants you to add or update products, check stock, handle orders, set up payments or report on sales for their store.

## What it runs and sends

Nothing runs on your computer: the plugin has no local code. Your agent sends its requests to `https://api.lotsstore.app/mcp`, which LotsTech runs, and it acts in your LotsStore account only after you sign in and allow it. See the [privacy policy](https://www.lotstech.com/privacy-policy) and [terms](https://www.lotstech.com/terms-of-service).

## Links

- [LotsStore](https://lotsstore.app)
- [Help](https://lotsstore.app/help)
- [All LotsTech plugins](https://github.com/lotstech/plugins)
