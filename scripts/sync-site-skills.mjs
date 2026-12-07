#!/usr/bin/env node
// LotsDirectory and LotsAgent publish their skill on their own sites (lots.directory/skill.md,
// lotsagent.com/skill.md), which stay the source. This copies each into <folder>/SKILL.md under the
// spec frontmatter below, so the repo (and the plugin bundles built from it) carry the same text.
//   node scripts/sync-site-skills.mjs          write the copies
//   node scripts/sync-site-skills.mjs --check  exit 1 when a copy differs from the live site
// LotsTeam task 5439124f, 7 Dec 2026.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export const SITE_SKILLS = [
  {
    folder: 'plugins/lots-directory/skills/lots-directory',
    source: 'https://lots.directory/skill.md',
    frontmatter: [
      'name: lots-directory',
      'description: >-',
      '  List and launch a product on LotsDirectory through its MCP server: a public product page with images',
      '  and a badge, weekly launches, directory submissions and answers to visitors\' questions. Use when the',
      '  user wants their product listed, launched or submitted to directories.',
      'compatibility: Any compatible remote MCP client, including ChatGPT, Claude and coding agents',
      'metadata:',
      '  author: lotstech',
      '  platform: lots.directory',
      '  mcp_endpoint: https://api.lots.directory/mcp',
      '  source: https://lots.directory/skill.md',
    ],
  },
  {
    folder: 'plugins/lots-agent/skills/lots-agent',
    source: 'https://lotsagent.com/skill.md',
    frontmatter: [
      'name: lots-agent',
      'description: >-',
      '  Build and run AI agents on LotsAgent through its MCP server: agents, knowledge, skills, workspaces and',
      '  team, or one agent the person built. Use when the user wants you to create, change, test or publish',
      '  their LotsAgent agents.',
      'compatibility: Any compatible remote MCP client, including ChatGPT, Claude and coding agents',
      'metadata:',
      '  author: lotstech',
      '  platform: lotsagent.com',
      '  mcp_endpoint: https://api.lotsagent.com/mcp',
      '  source: https://lotsagent.com/skill.md',
    ],
  },
];

const check = process.argv.includes('--check');
let stale = 0;
for (const skill of SITE_SKILLS) {
  const res = await fetch(skill.source, { headers: { accept: 'text/markdown, text/plain' } });
  if (!res.ok) throw new Error(`${skill.source} answered ${res.status}`);
  const body = (await res.text()).replace(/\r\n/g, '\n').trimEnd() + '\n';
  const text = `---\n${skill.frontmatter.join('\n')}\n---\n\n${body}`;
  const path = join(root, skill.folder, 'SKILL.md');
  const current = existsSync(path) ? readFileSync(path, 'utf8') : '';
  if (current === text) continue;
  stale++;
  if (check) {
    console.error(`${skill.folder}/SKILL.md differs from ${skill.source}`);
  } else {
    mkdirSync(join(root, skill.folder), { recursive: true });
    writeFileSync(path, text);
    console.log(`wrote ${skill.folder}/SKILL.md from ${skill.source}`);
  }
}
if (check && stale) process.exit(1);
if (check) console.log('site skills match their live sources');
