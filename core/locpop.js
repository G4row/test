/* WSK Toolbox — location popup: big Code 128 barcode, product on the location, the oldest bulk pallet
   of that product (FIFO, from Stock) with its own barcode, and the notes for the location.
     WSKLocPop.open('D14-001-11' | 'D1400111') */
(function () {
  'use strict';
  var t = WSKi18n.t, esc = WSKShell.esc;

  function bcBox(code, small) {
    var p = WSKLoc.parse(code), bc = p ? p.barcode : code, svg = WSKCode.code128(bc);
    return '<div class="bc' + (small ? ' sm' : '') + '">' + (svg || '') + '</div>';
  }
  function zoneTag(p) {
    if (!p || !p.zone) return '';
    return '<span class="tag ' + (WSKLoc.isBulk(p) ? 'bulk' : 'pick') + '">' + esc(WSKLoc.isBulk(p) ? t('zone_bulk') : t('zone_pick')) + '</span>';
  }

  function open(input) {
    var p = WSKLoc.parse(input);
    if (!p) { WSKShell.toast(t('bad_loc') + ' ' + input); return Promise.resolve(); }
    return WSKStore.tables(['MasterData', 'Stock', 'Notes', 'Locations', 'Users']).then(function (tb) {
      var code = p.code, bulk = WSKLoc.isBulk(p);
      var known = !tb.Locations.rows.length || tb.Locations.rows.some(function (r) { return r.LocationID === code; });
      var who = {};
      tb.Users.rows.forEach(function (u) { who[u.UserID] = u.Name; });
      var prodBy = {};
      tb.MasterData.rows.forEach(function (r) { prodBy[r.ProductCode] = r; });
      var here = tb.Stock.rows.filter(function (r) { return r.LocationID === code; });
      var products = tb.MasterData.rows.filter(function (r) { return r.PickLocationID === code; }).map(function (r) { return r.ProductCode; });
      here.forEach(function (r) { if (products.indexOf(r.ProductCode) < 0) products.push(r.ProductCode); });

      var html = '<div class="lp-code">' + esc(code) + ' ' + zoneTag(p) + '</div>' + bcBox(code) +
        '<div class="lp-bc">' + esc(p.barcode) + ' · <span class="small">' + esc(t('brightness')) + '</span></div>';
      if (!known) html += '<p class="warn">' + esc(t('unknown_loc')) + '</p>';

      products.forEach(function (pc) {
        var pr = prodBy[pc];
        var qty = here.filter(function (r) { return r.ProductCode === pc; }).reduce(function (a, r) { return a + (+r.Quantity || 0); }, 0);
        html += '<div class="lp-sec"><div class="lbl">' + esc(t('product')) + '</div><div><b>' + esc(pc) + '</b> ' + esc(pr ? pr.Description : '') +
          (here.length ? ' · <span class="small">' + esc(t('qty')) + ' ' + qty + '</span>' : '') + '</div>';
        if (!bulk) {
          var pallets = tb.Stock.rows.filter(function (r) {
            if (r.ProductCode !== pc || r.LocationID === code || /BLOCK/i.test(r.Status || '')) return false;
            return WSKLoc.isBulk(WSKLoc.parse(r.LocationID));
          }).sort(function (a, b) { return String(a.Received || '9999').localeCompare(String(b.Received || '9999')); }).slice(0, 2);
          html += '<div class="lbl" style="margin-top:10px">' + esc(t('take')) + '</div>';
          html += pallets.length ? pallets.map(function (r) {
            return '<div class="lp-take"><div><b>' + esc(r.LocationID) + '</b> · ' + esc(r.PalletID) + ' · ' + esc(r.Quantity == null ? '' : r.Quantity) +
              (r.Received ? ' · <span class="small">' + esc(r.Received) + '</span>' : '') + '</div>' + bcBox(r.LocationID, true) + '</div>';
          }).join('') : '<p class="small">' + esc(t('no_bulk')) + '</p>';
        }
        html += '</div>';
      });

      var notes = tb.Notes.rows.filter(function (r) { return r.LocationID === code; })
        .sort(function (a, b) { return String(b.CreatedAt || '').localeCompare(String(a.CreatedAt || '')); });
      html += '<div class="lp-sec"><div class="lbl">' + esc(t('notes')) + '</div>' +
        (notes.length ? '<ul class="notes">' + notes.map(function (n) {
          return '<li><span class="small">' + esc(n.CreatedAt || '') + ' · ' + esc(who[n.UserID] || n.UserID || '') + '</span><br>' + esc(n.Text || '') + '</li>';
        }).join('') + '</ul>' : '') +
        '<textarea id="lpNote" rows="2" maxlength="300" placeholder="' + esc(t('note_ph')) + '"></textarea>' +
        '<button type="button" class="btn" id="lpAdd" style="margin-top:8px;width:100%">' + esc(t('note_add')) + '</button></div>';

      var pr = WSKShell.dialog({
        title: t('barcode'), html: html, buttons: [{ label: t('print'), value: 'print' }, { label: t('close'), value: null }],
        onClick: function (e, finish) {
          if (!e.target.closest('#lpAdd')) return;
          var txt = document.getElementById('lpNote').value.trim();
          if (!txt) return;
          var s = WSKStore.session();
          WSKStore.addRow('Notes', { LocationID: code, UserID: s && s.userId, Text: txt }).then(function () {
            WSKShell.toast(t('saved_ok'));
            finish('note');
          });
        }
      });
      requestAnimationFrame(function () { WSKCode.fit(document.getElementById('dlg')); });
      return pr.then(function (v) {
        if (v === 'print') {
          document.body.classList.add('print-dlg');
          var d = document.getElementById('dlg');
          d.innerHTML = '<div class="dlg-in print-only">' + '<div class="lp-code">' + esc(code) + '</div>' + bcBox(code) + '<div class="lp-bc">' + esc(p.barcode) + '</div></div>';
          d.showModal(); WSKCode.fit(d);
          setTimeout(function () { window.print(); d.close(); document.body.classList.remove('print-dlg'); }, 150);
        }
        if (v === 'note') return open(code);
      });
    });
  }
  window.WSKLocPop = { open: open, bcBox: bcBox };
})();
