#!/usr/bin/env node
// One-off: turns OpenStreetMap coastline (Overpass JSON) into the simplified shapes in data/map.json.
// Usage: node scripts/make-map.mjs <dir with coast.json, walls.json, forest.json>
import fs from 'node:fs';
import path from 'node:path';
import { BBOX, project } from './project.mjs';
import { ROOT } from './lib.mjs';

const dir = process.argv[2];
const load = (n) => JSON.parse(fs.readFileSync(path.join(dir, `${n}.json`), 'utf8')).elements;
const { w, e, s, n } = BBOX;
const key = (p) => p.map((v) => v.toFixed(7)).join();
const inside = ([x, y]) => x > w && x < e && y > s && y < n;

// 1. join coastline ways into chains (land is on the left of the line)
const ways = load('coast').filter((x) => x.tags?.natural === 'coastline')
  .map((x) => x.geometry.filter(Boolean).map((g) => [g.lon, g.lat])).filter((l) => l.length > 1);
const byStart = new Map(ways.map((l) => [key(l[0]), l]));
const used = new Set(), chains = [];
const ends = new Set(ways.map((l) => key(l.at(-1))));
for (const l of [...ways.filter((x) => !ends.has(key(x[0]))), ...ways]) {
  if (used.has(l)) continue;
  let c = [...l]; used.add(l);
  for (let nx; (nx = byStart.get(key(c.at(-1)))) && !used.has(nx);) { used.add(nx); c = c.concat(nx.slice(1)); }
  chains.push(c);
}
// 2. clip to the box
const cut = (a, b) => { // point where segment a (inside) -> b (outside) leaves the box
  let t = 1;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  if (dx > 0) t = Math.min(t, (e - a[0]) / dx); if (dx < 0) t = Math.min(t, (w - a[0]) / dx);
  if (dy > 0) t = Math.min(t, (n - a[1]) / dy); if (dy < 0) t = Math.min(t, (s - a[1]) / dy);
  return [a[0] + dx * t, a[1] + dy * t];
};
const closed = [], open = [];
for (const c of chains) {
  if (key(c[0]) === key(c.at(-1)) && c.every(inside)) { closed.push(c); continue; }
  let cur = null;
  for (let i = 0; i < c.length; i++) {
    if (inside(c[i])) { if (!cur) cur = i ? [cut(c[i], c[i - 1])] : []; cur.push(c[i]); }
    else if (cur) { cur.push(cut(cur.at(-1), c[i])); open.push(cur); cur = null; }
  }
  if (cur) open.push(cur);
}
// 3. close open chains along the border of the box, counter-clockwise
const pos = ([x, y]) => { // perimeter position, counter-clockwise from the south-west corner
  const W = e - w, H = n - s, d = [[Math.abs(y - s), x - w], [Math.abs(x - e), W + y - s], [Math.abs(y - n), W + H + e - x], [Math.abs(x - w), 2 * W + H + n - y]];
  return d.sort((a, b) => a[0] - b[0])[0][1];
};
const L = 2 * (e - w + n - s), corners = [[0, [w, s]], [e - w, [e, s]], [e - w + n - s, [e, n]], [2 * (e - w) + n - s, [w, n]]];
const polys = [...closed], todo = new Set(open.filter((c) => c.length > 1));
for (const c of [...todo]) {
  if (!todo.has(c)) continue;
  let ring = [], cur = c;
  for (;;) {
    todo.delete(cur); ring = ring.concat(cur);
    const from = pos(cur.at(-1));
    const next = [c, ...todo].map((o) => [(pos(o[0]) - from + L) % L, o]).sort((a, b) => a[0] - b[0])[0];
    for (const k of corners.map(([p, q]) => [(p - from + L) % L, q]).filter(([p]) => p < next[0]).sort((a, b) => a[0] - b[0])) ring.push(k[1]);
    if (next[1] === c) break;
    cur = next[1];
  }
  polys.push(ring);
}
// 4. project, simplify, smooth into a path
const dp = (pts, eps) => {
  if (pts.length < 3) return pts;
  const [a, b] = [pts[0], pts.at(-1)], len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9;
  let m = 0, k = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i];
    const d = len < 1e-6 ? Math.hypot(p[0] - a[0], p[1] - a[1]) : Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / len;
    if (d > m) { m = d; k = i; }
  }
  return m > eps ? [...dp(pts.slice(0, k + 1), eps).slice(0, -1), ...dp(pts.slice(k), eps)] : [a, b];
};
const area = (p) => Math.abs(p.reduce((q, [x, y], i) => { const [X, Y] = p[(i + 1) % p.length]; return q + x * Y - X * y; }, 0) / 2);
// long straight border segments must bend with the lens too
const dense = (l) => l.flatMap((p, i) => { const q = l[i + 1]; if (!q) return [p]; const k = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.01); return Array.from({ length: k || 1 }, (_, j) => [p[0] + ((q[0] - p[0]) * j) / k, p[1] + ((q[1] - p[1]) * j) / k]); });
// points on the border of the box move far outside the picture, so that land fills the screen at any size
const FAR = 900, B = 1e-6;
const place = ([x, y]) => { const [X, Y] = project(x, y); const side = Math.abs(x - w) < B ? -1 : Math.abs(x - e) < B ? 1 : 0, end = Math.abs(y - n) < B ? -1 : Math.abs(y - s) < B ? 1 : 0;
  // the coast leaves the frame at a slant instead of a ruler-straight line
  const slantX = end === 1 && !side && x > 29 ? FAR * 1.3 : 0, slantY = side === -1 && !end && y < 41 ? 170 : side === 1 && !end && y > 41.15 ? -120 : 0;
  return [X + side * FAR + slantX, Y + end * FAR + slantY]; };
const ring = (r, eps) => { const p = r.map(place), h = Math.floor(p.length / 2); return [...dp(p.slice(0, h + 1), eps).slice(0, -1), ...dp([...p.slice(h), p[0]], eps).slice(0, -1)]; };
const toPath = (p, close = true) => `M${p.map(([x, y]) => `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join('L')}${close ? 'Z' : ''}`;
const land = polys.map((r) => ring(dense(r), 1.6)).filter((r) => r.length > 2 && area(r) > 25).sort((a, b) => area(b) - area(a));

// 5. land walls: points of the standing walls, averaged from south to north
const wallPts = load('walls').filter((x) => /wall/.test(`${x.tags.barrier} ${x.tags.historic}`)).flatMap((x) => x.geometry.filter(Boolean).map((g) => [g.lon, g.lat]))
  .filter(([x, y]) => x > 28.915 && x < 28.946 && y > 40.985 && y < 41.041 && x < 28.93 + (y - 40.985) * 0.35).sort((a, b) => a[1] - b[1]);
const walls = [];
for (let y = 40.987; y < 41.04; y += 0.0028) { const g = wallPts.filter((p) => Math.abs(p[1] - y) < 0.0016).map((p) => p[0]).sort((a, b) => a - b); if (g.length) walls.push([g[Math.floor(g.length / 2)], y]); }
const bridge = (name) => { const g = load('walls').filter((x) => x.tags.name === name).flatMap((x) => x.geometry.filter(Boolean).map((q) => [q.lon, q.lat])).sort((a, b) => a[0] - b[0]); return g.length ? toPath([project(...g[0]), project(...g.at(-1))], false) : null; };
const gate = load('forest').find((x) => x.type === 'node' && x.tags?.historic === 'city_gate');
console.log('walls', walls.length, 'gate', gate?.lon, gate?.lat);
const forestWays = load('forest').find((x) => x.type === 'relation').members.filter((m) => m.role === 'outer' && m.geometry).map((m) => m.geometry.filter(Boolean).map((g) => [g.lon, g.lat]));
const fp = forestWays.flat().filter(inside), fc = fp.reduce((a, p) => [a[0] + p[0] / fp.length, a[1] + p[1] / fp.length], [0, 0]);
console.log('forest centre', fc, fp.length);

const map = {
  attribution: '© OpenStreetMap contributors',
  view: [-90, 10, 1000, 1380],
  land: land.map((r) => toPath(r)),
  walls: toPath(walls.map((p) => project(...p)), false),
  bridges: [['Galata Köprüsü', 1845], ['15 Temmuz Şehitler Köprüsü', 1973], ['Fatih Sultan Mehmet Köprüsü', 1988], ['Yavuz Sultan Selim Köprüsü', 2016]].map(([nm, from]) => ({ from, d: bridge(nm) })).filter((b) => b.d),
  labels: [['Zlatni rog', 236, 846, 36], ['Bosfor', 545, 880, 0], ['Bosfor', 790, 478, 0], ['Mramorno more', 455, 1330, 0], ['Crno more', 1100, -30, 0]].map(([t, x, y, rot]) => ({ t, p: [x, y], rot })),
};
fs.writeFileSync(path.join(ROOT, 'data/map.json'), `${JSON.stringify(map, null, 1)}\n`);
console.log('land', map.land.length, 'bytes', fs.statSync(path.join(ROOT, 'data/map.json')).size, 'size', map.view, 'bridges', map.bridges.length);
