# Handover – Interaktivna karta Adventa u Zagrebu 2026

Stanje: 1. 12. 2026. Autor prve verzije je Claude (Cowork), a nastavak je predviđen u Claude Codeu i objava na web.

## 1. Što je ovo

Ovo je interaktivna karta Adventa u Zagrebu 2026. (28. 11. 2026. – 7. 1. 2027.) u jednoj samostalnoj HTML datoteci, bez build koraka i bez ovisnosti. Izvana se učitava samo Google Font (Young Serif i Figtree).

- Trenutna verzija na claude.ai (privatna): https://claude.ai/artifact/7yumEzpgWVZEVDia1GwCLw
- Datoteka: `index.html` (oko 550 redaka; HTML, CSS i JS su u istoj datoteci)

### Funkcionalnosti

- **2.5D ilustrirana karta centra u SVG-u.** Pogled je nagnut, a znamenitosti su nacrtane rukom: katedrala, sv. Marko, Lotrščak s uspinjačom, ban Jelačić i adventski vijenac, Neboder, paviljon na Zrinjevcu, Umjetnički paviljon, Ledeni park, Glavni kolodvor, HNK i Državni arhiv. Uz to su adventske kućice, borovi, drvoredi s lampicama, blokovi Donjeg grada i kuće Gornjeg grada.
- **Navigacija po karti:** pomicanje mišem, kotačić, pinch na mobitelu i gumbi + / − / reset.
- **44 lokacije** u 5 kategorija (gastro, svjetla, koncerti i kultura, djeca, klizanje) s filtrima i pretragom. Pretraga traži i po jelima iz cjenika.
- **„Što je na dan…“:** odabereš datum i vidiš aktivne lokacije te satnicu događanja tog dana.
- **Panel s detaljima:** opis, radno vrijeme, trajanje, popis termina i cjenik gdje postoji.
- **Gastro sekcija:** pregled tipičnih cijena i puni cjenici za Europski trg, Fuliranje i Baš Naš.
- **Ugođaj:** snijeg koji pada (canvas), girlanda lampica, odbrojavanje do Božića i adventski vijenac koji pali svijeće po adventskim nedjeljama. Animacije se isključuju kad je u sustavu uključeno `prefers-reduced-motion`.

## 2. Struktura koda (`index.html`)

| Redci (približno) | Što |
|---|---|
| 1–170 | `<head>`, CSS (tamna borova paleta: `--bg #0c231c`, `--gold #ffc65c`, `--red #e0465a`) i HTML kostur |
| 176 | `CATS` – kategorije i njihove boje |
| 183–237 | **Podaci: `L`** – sve lokacije |
| 238–250 | `OUT` – lokacije izvan karte (lista ispod karte) |
| 253–254 | Projekcija: `P(lat, lon)` → SVG koordinate (1 jedinica = 1 m, y je stisnut faktorom `SQ = 0.62` za nagnuti pogled) |
| 257–291 | Geometrija: `ST` (ulice), `PARKS`, `GRADEC`, `KAPTOL` – **ručno procijenjene koordinate** |
| 306–437 | **3D scena:** `box()` (kutija s prednjom stranom i krovom), `house()`, `tree()`, `xtree()` (bor), `hut()` (adventska kućica), klasteri kućica `cluster(id, …)` i znamenitosti `lm(...)`. Sve se slaže u `S` i sortira po y radi ispravnog preklapanja |
| 439–497 | Stanje i UI: `evOn()`, `visible()`, `render()` (markeri i lista), `show()` (detalji), `menu()` (cjenik) |
| 498–530 | Pan/zoom preko `viewBox` i skaliranje natpisa |
| kraj | Girlanda, odbrojavanje i snijeg |

### Model podataka lokacije (`L`)

```js
{
  id: 'zrinjevac',            // stabilni ključ; koriste ga i klasteri kućica (data-id)
  n: 'Advent na Zrinjevcu',   // naziv
  c: 'gastro',                // gastro | svjetlo | glazba | djeca | klizanje
  la: 45.8101, lo: 15.9780,   // približna pozicija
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
7. **Jedan veliki inline JS blok** – za daljnji razvoj treba ga razdvojiti (vidi plan).

## 5. Preporučeni plan u Claude Codeu

**Korak 1 – struktura projekta (bez promjene izgleda)**
- Rastaviti na `index.html`, `style.css`, `app.js`, `data/locations.json`, `data/outside.json` i `data/menus.json`.
- Dodati jednostavan lokalni server (`npx serve`) i provjeru konzole (bez grešaka) kroz Playwright.

**Korak 2 – prava karta (preporuka)**
- Prijeći na **MapLibre GL JS** s besplatnom podlogom **OpenFreeMap** (bez API ključa) ili MapTiler. Uključiti `fill-extrusion` za prave 3D zgrade iz OSM-a, nagib oko 50°, tamni stil u boji palete.
- Postojeće ilustracije (katedrala, kućice, bor, vijenac…) pretvoriti u SVG sličice i postaviti ih kao markere ili simbole na točne koordinate.
- Koordinate lokacija preuzeti ili provjeriti iz Google Maps poveznica na službenoj stranici, odnosno iz OSM-a.

**Korak 3 – sadržaj**
- Dopuniti cjenike koji nedostaju čim se pojave u medijima.
- Dodati EN verziju (struktura podataka podržava dodavanje polja `n_en`, `w_en`).
- Opcionalno: preporučena šetnja (ruta), filter „otvoreno sada“, dijeljenje odabrane lokacije preko `#hash`.

**Korak 4 – objava**
- Najbrže je Netlify Drop (povući mapu na https://app.netlify.com/drop). Alternative su GitHub Pages i Cloudflare Pages (statično, besplatno).
- Dodati `og:image` (screenshot karte), favicon i meta opis.

## 6. Prompt za početak u Claude Codeu

> U ovoj mapi je `index.html` (interaktivna karta Adventa u Zagrebu) i `HANDOVER.md`. Pročitaj handover. Prvo rastavi projekt prema Koraku 1 bez promjene izgleda i ponašanja, pokreni lokalni server i Playwrightom provjeri da nema grešaka u konzoli. Zatim mi predloži plan za Korak 2 (MapLibre + OpenFreeMap s 3D zgradama) prije nego što ga kreneš raditi.

## 7. Provjera nakon svake promjene

- Konzola bez grešaka; karta se učitava i na 390 px širine (mobitel).
- Datum 28. 11. 2026. prikazuje otvorenje (16:30 svijeća, 18:30 Ledeni park, 19:45 lampice).
- Klik na kućicu na Europskom trgu otvara panel s cjenikom.
- Pretraga „fritule“ vraća lokacije s cjenikom.
- Uz `prefers-reduced-motion` nema snijega ni treptanja.
