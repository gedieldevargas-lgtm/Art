/* ÁREA NOVA · conversas gravadas pra plataforma (28/12: "pode fazer tudo, um de cada vez", por nível).
   Um tocador só, com "Ler junto": a fala que está tocando fica acesa, e tocar numa fala volta o áudio pra ela.
   Quem usa: aulas de Listening (nova/livro.js), podcasts do checklist (nova/nivel.js), história em episódios e debates.
   Os textos ficam em nova/conteudo/*.txt e viram nova/listening/*.js com scripts/conteudo.mjs. Formato: {mp3, s (segundos), t (título), n:{F,M}, f:[[quem, inglês, português, começo em segundos]], q:[[pergunta, certa, errada, errada]]}. */
(function () {
  'use strict';
  var W = window, D = document, ic = W.NV.ic, OV = W.EBG_OV = W.EBG_OV || {};
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var tempo = function (s) { s = Math.round(s || 0); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
  /* ordem das respostas sempre a mesma pra cada pergunta */
  function hash(x) { var h = 0; for (var i = 0; i < x.length; i++) h = (h * 31 + x.charCodeAt(i)) | 0; return Math.abs(h); }
  function ops(q) { var o = [1, 2, 3].map(function (i) { return [hash(q[0] + q[i]) % 997, i]; }).sort(function (a, b) { return a[0] - b[0]; }); return { ops: o.map(function (x) { return q[x[1]]; }), c: o.map(function (x) { return x[1]; }).indexOf(1) }; }

  function tocador(d) { return '<div class="nm-a on" data-nma="' + E(d.mp3) + '"><button type="button" class="nm-pl" data-nmp aria-label="Tocar">' + ic('play', 1) + '</button><div class="i"><b lang="en">' + E(d.t) + '</b><span class="br"><input type="range" min="0" max="1000" value="0" step="1" aria-label="Posição"><small>' + tempo(d.s) + '</small></span></div><button type="button" class="nm-ve" data-nmr aria-label="Velocidade">1x</button></div>'; }
  function falas(d) { return d.f.map(function (l) { return '<div class="ov-l" role="button" tabindex="0" data-ovt="' + l[3] + '">' + (d.n[l[0]] ? '<b>' + E(d.n[l[0]]) + '</b>' : '') + '<span lang="en">' + E(l[1]) + '</span>' + (l[2] ? '<small>' + E(l[2]) + '</small>' : '') + '</div>'; }).join(''); }
  function botoes(pt) { return '<div class="ov-b"><button type="button" data-ov="ler" aria-pressed="false">' + ic('livro') + 'Ler junto</button><button type="button" data-ov="pt" aria-pressed="false"' + (pt ? '' : ' hidden') + '>' + ic('idioma') + 'Em português</button></div>'; }
  function html(d) { return '<div class="nm ov"><div class="nm-l au">' + tocador(d) + '</div>' + botoes(d.f.some(function (l) { return l[2]; })) + '<div class="ov-t" hidden>' + falas(d) + '</div></div>'; }
  function carrega(id) { return OV[id] ? Promise.resolve(OV[id]) : new Promise(function (ok) { var s = D.createElement('script'); s.src = 'nova/listening/' + id + '.js?v=1'; s.onload = s.onerror = function () { ok(OV[id]); }; D.head.appendChild(s); }); }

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
    var ov = e.target.closest('.ov'); if (!ov) return; if (ov.dataset.ovp != null) podcast(ov); var l = ov.querySelectorAll('.ov-l'), n = -1; for (var i = 0; i < l.length; i++) if (+l[i].dataset.ovt <= e.detail + .15) n = i;
    if (ov._n === n) return; ov._n = n; [].forEach.call(l, function (x, i) { x.classList.toggle('on', i === n); }); var t = ov.querySelector('.ov-t'), x = l[n]; if (x && !t.hidden) t.scrollTop = Math.max(0, x.offsetTop - t.clientHeight / 3);
  });

  /* aula de Listening cujo áudio era de outro site: entra a conversa nossa, com perguntas sobre ela */
  function aplica(a, d) {
    a._nv = 1; a.midiaPrincipal = { _ov: d }; a.exercicios = a.exercicios.filter(function (x) { return x.id !== 'enquanto'; }).concat({ id: 'enquanto', tipo: 'escolha', titulo: 'Você entendeu?', instrucao: 'Ouça a conversa e responda.', itens: d.q.map(function (q) { var o = ops(q); return { p: q[0], emoji: '', ops: o.ops, c: o.c }; }) });
    if (a.missao && a.missao.tarefa) a.missao.tarefa = a.missao.tarefa.replace('acompanhando a transcrição no elllo.org', 'lendo junto'); if (d.pdf) a.pdf = d.pdf; return a;
  }
  function junta(id, a, cb) { if (!a || a._nv || !/elllo\.org\/Audio/.test((a.midiaPrincipal || {}).mp3 || '')) return cb(a); carrega(id).then(function (d) { cb(d ? aplica(a, d) : a); }); }
  /* a aula já tem conversa nossa e data de liberação: abre mesmo sem vídeo */
  function abre(l) { return !!(l && l.release_at && (W.EBG_OVL || []).indexOf(W.livroDaAula ? livroDaAula(l) : '') >= 0); }
  W.EBG_OUVIR = { abre: abre, html: html, ops: ops, carrega: carrega, junta: junta, aplica: aplica, botoes: botoes, podcast: podcast, falas: falas };
})();
