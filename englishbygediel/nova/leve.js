/* ÁREA NOVA · leveza: a entrada fazia a mesma pergunta ao banco várias vezes (a lista de aulas vinha 4 vezes, o login 9).
   Aqui perguntas iguais, feitas juntas ou logo em seguida, usam uma resposta só. Nada é guardado de um acesso pro outro.
   - Só leitura (GET e as funções de "quem sou eu"). Gravar numa tabela esquece na hora o que foi lido dela.
   - Passada a entrada (20 s), só junta as que saem no mesmo instante.
   - Conversas, presença e progresso ficam de fora: precisam ser sempre a última. */
(function () {
  'use strict';
  var base = window.EBG_SB_FETCH; if (!base || !window.Map || !window.Response) return;
  /* Plano B de conexão (sb-fallback.js): sair da página no meio de um pedido parecia "sem conexão" e deixava o aparelho pra sempre no caminho mais longo,
     passando pela Netlify. Se está no plano B, confere na entrada se o caminho direto responde; respondendo, volta pra ele. */
  try {
    if (localStorage.getItem('mi_sbproxy') === '1') {
      var cc = window.AbortController ? new AbortController() : null; if (cc) setTimeout(function () { cc.abort(); }, 4000);
      fetch('https://jzdxcefnlwjgimymgsux.supabase.co/auth/v1/health', { mode: 'no-cors', cache: 'no-store', signal: cc ? cc.signal : undefined }).then(function () { localStorage.removeItem('mi_sbproxy'); }, function () {});
    }
  } catch (e) {}
  var G = new Map(), FORA = /mi_chat|mi_conversas|mi_presencas|mi_estado\b|\/storage\/|\/realtime\//, RPC = /\/rpc\/(sou_admin|prof_eu|meus_professores|devocionais_livre)(\?|$)/;
  var cab = function (h, n) { if (!h) return ''; if (h.get) return h.get(n) || ''; for (var k in h) if (k.toLowerCase() === n) return h[k]; return ''; };
  function esquece(url) {
    var m = url.match(/\/rest\/v1\/(\w+)/), t = m && m[1] !== 'rpc' ? m[1] : null;
    if (!t) return G.clear();   // função que grava ou login: não dá pra saber o que mudou
    G.forEach(function (v, k) { if (k.indexOf(t) >= 0) G.delete(k); });
  }
  window.EBG_SB_FETCH = function (input, init) {
    var o = init || {}, url = typeof input === 'string' ? input : '', me = (o.method || 'GET').toUpperCase(), le = me === 'GET' || me === 'HEAD' || (me === 'POST' && RPC.test(url));
    if (!url) return base(input, init);
    if (!le) { esquece(url); var p = base(input, init), f = function () { esquece(url); }; p.then(f, f); return p; }
    if (o.signal || FORA.test(url)) return base(input, init);
    var k = [me, url, cab(o.headers, 'authorization'), cab(o.headers, 'accept'), cab(o.headers, 'range'), cab(o.headers, 'prefer'), typeof o.body === 'string' ? o.body : ''].join('\n'), a = G.get(k), ag = performance.now();
    if (!a || ag > a.ate) {
      a = { ate: Infinity, r: base(input, init) }; G.set(k, a);
      a.r.then(function (r) { a.ate = r.ok ? performance.now() + (performance.now() < 20000 ? 8000 : 300) : 0; setTimeout(function () { if (G.get(k) === a) G.delete(k); }, r.ok ? 8000 : 0); }, function () { if (G.get(k) === a) G.delete(k); });
    }
    return a.r.then(function (r) { return r.clone(); });
  };
})();
