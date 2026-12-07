# LotsAgent

Put a real AI agent to work today, built from your knowledge, your skills and your tools.

This plugin connects your AI agent to the LotsAgent MCP server and adds its skill, which teaches the agent LotsAgent's tools, rules and conventions so it works correctly without step-by-step prompting. It is built for Claude and Claude Code, and it also carries the Agent Plugins files that other agents read.

## Install

In Claude Code:

```
/plugin install lots-agent --marketplace lotstech/plugins
```

The skill alone, for any agent: `npx skills add lotstech/plugins --skill lots-agent`.

## What it contains

- MCP server: `https://api.lotsagent.com/mcp` (remote, Streamable HTTP). Sign in with your LotsAgent account (OAuth) when your agent asks.
- `lots-agent`: Build and run AI agents on LotsAgent through its MCP server: agents, knowledge, skills, workspaces and team, or one agent the person built. Use when the user wants you to create, change, test or publish their LotsAgent agents.

## What it runs and sends

Nothing runs on your computer: the plugin has no local code. Your agent sends its requests to `https://api.lotsagent.com/mcp`, which LotsTech runs, and it acts in your LotsAgent account only after you sign in and allow it. See the [privacy policy](https://www.lotstech.com/privacy-policy) and [terms](https://www.lotstech.com/terms-of-service).

## Links

- [LotsAgent](https://lotsagent.com)
- [Help](https://lotsagent.com/help)
- [All LotsTech plugins](https://github.com/lotstech/plugins)
