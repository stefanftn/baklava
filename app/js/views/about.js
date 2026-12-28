// About: what this is, whether it works offline, and where everything comes from. All of it is read from the content.
import { db, byId, progress, esc } from '../store.js';
import { icon } from '../icons.js';
import { onOffline, offlineHtml, download } from '../offline.js';

export const ready = true;

let off, root;

// Titles of Serbian articles may be in Cyrillic, some titles have long dashes; the site has neither.
const LJ = { љ: 'lj', њ: 'nj', џ: 'dž', Љ: 'Lj', Њ: 'Nj', Џ: 'Dž' };
const FROM = 'абвгдђежзијклмнопрстћуфхцчшАБВГДЂЕЖЗИЈКЛМНОПРСТЋУФХЦЧШ', TO = 'abvgdđežzijklmnoprstćufhcčšABVGDĐEŽZIJKLMNOPRSTĆUFHCČŠ';
const latin = (s) => s.replace(/[Ѐ-ӿ]/g, (c) => LJ[c] || TO[FROM.indexOf(c)] || c).replace(/\s*[–—]\s*/g, (d) => (d.length > 1 ? ', ' : '-'));

// Every source id mentioned anywhere inside a piece of content
function sourcesIn(o, found = new Set()) {
  if (Array.isArray(o)) o.forEach((x) => sourcesIn(x, found));
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) { if (k === 'sources') v.forEach((id) => found.add(id)); else sourcesIn(v, found); }
  return found;
}
const LANG = { en: 'na engleskom', sr: 'na srpskom', tr: 'na turskom', de: 'na nemačkom', fr: 'na francuskom' };
const sourceItem = (s) => `<li><b>${esc(latin(s.title))}</b> <span>${[`${({ Wikipedia: 'Vikipedija', Wiktionary: 'Vikirečnik', Wikivoyage: 'Vikiputovanje' }[s.site] || esc(s.site || ''))} ${LANG[s.lang] || esc(s.lang || '')}`.trim(), s.revision && `verzija ${s.revision}`, s.license && esc(s.license)].filter(Boolean).join(', ')}</span></li>`;
const fold = (title, count, inner) => `<details><summary>${icon('plus')}<span>${esc(title)}</span><small>${count}</small></summary>${inner}</details>`;
function sourceGroups() {
  const parts = [...db.presentations.map((p) => [p.title, p]), ['Mesta na mapi', db.places], ['Loza i ličnosti', [db.people, db.rulers]], ['Srbija i Carigrad', db.serbia], ['Šetnje', db.routes], ['Reči za put', [db.phrases, db.letters]], ['Kviz', db.quiz]];
  return parts.map(([title, part]) => {
    const list = [...sourcesIn(part)].map((id) => byId.sources.get(id)).filter(Boolean).sort((a, b) => a.title.localeCompare(b.title, 'sr-Latn'));
    return list.length ? fold(title, list.length, `<ul class="ab-list">${list.map(sourceItem).join('')}</ul>`) : '';
  }).join('');
}
function imagesHtml() {
  const list = Object.entries(db.images);
  if (!list.length) return '';
  return `<section><h2>Slike</h2><p>Fotografije, minijature i portreti su sa Vikimedijine ostave, pod slobodnim licencama ili bez autorskih prava. Neke su isečene da stanu na ekran.</p>
    ${fold('Sve slike i njihovi autori', list.length, `<ul class="ab-images">${list.map(([id, m]) => `<li><img src="img/${esc(id)}.webp" width="${m.w || 96}" height="${m.h || 96}" alt="" loading="lazy" decoding="async"><p>${esc(m.caption || m.alt || '')} <span class="credit">${[m.author, m.license].filter(Boolean).map(esc).join(', ')}</span>${m.file ? ` <span class="credit">${esc(m.file.replace(/\.\w+$/, '').replaceAll('_', ' '))}</span>` : ''}</p></li>`).join('')}</ul>`)}</section>`;
}

function voicesHtml() {
  const list = db.phrases.filter((p) => db.recordings[p.id]);
  if (!list.length) return '';
  return `<section><h2>Glasovi</h2><p>Turske reči izgovaraju ljudi kojima je turski maternji jezik. Snimke su poklonili Vikimedijinoj ostavi pod slobodnim licencama. Skratili smo im tišinu i ujednačili jačinu.</p>
    ${fold('Svi snimci i njihovi autori', list.length, `<ul class="ab-list">${list.map((p) => { const m = db.recordings[p.id]; return `<li><b lang="tr">${esc(p.tr)}</b> <span>${[m.author, m.license, m.file.replace(/\.\w+$/, '')].map(esc).join(', ')}</span></li>`; }).join('')}</ul>`)}</section>`;
}

function wall() {
  const n = progress.count(), box = root.querySelector('.ab-wall');
  box.innerHTML = n ? `<p>Možete da obrišete boju i krenete iz početka, na primer kada zid otkriva neko novi.</p>
      <button type="button" class="btn quiet" data-ask>${icon('again')}<span>Vrati zid na početak</span></button>
      <div class="ab-sure" hidden><p><b>Sve pločice će opet biti samo crtež. Priče ostaju.</b></p><button type="button" class="btn" data-reset>Vrati na početak</button><button type="button" class="btn quiet" data-keep>Ostavi kako jeste</button></div>`
    : '<p>Nijedna pločica još nije obojena. Oboji je priča koju otvorite ili dug dodir.</p>';
  if (!n) return;
  const ask = box.querySelector('[data-ask]'), sure = box.querySelector('.ab-sure');
  const toggle = (on) => { sure.hidden = !on; ask.hidden = on; (on ? sure.querySelector('[data-keep]') : ask).focus(); };
  ask.addEventListener('click', () => toggle(true));
  box.querySelector('[data-keep]').addEventListener('click', () => toggle(false));
  box.querySelector('[data-reset]').addEventListener('click', () => {
    progress.reset();
    wall();
    const p = box.querySelector('p');
    p.textContent = 'Zid je ponovo samo crtež.';
    p.tabIndex = -1; p.focus();
  });
}

export function render(el) {
  root = el;
  root.innerHTML = `<div class="ab">
    <h1>O sajtu</h1>
    <section class="ab-lead"><p>Ovo je porodična prezentacija Istanbula. Pravimo je za sebe, da je gledamo zajedno i čitamo naglas: na telefonu, tabletu ili televizoru.</p>
      <p>Zid pločica pamti dokle smo stigli. Svaka otvorena priča oboji svoju pločicu, i to samo na ovom uređaju. Ako pločicu zadržite pritisnutu, boja se doda ili skloni i bez otvaranja priče. Niko ne vidi šta gledate i ništa se nikome ne šalje.</p></section>
    <section><h2>Bez interneta</h2><p class="ab-offline" role="status"></p><p class="ab-more"></p></section>
    <section><h2>Kako znamo da je tačno</h2>
      <p>Sve činjenice su proverene u člancima navedenim niže, a napisane su našim rečima. Ono što nije sigurno ima crvenu oznaku:</p>
      <dl><dt><span class="tag">Legenda</span></dt><dd>Priča koja se prepričava vekovima. Lepa je, ali se verovatno nije desila tako.</dd>
        <dt><span class="tag">Predanje</span></dt><dd>Tako kažu stari izvori ili ljudi iz kraja. Potvrde nema.</dd>
        <dt><span class="tag">Nepotvrđeno</span></dt><dd>Lepa priča za koju u našim izvorima nismo našli potvrdu. Uvek stoji u svom okviru, odvojena od proverenog teksta.</dd>
        <dt><span class="tag">Istoričari se ne slažu</span></dt><dd>Naučnici imaju više odgovora i nijedan još nije pobedio.</dd></dl></section>
    <section class="ab-sources"><h2>Izvori</h2><p>Naslov članka, jezik, tačna verzija koju smo čitali i licenca.</p>${sourceGroups()}</section>
    ${imagesHtml()}
    ${voicesHtml()}
    <section><h2>Mapa, crteži i slova</h2>
      <p>Obale na mapi nacrtane su prema podacima: © OpenStreetMap contributors, licenca ODbL. Mapa je crtež: stari grad je namerno uvećan, pa ne služi za snalaženje na ulici.</p>
      <p>Pločice, zgrade, likovi i ikonice nacrtani su za ovaj sajt.</p>
      <p>Naslovi su pisani slovima Yeseva One, ostali tekst slovima Alegreya Sans. Autori su The Yeseva One Project Authors i The Alegreya Sans Project Authors. Oba pisma imaju licencu SIL Open Font License 1.1.</p></section>
    <section><h2>Zid od početka</h2><div class="ab-wall"></div></section>
  </div>`;
  wall();
  off?.();
  off = onOffline((s) => {
    const line = root.querySelector('.ab-offline');
    line.innerHTML = offlineHtml(s) || `${icon('offline')}<span>Ovaj pregledač ne može da sačuva sajt</span>`;
    line.querySelector('[data-retry]')?.addEventListener('click', download);
    const size = s.total ? `Ceo sajt zauzima ${(s.total / 1048576).toFixed(1).replace('.', ',')} MB.` : '';
    root.querySelector('.ab-more').textContent = !s.supported ? 'Sajt radi samo dok ima interneta. Probajte drugi pregledač ili izađite iz privatnog režima.'
      : s.ready ? `${size} Sve je na ovom uređaju, pa se sajt otvara i u avionu. Ako ga dodate na početni ekran telefona, uređaj ga neće obrisati kada dugo ne svratite.`
        : `${size} Preuzimanje ide samo od sebe dok je sajt otvoren, a posle prekida nastavlja tamo gde je stalo.`;
  });
}
export function leave() { off?.(); off = null; }
