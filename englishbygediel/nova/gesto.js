/* ÁREA NOVA · gesto de voltar do celular (e o botão voltar do navegador): fecha o que está aberto por cima ou volta uma tela, em vez de sair da área.
   Fora do Início fica guardada uma entrada no histórico; o gesto gasta essa entrada e aqui ela vira o mesmo Voltar da tela. Os jogos cuidam do gesto sozinhos (nova/jogos/area.js). */
(function () {
  'use strict';
  var W = window, D = document, armado = false, H = W.history; if (!H || !H.pushState) return;
  function proprio() { return /\b(prp-on|adn-on)\b/.test(D.body.className); }   // professor e administrador têm a navegação deles
  /* a camada que está por cima de tudo no meio da tela (folha, tarefa aberta, aviso), se der pra fechar */
  function camada() {
    var tm = D.getElementById('task-modal'); if (tm && tm.classList.contains('open') && !D.querySelector('.vt,.gf,.fol') && W.closeTaskModal) return { b: { click: function () { W.closeTaskModal(); } } };
    var e = D.elementFromPoint(W.innerWidth / 2, W.innerHeight / 2), c = null;
    for (; e && e !== D.body; e = e.parentElement) if (getComputedStyle(e).position === 'fixed') c = e;
    if (!c || c.closest('.main') || c.id === 'login-screen' || c.id === 'nv-ab' || c.id === 'mi-entry') return null;
    var b = [].filter.call(c.querySelectorAll('button,[role=button]'), function (x) { return x.offsetWidth && /(^|[\s-])(x|close)(\s|$)/.test(x.className) || x.offsetWidth && /^(voltar|fechar|agora não|depois)/i.test((x.getAttribute('aria-label') || x.textContent || '').trim()); })[0]; return b ? { b: b } : null;
  }
  function longe() { return !proprio() && D.body.dataset.pg && ((W.currentPage || 'home') !== 'home' || !!camada()); }
  function arma() { if (!armado && longe()) { try { H.pushState({ nv: 1 }, ''); armado = true; } catch (e) {} } }
  addEventListener('popstate', function () {
    if (!armado) return; armado = false; if (proprio()) return; var c = camada(), v = D.getElementById('mi-voltar');
    if (c) c.b.click(); else if ((W.currentPage || 'home') !== 'home' && v) v.click();
    setTimeout(arma, 260);
  });
  var g = W.goTo; if (g) W.goTo = function () { var r = g.apply(this, arguments); arma(); return r; };
  D.addEventListener('click', function () { setTimeout(arma, 420); }, true);
  setInterval(arma, 900);   // telas que abrem sozinhas, como a do checklist completo
})();
