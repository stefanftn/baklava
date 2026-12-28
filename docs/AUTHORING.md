# Kako se piše i crta sadržaj

Za svakoga ko dodaje priču, mesto, ličnost ili pitanje. Pravila izgleda su u `DESIGN.md`.

## Glas
- Srpski, latinica, ekavica. Rečenice kratke, da se čitaju naglas. Jedna misao po slajdu, jedan konkretan detalj koji se pamti (broj, predmet, tuđa rečenica).
- Razumljivo detetu od osam godina, zanimljivo odraslima. Bez „zanimljivo je da“, „pravi biser“, „bogata istorija“ i uopštenih zaključaka na kraju.
- Naslov slajda kaže nešto („Vreća zlata“), nije ime odeljka („Istorija“).
- Turska imena u srpskom obliku, pisana kako se čitaju. Koristi oblike iz `data/places.json` i `data/people.json`.
- Godine kao broj sa tačkom gde treba: „Godine 1453. pada grad.“ Stare godine: „pre nove ere“.
- Zabranjeno: duge crte (– —), ćirilica, linkovi, emoji, „uskoro“, cene, radno vreme, prevoz, saveti za obilazak.

## Istina
- Svaka tvrdnja mora da stoji u izvoru koji je naveden u `sources`. Izvori su tekstovi na grani `data/research` (`research/wiki/*.txt`). Ne pišemo po sećanju: ako ne nađeš potvrdu, izbaci ili preformuliši.
- Id izvora je u `data/sources.json` (pravi ga `scripts/make-sources.mjs`).
- Legenda, predanje ili spor dobija `"tag": "Legenda"`, `"Predanje"` ili `"Istoričari se ne slažu"`, a i tekst to kaže.
- Priča za koju nema potvrde u izvorima ne ide u glavni tekst, nego u okvir: `"tales": [{ "kind": "legenda" ili "nepotvrdjeno", "title": "...", "text": "..." }]`. Može da je ima ličnost, mesto, stavka u `serbia.json` i cela priča (tada stoji na završnom ekranu). Tekst sam kaže da se to samo priča („Priča se da...“), najviše 60 reči, izvor nije obavezan. Takva tvrdnja ne ulazi u kviz.
- Pišemo svojim rečima.

## Priča: `data/presentations/<id>.json`
Polja: `id, order, title, short` (najviše oko 10 slova, staje na pločicu)`, emblem, epoch, end, slides`. Od 8 do 12 slajdova, prvi je `cover`, najmanje dva su interaktivna.

| kind | polja |
|---|---|
| `cover` | `title, text` (crta se amblem priče) |
| bez `kind` | `title, text`, pa `art` ili `image` (`"fit": "contain"` kad slika ne sme da se seče: portreti, minijature, predmeti; `"fit": "left"` kad je lice uz levu ivicu) |
| `compare` | `before` i `after`: `{label, art ili image}`, obe slike istog kadra; klizač |
| `layers` | `art` sa delovima `data-part="0..n"`, `layers: [{label, text}]` |
| `guess` | `title` je pitanje, `art` ili `image`, `options` (3), `answer` (od 0), `reveal` |

Svaki slajd ima `sources`, a gde pominje mesto ili ličnost i `places`, `people` (id-jevi). To pravi veze u oba smera, pa ih upiši gde god imaju smisla. Najviše 60 reči po slajdu, naslov i tekst zajedno; cilj je 30 do 50.

## Crteži: `app/js/art/scenes/<id>.js`
Izvozi `{ 'id-scene': () => svgString }`, polje 400 x 400 (nebo je već obojeno; površine tla i mora vuci od -300 do 700, jer se na širokom ekranu vidi više). Delovi su u `app/js/art/kit.js` (primitive `P C E R G T`, figure, zgrade, konji, talasi...), zgrade sa mape kroz `placeArt(id)`.
- Boje samo kroz klase: `k` kobalt, `t` tirkiz, `r` paradajz (najviše jedan detalj po crtežu), `p` bledo, `w` belo, `m` srednje plavo, `l` svetli tirkiz; `o` kontura, `ln` linija, `s1` tanka, `s3` debela.
- Na slajdu `guess` crtež ne sme da oda odgovor: deo u `<g class="after-reveal">` pojavi se tek posle odgovora, a `before-reveal` tada nestane.
- Bez `style=`, prelaza i senki. Scena priča ono što piše u tekstu, a ne ukras.
- Id scene mora biti jedinstven na celom sajtu; počni ga temom.

## Slike: `data/image-requests/<id>.json`
Na slajdu, u celini o Srbiji i na kartici ličnosti slika je uvek poleđina našeg crteža: uz `"image"` obavezno stoji i `"art"` (ličnost već ima portret). Crteži napravljeni samo za to su u `scenes/uz-slike.js`. Donji desni ugao crteža (oko 200 x 64 px na telefonu) pokriva dugme, pa tu ne stavljaj natpise.
Slika se dodaje i na karticu mesta ili ličnosti: polje `"image"` u `places.json` ili `people.json`. Portrete naslikane mnogo kasnije u potpisu označi kao zamišljene.
`[{ "id": "kratko-ime", "file": "Tačno ime sa Commons-a.jpg", "alt": "opis za čitač", "caption": "Šta je na slici.", "crop": [x, y, w, h], "width": 1280, "q": 68 }]`; `crop` (delovi od 0 do 1), `width` i `q` su opcioni. Biramo sa listova na grani `data/research` (`research/commons/*.jpg` je pregled sa rednim brojevima, `.json` podaci istim redom). Akcija `Fetch data` preuzima slike i upisuje autora i licencu. Bez portreta živih privatnih osoba i bez fotografija na kojima su prepoznatljivi prolaznici u prvom planu.

## Kviz: `data/quiz/<id>.json`
`[{ "q": "Pitanje?", "options": ["a", "b", "c"], "answer": 0, "why": "Jedna rečenica.", "slide": 4, "level": 1, "sources": ["w-..."] }]`. Osam pitanja po priči, `level` 1 za decu, 2 za odrasle. Odgovor mora da se nalazi u priči. Pogrešni odgovori su verovatni, ne šašavi, i slične dužine kao tačan.

## Reči za put: `data/phrases.json`
`{ "id": "merhaba", "group": "Susret", "sr": "Zdravo", "tr": "Merhaba", "say": "merhaba", "note": "Kada se kaže.", "sources": ["wt-merhaba"] }`. `say` je izgovor po naški; ı, ö i ü ostaju, jer su objašnjeni na dnu ekrana. Značenje se proverava u Vikirečniku (`research/words.json` na grani `data/research`).
Snimak: `research/audio.json` traži snimke na Commons-u, izabrani ide u `data/audio-requests.json` kao `{ "id": "merhaba", "file": "Tačno ime.wav" }`, a `Fetch data` pravi mp3. Bira se govornik kome je turski maternji i, gde može, isti glas za ceo spisak.

## Provera
```bash
node scripts/validate.mjs
node scripts/build.mjs _site && node tests/shot.mjs _site test-results/x prica/<id>/2 prica/<id>/3
```
Pogledaj svaki slajd na telefonu i računaru pre nego što ga proglasiš gotovim.
