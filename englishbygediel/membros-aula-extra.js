/* Aula: ❤ favoritar e 🎯 modo foco. Lista "Favoritas" no topo dos módulos.
   Favoritas ficam guardadas no aparelho (sem SQL). */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var uid = 'x';
  try { window._sb.auth.getUser().then(function (r) { if (r.data && r.data.user) uid = r.data.user.id; }); } catch (e) {}
  var K = function () { return 'mi_fav_' + uid; };
  function ler() { try { return JSON.parse(localStorage.getItem(K()) || '[]'); } catch (e) { return []; } }
  function gravar(a) { try { localStorage.setItem(K(), JSON.stringify(a)); } catch (e) {} }
  var eFav = function (id) { return ler().some(function (x) { return x.l === id; }); };

  var css = document.createElement('style');
  css.textContent =
    '#aex{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}' +
    '#aex button{border:1px solid var(--border);background:var(--surface,rgba(255,255,255,.06));color:var(--fg);border-radius:99px;padding:7px 14px;font-size:13px;font-weight:700;cursor:pointer}' +
    '#aex button.on{background:#ef4444;border-color:#ef4444;color:#fff}' +
    '.lesson-item .fv{color:#ef4444;font-size:15px;margin-left:6px}' +
    '#fav-top{margin:0 0 12px}#fav-top button{border:1px solid var(--border);background:var(--surface,rgba(255,255,255,.06));color:var(--fg);border-radius:99px;padding:7px 14px;font-size:13px;font-weight:700;cursor:pointer}' +
    '#fav-ov{position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '#fav-ov .bx{width:100%;max-width:420px;max-height:80vh;overflow:auto;background:var(--bg2,var(--sidebar,#14281f));color:var(--fg);border:1px solid var(--border);border-radius:20px;padding:18px}' +
    '#fav-ov .it{display:flex;align-items:center;gap:8px;padding:10px;border-radius:12px;cursor:pointer;font-weight:700;font-size:14px}#fav-ov .it:hover{background:rgba(127,127,127,.12)}' +
    /* modo foco: só a aula */
    'body.mi-foco .sidebar,body.mi-foco .right-rail,body.mi-foco .topbar,body.mi-foco #eom-fab,body.mi-foco #eom-bib,body.mi-foco #rail-tg,body.mi-foco .lesson-nav,body.mi-foco #lesson-comments,body.mi-foco .back-btn{display:none!important}' +
    'body.mi-foco .main,body.mi-foco .content{max-width:960px;margin:0 auto}' +
    '#foco-sai{position:fixed;top:max(10px,env(safe-area-inset-top,0px));right:12px;z-index:9400;border:0;border-radius:99px;padding:8px 14px;font-weight:800;font-size:13px;background:rgba(0,0,0,.65);color:#fff;cursor:pointer;display:none}body.mi-foco #foco-sai{display:block}';
  document.head.appendChild(css);

  function foco(on) {
    document.body.classList.toggle('mi-foco', on);
    var b = $('btn-foco'); if (b) b.classList.toggle('on', on);
    if (on) { var p = document.querySelector('#mod-view-lesson .player-wrap'); if (p) p.scrollIntoView({ block: 'center' }); }
  }
  var sai = document.createElement('button'); sai.id = 'foco-sai'; sai.type = 'button'; sai.setAttribute('data-notr', '1'); sai.textContent = '✕ Sair do foco';
  sai.onclick = function () { foco(false); }; document.body.appendChild(sai);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('mi-foco')) foco(false); });

  function toggleFav() {
    var l = window._stCurLes, m = window._stCurMod; if (!l) return;
    var a = ler(), i = a.findIndex(function (x) { return x.l === l.id; });
    if (i >= 0) a.splice(i, 1); else a.push({ l: l.id, m: m && m.id, t: l.title });
    gravar(a); var b = $('btn-fav'); if (b) { b.classList.toggle('on', i < 0); b.textContent = i < 0 ? '❤ Favorita' : '🤍 Favoritar'; }
  }

  function lista() {
    var a = ler(), o = document.createElement('div'); o.id = 'fav-ov'; o.setAttribute('data-notr', '1');
    o.innerHTML = '<div class="bx"><h3 style="margin:0 0 10px">❤ Aulas favoritas</h3>' + (a.length ? a.map(function (x) { return '<div class="it" data-l="' + esc(x.l) + '" data-m="' + esc(x.m || '') + '">❤ ' + esc(x.t) + '</div>'; }).join('') : '<div style="opacity:.7">Nenhuma ainda. Abra uma aula e toque em 🤍 Favoritar.</div>') + '</div>';
    o.addEventListener('click', function (e) {
      var it = e.target.closest('.it');
      if (it) { o.remove(); if (window.openModule && it.dataset.m) { Promise.resolve(openModule(it.dataset.m)).then(function () { openLesson(it.dataset.l); }); } else if (window.openLesson) openLesson(it.dataset.l); return; }
      if (e.target === o) o.remove();
    });
    document.body.appendChild(o);
  }

  setInterval(function () {
    var v = $('mod-view-lesson');
    if (v && v.style.display !== 'none' && window._stCurLes && v.querySelector('.back-btn') && !$('aex')) {
      var f = eFav(window._stCurLes.id), d = document.createElement('div'); d.id = 'aex'; d.setAttribute('data-notr', '1');
      d.innerHTML = '<button type="button" id="btn-fav" class="' + (f ? 'on' : '') + '">' + (f ? '❤ Favorita' : '🤍 Favoritar') + '</button><button type="button" id="btn-foco">🎯 Modo foco</button>';
      d.querySelector('#btn-fav').onclick = toggleFav; d.querySelector('#btn-foco').onclick = function () { foco(!document.body.classList.contains('mi-foco')); };
      var bk = v.querySelector('.back-btn'); bk.insertAdjacentElement('afterend', d);
    }
    if (v && v.style.display === 'none' || !v) { if (document.body.classList.contains('mi-foco')) foco(false); }
    /* marca ❤ na lista de aulas do módulo */
    var fav = ler();
    document.querySelectorAll('.lesson-item').forEach(function (el) {
      var m = /openLesson\('([^']+)'\)/.exec(el.getAttribute('onclick') || ''), t = el.querySelector('.lt');
      if (!m || !t) return; var tem = fav.some(function (x) { return x.l === m[1]; }), ja = t.querySelector('.fv');
      if (tem && !ja) { var s = document.createElement('span'); s.className = 'fv'; s.textContent = '❤'; t.appendChild(s); } else if (!tem && ja) ja.remove();
    });
    /* botão "Favoritas" na lista de módulos */
    var vm = $('mod-view-modules') || $('mod-view-list'), pm = $('pane-modulos');
    if (pm && pm.classList.contains('active') && !$('fav-top') && !(v && v.style.display !== 'none')) {
      var alvo = pm.querySelector('.module-grid'); if (alvo && ler().length) { var b = document.createElement('div'); b.id = 'fav-top'; b.setAttribute('data-notr', '1'); b.innerHTML = '<button type="button">❤ Favoritas (' + ler().length + ')</button>'; b.firstChild.onclick = lista; alvo.parentNode.insertBefore(b, alvo); }
    }
    var ft = $('fav-top'); if (ft && !ler().length) ft.remove(); else if (ft) ft.firstChild.textContent = '❤ Favoritas (' + ler().length + ')';
  }, 900);
})();
