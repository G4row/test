/* WSK Toolbox — module page frame: top bar (back · icon + name · laptop icon) and the opening animation.
     var m = WSKModule.init({ icon: 'warehouse', title: 'WAREHOUSE ARCHITECTURE', gate: null | 'adult' });
     m.ready -> Promise (session ok, location format loaded)
     m.shown -> Promise (animation finished / +18 confirmed) */
(function () {
  'use strict';
  var esc = WSKShell.esc, ICON = WSKShell.ICON, t = WSKi18n.t;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function intro(o) {
    return new Promise(function (resolve) {
      var el = document.createElement('div');
      el.className = 'intro' + (o.gate ? ' gate' : '');
      el.innerHTML = '<canvas class="intro-rain" aria-hidden="true"></canvas><div class="intro-c">' +
        (o.gate ? '<canvas class="globe" aria-hidden="true"></canvas>' : '<div class="intro-i">' + ICON[o.icon] + '</div>') +
        '<h1 class="cursor">' + esc(o.title) + '</h1>' +
        (o.gate ? '<button type="button" class="btn primary adult" id="adult">[ +18 ]</button>' : '<div class="intro-s">' + esc(t('skip')) + '</div>') +
        '</div>';
      document.body.appendChild(el);
      WSKRain.start(el.querySelector('.intro-rain'));
      var globe = o.gate ? WSKGlobe.start(el.querySelector('.globe')) : null;
      var gone = false;
      function close() {
        if (gone) return;
        gone = true;
        el.classList.add('out');
        setTimeout(function () { WSKRain.stop(); if (globe) globe.stop(); el.remove(); resolve(); }, 320);
      }
      if (o.gate) {
        var b = el.querySelector('#adult');
        b.addEventListener('click', close);
        setTimeout(function () { b.focus(); }, 50);
      } else {
        el.addEventListener('click', close);
        setTimeout(close, reduce ? 400 : 1400);
      }
    });
  }

  function init(o) {
    if (!WSKStore.hasSession()) { location.replace('index.html'); return { ready: new Promise(function () {}), shown: new Promise(function () {}) }; }
    document.title = o.title + ' · WSK';
    var top = document.getElementById('top');
    top.className = 'topbar mtop';
    top.innerHTML = '<a class="ibtn sm back" href="hub.html" data-i-aria="back">' + ICON.back + '</a>' +
      '<div class="mt"><span class="mt-i">' + ICON[o.icon] + '</span><span class="mt-n">' + esc(o.title) + '</span></div>' +
      '<button type="button" class="ibtn sm" id="btnMode"></button>';
    WSKShell.modeButton(document.getElementById('btnMode'));
    WSKi18n.apply();
    var shown = intro(o);
    var ready = window.WSKLoc ? WSKLoc.load() : Promise.resolve();
    return { ready: ready, shown: shown };
  }

  /* small helpers used by every module */
  function tabs(el, list, cur, onPick) {
    el.className = 'tabs';
    el.setAttribute('role', 'tablist');
    el.innerHTML = list.map(function (x) {
      return '<button type="button" role="tab" data-tab="' + x[0] + '" aria-selected="' + (x[0] === cur) + '">' + esc(x[1]) + (x[2] != null ? ' <span class="cnt">' + x[2] + '</span>' : '') + '</button>';
    }).join('');
    el.onclick = function (e) { var b = e.target.closest('[data-tab]'); if (b) onPick(b.dataset.tab); };
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function stamp(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()); }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function toDate(s) {                                   // 'YYYY-MM-DD[ HH:MM[:SS]]' -> Date (local)
    var m = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?/.exec(s || '');
    return m ? new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)) : null;
  }
  /* a shift that starts at 16:00 keeps its date after midnight */
  function shiftDay(d, reset) {
    var r = /^(\d{1,2}):(\d{2})/.exec(reset || '16:00') || [0, 16, 0];
    var x = new Date(d.getTime() - (+r[1] * 60 + +r[2]) * 60000);
    return ymd(x);
  }
  function isoWeek(d) {
    var x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), day = x.getUTCDay() || 7;
    x.setUTCDate(x.getUTCDate() + 4 - day);
    var y0 = new Date(Date.UTC(x.getUTCFullYear(), 0, 1));
    return x.getUTCFullYear() + '-W' + pad(Math.ceil(((x - y0) / 864e5 + 1) / 7));
  }
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function dayName(d) { return DAYS[d.getDay()]; }
  function dayLabel(en) {                                // English weekday -> current language
    var i = DAYS.indexOf(en);
    if (i < 0) return en || '';
    var ref = new Date(2026, 0, 4 + i);                  // 4 Jan 2026 was a Sunday
    try { return new Intl.DateTimeFormat(WSKi18n.get(), { weekday: 'long' }).format(ref); } catch (e) { return en; }
  }
  function mmss(ms) {
    if (ms == null || isNaN(ms)) return '—';
    var s = Math.max(0, Math.round(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60);
    return (h ? h + ':' + pad(m) : m) + ':' + pad(s % 60);
  }
  function bars(rows, opt) {                             // rows: [[label, value, extra]]
    opt = opt || {};
    var max = Math.max.apply(null, [1].concat(rows.map(function (r) { return r[1]; })));
    return '<div class="bars">' + rows.map(function (r) {
      return '<div class="bar"><span class="bl">' + r[0] + '</span><span class="bt"><i style="width:' + (r[1] / max * 100).toFixed(1) + '%"></i></span><span class="bv">' + (opt.fmt ? opt.fmt(r[1]) : r[1]) + (r[2] ? ' <small>' + r[2] + '</small>' : '') + '</span></div>';
    }).join('') + '</div>';
  }

  window.WSKModule = {
    init: init, tabs: tabs, stamp: stamp, ymd: ymd, toDate: toDate, shiftDay: shiftDay, isoWeek: isoWeek,
    dayName: dayName, dayLabel: dayLabel, mmss: mmss, bars: bars, pad: pad
  };
})();
