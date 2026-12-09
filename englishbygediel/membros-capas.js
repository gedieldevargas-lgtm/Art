/* Capas do YouTube em alta resolução: troca hqdefault (480x360) por maxresdefault (1280x720),
   com queda automática pra sddefault/hqdefault quando o vídeo não tem a versão grande. */
(function () {
  'use strict';
  var RE = /(https:\/\/i\.ytimg\.com\/vi\/[\w-]{11}\/)(hqdefault|mqdefault|sddefault)\.jpg/;
  var ORDEM = ['maxresdefault', 'sddefault', 'hqdefault'];
  function melhorar(img) {
    if (!img || !img.src || img.src === img.dataset.hdSrc || img.dataset.hd === img.src) return;
    var m = RE.exec(img.src); if (!m) return;
    img.dataset.hd = img.src; var base = m[1], i = 0;
    function tenta() {
      var t = new Image(); t.onload = function () { if (t.naturalWidth > 200 || i >= ORDEM.length - 1) { img.dataset.hdSrc = t.src; img.src = t.src; } else { i++; tenta(); } };
      t.onerror = function () { if (i < ORDEM.length - 1) { i++; tenta(); } };
      t.src = base + ORDEM[i] + '.jpg';
    }
    tenta();
  }
  function varre(no) { if (no.nodeType !== 1) return; if (no.tagName === 'IMG') melhorar(no); else [].forEach.call(no.querySelectorAll('img[src*="ytimg.com"]'), melhorar); }
  function iniciar() {
    varre(document.body);
    new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'attributes') melhorar(m.target); else [].forEach.call(m.addedNodes, varre); }); })
      .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
  }
  if (document.body) iniciar(); else document.addEventListener('DOMContentLoaded', iniciar);
})();
