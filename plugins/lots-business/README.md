# LotsBusiness
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/lots-business-a359ff70/badge.svg)](https://www.tensorblock.co/mcp/servers/lots-business-a359ff70)


Get your business online and found: website, Google Business Profile, business email and listings

This plugin connects your AI agent to the LotsBusiness MCP server and adds its skills, which teach the agent LotsBusiness's tools, rules and conventions so it works correctly without step-by-step prompting. It is built for Claude and Claude Code, and it also carries the Agent Plugins files that other agents read.

## Install

In Claude Code:

```
/plugin install lotsbusiness --marketplace lotstech/plugins
```

The skills alone, for any agent: `npx skills add lotstech/plugins --skill lots-business` and `npx skills add lotstech/plugins --skill lots-business-premium-website`.

## What it contains

- MCP server: `https://api.lots.business/mcp` (remote, Streamable HTTP). Sign in with your LotsBusiness account (OAuth) when your agent asks.
- `lots-business`: Run a business's online presence on LotsBusiness through its MCP server - one free website per account built with AI and published on yourname.lotssite.com, going live on a plan or pay as you go for its own domain, business email and more pages, Google Business Profile creation and posts (free), a directory listing guide, website messages, plus a free report on a website the owner already has and the free directory listing. Use when the user wants you to add a business, build, move or change its website, check an existing website, put a business live, set up or post to its Google profile, keep its details the same everywhere, show where to list it, or manage client businesses as an agency.
- `lots-business-premium-website`: Design and build a premium, unique website for one business on LotsBusiness through its MCP server, with a design process instead of a template - discovery, a written brief, art direction from the business's own place, audience and market, a site-specific design system, meaningful motion, a build in editable custom sections, a visual critique from screenshots at desktop and phone widths, and a quality gate. Use when the user wants a new website, a redesign, a premium or custom site, a site that stands out from competitors, or an existing site moved exactly onto LotsBusiness.

## What it runs and sends

Nothing runs on your computer: the plugin has no local code. Your agent sends its requests to `https://api.lots.business/mcp`, which LotsTech runs, and it acts in your LotsBusiness account only after you sign in and allow it. See the [privacy policy](https://www.lotstech.com/privacy-policy) and [terms](https://www.lotstech.com/terms-of-service).

## Links

- [LotsBusiness](https://lots.business)
- [Help](https://lots.business/help)
- [All LotsTech plugins](https://github.com/lotstech/plugins)
