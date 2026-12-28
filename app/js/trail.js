// Remembers the way through the site, so that closing a card returns to where the reader came from.
// The depth of an entry lives in history.state, the addresses in sessionStorage: both survive a reload.
import { db, byId } from './store.js';

const KEY = `baklava:trail:${new URL('.', location.href).pathname}`;
let log = [], depth = history.state?.depth ?? 0, came = 'back', swapping = false;
try { log = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch { /* private window or an old value */ }
if (history.state?.depth === undefined) log = [];
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(log)); } catch { /* works until the reload */ } };
const mark = () => { history.replaceState({ ...history.state, depth }, ''); log[depth] = { ...log[depth], h: location.hash || '#/' }; save(); };
mark();
history.scrollRestoration = 'manual'; // screens are drawn after the browser would scroll

addEventListener('hashchange', () => {
  const known = history.state?.depth;
  if (known === undefined) {
    if (!swapping) { depth += 1; log.length = depth; }
    came = 'forward';
  } else { came = known < depth ? 'back' : 'forward'; depth = known; }
  swapping = false;
  mark();
}, true);
addEventListener('scroll', () => { if (log[depth]) log[depth].y = scrollY; }, { passive: true });
addEventListener('pagehide', save);

export const cameBack = () => came === 'back';
export const canGoBack = () => depth > 0;
export const savedScroll = () => log[depth]?.y || 0;
// The same screen under another address: a slide, a chosen person
export const rewrite = (hash) => { history.replaceState(history.state, '', hash); log[depth] = { ...log[depth], h: hash }; save(); };
// An address that does not exist gives way to another one
export const swap = (hash) => { swapping = true; location.replace(hash); };

const FAMILY = { mapa: 'mapa', mesto: 'mapa', 'mapa-osoba': 'mapa', rute: 'rute', ruta: 'rute', ostalo: '' }; // "Ostalo" is a menu, like the wall
const parts = (h) => decodeURIComponent(h.replace(/^#\/?/, '')).split('/');
const family = (h) => { const [name] = parts(h); return FAMILY[name] ?? name; };
const label = (h) => {
  const [name, id] = parts(h);
  return { prica: byId.presentations.get(id)?.title, osoba: byId.people.get(id)?.name, mesto: byId.places.get(id)?.name, ruta: byId.routes.get(id)?.title, srbija: db.serbia.timeline.find((e) => e.id === id)?.title || 'Srbija i Carigrad', loza: 'Loza i ličnosti', kviz: 'Kviz', rute: 'Šetnje', reci: 'Reči za put', 'o-sajtu': 'O sajtu' }[name] || 'Mapa';
};
// The screen from another section that led here, or null when the reader started here, from the wall or from the menu.
// direct: nothing was opened in this section since then.
export function origin() {
  const here = family(log[depth].h);
  let i = depth;
  while (i > 0 && log[i - 1] && family(log[i - 1].h) === here) i--;
  const from = log[i - 1];
  if (!from || !family(from.h) || parts(log[i].h).length < 2) return null;
  return { label: label(from.h), direct: i === depth, go: () => history.go(i - 1 - depth) };
}
// A closing link keeps its address for when there is no way back
export const leaveBy = (link, when = () => true) => link.addEventListener('click', (e) => { const o = origin(); if (o && when(o)) { e.preventDefault(); o.go(); } });
