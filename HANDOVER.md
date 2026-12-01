# Handover – Interaktivna karta Adventa u Zagrebu 2026

Stanje: 1. 12. 2026. Prvu verziju napravio je Claude (Cowork), a nastavak je rađen u Claude Codeu (podjela na datoteke, UX, vijenac, glazba).

## 1. Što je ovo

Ovo je interaktivna karta Adventa u Zagrebu 2026. (28. 11. 2026. – 7. 1. 2027.). To je statična stranica bez build koraka i bez ovisnosti, a radi i dvoklikom na `index.html`. Izvana se učitava samo Google Font (Young Serif i Figtree).

- **Tri taba: Karta / Program / Cijene.** Na mobitelu je traka s tabovima na dnu ekrana, a na računalu su tabovi ispod naslova. Odabir dana (Danas / 3 dana / Vikend / Tjedan / Sve) zajednički je za Kartu i Program. Program pokazuje sve događaje po satima neovisno o filtrima karte; dodir na događaj otvara lokaciju na karti. „Korisno“, „Izvan karte“ i izvori su sklopljeni na dnu Programa. `#program` i `#cijene` u adresi otvaraju taj tab.
- GitHub: https://github.com/fspiranec/advent
- Objava: Vercel (statično, bez konfiguracije)
- Stara verzija u jednoj datoteci na claude.ai (privatna): https://claude.ai/artifact/7yumEzpgWVZEVDia1GwCLw

### Funkcionalnosti

- **2.5D ilustrirana karta centra u SVG-u.** Pogled je nagnut. Ručno su nacrtane znamenitosti (katedrala, sv. Marko, Lotrščak s uspinjačom, ban Jelačić i vijenac na Manduševcu, Neboder, paviljon na Zrinjevcu, Umjetnički paviljon, Ledeni park, Glavni kolodvor, HNK i Državni arhiv) te adventske kućice i borovi. Blokovi Donjeg grada su namjerno tiha pozadina: niski su, imaju snijeg na krovu i nemaju prozore. Generičkih kuća nema, kako bi se isticali samo Advent i znamenitosti. Uz ulice je ulična rasvjeta.
- **Živi detalji na karti (SMIL animacije u `app.js`, blok „živi detalji“):** Veseli božićni tramvaj s lampicama vozi krug Ilica – Jelačić – Praška – Glavni kolodvor – Draškovićeva – Jurišićeva. Uspinjača vozi gore-dolje. Nažigač na Gornjem gradu obilazi plinske lampe i pali ih jednu po jednu, a u „zoru“ se ugase. Grički top svakih 40 s ispali oblačić dima s Lotrščaka. Klizači kruže po Ledenom parku. Uz `prefers-reduced-motion` sve stoji na mjestu.
- **Orašari:** stražari uz bor na Jelačiću, na ulazu na Zrinjevac, na Europskom trgu i uz Ledeni park. Gumb za glazbu je orašar s trubom: dok glazba svira, puše u trubu i iz nje lete note.
- **Glazba je uključena prema zadanim postavkama.** Preglednici ne puštaju zvuk prije prve interakcije, pa glazba kreće na prvi dodir, klik ili tipku. Ako je korisnik ugasi, to se pamti (`localStorage` `advent-glazba`).
- **Navigacija po karti:** pomicanje mišem, kotačić, pinch na mobitelu i gumbi + / − / reset.
- **43 lokacije** u 5 kategorija s filtrima i pretragom. Pretraga traži i po jelima iz cjenika.
- **„Što je na dan…“:** datum i brzi odabir „Danas“, „3 dana“, „Vikend“ (subota–nedjelja), „Tjedan“ (do nedjelje) i „Sve“. Za raspon se satnica grupira po danima.
- **Panel s detaljima:** opis, termini, cjenik, gumb „Upute do lokacije“ (Google Maps, pješice) i „Podijeli“. Na mobitelu se otvara kao donja ploča preko karte. Svaka lokacija ima poveznicu `#id` (npr. `/#fuliranje`), a Esc zatvara panel.
- **Adventski vijenac u zaglavlju** sa zagrebačkim motivima: licitarska srca, šestinski kišobrani i vrpca u bojama krova sv. Marka. Svake adventske nedjelje (29. 11., 6., 13. i 20. 12.) upali se jedna crvena svijeća. Na Božić zasvijetle lampice i zvijezda na boru u sredini.
- **Božićna glazba (gumb „Glazba“):** devet pjesama nasumičnim redom (Jingle Bells, Deck the Halls, We Wish You a Merry Christmas, Tiha noć, Joy to the World, O Come All Ye Faithful, Hark! The Herald Angels Sing, Good King Wenceslas, O Tannenbaum), uz gumb ⏭ za sljedeću. Sve su skladbe javno dobro, a zvuk glazbene kutije i praporaca sintetizira se u pregledniku (Web Audio), pa nema audio datoteka ni licenci. Glazba svira tek na klik. Ako ju je korisnik ostavio upaljenu, kreće na prvi dodir stranice.
- **Ugođaj:** snijeg, girlanda i odbrojavanje do Božića. Uz `prefers-reduced-motion` nema animacija.
- **Pregled drugog dana:** `?dan=2026-12-25` u adresi glumi zadani datum (vijenac, odbrojavanje, „Danas“).

## 2. Struktura projekta

| Datoteka | Što |
|---|---|
| `index.html` | HTML kostur, meta podaci, redoslijed skripti |
| `style.css` | Sav CSS (paleta: `--bg #0c231c`, `--gold #ffc65c`, `--red #e0465a`). Mobilni prikaz je ispod 900 px |
| `data.js` | **Podaci:** `NOW` (danas ili `?dan=`), `ADVENT_SUNDAYS`, `CATS`, `L` (lokacije), `OUT` (izvan karte) i pomoćne `R`, `many`, `D`, `iso` |
| `app.js` | Karta: projekcija `P(lat, lon)`, geometrija (`ST`, `PARKS`, `GRADEC`, `KAPTOL`), 3D scena (`box()`, `bldgRow()`, `lamp()`, `hut()`, `xtree()`, `lm()`), stanje i UI (`render`/`renderMap`, `show`/`hide`), pan/zoom, girlanda, odbrojavanje i snijeg |
| `wreath.js` | Adventski vijenac u zaglavlju |
| `audio.js` | Sintetizirana božićna glazba |
| `favicon.svg` | Ikona |

Skripte su obične (bez modula), a podaci su u JS datoteci namjerno, a ne u JSON-u koji se učitava s `fetch`. Tako stranica radi i dvoklikom, bez servera.

### Model podataka lokacije (`L`)

```js
{
  id: 'zrinjevac',            // stabilni ključ; koriste ga kućice (data-id) i poveznica #zrinjevac
  n: 'Advent na Zrinjevcu',   // naziv
  c: 'gastro',                // gastro | svjetlo | glazba | djeca | klizanje
  la: 45.8101, lo: 15.9780,   // približna pozicija (koristi se i za "Upute do lokacije")
  w: 'opis + radno vrijeme',
  e: [                        // događaji
    ['2026-11-28','2027-01-07','', 'Kućice…', 1],  // raspon (5. element = 1) → "radi cijelo razdoblje"
    ['2026-11-28', 0, '19:45', 'Paljenje lampica'] // jednokratni termin
  ],
  wk: {5:['petkom','Adventski plesnjak']},          // opcionalno: tjedni ponavljajući (0 = nedjelja)
  g: [['Kuhano vino','4 €'], …]                     // opcionalno: cjenik
}
```

Pomoćne funkcije: `R(od, do, vrijeme, opis)` za raspon, `many(datumi, vrijeme, opis)` za više termina, `D('5.12,13.12')` za kratki zapis datuma (mjesec `1` znači siječanj 2027.).

## 3. Izvori podataka

| Što | Izvor |
|---|---|
| Lokacije, adrese, radna vremena, termini | **Službena karta Adventa 2026 (TZGZ):** https://www.adventzagreb.hr/documents/mape_adventa/2026.pdf i https://www.adventzagreb.hr/hr/ (kalendar: `/hr/adventski-kalendar`) |
| Cjenik Europski trg | Index, 30. 11. 2026. – https://www.index.hr/food/clanak/obisli-smo-advent-na-europskom-trgu-u-zagrebu-evo-velikog-pregleda-ponude-i-cijena/2862641.aspx |
| Cjenik Fuliranje | Index, 28. 11. 2026. – https://www.index.hr/food/clanak/provjerili-smo-cijene-na-fuliranju-burgeri-do-1350-eura-fritule-do-11/2862215.aspx |
| Ledeni park cijene, Zrinjevac i doček na Zrinjevcu | Bengeri, Karlobag.eu, službena stranica Ledenog parka |
| Opći vodiči | Slowliving.hr, ZGportal, Monitor.hr |

Izvori moraju ostati navedeni na stranici, jer su cijene preuzete iz medija, a lokacije sa službene karte TZGZ-a.

## 4. Poznata ograničenja i otvorena pitanja

1. **Podloga karte je shematska.** Ulice, parkovi i blokovi nacrtani su prema procijenjenim koordinatama (artifact okruženje nije dopuštalo vanjske kartografske podloge). Pozicije su orijentacijske, s odstupanjem od približno 20–80 m.
2. **Cjenici nedostaju** za Zrinjevac, Ledeni park, Gornji grad (Caffe de Matoš, ZbiGatsby, Gradec), Kvatrić i Fooling Around, jer u trenutku izrade nisu bili objavljeni.
3. **Veseli božićni tramvaj:** raspored polazaka iz službenog PDF-a nije pouzdano izvučen. Cijena od oko 5 € preuzeta je iz medija.
4. **Doček na Trgu bana Jelačića:** izvođači još nisu objavljeni.
5. **Neprovjereno sa službenim izvorom:** HAZU dekoracija i Mjesečev vrt (Park Bele IV.) dolaze iz medija, a u izvučenom tekstu službenog PDF-a ih nema. Treba provjeriti.
6. **Natpisi** se na manjem zoomu mogu preklapati. Postoji jednostavno izbjegavanje preklapanja, ali nije savršeno.
7. **Glazba je sintetizirana**, pa zvuči kao glazbena kutija, a ne kao snimka. Za pravu snimku treba izvor s jasnom licencom (npr. CC0 ili javno dobro) i provjera prije objave.
8. **Performanse karte:** scena ima oko 8.500 SVG elemenata. Na slabijim mobitelima pomicanje može biti manje glatko. Ako zatreba, statični dio se može rasterizirati ili prijeći na MapLibre (vidi plan).

## 5. Plan dalje

**Gotovo:** podjela na datoteke, UX za mobitel, vijenac, glazba i smirena 3D pozadina.

**Prava karta (opcionalno):**
- Prijeći na **MapLibre GL JS** s besplatnom podlogom **OpenFreeMap** (bez API ključa), `fill-extrusion` za 3D zgrade, nagib oko 50° i tamni stil u boji palete.
- Ilustracije (katedrala, kućice, bor…) postaviti kao SVG markere na točne koordinate.
- Raditi na zasebnoj grani i usporediti s postojećom ilustriranom kartom.

**Sadržaj:**
- Dopuniti cjenike koji nedostaju.
- Dodati EN verziju (polja `n_en`, `w_en`).
- Opcionalno: preporučena šetnja i filter „otvoreno sada“.

**Objava (Vercel):**
- U Vercelu: *Add New → Project → Import* repozitorij `fspiranec/advent`. Framework: *Other*, bez build naredbe, output je korijen. Svaki push na `main` automatski se objavljuje.
- Dodati `og:image` (screenshot karte, 1200×630) kad stranica bude javna.

## 6. Lokalni rad

```
python -m http.server 5173
```

Server nije nužan, jer i dvoklik na `index.html` radi. Playwright se ne koristi; provjera se radi ručno u pregledniku prema popisu ispod.

## 7. Provjera nakon svake promjene

- Konzola bez grešaka; karta se učitava i na 375 px širine (mobitel), a detalji se otvaraju kao donja ploča.
- Datum 28. 11. 2026. prikazuje otvorenje (16:30 svijeća, 18:30 Ledeni park, 19:45 lampice).
- Klik na kućicu na Europskom trgu otvara panel s cjenikom.
- Pretraga „fritule“ vraća lokacije s cjenikom.
- Uz `prefers-reduced-motion` nema snijega ni treptanja.
- `?dan=2026-12-14` → gore 3 svijeće; `?dan=2026-12-25` → lampice na boru.
- Gumb „Glazba“ svira i gasi se, a ispod se prikazuje naziv pjesme.
- `/#europski` otvara EU Advent s cjenikom.
