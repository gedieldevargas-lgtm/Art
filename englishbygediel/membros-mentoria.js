/* MENTORIA — aba no menu (no lugar de "Marcar aula") pra quem tem mentoria individual e pro admin.
   Aluno: entra na sala (a sala própria do Gediel, da Central, embutida aqui), vê "Gediel está na sala", seus encontros e quantos faltam, e marca mais.
   Admin: central com todos os mentorandos (individual, casais, turma): quem está na sala, encontros feitos/combinados, entrar na sala de cada um.
   Dados: as mentorias vêm de mi_mentorias (cadastradas em Admin → 🎥 Mentorias, supabase/mentorias-salas.sql); aqui entram só os encontros
   (supabase/mentoria-encontros.sql) · presença: netlify/functions/sala-ping.js · sala: gedielcentral.netlify.app/sala.html (LiveKit). */
(function () {
  // versão de teste da área de membros (deploy-preview) usa a versão de teste da Ponte (PR #17 da Central)
  var SALA = /^deploy-preview-/.test(location.hostname) ? 'https://deploy-preview-17--gedielcentral.netlify.app/sala.html' : 'https://gedielcentral.netlify.app/sala.html';
  var linkDe = function (a) { return a && a.k ? SALA + '?sala=' + encodeURIComponent(a.sala) + '&k=' + encodeURIComponent(a.k) : ''; };
  var sb = function () { return window._sb; };
  var S = function () { return (window.EBG_ACESSO || {}).estado || {}; };
  var $ = function (id) { return document.getElementById(id); };
  var M = { lives: [], ok: false, erro: '', alunos: [], enc: [], pres: {}, email: '', edit: null, encOk: false };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var norm = function (x) { return String(x || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  var tx = function (m, c) { if (window.toast) toast(m, c); };

  function admin() { var s = S(); return !!(s.admin || window._isAdmin); }
  function genio() {
    var s = S(), lista = (s.cfg && s.cfg.mentoria) || ['Plano Gênio'];
    return (s.compras || []).some(function (c) { return lista.some(function (t) { return norm(c.produto).indexOf(norm(t)) >= 0; }); });
  }
  function tem() { return admin() || (M.ok && M.alunos.length > 0); }
  function meu() { return M.alunos[0] || null; }
  function encDe(a) { return M.enc.filter(function (e) { return e.mentoria_id === a.id; }); }
  function feitos(a) { return encDe(a).filter(function (e) { return e.status === 'feito'; }).length; }
  function dt(iso) { var d = new Date(iso); var s = d.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' }).replace(/\./g, ''); return s.charAt(0).toUpperCase() + s.slice(1) + ' · ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }); }
  var D3 = (window.EBG_L ? window.EBG_L.D3 : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']), ORD = [1, 2, 3, 4, 5, 6, 0];
  function fixos(a, n) {            // próximas ocorrências dos dias/hora fixos da mentoria
    var out = [], d = a.dias || []; if (!d.length || !a.hora) return out;
    var hp = String(a.hora).split(':'), h = +hp[0], mi = +hp[1], hoje = new Date();
    var ini = a.inicio ? new Date(String(a.inicio).slice(0, 7) + '-01T00:00:00') : null, fim = a.fim ? (function (x) { var y = new Date(String(x).slice(0, 7) + '-01T00:00:00'); y.setMonth(y.getMonth() + 1); return y; })(a.fim) : null;
    var z = ini && ini > hoje ? Math.ceil((ini - new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate())) / 864e5) : 0;
    for (var i = z; i < z + 28 && out.length < n; i++) {
      var t = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + i, h, mi);
      if (fim && t >= fim) break;
      if (d.indexOf(t.getDay()) >= 0 && t.getTime() > Date.now() - 90 * 60000) out.push(t);
    }
    return out;
  }
  var diasTxt = function (a) { return ORD.filter(function (x) { return (a.dias || []).indexOf(x) >= 0; }).map(function (x) { return D3[x]; }).join(' · '); };
  var ST = { pedido: ['🕓 Pedido enviado', '#d99a2b'], confirmado: ['✅ Confirmado', '#1b8f6b'], feito: ['✔ Feito', '#6b7a99'], cancelado: ['✕ Cancelado', '#c0504d'] };

  var css = document.createElement('style');
  var CSS_FIX = '.mt-btn:not(.g),.mt-btn:not(.g):hover{color:#fff!important}';
  css.textContent =
    '#pane-mentoria .mt-wrap{max-width:860px;margin:0 auto;display:flex;flex-direction:column;gap:14px}' +
    '#pane-mentoria .mt-h1{font-size:26px;font-weight:800;letter-spacing:-.4px}#pane-mentoria .mt-sub{font-size:13.5px;color:var(--fg2);margin-top:-8px}' +
    '.mt-sala{display:flex;align-items:center;gap:16px;width:100%;border:0;border-radius:22px;padding:20px;color:#fff;font:inherit;text-align:left;cursor:pointer;background:linear-gradient(135deg,#0b5d46,#1b8f6b);box-shadow:var(--shadow,0 8px 24px rgba(0,0,0,.18));transition:transform .2s,box-shadow .2s}' +
    '.mt-sala:hover{transform:translateY(-2px);box-shadow:0 14px 32px rgba(0,0,0,.26)}.mt-sala:disabled{filter:grayscale(.5);cursor:default;transform:none}' +
    '.mt-sala .ic{width:60px;height:60px;flex:none}.mt-sala .ic svg{width:100%;height:100%;display:block}.mt-sala .tt{min-width:0;flex:1}' +
    '.mt-sala .t{display:block;font-size:22px;font-weight:800;letter-spacing:-.3px}.mt-sala .s{display:flex;align-items:center;gap:7px;font-size:13px;margin-top:5px;flex-wrap:wrap}' +
    '.mt-fo{width:38px;height:38px;border-radius:50%;flex:none;background:#d9e8e2 center/cover;color:#0b5d46;font-weight:800;font-size:13px;display:inline-flex;align-items:center;justify-content:center;margin-right:2px}' +
    '.mt-dot{width:10px;height:10px;border-radius:50%;background:#b8c9c2;flex:none}.mt-dot.on{background:#5dff9b;box-shadow:0 0 0 3px rgba(93,255,155,.3)}' +
    '.mt-sala .go{flex:none;box-sizing:border-box;background:#fff;color:#0b5d46;font-weight:800;font-size:14px;border-radius:12px;padding:10px 16px;white-space:nowrap}' +
    '.mt-box{background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:16px 18px}.mt-box h3{font-size:16px;margin:0 0 10px;font-weight:800}' +
    '.mt-prog{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 12px}.mt-prog i{width:22px;height:22px;border-radius:50%;border:2px solid var(--border);display:block}.mt-prog i.f{background:#1b8f6b;border-color:#1b8f6b}.mt-prog i.p{border-color:#d99a2b}' +
    '.mt-enc{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 0;border-top:1px solid var(--border);font-size:14px;flex-wrap:wrap}.mt-enc:first-of-type{border-top:0}' +
    '.mt-chip{font-size:12px;font-weight:700;padding:3px 9px;border-radius:99px;color:#fff;white-space:nowrap}' +
    '.mt-btn{border:0;border-radius:12px;padding:10px 16px;font:inherit;font-weight:800;font-size:14px;cursor:pointer;background:var(--accent,#4f6ef7);color:#fff}.mt-btn.g{background:var(--surface2);color:var(--fg);border:1px solid var(--border)}.mt-btn.s{padding:7px 11px;font-size:12.5px;border-radius:10px}' +
    '.mt-av{width:52px;height:52px;flex:none;border-radius:50%;background:rgba(127,127,127,.2) center/cover;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:17px;color:var(--fg2)}' +
    '.mt-grp{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--fg2);margin:6px 0 -4px}' +
    '.mt-al{display:flex;flex-direction:column;gap:10px}.mt-al .top{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.mt-al .nm{font-weight:800;font-size:16px;flex:1;min-width:130px}.mt-al .meta{font-size:12.5px;color:var(--fg2)}' +
    '.mt-ed{display:grid;grid-template-columns:1fr 1fr;gap:8px;border-top:1px solid var(--border);padding-top:12px}.mt-ed label{display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--fg2)}.mt-ed .full{grid-column:1/-1}' +
    '.mt-ed input,.mt-ed select,.mt-tb input{border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:10px;padding:8px 10px;font:inherit;font-size:13.5px;min-width:0}' +
    '.mt-tb{display:flex;gap:8px;flex-wrap:wrap}.mt-tb input{flex:1;min-width:200px}' +
    '#mt-ov{position:fixed;inset:0;z-index:9995;display:none;flex-direction:column;background:#0b0f14}#mt-ov.on{display:flex}' +
    '#mt-ov .bar{display:flex;align-items:center;gap:10px;padding:10px max(14px,env(safe-area-inset-right,0px)) 10px max(14px,env(safe-area-inset-left,0px));padding-top:max(10px,env(safe-area-inset-top,0px));background:#10161d;color:#fff}' +
    '#mt-ov .bar b{flex:1;font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#mt-ov .bar button,#mt-ov .bar a{border:0;border-radius:10px;padding:8px 14px;font:inherit;font-weight:800;font-size:13px;cursor:pointer;background:#fff;color:#0b5d46;text-decoration:none}' +
    '#mt-ov iframe{flex:1;border:0;width:100%;background:#000}' +
    '@media(max-width:560px){.mt-sala{flex-wrap:wrap;padding:16px}.mt-sala .ic{width:50px;height:50px}.mt-sala .t{font-size:19px}.mt-sala .go{width:100%;text-align:center}.mt-ed{grid-template-columns:1fr}}';
  css.textContent += CSS_FIX; document.head.appendChild(css);

  var CAM = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="5" y="14" width="39" height="36" rx="9" fill="#fff"/><path d="M48 27l11-8c1.4-1 3 0 3 1.6v22.8c0 1.6-1.6 2.6-3 1.6l-11-8z" fill="#fff"/><circle cx="24.5" cy="32" r="7" fill="#1b8f6b"/></svg>';

  // ───── dados
  async function carregar() {
    var u = (await sb().auth.getUser()).data.user; M.email = ((u && u.email) || '').toLowerCase();
    var q = sb().from('mi_mentorias').select('*'); if (!admin()) q = q.eq('ativo', true);
    var a = await q.order('nome');
    if (a.error) { M.ok = false; M.erro = a.error.message; return; }
    var e = await sb().from('mi_mentoria_encontros').select('*').order('inicio');
    var _todas = a.data || [], _eu = M.email; M.lives = _todas.filter(function (x) { return x.live_id; });
    if (!admin()) _todas = _todas.filter(function (x) { return (x.emails || []).map(function (y) { return String(y).toLowerCase(); }).indexOf(_eu) >= 0; });
    a.data = _todas;
    if (admin() && window.LIVES) {
      var _fx = (window.LIVES || []).filter(function (lv) { return (lv.id === 'a1a2' || lv.id === 'b1b2') && !_todas.some(function (x) { return x.live_id === lv.id; }); });
      for (var _j = 0; _j < _fx.length; _j++) {
        var lv0 = _fx[_j], pd = function (n) { return String(n).padStart(2, '0'); };
        var ri = await sb().from('mi_mentorias').insert({ nome: lv0.title, tipo: 'turma', emails: [], dias: [lv0.day], hora: pd(lv0.startH) + ':' + pd(lv0.startM), sala: 'live-' + lv0.id, live_id: lv0.id, ativo: true }).select().single();
        if (ri.data) { _todas.push(ri.data); M.lives.push(ri.data); a.data = _todas; }
      }
    }
    M.pres_hist = {}; if (admin()) { var ph = await sb().from('mi_presencas').select('sala,nome,entrou,saiu').order('entrou', { ascending: false }).limit(400); ((ph && ph.data) || []).forEach(function (x) { (M.pres_hist[x.sala] = M.pres_hist[x.sala] || []).push(x); }); }
    M.ok = true; M.alunos = a.data || []; M.encOk = !e.error; M.enc = e.data || [];
    if (admin()) { var nt = await sb().from('mi_mentoria_notas').select('*'); var mp = {}; ((nt && nt.data) || []).forEach(function (n) { mp[n.mentoria_id] = n; }); M.alunos.forEach(function (x) { var n = mp[x.id] || {}; x.nivel = n.nivel || null; x.objetivo = n.objetivo || null; x.notas = n.notas || null; }); }
    if (admin()) { try { var pp = await sb().from('mi_perfis').select('user_id,foto,status,plano'); (pp.data || []).forEach(function (x) { PERF[x.user_id] = x; }); } catch (e) {} }
    if (admin()) { var _sem = M.alunos.concat(M.lives).filter(function (x) { return !x.k && x.ativo !== false && x.sala; }); for (var _i = 0; _i < _sem.length; _i++) await garantirK(_sem[_i]); }
    await pingar();
  }
  async function pingar() {
    var ids = M.alunos.concat(M.lives).filter(function (a) { return a.ativo !== false; }).map(function (a) { return a.sala; }).filter(Boolean).filter(function (v, i, r) { return r.indexOf(v) === i; });
    if (!ids.length) return;
    var antes = Object.assign({}, M.pres);
    try { var r = await fetch('/.netlify/functions/sala-ping?salas=' + encodeURIComponent(ids.join(',')), { cache: 'no-store' }); M.pres = r.ok ? await r.json() : {}; } catch (e) { M.pres = {}; }
    if (!admin()) { M.alunos.forEach(function (a) { if (a.sala && !antes[a.sala] && M.pres[a.sala]) tx('🟢 Gediel entrou na sala de mentoria', '#10b981'); }); }
    desenhar(); try { if (window.renderLives) renderLives(); } catch (e) {}
  }
  var on = function (a) { return !!(a && a.sala && M.pres[a.sala] > 0); };

  // ───── admin: entra na sala com o próprio login (sem senha) e gera o link do aluno
  var API = SALA.replace(/\/sala\.html$/, '');
  async function tokenAdmin() { try { var r = await sb().auth.getSession(); return (r.data && r.data.session && r.data.session.access_token) || ''; } catch (e) { return ''; } }
  async function urlProf(q) { var t = await tokenAdmin(); return SALA + q + (t ? '#t=' + t : ''); }
  async function garantirK(al) {
    if (al.k) return;
    var t = await tokenAdmin(); if (!t) return;
    try {
      var r = await fetch(API + '/api/sala?action=link&sala=' + encodeURIComponent(al.sala), { headers: { Authorization: 'Bearer ' + t } });
      var d = await r.json();
      if (r.ok && d.k) { var u = await sb().from('mi_mentorias').update({ k: d.k }).eq('id', al.id); if (!u.error) al.k = d.k; }
    } catch (e) {}
  }

  // Ponte em aba própria (o relatório e a gravação na pasta do Drive precisam da sala fora de moldura)
  async function abrirProf(q) {
    var w = window.open('about:blank', '_blank');
    var u = await urlProf(q);
    if (w) { try { w.opener = null; } catch (e) {} w.location.href = u; } else location.href = u;
  }
  // ───── sala embutida (tela cheia, com voltar)
  function abrirSala(url, titulo) {
    var o = $('mt-ov');
    if (!o) {
      o = document.createElement('div'); o.id = 'mt-ov';
      o.innerHTML = '<div class="bar"><button type="button" data-mt="fechar">← Voltar</button><b></b><a target="_blank" rel="noopener" data-mt="fora">Abrir em outra aba ↗</a></div><iframe title="Sala de mentoria" allow="camera *; microphone *; display-capture *; autoplay; fullscreen; clipboard-write"></iframe>';
      document.body.appendChild(o);
    }
    o.querySelector('b').textContent = titulo || 'Sala de mentoria';
    o.querySelector('a').href = url; o.querySelector('iframe').src = url; o.classList.add('on');
  }
  function fecharSala() { var o = $('mt-ov'); if (!o) return; o.classList.remove('on'); o.querySelector('iframe').src = 'about:blank'; pingar(); }

  // ───── tela do aluno
  function blocoAluno(a, varias) {
    var pronto = !!a.k, h = '';
    h += '<button type="button" class="mt-sala" data-mt="entrar" data-id="' + a.id + '"' + (pronto ? '' : ' disabled') + '><span class="ic">' + CAM + '</span><span class="tt"><span class="t">' + (varias ? esc(a.nome) : 'Sala do Gediel') + '</span><span class="s">' +
      (pronto ? '<span class="mt-dot' + (on(a) ? ' on' : '') + '"></span>' + (on(a) ? 'Gediel está na sala agora' : 'Sala aberta sempre que você quiser · Gediel offline') : 'Sua sala está sendo preparada.') + '</span></span>' +
      (pronto ? '<span class="go">' + (on(a) ? 'Entrar agora' : 'Entrar na sala') + '</span>' : '') + '</button>';
    if (a.resumo) h += '<div class="mt-box"><h3>📝 Resumo da última aula' + (a.resumo_em ? ' <small style="font-weight:500;color:var(--fg2)">· ' + esc(dt(a.resumo_em)) + '</small>' : '') + '</h3><div style="white-space:pre-wrap;font-size:14px;line-height:1.6">' + esc(a.resumo) + '</div></div>';
    var enc = encDe(a).filter(function (e) { return e.status !== 'cancelado'; }), tot = a.encontros_total, f = feitos(a);
    h += '<div class="mt-box"><h3>Seus encontros' + (tot ? ' · ' + f + ' de ' + tot : '') + '</h3>';
    if (tot) { var bolas = ''; for (var i = 0; i < tot; i++) bolas += '<i class="' + (i < f ? 'f' : (i < enc.length ? 'p' : '')) + '"></i>'; h += '<div class="mt-prog" title="' + f + ' feitos de ' + tot + '">' + bolas + '</div><div class="mt-sub" style="margin:-4px 0 8px">' + (tot - f > 0 ? 'Faltam ' + (tot - f) + ' encontro' + (tot - f > 1 ? 's' : '') + '.' : 'Todos os encontros foram feitos 🎉') + '</div>'; }
    var fx = fixos(a, 5);
    if (fx.length) h += '<div class="mt-sub" style="margin:0 0 6px"><b>Encontro fixo:</b> ' + esc(diasTxt(a)) + ' às ' + esc(a.hora) + '</div>' + fx.map(function (t) { return '<div class="mt-enc"><b>' + esc(dt(t.toISOString())) + '</b><span class="mt-chip" style="background:#4f6ef7">🔁 Fixo</span></div>'; }).join('');
    h += enc.length ? enc.map(function (e) { var s = ST[e.status] || ST.pedido; return '<div class="mt-enc"><b>' + esc(dt(e.inicio)) + (e.tipo ? ' <small style="font-weight:500;color:var(--fg2)">· ' + esc(e.tipo) + '</small>' : '') + '</b><span class="mt-chip" style="background:' + s[1] + '">' + s[0] + '</span></div>'; }).join('') : (fx.length ? '' : '<div class="mt-sub">Nenhum encontro marcado ainda.</div>');
    return h + '<div style="margin-top:12px"><button type="button" class="mt-btn" data-mt="marcar">+ Marcar encontro extra (normal, intensivo…)</button></div></div>';
  }
  function htmlAluno() {
    var h = '<div class="mt-wrap"><div class="mt-h1">Mentoria</div>';
    h += M.alunos.length ? M.alunos.map(function (a) { return blocoAluno(a, M.alunos.length > 1); }).join('') : '<div class="mt-box">Sua mentoria está sendo preparada. Fale com o Gediel 🙏</div>';
    return h + '</div>';
  }

  // ───── central do admin
  function fotoDe(a) {
    if (a.foto) return a.foto;
    var us = window._admUsers || {}, k;       // sem foto cadastrada: usa a do perfil do aluno (se a lista de alunos do Admin já foi aberta)
    for (k in us) { var u = us[k]; if (u && u.email && (a.emails || []).indexOf(u.email.toLowerCase()) >= 0 && u.user_metadata && u.user_metadata.avatar_url) return u.user_metadata.avatar_url; }
    return '';
  }
  var PERF = {};
  function perfilDe(a) {
    var us = window._admUsers || {}, k;
    for (k in us) { var u = us[k]; if (u && u.email && (a.emails || []).indexOf(u.email.toLowerCase()) >= 0 && PERF[u.id]) return PERF[u.id]; }
    return null;
  }
  function avatar(a) {
    var pf = perfilDe(a), f = fotoDe(a) || (pf && pf.foto && pf.status !== 'reprovada' && pf.status !== 'rejeitada' ? pf.foto : '');
    var core = '<span class="mt-av"' + (f ? ' style="background-image:url(' + esc(f) + ')"' : '') + '>' + (f ? '' : esc((a.nome || '?').trim().slice(0, 2).toUpperCase())) + '</span>';
    return window.EBG_MOLDURA && pf && pf.plano ? EBG_MOLDURA.cerca(core, pf.plano) : core;
  }
  function cartao(a) {
    var enc = encDe(a), ped = enc.filter(function (e) { return e.status === 'pedido'; }).length, aberto = M.edit === a.id;
    var prox = enc.filter(function (e) { return (e.status === 'confirmado' || e.status === 'pedido') && new Date(e.inicio) > new Date(); }).sort(function (x, y) { return new Date(x.inicio) - new Date(y.inicio); })[0];
    var fx = fixos(a, 1)[0];
    var h = '<div class="mt-box mt-al" data-id="' + a.id + '"><div class="top" data-mt="editar" style="cursor:pointer">' + avatar(a) + '<span class="nm">' + esc(a.nome) + (a.ativo === false ? ' <small style="color:#d99a2b">(inativo)</small>' : '') + '<span class="meta" style="display:block;font-weight:500">' + esc(TIPOG[a.tipo] || '') + (a.nivel ? ' · ' + esc(a.nivel) : '') + '</span></span>' +
      '<span class="meta" style="text-align:right">' + feitos(a) + (a.encontros_total ? ' / ' + a.encontros_total : '') + ' encontros<br>' + (on(a) ? '<b style="color:#1b8f6b">🟢 na sala agora</b>' : '<span class="mt-dot" style="display:inline-block"></span> sala vazia') + '</span></div>' +
      '<div class="meta">' + (ped ? '<b style="color:#d99a2b">🕓 ' + ped + ' pedido' + (ped > 1 ? 's' : '') + ' esperando você</b> · ' : '') + (prox ? 'Próximo: ' + esc(dt(prox.inicio)) : (fx ? 'Próximo fixo: ' + esc(dt(fx.toISOString())) : 'Sem encontro marcado')) + '</div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="mt-btn s" data-mt="prof">▶ Entrar na sala com ' + esc((a.nome || '').split(' ')[0]) + '</button>' +
      '<button type="button" class="mt-btn s g" data-mt="copiar">🔗 Link</button><button type="button" class="mt-btn s g" data-mt="editar">' + (aberto ? 'Fechar' : 'Detalhes') + '</button>' +
      '<button type="button" class="mt-btn s g" data-mt="edit-m">✎ Editar</button><button type="button" class="mt-btn s g" data-mt="status">' + (a.ativo === false ? '▶ Reativar' : '⏸ Pausar') + '</button><button type="button" class="mt-btn s g" data-mt="apagar" style="color:#d64545">' + (M.apagar === a.id ? 'Toque de novo pra apagar' : '🗑 Apagar') + '</button></div>' +
      ((a.emails || []).length ? '' : '<div class="meta" style="color:#d99a2b">⚠ Sem e-mail de aluno: ele ainda não vê a sala no app. Toque em ✎ Editar.</div>');
    if (aberto) {
      var v = function (x) { return esc(a[x] == null ? '' : a[x]); };
      h += '<div class="mt-ed"><label>Nível<input data-k="nivel" value="' + v('nivel') + '" placeholder="ex.: B1"></label><label>Encontros combinados<input data-k="encontros_total" type="number" min="0" value="' + v('encontros_total') + '"></label>' +
        '<label class="full">Objetivo<input data-k="objetivo" value="' + v('objetivo') + '" placeholder="ex.: entrevista de emprego em inglês"></label>' +
        '<label class="full">📝 Resumo da última aula (o aluno vê)<textarea data-k="resumo" rows="4" placeholder="o que vocês viram, frases novas, tarefa pra casa…" style="border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:10px;padding:8px 10px;font:inherit;font-size:13.5px">' + esc(a.resumo || '') + '</textarea></label>' +
        '<label class="full">Anotações da mentoria<textarea data-k="notas" rows="4" placeholder="o que já foi visto, combinados, próximos passos…" style="border:1px solid var(--border);background:var(--bg);color:var(--fg);border-radius:10px;padding:8px 10px;font:inherit;font-size:13.5px">' + v('notas') + '</textarea></label>' +
        '<div class="full meta">' + ((a.emails || []).map(esc).join(', ') || 'sem e-mail cadastrado') + (a.dias && a.dias.length ? ' · fixo ' + esc(diasTxt(a)) + ' ' + esc(a.hora || '') : '') + '</div>' +
        '<div class="full"><button type="button" class="mt-btn s" data-mt="salvar">Salvar</button></div>' +
        '<div class="full meta" style="border-top:1px solid var(--border);padding-top:10px"><b style="font-size:13px;color:var(--fg)">Presença nas aulas</b><br>' + presTxt(a) + '</div>' +
        '<div class="full" style="border-top:1px solid var(--border);padding-top:10px"><b style="font-size:13px">Encontros</b>' +
        (enc.map(function (e) { return '<div class="mt-enc" data-e="' + e.id + '"><span>' + esc(dt(e.inicio)) + (e.tipo ? ' · ' + esc(e.tipo) : '') + '</span><span><select data-ens>' + Object.keys(ST).map(function (k) { return '<option value="' + k + '"' + (e.status === k ? ' selected' : '') + '>' + ST[k][0] + '</option>'; }).join('') + '</select> <button type="button" class="mt-btn s g" data-mt="apagar-enc">🗑</button></span></div>'; }).join('') || '<div class="meta">Nenhum encontro.</div>') +        '<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><input type="datetime-local" id="mt-novo-dt"><button type="button" class="mt-btn s" data-mt="add-enc">+ Encontro</button></div></div></div>';
    }
    return h + '</div>';
  }
  function presTxt(a) {
    var l = ((M.pres_hist || {})[a.sala] || []).slice(0, 8);
    if (!l.length) return 'Ainda sem registros. Eles aparecem quando você dá a aula entrando pela área de membros (logado como admin).';
    return l.map(function (x) {
      var m = Math.max(1, Math.round((new Date(x.saiu) - new Date(x.entrou)) / 60000)), d = new Date(x.entrou);
      return esc(String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')) + ' · ' + esc(x.nome) + ' · ' + m + ' min';
    }).join('<br>');
  }
  var TIPOG = { particular: 'Individual', casal: 'Casal', turma: 'Turma' };
  function pedidos() {
    var l = M.enc.filter(function (e) { return e.status === 'pedido'; }).sort(function (x, y) { return new Date(x.inicio) - new Date(y.inicio); });
    if (!l.length) return '<div class="mt-box"><h3>Pedidos de mentoria</h3><div class="mt-sub" style="margin:0">Nenhum pedido esperando. 🎉</div></div>';
    return '<div class="mt-box" style="border-color:#d99a2b"><h3>🕓 Pedidos de mentoria (' + l.length + ')</h3>' + l.map(function (e) {
      var a = M.alunos.filter(function (x) { return x.id === e.mentoria_id; })[0] || { nome: e.email || '?' };
      return '<div class="mt-enc" data-e="' + e.id + '"><span style="display:flex;align-items:center;gap:10px">' + avatar(a) + '<span><b>' + esc(a.nome) + '</b><br><small style="color:var(--fg2)">' + esc(dt(e.inicio)) + (e.tipo ? ' · ' + esc(e.tipo) : '') + '</small></span></span>' +
        '<span><button type="button" class="mt-btn s" data-mt="confirmar">✅ Confirmar</button> <button type="button" class="mt-btn s g" data-mt="recusar">✕ Recusar</button></span></div>';
    }).join('') + '</div>';
  }
  function htmlAdmin() {
    var fixas = M.alunos.filter(function (a) { return a.live_id; }), base = M.alunos.filter(function (a) { return !a.live_id; });
    var ativos = base.filter(function (a) { return a.ativo !== false; }), inativos = base.filter(function (a) { return a.ativo === false; });
    var online = ativos.filter(on).length;
    var h = '<div class="mt-wrap"><div class="mt-h1">Central das Mentorias</div><div class="mt-sub"><b>' + ativos.length + '</b> ativos · ' + inativos.length + ' inativos · <span style="color:#1b8f6b;font-weight:700">🟢 ' + online + ' com gente na sala agora</span></div>' + pedidos() +
      '<button type="button" class="mt-sala" data-mt="minha"><span class="ic">' + CAM + '</span><span class="tt"><span class="t">Minha sala</span><span class="s">Abre a sala da Central aqui dentro, já logado (sem senha)</span></span><span class="go">Abrir</span></button>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="mt-btn s" data-mt="novo">＋ Novo mentorando</button><button type="button" class="mt-btn s g" data-mt="importar">⬇ Importar da Central</button></div>';
    if (fixas.length) h += '<div class="mt-grp">📺 Lives fixas · alunos do Plano Inteligente em diante entram pelo menu Lives, 5 min antes</div>' + fixas.map(function (a) {
      return '<div class="mt-al" data-id="' + a.id + '"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center"><div><b>' + esc(a.nome) + '</b><div class="meta">' + esc(diasTxt(a)) + ' às ' + esc(a.hora || '') + '</div></div><span class="meta">' + (on(a) ? '<b style="color:#1b8f6b">🟢 na sala agora</b>' : '<span class="mt-dot" style="display:inline-block"></span> sala vazia') + '</span></div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="mt-btn s" data-mt="prof">▶ Entrar na sala</button></div></div>';
    }).join('');
    Object.keys(TIPOG).forEach(function (g) {
      var l = ativos.filter(function (a) { return a.tipo === g; });
      if (l.length) h += '<div class="mt-grp">' + ({ particular: 'Individual', casal: 'Casais', turma: 'Turma' })[g] + '</div>' + l.map(cartao).join('');
    });
    if (inativos.length) h += '<div class="mt-grp">Inativos</div>' + inativos.map(cartao).join('');
    if (!M.alunos.length) h += '<div class="mt-box">Nenhuma mentoria cadastrada ainda. Toque em <b>＋ Novo mentorando</b>, em <b>⬇ Importar da Central</b> ou, em Admin → Alunos, use “🎓 Tornar mentorando”.</div>';
    if (M.alunos.length && !M.encOk) h += '<div class="mt-box">Os encontros e anotações ligam assim que você rodar o SQL <b>supabase/mentoria-encontros.sql</b>.</div>';
    h += '<div class="mt-sub">Dica: o aluno só vê a sala dele depois que o e-mail dele estiver cadastrado em ✎ Editar.</div></div>';    return h;
  }

  function desenhar(force) {
    var p = $('pane-mentoria'); if (!p) return;
    if (!force && p.contains(document.activeElement) && /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;   // não atropela quem está digitando
    p.innerHTML = !M.ok ? '<div class="mt-wrap"><div class="mt-h1">Mentoria</div><div class="mt-box">' + (admin() ? 'A aba liga assim que você rodar o SQL <b>supabase/mentorias-salas.sql</b> no Supabase.' : 'Sua mentoria está sendo preparada. Fale com o Gediel 🙏') + '</div></div>' : (admin() ? htmlAdmin() : htmlAluno());
  }

  // ───── ações
  async function salvarTotal(id) {
    var box = document.querySelector('.mt-al[data-id="' + id + '"] .mt-ed'); if (!box) return;
    var g = function (k) { var x = box.querySelector('[data-k="' + k + '"]'); return x ? x.value.trim() : ''; };
    var d = { encontros_total: g('encontros_total') === '' ? null : parseInt(g('encontros_total'), 10), nivel: g('nivel') || null, objetivo: g('objetivo') || null, notas: g('notas') || null };
    var rs0 = g('resumo'), al0 = M.alunos.filter(function (x) { return x.id === id; })[0] || {}, upd = { encontros_total: d.encontros_total };
    if (rs0 !== (al0.resumo || '')) { upd.resumo = rs0 || null; upd.resumo_em = rs0 ? new Date().toISOString() : null; d.resumo = upd.resumo; d.resumo_em = upd.resumo_em; }
    var r = await sb().from('mi_mentorias').update(upd).eq('id', id);
    var r2 = await sb().from('mi_mentoria_notas').upsert({ mentoria_id: id, nivel: d.nivel, objetivo: d.objetivo, notas: d.notas });
    if (r.error || r2.error) return tx('Não salvou 😕 (rodou o SQL dos encontros?)', '#ef4444');
    M.alunos = M.alunos.map(function (a) { return a.id === id ? Object.assign(a, d) : a; }); tx('✅ Salvo', '#10b981'); desenhar(true);
  }
  async function decidir(eid, st) {
    var r = await sb().from('mi_mentoria_encontros').update({ status: st }).eq('id', eid);
    if (r.error) return tx('Não salvou 😕', '#ef4444');
    M.enc = M.enc.map(function (x) { return x.id === eid ? Object.assign(x, { status: st }) : x; }); tx(st === 'confirmado' ? '✅ Encontro confirmado' : 'Pedido recusado', '#10b981'); desenhar(true);
  }
  document.addEventListener('click', async function (e) {
    var t = e.target.closest('[data-mt]'); if (!t) return;
    var a = t.dataset.mt, card = t.closest('.mt-al') || t, id = card.dataset && card.dataset.id, al = id && M.alunos.filter(function (x) { return x.id === id; })[0];
    if (a === 'fechar') return fecharSala();
    if (a === 'fora') return;
    if (a === 'abrir-home') return window.goTo && goTo('mentoria', document.getElementById('mi-nav-mentoria'));
    if (a === 'entrar' && al && al.k) abrirSala(linkDe(al), 'Sala do Gediel');
    if (a === 'marcar') { window._mentVoltar = true; window.goTo && goTo('agendar'); }
    if (a === 'minha') return abrirProf('?prof');
    if (a === 'prof' && al) return abrirProf('?sala=' + encodeURIComponent(al.sala) + '&prof');
    if (a === 'copiar' && al) {
      await garantirK(al);
      if (!linkDe(al)) return tx('Não consegui gerar o link agora. Tente de novo em instantes.', '#ef4444');
      try { await navigator.clipboard.writeText(linkDe(al)); tx('🔗 Link de ' + al.nome + ' copiado', '#10b981'); } catch (x) { tx(linkDe(al)); }
    }
    if (a === 'novo' || a === 'importar' || (a === 'edit-m' && al)) {
      var F = window.EBG_MENTORIAS_FORM;
      if (!F) return tx('O formulário ainda não carregou. Recarregue a página (Cmd+Shift+R).', '#ef4444');
      if (a === 'novo') F.novo(); else if (a === 'importar') F.importar(); else F.editar(al.id);
    }
    if (a === 'apagar' && al) {
      if (M.apagar !== al.id) { M.apagar = al.id; desenhar(true); setTimeout(function () { if (M.apagar === al.id) { M.apagar = null; desenhar(true); } }, 5000); return; }
      M.apagar = null;
      var rd = await sb().from('mi_mentorias').delete().eq('id', al.id);
      if (rd.error) return tx('Não apagou 😕 ' + rd.error.message, '#ef4444');
      M.alunos = M.alunos.filter(function (x) { return x.id !== al.id; }); tx('🗑 ' + al.nome + ' apagado', '#10b981'); desenhar(true); return;
    }
    if (a === 'status' && al) {
      var nv = al.ativo === false;
      var rs = await sb().from('mi_mentorias').update({ ativo: nv }).eq('id', al.id);
      if (rs.error) return tx('Não salvou 😕', '#ef4444');
      al.ativo = nv; tx(nv ? '▶ ' + al.nome + ' reativado' : '⏸ ' + al.nome + ' pausado', '#10b981'); desenhar(true); pingar();
    }
    if (a === 'confirmar') return decidir(t.closest('[data-e]').dataset.e, 'confirmado');
    if (a === 'recusar') return decidir(t.closest('[data-e]').dataset.e, 'cancelado');    if (a === 'editar') { M.edit = M.edit === id ? null : id; desenhar(true); }
    if (a === 'salvar') await salvarTotal(id);
    if (a === 'add-enc' && al) {
      var v = $('mt-novo-dt').value; if (!v) return tx('Escolha data e hora', '#ef4444');
      var r = await sb().from('mi_mentoria_encontros').insert({ mentoria_id: id, inicio: new Date(v).toISOString(), status: 'confirmado' }).select().single();
      if (r.data) { M.enc.push(r.data); desenhar(true); } else tx('Não salvou 😕 (rodou o SQL dos encontros?)', '#ef4444');
    }
    if (a === 'apagar-enc') { var eid = t.closest('[data-e]').dataset.e; await sb().from('mi_mentoria_encontros').delete().eq('id', eid); M.enc = M.enc.filter(function (x) { return x.id !== eid; }); desenhar(true); }
  });
  document.addEventListener('change', async function (e) {
    var s = e.target.closest('[data-ens]'); if (!s) return;
    var eid = s.closest('[data-e]').dataset.e; var r = await sb().from('mi_mentoria_encontros').update({ status: s.value }).eq('id', eid);
    if (r.error) return tx('Não salvou 😕', '#ef4444');
    M.enc = M.enc.map(function (x) { return x.id === eid ? Object.assign(x, { status: s.value }) : x; }); desenhar(true);
  });

  // chamado pelo "Marcar aula" quando o aluno pede um horário: o pedido entra na lista de encontros dele
  async function registrar(inicio, tipo) {
    try {
      if (!M.ok || admin()) return;
      var a = meu(); if (!a) return; var r = await sb().from('mi_mentoria_encontros').insert({ mentoria_id: a.id, email: M.email, inicio: inicio, status: 'pedido', tipo: tipo || null }).select().single();
      if (r.data) { M.enc.push(r.data); desenhar(); }
    } catch (e) {}
  }

  // ───── menu: "Marcar aula" vira "Mentoria" pra quem tem mentoria (e pro admin)
  function montar() {
    var pg = $('pane-agendar'); if (!pg) return;
    if (!$('pane-mentoria')) { var p = document.createElement('div'); p.className = 'pane'; p.id = 'pane-mentoria'; pg.insertAdjacentElement('afterend', p); if (window.TITLES) TITLES.mentoria = 'Mentoria'; }
    var ok = tem();
    [].forEach.call(document.querySelectorAll('.nav-pill'), function (n) {
      var oc = n.getAttribute('onclick') || '';
      if (ok && /goTo\('agendar'/.test(oc)) { n.setAttribute('onclick', "goTo('mentoria',this)"); n.id = 'mi-nav-mentoria'; var sp = n.querySelectorAll('span'); if (sp[1]) sp[1].textContent = 'Mentoria'; n.title = 'Mentoria'; n.dataset.mtOn = '1'; }
      else if (!ok && n.dataset.mtOn) { n.setAttribute('onclick', "goTo('agendar',this)"); n.removeAttribute('id'); var s2 = n.querySelectorAll('span'); if (s2[1]) s2[1].textContent = 'Marcar aula'; delete n.dataset.mtOn; }
    });
  }

  // ───── ligação com a navegação
  var wrapped = false;
  function envolverGoTo() {
    if (wrapped || !window.goTo) return; wrapped = true;
    var g = window.goTo;
    window.goTo = function (page, el) {
      var r = g.apply(this, arguments);
      if (page === 'mentoria') { desenhar(); carregar().then(desenhar); }
      if (page === 'agendar' && window._mentVoltar) {
        window._mentVoltar = false;
        setTimeout(function () { var p = $('pane-agendar'); if (p && !p.querySelector('#mt-volta')) { var b = document.createElement('button'); b.id = 'mt-volta'; b.type = 'button'; b.className = 'mt-btn g s'; b.style.margin = '0 0 12px'; b.textContent = '← Mentoria'; b.onclick = function () { goTo('mentoria', $('mi-nav-mentoria')); }; p.insertBefore(b, p.firstChild); } }, 250);
      }
      return r;
    };
  }
  var ini = false;
  setInterval(function () {
    if (!S().pronto) return;
    envolverGoTo();
    if (!ini) { ini = true; carregar().then(desenhar); }
    montar();
  }, 600);
  setInterval(function () { if (ini && !document.hidden && (tem() || M.lives.length)) pingar(); }, 25000);
  document.addEventListener('visibilitychange', function () { if (ini && !document.hidden) pingar(); });
  window.EBG_MENTORIA = {
    registrar: registrar, recarregar: function () { return carregar().then(desenhar); },
    // usado pelo Modo professor (membros-modos.js)
    dados: function () { return { alunos: M.alunos, enc: M.enc, pres: M.pres, ok: M.ok }; },
    minhaSala: function () { abrirProf('?prof'); },
    // Ponte: o professor entra como professor (com o login dele), pra no Sair abrir o relatório da mentoria
    entrarProf: function (a) { if (!a || !a.sala) return tx('Essa mentoria ainda não tem sala.', '#ef4444'); abrirProf('?sala=' + encodeURIComponent(a.sala) + '&prof'); },
    liveSala: function (id) { var r = M.lives.filter(function (x) { return x.live_id === id && x.ativo !== false && x.k; })[0]; return r ? { on: on(r) } : null; },
    entrarLive: function (id) { var r = M.lives.filter(function (x) { return x.live_id === id; })[0]; if (!r || !r.k) return tx('A sala ainda está sendo preparada.', '#ef4444'); abrirSala(linkDe(r), r.nome); },
    decidir: decidir, avatar: avatar, dt: dt, fixos: fixos, encDe: encDe, feitos: feitos, on: on
  };
})();
