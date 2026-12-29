/* ÁREA NOVA · Inglês da profissão (nova/pratica.js abre). Frases e palavras do trabalho da pessoa, no nível dela (nova/conteudo/profissao.txt).
   A área sai da profissão escrita no perfil (membros-meu-perfil.js); a pessoa pode trocar e o aparelho lembra. */
(function () {
  'use strict';
  var W = window, D = document, P = W.EBG_PRATICA, F = W.EBG_TREINO && EBG_TREINO.base, ic = W.NV && NV.ic, C = W.EBG_PF; if (!P || !F || !C) return;
  var E = F.E, L = 'A1', A = '';
  var SAI = [['saude', /enferm|m[eé]dic|sa[uú]de|fisio|dentist|odonto|nutri|psic|farm[aá]|veterin|hospital|personal/], ['ministerio', /pastor|igreja|mission|\bminist|evangel/], ['agro', /agr|fazend|pecu|rural|zootec/], ['gastronomia', /cozin|chef|gar[cç]|restaur|gastro|padei|confeit/], ['beleza', /cabel|barb|manic|est[eé]t|maqui|beleza/], ['direito', /advog|direito|jur[ií]d|ju[ií]z|pol[ií]ci/], ['educacao', /prof|educa|pedag|escola|coorden/], ['tecnologia', /tecno|program|desenvolv|\bti\b|software|dados|comput|suporte/], ['engenharia', /engenh|arquit|obra|constru|eletric|mec[aâ]n|t[eé]cnic/], ['vendas', /vend|comerc|loja|corretor|represent/], ['artes', /m[uú]sic|cant|artist|design|fot[oó]|v[ií]deo|film|pint|ator|atriz|produtor/], ['negocio', /empres[aá]r|empresa|neg[oó]cio|empreend|aut[oô]nom/], ['administracao', /admin|escrit|secret|\brh\b|recursos|financ|cont[aá]b|contad|banc|gerente|gest/], ['estudante', /estud|alun|univers|vestib/], ['vida', /aposent|de casa|do lar/]];
  function area() { var g = F.le('prof'); if (g && C[g]) return g; var t = ''; try { t = (EBG_PERFIL.dados() || {}).profissao || ''; } catch (e) {} t = t.toLowerCase(); for (var i = 0; t && i < SAI.length; i++) if (SAI[i][1].test(t)) return SAI[i][0]; return F.admin() ? 'educacao' : ''; }
  function frases(a, l) { return NVN.pares(C[a][l][0]).map(function (x) { return { en: x.en, pt: x.pt, lv: l, de: 'prof' }; }); }
  function palavras(a, l) { return NVN.pares(C[a][l][1]).map(function (x) { return { en: x.en, pt: x.pt, lv: l, de: 'prof' }; }); }
  /* quatro passos, sempre na mesma ordem: ouvir, entender, falar lendo e falar sem ler (28/12: "ela não é explicativa, eu não sei o que fazer").
     A tela do caminho diz pra que serve, o que já foi e qual é o próximo; cada passo diz no alto o que fazer. */
  var PASSO = [['som', 'Ouvir', 'As frases do seu trabalho, com tradução'], ['idioma', 'Entender', 'Ouça e toque no que significa'], ['falar', 'Falar lendo', 'Leia cada frase em voz alta'], ['microfone', 'Falar sem ler', 'Veja em português e diga em inglês']];
  var chave = function () { return A + '-' + L; }, feitos = function () { return Math.min(4, (F.le('pf') || {})[chave()] || 0); }, k = function (n) { return 'Passo ' + (n + 1) + ' de 4 · ' + PASSO[n][1]; };
  function acabou(n) { var m = F.le('pf') || {}; m[chave()] = Math.max(m[chave()] || 0, n + 1); F.guarda('pf', m); if (n === 3) return fim(); F.som('sobe'); inicio(L); }
  function inicio(lv) {
    if (lv) L = lv; else L = NVN.nivel(); A = area(); if (!A) return trocar(); F.modo({ volta: P.sai }); var n = feitos(), c = C[A], tudo = n > 3;
    P.pagina('', '<span class="fl-k">' + ic(c.i) + E(c.n) + ' · ' + L + '</span><h1>' + (n && !tudo ? 'Agora: ' + PASSO[n][1].toLowerCase() : 'Inglês no seu trabalho') + '</h1><p>Pra você ' + E(c.s[L[0] === 'A' ? 0 : L[0] === 'B' ? 1 : 2]) + '.</p>'
      + '<ol class="pf-c">' + PASSO.map(function (x, i) { var e = i < n ? 'ok' : i === n ? 'on' : ''; return '<li><button type="button" class="' + e + '" data-pf="passo:' + i + '"' + (i > n ? ' disabled' : '') + '><em>' + (i < n ? ic('check') : i + 1) + '</em><span><b>' + x[1] + '</b><small>' + x[2] + '</small></span>' + ic(x[0]) + '</button></li>'; }).join('') + '</ol>'
      + '<button type="button" class="nv-btn fl-c" data-pf="' + (tudo ? 'zera' : 'passo:' + n) + '">' + (tudo ? 'Fazer de novo' : n ? 'Continuar' : 'Começar') + '</button>' + P.niveis('prof', L) + '<div class="fl-2"><button type="button" data-pf="trocar">' + ic('trocar') + 'Trocar de área</button></div>');
  }
  var volta = function () { F.calar(); inicio(L); };
  function tela(n, p, h) { F.tela(F.topo(p) + '<div class="fl-m q"><span class="fl-k">' + k(n) + '</span><p class="fl-op">' + PASSO[n][2] + '</p>' + h + '</div>'); }
  /* passo 1: uma frase por vez, já tocando */
  function ouvir(i) {
    var l = frases(A, L).concat(palavras(A, L)), x = l[i]; if (!x) return acabou(0); F.modo({ volta: volta });
    tela(0, Math.round(i / l.length * 100), '<div class="fl-f"><h2 lang="en">' + E(x.en) + '</h2><p class="pt">' + E(x.pt) + '</p></div><div class="fl-2"><button type="button" data-fl="w" data-w="' + E(x.en) + '">' + ic('som', 1) + 'Ouvir de novo</button></div><button type="button" class="nv-btn fl-c" data-pf="ouv:' + (i + 1) + '">' + (i + 1 < l.length ? 'Próxima' : 'Pronto, entendi') + '</button><small class="pt-c">' + (i + 1) + ' de ' + l.length + '</small>'); F.dizer(x.en);
  }
  /* passo 2: ouve e escolhe o que significa */
  var Q = null;
  function entender(i) {
    var l = Q.l, x = l[i]; if (!x) return acabou(1); Q.i = i; Q.t = 0; F.modo({ volta: volta }); var op = F.mistura([x].concat(F.mistura(l.filter(function (y) { return y !== x; })).slice(0, 2)));
    tela(1, Math.round(i / l.length * 100), '<div class="fl-f"><button type="button" class="fl-o" data-fl="w" data-w="' + E(x.en) + '" aria-label="Ouvir">' + ic('som', 1) + '</button><p class="en" lang="en" hidden>' + E(x.en) + '</p></div><div class="fl-li pf-o">' + op.map(function (y) { return '<button type="button" class="fl-i pt-o" data-pf="op:' + (y === x ? 1 : 0) + '"><span><b>' + E(y.pt) + '</b></span></button>'; }).join('') + '</div><small class="pt-c">' + (i + 1) + ' de ' + l.length + '</small>'); F.dizer(x.en);
  }
  function responde(b, ok) {
    if (Q.t) return; Q.t = 1; var o = F.corpo(), i = Q.i; F.som(ok ? 'certo' : 'errado'); b.classList.add(ok ? 'ok' : 'no'); o.querySelector('[data-pf="op:1"]').classList.add('ok'); o.querySelector('.fl-f .en').hidden = false; if (!ok && !Q.v[i]) { Q.v[i] = 1; Q.l.push(Q.l[i]); Q.v[Q.l.length - 1] = 1; }
    setTimeout(function () { if (b.isConnected) entender(i + 1); }, ok ? 1100 : 2200);
  }
  function passo(n) {
    if (n === 0) return ouvir(0); if (n === 1) { Q = { l: F.mistura(frases(A, L)), v: {} }; return entender(0); }
    F.modo({ volta: volta }); F.treina(frases(A, L), null, { t: n === 2 ? 'leia' : 'como', k: k(n), p: PASSO[n][2], fim: function () { acabou(n); } });
  }
  function fim() {
    F.som('vitoria'); P.fez('profissao', null, L); F.modo({ volta: volta }); var l = frases(A, L), g = F.ORD.indexOf(L);
    P.pagina('Pronto!', '<p>Você já sabe dizer isto no trabalho. Toque pra ouvir.</p><div class="fl-li">' + l.map(function (x) { return '<button type="button" class="fl-i" data-fl="w" data-w="' + E(x.en) + '"><i class="fl-d ok"></i><span><b lang="en">' + E(x.en) + '</b><small>' + E(x.pt) + '</small></span>' + ic('som') + '</button>'; }).join('') + '</div>' + (g < 5 ? '<button type="button" class="nv-btn fl-c" data-pt="prof:' + F.ORD[g + 1] + '">Fazer o ' + F.ORD[g + 1] + '</button>' : '') + '<button type="button" class="fl-l" data-fl="sair">Voltar pro caminho</button>');
  }
  function trocar() { F.modo({ volta: function () { area() ? inicio(L) : P.sai(); } }); P.pagina('Qual é a sua área?', '<div class="pt-g pf-g">' + Object.keys(C).map(function (k) { return '<button type="button" data-pf="a:' + k + '" aria-pressed="' + (k === A) + '">' + ic(C[k].i) + '<b>' + E(C[k].n) + '</b></button>'; }).join('') + '</div>'); }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pf]'); if (!b) return; var a = b.dataset.pf; F.som('toque'); if (a === 'trocar') return trocar(); if (a.slice(0, 2) === 'a:') { F.guarda('prof', a.slice(2)); return inicio(L); }
var q = a.split(':'), n = +q[1]; if (a === 'zera') { var m = F.le('pf') || {}; m[chave()] = 0; F.guarda('pf', m); return passo(0); } if (q[0] === 'passo') return passo(n); if (q[0] === 'ouv') return ouvir(n); if (q[0] === 'op') return responde(b, !!n);
  });
  W.EBG_MEUTRAB = { area: area, feito: function (l) { var a = area(); return !!a && ((F.le('pf') || {})[a + '-' + l] || 0) >= 4; }, frases: function (l) { var a = area(); return a ? frases(a, l) : []; }, nome: function () { var a = area(); return a ? C[a].n : ''; } };
  P.poe('profissao', 'maleta', 'Minha profissão', inicio, 'prof');
})();
