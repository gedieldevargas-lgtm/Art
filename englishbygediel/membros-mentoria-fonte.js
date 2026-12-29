/* PAINEL DE MENTORIAS — fonte de dados de verdade pro painel (membros-mentoria-dash.js).
   Lê do Supabase com a sessão do admin: mi_mentorias/encontros (via EBG_MENTORIA), resumos do Meet (mi_mentoria_relatorios),
   relatórios gerados, recados, documentos, compras e o uso da plataforma (mi_estado, mi_estado_hist, mi_quiz_results, mi_vocab,
   mi_lesson_comments, mi_conquistas). Os e-mails dos alunos viram user_id pela lista de alunos (função membros-admin).
   SQL: supabase/RODAR-19-MENTORIA-RELATORIOS.sql. Sem ele rodado, o painel abre e mostra as listas vazias. */
(function () {
  var sb = function () { return window._sb; };
  var M = function () { return window.EBG_MENTORIA; };
  var tx = function (m, c) { if (window.toast) toast(m, c); };
  var SALA = 'https://gedielcentral.netlify.app/sala.html';
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var ymd = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var low = function (x) { return String(x || '').trim().toLowerCase(); };
  async function q(p) { try { var r = await p; return r && !r.error ? (r.data || []) : []; } catch (e) { return []; } }

  // e-mail → conta (id, criação, último acesso, foto), pela mesma lista da aba Alunos
  var USERS = null;
  async function usuarios() {
    if (USERS) return USERS;
    try {
      var ses = (await sb().auth.getSession()).data.session;
      var r = await fetch('/.netlify/functions/membros-admin', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (ses ? ses.access_token : '') }, body: JSON.stringify({ path: '/auth/v1/admin/users?page=1&per_page=1000', method: 'GET' }) });
      var d = await r.json(); USERS = {};
      (d.users || []).forEach(function (u) { if (u.email) USERS[low(u.email)] = u; });
    } catch (e) { USERS = {}; }
    return USERS;
  }
  async function contaDe(a) { var U = await usuarios(); var e = (a.emails || []).map(low).filter(function (x) { return U[x]; })[0]; return e ? U[e] : null; }

  var LICOES = null;   // id da aula → título e módulo
  async function licoes() {
    if (LICOES) return LICOES; LICOES = {};
    var mods = await q(sb().from('mi_modules').select('id,title')), mt = {}; mods.forEach(function (m) { mt[m.id] = m.title; });
    (await q(sb().from('mi_lessons').select('id,title,module_id'))).forEach(function (l) { LICOES[l.id] = { title: l.title, modulo: mt[l.module_id] || '' }; });
    return LICOES;
  }

  // junta o resumo do Meet com o encontro do mesmo dia (nota de conversação dada ao concluir)
  function juntarNotas(rels, encs) {
    rels.forEach(function (r) {
      var d = ymd(new Date(r.data)), e = encs.filter(function (x) { return (r.evento_id && x.evento_id === r.evento_id) || ymd(new Date(x.inicio)) === d; }).filter(function (x) { return x.nota_conv != null; })[0];
      if (e) { r.nota_conv = e.nota_conv; r.comentario_conv = e.comentario_conv; }
      if (r.duracao_min) r.dur = r.duracao_min;
    });
    return rels;
  }

  window.EBG_MDASH_FONTE = {
    dados: function () { var D = M() ? M().dados() : { alunos: [], enc: [], pres: {}, ok: false }; return { alunos: (D.alunos || []).filter(function (a) { return a.ativo !== false; }).concat((D.alunos || []).filter(function (a) { return a.ativo === false; })), enc: D.enc || [], ok: D.ok }; },
    fixos: function (a, n) { return M() ? M().fixos(a, n) : []; },
    on: function (a) { return M() ? M().on(a) : false; },
    minhaSala: function () { if (M()) M().minhaSala(); },
    gerenciar: function () { /* fechar o painel já mostra a lista antiga da aba Mentorias (Editar, Pausar, Apagar) */ },
    // Ponte: o professor entra como professor (antes abria o link do aluno e o Sair não gerava o relatório)
    entrar: function (a) { if (M() && M().entrarProf) return M().entrarProf(a); if (!a.k) return tx('A sala desse aluno ainda não tem link.', '#ef4444'); window.open(SALA + '?sala=' + encodeURIComponent(a.sala) + '&k=' + encodeURIComponent(a.k), '_blank', 'noopener'); },
    link: function (a) {
      if (!a.k) return tx('A sala desse aluno ainda não tem link.', '#ef4444');
      var l = SALA + '?sala=' + encodeURIComponent(a.sala) + '&k=' + encodeURIComponent(a.k);
      (navigator.clipboard ? navigator.clipboard.writeText(l) : Promise.reject()).then(function () { tx('Link da sala de ' + a.nome + ' copiado', '#10b981'); }, function () { window.prompt('Copie o link:', l); });
    },
    async ficha(a) {
      var u = await contaDe(a), em = (a.emails || []).map(low);
      var r = await Promise.all([
        q(sb().from('mi_mentoria_relatorios').select('*').eq('mentoria_id', a.id).order('data', { ascending: false })),
        q(sb().from('mi_mentoria_rel_gerados').select('*').eq('mentoria_id', a.id).order('created_at', { ascending: false })),
        q(sb().from('mi_mentoria_recados').select('*').eq('mentoria_id', a.id).order('created_at', { ascending: false })),
        q(sb().from('mi_mentoria_docs').select('*').eq('mentoria_id', a.id).order('created_at', { ascending: false })),
        em.length ? q(sb().from('compras').select('produto,pedido,created_at,email').in('email', em)) : [],
        u ? q(sb().from('mi_estado').select('dados').eq('user_id', u.id)) : [],
        q(sb().from('mi_mentorias').select('pasta_drive').eq('id', a.id)),
        q(sb().from('mi_mentoria_encontros').select('*').eq('mentoria_id', a.id))
      ]);
      var est = (r[5][0] || {}).dados || {}, md = (u && u.user_metadata) || {}, encs = r[7];
      return {
        relatorios: juntarNotas(r[0], encs), gerados: r[1], recados: r[2], docs: r[3], compras: r[4],
        usuario: u ? { created_at: u.created_at, last_sign_in_at: u.last_sign_in_at } : {}, estado: est,
        foto: a.foto || md.avatar_url || md.picture || md.foto || (md.mi && md.mi.foto) || '',
        intel: '', intelK: '', feitos: encs.filter(function (e) { return e.status === 'feito'; }).length,
        pasta: (r[6][0] || {}).pasta_drive || '', _uid: u ? u.id : null
      };
    },
    async plataforma(a, de, ate) {
      var u = await contaDe(a), vazio = { dias: [], prog: {}, aulasDia: [], aulas: [], quiz: [], vocab: { vistas: 0, dominadas: 0, lista: [] }, comentarios: 0, jogos: 0, conquistas: [], nivel: '' };
      if (!u) return vazio;
      var antes = (function () { var d = new Date(de + 'T12:00:00'); d.setDate(d.getDate() - 1); return ymd(d); })();
      var r = await Promise.all([
        q(sb().from('mi_estado').select('dados').eq('user_id', u.id)),
        q(sb().from('mi_estado_hist').select('dia,dados').eq('user_id', u.id).lte('dia', antes).order('dia', { ascending: false }).limit(1)),
        q(sb().from('mi_quiz_results').select('lesson_id,score,total,created_at').eq('user_id', u.id).gte('created_at', de + 'T00:00:00').lte('created_at', ate + 'T23:59:59')),
        q(sb().from('mi_vocab').select('dados').eq('user_id', u.id)),
        q(sb().from('mi_lesson_comments').select('id').eq('user_id', u.id).gte('created_at', de + 'T00:00:00').lte('created_at', ate + 'T23:59:59')),
        q(sb().from('mi_conquistas').select('badge,concedido_em').eq('user_id', u.id).gte('concedido_em', de).lte('concedido_em', ate)),
        licoes()
      ]);
      var est = (r[0][0] || {}).dados || {}, ant = (r[1][0] || {}).dados || {}, L = r[6];
      var dias = (est.dias || []).filter(function (d) { return d >= de && d <= ate; }), prog = {};
      Object.keys(est.prog || {}).forEach(function (d) { if (d >= de && d <= ate) prog[d] = est.prog[d]; });
      // aulas vistas no período = as que estão hoje e não estavam no dia antes do período
      var ja = {}; (ant.vistas || []).forEach(function (id) { ja[id] = 1; });
      var qz = {}; r[2].forEach(function (x) { qz[x.lesson_id] = x; });
      var novas = (est.vistas || []).filter(function (id) { return !ja[id] && L[id]; });
      if (!r[1].length) novas = Object.keys(qz).filter(function (id) { return L[id]; });   // sem cópia antiga: conta pelas aulas com quiz no período
      Object.keys(qz).forEach(function (id) { if (novas.indexOf(id) < 0 && L[id]) novas.push(id); });
      var aulas = novas.map(function (id) { var x = qz[id]; return { title: L[id].title, modulo: L[id].modulo, quiz: x ? Math.round(100 * x.score / x.total) : null }; });
      var aulasDia = novas.map(function (id) { return { d: qz[id] ? String(qz[id].created_at).slice(0, 10) : null }; }).filter(function (x) { return x.d; });
      var voc = (r[3][0] || {}).dados || {}, pal = Object.keys(voc), mud = pal.filter(function (w) { var m = String((voc[w] || [])[2] || ''); return m.slice(0, 10) >= de && m.slice(0, 10) <= ate; });
      return {
        dias: dias, prog: prog, aulasDia: aulasDia, aulas: aulas, quiz: r[2].map(function (x) { return { score: x.score, total: x.total }; }),
        vocab: { vistas: mud.length || pal.length, dominadas: (mud.length ? mud : pal).filter(function (w) { return +((voc[w] || [])[0]) >= 4; }).length, lista: (mud.length ? mud : pal).slice(0, 40) },
        comentarios: r[4].length, jogos: 0, conquistas: r[5].map(function (x) { return x.badge; }), nivel: est.nivel || ''
      };
    },
    async salvarGerado(a, g) {
      var r = await sb().from('mi_mentoria_rel_gerados').insert({ mentoria_id: a.id, de: g.de, ate: g.ate, titulo: g.titulo, dados: g.dados, nota_prof: g.nota_prof }).select().single();
      if (r.error) throw r.error; return r.data;
    },
    async atualizarGerado(g, d) {
      var r = await sb().from('mi_mentoria_rel_gerados').update(Object.assign({ updated_at: new Date().toISOString() }, d)).eq('id', g.id);
      if (r.error) throw r.error; return g;
    },
    async recado(a, texto) {
      var r = await sb().from('mi_mentoria_recados').insert({ mentoria_id: a.id, texto: texto }).select().single();
      if (r.error) throw r.error; return r.data;
    },
    async salvarEncontro(a, R, nota) {   // edição do relatório de uma mentoria
      if (!R.rid) return;
      var r = await sb().from('mi_mentoria_relatorios').update({ nota_prof: nota || null, edicao: { resumo: R.resumo, ok: R.ok, treinar: R.treinar, conv: R.conv && R.conv.txt } }).eq('id', R.rid);
      if (r.error) throw r.error;
    },
    // "Concluir mentoria": grava a nota no encontro de hoje (cria se não existir). O relatório sai quando o resumo do Meet chegar.
    async concluir(a, d) {
      var hoje = ymd(new Date()), encs = await q(sb().from('mi_mentoria_encontros').select('id,inicio,status').eq('mentoria_id', a.id).gte('inicio', hoje + 'T00:00:00').lte('inicio', hoje + 'T23:59:59').neq('status', 'cancelado').order('inicio', { ascending: false }).limit(1));
      var dados = { nota_conv: d.nota_conv, comentario_conv: d.comentario_conv, concluido_em: new Date().toISOString(), status: 'feito' }, r;
      if (encs.length) r = await sb().from('mi_mentoria_encontros').update(dados).eq('id', encs[0].id);
      else r = await sb().from('mi_mentoria_encontros').insert(Object.assign({ mentoria_id: a.id, email: (a.emails || [])[0] || null, inicio: new Date().toISOString(), tipo: 'Mentoria' }, dados));
      if (r.error) throw r.error;
      if (M()) M().recarregar();
      var rel = await q(sb().from('mi_mentoria_relatorios').select('id').eq('mentoria_id', a.id).gte('data', hoje + 'T00:00:00').limit(1));
      return rel.length ? { relatorio: rel[0].id, abrir: function () { window.EBG_MDASH.abrir(); return window.EBG_MDASH.aluno(a.id).then(function () { return window.EBG_MDASH.encontro(0); }); } } : { relatorio: null };
    },
    sairSala: function () {}
  };
})();
