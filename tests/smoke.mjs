#!/usr/bin/env node
// Browser test for a built site. Usage: node tests/smoke.mjs <siteDir>
// Everything is discovered from content.json and from the tiles on the wall, so new stories and sections are covered by themselves.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { launch } from './browser.mjs';
import { startServer } from '../scripts/static-server.mjs';

const siteDir = path.resolve(process.argv[2] || '_site');
const outDir = path.resolve('test-results');
fs.mkdirSync(outDir, { recursive: true });
const content = JSON.parse(fs.readFileSync(path.join(siteDir, 'data/content.json'), 'utf8'));
const READY = 'Spremno za rad bez interneta';
const SIZES = [{ name: 'phone', width: 390, height: 844, touch: true }, { name: 'desktop', width: 1280, height: 800 }];

const failures = new Set(), warnings = new Set();
const fail = (m) => { if (failures.has(m)) return; failures.add(m); console.error('FAIL:', m); if (process.env.GITHUB_ACTIONS) console.log(`::error::${m}`); };
const check = (ok, m) => { if (!ok) fail(m); return ok; };

const browser = await launch();
// A picture that is requested but not downloaded yet is reported by validate.mjs; here it is only a warning.
const isPendingImage = (u) => { const id = u.match(/\/img\/([^/?]+)\.webp/)?.[1]; return id && !content.images[id]; };
async function open(site, name, size = SIZES[1], opts = {}) {
  const context = await browser.newContext({ viewport: { width: size.width, height: size.height }, hasTouch: !!size.touch, reducedMotion: 'reduce', ...opts });
  const origin = new URL(site.url).origin;
  // also sees what the service worker asks for
  context.on('request', (r) => { if (/^https?:/.test(r.url()) && new URL(r.url()).origin !== origin) fail(`${name}: external request ${r.url()}`); });
  const page = await context.newPage();
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const from = m.location()?.url || '';
    if (isPendingImage(from)) warnings.add(`picture not downloaded yet: ${from.split('/').pop()}`); else if (!page.expectErrors) fail(`${name}: console at ${page.where || 'start'}: ${m.text()} ${from}`);
  });
  page.on('pageerror', (e) => fail(`${name}: at ${page.where || 'start'}: ${e}`));
  return { context, page };
}
const loaded = (page) => page.waitForFunction(() => window.__baklava?.ready, null, { timeout: 20000 });
async function go(page, hash) {
  page.where = `#/${hash}`;
  await page.evaluate(async (h) => {
    location.hash = `#/${h}`;
    const frame = () => new Promise((ok) => requestAnimationFrame(ok));
    await frame(); await frame();
    // pictures on screen
    await Promise.race([Promise.all([...document.images].filter((i) => { const r = i.getBoundingClientRect(); return r.width && r.top < innerHeight && r.bottom > 0; }).map((i) => i.decode().catch(() => {}))), new Promise((ok) => setTimeout(ok, 3000))]);
  }, hash);
}

// Rules that hold on every screen. Runs in the page, returns a list of problems.
function audit() {
  const out = [];
  const seen = (e) => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1 && e.checkVisibility({ visibilityProperty: true }) && !e.closest('.sr'); };
  const label = (e) => `${e.tagName.toLowerCase()} "${(e.getAttribute('aria-label') || e.textContent || e.className).trim().slice(0, 40)}"`;
  const wide = document.scrollingElement.scrollWidth - innerWidth;
  if (wide > 1) out.push(`scrolls sideways by ${wide} px`);
  for (const e of document.querySelectorAll('a, button, select, summary, input:not([type=radio], [type=checkbox])')) {
    if (!seen(e) || e.closest('svg')) continue;
    const inText = e.tagName === 'A' && getComputedStyle(e).display === 'inline' && e.closest('p, li, dd') && e.closest('p, li, dd').textContent.trim() !== e.textContent.trim();
    const h = e.getBoundingClientRect().height;
    if (!inText && h < 43.5) out.push(`${label(e)} is ${Math.round(h)} px high`);
    if (!inText && !(e.getAttribute('aria-label') || e.textContent.trim() || e.labels?.length)) out.push(`${e.outerHTML.slice(0, 80)} has no name`);
  }
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walker.nextNode());) {
    const p = n.parentElement, text = n.data.trim();
    if (!text || p.closest('script, style, noscript') || (!p.closest('svg') && !seen(p))) continue;
    if (!p.closest('svg') && parseFloat(getComputedStyle(p).fontSize) < 15.9) out.push(`text "${text.slice(0, 40)}" is ${getComputedStyle(p).fontSize}`);
    if (p.closest('.credit')) continue; // names of authors stay as they are
    if (/[–—]/.test(text)) out.push(`long dash in "${text.slice(0, 60)}"`);
    if (/\p{Script=Cyrillic}/u.test(text)) out.push(`Cyrillic in "${text.slice(0, 60)}"`);
  }
  for (const e of document.querySelectorAll('[aria-label], [alt], [title]')) for (const a of ['aria-label', 'alt', 'title']) if (/[–—]|\p{Script=Cyrillic}/u.test(e.getAttribute(a) || '')) out.push(`${a} "${e.getAttribute(a).slice(0, 60)}"`);
  for (const i of document.images) { const r = i.getBoundingClientRect(); if (r.width && r.top < innerHeight && r.bottom > 0 && !(i.complete && i.naturalWidth)) out.push(`picture ${i.getAttribute('src')} did not load`); }
  if ((document.querySelector('#view').textContent.trim().length) < 3) out.push('empty screen');
  return out;
}
async function inspect(page, name, hash) {
  for (const m of await page.evaluate(audit)) {
    const img = m.match(/^picture (\S+) did not load/);
    if (img && isPendingImage(`/${img[1]}`)) warnings.add(`picture not downloaded yet: ${img[1].split('/').pop()}`); else fail(`${name} #/${hash}: ${m}`);
  }
}
// The menu, and the tiles on the screen "Ostalo"
const sectionsOf = async (page) => {
  await go(page, 'ostalo');
  const all = await page.$$eval('#nav a[href], .wall a[href]', (a) => a.map((x) => x.getAttribute('href').replace(/^#\//, '')).filter(Boolean));
  await go(page, '');
  check(all.length > 7, `the menu and "Ostalo" lead to only ${all.length} screens`);
  check(await page.locator('.wall a:not([data-story])').count() === 0, 'the home wall holds more than stories');
  return all;
};

// ---------- Every screen on both sizes ----------
async function screens(site, size) {
  const { context, page } = await open(site, size.name, size, { serviceWorkers: 'block' });
  await page.goto(site.url);
  await loaded(page);
  await page.screenshot({ path: path.join(outDir, `home-${size.name}.png`) });
  const sections = await sectionsOf(page);
  const has = (id) => sections.includes(id);
  await inspect(page, size.name, '');
  const list = [...sections.map((s) => [s, s]),
    ...content.presentations.flatMap((p) => [...p.slides, null].map((_, i) => [`prica/${p.id}/${i + 1}`, `prica/${p.id}/${i + 1}`])),
    ...(has('loza') ? content.people.map((p) => [`osoba/${p.id}`]) : []),
    ...(has('mapa') ? content.places.map((p) => [`mesto/${p.id}`]) : []),
    ...(has('rute') ? content.routes.map((r) => [`ruta/${r.id}`]) : [])];
  for (const [hash] of list) {
    await go(page, hash);
    const [at, view] = await page.evaluate(() => [location.hash, document.body.dataset.view]);
    if (!check(at.startsWith(`#/${hash.split('/')[0]}`) && view === hash.split('/')[0], `${size.name} #/${hash}: ended at ${at}`)) continue;
    await inspect(page, size.name, hash);
    if (sections.includes(hash)) {
      await page.screenshot({ path: path.join(outDir, `${hash}-${size.name}.png`) });
      // folded parts are also part of the screen
      if (await page.evaluate(() => { const d = document.querySelectorAll('#view details:not([open])'); d.forEach((x) => { x.open = true; }); return d.length; })) await inspect(page, size.name, hash);
    }
  }
  await context.close();
  return list.length + 1;
}

// ---------- Story player ----------
async function player(site, size) {
  const { context, page } = await open(site, `player ${size.name}`, size, { serviceWorkers: 'block' });
  const story = content.presentations.find((p) => { const [, s] = p.slides; return s && !['compare', 'layers'].includes(s.kind); }) || content.presentations[0];
  const at = async (n, what) => { await page.waitForFunction((h) => location.hash === h, `#/prica/${story.id}/${n}`, { timeout: 3000 }).catch(async () => fail(`player ${size.name}: ${what}: expected slide ${n}, at ${await page.evaluate(() => location.hash)}`)); };
  page.where = 'player';
  await page.goto(`${site.url}#/prica/${story.id}/1`);
  await loaded(page);
  await page.keyboard.press('ArrowRight'); await at(2, 'right arrow');
  await page.keyboard.press('ArrowLeft'); await at(1, 'left arrow');
  await page.click('[data-go="1"]'); await at(2, 'next button');
  await page.click('[data-go="-1"]'); await at(1, 'previous button');
  const box = await page.locator('.media').boundingBox();
  const y = box.y + box.height / 2, x = box.x + box.width / 2;
  if (size.touch) {
    const cdp = await context.newCDPSession(page);
    const swipe = async (from, to) => {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from, y }] });
      for (let i = 1; i <= 5; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from + ((to - from) * i) / 5, y }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    };
    await swipe(x + 100, x - 100); await at(2, 'swipe left');
    await swipe(x - 100, x + 100); await at(1, 'swipe right');
    await page.touchscreen.tap(x + box.width * 0.3, y); await at(2, 'tap on the right');
    await page.touchscreen.tap(x - box.width * 0.4, y); await at(1, 'tap on the left');
  } else {
    await page.mouse.move(x + 100, y); await page.mouse.down(); await page.mouse.move(x - 100, y, { steps: 5 }); await page.mouse.up(); await at(2, 'drag');
    await page.mouse.click(x - box.width * 0.4, y); await at(1, 'click on the left');
  }
  // the way back: closing a card returns to the section it was opened from, to the same spot
  {
    const at = () => page.evaluate(() => [location.hash, Math.round(scrollY)]);
    const ends = async (hash, what) => check(await page.waitForFunction((h) => location.hash === h, hash, { timeout: 3000 }).then(() => true, () => false), `player ${size.name}: ${what}: at ${(await at())[0]} instead of ${hash}`);
    await page.goto(`${site.url}#/srbija`); await page.locator('.trace').first().waitFor();
    await page.locator('.trace').first().scrollIntoViewIfNeeded(); await page.waitForTimeout(150);
    const y = (await at())[1];
    await page.locator('.trace').first().click(); await page.locator('.place-card .pc-close').waitFor();
    check((await page.locator('.way-back').textContent()) === 'Srbija i Carigrad', `player ${size.name}: a place does not name the way back`);
    await page.locator('.pc-close').click(); await ends('#/srbija', 'closing a place opened from Serbia');
    await page.waitForTimeout(150);
    check(Math.abs((await at())[1] - y) < 60, `player ${size.name}: the way back lost the spot: ${(await at())[1]} instead of ${y}`);
    // place -> person -> place, and a story in between: every step returns
    await page.goto(`${site.url}#/mesto/sulejmanija`); await page.locator('.place-card .who a').first().click(); await page.locator('.person .row[href^="#/prica/"]').first().click();
    await page.locator('.player').waitFor(); await page.locator('[data-go="1"]').click();
    await page.locator('.shut').click(); await page.locator('.person').waitFor();
    await page.locator('.person .back').click(); await ends('#/mesto/sulejmanija', 'back from a person');
    // from the menu there is nothing to return to
    await page.goto(`${site.url}#/`); await page.locator('#nav a[data-nav=mapa]').click(); await page.locator('.map-svg').waitFor();
    check(!(await page.locator('.way-back').count()), `player ${size.name}: a way back where there is none`);
    // red dots: on the map of today, not in the past
    const pins = () => page.locator('.pin:not(.gone)').count();
    check(await pins() === content.pins.length, `player ${size.name}: a red dot is missing on the map`);
    await page.locator('.time [data-t="-1"]').click(); await page.waitForTimeout(100);
    check(await pins() === 0, `player ${size.name}: a red dot on the map of the past`);
    await page.goto(`${site.url}#/`); await page.locator('.wall').waitFor(); // the stories below start from the wall
  }
  // before and after: the line follows the finger, also far from the middle of the picture, and the slide stays
  for (const p of content.presentations) for (const [i, s] of p.slides.entries()) if (s.kind === 'compare') {
    const hash = `#/prica/${p.id}/${i + 1}`;
    await page.goto(`${site.url}${hash}`); await page.locator('.media.compare').waitFor();
    await page.waitForTimeout(350);
    const b = await page.locator('.media.compare').boundingBox(), y = b.y + b.height * 0.2;
    const line = async () => ((await page.evaluate(() => document.querySelector('.cmp-line').getBoundingClientRect().left)) - b.x) / b.width;
    const cut = () => page.evaluate(() => getComputedStyle(document.querySelector('.cmp-b')).clipPath);
    const start = await cut();
    for (const to of [0.85, 0.2]) {
      const x = [0.5, 0.6, 0.7, 1].map((k) => b.x + b.width * (0.5 + (to - 0.5) * k));
      if (size.touch) {
        const cdp = await context.newCDPSession(page), send = (type, at) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: at === undefined ? [] : [{ x: at, y }] });
        await send('touchStart', x[0]); for (const at of x.slice(1)) await send('touchMove', at); await send('touchEnd');
      } else { await page.mouse.move(x[0], y); await page.mouse.down(); for (const at of x.slice(1)) await page.mouse.move(at, y); await page.mouse.up(); }
      check(Math.abs(await line() - to) < 0.02 && await cut() !== start, `player ${size.name}: ${hash}: the line does not follow, at ${(await line()).toFixed(2)} instead of ${to}`);
    }
    check(await page.evaluate((h) => location.hash === h, hash), `player ${size.name}: ${hash}: moving the line changes the slide`);
  }
  // after an answer both the right and the wrong option stay readable
  for (const p of content.presentations) for (const [i, s] of p.slides.entries()) if (s.kind === 'guess') {
    await page.goto(`${site.url}#/prica/${p.id}/${i + 1}`); await page.locator(`[data-opt="${(s.answer + 1) % s.options.length}"]`).click();
    const low = await page.evaluate(() => {
      const lum = (c) => c.match(/[\d.]+/g).slice(0, 3).map((v) => { const x = v / 255; return x <= 0.04 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }).reduce((n, x, k) => n + x * [0.2126, 0.7152, 0.0722][k], 0);
      return ['right', 'miss'].filter((k) => { const c = getComputedStyle(document.querySelector(`.options .${k}`)), a = lum(c.color), b = lum(c.backgroundColor); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) < 4.5; });
    });
    check(!low.length, `player ${size.name}: ${p.id}/${i + 1}: hard to read: ${low}`);
  }
  // a drawing with the real picture on its back: turn, enlarge, zoom, close, turn back, swipe on
  const two = content.presentations.flatMap((p) => p.slides.map((s, i) => ({ s, hash: `#/prica/${p.id}/${i + 1}` }))).find(({ s }) => s.image && s.art);
  if (check(two, 'player: no slide has both a drawing and a picture')) {
    await page.goto(`${site.url}${two.hash}`); await page.locator('.flip').waitFor();
    const turned = () => page.evaluate(() => document.querySelector('.flip').classList.contains('turned'));
    const card = await page.locator('.flip').boundingBox();
    check(!(await turned()), `player ${size.name}: the drawing is not in front`);
    await page.mouse.click(card.x + card.width / 2, card.y + card.height / 3);
    check(await turned() && await page.evaluate((h) => location.hash === h, two.hash), `player ${size.name}: a tap does not turn the card`);
    await page.waitForTimeout(800);
    await inspect(page, size.name, `${two.hash} turned`);
    await page.click('.flip-back .big-open');
    check(await page.locator('dialog.big[open]').count() === 1, `player ${size.name}: the picture does not open`);
    await inspect(page, size.name, `${two.hash} large`);
    const wide = () => page.evaluate(() => { const i = document.querySelector('.big img'), r = i.getBoundingClientRect(); return Math.min(r.width, (r.height * i.naturalWidth) / i.naturalHeight); }); // the picture itself, without the empty sides
    const before = await wide(); await page.locator('.big img').click();
    check(await wide() > before * 1.3, `player ${size.name}: a tap does not zoom the picture`);
    await page.keyboard.press('Escape');
    check(await page.locator('dialog.big[open]').count() === 0 && await page.evaluate((h) => location.hash === h, two.hash), `player ${size.name}: Escape does not only close the picture`);
    await page.click('.flip-btn'); check(!(await turned()), `player ${size.name}: the drawing does not come back`);
    await page.keyboard.press('ArrowUp'); check(await turned(), `player ${size.name}: the up arrow does not turn the card`);
  }
  await page.goto(`${site.url}#/prica/${story.id}/${story.slides.length + 1}`);
  await page.locator('.slide.end').waitFor();
  await page.keyboard.press('Escape');
  check(await page.waitForFunction((id) => document.querySelector(`.wall a[href="#/prica/${id}"].glazed`), story.id, { timeout: 3000 }).then(() => true, () => false), `player ${size.name}: the opened story is not coloured on the wall`);
  // holding a tile changes its colour, there and back, and does not open the story; the colour is remembered
  const cell = page.locator(`.wall a[href="#/prica/${story.id}"]`), colour = async () => (await cell.getAttribute('class')).includes('glazed');
  const c = await cell.boundingBox(), cx = c.x + c.width / 2, cy = c.y + c.height / 2;
  const cdp = size.touch ? await context.newCDPSession(page) : null;
  const holds = [async (ms) => {
    if (cdp) await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx, y: cy }] }); else { await page.mouse.move(cx, cy); await page.mouse.down(); }
    await page.waitForTimeout(ms);
    if (cdp) await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); else await page.mouse.up();
  }, async (ms) => { await cell.focus(); await page.keyboard.down('Enter'); await page.waitForTimeout(ms); await page.keyboard.up('Enter'); }];
  for (const [n, hold] of holds.entries()) {
    for (const want of [false, true]) {
      await hold(800); await page.waitForTimeout(150);
      check(await colour() === want && await page.evaluate(() => document.body.dataset.view === 'home'), `player ${size.name}: hold ${n}: the tile should ${want ? '' : 'not '}be coloured, at ${await page.evaluate(() => location.hash)}`);
    }
    await hold(800); await page.reload(); await loaded(page);
    check(!(await colour()), `player ${size.name}: hold ${n}: the colour is not remembered`);
    await hold(60);
    check(await page.locator('.player').waitFor({ timeout: 2000 }).then(() => true, () => false), `player ${size.name}: hold ${n}: a short press does not open the story`);
    await page.goto(`${site.url}#/`); await page.locator('.wall').waitFor();
  }
  await context.close();
}

// ---------- Narrow phones ----------
// The bar of a story and the menu stay whole on the screen, however many slides a story has.
async function narrow(site) {
  for (const [width, height] of [[320, 568], [360, 640], [375, 667]]) {
    const { context, page } = await open(site, `narrow ${width}`, { ...SIZES[0], width, height });
    const cut = (where) => page.evaluate((w) => [...document.querySelectorAll('.bar .ib, #nav a')].filter((e) => e.offsetParent || getComputedStyle(e).position === 'fixed').map((e) => [e, e.getBoundingClientRect()])
      .filter(([, r]) => r.width && (r.left < -0.5 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5 || r.width < 43.5 || r.height < 43.5)).map(([e, r]) => `${w}: ${e.getAttribute('aria-label') || e.textContent.trim()} ${Math.round(r.left)}-${Math.round(r.right)}`), where);
    const bad = [];
    for (const p of content.presentations) {
      await page.goto(`${site.url}#/prica/${p.id}/${p.slides.length}`); await page.locator('.bar .ib').first().waitFor();
      bad.push(...await cut(p.id));
    }
    await page.goto(`${site.url}#/reci`); await page.locator('.rw').first().waitFor(); bad.push(...await cut('menu'));
    check(!bad.length, `narrow ${width}: off the screen: ${bad.join('; ')}`);
    await context.close();
  }
}

// ---------- Words for the trip ----------
async function wordsScreen(site, size) {
  const { context, page } = await open(site, `words ${size.name}`, size);
  await page.goto(`${site.url}#/reci`); await page.locator('.rw').first().waitFor();
  const tabs = await page.locator('.layer-tabs [data-group]').count(), seen = new Set(), off = [], mute = [];
  for (let g = 0; g < tabs; g++) {
    await page.locator('.layer-tabs [data-group]').nth(g).click();
    // turning a tile shows the Turkish word and leaves the tile where it was
    for (const r of await page.evaluate(() => [...document.querySelectorAll('.rw')].map((box) => {
      const b = box.querySelector('.wt'), a = b.getBoundingClientRect(); b.click();
      const z = b.getBoundingClientRect();
      return { id: box.dataset.id, moved: Math.abs(a.left - z.left) + Math.abs(a.top - z.top), text: b.textContent, sound: Boolean(box.querySelector('.rw-play')) };
    }))) {
      const w = content.phrases.find((x) => x.id === r.id); seen.add(r.id);
      if (r.moved > 1 || !r.text.includes(w.tr)) off.push(r.id);
      if (w.audio && !r.sound) mute.push(r.id);
    }
  }
  check(seen.size === content.phrases.length, `words ${size.name}: ${seen.size} of ${content.phrases.length} words are on the screen`);
  check(!off.length, `words ${size.name}: badly turned: ${off}`);
  check(!mute.length, `words ${size.name}: no speaker: ${mute}`);
  await inspect(page, size.name, 'reci turned');
  // every recording can be decoded and is not empty or silent
  const bad = await page.evaluate(async (ids) => {
    const ctx = new OfflineAudioContext(1, 1, 32000), out = [];
    for (const id of ids) {
      try {
        const b = await ctx.decodeAudioData(await (await fetch(`audio/${id}.mp3`)).arrayBuffer());
        const loud = b.getChannelData(0).reduce((m, x) => Math.max(m, Math.abs(x)), 0);
        if (b.duration < 0.2 || b.duration > 5 || loud < 0.1) out.push(`${id} ${b.duration.toFixed(2)} s, peak ${loud.toFixed(2)}`);
      } catch (e) { out.push(`${id} ${e.message}`); }
    }
    return out;
  }, content.phrases.filter((w) => w.audio).map((w) => w.audio));
  check(!bad.length, `words ${size.name}: recordings: ${bad.join('; ')}`);
  // the speaker turns the tile, plays, and stops by itself
  const first = content.phrases.find((w) => w.audio);
  if (check(first, 'words: there are no recordings')) {
    await page.locator('.layer-tabs [data-group]', { hasText: first.group }).click();
    const box = page.locator(`.rw[data-id="${first.id}"]`);
    await box.locator('.rw-play').click();
    check(await page.waitForFunction((id) => document.querySelector(`.rw[data-id="${id}"].turned.speaking`), first.id, { timeout: 2000 }).then(() => true, () => false), `words ${size.name}: the speaker does not play`);
    check(await page.waitForFunction(() => !document.querySelector('.speaking'), null, { timeout: 6000 }).then(() => true, () => false), `words ${size.name}: the word does not end`);
  }
  await context.close();
}

// ---------- Quiz ----------
async function quiz(site, size, teams) {
  const name = `quiz ${teams} team(s) ${size.name}`;
  const { context, page } = await open(site, name, size, { serviceWorkers: 'block' });
  await page.goto(`${site.url}#/kviz`);
  await loaded(page);
  if (!(await page.locator('.qz-setup').count())) { await context.close(); return; }
  await page.check(`input[name=teams][value="${teams}"]`);
  await page.locator('input[name=n]').first().check();
  const n = Number(await page.locator('input[name=n]:checked').inputValue());
  await page.click('[type=submit]');
  const asked = new Set(), points = [0, 0];
  for (let i = 0; i < n * teams; i++) {
    page.where = `question ${i + 1}`;
    const text = (await page.locator('.qz-main h2').textContent()).trim();
    check(!asked.has(text), `${name}: question repeats: ${text}`); asked.add(text);
    if (teams === 2) check((await page.locator('.qz-turn').textContent()).includes(['Kobalt', 'Tirkiz'][i % 2]), `${name}: wrong team at question ${i + 1}`);
    const q = content.quiz.find((x) => x.q.replaceAll('*', '') === text);
    if (!check(q, `${name}: unknown question "${text}"`)) break;
    const right = teams === 1 || i % 2 === 0 || i === 1; // the second team gets only its first answer right
    const pick = right ? q.answer : (q.answer + 1) % q.options.length;
    if (right) points[i % teams]++;
    await page.click(`[data-opt="${pick}"]`);
    check((await page.locator('.qz-verdict').textContent()).startsWith(right ? 'Tačno' : 'Nije tačno'), `${name}: wrong verdict at question ${i + 1}`);
    if (i === 0) {
      await inspect(page, name, 'kviz');
      await page.screenshot({ path: path.join(outDir, `kviz-${teams}-${size.name}.png`) });
      const link = page.locator('.qz-actions a[href^="#/prica/"]');
      if (await link.count()) {
        const href = await link.getAttribute('href');
        await link.click(); await page.locator('.player').waitFor();
        check(await page.evaluate((h) => location.hash === h, href), `${name}: the link leads elsewhere`);
        await page.keyboard.press('ArrowRight');
        if (teams === 1) await page.goBack(); else { await page.goto(`${site.url}#/kviz`); await page.reload(); await loaded(page); }
        await page.locator('.qz-verdict').waitFor({ timeout: 3000 }).catch(() => fail(`${name}: the game is lost after a visit to a story`));
      }
    }
    await page.click('[data-next]');
  }
  const scores = await page.$$eval('.qz-end .qz-team h2 span', (e) => e.map((x) => Number(x.textContent)));
  check(JSON.stringify(scores) === JSON.stringify(points.slice(0, teams)), `${name}: result ${scores}, expected ${points.slice(0, teams)}`);
  const title = await page.locator('.qz-end h1').textContent();
  check(teams === 1 ? title === 'Panel je ceo!' : title.includes(points[0] === points[1] ? 'Nerešeno' : 'Kobalt'), `${name}: title "${title}"`);
  await inspect(page, name, 'kviz');
  await page.screenshot({ path: path.join(outDir, `kviz-kraj-${teams}-${size.name}.png`) });
  await page.click('[data-setup]');
  await page.locator('.qz-setup').waitFor();
  await context.close();
}

// ---------- Offline ----------
// A copy of the site with a few extra pictures, a preview next to it, and a server that can misbehave.
const hashOf = (buf) => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 12);
const IMG = (i, version) => Buffer.from(`test picture ${i} ${version}`);
function publish(dir, version) {
  const sw = fs.readFileSync(path.join(siteDir, 'sw.js'), 'utf8');
  const files = JSON.parse(sw.match(/^const FILES = (\[.*\]);/m)[1]);
  fs.mkdirSync(path.join(dir, 'img'), { recursive: true });
  for (let i = 0; i < 6; i++) {
    const buf = IMG(i, i === 0 ? version : 'v1'); // a new version changes only the first one
    fs.writeFileSync(path.join(dir, `img/proba-${i}.webp`), buf);
    files.push([`img/proba-${i}.webp`, hashOf(buf), buf.length]);
  }
  fs.writeFileSync(path.join(dir, 'sw.js'), sw.replace(/^const FILES = .*$/m, () => `const FILES = ${JSON.stringify(files)};`).replace(/^const VERSION = .*$/m, `const VERSION = "${version}";`));
  return files;
}
const cacheOf = (page, scope) => page.evaluate(async (s) => (await (await caches.open(`baklava:${s}`)).keys()).map((r) => r.url).sort(), scope);
const waitText = (page, text, what, timeout = 60000) => page.waitForFunction((t) => document.querySelector('.offline-line')?.textContent.includes(t), text, { timeout }).then(() => true, async () => { fail(`offline: ${what}: "${await page.locator('.offline-line').textContent().catch(() => 'no line')}"`); return false; });

// The good news comes as a short note. What stays is a mark on the page, and an empty line on the home screen.
const waitReady = (page, what, timeout = 60000) => page.waitForSelector('html[data-offline=ready]', { state: 'attached', timeout }).then(() => true, async () => { fail(`offline: ${what}: "${await page.locator('.offline-line').textContent().catch(() => 'no line')}"`); return false; });

// After an installation the app asks for the download again by itself, up to a second later. If the server
// recovered before that, the download would finish without the button. So the server stays broken until
// the worker is active and nothing has asked for the broken files for a while.
async function settled(page, requests, broken) {
  await page.bringToFront(); // a tab in the background gets its events late
  await page.waitForFunction(async () => (await navigator.serviceWorker.getRegistration())?.active?.state === 'activated', null, { timeout: 20000 });
  const asked = () => requests.filter((r) => broken.test(r)).length;
  for (let before = -1; before !== asked();) { before = asked(); await page.waitForTimeout(1500); }
  await page.locator('[data-retry]').waitFor({ timeout: 5000 });
}

// The app also tries again by itself after 60 seconds. Only the button can finish sooner.
const BY_BUTTON = 30000;

async function offline() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'baklava-'));
  fs.cpSync(siteDir, dir, { recursive: true });
  const files = publish(dir, 'v1');
  const preview = path.join(dir, 'preview/proba');
  fs.cpSync(siteDir, preview, { recursive: true });
  publish(preview, 'p1');
  const site = await startServer(dir);
  // rules: path suffix -> 'fail' or 'spoil'
  const rules = new Map(), requests = [];
  const [serve] = site.server.listeners('request');
  site.server.removeAllListeners('request');
  site.server.on('request', (req, res) => {
    const p = new URL(req.url, 'http://x').pathname;
    requests.push(p);
    const rule = [...rules].find(([s]) => p.endsWith(s))?.[1];
    if (rule === 'fail') { res.writeHead(503).end(); return; }
    if (rule === 'spoil') { res.writeHead(200, { 'Content-Type': 'image/webp' }).end('something else'); return; }
    serve(req, res);
  });
  const scope = new URL(site.url).pathname;
  const { context, page } = await open(site, 'offline', SIZES[0]);
  page.expectErrors = true; // interrupted downloads are the point here
  try {
    // 1. interrupted download: never "ready", then continues with only what is missing
    rules.set('/baklava/img/proba-1.webp', 'fail'); rules.set('/baklava/img/proba-2.webp', 'spoil');
    await page.goto(site.url); await loaded(page);
    if (!await waitText(page, 'Nije sve preuzeto', 'an interrupted download is not reported')) return;
    let keys = await cacheOf(page, scope);
    check(keys.length === files.length - 2 && !keys.some((k) => /proba-[12]\./.test(k)), `offline: expected ${files.length - 2} files after the interruption, found ${keys.length}`);
    await settled(page, requests, /proba-[12]\./);
    rules.clear(); requests.length = 0;
    await page.click('[data-retry]');
    if (!await waitReady(page, 'the button does not finish the download', BY_BUTTON)) return;
    check(await page.locator('.ready-note').textContent({ timeout: 2000 }).catch(() => '') === READY, 'offline: no note when everything is here');
    check(!(await page.locator('.offline-line').textContent()), 'offline: the line stays on the home screen');
    check(await page.waitForFunction(() => !document.querySelector('.ready-note'), null, { timeout: 6000 }).then(() => true, () => false), 'offline: the note does not go away');
    check(requests.filter((r) => !r.endsWith('sw.js')).every((r) => /proba-[12]\./.test(r)), `offline: resuming fetched again ${requests.filter((r) => !/proba-[12]\./.test(r))}`);
    check((await cacheOf(page, scope)).length === files.length, 'offline: "ready" without all files');

    // 2. a preview has its own worker and its own cache
    keys = await cacheOf(page, scope);
    const second = await context.newPage();
    await second.goto(`${site.url}preview/proba/`); await loaded(second);
    await waitReady(second, 'the preview does not get ready');
    check(JSON.stringify(await cacheOf(page, scope)) === JSON.stringify(keys), 'offline: the preview changed the production cache');
    const theirs = await cacheOf(second, `${scope}preview/proba/`);
    check(theirs.length === files.length && theirs.every((k) => k.includes('/preview/proba/')), 'offline: the preview cache is not its own');
    check((await second.evaluate(async () => (await navigator.serviceWorker.getRegistration()).scope)).endsWith('/preview/proba/'), 'offline: the preview is controlled by another worker');

    // 3. a new version: only the changed file is fetched, an old picture survives until the new one is here
    publish(dir, 'v2'); rules.set('/baklava/img/proba-0.webp', 'fail'); requests.length = 0;
    await page.reload(); await loaded(page);
    await waitText(page, 'Nije sve preuzeto', 'a new version with a missing file claims to be ready');
    keys = await cacheOf(page, scope);
    check(keys.some((k) => k.endsWith(`proba-0.webp?h=${hashOf(IMG(0, 'v1'))}`)), 'offline: the old picture is gone before the new one arrived');
    await settled(page, requests, /proba-0\./);
    rules.clear();
    await page.click('[data-retry]');
    await waitReady(page, 'the button does not finish the new version', BY_BUTTON);
    keys = await cacheOf(page, scope);
    check(keys.length === files.length && keys.some((k) => k.endsWith(`proba-0.webp?h=${hashOf(IMG(0, 'v2'))}`)), 'offline: the new version left the cache in a wrong state');
    check(requests.every((r) => /sw\.js$|proba-0\.webp$/.test(r)), `offline: the update fetched more than what changed: ${[...new Set(requests)].slice(0, 5)}`);
    check(JSON.stringify(await cacheOf(second, `${scope}preview/proba/`)) === JSON.stringify(theirs), 'offline: production changed the preview cache');
    await second.close();

    // 4. no network at all: the server is gone too
    await context.setOffline(true);
    site.server.close(); site.server.closeAllConnections();
    page.expectErrors = false;
    await page.reload(); await loaded(page);
    await waitReady(page, 'not ready after a reload without network');
    check(!(await page.locator('.ready-note').count()) && !(await page.locator('.offline-line').textContent()), 'offline: the note comes again at the next visit');
    for (const s of ['', ...await sectionsOf(page), ...content.presentations.map((p) => `prica/${p.id}/2`)]) {
      await go(page, s);
      check(await page.evaluate(() => document.body.dataset.view) === (s.split('/')[0] || 'home'), `offline: #/${s} does not open`);
      await inspect(page, 'offline', s);
    }
    const pic = Object.keys(content.images)[0];
    check(await page.evaluate((src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i.naturalWidth > 0); i.onerror = () => ok(false); i.src = src; }), pic ? `img/${pic}.webp` : 'app/icons/icon-192.png'), 'offline: a picture does not open');
    await page.goto(`${site.url}#/`);
    await page.screenshot({ path: path.join(outDir, 'offline-phone.png') });
  } finally {
    await context.close();
    site.server.close(); site.server.closeAllConnections();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

const site = await startServer(siteDir);
const run = async (name, fn) => { const t = Date.now(); try { const r = await fn(); console.log(`${name}: ${typeof r === 'number' ? `${r} screens, ` : ''}${((Date.now() - t) / 1000).toFixed(1)} s`); } catch (e) { fail(`${name}: ${e.message}`); } };
await Promise.all([
  ...SIZES.map((s) => run(`screens ${s.name}`, () => screens(site, s))),
  run('offline', offline),
  run('narrow phones', () => narrow(site)),
  (async () => { for (const s of SIZES) await run(`words ${s.name}`, () => wordsScreen(site, s)); })(),
  (async () => {
    for (const s of SIZES) await run(`player ${s.name}`, () => player(site, s));
    for (const [s, t] of [[SIZES[0], 1], [SIZES[0], 2], [SIZES[1], 2]]) await run(`quiz ${t} ${s.name}`, () => quiz(site, s, t));
  })(),
]);
await browser.close();
site.server.close();
for (const w of warnings) console.log(`warning: ${w}`);
if (failures.size) { console.error(`${failures.size} failure(s)`); process.exit(1); }
console.log('Browser test passed');
