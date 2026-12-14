/* Modo offline leve da área de membros.
   Páginas, scripts, imagens, jogos e e-books que a pessoa já abriu ficam guardados no aparelho.
   Com internet: sempre pega a versão nova. Sem internet: usa o que está guardado.
   Nunca guarda login, banco de dados nem funções (Supabase/Netlify functions). */
var V = 'ebg-offline-v1';   // /sb/ (plano B do Supabase) nunca é guardado
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V && /^ebg-offline/.test(k); }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
function guardavel(u) { return u.origin === location.origin && u.pathname.indexOf('/.netlify/') !== 0 && u.pathname.indexOf('/sb/') !== 0 && !/\.(mp4|mov|webm)$/i.test(u.pathname); }
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || r.headers.has('range')) return;
  var u = new URL(r.url); if (!guardavel(u)) return;
  e.respondWith(
    new Promise(function (ok) {
      var feito = false, t = setTimeout(function () { caches.match(r, { ignoreSearch: false }).then(function (c) { if (c && !feito) { feito = true; ok(c); } }); }, 4500);
      fetch(r).then(function (res) {
        clearTimeout(t);
        if (res && res.ok && res.type === 'basic') { var cp = res.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); }
        if (!feito) { feito = true; ok(res); }
      }).catch(function () {
        clearTimeout(t);
        caches.match(r).then(function (c) { return c || (r.mode === 'navigate' ? caches.match('membros.html') : null); }).then(function (c) { if (!feito) { feito = true; ok(c || Response.error()); } });
      });
    })
  );
});
self.addEventListener('message', function (e) {
  var d = e.data || {}; if (d.t !== 'pre' || !Array.isArray(d.urls)) return;
  e.waitUntil(caches.open(V).then(function (c) { return Promise.all(d.urls.slice(0, 400).map(function (u) { return c.match(u).then(function (h) { if (h) return; return fetch(u).then(function (r) { if (r.ok && r.type === 'basic') return c.put(u, r); }).catch(function () {}); }); })); }));
});
