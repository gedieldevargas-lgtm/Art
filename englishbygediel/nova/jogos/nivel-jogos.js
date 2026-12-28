/* ÁREA NOVA · jogos: troca o conteúdo de cada jogo pelo do nível da pessoa (A1 a C2). As listas da jogos.html continuam lá; aqui elas são preenchidas de novo a cada troca de nível. */
(function () {
  'use strict';
  var J = window.EBG_JB, V = {}, feito = '';
  function poe(alvo, novo) { if (novo && novo.length) alvo.splice.apply(alvo, [0, alvo.length].concat(novo)); }
  function objeto(alvo, novo) { if (!novo) return; Object.keys(alvo).forEach(function (k) { delete alvo[k]; }); Object.assign(alvo, novo); }
  V.deep = Object.assign({}, DEEP);
  /* no A1 e no A2 as frases prontas pra começar são simples; do C1 em diante a carta vem sem tradução */
  function aplica() {
    var n = EBG_NV(); if (feito === n) return; feito = n; var f = window.EBG_NVS.faixa[n];
    poe(ICE, J.ice[n]); objeto(DEEP, J.deep[n] || V.deep);
    if (J.aplica) J.aplica(n, f, V, poe, objeto); document.documentElement.classList.toggle('kpalav', n !== 'A1' && n !== 'A2');
  }
  /* torre, duelo e pódio: perguntas do nível certo; a torre começa um degrau abaixo e termina um acima, sem sair do A1 ao C2 */
  getQs = function (lv, n) { var L = window.EBG_NVS.lista, k = Math.max(0, Math.min(5, L.indexOf(EBG_NV()) + (lv - ST.lvl))), b = J.quiz[L[k]], a = shuf(b).slice(0, n); while (a.length < n) a = a.concat(shuf(b)).slice(0, n); return a.map(function (q) { return { lv: lv, q: q.q, o: q.o, x: q.x, opts: shuf(q.o.map(function (t, i) { return { t: t, ok: i === 0 }; })) }; }); };
  window.EBG_NIVEL_JOGOS = aplica; var _a = applyLevel; applyLevel = function () { _a(); try { aplica(); } catch (e) { console.error(e); } };
  try { applyLevel(); } catch (e) {} if (!location.hash.slice(1)) menu(); else route();
})();
