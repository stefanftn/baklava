# Baklava: vodič za rad na projektu

Interaktivna prezentacija Istanbula koju jedna porodica pravi za sebe i gleda na telefonu, tabletu ili televizoru. Sajt je statičan i posle prvog otvaranja radi potpuno bez interneta. Nije turistički alat.

**Pročitaj ovaj fajl i `STATUS.md` pre izmena.** Ako promeniš strukturu, šemu ili postupak, ažuriraj i ovaj fajl u istom commitu. Na poruku „nastavi“ pročitaj `STATUS.md` i produži odatle.

- Sajt: https://stefanftn.github.io/baklava/ (grana `main`)
- Preview: https://stefanftn.github.io/baklava/preview/ (svaka nespojena grana)
- Sa korisnikom se razgovara na srpskom, latinicom.

## Način rada
- Ne postavljaj pitanja usput. Izaberi razumno rešenje, upiši ga u `DECISIONS.md` i nastavi.
- Ako nešto zapne, preskoči, upiši u `STATUS.md` pod „Otvoreno“ i radi ono što ne zavisi od toga. Ako CI padne, popravljaj najviše 3 puta.
- Mali koraci: commit i push posle svake zaokružene celine, `STATUS.md` uvek tačan.
- Bez „uskoro“ i praznih strana.

## Šta ne pravimo
GPS, navigacija, karte, rezervacije, prevoz, radno vreme, cene, hoteli, nalozi, server, linkovi ka spoljnim sajtovima. Ne predlaži ih.

## Commit i grane
- Autor i committer: `Claude <noreply@anthropic.com>`.
- Svaki commit, i merge commit, ima tačno jedan trailer kao poslednji red: `Co-Authored-By: Stefan <stefanilic3001@gmail.com>`. Bez linka na sesiju. Pre push-a proveri `git log -1 --format=full`.
- Poruke na engleskom: `type: summary` (`feat`, `fix`, `data`, `docs`, `test`, `ci`, `refactor`).
- `main` je stabilan i ide na pravi sajt. Sve ide na grane `feature/<ime>`, `fix/<ime>`, `data/<ime>`.
- Merge u `main` samo kada je CI zelen i preview proveren na širini telefona i računara. Lokalno `git merge --no-ff`, pa push; ne preko GitHub dugmeta ili API-ja.
- Bez force-push-a i bez brisanja podataka.

## Privatnost
Repo i sajt su javni. Rute se zovu po temi ili „Dan 1“, nikad po datumu. Ne upisuj datume puta, smeštaj, imena članova porodice ni porodične fotografije.

## Tehnika
- Čist HTML, CSS i JavaScript (ES moduli), bez frameworka i biblioteka u gotovom sajtu. Node samo za build, validaciju i testove.
- Nijedan zahtev ka drugom domenu; CSP `default-src 'self'`. Zato nema `style="..."` u HTML/SVG stringovima (koristi klase, SVG atribute ili `el.style.x`).
- Relativni putevi: sajt živi na `/baklava/` i `/baklava/preview/<grana>/`.
- Service worker: keš po opsegu (`baklava:<scope>`), fajlovi po hešu. Produkcioni worker ne dira `preview/`.
- Ceo sajt ispod 30 MB (build pada ako pređe).
- Kod, komentari i poruke skripti: engleski. Sadržaj i interfejs: srpski, latinica, bez dugih crta (– i —).

## Struktura
```
index.html, manifest.webmanifest, sw.js
app/js, app/css, app/fonts, app/icons     aplikacija
data/places.json, people.json, links.json mesta, ličnosti, veze (person, place, type)
data/presentations/<id>.json              prezentacije (slajdovi)
data/pins.json                            crvene tačke na mapi, samo natpis, bez kartice
data/routes/<id>.json                     rute; build ih sam pronalazi
data/serbia.json, rulers.json             Srbija i Carigrad, vladari za klizač
data/quiz/<tema>.json                     pitanja za kviz
data/phrases.json                         reči za put: srpski, turski, izgovor, napomena (ekran #/reci)
data/audio-requests.json                  koji snimak sa Commons-a ide uz koju reč
data/audio/<id>.json, audio/              GENERISANO u Actions (autor, licenca, mp3)
data/sources.json                         izvori (scripts/make-sources.mjs)
data/image-requests/<tema>.json           koje slike se traže sa Commons-a, opis i potpis
data/images/<id>.json, img/               GENERISANO u Actions (autor, licenca, webp)
app/js/sections.js                        spisak celina; celina se vidi na strani „Ostalo“ kad njen ekran ima ready = true
app/js/wall.js                            zid pločica za početnu (priče) i „Ostalo“ (celine)
app/js/flip.js                            crtež napred, prava slika pozadi; slika preko celog ekrana
app/js/sound.js                           pušta snimak; bez snimka turski glas uređaja, ako ga ima
app/js/trail.js                           odakle je čitalac došao: krstić i dugme gore levo vraćaju tamo
app/js/art/scenes/<tema>.js               crteži za slajdove
data/map.json                             GENERISANO: uprošćene obale iz OSM-a
scripts/                                  build, validate, add-route, fetch-data, static-server
tests/smoke.mjs                           Playwright test; tests/live.mjs proverava objavljen sajt
app/js/art/bust.js                        portreti; polje `look` u people.json bira kapu, bradu i predmet
tests/browser.mjs                         pokreće Chromium za sve testove; ako nema onog iz Playwright-a, uzima već instaliran
docs/DESIGN.md, docs/AUTHORING.md         dizajn sistem; kako se piše i crta sadržaj
```

Adrese: `#/`, `#/ostalo`, `#/prica/<id>/<slajd>`, `#/mapa`, `#/mesto/<id>`, `#/mapa-osoba/<id>`, `#/loza[/<id>]`, `#/osoba/<id>`, `#/srbija[/<id>]`, `#/rute`, `#/ruta/<id>[/<stanica>]`, `#/reci`, `#/kviz`, `#/o-sajtu`.

**Priče bez potvrde** ne brišu se i ne mešaju sa proverenim tekstom: idu u polje `tales`, u okvir sa oznakom „Legenda“ ili „Nepotvrđeno“ (vidi `docs/AUTHORING.md`).

## Podaci sa interneta
Okruženje za rad možda nema pristup Vikipediji, Commons-u i OSM-u. Izmeni fajl sa zahtevima (`data/image-requests/*.json`, `research/*.json`), push na granu, i workflow `Fetch data` upisuje rezultat na istu granu. Sirovi tekstovi za proveru činjenica stoje na grani `data/research`, koja se ne spaja u `main`.

## Provera
```bash
npm install
npm test          # validacija, build, test u browseru
npm run serve     # http://localhost:8080
```
Posle svake izmene ekrana slikaj ga na 390×844 i 1280×800 i pogledaj kritički.
