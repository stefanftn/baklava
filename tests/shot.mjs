#!/usr/bin/env node
// Screenshots for looking at the design. Usage: node tests/shot.mjs <siteDir> <outDir> <hash>[@click selector][+...] ...
// SIZES=phone,desktop,tv  OPENED=id,id
import fs from 'node:fs';
import { chromium } from 'playwright';
import { startServer } from '../scripts/static-server.mjs';
const [dir, out, ...list] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const { server, url } = await startServer(dir);
const SIZE = { phone: [390, 844], desktop: [1280, 800], tv: [1920, 1080], user: [1892, 873], tablet: [820, 1180], land: [844, 390] };
const b = await chromium.launch();
await Promise.all((process.env.SIZES || 'phone,desktop').split(',').map(async (n) => {
  const ctx = await b.newContext({ viewport: { width: SIZE[n][0], height: SIZE[n][1] }, serviceWorkers: 'block', reducedMotion: 'reduce' });
  await ctx.addInitScript((o) => { if (o) localStorage.setItem('baklava:opened', JSON.stringify(o.split(','))); }, process.env.OPENED || '');
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.log('ERR', n, String(e)));
  page.on('console', (m) => { if (m.type() === 'error') console.log('CON', n, m.text()); });
  for (const item of list) {
    const [hash, ...clicks] = item.split('@');
    await page.goto(`${url}#/${hash}`); await page.reload();
    await page.waitForFunction(() => window.__baklava?.ready);
    for (const c of clicks) await page.click(c);
    await page.waitForTimeout(250);
    await page.screenshot({ path: `${out}/${hash.replace(/\W+/g, '-') || 'home'}${clicks.length ? '-c' : ''}-${n}.png`, fullPage: !!process.env.FULL });
  }
}));
await b.close(); server.close();
