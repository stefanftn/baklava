// The card of a place: what it is, how it changed, who and what it is connected with.
import { rel, esc, rich } from './store.js';
import { canShow } from './sections.js';
import { placeArt } from './art/places.js';
import { personArt } from './art/tiles.js';
import { chip, tagHtml, talesHtml, figureHtml } from './ui.js';

const list = (title, inner) => (inner ? `<section class="pc-part"><h3>${title}</h3>${inner}</section>` : '');
export const placePicture = (art) => `<svg class="art place-art" viewBox="-66 -112 132 122" aria-hidden="true">${placeArt(art)}</svg>`;

export function placeHtml(p, { year, routeId } = {}) {
  const people = rel.peopleOf(p.id), stories = rel.storiesOfPlace(p.id);
  const routes = rel.routesOfPlace(p.id).filter((r) => r.id !== routeId), serbia = canShow.serbia() ? rel.serbiaOfPlace(p.id) : [];
  const now = (p.phases || []).filter((f) => f.year <= (year ?? 9999)).at(-1);
  return `${tagHtml(p.tag)}<p class="pc-text">${rich(p.text)}</p>${p.image ? figureHtml(p.image) : ''}${talesHtml(p.tales)}
    ${list('Kroz vekove', p.phases?.length ? `<ol class="phases">${p.phases.map((f) => `<li class="${f === now ? 'now' : f.year > (year ?? 9999) ? 'later' : ''}"><b>${yearText(f.year)}</b><span>${esc(f.text)}</span></li>`).join('')}</ol>` : '')}
    ${list('Ko je ovde ostavio trag', canShow.person() && people.length ? `<ul class="who">${people.map(({ person, type }) => `<li><a href="#/osoba/${person.id}">${personArt(person.look)}<span><b>${esc(person.name)}</b> ${esc(type)}</span></a></li>`).join('')}</ul>` : '')}
    ${list('Priče', stories.length ? `<div class="chips">${stories.map(({ story, slide }) => chip(`#/prica/${story.id}/${slide + 1}`, 'book', story.title)).join('')}</div>` : '')}
    ${list('Srbija i Carigrad', serbia.length ? `<div class="chips">${serbia.map((e) => chip(`#/srbija/${e.id}`, 'scroll', e.title)).join('')}</div>` : '')}
    ${list('Šetnje', canShow.route() && routes.length ? `<div class="chips">${routes.map((r) => chip(`#/ruta/${r.id}/${r.stops.findIndex((s) => s.place === p.id) + 1}`, 'route', r.title)).join('')}</div>` : '')}`;
}
export const yearText = (y) => (y < 0 ? `${-y}. pre nove ere` : `${y}.`);
