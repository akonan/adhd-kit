#!/usr/bin/env node
// Builds docs/index.html from site/template.html, site/kortit.json and prompts/fi/*.md.
// Usage: node scripts/build-page.mjs          write docs/index.html
//        node scripts/build-page.mjs --check  exit 1 if docs/index.html is out of date
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const { repoUrl, kortit } = JSON.parse(read('site/kortit.json'));
const required = ['id', 'otsikko', 'kun', 'tekee', 'kayta', 'perustuu'];

const cards = kortit.map((k, i) => {
  for (const key of required) if (!k[key]) throw new Error(`kortit.json: "${k.id ?? i}" is missing "${key}"`);
  const file = `prompts/fi/${k.id}.md`;
  if (!existsSync(join(root, file))) throw new Error(`Missing prompt file: ${file}`);
  const prompt = read(file).trim();
  if (!prompt) throw new Error(`Empty prompt file: ${file}`);
  const n = String(i + 1).padStart(2, '0');
  return `  <section class="card" id="${esc(k.id)}">
    <div class="card-head"><span class="num">${n}</span><h2>${esc(k.otsikko)}</h2></div>
    <p class="when">${esc(k.kun)}</p>
    <p class="does">${esc(k.tekee)}</p>
    <div class="actions"><button class="copy" type="button">Kopioi prompti</button><span class="hint"></span></div>
    <details><summary>Lue prompti ennen kuin kopioit</summary><pre class="prompt">${esc(prompt)}</pre></details>
    <dl class="meta">
      <div><dt>Käyttö</dt><dd>${esc(k.kayta)}</dd></div>
      <div><dt>Perustuu</dt><dd>${esc(k.perustuu)}</dd></div>
    </dl>
  </section>`;
}).join('\n');

const repo = repoUrl ? ` Promptit ovat myös <a href="${esc(repoUrl)}">GitHubissa</a>.` : '';
const html = read('site/template.html')
  .replace('<!--KORTIT-->', cards)
  .replace('<!--REPO-->', repo)
  .replace('<span class="n">5</span>', String(kortit.length));

const out = join(root, 'docs/index.html');
if (process.argv.includes('--check')) {
  const current = existsSync(out) ? readFileSync(out, 'utf8') : '';
  if (current !== html) { console.error('docs/index.html is out of date. Run: node scripts/build-page.mjs'); process.exit(1); }
  console.log('docs/index.html is up to date.');
} else {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log(`Wrote docs/index.html with ${kortit.length} prompts.`);
}
