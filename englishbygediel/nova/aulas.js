/* ÁREA NOVA · cada aula com a própria capa, título dentro, sem a imagem nem o título do YouTube.
   As capas vêm de nova/capas-aulas.js (gerado). Aula nova sem capa: capa automática com o título, nunca a do YouTube. */
(function () {
  'use strict';
  var D = document, W = window, M = W.NVA || {}, velha = W.lessonCover;
  function n(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ''); }
  function arq(l) { var t = n(l && l.title); return M[t] || M[t.replace(/^listening/, '')] || null; }
  function programa(l) { var m = (W._stMods || []).filter(function (x) { return x.id === l.module_id; })[0]; return !m || (m.trilha || 'programa') === 'programa'; }
  W.lessonCover = function (l) {
    if (!l) return null; if (!programa(l)) return velha ? velha(l) : null;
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

  function olha(id, fn) { var v = D.getElementById(id); if (!v) return setTimeout(function () { olha(id, fn); }, 400); fn(v); new MutationObserver(function () { fn(v); }).observe(v, { childList: true, subtree: true }); }
  olha('mod-view-lesson', video);
  /* card do Início: o título já vem escrito embaixo, então a foto vai sem ele */
  olha('pane-home', function (v) { var m = v.querySelector('#hm-aula .cv img'); if (m && /img\/aulas\/[a-z0-9-]*\d\.webp$/.test(m.getAttribute('src'))) m.src = m.getAttribute('src').replace(/\.webp$/, '-l.webp'); });
})();
