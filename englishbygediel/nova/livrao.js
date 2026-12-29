/* ÁREA NOVA · livro completo (29/12: "um e-book completo, como se fosse um livro didático, somando todos os e-books de todas as aulas... de forma que ele se atualiza").
   Aqui fica só a porta: o cartão no alto de Materiais, que só o Gediel vê. O leitor (nova/livrao-leitor.js) baixa quando ele abre.
   Pra abrir pros alunos um dia: mexa em pode(), logo abaixo. Hoje é só professor/administrador. */
(function () {
  'use strict';
  var W = window, D = document, eu = D.currentScript, JS = eu && eu.dataset.leitor || 'nova/livrao-leitor.js', CSS = eu && eu.dataset.css || 'nova/livrao-estilo.css', vem = null;
  function pode() { return !!(W._isAdmin || (((W.EBG_ACESSO || {}).estado) || {}).admin); }
  function abre() {
    if (!pode()) return; if (W.NVLV_LEITOR) return NVLV_LEITOR.abre();
    if (vem) return; vem = 1; var l = D.createElement('link'), s = D.createElement('script'); l.rel = 'stylesheet'; l.href = CSS; s.src = JS;
    var css = new Promise(function (ok) { l.onload = l.onerror = ok; }); s.onload = function () { css.then(function () { vem = null; if (pode()) NVLV_LEITOR.abre(); }); }; s.onerror = function () { vem = null; s.remove(); l.remove(); }; D.head.appendChild(l); D.head.appendChild(s);
  }
  /* quem chama é a tela de Materiais (nova/telas.js), cada vez que ela se desenha */
  function cartao(w, n) {
    var c = w.querySelector('.lvr-ct'); if (!pode()) { if (c) c.remove(); return; }
    if (!c) { c = D.createElement('button'); c.type = 'button'; c.className = 'lvr-ct'; c.dataset.lvr = 'abre'; c.innerHTML = '<span class="lvr-mi"><img src="img/logo-mi.svg" alt=""><b>Inglês<br>Inteligente</b></span><span class="tx"><b>Livro completo</b><small></small></span>' + NV.ic('dir'); w.insertBefore(c, w.querySelector('.mtl')); }
    c.querySelector('small').textContent = n ? n + ' aulas' : ''; 
  }
  D.addEventListener('click', function (e) { if (e.target.closest('[data-lvr=abre]')) abre(); });
  W.NVLV = { pode: pode, cartao: cartao, abre: abre };
})();
