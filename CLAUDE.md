# Advent u Zagrebu 2026 – upute za Claude

Neslužbena interaktivna karta Adventa u Zagrebu (statična stranica, bez builda). Objavljuje se na Vercelu automatski pri svakom pushu na `main`.
Detalji o stranici: `HANDOVER.md`. Postupak dnevnog ažuriranja: `AZURIRANJE.md`.

## Pravila

- **Commit i push na `main` tek nakon izričitog „da“ korisnika** (npr. „Da, commit i push“). Promjene prije toga pokaži: staro → novo, s izvorom.
- **Dnevno ažuriranje** pokreće se porukom „Napravi dnevno ažuriranje prema AZURIRANJE.md“. Slijedi `AZURIRANJE.md`, unosi samo ono što izvor jasno navodi (objavljeno nakon 1. 11. 2026.), ništa ne izmišljaj. Sezona završava 7. 1. 2027.
- **Karta nikad ne smije izgledati službeno:** ne piši da je službena, ne koristi logo Adventa u Zagrebu ni Turističke zajednice. Napomena „Neslužbena karta…“ u podnožju ostaje.
- **Glazba na iPhoneu namjerno poštuje prekidač za tihi način rada.** Ne dodavati zaobilaženje (tihi audio, `navigator.audioSession`) – korisnik je to odbio.
- Glazba je uključena prema zadanim postavkama i kreće na prvi dodir; korisnik je može ugasiti gumbom s orašarom (pamti se u `localStorage` pod `advent-glazba`).
- Stranica se na mobitelu nikad ne smije pomicati lijevo-desno; u stranu se pomiče samo karta unutar svog okvira. Kategorije se na mobitelu lome u redove.
- Bez novih generičkih kućica i blokova na karti – samo Advent i znamenitosti (korisnik ne želi „prljavu“ kartu).
- Komunikacija s korisnikom je na hrvatskom.

## Struktura

- `data.js` – lokacije `L`, kategorije `CATS`, događaji, cjenici `g`; jedino mjesto za dnevne izmjene podataka (uz tekstove u `index.html`).
- `app.js` – karta (SVG 2.5D), živi detalji (tramvaj, uspinjača, nažigač, Grički top, klizači, orašari), tabovi Karta / Program / Cijene, filteri, kartica lokacije.
- `wreath.js` – adventski vijenac u zaglavlju; `audio.js` – sintetizirane božićne melodije (javno dobro).
- Skripte se učitavaju redom: `data.js` → `app.js` → `wreath.js` → `audio.js` (klasične skripte, bez modula).

## Lokalno i provjera

- `python -m http.server 5173` u ovoj mapi, pa http://localhost:5173 (u Claude desktopu: launch konfiguracija `advent`).
- Nakon izmjena: `node --check data.js` i `node --check app.js`, pa provjera u pregledniku (računalo i mobitel, bez grešaka u konzoli).
- `?dan=2026-12-24` u adresi glumi drugi datum; `#program`, `#cijene` i `#<id lokacije>` otvaraju tab ili lokaciju.

## Povezano

Osijek je zasebna stranica s istim kodom: repozitorij `fspiranec/adventosijek` (lokalno mapa `AdventOsijek` pored ove). Promjene izgleda i funkcionalnosti radi na obje stranice, osim ako korisnik kaže drugačije.
