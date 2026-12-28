/* ÁREA NOVA · flechinhas nas fileiras que rolam pro lado (28/12). Só pra quem usa mouse: no celular segue com o dedo.
   Cada seta aparece só quando ainda tem coisa pra ver naquele lado. Vale pra toda fileira da lista FILAS, em qualquer tela. */
(function () {
  var D = document, W = window, FILAS = '.nv-row,.ctx-grid,.flr,.gp-cl,.gp-cq .fx,.gp-st,.on-est,.pr-cats,.prp-pl,.prp-bo,.prp-ob,.adn-pr,.adn-pl';
  var mouse = W.matchMedia ? W.matchMedia('(any-hover:hover) and (any-pointer:fine)') : { matches: true }, vistas = [], fila = false;
  function seta(r, lado) {
    var b = D.createElement('button'); b.type = 'button'; b.className = 'nv-flx nv-flx-' + (lado < 0 ? 'e' : 'd'); b.setAttribute('aria-label', lado < 0 ? 'Ver os anteriores' : 'Ver os próximos'); b.innerHTML = W.NV ? NV.ic(lado < 0 ? 'esq' : 'dir') : ''; b.hidden = true;
    b.onclick = function (e) {
      e.preventDefault(); e.stopPropagation(); r.dataset.mexeu = 1; var calmo = W.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
      r.scrollBy({ left: lado * Math.max(120, r.clientWidth * .8), behavior: calmo ? 'auto' : 'smooth' });
    };
    return b;
  }
  function posiciona(v) {
    var r = v.r, sobra = r.scrollWidth - r.clientWidth, ok = mouse.matches && sobra > 6 && r.offsetParent && r.clientWidth > 90, h = r.offsetHeight;
    var e = ok && r.scrollLeft > 4, d = ok && r.scrollLeft < sobra - 4, foco = D.activeElement;
    if (!e && foco === v.e && d) { v.d.hidden = false; v.d.focus(); } if (!d && foco === v.d && e) { v.e.hidden = false; v.e.focus(); }
    v.e.hidden = !e; v.d.hidden = !d; if (!e && !d) return;
    var p = h < 90 ? 30 : 40, y = r.offsetTop + (h < 90 ? h / 2 : h * .42) - p / 2, x = r.offsetLeft;
    [v.e, v.d].forEach(function (b) { b.style.width = b.style.height = p + 'px'; b.style.top = Math.round(y) + 'px'; });
    v.e.style.left = x + 4 + 'px'; v.d.style.left = Math.round(x + r.offsetWidth - p - 4) + 'px';
  }
  function olha() {
    fila = false;
    vistas = vistas.filter(function (v) { if (v.r.isConnected && v.e.isConnected && v.e.parentNode === v.r.parentNode) return true; v.e.remove(); v.d.remove(); v.r._st = 0; if (v.ro) v.ro.disconnect(); return false; });
    if (mouse.matches) [].forEach.call(D.querySelectorAll(FILAS), function (r) {
      if (r._st || !r.parentNode) return; var s = getComputedStyle(r); if (!/auto|scroll/.test(s.overflowX) || s.position === 'fixed') return;
      var v = r._st = { r: r, e: seta(r, -1), d: seta(r, 1) }; r.parentNode.insertBefore(v.e, r); r.parentNode.insertBefore(v.d, r.nextSibling);
      r.addEventListener('scroll', function () { if (v.q) return; v.q = 1; requestAnimationFrame(function () { v.q = 0; posiciona(v); }); }, { passive: true });
      if (W.ResizeObserver) { v.ro = new ResizeObserver(function () { posiciona(v); }); v.ro.observe(r); }
      vistas.push(v);
    });
    vistas.forEach(posiciona);
  }
  function pede() { if (!fila) { fila = true; setTimeout(olha, 90); } }
  new MutationObserver(function (l) { for (var i = 0; i < l.length; i++) { var t = l[i].target; if (!(t.classList && t.classList.contains('nv-flx')) && !(l[i].addedNodes.length === 1 && l[i].addedNodes[0].classList && l[i].addedNodes[0].classList.contains('nv-flx'))) return pede(); } }).observe(D.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'data-pg', 'hidden'] });
  W.addEventListener('resize', pede); W.addEventListener('load', pede); if (mouse.addEventListener) mouse.addEventListener('change', pede);
  W.NVsetas = pede; pede();
})();
