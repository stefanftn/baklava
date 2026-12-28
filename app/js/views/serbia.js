// Serbia and Constantinople: a branch of fifteen events, the people and places in them, and Turkish words in Serbian.
import { db, byId, rel, esc } from '../store.js';
import { scene } from '../art/scenes.js';
import { svg, saz } from '../art/svg.js';
import { placeArt } from '../art/places.js';
import { personArt } from '../art/tiles.js';
import { icon } from '../icons.js';
import { canShow } from '../sections.js';
import { chip, tagHtml, talesHtml } from '../ui.js';
import { flipHtml } from '../flip.js';
import { leaveBy } from '../trail.js';
import { wordsHtml, startWords } from './serbia-words.js';

export const ready = true;

let root, listY = 0;
const list = () => db.serbia.timeline;
const when = (e) => e.yearLabel || `${e.year}.`;
// Boxes that grow from one stem: odd leaves on one side, even ones on the other. CSS turns the whole branch for wide screens.
const leaf = (i) => `<svg class="art leaf-art" viewBox="-60 -44 120 88" aria-hidden="true">${i % 2 ? saz(-2, 8, 0.72, -78, true) : saz(2, 8, 0.72, 78)}</svg>`;
const branch = () => `<nav class="branch" aria-label="Vremenska linija"><ol>${list().map((e, i) => `<li><a href="#/srbija/${e.id}" data-id="${e.id}" aria-label="${esc(`${when(e)} ${e.title}`)}">${leaf(i)}<span class="b-words"><b>${esc(when(e))}</b><span class="b-title">${esc(e.title)}</span><span class="b-short">${esc(e.short)}</span></span></a></li>`).join('')}</ol></nav>`;

const related = (e) => {
  const hits = [...(e.story ? [{ story: byId.presentations.get(e.story), slide: 0 }] : []),
    ...(e.people || []).filter((id) => byId.people.get(id)?.group === 'srbija').flatMap(rel.storiesOfPerson),
    ...(e.places || []).filter((id) => id !== 'topkapi').flatMap(rel.storiesOfPlace)].filter((h) => h.story);
  const seen = new Set();
  return hits.filter((h) => !seen.has(h.story.id) && seen.add(h.story.id)).slice(0, 2);
};
const links = (e) => {
  const a = [...((canShow.person() && e.people) || []).map((id) => byId.people.get(id)).filter(Boolean).map((p) => chip(`#/osoba/${p.id}`, 'person', p.name)),
    ...((canShow.place() && e.places) || []).map((id) => byId.places.get(id)).filter(Boolean).map((p) => chip(`#/mesto/${p.id}`, 'pin', p.name)),
    ...related(e).map((h) => chip(`#/prica/${h.story.id}/${h.slide + 1}`, 'book', h.story.title))];
  return a.length ? `<div class="chips">${a.join('')}</div>` : '';
};
const storyHtml = (e) => {
  const i = list().indexOf(e), prev = list()[i - 1], next = list()[i + 1];
  const step = (o, ico, word) => (o ? `<a class="srb-step ${ico}" href="#/srbija/${o.id}" aria-label="${word}: ${esc(o.title)}">${icon(ico)}<span><b>${esc(when(o))}</b> ${esc(o.short)}</span></a>` : '<span class="srb-step"></span>');
  return `<div class="srb-pic">${e.image ? flipHtml(scene(e.art), e.image) : scene(e.art)}</div>
    <div class="srb-text"><p class="srb-year">${esc(when(e))}</p><h2 tabindex="-1">${esc(e.title)}</h2>${tagHtml(e.tag)}<p>${esc(e.text)}</p>${talesHtml(e.tales)}${links(e)}</div>
    <div class="srb-steps">${step(prev, 'prev', 'Prethodno')}<a class="ib srb-close" href="#/srbija" aria-label="Sve godine" title="Sve godine">${icon('close')}</a>${step(next, 'next', 'Sledeće')}</div>`;
};

const linked = (ok, href, cls, inner) => (ok ? `<a class="${cls}" href="${href}">${inner}</a>` : `<div class="${cls}">${inner}</div>`);
const peopleHtml = () => `<section class="srb-people" aria-labelledby="srb-p"><h2 id="srb-p">Između dva dvora</h2><div class="arcade">${db.people.filter((p) => p.group === 'srbija').map((p) => linked(canShow.person(), `#/osoba/${p.id}`, 'niche', `${personArt(p.look)}<span>${esc(p.name)}</span>`)).join('')}</div></section>`;
const placesHtml = () => {
  const ids = [...new Set(list().flatMap((e) => e.places || []))];
  return `<section class="srb-places" aria-labelledby="srb-m"><h2 id="srb-m">Naši tragovi u gradu</h2><div class="skyline">${ids.map((id) => byId.places.get(id)).filter(Boolean).map((p) => linked(canShow.place(), `#/mesto/${p.id}`, 'trace', `${svg(placeArt(p.art), 0, 0).replace('viewBox="0 0 0 0"', 'viewBox="-64 -114 128 118"')}<span>${esc(p.name)}</span>`)).join('')}</div></section>`;
};

function show(id, focus) {
  const e = list().find((x) => x.id === id);
  const wrap = root.querySelector('.srb');
  const was = wrap.classList.contains('open');
  if (e && !was) listY = scrollY;
  wrap.classList.toggle('open', !!e);
  for (const a of wrap.querySelectorAll('.branch a')) a.toggleAttribute('aria-current', a.dataset.id === (e || list()[0]).id);
  const story = wrap.querySelector('.srb-story');
  story.innerHTML = storyHtml(e || list()[0]);
  leaveBy(story.querySelector('.srb-close'), (o) => o.direct);
  const narrow = matchMedia('(max-width: 899px)').matches;
  if (narrow) {
    if (e) scrollTo(0, 0); else if (was) scrollTo(0, listY);
  } else if (focus && e) story.scrollIntoView({ block: 'nearest' });
  if (!focus) return;
  if (e) story.querySelector('h2').focus({ preventScroll: true });
  else if (was && narrow) wrap.querySelector('.branch a.last')?.focus({ preventScroll: true });
  if (e) for (const a of wrap.querySelectorAll('.branch a')) a.classList.toggle('last', a.dataset.id === e.id);
}

export function render(el, [id], { same } = {}) {
  if (!same || !root?.querySelector('.srb')) {
    root = el;
    root.innerHTML = `<div class="srb"><header class="srb-head"><h1>Srbija i Carigrad</h1><p>Ko je sve od nas stizao u ovaj grad, i šta je iz njega ostalo kod nas.</p></header>
      ${branch()}<article class="srb-story" aria-label="Priča"></article>${peopleHtml()}${placesHtml()}${wordsHtml()}</div>`;
    startWords(root.querySelector('.srb-words'));
    show(id, false);
  } else show(id, true);
}
