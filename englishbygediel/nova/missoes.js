/* ÁREA NOVA · filme como missão: onde assistir, guia de cenas por minuto, perguntas, frases pra completar e a conclusão.
   Conteúdo em nova/missoes-dados.js. As respostas ficam no aparelho, como já ficam as marcas dos filmes. Status, nota e comentário continuam os da ficha (nova/mundos.js). */
(function () {
  'use strict';
  var W = window, D = document, NV = W.NV, ic = NV.ic, M = W.NVMISSOES || {}, KEY = 'mi_missoes';
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var DB = {}; try { DB = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  function salva() { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} }
  var o = null, id = '', m = null, tela = '', pos = 0, aberta = -1, rec = null;
  /* etapas, na ordem da missão */
  var ET = [['onde', 'tv', 'Onde assistir', 'Antes'], ['pessoas', 'pessoas', 'Personagens', 'Antes'], ['cenas', 'relogio', 'Guia de cenas', 'Durante'], ['quem', 'pessoa', 'Quem é quem', 'Depois'], ['historia', 'pergunta', 'O que aconteceu', 'Depois'], ['frases', 'lapis', 'Complete a frase', 'Depois']];
  var QZ = { cenas: 1, quem: 1, historia: 1, frases: 1 };
  function est() { return DB[id] = DB[id] || {}; }
  function resp(k) { var e = est(); return e[k] = e[k] || {}; }
  function feitas(k) { return Object.keys(resp(k)).length; }
  function certas(k) { var r = resp(k); return Object.keys(r).filter(function (i) { return r[i] === 0; }).length; }
  function pronta(k) { return QZ[k] ? feitas(k) >= m[k].length : !!est()['v_' + k]; }
  function faltam() { return ET.filter(function (x) { return !pronta(x[0]); }); }
  function total() { return ['cenas', 'quem', 'historia', 'frases'].reduce(function (a, k) { return [a[0] + certas(k), a[1] + m[k].length]; }, [0, 0]); }
  /* ordem das opções: sempre a mesma pra cada pergunta, sem a certa ficar em primeiro */
  function ordem(q) { var h = 7, s = q.q, i; for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; var a = q.o.map(function (_, k) { return k; }); for (i = a.length - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; var j = (h >>> 16) % (i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function hora(c) { return c.min == null ? c.quando : '~' + (c.min < 60 ? c.min + ' min' : Math.floor(c.min / 60) + 'h' + ('0' + c.min % 60).slice(-2)); }
  function filme() { return (W.EBG_FILMES || []).filter(function (f) { return f.id === id; })[0] || {}; }
  function capa() { return '<span class="ms-cp"><b>' + E(filme().t) + '</b><img alt="" src="img/cinema/' + E(id) + '.jpg"></span>'; }

  function opcoes(k, i) {
    var q = m[k][i], r = resp(k)[i], deu = r != null;
    return '<div class="ms-op" data-notr>' + ordem(q).map(function (n) { var c = !deu ? '' : n === 0 ? ' ok' : n === r ? ' no' : ' ap'; return '<button type="button" lang="en" class="ms-o' + c + '" data-ms="r:' + k + ':' + i + ':' + n + '"' + (deu ? ' disabled' : '') + '>' + E(q.o[n]) + (c === ' ok' ? ic('ok') : c === ' no' ? ic('x') : '') + '</button>'; }).join('') + '</div>';
  }
  function texto(q, r) { var p = E(q.q).split('___'); return p.length < 2 ? p[0] : p[0] + '<u' + (r == null ? '' : ' class="on"') + '>' + (r == null ? '&nbsp;' : E(q.o[0])) + '</u>' + p[1]; }

  function inicio() {
    var f = filme(), fim = est().fim, ft = faltam(), ult = '', t = total();
    return '<div class="ms-in"><header>' + capa() + '<div><h1 data-notr lang="en">' + E(f.t) + '</h1><p>' + [f.y, m.nivel, m.dur, m.idade].map(function (x) { return '<span>' + E(x) + '</span>'; }).join('') + '</p>'
      + '<button type="button" class="ms-l" data-ms="ficha">' + ic('estrela') + '<span>Status e nota</span></button></div></header><div class="ms-g">'
      + ['Antes', 'Durante', 'Depois'].map(function (g) {
        return '<section><h2>' + g + '</h2>' + ET.filter(function (x) { return x[3] === g; }).map(function (x) { var p = pronta(x[0]); return '<button type="button" class="ms-r' + (p ? ' ok' : '') + '" data-ms="ir:' + x[0] + '">' + ic(x[1]) + '<b>' + x[2] + '</b><em>' + (p ? ic('okc', 1) : QZ[x[0]] ? feitas(x[0]) + '/' + m[x[0]].length : ic('dir')) + '</em></button>'; }).join('')
          + (g === 'Depois' ? '<button type="button" class="ms-r' + (fim ? ' ok' : ft.length ? ' lk' : '') + '" data-ms="ir:conte"' + (ft.length && !fim ? ' disabled aria-label="Conte o filme. Termine as etapas de cima"' : '') + '>' + ic('microfone') + '<b>Conte o filme</b><em>' + (fim ? ic('okc', 1) : ft.length ? ic('cadeado') : ic('dir')) + '</em></button>' : '') + '</section>';
      }).join('') + '</div><footer><button type="button" class="ms-b" data-ms="' + (fim ? 'ir:fim' : ft.length ? 'ir:' + ft[0][0] : 'ir:conte') + '">' + (fim ? ic('trofeu') + '<span>Ver minha missão</span>' : '<span>' + (ft.length === ET.length && !feitas('cenas') ? 'Começar a missão' : 'Continuar a missão') + '</span>') + '</button></footer></div>';
  }
  function segue(k) { var i = ET.map(function (x) { return x[0]; }).indexOf(k), p = ET.slice(i + 1).concat(ET.slice(0, i)).filter(function (x) { return !pronta(x[0]); })[0]; return p ? 'ir:' + p[0] : est().fim ? 'casa' : 'ir:conte'; }
  var PG = {
    onde: function () {
      var w = m.onde; return '<div class="ms-pg"><h1>Onde assistir</h1>' + (m.br ? '<p class="ms-n"><span>No Brasil o nome é</span> <b data-notr>' + E(m.br) + '</b></p>' : '') + '<div class="ms-ls">' + w.lista.map(function (x) { return '<div class="ms-w">' + ic('tv') + '<span><b data-notr>' + E(x[0]) + '</b><small>' + E(x[1]) + '</small></span><em>' + E(x[2]) + '</em></div>'; }).join('') + '</div>'
        + '<p class="ms-d">' + ic('som') + '<span>Escolha o áudio e a legenda em inglês.</span></p><p class="ms-n"><span>Conferido em</span> <span data-notr>' + E(w.em) + '.</span> <a href="' + E(w.link) + '" target="_blank" rel="noopener">Ver no ' + (/justwatch/.test(w.link) ? 'JustWatch' : 'AdoroCinema') + '</a></p></div><footer><button type="button" class="ms-b" data-ms="vou"><span>Vou assistir</span></button></footer>';
    },
    pessoas: function () {
      return '<div class="ms-pg"><h1>Personagens</h1><div class="ms-pe" data-notr>' + m.pessoas.map(function (x) { return '<div>' + ic(x[0]) + '<span lang="en"><b>' + E(x[1]) + '</b>' + E(x[2]) + '</span></div>'; }).join('') + '</div></div><footer><button type="button" class="ms-b" data-ms="viu"><span>Próxima etapa</span></button></footer>';
    },
    cenas: function () {
      var r = resp('cenas'), p = pronta('cenas'); return '<div class="ms-pg"><h1>Guia de cenas</h1><p class="ms-n">Abra o guia na hora da cena. Os minutos são aproximados.</p><div class="ms-ce">' + m.cenas.map(function (c, i) {
        var x = r[i], ab = aberta === i; return '<div class="ms-c' + (ab ? ' on' : '') + '"><button type="button" data-ms="cena:' + i + '" aria-expanded="' + ab + '"><time' + (c.min == null ? '' : ' data-notr') + '>' + E(hora(c)) + '</time><b lang="en" data-notr>' + E(c.t) + '</b>' + (x == null ? ic('baixo') : ic(x === 0 ? 'okc' : 'x', x === 0 ? 1 : 0, x === 0 ? 'ok' : 'no')) + '</button>' + (ab ? '<div class="ms-q"><p lang="en" data-notr>' + E(c.q) + '</p>' + opcoes('cenas', i) + '</div>' : '') + '</div>';
      }).join('') + '</div></div>' + (p ? '<footer><button type="button" class="ms-b" data-ms="' + segue('cenas') + '"><span>Próxima etapa</span></button></footer>' : '');
    },
    conte: function () {
      var SR = W.SpeechRecognition || W.webkitSpeechRecognition;
      return '<div class="ms-pg ms-ct"><h1>Conte o filme</h1><ul lang="en" data-notr>' + m.conte.map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ul>' + (SR ? '<button type="button" class="ms-mic" data-ms="mic" aria-label="Falar">' + ic('microfone', 1) + '</button><small aria-live="polite">Toque e conte em inglês</small>' : '')
        + '<textarea lang="en" rows="4" data-mst placeholder="The movie is about…" aria-label="Conte o filme">' + E(est().tx || '') + '</textarea></div><footer><button type="button" class="ms-b" data-ms="acabou"' + (bom() ? '' : ' disabled') + '><span>Concluir a missão</span></button></footer>';
    },
    fim: function () {
      var t = total(); return '<div class="ms-pg ms-fm">' + ic('trofeu', 0, 'g') + '<h1>Missão cumprida</h1><p lang="en" data-notr>' + E(filme().t) + '</p><div class="ms-pt" data-notr><b>' + t[0] + '</b><span>/' + t[1] + '</span></div>' + (est().tx ? '<blockquote lang="en" data-notr>' + E(est().tx) + '</blockquote>' : '') + '</div><footer><button type="button" class="ms-b" data-ms="fecha"><span>Escolher outro filme</span></button><button type="button" class="ms-l" data-ms="zera">' + ic('repetir') + '<span>Refazer</span></button></footer>';
    }
  };
  function quiz(k) {
    var l = m[k], n = l.length, nome = ET.filter(function (x) { return x[0] === k; })[0][2];
    if (pos >= n) return '<div class="ms-pg ms-fm">' + ic('okc', 0, 'g') + '<h1>' + nome + '</h1><div class="ms-pt" data-notr><b>' + certas(k) + '</b><span>/' + n + '</span></div></div><footer><button type="button" class="ms-b" data-ms="' + segue(k) + '"><span>Próxima etapa</span></button><button type="button" class="ms-l" data-ms="limpa:' + k + '">' + ic('repetir') + '<span>Refazer</span></button></footer>';
    var q = l[pos], r = resp(k)[pos];
    return '<div class="ms-pg ms-qz"><span class="ms-k">' + nome + '</span>' + (q.quem ? '<small class="ms-qm" data-notr>' + E(q.quem) + '</small>' : '') + '<h2 lang="en" data-notr>' + texto(q, r) + '</h2>' + opcoes(k, pos) + '</div><footer><button type="button" class="ms-b" data-ms="prox"' + (r == null ? ' disabled' : '') + '><span>Continuar</span></button></footer>';
  }
  function bom() { return (est().tx || '').trim().split(/\s+/).length >= 5; }

  function pinta(topo) {
    if (!o) return; var b = QZ[tela] && tela !== 'cenas', n = b ? m[tela].length : 0, v = b ? Math.min(n, pos + (resp(tela)[pos] != null ? 1 : 0)) : 0, c = o.querySelector('.ms-s'), y = c ? c.scrollTop : 0;
    o.innerHTML = '<div class="ms-t"><button type="button" class="ms-x" data-ms="volta" aria-label="Voltar">' + ic('esq') + '</button>' + (b ? '<span class="ms-ba" role="progressbar" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + v + '"><i style="width:' + Math.round(v / n * 100) + '%"></i></span>' : '') + '</div><div class="ms-s">' + (tela === '' ? inicio() : b ? quiz(tela) : PG[tela]()) + '</div>';
    if (!topo) o.querySelector('.ms-s').scrollTop = y;
  }
  function ir(t) { cala(); tela = t; aberta = -1; if (QZ[t]) { var r = resp(t); for (pos = 0; pos < m[t].length && r[pos] != null; pos++); if (t === 'cenas') aberta = pos < m[t].length ? pos : -1; } pinta(1); var x = o.querySelector('.ms-x'); if (x) x.focus({ preventScroll: true }); }
  function abre(i) {
    if (!M[i]) return; id = i; m = M[i]; NV.fechaFolha(); if (!o) { o = D.createElement('div'); o.className = 'ms'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); D.body.appendChild(o); }
    o.setAttribute('aria-label', filme().t || ''); D.documentElement.style.overflow = 'hidden'; ir(''); requestAnimationFrame(function () { if (o) o.classList.add('on'); });
  }
  function fecha() { cala(); if (!o) return; var x = o; o = null; x.classList.remove('on'); setTimeout(function () { x.remove(); }, 200); D.documentElement.style.overflow = ''; W.EBG_FILMES_UI.atualiza(); }
  function cala() { if (rec) { try { rec.abort(); } catch (e) {} rec = null; } }
  function mic(b) {
    if (rec) { try { rec.stop(); } catch (e) {} return; }
    var SR = W.SpeechRecognition || W.webkitSpeechRecognition, r = rec = new SR(), s = o.querySelector('.ms-ct small'), a = o.querySelector('[data-mst]'), diz = 'Toque e conte em inglês';
    r.lang = 'en-US'; r.interimResults = false; r.continuous = true;
    r.onresult = function (e) { for (var i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) { var t = e.results[i][0].transcript.trim(); if (t) { a.value = (a.value.trim() ? a.value.trim() + ' ' : '') + t.charAt(0).toUpperCase() + t.slice(1) + (/[.!?]$/.test(t) ? '' : '.'); guarda(a.value); } } };
    r.onerror = function (e) { if (/not-allowed/.test(e.error)) diz = 'Libere o microfone deste site, ou escreva aqui.'; else if (e.error === 'no-speech') diz = 'Não ouvi nada. Toque e fale mais perto.'; };
    r.onend = function () { if (rec === r) rec = null; if (b.isConnected) { b.classList.remove('on'); s.textContent = diz; } };
    try { r.start(); b.classList.add('on'); s.textContent = 'Pode falar'; } catch (e) { rec = null; }
  }
  function guarda(t) { est().tx = t.slice(0, 1200); salva(); var b = o && o.querySelector('[data-ms="acabou"]'); if (b) b.disabled = !bom(); }

  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ms]'); if (!b || !o || !o.contains(b) || b.disabled) return; var a = b.dataset.ms.split(':'), r;
    if (a[0] === 'volta') { if (tela) ir(''); else fecha(); }
    else if (a[0] === 'fecha') fecha();
    else if (a[0] === 'casa') ir('');
    else if (a[0] === 'ficha') W.EBG_FILMES_UI.ficha(id);
    else if (a[0] === 'ir') ir(a[1]);
    else if (a[0] === 'vou') { est().v_onde = 1; salva(); if (!W.EBG_FILMES_UI.est(id).s || W.EBG_FILMES_UI.est(id).s === 'nao') W.EBG_FILMES_UI.marca(id, 's', 'quero'); ir(segue('onde').replace('ir:', '').replace('casa', '')); }
    else if (a[0] === 'viu') { est().v_pessoas = 1; salva(); ir(segue('pessoas').replace('ir:', '').replace('casa', '')); }
    else if (a[0] === 'cena') { aberta = aberta === +a[1] ? -1 : +a[1]; pinta(); }
    else if (a[0] === 'r') { r = resp(a[1]); if (r[a[2]] == null) { r[a[2]] = +a[3]; salva(); pinta(); } }
    else if (a[0] === 'prox') { pos++; pinta(1); }
    else if (a[0] === 'limpa') { est()[a[1]] = {}; salva(); ir(a[1]); }
    else if (a[0] === 'mic') mic(b);
    else if (a[0] === 'acabou') { est().fim = Date.now(); salva(); W.EBG_FILMES_UI.marca(id, 's', 'visto'); if (!W.EBG_FILMES_UI.est(id).c) W.EBG_FILMES_UI.marca(id, 'c', est().tx); ir('fim'); }
    else if (a[0] === 'zera') { if (!b.dataset.sim) { b.dataset.sim = 1; b.querySelector('span').textContent = 'Apagar as respostas e refazer?'; return; } DB[id] = {}; salva(); ir(''); }
  });
  D.addEventListener('input', function (e) { if (o && e.target.matches && e.target.matches('[data-mst]')) guarda(e.target.value); });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && o && !D.querySelector('.fol')) { if (tela) ir(''); else fecha(); } });
  W.NVMIS = { tem: function (i) { return !!M[i]; }, abre: abre, fim: function (i) { return !!(DB[i] || {}).fim; } };
})();
