/* ÁREA NOVA · Modo administrador (pedido de 24/12): o antigo Painel Admin, o Modo editor e o Modo professor num lugar só.
   As telas daqui usam as funções que já existiam (salvar aula, liberar plano, trocar senha…): nada é refeito no banco.
   Só abre pra quem está na tabela admins; quem manda de verdade são as regras do banco e a função membros-admin. */
(function () {
  'use strict';
  var W = window, D = document, NV = W.NV, ic = NV.ic, $ = function (i) { return D.getElementById(i); }, DIA = 864e5;
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sem = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var AS = function () { return (W.EBG_ACESSO || {}).estado || {}; }, admin = function () { return !!(AS().admin || W._isAdmin); };
  var q = function (p) { return Promise.resolve(p).then(function (r) { return r.data || []; }, function () { return []; }); };
  var espera = function (fn, n) { return new Promise(function (ok) { var t = 0; (function v() { var r = fn(); if (r || ++t > (n || 60)) return ok(r); setTimeout(v, 100); })(); }); };

  var raiz = D.createElement('div'); raiz.id = 'adn'; raiz.setAttribute('role', 'region'); raiz.setAttribute('aria-label', 'Modo administrador');
  raiz.innerHTML = '<div class="adn-w"><header class="adn-h"><button type="button" class="adn-v" data-adn="volta" aria-label="Voltar">' + ic('esq') + '</button><h1></h1><div class="adn-hr"></div></header><div id="adn-c"></div><div id="adn-host"></div></div>';
  D.body.appendChild(raiz);
  var C = $('adn-c'), H = $('adn-host'), pilha = [], vez = 0, hosp = null;

  /* ───────── as telas antigas entram aqui dentro inteiras (com tudo que elas fazem) e voltam pro lugar ao sair ───────── */
  function devolve() { if (!hosp) return; hosp.lugar.parentNode && hosp.lugar.parentNode.replaceChild(hosp.el, hosp.lugar); hosp.el.classList.remove('adn-in'); hosp = null; }
  function hospeda(el, onde) { devolve(); if (!el) return; var l = D.createComment('adn'); el.parentNode.replaceChild(l, el); hosp = { el: el, lugar: l }; el.classList.add('adn-in'); (onde || H).appendChild(el); }
  function aba(k) { var b = [].filter.call(D.querySelectorAll('#pane-admin .admin-tab'), function (x) { return (x.getAttribute('onclick') || '').indexOf("'" + k + "'") >= 0; })[0]; if (b) b.click(); return !!b; }
  async function painelAntigo(k, onde) { var v = vez; await espera(function () { return $('adm-' + k); }); if (v !== vez) return; hospeda($('adm-' + k), onde); aba(k); }

  /* ───────── dados ───────── */
  var U = { l: [], ok: false, pf: {} };
  async function alunos(novo) {
    if (U.ok && !novo && Date.now() - U.em < 6e4) return U.l;
    var r = await Promise.all([W.loadUsers ? loadUsers() : null, q(_sb.from('mi_perfis').select('*'))]);
    U.pf = {}; r[1].forEach(function (p) { U.pf[p.user_id] = p; }); U.l = (W._admUsersLista || []).filter(function (u) { return u.email; }); U.ok = !!U.l.length; U.em = Date.now();
    U.l.forEach(function (u) {
      var m = u.user_metadata || {}, em = u.email.toLowerCase(), rows = (W._admCompras || {})[em] || [], p = U.pf[u.id] || {}, mi = m.mi || {};
      var t = [u.last_sign_in_at, mi.ultima, (mi.dias || []).slice(-1)[0]].filter(Boolean).map(function (x) { return +new Date(x); }).filter(Boolean), d = t.length ? Math.floor((Date.now() - Math.max.apply(null, t)) / DIA) : 9999;
      u.n = { nome: m.full_name || m.name || em.split('@')[0], email: em, rows: rows, foto: p.status !== 'rejeitada' && p.foto || '', dias: d, sit: d < 7 ? 'ativo' : d < 30 ? 'parado' : 'inativo', p: W.EBG_ALUNOS ? EBG_ALUNOS.plano(u, rows) : { k: 'gratis' }, o: W.EBG_ORIGEM ? EBG_ORIGEM.de(u, rows) : null, conf: !!u.email_confirmed_at, ment: !!(W._admMentorandos || {})[em] }; u.n.mol = p.plano || u.n.p.k;
      var z = String(p.whatsapp || u.phone || m.whatsapp || m.phone || m.telefone || '').replace(/\D/g, ''); u.n.zap = z && z.length <= 11 ? '55' + z : z;
    });
    U.l.sort(function (a, b) { return a.n.nome.localeCompare(b.n.nome, 'pt-BR'); });
    return U.l;
  }
  var PL = { inteligente: 'Inteligente', genio: 'Gênio', eom: 'Mission', gratis: 'Grátis' };
  var visto = function (d) { return d > 9000 ? 'nunca entrou' : d < 1 ? 'entrou hoje' : d === 1 ? 'entrou ontem' : 'há ' + d + ' dias'; };
  function ava(n, f, c, pl) { var o = '<span class="gp-av ' + (c || '') + '"' + (f ? ' style="background-image:url(\'' + E(f) + '\')"' : '') + '>' + (f ? '' : E((n || '?').trim().charAt(0).toUpperCase())) + '</span>'; return pl !== undefined && NV.mf ? NV.mf(o, pl) : o; }
  /* plano da mentoria: o do aluno, achado pelo e-mail. Live fixa não é aluno: sem moldura */
  function plM(a) { if (a.live_id) return undefined; var l = (a.emails || []).map(function (e) { var u = U.l.filter(function (x) { return x.email.toLowerCase() === String(e).toLowerCase(); })[0]; return u ? u.n.mol : ''; }).join(','), M = W.EBG_MOLDURA; return M && M.lista(l)[0] || null; }
  var men = function () { return W.EBG_MENTORIA && EBG_MENTORIA.dados ? EBG_MENTORIA.dados() : { alunos: [], enc: [], pres: {} }; };
  async function pendencias() {
    var r = await Promise.all([q(_sb.from('mi_questions').select('id,answer')), q(_sb.from('mi_lesson_comments').select('id,lesson_id,is_admin,created_at').order('created_at', { ascending: false }).limit(300)), q(_sb.from('mi_perfis').select('user_id').eq('status', 'pendente')), alunos().catch(function () { return []; })]);
    var ult = {}; r[1].forEach(function (c) { if (c.is_admin) ult[c.lesson_id] = Math.max(ult[c.lesson_id] || 0, +new Date(c.created_at)); });
    return { duv: r[0].filter(function (x) { return !x.answer; }).length, com: r[1].filter(function (c) { return !c.is_admin && +new Date(c.created_at) > (ult[c.lesson_id] || 0) && Date.now() - new Date(c.created_at) < 30 * DIA; }).length, ped: men().enc.filter(function (e) { return e.status === 'pedido'; }).length, fotos: r[2].length, conf: r[3].filter(function (u) { return !u.n.conf; }).length, total: r[3].length };
  }

  /* ───────── peças ───────── */
  function pilulas(k, l, v) { return '<div class="adn-pl" role="tablist">' + l.map(function (x) { return '<button type="button" role="tab" aria-selected="' + (x[0] === v) + '" class="' + (x[0] === v ? 'on' : '') + '" data-adn="' + k + '" data-v="' + x[0] + '">' + E(x[1]) + (x[2] != null ? '<i>' + x[2] + '</i>' : '') + '</button>'; }).join('') + '</div>'; }
  var icz = function (i) { return i === 'zap' ? NV.marca('whatsapp') : ic(i); };
  function acao(k, i, t, c, x) { return '<button type="button" class="adn-ac ' + (c || '') + '" data-adn="' + k + '" ' + (x || '') + '><span>' + icz(i) + '</span><b>' + t + '</b></button>'; }
  function linha(k, i, t, x, n) { return '<button type="button" class="adn-ln" data-adn="' + k + '" ' + (x || '') + '>' + ic(i) + '<b>' + t + '</b>' + (n ? '<i class="adn-n">' + n + '</i>' : '') + ic('dir') + '</button>'; }
  var carregando = '<div class="adn-ld" role="status" aria-label="Carregando"><i></i><i></i><i></i></div>';
  var vazio = function (i, t) { return '<div class="adn-vz">' + ic(i) + '<b>' + t + '</b></div>'; };
  var sim = null;
  function certeza(t, bt, fn) { sim = fn; NV.folha('<h2>' + E(t) + '</h2><div class="adn-2"><button type="button" class="nv-btn m2" data-fox>Voltar</button><button type="button" class="nv-btn adn-r" data-adn="sim">' + E(bt) + '</button></div>', 'fo-adn', t); }

  /* ───────── telas ───────── */
  var T = {};

  /* 1. entrada do modo: quem espera você + todos os botões */
  var GR = [['Pessoas', [['alunos', 'pessoas', 'Alunos'], ['logins', 'chave', 'Logins'], ['mentorias', 'conversa', 'Mentorias'], ['respostas', 'feed', 'Respostas']]],
    ['Conteúdo', [['aulas', 'modulos', 'Aulas'], ['editar', 'lapis', 'Editar na tela'], ['menu', 'lista', 'Menu'], ['universos', 'globo', 'Universos'], ['maratona', 'corrida', 'Maratona']]],
    ['Gestão', [['vendas', 'carrinho', 'Vendas'], ['numeros', 'grafico', 'Números'], ['links', 'link', 'Links'], ['fotos', 'camera', 'Fotos de perfil'], ['regras', 'cadeado', 'O que é grátis'], ['planilha', 'arquivo', 'Planilha']]]];
  T.home = { t: 'Administrador', m: function () {
    C.innerHTML = (/deploy-preview|localhost/.test(location.hostname) ? '<p class="adn-av2">' + ic('raio') + 'O que você salvar aqui já muda a área que os alunos usam hoje.</p>' : '') + '<button type="button" class="adn-bs" data-adn="alunos" data-foco="1">' + ic('lupa') + '<span>Buscar aluno</span></button><div class="adn-pd" id="adn-pd"></div>' + GR.map(function (g) { return '<h2>' + g[0] + '</h2><div class="adn-g">' + g[1].map(function (b) { return '<button type="button" class="adn-t" data-adn="' + b[0] + '"><span>' + ic(b[1]) + '</span><b>' + b[2] + '</b><i id="adn-n-' + b[0] + '"></i></button>'; }).join('') + '</div>'; }).join('');
    var v = vez; pendencias().then(function (p) {
      if (v !== vez) return; var l = [['duv', 'pergunta', 'Dúvidas', 'respostas', 'duv'], ['ped', 'calendario', 'Pedidos de aula', 'mentorias'], ['com', 'mensagem', 'Comentários', 'respostas', 'com'], ['fotos', 'camera', 'Fotos pra ver', 'fotos'], ['conf', 'email', 'Sem confirmar', 'alunos', 'conf']].filter(function (x) { return p[x[0]]; });
      $('adn-pd').innerHTML = l.length ? '<h2>Esperando você</h2><div class="adn-pr">' + l.map(function (x) { return '<button type="button" data-adn="' + x[3] + '"' + (x[4] ? ' data-arg="' + x[4] + '"' : '') + '><b>' + p[x[0]] + '</b><span>' + x[2] + '</span></button>'; }).join('') + '</div>' : '<div class="adn-ok">' + ic('check') + 'Ninguém esperando você</div>';
      var n = $('adn-n-alunos'); if (n) n.textContent = p.total || '';
    });
  } };

  /* 2. alunos (junta Acessos, Alunos e Planilha) */
  var F = { q: '', pl: 'todos', sit: 'todos', or: 'todas', pg: 'todos' };
  T.alunos = { t: 'Alunos', d: function () { return '<button type="button" class="adn-v" data-adn="filtro" aria-label="Filtrar">' + ic('filtro') + '<i class="' + (F.sit !== 'todos' || F.or !== 'todas' || F.pg !== 'todos' ? 'on' : '') + '"></i></button>'; }, m: function (arg, op) {
    if (arg === 'conf') { F = { q: '', pl: 'todos', sit: 'conf', or: 'todas', pg: 'todos' }; cab(); }
    C.innerHTML = '<label class="adn-bs">' + ic('lupa') + '<input id="adn-q" type="search" placeholder="Nome ou e-mail" aria-label="Buscar aluno" value="' + E(F.q) + '"></label><div id="adn-al">' + carregando + '</div>'; if (op && op.foco) $('adn-q').focus();
    var v = vez; alunos(op && op.novo).then(function () { if (v === vez) lista(); });
  } };
  /* no endereço de teste a chave que lista os logins não está ligada: a tela diz isso em vez de mostrar zero */
  var SEMCH = 'A lista de alunos e logins abre quando a área nova for pro ar.', dsl = null;
  function desligado() { if (!dsl) dsl = admFetch('/auth/v1/admin/users?page=1&per_page=1').then(function (r) { return r.json(); }).then(function (j) { return /MEMBROS_SERVICE_KEY/.test(JSON.stringify(j)); }).catch(function () { dsl = null; return false; }); return dsl; }
  function avisaCh() { var v = vez; desligado().then(function (x) { if (x && v === vez) { C.insertAdjacentHTML('afterbegin', '<p class="adn-av2">' + ic('cadeado') + SEMCH + '</p>'); H.classList.add('sem-ch'); } }); }
  function passa(u, semPl) { var n = u.n, t = n.p.pago ? 'pago' : n.p.lib ? 'lib' : 'gratis'; return (semPl || F.pl === 'todos' || n.p.k === F.pl) && (F.sit === 'todos' || (F.sit === 'conf' ? !n.conf : n.sit === F.sit)) && (F.or === 'todas' || (n.o && n.o.k === F.or)) && (F.pg === 'todos' || t === F.pg) && (!F.q || sem(n.nome + ' ' + n.email).indexOf(sem(F.q)) >= 0); }
  function lista() {
    var b = $('adn-al'); if (!b) return; if (!U.l.length) {
      b.innerHTML = vazio('pessoas', 'Não consegui carregar os alunos') + '<button type="button" class="nv-btn adn-c1" data-adn="recarrega">Tentar de novo</button>';
      desligado().then(function (x) { if (x && b.isConnected) b.innerHTML = vazio('cadeado', SEMCH); }); return;
    }
    var base = U.l.filter(function (u) { return passa(u, true); }), c = {}; base.forEach(function (u) { c[u.n.p.k] = (c[u.n.p.k] || 0) + 1; });
    var l = base.filter(function (u) { return passa(u); }), at = { conf: 'Sem confirmar o e-mail', ativo: 'Ativos', parado: 'Parados', inativo: 'Sumidos' }[F.sit];
    b.innerHTML = (at || F.or !== 'todas' || F.pg !== 'todos' ? '<button type="button" class="adn-lf" data-adn="limpa">' + E([at, F.pg !== 'todos' ? { pago: 'Pagos', lib: 'Liberados por você', gratis: 'Grátis' }[F.pg] : '', F.or !== 'todas' ? (EBG_ORIGEM.lista.filter(function (o) { return o.k === F.or; })[0] || {}).nome : ''].filter(Boolean).join(', ')) + ic('x') + '</button>' : '') +
      pilulas('pl', [['todos', 'Todos', base.length]].concat(['inteligente', 'genio', 'eom', 'gratis'].map(function (k) { return [k, PL[k], c[k] || 0]; })), F.pl) +
      (l.length ? '<div class="adn-l">' + l.map(function (u) { var n = u.n; return '<button type="button" class="adn-li" data-adn="ficha" data-arg="' + u.id + '"><span class="adn-av">' + ava(n.nome, n.foto, '', n.mol) + '<i class="s-' + n.sit + '"></i></span><span class="tx"><b>' + E(n.nome) + '</b><small>' + (n.conf ? visto(n.dias) : 'falta confirmar o e-mail') + '</small></span><em class="p-' + n.p.k + '">' + PL[n.p.k] + '</em></button>'; }).join('') + '</div>' : vazio('lupa', 'Ninguém com esse filtro'));
  }
  function filtro() {
    var g = function (k, t, l) { return '<h3>' + t + '</h3><div class="adn-op">' + l.map(function (x) { return '<button type="button" class="' + (F[k] === x[0] ? 'on' : '') + '" data-adn="fil" data-k="' + k + '" data-v="' + x[0] + '">' + (x[2] ? '<i style="background:' + x[2] + '"></i>' : '') + E(x[1]) + '</button>'; }).join('') + '</div>'; };
    NV.folha('<h2>Filtrar</h2>' + g('sit', 'Entrou na área', [['todos', 'Todos'], ['ativo', 'Nesta semana', '#22c55e'], ['parado', 'Neste mês', '#f59e0b'], ['inativo', 'Sumiu', '#ef4444'], ['conf', 'Sem confirmar']]) + g('pg', 'Acesso', [['todos', 'Todos'], ['pago', 'Pagou'], ['lib', 'Você liberou'], ['gratis', 'Grátis']]) + (W.EBG_ORIGEM ? g('or', 'De onde veio', [['todas', 'Todas']].concat(EBG_ORIGEM.lista.filter(function (o) { return U.l.some(function (u) { return u.n.o && u.n.o.k === o.k; }); }).map(function (o) { return [o.k, o.nome, o.cor]; }))) : '') + '<button type="button" class="nv-btn m" data-fox>Ver alunos</button>', 'fo-adn', 'Filtrar alunos');
  }

  /* 3. ficha do aluno: os botões que mais se usa em cima; plano, origem, contato e conquistas embaixo */
  var aluno = function (id) { return U.l.filter(function (u) { return u.id === id; })[0]; };
  T.ficha = { t: '', m: async function (id) {
    var v = vez; C.innerHTML = carregando; await alunos(); if (v !== vez) return; var u = aluno(id); if (!u) { C.innerHTML = vazio('pessoa', 'Não achei esse aluno'); return; } topoFicha(u);
    await espera(function () { return $('adm-alunos'); }); if (v !== vez) return; H.innerHTML = '<div class="adn-ld adn-ld2" role="status" aria-label="Carregando"><i></i><i></i><i></i></div>'; hospeda($('adm-alunos')); $('adm-alunos').classList.add('adn-fi'); $('adm-alunos-c').scrollIntoView = function () {}; aba('alunos');
    var ok = await espera(function () { if (v !== vez) return true; if (D.querySelector('#adm-alunos [data-al-save="' + id + '"]')) return true; var l = D.querySelector('#adm-alunos .al-r[data-al="' + id + '"]'); if (l) l.click(); return false; }, 120);
    if (v === vez) { var x = H.querySelector('.adn-ld2'); if (x) x.remove(); if (!ok) H.insertAdjacentHTML('beforeend', vazio('repetir', 'Não carregou. Volte e abra de novo')); }
  }, s: function () { var p = $('adm-alunos'); if (p) { p.classList.remove('adn-fi'); var f = p.querySelector('.al-h [data-al=""]'); if (f) f.click(); } } };
  function topoFicha(u) {
    var n = u.n, x = 'data-arg="' + u.id + '"';
    C.innerHTML = '<div class="adn-fh">' + ava(n.nome, n.foto, 'g', n.mol) + '<h2>' + E(n.nome) + '</h2><p>' + E(n.email) + '</p><div class="adn-ch"><em class="p-' + n.p.k + '">' + PL[n.p.k] + '</em><span><i class="s-' + n.sit + '"></i>' + visto(n.dias) + '</span></div></div>' +
      (n.conf ? '' : '<button type="button" class="nv-btn adn-c1" data-adn="confirma" ' + x + '>' + ic('email') + 'Confirmar o e-mail dele</button>') +
      '<div class="adn-as">' + acao('zap', 'zap', 'WhatsApp', n.zap ? '' : 'ap', x) + acao('senha', 'chave', 'Nova senha', '', x) + acao('ment', 'conversa', n.ment ? 'Mentoria' : 'Pôr na mentoria', '', x) + acao('compras', 'carrinho', 'Compras', '', x) + acao('diag', 'prisma', 'Diagnóstico', '', x) + acao('apaga', 'lixo', 'Apagar', 'r', x) + '</div>';
  }
  function compras(u) {
    var r = u.n.rows; NV.folha('<h2>Compras e acessos</h2>' + (r.length ? '<div class="adn-l">' + r.map(function (c) { var m = /^manual-/i.test(c.pedido || ''); return '<div class="adn-li"><span class="adn-ic">' + ic(m ? 'presente' : 'carrinho') + '</span><span class="tx"><b>' + E(c.produto || 'Produto') + '</b><small>' + (m ? 'liberado por você' : 'compra na Kiwify') + (c.created_at ? ', ' + new Date(c.created_at).toLocaleDateString('pt-BR') : '') + '</small></span><button type="button" class="adn-x" data-adn="tira" data-arg="' + u.id + '" data-p="' + E(c.pedido) + '" aria-label="Tirar esse acesso">' + ic('lixo') + '</button></div>'; }).join('') + '</div>' : vazio('carrinho', 'Nenhuma compra ainda')), 'fo-adn', 'Compras e acessos');
  }

  /* 4. logins (junta Criar Acesso e os links de cadastro) */
  var Lg = 'link';
  T.logins = { t: 'Logins', m: function () {
    C.innerHTML = pilulas('lg', [['link', 'Mandar um link'], ['criar', 'Criar eu mesmo']], Lg);
    var d = D.createElement('div'); d.className = 'adn-lx'; d.innerHTML = linha('alunos', 'chave', 'Trocar a senha de alguém') + linha('alunos', 'email', 'Confirmar e-mail', 'data-arg="conf"') + linha('links', 'link', 'Todos os links');
    H.className = 'lg-' + Lg; avisaCh(); painelAntigo('criar').then(function () { var p = $('adm-criar'); if (p && p.classList.contains('adn-in')) { [].forEach.call(p.querySelectorAll('.admin-form'), function (f, i) { f.dataset.lg = ['link', 'criar', 'info'][i] || ''; }); H.appendChild(d); } });
  } };

  /* 5. mentorias (junta Mentorias do professor, Central das Mentorias e Salas fixas) */
  T.mentorias = { t: 'Mentorias', d: function () { return '<button type="button" class="adn-v p" data-mt="novo" aria-label="Nova mentoria">' + ic('mais1') + '</button>'; }, m: function () {
    C.innerHTML = '<div class="adn-as t3">' + '<button type="button" class="adn-ac" data-mt="minha"><span>' + ic('camera') + '</span><b>Minha sala</b></button>' + acao('relat', 'jornal', 'Relatórios') + '<button type="button" class="adn-ac" data-mt="importar"><span>' + ic('baixar') + '</span><b>Importar</b></button></div><div id="adn-me">' + carregando + '</div>';
    var v = vez; if (men().alunos.length) mentorias(); (W.EBG_MENTORIA ? EBG_MENTORIA.recarregar() : Promise.resolve()).then(function () { if (v === vez) mentorias(); }); if (!U.ok) alunos().then(function () { if (v === vez) mentorias(); });
  } };
  var hhmm = function (d) { return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); }, SEM = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function mentorias() {
    var b = $('adn-me'); if (!b) return; var M = men(), G = W.EBG_MENTORIA, ag = Date.now(), prox = [], fim = [];
    var ped = M.enc.filter(function (e) { return e.status === 'pedido'; }).sort(function (a, c) { return new Date(a.inicio) - new Date(c.inicio); });
    M.alunos.forEach(function (a) {
      if (a.ativo === false) return; M.enc.forEach(function (e) { var t = +new Date(e.inicio); if (e.mentoria_id === a.id && e.status === 'confirmado' && t > ag - 54e5 && t < ag + 7 * DIA) prox.push({ a: a, d: new Date(e.inicio) }); }); (G.fixos(a, 4) || []).forEach(function (f) { if (+f < ag + 7 * DIA) prox.push({ a: a, d: f }); });
      if (a.fim) { var p = String(a.fim).split('-'), k = Math.ceil((new Date(+p[0], +p[1], 0, 23, 59) - ag) / DIA); if (k <= 30) fim.push({ a: a, k: k }); }
    });
    prox.sort(function (x, y) { return x.d - y.d; });
    var av = function (a) { return '<span class="adn-av">' + ava(a.nome, a.foto, '', plM(a)) + (G.on(a) ? '<i class="s-ativo"></i>' : '') + '</span>'; };
    var item = function (a) { var f = (G.fixos(a, 1) || [])[0], ft = G.feitos(a), pd = ped.some(function (e) { return e.mentoria_id === a.id; }); return '<button type="button" class="adn-li' + (a.ativo === false ? ' off' : '') + '" data-adn="mentor" data-arg="' + a.id + '">' + av(a) + '<span class="tx"><b>' + E(a.nome) + '</b><small>' + (G.on(a) ? 'na sala agora' : f ? SEM[f.getDay()] + ', ' + hhmm(f) : 'sem horário fixo') + '</small></span>' + (pd ? '<em class="p-genio">Pedido</em>' : (a.emails || []).length || a.live_id ? (a.encontros_total ? '<em>' + ft + '/' + a.encontros_total + '</em>' : ic('dir')) : '<em class="p-r">Sem e-mail</em>') + '</button>'; };
    var gr = function (t, l) { return l.length ? '<h2>' + t + '</h2><div class="adn-l">' + l.map(item).join('') + '</div>' : ''; }, viva = M.alunos.filter(function (a) { return a.ativo !== false; });
    b.innerHTML = (ped.length ? '<h2>Pedidos</h2><div class="adn-l">' + ped.map(function (e) { var a = M.alunos.filter(function (x) { return x.id === e.mentoria_id; })[0] || { nome: e.email || 'Aluno' }, d = new Date(e.inicio); return '<div class="adn-pe" data-e="' + e.id + '"><div>' + av(a) + '<span class="tx"><b>' + E(a.nome) + '</b><small>' + SEM[d.getDay()] + ', ' + MES[d.getMonth()] + ' ' + d.getDate() + ', ' + hhmm(d) + '</small></span></div><div class="adn-2"><button type="button" class="nv-btn m2" data-mt="recusar">Recusar</button><button type="button" class="nv-btn" data-mt="confirmar">Confirmar</button></div></div>'; }).join('') + '</div>' : '') +
      (prox.length ? '<h2>Esta semana</h2><div class="adn-dd">' + prox.slice(0, 12).map(function (p) { return '<button type="button" data-adn="mentor" data-arg="' + p.a.id + '"><small>' + SEM[p.d.getDay()] + '</small><b>' + p.d.getDate() + '</b><span>' + hhmm(p.d) + '</span><em>' + E(p.a.nome) + '</em></button>'; }).join('') + '</div>' : '') +
      (fim.length ? '<h2>Acabando</h2><div class="adn-l">' + fim.sort(function (x, y) { return x.k - y.k; }).map(function (f) { return '<button type="button" class="adn-li" data-adn="mentor" data-arg="' + f.a.id + '">' + av(f.a) + '<span class="tx"><b>' + E(f.a.nome) + '</b><small>hora de oferecer a renovação</small></span><em class="p-r">' + (f.k < 0 ? 'Acabou' : f.k + ' dias') + '</em></button>'; }).join('') + '</div>' : '') +
      gr('Individual', viva.filter(function (a) { return !a.live_id && a.tipo === 'particular'; })) + gr('Casais', viva.filter(function (a) { return !a.live_id && a.tipo === 'casal'; })) + gr('Turmas', viva.filter(function (a) { return !a.live_id && a.tipo === 'turma'; })) + gr('Lives fixas', viva.filter(function (a) { return a.live_id; })) + gr('Pausadas', M.alunos.filter(function (a) { return a.ativo === false; })) + (M.alunos.length ? '' : vazio('conversa', 'Nenhuma mentoria ainda'));
  }
  var mAt = null, mSt = D.createElement('style'); D.head.appendChild(mSt);
  T.mentor = { t: '', m: async function (id) {
    mAt = id; var v = vez, a = men().alunos.filter(function (x) { return x.id === id; })[0]; if (!a) { C.innerHTML = vazio('conversa', 'Não achei essa mentoria'); return; } topoMentor(a); if (a.live_id) return;
    mSt.textContent = '#adn .adn-in#pane-mentoria .mt-al[data-id="' + id + '"]{display:block!important}'; var p = $('pane-mentoria'); if (!p) return; hospeda(p);
    if (!p.querySelector('.mt-al[data-id="' + id + '"]')) await EBG_MENTORIA.recarregar(); if (v !== vez) return; if (!p.querySelector('.mt-al[data-id="' + id + '"] .mt-ed')) { var t = p.querySelector('.mt-al[data-id="' + id + '"] .top'); if (t) t.click(); }
  } };
  function topoMentor(a) {
    var G = EBG_MENTORIA, f = (G.fixos(a, 1) || [])[0], x = 'data-id="' + a.id + '" ', mt = function (k, i, t, c) { return '<button type="button" class="adn-ac ' + (c || '') + '" data-mt="' + k + '" ' + x + '><span>' + ic(i) + '</span><b>' + t + '</b></button>'; };
    C.innerHTML = '<div class="adn-fh">' + ava(a.nome, a.foto, 'g', plM(a)) + '<h2>' + E(a.nome) + '</h2><p>' + ({ particular: 'Individual', casal: 'Casal', turma: 'Turma' }[a.tipo] || '') + (f ? ', ' + SEM[f.getDay()] + ', ' + hhmm(f) : '') + '</p></div><button type="button" class="nv-btn adn-c1" data-mt="prof" ' + x + '>' + ic('camera') + 'Entrar na sala</button><div class="adn-as">' +
      mt('edit-m', 'lapis', 'Editar') + (a.live_id ? '' : mt('copiar', 'link', 'Copiar link') + acao('mzap', 'zap', 'WhatsApp', a.whatsapp ? '' : 'ap', 'data-arg="' + a.id + '"') + acao('mrel', 'jornal', 'Relatórios', '', 'data-arg="' + a.id + '"')) + mt('status', a.ativo === false ? 'play' : 'pausa', a.ativo === false ? 'Reativar' : 'Pausar') + acao('mapaga', 'lixo', 'Apagar', 'r', 'data-arg="' + a.id + '"') + '</div>';
  }

  /* 6. respostas (junta dúvidas e comentários do professor e do admin) */
  var Rs = 'duv';
  T.respostas = { t: 'Respostas', m: function (arg) {
    if (arg) Rs = arg; C.innerHTML = pilulas('rs', [['duv', 'Dúvidas'], ['com', 'Comentários']], Rs);
    if (Rs === 'duv') painelAntigo('duvidas'); else { hospeda($('mm-comentarios')); $('mm-comentarios').style.display = ''; if (W.EBG_PCOM) EBG_PCOM.abrir(); }
    pendencias().then(function (p) { var b = C.querySelectorAll('.adn-pl button'); if (b.length !== 2 || !b[0].dataset.v) return; [p.duv, p.com].forEach(function (n, i) { if (n && !b[i].querySelector('i')) b[i].insertAdjacentHTML('beforeend', '<i>' + n + '</i>'); }); });
  } };

  /* 7. as outras partes do painel */
  T.aulas = { t: 'Aulas', d: function () { return '<button type="button" class="adn-v" data-adn="crono" aria-label="Datas automáticas">' + ic('calendario') + '</button><button type="button" class="adn-v p" data-adn="novomod" aria-label="Novo módulo">' + ic('mais1') + '</button>'; }, m: function () { C.innerHTML = ''; painelAntigo('modulos'); } };
  var Un = 'cards';
  T.universos = { t: 'Universos', m: function () { C.innerHTML = pilulas('un', [['cards', 'Cards'], ['boas', 'Boas-vindas'], ['tour', 'Tutorial']], Un); H.className = 'un-' + Un; painelAntigo('universos'); } };
  T.maratona = { t: 'Maratona', m: function () { C.innerHTML = ''; painelAntigo('mt10'); } };
  T.links = { t: 'Links', m: function () { C.innerHTML = '<div id="gz-c"></div>'; if (NV.grupos) NV.grupos($('gz-c')); painelAntigo('links'); } };
  T.numeros = { t: 'Números', m: function () { C.innerHTML = ''; painelAntigo('painel'); avisaCh(); } };
  T.planilha = { t: 'Planilha', d: function () { return '<button type="button" class="adn-v p" data-adn="csv" aria-label="Baixar a planilha">' + ic('baixar') + '</button>'; }, m: function () { C.innerHTML = ''; painelAntigo('planilha'); avisaCh(); } };

  /* o menu do aluno: nome, ícone, quem vê e a ordem (arrastando). A ordem e o ícone valem só na área nova. */
  var cfg = function () { return AS().cfg || {}; }, BAIXO = ['home', 'maratona', 'lives', 'modulos'], DENTRO = ['devocionais', 'bussola', 'prisma', 'admin', 'mais', 'agendar-x'];
  T.menu = { t: 'Menu', d: function () { return '<button type="button" class="adn-v p" data-ed="uni-novo" aria-label="Novo universo">' + ic('mais1') + '</button>'; }, m: menuTela };
  function menuTela() {
    var vi = {}, l = [].filter.call(D.querySelectorAll('.sidebar .nav-pill'), function (n) { var k = NV.chave(n); if (!k || vi[k] || DENTRO.indexOf(k) >= 0 || n.id === 'mi-meuperfil') return false; vi[k] = 1; return true; });
    var od = function (n) { return n.dataset.nvo ? 100 + +n.dataset.nvo : NV.chave(n) === 'mentoria' ? 39 : +n.style.order || 99; }; l.sort(function (a, b) { return od(a) - od(b); });
    var li = function (n, a) { var k = NV.chave(n), s = n.querySelectorAll(':scope>span')[1], of = n.classList.contains('mi-oculto') || (cfg().menus || {})[k] && cfg().menus[k].oculto; return '<div class="adn-li' + (of ? ' off' : '') + '" data-k="' + E(k) + '">' + (a ? '<span class="drag-handle" aria-label="Arrastar">⠿</span>' : '') + '<span class="adn-ic">' + ic(NV.icDe(k) || 'brilho') + '</span><span class="tx"><b>' + E((s || n).textContent.trim()) + '</b>' + (of ? '<small>escondido dos alunos</small>' : '') + '</span><button type="button" class="adn-v" data-ed="menu-ed" data-k="' + E(k) + '" aria-label="Editar">' + ic('lapis') + '</button></div>'; };
    C.innerHTML = '<h2>Barra de baixo</h2><div class="adn-l">' + l.filter(function (n) { return BAIXO.indexOf(NV.chave(n)) >= 0; }).sort(function (a, b) { return BAIXO.indexOf(NV.chave(a)) - BAIXO.indexOf(NV.chave(b)); }).map(function (n) { return li(n); }).join('') + '</div><h2>Resto do menu</h2><div class="adn-l adn-om">' + l.filter(function (n) { return BAIXO.indexOf(NV.chave(n)) < 0; }).map(function (n) { return li(n, 1); }).join('') + '</div>';
  }
  async function salvaNova(patch, ok) { try { await EBG_ED.salvar(patch); if (AS().cfg) Object.assign(AS().cfg, patch); NV.menu(); if (ok) toast(ok, '#10b981'); } catch (e) { toast('Não salvou: ' + (e.message || e), '#ef4444'); } }

  /* arrastar pela alça, com o dedo ou o mouse, em todas as listas: menu, módulos, aulas e cards */
  var g = null;
  raiz.addEventListener('pointerdown', function (e) {
    var h = e.target.closest('.drag-handle'); if (!h) return; var it = h.closest('.adn-om .adn-li,.adm-lesson-row,.adm-mod-item'); if (!it) return; e.preventDefault(); e.stopPropagation();
    var c = it.classList.contains('adm-lesson-row') ? '.adm-lesson-row' : it.classList.contains('adm-mod-item') ? '.adm-mod-item' : '.adn-li', l = [].filter.call(it.parentNode.children, function (x) { return x.matches(c); });
    g = { it: it, l: l, de: l.indexOf(it), c: c, y: e.clientY }; it.setAttribute('draggable', 'false'); it.classList.add('adn-arr'); try { h.setPointerCapture(e.pointerId); } catch (x) {}
  });
  raiz.addEventListener('pointermove', function (e) {
    if (!g) return; e.preventDefault(); var y = e.clientY, r0 = raiz.getBoundingClientRect(); if (y > r0.bottom - 90) raiz.scrollTop += 12; else if (y < r0.top + 110) raiz.scrollTop -= 12;
    var l = [].filter.call(g.it.parentNode.children, function (x) { return x.matches(g.c); });
    for (var i = 0; i < l.length; i++) { var o = l[i]; if (o === g.it) continue; var r = o.getBoundingClientRect(), m = r.top + r.height / 2; if (y < m && l.indexOf(g.it) > i) { o.parentNode.insertBefore(g.it, o); break; } if (y > m && l.indexOf(g.it) < i && (i === l.length - 1 || y < l[i + 1].getBoundingClientRect().top + 4)) { o.insertAdjacentElement('afterend', g.it); break; } }
  });
  function solta(ok) {
    if (!g) return; var x = g, l = [].filter.call(x.it.parentNode.children, function (y) { return y.matches(x.c); }), pra = l.indexOf(x.it); g = null; x.it.classList.remove('adn-arr'); if (!ok || pra === x.de) return;
    if (x.it.matches('.adn-li')) return salvaNova({ nvOrdem: l.map(function (y) { return y.dataset.k; }), nvOrdemV: 2 }, 'Ordem do menu salva');
    if (x.it.dataset.kind) return reorderSave(x.it.dataset.kind, x.it.dataset.mod || null, x.de, pra);
    var alvo = x.l[pra], ev = function (t, el, y) { var v = new Event(t, { bubbles: true, cancelable: true }); v.clientY = y; el.dispatchEvent(v); }, b = alvo.getBoundingClientRect(); ev('dragstart', x.it, 0); ev('drop', alvo, pra > x.de ? b.bottom - 1 : b.top + 1);
  }
  raiz.addEventListener('pointerup', function () { solta(1); }); raiz.addEventListener('pointercancel', function () { solta(0); });
  raiz.addEventListener('touchmove', function (e) { if (g) e.preventDefault(); }, { passive: false });

  /* editar um menu: o ícone é escolhido numa grade de ícones de linha */
  var GI = 'home check lives modulos jogos materiais feed eom culture viagens giz calendario prompts agendar planos indicar bussola prisma suporte bandeira corrida alvo arquivo livro livros fone microfone musica camera filme foto globo estrela foguete coracao lua sol cafe trofeu medalha cerebro planta igreja familia maleta aviao mercado letras pergunta jornal megafone lista grafico conversa pessoas formado oracao'.split(' '), icSel = null;
  var EMO = { home: '🏠', maratona: '🏃', lives: '📺', modulos: '📚', jogos: '🎮', materiais: '📦', bussola: '🧭', prisma: '🔷' };
  function gradeIcone() {
    var m = $('mi-menu-modal'); if (!m || !m.classList.contains('open')) return; var i = $('mn-icone'), k = D.body.dataset.adnMk || ''; if (!i.value.trim()) i.value = ((cfg().menus || {})[k] || {}).icone || EMO[k] || '✨';
    icSel = k ? NV.icDe(k) : 'estrela'; var b = $('adn-gi'); if (!b) { b = D.createElement('div'); b.id = 'adn-gi'; $('mn-nome').closest('div[style*="grid"]').insertAdjacentElement('afterend', b); }
    b.innerHTML = GI.filter(function (x) { return W.NVI[x]; }).map(function (x) { return '<button type="button" data-gi="' + x + '" class="' + (x === icSel ? 'on' : '') + '" aria-label="' + x + '">' + ic(x) + '</button>'; }).join('');
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gi]'); if (b) { icSel = b.dataset.gi; [].forEach.call(b.parentNode.children, function (x) { x.classList.toggle('on', x === b); }); return; }
    if ((b = e.target.closest('[data-ed="menu-ed"],[data-ed="uni-novo"]'))) { D.body.dataset.adnMk = b.dataset.k || ''; setTimeout(gradeIcone, 30); }
    if (e.target.closest('[data-ed="mn-salvar"]')) {
      var k = D.body.dataset.adnMk, an = Object.keys(cfg().menus || {}), x = icSel; espera(function () { return !$('mi-menu-modal').classList.contains('open'); }, 80).then(function (ok) { if (!ok) return; if (!k) k = Object.keys(cfg().menus || {}).filter(function (y) { return an.indexOf(y) < 0; })[0]; if (!k) return;
        var fim = function () { if (D.body.classList.contains('adn-on') && raiz.dataset.t === 'menu') menuTela(); }; if (x && x !== NV.icDe(k)) { var o = Object.assign({}, cfg().nvIcones || {}); o[k] = x; salvaNova({ nvIcones: o }).then(fim); } else setTimeout(fim, 200); });
    }
  }, true);
  /* no computador, o menu do lado não tem mais lápis apertado: um botão leva pra tela Menu */
  W.addEventListener('pointerdown', function (e) { if (D.body.classList.contains('mi-edit') && e.target.closest && e.target.closest('.sidebar .nav-pill')) e.stopImmediatePropagation(); }, true);
  D.addEventListener('ebg-edit', function () { setTimeout(botoesEd, 60); });
  function botoesEd() {
    var on = D.body.classList.contains('mi-edit'); [].forEach.call(D.querySelectorAll('.adn-org'), function (x) { x.remove(); }); if (!on) return;
    var bt = function (k, i, t) { return '<button type="button" class="adn-org" data-adn="' + k + '">' + ic(i) + t + '</button>'; };
    var nav = D.querySelector('.sidebar-nav'); if (nav) nav.insertAdjacentHTML('beforeend', bt('menu', 'lapis', 'Editar menu')); var p = $('pane-mais'), h = p && p.querySelector('h1'); if (h) h.insertAdjacentHTML('afterend', bt('menu', 'lapis', 'Editar menu'));
    var md = $('mi-mod-ed'); if (md) { md.className = 'adn-org'; md.removeAttribute('style'); md.dataset.adn = 'aulas'; delete md.dataset.ed; md.innerHTML = ic('lapis') + 'Editar módulos e aulas'; } var qz = $('mi-quiz-exp'); if (qz) { qz.className = 'adn-org b'; qz.removeAttribute('style'); qz.innerHTML = ic('lista') + 'Copiar os quizzes'; }
  }

  /* capa enviada por ele ganha da arte pronta (só a que for enviada daqui em diante) */
  ['saveModule', 'saveLesson'].forEach(function (f, i) {
    var o = W[f], t = i ? 'les' : 'mod'; if (!o) return; W[f] = async function () {
      var tem = !!(W._pendingCover || {})[t], e = i ? W._editLes : W._editMod, id = e && e.id, r = await o.apply(this, arguments); if (!tem || $('adm-' + t + '-modal').classList.contains('open')) return r;
      var s = _sb.from(i ? 'mi_lessons' : 'mi_modules').select('id,cover_url'), l = await q(id ? s.eq('id', id) : s.order('created_at', { ascending: false }).limit(1)); if (l[0] && l[0].cover_url) { var c = Object.assign({}, cfg().nvCapas || {}); c[l[0].id] = l[0].cover_url; await salvaNova({ nvCapas: c }); } return r;
    };
  });
  /* o relatório da mentoria pedia uma coluna que não existe e ficava sem o nome do módulo */
  (function lig() { if (!W._sb) return setTimeout(lig, 300); var f = _sb.from; _sb.from = function (t) { var x = f.apply(this, arguments); if (t === 'mi_modules') { var s = x.select; x.select = function (c) { var a = [].slice.call(arguments); if (c === 'id,title') a[0] = 'id,title:name'; return s.apply(x, a); }; } return x; }; })();

  /* 8. vendas (não tinha botão) */
  var V = { q: '', l: [] };
  T.vendas = { t: 'Vendas', m: async function () {
    C.innerHTML = carregando; var v = vez, r = await q(_sb.from('compras').select('pedido,email,produto,created_at').order('created_at', { ascending: false }).limit(1000)); if (v !== vez) return; var vi = {};
    V.l = r.filter(function (c) { var k = String(c.pedido || ''); if (/^manual-/i.test(k)) return false; if (k) { if (vi[k]) return false; vi[k] = 1; } return true; });
    var por = {}, ag = Date.now(), n = function (d) { return V.l.filter(function (c) { return ag - new Date(c.created_at) < d * DIA; }).length; }; V.l.forEach(function (c) { if (ag - new Date(c.created_at) < 90 * DIA) por[c.produto || 'Produto'] = (por[c.produto || 'Produto'] || 0) + 1; });
    var top = Object.keys(por).sort(function (a, b) { return por[b] - por[a]; }).slice(0, 6), mx = por[top[0]] || 1;
    C.innerHTML = '<div class="adn-nu"><div><b>' + n(7) + '</b><span>7 dias</span></div><div><b>' + n(30) + '</b><span>30 dias</span></div><div><b>' + V.l.length + '</b><span>Total</span></div></div>' + (top.length ? '<h2>Mais vendidos</h2><div class="adn-ba">' + top.map(function (k) { return '<div><span>' + E(k) + '</span><b>' + por[k] + '</b><i style="width:' + Math.round(por[k] / mx * 100) + '%"></i></div>'; }).join('') + '</div>' : '') + '<h2>Compras</h2><label class="adn-bs">' + ic('lupa') + '<input id="adn-vq" type="search" placeholder="E-mail ou produto" aria-label="Buscar venda" value="' + E(V.q) + '"></label><div id="adn-vl"></div>'; vendas();
  } };
  function vendas() { var b = $('adn-vl'); if (!b) return; var l = V.l.filter(function (c) { return !V.q || sem(c.email + ' ' + c.produto).indexOf(sem(V.q)) >= 0; }).slice(0, 60); b.innerHTML = l.length ? '<div class="adn-l">' + l.map(function (c) { var d = new Date(c.created_at); return '<div class="adn-li"><span class="adn-dt"><b>' + d.getDate() + '</b><small>' + MES[d.getMonth()] + '</small></span><span class="tx"><b>' + E(c.produto || 'Produto') + '</b><small>' + E(c.email) + '</small></span></div>'; }).join('') + '</div>' : vazio('carrinho', V.q ? 'Nada com essa busca' : 'Nenhuma venda ainda'); }

  /* acabamento das telas antigas: título curto, partes da ficha que abrem no toque, número de aulas claro */
  var aberto = { Plano: 1 };
  function arruma() {
    [].forEach.call(H.querySelectorAll('#adm-universos>.admin-form'), function (f) { f.dataset.un = f.id === 'adm-tour-box' ? 'tour' : f.querySelector('#adm-bv-url') ? 'boas' : 'cards'; });
    [].forEach.call(H.querySelectorAll('.adn-fi .al-d:not([data-w])'), function (d) {
      d.dataset.w = 1; [].forEach.call(d.querySelectorAll('h5'), function (h) {
        var t = h.textContent.replace(/ \(.*\)/, '').trim(), x = D.createElement('details'), n = h.nextSibling, l = []; while (n && n.nodeName !== 'H5') { l.push(n); n = n.nextSibling; }
        if (t === 'Acesso') { h.remove(); l.forEach(function (y) { y.remove(); }); return; } t = { Origem: 'De onde veio', Contato: 'WhatsApp', 'Aluno desde': 'Aluno desde', 'Conquistas e selos': 'Conquistas' }[t] || t;
        x.className = 'adn-de'; x.open = !!aberto[t]; x.innerHTML = '<summary>' + E(t) + ic('baixo') + '</summary>'; h.parentNode.insertBefore(x, h); h.remove(); l.forEach(function (y) { x.appendChild(y); }); x.addEventListener('toggle', function () { aberto[t] = x.open; });
      });
    });
    [].forEach.call(H.querySelectorAll('.adm-mod-head:not([data-w])'), function (d) { d.dataset.w = 1; var s = d.querySelector('div:nth-child(3)>div:last-child'), m = s && s.textContent.match(/(\d+) cadastradas? · (\d+) no ar/); if (m) s.textContent = m[1] + (m[1] === '1' ? ' aula, ' : ' aulas, ') + m[2] + ' no ar'; var b = d.querySelector('button'); if (b) b.setAttribute('aria-label', 'Editar módulo'); });
    var PC = { genio: 'Gênio', inteligente: 'Inteligente', mission: 'Mission', eom: 'Mission', gratis: 'Grátis', programa: 'Inteligente' }; [].forEach.call(H.querySelectorAll('#pl-tab tr>td:nth-child(3)'), function (d) { var t = PC[d.textContent.trim().toLowerCase()]; if (t && d.textContent !== t) d.textContent = t; });
    [].forEach.call(H.querySelectorAll('.lk-g h4:not([data-w]),.lk-n:not([data-w])'), function (d) { d.dataset.w = 1; var w = D.createTreeWalker(d, 4), n; while ((n = w.nextNode())) n.nodeValue = n.nodeValue.replace(/ \([^)]*\)/g, '').replace(/ · /g, ', ').replace(/^🧲\s*/u, ''); });
    [].forEach.call(H.querySelectorAll('#adm-mt10>div>:first-child:not([data-w])'), function (d) { d.dataset.w = 1; var w = D.createTreeWalker(d, 4), n; while ((n = w.nextNode())) n.nodeValue = n.nodeValue.replace(/ \((?!\d)[^)]*\)/g, ''); });
    [].forEach.call(H.querySelectorAll('.lk-r a.admin-btn:not([data-w])'), function (a) { a.dataset.w = 1; a.innerHTML = NV.marca('whatsapp'); a.setAttribute('aria-label', 'Mandar no WhatsApp'); });
  }
  var arT = 0; new MutationObserver(function () { if (!arT) arT = setTimeout(function () { arT = 0; arruma(); }, 16); }).observe(H, { childList: true, subtree: true });

  /* ───────── abrir, voltar, sair ───────── */
  function cab() { var x = pilha[pilha.length - 1], t = T[x.k]; raiz.querySelector('.adn-h h1').textContent = t.t; raiz.querySelector('.adn-hr').innerHTML = (t.d ? t.d() : '') + (x.k === 'home' ? NVT.botao() + '<button type="button" class="adn-v" data-mm="aluno" aria-label="Ver como aluno">' + ic('olho') + '</button>' : ''); }
  function mostra(op) {
    var x = pilha[pilha.length - 1]; vez++; devolve(); mSt.textContent = ''; H.innerHTML = ''; H.className = ''; C.innerHTML = ''; raiz.dataset.t = x.k; cab(); T[x.k].m(x.a, op || {}); raiz.scrollTop = op && op.y || 0;
  }
  function sai() { var x = pilha[pilha.length - 1]; if (x && T[x.k].s) T[x.k].s(); }
  function abre(k, a, op) { if (k === 'home') pilha = []; else if (pilha.length) { sai(); pilha[pilha.length - 1].y = raiz.scrollTop; } pilha.push({ k: k, a: a }); mostra(op); }
  function volta() { sai(); pilha.pop(); if (!pilha.length) { fecha(); EBG_MODOS.abrir(); return; } mostra({ y: pilha[pilha.length - 1].y }); }
  function fecha() { if (!D.body.classList.contains('adn-on')) return; sai(); vez++; devolve(); D.body.classList.remove('adn-on'); }
  function entra(k, a) {
    if (!admin()) return; var p = $('mm-porta'), r = $('mm-prof'); if (p) p.classList.remove('on'); if (r) r.classList.remove('on'); D.body.classList.remove('mm-ed', 'mm-sec', 'adn-edt'); if (W.MI_EDIT) MI_EDIT.ligar(false);
    try { localStorage.setItem('mi_modo_adm', 'admin'); sessionStorage.setItem('mm_ok', '1'); } catch (e) {} D.body.classList.add('adn-on'); if (!pilha.length || k) { abre('home'); if (k && k !== 'home') abre(k, a); } else mostra();
  }
  function editar() { fecha(); EBG_MODOS.editor(); D.body.classList.add('adn-edt'); if (W.goTo) goTo('home', D.querySelector('.nav-pill')); }
  W.EBG_ADMIN = { abrir: entra, fechar: fecha };

  /* ───────── cliques ───────── */
  async function depois() { await alunos(true); var x = pilha[pilha.length - 1]; if (x && x.k === 'ficha' && D.body.classList.contains('adn-on')) { var u = aluno(x.a); if (u) topoFicha(u); else volta(); } else if (x && x.k === 'alunos') lista(); }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-adn]'); if (!b) return; var k = b.dataset.adn, a = b.dataset.arg, u = a && aluno(a);
    if (k === 'volta') return volta(); if (k === 'entra') return entra(); if (k === 'sim') { NV.fechaFolha(); if (sim) sim(); sim = null; return; }
    if (k === 'editar') return editar(); if (k === 'fotos') return W.EBG_FOTO && EBG_FOTO.revisar(); if (k === 'regras') { var g = $('btn-gerenciar'); if (g) g.click(); return; }
    if (k === 'pl') { F.pl = b.dataset.v; return lista(); } if (k === 'limpa') { F.sit = 'todos'; F.or = 'todas'; F.pg = 'todos'; cab(); return lista(); } if (k === 'recarrega') return mostra({ novo: 1 });
    if (k === 'filtro') return filtro(); if (k === 'fil') { F[b.dataset.k] = b.dataset.v; [].forEach.call(b.parentNode.children, function (x) { x.classList.toggle('on', x === b); }); cab(); return lista(); }
    if (k === 'lg') { Lg = b.dataset.v; H.className = 'lg-' + Lg; [].forEach.call(b.parentNode.children, function (x) { x.classList.toggle('on', x === b); }); return; }
    if (k === 'un') { Un = b.dataset.v; H.className = 'un-' + Un; [].forEach.call(b.parentNode.children, function (x) { x.classList.toggle('on', x === b); }); return; }
    if (k === 'rs') { Rs = b.dataset.v; pilha[pilha.length - 1].a = null; return mostra(); }
    if (k === 'crono') { $('adm-modulos').classList.toggle('adn-cr'); return; } if (k === 'novomod') return W.addModule && addModule(); if (k === 'csv') { var c = $('pl-csv'); if (c) c.click(); return; }
    if (k === 'relat') return W.EBG_MDASH && EBG_MDASH.abrir();
    if (k === 'mrel') { if (W.EBG_MDASH && EBG_MDASH.abrir()) EBG_MDASH.aluno(a); return; }
    if (k === 'mzap') { var m = men().alunos.filter(function (x) { return x.id === a; })[0]; if (m && m.whatsapp) W.open('https://wa.me/' + String(m.whatsapp).replace(/\D/g, ''), '_blank', 'noopener'); else if (W.toast) toast('Sem WhatsApp. Toque em Editar e coloque o número.', '#f59e0b'); return; }
    if (k === 'mapaga') { var ma = men().alunos.filter(function (x) { return x.id === a; })[0]; return certeza('Apagar a mentoria de ' + (ma ? ma.nome : '') + '?', 'Apagar', async function () { var r = await _sb.from('mi_mentorias').delete().eq('id', a); if (r.error) return toast('Não apagou: ' + r.error.message, '#ef4444'); toast('Mentoria apagada', '#10b981'); await EBG_MENTORIA.recarregar(); volta(); }); }
    if (k === 'zap' && u) { if (!u.n.zap) [].forEach.call(H.querySelectorAll('.adn-de'), function (x) { if (x.querySelector('#al-zap')) x.open = true; }); if (u.n.zap) W.open('https://wa.me/' + u.n.zap, '_blank', 'noopener'); else { var z = $('al-zap'); if (z) { z.scrollIntoView({ block: 'center' }); z.focus(); } } return; }
    if (k === 'senha' && u) return admReenviar(a); if (k === 'diag' && u) return admPerfil(a); if (k === 'compras' && u) { alunos(true).then(function () { var y = aluno(a); if (y) compras(y); }); return; } if (k === 'apaga' && u) return admApagarAluno(a);
    if (k === 'confirma' && u) { b.disabled = true; admFetch('/auth/v1/admin/users/' + a, { method: 'PUT', body: JSON.stringify({ email_confirm: true }) }).then(function (r) { if (W.toast) toast(r.ok ? 'E-mail confirmado' : 'Não consegui confirmar', r.ok ? '#10b981' : '#ef4444'); depois(); }); return; }
    if (k === 'tira' && u) { var pd = b.dataset.p; return certeza('Tirar esse acesso de ' + u.n.nome.split(' ')[0] + '?', 'Tirar', async function () { await admTirarAcesso(pd); depois(); }); }
    if (k === 'ment' && u) { if (u.n.ment) { var mm = men().alunos.filter(function (x) { return (x.emails || []).map(function (y) { return String(y).toLowerCase(); }).indexOf(u.n.email) >= 0; })[0]; return mm ? abre('mentor', mm.id) : abre('mentorias'); } return certeza('Criar a mentoria de ' + u.n.nome.split(' ')[0] + '?', 'Criar', async function () { await admMentorar(a); depois(); }); }
    if (T[k]) { e.preventDefault(); if (!D.body.classList.contains('adn-on')) return entra(k, a); abre(k, a, { foco: b.dataset.foco }); }
  });
  D.addEventListener('input', function (e) { if (e.target.id === 'adn-q') { F.q = e.target.value; lista(); } if (e.target.id === 'adn-vq') { V.q = e.target.value; vendas(); } });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && D.body.classList.contains('adn-on') && !D.querySelector('.fol,.modal-overlay.open,.pw-ov.open,dialog[open],#md-root.on,#mt-ov.on,#fo-rev.on') && !/INPUT|TEXTAREA|SELECT/.test((D.activeElement || {}).tagName)) volta(); });
  /* mudou plano, número, origem ou a mentoria: o topo da tela acompanha */
  D.addEventListener('click', function (e) {
    if (!D.body.classList.contains('adn-on')) return; if (e.target.closest('#adn [data-al-pl],#adn [data-al-zapsave],#adn [data-al-conf]')) setTimeout(depois, 1600);
    if (e.target.closest('#adn-c [data-mt="status"]')) setTimeout(function () { var a = men().alunos.filter(function (x) { return x.id === mAt; })[0], x = pilha[pilha.length - 1]; if (a && x && x.k === 'mentor') topoMentor(a); }, 900);
    if (e.target.closest('#adn-me [data-mt="confirmar"],#adn-me [data-mt="recusar"]')) setTimeout(mentorias, 900);
  });
  /* antes das funções antigas: apagar sempre pergunta, os atalhos do painel abrem aqui e trocar de modo fecha isto */
  D.addEventListener('click', function (e) {
    var t = e.target, on = D.body.classList.contains('adn-on'), b;
    if ((b = t.closest('#admin-nav,[data-nvgo="admin"]')) && admin()) { e.stopPropagation(); e.preventDefault(); return entra('home'); }
    if ((b = t.closest('[data-mm]'))) { var m = b.dataset.mm; if (m === 'editor') { e.stopPropagation(); return entra('home'); } if (on && /^(aluno|professor|inicio)$/.test(m)) { fecha(); pilha = []; } if (/^(aluno|professor|inicio)$/.test(m)) D.body.classList.remove('adn-edt'); if (m === 'acessos' || m === 'admin') { e.stopPropagation(); return entra(m === 'admin' ? 'home' : 'alunos'); } if (m === 'inicio' && D.body.classList.contains('mm-ed')) { e.stopPropagation(); return entra(); } return; }
    if (!on) return;
    if ((b = t.closest('[data-ds-go]'))) { e.stopPropagation(); var g = b.dataset.dsGo.split(':')[1]; return abre({ duvidas: 'respostas', comentarios: 'respostas', mentorias: 'mentorias', alunos: 'alunos', usuarios: 'alunos' }[g] || 'alunos', { duvidas: 'duv', comentarios: 'com', usuarios: 'conf' }[g]); }
    if ((b = t.closest('button[onclick^="admDelQuestion"]')) && raiz.contains(b)) { e.stopPropagation(); e.preventDefault(); var n = +b.getAttribute('onclick').match(/\d+/)[0]; return certeza('Apagar essa dúvida?', 'Apagar', function () { admDelQuestion(n); }); }
    if ((b = t.closest('[data-pcx]'))) { e.stopPropagation(); var id = +b.dataset.pcx; return certeza('Apagar esse comentário?', 'Apagar', async function () { var r = await _sb.from('mi_lesson_comments').delete().eq('id', id); toast(r.error ? 'Não apagou: ' + r.error.message : 'Comentário apagado', r.error ? '#ef4444' : '#10b981'); EBG_PCOM.abrir(); }); }
  }, true);

  /* ───────── a entrada: Modo administrador no lugar do Modo editor ───────── */
  function porta() {
    var b = D.querySelector('#mm-porta [data-mm="editor"]'); if (!b) return; b.dataset.mm = 'administrador'; b.dataset.adn = 'entra'; b.innerHTML = '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">' + W.NVI.escudo[0] + '</svg><div><b>Modo administrador</b><span>Alunos, logins, mentorias, aulas e vendas</span></div>';
    var p = D.querySelector('#mm-porta [data-mm="professor"] span'); if (p) p.textContent = 'Seus encontros, pedidos e a sala'; var a = D.querySelector('#mm-porta [data-mm="aluno"] span'); if (a) a.textContent = 'A área como o aluno vê';
    [].forEach.call(D.querySelectorAll('.mm-troca [data-k="editor"]'), function (x) { x.title = 'Modo administrador'; x.setAttribute('aria-label', 'Modo administrador'); x.innerHTML = ic('escudo'); });
    var f = $('mm-faixa'); if (f) f.innerHTML = '<button type="button" data-adn="entra">' + ic('esq') + 'Administrador</button><span class="t">Toque no lápis pra editar</span>';
  }
  porta();
  (function () { var g = W.toast; if (g) W.toast = function (t) { var a = [].slice.call(arguments); if (/^\W*Modo edição/.test(t || '')) a[0] = 'Toque no lápis pra editar. Salva sozinho.'; return g.apply(this, a); }; })();
  var pc = $('mm-comentarios'); if (pc) new MutationObserver(function () { [].forEach.call(pc.querySelectorAll('.pc .ac:not([data-x])'), function (a) { a.dataset.x = 1; a.insertAdjacentHTML('beforeend', '<button type="button" class="adn-x" data-pcx="' + a.closest('.pc').dataset.c + '" aria-label="Apagar comentário">' + ic('lixo') + '</button>'); }); }).observe(pc, { childList: true, subtree: true });
  /* quem sai de uma mudança (senha, apagar, liberar) vê a ficha atualizada */
  ['admConfirmaApagar'].forEach(function (f) { var g = W[f]; if (g) W[f] = async function () { var r = await g.apply(this, arguments); if (D.body.classList.contains('adn-on') && !$('adm-del-modal').classList.contains('open')) depois(); return r; }; });
  (function () { var g = W.goTo; W.goTo = function (p) { if (p === 'admin' && admin()) return entra('home'); if (D.body.classList.contains('adn-on')) { fecha(); D.body.classList.add('mm-ed', 'adn-edt'); if (W.MI_EDIT) MI_EDIT.ligar(true); } var r = g.apply(this, arguments); if (D.body.classList.contains('mi-edit')) setTimeout(botoesEd, 90); return r; }; })();
  new MutationObserver(function () { var b = D.querySelector('#md-root [data-md="sair"]'); if (b && /Painel do professor/.test(b.textContent)) b.lastChild.nodeValue = 'Voltar'; var R = $('md-root'); if (R) [].forEach.call(R.querySelectorAll('dd:not([data-w])'), function (d) { d.dataset.w = 1; if (/^[0-6](, [0-6])*(\s·|$)/.test(d.textContent) && /Horário/.test((d.previousElementSibling || {}).textContent || '')) d.textContent = d.textContent.replace(/^[0-6](, [0-6])*/, function (x) { return x.split(', ').map(function (n) { return SEM[+n]; }).join(', '); }); }); }).observe(D.body, { childList: true, subtree: true });
})();
