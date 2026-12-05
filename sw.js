/* WSK Toolbox — service worker: the whole app works offline (e.g. at work without Wi-Fi).
   After changing any file, raise VERSION so phones pick up the new files. */
var VERSION = 'wsk-toolbox-2';
var FILES = [
  './', './index.html', './hub.html', './manifest.json',
  './warehouse.html', './training.html', './comms.html', './coffeeshop.html', './budget.html',
  './core/theme.css', './core/i18n.js', './core/texts.js', './core/schema.js', './core/store.js', './core/shell.js', './core/rain.js',
  './core/locations.js', './core/barcode.js', './core/locpop.js', './core/module.js', './core/globe.js',
  './app/login.js', './app/hub.js', './app/warehouse.js', './app/training.js', './app/comms.js', './app/coffeeshop.js', './app/budget.js',
  './lib/xlsx.full.min.js', './lib/qrcode.js',
  './fonts/JetBrainsMono.ttf', './fonts/VT323.ttf',
  './icons/favicon-32.png', './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png',
  './icons/icon-maskable-192.png', './icons/icon-maskable-512.png',
  './templates/WSK_master.xlsx'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('wsk-toolbox-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

// Cache first (fast + offline), then refresh the cached copy in the background.
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(function (cache) {
    return cache.match(req, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
        return res;
      }).catch(function () {
        return hit || (req.mode === 'navigate' ? cache.match('./index.html') : Response.error());
      });
      if (hit) { e.waitUntil(net.catch(function () {})); return hit; }
      return net;
    });
  }));
});
