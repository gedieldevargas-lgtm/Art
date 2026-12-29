/* ÁREA NOVA · idioma (29/12). Todo mundo entra em português; quem quer praticar troca pra inglês em Configurações, e aí a plataforma fica inteira em inglês.
   O código é escrito em português. Em inglês, esta peça troca cada texto pelo do dicionário (membros-idioma-dic*.js + nova/ingles*.js) antes de aparecer.
   O dicionário só baixa em inglês (nova/idioma-carga.js). Nome próprio e conteúdo de aula, jogo e prática ficam como são: não têm linha no dicionário,
   ou moram numa caixa com data-notr="fixo". Textos com número usam # na linha: '# de # aulas' : '# of # lessons'. Roda também dentro dos jogos. */
(function () {
  'use strict';
  var W = window, D = document, LS = { g: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, s: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var lang = LS.g('mi_lang') === 'en' ? 'en' : 'pt';
  function definir(l) { var n = l === 'en' ? 'en' : 'pt'; if (n === lang) return; LS.s('mi_lang', n); LS.s('mi_lang_manual', '1'); setTimeout(function () { location.reload(); }, 60); }   // recarrega: datas, menus e textos nascem no idioma escolhido
  D.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
  W.EBG_LANG = { get: function () { return lang; }, set: definir, depoisTour: function () {}, t: function (s) { return s; }, dois: function (pt, en) { return lang === 'en' ? en : pt; } };
  if (lang !== 'en') return;

  var DIC = {}; for (var i = 0; i <= 40; i++) if (W['EBG_DIC' + i]) Object.assign(DIC, W['EBG_DIC' + i]);
  var NUM = {}, RE = W.EBG_FRASES || [], cache = new Map(), N = /\d+(?:[.,:]\d+)*/g;
  function chave(s) { return s.replace(/\s+/g, ' ').trim(); }
  Object.keys(DIC).forEach(function (k) { var c = chave(k); if (!(c in DIC)) DIC[c] = DIC[k]; if (c.indexOf('#') >= 0) NUM[c] = DIC[k]; });
  var ENF = /^([^\p{L}\p{N}#]*)([\s\S]*?)([^\p{L}\p{N}#]*)$/u, PT = /[ãõçáéíóúâêôà]|\b(de|da|do|das|dos|que|não|com|seu|sua|você|uma|pra|pro|para|em|no|na|os|as|ou|por|mais|sem|ainda)\b/i;
  function um(c) {   // uma frase inteira
    if (Object.prototype.hasOwnProperty.call(DIC, c)) return DIC[c];
    if (/\d/.test(c)) { var ns = c.match(N), k = c.replace(N, '#'); if (Object.prototype.hasOwnProperty.call(NUM, k)) { var j = 0; return NUM[k].replace(/#(\d)?/g, function (m, p) { return ns[p ? p - 1 : j++]; }); } }
    for (var i = 0; i < RE.length; i++) if (RE[i][0].test(c)) return c.replace(RE[i][0], typeof RE[i][1] === 'function' ? function () { return RE[i][1].apply(null, [traz].concat([].slice.call(arguments, 1))); } : RE[i][1]);
    return null;
  }
  function traz(c) {
    if (cache.has(c)) return cache.get(c); var r = um(c), m, p;
    if (r == null && (m = c.match(ENF)) && (m[1] || m[3]) && m[2]) {   // emoji, seta ou pontuação em volta
      r = um(m[2]); if (r != null) r = m[1] + r + (/[.!?…:]$/.test(r) ? m[3].replace(/^[.!?…:]+/, '') : m[3]);
      else if (m[3] && (r = um(m[2] + m[3])) != null) r = m[1] + r; else if (m[1] && (r = um(m[1] + m[2])) != null) r = r + m[3];
    }
    if (r == null) [' · ', ' | ', ' → ', ' + ', ': ', ', ', '. '].some(function (s) {   // pedaços: só vale se todos os que estão em português tiverem tradução
      if (c.indexOf(s) < 0) return false; var ok = false, x = c.split(s).map(function (q) { var y = q && traz(q); if (y == null || y === q) { if (PT.test(q)) ok = null; return q; } if (ok !== null) ok = true; return y; });
      if (!ok) return false; r = x.join(s); return true;
    });
    if (r == null) { p = c.charAt(0); var b = p === p.toUpperCase() ? p.toLowerCase() : p.toUpperCase(); if (b !== p) { r = um(b + c.slice(1)); if (r != null) r = b === b.toLowerCase() ? r.charAt(0).toUpperCase() + r.slice(1) : /^I\b/.test(r) ? r : r.charAt(0).toLowerCase() + r.slice(1); } }
    if (r == null && c.length > 2 && c === c.toUpperCase() && c !== c.toLowerCase()) { r = um(c.toLowerCase()); if (r == null) r = um(c.charAt(0) + c.slice(1).toLowerCase()); if (r != null) r = r.toUpperCase(); }
    if (cache.size > 4000) cache.clear(); cache.set(c, r); return r;
  }
  function tr(s) { var c = chave(s); if (c.length < 2 || !/\p{L}/u.test(c)) return null; var r = traz(c); if (r == null || r === c) return null; return s.match(/^\s*/)[0] + r + s.match(/\s*$/)[0]; }
  W.EBG_LANG.t = function (s) { var r = tr(String(s)); return r == null ? s : r; };

  var FIXO = 'script,style,textarea,noscript,[data-notr="fixo"],[translate="no"],[contenteditable="true"]' + (W.EBG_FIXO ? ',' + W.EBG_FIXO : ''), ATTR = ['placeholder', 'title', 'aria-label', 'alt'], feitos = new WeakMap();
  function no(n) { var p = n.parentNode; if (!p || (p.closest && p.closest(FIXO))) return; var v = n.nodeValue; if (feitos.get(n) === v) return; var r = tr(v); if (r != null) { feitos.set(n, r); n.nodeValue = r; } }
  function atr(e) { if (!e.getAttribute || (e.closest && e.closest(FIXO))) return; for (var i = 0; i < 4; i++) { var v = e.getAttribute(ATTR[i]); if (!v) continue; var r = tr(v); if (r != null) e.setAttribute(ATTR[i], r); } if (e.tagName === 'INPUT' && /^(button|submit|reset)$/.test(e.type) && e.value) { var z = tr(e.value); if (z) e.value = z; } }
  function varre(r) {
    if (!r) return; if (r.nodeType === 3) return no(r); if (r.nodeType !== 1 && r.nodeType !== 11) return;
    if (r.closest && r.closest(FIXO)) return; if (r.nodeType === 1) atr(r);
    var w = D.createTreeWalker(r, 5), n; while ((n = w.nextNode())) { if (n.nodeType === 3) no(n); else atr(n); }
  }
  new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { var m = ms[i]; if (m.type === 'characterData') no(m.target); else if (m.type === 'attributes') atr(m.target); else for (var j = 0; j < m.addedNodes.length; j++) varre(m.addedNodes[j]); } })
    .observe(D.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
  varre(D.body); if (D.title) { var t = tr(D.title); if (t) D.title = t; }
  ['alert', 'confirm', 'prompt'].forEach(function (k) { var o = W[k]; if (o) W[k] = function (m) { var a = [].slice.call(arguments); if (typeof m === 'string') a[0] = m.split('\n').map(function (l) { return W.EBG_LANG.t(l); }).join('\n'); return o.apply(W, a); }; });
})();
