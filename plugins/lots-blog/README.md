# LotsBlog

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/lots-blog-0cd7687a/badge.svg)](https://www.tensorblock.co/mcp/servers/lots-blog-0cd7687a)

Publish and run a blog on your own domain from any AI agent, with hosting and technical SEO.

This plugin connects your AI agent to the LotsBlog MCP server and adds its skill, which teaches the agent LotsBlog's tools, rules and conventions so it works correctly without step-by-step prompting. It is built for Claude and Claude Code, and it also carries the Agent Plugins files that other agents read.

## Install

In Claude Code:

```
/plugin install lotsblog --marketplace lotstech/plugins
```

The skill alone, for any agent: `npx skills add lotstech/plugins --skill lots-blog`.

## What it contains

- MCP server: `https://api.lots.blog/mcp` (remote, Streamable HTTP). Sign in with your LotsBlog account (OAuth) when your agent asks.
- `lots-blog`: Operate the user's blog through LotsBlog MCP: create and update articles, upload images, manage topics, schedule and publish, and read analytics.

## What it runs and sends

Nothing runs on your computer: the plugin has no local code. Your agent sends its requests to `https://api.lots.blog/mcp`, which LotsTech runs, and it acts in your LotsBlog account only after you sign in and allow it. See the [privacy policy](https://www.lotstech.com/privacy-policy) and [terms](https://www.lotstech.com/terms-of-service).

## Links

- [LotsBlog](https://lots.blog)
- [Help](https://lots.blog/help)
- [All LotsTech plugins](https://github.com/lotstech/plugins)
