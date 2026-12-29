/* ÁREA NOVA · letra leve e tamanho da tela (28/12): compacto, normal e grande. O aparelho lembra.
   Nada de zoom: cada medida dos estilos vira conta com uma variável, e a página se reorganiza.
     --tl  letras            --te  espaços, botões, ícones, cartões e colunas
     --tm  menor lado que um botão pode ter (44px no toque, 0 no mouse)
   Quem escreve estilo na pasta nova/ segue escrevendo em px normal: scripts/nova-area.mjs passa tudo por NVT.tok
   e gera nova/estilo.css (não editar aquele). Estilo injetado por .js passa por aqui na hora (nova.js, estilo e inline).
   Pra um valor ficar como está escrito, ponha o comentário fixo (como em nova/tamanho.css) junto dele. Medidas a partir de 700px (largura de página) também não. */
(function (G) {
  'use strict';
  var FORA = /^(-webkit-)?(box-shadow|text-shadow|filter|backdrop-filter|background|background-size|background-position|background-image|mask|mask-image|mask-size|transform|translate|transition|animation|border|border-top|border-right|border-bottom|border-left|border-width|border-image|outline|outline-offset|letter-spacing|word-spacing|content|src|text-stroke|stroke-width|stroke-dasharray|text-decoration|text-underline-offset|text-decoration-thickness|perspective|scroll-snap-type|clip-path)$/i;
  var LADO = /^(min-)?(height|width|inline-size|block-size)$/i, PX = /(^|[^\w.#-]|[\s(,])(-?\d*\.?\d+)px/g;
  function esp(v, lado) { return v.replace(PX, function (m, a, n) { var x = Math.abs(+n); if (x <= 2 || x >= 700) return m; if (lado && x >= 30 && x <= 62) return a + 'max(min(' + n + 'px,var(--tm)),calc(' + n + 'px*var(--te)))'; return a + 'calc(' + n + 'px*var(--te))'; }); }
  function num(n) { n = +n; return n > 40 ? 'calc(' + n + 'px*var(--tl))' : 'max(' + Math.min(n, 12) + 'px,calc(' + n + 'px*var(--tl)))'; }
  function clampFora(v, fn) {   // clamp(...) inteiro vezes a variável
    var i = v.search(/\b(clamp|min|max)\(/); if (i < 0) return null; var d = 0, j = v.indexOf('(', i); for (; j < v.length; j++) { if (v[j] === '(') d++; else if (v[j] === ')' && !--d) break; }
    return v.slice(0, i) + 'calc(' + v.slice(i, j + 1) + '*var(--tl))' + fn(v.slice(j + 1));
  }
  function letras(v) { return clampFora(v, function (r) { return r; }) || v.replace(PX, function (m, a, n) { return a + num(n); }); }
  function peso(v) { return v.replace(/\b(900|800|700|bold)\b/g, '500').replace(/\b(650|600)\b/g, '450'); }
  function fonte(v) {   // atalho font: peso tamanho/linha família
    var k = v.search(/["']|\b(Advercase|Albert|Georgia|inherit|var\()/), a = k > 0 ? v.slice(0, k) : v, b = k > 0 ? v.slice(k) : ''; if (k === 0) return v;
    var s = a.match(/^\s*((?:italic|normal|oblique)\s+)?((?:\d{3}|bold|normal)\s+)?/)[0], r = a.slice(s.length), l = '', d = 0;
    for (var i = 0; i < r.length; i++) { if (r[i] === '(') d++; else if (r[i] === ')') d--; else if (r[i] === '/' && !d) { l = r.slice(i); r = r.slice(0, i); break; } }
    return peso(s) + letras(r) + l + b;
  }
  function dec(p, v) {
    if (v.indexOf('/*fixo*/') >= 0) return v; p = p.trim().toLowerCase(); if (p === 'font-size') return letras(v); if (p === 'font-weight') return peso(v); if (p === 'font') return fonte(v); if (p === 'line-height') return v.replace(PX, function (m, a, n) { return a + 'calc(' + n + 'px*var(--tl))'; });
    if (FORA.test(p) || /gradient\(|url\(/.test(v) || !/px/.test(v)) return v; if (p === 'max-height' && /vh|%/.test(v)) return v;
    return esp(v, LADO.test(p));
  }
  /* percorre o css: seletor e @media ficam como estão, só o valor das propriedades muda */
  function tok(t) {
    var o = '', i = 0, n = t.length, ini = 0, dp = -1, par = 0, cru = 0, prof = 0;
    function fim(c) { var s = t.slice(ini, i); o += dp >= 0 && !cru && c !== '{' ? t.slice(ini, dp + 1) + dec(t.slice(ini, dp).replace(/\/\*[\s\S]*?\*\//g, ''), t.slice(dp + 1, i)) : s; if (c === '{') { prof++; if (!cru && (/@font-face/.test(s) || /capa-auto/.test(s))) cru = prof; } else if (c === '}') { if (cru === prof) cru = 0; prof--; } o += c; ini = i + 1; dp = -1; }
    for (; i < n; i++) {
      var c = t[i];
      if (c === '/' && t[i + 1] === '*') { var e = t.indexOf('*/', i + 2); i = e < 0 ? n : e + 1; continue; }
      if (c === '"' || c === "'") { for (i++; i < n && t[i] !== c; i++) if (t[i] === '\\') i++; continue; }
      if (c === '\\') { i++; continue; }
      if (c === '(') { par++; if (t.slice(i - 3, i) === 'url' && !/["']/.test(t[i + 1])) { i = t.indexOf(')', i); par--; if (i < 0) i = n; } continue; }
      if (c === ')') { par--; continue; }
      if (par > 0) continue;
      if (c === ':' && dp < 0) dp = i; else if (c === '{' || c === '}' || c === ';') { fim(c); par = 0; }
    }
    return o + t.slice(ini);
  }
  /* style="" escrito na página: acrescenta no fim (os seletores que olham o texto do style continuam achando) */
  function linha(a) {
    if (a.indexOf('--nvt') >= 0) return a; var m = '';
    a.replace(/(?:^|;)\s*(font-size|font-weight|font|padding[\w-]*|margin[\w-]*|gap)\s*:\s*([^;]+)/gi, function (x, p, v) { var im = /!important/.test(v) ? '' : '', w = dec(p, v); if (w !== v) m += ';' + p + ':' + w + im; });
    return m ? a.replace(/;\s*$/, '') + m + ';--nvt:1' : a;
  }
  G.NVT = { tok: tok, linha: linha };
  if (typeof document === 'undefined') return;

  /* ───────── o botão ───────── */
  var R = document.documentElement, OP = [['compacto', 'Compacto'], ['normal', 'Normal'], ['grande', 'Grande']];
  function le() { try { var x = localStorage.getItem('nv_tam'); return OP.some(function (o) { return o[0] === x; }) ? x : 'normal'; } catch (e) { return 'normal'; } }
  function poe(x) { R.setAttribute('data-tam', x); }
  poe(le());
  function todos() { var l = [R], f = document.querySelectorAll('iframe'); for (var i = 0; i < f.length; i++) try { if (f[i].contentDocument && f[i].contentDocument.documentElement.hasAttribute('data-tam')) l.push(f[i].contentDocument.documentElement); } catch (e) {} return l; }
  function muda(x) { try { localStorage.setItem('nv_tam', x); } catch (e) {} todos().forEach(function (r) { r.setAttribute('data-tam', x); }); [].forEach.call(document.querySelectorAll('.nv-tm [data-tam]'), function (b) { b.setAttribute('aria-checked', String(b.dataset.tam === x)); }); window.dispatchEvent(new Event('resize')); }
  NVT.escolha = function () { var x = le(); return '<div class="nv-tm" role="radiogroup" aria-label="Tamanho da tela">' + OP.map(function (o) { return '<button type="button" role="radio" data-tam="' + o[0] + '" aria-checked="' + (o[0] === x) + '"><i aria-hidden="true">A</i><span>' + o[1] + '</span></button>'; }).join('') + '</div>'; };
  NVT.botao = function (id) { return '<button type="button" class="nv-tmb"' + (id ? ' id="' + id + '"' : '') + ' aria-label="Tamanho da tela" title="Tamanho da tela" aria-haspopup="true" aria-expanded="false"><span aria-hidden="true">A<i>A</i></span></button>'; };
  var PO = null, DE = null;
  function vivo() { if (DE && !DE.isConnected && DE.id) DE = document.getElementById(DE.id); return DE; }   // o cartão do perfil se redesenha: acha o botão de novo
  function fecha(foco) { if (!PO) return; PO.remove(); PO = null; if (vivo()) { DE.setAttribute('aria-expanded', 'false'); if (foco) DE.focus(); } DE = null; }
  function abre(b) {
    if (PO && vivo() === b) return fecha(true); fecha(); DE = b; b.setAttribute('aria-expanded', 'true'); PO = document.createElement('div'); PO.className = 'nv-tmp'; PO.innerHTML = NVT.escolha(); document.body.appendChild(PO); lugar(); var s = PO.querySelector('[aria-checked="true"]'); if (s) s.focus({ preventScroll: true });
  }
  function lugar() { if (!PO || !vivo()) return; var r = DE.getBoundingClientRect(), w = PO.offsetWidth, h = PO.offsetHeight; PO.style.left = Math.max(10, Math.min(innerWidth - w - 10, r.left + r.width / 2 - w / 2)) + 'px'; PO.style.top = (r.bottom + h + 18 < innerHeight ? r.bottom + 8 : Math.max(10, r.top - h - 8)) + 'px'; }
  window.addEventListener('click', function (e) {   // na janela: o botão mora dentro do cartão do perfil, que também abre ao toque
    var t = e.target.closest ? e.target : null, o = t && t.closest('.nv-tm [data-tam]'), b = t && t.closest('.nv-tmb');
    if (o) { e.stopImmediatePropagation(); muda(o.dataset.tam); lugar(); return; } if (b) { e.stopImmediatePropagation(); e.preventDefault(); return abre(b); } if (PO && !(t && t.closest('.nv-tmp'))) fecha();
  }, true);
  window.addEventListener('keydown', function (e) {
    if (PO && e.key === 'Escape') { e.stopPropagation(); return fecha(true); }
    if (e.target.closest && e.target.closest('.nv-tmb') && /^(Enter| )$/.test(e.key)) e.stopImmediatePropagation();
    var o = e.target.closest && e.target.closest('.nv-tm [data-tam]'), d = /Right|Down/.test(e.key) ? 1 : /Left|Up/.test(e.key) ? -1 : 0; if (!o || !/^Arrow/.test(e.key)) return; e.preventDefault(); var l = [].slice.call(o.parentNode.children), n = l[(l.indexOf(o) + d + l.length) % l.length]; muda(n.dataset.tam); n.focus();
  }, true);
  window.addEventListener('resize', lugar);
})(typeof window === 'undefined' ? globalThis : window);
