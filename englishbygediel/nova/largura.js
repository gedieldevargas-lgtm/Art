/* ÁREA NOVA · Comunidade em duas colunas no computador: cada recado, na ordem, vai pra coluna mais curta. O desenho (lado a lado) está em nova/largura.css; no celular não muda nada. */
(function () {
  var D = document, W = window, vez = 0, ob = null, vistos = new WeakSet();
  function mede() {
    vez = 0; var f = D.querySelector('#pane-feed .fd'); if (!f || !f.offsetWidth || !matchMedia('(min-width:900px)').matches) return;
    var a = 0, b = 0;
    f.querySelectorAll(':scope>.fd-post').forEach(function (p) {
      var h = p.offsetHeight + 14, dir = a > b; if (dir) b += h; else a += h;
      if (p.classList.contains('lg-d') !== dir) p.classList.toggle('lg-d', dir);
      if (ob && !vistos.has(p)) { vistos.add(p); ob.observe(p); }
    });
  }
  function pede() { if (!vez) vez = requestAnimationFrame(mede); }
  /* a página da Comunidade é remontada pelo app, por isso olha o conteúdo inteiro, e só enquanto ela está aberta */
  function liga() { if (W.ResizeObserver) ob = new ResizeObserver(pede); new MutationObserver(function () { if (D.querySelector('#pane-feed.active')) pede(); }).observe(D.querySelector('.content') || D.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] }); addEventListener('resize', pede); pede(); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', liga); else liga();
})();
