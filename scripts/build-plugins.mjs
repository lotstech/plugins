#!/usr/bin/env node
// Builds the plugin bundles in plugins/<name>/ around the skills already there, and the marketplace file
// (LotsTeam task 5439124f, phase 2, 7 Dec 2026). One plugin per product: its hosted MCP server and its skills.
//
// Each plugin folder gets, generated from PRODUCTS below:
//   .claude-plugin/plugin.json  Claude Code and the Claude plugin directory
//   .mcp.json                   Claude: the remote MCP server
//   plugin.json + mcp.json      Agent Plugins 1.0 (agent-plugins.org): ChatGPT, Codex, Cursor
//   README.md, LICENSE, icon.png
// and .claude-plugin/marketplace.json at the root lists them all.
//
//   node scripts/build-plugins.mjs          write everything (fetches each product's icon once)
//   node scripts/build-plugins.mjs --check  exit 1 when a generated file is out of date
// Edit PRODUCTS or the templates here, never the generated files.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const VERSION = '1.0.0';
const LICENSE_ID = 'MIT';
const REPO = 'https://github.com/lotstech/plugins';
const AUTHOR = { name: 'LotsTech', url: 'https://www.lotstech.com' };
// LotsSocial has its own policy pages; every other product uses LotsTech's (founder, 7 Dec 2026).
const COMPANY_PRIVACY = 'https://www.lotstech.com/privacy-policy';
const COMPANY_TERMS = 'https://www.lotstech.com/terms-of-service';

// Descriptions are the products' MCP Registry descriptions (lots-mcp-server registry/<key>/server.json).
export const PRODUCTS = [
  { plugin: 'lots-social', title: 'LotsSocial', server: 'lotssocial', site: 'https://lots.social', mcp: 'https://api.lots.social/mcp',
    description: 'Schedule, publish and track social posts on 11 networks from any AI agent, with a full dashboard.',
    privacy: 'https://lots.social/privacy-policy', terms: 'https://lots.social/terms-of-service', keywords: ['social media', 'scheduling', 'analytics'] },
  { plugin: 'lots-blog', title: 'LotsBlog', server: 'lotsblog', site: 'https://lots.blog', mcp: 'https://api.lots.blog/mcp',
    description: 'Publish and run a blog on your own domain from any AI agent, with hosting and technical SEO.',
    privacy: COMPANY_PRIVACY, terms: COMPANY_TERMS, keywords: ['blog', 'seo', 'publishing'] },
  { plugin: 'lots-team', title: 'LotsTeam', server: 'lotsteam', site: 'https://lots.team', mcp: 'https://api.lots.team/mcp',
    description: 'Turn user requests and support messages into tasks and tell users what shipped, from any AI agent.',
    privacy: COMPANY_PRIVACY, terms: COMPANY_TERMS, keywords: ['tasks', 'support', 'changelog'] },
  { plugin: 'lots-crm', title: 'LotsCRM', server: 'lotscrm', site: 'https://lotscrm.com', mcp: 'https://api.lotscrm.com/mcp',
    description: 'The CRM that stays up to date: contacts, companies, deals, pipelines and follow-ups.',
    privacy: COMPANY_PRIVACY, terms: COMPANY_TERMS, keywords: ['crm', 'sales', 'pipeline'] },
  { plugin: 'lots-notes', title: 'LotsNotes', server: 'lotsnotes', site: 'https://lotsnotes.com', mcp: 'https://api.lotsnotes.com/mcp',
    description: 'Business context every AI agent reads: positioning, customers, decisions and rules in shared notes.',
    privacy: COMPANY_PRIVACY, terms: COMPANY_TERMS, keywords: ['notes', 'context', 'knowledge'] },
  { plugin: 'lots-link', title: 'LotsLink', server: 'lotslink', site: 'https://lots.link', mcp: 'https://api.lots.link/mcp',
    description: 'Free, unlimited short links, QR codes and click analytics your AI agent can create and track.',
    privacy: COMPANY_PRIVACY, terms: COMPANY_TERMS, keywords: ['short links', 'qr codes', 'analytics'] },
  { plugin: 'lots-business', title: 'LotsBusiness', server: 'lotsbusiness', site: 'https://lots.business', mcp: 'https://api.lots.business/mcp',
    description: 'Get your business online and found: website, Google Business Profile, business email and listings',
    privacy: COMPANY_PRIVACY, terms: COMPANY_TERMS, keywords: ['website', 'google business profile', 'local business'] },
  { plugin: 'lots-mail', title: 'LotsMail', server: 'lotsmail', site: 'https://lotsmail.to', mcp: 'https://api.lotsmail.to/mcp',
    description: 'Business email on your own domain that your AI agent can read, search and draft in.',
    privacy: COMPANY_PRIVACY, terms: COMPANY_TERMS, keywords: ['email', 'inbox', 'business email'] },
  { plugin: 'lots-invoice', title: 'LotsInvoice', server: 'lotsinvoice', site: 'https://lotsinvoice.com', mcp: 'https://api.lotsinvoice.com/mcp',
    description: 'Professional invoicing: exact invoices and estimates, a client portal and reminders, from any agent.',
    privacy: COMPANY_PRIVACY, terms: COMPANY_TERMS, keywords: ['invoicing', 'estimates', 'payments'] },
  { plugin: 'lots-store', title: 'LotsStore', server: 'lotsstore', site: 'https://lotsstore.app', mcp: 'https://api.lotsstore.app/mcp',
    description: 'Your online store: products, stock, orders, customers and payments into your own account.',
    privacy: COMPANY_PRIVACY, terms: COMPANY_TERMS, keywords: ['ecommerce', 'online store', 'orders'] },
  { plugin: 'lots-directory', title: 'LotsDirectory', server: 'lotsdirectory', site: 'https://lots.directory', mcp: 'https://api.lots.directory/mcp',
    description: 'Launch once, get found everywhere: a product page built for search and AI, run from your AI agent.',
    privacy: COMPANY_PRIVACY, terms: COMPANY_TERMS, keywords: ['product launch', 'directory', 'listings'] },
  { plugin: 'lots-agent', title: 'LotsAgent', server: 'lotsagent', site: 'https://lotsagent.com', mcp: 'https://api.lotsagent.com/mcp',
    description: 'Put a real AI agent to work today, built from your knowledge, your skills and your tools.',
    privacy: COMPANY_PRIVACY, terms: COMPANY_TERMS, keywords: ['ai agents', 'automation', 'knowledge'] },
];

const json = (value) => `${JSON.stringify(value, null, 2)}\n`;

/** Name and description of each skill in a plugin, read from its SKILL.md frontmatter. */
function skillsOf(plugin) {
  const dir = join(root, 'plugins', plugin, 'skills');
  return readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => {
    const md = readFileSync(join(dir, d.name, 'SKILL.md'), 'utf8');
    const fm = md.match(/^---\n([\s\S]*?)\n---\n/)[1];
    const folded = fm.match(/^description: >-?\n((?:  .*\n?)+)/m);
    const plain = fm.match(/^description: (?!>)(.*)$/m);
    const description = (folded ? folded[1].split('\n').map((l) => l.trim()).join(' ') : plain[1]).trim().replace(/^"(.*)"$/, '$1');
    return { name: d.name, description };
  }).sort((a, b) => (a.name === plugin ? -1 : b.name === plugin ? 1 : a.name.localeCompare(b.name)));
}

function readme(p, skills) {
  const skillLines = skills.map((s) => `- \`${s.name}\`: ${s.description}`).join('\n');
  return `# ${p.title}

${p.description}

This plugin connects your AI agent to the ${p.title} MCP server and adds ${skills.length === 1 ? 'its skill, which teaches' : 'its skills, which teach'} the agent ${p.title}'s tools, rules and conventions so it works correctly without step-by-step prompting. It is built for Claude and Claude Code, and it also carries the Agent Plugins files that other agents read.

## Install

In Claude Code:

\`\`\`
/plugin install ${p.server} --marketplace lotstech/plugins
\`\`\`

The ${skills.length === 1 ? 'skill' : 'skills'} alone, for any agent: \`${skills.map((s) => `npx skills add lotstech/plugins --skill ${s.name}`).join('` and `')}\`.

## What it contains

- MCP server: \`${p.mcp}\` (remote, Streamable HTTP). Sign in with your ${p.title} account (OAuth) when your agent asks.
${skillLines}

## What it runs and sends

Nothing runs on your computer: the plugin has no local code. Your agent sends its requests to \`${p.mcp}\`, which LotsTech runs, and it acts in your ${p.title} account only after you sign in and allow it. See the [privacy policy](${p.privacy}) and [terms](${p.terms}).

## Links

- [${p.title}](${p.site})
- [Help](${p.site}/help)
- [All LotsTech plugins](${REPO})
`;
}

const LICENSE_TEXT = `MIT License

Copyright (c) 2026 LotsTech AI Solutions Private Limited

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`;

/**
 * The plugin's name is the product's own name (lotsteam, lotssocial), the same as its MCP server and registry entry.
 * The Claude directory refuses lots-team and the like as "very close" to an unrelated connector (portal validation,
 * 7 Dec 2026). The folder stays plugins/lots-<x>: the MCP Registry entries link there.
 */
const nameOf = (p) => p.server;

function files(p) {
  const skills = skillsOf(p.plugin);
  return {
    '.claude-plugin/plugin.json': json({
      name: nameOf(p),
      displayName: p.title,
      version: VERSION,
      description: p.description,
      author: AUTHOR,
      homepage: p.site,
      repository: REPO,
      license: LICENSE_ID,
      keywords: p.keywords,
      icon: './.claude-plugin/icon.png',
      documentationUrl: `${p.site}/help`,
      supportUrl: `${p.site}/help`,
      privacyPolicyUrl: p.privacy,
      termsOfServiceUrl: p.terms,
    }),
    '.mcp.json': json({ mcpServers: { [p.server]: { type: 'http', url: p.mcp } } }),
    'plugin.json': json({
      $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
      name: nameOf(p),
      version: VERSION,
      description: p.description,
      author: AUTHOR,
      homepage: p.site,
      repository: REPO,
      license: LICENSE_ID,
      keywords: p.keywords,
    }),
    'mcp.json': json({
      $schema: 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json',
      mcpServers: { [p.server]: { type: 'streamable-http', url: p.mcp } },
    }),
    'README.md': readme(p, skills),
    LICENSE: LICENSE_TEXT,
  };
}

const marketplace = json({
  name: 'lotstech',
  description: 'LotsTech plugins: each connects your AI agent to one LotsTech product and teaches it that product.',
  owner: AUTHOR,
  plugins: PRODUCTS.map((p) => ({ name: nameOf(p), source: `./plugins/${p.plugin}`, description: p.description })),
});

const check = process.argv.includes('--check');
const stale = [];
function put(path, text) {
  const full = join(root, path);
  if (existsSync(full) && readFileSync(full, 'utf8') === text) return;
  stale.push(path);
  if (check) return;
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, text);
}

for (const p of PRODUCTS) {
  for (const [path, text] of Object.entries(files(p))) put(join('plugins', p.plugin, path), text);
  const icon = join(root, 'plugins', p.plugin, '.claude-plugin', 'icon.png');
  if (!existsSync(icon)) {
    if (check) stale.push(`plugins/${p.plugin}/.claude-plugin/icon.png`);
    else {
      const res = await fetch(`${p.site}/apple-touch-icon.png`);
      if (!res.ok || !(res.headers.get('content-type') || '').includes('image/png')) throw new Error(`${p.site}/apple-touch-icon.png: ${res.status}`);
      writeFileSync(icon, Buffer.from(await res.arrayBuffer()));
    }
  }
}
put('.claude-plugin/marketplace.json', marketplace);

if (check) {
  if (stale.length) {
    console.error(`out of date: ${stale.join(', ')}\nrun node scripts/build-plugins.mjs`);
    process.exit(1);
  }
  console.log(`${PRODUCTS.length} plugins up to date`);
} else {
  console.log(`${PRODUCTS.length} plugins built (${stale.length} files written)`);
}
