---
name: nova-ruta
description: Dodaje novu šetnju (rutu) na sajt Baklava. Koristi kad korisnik napiše „dodaj rutu: Galata, Karakoj, Sulejmanija“, „nova šetnja“, „Dan 2“ ili nabroji mesta koja želi redom na mapi.
---

# Nova ruta

Ulaz je spisak mesta, često neprecizan. Izlaz je ruta na sajtu, sa tekstovima, proverena i spojena u `main`. Ne postavljaj pitanja usput; odluke upiši u `DECISIONS.md` samo ako su važne.

1. **Grana.** `git fetch origin main && git switch -c data/ruta-<id> origin/main`. Id i naslov su po temi („Galata i okolina“) ili „Dan 1“. Nikad datum, hotel ni ime člana porodice, ni u tekstu ni u poruci commita.
2. **Nađi mesta.** `node scripts/add-route.mjs <id> "<Naslov>" <mesto1> <mesto2> ...`. Za nepoznato mesto skripta ispiše najsličnije id-jeve i ne napravi ništa. Pravopisna razlika: uzmi ponuđeno mesto. Zaista novo mesto: korak 3.
3. **Dodaj mesto koje nedostaje.** Pravila su u `docs/AUTHORING.md`.
   - Izvor: dodaj članke u `research/articles.json` na grani `data/research`, push, sačekaj akciju `Fetch data`, pročitaj tekst, pa `node scripts/make-sources.mjs <putanja do research/wiki>` na svojoj grani.
   - `data/places.json`: `id, name, native, art, lon, lat, built, tier` (1 uvek vidljivo, 3 tek kad se uveliča)`, sub, text` (najviše 60 reči)`, phases, sources`.
   - Crtež u `app/js/art/places.js` (`PLACE_ART`, okvir x od -60 do 60, osnova na y 0, visina oko 100). Prepoznatljiva silueta, najviše jedan crveni detalj.
   - Veze sa ličnostima u `data/links.json`; ako se mesto pominje u nekoj priči, dodaj ga u `places` tog slajda.
4. **Tekstovi rute** u `data/routes/<id>.json`: `intro` (jedna rečenica), za svaku stanicu `why` (zašto smo baš tu, jedna ili dve kratke rečenice koje se čitaju naglas), `note_before` samo ako ima šta da kaže („Preko mosta Galata.“), `presentation` je priča koju vredi pogledati pre dolaska. Bez vremena, kilometara, prevoza, cena i uputstava za skretanje.
5. **Linija.** Ako seče preko vode ili zgrada, dodaj `via`: tačke `[lon, lat]` kroz koje prolazi pre te stanice. Preko Zlatnog roga ide mostom: `[28.9722, 41.0178], [28.9745, 41.0222]`.
6. **Provera.** `npm test`, zatim `node scripts/build.mjs _site && SIZES=phone,desktop node tests/shot.mjs _site test-results/ruta rute ruta/<id> ruta/<id>/1 ruta/<id>/2 ...` i pogledaj svaku sliku: red stanica, linija, kartica, prelomi teksta.
7. **Objava.** Commit po pravilima iz `CLAUDE.md` (autor Claude, jedan trailer), push, sačekaj zelen CI, pogledaj rezultat provere preview-a u poslu `verify`, `git merge --no-ff` u `main`, push, ažuriraj `STATUS.md`. Javi korisniku kratko na srpskom koje su stanice i šta je novo dodato.
