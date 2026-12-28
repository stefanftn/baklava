#!/usr/bin/env node
// data/sources.json from the articles in the data/research branch.
// Usage: node scripts/make-sources.mjs <folder with research/wiki>. Entries that are already there stay.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, readJson } from './lib.mjs';
const dir = process.argv[2];
const have = new Map(readJson('data/sources.json', []).map((s) => [s.id, s]));
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.txt'))) {
  const [title, url] = fs.readFileSync(path.join(dir, f), 'utf8').split('\n', 2);
  const [, lang, name] = f.match(/^(\w\w)-(.*)\.txt$/);
  const slug = name.replace(/-s-/g, 's-').replace(/ı/g, 'i').replace(/đ/g, 'd');
  const id = `w-${lang === 'en' ? '' : `${lang}-`}${slug}`;
  have.set(id, { id, title, lang, site: 'Wikipedia', revision: Number(url.match(/oldid=(\d+)/)?.[1]), license: 'CC BY-SA 4.0' });
}
// Dictionary and phrasebook pages: research/words next to research/wiki
const words = path.join(dir, '../words');
const SITES = { 'en.wiktionary': ['wt', 'Wiktionary'], 'en.wikivoyage': ['wv', 'Wikivoyage'] };
if (fs.existsSync(words)) for (const f of fs.readdirSync(words).filter((x) => x.endsWith('.txt'))) {
  const [title, url] = fs.readFileSync(path.join(words, f), 'utf8').split('\n', 2);
  const [, site, name] = f.match(/^(\w+\.\w+)-(.*)\.txt$/);
  const id = `${SITES[site][0]}-${name.replace(/ı/g, 'i')}`;
  have.set(id, { id, title, lang: 'en', site: SITES[site][1], revision: Number(url.match(/oldid=(\d+)/)?.[1]), license: 'CC BY-SA 4.0' });
}
const list = [...have.values()].sort((a, b) => (a.id < b.id ? -1 : 1));
fs.writeFileSync(path.join(ROOT, 'data/sources.json'), `[\n${list.map((s) => JSON.stringify(s)).join(',\n')}\n]\n`);
console.log(`${list.length} sources`);
