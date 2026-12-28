/* ÁREA NOVA · cada aula com a própria capa, título dentro, sem a imagem nem o título do YouTube.
   As capas vêm de nova/capas-aulas.js (gerado). Aula nova sem capa: capa automática com o título, nunca a do YouTube. */
(function () {
  'use strict';
  var D = document, W = window, M = W.NVA || {}, velha = W.lessonCover;
  function n(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ''); }
  function arq(l) { var t = n(l && l.title); return M[t] || M[t.replace(/^listening/, '')] || null; }
  function programa(l) { var m = (W._stMods || []).filter(function (x) { return x.id === l.module_id; })[0]; return !m || (m.trilha || 'programa') === 'programa'; }
  W.lessonCover = function (l) {
    if (!l) return null; var mx = (((W.EBG_ACESSO || {}).estado || {}).cfg || {}).nvCapas; if (mx && mx[l.id]) return mx[l.id]; if (!programa(l)) return velha ? velha(l) : null;
    var a = arq(l); return a ? 'nova/img/aulas/' + a + '.webp' : l.cover_url || null;
  };

  /* vídeo: a capa fica por cima até começar a tocar (o toque passa direto pro vídeo, então é um toque só) */
  function video(v) {
    var f = v.querySelector('#les-yt'), w = f && f.parentNode; if (!w || w.querySelector('.nv-cap')) return;
    var l = W._stCurLes, c = l && W.lessonCover(l), o = D.createElement('div'); o.className = 'nv-cap';
    o.innerHTML = (c ? '<img alt="" src="' + c.replace(/"/g, '&quot;') + '">' : W.capaAuto ? W.capaAuto(l && l.title) : '') + '<i class="pl"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.86l11-6.8a1 1 0 0 0 0-1.72l-11-6.8A1 1 0 0 0 8 5.2z"/></svg></i><b class="g a"></b><b class="g z"></b>';
    w.appendChild(o);
  }
  function cap(on) { var o = D.querySelector('#mod-view-lesson .nv-cap'); if (o) o.classList.toggle('off', !on); }
  D.addEventListener('click', function (e) {
    if (!e.target.closest('.nv-cap .g')) return; var f = D.getElementById('les-yt');
    try { f.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'playVideo', args: [] }), '*'); } catch (x) {} setTimeout(function () { cap(false); }, 900);
  });
  W.addEventListener('blur', function () { setTimeout(function () { var a = D.activeElement; if (a && a.id === 'les-yt') cap(false); }, 60); });
  W.addEventListener('message', function (e) {
    var f = D.getElementById('les-yt'); if (!f || e.source !== f.contentWindow) return; var d = e.data; if (typeof d === 'string') { try { d = JSON.parse(d); } catch (x) { return; } } if (!d) return;
    var s = d.event === 'onStateChange' ? d.info : d.event === 'infoDelivery' && d.info ? d.info.playerState : null; if (s === 1 || s === 3) cap(false); else if (s === 0) { cap(true); try { f.blur(); } catch (x) {} }
  });

  /* aula por dentro (24/12): vídeo, e logo embaixo Praticar, e-book e aula vista; depois reações e comentários. Os exercícios só aparecem no Praticar */
  var ic = W.NV && NV.ic, aberta = '';
  function arruma(v) {
    if (v.querySelector('.au-bar') || !v.querySelector('.react-row') || !W._stCurLes) return; ic = ic || NV.ic;
    var l = W._stCurLes, pw = v.querySelector('.player-wrap,.waiting-box'), gr = v.querySelector('.aula-grid'), lv = v.querySelector('#aula-livro'), base = gr || pw, bv = v.querySelector('#btn-vista'), b = D.createElement('div'); if (!base) return;
    var h1 = v.querySelector('.nv-cap img'), ts = [].filter.call(v.children, function (x) { return x.tagName === 'DIV' && !x.className && !x.children.length; });
    if (ts[0]) ts[0].classList.add('au-esc'); if (ts[1] && h1) ts[1].classList.add('au-esc');   // número da aula e título: a capa já mostra
    var d = v.querySelector('.lesson-desc'); if (d) d.classList.add('au-esc');
    b.className = 'au-bar'; b.innerHTML = '<button type="button" class="nv-btn" data-au="praticar" disabled>' + ic('jogos', 1) + '<span>Praticar</span></button><a class="au-b" data-au="ebook" target="_blank" rel="noopener" hidden>' + ic('livro') + '<span>E-book</span></a>' + '<button type="button" class="au-b" data-au="falar" hidden>' + ic('microfone') + '<span>Falar</span></button>' + (bv ? '<button type="button" class="au-b au-v' + (bv.classList.contains('on') ? ' on' : '') + '" data-au="vista" aria-pressed="' + bv.classList.contains('on') + '">' + ic('ok') + '<span>Vista</span></button>' : '');
    base.insertAdjacentElement('afterend', b); falas(b, l); if (bv) bv.parentNode.classList.add('au-esc');
    var rr = v.querySelector('.react-row'), bt = v.querySelector('.lesson-btns'), nav = v.querySelector('.les-nav'), pt = b;
    if (lv) { lv.classList.add('au-lv'); pt.insertAdjacentElement('afterend', lv); pt = lv; }
    if (bt) { pt.insertAdjacentElement('afterend', bt); pt = bt; } pt.insertAdjacentElement('afterend', rr); if (nav) v.appendChild(nav);
    var fim = v.querySelector('.comment-box'), com = v.querySelector('#les-comments'), sh = com && com.previousElementSibling; if (sh && sh.classList.contains('sec-hd')) sh.classList.add('au-esc'); if (fim && com) com.parentNode.insertBefore(fim, com);
    var t = v.querySelector('#les-comment-txt'); if (t) { t.placeholder = 'Escreva um comentário'; t.rows = 1; }
    if (!lv) { b.classList.add('so'); return; }
    var n = 0, tm = setInterval(function () {
      if (!lv.isConnected || ++n > 40) { clearInterval(tm); if (lv.isConnected && !lv.querySelector('.lv-sec')) { b.classList.add('so'); lv.remove(); } return; }
      if (!lv.querySelector('.lv-sec')) return; clearInterval(tm); var e = lv.querySelector('.lv-baixar'), a = b.querySelector('[data-au=ebook]'); if (e) { a.href = e.getAttribute('href'); if (e.hasAttribute('download')) a.setAttribute('download', ''); a.hidden = false; }
      b.querySelector('[data-au=praticar]').disabled = false; if (aberta === l.id || (!l.youtube_url && W.EBG_OUVIR && EBG_OUVIR.abre(l))) praticar(1);
    }, 150);
  }
  /* Falar: treina em voz alta o que esta aula ensina (nova/fala.js) */
  function falas(b, l) { var id = W.livroDaAula && livroDaAula(l), f = b.querySelector('[data-au=falar]'); if (!id || !W.EBG_TREINO || !EBG_TREINO.temAula || (W.isOpen && !isOpen(l))) return; EBG_TREINO.temAula(id).then(function (n) { if (n) { f.dataset.l = id; f.hidden = false; } }); }
  function praticar(sem) {
    var v = D.getElementById('mod-view-lesson'), lv = v.querySelector('.au-lv'), b = v.querySelector('[data-au=praticar]'), on = sem ? true : !lv.classList.contains('on'); if (!lv) return; aberta = on ? W._stCurLes.id : ''; lv.classList.toggle('on', on); b.setAttribute('aria-expanded', on); b.querySelector('span').textContent = on ? 'Fechar' : 'Praticar';
    if (on) { lv.querySelectorAll('details.lv-sec').forEach(function (d) { d.open = true; }); if (!sem) setTimeout(function () { b.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 60); }
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-au]'); if (!b || b.tagName === 'A') return; if (b.dataset.au === 'praticar') return praticar(); if (b.dataset.au === 'falar') { try { var y = D.getElementById('les-yt'); y.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: [] }), '*'); } catch (x) {} return EBG_TREINO.aula(b.dataset.l); }
    if (b.dataset.au === 'vista') { var o = D.getElementById('btn-vista'); if (!o) return; o.click(); var on = o.classList.contains('on'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }
  });

  function olha(id, fn) { var v = D.getElementById(id); if (!v) return setTimeout(function () { olha(id, fn); }, 400); fn(v); new MutationObserver(function () { fn(v); }).observe(v, { childList: true, subtree: true }); }
  olha('mod-view-lesson', function (v) { video(v); arruma(v); });
  /* card do Início: o título já vem escrito embaixo, então a foto vai sem ele */
  olha('pane-home', function (v) { var m = v.querySelector('#hm-aula .cv img'); if (m && /img\/aulas\/[a-z0-9-]*\d\.webp$/.test(m.getAttribute('src'))) m.src = m.getAttribute('src').replace(/\.webp$/, '-l.webp'); });
})();
