// Shared helpers for reading the content files.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const readJson = (rel, fallback) => {
  const f = path.join(ROOT, rel);
  if (!fs.existsSync(f)) { if (fallback !== undefined) return fallback; throw new Error(`Missing ${rel}`); }
  try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { throw new Error(`${rel}: ${e.message}`); }
};
const readDir = (rel) => {
  const d = path.join(ROOT, rel);
  if (!fs.existsSync(d)) return [];
  return fs.readdirSync(d).filter((f) => f.endsWith('.json')).sort().map((f) => {
    const o = readJson(`${rel}/${f}`);
    if (o.id !== f.replace(/\.json$/, '')) throw new Error(`${rel}/${f}: id "${o.id}" must match the file name`);
    return o;
  });
};
const byOrder = (a, b) => (a.order ?? 999) - (b.order ?? 999) || a.id.localeCompare(b.id);

// Everything the app shows, in one object. Presentations and routes are discovered from their folders.
export function loadContent() {
  return {
    places: readJson('data/places.json', []),
    people: readJson('data/people.json', []),
    links: readJson('data/links.json', []),
    presentations: readDir('data/presentations').sort(byOrder),
    routes: readDir('data/routes').sort(byOrder),
    serbia: readJson('data/serbia.json', { timeline: [], words: [] }),
    rulers: readJson('data/rulers.json', { eras: [], rulers: [] }),
    quiz: readJson('data/quiz.json', []),
    images: readJson('data/images.json', {}),
    sources: readJson('data/sources.json', []),
    map: readJson('data/map.json', null),
  };
}
