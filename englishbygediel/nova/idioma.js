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
  var NUM = {}, RE = W.EBG_FRASES || [[/^Falta (.+)$/, 'Starts in $1'], [/^(.+) às (\d\d?)[h:](\d\d)$/, '$1 at $2:$3'], [/^às (\d\d?)[h:](\d\d)$/, 'at $1:$2'], [/^(\d\d?)h(\d\d)$/, '$1:$2']], cache = new Map(), N = /\d+(?:[.,:]\d+)*/g;
  function chave(s) { return s.replace(/\s+/g, ' ').trim(); }
  Object.keys(DIC).forEach(function (k) { var c = chave(k); if (!(c in DIC)) DIC[c] = DIC[k]; if (c.indexOf('#') >= 0) NUM[c] = DIC[k]; });
  var esc = function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }, MOL = Object.keys(NUM).filter(function (k) { return (k.match(/\p{L}/gu) || []).length > 4; }).sort(function (a, b) { return b.length - a.length; })
    .map(function (k) { var p = k.split('#'); return { a: p[0], z: p[p.length - 1], re: new RegExp('^' + p.map(esc).join('(.+?)') + '$'), en: NUM[k] }; });
  function molde(c) {   // '#' também pode ser um nome: 'Trocar foto de #'
    for (var i = 0; i < MOL.length; i++) { var x = MOL[i], m; if ((x.a && c.lastIndexOf(x.a, 0)) || (x.z && c.slice(-x.z.length) !== x.z) || !(m = c.match(x.re))) continue; if (!x.a && m[1] && / /.test(m[1]) && /(^|\s)(?!d[aeo]s?\b)\p{Ll}{3,}/u.test(m[1]) && traz(m[1]) == null) continue; var j = 1; return x.en.replace(/#(\d)?/g, function (_, p) { var v = m[p ? +p : j++] || '', t = /\p{L}/u.test(v) && v.length < c.length ? traz(v) : null; return t == null ? v : t; }); }
    return null;
  }
  var ENF = /^([^\p{L}\p{N}#]*)([\s\S]*?)([^\p{L}\p{N}#]*)$/u, PT = /[ãõçáéíóúâêôà]|\b(de|da|do|das|dos|que|não|com|seu|sua|você|uma|pra|pro|para|em|no|na|os|as|ou|por|mais|sem|ainda|e(?!-)|são)\b|\p{L}{3}(ar|ir|ndo|mente)\b/iu;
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
    if (r == null) r = molde(c);
    if (r == null) [' · ', ' | ', ' → ', ' + ', ': ', ', ', '. '].some(function (s) {   // pedaços: só vale se todos os que estão em português tiverem tradução
      if (c.indexOf(s) < 0) return false; var ok = false, x = c.split(s).map(function (q) { var y = q && traz(q); if (y == null || y === q) { if (PT.test(q)) ok = null; return q; } if (ok !== null) ok = true; return y; });
      if (!ok) return false; r = x.join(s); return true;
    });
    if (r == null) { p = c.charAt(0); var b = p === p.toUpperCase() ? p.toLowerCase() : p.toUpperCase(); if (b !== p) { r = um(b + c.slice(1)); if (r != null) r = b === b.toLowerCase() ? r.charAt(0).toUpperCase() + r.slice(1) : /^I\b/.test(r) ? r : r.charAt(0).toLowerCase() + r.slice(1); } }
    if (r == null && c.length > 2 && c === c.toUpperCase() && c !== c.toLowerCase()) { r = um(c.toLowerCase()); if (r == null) r = um(c.charAt(0) + c.slice(1).toLowerCase()); if (r != null) r = r.toUpperCase(); }
    if (r == null && /\d/.test(c)) {   // número no meio sem linha própria: traduz os pedaços em volta, se todos tiverem tradução
      var ok = false, ped = c.split(/(\d+(?:[.,:h]\d+)*(?:º|ª|%|h|d|min)?)/).map(function (q) { if (!/\p{L}{2}/u.test(q) || /^\d/.test(q)) return q; var t = q.trim(), y = traz(t); if (y == null) { if (PT.test(t)) ok = null; return q; } if (ok !== null) ok = true; return q.replace(t, y); });
      if (ok) r = ped.join('');
    }
    if (cache.size > 4000) cache.clear(); cache.set(c, r); return r;
  }
  function tr(s) { var c = chave(s); if (c.length < 2 || !/\p{L}/u.test(c)) return null; var r = traz(c); if (r == null || r === c) return null; return s.match(/^\s*/)[0] + r + s.match(/\s*$/)[0]; }
  W.EBG_LANG.t = function (s) { var r = tr(String(s)); return r == null ? s : r; };

  var FIXO = 'script,style,textarea,noscript,[data-notr="fixo"],[translate="no"],[contenteditable="true"]' + (W.EBG_FIXO ? ',' + W.EBG_FIXO : ''), ATTR = ['placeholder', 'title', 'aria-label', 'alt'], feitos = new WeakMap(), PTS = new WeakMap();
  function no(n) { var p = n.parentNode; if (!p || (p.closest && p.closest(FIXO))) return; var v = n.nodeValue; if (feitos.get(n) === v) return; var r = tr(v); if (r != null) { feitos.set(n, r); PTS.set(n, v); n.nodeValue = r; } }
  function atr(e) { if (!e.getAttribute || (e.closest && e.closest(FIXO))) return; for (var i = 0; i < 4; i++) { var v = e.getAttribute(ATTR[i]); if (!v) continue; var r = tr(v); if (r != null) e.setAttribute(ATTR[i], r); } if (e.tagName === 'INPUT' && /^(button|submit|reset)$/.test(e.type) && e.value) { var z = tr(e.value); if (z) e.value = z; } }
  function varre(r) {
    if (!r) return; if (r.nodeType === 3) return no(r); if (r.nodeType !== 1 && r.nodeType !== 11) return;
    if (r.closest && r.closest(FIXO)) return; if (r.nodeType === 1) atr(r);
    var w = (r.ownerDocument || D).createTreeWalker(r, 5), n; while ((n = w.nextNode())) { if (n.nodeType === 3) no(n); else atr(n); }
  }
  /* o código da plataforma reconhece menus e botões pelo texto em português. Quando ele LÊ um texto (textContent), recebe o original; na tela fica o inglês */
  function leitura(w) {
    var P = w.Node.prototype, d = Object.getOwnPropertyDescriptor(P, 'textContent'), pt = function (n) { var v = n.nodeValue; return feitos.get(n) === v && PTS.has(n) ? PTS.get(n) : v; };
    Object.defineProperty(P, 'textContent', { configurable: true, enumerable: true, set: d.set, get: function () {
      if (this.nodeType === 3) return pt(this); if (this.nodeType !== 1 && this.nodeType !== 11) return d.get.call(this); var f = this.firstChild; if (!f) return ''; if (f === this.lastChild && f.nodeType === 3) return pt(f);
      if (this.nodeName === 'STYLE' || this.nodeName === 'SCRIPT') return d.get.call(this); var o = '', t = (this.ownerDocument || D).createTreeWalker(this, 4), n; while ((n = t.nextNode())) o += pt(n); return o;
    } });
  }
  function liga(d) {
    leitura(d.defaultView);
    new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { var m = ms[i]; if (m.type === 'characterData') no(m.target); else if (m.type === 'attributes') atr(m.target); else for (var j = 0; j < m.addedNodes.length; j++) varre(m.addedNodes[j]); } })
      .observe(d.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
    varre(d.body);
  }
  liga(D);
  /* páginas nossas abertas dentro da plataforma (Bússola, Prisma, livro): usam este mesmo dicionário */
  D.addEventListener('load', function (e) { var f = e.target; if (f.tagName !== 'IFRAME') return; try { var w = f.contentWindow; if (w.document.body && !w.EBG_LANG) { w.EBG_LANG = W.EBG_LANG; liga(w.document); } } catch (x) {} }, true);
  if (D.title) { var t = tr(D.title); if (t) D.title = t; }
  ['alert', 'confirm', 'prompt'].forEach(function (k) { var o = W[k]; if (o) W[k] = function (m) { var a = [].slice.call(arguments); if (typeof m === 'string') a[0] = m.split('\n').map(function (l) { return W.EBG_LANG.t(l); }).join('\n'); return o.apply(W, a); }; });
})();
