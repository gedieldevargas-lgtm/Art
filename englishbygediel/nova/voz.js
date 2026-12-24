/* ÁREA NOVA · voz natural gravada (24/12: "revezar um exercício com as vozes femininas, outro com as masculinas").
   Os áudios já estão prontos no site (nova/voz/f = feminina, nova/voz/m = masculina): não custam nada por uso e tocam igual em qualquer celular.
   Quem fala continua chamando a fala do navegador; aqui a gente troca pela gravação quando ela existe.
   Se o texto mudou depois da gravação, ou se está sem internet, volta sozinho pra voz do aparelho.
   A lista do que está gravado vem em nova/voz-aulas.js (aulas e checklist) e nova/voz-jogos.js (jogos). */
(function () {
  if (window.EBG_GRAVADA) return;
  var N = 7, L = { f: {}, m: {} };
  function hash(k) { var a = 0xdeadbeef, b = 0x41c6ce57; for (var i = 0; i < k.length; i++) { var c = k.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); }
  function limpa(t) { return String(t == null ? '' : t).replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, ' ').replace(/\s+(?:\+|→)\s+/g, ', ').replace(/^\s*(?:\+|→)\s+|\s+(?:\+|→)\s*$/g, '').trim(); }
  function chave(t) { return limpa(t).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^a-z0-9à-ÿ'$%&]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function nome(k) { return ('00000000000' + hash(k)).slice(-N); }
  function junta(o) { ['f', 'm'].forEach(function (v) { var s = o[v] || ''; for (var i = 0; i < s.length; i += N) L[v][s.substr(i, N)] = 1; }); }
  (window.EBG_VZ || []).forEach(junta); window.EBG_VZ = { push: junta };

  var quer = 'f', A = null, vez = 0;
  function acha(t) { var k = chave(t); if (!k) return ''; var n = nome(k), o = quer === 'm' ? 'f' : 'm'; return L[quer][n] ? quer + '/' + n : L[o][n] ? o + '/' + n : ''; }
  function el() { if (!A) { A = new Audio(); A.preload = 'auto'; A.setAttribute('playsinline', ''); } return A; }
  function para() { vez++; if (A && !A.paused) try { A.pause(); } catch (e) {} }
  /* toca a gravação; ini/fim avisam quem pediu; falhou = plano B (voz do aparelho) */
  function toca(t, lento, planoB, ini, fim) {
    var p = acha(t); if (!p) return false;
    var a = el(), v = ++vez, foi = false, cai = function () { if (foi || v !== vez) return; foi = true; if (planoB) planoB(); else if (fim) fim(); };
    try { if (naoSoa) naoSoa(); } catch (e) {}
    a.onplaying = function () { if (v === vez && ini) { ini(); ini = null; } }; a.onended = function () { if (v === vez && fim) fim(); }; a.onerror = cai;
    a.src = 'nova/voz/' + p + '.mp3'; a.defaultPlaybackRate = a.playbackRate = lento ? .75 : 1;
    var r = a.play(); if (r && r.catch) r.catch(function (e) { if (e && e.name === 'AbortError') return; cai(); });
    return true;
  }
  var ss = window.speechSynthesis, naoSoa = null;
  if (ss) {
    var fala = ss.speak.bind(ss), corta = ss.cancel.bind(ss);
    naoSoa = function () { if (ss.speaking || ss.pending) corta(); };
    ss.cancel = function () { para(); return corta(); };
    ss.speak = function (u) {
      if (!u || u.volume === 0 || /^pt/i.test(u.lang || '') && !/\s/.test(limpa(u.text))) return fala(u);
      var av = function (n) { try { u.dispatchEvent(new Event(n)); } catch (e) { try { if (u['on' + n]) u['on' + n]({}); } catch (x) {} } };
      if (toca(u.text, u.rate && u.rate <= .7, function () { fala(u); }, function () { av('start'); }, function () { av('end'); })) return;
      para(); return fala(u);
    };
  }
  /* o iPhone só deixa tocar sozinho depois do primeiro toque: esse toque destrava o tocador */
  var MUDO = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  document.addEventListener('touchend', function d() { document.removeEventListener('touchend', d, true); var a = el(); if (a.src) return; a.src = MUDO; var p = a.play(); if (p && p.catch) p.catch(function () {}); }, true);

  /* qual voz: cada exercício da aula com uma, revezando de cima pra baixo; no checklist, cada tarefa com uma */
  function escolhe(e) {
    var t = e.target; if (!t || !t.closest) return; var s = t.closest('details.lv-sec'), r = t.closest('.lv');
    if (s && r) { quer = [].indexOf.call(r.querySelectorAll('details.lv-sec'), s) % 2 ? 'm' : 'f'; return; }
    if (r && t.closest('[data-falar]')) { quer = r.querySelectorAll('details.lv-sec').length % 2 ? 'm' : 'f'; return; }
    if (t.closest('#task-modal') && window._curTask) quer = window._curTask.i % 2 ? 'm' : 'f';
  }
  document.addEventListener('click', escolhe, true); document.addEventListener('pointerdown', escolhe, true);

  window.EBG_GRAVADA = { toca: toca, para: para, acha: acha, chave: chave, nome: nome, voz: function (v) { if (v) quer = v; return quer; }, tem: function (t) { return !!acha(t); } };
})();
