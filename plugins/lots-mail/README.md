# LotsMail

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/lotsmail-to-2fc68e3d/badge.svg)](https://www.tensorblock.co/mcp/servers/lotsmail-to-2fc68e3d)

Business email on your own domain that your AI agent can read, search and draft in.

This plugin connects your AI agent to the LotsMail MCP server and adds its skill, which teaches the agent LotsMail's tools, rules and conventions so it works correctly without step-by-step prompting. It is built for Claude and Claude Code, and it also carries the Agent Plugins files that other agents read.

## Install

In Claude Code:

```
/plugin install lotsmail --marketplace lotstech/plugins
```

The skill alone, for any agent: `npx skills add lotstech/plugins --skill lots-mail`.

## What it contains

- MCP server: `https://api.lotsmail.to/mcp` (remote, Streamable HTTP). Sign in with your LotsMail account (OAuth) when your agent asks.
- `lots-mail`: Work in a LotsMail business inbox (mailboxes on the customer's own domain) through its MCP server. Use when the user wants you to read or search their email, summarize conversations, draft replies for review, send or reply when they have allowed it, check whether a message was delivered, tidy their inbox, or look up and manage their contacts.

## What it runs and sends

Nothing runs on your computer: the plugin has no local code. Your agent sends its requests to `https://api.lotsmail.to/mcp`, which LotsTech runs, and it acts in your LotsMail account only after you sign in and allow it. See the [privacy policy](https://www.lotstech.com/privacy-policy) and [terms](https://www.lotstech.com/terms-of-service).

## Links

- [LotsMail](https://lotsmail.to)
- [Help](https://lotsmail.to/help)
- [All LotsTech plugins](https://github.com/lotstech/plugins)
