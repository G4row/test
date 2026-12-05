# WSK Toolbox

Jedna aplikacija za sve WSK module: prijava jednom, hub s modulima, master Excel kao baza.
Statična stranica: radi na GitHub Pagesu bez servera, i bez interneta nakon prvog otvaranja.

## Postavljanje (repo `test`)

1. Na GitHubu napravi repo **test** (Public).
2. **Add file → Upload files** → prenesi sve datoteke i mape iz ovog zipa (ne sam zip). **Commit changes.**
3. **Settings → Pages → Build and deployment**: *Deploy from a branch*, grana `main`, mapa `/ (root)` → **Save**.
4. Nakon minute-dvije: **https://g4row.github.io/test/**

Ime repoa nije bitno: sve putanje su relativne. Novo ime samo mijenja adresu; instaliranu aplikaciju tada treba instalirati ponovno.

## Što radi

- **Prijava jednom**: ime i master Excel (svoj, demo predložak ili bez datoteke). Jezik (8) se bira samo ovdje.
- **Ikona laptopa (gore lijevo)**: način rada. Sada radi *Offline · klijent*; laptop/server dolaze u fazi laptop servera.
- **Ikona aplikacije (gore desno, samo na prijavi)**: instalacija.
- **Hub**: samo ikone modula. Izbornik ≡: Podaci, Spremi Excel, Učitaj Excel, Odjava.
- Svaki modul se otvara matrix animacijom; Coffeeshop finder globusom i gumbom **[ +18 ]**.

| Modul | Što radi | Listovi |
|---|---|---|
| WAREHOUSE ARCHITECTURE | layout iz Excela, rack detalji, provjera i generator lokacija, inventar, barkod / QR / login barkodovi | LocationFormat, Zones, Racks, Locations, Layout, MasterData, Stock |
| TRAINING | Sector check (rack → štoperica → status), KPI po smjeni i za sve, rupe > 15 min, trošak rada po zadatku | Tasks, KPI, Shifts, Budget |
| COMMUNICATION | picker šalje lokaciju, reach prihvaća i završava, zvuk i obavijest između kartica, barkod + FIFO bulk paleta | Tasks, TaskLog, Notes |
| COFFEESHOP FINDER | 565 coffeeshopova, filteri, karta, ruta od stanice, recenzije (listić), rute između skladišta | Places, Reviews, Routes |
| BUDGET | mjesec, fiksni troškovi s „+”, zaostali troškovi, mjesta troška, unosi, projekti, rad po zadatku | CostCenters, Budget, Projects |

Demo na jednom mobitelu: Communication otvori u dvije kartice, jednu kao PICKER, drugu kao REACH.

## Excel = baza

- 1 list = 1 tablica, prvi stupac = ID, veze samo preko ID stupaca (vidi list `_Schema`, stupac *References*).
- Listovi se prepoznaju po imenu (i hrvatskim imenima, npr. *Lokacije*, *Zalihe*). Nepoznati listovi i stupci se čuvaju.
- Redovi bez ID-a dobiju ID pri uvozu. Novi ID-ovi imaju oblik `TSK-K7Q2-0001` (prefiks · uređaj · broj), pa se podaci s mobitela i laptopa kasnije spajaju bez sudara.
- Lokacije: `D14-001-11` = picking (HIGH broj), `D14-001-A1` = bulk (HIGH slovo). Barkod = bez crtica.
- Pravi Excel s podacima tvrtke **nikad** ne stavljaj u repo. U repou je samo demo predložak.

## Mape

```
index.html, hub.html        prijava i hub
warehouse.html … budget.html  moduli
core/                       tema, jezici, shema, store (jedini ulaz za podatke), zajednički UI
app/                        logika stranica
lib/xlsx.full.min.js        SheetJS (čitanje i pisanje Excela)
lib/qrcode.js               QR generator (MIT)
fonts/                      JetBrains Mono + VT323 (OFL), bez vanjskih servera
templates/WSK_master.xlsx   master predložak (demo)
tools/build_template.py     gradi predložak iz core/schema.js (+ tools/data/coffeeshops.js)
manifest.json, sw.js        instalacija i offline rad
```

## Kad nešto promijeniš

- U `sw.js` povećaj `VERSION` (npr. `wsk-toolbox-2`), inače mobiteli zadrže staru verziju.
- Novi stupac ili list: dodaj ga u `core/schema.js`, pa `python3 tools/build_template.py`.

## Sljedeće

Laptop server doma (server.py + SQLite, sinkronizacija s mobitelom) · zatim vlastita baza na hostingu (iste tablice iz `_Schema`).
