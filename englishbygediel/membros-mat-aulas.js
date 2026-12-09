/* Materiais › "Material das aulas": e-books das aulas, por módulo. Só abre o que a pessoa já assistiu (marcou como vista). */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var css = document.createElement('style');
  css.textContent = '#mat-aulas{display:flex;flex-direction:column;gap:14px}#mat-aulas .ma-h{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--fg2);display:flex;align-items:center;gap:8px;margin-top:6px}' +
    '#mat-aulas .ma-h i{font-style:normal;background:var(--surface2);border:1px solid var(--border);border-radius:99px;padding:1px 9px;font-size:11px;letter-spacing:0}' +
    '.ma-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}' +
    '.ma-c{display:flex;flex-direction:column;gap:8px;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:12px 14px;transition:transform .15s,box-shadow .15s}.ma-c:hover{transform:translateY(-2px);box-shadow:var(--shadow-md,0 8px 22px rgba(0,0,0,.14))}' +
    '.ma-c .t{font-size:14px;font-weight:800;line-height:1.3}.ma-c .m{font-size:11.5px;color:var(--fg3)}' +
    '.ma-c.lk{background:var(--surface2);border-style:dashed}.ma-c.lk .t{opacity:.7}' +
    '.ma-b{display:flex;gap:6px;flex-wrap:wrap}.ma-b a,.ma-b button{flex:1;min-width:110px;text-align:center;text-decoration:none;border:0;border-radius:10px;padding:8px 10px;font:inherit;font-size:12px;font-weight:800;cursor:pointer}' +
    '.ma-b .p{background:var(--accent);color:#fff}.ma-b .s{background:var(--surface2);color:var(--fg);border:1px solid var(--border)}' +
    '.ma-vazio{color:var(--fg2);font-size:13px;padding:18px 0;text-align:center}';
  document.head.appendChild(css);

  var lista = null, dados = null, ocupado = false;
  function vista(id) { try { return !!(window.MI_APP && MI_APP.vista && MI_APP.vista(id)); } catch (e) { return false; } }
  async function carregar() {
    if (!lista) { try { lista = await (await fetch('livro/aulas/_lista.json?v=1')).json(); } catch (e) { lista = []; } }
    var m = await _sb.from('mi_modules').select('id,name,ord').order('ord');
    var l = await _sb.from('mi_lessons').select('id,module_id,title,ord,published,youtube_url,release_at').order('ord');
    dados = { mods: m.data || [], les: l.data || [] };
  }
  function pdfDe(l) { var id = window.livroDaAula ? livroDaAula(l) : null; return id && lista.indexOf(id) >= 0 ? id : null; }
  async function desenhar() {
    var el = $('mat-aulas'); if (!el || ocupado) return; ocupado = true;
    try {
      if (!dados) { el.innerHTML = '<div class="ma-vazio">Carregando…</div>'; await carregar(); }
      var itens = [];
      dados.les.forEach(function (l) { var b = pdfDe(l); if (!b) return; var md = dados.mods.filter(function (x) { return x.id === l.module_id; })[0]; if (!md) return; itens.push({ l: l, b: b, mod: md, ok: vista(l.id) }); });
      if (!itens.length) { el.innerHTML = '<div class="ma-vazio">Os e-books das aulas aparecem aqui.</div>'; return; }
      var bloq = itens.filter(function (x) { return !x.ok; }), lib = itens.filter(function (x) { return x.ok; });
      var h = '';
      if (bloq.length) {
        h += '<div class="ma-h">🔒 Assista a aula pra liberar <i>' + bloq.length + '</i></div><div class="ma-g">' + bloq.map(function (x) {
          return '<div class="ma-c lk"><div class="t">🔒 ' + esc(x.l.title) + '</div><div class="m">' + esc(x.mod.name) + '</div><div class="ma-b"><button class="p" data-ma-ir="' + x.l.id + '" data-ma-mod="' + x.mod.id + '">▶ Assistir aula</button></div></div>';
        }).join('') + '</div>';
      }
      h += '<div class="ma-h" style="margin-top:14px">📂 Meus e-books por módulo <i>' + lib.length + '</i></div>';
      if (!lib.length) h += '<div class="ma-vazio">Marque uma aula como assistida e o e-book dela chega aqui.</div>';
      dados.mods.forEach(function (md) {
        var tot = itens.filter(function (x) { return x.mod.id === md.id; }).length, doMod = lib.filter(function (x) { return x.mod.id === md.id; });
        if (!doMod.length) return;
        h += '<div class="ma-h">📁 ' + esc(md.name) + ' <i>' + doMod.length + '/' + tot + '</i></div><div class="ma-g">' + doMod.map(function (x) {
          return '<div class="ma-c"><div class="t">📘 ' + esc(x.l.title) + '</div><div class="ma-b"><a class="p" href="livro/pdf/' + esc(x.b) + '.pdf" target="_blank" rel="noopener" download>⬇ E-book</a><button class="s" data-ma-ir="' + x.l.id + '" data-ma-mod="' + x.mod.id + '">Abrir aula</button></div></div>';
        }).join('') + '</div>';
      });
      el.innerHTML = h;
    } catch (e) { el.innerHTML = '<div class="ma-vazio">Não consegui carregar agora.</div>'; }
    finally { ocupado = false; }
  }
  async function irAula(modId, lesId) {
    window.goTo('modulos', [].filter.call(document.querySelectorAll('.nav-pill'), function (n) { return /'modulos'/.test(n.getAttribute('onclick') || ''); })[0]);
    for (var i = 0; i < 40 && !((window._stMods || []).some(function (x) { return x.id === modId; })); i++) await new Promise(function (r) { setTimeout(r, 150); });
    try { await window.openModule(modId); await window.openLesson(lesId); } catch (e) {}
  }
  function mostrar(aulas) {
    var g = $('mat-grid'), a = $('mat-aulas'); if (!g || !a) return;
    g.style.display = aulas ? 'none' : ''; a.style.display = aulas ? '' : 'none';
    if (aulas) desenhar();
  }
  function montar() {
    var tabs = document.querySelector('#pane-materiais .mat-tabs'), g = $('mat-grid'); if (!tabs || !g) return false;
    if ($('mat-aulas')) return true;
    var a = document.createElement('div'); a.id = 'mat-aulas'; g.parentNode.insertBefore(a, g);
    var b = document.createElement('button'); b.className = 'mat-tab active'; b.dataset.aulas = '1'; b.textContent = '📚 Material das aulas';
    [].forEach.call(tabs.querySelectorAll('.mat-tab'), function (x) { x.classList.remove('active'); });
    tabs.insertBefore(b, tabs.firstChild);
    b.addEventListener('click', function () { [].forEach.call(tabs.querySelectorAll('.mat-tab'), function (x) { x.classList.remove('active'); }); b.classList.add('active'); mostrar(true); });
    tabs.addEventListener('click', function (e) { var t = e.target.closest('.mat-tab'); if (t && !t.dataset.aulas) mostrar(false); });
    a.addEventListener('click', function (e) { var x = e.target.closest('[data-ma-ir]'); if (x) irAula(x.dataset.maMod, x.dataset.maIr); });
    mostrar(true); return true;
  }
  var t = setInterval(function () { if (montar()) clearInterval(t); }, 400);
  // ao abrir Materiais ou marcar aula como vista, atualiza
  var g0 = null;
  setInterval(function () {
    if (!window.goTo || g0 === window.goTo) return; g0 = window.goTo; var o = window.goTo;
    window.goTo = function (p) { var r = o.apply(this, arguments); if (p === 'materiais') setTimeout(function () { var a = $('mat-aulas'); if (a && a.style.display !== 'none') desenhar(); }, 80); return r; };
    g0 = window.goTo;
  }, 700);
})();
