/* ÁREA NOVA · conversas gravadas pra plataforma (28/12: "pode fazer tudo, um de cada vez", por nível).
   Um tocador só, com "Ler junto": a fala que está tocando fica acesa, e tocar numa fala volta o áudio pra ela.
   Quem usa: aulas de Listening (nova/livro.js), podcasts do checklist (nova/nivel.js), história em episódios e debates.
   Os textos ficam em nova/conteudo/*.txt e viram nova/listening/*.js com scripts/conteudo.mjs. Formato: {mp3, s (segundos), t (título), n:{F,M}, f:[[quem, inglês, português, começo em segundos, [começo de cada palavra]]], q:[[pergunta, certa, errada, errada]]}. */
(function () {
  'use strict';
  var W = window, D = document, ic = W.NV.ic, OV = W.EBG_OV = W.EBG_OV || {};
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var tempo = function (s) { s = Math.round(s || 0); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
  /* ordem das respostas sempre a mesma pra cada pergunta */
  function hash(x) { var h = 0; for (var i = 0; i < x.length; i++) h = (h * 31 + x.charCodeAt(i)) | 0; return Math.abs(h); }
  function ops(q) { var o = [1, 2, 3].map(function (i) { return [hash(q[0] + q[i]) % 997, i]; }).sort(function (a, b) { return a[0] - b[0]; }); return { ops: o.map(function (x) { return q[x[1]]; }), c: o.map(function (x) { return x[1]; }).indexOf(1) }; }

  function tocador(d) { return '<div class="nm-a on" data-nma="' + E(d.mp3) + '"><button type="button" class="nm-pl" data-nmp aria-label="Tocar">' + ic('play', 1) + '</button><div class="i"><b lang="en">' + E(d.t) + '</b><span class="br"><input type="range" min="0" max="1000" value="0" step="1" aria-label="Posição"><small>' + tempo(d.s) + '</small></span></div><button type="button" class="nm-ve" data-nmr aria-label="Velocidade">1x</button></div>'; }
  /* palavra por palavra: cada uma sabe a hora em que é falada; tocar nela volta o áudio pra ali */
  function palavras(l) { return l[4] ? l[1].split(/\s+/).map(function (w, i) { return '<i class="ov-w" data-ovt="' + l[4][i] + '">' + E(w) + '</i>'; }).join(' ') : E(l[1]); }
  function falas(d) { return d.f.map(function (l) { return '<div class="ov-l" role="button" tabindex="0" data-ovt="' + l[3] + '">' + (d.n[l[0]] ? '<b>' + E(d.n[l[0]]) + '</b>' : '') + '<span lang="en">' + palavras(l) + '</span>' + (l[2] ? '<small>' + E(l[2]) + '</small>' : '') + '</div>'; }).join(''); }
  function botoes(pt) { return '<div class="ov-b"><button type="button" data-ov="ler" aria-pressed="false">' + ic('livro') + 'Ler junto</button><button type="button" data-ov="pt" aria-pressed="false"' + (pt ? '' : ' hidden') + '>' + ic('idioma') + 'Em português</button></div>'; }
  /* cenas da história: a imagem acompanha a fala; troca com um esmaecer curto, sem zoom nem movimento */
  function cena(d) { return d.c ? '<div class="ov-c" data-ovc="' + E(JSON.stringify(d.c)) + '"><img src="nova/img/historia/' + d.c[0][1] + '.webp" alt="" width="960" height="640"></div>' : ''; }
  function poeCena(ov, t) {
    var c = ov.querySelector('.ov-c'), l, n = 0; if (!c) return; l = c._l || (c._l = JSON.parse(c.dataset.ovc)); for (var i = 0; i < l.length; i++) if (l[i][0] <= t + .3) n = i;
    if (l[n + 1] && !l[n + 1].p) { l[n + 1].p = new Image(); l[n + 1].p.src = 'nova/img/historia/' + l[n + 1][1] + '.webp'; }
    if ((c._n || 0) === n) return; c._n = n; var a = c.lastElementChild, b = a.cloneNode(); b.src = 'nova/img/historia/' + l[n][1] + '.webp'; b.className = 'nova'; c.appendChild(b); (b.decode ? b.decode() : Promise.resolve()).catch(function () {}).then(function () { b.className = ''; setTimeout(function () { while (c.firstElementChild !== b && c.contains(b)) c.firstElementChild.remove(); }, 500); });
  }
  function html(d) { return '<div class="nm ov' + (d.c ? ' ov-h' : '') + '">' + cena(d) + '<div class="nm-l au">' + tocador(d) + '</div>' + botoes(d.f.some(function (l) { return l[2]; })) + '<div class="ov-t" hidden>' + falas(d) + '</div></div>'; }
  function carrega(id) { return OV[id] ? Promise.resolve(OV[id]) : /^elllo-/.test(id) && W.EBG_MAT ? EBG_MAT.roda('ouvir', id).then(function () { return OV[id]; }) : new Promise(function (ok) { var s = D.createElement('script'); s.src = 'nova/listening/' + id + '.js?v=2'; s.onload = s.onerror = function () { ok(OV[id]); }; D.head.appendChild(s); }); }

  /* podcast do checklist: o texto é o da conversa que está escolhida */
  function podcast(ov) {
    var a = ov.querySelector('.nm-a.on'), m = a && a.dataset.nma.match(/conversa\/([\w-]+)\.mp3/), t = ov.querySelector('.ov-t'), id = m ? m[1] : ''; if (ov.dataset.ovp === id) return; ov.dataset.ovp = id; t.innerHTML = '';
    ov.querySelector('.ov-b').hidden = !id; if (id) carrega(id).then(function (d) { if (!d || ov.dataset.ovp !== id) return; t.innerHTML = falas(d); ov.querySelector('[data-ov=pt]').hidden = !d.f.some(function (l) { return l[2]; }); });
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ov]'), ov; if (b) {
      ov = b.closest('.ov'); var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); if (b.dataset.ov === 'pt') { ov.classList.toggle('pt', on); if (on) { ov.querySelector('.ov-t').hidden = false; ov.querySelector('[data-ov=ler]').setAttribute('aria-pressed', true); } return; }
      ov.querySelector('.ov-t').hidden = !on; return;
    }
    if ((b = e.target.closest('[data-ovt]'))) return NVN.tocaEm(b.closest('.ov').querySelector('.nm-a.on') || b.closest('.ov').querySelector('.nm-a'), +b.dataset.ovt);
  });
  D.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches && e.target.matches('.ov-l')) e.target.click(); });
  /* acende a fala que está tocando; só rola a lista se a pessoa estiver com ela na tela */
  D.addEventListener('nm-t', function (e) {
    var ov = e.target.closest('.ov'); if (!ov) return; if (ov.dataset.ovp != null) podcast(ov); poeCena(ov, e.detail); var l = ov.querySelectorAll('.ov-l'), n = -1; for (var i = 0; i < l.length; i++) if (+l[i].dataset.ovt <= e.detail + .15) n = i;
    var ws = n < 0 ? [] : l[n].querySelectorAll('.ov-w'), k = -1; for (i = 0; i < ws.length; i++) if (+ws[i].dataset.ovt <= e.detail + .02) k = i;
    if (ov._w !== ws[k]) { if (ov._w) ov._w.classList.remove('on'); ov._w = ws[k]; if (ov._w) ov._w.classList.add('on'); }
    if (ov._n === n) return; ov._n = n; [].forEach.call(l, function (x, i) { x.classList.toggle('on', i === n); }); var t = ov.querySelector('.ov-t'), x = l[n]; if (x && !t.hidden) t.scrollTop = Math.max(0, x.offsetTop - t.clientHeight / 3);
  });

  /* aula de Listening cujo áudio era de outro site: entra a conversa nossa, com perguntas sobre ela */
  function aplica(a, d) {
    a._nv = 1; a.midiaPrincipal = { _ov: d }; a.exercicios = a.exercicios.filter(function (x) { return x.id !== 'enquanto'; }).concat({ id: 'enquanto', tipo: 'escolha', titulo: 'Você entendeu?', instrucao: 'Ouça a conversa e responda.', itens: d.q.map(function (q) { var o = ops(q); return { p: q[0], emoji: '', ops: o.ops, c: o.c }; }) });
    if (a.missao && a.missao.tarefa) a.missao.tarefa = a.missao.tarefa.replace('acompanhando a transcrição no elllo.org', 'lendo junto'); if (d.pdf) a.pdf = d.pdf; return a;
  }
  function junta(id, a, cb) { if (!a || a._nv || !/elllo\.org\/Audio/.test((a.midiaPrincipal || {}).mp3 || '')) return cb(a); carrega(id).then(function (d) { cb(d ? aplica(a, d) : a); }); }
  /* aula de Listening com conversa nossa abre mesmo sem vídeo e sem data (o Gediel escolheu abrir as 45, 28/12); data marcada pra depois continua valendo */
  function abre(l) { return !!(l && (W.EBG_OVL || []).indexOf(W.livroDaAula ? livroDaAula(l) : '') >= 0); }
  W.EBG_OUVIR = { abre: abre, html: html, ops: ops, carrega: carrega, junta: junta, aplica: aplica, botoes: botoes, podcast: podcast, falas: falas };
})();
