/* ÁREA NOVA · cadeado dos jogos (29/12). Todo mundo vê todos; no Grátis só abrem os de LIVRE. O cadeado vale aqui dentro, no próprio jogo, venha a pessoa da aba Jogos, de outro menu ou do link direto.
   Programa: tudo. Mission: os de LIVRE e os de fé. Pra mudar o que abre no Grátis: LIVRE. Pra mudar o que é de quê: SIM, JOGO, CARTAS e QUEM. */
(function () {
  'use strict';
  var LIVRE = { g: ['fc', 'ws', 'cw', 'sudo', 'mem', 'snake', 'scr', 'hang', 'build', 'ice'], s: ['job', 'remote'] };
  var SIM = { visa: 'viagem', student: 'viagem', border: 'viagem', hotel: 'viagem' }, JOGO = { verse: 'fe', faith: 'fe' };
  var CARTAS = { viagem: /^viagem/i, culture: /^(entretenimento e m|arte, cultura)/i, fe: /^fé/i };                       // temas dos Flashcards
  var QUEM = { fe: ['Bíblia', 'Gospel'], culture: ['Famosos', 'Atores', 'Desenhos', 'Heróis', 'Obras'] };                // baralhos do Quem Sou Eu?
  var NOME = { 'fc~viagem': 'Palavras de viagem', 'fc~culture': 'Palavras de cultura', 'who~culture': 'Quem Sou Eu?', 'who~fe': 'Quem Sou Eu? da Bíblia', 'deep~fe': 'Conversas sobre fé' };
  var tema = '', BASE = Object.assign({}, WHO), TODOS = {}, FUNDO = {};
  /* quem manda é a plataforma; na tela cheia (outra aba) vale o que ela deixou anotado */
  function acesso() { try { if (parent !== window && parent.NVR && parent.NVR.acesso) return parent.NVR.acesso(); } catch (e) {} try { return JSON.parse(localStorage.getItem('jogos:ab')) || {}; } catch (e) { return {}; } }
  function pode(a) { var x = acesso(); return !a || !!x.p || (a === 'fe' && !!x.m); }
  try { if (parent === window && !localStorage.getItem('jogos:ab')) return location.replace('membros.html?ir=jogos'); } catch (e) {}   // tela cheia sem a plataforma ter dito o plano: entra por ela
  function assunto(t, id, tm) { return (t === 's' ? SIM[id] : tm || JOGO[id]) || (LIVRE[t].indexOf(id) >= 0 ? '' : 'plano'); }
  function fechado(t, id, tm) { if (t === 'g' && (id === 'who' || id === 'deep') && !tm) return !pode('fe'); return !pode(assunto(t, id, tm)); }
  function oferta(t, id, tm) {
    var a = assunto(t, id, tm) || 'culture', x = (t === 's' ? SIMS : G).filter(function (g) { return g.id === id; })[0], n = NOME[id + '~' + tm] || (x && x.n) || 'Este jogo';
    try { if (parent !== window && parent.NVR && parent.NVR.abre) return parent.NVR.abre(a, n); } catch (e) {} location.href = 'membros.html?ir=planos';
  }
  function troca(alvo, novo) { Object.keys(alvo).forEach(function (k) { delete alvo[k]; }); Object.assign(alvo, novo); }
  function so(o, f) { var r = {}; Object.keys(o).forEach(function (k) { if (f(k)) r[k] = o[k]; }); return r; }
  /* deixa em cada jogo só os baralhos do assunto pedido, ou os que o plano abre */
  function baralhos() {
    var n = EBG_NV(), w = TODOS[n] = TODOS[n] || Object.assign({}, WHO), d = FUNDO[n] = FUNDO[n] || Object.assign({}, DEEP), l = tema && QUEM[tema], q;
    if (l) { q = so(w, function (k) { return l.indexOf(k) >= 0; }); if (!Object.keys(q).length) q = so(BASE, function (k) { return l.indexOf(k) >= 0; }); } else q = pode('culture') ? w : so(BASE, function (k) { return QUEM.fe.indexOf(k) >= 0; });
    troca(WHO, q); troca(DEEP, tema === 'fe' || !pode('plano') ? so(d, function (k) { return k === 'Fé'; }) : d);
  }
  /* Flashcards: os temas com cadeado aparecem na lista, sem abrir; quem veio por um assunto já cai no tema dele */
  function temas() {
    var s = document.getElementById('fct'); if (!s || s.dataset.tv) return; s.dataset.tv = 1; var alvo = tema && CARTAS[tema], achou = '';
    [].forEach.call(s.options, function (o) { Object.keys(CARTAS).forEach(function (a) { if (!CARTAS[a].test(o.value)) return; if (!pode(a)) { o.disabled = true; o.textContent = o.value + ', no plano'; } else if (alvo === CARTAS[a] && !achou) achou = o.value; }); });
    if (!alvo || !pode(tema)) return; if (!achou) { achou = window.EBG_VOCAB.todas().filter(function (x) { return !x.soAula && alvo.test(x.t); }).map(function (x) { return x.t; }).pop() || ''; if (achou) s.add(new Option(achou, achou)); }
    if (achou && s.value !== achou) { s.value = achou; s.dispatchEvent(new Event('change')); }
  }
  window.EBG_TRAVA = {
    fechado: fechado, oferta: oferta, temas: temas, baralhos: baralhos,
    entra: function (t, id) { var h = location.hash.match(/^#[gs]\/(\w+)~(\w+)/); tema = h && h[1] === id && CARTAS[h[2]] ? h[2] : ''; if (fechado(t, id, tema)) { oferta(t, id, tema); return false; } if (t === 'g') baralhos(); return true; }
  };
})();
