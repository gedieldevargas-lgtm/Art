/* ÁREA NOVA · jogos: as peças de tela que o dono da partida e o convidado usam igual (botões com profundidade, opções, jogadores, placar, pódio). */
(function () {
  'use strict';
  var L = ['A', 'B', 'C', 'D'];
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ic(n) { var p = (window.NVI || {})[n]; if (!p) return ''; p = p[0]; return '<svg class="ki" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">' + (p.charAt(0) === '<' ? p : '<path d="' + p + '"/>') + '</svg>'; }
  function marca(n) { var p = (window.NVMARCA || {})[n]; if (!p) return ''; p = Array.isArray(p) ? p[0] : p; return '<svg class="ki" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + p + '"/></svg>'; }
  function bot(txt, o) { o = o || {}; return '<button type="button" class="k3 ' + (o.c || '') + '"' + (o.id ? ' id="' + o.id + '"' : '') + (o.off ? ' disabled' : '') + (o.dica ? ' aria-label="' + esc(o.dica) + '" title="' + esc(o.dica) + '"' : '') + '>' + (o.i && o.i !== 'dir' ? (o.m ? marca(o.i) : ic(o.i)) : '') + (txt ? '<span>' + esc(txt) + '</span>' : '') + (o.i === 'dir' ? ic('dir') : '') + '</button>'; }
  function bola(g, c) { return '<i class="kbola c' + (g.c % 8) + ' ' + (c || '') + '">' + esc((g.n || '?').charAt(0).toUpperCase()) + '</i>'; }
  function pessoa(g, tira) { return '<div class="kpes' + (g.on ? '' : ' off') + '" data-g="' + esc(g.id) + '">' + bola(g) + '<b>' + esc(g.n) + '</b>' + (tira && !g.eu ? '<button type="button" class="ktira" data-tira="' + esc(g.id) + '" aria-label="Tirar ' + esc(g.n) + '">' + ic('x') + '</button>' : '') + '</div>'; }
  /* a pergunta com o espaço ___; na hora da resposta o espaço vira a palavra certa */
  function pergunta(q, certa) { var t = esc(q); if (!/_{2,}/.test(t)) return t; return t.replace(/_{2,}/g, certa == null ? '<u class="kvazio"></u>' : '<mark>' + esc(certa) + '</mark>'); }
  /* o: {q, ops, minha, certa, conta, trava} */
  function opcoes(o) {
    var rev = o.certa != null, tot = (o.conta || []).reduce(function (a, b) { return a + b; }, 0);
    return '<div class="kops' + (rev ? ' rev' : '') + (o.minha != null && !rev ? ' foi' : '') + (o.ops.some(function (t) { return t.length > 34; }) ? ' longa' : '') + '">' + o.ops.map(function (t, k) {
      return '<button type="button" class="kop o' + k + (o.minha === k ? ' minha' : '') + (rev ? (k === o.certa ? ' certa' : o.minha === k ? ' errei' : ' apaga') : '') + '" data-k="' + k + '"' + (rev || o.trava ? ' disabled' : '') + '><i>' + (rev && k === o.certa ? ic('check') : rev && o.minha === k ? ic('x') : L[k]) + '</i><span>' + esc(t) + '</span>' + (rev && tot ? '<em>' + (o.conta[k] || 0) + '</em>' : '') + '</button>'; }).join('') + '</div>';
  }
  function ordem(G) { return G.slice().sort(function (a, b) { return b.pts - a.pts; }); }
  function placar(G, ganho, euId, max) {
    var R = ordem(G), M = Math.max(1, R[0] ? R[0].pts : 1), ant = G.map(function (g) { return { id: g.id, p: g.pts - (ganho[g.id] || 0) }; }).sort(function (a, b) { return b.p - a.p; }).map(function (g) { return g.id; }), vis = R.slice(0, max || 5), eu = R.map(function (g) { return g.id; }).indexOf(euId);
    if (euId && eu >= vis.length) vis.push(R[eu]);
    return '<div class="kplac">' + vis.map(function (g, i) { var pos = R.indexOf(g), d = ant.indexOf(g.id) - pos, gg = ganho[g.id] || 0; return '<div class="klin' + (g.id === euId ? ' eu' : '') + '" style="--i:' + i + ';--w:' + Math.round(8 + 92 * g.pts / M) + '%"><s></s><b class="kpos">' + (pos + 1) + '</b>' + bola(g) + '<span class="knm">' + esc(g.n) + (d > 0 ? '<small class="ksob">' + ic('seta-c') + d + '</small>' : '') + '</span><span class="kpts">' + (gg ? '<small>+' + gg + '</small>' : '') + '<b data-de="' + (g.pts - gg) + '" data-ate="' + g.pts + '">' + g.pts + '</b></span></div>'; }).join('') + '</div>';
  }
  function podio(G, euId) {
    var R = ordem(G), t = [R[1], R[0], R[2]], p = [2, 1, 3];
    return '<div class="kpod n' + Math.min(3, R.length) + '">' + t.map(function (g, i) { return g ? '<div class="kpd p' + p[i] + (g.id === euId ? ' eu' : '') + '">' + bola(g, 'g') + '<b>' + esc(g.n) + '</b><small>' + g.pts + ' pts</small><div class="kdeg"><b>' + p[i] + '</b></div></div>' : ''; }).join('') + '</div>' +
      (R.length > 3 ? '<div class="kplac so">' + R.slice(3).map(function (g, i) { return '<div class="klin' + (g.id === euId ? ' eu' : '') + '" style="--i:' + i + '"><b class="kpos">' + (i + 4) + '</b>' + bola(g) + '<span class="knm">' + esc(g.n) + '</span><span class="kpts"><b>' + g.pts + '</b></span></div>'; }).join('') + '</div>' : '');
  }
  /* "você prefere": quem mais combinou */
  function par(m, G) { var f = function (id) { return G.filter(function (g) { return g.id === id; })[0]; }; if (!m || !f(m[0]) || !f(m[1])) return '<h1>Fim de jogo</h1>'; return '<h1>Mais parecidos</h1><div class="kpar">' + [0, 1].map(function (i) { return '<div>' + bola(f(m[i]), 'g') + '<b>' + esc(f(m[i]).n) + '</b></div>'; }).join('<strong>' + m[2] + '%</strong>') + '</div>'; }
  function conta(raiz) { [].forEach.call(raiz.querySelectorAll('[data-ate]'), function (e) { var a = +e.dataset.de, b = +e.dataset.ate, t0 = performance.now(); if (a === b) return; (function f(t) { var k = Math.min(1, Math.max(0, (t - t0 - 250) / 900)); e.textContent = Math.round(a + (b - a) * (1 - Math.pow(1 - k, 3))); if (k < 1 && e.isConnected) requestAnimationFrame(f); })(t0); }); }
  function festa() {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; var c = document.createElement('canvas'); c.className = 'kfesta'; document.body.appendChild(c); var W = c.width = innerWidth, H = c.height = innerHeight, x = c.getContext('2d'), cor = ['#5b95ff', '#2fd3b0', '#ffc24b', '#ff7f9c', '#b9a5ff', '#fff'], P = [], i;
    for (i = 0; i < 190; i++) { var s = i % 2; P.push({ x: s ? W + 8 : -8, y: H * .75, vx: (s ? -1 : 1) * (3 + Math.random() * W / 90), vy: -(8 + Math.random() * H / 55), r: 4 + Math.random() * 5, c: cor[i % 6], a: Math.random() * 6, v: (Math.random() - .5) * .4 }); }
    var t0 = performance.now(); (function f(t) { x.clearRect(0, 0, W, H); P.forEach(function (p) { p.vy += .32; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.a += p.v; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r, -p.r / 2.2, p.r * 2, p.r); x.restore(); }); if (t - t0 < 3300) requestAnimationFrame(f); else c.remove(); })(t0);
  }
  /* relógio: anel que esvazia sozinho (css) e o número no meio */
  function relogio(tot, resta) { return '<div class="krel" style="--t:' + tot + 'ms;--ja:' + (resta - tot) + 'ms"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27"/><circle class="f" cx="32" cy="32" r="27" pathLength="100"/></svg><b>' + Math.ceil(resta / 1000) + '</b></div>'; }
  window.EBG_KQ = { esc: esc, ic: ic, marca: marca, bot: bot, bola: bola, pessoa: pessoa, pergunta: pergunta, opcoes: opcoes, ordem: ordem, placar: placar, podio: podio, par: par, conta: conta, festa: festa, relogio: relogio };
})();
