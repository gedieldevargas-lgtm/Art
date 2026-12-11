/* Busca geral: lupa no topo que acha menus, jogos, aulas e materiais. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var norm = function (s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  var css = document.createElement('style');
  css.textContent = '#bs-btn{width:36px;height:36px;border-radius:10px;border:1px solid var(--border);background:var(--surface2);color:var(--fg);cursor:pointer;font-size:16px;display:inline-flex;align-items:center;justify-content:center}' +
    '#bs-ov{position:fixed;inset:0;z-index:9700;background:rgba(5,6,10,.7);backdrop-filter:blur(4px);display:flex;justify-content:center;align-items:flex-start;padding:max(14px,env(safe-area-inset-top,0px)) 12px 12px}' +
    '#bs-ov .bx{width:min(560px,100%);max-height:calc(100dvh - 28px);display:flex;flex-direction:column;background:var(--surface);border:1px solid var(--border);border-radius:16px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.4)}' +
    '#bs-ov input{border:0;border-bottom:1px solid var(--border);background:transparent;color:inherit;font:inherit;font-size:16px;padding:14px 16px;outline:none;width:100%;box-sizing:border-box}' +
    '#bs-res{overflow-y:auto;padding:6px}#bs-res .it{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:0;background:none;color:inherit;font:inherit;padding:10px;border-radius:10px;cursor:pointer}#bs-res .it:hover,#bs-res .it.f{background:var(--surface2)}' +
    '#bs-res .it small{display:block;color:var(--fg3);font-size:11.5px}#bs-res .vz{padding:18px;text-align:center;color:var(--fg2);font-size:13px}';
  document.head.appendChild(css);
  var aulas = null;
  async function carregarAulas() {
    if (aulas) return aulas; aulas = [];
    try { var m = await _sb.from('mi_modules').select('id,name'); var l = await _sb.from('mi_lessons').select('id,module_id,title,published,youtube_url,release_at'); var mp = {}; (m.data || []).forEach(function (x) { mp[x.id] = x; });
      aulas = (l.data || []).map(function (x) { return { t: x.title, mod: mp[x.module_id], id: x.id }; }).filter(function (x) { return x.mod; }); } catch (e) {}
    return aulas;
  }
  function indice() {
    var out = [];
    [].forEach.call(document.querySelectorAll('.sidebar .nav-pill'), function (n) { var m = (n.getAttribute('onclick') || '').match(/goTo\('([\w-]+)'/), sp = n.querySelectorAll('span'), t = sp[1] && sp[1].textContent.trim(); if (m && t && n.style.display !== 'none') out.push({ ic: '📍', t: t, s: 'Menu', f: function () { window.goTo(m[1], n); } }); });
    try { (window.GAMES || []).forEach(function (g) { out.push({ ic: g.emoji || '🎮', t: g.name, s: 'Jogo', f: function () { window.goTo('jogos', null); } }); }); } catch (e) {}
    try { (window.MATERIALS || []).forEach(function (g) { out.push({ ic: g.icon || '📦', t: g.name, s: 'Material', f: function () { window.goTo('materiais', null); } }); }); } catch (e) {}
    (aulas || []).forEach(function (a) { out.push({ ic: '🎬', t: a.t, s: 'Aula · ' + a.mod.name, f: async function () { window.goTo('modulos', null); for (var i = 0; i < 30 && !((window._stMods || []).some(function (x) { return x.id === a.mod.id; })); i++) await new Promise(function (r) { setTimeout(r, 150); }); try { await window.openModule(a.mod.id); await window.openLesson(a.id); } catch (e) {} } }); });
    return out;
  }
  function fecha() { var o = $('bs-ov'); if (o) o.remove(); }
  async function abre() {
    fecha(); var o = document.createElement('div'); o.id = 'bs-ov';
    o.innerHTML = '<div class="bx"><input id="bs-in" type="search" placeholder="Buscar aula, jogo, material, menu…" autocomplete="off"><div id="bs-res"><div class="vz">Carregando…</div></div></div>';
    o.addEventListener('click', function (e) { if (e.target === o) fecha(); }); document.body.appendChild(o);
    var inp = $('bs-in'); inp.focus(); await carregarAulas(); var idx = indice();
    function pinta() { var q = norm(inp.value).trim(), r = q ? idx.filter(function (x) { return norm(x.t + ' ' + x.s).indexOf(q) >= 0; }).slice(0, 30) : idx.filter(function (x) { return x.s === 'Menu'; });
      $('bs-res').innerHTML = r.length ? r.map(function (x, i) { return '<button class="it" data-i="' + i + '"><span style="font-size:20px">' + esc(x.ic) + '</span><span><b>' + esc(x.t) + '</b><small>' + esc(x.s) + '</small></span></button>'; }).join('') : '<div class="vz">Nada encontrado.</div>';
      [].forEach.call($('bs-res').querySelectorAll('.it'), function (b) { b.onclick = function () { var x = r[+b.dataset.i]; fecha(); x.f(); }; }); }
    inp.addEventListener('input', pinta); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var b = $('bs-res').querySelector('.it'); if (b) b.click(); } });
    pinta();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecha(); if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); abre(); } });
  var t = setInterval(function () {
    if ($('bs-btn')) return clearInterval(t);
    var tt = $('theme-toggle'); if (!tt || !tt.parentNode) return;
    var b = document.createElement('button'); b.id = 'bs-btn'; b.type = 'button'; b.setAttribute('aria-label', 'Buscar'); b.setAttribute('data-notr', '1'); b.textContent = '🔍'; b.title = 'Buscar (Ctrl/Cmd+K)';
    b.addEventListener('click', abre); tt.parentNode.insertBefore(b, tt);
  }, 500);
})();
