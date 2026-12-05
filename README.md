# WSK Toolbox · faza 1 (core)

Jedna aplikacija za sve WSK module: prijava jednom, hub s modulima, master Excel kao baza.
Statična stranica: radi na GitHub Pagesu bez servera, i bez interneta nakon prvog otvaranja.

## Postavljanje (repo `test`)

1. Na GitHubu napravi repo **test** (Public).
2. **Add file → Upload files** → prenesi sve datoteke i mape iz ovog zipa (ne sam zip). **Commit changes.**
3. **Settings → Pages → Build and deployment**: *Deploy from a branch*, grana `main`, mapa `/ (root)` → **Save**.
4. Nakon minute-dvije: **https://g4row.github.io/test/**

Ime repoa nije bitno: sve putanje su relativne. Novo ime samo mijenja adresu; instaliranu aplikaciju tada treba instalirati ponovno.

## Što radi

- **Prijava jednom**: ime + master Excel (svoj, demo predložak ili bez datoteke). Sljedeći put ide ravno na module, do odjave.
- **Jezik** se bira samo na prijavi: HR, EN, NL, PL, PT, ET, ES, IT.
- **Ikona laptopa (gore lijevo)**: način rada. Sada radi *Offline · klijent*. *Laptop · doma* i *server* dolaze u fazi laptop servera.
- **Ikona aplikacije (gore desno, samo na prijavi)**: instalacija. Android/Chrome otvara pravi prozor, iPhone dobije uputu. Na iPhoneu prvo instaliraj, pa se tek onda prijavi (instalirana aplikacija ima svoju pohranu).
- **Hub**: 5 modula (u izradi, s brojem redaka iz Excela), panel *Podaci* (izvor, tablice, pohrana, upozorenje kad je list prevelik), *Spremi Excel*, *Učitaj Excel*, *Odjava*.
- **Odjava** briše podatke s uređaja, zato prvo nudi *Spremi i odjavi*.

## Excel = baza

- 1 list = 1 tablica, prvi stupac = ID, veze samo preko ID stupaca (vidi list `_Schema`, stupac *References*).
- Listovi se prepoznaju po imenu (i hrvatskim imenima, npr. *Lokacije*, *Zalihe*). Nepoznati listovi i stupci se čuvaju.
- Redovi bez ID-a dobiju ID pri uvozu. Novi ID-ovi imaju oblik `TSK-K7Q2-0001` (prefiks · uređaj · broj), pa se podaci s mobitela i laptopa kasnije spajaju bez sudara.
- Lokacije: `D14-001-11` = picking (HIGH broj), `D14-001-A1` = bulk (HIGH slovo). Barkod = bez crtica.
- Pravi Excel s podacima tvrtke **nikad** ne stavljaj u repo. U repou je samo demo predložak.

## Mape

```
index.html, hub.html        prijava i moduli
core/                       tema, jezici, shema, store (jedini ulaz za podatke), zajednički UI
app/                        logika stranica
lib/xlsx.full.min.js        SheetJS (čitanje i pisanje Excela)
fonts/                      JetBrains Mono + VT323 (OFL), bez vanjskih servera
templates/WSK_master.xlsx   master predložak (demo)
tools/build_template.py     gradi predložak iz core/schema.js
manifest.json, sw.js        instalacija i offline rad
```

## Kad nešto promijeniš

- U `sw.js` povećaj `VERSION` (npr. `wsk-toolbox-2`), inače mobiteli zadrže staru verziju.
- Novi stupac ili list: dodaj ga u `core/schema.js`, pa `python3 tools/build_template.py`.

## Faze

1 core · 2 Warehouse architecture · 3 barkod u Communication · 4 Training · 5 Communication (demo) ·
6 laptop server (doma, SQLite) · 7 Coffeeshop finder · 8 Budget · 9 vlastita baza na hostingu
