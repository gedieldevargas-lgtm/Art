/* Aba "Alunos" do painel do professor: lista, histórico, tempo de casa e conquistas. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var sem = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var sb = function () { return window._sb; };
  var D = { users: [], perfis: {}, conq: {}, sel: null, q: '', erro: '', filtro: 'todos', or: { o: 'todas', pg: 'todos' } };
  var OR = function () { return window.EBG_ORIGEM; };

  function css() {
    if ($('al-css')) return; var s = document.createElement('style'); s.id = 'al-css';
    s.textContent = '#adm-alunos .al-top{display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap}#adm-alunos .al-top input{flex:1;min-width:180px}' +
      '#adm-alunos .al-r{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:1px solid var(--border);background:var(--surface);color:var(--fg);border-radius:12px;padding:8px 10px;margin-bottom:6px;cursor:pointer;font:inherit}#adm-alunos .al-r:hover{border-color:var(--accent)}' +
      '#adm-alunos .al-a{width:38px;height:38px;border-radius:50%;background:var(--accent);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:none}#adm-alunos .al-a img{width:100%;height:100%;object-fit:cover}' +
      '#adm-alunos .al-n{min-width:0;flex:1}#adm-alunos .al-n b{display:block;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#adm-alunos .al-n small{color:var(--fg3);font-size:11.5px}' +
      '#adm-alunos .al-o{display:block;margin-top:4px}#adm-alunos .al-m{font-size:11.5px;color:var(--fg2);text-align:right;flex:none;line-height:1.4}' +
      '#adm-alunos .al-d{border:1px solid var(--border);background:var(--surface);border-radius:16px;padding:14px;margin-bottom:12px}' +
      '#adm-alunos .al-h{display:flex;gap:12px;align-items:center;margin-bottom:12px}#adm-alunos .al-h .al-a{width:56px;height:56px;font-size:22px}' +
      '#adm-alunos .al-st{display:grid;grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:6px;margin-bottom:12px}#adm-alunos .al-st div{background:var(--surface2);border-radius:10px;padding:8px;text-align:center}#adm-alunos .al-st b{display:block;font-size:17px}#adm-alunos .al-st span{font-size:11px;color:var(--fg3)}' +
      '#adm-alunos .al-cg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}' +
      '#adm-alunos .al-c{display:flex;align-items:center;gap:7px;border:1px solid var(--border);background:var(--surface2);color:var(--fg3);border-radius:10px;padding:7px 8px;font:inherit;font-size:12px;font-weight:700;cursor:pointer;text-align:left;opacity:.75}' +
      '#adm-alunos .al-c.on{opacity:1;color:var(--fg);border-color:#f5b301;background:rgba(245,179,1,.14)}#adm-alunos .al-c i{font-style:normal;font-size:18px}' +
      '#adm-alunos .al-fl{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}#adm-alunos .al-fl button{border:1px solid var(--border);background:var(--surface2);color:var(--fg2);border-radius:99px;padding:6px 12px;font:inherit;font-size:12px;font-weight:700;cursor:pointer}#adm-alunos .al-fl button.on{background:var(--accent);color:#fff;border-color:var(--accent)}' +
      '#adm-alunos h5{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--fg3);margin:12px 0 6px}' +
      '#adm-alunos .al-pl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;max-width:420px;margin-bottom:6px}' +
      '#adm-alunos .al-pt{display:flex;flex-direction:column;align-items:center;gap:4px;border:none;background:none;padding:0;color:var(--fg2);font:inherit;cursor:pointer;min-width:0}' +
      '#adm-alunos .al-pt img{width:100%;max-width:72px;aspect-ratio:1;border-radius:18px;display:block;filter:grayscale(.85);opacity:.45;transition:transform .15s,box-shadow .15s}' +
      '#adm-alunos .al-pt:hover img{transform:scale(1.06);box-shadow:0 8px 20px rgba(0,0,0,.25)}' +
      '#adm-alunos .al-pt.on img{filter:none;opacity:1;box-shadow:0 6px 16px rgba(0,0,0,.22)}' +
      '#adm-alunos .al-pt b{font-size:12px;line-height:1.1;text-align:center}#adm-alunos .al-pt.on b{color:var(--fg)}' +
      '#adm-alunos .al-pt small{font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;min-height:12px;color:var(--green,#22c55e)}#adm-alunos .al-pt small.pg{color:#d4a017}' +
      '#adm-alunos .al-pt[disabled]{cursor:wait}';
    document.head.appendChild(s);
  }
  function tempo(d) {
    var ini = new Date(d); if (isNaN(ini)) return '—'; var dias = Math.floor((Date.now() - ini) / 86400000);
    if (dias < 31) return dias + ' d'; var m = Math.floor(dias / 30.44); if (m < 12) return m + ' m'; var a = Math.floor(m / 12), r = m % 12; return a + 'a' + (r ? ' ' + r + 'm' : '');
  }
  var desdeDe = function (u) { var p = D.perfis[u.id]; return (p && p.aluno_desde) || u.created_at; };
  var nomeDe = function (u) { var m = u.user_metadata || {}; return m.full_name || m.name || (u.email || '').split('@')[0]; };
  var fotoDe = function (u) { var p = D.perfis[u.id]; return p && p.status !== 'rejeitada' && p.foto || ''; };
  function ultima(u) {
    var m = (u.user_metadata || {}).mi || {}, c = [u.last_sign_in_at, m.ultima, (m.dias || []).slice(-1)[0]].filter(Boolean).map(function (x) { return new Date(x).getTime(); }).filter(function (x) { return !isNaN(x); });
    return c.length ? Math.max.apply(null, c) : 0;
  }
  function semEntrar(u) { var t = ultima(u); return t ? Math.floor((Date.now() - t) / 86400000) : 9999; }
  function estado(u) { var d = semEntrar(u); return d < 7 ? 'ativo' : d < 30 ? 'parado' : 'inativo'; }
  var COR = { ativo: '#22c55e', parado: '#f59e0b', inativo: '#ef4444' };
  function zapNum(u) {
    var p = D.perfis[u.id] || {}, m = u.user_metadata || {}, n = String(p.whatsapp || u.phone || m.whatsapp || m.phone || m.telefone || '').replace(/\D/g, '');
    if (n && n.length <= 11) n = '55' + n; return n;
  }
  function zapLink(u) {
    var n = zapNum(u); if (!n) return ''; var nm = nomeDe(u).split(' ')[0];
    var msg = 'Oi, ' + nm + '! Aqui é o Gediel. Faz uns dias que não te vejo por aqui na plataforma. Está tudo bem? Posso te ajudar em alguma coisa?';
    return 'https://web.whatsapp.com/send?phone=' + n + '&text=' + encodeURIComponent(msg);
  }
  function ava(u) { var f = fotoDe(u); return '<span class="al-a">' + (f ? '<img src="' + esc(f) + '" alt="">' : esc(nomeDe(u).charAt(0).toUpperCase())) + '</span>'; }
  function streakDe(dias) { var set = {}; (dias || []).forEach(function (d) { set[d] = 1; }); var d = new Date(), n = 0, f = function (x) { return x.toISOString().slice(0, 10); }; if (!set[f(d)]) d.setDate(d.getDate() - 1); while (set[f(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }

  /* ───── Plano do aluno: o Gediel libera Grátis / Mission / Inteligente / Gênio na mão.
     Usa a mesma regra da área de membros (membros-acesso.js): uma linha em "compras" com pedido "manual-…"
     (não vence sozinha). Compra paga (Kiwify) não é mexida aqui. */
  var P = {};      // user_id -> { rows, meta, erro }
  var PL = [
    { k: 'gratis', nome: 'Grátis', ic: 'indicar.webp?v=2' },
    { k: 'eom', nome: 'Mission', ic: 'eom.webp?v=2' },
    { k: 'inteligente', nome: 'Inteligente', ic: 'prisma.webp?v=2' },
    { k: 'genio', nome: 'Gênio', ic: 'planos.svg' }
  ];
  var nomePl = function (k) { return PL.filter(function (x) { return x.k === k; })[0].nome; };
  var manual = function (c) { return /^manual-/i.test(String(c.pedido || '')); };
  function cfgA() { var s = window.EBG_ACESSO && EBG_ACESSO.estado; return (s && s.cfg) || {}; }
  function trechos(k) {
    var c = cfgA();
    if (k === 'genio') return (c.planos && c.planos.tudo) || ['Plano Gênio', 'Plano Instituição'];
    if (k === 'inteligente') return (c.programa || []).concat(['Plano Inteligente']);
    if (k === 'eom') return (c.eom && c.eom.length) ? c.eom : ['English on Mission'];
    return [];
  }
  function casa(prod, k) {
    var p = String(prod || '').toLowerCase();
    if (k === 'inteligente' && casa(prod, 'genio')) return false;
    return trechos(k).some(function (t) { t = String(t || '').trim().toLowerCase(); return t && p.indexOf(t) >= 0; });
  }
  // "Plano Inteligente" + o trecho do Programa da config, se ele não estiver contido (o banco checa a config)
  function prodInteligente() {
    var pr = (cfgA().programa || []).map(function (t) { return String(t || '').trim(); }).filter(Boolean);
    return !pr.length || pr.some(function (t) { return 'plano inteligente'.indexOf(t.toLowerCase()) >= 0; }) ? 'Plano Inteligente' : 'Plano Inteligente · ' + pr[0];
  }
  async function planoCarregar(u) {
    var em = String(u.email || '').toLowerCase();
    var r = await sb().from('compras').select('pedido,produto,email,created_at').ilike('email', em);
    var rows = (r.data || []).filter(function (c) { return String(c.email || '').toLowerCase() === em; });
    P[u.id] = dadosDe(u, rows); P[u.id].erro = r.error ? r.error.message : '';
  }
  function dadosDe(u, rows) {
    var md = u.user_metadata || {}, mp = md.produto || '';
    if (md.pedido && !rows.some(function (c) { return String(c.pedido) === String(md.pedido); })) mp = '';   // cancelou: o cadastro não libera mais
    return { rows: rows, meta: mp, erro: '' };
  }
  // como está o acesso agora: { eom:{pago,liberado}, inteligente:{…}, genio:{…} }
  function planoEstado(uid) { return estadoDe(P[uid]); }
  function estadoDe(d) {
    d = d || { rows: [], meta: '' }; var V = cfgA().validade || {}, meses = V.programaMeses || 6, st = {};
    ['eom', 'inteligente', 'genio'].forEach(function (k) {
      var pago = d.rows.some(function (c) {
        if (manual(c) || !casa(c.produto, k)) return false;
        if (k === 'eom' || !c.created_at) return true;
        var fim = new Date(c.created_at); fim.setMonth(fim.getMonth() + meses); return Date.now() <= fim.getTime();
      }) || casa(d.meta, k);
      st[k] = { pago: pago, liberado: d.rows.some(function (c) { return manual(c) && casa(c.produto, k); }) };
    });
    return st;
  }
  // plano do aluno pros blocos da lista: o mais alto que ele tem (pago ou liberado)
  function resumo(st) {
    var tem = function (k) { return st[k].pago || st[k].liberado; };
    return { k: tem('genio') ? 'genio' : tem('inteligente') ? 'inteligente' : tem('eom') ? 'eom' : 'gratis',
      pago: ['eom', 'inteligente', 'genio'].some(function (k) { return st[k].pago; }),
      lib: ['eom', 'inteligente', 'genio'].some(function (k) { return st[k].liberado; }) };
  }
  window.EBG_ALUNOS = { plano: function (u, rows) { return resumo(estadoDe(dadosDe(u, rows || []))); } };
  function itemDe(u) { var d = P[u.id] || dadosDe(u, []); return { u: u, o: OR() ? OR().de(u, d.rows) : { k: 'desconhecida', nome: '', cor: '' }, p: resumo(estadoDe(d)) }; }
  function planoHtml(u) {
    var d = P[u.id];
    if (!d) { if (!P['_' + u.id]) { P['_' + u.id] = 1; planoCarregar(u).then(desenhar, function () { delete P['_' + u.id]; }); } return '<div class="al-pl" style="display:block;color:var(--fg3);font-size:12px">Carregando…</div>'; }
    var st = planoEstado(u.id), algum = ['eom', 'inteligente', 'genio'].some(function (k) { return st[k].pago || st[k].liberado; });
    return (d.erro ? '<div style="color:#ef4444;font-size:12px;margin-bottom:6px">' + esc(d.erro) + '</div>' : '') +
      '<div class="al-pl">' + PL.map(function (p) {
        var s = st[p.k] || {}, gen = st.genio.pago || st.genio.liberado, inc = p.k !== 'genio' && p.k !== 'gratis' && gen && !s.pago && !s.liberado;
        var on = p.k === 'gratis' ? !algum : (s.pago || s.liberado || inc);
        var tag = p.k === 'gratis' ? '' : s.pago ? '<small class="pg">pago</small>' : s.liberado ? '<small>liberado</small>' : inc ? '<small style="color:var(--fg3)">no Gênio</small>' : '<small></small>';
        return '<button type="button" class="al-pt' + (on ? ' on' : '') + '" data-al-pl="' + p.k + '" data-u="' + u.id + '" title="' + esc(p.nome) + '"><img src="img/icons/' + p.ic + '" alt="" draggable="false"><b>' + esc(p.nome) + '</b>' + (tag || '<small></small>') + '</button>';
      }).join('') + '</div>';
  }
  async function mudarPlano(uid, k) {
    var u = D.users.filter(function (x) { return x.id === uid; })[0], d = P[uid]; if (!u || !d) return;
    var em = String(u.email || '').toLowerCase(), nm = nomeDe(u).split(' ')[0], st = planoEstado(uid);
    var man = d.rows.filter(manual), del = [], ins = null, txt = '', ok = '';
    var dos = function (l) { return man.filter(function (c) { return l.some(function (x) { return casa(c.produto, x); }); }); };
    if (k === 'gratis') {
      del = dos(['eom', 'inteligente', 'genio']);
      var pagos = ['eom', 'inteligente', 'genio'].filter(function (x) { return st[x].pago; }).map(nomePl);
      if (!del.length) { if (window.toast) toast(pagos.length ? nm + ' tem ' + pagos.join(' + ') + ' pago. Isso não muda por aqui.' : nm + ' já está no Grátis.', '#f59e0b'); return; }
      txt = 'Tirar o que você liberou e deixar ' + nm + ' no Grátis?' + (pagos.length ? '\n(' + pagos.join(' + ') + ' pago continua.)' : '');
      ok = nm + ' voltou pro Grátis' + (pagos.length ? ' (o pago continua)' : '');
    } else if (k === 'eom') {
      del = dos(['eom']);
      if (del.length) { txt = 'Tirar o Mission de ' + nm + '?'; ok = 'Mission tirado de ' + nm; }
      else if (st.eom.pago) { if (window.toast) toast(nm + ' já tem o Mission pago.', '#f59e0b'); return; }
      else { ins = trechos('eom')[0]; txt = 'Liberar o Mission pra ' + nm + '?'; ok = 'Mission liberado pra ' + nm; }
    } else {
      del = dos([k]);
      if (del.length) { txt = 'Tirar o ' + nomePl(k) + ' de ' + nm + '?'; ok = nomePl(k) + ' tirado de ' + nm; }
      else if (st[k].pago) { if (window.toast) toast(nm + ' já tem o ' + nomePl(k) + ' pago.', '#f59e0b'); return; }
      else { del = dos(['inteligente', 'genio']); ins = k === 'genio' ? 'Plano Gênio' : prodInteligente(); var de = del.length ? (k === 'genio' ? 'Inteligente' : 'Gênio') : ''; txt = de ? 'Trocar o ' + de + ' de ' + nm + ' pelo ' + nomePl(k) + '?' : 'Liberar o ' + nomePl(k) + ' pra ' + nm + '?'; ok = nomePl(k) + ' liberado pra ' + nm; }
    }
    if (!confirm(txt)) return;
    var bts = document.querySelectorAll('#adm-alunos .al-pt'); [].forEach.call(bts, function (b) { b.disabled = true; });
    var erro = '';
    if (del.length) { var r1 = await sb().from('compras').delete().in('pedido', del.map(function (c) { return c.pedido; })); if (r1.error) erro = r1.error.message; }
    if (!erro && ins) { var r2 = await sb().from('compras').insert({ pedido: 'manual-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), email: em, produto: ins }); if (r2.error) erro = r2.error.message; }
    await planoCarregar(u); desenhar();
    if (window.toast) toast(erro ? 'Não deu certo: ' + erro : '✅ ' + ok + '. Vale quando abrir o app de novo.', erro ? '#ef4444' : '#10b981');
  }

  async function carregar() {
    var el = $('adm-alunos-c'); if (!el) return; el.innerHTML = '<div class="admin-loading">Carregando alunos…</div>';
    P = {};
    try {
      var us = [];
      for (var pg = 1; pg <= 6; pg++) { var r = await admFetch('/auth/v1/admin/users?page=' + pg + '&per_page=100'); var j = await r.json(); var l = j.users || []; us = us.concat(l); if (l.length < 100) break; }
      D.users = us.sort(function (a, b) { return new Date(a.created_at) - new Date(b.created_at); });
      var cp = await sb().from('compras').select('pedido,produto,email,created_at'), porEmail = {};
      (cp.data || []).forEach(function (c) { var k = String(c.email || '').toLowerCase(); (porEmail[k] = porEmail[k] || []).push(c); });
      if (!cp.error) us.forEach(function (u) { P[u.id] = dadosDe(u, porEmail[String(u.email || '').toLowerCase()] || []); });
      var pr = await sb().from('mi_perfis').select('*'); D.perfis = {}; (pr.data || []).forEach(function (p) { D.perfis[p.user_id] = p; });
      var cq = await sb().from('mi_conquistas').select('*'); D.conq = {}; D.erro = cq.error ? 'Rode o SQL RODAR-4-CONQUISTAS no Supabase para ativar as conquistas.' : ''; (cq.data || []).forEach(function (c) { (D.conq[c.user_id] = D.conq[c.user_id] || {})[c.badge] = c; });
    } catch (e) { D.erro = 'Não consegui carregar os alunos: ' + (e.message || e); }
    desenhar();
  }
  function desenhar() {
    var el = $('adm-alunos-c'); if (!el) return; var q = sem(D.q);
    var cont = { todos: D.users.length, ativo: 0, parado: 0, inativo: 0 }; D.users.forEach(function (u) { cont[estado(u)]++; });
    var todos = D.users.map(itemDe);
    var its = todos.filter(function (it) { var u = it.u; return (D.filtro === 'todos' || estado(u) === D.filtro) && (!q || sem(nomeDe(u) + ' ' + u.email).indexOf(q) >= 0) && (!OR() || OR().passa(it, D.or)); });
    if (D.filtro !== 'todos') its.sort(function (a, b) { return semEntrar(b.u) - semEntrar(a.u); });
    var linha = function (it) {
      var u = it.u, m = (u.user_metadata || {}).mi || {}, nc = Object.keys(D.conq[u.id] || {}).length;
      return '<button type="button" class="al-r" data-al="' + u.id + '">' + ava(u) + '<span class="al-n"><b>' + esc(nomeDe(u)) + '</b><small>' + esc(u.email) + '</small>' + (OR() ? '<span class="al-o">' + OR().chip(it.o) + '</span>' : '') + '</span><span class="al-m">🎓 ' + tempo(desdeDe(u)) + (m.nivel ? ' · ' + esc(m.nivel) : '') + '<br>' + (nc ? '🏅 ' + nc : '') + (u.last_sign_in_at ? ' · visto ' + tempo(u.last_sign_in_at) : '') + '</span></button>';
    };
    var fl = '<div class="al-fl">' + [['todos', 'Todos'], ['ativo', '🟢 Ativos (7d)'], ['parado', '🟠 Parados (7–30d)'], ['inativo', '🔴 Inativos (30d+)']].map(function (f) { return '<button type="button" class="' + (D.filtro === f[0] ? 'on' : '') + '" data-al-f="' + f[0] + '">' + f[1] + ' · ' + cont[f[0]] + '</button>'; }).join('') + '</div>';
    var det = D.sel ? detalhe(D.users.filter(function (u) { return u.id === D.sel; })[0]) : '';
    el.innerHTML = fl + (OR() ? OR().barras(todos, D.or, 'al') : '') + (D.erro ? '<div class="admin-loading" style="color:#ef4444">' + esc(D.erro) + '</div>' : '') + det +
      (!its.length ? '<div class="admin-loading">Nenhum aluno com esse filtro.</div>' :
        OR() ? OR().grupos(its).map(function (g) { return OR().cab(g) + g.items.map(linha).join(''); }).join('') : its.map(linha).join(''));
    var inp = $('al-q'); if (inp && document.activeElement !== inp) inp.value = D.q;
  }
  function detalhe(u) {
    if (!u) return ''; var m = (u.user_metadata || {}).mi || {}, p = D.perfis[u.id] || {}, mine = D.conq[u.id] || {};
    var desde = (p.aluno_desde || '').slice(0, 10), sug = EBG_CONQ.porTempo(desdeDe(u)).filter(function (b) { return !mine[b]; });
    var grupos = {}; EBG_CONQ.CAT.forEach(function (c) { (grupos[c.grupo] = grupos[c.grupo] || []).push(c); });
    return '<div class="al-d"><div class="al-h">' + ava(u) + '<div style="min-width:0;flex:1"><b style="font-size:16px">' + esc(nomeDe(u)) + '</b><div style="font-size:12px;color:var(--fg3)">' + esc(u.email) + (p.plano ? ' · ' + esc(p.plano) : '') + '</div></div><button type="button" class="admin-btn admin-btn-ghost admin-btn-sm" data-al="">✕ Fechar</button></div>' +
      '<div class="al-st"><div><b>' + tempo(desdeDe(u)) + '</b><span>De casa</span></div><div><b>' + ((m.dias || []).length) + '</b><span>Dias ativos</span></div><div><b>' + streakDe(m.dias) + '</b><span>Ofensiva</span></div><div><b>' + ((m.vistas || []).length) + '</b><span>Aulas vistas</span></div><div><b>' + esc(m.nivel || '—') + '</b><span>Nível</span></div><div><b>' + Object.keys(mine).length + '</b><span>Conquistas</span></div></div>' +
      '<div style="font-size:12px;color:var(--fg3);margin-bottom:8px">Cadastro: ' + new Date(u.created_at).toLocaleDateString('pt-BR') + ' · Último acesso: ' + (u.last_sign_in_at ? new Date(u.last_sign_in_at).toLocaleDateString('pt-BR') : '—') + '</div>' +
      '<h5>Acesso</h5><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:6px">' + (u.email_confirmed_at ? '<span style="color:var(--green);font-weight:700;font-size:13px">✅ E-mail confirmado</span>' : '<span style="color:var(--red);font-weight:800;font-size:13px">⚠️ E-mail NÃO confirmado (por isso não vê as aulas)</span><button type="button" class="admin-btn admin-btn-primary admin-btn-sm" data-al-conf="' + u.id + '">✅ Confirmar agora</button>') + '</div>' +
      '<h5>Plano</h5>' + planoHtml(u) +
      (OR() ? '<h5>Origem</h5>' + OR().seletor(u, (P[u.id] || {}).rows || [], 'al') : '') +
      '<h5>Contato</h5><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input type="tel" class="admin-inp" id="al-zap" placeholder="WhatsApp com DDD" value="' + esc((p.whatsapp || '')) + '" style="max-width:190px"><button type="button" class="admin-btn admin-btn-ghost admin-btn-sm" data-al-zapsave="' + u.id + '">Salvar número</button>' + (zapLink(u) ? '<a class="admin-btn admin-btn-primary admin-btn-sm" style="text-decoration:none" target="_blank" rel="noopener" href="' + zapLink(u) + '">📲 Mandar mensagem' + (semEntrar(u) >= 7 && semEntrar(u) < 3000 ? ' (' + semEntrar(u) + ' dias sem entrar)' : '') + '</a>' : '<span style="font-size:12px;color:var(--fg3)">Salve o número pra liberar o botão</span>') + '</div>' +
      '<h5>Aluno desde (data real de entrada)</h5><div style="display:flex;gap:8px;flex-wrap:wrap"><input type="date" class="admin-inp" id="al-desde" value="' + desde + '" style="max-width:180px"><button type="button" class="admin-btn admin-btn-primary admin-btn-sm" data-al-save="' + u.id + '">Salvar data</button>' + (desde ? '<button type="button" class="admin-btn admin-btn-ghost admin-btn-sm" data-al-clear="' + u.id + '">Voltar ao automático</button>' : '') + '</div>' +
      '<h5>Conquistas e selos (toque pra conceder ou tirar)</h5>' + (sug.length ? '<button type="button" class="admin-btn admin-btn-primary admin-btn-sm" data-al-sug="' + u.id + '" style="margin-bottom:8px">✨ Conceder ' + sug.length + ' selo(s) de tempo de casa</button>' : '') +
      Object.keys(grupos).map(function (g) { return '<div style="font-size:11.5px;font-weight:800;color:var(--fg2);margin:8px 0 4px">' + g + '</div><div class="al-cg">' + grupos[g].map(function (c) { return '<button type="button" class="al-c' + (mine[c.id] ? ' on' : '') + '" data-al-b="' + c.id + '" data-u="' + u.id + '"><i>' + c.ic + '</i>' + esc(c.nome) + '</button>'; }).join('') + '</div>'; }).join('') + '</div>';
  }
  async function alternar(uid, b) {
    var tem = D.conq[uid] && D.conq[uid][b];
    if (tem) { var r = await sb().from('mi_conquistas').delete().eq('user_id', uid).eq('badge', b); if (!r.error) delete D.conq[uid][b]; else D.erro = r.error.message; }
    else { var row = { user_id: uid, badge: b, concedido_em: new Date().toISOString().slice(0, 10) }; var r2 = await sb().from('mi_conquistas').insert(row).select().single(); if (!r2.error) (D.conq[uid] = D.conq[uid] || {})[b] = r2.data; else D.erro = r2.error.message; }
    desenhar();
  }
  async function salvarDesde(uid, v) {
    var r = await sb().from('mi_perfis').upsert({ user_id: uid, aluno_desde: v || null }, { onConflict: 'user_id' });
    if (r.error) { D.erro = /aluno_desde/.test(r.error.message) ? 'Rode o SQL aluno-desde (RODAR-1) no Supabase.' : r.error.message; } else { (D.perfis[uid] = D.perfis[uid] || { user_id: uid }).aluno_desde = v || null; D.erro = ''; if (window.toast) toast('Data salva ✅', '#10b981'); }
    desenhar();
  }
  async function confirmar(uid) {
    try {
      var r = await admFetch('/auth/v1/admin/users/' + uid, { method: 'PUT', body: JSON.stringify({ email_confirm: true }) });
      if (!r.ok) throw new Error('erro ' + r.status);
      var u = D.users.filter(function (x) { return x.id === uid; })[0]; if (u) u.email_confirmed_at = new Date().toISOString();
      if (window.toast) toast('✅ E-mail confirmado. Peça pra entrar de novo.', '#22c55e'); desenhar();
    } catch (e) { if (window.toast) toast('Não consegui confirmar: ' + (e.message || e), '#ef4444'); }
  }
  async function salvarZap(uid, v) {
    var n = String(v || '').replace(/\D/g, '');
    var r = await sb().from('mi_perfis').upsert({ user_id: uid, whatsapp: n || null }, { onConflict: 'user_id' });
    if (r.error) D.erro = /whatsapp/.test(r.error.message) ? 'Rode o SQL RODAR-5-WHATSAPP no Supabase.' : r.error.message; else { (D.perfis[uid] = D.perfis[uid] || { user_id: uid }).whatsapp = n || null; D.erro = ''; if (window.toast) toast('Número salvo ✅', '#10b981'); }
    desenhar();
  }
  async function mudarOrigem(v) {
    var p = String(v).split('|'); if (p[0] !== 'al') return;
    var u = D.users.filter(function (x) { return x.id === p[1]; })[0]; if (!u) return;
    try {
      var nu = await OR().salvar(u.id, p[2] || null);
      u.user_metadata = (nu && nu.user_metadata) || Object.assign({}, u.user_metadata, { origem_manual: p[2] || undefined });
      if (!p[2]) delete u.user_metadata.origem_manual;
      if (window.toast) toast(p[2] ? 'Origem salva' : 'Origem no automático', '#10b981');
    } catch (e) { if (window.toast) toast('Não salvou: ' + (e.message || e), '#ef4444'); }
    desenhar();
  }
  function montar() {
    var tabs = document.querySelector('.admin-tabs'); if (!tabs || $('adm-alunos')) return; css();
    var t = document.createElement('button'); t.className = 'admin-tab'; t.textContent = '🎓 Alunos'; t.setAttribute('onclick', "adminTab('alunos',this)"); t.addEventListener('click', carregar); tabs.appendChild(t);
    var p = document.createElement('div'); p.className = 'admin-panel'; p.id = 'adm-alunos';
    p.innerHTML = '<div class="al-top"><input class="admin-inp" id="al-q" placeholder="Buscar aluno por nome ou e-mail…"><button type="button" class="admin-btn admin-btn-ghost admin-btn-sm" id="al-rec">↻ Atualizar</button></div><div id="adm-alunos-c"></div>';
    var ref = $('adm-modulos'); if (ref && ref.parentNode) ref.parentNode.appendChild(p); else document.getElementById('pane-admin').appendChild(p);
    p.addEventListener('input', function (e) { if (e.target.id === 'al-q') { D.q = e.target.value; desenhar(); } });
    p.addEventListener('click', function (e) {
      if (e.target.id === 'al-rec') return carregar();
      var oc = OR() && OR().clique(e, 'al'); if (oc) { D.or[oc.tipo] = oc.v; return desenhar(); }
      var os = e.target.closest('[data-or-set]'); if (os) return mudarOrigem(os.getAttribute('data-or-set'));
      var ff = e.target.closest('[data-al-f]'); if (ff) { D.filtro = ff.dataset.alF; D.sel = null; return desenhar(); }
      var cf = e.target.closest('[data-al-conf]'); if (cf) return confirmar(cf.dataset.alConf);
      var zs = e.target.closest('[data-al-zapsave]'); if (zs) return salvarZap(zs.dataset.alZapsave, $('al-zap').value);
      var s = e.target.closest('[data-al-save]'); if (s) return salvarDesde(s.dataset.alSave, $('al-desde').value);
      var cl = e.target.closest('[data-al-clear]'); if (cl) return salvarDesde(cl.dataset.alClear, null);
      var sg = e.target.closest('[data-al-sug]'); if (sg) { var u = D.users.filter(function (x) { return x.id === sg.dataset.alSug; })[0]; EBG_CONQ.porTempo(desdeDe(u)).reduce(function (pr, b) { return pr.then(function () { return (D.conq[u.id] && D.conq[u.id][b]) ? null : alternar(u.id, b); }); }, Promise.resolve()); return; }
      var b = e.target.closest('[data-al-b]'); if (b) return alternar(b.dataset.u, b.dataset.alB);
      var pl = e.target.closest('[data-al-pl]'); if (pl) return mudarPlano(pl.dataset.u, pl.dataset.alPl);
      var r = e.target.closest('[data-al]'); if (r) { D.sel = r.dataset.al || null; desenhar(); if (D.sel) $('adm-alunos-c').scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    });
  }
  var t0 = setInterval(function () { if (window.admFetch && document.querySelector('.admin-tabs')) { montar(); if ($('adm-alunos')) clearInterval(t0); } }, 800);
})();
