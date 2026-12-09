/* Busca geral: aulas, módulos, materiais, jogos, menu, posts e comentários. Botão 🔍 no topo (ou Ctrl/Cmd+K). */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var sem = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var sb = function () { return window._sb; }, tm = null, seq = 0;
  var SV = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>';

  function css() {
    if ($('bq-css')) return; var s = document.createElement('style'); s.id = 'bq-css';
    s.textContent = '#bq-btn{display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:10px;border:1px solid var(--border);background:var(--surface2);color:var(--fg2);cursor:pointer;margin-left:auto;flex:none}#bq-btn:hover{color:var(--fg);border-color:var(--accent)}' +
      '#bq-btn+.tb-theme-btn,#bq-btn+#theme-toggle{margin-left:8px}' +
      '#bq-ov{position:fixed;inset:0;z-index:2200;background:rgba(5,8,20,.6);display:flex;justify-content:center;align-items:flex-start;padding:max(12px,env(safe-area-inset-top)) 12px 12px}' +
      '#bq-ov .bx{width:100%;max-width:560px;max-height:86dvh;background:var(--surface);color:var(--fg);border:1px solid var(--border);border-radius:18px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.45)}' +
      '#bq-ov .tp{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--border);color:var(--fg3)}' +
      '#bq-ov input{flex:1;min-width:0;border:0;background:transparent;color:var(--fg);font:inherit;font-size:16px;outline:none;padding:6px 0}' +
      '#bq-ov .fx{border:0;background:var(--surface2);color:var(--fg2);width:30px;height:30px;border-radius:99px;cursor:pointer;font-size:14px}' +
      '#bq-ov .rs{overflow-y:auto;padding:6px 8px 12px;-webkit-overflow-scrolling:touch}' +
      '#bq-ov h4{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--fg3);margin:12px 6px 4px}' +
      '#bq-ov .it{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;border:0;background:none;color:var(--fg);font:inherit;padding:8px 8px;border-radius:10px;cursor:pointer}#bq-ov .it:hover,#bq-ov .it:focus{background:var(--surface2);outline:none}' +
      '#bq-ov .it i{font-style:normal;font-size:18px;width:24px;text-align:center;flex:none}#bq-ov .it b{display:block;font-size:14px;font-weight:700}#bq-ov .it small{display:block;color:var(--fg3);font-size:12px;line-height:1.35;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}' +
      '#bq-ov mark{background:rgba(250,204,21,.35);color:inherit;border-radius:3px}#bq-ov .vz{text-align:center;color:var(--fg3);font-size:13px;padding:26px 10px}';
    document.head.appendChild(s);
  }
  function hl(t, q) { t = esc(t); if (!q) return t; var r = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'); return t.replace(r, '<mark>$1</mark>'); }
  function lim(q) { return q.replace(/[%,()*\\]/g, ' ').trim(); }

  function locais(q) {
    var n = sem(q), out = [];
    [].forEach.call(document.querySelectorAll('.sidebar .nav-pill'), function (p) {
      var t = (p.textContent || '').replace(/Novo/, '').trim(), m = (p.getAttribute('onclick') || '').match(/goTo\('(\w+)'/);
      if (m && sem(t).indexOf(n) >= 0) out.push({ i: '📍', t: t, s: 'Ir para', f: function () { window.goTo(m[1], p); } });
    });
    var G = window.GAMES || []; G.forEach(function (g) { if (sem(g.name + ' ' + (g.sub || '')).indexOf(n) >= 0) out.push({ i: g.emoji || '🎮', t: g.name, s: 'Jogo · ' + (g.sub || ''), f: function () { window.goTo('jogos', null); } }); });
    var ms = ((window.EBG_ACESSO || {}).estado || {}).mats || [];
    ms.forEach(function (m) { if (sem((m.nome || m.titulo || '') + ' ' + (m.descricao || '')).indexOf(n) >= 0) out.push({ i: '📦', t: m.nome || m.titulo, s: 'Material', f: function () { window.goTo('materiais', null); } }); });
    return out.slice(0, 10);
  }
  async function remotos(q) {
    var l = lim(q), r = {};
    if (!sb() || l.length < 2) return r;
    var like = '%' + l + '%';
    var ps = [
      sb().from('mi_lessons').select('id,module_id,title,description').or('title.ilike.' + like + ',description.ilike.' + like).limit(8),
      sb().from('mi_modules').select('id,title').ilike('title', like).limit(5),
      sb().from('mi_feed_posts').select('id,nome,texto').ilike('texto', like).order('criado', { ascending: false }).limit(6),
      sb().from('mi_lesson_comments').select('id,lesson_id,user_name,body').ilike('body', like).order('created_at', { ascending: false }).limit(6),
      sb().from('mi_perfis').select('user_id,nome').ilike('nome', like).limit(5)
    ];
    var x = await Promise.all(ps.map(function (p) { return p.then(function (v) { return v.data || []; }, function () { return []; }); }));
    r.aulas = x[0]; r.mods = x[1]; r.posts = x[2]; r.coms = x[3]; r.pess = x[4];
    return r;
  }
  function sec(t, itens, q) {
    if (!itens.length) return '';
    return '<h4>' + t + '</h4>' + itens.map(function (x, i) { return '<button type="button" class="it" data-k="' + x.k + '"><i>' + x.i + '</i><span><b>' + hl(x.t, q) + '</b>' + (x.s ? '<small>' + hl(x.s, q) + '</small>' : '') + '</span></button>'; }).join('');
  }
  var AC = {};
  async function buscar(q) {
    var box = $('bq-rs'); if (!box) return; q = q.trim(); var my = ++seq;
    if (q.length < 2) { box.innerHTML = '<div class="vz">Digite pra buscar aulas, materiais, jogos, posts, comentários…</div>'; return; }
    AC = {}; var n = 0; var reg = function (f) { AC['k' + (++n)] = f; return 'k' + n; };
    var L = locais(q).map(function (x) { return { k: reg(x.f), i: x.i, t: x.t, s: x.s }; });
    box.innerHTML = sec('Atalhos', L, q) + '<div class="vz" id="bq-c">Buscando…</div>';
    var R = await remotos(q); if (my !== seq) return;
    var A = (R.aulas || []).map(function (a) { return { k: reg(function () { window.MI_APP && MI_APP.abrirAula ? MI_APP.abrirAula(a.module_id, a.id) : window.goTo('modulos', null); }), i: '🎬', t: a.title, s: a.description }; });
    var M = (R.mods || []).map(function (m) { return { k: reg(function () { window.goTo('modulos', null); }), i: '📚', t: m.title, s: 'Módulo' }; });
    var P = (R.posts || []).map(function (p) { return { k: reg(function () { window.goTo('feed', null); }), i: '💬', t: p.nome || 'Aluno', s: p.texto }; });
    var C = (R.coms || []).map(function (c) { return { k: reg(function () { var ls = (R.aulas || []).filter(function (a) { return a.id === c.lesson_id; })[0]; window.goTo('modulos', null); }), i: '🗨️', t: (c.user_name || 'Aluno') + ' comentou', s: c.body }; });
    var E = (R.pess || []).map(function (p) { return { k: reg(function () { window.goTo('feed', null); }), i: '👤', t: p.nome, s: 'Aluno' }; });
    var h = sec('Atalhos', L, q) + sec('Aulas', A, q) + sec('Módulos', M, q) + sec('Comunidade', P, q) + sec('Comentários', C, q) + sec('Pessoas', E, q);
    box.innerHTML = h || '<div class="vz">Nada encontrado pra "' + esc(q) + '". Tente outra palavra.</div>';
  }
  function abrir() {
    if ($('bq-ov')) return; css();
    var o = document.createElement('div'); o.id = 'bq-ov';
    o.innerHTML = '<div class="bx" role="dialog" aria-modal="true" aria-label="Buscar"><div class="tp">' + SV + '<input id="bq-in" type="search" placeholder="Buscar aula, material, post, comentário…" autocomplete="off" aria-label="Buscar"><button type="button" class="fx" aria-label="Fechar">✕</button></div><div class="rs" id="bq-rs"></div></div>';
    document.body.appendChild(o); buscar(''); setTimeout(function () { $('bq-in').focus(); }, 30);
    o.addEventListener('click', function (e) {
      if (e.target === o || e.target.closest('.fx')) return o.remove();
      var it = e.target.closest('.it'); if (it && AC[it.dataset.k]) { var f = AC[it.dataset.k]; o.remove(); try { f(); } catch (er) {} }
    });
    $('bq-in').addEventListener('input', function (e) { clearTimeout(tm); var v = e.target.value; tm = setTimeout(function () { buscar(v); }, 280); });
  }
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); abrir(); }
    if (e.key === 'Escape' && $('bq-ov')) $('bq-ov').remove();
  });
  function botao() {
    if ($('bq-btn')) return; var tb = document.querySelector('.topbar'); if (!tb) return; css();
    var b = document.createElement('button'); b.type = 'button'; b.id = 'bq-btn'; b.title = 'Buscar'; b.setAttribute('aria-label', 'Buscar'); b.innerHTML = SV; b.onclick = abrir;
    var t = $('topbar-title'); if (t) t.insertAdjacentElement('afterend', b); else tb.insertBefore(b, tb.firstChild);
  }
  function iniciar() { botao(); setInterval(botao, 3000); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  window.EBG_BUSCA = { abrir: abrir };
})();
