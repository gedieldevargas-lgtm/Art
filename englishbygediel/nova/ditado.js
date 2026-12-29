/* ÁREA NOVA · Ditado do nível (nova/pratica.js abre). A pessoa ouve, escreve e vê na hora, palavra por palavra, o que ouviu diferente.
   Frases: as que ela já viu nas aulas e as do nível (nova/nivel-frases.js), com as vozes gravadas. O que errou volta no fim da rodada e nos próximos dias. */
(function () {
  'use strict';
  var W = window, D = document, P = W.EBG_PRATICA, F = W.EBG_TREINO && EBG_TREINO.base, ic = W.NV && NV.ic; if (!P || !F) return;
  var E = F.E, TAM = { A1: [2, 7], A2: [3, 9], B1: [4, 11], B2: [5, 13], C1: [6, 17], C2: [6, 20] }, INT = [0, 1, 3, 7, 16, 35], N = 5, R = null, L = 'A1';
  var hoje = function () { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5); }, NUM = 'zero one two three four five six seven eight nine ten eleven twelve'.split(' ');
  var mem = function () { return F.le('dit') || {}; };
  /* palavra a palavra: vale maiúscula, pontuação e número escrito de qualquer jeito; letra trocada conta como erro */
  function limpa(w) { w = String(w).toLowerCase().replace(/[’‘`´]/g, "'").replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, ''); return /^\d+$/.test(w) && NUM[+w] ? NUM[+w] : w === 'ok' ? 'okay' : w; }
  function confere(alvo, dito) {
    var a = alvo.split(/\s+/), A = a.map(limpa), B = dito.split(/\s+/).map(limpa).filter(Boolean), n = A.length, m = B.length, T = [], i, j, ok = [];
    for (i = 0; i <= n; i++) { T[i] = []; for (j = 0; j <= m; j++) T[i][j] = !i || !j ? 0 : A[i - 1] === B[j - 1] ? T[i - 1][j - 1] + 1 : Math.max(T[i - 1][j], T[i][j - 1]); }
    var par = {}; i = n; j = m; while (i && j) { if (A[i - 1] === B[j - 1]) { par[i - 1] = j - 1; i--; j--; } else if (T[i - 1][j] >= T[i][j - 1]) i--; else j--; }
    /* o que a pessoa escreveu no lugar de cada palavra que faltou */
    var ult = -1, us = {}, x = a.map(function (w, k) { if (!A[k]) return { w: w, ok: 1 }; if (par[k] != null) { ult = par[k]; us[ult] = 1; return { w: w, ok: 1 }; } var prox = m; for (var q = k + 1; q < n; q++) if (par[q] != null) { prox = par[q]; break; } var e = ult + 1 < prox ? B[++ult] : ''; us[ult] = 1; return { w: w, ok: 0, e: e }; });
    var so = B.filter(function (w, k) { return !us[k]; });
    return { x: x, so: so, certas: x.filter(function (y) { return y.ok; }).length, tudo: x.every(function (y) { return y.ok; }) && !so.length };
  }
  /* A1 e A2 começam com a primeira letra de cada palavra; do B1 pra cima a dica fica no botão */
  function dica(en) { return en.split(/\s+/).map(function (w) { return w.replace(/[A-Za-z0-9]+/, function (x) { return x.charAt(0) + new Array(x.length).join('_'); }); }).join(' '); }
  function escolhe() {
    var t = TAM[L], g = F.grau(L), M = mem(), h = hoje(), ja = {}, cabe = function (x) { var n = x.en.split(/\s+/).length, k = F.K(x.en); if (ja[k] || n < t[0] || n > t[1] || /[…\/()]|___/.test(x.en)) return false; ja[k] = 1; return true; };
    var au = []; F.idsVistas().forEach(function (id) { au = au.concat(F.daAula(id)); }); au = au.filter(function (x) { return F.grau(x.lv) === g && x.en.split(/\s+/).length >= 3; });
    var l = F.mistura(au).filter(cabe).slice(0, 40).concat(F.mistura(F.doNivel(L)).filter(cabe)), v = l.filter(function (x) { var m = M[F.K(x.en)]; return m && m[1] <= h; }), nv = l.filter(function (x) { return !M[F.K(x.en)]; }), re = l.filter(function (x) { var m = M[F.K(x.en)]; return m && m[1] > h; });
    return v.slice(0, 2).concat(nv.slice(0, 2), F.mistura(nv.slice(2)), v.slice(2), re).slice(0, N);
  }
  function marca(en, certo) { var M = mem(), k = F.K(en), e = M[k], b = certo ? Math.min(5, (e ? e[0] : 0) + 1) : 0; M[k] = [b, hoje() + INT[b]]; var ks = Object.keys(M); if (ks.length > 400) ks.sort(function (a, c) { return M[c][1] - M[a][1]; }).slice(400).forEach(function (x) { delete M[x]; }); F.guarda('dit', M); }

  function inicio(lv) {
    L = lv || (R && R.L) || NVN.nivel(); R = null; F.modo({ volta: P.sai }); var M = mem(), n = Object.keys(M).filter(function (k) { return M[k][0] > 0; }).length;
    F.tela(F.topo() + '<div class="fl-m">' + ic('orelha', 0, 'fl-g') + '<h1>Ditado</h1><p>Ouça, escreva e veja na hora onde errou.</p>' + P.niveis('dit', L) + (n ? '<p>' + n + (n === 1 ? ' frase escrita certa' : ' frases escritas certas') + '</p>' : '') + '<button type="button" class="nv-btn fl-c" data-pd="vai">' + ic('lapis', 1) + 'Começar</button></div>');
  }
  function vai() { var l = escolhe(); if (!l.length) return inicio(L); R = { L: L, fila: l.map(function (x) { return { x: x }; }), i: 0, tot: l.length, ac: 0, pal: {}, erro: [] }; F.modo({ volta: function () { inicio(L); } }); mostra(); }
  function ouvir(len) { F.dizer(R.fila[R.i].x.en, len); }
  function mostra() {
    var q = R.fila[R.i]; if (!q) return fim(); if (W.EBG_GRAVADA) EBG_GRAVADA.voz(R.i % 2 ? 'm' : 'f'); var d = L < 'B' && !q.volta;
    F.tela(F.topo(Math.round(R.i / R.fila.length * 100)) + '<div class="fl-m q pd"><span class="fl-k">' + (q.volta ? 'De novo' : 'Escreva o que ouvir') + '</span><div class="fl-f"><button type="button" class="fl-o" data-pd="ouvir" aria-label="Ouvir">' + ic('som', 1) + '</button><div class="fl-2"><button type="button" data-pd="lento">' + ic('som') + 'Devagar</button>' + (d ? '' : '<button type="button" data-pd="dica">' + ic('olho') + 'Dica</button>') + '</div><p class="pd-d" lang="en"' + (d ? '' : ' hidden') + '>' + E(dica(q.x.en)) + '</p></div><textarea class="pd-t" rows="2" lang="en" placeholder="Escreva em inglês" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Escreva em inglês" enterkeyhint="done"></textarea><button type="button" class="nv-btn fl-c" data-pd="confere">Conferir</button></div>');
    ouvir(); if (!('ontouchstart' in W)) F.corpo().querySelector('.pd-t').focus();
  }
  function conferir() {
    var q = R.fila[R.i], t = F.corpo().querySelector('.pd-t'), v = t && t.value.trim(); if (!v) { ouvir(); return t && t.focus(); } var r = confere(q.x.en, v); t.blur();
    if (r.tudo && !q.volta) R.ac++; marca(q.x.en, r.tudo && !q.volta); F.som(r.tudo ? 'certo' : r.certas >= r.x.length / 2 ? 'conta' : 'errado');
    if (!r.tudo) { r.x.forEach(function (y) { if (!y.ok) { var w = limpa(y.w); R.pal[w] = y.w.replace(/^[^\w']+|[^\w']+$/g, ''); } }); if (!q.volta) { R.erro.push(q.x); R.fila.push({ x: q.x, volta: 1 }); } }
    F.corpo().querySelector('.fl-m').classList.remove('q'); F.corpo().querySelector('.fl-m').innerHTML = '<div class="fl-nt ' + (r.tudo ? 'ok' : r.certas >= r.x.length / 2 ? 'qs' : 'no') + '" style="--p:' + Math.round(r.certas / r.x.length * 100) + '%"><b class="pd-n">' + r.certas + '/' + r.x.length + '</b></div><h3>' + (r.tudo ? 'Certinho' : 'Olha a diferença') + '</h3><p class="en pd-r" lang="en">' + r.x.map(function (y) { return y.ok ? '<b class="ok">' + E(y.w) + '</b>' : '<span class="pd-x">' + (y.e ? '<s>' + E(y.e) + '</s>' : '') + '<b class="no">' + E(y.w) + '</b></span>'; }).join(' ') + '</p>' + (r.so.length ? '<p class="ent">Você escreveu a mais: <s lang="en">' + E(r.so.join(' ')) + '</s></p>' : '') + (q.x.pt ? '<p class="pt">' + E(q.x.pt) + '</p>' : '') + '<div class="fl-2"><button type="button" data-pd="ouvir">' + ic('som', 1) + 'Ouvir</button><button type="button" data-pd="lento">' + ic('som') + 'Devagar</button></div><button type="button" class="nv-btn fl-c" data-pd="prox">Próxima</button>';
  }
  function fim() {
    var p = Object.keys(R.pal).map(function (k) { return R.pal[k]; }).filter(function (x) { return x; }).slice(0, 10), pc = Math.round(R.ac / R.tot * 100); F.som('vitoria'); P.fez('ditado', null, L); F.modo({ volta: function () { inicio(L); } });
    F.tela(F.topo(100) + '<div class="fl-m"><div class="fl-nt ' + (pc >= 80 ? 'ok' : pc >= 40 ? 'qs' : 'no') + '" style="--p:' + pc + '%"><b class="pd-n">' + R.ac + '/' + R.tot + '</b></div><h1>' + (pc >= 80 ? 'Ouvido afiado!' : 'Ditado feito') + '</h1><p>' + (R.ac === 1 ? '1 frase' : R.ac + ' frases') + ' de primeira</p>' + (p.length ? '<p>Toque pra ouvir as palavras que escaparam</p><div class="fl-p">' + p.map(function (w) { return '<button type="button" lang="en" data-fl="w" data-w="' + E(w) + '">' + E(w) + '</button>'; }).join('') + '</div>' : '') + '<button type="button" class="nv-btn fl-c" data-pd="vai">Mais um ditado</button>' + (R.erro.length ? '<div class="fl-2"><button type="button" data-pd="falar">' + ic('microfone', 1) + 'Falar as que errei</button></div>' : '') + '</div>');
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pd]'); if (!b) return; var a = b.dataset.pd; if (!/^(ouvir|lento|confere)$/.test(a)) F.som(a === 'prox' ? 'passa' : 'toque');
    if (a === 'vai') return vai(); if (a === 'ouvir') return ouvir(); if (a === 'lento') return ouvir(1); if (a === 'confere') return conferir(); if (a === 'prox') { R.i++; return mostra(); } if (a === 'falar') { var l = R.erro.slice(); return F.treina(l); }
    if (a === 'dica') { F.corpo().querySelector('.pd-d').hidden = false; b.remove(); }
  });
  D.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches && e.target.matches('.pd-t')) { e.preventDefault(); conferir(); } });
  W.EBG_DITADO = { confere: confere, escolhe: function (l) { L = l; return escolhe(); } };
  P.poe('ditado', 'orelha', 'Ditado', inicio, 'dit');
})();
