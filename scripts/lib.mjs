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

// Pictures: data/image-requests/<topic>.json (what we want, alt text) + data/images/<id>.json (author, licence, size; written by Actions).
export function loadImages() {
  const dir = (rel) => (fs.existsSync(path.join(ROOT, rel)) ? fs.readdirSync(path.join(ROOT, rel)).filter((f) => f.endsWith('.json')).sort() : []);
  const requests = dir('data/image-requests').flatMap((f) => readJson(`data/image-requests/${f}`));
  const meta = Object.fromEntries(dir('data/images').map((f) => [f.replace(/\.json$/, ''), readJson(`data/images/${f}`)]));
  const images = {};
  for (const r of requests) if (meta[r.id]) images[r.id] = { ...meta[r.id], author: meta[r.id].author || r.author, alt: r.alt, caption: r.caption };
  return { requests, images };
}
const readQuiz = () => {
  const d = path.join(ROOT, 'data/quiz');
  return fs.existsSync(d) ? fs.readdirSync(d).filter((f) => f.endsWith('.json')).sort().flatMap((f) => readJson(`data/quiz/${f}`).map((q) => ({ story: f.replace(/\.json$/, ''), ...q }))) : [];
};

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
    quiz: readQuiz(),
    images: loadImages().images,
    sources: readJson('data/sources.json', []),
    map: readJson('data/map.json', null),
  };
}
