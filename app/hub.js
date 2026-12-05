/* WSK Toolbox — hub: modules + what is loaded on this device. No language picker here (sign-in only). */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var t = WSKi18n.t, esc = WSKShell.esc, S = WSKShell;
  var sess = WSKStore.session();
  if (!sess) { location.replace('index.html'); return; }

  /* phases follow the build order: 2 Warehouse, 3 barcode in Communication, 4 Training,
     5 Communication, 6 laptop server, 7 Coffeeshop finder, 8 Budget, 9 own database */
  var MODULES = [
    { id: 'warehouse', title: 'WAREHOUSE ARCHITECTURE', desc: 'd_wh', phase: 2, old: 'https://g4row.github.io/wsk/', show: ['Racks', 'Locations', 'Stock'] },
    { id: 'training', title: 'TRAINING', desc: 'd_tr', phase: 4, old: null, show: ['Tasks', 'KPI'] },
    { id: 'comms', title: 'COMMUNICATION', desc: 'd_co', phase: 5, old: 'https://g4row.github.io/rep2/', show: ['Tasks', 'Notes'] },
    { id: 'places', title: 'COFFEESHOP FINDER', desc: 'd_cf', phase: 7, old: 'https://g4row.github.io/g4r2o0w/', show: ['Places', 'Routes'] },
    { id: 'budget', title: 'BUDGET', desc: 'd_bu', phase: 8, old: null, show: ['CostCenters', 'Budget', 'Projects'] }
  ];
  var GROUPS = [['core', 'Core'], ['warehouse', 'Warehouse'], ['training', 'Training'], ['comms', 'Communication'], ['places', 'Coffeeshop finder'], ['budget', 'Budget']];
  var last = null;

  var mode = S.modeButton($('btnMode'));
  $('btnMenu').innerHTML = S.ICON.menu;
  $('userChip').textContent = sess.user;
  $('dev').textContent = t('device') + ' ' + WSKStore.device();

  /* ---------- tiles ---------- */
  function renderTiles() {
    var counts = {};
    (last ? last.tables : []).forEach(function (x) { counts[x.name] = x.rows; });
    $('tiles').innerHTML = MODULES.map(function (m) {
      var meta = m.show.map(function (n) { return '<span>' + esc(n) + ' <b>' + S.num(counts[n] || 0) + '</b></span>'; }).join('');
      return '<article class="tile">' +
        '<button type="button" class="tile-main" data-m="' + m.id + '">' +
          '<div class="tile-t">[ ' + esc(m.title) + ' ]</div>' +
          '<div class="tile-d">' + esc(t(m.desc)) + '</div>' +
          '<div class="tile-m">' + meta + '</div>' +
        '</button>' +
        '<div class="tile-f"><span class="tag">' + esc(t('phase', { n: m.phase })) + '</span>' +
          (m.old ? '<a href="' + m.old + '" target="_blank" rel="noopener">' + esc(t('old')) + '</a>' : '<span></span>') +
        '</div></article>';
    }).join('');
  }
  $('tiles').addEventListener('click', function (e) {
    var b = e.target.closest('[data-m]');
    if (!b) return;
    var m = MODULES.find(function (x) { return x.id === b.dataset.m; });
    S.toast(t('soon_toast', { m: m.title, p: t('phase', { n: m.phase }) }));
  });

  /* ---------- data panel (size meter) ---------- */
  function renderData() {
    if (!last) return;
    var st = last.storage, src = last.source, html = '';
    html += '<dl class="kv"><dt>' + esc(t('src')) + '</dt><dd>' +
      esc(src && src.fileName ? src.fileName + ' · ' + S.bytes(src.size) : t('src_none')) +
      (src && src.loadedAt ? '<br><span class="small">' + esc(t('loaded', { d: S.when(src.loadedAt) })) + '</span>' : '') + '</dd>';
    html += '<dt>' + esc(t('data')) + '</dt><dd>' + esc(t('tables_n', { n: last.tables.filter(function (x) { return x.present; }).length, r: S.num(last.rows) })) + '</dd></dl>';

    if (st && st.quota) {
      var pct = Math.min(100, st.usage / st.quota * 100);
      html += '<div class="small">' + esc(t('storage', { u: S.bytes(st.usage), q: S.bytes(st.quota) })) + '</div>' +
        '<div class="meter" aria-hidden="true"><i style="width:' + pct.toFixed(2) + '%"></i></div>';
    }
    html += '<div class="small">' + esc(st && st.persisted ? t('persist_ok') : t('persist_no')) + '</div>';

    (last.warn || []).forEach(function (w) { html += '<p class="warn">' + esc(t('warn_rows', { t: w.name, n: S.num(w.rows) })) + '</p>'; });

    html += '<div style="margin-top:12px">';
    GROUPS.forEach(function (g) {
      var list = last.tables.filter(function (x) { return x.modules[0] === g[0]; });
      var sum = list.reduce(function (a, x) { return a + (x.grid ? 0 : x.rows); }, 0);
      html += '<details class="grp"><summary><span>' + esc(g[1]) + '</span><span>' + S.num(sum) + '</span></summary><table class="tbl"><tbody>' +
        list.map(function (x) {
          return '<tr class="' + (x.present ? '' : 'none') + '"><td>' + esc(x.name) + (x.grid ? ' (grid)' : '') + '</td><td>' + (x.present ? S.num(x.rows) : '—') + '</td></tr>';
        }).join('') + '</tbody></table></details>';
    });
    if (last.extra.length) {
      html += '<details class="grp"><summary><span>' + esc(t('other')) + '</span><span>' + last.extra.length + '</span></summary><table class="tbl"><tbody>' +
        last.extra.map(function (x) { return '<tr><td>' + esc(x.name) + '</td><td>' + S.num(x.rows) + '</td></tr>'; }).join('') + '</tbody></table></details>';
    }
    html += '</div>';
    $('dataBody').innerHTML = html;
  }
  function refresh() {
    return Promise.all([WSKStore.stats(), WSKStore.setting('WarnRowsPerSheet', 50000)]).then(function (r) {
      last = r[0];
      var limit = parseInt(r[1], 10) || 50000;
      last.warn = last.tables.filter(function (x) { return !x.grid && x.rows > limit; });
      renderTiles();
      renderData();
    }).catch(function (err) {
      $('dataBody').innerHTML = '<p class="warn">' + esc(t('err_generic', { e: err && err.message ? err.message : err })) + '</p>';
    });
  }

  /* ---------- actions ---------- */
  function save() {
    return WSKStore.saveExcel().then(function () { S.toast(t('saved')); })
      .catch(function (err) { S.toast(t('err_generic', { e: err && err.message ? err.message : err })); throw err; });
  }
  function load() {
    S.dialog({ title: t('load'), html: '<p>' + esc(t('load_q')) + '</p>', buttons: [
      { label: t('cancel'), value: null }, { label: t('yes'), value: 'ok', cls: 'primary' }
    ] }).then(function (v) { if (v) { $('file').value = ''; $('file').click(); } });
  }
  $('file').addEventListener('change', function () {
    var f = this.files && this.files[0];
    if (!f) return;
    S.toast(t('loading'));
    WSKStore.parseFile(f).then(function (p) {
      return WSKStore.replaceAll(p).then(function () { S.toast(t('replaced', { file: p.fileName })); return refresh(); });
    }).catch(function () { S.toast(t('file_err')); });
  });
  function signOut() {
    S.dialog({ title: t('out'), html: '<p>' + esc(t('out_q')) + '</p>', buttons: [
      { label: t('out_save'), value: 'save', cls: 'primary' },
      { label: t('out_now'), value: 'now', cls: 'danger' },
      { label: t('cancel'), value: null }
    ] }).then(function (v) {
      if (!v) return;
      var p = v === 'save' ? save() : Promise.resolve();
      // give the download a moment to start before the data is cleared
      p.then(function () { return new Promise(function (r) { setTimeout(r, v === 'save' ? 900 : 0); }); })
        .then(WSKStore.signOut)
        .then(function () { location.replace('index.html'); })
        .catch(function () { /* save failed: stay signed in */ });
    });
  }

  /* ---------- menu ---------- */
  function menu(open) {
    $('menu').hidden = !open;
    $('btnMenu').setAttribute('aria-expanded', String(open));
  }
  $('btnMenu').addEventListener('click', function (e) { e.stopPropagation(); menu($('menu').hidden); });
  document.addEventListener('click', function (e) { if (!e.target.closest('.menu-wrap')) menu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menu(false); });
  $('menu').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (!b) return;
    menu(false);
    if (b.dataset.act === 'save') save().catch(function () {});
    if (b.dataset.act === 'load') load();
    if (b.dataset.act === 'out') signOut();
  });
  $('save').addEventListener('click', function () { save().catch(function () {}); });
  $('load').addEventListener('click', load);

  WSKi18n.apply();
  mode.render();
  renderTiles();
  refresh();
})();
