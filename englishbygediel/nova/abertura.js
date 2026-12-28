/* ÁREA NOVA · abertura (28/12): a logo se desenha no traço dela, com um sopro curto. Uma vez por abertura do site ou do app.
   Só cobre o carregamento: sai quando o desenho termina e a tela está pronta, ou em 2,6s no máximo. Um toque pula.
   O desenho anda só com transform e opacity, pra não engasgar enquanto a página carrega. O som é feito aqui mesmo (sem arquivo):
   toca só onde o navegador deixa e dá pra desligar em Configurações. scripts/nova-area.mjs põe este arquivo dentro da página. */
(function () {
  'use strict';
  var D = document, R = D.documentElement, W = window;
  function le(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function sopro() {
    var C = W.AudioContext || W.webkitAudioContext; if (!C) return; var c; try { c = new C(); } catch (e) { return; }
    function vai() {
      var t = c.currentTime + .02, n = c.sampleRate * 1.1 | 0, b = c.createBuffer(1, n, c.sampleRate), x = b.getChannelData(0), u = 0, i; for (i = 0; i < n; i++) { u = .86 * u + .14 * (Math.random() * 2 - 1); x[i] = u * 2.2; }
      var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = .8; f.frequency.setValueAtTime(260, t); f.frequency.exponentialRampToValueAtTime(2300, t + .5); f.frequency.exponentialRampToValueAtTime(420, t + 1);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.28, t + .46); g.gain.exponentialRampToValueAtTime(.0001, t + 1.02); s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
      var o = c.createOscillator(), h = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(150, t + .62); o.frequency.exponentialRampToValueAtTime(62, t + .95); h.gain.setValueAtTime(.0001, t + .6); h.gain.exponentialRampToValueAtTime(.15, t + .66); h.gain.exponentialRampToValueAtTime(.0001, t + 1.05); o.connect(h); h.connect(c.destination); o.start(t + .6); o.stop(t + 1.1);
      setTimeout(function () { c.close(); }, 1500);
    }
    if (c.state === 'running') vai(); else setTimeout(function () { if (c.state === 'running') vai(); else c.close(); }, 50);   // bloqueado até o primeiro toque: fica sem som
  }
  W.NVAB = { sopro: sopro, som: function (v) { if (v !== undefined) try { localStorage.setItem('nv_som_ab', v); } catch (e) {} return le('nv_som_ab') === '0' ? '0' : '1'; } };
  var a = D.getElementById('nv-ab'), ja = 1; try { ja = sessionStorage.getItem('nv_ab'); sessionStorage.setItem('nv_ab', '1'); } catch (e) {}
  if (!a) return; if (ja) return a.remove();

  /* cada parte aparece varrida por uma régua que gira num canto; o desenho de dentro gira ao contrário e fica parado */
  var S = 132, U = S / 1024, F = 1.6 * S, parado = W.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var P = [   // caminho, canto (x, y), ângulo inicial da régua, giro, início e duração em ms
    ['M 542.8 53.8 C 536.8 54.7, 535.5 56, 533 62.6 C 527 78.6, 534.4 123.7, 549.7 164 C 553.4 173.7, 554.9 177.1, 562.5 193.4 C 588.9 250.6, 641.6 308, 701 344.4 C 742 369.5, 775.9 384.2, 862.5 414.5 C 908.1 430.5, 908.9 430.8, 909 428.7 C 909.5 421.2, 907.6 400.3, 904.8 383 C 884.5 257.8, 803.5 141.5, 698.5 86.8 C 668.8 71.4, 640.6 61.8, 607 55.8 C 594.8 53.6, 552.6 52.3, 542.8 53.8', 530, 440, 180, -92, 0, 210], ['M 532.5 5 C 492.9 8.9, 442.9 22.8, 399.7 42.1 C 248.7 109.1, 136.3 256.2, 116.4 412.7 C 114.5 427.8, 114.7 429.1, 118.7 428.4 C 120.2 428.2, 128.4 426.8, 137 425.4 C 214.9 412.5, 287.1 377.5, 345.5 324.2 C 371.3 300.6, 396.8 268.3, 415.2 236 C 427 215.2, 429.5 209.8, 453.5 154.5 C 484 84.1, 504.6 50.4, 536.6 18.5 L 551.1 4 545.8 4.1 C 542.9 4.2, 536.9 4.6, 532.5 5', 553, 441, 90, -94, 170, 210], ['M 115.4 459.2 C 119.4 513, 139.6 573.7, 170.3 623.9 C 222.4 709.2, 303.7 771.9, 396 797.8 C 421.7 805.1, 454.7 810.6, 457.2 808.1 C 459.1 806.2, 459.4 784.2, 457.6 768.7 C 446.6 674.2, 391.2 583.5, 308.5 524.9 C 261.2 491.4, 190.2 462.9, 125.5 451.4 C 113.6 449.3, 114.6 448.6, 115.4 459.2', 553, 441, 0, -96, 340, 200], ['M 845.5 446.6 C 728.6 455.7, 644.9 503.9, 584.7 596.5 C 565 626.9, 551.4 654.7, 518.5 732.5 C 493.5 791.3, 472.7 835.3, 453.9 869 C 425.4 920, 385.8 969.2, 344.9 1004.1 C 338.1 1010, 331.1 1015.9, 329.5 1017.3 L 326.5 1019.9 329.6 1019.9 C 335.1 1020, 370.7 1010.3, 393.7 1002.5 C 514.3 961.6, 620.1 891.2, 719.8 785.6 C 816.5 683.1, 877.9 582.5, 902 487.3 C 906.2 470.5, 909.7 450.4, 908.6 449.3 C 906.8 447.5, 859.4 445.5, 845.5 446.6', 440, 440, 0, 128, 500, 420]
  ];
  var css = '#nv-ab{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:#0a153f;visibility:visible!important;opacity:1;transition:opacity .26s ease}#nv-ab.fim{opacity:0;pointer-events:none}#nv-ab *{visibility:visible!important}#nv-ab .lg{position:relative;width:' + S + 'px;height:' + S + 'px;transition:transform .3s ease}#nv-ab.fim .lg{transform:scale(1.07)}#nv-ab .rg{position:absolute;overflow:hidden;will-change:transform}#nv-ab svg{position:absolute;width:' + S + 'px;height:' + S + 'px;will-change:transform;fill:#fbf7ee;overflow:visible}', h = '';
  P.forEach(function (p, i) {
    var x = p[1] * U, y = p[2] * U, k = p[3], z = k + p[4], g = 'ms ' + (i === 3 ? 'cubic-bezier(.2,.7,.25,1)' : 'linear') + ' ' + p[5] + 'ms both';
    css += '@keyframes nvr' + i + '{from{transform:rotate(' + k + 'deg)}to{transform:rotate(' + z + 'deg)}}@keyframes nvd' + i + '{from{transform:rotate(' + -k + 'deg)}to{transform:rotate(' + -z + 'deg)}}';
    h += '<div class="rg" style="left:' + (x - F) + 'px;top:' + (y - F) + 'px;width:' + 2 * F + 'px;height:' + F + 'px;transform-origin:' + F + 'px ' + F + 'px;' + (parado ? 'overflow:visible' : 'animation:nvr' + i + ' ' + p[6] + g) + '"><svg viewBox="0 0 1024 1024" style="left:' + (F - x) + 'px;top:' + (F - y) + 'px;transform-origin:' + x + 'px ' + y + 'px;' + (parado ? '' : 'animation:nvd' + i + ' ' + p[6] + g) + '"><path d="' + p[0] + '"/></svg></div>';
  });
  var st = D.createElement('style'); st.textContent = css; st.__nv = 1; D.head.appendChild(st);
  a.innerHTML = '<div class="lg">' + h + '</div>';
  var t0 = Date.now(), foi = 0, min = parado ? 450 : 1080;
  function sai() { if (foi) return; foi = 1; a.classList.add('fim'); setTimeout(function () { a.remove(); st.remove(); }, 320); }
  function pronta() { var l = D.getElementById('login-screen'), m = D.getElementById('mm-porta'); return D.readyState !== 'loading' && (!!(m && m.offsetHeight) || (l && (!l.classList.contains('boot') || getComputedStyle(l).display === 'none' || l.classList.contains('hiding')))); }
  (function v() { var d = Date.now() - t0; if (foi) return; if (d > 2600 || (d >= min && pronta())) return sai(); setTimeout(v, d < min ? min - d : 60); })();
  a.addEventListener('click', sai);
  if (NVAB.som() === '1') sopro();
})();
