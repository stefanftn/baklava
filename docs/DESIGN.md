# Dizajn: Iznička pločica

Ko gleda: porodica, zajedno, na telefonu u ruci ili na televizoru sa kauča. Posao početne strane: da svi vide šta su već otkrili i požele da otvore sledeću pločicu.

## Ideja koju pamtimo
**Zid pločica.** Majstor u Izniku prvo crta tanku konturu, pa boji, pa gleđoše. Tako radi i naš zid: neotvorena priča je samo crtež na beloj glini, otvorena je obojena i sjajna. Uglovi susednih pločica se spajaju u pune rozete, pa zid postaje celina tek kada se popuni. Sve ostalo je mirno.

## Paleta
| Ime | Hex | Uloga |
|---|---|---|
| glazura | `#fbfdfc` | podloga, uvek |
| kobalt | `#17479e` | kontura, naslovi, aktivno stanje, pune površine |
| tirkiz | `#1b9aa0` | druga boja crteža; nikad za sitan tekst (3.4:1) |
| paradajz | `#c8321f` | samo ono što je važno: trenutna stanica, tačan odgovor na koji gledamo, oznaka legende, jedan detalj na crtežu |
| mastilo | `#12356f` | tekst (11:1 na glazuri) |
| bledi kobalt | `#dbe8f5` | nebo, more, mirne površine |

Pomoćni tonovi crteža: `#7fb0d8` (razblaženi kobalt), `#9ad4d2` (razblaženi tirkiz). Nema senki: pločica je ravna. Dubinu daju konture.

## Tipografija
- **Yeseva One**: naslovi, imena na pločicama, velike godine. Samo 400, nikad ispod 17 px, nikad u celom pasusu.
- **Alegreya Sans** 400, 700, kurziv: sve ostalo. Čita se naglas, pa je tekst krupan.
- Skala: tekst 19 px na telefonu, 22 px na računaru, 30 px na televizoru; naslov slajda 30 / 44 / 64. Najmanje 16 px svuda, i u potpisu slike.
- Red do 62 znaka. Sve poravnato levo. Centrirano je samo ono što je zaista simetrično: natpis na pločici i naslovna strana priče u luku.

## Mreža
Osnovna jedinica je pločica, kvadrat bez razmaka i bez zaobljenih uglova.

```
telefon 390            računar 1280
+-----------------+    +--------------------------------+
| Istanbul        |    | Istanbul       pločice mapa ost |
+-----+-----+-----+    +----+----+----+----+----+----+--+
|priča|priča|priča|    |pr. |pr. |pr. |pr. |pr. |pr. |
+-----+-----+-----+    +----+----+----+----+----+----+
|      ...        |    |pr. |pr. |pr. |pr. |pr. |pr. |
|                 |    +----+----+----+----+----+----+
+-navigacija------+    |pr. |pr. |pr. |pr. |pr. |pr. |
                       +----+----+----+----+----+----+

slajd, telefon         slajd, računar
+-----------------+    +------------------+-----------+
|     slika       |    |                  | Naslov    |
|                 |    |     slika        | tekst     |
| potpis          |    |                  | veze      |
+-----------------+    |                  |           |
| Naslov          |    | potpis           |           |
| tekst           |    +------------------+-----------+
| veze            |    | x   ◆◆◆◇◇◇◇◇          <   >  |
| x  ◆◆◆◇◇◇  < >  |    +------------------------------+
+-----------------+
```

## Motivi i njihov posao
- **Rozeta**: uglovi pločica. Spaja zid. Epoha Konstantinopolja.
- **Talas**: epoha Vizantiona, grčke kolonije; more na mapi.
- **Karanfil**: osmanska epoha.
- **Lala**: doba lala i pozno carstvo; Iznik.
- **List saz**: srpska celina i razdvajanje poglavlja.
- **Zvezda**: republika.
- **Šiljati luk**: ulaz. Naslovni slajd svake priče i kartice ličnosti stoje u luku.
- **Romb**: jedan slajd u nizu, jedna stanica rute.

Priče imaju pločice na beloj podlozi i stoje na početnoj. Celine imaju kobaltne pločice (beli crtež) i stoje na strani „Ostalo“. Meni ima samo tri stavke: Pločice, Mapa, Ostalo. Nova celina dobija pločicu na „Ostalo“, a ne novo mesto u meniju.

## Crteži
Kontura kobalt, ravne površine, najviše jedna crvena tačka po crtežu. Bez prelaza i senki. Zgrade se prepoznaju po silueti: kupola, broj minareta, kula.

## Ikonice
Jedna debljina linije, kvadratni završeci, crtane za ovaj sajt. Gde je značenje opšte poznato (dalje, nazad, zatvori) nema reči. U meniju ikonica stoji uz reč, osim na položenom telefonu. Svaka ikonica ima ime za čitač ekrana.

## Pokret
Samo kao odgovor na dodir: pločica se oboji kad se otvori, slajd klizi u smeru prsta, mapa se pomera do stanice. `prefers-reduced-motion` gasi sve.

## Izbegavamo
Krem podlogu sa serifom i terakotom, crnu podlogu, zaobljene kartice sa senkom, ljubičaste prelaze, emoji, sitne natpise velikim slovima iznad naslova, tačku kao razdelnik u nizu podataka, strelice na kraju reči, dugačke crte.

## Provera plana prema zadatku
- Prva verzija je imala naslovnu fotografiju Bosfora i ispod nje kartice celina. To je svaka turistička strana. Zamenjeno zidom koji se menja.
- Prva verzija je imala ornament u pozadini svake strane. Uklonjeno: ornament stoji samo gde nešto znači (zid, luk, epoha, celina).
- Rizik: crtež na beloj glini može da izgleda kao nešto isključeno. Zato je natpis uvek pun i čitak, a kontura kobaltna, ne siva.

## Kritika prve verzije (početna i tri slajda o Aja Sofiji)
1. Fasada džamije je bila cela crvena. Crvena je izgubila smisao; ostala je samo na potpornim stubovima.
2. Na računaru je tekst slajda bio sitan u velikom praznom polju. Povećan na 24 px, na televizoru na 34 px.
3. Celine su na računaru stajale u dve kolone desno i cepale zid. Sada su donji red, kao sokl od kobaltnih pločica.
4. Pandantifi na preseku su ličili na zavesu. Nacrtani su ponovo kao trouglovi između kruga i kvadrata.
5. Cifre su skakale ispod reda (starinske cifre). Uključene su ravne.

## Crtež napred, prava slika pozadi
- Prvo se vidi crtež, u bojama sajta. Fotografija je na poleđini (`app/js/flip.js`).
- Da se kartica okreće vidi se na tri načina: po dolasku se jednom kratko odškrine, u uglu je sličica fotografije sa natpisom „Prava slika“, a paradajz crvena ivica je izdvaja. Kad se okrene, isto dugme piše „Crtež“.
- Okreće se dodirom bilo gde na slici, dugmetom, strelicom gore ili dole i tasterom Enter. Slajdovi se i dalje listaju prevlačenjem i strelicama.
- Dugme u gornjem desnom uglu otvara sliku preko celog ekrana; dodir je uvećava, Escape ili X zatvara.
- Uz `prefers-reduced-motion` nema odškrinjavanja, a kartica se okrene odmah.

## Pre i posle
- Linija prati prst ili miša bilo gde na slici, ne samo na crvenoj ručki. Po dolasku se ručka jednom blago pomeri levo i desno.
- Na tim slajdovima prevlačenje pomera liniju, a slajd se menja strelicama.
