/* WSK Toolbox — hub: only module icons with names. Data, Excel and sign-out live in the menu. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var t = WSKi18n.t, esc = WSKShell.esc, S = WSKShell;
  var sess = WSKStore.session();
  if (!sess) { location.replace('index.html'); return; }

  var MODULES = [
    { href: 'warehouse.html', icon: 'warehouse', name: 'WAREHOUSE ARCHITECTURE' },
    { href: 'training.html', icon: 'training', name: 'TRAINING' },
    { href: 'comms.html', icon: 'comms', name: 'COMMUNICATION' },
    { href: 'coffeeshop.html', icon: 'places', name: 'COFFEESHOP FINDER' },
    { href: 'budget.html', icon: 'budget', name: 'BUDGET' }
  ];
  var GROUPS = [['core', 'Core'], ['warehouse', 'Warehouse'], ['training', 'Training'], ['comms', 'Communication'], ['places', 'Coffeeshop finder'], ['budget', 'Budget']];

  var mode = S.modeButton($('btnMode'));
  $('btnMenu').innerHTML = S.ICON.menu;
  $('userChip').textContent = sess.user;

  $('apps').innerHTML = MODULES.map(function (m) {
    return '<a class="app" href="' + m.href + '"><span class="app-i">' + S.ICON[m.icon] + '</span><span class="app-n">' + esc(m.name) + '</span></a>';
  }).join('');

  /* ---------- data dialog (source, tables, storage) ---------- */
  function dataHtml(st, limit) {
    var src = st.source, sto = st.storage, html = '<dl class="kv"><dt>' + esc(t('src')) + '</dt><dd>' +
      esc(src && src.fileName ? src.fileName + ' · ' + S.bytes(src.size) : t('src_none')) +
      (src && src.loadedAt ? '<br><span class="small">' + esc(t('loaded', { d: S.when(src.loadedAt) })) + '</span>' : '') + '</dd>' +
      '<dt>' + esc(t('data')) + '</dt><dd>' + esc(t('tables_n', { n: st.tables.filter(function (x) { return x.present; }).length, r: S.num(st.rows) })) + '</dd>' +
      '<dt>' + esc(t('device')) + '</dt><dd>' + esc(WSKStore.device()) + '</dd></dl>';
    if (sto && sto.quota) {
      html += '<div class="small">' + esc(t('storage', { u: S.bytes(sto.usage), q: S.bytes(sto.quota) })) + '</div>' +
        '<div class="meter" aria-hidden="true"><i style="width:' + Math.min(100, sto.usage / sto.quota * 100).toFixed(2) + '%"></i></div>';
    }
    html += '<div class="small">' + esc(sto && sto.persisted ? t('persist_ok') : t('persist_no')) + '</div>';
    st.tables.filter(function (x) { return !x.grid && x.rows > limit; }).forEach(function (w) {
      html += '<p class="warn">' + esc(t('warn_rows', { t: w.name, n: S.num(w.rows) })) + '</p>';
    });
    html += '<div style="margin-top:12px">';
    GROUPS.forEach(function (g) {
      var list = st.tables.filter(function (x) { return x.modules[0] === g[0]; });
      var sum = list.reduce(function (a, x) { return a + (x.grid ? 0 : x.rows); }, 0);
      html += '<details class="grp"><summary><span>' + esc(g[1]) + '</span><span>' + S.num(sum) + '</span></summary><table class="tbl"><tbody>' +
        list.map(function (x) {
          return '<tr class="' + (x.present ? '' : 'none') + '"><td>' + esc(x.name) + (x.grid ? ' (grid)' : '') + '</td><td>' + (x.present ? S.num(x.rows) : '—') + '</td></tr>';
        }).join('') + '</tbody></table></details>';
    });
    if (st.extra.length) {
      html += '<details class="grp"><summary><span>' + esc(t('other')) + '</span><span>' + st.extra.length + '</span></summary><table class="tbl"><tbody>' +
        st.extra.map(function (x) { return '<tr><td>' + esc(x.name) + '</td><td>' + S.num(x.rows) + '</td></tr>'; }).join('') + '</tbody></table></details>';
    }
    return html + '</div>';
  }
  function showData() {
    Promise.all([WSKStore.stats(), WSKStore.setting('WarnRowsPerSheet', 50000)]).then(function (r) {
      return S.dialog({ title: t('data'), html: dataHtml(r[0], parseInt(r[1], 10) || 50000), buttons: [
        { label: t('save'), value: 'save', cls: 'primary' }, { label: t('load'), value: 'load' }, { label: t('close'), value: null }
      ] });
    }).then(function (v) { if (v === 'save') save().catch(function () {}); if (v === 'load') load(); });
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
      return WSKStore.replaceAll(p).then(function () { S.toast(t('replaced', { file: p.fileName })); });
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
    ({ data: showData, save: function () { save().catch(function () {}); }, load: load, out: signOut })[b.dataset.act]();
  });

  WSKi18n.apply();
  mode.render();
})();
