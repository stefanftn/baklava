#!/usr/bin/env node
// Assembles the static site. Usage: node scripts/build.mjs <outDir>
// - joins data/ into one data/content.json (routes and presentations are found automatically)
// - lists every file with its hash in sw.js, so the service worker can fetch only what changed
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { ROOT, loadContent } from './lib.mjs';
import { projectContent } from './project.mjs';

const out = path.resolve(process.argv[2] || '_site');
const MAX_BYTES = 30 * 1024 * 1024;
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'data'), { recursive: true });

for (const f of ['index.html', 'manifest.webmanifest']) fs.copyFileSync(path.join(ROOT, f), path.join(out, f));
for (const d of ['app', 'img', 'audio']) if (fs.existsSync(path.join(ROOT, d))) fs.cpSync(path.join(ROOT, d), path.join(out, d), { recursive: true });
fs.writeFileSync(path.join(out, 'data/content.json'), JSON.stringify(projectContent(loadContent())));

const files = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f);
    else {
      const buf = fs.readFileSync(f);
      files.push([path.relative(out, f).split(path.sep).join('/'), crypto.createHash('sha256').update(buf).digest('hex').slice(0, 12), buf.length]);
    }
  }
})(out);
const version = crypto.createHash('sha256').update(JSON.stringify(files)).digest('hex').slice(0, 10);
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8')
  .replace("'__VERSION__'", () => JSON.stringify(version))
  .replace('/*__FILES__*/ []', () => JSON.stringify(files));
fs.writeFileSync(path.join(out, 'sw.js'), sw);
fs.writeFileSync(path.join(out, '.nojekyll'), '');

const total = files.reduce((s, f) => s + f[2], 0);
console.log(`Built ${files.length} files, ${(total / 1048576).toFixed(2)} MB, version ${version} -> ${out}`);
if (total > MAX_BYTES) { console.error('Site is larger than 30 MB'); process.exit(1); }
