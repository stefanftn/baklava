// One person: portrait in an arch, a story, the family, and everything on the site that touches this person.
import { db, byId, rel, esc, rich } from '../store.js';
import { canShow } from '../sections.js';
import { icon } from '../icons.js';
import { tile } from '../art/tiles.js';
import { P, R, G, saz, rosette } from '../art/svg.js';
import { tagHtml, talesHtml } from '../ui.js';
import { flipHtml } from '../flip.js';
import { swap } from '../trail.js';
import { bust, bustArt } from '../art/bust.js';
import { shortName, reignText, lifeText, isWoman, tied } from './people-text.js';

const get = (id) => byId.people.get(id);
const cover = (look) => `<svg class="art hero-art" viewBox="0 0 400 440" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${G(saz(0, 0, 1.2, 128, false, 'm'), 56, 44)}${G(saz(0, 0, 1.2, -128, true, 'm'), 344, 44)}${rosette(34, 168, 15, 8, 'w', 'm')}${rosette(366, 168, 15, 8, 'w', 'm')}` +
  `${P('M56 440V226C56 124 118 98 200 26 282 98 344 124 344 226V440Z', 't o')}${P('M70 440V230C70 138 126 112 200 46 274 112 330 138 330 230V440Z', `${look.bg || 'p'} o`)}${G(bust(look, false), 52, 78, 2.96)}${R(56, 424, 288, 16, 'k')}</svg>`;

// A parent may be a person with a card (id) or only a name.
const who = (x) => { const p = get(x); return p ? { name: p.name, p } : { name: x }; };
const link = ({ name, p }, note = '') => (p
  ? `<a class="kin" href="#/osoba/${p.id}">${bustArt(p.look)}<span>${note ? `<small>${note}</small>` : ''}${tied(esc(name))}</span></a>`
  : `<span class="kin plain"><span>${note ? `<small>${note}</small>` : ''}${esc(name)}</span></span>`);
const byAge = (a, b) => (a.no || 99) - (b.no || 99) || db.people.indexOf(a) - db.people.indexOf(b);

function family(p) {
  const out = [];
  if (p.father) out.push(link(who(p.father), 'Otac'));
  if (p.mother) out.push(link(who(p.mother), 'Majka'));
  for (const w of p.consorts || []) out.push(link(who(w), 'Žena'));
  for (const h of db.people.filter((o) => (o.consorts || []).includes(p.id))) out.push(link(who(h.id), 'Muž'));
  for (const s of db.people.filter((o) => o.id !== p.id && p.father && get(p.father) && o.father === p.father).sort(byAge)) out.push(link(who(s.id), isWoman(s) ? 'Sestra' : 'Brat'));
  for (const c of db.people.filter((o) => o.father === p.id || o.mother === p.id).sort(byAge)) out.push(link(who(c.id), isWoman(c) ? 'Ćerka' : 'Sin'));
  return out;
}
const kinIds = (p) => new Set([p.father, p.mother, ...(p.consorts || []), ...db.people.filter((o) => o.father === p.id || o.mother === p.id || (o.consorts || []).includes(p.id) || (p.father && o.father === p.father)).map((o) => o.id)]);

export function renderCard(root, id, { back, focus }) {
  const p = get(id);
  if (!p) { swap('#/loza'); return; }
  const kin = family(p), known = kinIds(p);
  const near = rel.peopleNear(id).filter((o) => !known.has(o.id));
  const places = rel.placesOf(id), stories = rel.storiesOfPerson(id), serbia = canShow.serbia() ? rel.serbiaOfPerson(id) : [];
  const sultans = db.people.filter((o) => o.no).sort((a, b) => a.no - b.no);
  const at = p.no ? sultans.indexOf(p) : -1, prev = sultans[at - 1], next = at >= 0 ? sultans[at + 1] : null;
  const inTree = p.no || p.group === 'dinastija' || sultans.some((s) => (s.consorts || []).includes(id));
  const life = lifeText(p);
  const placeRow = ({ place, type }) => { const t = `${icon('pin')}<span><strong>${esc(place.name)}</strong><span>${esc(type)}</span></span>`; return canShow.place() ? `<a class="row" href="#/mesto/${place.id}">${t}</a>` : `<span class="row">${t}</span>`; };
  root.innerHTML = `<article class="person">
    <div class="hero"><button type="button" class="ib back" aria-label="Nazad" title="Nazad">${icon('prev')}</button>${p.image ? flipHtml(cover(p.look), p.image) : cover(p.look)}</div>
    <div class="bio">
      <h1 tabindex="-1">${tied(esc(p.name))}</h1>
      ${p.native && p.native !== p.name ? `<p class="native">${esc(p.native)}</p>` : ''}
      <p class="role">${esc(p.role.charAt(0).toUpperCase() + p.role.slice(1))}</p>
      <dl>${p.reign ? `<div><dt>Vladavina</dt><dd>${reignText(p)}</dd></div>` : ''}${life ? `<div><dt>Život</dt><dd>${esc(life)}</dd></div>` : ''}</dl>
      ${tagHtml(p.tag)}
      <p class="tale">${rich(p.text)}</p>
      ${talesHtml(p.tales)}
      ${inTree || (places.length && canShow.place()) ? `<div class="actions">${inTree ? `<a class="btn" href="#/loza/${id}">${icon('crown')}<span>Pokaži u lozi</span></a>` : ''}${places.length && canShow.place() ? `<a class="btn quiet" href="#/mapa-osoba/${id}">${icon('map')}<span>Pokaži na mapi</span></a>` : ''}</div>` : ''}
      ${kin.length ? `<section><h2>Porodica</h2><div class="kins">${kin.join('')}</div></section>` : ''}
      ${near.length ? `<section><h2>Ukršteni putevi</h2><div class="kins">${near.map((o) => link({ name: shortName(o), p: o })).join('')}</div></section>` : ''}
      ${places.length ? `<section><h2>Mesta</h2><div class="rows">${places.map(placeRow).join('')}</div></section>` : ''}
      ${stories.length ? `<section><h2>Priče</h2><div class="rows">${stories.map(({ story, slide }) => `<a class="row story" href="#/prica/${story.id}/${slide + 1}">${tile(story.emblem, esc(story.short))}<span><strong>${esc(story.title)}</strong><span>${esc(story.slides[slide].title)}</span></span></a>`).join('')}</div></section>` : ''}
      ${serbia.length ? `<section><h2>Srbija i Carigrad</h2><div class="rows">${serbia.map((e) => `<a class="row" href="#/srbija${e.id ? `/${e.id}` : ''}">${icon('scroll')}<span><strong>${esc(e.title || '')}</strong><span>${esc(e.when || (e.year ? `${e.year}.` : ''))}</span></span></a>`).join('')}</div></section>` : ''}
      ${prev || next ? `<nav class="turns" aria-label="Sultani po redu">${prev ? `<a href="#/osoba/${prev.id}">${icon('prev')}<span><small>${prev.no}. sultan</small>${tied(esc(prev.name))}</span></a>` : '<span></span>'}${next ? `<a class="nx" href="#/osoba/${next.id}"><span><small>${next.no}. sultan</small>${tied(esc(next.name))}</span>${icon('next')}</a>` : ''}</nav>` : ''}
    </div></article>`;
  root.querySelector('.back').addEventListener('click', back);
  requestAnimationFrame(() => { scrollTo(0, 0); if (focus) root.querySelector('h1')?.focus({ preventScroll: true }); });
}
