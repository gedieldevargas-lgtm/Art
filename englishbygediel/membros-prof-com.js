/* Modo professor › aba Comentários: ver os comentários dos alunos nas aulas, curtir e responder. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var sb = function () { return window._sb; };
  var S = { rows: [], lessons: {}, mods: {}, likes: {}, mine: {}, likesOk: true, ok: false, erro: '', aberto: null, filtro: 'novos', carregou: false, busy: false };

  function css() {
    if ($('pc-css')) return; var s = document.createElement('style'); s.id = 'pc-css';
    s.textContent = '#mm-comentarios{display:flex;flex-direction:column;gap:10px}#mm-comentarios .pc-fl{display:flex;gap:6px;flex-wrap:wrap}#mm-comentarios .pc-fl button{border:1px solid var(--border);background:var(--surface2);color:var(--fg2);border-radius:99px;padding:6px 13px;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer}#mm-comentarios .pc-fl button.on{background:var(--accent);border-color:var(--accent);color:#fff}' +
      '#mm-comentarios .pc{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:13px;display:flex;flex-direction:column;gap:7px}#mm-comentarios .pc .wh{font-size:11.5px;color:var(--fg3);font-weight:700}#mm-comentarios .pc .nm{font-size:13px;font-weight:800}#mm-comentarios .pc .nm small{color:var(--fg3);font-weight:600;margin-left:6px}' +
      '#mm-comentarios .pc .bd{font-size:14px;line-height:1.55;white-space:pre-wrap;overflow-wrap:anywhere}#mm-comentarios .pc .ac{display:flex;gap:8px;flex-wrap:wrap;align-items:center}#mm-comentarios .pc .ac button{border:1px solid var(--border);background:var(--surface2);color:var(--fg);border-radius:10px;padding:7px 12px;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer}#mm-comentarios .pc .ac button.on{background:rgba(239,68,68,.14);border-color:#ef4444;color:#ef4444}' +
      '#mm-comentarios .pc .rp{background:var(--surface2);border-radius:12px;padding:9px 11px;font-size:13px;line-height:1.5;border-left:3px solid var(--accent)}#mm-comentarios .pc .rp b{font-size:11px;color:var(--accent);letter-spacing:.04em}#mm-comentarios .pc .ok{font-size:11.5px;font-weight:800;color:#1b8f6b}' +
      '#mm-comentarios .pc .rb{display:flex;flex-direction:column;gap:6px}#mm-comentarios .aviso{background:var(--surface);border:1px dashed var(--border);border-radius:14px;padding:12px;font-size:13px;color:var(--fg2)}';
    document.head.appendChild(s);
  }
  var data = function (iso) { var d = new Date(iso); return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ' ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }); };

  async function carregar() {
    if (S.busy || !sb()) return; S.busy = true;
    try {
      var r = await sb().from('mi_lesson_comments').select('*').order('created_at', { ascending: false }).limit(120);
      if (r.error) { S.erro = r.error.message; S.ok = false; } else { S.rows = r.data || []; S.ok = true; S.erro = ''; }
      var l = await sb().from('mi_lessons').select('id,title,module_id'); S.lessons = {}; (l.data || []).forEach(function (x) { S.lessons[x.id] = x; });
      var m = await sb().from('mi_modules').select('id,name'); S.mods = {}; (m.data || []).forEach(function (x) { S.mods[x.id] = x.name; });
      var lk = await sb().from('mi_comment_likes').select('comment_id,user_id'); S.likesOk = !lk.error; S.likes = {}; S.mine = {};
      var me = ((await sb().auth.getUser()).data || {}).user; var uid = me && me.id;
      (lk.data || []).forEach(function (x) { S.likes[x.comment_id] = (S.likes[x.comment_id] || 0) + 1; if (x.user_id === uid) S.mine[x.comment_id] = 1; });
      S.carregou = true;
    } catch (e) { S.erro = e.message || String(e); }
    S.busy = false; pintar(true);
  }
  function respondido(c) {   // existe resposta do professor na mesma aula depois do comentário
    return S.rows.some(function (x) { return x.is_admin && x.lesson_id === c.lesson_id && new Date(x.created_at) > new Date(c.created_at); });
  }
  function pintar(forca) {
    var el = $('mm-comentarios'); if (!el) return; css();
    var a = document.activeElement; if (!forca && a && el.contains(a) && /TEXTAREA|INPUT/.test(a.tagName)) return;
    if (!S.carregou) { el.innerHTML = '<div class="aviso">Carregando comentários…</div>'; return; }
    if (!S.ok) { el.innerHTML = '<div class="aviso">Não consegui ler os comentários: ' + esc(S.erro) + '</div>'; return; }
    var alunos = S.rows.filter(function (c) { return !c.is_admin; });
    var lista = S.filtro === 'novos' ? alunos.filter(function (c) { return !respondido(c); }) : alunos;
    var h = '<div class="pc-fl"><button type="button" class="' + (S.filtro === 'novos' ? 'on' : '') + '" data-pc="filtro" data-v="novos">Sem resposta (' + alunos.filter(function (c) { return !respondido(c); }).length + ')</button><button type="button" class="' + (S.filtro === 'todos' ? 'on' : '') + '" data-pc="filtro" data-v="todos">Todos (' + alunos.length + ')</button><button type="button" data-pc="recarregar">🔄</button></div>';
    if (!S.likesOk) h += '<div class="aviso">Pra poder curtir, rode o SQL <b>RODAR-6-CURTIDAS</b> no Supabase (uma vez só).</div>';
    if (!lista.length) h += '<div class="aviso">' + (S.filtro === 'novos' ? 'Tudo respondido por aqui. 🎉' : 'Nenhum comentário ainda.') + '</div>';
    h += lista.map(function (c) {
      var l = S.lessons[c.lesson_id] || {}, mod = S.mods[l.module_id] || '', rs = S.rows.filter(function (x) { return x.is_admin && x.lesson_id === c.lesson_id && new Date(x.created_at) > new Date(c.created_at); }).reverse();
      var n = S.likes[c.id] || 0, eu = S.mine[c.id];
      return '<div class="pc" data-c="' + c.id + '"><div class="wh">' + esc(mod) + (mod ? ' › ' : '') + esc(l.title || 'aula removida') + '</div><div class="nm">' + esc(c.user_name) + '<small>' + data(c.created_at) + '</small></div><div class="bd">' + esc(c.body) + '</div>' +
        rs.map(function (r) { return '<div class="rp"><b>PROFESSOR</b><div>' + esc(r.body) + '</div></div>'; }).join('') +
        '<div class="ac"><button type="button" class="' + (eu ? 'on' : '') + '" data-pc="curtir" data-id="' + c.id + '">' + (eu ? '❤️ Curtido' : '🤍 Curtir') + (n ? ' · ' + n : '') + '</button><button type="button" data-pc="resp" data-id="' + c.id + '">💬 Responder</button>' + (rs.length ? '<span class="ok">✓ respondido</span>' : '') + '</div>' +
        (S.aberto === c.id ? '<div class="rb"><textarea id="pc-t-' + c.id + '" placeholder="Sua resposta como professor…"></textarea><div><button type="button" class="mm-b p" data-pc="enviar" data-id="' + c.id + '">Enviar resposta</button></div></div>' : '') + '</div>';
    }).join('');
    if (el.dataset.h !== h) { el.dataset.h = h; el.innerHTML = h; }
  }
  async function curtir(id) {
    var eu = S.mine[id]; id = +id;
    var u = ((await sb().auth.getUser()).data || {}).user; if (!u) return;
    var r = eu ? await sb().from('mi_comment_likes').delete().eq('comment_id', id).eq('user_id', u.id) : await sb().from('mi_comment_likes').insert({ comment_id: id, user_id: u.id });
    if (r.error) { if (window.toast) toast('Rode o SQL RODAR-6-CURTIDAS no Supabase 😕', '#ef4444'); S.likesOk = false; pintar(true); return; }
    if (eu) { delete S.mine[id]; S.likes[id] = Math.max(0, (S.likes[id] || 1) - 1); } else { S.mine[id] = 1; S.likes[id] = (S.likes[id] || 0) + 1; }
    pintar(true);
  }
  async function enviar(id) {
    var c = S.rows.filter(function (x) { return x.id === +id; })[0], t = $('pc-t-' + id), body = t && t.value.trim(); if (!c || !body) { if (t) t.focus(); return; }
    var u = ((await sb().auth.getUser()).data || {}).user; if (!u) return;
    var r = await sb().from('mi_lesson_comments').insert({ lesson_id: c.lesson_id, user_id: u.id, user_name: 'Professor Gediel', body: body, is_admin: true });
    if (r.error) { if (window.toast) toast('Erro: ' + r.error.message, '#ef4444'); return; }
    if (window.toast) toast('✅ Resposta publicada na aula!', '#10b981'); S.aberto = null; carregar();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('#mm-comentarios [data-pc]'); if (!b) return; var a = b.dataset.pc;
    if (a === 'filtro') { S.filtro = b.dataset.v; pintar(true); }
    else if (a === 'recarregar') carregar();
    else if (a === 'curtir') curtir(b.dataset.id);
    else if (a === 'resp') { S.aberto = S.aberto === +b.dataset.id ? null : +b.dataset.id; pintar(true); var t = $('pc-t-' + b.dataset.id); if (t) t.focus(); }
    else if (a === 'enviar') enviar(b.dataset.id);
  });
  window.EBG_PCOM = { abrir: function () { carregar(); }, pintar: pintar, pendentes: function () { return S.rows.filter(function (c) { return !c.is_admin && !respondido(c); }).length; } };
})();
