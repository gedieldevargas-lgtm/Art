/* SÓ NA PRÉVIA: mostra a área de membros por dentro com uma aluna de mentira (Luna Exemplo).
   Não abre sessão de ninguém, não lê nem grava no banco: toda chamada pro Supabase é respondida aqui mesmo, com dados inventados.
   Este arquivo só vira página (previa.html) no build de prévia (scripts/previa.mjs). No site publicado a página não existe. */
(function () {
  if (!/^deploy-preview-\d+--/.test(location.hostname) && location.hostname !== 'localhost') { location.replace('/'); throw new Error('só na prévia'); }
  var D = window.__PREVIA, U = '00000000-0000-4000-8000-0000000000b1';
  /* guarda tudo só na memória: não toca no login nem nas preferências que já existem neste navegador */
  function memoria() { var m = {}; return new Proxy({ getItem: function (k) { return k in m ? m[k] : null; }, setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; }, clear: function () { m = {}; }, key: function (i) { return Object.keys(m)[i] || null; } },
    { get: function (t, k) { return k === 'length' ? Object.keys(m).length : k in t ? t[k] : m[k]; }, set: function (t, k, v) { m[k] = String(v); return true; }, ownKeys: function () { return Object.keys(m); }, has: function (t, k) { return k in m || k in t; }, deleteProperty: function (t, k) { delete m[k]; return true; }, getOwnPropertyDescriptor: function (t, k) { return k in m ? { value: m[k], enumerable: true, configurable: true, writable: true } : undefined; } }); }
  var ls = memoria(), ss = memoria();
  Object.defineProperty(window, 'localStorage', { configurable: true, get: function () { return ls; } });
  Object.defineProperty(window, 'sessionStorage', { configurable: true, get: function () { return ss; } });
  if (window.localStorage !== ls) { document.documentElement.innerHTML = 'Este navegador não abre a prévia.'; throw new Error('sem isolamento'); }
  ls.setItem('mi_tema', 'claro'); ls.setItem('nv_onde', String(Date.now()));
  var b64 = function (o) { return btoa(JSON.stringify(o)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_'); };
  var user = D['GET /auth/v1/user'].b, longe = 4102444800;
  var ses = { access_token: b64({ alg: 'HS256', typ: 'JWT' }) + '.' + b64({ sub: U, email: user.email, role: 'authenticated', exp: longe }) + '.previa', token_type: 'bearer', expires_in: 36e5, expires_at: longe, refresh_token: 'previa', user: user };
  ls.setItem('sb-jzdxcefnlwjgimymgsux-auth-token', JSON.stringify(ses));

  var chave = function (u) { var q = []; u.searchParams.forEach(function (v, k) { q.push(k + '=' + v.replace(/\d{4}-\d\d-\d\d(T[\d:.]+(Z|[+-][\d:]+)?)?/g, 'D')); }); return u.pathname.replace(/^\/sb(?=\/)/, '') + (q.length ? '?' + q.sort().join('&') : ''); };
  var resp = function (o, s) { return new Response(o === undefined ? null : JSON.stringify(o), { status: s || 200, headers: { 'content-type': 'application/json', 'content-range': '0-0/' + (Array.isArray(o) ? o.length : 1) } }); };
  function responde(u, metodo, h, corpo) {
    var obj = /pgrst\.object/.test(h || ''), p = u.pathname.replace(/^\/sb(?=\/)/, '');
    if (p.indexOf('/auth/') === 0) return /logout/.test(p) ? new Response(null, { status: 204 }) : /token/.test(p) ? resp(ses) : resp(user);
    if (p.indexOf('/storage/') === 0) return resp({ message: 'prévia' }, 404);
    var g = D[metodo + ' ' + (obj ? '1 ' : '') + chave(u)];
    if (g) return resp(g.b, g.s);
    if (metodo === 'GET' || metodo === 'HEAD') return obj ? resp({ code: 'PGRST116', details: 'The result contains 0 rows', message: 'prévia' }, 406) : resp([]);
    if (p.indexOf('/rpc/') > 0) return resp(null);
    var c = null; try { c = JSON.parse(corpo); } catch (e) {}
    return obj ? resp(Array.isArray(c) ? c[0] : c || {}, 201) : resp(Array.isArray(c) ? c : c ? [c] : [], 201);   // finge que salvou; some ao recarregar
  }
  var NOSSO = /(^|\.)supabase\.co$/, real = window.fetch.bind(window);
  window.fetch = function (i, o) {
    var pedido = typeof i === 'string' || i instanceof URL ? null : i, u = new URL(pedido ? pedido.url : String(i), location.href), m = ((o && o.method) || (pedido && pedido.method) || 'GET').toUpperCase();
    var h = new Headers((o && o.headers) || (pedido && pedido.headers) || {});
    if (NOSSO.test(u.hostname) || /^\/sb\//.test(u.pathname) && u.origin === location.origin) return Promise.resolve(responde(u, m, h.get('accept'), o && o.body));
    if (/^\/\.netlify\//.test(u.pathname)) return Promise.resolve(resp({ videos: [], ok: false, erro: 'prévia' }));
    if (m !== 'GET' && m !== 'HEAD') return Promise.resolve(resp({}));     // nada sai daqui
    return real(i, o);
  };
  window.WebSocket = function () { return { close: function () {}, send: function () {}, addEventListener: function () {}, removeEventListener: function () {}, readyState: 3 }; };
  try { navigator.sendBeacon = function () { return true; }; } catch (e) {}
  var abre = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (m, u) { if (NOSSO.test(new URL(u, location.href).hostname)) throw new Error('prévia'); return abre.apply(this, arguments); };
  if (navigator.serviceWorker) try { navigator.serviceWorker.register = function () { return Promise.reject(new Error('prévia')); }; } catch (e) {}

  if (window.top === window) addEventListener('DOMContentLoaded', function () {
    var a = document.createElement('a'); a.href = './'; a.textContent = 'Prévia · voltar';
    a.style.cssText = 'position:fixed;left:' + (innerWidth > 900 ? '50%' : '12px') + ';bottom:' + (innerWidth > 900 ? '18px' : 'calc(92px + env(safe-area-inset-bottom))') + ';z-index:2147483000;background:#0a1426;color:#fff;font:600 13px/1 -apple-system,system-ui,sans-serif;padding:10px 14px;border-radius:99px;box-shadow:0 8px 24px rgba(0,0,0,.35);text-decoration:none;opacity:.92';
    document.body.appendChild(a);
  });
})();
