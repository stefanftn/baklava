// The map: landmarks, the slider through the centuries, place cards.
import { db, byId, rel, esc } from '../store.js';
import { createMap, NOW, exists, lookAt } from '../mapview.js';
import { placeHtml, placePicture, yearText } from '../placecard.js';
import { epochMotif } from '../art/tiles.js';
import { iconButton } from '../ui.js';
import { icon } from '../icons.js';
import { canShow } from '../sections.js';
import { leaveBy } from '../trail.js';

export const ready = true;
let map = null, root = null, open = null, person = null, year = NOW, stops = [], onKey = null;

// The slider gives room to the centuries in which more happens. Pairs: [year, share of the length]
const SCALE = [[-685, 0], [300, 0.1], [600, 0.26], [1300, 0.4], [1450, 0.5], [1650, 0.76], [1850, 0.88], [NOW, 1]];
const toYear = (t) => { for (let i = 1; i < SCALE.length; i++) { const [y0, a] = SCALE[i - 1], [y1, b] = SCALE[i]; if (t <= b) return Math.round(y0 + ((y1 - y0) * (t - a)) / (b - a)); } return NOW; };
const toShare = (y) => { for (let i = 1; i < SCALE.length; i++) { const [y0, a] = SCALE[i - 1], [y1, b] = SCALE[i]; if (y <= y1) return a + ((b - a) * (y - y0)) / (y1 - y0); } return 1; };
const rulerAt = (y) => db.rulers.rulers.filter((r) => r.from <= y && y <= r.to).at(-1);
const eraAt = (y) => db.rulers.eras.filter((e) => e.from <= y && y <= e.to).at(-1);
const news = (y) => { const p = db.places.find((x) => x.built === y); if (p) return lookAt(p, y).name; const f = db.places.flatMap((x) => (x.phases || []).map((q) => ({ x, q }))).find(({ q }) => q.year === y); return f ? `${f.x.name}: ${f.q.text}` : ''; };

function setYear(y, { move = true } = {}) {
  year = y; map.setYear(y);
  const r = rulerAt(y), e = eraAt(y), bar = root.querySelector('.time');
  const n = db.places.filter((p) => exists(p, y)).length;
  bar.querySelector('.time-year').textContent = y === NOW ? 'Danas' : yearText(y);
  bar.querySelector('.time-motif').innerHTML = epochMotif(e?.motif || (y < 330 ? 'vizantion' : y < 1453 ? 'vizantija' : y < 1923 ? 'osmansko' : 'republika'));
  bar.querySelector('.time-ruler').innerHTML = r ? (r.person && canShow.person() ? `<a href="#/osoba/${r.person}">${esc(r.name)}</a>` : esc(r.name)) : '';
  bar.querySelector('.time-news').textContent = (y !== NOW && news(y)) || (y === NOW ? 'Povucite kroz vekove' : e?.name || '');
  const i = bar.querySelector('input');
  if (move) i.value = Math.round(toShare(y) * 1000);
  i.setAttribute('aria-valuetext', `${yearText(y)} ${r ? r.name : ''}, mesta na mapi: ${n}`);
  bar.querySelector('[data-t="-1"]').disabled = y <= stops[0]; bar.querySelector('[data-t="1"]').disabled = y >= NOW;
}
const jump = (d) => { const t = d > 0 ? stops.find((s) => s > year) : [...stops].reverse().find((s) => s < year); if (t !== undefined) { setYear(t); if (open && byId.places.get(open).built > t) location.hash = person ? `#/mapa-osoba/${person}` : '#/mapa'; else if (open) card(open, 0, true); } };

const wide = () => matchMedia('(min-width: 640px)').matches;
function card(id, ms, keep) {
  const box = root.querySelector('.place-card'), p = byId.places.get(id);
  open = p ? id : null;
  box.hidden = !p; root.firstElementChild.classList.toggle('has-card', !!p);
  if (!p) { pads(); map.select(null); return; }
  if (p.built > year) setYear(p.built);
  const look = lookAt(p, year), top = box.querySelector('.pc-scroll').scrollTop;
  box.querySelector('.pc-scroll').innerHTML = `<header class="pc-head"><div class="pc-pic">${placePicture(look.art)}</div><div><h2 tabindex="-1">${esc(look.name)}</h2><p class="native" lang="tr">${esc(p.native)}</p><p class="pc-sub">${esc(p.sub || '')}</p></div></header>${placeHtml(p, { year })}`;
  box.querySelector('.pc-scroll').scrollTop = keep ? top : 0;
  pads();
  if (!keep) { map.select(id, ms); box.querySelector('h2').focus({ preventScroll: true }); }
}
function pads() {
  const r = root.querySelector('.map-stage').getBoundingClientRect(), c = root.querySelector('.place-card'), t = root.querySelector('.time').getBoundingClientRect(), h = root.querySelector('.who-bar');
  const cr = c.hidden ? null : c.getBoundingClientRect();
  map.setPad({ t: h.hidden ? 0 : h.getBoundingClientRect().height, l: 0, r: cr && wide() ? cr.width : 0, b: cr && !wide() ? r.bottom - cr.top : r.bottom - t.top });
}
function whoBar(p) {
  const bar = root.querySelector('.who-bar');
  person = p?.id || null; bar.hidden = !p;
  if (!p) { map.only(null); return; }
  const places = rel.placesOf(p.id);
  bar.innerHTML = `<p><b>${esc(p.name)}</b> na mapi</p><a class="ib" href="#/osoba/${p.id}" aria-label="Kartica: ${esc(p.name)}" title="Kartica">${icon('person')}</a><a class="ib" href="#/mapa" aria-label="Prikaži celu mapu" title="Prikaži celu mapu">${icon('close')}</a>`;
  const last = Math.max(...places.map((x) => x.place.built)); if (last > year) setYear(NOW);
  map.only(places.map((x) => x.place.id)); pads(); map.fit(places.map((x) => x.place.id), 500);
}

export function render(el, [id], { same, name } = {}) {
  const first = !same || !map;
  if (first) {
    root = el;
    stops = [...new Set(db.places.flatMap((p) => [p.built, ...(p.phases || []).map((f) => f.year)]).concat(NOW))].sort((a, b) => a - b);
    root.innerHTML = `<div class="map-screen"><h1 class="sr">Mapa Istanbula</h1><div class="map-stage"></div><div class="who-bar" hidden></div>
      <div class="time"><div class="time-top">${iconButton('prev', 'Prethodna promena u gradu', '', 'data-t="-1"')}<div class="time-motif"></div><div class="time-words" aria-live="polite"><p class="time-year"></p><p class="time-ruler"></p></div>${iconButton('next', 'Sledeća promena u gradu', '', 'data-t="1"')}</div>
      <p class="time-news"></p><input type="range" min="0" max="1000" step="1" aria-label="Godina na mapi"></div>
      <aside class="place-card" hidden aria-label="Mesto"><div class="pc-scroll"></div><a class="ib pc-close" aria-label="Zatvori karticu" title="Zatvori karticu">${icon('close')}</a></aside></div>`;
    map = createMap(root.querySelector('.map-stage'), { pins: db.pins, onPick: (p) => { if (p) location.hash = `#/mesto/${p}`; else if (open) location.hash = back(); } });
    const r = root.querySelector('.time input');
    r.addEventListener('input', () => { let y = toYear(r.value / 1000); const s = stops.find((q) => Math.abs(toShare(q) * 1000 - r.value) < 3); if (s) y = s; setYear(y, { move: false }); if (open && byId.places.get(open).built > y) location.hash = back(); });
    root.querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', () => jump(Number(b.dataset.t))));
    setYear(year); pads(); map.home(0);
    // a card opened from another section closes into it; one opened on the map stays on the map
    leaveBy(root.querySelector('.pc-close'), (o) => o.direct);
    onKey = (e) => { if (e.key === 'Escape' && open) root.querySelector('.pc-close').click(); };
    addEventListener('keydown', onKey);
  }
  root.querySelector('.pc-close').href = back();
  if (name === 'mapa-osoba') { const p = byId.people.get(id); whoBar(p); card(null); root.querySelector('.pc-close').href = back(); if (p) map.fit(rel.placesOf(id).map((x) => x.place.id), first ? 0 : 500); return; }
  if (name === 'mesto') {
    if (person && !rel.placesOf(person).some((x) => x.place.id === id)) whoBar(null);
    card(id, first ? 0 : undefined); return; }
  if (person) whoBar(null);
  card(null);
}
const back = () => (person ? `#/mapa-osoba/${person}` : '#/mapa');
export function leave() { map?.destroy(); map = null; open = null; person = null; removeEventListener('keydown', onKey); }
