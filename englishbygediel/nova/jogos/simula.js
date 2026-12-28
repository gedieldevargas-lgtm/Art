/* ÁREA NOVA · simulações: quem está do outro lado aparece (pessoa inventada, imagem feita por IA) e fala com a voz dela, gravada em nova/voz/sim. */
(function () {
  'use strict';
  var P = { visa: 'Entrevistadora do visto', border: 'Agente da imigração', student: 'Entrevistador do visto de estudante', job: 'Gerente de RH', remote: 'Gestora na chamada de vídeo', hotel: 'Recepcionista do hotel' }, A = null, vez = 0, antes = window.talk, cala = null;
  window.EBG_PESSOA = function (s, grande) { return '<div class="kcena' + (grande ? ' gr' : '') + '"' + (grande ? '' : ' id="av"') + ' data-k="1" data-p="' + s.id + '"><img src="nova/img/sim/' + s.id + '.webp" alt="' + (P[s.id] || '') + '" width="1200" height="800"><span><i></i>' + s.who + '</span></div>'; };
  window.EBG_REAGE = function (bom) { var c = document.getElementById('av'); if (c) { c.classList.remove('bom', 'ruim'); c.classList.add(bom ? 'bom' : 'ruim'); } };
  function el() { if (!A) { A = new Audio(); A.preload = 'auto'; A.setAttribute('playsinline', ''); } return A; }
  function para() { vez++; if (A && !A.paused) A.pause(); var c = document.getElementById('av'); if (c) c.classList.remove('talk'); }
  /* no iPhone o som só sai sozinho depois de um toque: o toque em Começar destrava o tocador */
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('#go'); if (!b || !document.querySelector('.kcena')) return; var a = el(); if (a.src) return; a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; var p = a.play(); if (p && p.catch) p.catch(function () {}); }, true);
  if ('speechSynthesis' in window) { var c0 = speechSynthesis.cancel.bind(speechSynthesis), f0 = speechSynthesis.speak.bind(speechSynthesis); cala = c0; speechSynthesis.cancel = function () { para(); return c0(); }; speechSynthesis.speak = function (u) { if (u && u.volume !== 0) para(); return f0(u); }; }
  window.talk = talk = function (t, rate, cb) {
    var c = document.getElementById('av'), G = window.EBG_GRAVADA; if (!c || !c.dataset.p || !G) return antes(t, rate, cb);
    if (cala) try { cala(); } catch (e) {} para(); var a = el(), v = vez, foi = false, cai = function () { if (foi || v !== vez) return; foi = true; antes(t, rate, cb); };
    a.onplaying = function () { if (v === vez && c.isConnected) c.classList.add('talk'); }; a.onended = function () { if (v !== vez) return; c.classList.remove('talk'); if (cb) cb(); }; a.onerror = cai;
    a.src = 'nova/voz/sim/' + c.dataset.p + '-' + G.nome(G.chave(t)) + '.mp3'; a.defaultPlaybackRate = a.playbackRate = rate < .7 ? .72 : rate < .85 ? .86 : 1; try { a.preservesPitch = true; } catch (e) {}
    var r = a.play(); if (r && r.catch) r.catch(function (e) { if (e && e.name === 'AbortError') return; cai(); });
  };
})();
