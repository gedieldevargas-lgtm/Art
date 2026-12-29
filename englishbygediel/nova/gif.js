/* ÁREA NOVA · GIFs com as reações do Gediel, pra publicar na Comunidade. EBG_GIF.abrir(function (url) {...}).
   Pra pôr mais: três arquivos em nova/img/gifs (nome.webp vai no post, nome-m.webp é a miniatura leve em movimento, nome-p.webp é a parada que aparece antes) e uma linha na lista M: [nome, o que é, altura dividida pela largura se não for quadrado]. */
(function () {
  'use strict';
  var W = window, D = document, ov = null;
  var M = [
    ['01-joinha', 'Mandou bem', 1.425], ['02-gargalhada', 'Gargalhada'], ['04-sorrisao', 'Sorrisão'], ['03-perfeito', 'Perfeito'], ['05-tarefa-enviada', 'Tarefa enviada'],
    ['10-sera', 'Será que acertei?'], ['06-so-observando', 'Só observando'], ['07-audio-em-ingles', 'Áudio em inglês'], ['08-nao-entendi', 'Não entendi nada'], ['09-e-agora', 'E agora?']
  ];
  function fecha() { if (ov) ov.remove(); ov = null; }
  function abrir(fn) {
    fecha(); ov = D.createElement('div'); ov.className = 'gf'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'Escolha o GIF');
    ov.innerHTML = '<div class="gt"><button type="button" class="gx" aria-label="Voltar">' + W.NV.ic('esq') + '</button><b>Escolha o GIF</b></div><div class="gg"></div>'; D.body.appendChild(ov);
    var g = ov.querySelector('.gg'), n = Math.max(2, Math.min(5, Math.floor(g.clientWidth / 210))), h = []; while (h.length < n) { h.push(0); g.insertAdjacentHTML('beforeend', '<div class="gc"></div>'); }
    M.forEach(function (m) { var u = 'nova/img/gifs/' + m[0], a = m[2] || 1, i = h.indexOf(Math.min.apply(null, h)); h[i] += a; g.children[i].insertAdjacentHTML('beforeend', '<button type="button" data-u="/' + u + '.webp" aria-label="' + m[1] + '" style="aspect-ratio:1/' + a + ';background:url(' + u + '-p.webp) center/cover"><img src="' + u + '-m.webp" alt="" loading="lazy"></button>'); });
    ov.addEventListener('click', function (e) { if (e.target.closest('.gx')) return fecha(); var b = e.target.closest('[data-u]'); if (b) { var u = b.dataset.u; fecha(); if (fn) fn(u); } });
  }
  W.EBG_GIF = { abrir: abrir };
})();
