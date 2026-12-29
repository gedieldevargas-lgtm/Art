/* ÁREA NOVA · jogos: sons próprios, feitos na hora pelo aparelho (nenhum arquivo, nenhuma música de fora). EBG_SOM.toca('certo'), EBG_SOM.fundo(true). */
(function () {
  'use strict';
  var C = null, saida = null, eco = null, mudo = false, fundoT = null, fundoG = null, rapido = false;
  function ctx() {
    if (!C) { try { C = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
      saida = C.createDynamicsCompressor(); saida.threshold.value = -16; saida.ratio.value = 4; var m = C.createGain(); m.gain.value = .9; saida.connect(m); m.connect(C.destination);
      eco = C.createDelay(.5); eco.delayTime.value = .16; var f = C.createGain(), l = C.createBiquadFilter(); f.gain.value = .26; l.type = 'lowpass'; l.frequency.value = 2600; eco.connect(l); l.connect(f); f.connect(eco); f.connect(saida); }
    if (C.state === 'suspended') C.resume(); return C;
  }
  function nota(f, t0, d, v, o) {   // o: {tipo, ate (desliza pra outra altura), eco, para}
    var c = ctx(); if (!c) return; o = o || {}; var x = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0; x.type = o.tipo || 'triangle'; x.frequency.setValueAtTime(f, t); if (o.ate) x.frequency.exponentialRampToValueAtTime(o.ate, t + d * .8);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d); x.connect(g); g.connect(o.para || saida); if (o.eco) g.connect(eco); x.start(t); x.stop(t + d + .03);
  }
  function marimba(f, t0, v, para) { nota(f, t0, .42, v, { tipo: 'sine', eco: !para, para: para }); nota(f * 4, t0, .09, v * .28, { tipo: 'sine', para: para }); }
  function sopro(t0, d, v, de, ate) { var c = ctx(); if (!c) return; var n = Math.floor(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), a = b.getChannelData(0); for (var i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1); var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + t0; s.buffer = b; f.type = 'bandpass'; f.Q.value = 1.1; f.frequency.setValueAtTime(de, t); f.frequency.exponentialRampToValueAtTime(ate || de, t + d); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + d * .3); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(f); f.connect(g); g.connect(saida); s.start(t); }
  var S = {
    toque: function () { nota(420, 0, .07, .12, { tipo: 'sine', ate: 250 }); sopro(0, .035, .05, 2600); },
    escolhe: function () { nota(300, 0, .1, .16, { tipo: 'sine', ate: 520 }); marimba(784, .05, .1); },
    certo: function () { [659, 784, 1175].forEach(function (f, i) { marimba(f, i * .075, .17); }); nota(1568, .24, .5, .05, { tipo: 'sine', eco: 1 }); },
    errado: function () { nota(311, 0, .22, .11, { ate: 277 }); nota(233, .14, .4, .12, { ate: 185 }); },
    tic: function () { nota(1250, 0, .045, .05, { tipo: 'sine' }); },
    conta: function () { marimba(523, 0, .2); sopro(0, .12, .04, 900, 2200); },
    ja: function () { [523, 784, 1047].forEach(function (f) { marimba(f, 0, .13); }); sopro(0, .4, .06, 500, 5000); },
    entrou: function (n) { var e = [523, 587, 659, 784, 880, 1047, 1175, 1319]; marimba(e[(n || 0) % e.length], 0, .16); nota(e[(n || 0) % e.length] * 1.5, .07, .16, .06, { tipo: 'sine', eco: 1 }); },
    passa: function () { sopro(0, .22, .05, 700, 3200); },
    sobe: function () { [392, 494, 587, 784].forEach(function (f, i) { marimba(f, i * .09, .12); }); },
    tempo: function () { nota(196, 0, .3, .13, { tipo: 'square', ate: 98 }); },
    tambor: function () { for (var i = 0; i < 16; i++) { var t = i * .075; nota(110 + i * 2, t, .09, .05 + i * .008, { tipo: 'sine', ate: 70 }); sopro(t, .05, .018 + i * .003, 1400); } },
    vitoria: function () { [[523, 0], [659, .13], [784, .26], [1047, .4], [784, .58], [1047, .7]].forEach(function (n) { marimba(n[0], n[1], .2); nota(n[0] / 2, n[1], .3, .07); }); [523, 659, 784, 1047, 1319].forEach(function (f) { nota(f, .72, 1.6, .05, { tipo: 'sine', eco: 1 }); }); sopro(.68, .9, .05, 900, 6500); }
  };
  /* fundo enquanto pensa: seis notas suaves em volta de um baixo, acelera no fim do tempo */
  function toca(k, a) { if (mudo || !S[k]) return; try { S[k](a); } catch (e) {} }
  function fundo(liga) {
    clearTimeout(fundoT); fundoT = null; rapido = false; if (fundoG) { var g0 = fundoG; fundoG = null; try { g0.gain.setTargetAtTime(0, C.currentTime, .08); } catch (e) {} setTimeout(function () { try { g0.disconnect(); } catch (e) {} }, 700); }
    if (!liga || mudo) return; var c = ctx(); if (!c) return; fundoG = c.createGain(); fundoG.gain.value = .5; fundoG.connect(saida);
    var i = 0, ACO = [[220, 330, 440, 523], [175, 262, 349, 440], [196, 294, 392, 494], [165, 247, 330, 392]], DES = [1, 2, 3, 2, 1, 3, 2, 3];
    (function passo() { if (!fundoG) return; if (document.visibilityState === 'visible') { var a = ACO[Math.floor(i / 8) % 4], n = i % 8; if (n % 4 === 0) nota(a[0] / 2, 0, .34, .1, { tipo: 'sine', para: fundoG }); marimba(a[DES[n]], 0, n % 2 ? .035 : .055, fundoG); } i++; fundoT = setTimeout(passo, rapido ? 165 : 235); })();
  }
  window.EBG_SOM = { toca: toca, fundo: fundo, apressa: function () { rapido = true; }, acorda: ctx, mudo: function (v) { if (v !== undefined) { mudo = !!v; if (mudo) fundo(false); } return mudo; } };
  addEventListener('pointerdown', function u() { ctx(); removeEventListener('pointerdown', u); });
})();
