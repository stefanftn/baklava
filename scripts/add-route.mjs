#!/usr/bin/env node
// Creates data/routes/<id>.json. Usage: node scripts/add-route.mjs <id> "<Naslov>" <mesto1> <mesto2> ...
// For an unknown place it prints the closest existing ids and writes nothing.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadContent } from './lib.mjs';

const fold = (s) => s.toLowerCase().replace(/đ/g, 'dj').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const distance = (a, b) => { let row = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); row = next; } return row[b.length]; };
// 0 is a perfect match; compares with the id, the name, the Turkish name and every single word of them
const score = (q, p) => Math.min(...[p.id, p.name, p.native, p.label || ''].flatMap((n) => { const f = fold(n); return [f, ...f.split(' ')]; }).filter(Boolean).map((n) => (n.startsWith(q) || (q.length > 3 && n.includes(q)) ? 0.1 : distance(q, n) / Math.max(q.length, n.length))));

const [id, title, ...stops] = process.argv.slice(2);
const stopWith = (m) => { console.error(m); process.exit(1); };
if (!id || !title || stops.length < 2) stopWith('Upotreba: node scripts/add-route.mjs <id> "<Naslov>" <mesto1> <mesto2> ... (najmanje dva mesta)');
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) stopWith(`Id "${id}" sme da ima samo mala slova bez kvačica, cifre i crtice.`);
if (/\d{4}|\b\d{1,2}[.-]\d{1,2}\b/.test(`${id} ${title}`)) stopWith('Ruta se zove po temi ili „Dan 1“, nikad po datumu.');
const file = path.join(ROOT, `data/routes/${id}.json`);
if (fs.existsSync(file)) stopWith(`Ruta "${id}" već postoji.`);
const { places, presentations, routes } = loadContent();
let bad = false;
const found = stops.map((s) => {
  const p = places.find((x) => x.id === s) || places.find((x) => fold(x.name) === fold(s) || fold(x.native) === fold(s));
  if (p) return p;
  bad = true;
  const near = places.map((x) => [score(fold(s), x), x]).sort((a, b) => a[0] - b[0]).filter(([d]) => d < 0.75).slice(0, 4);
  console.error(`Nepoznato mesto "${s}". ${near.length ? `Najsličnija: ${near.map(([, x]) => `${x.id} (${x.name})`).join(', ')}` : 'Nema ničeg sličnog, treba ga prvo dodati.'}`);
  return null;
});
if (bad) process.exit(1);
const route = {
  id, order: Math.max(0, ...routes.map((r) => r.order || 0)) + 1, title, intro: '',
  stops: found.map((p, i) => {
    const story = presentations.map((s) => [s.slides.filter((x) => (x.places || []).includes(p.id)).length, s.id]).sort((a, b) => b[0] - a[0])[0];
    return { place: p.id, why: '', ...(i ? { note_before: '' } : {}), ...(story?.[0] ? { presentation: story[1] } : {}) };
  }),
};
fs.mkdirSync(path.dirname(file), { recursive: true });
fs.writeFileSync(file, `${JSON.stringify(route, null, 2)}\n`);
console.log(`Napravljeno: data/routes/${id}.json\nSada upišite "intro" i "why" za svaku stanicu (validacija traži oba), po želji "note_before" i "via", pa: node scripts/validate.mjs`);
