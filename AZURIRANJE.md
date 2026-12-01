# Dnevno ažuriranje podataka

Pokreće se ručno svako jutro porukom u Claude Codeu:

> Napravi dnevno ažuriranje prema AZURIRANJE.md

## Postupak

1. **Datum.** Ako je danas nakon 10. 1. 2027., sezona je gotova i ne mijenja se ništa.
2. **Provjeri izvore** (vijesti iz zadnja 2–3 dana, samo za sezonu 2026./27.):
   - **Službeni** (raspored, lokacije, radna vremena):
     - [adventzagreb.hr](https://www.adventzagreb.hr/hr/), [adventski kalendar](https://www.adventzagreb.hr/hr/adventski-kalendar), [službena karta PDF](https://www.adventzagreb.hr/documents/mape_adventa/2026.pdf)
     - [infozagreb.hr](https://www.infozagreb.hr) – Turistička zajednica Grada Zagreba
     - [zagreb.hr](https://www.zagreb.hr) – doček Nove godine, promet
   - **Mediji** (cijene s terena, gastro ponuda, vijesti): index.hr, tportal.hr, jutarnji.hr, vecernji.hr, 24sata.hr, zagreb.info, hellomagazin.hr, zena.net.hr, hypetv.hr, gspress.hr
   - **Vodiči kroz program** (za usporedbu): bengeri.com/advent-zagreb, slowliving.hr, zgportal.com, monitor.hr, after5.hr, karlobag.eu, vogueadria.com
   - **Ne koristiti kao izvor podataka** (stare ili krivo označene sezone, SEO agregatori): praznici.hr, croatiaatlas.com, bookiscout.com, pixidia.com, lika-express.hr, crolens.hr, wanderlog.com, timeout.com/croatia, foodtour.info. Strani portali (klix.ba, vsezamojdan.si) služe samo kao trag do hrvatskog originala.
   - **Pretrage:** „Advent Zagreb cijene“, „kuhano vino fritule cijena Zagreb“, „Advent na Zrinjevcu cijene“, „Ledeni park Tomislavac cijene“, „Advent Gornji grad cijene“, „Kvatrić advent Jinglingz“, „Fooling Around Esplanade“, „doček Nove godine Zagreb Trg bana Jelačića izvođači“, „Advent Zagreb otkazano“, „Advent Zagreb program“.
3. **Pravila:**
   - Unosi se samo ono što izvor jasno navodi i što je objavljeno nakon 1. 11. 2026. Ništa se ne izmišlja.
   - Kad se izvori ne slažu, prednost ima službeni izvor, a zatim najnoviji izvještaj s terena.
   - Prošlogodišnji izvođači dočeka (Idem, Luzeri, Elemental, Dubioza kolektiv) ne unose se za 2027. bez službene objave.
   - Najava (npr. „najviše 3,50 €“) unosi se kao „do 3,50 €“.
4. **Gdje se mijenja:**
   - `data.js`:
     - `g` – cjenici. Fale za: zrinjevac, tomislav, strossI, gradec, strossZ, kvatric, esplanade.
     - `e` – događaji.
     - `w` – radno vrijeme i opis.
     - Nove lokacije.
   - `index.html`:
     - pločice s cijenama,
     - popis „Korisno“,
     - popis „Izvori“ (dodaj svaki stvarno korišten izvor),
     - datum „Stanje D. M. GGGG.“
   - `HANDOVER.md`: odjeljak 4, kad se neka rupa popuni.
   - Ne dirati `app.js`, `wreath.js`, `audio.js` ni `style.css`.
5. **Provjera:**
   - `node --check data.js` i `node --check app.js`
   - Stranica se učitava bez grešaka u konzoli.
6. **Prikaz korisniku:**
   - Za svaku promjenu napiši što se mijenja (staro → novo) i poveznicu na izvor s datumom članka.
   - Commit i push na `main` tek nakon korisnikova „da“.
   - Ako nema ništa novo, napiši što je provjereno i ne mijenjaj ništa.

## Otvoreno (stanje 1. 12. 2026.)

- Gornji grad: kuhano vino uneseno kao „do 3,50 €“ (najava). Treba potvrditi s terena i dodati ostale cijene.
- Izvođači za doček na Trgu bana Jelačića još nisu objavljeni.
- Cjenici za Zrinjevac, Ledeni park (hrana), Kvatrić (organizator kaže „kao lani“, bez brojki) i Esplanade.
