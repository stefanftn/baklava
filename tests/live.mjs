#!/usr/bin/env node
// Opens the published site and every branch preview, with every section on their walls.
// The main site must also get ready for offline use and open again without a network. Usage: node tests/live.mjs <siteUrl>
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
    const context = await browser.newContext({ viewport: vp });
    context.on('request', (r) => { if (r.url().startsWith('http') && new URL(r.url()).origin !== new URL(root).origin) problems.push(`external ${r.url()}`); });
    const page = await context.newPage();
    page.on('pageerror', (e) => problems.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') problems.push(`${m.text()} ${m.location()?.url || ''}`); });
    const loaded = () => page.waitForFunction(() => window.__baklava?.ready, null, { timeout: 30000 });
    try {
      await page.goto(url, { timeout: 30000 });
      await loaded();
      await page.screenshot({ path: `test-results/live-${name}-${vp.width}.png` });
      const wall = await page.$$eval('.wall a[href]', (a) => a.map((x) => x.getAttribute('href')));
      if (!wall.length) problems.push('the wall is empty');
      wall.push(...await page.$$eval('#nav a[href]', (a) => a.map((x) => x.getAttribute('href')).filter((h) => h !== '#/')));
      if (wall.includes('#/ostalo')) {
        await page.evaluate(() => { location.hash = '#/ostalo'; });
        await page.waitForSelector('body[data-view=ostalo] .wall a');
        wall.push(...await page.$$eval('.wall a[href]', (a) => a.map((x) => x.getAttribute('href'))));
      }
      for (const href of wall) {
        await page.evaluate((h) => { location.hash = h; }, href);
        await page.waitForFunction((v) => document.body.dataset.view === v && document.querySelector('#view').textContent.trim(), href.split('/')[1], { timeout: 5000 }).catch(() => problems.push(`${href} does not open`));
      }
      if (name === 'main' && vp.width === 390) {
        await page.goto(`${url}#/`);
        await page.waitForSelector('html[data-offline=ready]', { state: 'attached', timeout: 180000 });
        await context.setOffline(true);
        await page.reload();
        await loaded();
        await context.setOffline(false);
      }
    } catch (e) { problems.push(e.message.split('\n')[0]); }
    await context.close();
  }
  if (problems.length && name === 'main') mainFailed = true;
  console.log(problems.length ? `::${name === 'main' ? 'error' : 'warning'}::${name}: ${[...new Set(problems)].slice(0, 3).join(' | ')}` : `::notice::${name}: OK on phone and desktop`);
}
await browser.close();
process.exit(mainFailed ? 1 : 0);
