/* WSK Toolbox — WAREHOUSE ARCHITECTURE: layout, locations (format + generator), inventory, barcode / QR. */
(function () {
  'use strict';
  WSKi18n.list('w_layout w_locs w_inv w_code w_auto w_legend w_pos w_pallets w_tasks w_check w_check_ph w_format w_pattern w_bcpat w_zones w_gen w_gen_hint w_gen_btn w_gen_q w_gen_ok w_now w_inv_ph w_found w_more w_pal w_prod w_used w_block w_m_loc w_m_text w_m_login w_text_ph w_ascii w_user w_pass w_show w_hide w_open', {
    hr: ['Layout', 'Lokacije', 'Inventar', 'Barkod', 'Nema lista Layout: raspored je složen iz lista Racks.', 'rack · prolaz · zid · dock', 'Pozicije', 'Palete', 'Zadaci', 'Provjeri lokaciju', 'D14-001-11 ili D1400111', 'Format lokacija', 'Zapis', 'Barkod', 'Zone', 'Generator lokacija', 'Iz lista Racks: pozicije × razine × mjesta.', 'Generiraj Locations', 'List Locations dobiva {n} lokacija. Status i bilješke postojećih ostaju. Nastaviti?', 'Spremljeno lokacija: {n}.', 'Sada u Locations: {n}', 'Lokacija, proizvod ili paleta', 'Rezultata: {n}', 'Prikazano prvih {n}.', 'Palete', 'Proizvodi', 'Zauzete lokacije', 'Blokirano / rezervirano', 'Lokacija', 'Tekst', 'Login', 'Tekst ili broj', 'Barkod prima samo obične znakove — makni: {c}', 'Korisničko ime', 'Lozinka', 'Prikaži', 'Sakrij', 'Otvori'],
    en: ['Layout', 'Locations', 'Inventory', 'Barcode', 'No Layout sheet: the layout is built from the Racks sheet.', 'rack · aisle · wall · dock', 'Positions', 'Pallets', 'Tasks', 'Check a location', 'D14-001-11 or D1400111', 'Location format', 'Written as', 'Barcode', 'Zones', 'Location generator', 'From the Racks sheet: positions × levels × places.', 'Generate Locations', 'The Locations sheet gets {n} locations. Status and notes of existing ones stay. Continue?', 'Locations saved: {n}.', 'Now in Locations: {n}', 'Location, product or pallet', 'Results: {n}', 'Showing the first {n}.', 'Pallets', 'Products', 'Locations in use', 'Blocked / reserved', 'Location', 'Text', 'Login', 'Text or number', 'A barcode takes plain characters only — remove: {c}', 'Username', 'Password', 'Show', 'Hide', 'Open'],
    nl: ['Layout', 'Locaties', 'Voorraad', 'Barcode', 'Geen blad Layout: de indeling komt uit het blad Racks.', 'stelling · gang · muur · dock', 'Posities', 'Pallets', 'Taken', 'Locatie controleren', 'D14-001-11 of D1400111', 'Locatieformaat', 'Geschreven als', 'Barcode', 'Zones', 'Locatiegenerator', 'Uit het blad Racks: posities × niveaus × plaatsen.', 'Locations genereren', 'Het blad Locations krijgt {n} locaties. Status en notities van bestaande blijven. Doorgaan?', 'Locaties opgeslagen: {n}.', 'Nu in Locations: {n}', 'Locatie, product of pallet', 'Resultaten: {n}', 'De eerste {n} worden getoond.', 'Pallets', 'Producten', 'Bezette locaties', 'Geblokkeerd / gereserveerd', 'Locatie', 'Tekst', 'Login', 'Tekst of nummer', 'Een barcode neemt alleen gewone tekens — verwijder: {c}', 'Gebruikersnaam', 'Wachtwoord', 'Tonen', 'Verbergen', 'Openen'],
    pl: ['Układ', 'Lokalizacje', 'Zapasy', 'Kod', 'Brak arkusza Layout: układ powstaje z arkusza Racks.', 'regał · alejka · ściana · dok', 'Pozycje', 'Palety', 'Zadania', 'Sprawdź lokalizację', 'D14-001-11 lub D1400111', 'Format lokalizacji', 'Zapis', 'Kod kreskowy', 'Strefy', 'Generator lokalizacji', 'Z arkusza Racks: pozycje × poziomy × miejsca.', 'Generuj Locations', 'Arkusz Locations dostanie {n} lokalizacji. Status i notatki istniejących zostają. Kontynuować?', 'Zapisano lokalizacji: {n}.', 'Teraz w Locations: {n}', 'Lokalizacja, produkt lub paleta', 'Wyniki: {n}', 'Pokazano pierwsze {n}.', 'Palety', 'Produkty', 'Zajęte lokalizacje', 'Zablokowane / zarezerwowane', 'Lokalizacja', 'Tekst', 'Login', 'Tekst lub liczba', 'Kod przyjmuje tylko zwykłe znaki — usuń: {c}', 'Nazwa użytkownika', 'Hasło', 'Pokaż', 'Ukryj', 'Otwórz'],
    pt: ['Layout', 'Localizações', 'Inventário', 'Código', 'Sem folha Layout: o layout vem da folha Racks.', 'estante · corredor · parede · cais', 'Posições', 'Paletes', 'Tarefas', 'Verificar localização', 'D14-001-11 ou D1400111', 'Formato das localizações', 'Escrito como', 'Código de barras', 'Zonas', 'Gerador de localizações', 'Da folha Racks: posições × níveis × lugares.', 'Gerar Locations', 'A folha Locations fica com {n} localizações. Estado e notas das existentes mantêm-se. Continuar?', 'Localizações guardadas: {n}.', 'Agora em Locations: {n}', 'Localização, produto ou palete', 'Resultados: {n}', 'A mostrar os primeiros {n}.', 'Paletes', 'Produtos', 'Localizações ocupadas', 'Bloqueado / reservado', 'Localização', 'Texto', 'Login', 'Texto ou número', 'O código de barras só aceita caracteres simples — remova: {c}', 'Utilizador', 'Palavra-passe', 'Mostrar', 'Ocultar', 'Abrir'],
    et: ['Paigutus', 'Asukohad', 'Laoseis', 'Kood', 'Lehte Layout pole: paigutus tehakse lehest Racks.', 'riiul · vahekäik · sein · dokk', 'Positsioonid', 'Alused', 'Ülesanded', 'Kontrolli asukohta', 'D14-001-11 või D1400111', 'Asukoha vorming', 'Kirjutatakse', 'Vöötkood', 'Tsoonid', 'Asukohtade generaator', 'Lehest Racks: positsioonid × tasandid × kohad.', 'Genereeri Locations', 'Lehele Locations tuleb {n} asukohta. Olemasolevate olek ja märkmed jäävad. Jätkata?', 'Salvestatud asukohti: {n}.', 'Praegu Locations: {n}', 'Asukoht, toode või alus', 'Tulemusi: {n}', 'Näidatakse esimest {n}.', 'Alused', 'Tooted', 'Kasutusel asukohad', 'Blokeeritud / broneeritud', 'Asukoht', 'Tekst', 'Login', 'Tekst või number', 'Vöötkood võtab ainult tavalisi märke — eemalda: {c}', 'Kasutajanimi', 'Parool', 'Näita', 'Peida', 'Ava'],
    es: ['Layout', 'Ubicaciones', 'Inventario', 'Código', 'Sin hoja Layout: el plano sale de la hoja Racks.', 'estantería · pasillo · pared · muelle', 'Posiciones', 'Palés', 'Tareas', 'Comprobar ubicación', 'D14-001-11 o D1400111', 'Formato de ubicaciones', 'Se escribe', 'Código de barras', 'Zonas', 'Generador de ubicaciones', 'De la hoja Racks: posiciones × niveles × huecos.', 'Generar Locations', 'La hoja Locations tendrá {n} ubicaciones. El estado y las notas de las existentes se mantienen. ¿Continuar?', 'Ubicaciones guardadas: {n}.', 'Ahora en Locations: {n}', 'Ubicación, producto o palé', 'Resultados: {n}', 'Se muestran los primeros {n}.', 'Palés', 'Productos', 'Ubicaciones ocupadas', 'Bloqueado / reservado', 'Ubicación', 'Texto', 'Login', 'Texto o número', 'El código solo admite caracteres simples — quita: {c}', 'Usuario', 'Contraseña', 'Mostrar', 'Ocultar', 'Abrir'],
    it: ['Layout', 'Ubicazioni', 'Inventario', 'Codice', 'Nessun foglio Layout: la pianta viene dal foglio Racks.', 'scaffale · corsia · muro · baia', 'Posizioni', 'Pallet', 'Compiti', 'Controlla ubicazione', 'D14-001-11 o D1400111', 'Formato ubicazioni', 'Si scrive', 'Codice a barre', 'Zone', 'Generatore di ubicazioni', 'Dal foglio Racks: posizioni × livelli × posti.', 'Genera Locations', 'Il foglio Locations avrà {n} ubicazioni. Stato e note di quelle esistenti restano. Continuare?', 'Ubicazioni salvate: {n}.', 'Ora in Locations: {n}', 'Ubicazione, prodotto o pallet', 'Risultati: {n}', 'Mostrati i primi {n}.', 'Pallet', 'Prodotti', 'Ubicazioni occupate', 'Bloccato / riservato', 'Ubicazione', 'Testo', 'Login', 'Testo o numero', 'Il codice accetta solo caratteri semplici — togli: {c}', 'Nome utente', 'Password', 'Mostra', 'Nascondi', 'Apri']
  });

  var t = WSKi18n.t, esc = WSKShell.esc, M = WSKModule, $ = function (id) { return document.getElementById(id); };
  var m = M.init({ icon: 'warehouse', title: 'WAREHOUSE ARCHITECTURE' });
  var ui = { tab: sessionStorage.getItem('wsk_wh_tab') || 'layout', rack: null, q: '', mode: 'loc' };
  $('main').innerHTML = '<div id="tabs"></div><div id="view"></div>';
  var view = $('view');

  function render() {
    M.tabs($('tabs'), [['layout', t('w_layout')], ['locs', t('w_locs')], ['inv', t('w_inv')], ['code', t('w_code')]], ui.tab, function (k) {
      ui.tab = k; sessionStorage.setItem('wsk_wh_tab', k); render();
    });
    ({ layout: viewLayout, locs: viewLocs, inv: viewInv, code: viewCode })[ui.tab]();
  }
  view.addEventListener('click', function (e) {
    var l = e.target.closest('[data-loc]');
    if (l) WSKLocPop.open(l.dataset.loc);
  });
  function locBtn(code) { return '<button type="button" class="loc" data-loc="' + esc(code) + '">' + esc(code) + '</button>'; }

  /* ---------- layout ---------- */
  function viewLayout() {
    WSKStore.tables(['Layout', 'Racks', 'Locations', 'Stock', 'MasterData', 'Tasks']).then(function (tb) {
      var racks = {};
      tb.Racks.rows.forEach(function (r) { if (r.RackID) racks[String(r.RackID).toUpperCase()] = r; });
      var grid = tb.Layout.aoa && tb.Layout.aoa.length ? tb.Layout.aoa : null, auto = !grid;
      if (auto) {
        var ids = Object.keys(racks).sort(), per = 8;
        grid = [];
        for (var i = 0; i < ids.length; i += per) {
          var row = [];
          ids.slice(i, i + per).forEach(function (id, k) { if (k) row.push('.'); row.push(id); });
          grid.push(row, row, row.map(function () { return '.'; }));
        }
      }
      var rackOf = function (loc) { var p = WSKLoc.parse(loc); return p ? p.rack : null; };
      var pal = {}, locN = {};
      tb.Stock.rows.forEach(function (r) { var k = rackOf(r.LocationID); if (k) pal[k] = (pal[k] || 0) + 1; });
      tb.Locations.rows.forEach(function (r) { var k = r.RackID || rackOf(r.LocationID); if (k) locN[k] = (locN[k] || 0) + 1; });
      var maxPal = Math.max.apply(null, [1].concat(Object.keys(pal).map(function (k) { return pal[k]; })));
      var cols = Math.max.apply(null, grid.map(function (r) { return r.length; }));
      var cells = '';
      grid.forEach(function (row) {
        for (var c = 0; c < cols; c++) {
          var v = String(row[c] == null ? '' : row[c]).trim().toUpperCase();
          if (racks[v] || (v && /^[A-Z]\d{2}$/.test(v))) {
            var f = locN[v] ? (pal[v] || 0) / locN[v] : (pal[v] || 0) / maxPal;
            cells += '<button type="button" class="c rack' + (ui.rack === v ? ' sel' : '') + '" data-rack="' + esc(v) + '" style="--f:' + (0.12 + 0.6 * Math.min(1, f * 3)).toFixed(2) + '">' + esc(v) + '</button>';
          } else if (v === '#') cells += '<span class="c wall"></span>';
          else if (v === '' || v === '.') cells += '<span class="c aisle"></span>';
          else if (/DOCK/.test(v)) cells += '<span class="c dock">' + esc(v.slice(0, 4)) + '</span>';
          else cells += '<span class="c other">' + esc(v.slice(0, 4)) + '</span>';
        }
      });
      var html = (auto ? '<p class="small" style="margin-bottom:8px">' + esc(t('w_auto')) + '</p>' : '') +
        '<div class="lay-wrap"><div class="lay" style="grid-template-columns:repeat(' + cols + ',38px)">' + cells + '</div></div>' +
        '<p class="small" style="margin:6px 0 12px">' + esc(t('w_legend')) + '</p>';
      if (ui.rack) html += rackCard(ui.rack, racks[ui.rack], tb);
      view.innerHTML = html;
      view.querySelectorAll('[data-rack]').forEach(function (b) {
        b.onclick = function () { ui.rack = ui.rack === b.dataset.rack ? null : b.dataset.rack; viewLayout(); };
      });
    });
  }
  function rackCard(id, r, tb) {
    var inRack = function (loc) { var p = WSKLoc.parse(loc); return p && p.rack === id; };
    var locs = tb.Locations.rows.filter(function (x) { return (x.RackID || '') === id || inRack(x.LocationID); });
    var nb = locs.filter(function (x) { return WSKLoc.isBulk(WSKLoc.parse(x.LocationID)); }).length;
    var stock = tb.Stock.rows.filter(function (x) { return inRack(x.LocationID); });
    var prod = {};
    tb.MasterData.rows.forEach(function (p) { prod[p.ProductCode] = p.Description; });
    var tasks = tb.Tasks.rows.filter(function (x) { return x.RackID === id || inRack(x.LocationID); }).length;
    var html = '<section class="card"><h2>Rack ' + esc(id) + '</h2><div class="kpis">' +
      '<div class="kpi"><span class="k">' + esc(t('w_pos')) + '</span><span class="v">' + esc(r ? (r.PosFrom != null ? r.PosFrom : '?') + '–' + (r.PosTo != null ? r.PosTo : '?') : '—') + '</span><span class="s">' + esc(r ? 'Aisle ' + (r.Aisle || '—') + ' · ' + (r.Side || '') : '') + '</span></div>' +
      '<div class="kpi"><span class="k">' + esc(t('w_locs')) + '</span><span class="v">' + locs.length + '</span><span class="s">' + esc(t('zone_pick')) + ' ' + (locs.length - nb) + ' · ' + esc(t('zone_bulk')) + ' ' + nb + '</span></div>' +
      '<div class="kpi"><span class="k">' + esc(t('w_pallets')) + '</span><span class="v">' + stock.length + '</span></div>' +
      '<div class="kpi"><span class="k">' + esc(t('w_tasks')) + '</span><span class="v">' + tasks + '</span></div></div>';
    if (stock.length) {
      html += '<table class="tbl2"><thead><tr><th>' + esc(t('w_m_loc')) + '</th><th>' + esc(t('product')) + '</th><th>' + esc(t('qty')) + '</th></tr></thead><tbody>' +
        stock.slice(0, 60).map(function (s) {
          return '<tr><td>' + locBtn(s.LocationID) + '</td><td>' + esc(s.ProductCode) + ' <span class="small">' + esc(prod[s.ProductCode] || '') + '</span>' + (s.Status ? ' <span class="st st-WAITING">' + esc(s.Status) + '</span>' : '') + '</td><td class="n">' + esc(s.Quantity == null ? '' : s.Quantity) + '</td></tr>';
        }).join('') + '</tbody></table>';
    }
    return html + '</section>';
  }

  /* ---------- locations: check, format, generator ---------- */
  function segVals(r, kind) {
    var cfg = WSKLoc.cfg(), posSeg = cfg.segs.find(function (s) { return s.seg === 'POSITION'; });
    var w = posSeg ? posSeg.mask.split('|')[0].length : 3;
    var pos = [];
    if (r.PosFrom != null && r.PosTo != null) for (var n = +r.PosFrom; n <= +r.PosTo; n++) pos.push(String(n).padStart(w, '0'));
    var highs = WSKLoc.expand(kind === 'pick' ? r.PickHigh : r.BulkHigh), places = WSKLoc.expand(kind === 'pick' ? r.PickLoc : r.BulkLoc);
    return { pos: pos, highs: highs, places: places, n: pos.length * highs.length * places.length };
  }
  function generate(racks, old) {
    var keep = {}, out = [], cfg = WSKLoc.cfg();
    old.forEach(function (r) { keep[r.LocationID] = r; });
    racks.forEach(function (r) {
      ['pick', 'bulk'].forEach(function (kind) {
        var s = segVals(r, kind);
        s.pos.forEach(function (p) {
          s.highs.forEach(function (h) {
            s.places.forEach(function (l) {
              var v = { RACK: String(r.RackID).toUpperCase(), POSITION: p, HIGH: h, LOCATION: l };
              var code = WSKLoc.fill(cfg.display, v), parsed = WSKLoc.parse(code), k = keep[code] || {};
              out.push({ LocationID: code, Barcode: WSKLoc.fill(cfg.barcode, v), RackID: v.RACK, Position: p, High: h, Location: l,
                ZoneID: parsed && parsed.zone ? parsed.zone.id : null, Status: k.Status || null, Note: k.Note || null });
            });
          });
        });
      });
    });
    return out;
  }
  function viewLocs() {
    WSKStore.tables(['Racks', 'Locations']).then(function (tb) {
      var cfg = WSKLoc.cfg();
      var total = tb.Racks.rows.reduce(function (a, r) { return a + segVals(r, 'pick').n + segVals(r, 'bulk').n; }, 0);
      view.innerHTML =
        '<section class="card"><h2>' + esc(t('w_check')) + '</h2><input type="text" id="chk" autocapitalize="characters" spellcheck="false" placeholder="' + esc(t('w_check_ph')) + '"><div id="chkOut"></div></section>' +
        '<section class="card"><h2>' + esc(t('w_format')) + '</h2><dl class="kv"><dt>' + esc(t('w_pattern')) + '</dt><dd>' + esc(cfg.display) + '</dd><dt>' + esc(t('w_bcpat')) + '</dt><dd>' + esc(cfg.barcode) + '</dd></dl>' +
        '<table class="tbl2"><tbody>' + cfg.segs.map(function (s) { return '<tr><td>' + esc(s.seg) + '</td><td class="n">' + esc(s.mask) + '</td></tr>'; }).join('') + '</tbody></table>' +
        '<div class="lbl" style="margin-top:12px">' + esc(t('w_zones')) + '</div><table class="tbl2"><tbody>' + cfg.zones.map(function (z) { return '<tr><td>' + esc(z.name) + '</td><td class="n">' + esc(z.seg + ':' + z.mask) + '</td></tr>'; }).join('') + '</tbody></table></section>' +
        '<section class="card"><h2>' + esc(t('w_gen')) + '</h2><p class="small">' + esc(t('w_gen_hint')) + '</p>' +
        M.bars(tb.Racks.rows.map(function (r) { return [esc(r.RackID), segVals(r, 'pick').n + segVals(r, 'bulk').n]; })) +
        '<p style="margin:10px 0">Σ <b>' + WSKShell.num(total) + '</b> · <span class="small">' + esc(t('w_now', { n: WSKShell.num(tb.Locations.rows.length) })) + '</span></p>' +
        '<button type="button" class="btn primary" id="gen"' + (total ? '' : ' disabled') + '>' + esc(t('w_gen_btn')) + '</button></section>';
      var chk = $('chk');
      chk.oninput = function () {
        var p = WSKLoc.parse(chk.value), out = $('chkOut');
        if (!chk.value.trim()) { out.innerHTML = ''; return; }
        if (!p) { out.innerHTML = '<p class="warn">' + esc(t('bad_loc')) + '</p>'; return; }
        out.innerHTML = '<p style="margin-top:10px">' + locBtn(p.code) + ' <span class="tag ' + (WSKLoc.isBulk(p) ? 'bulk' : 'pick') + '">' + esc(p.zone ? p.zone.name : '?') + '</span></p>' +
          '<table class="tbl2"><tbody>' + Object.keys(p.values).map(function (k) { return '<tr><td>' + esc(k) + '</td><td class="n">' + esc(p.values[k]) + '</td></tr>'; }).join('') + '</tbody></table>' +
          WSKLocPop.bcBox(p.code) + '<div class="lp-bc">' + esc(p.barcode) + '</div>';
        WSKCode.fit(out);
      };
      $('gen').onclick = function () {
        if (total > 200000) return;
        WSKShell.dialog({ title: t('w_gen'), html: '<p>' + esc(t('w_gen_q', { n: WSKShell.num(total) })) + '</p>', buttons: [{ label: t('cancel'), value: null }, { label: t('yes'), value: 1, cls: 'primary' }] })
          .then(function (v) {
            if (!v) return;
            var rows = generate(tb.Racks.rows, tb.Locations.rows);
            return WSKStore.replaceRows('Locations', rows).then(function () { WSKShell.toast(t('w_gen_ok', { n: WSKShell.num(rows.length) })); viewLocs(); });
          });
      };
    });
  }

  /* ---------- inventory search ---------- */
  function viewInv() {
    WSKStore.tables(['Stock', 'MasterData', 'Locations']).then(function (tb) {
      var prod = {};
      tb.MasterData.rows.forEach(function (p) { prod[p.ProductCode] = p; });
      view.innerHTML = '<input type="search" id="q" placeholder="' + esc(t('w_inv_ph')) + '" value="' + esc(ui.q) + '"><div id="res" style="margin-top:12px"></div>';
      var res = $('res'), timer = 0;
      function run() {
        var q = ui.q.trim().toUpperCase();
        if (!q) {
          var used = new Set(tb.Stock.rows.map(function (r) { return r.LocationID; })).size;
          var blk = tb.Stock.rows.filter(function (r) { return r.Status; }).length;
          res.innerHTML = '<div class="kpis"><div class="kpi"><span class="k">' + esc(t('w_pal')) + '</span><span class="v">' + WSKShell.num(tb.Stock.rows.length) + '</span></div>' +
            '<div class="kpi"><span class="k">' + esc(t('w_prod')) + '</span><span class="v">' + WSKShell.num(tb.MasterData.rows.length) + '</span></div>' +
            '<div class="kpi"><span class="k">' + esc(t('w_used')) + '</span><span class="v">' + WSKShell.num(used) + '</span><span class="s">/ ' + WSKShell.num(tb.Locations.rows.length) + '</span></div>' +
            '<div class="kpi"><span class="k">' + esc(t('w_block')) + '</span><span class="v">' + WSKShell.num(blk) + '</span></div></div>';
          return;
        }
        var p = WSKLoc.parse(q), code = p ? p.code : null;
        var hits = tb.Stock.rows.filter(function (r) {
          if (code && r.LocationID === code) return true;
          var pr = prod[r.ProductCode] || {};
          return [r.LocationID, r.ProductCode, r.PalletID, pr.Description].some(function (v) { return v != null && String(v).toUpperCase().indexOf(q) > -1; });
        });
        var shown = hits.slice(0, 100);
        res.innerHTML = '<p class="small">' + esc(t('w_found', { n: WSKShell.num(hits.length) })) + (hits.length > 100 ? ' ' + esc(t('w_more', { n: 100 })) : '') + '</p>' +
          (code && !hits.length ? '<p style="margin:8px 0">' + locBtn(code) + '</p>' : '') +
          (shown.length ? '<table class="tbl2"><thead><tr><th>' + esc(t('w_m_loc')) + '</th><th>' + esc(t('product')) + '</th><th>' + esc(t('qty')) + '</th></tr></thead><tbody>' +
            shown.map(function (r) {
              var pr = prod[r.ProductCode] || {};
              return '<tr><td>' + locBtn(r.LocationID) + '<br><span class="small">' + esc(r.PalletID || '') + '</span></td><td>' + esc(r.ProductCode) + '<br><span class="small">' + esc(pr.Description || '') + (r.Received ? ' · ' + esc(r.Received) : '') + '</span>' +
                (r.Status ? ' <span class="st st-WAITING">' + esc(r.Status) + '</span>' : '') + '</td><td class="n">' + esc(r.Quantity == null ? '' : r.Quantity) + '</td></tr>';
            }).join('') + '</tbody></table>' : '');
      }
      $('q').oninput = function () { ui.q = this.value; clearTimeout(timer); timer = setTimeout(run, 150); };
      run();
    });
  }

  /* ---------- barcode / QR / login barcodes ---------- */
  function viewCode() {
    view.innerHTML = '<div class="seg no-print" id="mode" role="group">' +
      [['loc', t('w_m_loc')], ['text', t('w_m_text')], ['login', t('w_m_login')]].map(function (x) {
        return '<button type="button" data-m="' + x[0] + '" aria-pressed="' + (ui.mode === x[0]) + '">' + esc(x[1]) + '</button>';
      }).join('') + '</div><div id="cin" class="no-print" style="margin-top:12px"></div><div id="cout"></div>' +
      '<button type="button" class="btn no-print" id="prt" style="width:100%;margin-top:12px">' + esc(t('print')) + '</button>';
    $('mode').onclick = function (e) { var b = e.target.closest('[data-m]'); if (b) { ui.mode = b.dataset.m; viewCode(); } };
    $('prt').onclick = function () { window.print(); };
    var cin = $('cin'), out = $('cout');
    if (ui.mode === 'login') {
      cin.innerHTML = '<label class="lbl" for="lu">' + esc(t('w_user')) + '</label><input type="text" id="lu" autocapitalize="none" spellcheck="false" maxlength="40">' +
        '<label class="lbl" for="lp" style="margin-top:12px">' + esc(t('w_pass')) + '</label><div class="row"><input type="password" id="lp" autocomplete="new-password" maxlength="40" style="flex:1"><button type="button" class="btn" id="eye" style="flex:0 0 auto">' + esc(t('w_show')) + '</button></div>';
      var draw = function () {
        var u = $('lu').value.trim(), p = $('lp').value, bad = WSKCode.badChars(u + p);
        if (bad.length) { out.innerHTML = '<p class="warn">' + esc(t('w_ascii', { c: bad.join(' ') })) + '</p>'; return; }
        out.innerHTML = (u ? '<div class="lbl" style="margin-top:14px">' + esc(t('w_user')) + '</div><div class="bc">' + WSKCode.code128(u) + '</div><div class="lp-code" style="justify-content:center">' + esc(u) + '</div>' : '') +
          (p ? '<div class="lbl" style="margin-top:14px">' + esc(t('w_pass')) + '</div><div class="bc">' + WSKCode.code128(p) + '</div>' : '');   // the password itself is never shown as text
        WSKCode.fit(out);
      };
      $('lu').oninput = draw; $('lp').oninput = draw;
      $('eye').onclick = function () { var i = $('lp'); i.type = i.type === 'password' ? 'text' : 'password'; this.textContent = i.type === 'password' ? t('w_show') : t('w_hide'); };
      return;
    }
    var isLoc = ui.mode === 'loc';
    cin.innerHTML = isLoc ? '<input type="text" id="ct" autocapitalize="characters" spellcheck="false" placeholder="' + esc(t('w_check_ph')) + '">'
      : '<textarea id="ct" rows="2" maxlength="300" placeholder="' + esc(t('w_text_ph')) + '"></textarea>';
    $('ct').oninput = function () {
      var v = this.value.trim();
      if (!v) { out.innerHTML = ''; return; }
      var text = v, label = v;
      if (isLoc) { var p = WSKLoc.parse(v); if (!p) { out.innerHTML = '<p class="warn">' + esc(t('bad_loc')) + '</p>'; return; } text = p.barcode; label = p.code; }
      var bad = WSKCode.badChars(text);
      out.innerHTML = '<div class="lp-code" style="justify-content:center;margin-top:14px">' + esc(label) + '</div>' +
        (bad.length ? '<p class="warn">' + esc(t('w_ascii', { c: bad.join(' ') })) + '</p>' : '<div class="bc">' + WSKCode.code128(text) + '</div><div class="lp-bc">' + esc(text) + '</div>') +
        '<div class="qr" id="qrbox"></div>';
      WSKCode.fit(out);
      WSKCode.qr(isLoc ? label : v).then(function (svg) { var q = $('qrbox'); if (q) q.innerHTML = svg; }).catch(function () {});
    };
  }

  m.ready.then(render);
})();
