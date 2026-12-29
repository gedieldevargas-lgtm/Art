/* ÁREA NOVA · Modo professor (pedido de 25/12): o mesmo pra qualquer professor, com o próprio login, sem nada de administrador.
   Início (próxima aula e o que espera resposta), Alunos, Orçamentos, Produtos e Respostas.
   Os dados vêm da função prof_painel do banco, que só devolve o que é daquele professor (supabase/RODAR-22-PROFESSORES.sql).
   Enquanto ela não existe, só o administrador abre, lendo as mesmas tabelas de hoje. */
(function () {
  'use strict';
  var W = window, D = document, NV = W.NV, O = W.EBG_OFERTAS, ic = NV.ic, $ = function (i) { return D.getElementById(i); };
  var P = $('mm-prof'); if (!P || !O) return;
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ld = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, sv = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var aviso = function (t, ok) { if (W.toast) toast(t, ok ? '#10b981' : '#ef4444'); }, low = function (x) { return String(x || '').trim().toLowerCase(); };
  var A = function () { return (W.EBG_ACESSO || {}).estado || {}; }, admin = function () { return !!(A().admin || W._isAdmin); }, M = function () { return W.EBG_MENTORIA; };
  var ini = function (n) { var p = String(n || '?').trim().split(/\s+/); return (p[0][0] + (p.length > 1 ? p[p.length - 1][0] : '')).toUpperCase(); };
  var n1 = function (n) { return String(n || '').trim().split(' ')[0]; }, sTit = function (n) { return String(n || '').replace(/^(professora?|prof\.?|teacher)\s+/i, ''); };
  var pad = function (n) { return String(n).padStart(2, '0'); }, ymd = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var zap = function (n, t) { W.open('https://wa.me/' + String(n || '').replace(/\D/g, '') + (t ? '?text=' + encodeURIComponent(t) : ''), '_blank', 'noopener'); };
  var copia = function (t, m) { (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { aviso(m || 'Link copiado', 1); }, function () { W.prompt('Copie:', t); }); };
  var EU = null, BANCO = false, X = { alunos: [], enc: [], duvidas: [], comentarios: [], ok: false }, orcs = [], FT = {}, FV = {}, CT = {}, EM = {}, CP = {}, PP = {}, LOG = null, ADC = 1, NOM = null, CPT = 0;

  /* ───────── dados ───────── */
  async function rpc(f, a) { var r = await _sb.rpc(f, a || {}); if (r.error) throw r.error; return r.data; }
  var LE = 0;   /* 0 carregando, 1 carregado, -1 não deu: erro só aparece depois de tentar de novo sozinho */
  var espera = function (ms) { return new Promise(function (f) { setTimeout(f, ms); }); };
  async function ate(f, ms) { var fim = Date.now() + ms; while (!f() && Date.now() < fim) await espera(80); return !!f(); }
  var prazo = function (p, ms) { return Promise.race([p, espera(ms).then(function () { throw new Error('demorou'); })]); };
  var QP = null;
  function quem() { if (EU) return Promise.resolve(EU); if (!QP) QP = quem1().catch(function (e) { QP = null; throw e; }); return QP; }
  async function quem1() {
    await ate(function () { return A().pronto; }, 30000); var r = null;
    for (var i = 0; ; i++) { try { r = await prazo(rpc('prof_eu'), 15000); BANCO = true; break; } catch (e) { if (/^(PGRST202|42883)$/.test(e.code || '')) { BANCO = false; break; } if (i === 3) throw e; await espera(1000 << i); } }
    if (!r) { if (!admin() && await prazo(rpc('sou_admin'), 15000) === true && W.EBG_ACESSO.recarregar) await EBG_ACESSO.recarregar(); r = { professor: admin(), admin: admin(), nome: 'Gediel Vargas' }; } var l = BANCO ? {} : ld('nv_prof_eu', {});
    EU = { professor: !!r.professor, admin: !!r.admin, nome: r.nome || l.nome || 'Gediel Vargas', whatsapp: r.whatsapp || l.whatsapp || (r.admin ? '5555999895429' : ''), foto: r.admin ? 'nova/img/prof.webp' : r.foto || '' }; return EU;
  }
  /* primeiro as aulas (chama pronto), depois fotos, planos e orçamentos, que demoram mais */
  async function carrega(pronto) {
    await quem(); if (!EU.professor) return; var fim = null;
    if (BANCO) { var r = await prazo(rpc('prof_painel'), 20000); X = Object.assign({ ok: true }, r); }
    else {
      var m = M(); if (!m) throw new Error('sem mentorias'); var velho = m.dados().alunos, d; fim = m.recarregar();
      if (LE === 1) await prazo(fim, 60000); else await Promise.race([fim, ate(function () { var z = m.dados(); return z.ok && z.alunos !== velho; }, 20000)]);
      d = m.dados(); if (!d.ok) throw new Error('sem aulas'); var q = async function (p) { try { var r = await p; return r.error ? null : r.data || []; } catch (e) { return null; } };
      var r = await prazo(Promise.all([q(_sb.from('mi_questions').select('id,user_id,user_name,body,answer,created_at,answered_at').order('created_at', { ascending: false }).limit(80)), q(_sb.from('mi_lesson_comments').select('*').order('created_at', { ascending: false }).limit(160)), q(_sb.from('mi_lessons').select('id,title'))]), 20000), t = {}; if (LE !== 1 && !(r[0] && r[1])) throw new Error('sem mensagens'); (r[2] || []).forEach(function (l) { t[l.id] = l.title; });
      X = { ok: true, alunos: d.alunos, enc: d.enc, duvidas: r[0] || X.duvidas, comentarios: r[1] ? r[1].filter(function (c) { return !c.is_admin; }).slice(0, 80).map(function (c) { var z = r[1].filter(function (y) { return y.is_admin && y.lesson_id === c.lesson_id && y.created_at > c.created_at; }).pop(); return Object.assign({ aula: t[c.lesson_id], resposta: z && z.body }, c); }) : X.comentarios };
    }
    await lePar(); une(); if (!BANCO) orcs = ld('nv_prof_orc', []); LE = 1; pontos(); if (pronto) pronto();
    if (fim && pronto) { try { await prazo(fim, 60000); } catch (e) {} }
    try { await contas(); await Promise.all([fotos(), compras()]); } catch (e) {}
    if (BANCO) { var o = await _sb.from('orcamentos').select('id,dados,criado_em,visto_em,mentoria_id').order('criado_em', { ascending: false }).limit(60); if (!o.error) orcs = (o.data || []).map(function (x) { return Object.assign({}, x.dados, { id: x.id, d: ymd(new Date(x.criado_em)), visto: x.visto_em, al: x.mentoria_id }); }); }
  }
  /* cadastros repetidos da mesma pessoa viram um só na tela; no banco os dois continuam lá, nada é apagado.
     Sozinho, só junta quando o e-mail é o mesmo. Nome parecido vira pergunta em Alunos, e a resposta fica no login do professor (vale em qualquer aparelho). */
  var PAR = null, SUG = [], semP = function (n) { return low(n).normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9]+/).filter(function (x) { return x.length > 1; }); };
  var hor = function (a) { var d = [].concat(a.dias || []).slice().sort().join(); return d && a.hora ? d + ' ' + String(a.hora).slice(0, 5) : ''; }, cabe = function (a, b) { return a.tipo === b.tipo && (!hor(a) || !hor(b) || hor(a) === hor(b)); };
  async function lePar() { if (PAR) return; var u = null; try { u = (await prazo(_sb.auth.getUser(), 8000)).data.user; } catch (e) {} var m = u && u.user_metadata && u.user_metadata.nv_par || ld('nv_par', {}); PAR = { j: m.j || {}, n: m.n || [] }; }
  async function gravaPar() { sv('nv_par', PAR); try { var r = await _sb.auth.updateUser({ data: { nv_par: PAR } }); if (r.error) throw r.error; } catch (e) { aviso('Ficou só neste aparelho'); } }
  function funde(a, b) {   /* a fica; b só preenche o que falta em a */
    var n = Object.assign({}, a), v = function (x) { return x == null || x === '' || (Array.isArray(x) && !x.length); }; Object.keys(b).forEach(function (k) { if (v(n[k]) && !v(b[k])) n[k] = b[k]; }); if (!hor(a) && hor(b)) ['dias', 'hora', 'inicio', 'fim'].forEach(function (k) { if (!v(b[k])) n[k] = b[k]; });
    n.ativo = a.ativo !== false || b.ativo !== false; n.juntos = (a.juntos || []).concat(b.juntos || [], b.id); X.enc = X.enc.map(function (e) { return e.mentoria_id === b.id ? Object.assign({}, e, { mentoria_id: a.id }) : e; }); X.alunos = X.alunos.filter(function (x) { return x !== b; }).map(function (x) { return x === a ? n : x; });
  }
  /* fica quem tem a sala do aluno: ativo, com e-mail e com mais aulas, nesta ordem */
  function melhor(a, b) { var p = function (x) { return (x.ativo !== false ? 1e6 : 0) + ((x.emails || []).length ? 1e5 : 0) + X.enc.filter(function (e) { return e.mentoria_id === x.id; }).length; }; return p(b) > p(a) ? [b, a] : [a, b]; }
  function une() {
    var mexeu = true, por = function (id) { return X.alunos.filter(function (a) { return a.id === id || (a.juntos || []).indexOf(id) >= 0; })[0]; };
    Object.keys(PAR.j).forEach(function (k) { var a = por(PAR.j[k]), b = por(k); if (a && b && a !== b && a.tipo === b.tipo) funde.apply(null, melhor(a, b)); });
    while (mexeu) { mexeu = false; var l = X.alunos.filter(function (a) { return !a.live_id && (a.emails || []).length; }); for (var i = 0; i < l.length && !mexeu; i++) for (var j = i + 1; j < l.length && !mexeu; j++) { var ea = l[i].emails.map(low).sort().join(), eb = l[j].emails.map(low).sort().join(); if (ea === eb && cabe(l[i], l[j])) { funde.apply(null, melhor(l[i], l[j])); mexeu = true; } } }
    SUG = []; var o = ativos(); o.forEach(function (a, i) { o.slice(i + 1).forEach(function (b) { if (!cabe(a, b) || PAR.n.indexOf([a.id, b.id].sort().join('|')) >= 0) return; if ((a.emails || []).length && (b.emails || []).length && a.tipo === 'particular') return; var x = semP(a.nome), y = semP(b.nome), c = x.length <= y.length ? [x, y] : [y, x]; if ((c[0].length && c[0].every(function (w) { return c[1].indexOf(w) >= 0; })) || (a.tipo !== 'particular' && hor(a) && hor(a) === hor(b))) SUG.push(melhor(a, b)); }); });
  }
  /* a conta de cada aluno, pelo e-mail da mentoria (o login grava o e-mail ao entrar) */
  async function contas() {
    var m = {}, bota = function (e, u) { e = low(e); if (!e || !u) return; m[e] = m[e] || u; EM[u] = EM[u] || e; };
    X.alunos.forEach(function (a) { (a.contas || []).forEach(function (c) { bota(c.email, c.id); }); });
    if (EU.admin && ADC) { var c = await _sb.rpc('adm_contas'); if (c.error) { if (/^(PGRST202|42883)$/.test(c.error.code || '')) ADC = 0; } else (c.data || []).forEach(function (x) { bota(x.email, x.id); }); }   /* supabase/RODAR-25-FOTOS.sql */
    if (EU.admin) try { var r = await _sb.from('mi_ultimo_acesso').select('user_id,email').limit(2000); (r.data || []).forEach(function (x) { bota(x.email, x.user_id); }); r = await _sb.from('mi_questions').select('user_id,user_email').not('user_email', 'is', null).limit(1000); (r.data || []).forEach(function (x) { bota(x.user_email, x.user_id); }); } catch (e) {}
    var falta = function () { return ativos().filter(function (a) { return !(a.emails || []).some(function (e) { return m[low(e)]; }); }); };
    /* quem ainda não foi achado: a lista de logins (só existe no endereço oficial) e, por último, o nome completo igualzinho ao da conta */
    if (EU.admin && LOG !== 0 && falta().some(function (a) { return (a.emails || []).length; })) { try { if (!LOG) { var t = (await _sb.auth.getSession()).data.session, f = await fetch('/.netlify/functions/membros-admin', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (t ? t.access_token : '') }, body: JSON.stringify({ path: '/auth/v1/admin/users?page=1&per_page=1000', method: 'GET' }) }); LOG = f.ok ? (await f.json()).users || 0 : 0; } } catch (e) { LOG = 0; } (LOG || []).forEach(function (u) { bota(u.email, u.id); }); }
    var fa = falta(), nm = {}; if (EU.admin && fa.length) { if (!NOM) { var pf = await _sb.from('mi_perfis').select('user_id,nome').limit(1000); NOM = pf.data || []; } NOM.forEach(function (x) { var n = low(x.nome); (nm[n] = nm[n] || []).push(x.user_id); }); }
    CT = {}; X.alunos.forEach(function (a) { CT[a.id] = (a.emails || []).map(function (e) { return m[low(e)]; }).filter(Boolean); var n = low(a.nome); if (!CT[a.id].length && a.tipo === 'particular' && / /.test(n) && (nm[n] || []).length === 1) CT[a.id] = nm[n]; });
  }
  /* plano de cada aluno: pelas compras (a mesma conta do Modo administrador). Outro professor não lê compras: usa o plano que a conta do aluno grava ao entrar */
  async function compras() {
    if (!EU.admin || Date.now() - CPT < 6e5) return; var l = {}, n = {}; X.alunos.forEach(function (a) { (a.emails || []).forEach(function (e) { if (e) l[low(e)] = 1; }); }); X.duvidas.concat(X.comentarios).forEach(function (x) { if (EM[x.user_id]) l[EM[x.user_id]] = 1; }); l = Object.keys(l);
    for (var i = 0; i < l.length; i += 40) { var r = await _sb.from('compras').select('pedido,email,produto,created_at').or(l.slice(i, i + 40).map(function (e) { return 'email.ilike."' + e.replace(/["\\]/g, '') + '"'; }).join(',')); if (r.error) return; (r.data || []).forEach(function (c) { var e = low(c.email); (n[e] = n[e] || []).push(c); }); } CP = n; CPT = Date.now();
  }
  var ORDEM = ['genio', 'inteligente', 'eom'], NPL = { genio: 'Gênio', inteligente: 'Inteligente', eom: 'English on Mission' }, maior = function (l) { return ORDEM.filter(function (k) { return l.indexOf(k) >= 0; })[0] || ''; };
  function planoE(e) { var l = CP[low(e)], G = W.EBG_ALUNOS, k; if (!l || !G) return null; k = G.plano({ email: e }, l).k; if (k !== 'gratis') return k; k = G.plano({ email: e }, l.map(function (c) { return Object.assign({}, c, { created_at: null }); })).k; return k === 'gratis' ? null : ''; }   /* '' = o plano venceu */
  function planoU(u) { var k = EM[u] ? planoE(EM[u]) : null; return k === null ? maior(String(PP[u] || '').split(',')) : k; }
  function planoA(a) { return a.live_id ? '' : maior((a.emails || []).map(planoE).concat((CT[a.id] || []).map(planoU))); }   /* casal e turma: vale o maior */
  var anel = function (k) { return ' an a-' + (k || 'x'); };
  /* a foto é sempre a da conta do aluno. A cada volta só pergunta quem trocou, e baixa só essas (a imagem é pesada) */
  async function fotos() {
    var ids = {}; Object.keys(CT).forEach(function (k) { CT[k].forEach(function (i) { ids[i] = 1; }); }); X.duvidas.concat(X.comentarios).forEach(function (x) { if (x.user_id) ids[x.user_id] = 1; }); ids = Object.keys(ids);
    var tr = []; for (var i = 0; i < ids.length; i += 80) { var r = await _sb.from('mi_perfis').select('user_id,status,atualizado,plano').in('user_id', ids.slice(i, i + 80)); if (r.error) return; (r.data || []).forEach(function (x) { PP[x.user_id] = x.plano; var v = x.status + x.atualizado; if (FV[x.user_id] === v) return; if (/^re(prov|jeit)ada$/.test(x.status)) { FT[x.user_id] = ''; FV[x.user_id] = v; } else tr.push([x.user_id, v]); }); }
    for (i = 0; i < tr.length; i += 30) { var l = tr.slice(i, i + 30), f = await _sb.from('mi_perfis').select('user_id,foto').in('user_id', l.map(function (x) { return x[0]; })); if (f.error) return; (f.data || []).forEach(function (x) { FT[x.user_id] = x.foto || ''; }); l.forEach(function (x) { FV[x[0]] = x[1]; }); }
  }
  var gente = function () { return X.alunos.filter(function (a) { return !a.live_id; }); }, ativos = function () { return gente().filter(function (a) { return a.ativo !== false; }); };
  var aluno = function (id) { return X.alunos.filter(function (a) { return a.id === id; })[0]; }, encDe = function (a) { return X.enc.filter(function (e) { return e.mentoria_id === a.id; }); };
  var dt = function (x) { return M().dt(x instanceof Date ? x.toISOString() : x); };
  function agenda(dias) {
    var l = [], ag = Date.now(), fim = ag + dias * 864e5;
    X.alunos.forEach(function (a) { if (a.ativo === false) return; encDe(a).forEach(function (e) { var t = +new Date(e.inicio); if (e.status === 'confirmado' && t > ag - 90 * 6e4 && t < fim) l.push({ a: a, t: t }); }); M().fixos(a, 8).forEach(function (f) { if (+f < fim && !l.some(function (y) { return y.a === a && Math.abs(y.t - f) < 36e5; })) l.push({ a: a, t: +f }); }); });
    return l.sort(function (x, y) { return x.t - y.t; });
  }
  var pedidos = function () { return X.enc.filter(function (e) { return e.status === 'pedido' && aluno(e.mentoria_id); }).sort(function (a, b) { return new Date(a.inicio) - new Date(b.inicio); }); };
  /* plano que acaba neste mês ou no que vem */
  function acabando() { var h = new Date(), a = h.getFullYear() * 12 + h.getMonth(); return ativos().filter(function (x) { if (!x.fim) return false; var m = +x.fim.slice(0, 4) * 12 + +x.fim.slice(5, 7) - 1 - a; return m === 0 || m === 1; }); }
  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var duvN = function () { return X.duvidas.filter(function (q) { return !q.answer; }); };

  /* ───────── moldura ───────── */
  var ABAS = [['inicio', 'home', 'Início'], ['cal', 'calendario', 'Calendário'], ['alunos', 'pessoas', 'Alunos'], ['orc', 'cartao', 'Orçamentos'], ['prod', 'carrinho', 'Produtos'], ['resp', 'pergunta', 'Respostas'], ['com', 'mensagem', 'Comentários']];
  var R = D.createElement('div'); R.id = 'prf';
  R.innerHTML = '<div class="prp-w"><header class="prp-h"><button type="button" class="prp-v" data-prp="volta" aria-label="Voltar">' + ic('esq') + '</button><h1></h1>' + NVT.botao() + '<button type="button" class="prp-eu" data-prp="eu" aria-label="Meu perfil de professor"></button></header><nav class="prp-n" aria-label="Modo professor">' + ABAS.map(function (x) { return '<button type="button" data-prp="aba" data-v="' + x[0] + '" aria-label="' + x[2] + '" title="' + x[2] + '">' + ic(x[1]) + '<span>' + x[2] + '</span><i class="pt" hidden></i></button>'; }).join('') + '</nav><div id="prp-c"></div></div><div id="prp-pe"></div>';
  P.appendChild(R); var C = $('prp-c'), T = { t: 'inicio', id: null }, pilha = [], vez = 0;
  function pontos() { var n = R.querySelector('[data-v="resp"] .pt'), i = R.querySelector('[data-v="inicio"] .pt'); n.hidden = !duvN().length; i.hidden = !pedidos().length; }
  /* foto com a moldura do plano (' an a-genio' em c); ' an a-x' = plano que a gente não sabe: anel neutro */
  function moldura(core, c) { var k = (c || '').match(/ an a-(\w+)/); return k && NV.mf ? NV.mf(core, k[1]) : core; }
  function bola(nome, foto, c) { return moldura('<span class="prp-av ' + (c || '').replace(/ an a-\w+/, '') + '"' + (foto ? ' style="background-image:url(\'' + E(foto) + '\')"' : '') + '>' + (foto ? '' : E(ini(nome))) + '</span>', c); }
  /* sem conta ligada, vale a foto posta na mentoria; com conta e sem foto, as iniciais */
  function fotosA(a) { var c = CT[a.id] || []; return c.length ? c.map(function (i) { return FT[i]; }).filter(Boolean) : a.foto ? [a.foto] : []; }
  function fotoA(a) { return a.live_id ? 'nova/img/live.webp' : fotosA(a)[0] || ''; }
  var av = function (a, c) { c = (c || '') + (a.live_id ? '' : anel(planoA(a))); var f = a.live_id ? [] : fotosA(a); if (f.length > 1) return moldura('<span class="prp-av dup ' + c.replace(/ an a-\w+/, '') + '"><i style="background-image:url(\'' + E(f[0]) + '\')"></i><i style="background-image:url(\'' + E(f[1]) + '\')"></i></span>', c); return bola(a.nome, fotoA(a), c); };
  function vaiPra(t, id, y) { if (T.t === 'com' && t !== 'com') { Object.keys(novos).forEach(function (k) { if (VC && viu(+k)) delete novos[k]; }); aberto1 = 0; } T = { t: t, id: id || null }; pinta(); P.scrollTop = y || 0; }
  function abre(t, id) { pilha.push({ t: T.t, id: T.id, y: P.scrollTop }); vaiPra(t, id); }
  function volta() { var x = pilha.pop(); if (x) return vaiPra(x.t, x.id, x.y); if (T.t !== 'inicio') return vaiPra('inicio'); var b = P.querySelector('.hd [data-mm="inicio"]'); if (b) b.click(); }
  var nada = function (i, t) { return '<div class="prp-0">' + ic(i) + '<b>' + t + '</b></div>'; };
  function pinta() {
    var K = { inicio: inicio, cal: calend, alunos: alunos, aluno: ficha, orc: function () { premium('lista'); }, novo: function () { premium('novo'); }, prod: prod, resp: resp, com: coment }, tit = { inicio: 'Olá, ' + E(n1(sTit(EU && EU.nome))), cal: 'Calendário', alunos: 'Alunos', aluno: '', orc: 'Orçamentos', novo: 'Nova proposta', prod: 'Produtos', resp: 'Respostas', com: 'Comentários' };
    var gd = !!(EU && EU.admin); R.querySelector('.prp-n [data-v="orc"]').style.display = gd ? '' : 'none'; if (!gd && /^(orc|novo)$/.test(T.t)) T = { t: 'inicio', id: null };   /* orçamento é só do Gediel (28/12) */
    if (T.t !== 'cal' && CAL) { CAL.sai(); CAL = null; } R.dataset.t = T.t; R.querySelector('.prp-h h1').innerHTML = tit[T.t]; R.querySelector('.prp-eu').innerHTML = EU ? bola(sTit(EU.nome), EU.foto) : ''; $('prp-pe').innerHTML = '';
    var on = { aluno: 'alunos', novo: 'orc' }[T.t] || T.t; [].forEach.call(R.querySelectorAll('.prp-n button'), function (b) { b.classList.toggle('on', b.dataset.v === on); if (b.dataset.v === on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    if (LE < 0) { C.innerHTML = '<div class="prp-0">' + ic('calendario') + '<b>Não consegui abrir suas aulas agora</b><button type="button" class="prp-bt" data-prp="denovo">Tentar de novo</button></div>'; return; }
    if (!EU || (!LE && !/^(prod|orc|novo)$/.test(T.t))) { C.innerHTML = '<div class="prp-ld" role="status" aria-label="Carregando"><i></i><i></i><i></i></div>'; return; } K[T.t]();
  }

  /* ───────── início: a próxima aula primeiro ───────── */
  function inicio() {
    var ag = agenda(7), p = ag[0], h = '';
    if (p) { var ja = p.t < Date.now(); h += '<div class="prp-px"><div class="qx">' + av(p.a, 'g') + '<span><small>' + (ja ? 'Agora' : 'Próxima aula') + '</small><b>' + E(p.a.nome) + '</b><em>' + E(dt(new Date(p.t))) + '</em></span></div><button type="button" class="prp-bt" data-prp="sala" data-id="' + p.a.id + '">' + ic('camera') + 'Entrar na sala</button></div>'; }
    else h += '<div class="prp-px z"><div class="qx">' + ic('calendario') + '<span><b>Semana livre</b><em>Nenhuma aula nos próximos 7 dias</em></span></div></div>';
    h += particular();
    h += '<div class="prp-at i">' + (EU.admin ? '<button type="button" data-prp="teste"><span>' + ic('camera') + '</span><b>Sala de teste</b></button><button type="button" data-prp="cria"><span>' + ic('mais1') + '</span><b>Criar sala</b></button>' : '') + '<button type="button" data-prp="jogos"><span>' + ic('jogos') + '</span><b>Jogos pra aula</b></button><button type="button" data-prp="novo"><span>' + ic('cartao') + '</span><b>Fazer orçamento</b></button><button type="button" data-prp="aba" data-v="prod"><span>' + ic('compartilhar') + '</span><b>Enviar produto</b></button>' + '</div>';
    var es = [];
    var nr = duvN().length; if (nr) es.push('<button type="button" class="prp-li" data-prp="aba" data-v="resp"><span class="prp-ic">' + ic('pergunta') + '</span><span class="tx"><b>' + nr + (nr > 1 ? ' dúvidas' : ' dúvida') + ' sem resposta</b></span>' + ic('dir') + '</button>');
    acabando().forEach(function (a) { es.push('<div class="prp-li pd">' + av(a) + '<span class="tx"><b>' + E(a.nome) + '</b><small>Plano acaba em ' + MESES[+a.fim.slice(5, 7) - 1] + '</small></span><button type="button" class="prp-ok" data-prp="renova" data-id="' + a.id + '">Renovar</button></div>'); });
    h += '<h2>Esperando você</h2>' + (es.length ? '<div class="prp-l">' + es.join('') + '</div>' : '<p class="prp-em">' + ic('okc') + 'Tudo em dia</p>');
    if (ag.length > 1) h += '<h2>Sua semana</h2><div class="prp-l">' + ag.slice(1, 8).map(function (x) { return '<button type="button" class="prp-li" data-prp="' + (x.a.live_id ? 'sala' : 'aluno') + '" data-id="' + x.a.id + '">' + av(x.a) + '<span class="tx"><b>' + E(x.a.nome) + '</b><small>' + E(dt(new Date(x.t))) + '</small></span>' + ic(x.a.live_id ? 'camera' : 'dir') + '</button>'; }).join('') + '</div>';
    C.innerHTML = h;
  }
  /* pedidos do Marcar aula: precisa conversar (esperando o professor) ou aprovada (confirmada e ainda por vir) */
  function particular() {
    var l = pedidos().concat(X.enc.filter(function (e) { return e.status === 'confirmado' && e.email && aluno(e.mentoria_id) && new Date(e.inicio) > Date.now(); }).sort(function (a, b) { return new Date(a.inicio) - new Date(b.inicio); })).slice(0, 5);
    return '<div class="prp-pa"><div class="t">' + ic('agendar') + '<b>Aula particular</b>' + (l.length ? '' : '<span>Nenhum pedido</span>') + '</div>' + l.map(function (e) { var a = aluno(e.mentoria_id), p = e.status === 'pedido'; return '<button type="button" data-prp="pedido" data-id="' + e.id + '">' + av(a) + '<span class="tx"><b>' + E(a.nome) + '</b><small>' + E(dt(e.inicio)) + '</small></span><em class="' + (p ? 'c' : 's') + '">' + (p ? 'Precisa conversar' : 'Aprovada') + '</em></button>'; }).join('') + '</div>';
  }
  function verPedido(id) {
    var e = X.enc.filter(function (x) { return x.id === id; })[0], a = e && aluno(e.mentoria_id); if (!a) return; var p = e.status === 'pedido';
    NV.folha('<div class="prp-ph">' + av(a, 'g') + '<div><h2>' + E(a.nome) + '</h2><p>' + E(dt(e.inicio)) + (e.tipo ? '<br>' + E(e.tipo) : '') + '</p></div></div>' + (a.whatsapp ? '<button type="button" class="nv-btn wa" data-prp="zapa" data-id="' + a.id + '">' + NV.marca('whatsapp') + '<span>Conversar</span></button>' : '') + '<div class="prp-2">' + (p ? '<button type="button" class="prp-b2" data-prp="nao" data-id="' + e.id + '">' + ic('x') + 'Recusar</button><button type="button" class="prp-b2 ok" data-prp="sim" data-id="' + e.id + '">' + ic('check') + 'Aprovar</button>' : '<button type="button" class="prp-b2" data-prp="aluno" data-id="' + a.id + '">' + ic('pessoa') + 'Ver aluno</button><button type="button" class="prp-b2 ok" data-prp="sala" data-id="' + a.id + '">' + ic('camera') + 'Sala</button>') + '</div>', 'fo-prp', 'Aula particular');
  }
  /* jogos do professor (nova/prof-jogos): a página abre por cima e o Voltar dela traz de volta pra cá */
  window.EBG_PROF_JOGOS = { abre: function () { var o = $('pjg'); if (!o) { o = D.createElement('div'); o.id = 'pjg'; o.innerHTML = '<iframe title="Jogos pra aula" src="jogos-professor.html" allow="autoplay; fullscreen; clipboard-write"></iframe>'; D.body.appendChild(o); } o.classList.add('on'); D.documentElement.style.overflow = 'hidden'; var f = o.firstChild; try { f.contentWindow.focus(); } catch (e) {} }, fecha: function () { var o = $('pjg'); if (o) o.classList.remove('on'); D.documentElement.style.overflow = ''; } };
  /* sala por cima da tela. Só dá pra concluir a mentoria saindo dela: Voltar pergunta se conclui ou só sai */
  var SL = null, saiu = 0;
  function abreSala(url, a) {
    var o = $('mt-ov'); if (!o) { o = D.createElement('div'); o.id = 'mt-ov'; o.innerHTML = '<div class="bar"><button type="button" data-mt="fechar">← Voltar</button><b></b><a target="_blank" rel="noopener" data-mt="fora">Abrir em outra aba ↗</a></div><iframe title="Sala de mentoria" allow="camera *; microphone *; display-capture *; autoplay; fullscreen; clipboard-write"></iframe>'; D.body.appendChild(o); }
    o.querySelector('b').textContent = a.id ? 'Sala · ' + a.nome : a.nome; o.querySelector('a').href = url; o.querySelector('iframe').src = url; o.classList.add('on'); SL = a.id;
  }
  function fechaSala() { var b = D.querySelector('#mt-ov.on [data-mt="fechar"]'); SL = null; if (b) { saiu = 1; b.click(); saiu = 0; } }
  D.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-mt]'); if (!t) return; var k = t.dataset.mt; if (k === 'prof') SL = t.dataset.id; else if (k === 'minha' || k === 'entrar') SL = null;
    if (k !== 'fechar' || saiu || !SL || !t.closest('#mt-ov')) return; var a = aluno(SL) || (M() ? M().dados().alunos : []).filter(function (x) { return x.id === SL; })[0], F = W.EBG_MDASH_FONTE; if (!a || !F || !W.EBG_MDASH) return;
    e.stopImmediatePropagation(); e.preventDefault(); if (!F.prs) { F.prs = 1; var c = F.concluir; F.concluir = async function () { var r = await c.apply(F, arguments); fechaSala(); return r; }; F.sairSala = fechaSala; }
    /* Ponte: pede o Sair da própria sala (nota, relatório no meio da tela e envio pro aluno); se a sala não responder, usa o Concluir daqui */
    var fr = D.querySelector('#mt-ov iframe'), resp = 0; PONTE = function () { resp = 1; };
    try { fr.contentWindow.postMessage({ ponte: 'sair' }, CEN); } catch (x) {}
    setTimeout(function () { if (!resp && PONTE) { PONTE = null; EBG_MDASH.sair(a); } }, 2500);
  }, true);
  /* a sala avisa: abriu o relatório (fica nela) ou já saiu (fecha a moldura) */
  var PONTE = null;
  W.addEventListener('message', function (e) {
    if (e.origin !== CEN || !e.data || !e.data.ponte) return;
    if (PONTE) { PONTE(); PONTE = null; }
    if (e.data.ponte === 'ponte:saiu') fechaSala();
  });
  async function sala(a) {
    if (!a) return; if (a.live_id) return M().entrarLive(a.live_id);
    if (EU.admin) { var b = D.createElement('button'); b.dataset.mt = 'prof'; b.dataset.id = a.id; b.hidden = true; b.className = 'mt-al'; P.appendChild(b); b.click(); b.remove(); return; }
    if (!a.k) return aviso('A sala ainda está sendo preparada'); abreSala(linkSala(a), a);
  }
  /* salas sem aluno: a de teste (sempre a mesma, só do professor) e as criadas pra um propósito, com link de convidado.
     Abrem direto, sem passar pela lista de salas da Central. Só o login do administrador abre sala lá. */
  var CEN = 'https://gedielcentral.netlify.app', salas = function () { return ld('nv_prof_salas', []); };
  async function tok() { var s = (await _sb.auth.getSession()).data.session; return s ? s.access_token : ''; }
  async function abreLivre(sl, nome) { var t = await tok(); if (!t) return aviso('Entre de novo na área pra abrir a sala'); abreSala(CEN + '/sala.html?sala=' + sl + '&livre&prof#t=' + t, { nome: nome, id: null }); }
  function criaSala() {
    var l = salas(); NV.folha('<h2>Criar sala</h2><form id="prp-cs" class="prp-fm"><label><span>Pra quê?</span><input name="n" maxlength="40" required autocomplete="off" placeholder="Reunião com o Marcos"></label><button type="submit" class="nv-btn">Criar</button></form>' +
      (l.length ? '<h3 class="cv-h">Salas criadas</h3><div class="prp-l">' + l.map(function (x, i) { return '<button type="button" class="prp-li" data-prp="versala" data-v="' + i + '"><span class="prp-ic">' + ic('camera') + '</span><span class="tx"><b>' + E(x.n) + '</b></span>' + ic('dir') + '</button>'; }).join('') + '</div>' : ''), 'fo-prp', 'Criar sala');
  }
  function verSala(i) {
    var x = salas()[i]; if (!x) return; NV.folha('<div class="prp-ph"><span class="prp-ic">' + ic('camera') + '</span><div><h2>' + E(x.n) + '</h2></div></div><button type="button" class="nv-btn" data-prp="entrasala" data-v="' + i + '">Entrar na sala</button><div class="prp-2"><button type="button" class="prp-b2" data-prp="linksala" data-v="' + i + '">' + ic('link') + 'Link do convidado</button><button type="button" class="prp-b2" data-prp="tirasala" data-v="' + i + '">' + ic('lixo') + 'Tirar da lista</button></div>', 'fo-prp', x.n);
  }
  async function novaSala(n) {
    var sl = low(n).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 28) + '-' + Math.random().toString(36).slice(2, 8), t = await tok(), k = '';
    try { var r = await prazo(fetch(CEN + '/api/sala?action=link&sala=' + sl, { headers: { Authorization: 'Bearer ' + t } }), 12000), d = await r.json(); k = r.ok && d.k || ''; } catch (e) {} if (!k) return aviso('Não criou agora. Tenta de novo.');
    sv('nv_prof_salas', [{ n: n, s: sl, k: k }].concat(salas()).slice(0, 8)); verSala(0);
  }
  /* relatórios abertos pelo professor: sem compras e sem o botão de gerenciar, que são do administrador */
  function anelRel() {
    var s = $('prp-anr') || D.head.appendChild(Object.assign(D.createElement('style'), { id: 'prp-anr' })), CO = { genio: '#e2a41c', inteligente: '#3b7bff', eom: '#1f9d63' };
    s.textContent = gente().map(function (a) { var k = planoA(a); return k ? '.prp-on #md-root [data-id="' + a.id + '"] .md-av,.prp-on #md-root[data-al="' + a.id + '"] .md-hero .md-av{outline:3.5px solid ' + CO[k] + ';outline-offset:3px;box-shadow:none}' : ''; }).join('');
  }
  D.addEventListener('click', function (e) { var t = e.target.closest && e.target.closest('#md-root [data-md="aluno"][data-id]'); if (t) $('md-root').dataset.al = t.dataset.id; }, true);
  function semAdm() {
    var F = W.EBG_MDASH_FONTE; if (!F || F.prp) return; F.prp = 1; var g = F.ficha, d = F.dados, b = F.gerenciar, on = function () { return D.body.classList.contains('prp-on'); };
    F.ficha = async function (a) { var r = await g.apply(F, arguments); if (on()) { var f = fotoA(a); r.compras = []; r.foto = f; (r.gerados || []).forEach(function (x) { if (x.dados && x.dados.aluno) x.dados.aluno.foto = f; }); } return r; }; F.dados = function () { return on() ? { alunos: gente().map(function (a) { return Object.assign({}, a, { foto: fotoA(a) }); }), enc: X.enc, ok: X.ok } : d.apply(F, arguments); };
    var ms = F.minhaSala; Object.defineProperty(F, 'minhaSala', { get: function () { return on() ? null : ms; }, set: function (x) { ms = x; } });
    Object.defineProperty(F, 'gerenciar', { get: function () { return on() ? null : b; } });
  }
  var linkSala = function (a) { return a.k ? 'https://gedielcentral.netlify.app/sala.html?sala=' + encodeURIComponent(a.sala) + '&k=' + encodeURIComponent(a.k) : ''; };
  async function encontro(id, st) { var r = await _sb.from('mi_mentoria_encontros').update({ status: st }).eq('id', id).select('id'); if (r.error || !(r.data || []).length) return aviso('Não salvou. Tenta de novo.'); X.enc.forEach(function (e) { if (e.id === id) e.status = st; }); aviso(st === 'confirmado' ? 'Aula confirmada' : st === 'cancelado' ? 'Pedido recusado' : 'Salvo', 1); pontos(); pinta(); }

  /* ───────── calendário (nova/calendario.js) ───────── */
  var CAL = null, UID = null;
  function calend() {
    if (CAL) return CAL.pinta(); if (!W.EBG_CAL) return void (C.innerHTML = nada('calendario', 'Não consegui abrir o calendário'));
    if (!UID) { C.innerHTML = '<div class="prp-ld" role="status" aria-label="Carregando"><i></i><i></i></div>'; _sb.auth.getSession().then(function (r) { UID = r.data.session.user.id; if (T.t === 'cal' && !CAL) calend(); }); return; }
    C.innerHTML = '<div></div>';
    CAL = EBG_CAL({ host: C.lastElementChild, dono: { id: UID, eu: UID, nome: EU.nome }, fora: EU.admin ? 'central' : 'google', manda: EU.admin, alunos: function () { return X.alunos; }, enc: function () { return X.enc; }, av: av, novaAula: marcaAula,
      toca: function (x, q, r) {
        if (x.st === 'pedido') return verPedido(x.enc.id); var a = x.a;
        NV.folha('<div class="prp-ph">' + av(a, 'g') + '<div><h2>' + E(a.nome) + '</h2><p>' + q + '<br>' + r + '</p></div></div><button type="button" class="nv-btn" data-prp="sala" data-id="' + a.id + '">Entrar na sala</button>' + (a.live_id ? '' : '<button type="button" class="prp-b2" data-prp="aluno" data-id="' + a.id + '">' + ic('pessoa') + '<span>Ver aluno</span></button>'), 'fo-prp', a.nome);
      } });
  }
  async function marcaAula(id, q) {
    var r = await _sb.from('mi_mentoria_encontros').insert({ mentoria_id: id, inicio: q.toISOString(), status: 'confirmado' }).select().single(); if (r.error) { aviso('Não marcou. Tenta de novo.'); return false; } X.enc.push(r.data); aviso('Aula marcada', 1); return true;
  }

  /* ───────── alunos ───────── */
  var TP = { particular: 'Individual', casal: 'Casal', turma: 'Turma' }, filtroA = 'on';
  function alunos() {
    var on = ativos(), off = gente().filter(function (a) { return a.ativo === false; }), l = filtroA === 'off' ? off : on, ag = agenda(28);
    C.innerHTML = (filtroA === 'on' ? SUG.map(function (p, i) { return '<div class="prp-dp"><div class="qx">' + av(p[0]) + av(p[1]) + '</div><p>' + (p[0].tipo === 'turma' ? 'É a mesma turma?' : p[0].tipo === 'casal' ? 'É o mesmo casal?' : 'É a mesma pessoa?') + '<b>' + E(p[0].nome) + '</b><b>' + E(p[1].nome) + '</b></p><div class="bt"><button type="button" class="prp-ok" data-prp="une" data-v="' + i + '">Juntar</button><button type="button" class="prp-ok n" data-prp="naoe" data-v="' + i + '">Não</button></div></div>'; }).join('') : '') + (off.length ? '<div class="prp-pl"><button type="button" data-prp="fa" data-v="on" class="' + (filtroA === 'on' ? 'on' : '') + '">Ativos</button><button type="button" data-prp="fa" data-v="off" class="' + (filtroA === 'off' ? 'on' : '') + '">Pausados</button></div>' : '') +
      (l.length ? '<p class="prp-lg">' + ORDEM.map(function (k) { return '<span class="a-' + k + '">' + NPL[k] + '</span>'; }).join('') + '</p><div class="prp-g">' + l.map(function (a) { var p = ag.filter(function (x) { return x.a === a; })[0]; return '<button type="button" class="prp-al" data-prp="aluno" data-id="' + a.id + '">' + av(a, 'm') + '<b>' + E(a.nome) + '</b><small>' + (p ? E(dt(new Date(p.t))) : TP[a.tipo] || '') + '</small></button>'; }).join('') + '</div>' : nada('pessoas', EU.admin ? 'Nenhum aluno aqui' : 'Seus alunos aparecem aqui quando a mentoria começar'));
  }
  function ficha() {
    var a = aluno(T.id); if (!a) return vaiPra('alunos'); var f = M().fixos(a, 1)[0], enc = encDe(a), feitos = enc.filter(function (e) { return e.status === 'feito'; }).length, ac = function (k, i, t) { return '<button type="button" data-prp="' + k + '" data-id="' + a.id + '"><span>' + ic(i) + '</span><b>' + t + '</b></button>'; };
    var ST = { pedido: 'Pedido', confirmado: 'Confirmada', feito: 'Feita', cancelado: 'Cancelada' }, prox = enc.filter(function (e) { return e.status !== 'cancelado'; }).sort(function (x, y) { return new Date(y.inicio) - new Date(x.inicio); }).slice(0, 8);
    var k = planoA(a), n = function (t, v) { return v ? '<li>' + ic(t) + '<span><b>' + E(v) + '</b></span></li>' : ''; };
    C.innerHTML = '<div class="cv"><aside><div class="cv-c">' + av(a, 'cvf') + '<div class="cv-t"><h2>' + E(a.nome) + '</h2><p class="cv-e">' + (k ? '<span class="a-' + k + '">' + NPL[k] + '</span>' : '') + '<span>' + (TP[a.tipo] || '') + '</span></p></div><div class="cv-r"></div>' + (f ? '<p class="px">' + ic('calendario') + '<span>' + E(dt(f)) + '</span></p>' : '') + '</div>' +
      '<div class="prp-at f">' + ac('sala', 'camera', 'Entrar na sala') + ac('zapa', 'conversa', 'WhatsApp') + (EU.admin ? ac('renova', 'cartao', 'Orçamento') : '') + (W.EBG_MDASH ? ac('relat', 'grafico', 'Relatórios') : '') + ac('link', 'link', 'Link da sala') + ac('marca', 'mais1', 'Marcar aula') + '</div></aside><section><div class="cv-d"></div>' +
      (a.resumo || a.notas ? '<ul class="cv-l u">' + (a.resumo ? '<li>' + ic('livro') + '<span><small>Última aula</small><p>' + E(a.resumo) + '</p></span></li>' : '') + (a.notas ? '<li>' + ic('nota') + '<span><small>Suas anotações</small><p>' + E(a.notas) + '</p></span></li>' : '') + '</ul>' : '') +
      (prox.length ? '<h2>Aulas</h2><div class="prp-l">' + prox.map(function (e) { var pas = e.status === 'confirmado' && new Date(e.inicio) < Date.now(); return '<div class="prp-li"><span class="prp-ic">' + ic(e.status === 'feito' ? 'okc' : 'calendario') + '</span><span class="tx"><b>' + E(dt(e.inicio)) + '</b><small>' + ST[e.status] + '</small></span>' + (e.status === 'pedido' ? '<button type="button" class="prp-ok" data-prp="sim" data-id="' + e.id + '">Confirmar</button>' : pas ? '<button type="button" class="prp-ok" data-prp="feita" data-id="' + e.id + '">Foi feita</button>' : '') + '</div>'; }).join('') + '</div>' : '') +
      (PAR && (a.juntos || []).some(function (x) { return PAR.j[x] || PAR.j[a.id]; }) ? '<button type="button" class="cv-sp" data-prp="separa" data-id="' + a.id + '">Separar os cadastros juntados</button>' : '') + '</section></div>';
    if (W.EBG_CV) EBG_CV(C.querySelector('.cv-d'), C.querySelector('.cv-r'), { a: a, contas: CT[a.id] || [], admin: EU.admin, feitas: feitos, bola: function (p) { return bola(p.nome, FT[p.id], anel(planoU(p.id))); } });
  }
  D.addEventListener('submit', async function (e) {
    var f = e.target.closest('#prp-cs'); if (f) { e.preventDefault(); var ns = f.elements.n.value.replace(/\s+/g, ' ').trim(), bs = f.querySelector('.nv-btn'); if (ns.length < 2) return f.elements.n.focus(); bs.disabled = true; await novaSala(ns); bs.disabled = false; return; }
    f = e.target.closest('#prp-mc'); if (f) { e.preventDefault(); var i = f.elements.q.value; if (!i) return; if (await marcaAula(f.dataset.id, new Date(i))) { NV.fechaFolha(); pinta(); } return; }
    f = e.target.closest('#prp-me'); if (f) { e.preventDefault(); var n = f.elements.n.value.replace(/\s+/g, ' ').trim(), w = f.elements.w.value.replace(/\D/g, ''); if (n.length < 2) return f.elements.n.focus(); if (w && w.length < 12) w = '55' + w; if (w && (w.length < 12 || w.length > 15)) return aviso('Confira o WhatsApp com DDD');
      try { if (BANCO) await rpc('prof_salvar_eu', { p_nome: n, p_whatsapp: w }); else sv('nv_prof_eu', { nome: n, whatsapp: w }); EU.nome = n; EU.whatsapp = w; NV.fechaFolha(); aviso('Salvo', 1); pinta(); } catch (x) { aviso('Não salvou. Tenta de novo.'); } }
  });
  function perfil() { NV.folha('<div class="prp-fh">' + bola(sTit(EU.nome), EU.foto, 'gg') + '</div><form id="prp-me" class="prp-fm"><label><span>Como você assina</span><input name="n" maxlength="60" value="' + E(EU.nome) + '" autocomplete="name"></label><label><span>WhatsApp que recebe os alunos</span><input name="w" inputmode="tel" maxlength="20" value="' + E(EU.whatsapp) + '" autocomplete="tel"></label><button type="submit" class="nv-btn">Salvar</button></form>', 'fo-prp', 'Meu perfil de professor'); }

  /* ───────── respostas: só as dúvidas mandadas pro professor, assinadas com o nome do professor ───────── */
  var filtroR = 'esp';
  function resp() {
    var l = X.duvidas.map(function (q) { return { k: 'd', id: q.id, u: q.user_id, n: q.user_name, t: String(q.body).replace(/\n?\[\[img:[^\]]*\]\]/g, ' [foto]').replace(/^\[[^\]\[]{2,20}\] /, ''), o: 'Dúvida', em: q.created_at, r: q.answer }; }).filter(function (x) { return filtroR === 'esp' ? !x.r : x.r; }).sort(function (a, b) { return new Date(b.em) - new Date(a.em); }).slice(0, 40);
    C.innerHTML = '<div class="prp-pl"><button type="button" data-prp="fr" data-v="esp" class="' + (filtroR === 'esp' ? 'on' : '') + '">Esperando</button><button type="button" data-prp="fr" data-v="ok" class="' + (filtroR === 'ok' ? 'on' : '') + '">Respondidas</button></div>' + (l.length ? '<div class="prp-l">' + l.map(function (x) { return '<div class="prp-ms"><div class="qx">' + bola(x.n, FT[x.u], anel(planoU(x.u))) + '<span class="tx"><b>' + E(x.n) + '</b><small>' + E(x.o) + '</small></span></div><p>' + E(x.t) + '</p>' + (x.r ? '<div class="rs">' + E(x.r) + '</div>' : '<div class="prp-rs"><textarea rows="1" maxlength="2000" aria-label="Responder ' + E(x.n) + '" placeholder="Responder"></textarea><button type="button" data-prp="env" data-k="' + x.k + '" data-id="' + x.id + '" aria-label="Enviar">' + ic('seta-c') + '</button></div>') + '</div>'; }).join('') + '</div>' : nada(filtroR === 'esp' ? 'okc' : 'conversa', filtroR === 'esp' ? 'Tudo respondido' : 'Nada por aqui ainda'));
  }
  async function envia(b) {
    var t = b.parentNode.querySelector('textarea'), x = t.value.trim(), id = +b.dataset.id; if (!x) return t.focus(); b.disabled = true;
    try {
      if (b.dataset.k === 'd') { if (BANCO) await rpc('prof_responder', { p_id: id, p_texto: x }); else { var r = await _sb.from('mi_questions').update({ answer: x, answered_at: new Date().toISOString() }).eq('id', id); if (r.error) throw r.error; } X.duvidas.forEach(function (q) { if (q.id === id) q.answer = x; }); }
      else { var c = X.comentarios.filter(function (y) { return y.id === id; })[0]; if (BANCO) await rpc('prof_comentar', { p_id: id, p_texto: x }); else { var u = (await _sb.auth.getUser()).data.user, r2 = await _sb.from('mi_lesson_comments').insert({ lesson_id: c.lesson_id, user_id: u.id, user_name: 'Professor ' + n1(sTit(EU.nome)), body: x, is_admin: true }); if (r2.error) throw r2.error; } c.resposta = x; }
      aviso('Resposta enviada', 1); pontos(); if (b.dataset.k === 'c') { aberto1 = 0; if (T.t === 'com') coment(); } else if (T.t === 'resp') resp();
    } catch (e) { b.disabled = false; aviso('Não enviou. Tenta de novo.'); }
  }

  /* ───────── comentários das aulas: só pra ver. Aparecer na tela já conta como visto e responder é opcional, por isso nunca entram em número nem aviso.
     O visto fica no login do professor (como a aula e a tour), então vale em qualquer aparelho e não precisa de tabela. ───────── */
  var VC = null, novos = {}, aberto1 = 0, gv = 0, olho = null;
  var viu = function (id) { return id <= VC.f || VC.v.indexOf(id) >= 0; };
  function junta(a) { if (a && a.f >= 0) { VC.f = Math.max(VC.f, a.f); (a.v || []).forEach(function (i) { if (VC.v.indexOf(i) < 0) VC.v.push(i); }); } var ids = X.comentarios.map(function (c) { return c.id; }).sort(function (x, y) { return x - y; }); ids.every(function (i) { if (!viu(i)) return false; VC.f = Math.max(VC.f, i); return true; }); VC.v = VC.v.filter(function (i) { return i > VC.f; }).slice(-120); }
  async function vistos() {
    if (VC) return; var u = null; try { u = (await _sb.auth.getUser()).data.user; } catch (e) {} var m = u && u.user_metadata && u.user_metadata.nv_com || ld('nv_com', null); VC = { f: -1, v: [] };
    if (m) return junta(m); var lim = Date.now() - 7 * 864e5; X.comentarios.forEach(function (c) { if (+new Date(c.created_at) < lim) VC.f = Math.max(VC.f, c.id); });   /* primeira vez: o que passou de uma semana já nasce visto */
  }
  function marca(id) { if (viu(id)) return; VC.v.push(id); clearTimeout(gv); gv = setTimeout(grava, 1500); }
  async function grava() { clearTimeout(gv); gv = 0; try { var u = (await _sb.auth.getUser()).data.user; junta(u.user_metadata && u.user_metadata.nv_com); var z = { f: VC.f, v: VC.v }; sv('nv_com', z); await _sb.auth.updateUser({ data: { nv_com: z } }); } catch (e) { sv('nv_com', VC); } }
  D.addEventListener('visibilitychange', function () { if (D.hidden && gv) grava(); });
  async function coment() {
    if (!VC) { await vistos(); if (T.t !== 'com') return; X.comentarios.forEach(function (c) { if (!viu(c.id) && !c.resposta) novos[c.id] = 1; }); } else X.comentarios.forEach(function (c) { if (!viu(c.id) && !c.resposta) novos[c.id] = 1; });
    var l = X.comentarios.slice().sort(function (a, b) { return b.id - a.id; }), nv = l.filter(function (c) { return novos[c.id]; }), vs = l.filter(function (c) { return !novos[c.id]; }).slice(0, 40);
    var card = function (c) { var ab = aberto1 === c.id; return '<div class="prp-ms co' + (novos[c.id] ? ' nv' : '') + (ab ? ' ab' : '') + '" data-c="' + c.id + '"><button type="button" class="to" data-prp="coab" data-id="' + c.id + '" aria-expanded="' + ab + '">' + bola(c.user_name, FT[c.user_id], anel(planoU(c.user_id))) + '<span class="tx"><b>' + E(c.user_name) + '</b><small>' + E(c.aula || 'Aula') + '</small><span class="bd">' + E(c.body) + '</span></span></button>' + (c.resposta ? '<div class="rs">' + E(c.resposta) + '</div>' : ab ? '<div class="prp-rs"><textarea rows="1" maxlength="2000" aria-label="Responder ' + E(c.user_name) + '" placeholder="Responder"></textarea><button type="button" data-prp="env" data-k="c" data-id="' + c.id + '" aria-label="Enviar">' + ic('seta-c') + '</button></div>' : '') + '</div>'; };
    C.innerHTML = l.length ? (nv.length ? '<h2 class="pri">Novos</h2><div class="prp-l">' + nv.map(card).join('') + '</div>' + (vs.length ? '<h2>Já vistos</h2>' : '') : '') + '<div class="prp-l">' + vs.map(card).join('') + '</div>' : nada('mensagem', 'Os comentários das aulas aparecem aqui');
    if (olho) olho.disconnect(); var ns = C.querySelectorAll('.co.nv'); if (W.IntersectionObserver) { olho = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting && !D.hidden) { marca(+e.target.dataset.c); olho.unobserve(e.target); } }); }, { threshold: .5 }); [].forEach.call(ns, function (n) { olho.observe(n); }); } else [].forEach.call(ns, function (n) { marca(+n.dataset.c); });
    if (aberto1) { var t = C.querySelector('.co.ab textarea'); if (t) t.focus({ preventScroll: true }); }
  }

  /* ───────── produtos ───────── */
  var filtroP = '';
  function prod() {
    C.innerHTML = '<div class="prp-pl">' + O.FILTRO.map(function (f) { return '<button type="button" data-prp="fp" data-v="' + f[0] + '" class="' + (filtroP === f[0] ? 'on' : '') + '">' + f[1] + '</button>'; }).join('') + '</div><div class="prp-pr">' + O.PROD.filter(function (p) { return !filtroP || p.s.indexOf(filtroP) >= 0; }).map(function (p) { return '<button type="button" data-prp="prod" data-id="' + p.k + '"><span class="im"><img src="' + p.img + '" alt="" loading="lazy"></span><b>' + p.n + '</b><small>' + p.v + '</small></button>'; }).join('') + '</div>';
  }
  function envProd(k, dir) {
    var p = O.PROD.filter(function (x) { return x.k === k; })[0]; if (!p) return; var paga = dir ? 1 : !p.l, l = paga ? p.p : p.l, msg = 'Oi! ' + p.m.replace(/^./, function (c) { return c.toUpperCase(); }) + '.\n' + l;
    NV.folha('<div class="prp-ph"><img src="' + p.img + '" alt=""><div><h2>' + p.n + '</h2><p>' + p.v + '</p></div></div>' + (p.l && p.p ? '<div class="prp-pl i"><button type="button" data-prp="via" data-id="' + k + '" data-v="" class="' + (paga ? '' : 'on') + '">Quer conhecer</button><button type="button" data-prp="via" data-id="' + k + '" data-v="1" class="' + (paga ? 'on' : '') + '">Já quer pagar</button></div>' : '') + '<div class="prp-fm"><textarea id="prp-tx" rows="4" aria-label="Mensagem">' + E(msg) + '</textarea></div><button type="button" class="nv-btn wa" data-prp="pzap">' + NV.marca('whatsapp') + 'Mandar no WhatsApp</button><div class="prp-2"><button type="button" class="prp-b2" data-prp="pcop" data-l="' + l + '">' + ic('link') + 'Copiar link</button><a class="prp-b2" href="' + l + '" target="_blank" rel="noopener">' + ic('olho') + 'Abrir</a></div>', 'fo-prp', p.n);
  }

  /* ───────── orçamentos ───────── */
  var Q = null, valorMeu = false;
  var linkOrc = function (q) { var b = location.origin + location.pathname.replace(/[^/]*$/, '') + 'orcamento.html'; if (q.id && BANCO) return b + '?q=' + q.id; var z = Object.assign({}, q); delete z.id; delete z.visto; delete z.al; return b + '#o=' + O.codifica(z); };
  var vence = function (q) { var f = new Date(q.d + 'T23:59:59'); f.setDate(f.getDate() + (q.val || 7)); return f; };
  var filtroO = 'val', alunoDe = function (q) { return q.al && aluno(q.al); };
  /* tabela só pra consulta: lê os mesmos valores do gerador. Tocar abre o orçamento já preenchido */
  function tabela() {
    return '<div class="prp-tv">' + Object.keys(O.TIPOS).filter(function (k) { return k !== 'pres' || EU.admin; }).map(function (k) {
      var t = O.TIPOS[k], ln = function (f, n, v, c) { return '<button type="button" data-prp="tab" data-t="' + k + '" data-v="' + f + '"' + (c || '') + '><span>' + n + '</span><b' + (v ? '' : ' class="sc"') + '>' + (v || 'Sob consulta') + '</b>' + ic('dir') + '</button>'; };
      return '<section><h3>' + ic(t.ic) + t.n + '<small>' + (t.aConfirmar ? '' : k === 'grupo' ? 'por pessoa, por mês' : k === 'casal' ? 'os dois, por mês' : 'por mês') + '</small>' + (t.aConfirmar ? '<em>A confirmar</em>' : '') + '</h3>' + (t.f ? Object.keys(t.f).map(function (f) { return ln(f, t.f[f][0], t.f[f][1] ? O.rs(t.f[f][1]) : ''); }).join('') : [1, 4].map(function (h) { return ln(h, h + plural(h, ' hora', ' horas'), O.rs(O.preco({ t: 'horas', h: h, m: 1 }))); }).join('')) + '</section>';
    }).join('') + '</div><p class="prp-em nt">' + ic('presente') + 'Programa incluso em todos</p>';
  }
  function lista() {
    C.innerHTML = '<button type="button" class="prp-bt n" data-prp="novo">' + ic('mais1') + 'Novo orçamento</button><div class="prp-pl"><button type="button" data-prp="fo" data-v="val" class="' + (filtroO === 'val' ? 'on' : '') + '">Tabela de valores</button><button type="button" data-prp="fo" data-v="feitos" class="' + (filtroO === 'val' ? '' : 'on') + '">Já feitos</button></div>' + (filtroO === 'val' ? tabela() : orcs.length ? '<div class="prp-l">' + orcs.map(function (q, i) { var o = O.OBJ[q.o] || O.OBJ.conversa, v = vence(q) < Date.now(), a = alunoDe(q); return '<button type="button" class="prp-li" data-prp="orc" data-id="' + i + '">' + (a ? av(a) : '<span class="prp-av" style="background-image:url(nova/img/' + o.img + '.webp)"></span>') + '<span class="tx"><b>' + E(q.n || o.n) + '</b><small>' + E(O.rs(q.p) + ' · ' + O.TIPOS[q.t].n) + '</small></span>' + (v ? '<em class="v">Venceu</em>' : q.visto ? '<em class="s">Abriu</em>' : '') + ic('dir') + '</button>'; }).join('') + '</div>' : nada('cartao', 'Seus orçamentos ficam guardados aqui'));
  }
  function abreOrc(i) {
    var q = orcs[i]; if (!q) return; var o = O.OBJ[q.o] || O.OBJ.conversa, v = vence(q) < Date.now(), a = alunoDe(q);
    NV.folha('<div class="prp-ph">' + (a ? av(a, 'g') : '<img src="nova/img/' + o.img + '.webp" alt="">') + '<div><h2>' + E(q.n || o.n) + '</h2><p>' + E(O.resumo(q)) + '<br><b>' + O.rs(q.p) + '</b> ' + (v ? 'venceu em ' : 'até ') + vence(q).toLocaleDateString('pt-BR', { day: 'numeric', month: 'short' }).replace('.', '') + '</p></div></div><button type="button" class="nv-btn wa" data-prp="ozap" data-id="' + i + '">' + NV.marca('whatsapp') + 'Mandar no WhatsApp</button><div class="prp-2"><a class="prp-b2" href="' + E(linkOrc(q)) + '" target="_blank" rel="noopener">' + ic('olho') + 'Ver</a><button type="button" class="prp-b2" data-prp="ocop" data-id="' + i + '">' + ic('link') + 'Copiar link</button><button type="button" class="prp-b2" data-prp="ocomo" data-id="' + i + '">' + ic('repetir') + 'Usar de novo</button><button type="button" class="prp-b2 r" data-prp="oapaga" data-id="' + i + '">' + ic('lixo') + 'Apagar</button></div>', 'fo-prp', 'Orçamento');
  }
  function base() { return { t: 'ind', f: 'x1', m: 6, h: 4, q: 4, o: 'conversa', n: '', ni: '', td: 0, i: [], tr: [], x: '', val: 7 }; }
  /* proposta premium (28/12): lista e preenchimento em nova/proposta-editor.js, carregados só quando a aba abre. O gerador antigo, daqui pra baixo, ficou pra tabela e pros já feitos */
  var PRM = null, PQ;
  function premium(f) {
    if (!PRM) PRM = ['nova/proposta-dados.js', 'nova/proposta-editor.js'].reduce(function (p, u) { return p.then(function () { return new Promise(function (ok, no) { var s = D.createElement('script'); s.src = u; s.onload = ok; s.onerror = no; D.body.appendChild(s); }); }); }, Promise.resolve()).catch(function (e) { PRM = null; throw e; });
    if (!W.EBG_PROPED) C.innerHTML = '<div class="prp-ld" role="status" aria-label="Carregando"><i></i><i></i><i></i></div>'; var t = T;
    return PRM.then(function () { if (T !== t) return; var K = W.EBG_PROPED; if (PQ !== undefined) { K.comeca(PQ); PQ = undefined; } K[f](C, { tabela: tabela, antigos: orcs, alunos: f === 'novo' ? ativos().slice(0, 14).map(function (a) { return { id: a.id, n: n1(a.nome), av: av(a, 'm') }; }) : [], aluno: function (id) { return deAluno(aluno(id)); }, aviso: aviso, copia: copia, zap: zap, abre: function (x) { abre(x); }, vai: function (x) { pilha = []; vaiPra(x); } }); }, function () { if (T === t) C.innerHTML = nada('cartao', 'Não abriu agora. Volte e tente de novo.'); });
  }
  function comeca(q) { if (EU && EU.admin) { PQ = q || {}; if (T.t === 'novo') pinta(); else abre('novo'); return; } Q = Object.assign(base(), q || {}); valorMeu = !!(q && q.p && q.p !== O.preco(Q)); if (!valorMeu) Q.p = O.preco(Q); if (T.t === 'novo') pinta(); else abre('novo'); }
  function deAluno(a) {
    var c = a.contas || [], q = { n: a.tipo === 'turma' ? a.nome : a.nome.split(/ e /).map(n1).join(' e '), t: a.tipo === 'casal' ? 'casal' : a.tipo === 'turma' ? 'grupo' : 'ind' }; q.f = 'x1'; if (a.tipo !== 'casal' && a.tipo !== 'turma') { var d = (a.dias || []).length; q.f = d >= 3 ? 'x3' : d === 2 ? 'x2' : 'x1'; }
    if (a.tipo === 'turma') q.q = Math.max(4, (a.emails || c).length); var nv = String(a.nivel || '').toUpperCase().match(/[ABC][12]/); if (nv && O.NIVEL[nv[0]]) q.ni = nv[0];
    var ob = low(a.objetivo).normalize('NFD').replace(/[\u0300-\u036f]/g, ''); q.o = /entrevista/.test(ob) ? 'entrevista' : /viag|viaj/.test(ob) ? 'viagem' : /trabalh|carreira|reuni|empresa/.test(ob) ? 'trabalho' : /morar|exterior|intercambio/.test(ob) ? 'fora' : /toefl|ielts|prova|certific/.test(ob) ? 'prova' : /music|cant|louvor/.test(ob) ? 'musica' : 'conversa'; q.zap = a.whatsapp || ''; q.al = a.id; return q;
  }
  var chips = function (k, l, sel, c) { return '<div class="prp-op ' + (c || '') + '" data-k="' + k + '">' + l.map(function (x) { var on = Array.isArray(sel) ? sel.indexOf(x[0]) >= 0 : String(sel) === String(x[0]); return '<button type="button" data-prp="op" data-v="' + x[0] + '" aria-pressed="' + on + '">' + (x[2] || '') + x[1] + '</button>'; }).join('') + '</div>'; };
  var pares = function (o, f) { return Object.keys(o).map(function (k) { return [k, f ? f(o[k], k) : o[k]]; }); };
  var conta = function (k, v, u) { return '<div class="prp-ct" data-k="' + k + '"><button type="button" data-prp="menos" aria-label="Menos"><i></i></button><b>' + v + '<small>' + u + '</small></b><button type="button" data-prp="mais" aria-label="Mais">' + ic('mais1') + '</button></div>'; };
  var plural = function (n, a, b) { return n > 1 ? b : a; };
  function ritmoHtml() {
    if (Q.t === 'horas') return '<h3>Quantas horas</h3>' + conta('h', Q.h, plural(Q.h, 'hora', 'horas')) + '<h3>Em quanto tempo</h3>' + chips('m', [1, 2, 3].map(function (m) { return [m, m + plural(m, ' mês', ' meses')]; }), Q.m);
    var f = O.TIPOS[Q.t].f, fr = Object.keys(f); return (fr.length > 1 ? '<h3>Frequência</h3>' + chips('f', pares(f, function (x) { return x[0]; }), Q.f) : '') + (Q.t === 'grupo' ? '<h3>Quantas pessoas</h3>' + conta('q', Q.q, 'pessoas') : '') + (Q.f === 'int' ? '' : '<h3>Duração</h3>' + chips('m', [1, 3, 6, 12].map(function (m) { return [m, m + plural(m, ' mês', ' meses')]; }), Q.m));
  }
  function valorHtml() {
    var un = Q.t === 'horas' || Q.f === 'int', m = O.meses(Q), prog = Q.t === 'horas' ? O.PROGRAMA * m : O.PROGRAMA, l = [];
    if (!valorMeu && Q.p && Q.f !== 'int') { l.push(['Programa', prog]); l.push([Q.t === 'horas' ? Q.h + plural(Q.h, ' hora', ' horas') + ' com você' : 'Encontros', Q.p - prog]); } var tot = Q.p * (un ? 1 : m) * (Q.t === 'grupo' ? Q.q : 1);
    return '<div class="prp-va"><label><small>' + (un ? 'Valor total' : Q.t === 'grupo' ? 'Por pessoa, por mês' : 'Por mês') + '</small><span>R$ <input id="prp-p" inputmode="numeric" value="' + (Q.p ? Number(Q.p).toLocaleString('pt-BR') : '') + '" placeholder="0" aria-label="Valor" size="7"></span></label>' + l.map(function (x) { return '<div><span>' + x[0] + '</span><b>' + O.rs(x[1]) + '</b></div>'; }).join('') + (un || !Q.p ? '' : '<div class="t"><span>Total' + (Q.t === 'grupo' ? ' do grupo' : '') + ' em ' + m + plural(m, ' mês', ' meses') + '</span><b>' + O.rs(tot) + '</b></div>') + (!O.preco(Q) ? '<p class="prp-cf">Sob consulta: coloque o valor</p>' : O.TIPOS[Q.t].aConfirmar && !valorMeu ? '<p class="prp-cf">Conta a confirmar: R$ ' + O.HORA + ' por hora</p>' : '') + (valorMeu && O.preco(Q) ? '<button type="button" class="prp-tb" data-prp="tabela">' + ic('repetir') + 'Voltar pra tabela, ' + O.rs(O.preco(Q)) + '</button>' : '') + '</div>';
  }
  function novo() {
    if (!Q) Q = Object.assign(base(), { p: O.preco(base()) }); var K = (W.EBG_PERFIS || { ordem: [], k: {} }), al = ativos().slice(0, 14);
    var tp = Object.keys(O.TIPOS).filter(function (k) { return k !== 'pres' || EU.admin; }).map(function (k) { return [k, O.TIPOS[k].n, ic(O.TIPOS[k].ic)]; });
    C.innerHTML = '<div class="prp-or"><div class="cs"><section><h3>Pra quem</h3><input class="prp-in" id="prp-nm" maxlength="40" placeholder="Nome" autocomplete="off" value="' + E(Q.n) + '">' + (al.length ? '<div class="prp-bo">' + al.map(function (a) { return '<button type="button" data-prp="dea" data-id="' + a.id + '">' + av(a, 'm') + '<small>' + E(n1(a.nome)) + '</small></button>'; }).join('') + '</div>' : '') + '</section>' +
      '<section><h3>Mentoria</h3>' + chips('t', tp, Q.t, 'tp') + '<div id="prp-rt">' + ritmoHtml() + '</div></section>' +
      '<section><h3>Objetivo</h3><div class="prp-ob" data-k="o">' + Object.keys(O.OBJ).map(function (k) { return '<button type="button" data-prp="op" data-v="' + k + '" aria-pressed="' + (Q.o === k) + '"><span style="background-image:url(nova/img/' + O.OBJ[k].img + '.webp)"></span><small>' + O.OBJ[k].n + '</small></button>'; }).join('') + '</div></section>' +
      '<section><h3>Nível de hoje</h3>' + chips('ni', pares(O.NIVEL), Q.ni) + '<h3>O que trava <small>até 3</small></h3>' + chips('tr', pares(O.TRAVA, function (x) { return x[0]; }), Q.tr) + '<h3>Inteligência <small>até 2</small></h3>' + chips('i', K.ordem.map(function (k) { return [k, K.k[k].nome.split('-')[0]]; }), Q.i) + '<h3>Tempo por dia</h3>' + chips('td', pares(O.TEMPO), Q.td) + '</section>' +
      '<section><h3>Recado pessoal <small>opcional</small></h3><textarea class="prp-in" id="prp-rc" rows="3" maxlength="220" placeholder="O que a pessoa te contou">' + E(Q.x) + '</textarea></section></div>' +
      '<aside><h3>Valor</h3><div id="prp-vl">' + valorHtml() + '</div><h3>Vale por</h3>' + chips('val', [[3, '3 dias'], [7, '7 dias'], [15, '15 dias']], Q.val) + '<button type="button" class="prp-bt" data-prp="pronto">' + ic('raio') + 'Criar orçamento</button></aside></div>';
  }
  function recalc(rt) { if (!valorMeu) Q.p = O.preco(Q); if (rt) $('prp-rt').innerHTML = ritmoHtml(); $('prp-vl').innerHTML = valorHtml(); }
  function opcao(b) {
    var g = b.closest('[data-k]'), k = g.dataset.k, v = b.dataset.v;
    if (k === 'tr' || k === 'i') { var l = Q[k], i = l.indexOf(v); if (i >= 0) l.splice(i, 1); else { l.push(v); if (l.length > (k === 'i' ? 2 : 3)) l.shift(); } } else if (k === 'ni' || k === 'td') Q[k] = String(Q[k]) === v ? (k === 'td' ? 0 : '') : k === 'td' ? +v : v; else Q[k] = /^(m|val)$/.test(k) ? +v : v;
    if (k === 't') { valorMeu = false; if (v === 'horas') Q.m = 1; else { var f = O.TIPOS[v].f; if (!f[Q.f]) Q.f = 'x1'; if (Q.m === 2) Q.m = 3; } } if (k === 'f' || (k === 'm' && Q.t === 'horas')) valorMeu = false;
    [].forEach.call(g.querySelectorAll('[data-v]'), function (x) { var on = Array.isArray(Q[k]) ? Q[k].indexOf(x.dataset.v) >= 0 : String(Q[k]) === x.dataset.v; x.setAttribute('aria-pressed', on); }); if (/^(t|f|m)$/.test(k)) recalc(k !== 'm');
  }
  async function pronto() {
    var nm = $('prp-nm'); Q.n = nm.value.trim(); Q.x = $('prp-rc').value.trim(); if (!Q.n) { nm.scrollIntoView({ block: 'center' }); nm.focus(); return aviso('Coloque o nome'); } if (!(Q.p > 0)) return aviso('Coloque o valor'); if (!EU.whatsapp) { perfil(); return aviso('Coloque o seu WhatsApp primeiro'); }
    var z = Q.zap, al = Q.al || null, q = O.confere(Object.assign({}, Q, { pr: sTit(EU.nome), w: EU.whatsapp, g: EU.admin ? 1 : 0, d: ymd(new Date()) })), dd = q.d;
    if (BANCO) { var g = {}; ['t', 'f', 'm', 'h', 'q', 'o', 'n', 'ni', 'td', 'i', 'tr', 'x', 'p', 'val'].forEach(function (k) { g[k] = q[k]; }); var r = await _sb.from('orcamentos').insert({ dados: g, mentoria_id: al }).select('id').single(); if (r.error) return aviso('Não salvou. Tenta de novo.'); q.id = r.data.id; }
    q.d = dd; if (al) q.al = al; orcs.unshift(q); if (!BANCO) { orcs = orcs.slice(0, 40); sv('nv_prof_orc', orcs); } if (z) zapDe[linkOrc(q)] = z; Q = null; pilha = []; filtroO = 'feitos'; T = { t: 'orc', id: null }; pinta(); P.scrollTop = 0; abreOrc(0);
  }
  var zapDe = {};
  C.addEventListener('input', function (e) {
    if (e.target.id === 'prp-nm') { Q.n = e.target.value; var na = Q.al && aluno(Q.al); if (na && low(Q.n).indexOf(low(n1(na.nome))) !== 0) { delete Q.al; delete Q.zap; } } else if (e.target.id === 'prp-rc') Q.x = e.target.value;
    else if (e.target.id === 'prp-p') { Q.p = +e.target.value.replace(/\D/g, '') || 0; valorMeu = Q.p !== O.preco(Q); }
    else if (e.target.matches('.prp-rs textarea')) { e.target.style.height = 'auto'; e.target.style.height = Math.min(180, e.target.scrollHeight) + 'px'; }
  });
  C.addEventListener('change', function (e) { if (e.target.id === 'prp-p') recalc(); });

  /* ───────── toques ───────── */
  D.addEventListener('click', async function (e) {
    var b = e.target.closest('[data-prp]'); if (!b) return; var k = b.dataset.prp, id = b.dataset.id, v = b.dataset.v, a = id && aluno(id), q;
    if (k === 'denovo') return entrou(); if (k === 'volta') return volta(); if (k === 'aba') { pilha = []; return vaiPra(v); } if (k === 'eu') return perfil(); if (k === 'jogos') return EBG_PROF_JOGOS.abre(); if (k === 'pedido') return verPedido(id); if (/^(sim|nao|aluno|sala)$/.test(k) && b.closest('.fol')) { var fx = D.querySelector('.fol .fol-x'); if (fx) fx.click(); } if (k === 'aluno') return abre('aluno', id); if (k === 'sala') return sala(a);
    if (k === 'sim') return encontro(id, 'confirmado'); if (k === 'nao') return encontro(id, 'cancelado'); if (k === 'feita') return encontro(id, 'feito');
    if (k === 'une' || k === 'naoe') { var sg = SUG[+v]; if (!sg) return; if (k === 'une') PAR.j[sg[1].id] = sg[0].id; else PAR.n.push([sg[0].id, sg[1].id].sort().join('|')); une(); alunos(); aviso(k === 'une' ? 'Agora é um cadastro só' : 'Certo, ficam separados', 1); contas(); return gravaPar(); }
    if (k === 'separa') { var sa = aluno(b.dataset.id), sj = (sa.juntos || []).concat(sa.id); Object.keys(PAR.j).forEach(function (x) { if (sj.indexOf(x) >= 0) { PAR.n.push([x, PAR.j[x]].sort().join('|')); delete PAR.j[x]; } }); await gravaPar(); pilha = []; vaiPra('alunos'); return atualiza(); }
    if (k === 'teste') return abreLivre('teste-professor', 'Sala de teste'); if (k === 'cria') return criaSala(); if (k === 'versala') return verSala(+v); if (k === 'entrasala') { q = salas()[+v]; NV.fechaFolha(); return abreLivre(q.s, q.n); }
    if (k === 'linksala') { q = salas()[+v]; return copia(CEN + '/sala.html?sala=' + q.s + '&k=' + q.k, 'Link copiado'); } if (k === 'tirasala') { q = salas(); q.splice(+v, 1); sv('nv_prof_salas', q); return q.length ? criaSala() : NV.fechaFolha(); }
    if (k === 'fa') { filtroA = v; return alunos(); } if (k === 'fr') { filtroR = v; return resp(); } if (k === 'fo') { filtroO = v; return lista(); } if (k === 'tab') { Q = null; return comeca(b.dataset.t === 'horas' ? { t: 'horas', h: +v, m: 1 } : { t: b.dataset.t, f: v }); } if (k === 'fp') { filtroP = v; var x = b.parentNode.scrollLeft; prod(); C.querySelector('.prp-pl').scrollLeft = x; return; } if (k === 'env') return envia(b); if (k === 'coab') { aberto1 = aberto1 === +id ? 0 : +id; var yc = P.scrollTop; await coment(); P.scrollTop = yc; return; }
    if (k === 'zapa') return a.whatsapp ? zap(a.whatsapp) : aviso('Esse aluno ainda não tem WhatsApp cadastrado'); if (k === 'link') return linkSala(a) ? copia(linkSala(a), 'Link da sala copiado') : aviso('A sala ainda está sendo preparada');
    if (k === 'marca') return NV.folha('<h2>Marcar aula</h2><form id="prp-mc" class="prp-fm" data-id="' + id + '"><label><span>Dia e horário</span><input type="datetime-local" name="q" required></label><button type="submit" class="nv-btn">Marcar</button></form>', 'fo-prp', 'Marcar aula');
    if (k === 'relat') { semAdm(); if (W.EBG_MDASH.abrir() !== false) { anelRel(); if ($('md-root')) $('md-root').dataset.al = id; W.EBG_MDASH.aluno(id); } return; }
    if (k === 'novo') { Q = null; return comeca(); } if (k === 'renova') return comeca(deAluno(a)); if (k === 'dea') { var g = deAluno(a); return comeca(Object.assign({}, Q, g, { p: 0 })); }
    if (k === 'op') return opcao(b); if (k === 'tabela') { valorMeu = false; return recalc(); } if (k === 'pronto') { b.disabled = true; await pronto(); if (b.isConnected) b.disabled = false; return; }
    if (k === 'mais' || k === 'menos') { var c = b.closest('[data-k]').dataset.k, mn = c === 'q' ? 4 : 1; Q[c] = Math.max(mn, Math.min(60, Q[c] + (k === 'mais' ? 1 : -1))); if (c === 'h') valorMeu = false; return recalc(1); }
    if (k === 'orc') return abreOrc(+id); if (k === 'prod') return envProd(id); if (k === 'via') return envProd(id, v); if (k === 'pzap') return zap('', $('prp-tx').value); if (k === 'pcop') return copia(b.dataset.l);
    q = orcs[+id]; if (!q) return; if (k === 'ocop') return copia(linkOrc(q)); if (k === 'ocomo') { NV.fechaFolha(); return comeca(q); }
    if (k === 'ozap') return zap(zapDe[linkOrc(q)] || '', 'Oi, ' + n1(q.n) + '! Montei o seu plano de inglês. Dá uma olhada:\n' + linkOrc(q));
    if (k === 'oapaga') { if (!b.dataset.ok) { b.dataset.ok = 1; b.lastChild.nodeValue = 'Apagar mesmo'; return; } if (q.id && BANCO) { var r = await _sb.from('orcamentos').delete().eq('id', q.id); if (r.error) return aviso('Não apagou. Tenta de novo.'); } orcs.splice(+id, 1); if (!BANCO) sv('nv_prof_orc', orcs); NV.fechaFolha(); lista(); }
  });
  /* Esc volta uma tela, sem pular pra entrada */
  D.addEventListener('keydown', function (e) { if (e.key !== 'Escape' || !P.classList.contains('on')) return; if (D.querySelector('.fol')) return; if (D.querySelector('#md-root.on,#mt-ov.on') || /INPUT|TEXTAREA|SELECT/.test((D.activeElement || {}).tagName)) return; e.stopImmediatePropagation(); volta(); }, true);

  /* ───────── entrar e sair ───────── */
  var aberto = false;
  /* repinta sem apagar o que o professor está escrevendo */
  function repinta() { var f = C.querySelector('.prp-fm'), sujo = f && [].some.call(f.elements, function (x) { return 'defaultValue' in x && x.value !== x.defaultValue; }); if (!aberto || T.t === 'novo' || sujo || digita() || (T.t === 'com' && aberto1)) return; var y = P.scrollTop; pinta(); P.scrollTop = y; }
  async function entrou() {
    pilha = []; T = { t: 'inicio', id: null }; if (LE < 0) LE = 0; pinta(); var v = ++vez, vale = function () { return v === vez && aberto; };
    for (var i = 0; ; i++) {
      try { await carrega(function () { if (vale()) repinta(); }); if (!vale()) return; if (!EU.professor) { P.classList.remove('on'); return; } return repinta(); }
      catch (e) { if (!vale()) return; if (LE === 1) return; if (i === 3) { LE = -1; return pinta(); } await espera(1000 << i); if (!vale()) return; }
    }
  }
  function olhaP() { var on = P.classList.contains('on'); if (on === aberto) return; aberto = on; D.body.classList.toggle('prp-on', on); if (on) entrou(); }
  new MutationObserver(olhaP).observe(P, { attributes: true, attributeFilter: ['class'] });
  var digita = function () { var a = D.activeElement; return D.querySelector('.fol') || (a && P.contains(a) && /INPUT|TEXTAREA|SELECT/.test(a.tagName)); };
  var volta1 = 0; D.addEventListener('visibilitychange', function () { if (!D.hidden && Date.now() - volta1 > 2e4) atualiza(); }); setInterval(atualiza, 60000);
  async function atualiza() { if (!aberto || D.hidden || digita() || T.t === 'novo' || T.t === 'aluno' || (T.t === 'com' && aberto1) || !LE) return; volta1 = Date.now(); if (LE < 0) return entrou(); try { await carrega(); } catch (e) { return; } if (T.t !== 'aluno') repinta(); }

  /* ───────── professor que não é administrador: na entrada, só professor e aluno ───────── */
  function ajustaPorta() { var o = $('mm-oi'); if (o && EU && /Gediel/.test(o.textContent)) o.textContent = 'Olá, ' + n1(sTit(EU.nome)); }
  async function soProfessor() {
    D.body.classList.add('prp-so'); ajustaPorta(); var o = $('mm-oi'); if (o) new MutationObserver(ajustaPorta).observe(o, { childList: true, characterData: true, subtree: true });
    /* os relatórios usam a lista de logins do administrador: aqui entram só os alunos dele */
    var F = W.EBG_MDASH_FONTE; if (F) { F.minhaSala = null; F.on = function () { return false; }; }
    var g = W.fetch; W.fetch = function (u, op) { if (/\/membros-admin$/.test(String(u && u.url || u)) && op && /auth\/v1\/admin\/users\?/.test(op.body || '')) { var us = []; X.alunos.forEach(function (a) { (a.contas || []).forEach(function (c) { us.push({ id: c.id, email: c.email, created_at: c.created_at, last_sign_in_at: c.last_sign_in_at, user_metadata: { avatar_url: c.foto || '' } }); }); }); return Promise.resolve(new Response(JSON.stringify({ users: us }), { status: 200, headers: { 'Content-Type': 'application/json' } })); } return g.apply(this, arguments); };
    /* nas listas de pessoas ele aparece como professor (o perfil grava o plano ao entrar, por isso a espera) */
    setTimeout(async function () { try { var u = (await _sb.auth.getUser()).data.user; await _sb.from('mi_perfis').update({ plano: 'professor' }).eq('user_id', u.id); } catch (e) {} }, 7000);
    var ok = 0; try { ok = sessionStorage.getItem('mm_ok'); } catch (e) {} if (!ok && !/[?&](modo|porta)=/.test(location.search) && W.EBG_MODOS) EBG_MODOS.abrir();
  }
  /* o aluno de outro professor vê o nome e a foto do professor dele */
  async function meuProf() {
    var l = []; try { l = await rpc('meus_professores'); } catch (e) { return; } if (!l || !l.length) return; var por = {}; l.forEach(function (x) { por[x.mentoria] = x; }); var u = l[0].nome, um = l.every(function (x) { return x.nome === u; }) && M() && M().dados().alunos.every(function (a) { return por[a.id]; }); NV.prof = um ? l[0] : null;
    var tr = function (n, nm) { var w = D.createTreeWalker(n, 4), t; while ((t = w.nextNode())) if (/Gediel/.test(t.nodeValue)) t.nodeValue = t.nodeValue.replace(/\b(do|o) Gediel( Vargas)?\b/g, 'de ' + nm).replace(/Gediel( Vargas)?/g, nm); };
    var p = $('pane-mentoria'), f = function () { [].forEach.call(p.querySelectorAll('[data-id]'), function (n) { if (por[n.dataset.id]) tr(n, sTit(por[n.dataset.id].nome)); }); }; if (p) { new MutationObserver(f).observe(p, { childList: true, subtree: true }); f(); }
    if (um) { var h = function () { var c = D.querySelector('#ai-panel .ai-head'); if (!c) return; tr(c, sTit(u)); [].forEach.call(D.querySelectorAll('#ai-panel img[src="nova/img/prof.webp"]'), function (i) { if (l[0].foto) i.src = l[0].foto; else { var s = D.createElement('span'); s.className = 'prp-av ch'; s.textContent = ini(sTit(u)); i.replaceWith(s); } }); }, a = $('ai-panel'); if (a) { new MutationObserver(h).observe(a, { childList: true, subtree: true }); h(); }
      var g = W.toast; if (g) W.toast = function (t) { var x = [].slice.call(arguments); if (/^\W*Gediel entrou na sala/.test(t || '')) x[0] = String(t).replace('Gediel', sTit(u)); return g.apply(this, x); }; }
  }
  /* ───────── administrador: quem é professor e com quais alunos (só depois que o banco estiver pronto) ───────── */
  async function profs() {
    var r = await Promise.all([_sb.from('professores').select('*').order('nome'), _sb.from('mi_mentorias').select('id,nome,professor_id,ativo,live_id').order('nome')]), l = (r[0].data || []), m = (r[1].data || []).filter(function (x) { return !x.live_id && x.ativo !== false; }), eu = (await _sb.auth.getUser()).data.user.id;
    NV.folha('<h2>Professores</h2>' + l.filter(function (p) { return p.user_id !== eu; }).map(function (p) { return '<div class="prp-adm' + (p.ativo ? '' : ' off') + '"><div class="prp-li">' + bola(sTit(p.nome), '') + '<span class="tx"><b>' + E(p.nome) + '</b><small>' + (p.ativo ? m.filter(function (x) { return x.professor_id === p.user_id; }).length + ' mentorias' : 'Sem acesso') + '</small></span><button type="button" class="prp-ok g" data-prpa="' + (p.ativo ? 'tira' : 'poe') + '" data-id="' + p.user_id + '">' + (p.ativo ? 'Tirar' : 'Devolver') + '</button></div>' + (p.ativo && m.length ? '<div class="prp-op">' + m.map(function (x) { return '<button type="button" data-prpa="aluno" data-id="' + p.user_id + '" data-m="' + x.id + '" aria-pressed="' + (x.professor_id === p.user_id) + '">' + E(x.nome) + '</button>'; }).join('') + '</div>' : '') + '</div>'; }).join('') +
      '<form id="prp-np" class="prp-fm"><label><span>Novo professor</span><input name="n" maxlength="60" placeholder="Nome" required></label><input name="e" type="email" placeholder="E-mail do login" aria-label="E-mail do login" required><button type="submit" class="nv-btn">Adicionar</button></form>', 'fo-prp', 'Professores');
  }
  D.addEventListener('click', async function (e) {
    var b = e.target.closest('[data-prpa]'); if (!b) return; var k = b.dataset.prpa, r; if (k === 'cals') return cals(); if (k === 'abre') return profs(); b.disabled = true;
    if (k === 'aluno') r = await _sb.from('mi_mentorias').update({ professor_id: b.getAttribute('aria-pressed') === 'true' ? null : b.dataset.id }).eq('id', b.dataset.m); else r = await _sb.from('professores').update({ ativo: k === 'poe' }).eq('user_id', b.dataset.id);
    if (r.error) { b.disabled = false; return aviso('Não salvou. Tenta de novo.'); } profs();
  });
  D.addEventListener('submit', async function (e) { if (e.target.id !== 'prp-np') return; e.preventDefault(); var f = e.target.elements; try { await rpc('prof_criar', { p_email: f.e.value, p_nome: f.n.value }); aviso('Professor adicionado', 1); profs(); } catch (x) { aviso(/login/.test(x.message || '') ? 'Esse e-mail ainda não tem login' : 'Não salvou. Tenta de novo.'); } });
  /* calendários de todos os professores: só o administrador abre, vê e põe compromisso no de outro. No endereço de teste entram dois professores de exemplo */
  var EXS = [['ex-ana', 'Ana Souza', [['Beatriz', 'particular', [1, 3], '09:00'], ['Rafael e Lia', 'casal', [2], '19:00'], ['Pedro', 'particular', [2, 4], '14:00'], ['Turma A2', 'turma', [5], '18:30'], ['Sofia', 'particular', [1, 3], '16:30']], [{ id: 'x1', t: 'Reunião de equipe', d: ymd(new Date(Date.now() - 14 * 864e5)), wd: [1], s: '11:00', e: '12:00', por: 'Gediel' }]],
    ['ex-lucas', 'Lucas Lima', [['Helena', 'particular', [2, 4], '08:00'], ['Turma Kids', 'turma', [6], '10:00'], ['Bruno', 'particular', [1, 5], '20:00'], ['Camila e Davi', 'casal', [3], '19:30']], []]];
  var CO = null, CV = null;
  async function cals() {
    var teste = /^deploy-preview|^localhost/.test(location.hostname), l = [], eu = (await _sb.auth.getSession()).data.session.user.id, meus = M() ? M().dados() : { alunos: [], enc: [] }, de = {};
    if (BANCO) { var r = await Promise.all([_sb.from('professores').select('user_id,nome,ativo').eq('ativo', true).order('nome'), _sb.from('mi_mentorias').select('id,professor_id')]); l = (r[0].data || []).filter(function (p) { return p.user_id !== eu; }); (r[1].data || []).forEach(function (x) { de[x.id] = x.professor_id; }); }
    var ps = [{ id: eu, nome: EU.nome, foto: EU.foto, fora: 'central', f: function (a) { return !de[a.id] || de[a.id] === eu; } }].concat(l.map(function (p) { return { id: p.user_id, nome: p.nome, f: function (a) { return de[a.id] === p.user_id; } }; }), teste && !l.length ? EXS.map(function (x) { return { id: x[0], nome: x[1], exemplo: 1, comp: x[3], al: x[2].map(function (m, i) { return { id: x[0] + i, nome: m[0], tipo: m[1], dias: m[2], hora: m[3], ativo: true }; }) }; }) : []);
    if (!CO) { CO = D.createElement('div'); CO.id = 'cal-ov'; D.body.appendChild(CO); CO.addEventListener('click', function (e) { var b = e.target.closest('[data-prpa]'); if (!b) return; if (b.dataset.prpa === 'cfecha') { fechaCals(); e.stopPropagation(); } else if (b.dataset.prpa === 'cde') { mostraDe(ps.filter(function (p) { return p.id === b.dataset.id; })[0], 1); e.stopPropagation(); } }); }
    CO.innerHTML = '<div class="prp-w"><header class="prp-h"><button type="button" class="prp-v" data-prpa="cfecha" aria-label="Voltar">' + ic('esq') + '</button><h1>Calendários</h1></header><div class="cal-ps">' + ps.map(function (p) { return '<button type="button" data-prpa="cde" data-id="' + p.id + '">' + bola(sTit(p.nome), p.foto) + '<b>' + E(n1(sTit(p.nome))) + '</b></button>'; }).join('') + '</div><div id="cal-de"></div></div>'; D.body.classList.add('cal-on'); CO.scrollTop = 0;
    var mostraDe = function (p) {
      if (CV) CV.sai(); [].forEach.call(CO.querySelectorAll('.cal-ps button'), function (b) { b.setAttribute('aria-pressed', b.dataset.id === p.id); }); var h = $('cal-de'); h.innerHTML = '<div></div>';
      var al = p.al || meus.alunos.filter(p.f), ids = {}; al.forEach(function (a) { ids[a.id] = 1; }); var en = p.exemplo ? [] : meus.enc.filter(function (e) { return ids[e.mentoria_id]; });
      CV = EBG_CAL({ host: h.firstChild, dono: { id: p.id, eu: eu, nome: p.nome, exemplo: p.exemplo, comp: p.comp }, fora: p.fora, manda: true, alunos: function () { return al; }, enc: function () { return en; }, av: function (a) { return bola(a.nome, a.foto || ''); } });
    };
    mostraDe(ps[1] || ps[0]);
  }
  function fechaCals() { if (CV) { CV.sai(); CV = null; } D.body.classList.remove('cal-on'); }
  async function adm() {
    try { await quem(); } catch (e) { return; } var c = $('adn-c'); if (!c) return; var f = function () { var m = c.querySelector('[data-adn="mentorias"].adn-t'); if (m && !c.querySelector('[data-prpa="cals"]')) m.insertAdjacentHTML('afterend', (BANCO ? '<button type="button" class="adn-t" data-prpa="abre"><span>' + ic('formado') + '</span><b>Professores</b></button>' : '') + '<button type="button" class="adn-t" data-prpa="cals"><span>' + ic('calendario') + '</span><b>Calendários</b></button>'); }; new MutationObserver(f).observe(c, { childList: true }); f();
  }
  var t0 = setInterval(async function () { if (!A().pronto) return; clearInterval(t0); if (admin()) return adm(); try { await quem(); } catch (e) { return; } if (EU.professor) soProfessor(); meuProf(); }, 250);
  W.EBG_PROF = { abrir: abre, eu: quem };
  olhaP();   /* tocou em Modo professor antes de este arquivo chegar: abre agora */
})();
