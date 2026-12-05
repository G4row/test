/* WSK Toolbox — COFFEESHOP FINDER (g4r2o0w): +18 gate with the matrix globe, coffeeshops with filters,
   map, route from the station, own reviews; routes between warehouses. Data: Places, Reviews, Routes. */
(function () {
  'use strict';
  WSKi18n.list('p_shops p_routes p_search p_city p_smoke p_yes p_no p_unk p_found p_more p_from_st p_walk p_bike p_transit p_car p_open p_vote p_reviews p_rate p_rev_ph p_rev_save p_add p_type p_name p_addr p_cityl p_from p_to p_go p_save_route p_saved p_t_WAREHOUSE p_t_COFFEESHOP p_t_STATION p_need', {
    hr: ['Coffeeshopovi', 'Rute', 'Ime ili adresa', 'Svi gradovi', 'Pušenje unutra', 'Da', 'Ne', '?', 'Mjesta: {n}', 'Prikazano prvih {n}. Suzi pretragu.', 'Ruta od stanice', 'Pješice', 'Bicikl', 'Javni prijevoz', 'Auto', 'Otvori u Google Maps', 'Može li se pušiti unutra?', 'Recenzije', 'Ocjena', 'Kako je bilo?', 'Spremi recenziju', 'Dodaj mjesto', 'Vrsta', 'Ime', 'Adresa', 'Grad', 'Od', 'Do', 'Otvori rutu', 'Spremi rutu', 'Spremljene rute', 'Skladište', 'Coffeeshop', 'Stanica', 'Ime i grad su obavezni.'],
    en: ['Coffeeshops', 'Routes', 'Name or address', 'All cities', 'Smoking inside', 'Yes', 'No', '?', 'Places: {n}', 'Showing the first {n}. Narrow the search.', 'Route from the station', 'Walk', 'Bike', 'Public transport', 'Car', 'Open in Google Maps', 'Can you smoke inside?', 'Reviews', 'Rating', 'How was it?', 'Save review', 'Add place', 'Type', 'Name', 'Address', 'City', 'From', 'To', 'Open route', 'Save route', 'Saved routes', 'Warehouse', 'Coffeeshop', 'Station', 'Name and city are required.'],
    nl: ['Coffeeshops', 'Routes', 'Naam of adres', 'Alle plaatsen', 'Binnen roken', 'Ja', 'Nee', '?', 'Plaatsen: {n}', 'De eerste {n} worden getoond. Zoek gerichter.', 'Route vanaf het station', 'Lopen', 'Fiets', 'Openbaar vervoer', 'Auto', 'Openen in Google Maps', 'Mag je binnen roken?', 'Reviews', 'Beoordeling', 'Hoe was het?', 'Review opslaan', 'Plaats toevoegen', 'Soort', 'Naam', 'Adres', 'Plaats', 'Van', 'Naar', 'Route openen', 'Route opslaan', 'Opgeslagen routes', 'Magazijn', 'Coffeeshop', 'Station', 'Naam en plaats zijn verplicht.'],
    pl: ['Coffeeshopy', 'Trasy', 'Nazwa lub adres', 'Wszystkie miasta', 'Palenie w środku', 'Tak', 'Nie', '?', 'Miejsca: {n}', 'Pokazano pierwsze {n}. Zawęź wyszukiwanie.', 'Trasa od stacji', 'Pieszo', 'Rower', 'Komunikacja', 'Samochód', 'Otwórz w Google Maps', 'Czy można palić w środku?', 'Opinie', 'Ocena', 'Jak było?', 'Zapisz opinię', 'Dodaj miejsce', 'Rodzaj', 'Nazwa', 'Adres', 'Miasto', 'Od', 'Do', 'Otwórz trasę', 'Zapisz trasę', 'Zapisane trasy', 'Magazyn', 'Coffeeshop', 'Stacja', 'Nazwa i miasto są wymagane.'],
    pt: ['Coffeeshops', 'Rotas', 'Nome ou morada', 'Todas as cidades', 'Fumar lá dentro', 'Sim', 'Não', '?', 'Locais: {n}', 'A mostrar os primeiros {n}. Restrinja a pesquisa.', 'Rota a partir da estação', 'A pé', 'Bicicleta', 'Transportes públicos', 'Carro', 'Abrir no Google Maps', 'Pode-se fumar lá dentro?', 'Avaliações', 'Nota', 'Como foi?', 'Guardar avaliação', 'Adicionar local', 'Tipo', 'Nome', 'Morada', 'Cidade', 'De', 'Para', 'Abrir rota', 'Guardar rota', 'Rotas guardadas', 'Armazém', 'Coffeeshop', 'Estação', 'Nome e cidade são obrigatórios.'],
    et: ['Coffeeshopid', 'Marsruudid', 'Nimi või aadress', 'Kõik linnad', 'Sees suitsetamine', 'Jah', 'Ei', '?', 'Kohti: {n}', 'Näidatakse esimest {n}. Kitsenda otsingut.', 'Marsruut jaamast', 'Jala', 'Jalgratas', 'Ühistransport', 'Auto', 'Ava Google Mapsis', 'Kas sees saab suitsetada?', 'Arvustused', 'Hinne', 'Kuidas oli?', 'Salvesta arvustus', 'Lisa koht', 'Liik', 'Nimi', 'Aadress', 'Linn', 'Kust', 'Kuhu', 'Ava marsruut', 'Salvesta marsruut', 'Salvestatud marsruudid', 'Ladu', 'Coffeeshop', 'Jaam', 'Nimi ja linn on kohustuslikud.'],
    es: ['Coffeeshops', 'Rutas', 'Nombre o dirección', 'Todas las ciudades', 'Fumar dentro', 'Sí', 'No', '?', 'Lugares: {n}', 'Se muestran los primeros {n}. Afina la búsqueda.', 'Ruta desde la estación', 'A pie', 'Bici', 'Transporte público', 'Coche', 'Abrir en Google Maps', '¿Se puede fumar dentro?', 'Reseñas', 'Nota', '¿Qué tal fue?', 'Guardar reseña', 'Añadir lugar', 'Tipo', 'Nombre', 'Dirección', 'Ciudad', 'Desde', 'Hasta', 'Abrir ruta', 'Guardar ruta', 'Rutas guardadas', 'Almacén', 'Coffeeshop', 'Estación', 'El nombre y la ciudad son obligatorios.'],
    it: ['Coffeeshop', 'Percorsi', 'Nome o indirizzo', 'Tutte le città', 'Fumare dentro', 'Sì', 'No', '?', 'Luoghi: {n}', 'Mostrati i primi {n}. Restringi la ricerca.', 'Percorso dalla stazione', 'A piedi', 'Bici', 'Mezzi pubblici', 'Auto', 'Apri in Google Maps', 'Si può fumare dentro?', 'Recensioni', 'Voto', 'Com’è andata?', 'Salva recensione', 'Aggiungi luogo', 'Tipo', 'Nome', 'Indirizzo', 'Città', 'Da', 'A', 'Apri percorso', 'Salva percorso', 'Percorsi salvati', 'Magazzino', 'Coffeeshop', 'Stazione', 'Nome e città sono obbligatori.']
  });

  var t = WSKi18n.t, esc = WSKShell.esc, M = WSKModule, $ = function (id) { return document.getElementById(id); };
  var m = M.init({ icon: 'places', title: 'COFFEESHOP FINDER', gate: 'adult' });
  var ui = { tab: 'shops', q: '', city: '', smoke: '', mode: 'driving' };
  var data = { places: [], reviews: [], routes: [] };
  var MODES = [['walking', 'p_walk'], ['bicycling', 'p_bike'], ['transit', 'p_transit'], ['driving', 'p_car']];
  $('main').innerHTML = '<div id="tabs"></div><div id="view"></div>';
  var view = $('view');

  function load() {
    return WSKStore.tables(['Places', 'Reviews', 'Routes']).then(function (tb) {
      data.places = tb.Places.rows; data.reviews = tb.Reviews.rows; data.routes = tb.Routes.rows;
    });
  }
  function render() {
    M.tabs($('tabs'), [['shops', t('p_shops')], ['routes', t('p_routes')]], ui.tab, function (k) { ui.tab = k; render(); });
    (ui.tab === 'shops' ? viewShops : viewRoutes)();
  }
  function where(p) { return [p.Name, p.Address, p.City, 'Netherlands'].filter(Boolean).join(', '); }
  function gmSearch(p) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(where(p)); }
  function gmDir(from, to, mode) { return 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(from) + '&destination=' + encodeURIComponent(to) + '&travelmode=' + mode; }
  function smokeChip(v) { v = String(v || '').toUpperCase(); return '<span class="st ' + (v === 'YES' ? 'st-DONE' : v === 'NO' ? 'st-NOTDONE' : 'st-WAITING') + '">' + esc(v === 'YES' ? t('p_yes') : v === 'NO' ? t('p_no') : t('p_unk')) + '</span>'; }
  /* rating 1–5 as a leaf that fills up: 1 = 0 %, 5 = 100 % */
  function leaf(avg, id) {
    var pct = avg ? Math.max(0, Math.min(1, (avg - 1) / 4)) : 0, y = 24 - 24 * pct;
    return '<span class="leaf"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="lf' + id + '"><rect x="0" y="' + y.toFixed(1) + '" width="24" height="24"/></clipPath></defs>' +
      '<path d="M12 2c4 3 6 7 6 11a6 6 0 0 1-12 0c0-4 2-8 6-11z" fill="none" stroke="#00ff41" stroke-width="1.4"/>' +
      '<path d="M12 2c4 3 6 7 6 11a6 6 0 0 1-12 0c0-4 2-8 6-11z" fill="#00ff41" clip-path="url(#lf' + id + ')"/><path d="M12 6v16" stroke="#020602" stroke-width="1"/></svg>' +
      (avg ? '<span class="small">' + avg.toFixed(1) + '</span>' : '') + '</span>';
  }
  function avgFor(id) {
    var r = data.reviews.filter(function (x) { return x.PlaceID === id && x.Rating; });
    return r.length ? r.reduce(function (a, x) { return a + +x.Rating; }, 0) / r.length : 0;
  }

  /* ---------- coffeeshops ---------- */
  function viewShops() {
    var shops = data.places.filter(function (p) { return p.Type === 'COFFEESHOP'; });
    var cities = {};
    shops.forEach(function (p) { if (p.City) cities[p.City] = (cities[p.City] || 0) + 1; });
    view.innerHTML = '<input type="search" id="q" placeholder="' + esc(t('p_search')) + '" value="' + esc(ui.q) + '">' +
      '<div class="row" style="margin:8px 0"><select id="city"><option value="">' + esc(t('p_city')) + '</option>' +
      Object.keys(cities).sort().map(function (c) { return '<option' + (c === ui.city ? ' selected' : '') + ' value="' + esc(c) + '">' + esc(c) + ' (' + cities[c] + ')</option>'; }).join('') + '</select></div>' +
      '<div class="lbl">' + esc(t('p_smoke')) + '</div><div class="seg" id="smk">' + [['', t('all')], ['YES', t('p_yes')], ['NO', t('p_no')], ['?', t('p_unk')]].map(function (x) {
        return '<button type="button" data-s="' + x[0] + '" aria-pressed="' + (ui.smoke === x[0]) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>' +
      '<div id="res" style="margin-top:12px"></div><button type="button" class="btn" id="add" style="width:100%;margin-top:12px">+ ' + esc(t('p_add')) + '</button>';
    var timer = 0;
    $('q').oninput = function () { ui.q = this.value; clearTimeout(timer); timer = setTimeout(list, 150); };
    $('city').onchange = function () { ui.city = this.value; list(); };
    $('smk').onclick = function (e) { var b = e.target.closest('[data-s]'); if (!b) return; ui.smoke = b.dataset.s; viewShops(); };
    $('add').onclick = addPlace;
    function list() {
      var q = ui.q.trim().toLowerCase();
      var hits = shops.filter(function (p) {
        if (ui.city && p.City !== ui.city) return false;
        var s = String(p.SmokingInside || '').toUpperCase();
        if (ui.smoke === 'YES' && s !== 'YES') return false;
        if (ui.smoke === 'NO' && s !== 'NO') return false;
        if (ui.smoke === '?' && (s === 'YES' || s === 'NO')) return false;
        return !q || [p.Name, p.Address, p.City].some(function (v) { return v && String(v).toLowerCase().indexOf(q) > -1; });
      }).sort(function (a, b) { return (a.City + a.Name).localeCompare(b.City + b.Name); });
      $('res').innerHTML = '<p class="small">' + esc(t('p_found', { n: hits.length })) + (hits.length > 150 ? ' ' + esc(t('p_more', { n: 150 })) : '') + '</p><ul class="list">' +
        hits.slice(0, 150).map(function (p, i) {
          return '<li data-p="' + esc(p.PlaceID) + '" style="cursor:pointer"><span class="grow"><b>' + esc(p.Name) + '</b><br><span class="meta">' + esc([p.Address, p.City].filter(Boolean).join(' · ')) + '</span></span>' + leaf(avgFor(p.PlaceID), 'l' + i) + smokeChip(p.SmokingInside) + '</li>';
        }).join('') + '</ul>';
    }
    $('res').onclick = function (e) { var li = e.target.closest('[data-p]'); if (li) detail(li.dataset.p); };
    list();
  }
  function detail(id) {
    var p = data.places.find(function (x) { return x.PlaceID === id; });
    if (!p) return;
    var revs = data.reviews.filter(function (x) { return x.PlaceID === id; }).slice().reverse(), rating = 0;
    var html = '<p class="meta">' + esc([p.Address, p.City].filter(Boolean).join(' · ')) + '</p>' +
      '<iframe class="map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="map" src="https://maps.google.com/maps?q=' + encodeURIComponent(where(p)) + '&z=16&output=embed"></iframe>' +
      '<div class="lbl" style="margin-top:12px">' + esc(t('p_from_st')) + '</div><div class="row">' + MODES.slice(0, 3).map(function (x) {
        return '<a class="btn" target="_blank" rel="noopener" href="' + gmDir('Station ' + (p.City || ''), where(p), x[0]) + '">' + esc(t(x[1])) + '</a>'; }).join('') + '</div>' +
      '<a class="btn" target="_blank" rel="noopener" href="' + gmSearch(p) + '" style="width:100%;margin-top:8px">' + esc(t('p_open')) + ' ↗</a>' +
      '<div class="lbl" style="margin-top:14px">' + esc(t('p_vote')) + ' ' + smokeChip(p.SmokingInside) + '</div><div class="seg"><button type="button" data-v="YES">' + esc(t('p_yes')) + '</button><button type="button" data-v="NO">' + esc(t('p_no')) + '</button></div>' +
      '<div class="lp-sec"><div class="lbl">' + esc(t('p_reviews')) + ' ' + leaf(avgFor(id), 'd') + '</div>' +
      (revs.length ? '<ul class="notes">' + revs.map(function (r) { return '<li><b>' + esc(r.Rating || '') + '/5</b> · <span class="small">' + esc(r.CreatedAt || '') + '</span><br>' + esc(r.Text || '') + '</li>'; }).join('') + '</ul>' : '') +
      '<div class="lbl">' + esc(t('p_rate')) + '</div><div class="rate" id="rate">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-r="' + n + '" aria-pressed="false">' + n + '</button>'; }).join('') + '</div>' +
      '<textarea id="rv" rows="2" maxlength="400" placeholder="' + esc(t('p_rev_ph')) + '" style="margin-top:8px"></textarea>' +
      '<button type="button" class="btn" id="rvs" style="width:100%;margin-top:8px">' + esc(t('p_rev_save')) + '</button></div>';
    WSKShell.dialog({
      title: p.Name, html: html, buttons: [{ label: t('close'), value: null }],
      onClick: function (e, finish) {
        var v = e.target.closest('[data-v]'), r = e.target.closest('[data-r]');
        if (v) { WSKStore.updateRow('Places', id, { SmokingInside: v.dataset.v }).then(function () { return load(); }).then(function () { finish(null); viewShops(); detail(id); }); }
        if (r) { rating = +r.dataset.r; document.querySelectorAll('#rate button').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.r <= rating)); }); }
        if (e.target.closest('#rvs')) {
          var txt = $('rv').value.trim();
          if (!rating && !txt) return;
          var s = WSKStore.session();
          WSKStore.addRow('Reviews', { PlaceID: id, UserID: s && s.userId, Rating: rating || null, Text: txt || null })
            .then(load).then(function () { WSKShell.toast(t('saved_ok')); finish(null); viewShops(); detail(id); });
        }
      }
    });
  }
  function addPlace() {
    var html = '<label class="field2"><span class="lbl">' + esc(t('p_type')) + '</span><select id="at">' + ['COFFEESHOP', 'WAREHOUSE', 'STATION'].map(function (x) { return '<option value="' + x + '">' + esc(t('p_t_' + x)) + '</option>'; }).join('') + '</select></label>' +
      '<label class="field2"><span class="lbl">' + esc(t('p_name')) + '</span><input type="text" id="an" maxlength="80"></label>' +
      '<label class="field2"><span class="lbl">' + esc(t('p_cityl')) + '</span><input type="text" id="ac" maxlength="60" value="' + esc(ui.city) + '"></label>' +
      '<label class="field2"><span class="lbl">' + esc(t('p_addr')) + '</span><input type="text" id="aa" maxlength="120"></label>' +
      '<label class="field2"><span class="lbl">' + esc(t('p_smoke')) + '</span><select id="as"><option value="">' + esc(t('p_unk')) + '</option><option value="YES">' + esc(t('p_yes')) + '</option><option value="NO">' + esc(t('p_no')) + '</option></select></label>';
    WSKShell.dialog({ title: t('p_add'), html: html, buttons: [{ label: t('cancel'), value: null }, { label: t('save'), value: 1, cls: 'primary' }] }).then(function (v) {
      if (!v) return;
      var row = { Type: $('at').value, Name: $('an').value.trim(), City: $('ac').value.trim(), Address: $('aa').value.trim() || null, SmokingInside: $('as').value || null };
      if (!row.Name || !row.City) { WSKShell.toast(t('p_need')); return; }
      WSKStore.addRow('Places', row).then(load).then(function () { WSKShell.toast(t('saved_ok')); render(); });
    });
  }

  /* ---------- routes (e.g. between warehouses) ---------- */
  function viewRoutes() {
    var order = { WAREHOUSE: 0, STATION: 1, COFFEESHOP: 2 };
    var places = data.places.slice().sort(function (a, b) { return (order[a.Type] || 0) - (order[b.Type] || 0) || String(a.Name).localeCompare(String(b.Name)); });
    var opts = function (sel) {
      var html = '', cur = null;
      places.forEach(function (p) {
        if (p.Type !== cur) { html += (cur ? '</optgroup>' : '') + '<optgroup label="' + esc(t('p_t_' + p.Type)) + '">'; cur = p.Type; }
        html += '<option value="' + esc(p.PlaceID) + '"' + (p.PlaceID === sel ? ' selected' : '') + '>' + esc(p.Name + (p.City ? ' · ' + p.City : '')) + '</option>';
      });
      return html + (cur ? '</optgroup>' : '');
    };
    var byId = {};
    data.places.forEach(function (p) { byId[p.PlaceID] = p; });
    var whs = places.filter(function (p) { return p.Type === 'WAREHOUSE'; });
    view.innerHTML = '<section class="card"><label class="field2"><span class="lbl">' + esc(t('p_from')) + '</span><select id="rf">' + opts(whs[0] && whs[0].PlaceID) + '</select></label>' +
      '<label class="field2"><span class="lbl">' + esc(t('p_to')) + '</span><select id="rt">' + opts(whs[1] && whs[1].PlaceID) + '</select></label>' +
      '<div class="seg" id="rm">' + MODES.map(function (x) { return '<button type="button" data-m="' + x[0] + '" aria-pressed="' + (ui.mode === x[0]) + '">' + esc(t(x[1])) + '</button>'; }).join('') + '</div>' +
      '<div class="row2" style="margin-top:12px"><button type="button" class="btn primary" id="go">' + esc(t('p_go')) + ' ↗</button><button type="button" class="btn" id="sv">' + esc(t('p_save_route')) + '</button></div></section>' +
      '<section class="card"><h3>' + esc(t('p_saved')) + '</h3>' + (data.routes.length ? '<ul class="list">' + data.routes.map(function (r) {
        var a = byId[r.FromPlaceID] || { Name: r.FromPlaceID }, b = byId[r.ToPlaceID] || { Name: r.ToPlaceID };
        var mode = { WALK: 'walking', BIKE: 'bicycling', TRANSIT: 'transit', CAR: 'driving' }[r.Mode] || 'driving';
        return '<li><span class="grow"><b>' + esc(a.Name) + '</b> → <b>' + esc(b.Name) + '</b><br><span class="meta">' + esc(r.Mode || '') + (r.Minutes ? ' · ' + r.Minutes + ' ' + t('min') : '') + '</span></span>' +
          '<a class="btn" target="_blank" rel="noopener" href="' + gmDir(where(a), where(b), mode) + '">↗</a><button type="button" class="btn danger" data-del="' + esc(r.RouteID) + '">✕</button></li>';
      }).join('') + '</ul>' : '<p class="empty">' + esc(t('no_rows')) + '</p>') + '</section>';
    $('rm').onclick = function (e) { var b = e.target.closest('[data-m]'); if (!b) return; ui.mode = b.dataset.m; $('rm').querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); };
    $('go').onclick = function () { var a = byId[$('rf').value], b = byId[$('rt').value]; if (a && b) window.open(gmDir(where(a), where(b), ui.mode), '_blank', 'noopener'); };
    $('sv').onclick = function () {
      var code = { walking: 'WALK', bicycling: 'BIKE', transit: 'TRANSIT', driving: 'CAR' }[ui.mode];
      WSKStore.addRow('Routes', { FromPlaceID: $('rf').value, ToPlaceID: $('rt').value, Mode: code }).then(load).then(function () { WSKShell.toast(t('saved_ok')); viewRoutes(); });
    };
    view.querySelectorAll('[data-del]').forEach(function (b) { b.onclick = function () { WSKStore.deleteRow('Routes', b.dataset.del).then(load).then(viewRoutes); }; });
  }

  m.ready.then(load).then(render);
})();
