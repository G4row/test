/* WSK Toolbox — BUDGET: how the warehouse spends money. Month view (1st – last), fixed costs with "+" to mark
   paid, unpaid fixed costs carry over, cost centres, entries, project fund, labour cost per task. */
(function () {
  'use strict';
  WSKi18n.list('b_plan b_spent b_left b_unpaid b_fixed b_paid b_open b_overdue b_centers b_entries b_new b_cc b_amount b_desc b_project b_projects b_saved b_labor b_labor_s b_need b_pay b_month', {
    hr: ['Plan', 'Potrošeno', 'Ostalo', 'Neplaćeno', 'Fiksni troškovi', 'plaćeno', 'otvoreno', 'Zaostalo iz prošlih mjeseci', 'Mjesta troška', 'Unosi', 'Novi unos', 'Mjesto troška', 'Iznos', 'Opis', 'Projekt', 'Projekti', 'skupljeno', 'Rad po zadatku', 'rad {a} / {n} zadataka', 'Datum, mjesto troška i iznos su obavezni.', 'Plati', 'Mjesec'],
    en: ['Plan', 'Spent', 'Left', 'Unpaid', 'Fixed costs', 'paid', 'open', 'Overdue from earlier months', 'Cost centres', 'Entries', 'New entry', 'Cost centre', 'Amount', 'Description', 'Project', 'Projects', 'saved', 'Labour per task', 'labour {a} / {n} tasks', 'Date, cost centre and amount are required.', 'Pay', 'Month'],
    nl: ['Plan', 'Uitgegeven', 'Over', 'Onbetaald', 'Vaste kosten', 'betaald', 'open', 'Achterstand uit eerdere maanden', 'Kostenplaatsen', 'Boekingen', 'Nieuwe boeking', 'Kostenplaats', 'Bedrag', 'Omschrijving', 'Project', 'Projecten', 'gespaard', 'Loon per taak', 'loon {a} / {n} taken', 'Datum, kostenplaats en bedrag zijn verplicht.', 'Betalen', 'Maand'],
    pl: ['Plan', 'Wydano', 'Zostało', 'Niezapłacone', 'Koszty stałe', 'zapłacone', 'otwarte', 'Zaległe z poprzednich miesięcy', 'Miejsca kosztów', 'Wpisy', 'Nowy wpis', 'Miejsce kosztów', 'Kwota', 'Opis', 'Projekt', 'Projekty', 'zebrano', 'Praca na zadanie', 'praca {a} / {n} zadań', 'Data, miejsce kosztów i kwota są wymagane.', 'Zapłać', 'Miesiąc'],
    pt: ['Plano', 'Gasto', 'Resta', 'Por pagar', 'Custos fixos', 'pago', 'em aberto', 'Em atraso de meses anteriores', 'Centros de custo', 'Registos', 'Novo registo', 'Centro de custo', 'Valor', 'Descrição', 'Projeto', 'Projetos', 'juntado', 'Mão de obra por tarefa', 'mão de obra {a} / {n} tarefas', 'Data, centro de custo e valor são obrigatórios.', 'Pagar', 'Mês'],
    et: ['Plaan', 'Kulutatud', 'Alles', 'Maksmata', 'Püsikulud', 'makstud', 'avatud', 'Võlgnevus varasematest kuudest', 'Kulukohad', 'Kanded', 'Uus kanne', 'Kulukoht', 'Summa', 'Kirjeldus', 'Projekt', 'Projektid', 'kogutud', 'Tööjõud ülesande kohta', 'töö {a} / {n} ülesannet', 'Kuupäev, kulukoht ja summa on kohustuslikud.', 'Maksa', 'Kuu'],
    es: ['Plan', 'Gastado', 'Queda', 'Sin pagar', 'Costes fijos', 'pagado', 'pendiente', 'Atrasado de meses anteriores', 'Centros de coste', 'Apuntes', 'Nuevo apunte', 'Centro de coste', 'Importe', 'Descripción', 'Proyecto', 'Proyectos', 'ahorrado', 'Mano de obra por tarea', 'mano de obra {a} / {n} tareas', 'La fecha, el centro de coste y el importe son obligatorios.', 'Pagar', 'Mes'],
    it: ['Piano', 'Speso', 'Resta', 'Non pagato', 'Costi fissi', 'pagato', 'aperto', 'Arretrati dei mesi precedenti', 'Centri di costo', 'Registrazioni', 'Nuova registrazione', 'Centro di costo', 'Importo', 'Descrizione', 'Progetto', 'Progetti', 'accantonato', 'Lavoro per compito', 'lavoro {a} / {n} compiti', 'Data, centro di costo e importo sono obbligatori.', 'Paga', 'Mese']
  });

  var t = WSKi18n.t, esc = WSKShell.esc, M = WSKModule, $ = function (id) { return document.getElementById(id); };
  var m = M.init({ icon: 'budget', title: 'BUDGET' });
  var now = new Date(), cur = 'EUR';
  var ui = { month: now.getFullYear() + '-' + M.pad(now.getMonth() + 1) };
  var data = {};
  $('main').innerHTML = '<div class="monbar"><button type="button" class="btn" id="prev" aria-label="‹">‹</button><input type="month" id="mon"><button type="button" class="btn" id="next" aria-label="›">›</button></div><div id="view"></div><button type="button" class="fab" id="fab" aria-label="+">+</button>';
  var view = $('view');

  function money(v) { try { return new Intl.NumberFormat(WSKi18n.get(), { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(v || 0); } catch (e) { return (v || 0).toFixed(0) + ' ' + cur; } }
  function money2(v) { try { return new Intl.NumberFormat(WSKi18n.get(), { style: 'currency', currency: cur }).format(v || 0); } catch (e) { return (v || 0).toFixed(2) + ' ' + cur; } }
  function shift(mon, d) { var y = +mon.slice(0, 4), mm = +mon.slice(5, 7) - 1 + d; return new Date(y, mm, 1).getFullYear() + '-' + M.pad(((mm % 12) + 12) % 12 + 1); }
  function inMonth(r, mon) { return String(r.Date || '').slice(0, 7) === mon; }
  function paidYes(r) { return String(r.Paid || '').toUpperCase() !== 'NO'; }

  function load() {
    return WSKStore.tables(['CostCenters', 'Budget', 'Projects', 'Tasks']).then(function (tb) { data = tb; });
  }
  function render() {
    $('mon').value = ui.month;
    var mon = ui.month, cc = data.CostCenters.rows, all = data.Budget.rows, entries = all.filter(function (r) { return inMonth(r, mon); });
    var ccBy = {};
    cc.forEach(function (c) { ccBy[c.CostCenterID] = c; });
    var plan = cc.reduce(function (a, c) { return a + (+c.MonthlyBudget || 0); }, 0);
    var spent = entries.filter(paidYes).reduce(function (a, r) { return a + (+r.Amount || 0); }, 0);
    var open = entries.filter(function (r) { return !paidYes(r); }).reduce(function (a, r) { return a + (+r.Amount || 0); }, 0);

    /* fixed costs: paid this month? unpaid months before carry over */
    var fixed = cc.filter(function (c) { return /FIXED/i.test(c.Kind || ''); });
    var first = all.map(function (r) { return String(r.Date || '').slice(0, 7); }).filter(Boolean).sort()[0] || mon;
    var overdue = [];
    fixed.forEach(function (c) {
      for (var mm = first, k = 0; mm < mon && k < 24; mm = shift(mm, 1), k++) {
        var paid = all.some(function (r) { return r.CostCenterID === c.CostCenterID && inMonth(r, mm) && paidYes(r); });
        if (!paid) overdue.push({ cc: c, month: mm });
      }
    });
    all.forEach(function (r) { if (!paidYes(r) && String(r.Date || '').slice(0, 7) < mon) overdue.push({ entry: r, cc: ccBy[r.CostCenterID] || {}, month: String(r.Date).slice(0, 7) }); });
    var overSum = overdue.reduce(function (a, o) { return a + (o.entry ? +o.entry.Amount || 0 : +o.cc.MonthlyBudget || 0); }, 0);

    /* labour per task (links to Training: same Tasks table) */
    var labor = entries.filter(function (r) { return /LABOR/i.test((ccBy[r.CostCenterID] || {}).Kind || ''); }).reduce(function (a, r) { return a + (+r.Amount || 0); }, 0);
    var tasks = data.Tasks.rows.filter(function (r) { return ['DONE', 'PARTIAL', 'NOTDONE', 'FULL'].indexOf(r.Status) > -1 && String(r.ShiftDay || '').slice(0, 7) === mon; }).length;

    var html = '<div class="kpis">' +
      '<div class="kpi"><span class="k">' + esc(t('b_plan')) + '</span><span class="v money">' + money(plan) + '</span></div>' +
      '<div class="kpi hi"><span class="k">' + esc(t('b_spent')) + '</span><span class="v money">' + money(spent) + '</span><div class="prog"><i style="width:' + (plan ? Math.min(100, spent / plan * 100) : 0).toFixed(1) + '%"></i></div></div>' +
      '<div class="kpi"><span class="k">' + esc(t('b_left')) + '</span><span class="v money">' + money(plan - spent - open) + '</span></div>' +
      '<div class="kpi"><span class="k">' + esc(t('b_unpaid')) + '</span><span class="v money unpaid">' + money(open + overSum) + '</span></div>' +
      '<div class="kpi"><span class="k">' + esc(t('b_labor')) + '</span><span class="v money">' + (tasks && labor ? money2(labor / tasks) : '—') + '</span><span class="s">' + esc(t('b_labor_s', { a: money(labor), n: tasks })) + '</span></div></div>';

    html += '<section class="card"><h3>' + esc(t('b_fixed')) + '</h3><ul class="list">' + fixed.map(function (c) {
      var e = entries.find(function (r) { return r.CostCenterID === c.CostCenterID; }), paid = e && paidYes(e);
      return '<li><span class="grow"><b>' + esc(c.Name) + '</b><br><span class="meta money">' + money(+c.MonthlyBudget) + '</span></span>' +
        (paid ? '<span class="paid">✓ ' + esc(t('b_paid')) + '</span>' : '<button type="button" class="btn plus" data-fix="' + esc(c.CostCenterID) + '" data-m="' + mon + '"' + (e ? ' data-e="' + esc(e.EntryID) + '"' : '') + ' aria-label="' + esc(t('b_paid')) + '">+</button>') + '</li>';
    }).join('') + '</ul>';
    if (overdue.length) {
      html += '<div class="lbl" style="margin-top:12px">' + esc(t('b_overdue')) + '</div><ul class="list">' + overdue.map(function (o) {
        return '<li><span class="grow"><b>' + esc(o.cc.Name || o.entry && o.entry.Description || '') + '</b> <span class="unpaid">· ' + esc(o.month) + '</span><br><span class="meta money">' + money(o.entry ? +o.entry.Amount : +o.cc.MonthlyBudget) + '</span></span>' +
          '<button type="button" class="btn plus" ' + (o.entry ? 'data-pay="' + esc(o.entry.EntryID) + '"' : 'data-fix="' + esc(o.cc.CostCenterID) + '" data-m="' + o.month + '"') + '>' + esc(t('b_pay')) + '</button></li>';
      }).join('') + '</ul>';
    }
    html += '</section>';

    html += '<section class="card"><h3>' + esc(t('b_centers')) + '</h3>' + M.bars(cc.map(function (c) {
      var s = entries.filter(function (r) { return r.CostCenterID === c.CostCenterID; }).reduce(function (a, r) { return a + (+r.Amount || 0); }, 0);
      return [esc(c.Name), s, '/ ' + money(+c.MonthlyBudget)];
    }), { fmt: money }) + '</section>';

    html += '<section class="card"><h3>' + esc(t('b_entries')) + '</h3>' + (entries.length ? '<ul class="list">' + entries.slice().sort(function (a, b) { return String(b.Date).localeCompare(String(a.Date)); }).map(function (r) {
      var p = data.Projects.rows.find(function (x) { return x.ProjectID === r.ProjectID; });
      return '<li><span class="grow"><b>' + esc(r.Description || (ccBy[r.CostCenterID] || {}).Name || '') + '</b><br><span class="meta">' + esc(r.Date) + ' · ' + esc((ccBy[r.CostCenterID] || {}).Name || r.CostCenterID) + (p ? ' · ' + esc(p.Name) : '') + '</span></span>' +
        '<button type="button" class="btn plus ' + (paidYes(r) ? 'paid' : 'unpaid') + '" data-toggle="' + esc(r.EntryID) + '">' + money(+r.Amount) + '</button>' +
        '<button type="button" class="btn plus danger" data-del="' + esc(r.EntryID) + '" aria-label="' + esc(t('del')) + '">✕</button></li>';
    }).join('') + '</ul>' : '<p class="empty">' + esc(t('no_rows')) + '</p>') + '</section>';

    html += '<section class="card"><h3>' + esc(t('b_projects')) + '</h3>' + (data.Projects.rows.length ? data.Projects.rows.map(function (p) {
      var saved = all.filter(function (r) { return r.ProjectID === p.ProjectID && paidYes(r); }).reduce(function (a, r) { return a + (+r.Amount || 0); }, 0);
      return '<div style="margin-bottom:12px"><div class="row" style="justify-content:space-between"><b style="flex:1">' + esc(p.Name) + '</b><span class="st st-' + (p.Status === 'DONE' ? 'DONE' : p.Status === 'ACTIVE' ? 'PROGRESS' : 'WAITING') + '" style="flex:0 0 auto">' + esc(p.Status || '') + '</span></div>' +
        '<div class="meta money">' + money(saved) + ' ' + esc(t('b_saved')) + ' / ' + money(+p.Budget) + '</div><div class="prog"><i style="width:' + (p.Budget ? Math.min(100, saved / p.Budget * 100) : 0).toFixed(1) + '%"></i></div></div>';
    }).join('') : '<p class="empty">' + esc(t('no_rows')) + '</p>') + '</section>';
    view.innerHTML = html;
  }

  view.addEventListener('click', function (e) {
    var fx = e.target.closest('[data-fix]'), pay = e.target.closest('[data-pay]'), tg = e.target.closest('[data-toggle]'), del = e.target.closest('[data-del]');
    var done = function () { return load().then(render); };
    if (fx) {
      if (fx.dataset.e) { WSKStore.updateRow('Budget', fx.dataset.e, { Paid: 'YES' }).then(done); return; }
      var c = data.CostCenters.rows.find(function (x) { return x.CostCenterID === fx.dataset.fix; }), mon = fx.dataset.m;
      var d = mon === M.ymd(new Date()).slice(0, 7) ? M.ymd(new Date()) : mon + '-01';
      WSKStore.addRow('Budget', { Date: d, CostCenterID: c.CostCenterID, Description: c.Name + ' ' + mon, Amount: +c.MonthlyBudget || 0, Paid: 'YES' }).then(done);
    } else if (pay) WSKStore.updateRow('Budget', pay.dataset.pay, { Paid: 'YES' }).then(done);
    else if (tg) WSKStore.updateRow('Budget', tg.dataset.toggle, function (r) { return { Paid: paidYes(r) ? 'NO' : 'YES' }; }).then(done);
    else if (del) WSKStore.deleteRow('Budget', del.dataset.del).then(done);
  });
  $('prev').onclick = function () { ui.month = shift(ui.month, -1); render(); };
  $('next').onclick = function () { ui.month = shift(ui.month, 1); render(); };
  $('mon').onchange = function () { if (this.value) { ui.month = this.value; render(); } };
  $('fab').onclick = function () {
    var today = M.ymd(new Date()), d = today.slice(0, 7) === ui.month ? today : ui.month + '-01';
    var html = '<label class="field2"><span class="lbl">' + esc(t('date')) + '</span><input type="date" id="ed" value="' + d + '"></label>' +
      '<label class="field2"><span class="lbl">' + esc(t('b_cc')) + '</span><select id="ec">' + data.CostCenters.rows.map(function (c) { return '<option value="' + esc(c.CostCenterID) + '">' + esc(c.Name) + '</option>'; }).join('') + '</select></label>' +
      '<label class="field2"><span class="lbl">' + esc(t('b_amount')) + '</span><input type="number" id="ea" min="0" step="0.01" inputmode="decimal"></label>' +
      '<label class="field2"><span class="lbl">' + esc(t('b_desc')) + '</span><input type="text" id="ex" maxlength="120"></label>' +
      '<label class="field2"><span class="lbl">' + esc(t('b_project')) + '</span><select id="ep"><option value="">—</option>' + data.Projects.rows.map(function (p) { return '<option value="' + esc(p.ProjectID) + '">' + esc(p.Name) + '</option>'; }).join('') + '</select></label>' +
      '<label class="row" style="gap:10px"><input type="checkbox" id="eok" checked style="flex:0 0 22px;height:22px"><span>' + esc(t('b_paid')) + '</span></label>';
    WSKShell.dialog({ title: t('b_new'), html: html, buttons: [{ label: t('cancel'), value: null }, { label: t('save'), value: 1, cls: 'primary' }] }).then(function (v) {
      if (!v) return;
      var row = { Date: $('ed').value, CostCenterID: $('ec').value, Amount: parseFloat($('ea').value), Description: $('ex').value.trim() || null, ProjectID: $('ep').value || null, Paid: $('eok').checked ? 'YES' : 'NO' };
      if (!row.Date || !row.CostCenterID || isNaN(row.Amount)) { WSKShell.toast(t('b_need')); return; }
      if (row.Date.slice(0, 7) !== ui.month) ui.month = row.Date.slice(0, 7);
      WSKStore.addRow('Budget', row).then(load).then(function () { WSKShell.toast(t('saved_ok')); render(); });
    });
  };

  m.ready.then(function () { return WSKStore.setting('Currency', 'EUR'); }).then(function (c) { cur = String(c || 'EUR').toUpperCase(); }).then(load).then(render);
})();
