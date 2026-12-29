# Odluke

Odluke donete bez pitanja, da rad ne stoji. Najnovije su na dnu.

1. **Crtice.** Interfejs i sadržaj ne koriste dugačke crte, kao ni ulichnjak.
2. **Fontovi.** Yeseva One i Alegreya Sans imaju sva slova (č, ć, š, ž, đ, ğ, ı, İ, ş, ç); provereno u samim fajlovima. Licenca OFL, u repou.
3. **Objava.** Na sajt ide najnoviji commit `main` grane koji je prošao CI, čak i ako je posle njega stigao neispravan. Spojene grane nemaju preview, jer su već na sajtu. Ništa se ne briše.
4. **Provera objavljenog sajta.** Okruženje u kom radi Claude ne može da otvori `github.io`, pa posle svake objave GitHub Actions u pravom browseru otvara sajt i sve preview grane na širini telefona i računara.
5. **Istraživanje.** Sirovi tekstovi Vikipedije (CC BY-SA) čuvaju se samo na grani `data/research`, koja se ne spaja. Tekstovi na sajtu su pisani svojim rečima.
6. **Mapa je crtež.** Obale su prave (OpenStreetMap), ali je Stari grad blago uvećan sočivom, kao na starim ilustrovanim mapama, da znamenitosti ne stoje jedna na drugoj. Zato mapa ne služi za merenje rastojanja.
7. **Klizač kroz vekove** daje više mesta vekovima u kojima se više dešava. Dugmad sa strane skaču na sledeću promenu u gradu. Zgrade menjaju izgled: Aja Sofija pre 1453. nema minarete.
8. **Izvori** su članci Vikipedije (engleski, srpski, turski) sa brojem revizije. Stoje kao tekst na strani „O sajtu“.
9. **Delovi po temama.** Svaka priča ima svoje crteže, zahteve za slike i pitanja u svojim fajlovima, a svaka slika svoj zapis o autoru i licenci (`data/images/<id>.json`). Tako se na više tema može raditi istovremeno.
10. **Celina se pojavljuje tek kad je gotova.** Dok ekran nema `ready = true`, nema ga ni u meniju, ni na zidu, ni u vezama, pa sajt nikad nema praznih strana.
11. **Rad u paraleli.** Na zahtev korisnika teme piše više agenata, svaki u svojim fajlovima. Zajednički stil, mapa, spajanje i završna provera su na jednom mestu.
12. **Priče bez potvrde.** Na želju korisnika ne izbacuju se. Stoje u polju `tales`, u isprekidanom crvenom okviru sa oznakom „Legenda“ ili „Nepotvrđeno“, uvek odvojene od proverenog teksta. Ne ulaze u kviz. Jedino one smeju da budu bez izvora.
13. **Navigacija.** Uspravno je traka dole. Vodoravno je traka gore, sa ikonicama desno, da pločice dobiju celu širinu i da ceo zid stane na ekran. Ako je ekran širi od zida, sa strane se nastavlja ornament. Zid ne ispisuje koliko je pločica obojeno (želja korisnika).
14. **Crtež napred, slika pozadi.** Na želju korisnika fotografije ne zamenjuju crteže. Kartica se okreće, a prava slika može da se otvori preko celog ekrana. Slajdovi koji su imali samo fotografiju dobili su svoj crtež. Na takvim slajdovima dodir okreće karticu, a lista se prevlačenjem ili strelicama.
15. **Poruka o radu bez interneta.** Kad je nova verzija cela na uređaju, iskoči kratka potvrda i nestane, jednom po verziji. Na početnoj red dole postoji samo dok preuzimanje traje ili ako nije uspelo. Stalno stanje piše na strani „O sajtu“.
16. **Boja pločice i ručno.** Dug dodir na pločicu priče doda ili skloni boju, bez otvaranja priče. Kad se priča ponovo otvori, pločica se opet oboji. Tamne pločice celina su uvek obojene.
17. **Povratak.** Krstić na mestu, priči, šetnji i događaju vraća tamo odakle je otvoren, na isto mesto na strani. Dok je čitalac u tuđoj celini, gore levo stoji dugme sa imenom one iz koje je došao. Iz menija i sa zida nema tog dugmeta: tamo krstić radi kao pre. Sve je u `app/js/trail.js`.
18. **Reči za put.** Pločice kao u celini o Srbiji: srpska reč napred, turska pozadi. Čuju se pravi snimci govornika sa Commons-a, sačuvani u repou, pa rade bez interneta. Gde snimka nema, čita turski glas uređaja, a ako ni njega nema, dugmeta za zvuk nema. Mašinski napravljen glas ne stavljamo u repo.
19. **Priča o hrani.** Jedna priča sa najzanimljivijim jelima, umesto zasebne priče za svako. Kafa, đevrek i janičarska baklava su već u priči o čaršiji, pa se ovde ne ponavljaju.
20. **Pet novih priča.** Korisnik je izabrao janičare, žene, hamam, Orijent ekspres i vodu za grad. Svaka ide na sajt čim je gotova, sa crtežima, a prave slike se dodaju kad ih preuzimanje donese. Na slajdu „pogodi“ crtež ne oda odgovor: rešenje se nacrta tek posle izbora.
21. **Nova verzija preuzima smenu.** Kad se instalira vrlo brzo, browser je ponekad ostavi da čeka, pa bi se videla tek pri sledećem otvaranju. Strana je zato posle jedne sekunde podseti porukom `take-over`.
22. **Meni sa tri stavke.** Predlog korisnika: Pločice (samo priče), Mapa, Ostalo (loza, Srbija, šetnje, reči, kviz, o sajtu). Isto važi na svim ekranima, a nove celine idu na „Ostalo“.
23. **Test bez interneta čeka da se aplikacija smiri.** Posle instalacije aplikacija sama ponovi preuzimanje, i do sekundu kasnije. Test je ponekad pre toga popravio server, pa je dugme „Preuzmi ostatak“ nestalo pre klika. Server sada ostaje pokvaren dok se ti pokušaji ne završe. Aplikacija nije menjana.
24. **Browser za testove.** Koristi se onaj koji traži Playwright. Ako nije preuzet, kao u okruženju u kom radi Claude, uzima se već instaliran Chromium (`tests/browser.mjs`).
25. **Čamlidža.** Džamija je na mapi od 2019, kada je otvorena. Izvor je engleski članak Vikipedije. Na uspravnom telefonu početni kadar mape je uži, pa se do nje dođe prevlačenjem udesno.
26. **Crvena tačka HOTEL.** Na izričitu želju korisnika na mapi stoji tačka sa tim natpisom. Pravilo o privatnosti ostaje: bez imena, adrese i drugih podataka. Tačka se vidi samo na mapi za „Danas“, ne može da se dodirne i nema je u šetnjama.
