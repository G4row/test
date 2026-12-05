/* WSK Toolbox — TRAINING: Sector check (tap a sector → stopwatch → status) and KPI over the shared Tasks table. */
(function () {
  'use strict';
  WSKi18n.list('t_sector t_kpi t_who t_last t_undo t_undone t_shift t_all o_all o_SECTOR o_COMMS o_LOG t_done t_target t_avg t_per t_work t_net t_pace t_ph t_proj t_status t_source t_hours t_gaps t_nogaps t_racks t_pickers t_days t_weeks t_cost t_cost_s t_none t_close_hint', {
    hr: ['Sector check', 'KPI', 'Tko je tražio', 'Zadnji unosi', 'Poništi zadnji', 'Poništeno.', 'Smjena', 'Sve', 'Svi izvori', 'Sector check', 'Communication', 'Log', 'Gotovo', 'cilj {n}', 'Prosjek', 'min po zadatku', 'Rad', 'bez pauza ({b} min)', 'Tempo', 'po satu', 'procjena za {h} h', 'Po statusu', 'Sustav / Picker', 'Po satu', 'Ostali poslovi: rupe veće od 15 min', 'Nema rupa većih od 15 min.', 'Po racku', 'Po pickeru', 'Po danu', 'Po tjednu', 'Trošak rada po zadatku', '{m}: rad {a} / {n} zadataka', 'Nema zadataka za ovaj izbor.', 'Zatvori bez statusa = zadatak se ne sprema.'],
    en: ['Sector check', 'KPI', 'Who asked', 'Last entries', 'Undo last', 'Undone.', 'Shift', 'All', 'All sources', 'Sector check', 'Communication', 'Log', 'Done', 'target {n}', 'Average', 'min per task', 'Work', 'without breaks ({b} min)', 'Pace', 'per hour', 'estimate for {h} h', 'By status', 'System / Picker', 'Per hour', 'Other work: gaps over 15 min', 'No gaps over 15 min.', 'By rack', 'By picker', 'By day', 'By week', 'Labour cost per task', '{m}: labour {a} / {n} tasks', 'No tasks for this selection.', 'Close without a status = the task is not saved.'],
    nl: ['Sector check', 'KPI', 'Wie vroeg', 'Laatste invoer', 'Laatste ongedaan maken', 'Ongedaan gemaakt.', 'Dienst', 'Alles', 'Alle bronnen', 'Sector check', 'Communication', 'Log', 'Klaar', 'doel {n}', 'Gemiddeld', 'min per taak', 'Werk', 'zonder pauzes ({b} min)', 'Tempo', 'per uur', 'schatting voor {h} u', 'Per status', 'Systeem / Picker', 'Per uur', 'Ander werk: gaten langer dan 15 min', 'Geen gaten langer dan 15 min.', 'Per stelling', 'Per picker', 'Per dag', 'Per week', 'Loonkosten per taak', '{m}: loon {a} / {n} taken', 'Geen taken voor deze keuze.', 'Sluiten zonder status = de taak wordt niet bewaard.'],
    pl: ['Sector check', 'KPI', 'Kto prosił', 'Ostatnie wpisy', 'Cofnij ostatni', 'Cofnięto.', 'Zmiana', 'Wszystko', 'Wszystkie źródła', 'Sector check', 'Communication', 'Log', 'Gotowe', 'cel {n}', 'Średnio', 'min na zadanie', 'Praca', 'bez przerw ({b} min)', 'Tempo', 'na godzinę', 'szacunek na {h} h', 'Wg statusu', 'System / Picker', 'Na godzinę', 'Inne prace: przerwy powyżej 15 min', 'Brak przerw powyżej 15 min.', 'Wg regału', 'Wg pickera', 'Wg dnia', 'Wg tygodnia', 'Koszt pracy na zadanie', '{m}: praca {a} / {n} zadań', 'Brak zadań dla tego wyboru.', 'Zamknięcie bez statusu = zadanie nie jest zapisane.'],
    pt: ['Sector check', 'KPI', 'Quem pediu', 'Últimos registos', 'Anular o último', 'Anulado.', 'Turno', 'Tudo', 'Todas as origens', 'Sector check', 'Communication', 'Log', 'Feito', 'objetivo {n}', 'Média', 'min por tarefa', 'Trabalho', 'sem pausas ({b} min)', 'Ritmo', 'por hora', 'estimativa para {h} h', 'Por estado', 'Sistema / Picker', 'Por hora', 'Outro trabalho: intervalos acima de 15 min', 'Sem intervalos acima de 15 min.', 'Por estante', 'Por picker', 'Por dia', 'Por semana', 'Custo de mão de obra por tarefa', '{m}: mão de obra {a} / {n} tarefas', 'Sem tarefas para esta escolha.', 'Fechar sem estado = a tarefa não é guardada.'],
    et: ['Sector check', 'KPI', 'Kes küsis', 'Viimased kanded', 'Võta viimane tagasi', 'Tagasi võetud.', 'Vahetus', 'Kõik', 'Kõik allikad', 'Sector check', 'Communication', 'Log', 'Tehtud', 'eesmärk {n}', 'Keskmine', 'min ülesande kohta', 'Töö', 'pausideta ({b} min)', 'Tempo', 'tunnis', 'hinnang {h} h kohta', 'Oleku järgi', 'Süsteem / Picker', 'Tunni kaupa', 'Muu töö: vahed üle 15 min', 'Üle 15 min vahesid pole.', 'Riiuli järgi', 'Pickeri järgi', 'Päeva järgi', 'Nädala järgi', 'Tööjõukulu ülesande kohta', '{m}: töö {a} / {n} ülesannet', 'Selle valiku jaoks ülesandeid pole.', 'Sulgemine ilma olekuta = ülesannet ei salvestata.'],
    es: ['Sector check', 'KPI', 'Quién lo pidió', 'Últimos registros', 'Deshacer el último', 'Deshecho.', 'Turno', 'Todo', 'Todos los orígenes', 'Sector check', 'Communication', 'Log', 'Hecho', 'objetivo {n}', 'Media', 'min por tarea', 'Trabajo', 'sin pausas ({b} min)', 'Ritmo', 'por hora', 'estimación para {h} h', 'Por estado', 'Sistema / Picker', 'Por hora', 'Otro trabajo: huecos de más de 15 min', 'Sin huecos de más de 15 min.', 'Por estantería', 'Por picker', 'Por día', 'Por semana', 'Coste laboral por tarea', '{m}: trabajo {a} / {n} tareas', 'No hay tareas para esta selección.', 'Cerrar sin estado = la tarea no se guarda.'],
    it: ['Sector check', 'KPI', 'Chi l’ha chiesto', 'Ultime registrazioni', 'Annulla l’ultima', 'Annullato.', 'Turno', 'Tutto', 'Tutte le origini', 'Sector check', 'Communication', 'Log', 'Fatto', 'obiettivo {n}', 'Media', 'min per compito', 'Lavoro', 'senza pause ({b} min)', 'Ritmo', 'all’ora', 'stima per {h} h', 'Per stato', 'Sistema / Picker', 'Per ora', 'Altro lavoro: pause oltre 15 min', 'Nessuna pausa oltre 15 min.', 'Per scaffale', 'Per picker', 'Per giorno', 'Per settimana', 'Costo del lavoro per compito', '{m}: lavoro {a} / {n} compiti', 'Nessun compito per questa scelta.', 'Chiudere senza stato = il compito non viene salvato.']
  });

  var t = WSKi18n.t, esc = WSKShell.esc, M = WSKModule, $ = function (id) { return document.getElementById(id); };
  var FIN = ['DONE', 'PARTIAL', 'NOTDONE', 'FULL'], SYM = { DONE: '✓', PARTIAL: '/', NOTDONE: 'X', FULL: '▣' };
  var DEF_RACKS = WSKLoc.expand('D09-D21, D51-D54, D60');
  var m = M.init({ icon: 'training', title: 'TRAINING' });
  var ui = { tab: sessionStorage.getItem('wsk_tr_tab') || 'sector', scope: 'shift', day: null, origin: '' };
  var shift = { start: '16:00', hours: 7, breaks: [15, 30, 15], reset: '16:00' }, target = 125;
  $('main').innerHTML = '<div id="tabs"></div><div id="view"></div>';
  var view = $('view');

  function render() {
    M.tabs($('tabs'), [['sector', t('t_sector')], ['kpi', t('t_kpi')]], ui.tab, function (k) { ui.tab = k; sessionStorage.setItem('wsk_tr_tab', k); render(); });
    (ui.tab === 'sector' ? viewSector : viewKpi)();
  }
  function today() { return M.shiftDay(new Date(), shift.reset); }
  function dur(r) { var a = M.toDate(r.Start), b = M.toDate(r.End); return a && b ? b - a : null; }

  /* ---------- Sector check ---------- */
  function viewSector() {
    WSKStore.tables(['Racks', 'Tasks', 'Users']).then(function (tb) {
      var racks = tb.Racks.rows.map(function (r) { return String(r.RackID || '').toUpperCase(); }).filter(Boolean);
      if (!racks.length) racks = DEF_RACKS;
      var day = today(), mine = tb.Tasks.rows.filter(function (r) { return r.ShiftDay === day && FIN.indexOf(r.Status) > -1; });
      var cnt = {};
      mine.forEach(function (r) { var k = r.RackID || (WSKLoc.parse(r.LocationID) || {}).rack; if (k) cnt[k] = (cnt[k] || 0) + 1; });
      var last = tb.Tasks.rows.filter(function (r) { return r.Origin === 'SECTOR' && r.ShiftDay === day; }).slice(-5).reverse();
      view.innerHTML =
        '<div class="kpis"><div class="kpi hi"><span class="k">' + esc(t('t_done')) + ' · ' + esc(t('today')) + '</span><span class="v">' + mine.length + '</span><span class="s">' + esc(t('t_target', { n: target })) + '</span>' +
        '<div class="prog"><i style="width:' + Math.min(100, mine.length / target * 100).toFixed(1) + '%"></i></div></div></div>' +
        '<div class="squares">' + racks.map(function (r) {
          return '<button type="button" class="sq' + (cnt[r] ? ' has' : '') + '" data-rack="' + esc(r) + '">' + esc(r) + '<small>' + (cnt[r] || 0) + '</small></button>';
        }).join('') + '</div>' +
        '<section class="card" style="margin-top:14px"><h3>' + esc(t('t_last')) + '</h3>' +
        (last.length ? '<ul class="list">' + last.map(function (r) {
          return '<li><span class="loc" style="cursor:default">' + esc(r.RackID) + '</span><span class="grow"><span class="st st-' + esc(r.Status) + '">' + esc(t('st_' + r.Status)) + '</span> <span class="meta">' + esc(t('src_' + (r.Source || 'System'))) + ' · ' + esc(String(r.Start || '').slice(11)) + ' · ' + M.mmss(dur(r)) + '</span></span></li>';
        }).join('') + '</ul><button type="button" class="btn" id="undo" style="width:100%;margin-top:10px">↺ ' + esc(t('t_undo')) + '</button>' : '<p class="empty">' + esc(t('no_rows')) + '</p>') + '</section>';
      view.querySelectorAll('[data-rack]').forEach(function (b) { b.onclick = function () { runTask(b.dataset.rack); }; });
      if ($('undo')) $('undo').onclick = function () {
        WSKStore.deleteRow('Tasks', last[0].TaskID).then(function () { WSKShell.toast(t('t_undone')); viewSector(); });
      };
    });
  }
  function runTask(rack) {
    var start = new Date(), src = 'System', tick;
    var html = '<div class="timer" id="tmr">0:00</div>' +
      '<div class="lbl">' + esc(t('t_who')) + '</div><div class="seg" id="src"><button type="button" data-s="System" aria-pressed="true">' + esc(t('src_System')) + '</button><button type="button" data-s="Picker" aria-pressed="false">' + esc(t('src_Picker')) + '</button></div>' +
      '<div class="stbtns" style="margin-top:12px">' + FIN.map(function (s) {
        return '<button type="button" class="btn s-' + s + '" data-st="' + s + '"><b>' + SYM[s] + '</b>' + esc(t('st_' + s)) + '</button>';
      }).join('') + '</div><p class="small" style="margin-top:10px">' + esc(t('t_close_hint')) + '</p>';
    var p = WSKShell.dialog({
      title: rack, html: html, buttons: [{ label: t('close'), value: null }],
      onClick: function (e, finish) {
        var sb = e.target.closest('[data-s]');
        if (sb) { src = sb.dataset.s; document.querySelectorAll('#src button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === sb)); }); return; }
        var st = e.target.closest('[data-st]');
        if (st) finish(st.dataset.st);
      }
    });
    tick = setInterval(function () { var el = $('tmr'); if (el) el.textContent = M.mmss(Date.now() - start); }, 500);
    p.then(function (status) {
      clearInterval(tick);
      if (!status) return;
      var end = new Date(), s = WSKStore.session();
      return WSKStore.addRow('Tasks', {
        ShiftDay: M.shiftDay(start, shift.reset), Week: M.isoWeek(start), Day: M.dayName(start), Origin: 'SECTOR', RackID: rack, Type: 'REPL',
        Source: src, UserID: s && s.userId, Status: status, Start: M.stamp(start), End: M.stamp(end)
      }).then(function () { WSKShell.toast(rack + ': ' + t('st_' + status) + ' · ' + M.mmss(end - start)); viewSector(); });
    });
  }

  /* ---------- KPI ---------- */
  function money(v) { try { return new Intl.NumberFormat(WSKi18n.get(), { style: 'currency', currency: 'EUR' }).format(v); } catch (e) { return '€ ' + v.toFixed(2); } }
  function viewKpi() {
    WSKStore.tables(['Tasks', 'Budget', 'CostCenters']).then(function (tb) {
      var all = tb.Tasks.rows.filter(function (r) { return !ui.origin || r.Origin === ui.origin; });
      var days = Array.from(new Set(all.map(function (r) { return r.ShiftDay; }).filter(Boolean))).sort().reverse();
      if (!ui.day) ui.day = days.indexOf(today()) > -1 || !days.length ? today() : days[0];
      var head = '<div class="seg" id="scope"><button type="button" data-sc="shift" aria-pressed="' + (ui.scope === 'shift') + '">' + esc(t('t_shift')) + '</button><button type="button" data-sc="all" aria-pressed="' + (ui.scope === 'all') + '">' + esc(t('t_all')) + '</button></div>' +
        '<div class="row" style="margin:10px 0 14px">' +
        (ui.scope === 'shift' ? '<select id="day">' + (days.indexOf(today()) < 0 ? '<option value="' + today() + '">' + today() + ' · ' + esc(t('today')) + '</option>' : '') +
          days.map(function (d) { return '<option value="' + d + '"' + (d === ui.day ? ' selected' : '') + '>' + d + ' · ' + esc(M.dayLabel(M.dayName(M.toDate(d)))) + '</option>'; }).join('') + '</select>' : '') +
        '<select id="org"><option value="">' + esc(t('o_all')) + '</option>' + ['SECTOR', 'COMMS', 'LOG'].map(function (o) { return '<option value="' + o + '"' + (ui.origin === o ? ' selected' : '') + '>' + esc(t('o_' + o)) + '</option>'; }).join('') + '</select></div>';
      var body = ui.scope === 'shift' ? shiftKpi(all.filter(function (r) { return r.ShiftDay === ui.day; })) : allKpi(all);
      view.innerHTML = head + body + costCard(tb, tb.Tasks.rows);
      $('scope').onclick = function (e) { var b = e.target.closest('[data-sc]'); if (b) { ui.scope = b.dataset.sc; viewKpi(); } };
      if ($('day')) $('day').onchange = function () { ui.day = this.value; viewKpi(); };
      $('org').onchange = function () { ui.origin = this.value; ui.day = null; viewKpi(); };
    });
  }
  function count(list, key) {
    var mm = {};
    list.forEach(function (r) { var k = key(r); if (k != null && k !== '') mm[k] = (mm[k] || 0) + 1; });
    return Object.keys(mm).map(function (k) { return [k, mm[k]]; });
  }
  function shiftKpi(list) {
    var fin = list.filter(function (r) { return FIN.indexOf(r.Status) > -1; });
    if (!fin.length) return '<p class="empty">' + esc(t('t_none')) + '</p>';
    var timed = fin.filter(function (r) { return dur(r) != null; }).sort(function (a, b) { return String(a.Start).localeCompare(String(b.Start)); });
    var avg = timed.length ? timed.reduce(function (a, r) { return a + dur(r); }, 0) / timed.length : null;
    var span = timed.length ? M.toDate(timed[timed.length - 1].End) - M.toDate(timed[0].Start) : 0;
    var brk = shift.breaks.reduce(function (a, b) { return a + b; }, 0), net = Math.max(span - brk * 60000, 0);
    var pace = net > 0 ? fin.length / (net / 3600000) : 0;
    var gaps = [];
    for (var i = 1; i < timed.length; i++) {
      var g = M.toDate(timed[i].Start) - M.toDate(timed[i - 1].End);
      if (g > 15 * 60000) gaps.push([String(timed[i - 1].End).slice(11) + '–' + String(timed[i].Start).slice(11), Math.round(g / 60000)]);
    }
    var startH = parseInt(shift.start, 10) || 0;
    var hours = count(timed, function (r) { return String(r.Start).slice(11, 13); })
      .sort(function (a, b) { return ((+a[0] - startH + 24) % 24) - ((+b[0] - startH + 24) % 24); })
      .map(function (h) { return [h[0] + ':00', h[1]]; });
    var racks = {};
    fin.forEach(function (r) { var k = r.RackID || (WSKLoc.parse(r.LocationID) || {}).rack || '?'; (racks[k] = racks[k] || []).push(r); });
    var rackRows = Object.keys(racks).sort().map(function (k) {
      var d = racks[k].map(dur).filter(function (x) { return x != null; });
      return [esc(k), racks[k].length, d.length ? '⌀ ' + (d.reduce(function (a, b) { return a + b; }, 0) / d.length / 60000).toFixed(1) + ' ' + t('min') : ''];
    });
    return '<div class="kpis">' +
      '<div class="kpi hi"><span class="k">' + esc(t('t_done')) + '</span><span class="v">' + fin.length + '</span><span class="s">' + esc(t('t_target', { n: target })) + ' · ' + Math.round(fin.length / target * 100) + '%</span><div class="prog"><i style="width:' + Math.min(100, fin.length / target * 100).toFixed(1) + '%"></i></div></div>' +
      '<div class="kpi"><span class="k">' + esc(t('t_avg')) + '</span><span class="v">' + (avg != null ? (avg / 60000).toFixed(1) : '—') + '</span><span class="s">' + esc(t('t_per')) + '</span></div>' +
      '<div class="kpi"><span class="k">' + esc(t('t_work')) + '</span><span class="v">' + M.mmss(net).replace(/:\d\d$/, '') + '</span><span class="s">' + esc(t('t_net', { b: brk })) + '</span></div>' +
      '<div class="kpi"><span class="k">' + esc(t('t_pace')) + '</span><span class="v">' + pace.toFixed(1) + '</span><span class="s">' + esc(t('t_ph')) + ' · ' + esc(t('t_proj', { h: shift.hours })) + ': ' + Math.round(pace * shift.hours) + '</span></div></div>' +
      '<section class="card"><h3>' + esc(t('t_status')) + '</h3>' + M.bars(FIN.map(function (s) { return [esc(SYM[s] + ' ' + t('st_' + s)), fin.filter(function (r) { return r.Status === s; }).length]; })) +
      '<h3 style="margin-top:14px">' + esc(t('t_source')) + '</h3>' + M.bars(count(fin, function (r) { return r.Source || 'System'; }).map(function (x) { return [esc(t('src_' + x[0])), x[1]]; })) + '</section>' +
      '<section class="card"><h3>' + esc(t('t_hours')) + '</h3>' + (hours.length ? M.bars(hours) : '<p class="empty">—</p>') + '</section>' +
      '<section class="card"><h3>' + esc(t('t_gaps')) + '</h3>' + (gaps.length ? M.bars(gaps, { fmt: function (v) { return v + ' ' + t('min'); } }) : '<p class="empty">' + esc(t('t_nogaps')) + '</p>') + '</section>' +
      '<section class="card"><h3>' + esc(t('t_racks')) + '</h3>' + M.bars(rackRows) + '</section>';
  }
  function allKpi(list) {
    var fin = list.filter(function (r) { return FIN.indexOf(r.Status) > -1; });
    if (!list.length) return '<p class="empty">' + esc(t('t_none')) + '</p>';
    var top = function (rows, n) { return rows.sort(function (a, b) { return b[1] - a[1]; }).slice(0, n).map(function (x) { return [esc(x[0]), x[1]]; }); };
    var dayRows = count(list, function (r) { return r.Day || (r.ShiftDay ? M.dayName(M.toDate(r.ShiftDay)) : null); });
    var order = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    dayRows.sort(function (a, b) { return order.indexOf(a[0]) - order.indexOf(b[0]); });
    return '<div class="kpis"><div class="kpi hi"><span class="k">' + esc(t('t_done')) + '</span><span class="v">' + WSKShell.num(fin.length) + '</span><span class="s">/ ' + WSKShell.num(list.length) + '</span></div></div>' +
      '<section class="card"><h3>' + esc(t('t_status')) + '</h3>' + M.bars(['WAITING', 'PROGRESS'].concat(FIN).map(function (s) { return [esc(t('st_' + s)), list.filter(function (r) { return r.Status === s; }).length]; }).filter(function (x) { return x[1]; })) + '</section>' +
      '<section class="card"><h3>' + esc(t('t_racks')) + '</h3>' + M.bars(count(list, function (r) { return r.RackID || (WSKLoc.parse(r.LocationID) || {}).rack; }).sort(function (a, b) { return a[0].localeCompare(b[0]); }).map(function (x) { return [esc(x[0]), x[1]]; })) + '</section>' +
      '<section class="card"><h3>' + esc(t('t_pickers')) + '</h3>' + (function (r) { return r.length ? M.bars(top(r, 15)) : '<p class="empty">—</p>'; })(count(list, function (r) { return r.PickerNo; })) + '</section>' +
      '<section class="card"><h3>' + esc(t('t_days')) + '</h3>' + M.bars(dayRows.map(function (x) { return [esc(M.dayLabel(x[0])), x[1]]; })) + '</section>' +
      '<section class="card"><h3>' + esc(t('t_weeks')) + '</h3>' + M.bars(count(list, function (r) { return r.Week; }).sort(function (a, b) { return a[0].localeCompare(b[0]); }).map(function (x) { return [esc(x[0]), x[1]]; })) + '</section>';
  }
  /* labour cost per task = labour entries of the month (Budget) / finished tasks of that month (all sources) */
  function costCard(tb, tasks) {
    var month = (ui.scope === 'shift' && ui.day ? ui.day : today()).slice(0, 7);
    var labor = tb.CostCenters.rows.filter(function (c) { return /LABOR/i.test(c.Kind || ''); }).map(function (c) { return c.CostCenterID; });
    var amt = tb.Budget.rows.filter(function (b) { return labor.indexOf(b.CostCenterID) > -1 && String(b.Date || '').slice(0, 7) === month; })
      .reduce(function (a, b) { return a + (+b.Amount || 0); }, 0);
    var n = tasks.filter(function (r) { return FIN.indexOf(r.Status) > -1 && String(r.ShiftDay || '').slice(0, 7) === month; }).length;
    return '<section class="card"><h3>' + esc(t('t_cost')) + '</h3><div class="kpis"><div class="kpi"><span class="k">' + esc(month) + '</span><span class="v">' +
      (n && amt ? money(amt / n) : '—') + '</span><span class="s">' + esc(t('t_cost_s', { m: month, a: money(amt), n: n })) + '</span></div></div></section>';
  }

  m.ready.then(function () {
    return Promise.all([WSKStore.table('Shifts'), WSKStore.setting('ShiftTarget', 125), WSKStore.table('KPI')]);
  }).then(function (r) {
    var s = r[0].rows[0];
    if (s) {
      shift.start = s.Start || shift.start; shift.reset = s.DayResetAt || shift.start; shift.hours = +s.WorkHours || shift.hours;
      var b = String(s.Breaks || '').split(/[^\d]+/).filter(Boolean).map(Number);
      if (b.length) shift.breaks = b;
    }
    var k = r[2].rows.find(function (x) { return x.Measure === 'COUNT' && x.Target; });
    target = +(k ? k.Target : r[1]) || 125;
    render();
  });
})();
