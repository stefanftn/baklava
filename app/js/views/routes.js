// Walks: the list, and one walk stop by stop on the map. The line is a drawing, not navigation.
import { db, byId, esc, rich, plural } from '../store.js';
import { createMap, lookAt, NOW } from '../mapview.js';
import { placeHtml, placePicture } from '../placecard.js';
import { icon } from '../icons.js';
import { leaveBy } from '../trail.js';

export const ready = true;
let map = null, root = null, route = null, onKey = null, step = 0;

const mini = (r) => {
  const p = r.stops.map((s) => byId.places.get(s.place)), xs = p.map((q) => q.x), ys = p.map((q) => q.y);
  const w = Math.max(Math.max(...xs) - Math.min(...xs), 300) + 180, h = Math.max(Math.max(...ys) - Math.min(...ys), 300) + 180, cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
  const pts = r.stops.flatMap((s, i) => [...(s.via || []), [p[i].x, p[i].y]]), u = Math.max(w, h) / 100;
  return `<svg class="mini" viewBox="${cx - w / 2} ${cy - h / 2} ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g class="land">${db.map.land.map((d) => `<path d="${d}"/>`).join('')}</g><g class="way"><path class="way-done" d="M${pts.join('L')}"/></g>${p.map((q) => `<path class="r" stroke="#fbfdfc" stroke-width="${u * 0.6}" d="M${q.x} ${q.y - 3 * u}l${3 * u} ${3 * u}-${3 * u} ${3 * u}-${3 * u}-${3 * u}z"/>`).join('')}</svg>`;
};
function list(el) {
  el.innerHTML = `<div class="walks"><header><h1>Šetnje</h1><p>Linija na mapi je crtež. Put birate vi, a mi pričamo šta je na njemu.</p></header>
    <ul class="walk-list">${db.routes.map((r) => `<li><a href="#/ruta/${r.id}">${mini(r)}<div><h2>${esc(r.title)}</h2><p>${esc(r.intro)}</p><ol>${r.stops.map((s, i) => `<li><b>${i + 1}</b> ${esc(byId.places.get(s.place).name)}</li>`).join('')}</ol></div></a></li>`).join('')}</ul></div>`;
}
const stopHtml = (n) => {
  const s = route.stops[n], p = byId.places.get(s.place), story = byId.presentations.get(s.presentation);
  return `${s.note_before ? `<p class="leg">${icon('route')}<span>${esc(s.note_before)}</span></p>` : ''}
    <header class="pc-head"><div class="pc-pic">${placePicture(lookAt(p, NOW).art)}</div><div><h2 tabindex="-1">${esc(p.name)}</h2><p class="native" lang="tr">${esc(p.native)}</p></div></header>
    <p class="why">${rich(s.why)}</p>${story ? `<p class="before"><a class="btn" href="#/prica/${story.id}">${icon('book')}<span>Pre dolaska: ${esc(story.title)}</span></a></p>` : ''}${placeHtml(p, { routeId: route.id })}`;
};
const introHtml = () => `<header class="pc-head"><div><h2 tabindex="-1">${esc(route.title)}</h2></div></header><p class="pc-text">${esc(route.intro)}</p>
  <ol class="stops">${route.stops.map((s, i) => { const p = byId.places.get(s.place); return `<li><a href="#/ruta/${route.id}/${i + 1}"><b>${i + 1}</b><span class="pic">${placePicture(p.art)}</span><span>${esc(p.name)}</span></a></li>`; }).join('')}</ol>`;

const wide = () => matchMedia('(min-width: 640px)').matches;
function show(n, ms) {
  step = n;
  const panel = root.querySelector('.walk-panel'), box = panel.querySelector('.pc-scroll'), total = route.stops.length;
  box.innerHTML = n ? stopHtml(n - 1) : introHtml(); box.scrollTop = 0;
  const [a, b] = panel.querySelectorAll('.walk-bar .ib'), hr = (k) => `#/ruta/${route.id}${k ? `/${k}` : ''}`;
  a.toggleAttribute('inert', n === 0); a.classList.toggle('off', n === 0); a.href = hr(Math.max(n - 1, 0));
  b.toggleAttribute('inert', n === total); b.classList.toggle('off', n === total); b.href = hr(Math.min(n + 1, total));
  panel.querySelector('.walk-bar p').textContent = n ? `${n} od ${total}` : `${total} ${plural(total, 'stanica', 'stanice', 'stanica')}`;
  const s = root.querySelector('.map-stage').getBoundingClientRect(), c = panel.getBoundingClientRect();
  map.setPad({ t: 0, l: 0, r: wide() ? c.width : 0, b: wide() ? 0 : s.bottom - c.top });
  map.route(route, n - 1);
  if (n) map.select(route.stops[n - 1].place, ms); else { map.select(null); map.fit(route.stops.map((x) => x.place), ms); }
  box.querySelector('h2').focus({ preventScroll: true });
}
export function render(el, [id, n], { name, same } = {}) {
  root = el;
  const r = byId.routes.get(id);
  if (name === 'rute' || !r) { close(); list(el); return; }
  const at = Math.min(Math.max(Number(n) || 0, 0), r.stops.length);
  if (same && map && route === r) { show(at); return; }
  close(); route = r;
  el.innerHTML = `<div class="map-screen has-card"><h1 class="sr">Šetnja: ${esc(r.title)}</h1><div class="map-stage"></div>
    <aside class="place-card walk-panel" aria-label="Stanica"><div class="pc-scroll"></div><a class="ib pc-close" href="#/rute" aria-label="Sve šetnje" title="Sve šetnje">${icon('close')}</a>
    <div class="walk-bar"><a class="ib" aria-label="Prethodna stanica" title="Prethodna stanica">${icon('prev')}</a><p role="status"></p><a class="ib main" aria-label="Sledeća stanica" title="Sledeća stanica">${icon('next')}</a></div></aside></div>`;
  map = createMap(el.querySelector('.map-stage'), { label: `Šetnja ${r.title}`, onPick: (p, k) => { const i = p ? r.stops.findIndex((s) => s.place === p) : k; if (i >= 0) location.hash = `#/ruta/${r.id}/${i + 1}`; } });
  onKey = (e) => { if (e.target.closest?.('.map-svg')) return; if (e.key === 'ArrowRight' && step < r.stops.length) location.hash = `#/ruta/${r.id}/${step + 1}`; if (e.key === 'ArrowLeft' && step > 0) location.hash = `#/ruta/${r.id}${step > 1 ? `/${step - 1}` : ''}`; if (e.key === 'Escape') el.querySelector('.pc-close').click(); };
  addEventListener('keydown', onKey);
  leaveBy(el.querySelector('.pc-close'));
  show(at, 0);
}
function close() { map?.destroy(); map = null; route = null; removeEventListener('keydown', onKey); }
export function leave() { close(); }
