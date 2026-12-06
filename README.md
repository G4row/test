# WSK Toolbox

Jedna prijava, jedan master Excel, pet modula. Moduli su originalne aplikacije, svaka u svojoj mapi,
a toolbox ih samo povezuje. Statična stranica: radi na GitHub Pagesu, bez servera i bez interneta nakon prvog otvaranja.

## Postavljanje (repo `test`)

1. Na GitHubu napravi repo **test** (Public).
2. **Add file → Upload files** → prenesi sve datoteke i mape iz zipa (ne sam zip). **Commit changes.**
3. **Settings → Pages**: *Deploy from a branch*, grana `main`, mapa `/ (root)` → **Save**.
4. Nakon minute-dvije: **https://g4row.github.io/test/**

## Kako je složeno

| Hub | Mapa | Original |
|---|---|---|
| WAREHOUSE ARCHITECTURE | `wsk/` | WSK (bez vlastite prijave) |
| TRAINING | `sector/` | WSK Sector check (štoperica, smjene od 16:00, analitika sa 6 kartica) |
| COMMUNICATION | `rep2/` | rep2 + barkod kad dodirneš lokaciju (D14-001-11 → D1400111) |
| COFFEESHOP FINDER | `g4r2o0w/` | g4r2o0w + ★ omiljeni coffeeshopovi s recenzijom |
| BUDGET | `budget/` | WSK Budžet |

Toolbox oko njih:

- `index.html` prijava (jednom, 8 jezika, ikona laptopa lijevo, ikona aplikacije desno), `hub.html` ikone modula.
- Jezik se bira **samo na prijavi**. Moduli ga preuzimaju; gdje ga original nema, otvara se na engleskom.
- `core/bridge.js` je prvi u svakom originalu: bez prijave vraća na prijavu, pušta matrix animaciju
  (Coffeeshop finder: globus i **[ +18 ]**), dodaje mali ◂ jezičak lijevo za povratak na module,
  skriva vlastiti jezik, korisnika i odjavu originala.
- `core/menu.js`: korisnik + ≡ u zaglavlju huba i svakog modula. Izbornik:
  **[SAVE EXCEL]** (sve iz svih modula u jedan master Excel), **[IMPORT EXCEL]** (Excel zamjenjuje podatke na uređaju),
  **[CLEAN CACHE]** (briše sve što je toolbox spremio na uređaju: ključeve `wskt…`, baze `wsk_toolbox` i `wskt_wsk`,
  offline cache — samostalne verzije na /wsk, /rep2, /g4r2o0w ostaju netaknute) i **Odjava**.
  Training ima i stavku *Target, vrijeme i Excel log* (početni ekran Sector checka).
- `core/apps.js` predaje master Excel originalima pri prijavi, a sve što original spremi vraća u Excel.
- Svaki original ima vlastite ključeve pohrane (`wskt_…`), pa se ne miješa sa samostalnim verzijama na
  g4row.github.io/wsk, /rep2 i /g4r2o0w.

## Master Excel

| Listovi | Tko ih koristi |
|---|---|
| Settings, Clients, Racks, MasterData, Stock, Inbound, Orders, Outbound | WSK — isti nazivi i **isti redoslijed stupaca** kao WSK master |
| Tasks (Origin SECTOR / COMMS / LOG), TaskLog, Notes | Sector check i rep2 |
| Favorites, Reviews, Places | g4r2o0w |
| AppData | Budget i ostalo bez vlastitog lista (tekst, ne mijenjati ručno) |
| LocationFormat, Zones | barkod lokacija u rep2 |
| Users | svi |

- Pravi Excel s podacima tvrtke **nikad** ne stavljaj u repo. U repou je samo demo predložak.
- **Reset** u Sector checku briše i njegove retke u master Excelu (kao i prije: briše sve unose).
- Training: `ShiftDay` = datum smjene (smjena od 16:00 nosi svoj datum i poslije ponoći), `Start`/`End` s
  sekundama. Target i vrijeme su u Settings: `TrainingTarget` (125), `TrainingHours` (7).

## Kad nešto promijeniš

- U `sw.js` povećaj `VERSION`, inače mobiteli zadrže staru verziju.
- Novi stupac ili list: `core/schema.js`, pa `python3 tools/build_template.py`.

## Sljedeće

Laptop server doma (server.py + SQLite, sinkronizacija s mobitelom) · vlastita baza na hostingu (iste tablice iz `_Schema`).
