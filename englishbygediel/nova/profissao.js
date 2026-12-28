/* ÁREA NOVA · Inglês da profissão (nova/pratica.js abre). Frases e palavras do trabalho da pessoa, no nível dela (nova/conteudo/profissao.txt).
   A área sai da profissão escrita no perfil (membros-meu-perfil.js); a pessoa pode trocar e o aparelho lembra. */
(function () {
  'use strict';
  var W = window, D = document, P = W.EBG_PRATICA, F = W.EBG_TREINO && EBG_TREINO.base, ic = W.NV && NV.ic, C = W.EBG_PF; if (!P || !F || !C) return;
  var E = F.E, L = 'A1', A = '', POR = 8;
  var SAI = [['saude', /enferm|m[eé]dic|sa[uú]de|fisio|dentist|odonto|nutri|psic|farm[aá]|veterin|hospital|personal/], ['ministerio', /pastor|igreja|mission|\bminist|evangel/], ['agro', /agr|fazend|pecu|rural|zootec/], ['gastronomia', /cozin|chef|gar[cç]|restaur|gastro|padei|confeit/], ['beleza', /cabel|barb|manic|est[eé]t|maqui|beleza/], ['direito', /advog|direito|jur[ií]d|ju[ií]z|pol[ií]ci/], ['educacao', /prof|educa|pedag|escola|coorden/], ['tecnologia', /tecno|program|desenvolv|\bti\b|software|dados|comput|suporte/], ['engenharia', /engenh|arquit|obra|constru|eletric|mec[aâ]n|t[eé]cnic/], ['vendas', /vend|comerc|loja|corretor|represent/], ['artes', /m[uú]sic|cant|artist|design|fot[oó]|v[ií]deo|film|pint|ator|atriz|produtor/], ['negocio', /empres[aá]r|empresa|neg[oó]cio|empreend|aut[oô]nom/], ['administracao', /admin|escrit|secret|\brh\b|recursos|financ|cont[aá]b|contad|banc|gerente|gest/], ['estudante', /estud|alun|univers|vestib/], ['vida', /aposent|de casa|do lar/]];
  function area() { var g = F.le('prof'); if (g && C[g]) return g; var t = ''; try { t = (EBG_PERFIL.dados() || {}).profissao || ''; } catch (e) {} t = t.toLowerCase(); for (var i = 0; t && i < SAI.length; i++) if (SAI[i][1].test(t)) return SAI[i][0]; return F.admin() ? 'educacao' : ''; }
  function frases(a, l) { return NVN.pares(C[a][l][0]).map(function (x) { return { en: x.en, pt: x.pt, lv: l, de: 'prof' }; }); }
  function palavras(a, l) { return NVN.pares(C[a][l][1]).map(function (x) { return { en: x.en, pt: x.pt, lv: l, de: 'prof' }; }); }
  function inicio(lv) {
    L = lv || NVN.nivel(); A = area(); if (!A) return trocar(); F.modo({ volta: P.sai });
    var it = function (x) { return '<button type="button" class="fl-i" data-fl="w" data-w="' + E(x.en) + '"><span><b lang="en">' + E(x.en) + '</b><small>' + E(x.pt) + '</small></span>' + ic('som') + '</button>'; };
    P.pagina('', '<span class="fl-k">' + ic(C[A].i) + 'Inglês da profissão</span><h1>' + E(C[A].n) + '</h1>' + P.niveis('prof', L) + '<button type="button" class="nv-btn fl-c" data-pf="treina">' + ic('microfone', 1) + 'Treinar falando</button><div class="fl-li g">' + frases(A, L).map(it).join('') + '</div><h2 class="fl-bt">Palavras</h2><div class="fl-li pf-p">' + palavras(A, L).map(it).join('') + '</div><div class="fl-2"><button type="button" data-pf="trocar">' + ic('trocar') + 'Trocar de área</button></div>');
  }
  function trocar() { F.modo({ volta: function () { area() ? inicio(L) : P.sai(); } }); P.pagina('Qual é a sua área?', '<div class="pt-g pf-g">' + Object.keys(C).map(function (k) { return '<button type="button" data-pf="a:' + k + '" aria-pressed="' + (k === A) + '">' + ic(C[k].i) + '<b>' + E(C[k].n) + '</b></button>'; }).join('') + '</div>'); }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pf]'); if (!b) return; var a = b.dataset.pf; F.som('toque'); if (a === 'trocar') return trocar(); if (a.slice(0, 2) === 'a:') { F.guarda('prof', a.slice(2)); return inicio(L); }
    if (a === 'treina') { var ct = P.tarefa(); F.modo({ volta: function () { inicio(L); } }); F.treina(F.mistura(frases(A, L)).concat(palavras(A, L)).slice(0, POR), ct); }
  });
  W.EBG_MEUTRAB = { area: area, frases: function (l) { var a = area(); return a ? frases(a, l) : []; }, nome: function () { var a = area(); return a ? C[a].n : ''; } };
  P.poe('profissao', 'maleta', 'Minha profissão', inicio, 'prof');
})();
