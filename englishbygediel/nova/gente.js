/* ÁREA NOVA · gente (diretrizes de 24/12): perfil, colegas, conversas entre colegas e o papo com o professor.
   Banco: mi_colegas (pedido e aceite) e mi_conversas (só as duas pessoas leem). O papo com o professor usa a mi_questions de sempre. */
(function () {
  'use strict';
  var W = window, D = document, NV = W.NV, ic = NV.ic, $ = function (i) { return D.getElementById(i); };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ld = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } };
  var aviso = function (t) { if (W.toast) toast(t, '#ef4444'); };
  var q = function (p) { return Promise.resolve(p).then(function (r) { return r.error ? null : r.data || []; }, function () { return null; }); };
  var P = { eu: null, nomes: null, em: 0, foto: {}, col: null, novas: 0 };
  async function eu() { if (!W._sb) return null; try { var r = await _sb.auth.getSession(); P.eu = r.data && r.data.session && r.data.session.user; } catch (e) {} return P.eu; }
  function apelido() { var m = (P.eu && P.eu.user_metadata) || {}, n = m.apelido && m.apelido !== '-' ? m.apelido : m.full_name || m.name || ''; return String(n).trim().split(/\s+/)[0]; }
  /* nomes vêm sem foto; a foto de cada um só é pedida quando a linha aparece na tela (economiza o banco) */
  async function nomes() {
    if (P.nomes && Date.now() - P.em < 3e5) return P.nomes;
    var l = await q(_sb.rpc('colegas_lista').select('user_id,nome,plano')); if (!l || !l.length) l = await q(_sb.from('mi_perfis').select('user_id,nome,plano').limit(1000)) || [];
    var o = {}; l.forEach(function (x) { if (x.nome) o[x.user_id] = x; }); P.nomes = o; P.em = Date.now(); return o;
  }
  /* o Gediel é colega de todo mundo, sem pedido nem aceite (25/12): é uma regra da tela, nenhum vínculo é gravado. Vale também pra quem se cadastrar depois.
     Conversar direto depende da regra do banco (RODAR-23): enquanto professor_id() não existir, o aluno fala por "Falar com o professor", como sempre. */
  function souProf() { return !!(W._isAdmin || (((W.EBG_ACESSO || {}).estado) || {}).admin); }
  function ehProf(id) { return /professor/.test(((P.nomes || {})[id] || {}).plano || ''); }
  /* a palavra segue o papel da pessoa, não o login: professor tem alunos, aluno tem colegas (pedido de 25/12) */
  function prof() { return souProf() || !!(P.eu && ehProf(P.eu.id)); }
  /* total de alunos que o Gediel já teve: número dito por ele em 28/12. Pra mudar, é só aqui. Vale só no perfil dele; as listas seguem com a contagem de verdade */
  var ALUNOS_ATE_HOJE = 832;
  function total(id, n) { return P.regra && id === P.regra ? Math.max(ALUNOS_ATE_HOJE, n) : n; }
  function pal(n) { return prof() ? (n === 1 ? 'aluno' : 'alunos') : (n === 1 ? 'colega' : 'colegas'); }
  /* mentorados ativos do Gediel: só o número, contado no banco (supabase/RODAR-28-MENTORADOS-ATIVOS.sql). Enquanto a função não existir, não aparece nada */
  async function ment() {
    if (P.ment === undefined && W._sb) { var x = null; try { var r = await _sb.rpc('mentorados_ativos'); x = r.error ? null : r.data; } catch (e) {} if (x === null && souProf()) x = await mentAqui(); P.ment = +x || 0; }
    return P.ment;
  }
  /* a mesma conta feita na tela, só com o login do Gediel (é quem lê as mentorias): individual 1, casal 2, turma pelos e-mails; quem está em dois cadastros conta uma vez */
  async function mentAqui() {
    var l = await q(_sb.from('mi_mentorias').select('*').eq('ativo', true)), pr = null; if (!l) return 0; try { pr = (await _sb.auth.getUser()).data.user; } catch (e) {} var j = ((((pr || {}).user_metadata || {}).nv_par) || {}).j || {};
    l = l.filter(function (m) { return !m.live_id && (!m.professor_id || m.professor_id === P.regra); }); l.forEach(function (m) { m.em = (m.emails || []).map(sem).filter(Boolean); });
    l = l.filter(function (m) { return !l.some(function (z) { return z.id === j[m.id] && z.tipo === m.tipo; }); }); var nomes = {}, em = {}, n = 0, por = function (t) { return l.filter(function (m) { return m.tipo === t; }); };
    por('casal').forEach(function (m) { var p = m.nome.split(/\s+(?:&|e|\+)\s+/i).map(sem).filter(Boolean); if (p.length === 1) n++; p.forEach(function (x) { if (!nomes[x]) { nomes[x] = 1; n++; } }); m.em.forEach(function (e) { em[e] = 1; }); });
    por('particular').forEach(function (m) { if (!nomes[sem(m.nome)] && !m.em.some(function (e) { return em[e]; })) n++; nomes[sem(m.nome)] = 1; m.em.forEach(function (e) { em[e] = 1; }); });
    por('turma').forEach(function (m) { m.em.forEach(function (e) { if (!em[e]) { em[e] = 1; n++; } }); }); return n;
  }
  /* os dois números e a descrição do professor: iguais no perfil dele e no que o aluno vê (28/12). Só no perfil do Gediel */
  var SOBRE = [['cerebro', 'Neuropsicopedagogo educacional'], ['conversa', 'Professor de inglês e mentor de idiomas'], ['raio', 'Criador do Método Inteligente'], ['relogio', 'Mais de 11 anos ensinando']];
  function nums(id, n) { var g = P.regra && id === P.regra, t = total(id, n), m = g ? P.ment || 0 : 0, u = function (x, a, b) { return '<span><b>' + x + '</b>' + (x === 1 ? a : b) + '</span>'; }; return u(t, 'aluno', 'alunos') + (m ? u(m, 'mentorado ativo', 'mentorados ativos') : ''); }
  function sobre(id) { return P.regra && id === P.regra ? '<ul class="gp-so">' + SOBRE.map(function (x) { return '<li>' + ic(x[0]) + '<span>' + x[1] + '</span></li>'; }).join('') + '</ul>' : ''; }
  async function regra() { if (P.regra === undefined && W._sb) { var x = null; try { var r = await _sb.rpc('professor_id'); x = r.error ? null : r.data; } catch (e) {} P.regra = x || null; } return P.regra; }
  function todos() { var me = P.eu && P.eu.id; return Object.keys(P.nomes || {}).filter(function (i) { return i !== me && !ehProf(i); }); }
  function meus() { var c = (P.col || []).filter(function (x) { return x.st === 'colega'; }); if (souProf()) return todos().map(function (i) { return { u: i, st: 'colega' }; }); Object.keys(P.nomes || {}).filter(ehProf).slice(0, 1).forEach(function (i) { c = [{ u: i, st: 'colega' }].concat(c.filter(function (x) { return x.u !== i; })); }); return c; }
  function podeConv(id) { return (P.col || []).some(function (x) { return x.u === id && x.st === 'colega'; }) || !!(P.regra && P.eu && (P.eu.id === P.regra || id === P.regra)); }
  function nm(id) { return ((P.nomes || {})[id] || {}).nome || (prof() ? 'Aluno' : 'Colega'); }
  function ini(n) { return String(n || '?').trim().split(/\s+/).map(function (x) { return x[0]; }).slice(0, 2).join('').toUpperCase(); }
  /* moldura do plano em toda foto (28/12): a mesma da comunidade (EBG_MOLDURA, membros-perfil.js). Sem plano gravado, vai um anel neutro, sem emblema */
  function mf(core, plano) { var M = W.EBG_MOLDURA; return M && plano && M.lista(plano).length ? M.cerca(core, plano) : '<span class="mf">' + core + '</span>'; }
  NV.mf = mf; NV.meuPlano = function () { return W.EBG_MOLDURA && EBG_MOLDURA.meus ? EBG_MOLDURA.meus() : null; };
  function planoDe(id) { return P.eu && id === P.eu.id ? NV.meuPlano() || ((P.nomes || {})[id] || {}).plano : ((P.nomes || {})[id] || {}).plano; }
  function av(id, n, c) { var f = P.foto[id]; return mf('<span class="gp-av ' + (c || '') + '"' + (f === undefined ? ' data-gpa="' + E(id) + '"' : '') + (f ? ' style="background-image:url(\'' + E(f) + '\')"' : '') + '>' + (f ? '' : E(ini(n))) + '</span>', planoDe(id)); }
  var fila = {}, tf = 0, IO = 'IntersectionObserver' in W ? new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) { IO.unobserve(x.target); pede(x.target); } }); }) : null;
  function pede(e) { fila[e.dataset.gpa] = 1; if (!tf) tf = setTimeout(traz, 60); }
  async function traz() {
    tf = 0; var ids = Object.keys(fila).filter(function (i) { return P.foto[i] === undefined; }).slice(0, 60); fila = {}; if (ids.length) { var l = await q(_sb.from('mi_perfis').select('user_id,foto,status').in('user_id', ids)); if (!l) return; ids.forEach(function (i) { P.foto[i] = null; }); l.forEach(function (x) { if (x.foto && !/^re(prov|jeit)ada$/.test(x.status)) P.foto[x.user_id] = x.foto; }); }
    [].forEach.call(D.querySelectorAll('[data-gpa]'), function (e) { var f = P.foto[e.dataset.gpa]; if (f === undefined) return; e.removeAttribute('data-gpa'); if (f) { e.style.backgroundImage = "url('" + f + "')"; e.textContent = ''; } });
  }
  function fotos(r) { [].forEach.call((r || D).querySelectorAll('[data-gpa]'), function (e) { IO ? IO.observe(e) : pede(e); }); }

  /* ───────── colegas ───────── */
  async function colegas(forca) {
    if (P.col && !forca) return P.col; var u = P.eu || await eu(); if (!u) return [];
    var r = await Promise.all([q(_sb.from('mi_colegas').select('*').eq('de', u.id)), q(_sb.from('mi_colegas').select('*').eq('para', u.id))]); if (!r[0] || !r[1]) return P.col || [];
    P.col = r[0].concat(r[1]).map(function (x) { var m = x.de === u.id; return { id: x.id, u: m ? x.para : x.de, st: x.aceito_em ? 'colega' : m ? 'pedi' : 'pediu' }; }); return P.col;
  }
  function est(id) { if (souProf() || ehProf(id)) return { st: 'colega', fixo: 1 }; return (P.col || []).filter(function (x) { return x.u === id; })[0] || { st: 'nada' }; }
  function botao(id, g) {
    var s = est(id).st, c = g ? 'nv-btn' : 'gp-b'; if (/professor/.test(((P.nomes || {})[id] || {}).plano || '')) return '<button type="button" class="' + c + ' m" data-gp="prof">' + ic('conversa') + 'Conversar</button>';
    var ch = NV.chat && NV.chat.ligado(); if (ch && s === 'colega' && !NV.chat.pode(id)) return ''; if (ch && g && s !== 'colega' && NV.chat.pode(id)) return '<span class="cht-du"><button type="button" class="' + c + '" data-gp="conv" data-u="' + E(id) + '">' + ic('conversa') + 'Conversar</button>' + '<button type="button" class="' + c + ' m2" data-gp="' + (s === 'pedi' ? 'desf' : s === 'pediu' ? 'ok' : 'add') + '" data-u="' + E(id) + '">' + (s === 'pedi' ? 'Pedido enviado' : s === 'pediu' ? 'Aceitar' : 'Adicionar') + '</button></span>';   // no chat (nova/chat.js) quem está no Programa conversa sem ser colega
    if (s === 'colega' && !ch && !podeConv(id)) return '';
    return s === 'colega' ? '<button type="button" class="' + c + ' m" data-gp="conv" data-u="' + E(id) + '">' + ic('conversa') + 'Conversar</button>' : s === 'pedi' ? '<button type="button" class="' + c + ' q" data-gp="desf" data-u="' + E(id) + '">Pedido enviado</button>' : s === 'pediu' ? '<button type="button" class="' + c + '" data-gp="ok" data-u="' + E(id) + '">Aceitar</button>' : '<button type="button" class="' + c + '" data-gp="add" data-u="' + E(id) + '">' + ic('novo-usuario') + 'Adicionar</button>';
  }
  async function mexe(a, id) {
    var x = est(id), r;
    if (a === 'add') r = await _sb.from('mi_colegas').insert({ para: id }); else if (a === 'ok') r = await _sb.from('mi_colegas').update({ aceito_em: new Date().toISOString() }).eq('id', x.id); else r = await _sb.from('mi_colegas').delete().eq('id', x.id);
    if (r.error && !/duplic/i.test(r.error.message)) return aviso('Não consegui agora. Tenta de novo.');
    await colegas(true); [].forEach.call(D.querySelectorAll('[data-gpk="' + id + '"]'), function (e) { e.innerHTML = botao(id, e.dataset.gpg); }); var pd = D.querySelector('.gp-ped[data-u="' + id + '"]'); if (pd) pd.remove(); faixa(); conta();
  }
  async function lista() {
    var tt = prof() ? 'Alunos' : 'Colegas'; NV.folha('<h2 id="gp-h2">' + tt + '</h2><label class="gp-s">' + ic('lupa') + '<input id="gp-q" type="search" placeholder="Buscar pelo nome" autocomplete="off"></label><div class="gp-l" id="gp-l"></div>', 'fo-gp', tt);
    await Promise.all([nomes(), colegas(true), regra()]); var me = P.eu && P.eu.id, pesa = { pediu: 0, colega: 1, pedi: 2, nada: 3 }, n = 40;
    var tds = (souProf() ? todos() : Object.keys(P.nomes).filter(function (i) { return i !== me; })).map(function (i) { return { i: i, n: P.nomes[i].nome, p: pesa[est(i).st] }; }).sort(function (a, b) { return a.p - b.p || a.n.localeCompare(b.n); });
    var pinta = function () { var l = $('gp-l'), t = ($('gp-q') || {}).value; if (!l) return; t = sem(t); var f = tds.filter(function (x) { return !t || sem(x.n).indexOf(t) >= 0; }); l.innerHTML = f.slice(0, n).map(function (x) { return '<div class="gp-li"><button type="button" class="p" data-gp="ver" data-u="' + x.i + '">' + av(x.i, x.n) + '<b>' + E(x.n) + '</b></button><span data-gpk="' + x.i + '">' + botao(x.i) + '</span></div>'; }).join('') + (f.length > n ? '<button type="button" class="nv-btn m2" id="gp-m">Ver mais</button>' : f.length ? '' : '<p class="gp-z">Ninguém com esse nome.</p>'); fotos(l); if ($('gp-m')) $('gp-m').onclick = function () { n += 60; pinta(); }; };
    if (souProf() && $('gp-h2')) $('gp-h2').textContent = tds.length + ' ' + pal(tds.length);
    pinta(); if ($('gp-q')) $('gp-q').oninput = function () { n = 40; pinta(); };
  }
  function sem(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }
  function quando(t) { var d = new Date(t), h = new Date(); return d.toDateString() === h.toDateString() ? ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) : ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2); }
  var selo = function (id, off) { var b = W.EBG_CONQ && EBG_CONQ.POR[id]; return '<img src="img/selos/' + id + '.webp?v=1" class="' + (off ? 'off' : '') + '" alt="' + E(b ? b.nome : '') + '" loading="lazy">'; };
  var trilha = [];   // de perfil em perfil: o Voltar passa por cada um antes de fechar
  D.addEventListener('click', function (e) { if (!e.target.closest('[data-fox]') || !D.querySelector('.fol .gp-pe')) return; var a = trilha.pop(); if (a) { e.stopPropagation(); pessoa(a, '', 1); } }, true);
  async function pessoa(id, nome, volta) {
    if (!id) return; var ja = D.querySelector('.fol .gp-pe'); if (!volta) { if (!ja) trilha = []; else if (ja.dataset.u && ja.dataset.u !== id) trilha.push(ja.dataset.u); } await eu(); if (P.eu && id === P.eu.id) { NV.fechaFolha(); return NV.go ? NV.go('perfil') : goTo('perfil'); }
    var o = NV.folha('<div class="gp-pe" data-u="' + E(id) + '"><p class="gp-z">Carregando</p></div>', 'fo-gp', 'Perfil');
    var r = await Promise.all([nomes(), colegas(), q(_sb.from('mi_perfil_pub').select('nivel,ofensiva,vistas').eq('user_id', id).limit(1)), q(_sb.from('mi_conquistas').select('badge').eq('user_id', id)), q(_sb.from('mi_feed_posts').select('texto,criado,tipo').eq('user_id', id).order('criado', { ascending: false }).limit(12)), q(_sb.from('mi_colegas').select('id,para,aceito_em').eq('de', id)), q(_sb.from('mi_colegas').select('id,de,aceito_em').eq('para', id)), regra(), ment(), NV.chat ? NV.chat.pessoas() : 0]);
    var n = (r[0][id] || {}).nome || nome || (prof() ? 'Aluno' : 'Colega'), pub = (r[2] || [])[0] || {}, cq = r[3] || [], po = (r[4] || []).filter(function (x) { return x.texto && !x.tipo; }).slice(0, 4), pr = /professor/.test((r[0][id] || {}).plano || ''), nc = (r[5] || []).concat(r[6] || []).filter(function (x) { return x.aceito_em && !ehProf(x.para || x.de); }).length + 1;   // o professor conta como colega de todos
    if (pr) nc = Object.keys(r[0]).filter(function (i) { return i !== id && !ehProf(i); }).length;
    /* quem são os colegas desta pessoa: foto e nome, e o toque abre o perfil de cada um (29/12). O professor é colega de todos */
    var nomeDe = r[0], quem = pr ? [] : Object.keys(nomeDe).filter(ehProf).slice(0, 1).concat((r[5] || []).concat(r[6] || []).filter(function (x) { return x.aceito_em; }).map(function (x) { return x.para || x.de; }).filter(function (i) { return nomeDe[i] && !ehProf(i); }));
    quem = quem.filter(function (i, k) { return i !== id && quem.indexOf(i) === k; });
    var st = [[pub.ofensiva || 0, 'dias seguidos'], [pub.vistas || 0, 'aulas'], [nc, nc === 1 ? 'colega' : 'colegas']];
    var b = o.querySelector('.gp-pe'); if (!b) return;
    b.innerHTML = av(id, n, 'g') + '<h2>' + E(n) + '</h2>' + (pr ? '<p class="nv">Professor</p><div class="gp-nc">' + nums(id, nc) + '</div>' + sobre(id) : pub.nivel ? '<p class="nv">Nível ' + E(pub.nivel) + '</p>' : '') + (pr ? '<button type="button" class="nv-btn" data-gp="prof">' + ic('conversa') + 'Falar com o professor</button>' : '<div data-gpk="' + E(id) + '" data-gpg="1">' + botao(id, 1) + '</div><div class="st">' + st.map(function (x) { return '<span><b>' + x[0] + '</b>' + x[1] + '</span>'; }).join('') + '</div>') +
      (quem.length ? '<h3 class="gp-ch">Colegas</h3><div class="gp-cl">' + quem.slice(0, 60).map(function (i) { return '<button type="button" data-gp="ver" data-u="' + E(i) + '" aria-label="' + E(nm(i)) + '">' + av(i, nm(i)) + '<small>' + E(nm(i).split(' ')[0]) + '</small></button>'; }).join('') + '</div>' : '') +
      (cq.length && !pr ? '<div class="gp-cq">' + ic('trofeu') + '<b>' + cq.length + '</b><span class="fx">' + cq.map(function (c) { return selo(c.badge); }).join('') + '</span></div>' : '') + po.map(function (x) { return '<div class="po nv-cru">' + E(x.texto) + '<small>' + quando(x.criado) + '</small></div>'; }).join('') + (est(id).st === 'colega' && !est(id).fixo ? '<button type="button" class="tira" data-gp="desf" data-u="' + E(id) + '">Remover dos ' + pal(2) + '</button>' : '');
    fotos(b);
  }

  /* ───────── tela de conversa (a mesma pros colegas) ───────── */
  var C = null;
  function bolha(m) { return '<div class="zp-b' + (m.meu ? ' me' : '') + '">' + (m.html || E(m.t).replace(/\n/g, '<br>')) + '<small>' + (m.auto ? 'automática · ' : '') + E(m.h) + (m.meu ? '<i class="' + (m.lida ? 'li' : '') + '">' + TK + '</i>' : '') + '</small></div>'; }
  var TK = '<svg viewBox="0 0 18 11" width="17" height="11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6l3.4 3.6L11 1.6M8.4 9.4l.3.2L16 1.6"/></svg>';
  function fechaConv() { if (!C) return; clearInterval(C.t); C.el.remove(); C = null; conta(); }
  async function conversa(id) {
    await Promise.all([eu(), nomes()]); fechaConv(); NV.fechaFolha(); var n = nm(id), o = D.createElement('div'); o.className = 'zp'; o.innerHTML = '<div class="zp-h"><button type="button" data-gp="zx" aria-label="Voltar">' + ic('esq') + '</button><button type="button" class="q" data-gp="ver" data-u="' + E(id) + '">' + av(id, n) + '<b>' + E(n) + '</b></button></div><div class="zp-m nv-cru" id="zp-m"></div><form class="zp-i" id="zp-f"><input id="zp-t" type="text" maxlength="2000" placeholder="Mensagem" autocomplete="off" enterkeyhint="send"><button type="submit" aria-label="Enviar">' + ic('seta-c') + '</button></form>';
    D.body.appendChild(o); fotos(o); C = { el: o, u: id, ult: 0, m: [], t: setInterval(le, 5000) }; await le(); if (C && C.u === id && !C.m.length) $('zp-m').innerHTML = '<p class="gp-z">Manda um oi pra ' + E(n.split(' ')[0]) + '</p>';
  }
  async function le() {
    if (!C || D.hidden) return; var c = C, id = c.u, me = P.eu.id; c.n = (c.n || 0) + 1; var l;
    if (!c.ult) { var a = await Promise.all([q(_sb.from('mi_conversas').select('*').eq('de', me).eq('para', id).order('id', { ascending: false }).limit(60)), q(_sb.from('mi_conversas').select('*').eq('de', id).eq('para', me).order('id', { ascending: false }).limit(60))]); l = (a[0] || []).concat(a[1] || []).sort(function (x, y) { return x.id - y.id; }).slice(-80); }
    else l = await q(_sb.from('mi_conversas').select('*').eq('de', id).eq('para', me).gt('id', c.ult).order('id')) || [];
    if (C !== c) return; var mud = l.length; c.m = c.m.concat(l.filter(function (x) { return !c.m.some(function (y) { return y.id === x.id; }); }));
    var pend = c.m.filter(function (x) { return x.de === me && !x.lido_em; }); if (pend.length && c.n > 1 && c.n % 3 === 0) { var ok = await q(_sb.from('mi_conversas').select('id,lido_em').eq('de', me).eq('para', id).order('id', { ascending: false }).limit(1)); if (ok && ok[0] && ok[0].lido_em) { pend.forEach(function (x) { x.lido_em = ok[0].lido_em; }); mud = 1; } }
    if (c.m.length) c.ult = c.m[c.m.length - 1].id; if (mud) desenha();
    if (l.some(function (x) { return x.de === id && !x.lido_em; })) q(_sb.from('mi_conversas').update({ lido_em: new Date().toISOString() }).eq('de', id).eq('para', me).is('lido_em', null));
  }
  function desenha() { var b = $('zp-m'); if (!b || !C) return; var me = P.eu.id; b.innerHTML = C.m.map(function (x) { return bolha({ meu: x.de === me, t: x.texto, h: quando(x.criado_em), lida: x.lido_em }); }).join(''); b.scrollTop = b.scrollHeight; }
  D.addEventListener('submit', async function (e) {
    if (e.target.id !== 'zp-f') return; e.preventDefault(); var t = $('zp-t'), v = t.value.trim(), c = C; if (!v || !c) return; t.value = '';
    var r = await _sb.from('mi_conversas').insert({ para: c.u, texto: v }).select().single(); if (r.error) { t.value = v; return aviso('Não foi. ' + (prof() ? 'Tenta de novo.' : 'Vocês ainda são colegas?')); } if (C === c) { c.m.push(r.data); c.ult = r.data.id; desenha(); }
  });
  async function conversas() {
    NV.folha('<h2>Conversas</h2><div class="gp-l" id="gp-l"></div>', 'fo-gp', 'Conversas'); await Promise.all([nomes(), colegas(true), regra()]); var me = P.eu.id;
    var a = await Promise.all([q(_sb.from('mi_conversas').select('id,para,texto,criado_em').eq('de', me).order('id', { ascending: false }).limit(150)), q(_sb.from('mi_conversas').select('id,de,texto,criado_em,lido_em').eq('para', me).order('id', { ascending: false }).limit(150))]), u = {};
    (a[0] || []).concat(a[1] || []).sort(function (x, y) { return y.id - x.id; }).forEach(function (x) { var k = x.para || x.de; u[k] = u[k] || { m: x, n: 0 }; if (x.de && !x.lido_em) u[k].n++; });
    var c = meus().filter(function (x) { return u[x.u] || (!souProf() && !ehProf(x.u)); }).sort(function (x, y) { return ((u[y.u] || {}).m || { id: 0 }).id - ((u[x.u] || {}).m || { id: 0 }).id; }), l = $('gp-l'); if (!l) return;
    l.innerHTML = c.map(function (x) { var y = u[x.u]; return '<button type="button" class="gp-cv" data-gp="conv" data-u="' + x.u + '">' + av(x.u, nm(x.u)) + '<span class="tx"><b>' + E(nm(x.u)) + '</b><small class="nv-cru">' + (y ? (y.m.para ? 'Você: ' : '') + E(y.m.texto) : 'Manda um oi') + '</small></span>' + (y && y.n ? '<i>' + y.n + '</i>' : '') + '</button>'; }).join('') || '<p class="gp-z">' + (prof() ? 'As conversas com os seus alunos aparecem aqui.' : 'Suas conversas aparecem aqui quando você tiver colegas.') + '</p>'; l.insertAdjacentHTML('beforeend', '<button type="button" class="nv-btn m2" data-gp="lista">' + ic(prof() ? 'pessoas' : 'novo-usuario') + (prof() ? 'Meus alunos' : 'Adicionar colegas') + '</button>'); fotos(l);
  }
  /* mensagens novas e pedidos de colega: um pontinho no perfil e no Menu */
  async function conta() {
    var u = await eu(); if (!u || D.hidden) return; var a = await Promise.all([NV.chat && NV.chat.ligado() ? [] : q(_sb.from('mi_conversas').select('id').eq('para', u.id).is('lido_em', null).limit(99)), colegas(true)]); P.novas = NV.chat && NV.chat.ligado() ? NV.chat.novas() : (a[0] || []).length; var pd = souProf() ? 0 : (P.col || []).filter(function (x) { return x.st === 'pediu'; }).length;
    D.body.classList.toggle('gp-novo', P.novas + pd > 0); var b = $('gp-nv'); if (b) { b.textContent = P.novas; b.hidden = !P.novas; }
  }
  setTimeout(conta, 6000); setInterval(conta, 90000);

  /* ───────── meu perfil ───────── */
  function perfil(p) {
    var f = p.querySelector('.pf'); if (!f || f.dataset.gp) return; f.dataset.gp = 1; var top = f.querySelector('.pf-top'), st = f.querySelector('.pf-st'), cq = f.querySelector('.pf-cq'); if (!top) return;
    var a = top.firstElementChild, cam = top.querySelector('.pf-ed'), w = D.createElement('span'); w.className = 'gp-ft'; top.insertBefore(w, a); w.appendChild(a); if (cam) { cam.innerHTML = ic('camera'); cam.setAttribute('aria-label', 'Trocar foto'); w.appendChild(cam); }
    var n = st ? [].map.call(st.querySelectorAll('b'), function (b) { return b.textContent; }) : [0, 0, 0], jg = ld('jogos:v1', {}), pl = Object.keys(jg.plays || {}).reduce(function (s, k) { return s + jg.plays[k]; }, 0);
    top.insertAdjacentHTML('afterend', '<div class="gp-nc" id="gp-nc" hidden></div><div class="gp-cl" id="gp-cl"></div><div class="gp-ac">' + (souProf() ? '' : '<button type="button" class="nv-btn" data-gp="lista">' + ic(prof() ? 'pessoas' : 'novo-usuario') + (prof() ? 'Meus alunos' : 'Adicionar colegas') + '</button>') + '<button type="button" class="nv-btn m2" data-gp="convs">' + ic('conversa') + 'Conversas<i id="gp-nv"' + (P.novas ? '' : ' hidden') + '>' + P.novas + '</i></button></div><div id="gp-ped"></div>');
    if (st && souProf()) { st.remove(); st = null; }   // o perfil do Gediel não mostra números de estudo (25/12); outro professor vê os próprios, porque também usa o modo aluno
    if (st) { st.className = 'gp-st'; st.innerHTML = [[n[0], 'dias seguidos', 'fogo'], [n[1], 'aulas vistas', 'play'], ['', 'de uso', 'relogio', 'gp-h'], [jg.xp || 0, 'XP', 'raio'], [pl, pl === 1 ? 'partida' : 'partidas', 'jogos']].map(function (x) { return '<div' + (x[3] ? ' hidden id="' + x[3] + '"' : '') + '>' + ic(x[2]) + '<b>' + E(x[0]) + '</b><span>' + x[1] + '</span></div>'; }).join(''); }
    if (cq) { var h = cq.previousElementSibling, m = h && h.textContent.match(/\d+\/\d+/); if (h) h.remove(); cq.parentNode.className = 'gp-cq'; cq.classList.add('fx'); cq.insertAdjacentHTML('beforebegin', ic('trofeu') + '<b>' + (m ? m[0] : '') + '</b>'); [].slice.call(cq.children).forEach(function (b) { if (b.classList.contains('off')) cq.appendChild(b); }); }
    [].forEach.call(f.querySelectorAll('h3'), function (h) { if (/Meus posts/.test(h.textContent)) h.remove(); });
    if (NV.uso) Promise.resolve(NV.uso()).then(function (u) { var e = $('gp-h'); if (e && u && u.seg >= 60) { e.querySelector('b').textContent = NV.horas(u.seg); e.hidden = false; } });
    faixa();
  }
  async function faixa() {
    if (!$('gp-cl')) return; await Promise.all([nomes(), colegas(), regra(), prof() ? ment() : 0]); var c = $('gp-cl'), pd = $('gp-ped'); if (!c) return; var l = meus(), nc = $('gp-nc'); if (nc) { var me = (await eu() || {}).id, tt = total(me, l.length); nc.innerHTML = prof() ? nums(me, l.length) : '<span><b>' + tt + '</b>' + pal(tt) + '</span>'; nc.hidden = !tt; var so = sobre(me); if (so && !D.querySelector('#pane-perfil .gp-so')) nc.insertAdjacentHTML('afterend', so); } var bl = D.querySelector('.gp-ac [data-gp="lista"]'); if (bl && souProf()) bl.remove(); else if (bl && prof()) bl.innerHTML = ic('pessoas') + 'Meus alunos';   // o perfil do Gediel fica sem este botão (29/12); os alunos seguem no Modo professor e em Conversas
    c.innerHTML = l.slice(0, 40).map(function (x) { return '<button type="button" data-gp="ver" data-u="' + x.u + '">' + av(x.u, nm(x.u)) + '<small>' + E(nm(x.u).split(' ')[0]) + '</small></button>'; }).join(''); c.hidden = !l.length;
    if (pd) pd.innerHTML = (souProf() ? [] : P.col).filter(function (x) { return x.st === 'pediu'; }).map(function (x) { return '<div class="gp-ped" data-u="' + x.u + '"><button type="button" class="p" data-gp="ver" data-u="' + x.u + '">' + av(x.u, nm(x.u)) + '<span><b>' + E(nm(x.u)) + '</b><small>quer ser seu ' + pal(1) + '</small></span></button><button type="button" class="gp-b" data-gp="ok" data-u="' + x.u + '">Aceitar</button><button type="button" class="x" data-gp="desf" data-u="' + x.u + '" aria-label="Agora não">' + ic('x') + '</button></div>'; }).join(''); fotos($('pane-perfil'));
  }

  /* ───────── fale com o professor: jeito de WhatsApp, com respostas prontas divertidas (marcadas como automáticas) ───────── */
  var OLA = ['E aí, #! Bora destravar esse inglês ou só passou pra dar oi? 👀', 'Fala, #! Qual foi o perrengue da vez? 😅', 'Opa, #! Sumiu, hein? 😂 Conta aí o que tá pegando.', '#, chegou na hora certa! ☕ O que te travou hoje?'];
  var TEMA = [['🤯 Buguei na aula', 'Aula', 'Normal, todo mundo buga 🤣 Qual aula foi, e em que parte o cérebro travou?'], ['🗣️ Como fala isso?', 'Como se fala', 'Manda a palavra ou a frase que eu te salvo do mico 😎'], ['✍️ Confere minha frase', 'Correção', 'Cola a frase aí. Prometo não rir. Muito. 😂'], ['🛠️ Deu ruim no app', 'App', 'Vish 🫠 Me conta onde você tocou e o que aconteceu. Print ajuda demais.'], ['😴 Tô enrolando', '', 'Eu sabia 👀 Faz 10 minutinhos hoje e eu finjo que não vi. Fechado? 🤝', 'maratona', 'Fechado, bora'], ['💸 Papo de plano', 'Plano', 'Sem enrolação: quer saber o preço, o que libera ou como troca de plano? 💬', 'planos', 'Ver os planos']];
  var tema = '', vez = 0, ME = '', PF = function () { return mf('<img src="nova/img/prof.webp" alt="">', 'professor'); };
  function poe(h) { var m = $('ai-msgs'); if (!m) return; m.insertAdjacentHTML('beforeend', h); m.scrollTop = m.scrollHeight; }
  function pLinha(meu, corpo) { return '<div class="zp-l' + (meu ? ' me' : '') + '">' + (meu ? '' : PF()) + corpo + (meu ? ME : '') + '</div>'; }
  function digita(t, extra) {
    var v = vez; return new Promise(function (ok) { poe('<div class="zp-l dg">' + PF() + '<div class="zp-b"><span class="zp-d" aria-label="digitando"><i></i><i></i><i></i></span></div></div>'); var s = $('ai-st'); if (s) s.textContent = 'digitando';
      setTimeout(function () { var d = D.querySelector('#ai-msgs .dg'); if (d) d.remove(); if (s) s.textContent = 'professor'; if (v === vez) poe(pLinha(0, bolha({ t: t, h: quando(new Date()), auto: 1 })) + (extra || '')); ok(); }, matchMedia('(prefers-reduced-motion:reduce)').matches ? 50 : 700 + Math.min(1100, t.length * 14)); });
  }
  var temas = function () { return '<div class="zp-t">' + TEMA.map(function (x, i) { return '<button type="button" data-zpt="' + i + '">' + E(x[0]) + '</button>'; }).join('') + '</div>'; };
  function cabeca() { var h = D.querySelector('#ai-panel .ai-head'); if (!h || h.dataset.gp) return; h.dataset.gp = 1; h.className = 'zp-h ai-head'; h.innerHTML = '<button type="button" onclick="aiToggle()" aria-label="Voltar">' + ic('esq') + '</button><span class="q">' + PF() + '<span><b>Gediel</b><small id="ai-st">professor</small></span></span>'; $('ai-txt').placeholder = 'Mensagem'; $('ai-msgs').classList.add('zp-m', 'nv-cru'); var s = D.querySelector('#ai-panel .ai-send'); if (s) { s.innerHTML = ic('seta-c'); s.setAttribute('aria-label', 'Enviar'); } }
  W.duvLoad = async function () {
    cabeca(); var m = $('ai-msgs'), v = ++vez; m.innerHTML = ''; tema = ''; await eu(); await nomes(); var id = P.eu && P.eu.id; if (id && P.foto[id] === undefined) { fila[id] = 1; await traz(); } ME = mf(P.foto[id] ? '<img src="' + E(P.foto[id]) + '" alt="">' : '<span class="gp-av">' + E(ini(nm(id))) + '</span>', planoDe(id));
    var l = await q(_sb.from('mi_questions').select('*').eq('user_id', id).order('created_at', { ascending: false }).limit(30)); if (v !== vez) return;
    (l || []).reverse().forEach(function (x) { poe(pLinha(1, bolha({ meu: 1, html: duvHtml(String(x.body).replace(/^\[[^\]\[]{2,20}\] /, '')), h: quando(x.created_at), lida: x.answer }))); if (x.answer) poe(pLinha(0, bolha({ t: x.answer, h: quando(x.answered_at || x.created_at) }))); });
    var o = OLA[Math.floor(Math.random() * OLA.length)], a = apelido(); await digita(a ? o.replace('#', a) : o.replace(/,? ?#,? ?/, '').replace(/^./, function (c) { return c.toUpperCase(); }), ''); if (v === vez) await digita('Pode mandar sem vergonha. Errar aqui é de graça 😂', temas());
  };
  W.duvSend = async function () {
    var t = $('ai-txt'), x = t.value.trim(); if (!x && !_duvImgs.length) return; var u = await eu(); if (!u) return; var md = u.user_metadata || {}, im = _duvImgs.slice(), corpo = x + im.map(function (i) { return '\n[[img:' + i + ']]'; }).join(''), tg = tema;
    var r = await _sb.from('mi_questions').insert({ user_id: u.id, user_name: String(md.full_name || md.name || u.email.split('@')[0]).slice(0, 80), user_email: u.email, body: (tg ? '[' + tg + '] ' : '') + corpo });
    if (r.error) return aviso(im.length ? 'A foto não passou. Manda só o texto.' : 'Não foi agora. Tenta de novo.');
    t.value = ''; _duvImgs = []; duvPrev(); tema = ''; var tt = D.querySelector('#ai-msgs .zp-t'); if (tt) tt.remove(); poe(pLinha(1, bolha({ meu: 1, html: duvHtml(corpo), h: quando(new Date()) }))); digita(['Caiu aqui! 🫡 Eu respondo por aqui mesmo, e o sininho te avisa.', 'Recebido! 📬 Respondo aqui, e o sininho te avisa.'][x.length % 2]);
  };
  D.addEventListener('click', async function (e) {
    var b = e.target.closest('[data-zpt]'); if (b) { var x = TEMA[+b.dataset.zpt]; b.parentNode.remove(); tema = x[1]; poe(pLinha(1, bolha({ meu: 1, t: x[0], h: quando(new Date()) }))); await digita(x[2], x[3] ? '<div class="zp-t"><button type="button" data-zpg="' + x[3] + '">' + E(x[4]) + '</button></div>' : ''); if (matchMedia('(hover:hover)').matches) $('ai-txt').focus(); return; }
    b = e.target.closest('[data-zpg]'); if (b) { aiToggle(); return goTo(b.dataset.zpg); }
    b = e.target.closest('[data-gp]:not([data-gp="1"])'); if (!b) return;   // "1" só marca a caixa já desenhada: tocar nela não é pedido nenhum
    var a = b.dataset.gp, u = b.dataset.u;
    if (a === 'lista') return lista(); if (a === 'convs') return conversas(); if (a === 'conv') return conversa(u); if (a === 'zx') return fechaConv(); if (a === 'prof') { NV.fechaFolha(); return aiToggle(); }
    if (a === 'ver') { fechaConv(); return pessoa(u); } if (a === 'desf' && !b.dataset.ok) { if (est(u).st !== 'pediu') { b.dataset.ok = 1; b.textContent = est(u).st === 'pedi' ? 'Cancelar?' : 'Remover mesmo?'; return; } }
    b.disabled = true; await mexe(a, u); b.disabled = false; if (a === 'desf' && b.classList.contains('tira')) pessoa(u);
  });
  /* toque na foto ou no nome de alguém abre o perfil novo (entra antes do antigo) */
  W.addEventListener('click', async function (e) {
    var t = e.target; if (!t.closest || t.closest('.fol,.zp,#pane-admin,#ai-panel')) return;
    var a = t.closest('[data-uid]'), n = !a && t.closest('[data-colega-nome]'), l = t.closest('#cl-btn'), f = !a && t.closest('#pane-feed .fd-post .fd-ava:not(.meu),#pane-feed .fd-post .fd-top b');
    if (a && a.dataset.uid) { e.preventDefault(); e.stopImmediatePropagation(); return pessoa(a.dataset.uid); } if (l) { e.stopImmediatePropagation(); return lista(); }
    if (n) { e.stopImmediatePropagation(); var o = await nomes(), v = sem(n.dataset.colegaNome), k = Object.keys(o).filter(function (i) { return sem(o[i].nome) === v; })[0]; if (k) pessoa(k, n.dataset.colegaNome); return; }
    if (f) { var p = f.closest('[data-p]'), r = await q(_sb.from('mi_feed_posts').select('user_id,nome').eq('id', p.dataset.p).limit(1)); if (r && r[0]) pessoa(r[0].user_id, r[0].nome); }
  }, true);

  NV.pessoa = pessoa; NV.colegas = lista; NV.eu = eu; NV.av = av; NV.fotos = fotos; NV.nomes = nomes;
  function olha() { var n = $('pane-perfil'); if (!n) return setTimeout(olha, 500); new MutationObserver(function () { perfil(n); }).observe(n, { childList: true }); perfil(n); }
  olha(); setTimeout(function () { [].forEach.call(D.querySelectorAll('#nav-suporte span:last-child'), function (s) { s.textContent = 'Fale com o professor'; }); }, 0);
})();
