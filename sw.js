// Menu page: newest copy if the network answers within 3 s, else the saved one. Photos: saved copy first.
var C = 'ccc-menu-1';
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(C).then(function (c) { return c.addAll(['./', 'm.js', 'img/logo.webp']); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return /^ccc-menu-/.test(x) && x !== C; }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  function get(c) { return fetch(e.request).then(function (r) { if (r.ok && !r.redirected) c.put(e.request, r.clone()); return r; }); }
  e.respondWith(caches.open(C).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (old) {
      if (/\/img\//.test(u.pathname)) return old || get(c);
      if (!old) return get(c);
      var net = get(c).then(function (r) { return r.ok ? r : old; }).catch(function () { return old; });
      e.waitUntil(net);
      return Promise.race([net, new Promise(function (ok) { setTimeout(function () { ok(old); }, 3000); })]);
    });
  }));
});
