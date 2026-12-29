#!/usr/bin/env node
// Checks the content files. Exits with 1 when something is wrong. Pictures that are requested but not
// downloaded yet are a warning; with --strict (CI) they are an error.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, readJson, loadContent, loadImages } from './lib.mjs';
import { SCENES } from '../app/js/art/scenes.js';
import { PLACE_ART } from '../app/js/art/places.js';
import { EMBLEMS } from '../app/js/art/tiles.js';

const strict = process.argv.includes('--strict');
const errors = [], warnings = [];
const err = (where, m) => errors.push(`${where}: ${m}`);
let c, img;
try { c = loadContent(); img = loadImages(); } catch (e) { console.error(e.message); process.exit(1); }

const ids = (list, name) => { const s = new Set(); for (const o of list) { if (!o.id) err(name, 'entry without id'); if (s.has(o.id)) err(name, `duplicate id "${o.id}"`); s.add(o.id); } return s; };
const places = ids(c.places, 'places'), people = ids(c.people, 'people'), stories = ids(c.presentations, 'presentations'), sources = ids(c.sources, 'sources');
ids(c.routes, 'routes');
const requested = new Map();
for (const r of img.requests) {
  if (requested.has(r.id)) err('image-requests', `duplicate id "${r.id}"`);
  requested.set(r.id, r);
  if (!r.file) err(`image ${r.id}`, 'no Commons file');
  if (!r.alt) err(`image ${r.id}`, 'no alt text');
}
const YEAR = new Date().getUTCFullYear();
const year = (w, y) => { if (!Number.isInteger(y) || y < -3500 || y > YEAR || y === 0) err(w, `impossible year ${y}`); };
const words = (...t) => t.flat().filter(Boolean).join(' ').split(/\s+/).filter((x) => /[\p{L}\p{N}]/u.test(x)).length;
const known = (w, list, set, what) => { for (const x of list || []) if (!set.has(x)) err(w, `unknown ${what} "${x}"`); };
const sourced = (w, o) => { if (!o.sources?.length) err(w, 'no source'); known(w, o.sources, sources, 'source'); };
const image = (w, id) => {
  if (!requested.has(id)) return err(w, `image "${id}" is not in data/image-requests`);
  const m = c.images[id];
  if (!m || !fs.existsSync(path.join(ROOT, `img/${id}.webp`))) return (strict ? errors : warnings).push(`${w}: image "${id}" is not downloaded yet`);
  if (!m.author) err(w, `image "${id}" has no author`);
  if (!m.license) err(w, `image "${id}" has no licence`);
};
// a photograph is always the back side of one of our drawings
const picture = (w, o, both = false) => { if (o.image) image(w, o.image); if (!o.art) { if (!o.image || both) err(w, 'no drawing'); } else if (!SCENES[o.art]) err(w, `unknown drawing "${o.art}"`); };

for (const p of c.places) {
  const w = `place ${p.id}`;
  for (const k of ['name', 'native', 'text']) if (!p[k]) err(w, `no ${k}`);
  sourced(w, p); year(w, p.built); if (p.ended) { year(w, p.ended); if (p.ended < p.built) err(w, 'ends before it starts'); }
  if (!(p.lon > 28.88 && p.lon < 29.15 && p.lat > 40.955 && p.lat < 41.225)) err(w, 'outside of the map');
  if (!PLACE_ART[p.art]) err(w, `unknown drawing "${p.art}"`);
  if (words(p.text) > 60) err(w, `text has ${words(p.text)} words`);
  let last = -9999; for (const f of p.phases || []) { year(w, f.year); if (f.year < last) err(w, 'phases are not in order'); last = f.year; }
}
for (const p of c.pins) { const w = `pin ${p.id}`; if (!p.label) err(w, 'no label'); if (!(p.lon > 28.88 && p.lon < 29.15 && p.lat > 40.955 && p.lat < 41.225)) err(w, 'outside of the map'); }
for (const p of c.people) {
  const w = `person ${p.id}`;
  if (!p.name || !p.text) err(w, 'no name or text');
  sourced(w, p);
  if (words(p.text) > 60) err(w, `text has ${words(p.text)} words`);
  for (const k of ['born', 'died']) if (typeof p[k] === 'number') year(w, p[k]);
  if (typeof p.born === 'number' && typeof p.died === 'number' && (p.died <= p.born || p.died - p.born > 105)) err(w, `lived ${p.born} to ${p.died}`);
  for (const [a, b] of p.reign || []) { year(w, a); year(w, b); if (b < a || (typeof p.born === 'number' && a < p.born) || (typeof p.died === 'number' && b > p.died)) err(w, `reign ${a} to ${b} does not fit the life`); }
  known(w, [p.father, p.mother].filter((x) => x && /^\p{Ll}/u.test(x)), people, 'person'); // a name with a capital letter is a parent without a card
  known(w, (p.consorts || []).filter((x) => /^\p{Ll}/u.test(x)), people, 'person'); known(w, p.with, people, 'person');
}
for (const l of c.links) { const w = `link ${l.person} -> ${l.place}`; known(w, [l.person], people, 'person'); known(w, [l.place], places, 'place'); if (!l.type) err(w, 'no type'); }
for (const s of c.presentations) {
  const w = `story ${s.id}`;
  if (!EMBLEMS[s.emblem]) err(w, `unknown emblem "${s.emblem}"`);
  for (const k of ['title', 'short', 'epoch', 'end']) if (!s[k]) err(w, `no ${k}`);
  if (s.slides.length < 8 || s.slides.length > 12) err(w, `${s.slides.length} slides, expected 8 to 12`);
  if (s.slides[0].kind !== 'cover') err(w, 'first slide is not a cover');
  if (!s.slides.some((x) => ['guess', 'layers', 'compare'].includes(x.kind))) err(w, 'no interactive slide');
  s.slides.forEach((x, i) => {
    const v = `${w}, slide ${i + 1}`;
    if (!x.title) err(v, 'no title');
    sourced(v, x); known(v, x.places, places, 'place'); known(v, x.people, people, 'person');
    const kind = x.kind || 'plain';
    if (kind === 'compare') { picture(v, x.before); picture(v, x.after); } else if (kind !== 'cover') picture(v, x, true);
    const sets = kind === 'layers' ? x.layers.map((l) => [x.title, x.text, l.text]) : [[x.title, x.text, x.options, x.reveal]];
    for (const t of sets) if (words(...t) > 60) err(v, `${words(...t)} words, at most 60`);
    if (kind === 'guess' && !(x.options?.[x.answer] && x.reveal)) err(v, 'guess without answer or reveal');
    if (kind !== 'guess' && kind !== 'layers' && !x.text) err(v, 'no text');
    if (kind === 'layers') { const parts = new Set([...SCENES[x.art]().matchAll(/data-part="(\d+)"/g)].map((m) => Number(m[1]))); x.layers.forEach((l, j) => { if (!parts.has(j)) err(v, `drawing has no part ${j}`); }); }
  });
}
for (const r of c.routes) {
  const w = `route ${r.id}`;
  if (!r.title || !r.intro) err(w, 'no title or intro');
  if ((r.stops?.length || 0) < 2) err(w, 'fewer than two stops');
  for (const s of r.stops || []) { known(w, [s.place], places, 'place'); if (s.presentation) known(w, [s.presentation], stories, 'presentation'); if (!s.why) err(w, `stop ${s.place} has no "why"`); }
}
// Unproven stories need no source, but they must say what they are
for (const [t, list] of [['person', c.people], ['place', c.places], ['story', c.presentations], ['serbia', c.serbia.timeline]]) for (const o of list) for (const x of o.tales || []) {
  const w = `${t} ${o.id}, tale "${x.title}"`;
  if (!['legenda', 'nepotvrdjeno'].includes(x.kind)) err(w, 'kind must be "legenda" or "nepotvrdjeno"');
  if (!x.title || !x.text) err(w, 'no title or text'); else if (words(x.text) > 60) err(w, 'more than 60 words');
}
for (const e of c.serbia.timeline) { const w = `serbia ${e.id || e.year}`; year(w, e.year); sourced(w, e); known(w, e.people, people, 'person'); known(w, e.places, places, 'place'); if (e.story) known(w, [e.story], stories, 'presentation'); if (e.image || e.art) picture(w, e, true); if (words(e.text) > 80) err(w, `text has ${words(e.text)} words`); }
for (const x of c.serbia.words) sourced(`word ${x.word}`, x);
const recorded = new Set();
for (const r of readJson('data/audio-requests.json', [])) {
  recorded.add(r.id);
  const m = c.recordings[r.id], w = `recording ${r.id}`;
  if (!c.phrases.some((p) => p.id === r.id)) err(w, 'no phrase with this id');
  if (!m) (strict ? errors : warnings).push(`${w}: not downloaded yet`);
  else { if (!m.author || !m.license) err(w, 'no author or licence'); if (!(m.seconds > 0.15 && m.seconds < 6)) err(w, `${m.seconds} seconds`); }
}
ids(c.phrases, 'phrases');
for (const p of c.phrases) { const w = `phrase ${p.id}`; for (const k of ['sr', 'tr', 'say', 'group']) if (!p[k]) err(w, `no ${k}`); sourced(w, p); }
for (const l of c.letters) { if (!l.letter || !l.text) err('letters', 'no letter or text'); sourced(`letter ${l.letter}`, l); }
for (const r of c.rulers.rulers) { year(`ruler ${r.name}`, r.from); year(`ruler ${r.name}`, r.to); if (r.person) known(`ruler ${r.name}`, [r.person], people, 'person'); }
c.quiz.forEach((q, i) => {
  const w = `quiz ${q.story} ${i + 1}`;
  if (!stories.has(q.story) && !['srbija', 'loza', 'mapa'].includes(q.story)) err(w, 'unknown topic');
  if (!q.q || !q.why || q.options?.length < 3 || !q.options[q.answer]) err(w, 'needs q, 3 or more options, answer and why');
  if (new Set(q.options).size !== q.options.length) err(w, 'repeated option');
  if (q.slide) { const s = c.presentations.find((x) => x.id === q.story); if (s && !s.slides[q.slide - 1]) err(w, `no slide ${q.slide}`); }
  sourced(w, q);
});
for (const o of [...c.places, ...c.people]) if (o.image) image(`card ${o.id}`, o.image);
for (const id of Object.keys(c.images)) if (!c.images[id].author || !c.images[id].license) err(`image ${id}`, 'no author or licence');

// Language: Latin script, no long dashes, no links in stories
const RAW = new Set(['sources', 'images', 'map', 'recordings']);
(function walk(o, at) {
  if (typeof o === 'string') {
    if (/[–—]/.test(o)) err(at, `long dash in "${o.slice(0, 60)}"`);
    if (/\p{Script=Cyrillic}/u.test(o) && !/\/(sources)\//.test(at)) err(at, `Cyrillic in "${o.slice(0, 60)}"`);
    if (/https?:\/\//.test(o)) err(at, 'link in the text');
  } else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walk(v, `${at}/${Array.isArray(o) ? o[k]?.id || k : k}${Array.isArray(o) ? '' : ''}/`.replace(/\/+/g, '/'));
})(Object.fromEntries(Object.entries(c).filter(([k]) => !RAW.has(k))), '');

if (warnings.length) console.log(`${warnings.join('\n')}\n${warnings.length} warning(s)`);
if (errors.length) { console.error(`${errors.join('\n')}\n${errors.length} error(s)`); process.exit(1); }
console.log(`Content is valid: ${c.places.length} places, ${c.people.length} people, ${c.presentations.length} stories, ${c.routes.length} routes, ${c.quiz.length} questions, ${Object.keys(c.images).length} images`);
