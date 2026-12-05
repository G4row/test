/* WSK Toolbox — COMMUNICATION (rep2): the picker posts a location, the reach driver accepts and finishes it.
   Demo on one device: open two tabs, one as PICKER, one as REACH — changes arrive live. */
(function () {
  'use strict';
  WSKi18n.list('c_picker c_reach c_an c_new c_loc c_cam c_cam_stop c_hint c_send c_posted c_active c_warn_bulk c_warn_unk c_wait c_mine c_all c_accept c_taken c_accepted c_reset c_reset_ok c_empty_wait c_empty c_my_req c_new_alert c_posted_n c_avg_wait c_avg_work c_top c_resets c_to_kpi c_msg c_cam_err c_send_any', {
    hr: ['Picker', 'Reach', 'Analiza', 'Novi zadatak', 'Lokacija', 'Kamera', 'Zaustavi kameru', 'Skeniraj naljepnicu ili upiši lokaciju. Ručni skener upisuje sam.', 'Pošalji', '{loc} poslano.', '{loc} već čeka ili je u radu.', '{loc} je bulk lokacija.', '{loc} nije u listi Locations.', 'Čeka', 'Moji', 'Svi', 'Prihvati', 'Netko je već preuzeo {loc}.', '{loc} je tvoj.', 'Vrati', '{loc} ponovno čeka.', 'Nitko ne čeka.', 'Danas još ništa.', 'Moji zahtjevi danas', 'Novo: {loc}', 'Poslano', 'Prosj. čekanje', 'Prosj. rad', 'Najčešće lokacije', 'Vraćanja', 'KPI u Trainingu', 'Poruka', 'Kamera se ne može pokrenuti.', 'Ipak pošalji'],
    en: ['Picker', 'Reach', 'Analysis', 'New task', 'Location', 'Camera', 'Stop camera', 'Scan the label or type the location. A handheld scanner types it for you.', 'Send', '{loc} posted.', '{loc} is already waiting or in progress.', '{loc} is a bulk location.', '{loc} is not in the Locations sheet.', 'Waiting', 'Mine', 'All', 'Accept', 'Someone already took {loc}.', '{loc} is yours.', 'Reset', '{loc} is waiting again.', 'Nobody is waiting.', 'Nothing yet today.', 'My requests today', 'New: {loc}', 'Posted', 'Avg. waiting', 'Avg. work', 'Most requested locations', 'Resets', 'KPI in Training', 'Message', 'The camera could not be started.', 'Send anyway'],
    nl: ['Picker', 'Reach', 'Analyse', 'Nieuwe taak', 'Locatie', 'Camera', 'Camera stoppen', 'Scan het label of typ de locatie. Een handscanner typt hem voor je.', 'Versturen', '{loc} verstuurd.', '{loc} wacht al of is bezig.', '{loc} is een bulklocatie.', '{loc} staat niet in het blad Locations.', 'Wacht', 'Mijn', 'Alle', 'Accepteren', 'Iemand heeft {loc} al genomen.', '{loc} is van jou.', 'Terugzetten', '{loc} wacht weer.', 'Niemand wacht.', 'Vandaag nog niets.', 'Mijn verzoeken vandaag', 'Nieuw: {loc}', 'Verstuurd', 'Gem. wachten', 'Gem. werk', 'Meest gevraagde locaties', 'Teruggezet', 'KPI in Training', 'Bericht', 'De camera kan niet starten.', 'Toch versturen'],
    pl: ['Picker', 'Reach', 'Analiza', 'Nowe zadanie', 'Lokalizacja', 'Kamera', 'Zatrzymaj kamerę', 'Zeskanuj etykietę lub wpisz lokalizację. Skaner ręczny wpisze ją sam.', 'Wyślij', 'Wysłano {loc}.', '{loc} już czeka lub jest w toku.', '{loc} to lokalizacja bulk.', '{loc} nie ma w arkuszu Locations.', 'Czeka', 'Moje', 'Wszystkie', 'Przyjmij', 'Ktoś już wziął {loc}.', '{loc} jest twoje.', 'Cofnij', '{loc} znowu czeka.', 'Nikt nie czeka.', 'Dziś jeszcze nic.', 'Moje zgłoszenia dziś', 'Nowe: {loc}', 'Wysłane', 'Śr. czekanie', 'Śr. praca', 'Najczęstsze lokalizacje', 'Cofnięcia', 'KPI w Training', 'Wiadomość', 'Nie można uruchomić kamery.', 'Wyślij mimo to'],
    pt: ['Picker', 'Reach', 'Análise', 'Nova tarefa', 'Localização', 'Câmara', 'Parar câmara', 'Leia a etiqueta ou escreva a localização. Um leitor manual escreve-a por si.', 'Enviar', '{loc} enviada.', '{loc} já está em espera ou em curso.', '{loc} é uma localização bulk.', '{loc} não está na folha Locations.', 'Em espera', 'Minhas', 'Todas', 'Aceitar', 'Alguém já ficou com {loc}.', '{loc} é sua.', 'Devolver', '{loc} está outra vez em espera.', 'Ninguém está à espera.', 'Ainda nada hoje.', 'Os meus pedidos hoje', 'Nova: {loc}', 'Enviadas', 'Espera média', 'Trabalho médio', 'Localizações mais pedidas', 'Devoluções', 'KPI no Training', 'Mensagem', 'Não foi possível ligar a câmara.', 'Enviar na mesma'],
    et: ['Picker', 'Reach', 'Analüüs', 'Uus ülesanne', 'Asukoht', 'Kaamera', 'Peata kaamera', 'Skaneeri silt või kirjuta asukoht. Käsiskanner kirjutab selle ise.', 'Saada', '{loc} saadetud.', '{loc} juba ootab või on töös.', '{loc} on bulgi asukoht.', '{loc} pole lehel Locations.', 'Ootel', 'Minu', 'Kõik', 'Võta vastu', 'Keegi võttis {loc} juba.', '{loc} on sinu.', 'Tagasi', '{loc} ootab jälle.', 'Keegi ei oota.', 'Täna veel midagi.', 'Minu tänased päringud', 'Uus: {loc}', 'Saadetud', 'Keskm. ootamine', 'Keskm. töö', 'Enim küsitud asukohad', 'Tagasi pandud', 'KPI Trainingus', 'Sõnum', 'Kaamerat ei saa käivitada.', 'Saada ikkagi'],
    es: ['Picker', 'Reach', 'Análisis', 'Nueva tarea', 'Ubicación', 'Cámara', 'Parar cámara', 'Escanea la etiqueta o escribe la ubicación. Un escáner de mano la escribe solo.', 'Enviar', '{loc} enviada.', '{loc} ya está en espera o en curso.', '{loc} es una ubicación bulk.', '{loc} no está en la hoja Locations.', 'En espera', 'Mías', 'Todas', 'Aceptar', 'Alguien ya cogió {loc}.', '{loc} es tuya.', 'Devolver', '{loc} vuelve a estar en espera.', 'Nadie espera.', 'Hoy aún nada.', 'Mis peticiones de hoy', 'Nueva: {loc}', 'Enviadas', 'Espera media', 'Trabajo medio', 'Ubicaciones más pedidas', 'Devoluciones', 'KPI en Training', 'Mensaje', 'No se pudo iniciar la cámara.', 'Enviar igualmente'],
    it: ['Picker', 'Reach', 'Analisi', 'Nuovo compito', 'Ubicazione', 'Fotocamera', 'Ferma fotocamera', 'Scansiona l’etichetta o scrivi l’ubicazione. Uno scanner manuale la scrive da solo.', 'Invia', '{loc} inviata.', '{loc} è già in attesa o in corso.', '{loc} è un’ubicazione bulk.', '{loc} non è nel foglio Locations.', 'In attesa', 'Miei', 'Tutti', 'Accetta', 'Qualcuno ha già preso {loc}.', '{loc} è tuo.', 'Rimetti', '{loc} è di nuovo in attesa.', 'Nessuno in attesa.', 'Oggi ancora niente.', 'Le mie richieste di oggi', 'Nuovo: {loc}', 'Inviati', 'Attesa media', 'Lavoro medio', 'Ubicazioni più richieste', 'Rimessi', 'KPI in Training', 'Messaggio', 'Impossibile avviare la fotocamera.', 'Invia comunque']
  });

  var t = WSKi18n.t, esc = WSKShell.esc, M = WSKModule, $ = function (id) { return document.getElementById(id); };
  var FIN = ['DONE', 'PARTIAL', 'NOTDONE', 'FULL'], SYM = { DONE: '✓', PARTIAL: '/', NOTDONE: 'X', FULL: '▣' };
  var m = M.init({ icon: 'comms', title: 'COMMUNICATION' });
  var sess = WSKStore.session() || {};
  var ui = { role: sessionStorage.getItem('wsk_co_role') || 'reach', tab: 'wait' };
  var data = { tasks: [], users: {}, log: [], locs: null }, known = null, reset = '16:00', baseTitle = document.title, unread = 0;
  $('main').innerHTML = '<div class="seg" id="roles" role="group" style="margin-bottom:12px"></div><div id="view"></div>';
  var view = $('view');

  /* ---------- data ---------- */
  function load() {
    return WSKStore.tables(['Tasks', 'Users', 'TaskLog', 'Locations']).then(function (tb) {
      data.tasks = tb.Tasks.rows;
      data.log = tb.TaskLog.rows;
      data.users = {};
      tb.Users.rows.forEach(function (u) { data.users[u.UserID] = u.Name; });
      data.locs = tb.Locations.rows.length ? new Set(tb.Locations.rows.map(function (r) { return r.LocationID; })) : null;
    });
  }
  function day() { return M.shiftDay(new Date(), reset); }
  function todays() { var d = day(); return data.tasks.filter(function (r) { return r.Origin === 'COMMS' && r.ShiftDay === d; }); }
  function name(id) { return data.users[id] || id || '—'; }
  function log(taskId, ev) { return WSKStore.addRow('TaskLog', { TaskID: taskId, Event: ev, UserID: sess.userId, At: M.stamp() }); }
  function since(s) { var d = M.toDate(s); return d ? d.getTime() : Date.now(); }

  /* ---------- render ---------- */
  function render() {
    $('roles').innerHTML = [['picker', t('c_picker')], ['reach', t('c_reach')], ['an', t('c_an')]].map(function (r) {
      return '<button type="button" data-role="' + r[0] + '" aria-pressed="' + (ui.role === r[0]) + '">' + esc(r[1]) + '</button>';
    }).join('');
    ({ picker: viewPicker, reach: viewReach, an: viewAn })[ui.role]();
    tick();
  }
  $('roles').addEventListener('click', function (e) {
    var b = e.target.closest('[data-role]');
    if (!b) return;
    ui.role = b.dataset.role; sessionStorage.setItem('wsk_co_role', ui.role); unread = 0; updateTitle(); render();
  });
  function locBtn(c) { return '<button type="button" class="loc" data-loc="' + esc(c) + '">' + esc(c) + '</button>'; }
  function stChip(s) { return '<span class="st st-' + esc(s) + '">' + esc(t('st_' + s)) + '</span>'; }
  function timer(r) {
    if (FIN.indexOf(r.Status) > -1) return '<span class="meta">' + M.mmss(since(r.End) - since(r.Posted)) + '</span>';
    return '<span class="meta" data-since="' + since(r.Status === 'PROGRESS' ? r.Start : r.Posted) + '">0:00</span>';
  }
  function row(r, action) {
    return '<li>' + locBtn(r.LocationID) + '<span class="grow">' + stChip(r.Status) + ' ' + timer(r) +
      '<br><span class="meta">' + esc(name(r.RequestedBy)) + ' · ' + esc(String(r.Posted || '').slice(11)) +
      (r.Qty ? ' · ' + esc(t('qty')) + ' ' + esc(r.Qty) : '') + (r.UserID ? ' → ' + esc(name(r.UserID)) : '') + (r.Resets ? ' · ↺' + r.Resets : '') +
      (r.Note ? '<br>' + esc(r.Note) : '') + '</span></span>' + (action || '') + '</li>';
  }
  function list(rows, action, empty) {
    return rows.length ? '<ul class="list">' + rows.map(function (r) { return row(r, action ? action(r) : ''); }).join('') + '</ul>' : '<p class="empty">' + esc(empty) + '</p>';
  }

  function viewPicker() {
    var mine = todays().filter(function (r) { return r.RequestedBy === sess.userId; }).reverse();
    view.innerHTML = '<button type="button" class="btn primary big-btn" id="new">+ ' + esc(t('c_new')) + '</button>' +
      '<section class="card" style="margin-top:12px"><h3>' + esc(t('c_my_req')) + '</h3>' + list(mine, null, t('c_empty')) + '</section>';
    $('new').onclick = newTask;
  }
  function viewReach() {
    var tasks = todays(), wait = tasks.filter(function (r) { return r.Status === 'WAITING'; }).sort(function (a, b) { return String(a.Posted).localeCompare(String(b.Posted)); });
    var mine = tasks.filter(function (r) { return r.UserID === sess.userId && r.Status !== 'WAITING'; }), work = mine.filter(function (r) { return r.Status === 'PROGRESS'; });
    view.innerHTML = '<div id="tabs"></div><div id="tv"></div>';
    M.tabs($('tabs'), [['wait', t('c_wait'), wait.length], ['mine', t('c_mine'), work.length], ['all', t('c_all'), tasks.length]], ui.tab, function (k) { ui.tab = k; viewReach(); tick(); });
    var tv = $('tv');
    if (ui.tab === 'wait') {
      tv.innerHTML = list(wait, function (r) { return '<button type="button" class="btn" data-acc="' + esc(r.TaskID) + '">' + esc(t('c_accept')) + '</button>'; }, t('c_empty_wait'));
    } else if (ui.tab === 'mine') {
      tv.innerHTML = work.map(function (r) {
        return '<section class="card"><div class="lp-code">' + locBtn(r.LocationID) + ' ' + stChip(r.Status) + '</div>' +
          '<div class="timer" data-since="' + since(r.Start) + '">0:00</div>' +
          '<p class="meta" style="margin-bottom:10px">' + esc(name(r.RequestedBy)) + (r.Qty ? ' · ' + esc(t('qty')) + ' ' + esc(r.Qty) : '') + (r.Note ? ' · ' + esc(r.Note) : '') + '</p>' +
          '<div class="stbtns">' + FIN.map(function (s) { return '<button type="button" class="btn s-' + s + '" data-fin="' + s + '" data-id="' + esc(r.TaskID) + '"><b>' + SYM[s] + '</b>' + esc(t('st_' + s)) + '</button>'; }).join('') + '</div>' +
          '<button type="button" class="btn" data-reset="' + esc(r.TaskID) + '" style="width:100%;margin-top:8px">↺ ' + esc(t('c_reset')) + '</button></section>';
      }).join('') + list(mine.filter(function (r) { return r.Status !== 'PROGRESS'; }).reverse(), null, work.length ? '' : t('c_empty'));
    } else {
      tv.innerHTML = list(tasks.slice().reverse(), null, t('c_empty'));
    }
  }
  function viewAn() {
    var tasks = todays(), fin = tasks.filter(function (r) { return FIN.indexOf(r.Status) > -1; });
    var avg = function (list, a, b) {
      var v = list.map(function (r) { var x = M.toDate(r[a]), y = M.toDate(r[b]); return x && y ? y - x : null; }).filter(function (x) { return x != null; });
      return v.length ? (v.reduce(function (s, x) { return s + x; }, 0) / v.length / 60000).toFixed(1) + ' ' + t('min') : '—';
    };
    var cnt = function (key) {
      var o = {};
      tasks.forEach(function (r) { var k = key(r); if (k) o[k] = (o[k] || 0) + 1; });
      return Object.keys(o).map(function (k) { return [k, o[k]]; }).sort(function (a, b) { return b[1] - a[1]; });
    };
    var ids = new Set(tasks.map(function (r) { return r.TaskID; }));
    var resets = data.log.filter(function (l) { return l.Event === 'RESET' && ids.has(l.TaskID); });
    view.innerHTML = '<div class="kpis">' +
      '<div class="kpi"><span class="k">' + esc(t('c_posted_n')) + '</span><span class="v">' + tasks.length + '</span></div>' +
      '<div class="kpi hi"><span class="k">' + esc(t('st_DONE')) + '</span><span class="v">' + fin.length + '</span></div>' +
      '<div class="kpi"><span class="k">' + esc(t('c_avg_wait')) + '</span><span class="v" style="font-size:28px">' + avg(tasks, 'Posted', 'Start') + '</span></div>' +
      '<div class="kpi"><span class="k">' + esc(t('c_avg_work')) + '</span><span class="v" style="font-size:28px">' + avg(fin, 'Start', 'End') + '</span></div></div>' +
      '<section class="card"><h3>' + esc(t('c_top')) + '</h3>' + (tasks.length ? M.bars(cnt(function (r) { return r.LocationID; }).slice(0, 10).map(function (x) { return [locBtn(x[0]), x[1]]; })) : '<p class="empty">' + esc(t('c_empty')) + '</p>') + '</section>' +
      '<section class="card"><h3>Rack</h3>' + (tasks.length ? M.bars(cnt(function (r) { return r.RackID; }).sort(function (a, b) { return a[0].localeCompare(b[0]); })) : '<p class="empty">—</p>') + '</section>' +
      '<section class="card"><h3>' + esc(t('c_resets')) + '</h3>' + (resets.length ? '<ul class="list">' + resets.map(function (l) {
        var r = data.tasks.find(function (x) { return x.TaskID === l.TaskID; }) || {};
        return '<li>' + locBtn(r.LocationID || '?') + '<span class="grow meta">' + esc(String(l.At).slice(11)) + ' · ' + esc(name(l.UserID)) + '</span></li>';
      }).join('') + '</ul>' : '<p class="empty">—</p>') + '</section>' +
      '<a class="btn" href="training.html" style="width:100%">' + esc(t('c_to_kpi')) + ' →</a>';
  }

  /* ---------- actions ---------- */
  view.addEventListener('click', function (e) {
    var l = e.target.closest('[data-loc]'), a = e.target.closest('[data-acc]'), f = e.target.closest('[data-fin]'), r = e.target.closest('[data-reset]');
    if (l) WSKLocPop.open(l.dataset.loc);
    else if (a) accept(a.dataset.acc);
    else if (f) finish(f.dataset.id, f.dataset.fin);
    else if (r) resetTask(r.dataset.reset);
  });
  function refresh() { return load().then(function () { notifyNew(); render(); }); }
  function accept(id) {
    var got = null;
    WSKStore.updateRow('Tasks', id, function (r) {
      if (r.Status !== 'WAITING') return {};
      got = r.LocationID;
      return { Status: 'PROGRESS', UserID: sess.userId, Start: M.stamp() };
    }).then(function (r) {
      if (!got) { WSKShell.toast(t('c_taken', { loc: r ? r.LocationID : '' })); return refresh(); }
      ui.tab = 'mine';
      return log(id, 'ACCEPT').then(function () { WSKShell.toast(t('c_accepted', { loc: got })); return refresh(); });
    });
  }
  function finish(id, status) {
    WSKStore.updateRow('Tasks', id, { Status: status, End: M.stamp() })
      .then(function (r) { return log(id, status).then(function () { WSKShell.toast(r.LocationID + ': ' + t('st_' + status)); return refresh(); }); });
  }
  function resetTask(id) {
    WSKStore.updateRow('Tasks', id, function (r) { return { Status: 'WAITING', UserID: null, Start: null, Resets: (+r.Resets || 0) + 1 }; })
      .then(function (r) { return log(id, 'RESET').then(function () { WSKShell.toast(t('c_reset_ok', { loc: r.LocationID })); ui.tab = 'wait'; return refresh(); }); });
  }

  /* ---------- new task (picker) ---------- */
  var cam = { stream: null, timer: 0 };
  function camStop() { clearInterval(cam.timer); if (cam.stream) cam.stream.getTracks().forEach(function (tr) { tr.stop(); }); cam.stream = null; }
  function newTask() {
    var canCam = 'BarcodeDetector' in window && navigator.mediaDevices;
    var html = '<p class="small">' + esc(t('c_hint')) + '</p>' +
      '<label class="lbl" for="nl" style="margin-top:10px">' + esc(t('c_loc')) + '</label><input type="text" id="nl" autocapitalize="characters" spellcheck="false" placeholder="D14-001-11">' +
      (canCam ? '<button type="button" class="btn" id="cam" style="width:100%;margin-top:8px">◉ ' + esc(t('c_cam')) + '</button><video id="vid" playsinline muted style="width:100%;display:none;margin-top:8px"></video>' : '') +
      '<div class="row" style="margin-top:10px"><label style="flex:0 0 110px"><span class="lbl">' + esc(t('qty')) + '</span><input type="number" id="nq" min="0" inputmode="numeric"></label>' +
      '<label><span class="lbl">' + esc(t('c_msg')) + '</span><input type="text" id="nm" maxlength="120"></label></div><p class="msg" id="nmsg"></p>';
    var p = WSKShell.dialog({
      title: t('c_new'), html: html, buttons: [{ label: t('cancel'), value: null }, { label: t('c_send'), value: 'send', cls: 'primary' }],
      onClick: function (e) { if (e.target.closest('#cam')) toggleCam(); }
    });
    setTimeout(function () { var i = $('nl'); if (i) i.focus(); }, 60);
    p.then(function (v) {
      var loc = ($('nl') || {}).value, qty = ($('nq') || {}).value, msg = ($('nm') || {}).value;
      camStop();
      if (v !== 'send') return;
      post(loc, qty, msg);
    });
  }
  function toggleCam() {
    var vid = $('vid'), btn = $('cam');
    if (cam.stream) { camStop(); vid.style.display = 'none'; btn.textContent = '◉ ' + t('c_cam'); return; }
    var det;
    try { det = new BarcodeDetector({ formats: ['code_128', 'qr_code', 'ean_13', 'code_39'] }); } catch (e) { WSKShell.toast(t('c_cam_err')); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(function (s) {
      cam.stream = s; vid.srcObject = s; vid.style.display = 'block'; vid.play(); btn.textContent = '■ ' + t('c_cam_stop');
      cam.timer = setInterval(function () {
        det.detect(vid).then(function (codes) {
          if (!codes.length) return;
          var p = WSKLoc.parse(codes[0].rawValue);
          $('nl').value = p ? p.code : codes[0].rawValue;
          if (navigator.vibrate) navigator.vibrate(60);
          camStop(); vid.style.display = 'none'; btn.textContent = '◉ ' + t('c_cam');
        }).catch(function () {});
      }, 300);
    }).catch(function () { WSKShell.toast(t('c_cam_err')); });
  }
  function post(input, qty, msg, force) {
    var p = WSKLoc.parse(input || '');
    if (!p) { WSKShell.toast(t('bad_loc')); return; }
    var code = p.code;
    load().then(function () {
      if (todays().some(function (r) { return r.LocationID === code && (r.Status === 'WAITING' || r.Status === 'PROGRESS'); })) { WSKShell.toast(t('c_active', { loc: code })); return; }
      var warn = WSKLoc.isBulk(p) ? t('c_warn_bulk', { loc: code }) : (data.locs && !data.locs.has(code) ? t('c_warn_unk', { loc: code }) : '');
      var ok = warn && !force ? WSKShell.dialog({ title: code, html: '<p class="warn">' + esc(warn) + '</p>', buttons: [{ label: t('cancel'), value: null }, { label: t('c_send_any'), value: 1, cls: 'primary' }] }) : Promise.resolve(1);
      return ok.then(function (go) {
        if (!go) return;
        var now = new Date();
        return WSKStore.addRow('Tasks', {
          ShiftDay: M.shiftDay(now, reset), Week: M.isoWeek(now), Day: M.dayName(now), Origin: 'COMMS', RackID: p.rack, LocationID: code, Type: 'REPL',
          Source: 'Picker', PickerNo: sess.user, RequestedBy: sess.userId, Status: 'WAITING', Qty: qty ? +qty : null, Posted: M.stamp(now), Resets: 0, Note: msg || null
        }).then(function (r) { return log(r.TaskID, 'POST'); }).then(function () { WSKShell.toast(t('c_posted', { loc: code })); return refresh(); });
      });
    });
  }

  /* ---------- live: other tabs, timers, alerts ---------- */
  function notifyNew() {
    var wait = new Set(todays().filter(function (r) { return r.Status === 'WAITING'; }).map(function (r) { return r.TaskID; }));
    if (known && ui.role === 'reach') {
      var fresh = todays().filter(function (r) { return wait.has(r.TaskID) && !known.has(r.TaskID); });
      if (fresh.length) {
        unread += fresh.length; updateTitle(); beep();
        if (navigator.vibrate) navigator.vibrate([120, 60, 120]);
        WSKShell.toast(t('c_new_alert', { loc: fresh.map(function (r) { return r.LocationID; }).join(', ') }));
      }
    }
    known = wait;
  }
  function updateTitle() { document.title = (unread ? '(' + unread + ') ' : '') + baseTitle; }
  var ac = null;
  function beep() {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      [0, .18].forEach(function (d) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.frequency.value = 880; o.connect(g); g.connect(ac.destination);
        g.gain.setValueAtTime(.12, ac.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, ac.currentTime + d + .15);
        o.start(ac.currentTime + d); o.stop(ac.currentTime + d + .16);
      });
    } catch (e) { /* no sound */ }
  }
  document.addEventListener('click', function () { if (ac && ac.state === 'suspended') ac.resume(); unread = 0; updateTitle(); });
  function tick() {
    document.querySelectorAll('[data-since]').forEach(function (el) { el.textContent = M.mmss(Date.now() - +el.dataset.since); });
  }
  setInterval(tick, 1000);
  var pend = 0;
  WSKStore.onChange(function (msg) {
    if (msg.table !== 'Tasks' && msg.table !== 'Notes') return;
    clearTimeout(pend);
    pend = setTimeout(refresh, 120);
  });

  m.ready.then(function () { return WSKStore.table('Shifts'); }).then(function (s) {
    if (s.rows[0] && s.rows[0].DayResetAt) reset = s.rows[0].DayResetAt;
    if (!sessionStorage.getItem('wsk_co_role')) {
      return WSKStore.table('Users').then(function (u) {
        var me = u.rows.find(function (x) { return x.UserID === sess.userId; });
        ui.role = me && /PICK/i.test(me.Role || '') ? 'picker' : 'reach';
      });
    }
  }).then(refresh);
})();
