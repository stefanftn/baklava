#!/usr/bin/env node
// Opens the published site and every branch preview. Usage: node tests/live.mjs <siteUrl>
import fs from 'node:fs';
import { chromium } from 'playwright';

const root = process.argv[2].replace(/\/?$/, '/');
fs.mkdirSync('test-results', { recursive: true });
const browser = await chromium.launch();
const get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(`${r.status} ${u}`); return r.text(); };
const list = await get(`${root}preview/?t=${Date.now()}`).catch(() => '');
const targets = [['main', root], ...[...list.matchAll(/<li><a href="([^"]+)">/g)].map((m) => [m[1].replace('/', ''), `${root}preview/${m[1]}`])];
let mainFailed = false;
for (const [name, url] of targets) {
  const problems = [];
  for (const vp of [{ width: 390, height: 844 }, { width: 1280, height: 800 }]) {
    const page = await browser.newPage({ viewport: vp });
    page.on('pageerror', (e) => problems.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
    page.on('request', (r) => { if (r.url().startsWith('http') && new URL(r.url()).origin !== new URL(root).origin) problems.push(`external ${r.url()}`); });
    try {
      await page.goto(url, { timeout: 30000 });
      await page.waitForFunction(() => window.__baklava?.ready, null, { timeout: 30000 });
      await page.screenshot({ path: `test-results/live-${name}-${vp.width}.png` });
    } catch (e) { problems.push(e.message.split('\n')[0]); }
    await page.close();
  }
  if (problems.length && name === 'main') mainFailed = true;
  console.log(problems.length ? `::${name === 'main' ? 'error' : 'warning'}::${name}: ${problems.slice(0, 3).join(' | ')}` : `::notice::${name}: OK on phone and desktop`);
}
await browser.close();
process.exit(mainFailed ? 1 : 0);
