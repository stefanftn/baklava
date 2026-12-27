import { loadContent } from './store.js';
import { icon } from './icons.js';
import { startOffline } from './offline.js';
import * as home from './views/home.js';
import * as story from './views/story.js';
import { SECTIONS } from './sections.js';

// First part of the hash -> view module { render(root, args), leave?() }, and the navigation item it belongs to
const VIEWS = { '': [home, 'home'], prica: [story, 'home'] };
const NAV = [['home', '#/', 'home', 'Početna']];
for (const s of SECTIONS) {
  if (!s.view.ready) continue;
  for (const r of s.routes) VIEWS[r] = [s.view, s.id];
  if (s.icon) NAV.push([s.id, s.href, s.icon, s.short]);
}

const app = document.getElementById('app');
app.innerHTML = `<nav id="nav" aria-label="Glavni meni"><b class="brand" aria-hidden="true">Istanbul</b>${NAV.map(([id, href, ico, label]) => `<a href="${href}" data-nav="${id}" aria-label="${label}" title="${label}">${icon(ico)}<span>${label}</span></a>`).join('')}</nav><main id="view" tabindex="-1"></main>`;
const root = document.getElementById('view');
let current = null;

function route() {
  const [name = '', ...args] = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/');
  const [view, nav] = VIEWS[name] || VIEWS[''];
  if (current && current !== view) current.leave?.();
  const same = current === view;
  current = view;
  document.body.dataset.view = name || 'home';
  for (const a of document.querySelectorAll('[data-nav]')) a.toggleAttribute('aria-current', a.dataset.nav === nav);
  view.render(root, args, { same, name });
  if (!same) { scrollTo(0, 0); root.scrollTop = 0; }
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
