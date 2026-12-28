// The Ottoman family tree. One row is one generation, so inside a row the numbers also run in the order of rule.
// Rows are plain HTML; the vine that joins fathers and sons is drawn behind them after the layout is measured.
import { db, byId, esc } from '../store.js';
import { canShow } from '../sections.js';
import { rewrite } from '../trail.js';
import { icon } from '../icons.js';
import { epochMotif } from '../art/tiles.js';
import { P, C, G, saz, carnation, star, crescent, rep } from '../art/svg.js';
import { iconButton, reducedMotion, tagHtml } from '../ui.js';
import { bustArt } from '../art/bust.js';
import { shortName, reignText, tied } from './people-text.js';

const motif = (inner) => `<svg class="art epoch" viewBox="-32 -32 64 64" aria-hidden="true">${inner}</svg>`;
// Each age starts at a generation. Titles say what the age is remembered for.
const AGES = [
  { from: 'osman-i', title: 'Pre Carigrada', years: '1299. do 1451.', art: () => motif(saz(-4, 29, 0.68, 6, false, 't')) },
  { from: 'mehmed-ii', title: 'Veliki osvajači', years: '1451. do 1566.', art: () => epochMotif('osmansko') },
  { from: 'selim-ii', title: 'Vreme moćnih majki', years: '1566. do 1695.', art: () => motif(rep(3, (i) => { const [x, y] = [[-14, 12], [14, 12], [0, -13]][i]; return C(x, y, 12, 'k o') + C(x, y + 3, 7.5, 'w') + C(x, y + 5, 3.5, 'r'); })) },
  { from: 'mustafa-ii', title: 'Od lala do fesa', years: '1695. do 1839.', art: () => epochMotif('lala') },
  { from: 'abdul-medzid-i', title: 'Palate na Bosforu', years: '1839. do 1924.', art: () => motif(crescent(-6, 0, 1.15, 'k') + star(14, 0, 11, 'r o')) },
];
// The joints that matter, told above the row where they happen.
const JOINTS = {
  'mehmed-i': '*Jedanaest godina bez sultana.* Četiri Bajazitova sina se bore za presto. Pobeđuje Mehmed.',
  'ahmed-i': '*Loza se račva.* Ahmed ne ubija brata Mustafu. Od tada sultana često nasleđuje brat, a ne sin.',
  'mehmed-iv': '*Sve ide preko Ibrahima.* Muratu IV su svi sinovi umrli mali. Svi kasniji sultani su Ibrahimovi potomci.',
  'mahmud-i': '*Vladaju braća, pa rođaci.* Prvo dva sina Mustafe II, zatim dva sina Ahmeda III.',
  'abdul-medzid-i': '*Ostao je samo jedan.* Godine 1808. od cele muške loze živ je samo Mahmud II. Loza se nastavlja od njega.',
  'murad-v': '*Četiri brata, jedan za drugim.* Posle četvrtog, 1922, sultana više nema.',
};
const emph = (s) => esc(s).replace(/\*([^*]+)\*/g, '<strong>$1</strong>');

let gens, tree = null;
const dyn = () => db.people.filter((p) => p.group === 'sultan' || p.group === 'dinastija');
function generations() {
  if (gens) return gens;
  const depth = (p) => (p.father && byId.people.has(p.father) ? depth(byId.people.get(p.father)) + 1 : 0);
  gens = [];
  for (const p of dyn()) (gens[depth(p)] ||= []).push(p);
  return gens;
}
export const lineOf = (p) => { const l = []; for (let q = p; q; q = byId.people.get(q.father)) l.push(q); return l; };

const label = (p) => {
  const father = byId.people.get(p.father);
  return `${p.no ? `${p.no}. sultan, ` : ''}${p.name}${p.reign ? `, vladao ${reignText(p)}` : `, ${p.role}`}${father ? `, otac ${father.name}` : ''}`;
};
const wives = (p) => {
  const w = (p.consorts || []).map((id) => byId.people.get(id)).filter(Boolean);
  return w.length ? `<span class="wives">${w.map((x) => `<button type="button" class="wife" data-id="${x.id}" aria-pressed="false" aria-label="${esc(x.name)}, ${esc(x.role)}">${bustArt(x.look)}<span>${esc(shortName(x))}</span></button>`).join('')}</span>` : '';
};
const node = (p, single) => `<div class="unit${single ? ' single' : ''}" data-unit="${p.id}">
  <button type="button" class="node" data-id="${p.id}" aria-pressed="false" aria-label="${esc(label(p))}"><span class="pic">${bustArt(p.look)}${p.no ? `<b class="no">${p.no}</b>` : ''}</span><span class="tree-who"><span class="nm">${tied(esc(p.name)).replace('Vahidedin', 'Vahi\u00addedin')}</span><span class="yr">${p.reign ? reignText(p).replaceAll(', ', ',<br>') : 'kalif do 1924.'}</span></span></button>${wives(p)}</div>`;

const card = (p) => `<a class="face" href="#/osoba/${p.id}">${bustArt(p.look)}<span><strong>${esc(p.name)}</strong><span>${esc(p.role)}</span></span></a>`;
const GROUPS = [
  { id: 'zene', title: 'Žene sa dvora', text: 'Majke, žene i ćerke sultana. Neke su vodile carstvo iza zavese.', has: (p) => p.group === 'zene' },
  { id: 'van', title: 'Van loze', text: 'Carevi pre sultana, majstori, jedan letač i čovek koji je došao posle svih.', has: (p) => p.group === 'licnosti' },
  { id: 'srpske', title: 'Srpske ličnosti', text: 'Kraljevi, despoti, princeze i jedan janičar čiji su se putevi ukrstili sa Carigradom.', has: (p) => p.group === 'srbija' },
];

const panelHtml = (p) => {
  const line = lineOf(p.no || p.group === 'dinastija' ? p : byId.people.get(partnerOf(p)));
  const own = Boolean(p.no || p.group === 'dinastija');
  const names = line.slice(own ? 1 : 0);
  return `<div class="pn-head">${bustArt(p.look)}<div><h2>${tied(esc(p.name))}</h2><p>${p.reign ? `${p.no}. sultan, ${reignText(p)}` : esc(p.role)}</p></div>${iconButton('close', 'Zatvori', 'quiet', 'data-shut')}</div>
    <p class="pn-line">${own ? (p.father ? `Otac: ${tied(esc(byId.people.get(p.father).name))}. ${line.length > 2 ? `Do Osmana ima ${line.length - 1} kolena.` : ''}` : 'Od njega počinje cela loza.') : `Sultan: ${tied(esc(line[0].name))}.`}</p>
    ${tagHtml(p.tag)}<p class="pn-text">${esc(p.text)}</p>
    ${names.length > 1 ? `<p class="pn-chain"><span>${own ? 'Preci' : 'Linija'}:</span> ${names.map((q) => tied(esc(q.name))).join(', ')}</p>` : ''}
    <a class="btn" href="#/osoba/${p.id}">${icon('person')}<span>Otvori karticu</span></a>`;
};
const partnerOf = (w) => dyn().find((p) => (p.consorts || []).includes(w.id))?.id;
const guide = () => `<div class="pn-guide"><h2>Kako se čita</h2>
  <p><b class="no">7</b> Broj kaže koji je to sultan po redu.</p>
  <p><i class="g-vine"></i> Lozica ide od oca ka sinu.</p>
  <p><i class="g-row"></i> U istom redu su braća i braća od stričeva.</p>
  <p>Izaberite nekoga, pa pratite crvenu lozicu do Osmana.</p></div>`;

export function renderTree(root, id, { cameBack }) {
  const g = generations();
  const rows = g.map((row, i) => {
    const single = row.length === 1, first = row[0].id;
    const age = AGES.find((a) => a.from === first);
    return `${age ? `<li class="age" id="doba-${AGES.indexOf(age)}">${age.art()}<h2>${age.title}</h2><span>${age.years}</span></li>` : ''}${JOINTS[first] ? `<li class="joint"><p>${emph(JOINTS[first])}</p></li>` : ''}<li class="gen n${row.length}${single ? (i % 2 ? ' odd' : ' even') : ''}">${row.map((p) => node(p, single)).join('')}</li>`;
  }).join('');
  root.innerHTML = `<div class="loza">
    <header class="loza-head"><h1>Loza i ličnosti</h1><p>Jedna porodica, 36 sultana, šest vekova. Od Osmana sve do poslednjeg.</p>
      <p class="hint">Broj je red vladanja, a lozica ide od oca ka sinu. Izaberite nekoga, pa pratite crvenu lozicu do Osmana.</p>
      <div class="jumps" role="group" aria-label="Skoči na">${[...AGES.map((a, i) => [`doba-${i}`, a.title, 'wide']), ...GROUPS.map((x) => [`grupa-${x.id}`, x.title, ''])].map(([to, t, c]) => `<button type="button" class="${c}" data-to="${to}">${t}</button>`).join('')}</div></header>
    <div class="loza-main"><section class="tree" aria-label="Osmanska loza"><svg class="art vine" aria-hidden="true"></svg><ol>${rows}</ol></section>
      <aside class="panel" aria-live="polite" aria-label="Izabrana osoba"><div class="panel-in">${guide()}</div></aside></div>
    ${GROUPS.map((x) => `<section class="group" id="grupa-${x.id}"><h2>${x.title}</h2><p>${x.text}</p><div class="faces">${db.people.filter(x.has).map(card).join('')}</div>${x.id === 'srpske' && canShow.serbia() ? `<div class="actions"><a class="btn" href="#/srbija">${icon('scroll')}<span>Srbija i Carigrad</span></a></div>` : ''}</section>`).join('')}
  </div>`;
  tree = { root, el: root.querySelector('.tree'), panel: root.querySelector('.panel'), chosen: null, y: 0 };
  const t = tree;
  root.querySelectorAll('[data-id]').forEach((b) => b.addEventListener('click', () => choose(b.dataset.id === t.chosen ? null : b.dataset.id)));
  root.querySelectorAll('[data-to]').forEach((b) => b.addEventListener('click', () => document.getElementById(b.dataset.to).scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' })));
  root.firstElementChild.addEventListener('click', () => { lastY = scrollY; }, true);
  t.el.addEventListener('keydown', arrows);
  t.panel.addEventListener('click', (e) => { if (e.target.closest('[data-shut]')) { const was = t.chosen; choose(null); button(was)?.focus({ preventScroll: true }); } });
  t.watch = new ResizeObserver(draw);
  t.watch.observe(t.el);
  t.onScroll = () => { if (location.hash.startsWith('#/loza')) lastY = scrollY; };
  if (id && byId.people.has(id) && button(id)) choose(id, false);
  draw();
  const y = lastY;
  requestAnimationFrame(() => { // after main.js has scrolled a new screen to its top
    if (tree !== t) return;
    if (cameBack && y) scrollTo(0, y); else if (t.chosen) reveal(true); else scrollTo(0, 0);
    addEventListener('scroll', t.onScroll, { passive: true });
  });
}
let lastY = 0;
export function leaveTree() { if (!tree) return; tree.watch.disconnect(); removeEventListener('scroll', tree.onScroll); tree = null; }
const button = (id) => tree.el.querySelector(`[data-id="${id}"]`);

// Brings the chosen person into the part of the screen that the sheet does not cover.
function reveal(center) {
  const b = button(tree.chosen), r = (b.querySelector('.pic') || b).getBoundingClientRect(), sheet = getComputedStyle(tree.panel).position === 'fixed' ? tree.panel.getBoundingClientRect().top : innerHeight;
  const nav = document.getElementById('nav').getBoundingClientRect(), top = nav.top <= 0 ? nav.bottom : 0; // the bar is on top on lying screens
  if (center || r.top < top || r.bottom > sheet) scrollBy({ top: (r.top + r.bottom - sheet - top) / 2, behavior: center || reducedMotion() ? 'auto' : 'smooth' });
}
function choose(id, write = true) {
  const t = tree;
  t.chosen = id;
  const p = id && byId.people.get(id);
  t.el.querySelectorAll('[data-id]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === id));
  const start = p && (p.no || p.group === 'dinastija' ? p : byId.people.get(partnerOf(p)));
  t.line = new Set(start ? lineOf(start).map((q) => q.id) : []);
  t.el.classList.toggle('has-line', !!p);
  t.el.querySelectorAll('.unit').forEach((u) => u.classList.toggle('on', t.line.has(u.dataset.unit)));
  t.panel.classList.toggle('open', !!p);
  t.panel.firstElementChild.innerHTML = p ? panelHtml(p) : guide();
  t.panel.firstElementChild.scrollTop = 0;
  if (write && id) reveal();
  if (write) rewrite(id ? `#/loza/${id}` : '#/loza');
  draw();
}

// Arrow keys follow the vine: up to the father, down to the first son, sideways to the previous and next sultan.
function arrows(e) {
  const p = byId.people.get(e.target.closest?.('.node')?.dataset.id);
  if (!p) return;
  const all = dyn().sort((a, b) => (a.no || 99) - (b.no || 99)), i = all.indexOf(p);
  const to = { ArrowUp: () => byId.people.get(p.father), ArrowDown: () => all.find((q) => q.father === p.id), ArrowLeft: () => all[i - 1], ArrowRight: () => all[i + 1] }[e.key]?.();
  if (to) { e.preventDefault(); const b = button(to.id); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' }); }
}

function draw() {
  if (!tree) return;
  const { el, line = new Set() } = tree, box = el.getBoundingClientRect(), svg = el.querySelector('.vine');
  const w = el.clientWidth, h = el.clientHeight, big = Math.min(1.7, Math.max(1, w / 560));
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.setAttribute('width', w); svg.setAttribute('height', h);
  const spot = (id, part) => { const u = el.querySelector(`[data-unit="${id}"]`), r = u.querySelector('.pic').getBoundingClientRect(), b = part === 'bottom' && !u.classList.contains('single') ? u.getBoundingClientRect() : r; return [r.left + r.width / 2 - box.left, (part === 'bottom' ? b.bottom + 2 : r.top + 3) - box.top]; };
  const rowEnd = (id) => { const li = el.querySelector(`[data-unit="${id}"]`).parentElement; return li.classList.contains('n1') ? 0 : li.getBoundingClientRect().bottom - box.top; };
  let under = '', over = '', leaves = '', red = '', at = 0;
  for (const p of dyn()) {
    if (!byId.people.has(p.father)) continue;
    const [x1, y0] = spot(p.father, 'bottom'), [x2, y2] = spot(p.id, 'top');
    const y1 = Math.max(y0, rowEnd(p.father)), dy = y2 - y1, k = Math.max(18, dy * 0.62); // straight down past the words of the row, then to the son
    const d = `M${x1} ${y0 - 3}V${y1}C${x1} ${y1 + k} ${x2} ${y2 - k} ${x2} ${y2}`;
    under += P(d, 'v-edge'); over += P(d, 'v-stem');
    if (line.has(p.id)) red += P(d, 'v-red');
    const n = dy > 90 ? 2 : 1; // leaves grow to both sides of a longer branch
    for (let i = 0; i < n; i++) {
      const u = n === 1 ? 0.5 : 0.32 + i * 0.36, m = 1 - u;
      const x = m ** 3 * x1 + 3 * m * m * u * x1 + 3 * m * u * u * x2 + u ** 3 * x2, y = m ** 3 * y1 + 3 * m * m * u * (y1 + k) + 3 * m * u * u * (y2 - k) + u ** 3 * y2;
      const s = at++ % 2 ? 1 : -1;
      leaves += saz(x, y, 0.42 * big, s * 58, s < 0, at % 3 ? 't' : 'l');
    }
  }
  // a small flower where the vine starts
  const [xo, yo] = spot('osman-i', 'top');
  svg.innerHTML = `${under}${leaves}${over}${red}${G(carnation(0, 0, 0.55 * big), xo, yo + 2)}`;
}
