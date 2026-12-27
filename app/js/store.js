// Content, the relations between its parts, and what this device remembers.
export const db = {};
export const byId = { places: new Map(), people: new Map(), presentations: new Map(), routes: new Map(), sources: new Map() };
const uniq = (a) => [...new Set(a)];

export async function loadContent() {
  const res = await fetch('data/content.json');
  if (!res.ok) throw new Error(`content ${res.status}`);
  Object.assign(db, await res.json());
  for (const k of Object.keys(byId)) byId[k] = new Map((db[k] || []).map((o) => [o.id, o]));
}

// Links are written once as {person, place, type}; stories and routes name their places and people. All of it reads both ways.
export const rel = {
  placesOf: (person) => db.links.filter((l) => l.person === person).map((l) => ({ place: byId.places.get(l.place), type: l.type })).filter((x) => x.place),
  peopleOf: (place) => db.links.filter((l) => l.place === place).map((l) => ({ person: byId.people.get(l.person), type: l.type })).filter((x) => x.person),
  storiesOfPlace: (id) => mentions('places', id),
  storiesOfPerson: (id) => mentions('people', id),
  routesOfPlace: (id) => db.routes.filter((r) => r.stops.some((s) => s.place === id)),
  serbiaOfPlace: (id) => db.serbia.timeline.filter((e) => (e.places || []).includes(id)),
  serbiaOfPerson: (id) => db.serbia.timeline.filter((e) => (e.people || []).includes(id)),
  // people connected to a person through shared places, stories or an explicit "with"
  peopleNear: (id) => {
    const p = byId.people.get(id);
    return uniq([...(p.with || []), ...db.people.filter((o) => (o.with || []).includes(id)).map((o) => o.id)]).filter((x) => x !== id).map((x) => byId.people.get(x)).filter(Boolean);
  },
};
function mentions(kind, id) {
  return db.presentations.map((p) => ({ story: p, slide: p.slides.findIndex((s) => (s[kind] || []).includes(id)) })).filter((x) => x.slide >= 0);
}

const KEY = 'baklava:opened';
let opened;
try { opened = new Set(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { opened = new Set(); }
export const progress = {
  has: (id) => opened.has(id),
  count: () => (db.presentations || []).filter((p) => opened.has(p.id)).length,
  save() { try { localStorage.setItem(KEY, JSON.stringify([...opened])); } catch { /* private mode */ } },
  open(id) { if (opened.has(id)) return false; opened.add(id); progress.save(); return true; },
  toggle(id) { const on = !opened.delete(id); if (on) opened.add(id); progress.save(); return on; },
  reset() { opened.clear(); try { localStorage.removeItem(KEY); } catch { /* private mode */ } },
};
export const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// Text fields may hold *emphasis*.
export const rich = (s = '') => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
export const plural = (n, one, few, many) => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many; };
