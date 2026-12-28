// The sections of the site. A section appears in the menu, on the wall and in links once its view exports ready = true.
import * as map from './views/map.js';
import * as people from './views/people.js';
import * as serbia from './views/serbia.js';
import * as routes from './views/routes.js';
import * as quiz from './views/quiz.js';
import * as words from './views/words.js';
import * as about from './views/about.js';

export const SECTIONS = [
  { id: 'mapa', view: map, routes: ['mapa', 'mesto', 'mapa-osoba'], href: '#/mapa', emblem: 'mapa', icon: 'map', short: 'Mapa', title: 'Mapa Istanbula' },
  { id: 'loza', view: people, routes: ['loza', 'osoba'], href: '#/loza', emblem: 'loza', icon: 'crown', short: 'Loza', title: 'Loza i ličnosti' },
  { id: 'srbija', view: serbia, routes: ['srbija'], href: '#/srbija', emblem: 'srbija', icon: 'scroll', short: 'Srbija', title: 'Srbija i Carigrad' },
  { id: 'rute', view: routes, routes: ['rute', 'ruta'], href: '#/rute', emblem: 'rute', icon: 'route', short: 'Šetnje', title: 'Šetnje' },
  { id: 'reci', view: words, routes: ['reci'], href: '#/reci', emblem: 'reci', icon: 'talk', short: 'Reči', title: 'Reči za put' },
  { id: 'kviz', view: quiz, routes: ['kviz'], href: '#/kviz', emblem: 'kviz', icon: 'quiz', short: 'Kviz', title: 'Kviz' },
  { id: 'sajt', view: about, routes: ['o-sajtu'], href: '#/o-sajtu', emblem: 'sajt', short: 'O sajtu', title: 'O sajtu' },
];
const ready = (id) => SECTIONS.find((s) => s.id === id).view.ready;
export const canShow = { place: () => ready('mapa'), person: () => ready('loza'), route: () => ready('rute'), serbia: () => ready('srbija') };
