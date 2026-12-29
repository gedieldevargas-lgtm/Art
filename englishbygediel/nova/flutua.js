/* ÁREA NOVA · vídeo que acompanha (pedido de 25/12): com a aula tocando, rolar pra baixo ou ir pra outra parte deixa o vídeo pequeno no canto de baixo, à direita.
   O iframe nunca sai do lugar no DOM (mudar de lugar recomeçaria o vídeo): só muda de posição e tamanho pelo CSS (nova/aluno.css, .vf-on).
   Só flutua se estiver tocando. Um som por vez: áudio de exercício, gravação da voz ou outro vídeo pausam a aula. */
(function () {
  'use strict';
  var D = document, W = window, est = 0, on = false, el = null, lugar = null, aula = null, raf = 0;
  function yt() { return D.getElementById('les-yt'); }
  function caixa() { var f = yt(); return f && f.closest('.player-wrap'); }
  function manda(fn) { var f = yt(); try { f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: fn, args: [] }), '*'); } catch (e) {} }
  function pausa() { if (est === 1 || est === 3) { manda('pauseVideo'); est = 2; } }
  function ic(n) { return W.NV && NV.ic ? NV.ic(n) : ''; }
  function E(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* quanto do lugar do vídeo está à vista (0 fora da aula) */
  function visto(x) {
    var v = D.getElementById('mod-view-lesson'); if (W.currentPage !== 'modulos' || !v || v.style.display !== 'block') return 0;
    var r = x.getBoundingClientRect(), c = v.closest('.content'), q = c ? c.getBoundingClientRect() : { top: 0, bottom: innerHeight }; if (!r.height) return 0;
    return Math.max(0, Math.min(r.bottom, q.bottom, innerHeight) - Math.max(r.top, q.top, 0)) / r.height;
  }
  function entra(w) {
    on = true; el = w; aula = { m: W._stCurMod, l: W._stCurLes };
    lugar = D.createElement('div'); lugar.className = 'vf-lugar'; lugar.style.height = w.offsetHeight ? w.offsetHeight + 'px' : ''; w.parentNode.insertBefore(lugar, w);
    var b = w.querySelector('.vf-bar'); if (!b) { b = D.createElement('div'); b.className = 'vf-bar'; w.appendChild(b); }
    b.innerHTML = '<button type="button" class="t" data-vf="volta">' + E(aula.l && aula.l.title) + '</button><button type="button" data-vf="volta" aria-label="Voltar pra aula">' + ic('ampliar') + '</button><button type="button" data-vf="fecha" aria-label="Fechar o vídeo">' + ic('x') + '</button>';
    D.body.classList.add('vf'); w.classList.add('vf-on');
  }
  function sai() { on = false; if (lugar) lugar.remove(); lugar = null; D.body.classList.remove('vf', 'vf-ex'); if (el) el.classList.remove('vf-on'); el = null; }
  function avalia() {
    raf = 0; if (D.fullscreenElement || D.webkitFullscreenElement) return; var w = caixa();
    if (on && (w !== el || !lugar || !lugar.isConnected)) sai();   // outra aula abriu: o vídeo antigo já saiu
    if (!w) return;
    if (!on) { if ((est === 1 || est === 3) && visto(w) < .3) entra(w); } else if (visto(lugar) > .6) sai();
    if (on) D.body.classList.toggle('vf-ex', W.currentPage === 'modulos' && !!D.querySelector('#mod-view-lesson[style*="block"] .au-lv.on'));   // celular: com o Praticar aberto vira uma faixa fina
  }
  function ja() { if (!raf) raf = requestAnimationFrame(avalia); }
  function volta() {
    if (!on || !aula) return; if (W.currentPage !== 'modulos') { if (W.NV && NV.go) NV.go('modulos'); else W.goTo('modulos'); }
    W._stCurMod = aula.m; W._stCurLes = aula.l; W.modShow('lesson'); var l = lugar; if (l) l.scrollIntoView({ block: 'center' }); avalia(); setTimeout(function () { if (on && lugar) { lugar.scrollIntoView({ block: 'center' }); avalia(); } }, 260);
  }
  function fecha() { pausa(); manda('pauseVideo'); est = 2; sai(); }

  W.addEventListener('message', function (e) {
    var f = yt(); if (!f || e.source !== f.contentWindow) return; var d = e.data; if (typeof d === 'string') { try { d = JSON.parse(d); } catch (x) { return; } } if (!d) return;
    var s = d.event === 'onStateChange' ? d.info : d.event === 'infoDelivery' && d.info ? d.info.playerState : null; if (typeof s !== 'number') return; est = s; if (s === 1) calaResto(); ja();
  });
  D.addEventListener('load', function (e) { if (e.target && e.target.id === 'les-yt') { est = 0; ja(); } }, true);
  D.addEventListener('scroll', ja, { capture: true, passive: true }); W.addEventListener('resize', ja); D.addEventListener('fullscreenchange', ja);
  D.addEventListener('click', function (e) { var b = e.target.closest('[data-vf]'); if (!b) return setTimeout(ja, 0); e.preventDefault(); e.stopPropagation(); if (b.dataset.vf === 'volta') volta(); else fecha(); }, true);
  ['goTo', 'modShow'].forEach(function (n) { var o = W[n]; if (typeof o === 'function') W[n] = function () { var r = o.apply(this, arguments); avalia(); return r; }; });
  /* a mesma aula que está tocando não recomeça: volta pro ponto em que está */
  var abre = W.openLesson; if (abre) W.openLesson = function (id) { if (on && aula && aula.l && aula.l.id === id && caixa() === el) { volta(); return Promise.resolve(); } return abre.apply(this, arguments); };
  /* reagir (emoji) também não recarrega mais o vídeo: só os botões mudam */
  var reage = W.toggleReact, pinta = W.renderLesson, segura = false;
  if (reage && pinta) {
    W.renderLesson = function () { if (segura) return Promise.resolve(); return pinta.apply(this, arguments); };
    W.toggleReact = async function (em) {
      var row = D.querySelector('#mod-view-lesson .react-row'); if (!row || !yt()) return reage(em); if (segura) return; segura = true;
      try { await reage(em); } finally { segura = false; }
      try {
        var r = (await W._sb.from('mi_lesson_reactions').select('user_id,emoji').eq('lesson_id', W._stCurLes.id)).data || [], u = (await W._sb.auth.getSession()).data.session, me = u && u.user.id, n = {}, meu = '';
        r.forEach(function (x) { n[x.emoji] = (n[x.emoji] || 0) + 1; if (x.user_id === me) meu = x.emoji; });
        [].forEach.call(row.querySelectorAll('.react-btn'), function (b) { var m = (b.getAttribute('onclick') || '').match(/'([^']+)'/), k = m && m[1]; b.classList.toggle('on', k === meu); var c = b.querySelector('.cnt'); if (n[k]) { if (!c) { c = D.createElement('span'); c.className = 'cnt'; b.appendChild(c); } c.textContent = n[k]; } else if (c) c.remove(); });
      } catch (e) {}
    };
  }

  /* um som por vez */
  function calaResto() { try { W.speechSynthesis && speechSynthesis.cancel(); } catch (e) {} }
  function vigia(w) {
    try {
      if (!w || w.__vf) return; w.__vf = 1;
      var P = w.HTMLMediaElement && w.HTMLMediaElement.prototype, tp = P && P.play; if (tp) P.play = function () { if (!this.muted && this.volume > 0 && !/^data:/.test(this.src || '')) pausa(); return tp.apply(this, arguments); };
      var S = w.speechSynthesis, fala = S && S.speak; if (fala) S.speak = function (u) { if (u && u.volume !== 0) pausa(); return fala.call(S, u); };
      [w.SpeechRecognition, w.webkitSpeechRecognition].forEach(function (R) { if (R && R.prototype && R.prototype.start && !R.prototype.__vf) { R.prototype.__vf = 1; var st = R.prototype.start; R.prototype.start = function () { pausa(); return st.apply(this, arguments); }; } });
      var M = w.navigator.mediaDevices, gm = M && M.getUserMedia; if (gm) M.getUserMedia = function (c) { if (c && c.audio) pausa(); return gm.apply(M, arguments); };
    } catch (e) {}
  }
  vigia(W);
  D.addEventListener('load', function (e) { var f = e.target; if (f && f.tagName === 'IFRAME' && f.id !== 'les-yt') try { if (f.contentDocument) vigia(f.contentWindow); } catch (x) {} }, true);
  /* outro vídeo aberto por cima (devocional, sala, música): a aula pausa e sai do canto */
  W.addEventListener('blur', function () { setTimeout(function () { var a = D.activeElement; if (a && a.tagName === 'IFRAME' && a.id !== 'les-yt' && /youtube|spotify/.test(a.src || '')) { if (on) fecha(); else pausa(); } }, 60); });
  setInterval(function () { if (on && D.querySelector('#mi-dvp iframe[src*="youtube"],#mt-ov.on iframe,#mi-teste.on iframe')) return fecha(); avalia(); }, 1200);
  W.NVF = { on: function () { return on; }, est: function () { return est; } };
})();
