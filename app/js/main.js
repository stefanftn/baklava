import { loadContent } from './store.js';
import { icon } from './icons.js';
import { startOffline } from './offline.js';
import * as home from './views/home.js';
import * as story from './views/story.js';
import * as more from './views/more.js';
import { SECTIONS } from './sections.js';
import { origin, cameBack, savedScroll } from './trail.js';
import { esc } from './store.js';

// First part of the hash -> view module { render(root, args), leave?() }, and the navigation item it belongs to
const VIEWS = { '': [home, 'home'], prica: [story, 'home'], ostalo: [more, 'ostalo'] };
const NAV = [['home', '#/', 'home', 'Pločice']];
for (const s of SECTIONS) {
  if (!s.view.ready) continue;
  for (const r of s.routes) VIEWS[r] = [s.view, s.bar ? s.id : 'ostalo'];
  if (s.bar) NAV.push([s.id, s.href, s.bar, s.short]);
}
NAV.push(['ostalo', '#/ostalo', 'more', 'Ostalo']);

const app = document.getElementById('app');
app.innerHTML = `<nav id="nav" aria-label="Glavni meni"><b class="brand" aria-hidden="true">Istanbul</b>${NAV.map(([id, href, ico, label]) => `<a href="${href}" data-nav="${id}" aria-label="${label}" title="${label}">${icon(ico)}<span>${label}</span></a>`).join('')}</nav><main id="view" tabindex="-1"></main>`;
const root = document.getElementById('view');
let current = null;

// Screens reached from another section show the way back. Stories and people have their own button for it.
function wayBack(name) {
  root.querySelector('.way-back')?.remove();
  const o = ['', 'prica', 'osoba'].includes(name) ? null : origin();
  document.body.toggleAttribute('data-from', !!o);
  if (!o) return;
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'way-back';
  b.setAttribute('aria-label', `Nazad: ${o.label}`);
  b.innerHTML = `${icon('prev')}<span>${esc(o.label)}</span>`;
  b.addEventListener('click', o.go);
  root.prepend(b);
}

function route() {
  const [name = '', ...args] = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/');
  const [view, nav] = VIEWS[name] || VIEWS[''];
  if (current && current !== view) current.leave?.();
  const same = current === view;
  current = view;
  document.body.dataset.view = name || 'home';
  for (const a of document.querySelectorAll('[data-nav]')) a.toggleAttribute('aria-current', a.dataset.nav === nav);
  view.render(root, args, { same, name });
  wayBack(name);
  if (!same) {
    const y = cameBack() ? savedScroll() : 0;
    scrollTo(0, y); root.scrollTop = 0;
    if (y) requestAnimationFrame(() => scrollTo(0, y));
  }
}

try {
  await document.fonts?.ready;
  await loadContent();
  addEventListener('hashchange', route);
  route();
  window.__baklava = { ready: true };
  startOffline();
} catch (e) {
  root.innerHTML = '<p class="fatal">Sadržaj nije učitan. Povežite se na internet i otvorite stranu ponovo.</p>';
  throw e;
}
