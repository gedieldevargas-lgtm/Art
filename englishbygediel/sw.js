/* Modo offline leve da área de membros.
   Páginas, scripts, imagens, jogos e e-books que a pessoa já abriu ficam guardados no aparelho.
   Com internet: sempre pega a versão nova. Sem internet: usa o que está guardado.
   Nunca guarda login, banco de dados nem funções (Supabase/Netlify functions). */
var V = 'ebg-offline-v2';   // /sb/ (plano B do Supabase) nunca é guardado
/* ── Área nova: abre do próprio aparelho o que não mudou ──
   Ela mora em area.html e abre em /membros.html (regra na netlify.toml). A publicação gera nova/versoes.json (arquivo: versão). A cada entrada só essa lista vem da internet;
   arquivo com a mesma versão sai direto do aparelho, e o que mudou baixa na hora. Sem a lista (sem internet, falha) vale o jeito de sempre, abaixo. */
var VA = 'ebg-offline-area-v1', AREA = /\/(membros|area|jogos-area)(\.html)?$/, mapas = {};
function lerMapa() {
  return new Promise(function (ok) {
    var t = setTimeout(function () { ok(null); }, 3000);
    fetch('nova/versoes.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (m) { clearTimeout(t); ok(m); });
  });
}
function mapaDe(id) {
  if (!id) return Promise.resolve(null);
  return mapas[id] || (mapas[id] = clients.get(id).then(function (c) { return c && AREA.test(new URL(c.url).pathname) ? lerMapa() : null; }).catch(function () { return null; }));
}
function chaveVA(u, m) { var p = decodeURI(u.pathname).slice(1), h = versaoVA(p, m); return h ? '/__area/' + h + '/' + encodeURI(p) : null; }
function versaoVA(p, m) { var i = p.lastIndexOf('/'), d = m && m[p.slice(0, Math.max(0, i))], n = p.slice(i + 1); return d && Object.prototype.hasOwnProperty.call(d, n) ? d[n] : null; }   // lista: { pasta: { arquivo: versão } }
function daArea(r, u, m) {   // devolve a resposta guardada, ou busca e guarda
  var k = chaveVA(u, m); if (!k) return null;
  return caches.open(VA).then(function (c) { return c.match(k).then(function (h) { if (h) return h; return fetch(r).then(function (res) { if (res && res.ok && res.type === 'basic') c.put(k, res.clone()).catch(function () {}); return res; }); }); });
}
function limpaVA(m) { return caches.open(VA).then(function (c) { return c.keys().then(function (ks) { return Promise.all(ks.map(function (q) { var x = new URL(q.url).pathname.match(/^\/__area\/(\w+)\/(.+)$/); return x && versaoVA(decodeURI(x[2]), m) === x[1] ? null : c.delete(q); })); }); }); }
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V && k !== VA && /^ebg-offline/.test(k); }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
function guardavel(u) { return u.origin === location.origin && u.pathname.indexOf('/.netlify/') !== 0 && u.pathname.indexOf('/sb/') !== 0 && !/\.(mp4|mov|webm)$/i.test(u.pathname); }
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || r.headers.has('range')) return;
  var u = new URL(r.url); if (!guardavel(u)) return;
  if (r.mode === 'navigate' && AREA.test(u.pathname) && e.resultingClientId) { mapas = {}; indice = null; mapas[e.resultingClientId] = lerMapa(); }
  e.respondWith(r.mode === 'navigate' ? comoSempre(r) : mapaDe(e.clientId).then(function (m) { return daArea(r, u, m) || comoSempre(r); }).catch(function () { return comoSempre(r); }));
});
function comoSempre(r) {
  return new Promise(function (ok) {
      var feito = false, t = setTimeout(function () { caches.match(r, { ignoreSearch: false }).then(function (c) { return c || guardadoVA(r); }).then(function (c) { if (c && !feito) { feito = true; ok(c); } }); }, 4500);
      fetch(r).then(function (res) {
        clearTimeout(t);
        if (res && res.ok && res.type === 'basic') { var cp = res.clone(); caches.open(V).then(function (c) { c.put(r, cp); }); }
        if (!feito) { feito = true; ok(res); }
      }).catch(function () {
        clearTimeout(t);
        caches.match(r).then(function (c) { return c || guardadoVA(r); }).then(function (c) { return c || (r.mode === 'navigate' ? caches.match('membros.html') : null); }).then(function (c) { if (!feito) { feito = true; ok(c || Response.error()); } });
      });
    });
}
var indice = null;
function guardadoVA(r) {   // sem internet: a última versão que o aparelho tem desse arquivo
  indice = indice || caches.open(VA).then(function (c) { return c.keys().then(function (ks) { var m = {}; ks.forEach(function (x) { m[new URL(x.url).pathname.replace(/^\/__area\/\w+/, '')] = x; }); return m; }); });
  return indice.then(function (m) { var q = m[new URL(r.url).pathname]; return q ? caches.open(VA).then(function (c) { return c.match(q); }) : null; }).catch(function () { return null; });
}
self.addEventListener('message', function (e) {
  var d = e.data || {}; if (d.t !== 'pre' || !Array.isArray(d.urls)) return;
  e.waitUntil(mapaDe(e.source && e.source.id).then(function (m) {
    if (!m) return guarda(d.urls);
    var resto = [], meus = [];   // o que está na lista vai pro guardado da área nova; o resto (página, jogos) segue como sempre
    d.urls.forEach(function (x) { chaveVA(new URL(x, location.origin), m) ? meus.push(x) : resto.push(x); });
    return Promise.all([guarda(resto), Promise.all(meus.map(function (x) { return daArea(new Request(x), new URL(x, location.origin), m).catch(function () {}); }))]).then(function () { return limpaVA(m); });
  }));
});
function guarda(urls) { return caches.open(V).then(function (c) { return Promise.all(urls.slice(0, 400).map(function (u) { return c.match(u).then(function (h) { if (h) return; return fetch(u).then(function (r) { if (r.ok && r.type === 'basic') return c.put(u, r); }).catch(function () {}); }); })); }); }
