#!/usr/bin/env node
// Safety lint for the skills in this repository. No dependencies.
//   node scripts/lint-skills.mjs        (tests: node --test scripts/lint-skills.test.mjs)
// SKILLS_ROOT=<dir> lints another folder (used by the tests).
// Fails when a skill that reads text written by other people has no
// "untrusted" rule under a "Read safely" heading, when SKILL.md, TOOLS.md or
// WORKFLOWS.md calls a delete tool without asking the user first,
// when a key may be pasted into chat, or when a SKILL.md quotes prices or
// another vendor's plan rules as fact.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = process.env.SKILLS_ROOT || join(dirname(fileURLToPath(import.meta.url)), '..');
// Skills live in plugins/<plugin>/skills/<skill>/ (task 5439124f); a folder at the root with SKILL.md also counts (the tests use one).
const dirsIn = (dir) => (existsSync(join(root, dir)) ? readdirSync(join(root, dir), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => (dir ? `${dir}/${d.name}` : d.name)) : []);
const skills = [
  ...dirsIn(''),
  ...dirsIn('plugins').flatMap((plugin) => dirsIn(`${plugin}/skills`)),
].filter((dir) => existsSync(join(root, dir, 'SKILL.md')));
const read = (...p) => (existsSync(join(root, ...p)) ? readFileSync(join(root, ...p), 'utf8') : '');
const problems = [];

/** The body of the SKILL.md "## Read safely" section (up to the next heading of the same or higher level). */
function readSafely(md) {
  const m = md.match(/^(#{1,3})\s+Read safely\s*$/im);
  if (!m) return '';
  const rest = md.slice(m.index + m[0].length);
  const next = rest.search(new RegExp(`^#{1,${m[1].length}}\\s`, 'm'));
  return next === -1 ? rest : rest.slice(0, next);
}

// Tools that return text written by customers, visitors or other outsiders.
const outsideText = /\b(list_contact_messages|get_contact_thread|list_posts|list_post_comments|list_business_reviews|autofill_business_from_url|list_product_reviews|list_checkout_orders|bulk_upsert_prospects|get_timeline|get_document|get_thread|search_mail)\b/;

/**
 * The Agent Skills specification (agentskills.io/specification, read 7 Dec 2026, task 5439124f): frontmatter
 * `name` (1-64, lowercase letters, digits and single hyphens, same as the folder), `description` (1-1024),
 * optional `license`, `compatibility` (1-500, top level), `metadata` (string values), `allowed-tools`; SKILL.md
 * under 500 lines. A flat YAML reader is enough for our frontmatter (scalars, `>-` folded text, one-level maps).
 */
const SPEC_FIELDS = new Set(['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools']);
function frontmatter(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  const out = {};
  let key = null;
  let folded = false;
  for (const line of m[1].split('\n')) {
    const top = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (top) {
      key = top[1];
      const value = top[2].trim();
      folded = value === '>-' || value === '>' || value === '|';
      out[key] = folded ? '' : value === '' ? {} : value.replace(/^"(.*)"$/, '$1');
      continue;
    }
    if (!key) continue;
    if (folded) {
      out[key] = `${out[key]} ${line.trim()}`.trim();
      continue;
    }
    const sub = line.match(/^\s+([A-Za-z][\w-]*):\s*(.*)$/);
    if (sub && typeof out[key] === 'object') out[key][sub[1]] = sub[2].trim().replace(/^"(.*)"$/, '$1');
  }
  return out;
}

function specProblems(name, md) {
  const found = [];
  const fm = frontmatter(md);
  if (!fm) return [`${name}/SKILL.md: no YAML frontmatter`];
  for (const field of Object.keys(fm)) if (!SPEC_FIELDS.has(field)) found.push(`${name}/SKILL.md: "${field}" is not a spec field (put it under metadata)`);
  if (fm.name !== name.split('/').pop()) found.push(`${name}/SKILL.md: name "${fm.name}" must equal the folder name`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(fm.name || '') || (fm.name || '').length > 64) found.push(`${name}/SKILL.md: name must be 1-64 lowercase letters, digits and single hyphens`);
  const description = typeof fm.description === 'string' ? fm.description : '';
  if (!description || description.length > 1024) found.push(`${name}/SKILL.md: description must be 1-1024 characters (is ${description.length})`);
  if (fm.compatibility !== undefined && (typeof fm.compatibility !== 'string' || !fm.compatibility || fm.compatibility.length > 500)) {
    found.push(`${name}/SKILL.md: compatibility must be 1-500 characters`);
  }
  if (fm.metadata !== undefined && typeof fm.metadata !== 'object') found.push(`${name}/SKILL.md: metadata must be a map`);
  if (fm.metadata && typeof fm.metadata === 'object' && 'compatibility' in fm.metadata) {
    found.push(`${name}/SKILL.md: compatibility is a top-level field, not metadata`);
  }
  if (md.split('\n').length > 500) found.push(`${name}/SKILL.md: over 500 lines; move detail to references/`);
  return found;
}

for (const name of skills) {
  const skill = read(name, 'SKILL.md');
  problems.push(...specProblems(name, skill));
  const all = skill + read(name, 'references', 'TOOLS.md') + read(name, 'references', 'WORKFLOWS.md');

  // The rule must be the text of a "## Read safely" section, not the word "untrusted" anywhere (task fbab8863 SK-1).
  if (outsideText.test(all) && !/untrusted/i.test(readSafely(skill))) {
    problems.push(`${name}/SKILL.md: reads outside text (${all.match(outsideText)[1]}) but has no untrusted-content rule under a "Read safely" heading`);
  }

  // Delete calls need the user's go-ahead wherever they are written, not only in WORKFLOWS.md (task fbab8863 SK-1).
  for (const file of ['SKILL.md', 'references/TOOLS.md', 'references/WORKFLOWS.md']) {
    const lines = read(name, ...file.split('/')).split('\n');
    lines.forEach((line, i) => {
      if (/\b\w*delete\w*\(/.test(line)) {
        const before = lines.slice(Math.max(0, i - 3), i + 1).join('\n');
        if (!/\b(ask|asks|confirm|confirms|names)\b/i.test(before)) {
          problems.push(`${name}/${file}:${i + 1}: delete call without asking the user first`);
        }
      }
      if (/lotslink_create_link\(.*\bdomain_id=/.test(line)) {
        problems.push(`${name}/${file}:${i + 1}: lotslink_create_link takes custom_domain_id, not domain_id`);
      }
    });
  }

  if (/paste a key into chat if/i.test(skill)) {
    problems.push(`${name}/SKILL.md: the never-paste-a-key rule must not have exceptions`);
  }
  // Lines about minor units are currency examples, not prices.
  const priced = skill.split('\n').filter((l) => !/minor units/.test(l)).join('\n');
  const price = priced.match(/[$₹€£]\d[\d,.]*|\b\d[\d,]*\s+(free\s+)?(starter\s+)?credits\b/);
  if (price) problems.push(`${name}/SKILL.md: hard-coded price or allowance "${price[0]}"; point to the billing tool or pricing page`);
  if (/ChatGPT (on )?(Business|Enterprise|Edu|Pro)\b/.test(skill)) {
    problems.push(`${name}/SKILL.md: states ChatGPT plan rules as fact; say to check the current limits`);
  }
}

if (problems.length) {
  console.error(problems.map((p) => `- ${p}`).join('\n'));
  console.error(`\n${problems.length} problem(s) in ${skills.length} skills`);
  process.exit(1);
}
console.log(`${skills.length} skills pass the safety lint`);
