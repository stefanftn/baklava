#!/usr/bin/env node
// Browser test for a built site. Usage: node tests/smoke.mjs <siteDir>
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { startServer } from '../scripts/static-server.mjs';

const outDir = path.resolve('test-results');
fs.mkdirSync(outDir, { recursive: true });
const { server, url } = await startServer(process.argv[2] || '_site');
const browser = await chromium.launch();
let failures = 0;
const fail = (m) => { failures++; console.error('FAIL:', m); if (process.env.GITHUB_ACTIONS) console.log(`::error::${m}`); };

for (const vp of [{ name: 'phone', width: 390, height: 844 }, { name: 'desktop', width: 1280, height: 800 }]) {
  const context = await browser.newContext({ viewport: vp });
  const page = await context.newPage();
  page.on('console', (m) => { if (m.type() === 'error') fail(`${vp.name}: console: ${m.text()}`); });
  page.on('pageerror', (e) => fail(`${vp.name}: ${e}`));
  page.on('request', (r) => { if (!r.url().startsWith(url) && !/^(data|blob):/.test(r.url())) fail(`${vp.name}: external request ${r.url()}`); });
  await page.goto(url);
  await page.waitForFunction(() => window.__baklava?.ready);
  await page.screenshot({ path: path.join(outDir, `home-${vp.name}.png`) });
  await context.close();
}
await browser.close();
server.close();
if (failures) { console.error(`${failures} failure(s)`); process.exit(1); }
console.log('Browser test passed');
