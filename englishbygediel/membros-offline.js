/* Modo offline leve: guarda checklist de hoje, Meu plano, jogos e e-books das aulas no aparelho e avisa quando está sem internet. */
(function () {
  'use strict';
  if (!('serviceWorker' in navigator) || location.protocol !== 'https:') return;
  var aviso = null;
  function faixa(on) {
    if (on && !aviso) {
      aviso = document.createElement('div'); aviso.setAttribute('data-notr', '1');
      aviso.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:max(8px,env(safe-area-inset-top,0px));z-index:9800;background:#1f2937;color:#fff;border:1px solid rgba(255,255,255,.25);border-radius:99px;padding:7px 14px;font-size:12.5px;font-weight:700;box-shadow:0 6px 20px rgba(0,0,0,.35)';
      aviso.textContent = '📴 Sem internet · modo offline';
      document.body.appendChild(aviso);
    } else if (!on && aviso) { aviso.remove(); aviso = null; }
  }
  window.addEventListener('offline', function () { faixa(true); });
  window.addEventListener('online', function () { faixa(false); preparar(); });
  if (!navigator.onLine) setTimeout(function () { faixa(true); }, 800);

  /* depois que a página carregou, manda o service worker guardar tudo que ela usa + jogos + lista de e-books */
  function preparar() {
    try {
      navigator.serviceWorker.ready.then(function (reg) {
        var w = reg.active || navigator.serviceWorker.controller; if (!w) return;
        var us = {}, add = function (u) { try { var x = new URL(u, location.href); if (x.origin === location.origin && x.pathname.indexOf('/.netlify/') !== 0) us[x.pathname + x.search] = 1; } catch (e) {} };
        performance.getEntriesByType('resource').forEach(function (r) { add(r.name); });
        ['membros.html', 'jogos.html', 'livro/aulas/_lista.json'].forEach(add);
        w.postMessage({ t: 'pre', urls: Object.keys(us) });
      });
    } catch (e) {}
  }
  setTimeout(preparar, 12000);
})();
