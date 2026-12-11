/* HEIC/HEIF (foto do iPhone): converte pra JPEG antes de qualquer upload da plataforma. */
(function () {
  'use strict';
  var LIB = 'https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js', _p = null, FEITO = '__heicOk';
  function ehHeic(f) { return f && (/hei[cf]/i.test(f.type || '') || /\.hei[cf]$/i.test(f.name || '')); }
  function carregar() {
    if (window.heic2any) return Promise.resolve();
    if (_p) return _p;
    _p = new Promise(function (ok, no) {
      var s = document.createElement('script'); s.src = LIB; s.onload = ok; s.onerror = function () { _p = null; no(new Error('lib')); };
      document.head.appendChild(s);
    });
    return _p;
  }
  function aviso(t, ok) { try { if (window.toast) toast(t, ok === false ? '#ef4444' : '#4f6ef7'); } catch (e) {} }
  function converter(f) {
    return carregar().then(function () { return heic2any({ blob: f, toType: 'image/jpeg', quality: 0.85 }); })
      .then(function (r) {
        var b = Array.isArray(r) ? r[0] : r;
        return new File([b], (f.name || 'foto').replace(/\.hei[cf]$/i, '') + '.jpg', { type: 'image/jpeg', lastModified: Date.now() });
      });
  }
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (!el || el.tagName !== 'INPUT' || el.type !== 'file' || el[FEITO]) { if (el) el[FEITO] = false; return; }
    var arr = Array.prototype.slice.call(el.files || []);
    if (!arr.some(ehHeic)) return;
    e.stopImmediatePropagation();
    aviso('📷 Convertendo a foto…');
    Promise.all(arr.map(function (f) { return ehHeic(f) ? converter(f) : f; })).then(function (novos) {
      var dt = new DataTransfer(); novos.forEach(function (f) { dt.items.add(f); });
      el.files = dt.files; el[FEITO] = true;
      el.dispatchEvent(new Event('change', { bubbles: true }));
    }).catch(function () {
      el.value = '';
      aviso('Não consegui abrir essa foto (HEIC). Tire um print dela ou escolha outra.', false);
    });
  }, true);
})();
