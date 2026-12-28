#!/usr/bin/env node
// Runs in GitHub Actions (see .github/workflows/fetch-data.yml). Downloads only what is missing.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const UA = { 'User-Agent': 'baklava-static-site-fetch/1.0 (https://github.com/stefanftn/baklava)' };
const read = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
const write = (f, s) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, s); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url, opt = {}) {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(url, { ...opt, headers: { ...UA, ...opt.headers } });
      if (r.ok) return r;
      if (r.status === 404 || i >= 5) throw Object.assign(new Error(`${r.status} ${url}`), { final: true });
      await sleep(Number(r.headers.get('retry-after') || 0) * 1000 || 3000 * (i + 1));
    } catch (e) { if (e.final || i >= 5) throw e; await sleep(3000 * (i + 1)); }
  }
}
const api = async (host, params) => {
  const url = `https://${host}/w/api.php?${new URLSearchParams({ format: 'json', formatversion: '2', ...params })}`;
  for (let i = 0; ; i++) {
    const j = await (await get(url)).json();
    // the API reports throttling as 200 with an error object
    if (!j.error) return j;
    if (i >= 6) throw new Error(`${j.error.code}: ${j.error.info}`);
    await sleep(5000 * (i + 1));
  }
};
const strip = (h = '') => h.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&nbsp;|&#160;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').toLowerCase();
const FREE = /^(cc0|cc[ -]by|public domain|pd|no restrictions|attribution|fal|gfdl)/i;
const info = (p) => {
  const i = p.imageinfo?.[0]; const m = i?.extmetadata || {};
  return i && { file: p.title.replace(/^File:/, ''), w: i.width, h: i.height, license: strip(m.LicenseShortName?.value), author: strip(m.Artist?.value).slice(0, 160), date: strip(m.DateTimeOriginal?.value).slice(0, 60), desc: strip(m.ImageDescription?.value).slice(0, 220), thumb: i.thumburl, mime: i.mime };
};
const T0 = Date.now(), late = () => Date.now() - T0 > 18 * 60000; // stop in time so that what we have gets committed
const warn = (m) => console.log(`::warning::${m}`);

// 1. Articles as plain text
for (const a of read('research/articles.json', [])) {
  const [lang, title] = a.split(/:(.*)/);
  const f = `research/wiki/${lang}-${slug(title)}.txt`;
  if (fs.existsSync(f)) continue;
  try {
    const j = await api(`${lang}.wikipedia.org`, { action: 'query', prop: 'extracts|info', explaintext: '1', redirects: '1', titles: title });
    const p = j.query.pages[0];
    if (p.missing || !p.extract) { warn(`no article ${a}`); continue; }
    write(f, `${p.title}\nhttps://${lang}.wikipedia.org/?oldid=${p.lastrevid} (CC BY-SA 4.0)\n\n${p.extract}\n`);
    await sleep(300);
  } catch (e) { warn(`${a}: ${e.message}`); }
}

// 1a. Dictionary and phrasebook pages: "en.wiktionary:merhaba" -> research/words/
for (const a of read('research/words.json', [])) {
  const [site, title] = a.split(/:(.*)/);
  const f = `research/words/${site}-${slug(title.toLocaleLowerCase('tr'))}.txt`;
  if (fs.existsSync(f)) continue;
  try {
    const p = (await api(`${site}.org`, { action: 'query', prop: 'extracts|info', explaintext: '1', redirects: '1', titles: title })).query.pages[0];
    if (p.missing || !p.extract) { warn(`no page ${a}`); continue; }
    // of a dictionary page only the Turkish part is needed
    const part = site.includes('wiktionary') ? (p.extract.match(/^== Turkish ==\n[\s\S]*?(?=^== [^=]|(?![\s\S]))/m)?.[0] || '') : p.extract;
    if (!part) { warn(`no Turkish part in ${a}`); continue; }
    write(f, `${p.title}\nhttps://${site}.org/?oldid=${p.lastrevid}\n\n${part}\n`);
    await sleep(300);
  } catch (e) { warn(`${a}: ${e.message}`); }
}

// 1c. Recordings of Turkish words on Commons -> research/audio/<id>.json
for (const s of read('research/audio.json', [])) {
  const f = `research/audio/${s.id}.json`;
  if (fs.existsSync(f)) continue;
  try {
    const find = async (q) => ((await api('commons.wikimedia.org', { action: 'query', generator: 'search', gsrsearch: `${q} filetype:audio`, gsrnamespace: '6', gsrlimit: '50', prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata' })).query?.pages || []).filter((p) => /^File:(LL-Q256 |Tr-)/i.test(p.title));
    let pages = await find(`intitle:"Q256" intitle:"${s.q}"`);
    if (!pages.length) pages = await find(`intitle:"${s.q}"`);
    const list = pages.map((p) => ({ ...info(p), seconds: p.imageinfo?.[0]?.duration, bytes: p.imageinfo?.[0]?.size }));
    if (list.length) write(f, JSON.stringify(list, null, 1)); else warn(`audio ${s.id}: none`);
    await sleep(500);
  } catch (e) { warn(`audio ${s.id}: ${e.message}`); }
}

// 1b. Raw wikitext, for the tables that plain text leaves out
for (const t of read('research/raw.json', [])) {
  const f = `research/raw/${slug(t)}.wiki`;
  if (fs.existsSync(f)) continue;
  try {
    const j = await api('en.wikipedia.org', { action: 'query', prop: 'revisions', rvprop: 'content', rvslots: 'main', redirects: '1', titles: t });
    write(f, j.query.pages[0].revisions[0].slots.main.content);
  } catch (e) { warn(`raw ${t}: ${e.message}`); }
}

// 2. Commons searches, with a numbered contact sheet for each
for (const s of read('research/searches.json', [])) {
  const f = `research/commons/${s.id}.json`;
  if (fs.existsSync(f)) continue;
  if (late()) { warn(`out of time before ${s.id}, run again`); break; }
  try {
    const j = await api('commons.wikimedia.org', { action: 'query', generator: 'search', gsrsearch: `${s.q} filetype:bitmap`, gsrnamespace: '6', gsrlimit: String(s.n || 12), prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '330' });
    const list = (j.query?.pages || []).sort((a, b) => a.index - b.index).map(info).filter((x) => x && FREE.test(x.license) && x.w >= 500);
    const tiles = [];
    for (const [n, x] of list.entries()) {
      const t = `/tmp/${s.id}-${n}.img`;
      try { fs.writeFileSync(t, Buffer.from(await (await get(x.thumb)).arrayBuffer())); tiles.push('-label', String(n), t); } catch (e) { warn(e.message); }
      delete x.thumb; await sleep(150);
    }
    if (tiles.length) { fs.mkdirSync('research/commons', { recursive: true }); execFileSync('montage', [...tiles, '-tile', '6x', '-geometry', '230x190+4+4', '-pointsize', '16', '-quality', '70', `research/commons/${s.id}.jpg`]); }
    if (list.length) write(f, JSON.stringify(list, null, 1)); else warn(`${s.id}: nothing usable, ${j.query?.pages?.length ?? 0} raw results`);
    await sleep(1200);
  } catch (e) { warn(`${s.id}: ${e.message}`); }
}

// 3. Chosen images (data/image-requests/*.json) -> img/<id>.webp + data/images/<id>.json
const REQ = 'data/image-requests';
const requests = fs.existsSync(REQ) ? fs.readdirSync(REQ).filter((f) => f.endsWith('.json')).flatMap((f) => read(`${REQ}/${f}`, [])) : [];
for (const r of requests) {
  const out = `img/${r.id}.webp`;
  const side = `data/images/${r.id}.json`;
  const old = read(side, null);
  const want = JSON.stringify([r.file, r.crop, r.width, r.q]);
  if (fs.existsSync(out) && old?.want === want) continue;
  try {
    const width = r.width || 1280;
    const j = await api('commons.wikimedia.org', { action: 'query', titles: `File:${r.file}`, prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: String(Math.max(width, 1280)) });
    const x = info(j.query.pages[0]);
    if (!x) { warn(`no file ${r.file}`); continue; }
    if (!FREE.test(x.license)) { warn(`${r.file}: licence "${x.license}" is not free`); continue; }
    const t = `/tmp/${r.id}.src`;
    fs.writeFileSync(t, Buffer.from(await (await get(x.thumb)).arrayBuffer()));
    const png = `/tmp/${r.id}.png`;
    // crop is [x, y, w, h] in fractions of the picture
    const c = r.crop ? ['-crop', `${Math.round(r.crop[2] * 1000) / 10}%x${Math.round(r.crop[3] * 1000) / 10}%+${0}+${0}`] : [];
    const [w, h] = execFileSync('identify', ['-format', '%w %h', `${t}[0]`]).toString().split(' ').map(Number);
    if (r.crop) c.splice(1, 1, `${Math.round(w * r.crop[2])}x${Math.round(h * r.crop[3])}+${Math.round(w * r.crop[0])}+${Math.round(h * r.crop[1])}`, '+repage');
    execFileSync('convert', [`${t}[0]`, '-auto-orient', ...c, '-resize', `${width}x${width}>`, '-strip', png]);
    fs.mkdirSync('img', { recursive: true });
    execFileSync('cwebp', ['-quiet', '-m', '6', '-q', String(r.q || 68), png, '-o', out]);
    const [ow, oh] = execFileSync('identify', ['-format', '%w %h', png]).toString().split(' ').map(Number);
    write(side, `${JSON.stringify({ ...{ file: x.file, author: x.author, license: x.license, date: x.date, desc: x.desc, w: ow, h: oh }, want }, null, 1)}\n`);
    await sleep(400);
  } catch (e) { warn(`${r.id}: ${e.message}`); }
}

// 3b. Chosen recordings (data/audio-requests.json) -> audio/<id>.mp3 + data/audio/<id>.json. Silence is cut and the loudness evened out.
for (const r of read('data/audio-requests.json', [])) {
  const out = `audio/${r.id}.mp3`, side = `data/audio/${r.id}.json`;
  if (fs.existsSync(out) && read(side, null)?.file === r.file) continue;
  try {
    const j = await api('commons.wikimedia.org', { action: 'query', titles: `File:${r.file}`, prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata' });
    const x = info(j.query.pages[0]);
    if (!x) { warn(`no file ${r.file}`); continue; }
    if (!FREE.test(x.license)) { warn(`${r.file}: licence "${x.license}" is not free`); continue; }
    const t = `/tmp/${r.id}.src`;
    fs.writeFileSync(t, Buffer.from(await (await get(j.query.pages[0].imageinfo[0].url)).arrayBuffer()));
    fs.mkdirSync('audio', { recursive: true });
    const trim = 'silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.06';
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', t, '-af', `highpass=f=70,${trim},areverse,${trim.replace('0.06', '0.12')},areverse,loudnorm=I=-17:TP=-1.5:LRA=11`, '-ac', '1', '-ar', '32000', '-b:a', '56k', '-map_metadata', '-1', out]);
    const seconds = Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', out]).toString());
    write(side, `${JSON.stringify({ file: x.file, author: x.author, license: x.license, seconds: Math.round(seconds * 100) / 100 }, null, 1)}\n`);
    await sleep(300);
  } catch (e) { warn(`${r.id}: ${e.message}`); }
}

// 4. OpenStreetMap through Overpass
for (const q of read('research/osm.json', [])) {
  const f = `research/osm/${q.id}.json`;
  if (fs.existsSync(f)) continue;
  for (const host of ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter']) {
    try {
      const j = await (await get(host, { method: 'POST', body: new URLSearchParams({ data: q.query }) })).json();
      if (!j.elements?.length) throw new Error('empty result');
      write(f, JSON.stringify(j)); break;
    } catch (e) { warn(`${q.id} ${host}: ${e.message}`); }
  }
}
