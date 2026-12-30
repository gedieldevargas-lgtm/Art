/* PROPOSTA PREMIUM · a tela em que o Gediel preenche e gera o link (modo professor dele > Orçamentos). professor.js só carrega este arquivo quando a aba abre.
   Onde fica guardado: na tabela propostas, se supabase/RODAR-27-PROPOSTAS.sql já rodou (link curto, vale em qualquer aparelho, mostra quem abriu);
   sem ela, só neste aparelho, e a proposta vai inteira dentro do link.
   Na tela ficam só cliente, aulas e valor; o resto abre com um toque. Rascunho fica neste aparelho, um por proposta. */
(function () {
  'use strict';
  var W = window, D = document, G = W.EBG_PROP, O = G.O, NV = W.NV, ic = NV.ic, A = null, C = null;
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ld = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, sv = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var P = null, vm = false, ab = -1, BD = null, L = [], fo = 'feitos', cena = '', q = 0, FASES = false, AB = {}, RK = '', SUJO = false, PM = -1, PV = -1, MA = false;
  var chave = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }, acha = function (k) { return L.filter(function (x) { return x.k === k; })[0]; };
  if (W.NVT) fetch('nova/proposta-editor.css').then(function (r) { return r.text(); }).then(function (t) { var s = D.createElement('style'); s.textContent = t; /* nova.js já passa todo estilo injetado pelo NVT.tok: não passar aqui de novo */ D.head.appendChild(s); if (P) escala(); });

  /* ───────── guardar ───────── */
  async function le() {
    if (BD !== false) {
      var r = await _sb.from('propostas').select('id,dados,criado_em,visto_em').order('criado_em', { ascending: false }).limit(80);
      if (!r.error) { BD = true; L = (r.data || []).map(function (x) { return { k: x.id, id: x.id, p: x.dados, visto: x.visto_em }; }); return sobe(); }
      if (/^(PGRST205|42P01)$/.test(r.error.code || '')) BD = false; else throw r.error;
    }
    L = ld('nv_propostas', []).map(function (x) { x.k = x.k || chave(); return x; });
  }
  /* o que ficou guardado só neste aparelho, de antes da tabela, sobe uma vez */
  var subindo = false;
  async function sobe() {
    var l = ld('nv_propostas', []); if (subindo || !l.length) return; subindo = true;
    try { while (l.length) { var y = l[l.length - 1], c = G.confere(y.p); if (c && c.n && !c.ex) { var r = await _sb.from('propostas').insert({ dados: G.enxuga(y.p) }).select('id').single(); if (r.error) break; L.unshift({ k: r.data.id, id: r.data.id, p: y.p }); } l.pop(); sv('nv_propostas', l); } } finally { subindo = false; }
  }
  /* o link que vai pro cliente sai sempre no endereço oficial, mesmo gerado no teste (a página está no ar desde 28/12). O Ver abre daqui mesmo, com o login do Gediel, pra não marcar Abriu */
  var SITE = 'https://gedielvargas.com/', link = function (x, b) { b = (b || SITE) + 'proposta.html'; return x.id && BD ? b + '?p=' + x.id : b + '#p=' + G.codifica(x.p); };
  async function guarda(x) {
    if (BD) { var r = x.id ? await _sb.from('propostas').update({ dados: G.enxuga(x.p) }).eq('id', x.id).select('id').single() : await _sb.from('propostas').insert({ dados: G.enxuga(x.p) }).select('id').single(); if (r.error) throw r.error; x.id = x.k = r.data.id; } x.k = x.k || chave();
    L = L.filter(function (y) { return y !== x && y.k !== x.k; }); L.unshift(x); if (!BD) sv('nv_propostas', L.slice(0, 60));
  }

  /* rascunhos: até 6, um por proposta aberta. Começar outra não apaga a anterior */
  function rascs() { var l = ld('nv_prop_rascs', []), a = ld('nv_prop_rasc', null); if (a) { if (a.p && a.p.n) l.unshift({ k: chave(), p: a.p, id: a.id }); sv('nv_prop_rascs', l); try { localStorage.removeItem('nv_prop_rasc'); } catch (e) {} } return l; }
  function guardaRasc() { if (!P || !SUJO) return; sv('nv_prop_rascs', [{ k: RK, p: P, id: EDIT && EDIT.id, lk: EDIT && EDIT.k, zap: ZAP }].concat(rascs().filter(function (x) { return x.k !== RK; })).slice(0, 6)); }
  function tiraRasc(k) { sv('nv_prop_rascs', rascs().filter(function (x) { return x.k !== k; })); }

  /* prints de aluno pra parte das aulas individuais: ficam na pasta propostas-fotos do banco, com nome sorteado que só o administrador lista. A proposta guarda só os códigos */
  var FO = null;
  function fotos() { return FO || (FO = _sb.storage.from('propostas-fotos').list('', { limit: 20, sortBy: { column: 'created_at', order: 'asc' } }).then(function (r) { return (r.data || []).map(function (x) { return x.name.replace(/\.webp$/, ''); }).filter(function (x) { return /^[0-9a-f]{20}$/.test(x); }).slice(0, 4); }, function () { return []; })); }
  function poeFotos() { fotos().then(function (l) { if (P && l.length && !P.fo) { P.fo = l; previa(); } }); }

  /* foto do cliente, opcional: recorte quadrado de 320px, só da proposta dele. O nome começa com cli- pra nunca entrar sozinha na proposta de outra pessoa */
  var urlFoto = function (c) { return _sb.storage.from('propostas-fotos').getPublicUrl('cli-' + c + '.webp').data.publicUrl; };
  async function poeFoto(a) {
    var alvo = P, u = URL.createObjectURL(a), i = new Image(), c = D.createElement('canvas'), x;
    try {
      i.src = u; await i.decode(); var l = Math.min(i.naturalWidth, i.naturalHeight), t = Math.min(320, l); c.width = c.height = t; x = c.getContext('2d'); x.drawImage(i, (i.naturalWidth - l) / 2, (i.naturalHeight - l) / 3, l, l, 0, 0, t, t);
      var b = await new Promise(function (r) { c.toBlob(r, 'image/webp', .86); }); if (!b || b.type !== 'image/webp') b = await new Promise(function (r) { c.toBlob(r, 'image/jpeg', .86); });
      var k = [].map.call(crypto.getRandomValues(new Uint8Array(10)), function (n) { return n.toString(16).padStart(2, '0'); }).join('');
      /* o Safari não grava webp: vai o jpeg com o tipo que a pasta aceita, e o navegador mostra do mesmo jeito */
      var r = await _sb.storage.from('propostas-fotos').upload('cli-' + k + '.webp', new Blob([b], { type: 'image/webp' }), { contentType: 'image/webp', cacheControl: '31536000' }); if (r.error) throw r.error;
      if (P !== alvo) return tiraFoto(k); P.ft = k; SUJO = true; pinta('cli'); previa('c-capa');
    } catch (e) { A.aviso('Não consegui guardar essa foto. Tenta outra.'); } finally { URL.revokeObjectURL(u); }
  }
  function tiraFoto(c) { if (/^[0-9a-f]{20}$/.test(c || '')) return _sb.storage.from('propostas-fotos').remove(['cli-' + c + '.webp']).catch(function () {}); }

  /* ───────── lista ───────── */
  function lista(c, a) {
    C = c; A = a; fechaTela(); var h = '<button type="button" class="prp-bt n" data-px="nova">' + ic('mais1') + 'Nova proposta</button><div class="prp-pl"><button type="button" data-px="fo" data-v="feitos" class="' + (fo === 'feitos' ? 'on' : '') + '">Já feitas</button><button type="button" data-px="fo" data-v="val" class="' + (fo === 'val' ? 'on' : '') + '">Tabela de valores</button></div>';
    if (fo === 'val') { C.innerHTML = h + A.tabela(); return; }
    var li = function (at, t, s, e) { return '<button type="button" class="prp-li" ' + at + '><span class="prp-av">' + E((t || '?').slice(0, 1).toUpperCase()) + '</span><span class="tx"><b>' + E(t) + '</b><small>' + E(s) + '</small></span>' + (e || '') + ic('dir') + '</button>'; };
    h += '<div class="prp-l px-l">' + rascs().map(function (r) { return li('data-px="rasc" data-v="' + r.k + '"', String(r.p.n || '').trim() || 'Sem nome', 'Continuar de onde parou', '<em>Rascunho</em>'); }).join('') + L.map(function (x) { var p = G.confere(x.p); return p ? li('data-px="ver" data-v="' + x.k + '"', p.n, (p.mo ? rec(p) : G.valor(p, p.me).g + (p.vt === 'mes' ? ' por mês' : '') + ' · ' + G.plano(p)), G.vence(p) < Date.now() ? '<em class="v">Venceu</em>' : x.visto ? '<em class="s">Abriu</em>' : '') : ''; }).join('') + A.antigos.map(function (o, i) { return li('data-prp="orc" data-id="' + i + '"', o.n || 'Orçamento', O.rs(o.p) + ' · modelo antigo'); }).join('') + '</div>' + '<a class="prp-b2 px-ad" href="proposta.html?exemplo" target="_blank" rel="noopener">' + ic('olho') + 'Ver um exemplo pronto</a>';
    C.innerHTML = h; if (lista.leu && Date.now() - lista.leu < 3e4) return; lista.leu = Date.now(); le().then(function () { if (C.querySelector('[data-px=nova]') && fo === 'feitos') lista(C, A); }, function () { A.aviso('Não consegui abrir as propostas guardadas'); lista.leu = 0; });
  }
  var rec = function (p) { var v = G.valor(p, p.me, p); return v.pc ? v.pc.n + ' ' + v.pc.v : v.g; };
  function abre(k) {
    var x = acha(k), p = x && G.confere(x.p); if (!p) return; var v = G.valor(p, p.me), bt = function (a, i, t, c) { return '<button type="button" class="prp-b2' + (c || '') + '" data-px="' + a + '" data-v="' + k + '">' + ic(i) + t + '</button>'; };
    NV.folha('<div class="prp-ph"><div><h2>' + E(p.n) + '</h2><p>' + (p.mo ? 'Recomendado: <b>' + rec(p) + '</b><br>' + E(G.plano(p)) + '<br>De ' + G.rs(G.faixa(p)[0]) + ' a ' + G.rs(G.faixa(p)[1]) : E(G.plano(p)) + '<br><b>' + v.g + '</b> ' + v.ao) + ', até ' + G.vence(p).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' }) + '</p></div></div><button type="button" class="nv-btn wa" data-px="zap" data-v="' + k + '">' + NV.marca('whatsapp') + 'Mandar no WhatsApp</button><div class="prp-2"><a class="prp-b2" href="' + E(link(x, location.origin + location.pathname.replace(/[^/]*$/, ''))) + '" target="_blank" rel="noopener">' + ic('olho') + 'Ver</a>' + bt('cop', 'link', 'Copiar link') + bt('edita', 'lapis', 'Mudar') + bt('dupl', 'repetir', 'Duplicar') + '</div><div class="prp-2 px-1">' + bt('apaga', 'lixo', 'Apagar', ' r') + '</div>', 'fo-prp', 'Proposta');
  }

  /* ───────── preencher ───────── */
  function preco(p) { var t = O.TIPOS[p.t].f || {}; return (t[p.f] || [])[1] || 0; }
  /* começa do zero, de um aluno, de uma linha da tabela ou de uma proposta pronta */
  function comeca(o) {
    o = o || {}; vm = false; ab = PM = PV = -1; FASES = MA = SUJO = false; AB = {}; EDIT = null; ZAP = ''; RK = chave();
    if (o.pronta) { P = Object.assign(G.nova(), JSON.parse(JSON.stringify(o.pronta))); var c = G.confere(o.pronta); if (c) { P.ms = c.ms; P.me = c.me; P.f = c.f; P.vs = c.vs; } vm = true; FASES = !!P.fa; P.dt = G.ymd(new Date()); delete P.ex; delete P.ec; return; }
    P = G.nova(); delete P.ec; if (o.t === 'horas') { P.f = 'hora'; P.me = o.m || 1; P.ms = G.confere({ f: 'hora', ec: o.h || 4, me: P.me }).ms; P.v = O.preco({ t: 'horas', h: o.h || 4, m: P.me }); P.vt = 'total'; vm = true; return; }
    if (G.TIPO[o.t]) P.t = o.t; if (G.FR[o.f]) ritmo(o.f); if (o.n) P.n = o.n; if (/^[ABC][12]$/.test(o.ni)) P.ni = o.ni; if (O.OBJ[o.o]) P.o = o.o; if (o.zap) ZAP = o.zap; if (P.t === 'grupo') P.pg = 'Valor por pessoa'; tabela(); if (!o.f) modeloPadrao();
  }
  /* o modelo da proposta (pedido dele, 29/12): o cliente monta, com os valores da tabela, e abre no recomendado: 3x por semana no 1º mês e 2 por mês depois. Tudo muda na tela */
  function modeloPadrao() { var mo = G.tabMo(P.t), ms = [12].concat(G.rep(2, P.me - 1)), c = G.confere(Object.assign({}, P, { mo: mo, ms: ms })); if (!c.mo) return; P.mo = mo; P.ms = c.ms; P.f = c.f; }
  /* aluno novo com o mesmo plano. Nome, foto, objetivo e necessidades são da outra pessoa: não vão junto */
  function duplica(p) { comeca({ pronta: p }); P.n = P.g = P.ni = ''; delete P.ft; delete P.so; P.ne = []; SUJO = true; }
  /* aulas por mês. Modelo pronto enche tudo; mexer num mês vira ritmo livre */
  var MOD = { forte: ['Intensivo, depois manutenção', function (n) { return n < 2 ? null : [12].concat(G.rep(2, n - 1)); }], leve: ['Começa leve e cresce', function (n) { return n < 2 ? null : [4].concat(G.rep(8, n - 1)); }] };
  function ritmo(k) { if (k === 'int') { P.f = 'int'; P.ms = [30]; } else { if (P.f === 'int' || (MOD[k] && P.me < 2)) P.me = 6; P.ms = MOD[k] ? MOD[k][1](P.me) : G.rep(G.FR[k][1], P.me); P.f = G.ritmoDe(P.ms); } meses(); }
  function meses() { P.me = P.ms.length; if (P.f !== 'hora' && !(P.f === 'int' && P.me === 1 && P.ms[0] === 30)) P.f = G.ritmoDe(P.ms); if (P.vt === 'meses') { P.vs = P.ms.map(function (n, i) { return P.vs[i] || 0; }); } tabela(); }
  function modelo() { if (P.f === 'int' || P.f !== 'livre') return P.f; for (var k in MOD) if (JSON.stringify(MOD[k][1](P.me)) === JSON.stringify(P.ms)) return k; return ''; }
  var total = function () { return G.soma(P.ms); }, nomeMes = function (i) { return G.mes({ mi: P.mi, me: P.me }, i); };
  var EDIT = null, ZAP = '';
  function tabela() { var v = preco(P); if (!v) { if (!vm) P.v = 0; return; } if (!vm) { P.v = v; P.vt = P.f === 'int' ? 'total' : 'mes'; P.vs = []; } }
  var campo = function (r, k, v, o) { o = o || {}; return '<label class="px-c"><span>' + r + '</span>' + inp(k, v, o) + '</label>'; };
  var inp = function (k, v, o) { o = o || {}; return o.a ? '<textarea class="prp-in" rows="2" data-pk="' + k + '" maxlength="' + (o.m || 120) + '" placeholder="' + E(o.p || '') + '" aria-label="' + E(o.r || o.p || '') + '">' + E(v) + '</textarea>' : '<input class="prp-in" data-pk="' + k + '" maxlength="' + (o.m || 60) + '" placeholder="' + E(o.p || '') + '" aria-label="' + E(o.r || o.p || '') + '" autocomplete="off"' + (o.n ? ' inputmode="decimal"' : '') + ' value="' + E(v) + '">'; };
  var chips = function (k, l, s) { return '<div class="prp-op">' + l.map(function (x) { return '<button type="button" data-px="set" data-k="' + k + '" data-v="' + x[0] + '" aria-pressed="' + (String(s) === String(x[0])) + '">' + x[1] + '</button>'; }).join('') + '</div>'; };
  var conta = function (k, v, a, b) { return '<div class="prp-ct"><button type="button" data-px="soma" data-k="' + k + '" data-v="-1" aria-label="Menos"><i></i></button><b>' + v + '<small>' + (v === 1 ? a : b) + '</small></b><button type="button" data-px="soma" data-k="' + k + '" data-v="1" aria-label="Mais">' + ic('mais1') + '</button></div>'; };
  var X = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>', ALCA = '<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><circle cx="6" cy="4" r="1.6"/><circle cx="12" cy="4" r="1.6"/><circle cx="6" cy="9" r="1.6"/><circle cx="12" cy="9" r="1.6"/><circle cx="6" cy="14" r="1.6"/><circle cx="12" cy="14" r="1.6"/></svg>';
  var tira = function (k, i, r) { return '<button type="button" class="px-tira" data-px="tira" data-k="' + k + '" data-v="' + i + '" aria-label="' + r + '">' + X + '</button>'; };
  var din = function (n) { return n ? Number(n).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) : ''; }, num = function (s) { s = String(s).replace(/[^\d.,]/g, ''); if (!/,/.test(s)) s = s.replace(/\.(\d{1,2})$/, ',$1'); s = s.replace(/\./g, '').replace(',', '.'); return Math.round(parseFloat(s) * 100) / 100 || 0; };
  var SEC = {
    cli: function () { return '<h2>Cliente</h2>' + (A.alunos.length ? '<div class="prp-bo" style="margin-top:0;margin-bottom:14px">' + A.alunos.map(function (a) { return '<button type="button" data-px="aluno" data-v="' + a.id + '">' + a.av + '<small>' + E(a.n) + '</small></button>'; }).join('') + '</div>' : '') + '<div class="px-2">' + campo('Nome', 'n', P.n, { m: 40, p: 'Como a pessoa gosta de ser chamada' }) + campo('Objetivo em uma frase', 'g', P.g, { m: 120, p: 'Ex.: conduzir reuniões em inglês' }) + '</div>' + (BD === false ? '' : '<div class="px-fo">' + (P.ft ? '<img src="' + E(urlFoto(P.ft)) + '" alt="Foto do cliente">' : '') + '<label class="prp-b2">' + ic('mais1') + (P.ft ? 'Trocar foto' : 'Foto do cliente, se quiser') + '<input type="file" accept="image/*" data-pf></label>' + (P.ft ? '<button type="button" class="prp-b2" data-px="semft">Tirar</button>' : '') + '</div>'); },
    enc: function () {
      var fr = P.t === 'casal' ? ['x1', 'x2', 'quinz', 'mes'] : ['x1', 'x2', 'x3', 'x4', 'quinz', 'int'], md = modelo();
      return '<h2>Aulas</h2>' + chips('t', Object.keys(G.TIPO).map(function (k) { return [k, G.TIPO[k][0]]; }), P.t) + '<h3>Quem escolhe as aulas</h3>' + chips('mo', [['', 'Eu defino'], ['1', 'O cliente monta']], P.mo ? '1' : '') + (P.mo && P.me > 1 ? '<h3>O primeiro mês</h3>' + chips('ig', [['', 'Tem escolha própria'], ['1', 'Igual aos outros']], umSo() ? '1' : '') : '') + (P.mo && G.PAR[P.t] ? '<h3>Formato<small>opcional</small></h3>' + chips('m2', [['', 'Só ' + G.FORM[P.t].toLowerCase()], ['1', 'Pode trocar pra ' + G.FORM[G.PAR[P.t]].toLowerCase()]], P.m2 ? '1' : '') : '') + (P.t === 'pres' || (P.mo && P.m2) ? '<div class="px-lo">' + campo('Onde é o presencial', 'lo', P.lo || '', { m: 60, p: 'Ex.: casa, escritório ou cafeteria' }) + '</div>' : '') + (P.mo ? '' : '<h3>Ritmo</h3>' + chips('f', fr.map(function (k) { return [k, k === 'int' ? 'Todos os dias, 30 dias' : G.FR[k][0]]; }).concat(Object.keys(MOD).map(function (k) { return [k, MOD[k][0]]; })), md)) +
        '<div class="px-2 px-ini"><div><h3>Começa em</h3><div class="prp-ct"><button type="button" data-px="mi" data-v="-1" aria-label="Mês anterior"><i></i></button><b class="t">' + G.cap(G.MES[+P.mi.slice(5) - 1]) + '<small>' + P.mi.slice(0, 4) + '</small></b><button type="button" data-px="mi" data-v="1" aria-label="Próximo mês">' + ic('mais1') + '</button></div></div><div><h3>Duração do plano</h3>' + conta('me', P.me, 'mês', 'meses') + '</div></div>' +
        (P.mo ? '' : '<h3>Quantas aulas em cada mês<small>' + G.pl(total(), 'aula', 'aulas') + ' no total</small></h3><div class="px-ms">' + P.ms.map(function (n, i) { var m = G.cap(nomeMes(i)); return '<div class="px-m' + (n ? '' : ' z') + '"><span>' + m + '</span><div><button type="button" data-px="mm" data-i="' + i + '" data-v="-1" aria-label="Menos em ' + m + '"><i></i></button><input data-pm="' + i + '" inputmode="numeric" maxlength="2" value="' + n + '" aria-label="Aulas em ' + m + '"><button type="button" data-px="mm" data-i="' + i + '" data-v="1" aria-label="Mais em ' + m + '">' + ic('mais1') + '</button></div></div>'; }).join('') + '</div><div id="px-rm">' + repete('ms', PM) + '</div>') +
        '<h3>Cada aula</h3>' + chips('du', [[30, '30 min'], [45, '45 min'], [60, '1h'], [90, '1h30'], [120, '2h']], P.du);
    },
    nec: function () { return '<h3>Nível de hoje</h3>' + chips('ni', ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(function (x) { return [x, x]; }), P.ni); },
    ent: function () {
      var c = G.confere(P), usados = P.en.map(function (e) { return e.k; }), livres = Object.keys(G.LIB).filter(function (k) { return usados.indexOf(k) < 0; });
      return '<div class="px-l px-ad" id="px-en">' + P.en.map(function (e, i) { var d = Object.assign({ t: '', d: '', f: '', q: '', c: '', v: 'foto', im: 'livro' }, e.k ? G.LIB[e.k](c) : {}, e); return '<div class="px-e" data-i="' + i + '"><header><button type="button" class="pega" aria-label="Segurar e arrastar">' + ALCA + '</button><button type="button" class="abre" data-px="abre" data-v="' + i + '" aria-expanded="' + (ab === i) + '">' + E(d.t || 'Novo entregável') + '<small>' + E([d.f, d.q].filter(Boolean).join(' · ')) + '</small></button>' + tira('en', i, 'Tirar ' + E(d.t)) + '</header>' + (ab === i ? '<div class="de">' + inp('en.' + i + '.t', d.t, { p: 'Nome' }) + '<div class="px-2">' + inp('en.' + i + '.f', d.f, { p: 'Quando' }) + inp('en.' + i + '.q', d.q, { p: 'Quanto' }) + '</div>' + (d.v === 'foto' ? '<div class="px-im">' + Object.keys(G.IMG).map(function (k) { return '<button type="button" data-px="im" data-i="' + i + '" data-v="' + k + '" aria-pressed="' + (d.im === k) + '" aria-label="Imagem ' + k + '" style="background-image:url(nova/img/' + G.IMG[k] + '.webp)"></button>'; }).join('') + '</div>' : '') + '</div>' : '') + '</div>'; }).join('') + '</div>' +
        '<div class="prp-op px-ad">' + livres.map(function (k) { return '<button type="button" data-px="poe" data-v="' + k + '">' + ic('mais1') + E(G.LIB[k](c).t) + '</button>'; }).join('') + (P.en.length < 12 ? '<button type="button" data-px="poe" data-v="">' + ic('mais1') + 'Criar outro</button>' : '') + '</div>';
    },
    rot: function () { var pra = P.en.some(function (e) { return e.k === 'pra'; }), viv = P.en.some(function (e) { return e.k === 'viv'; }); return pra || viv ? (pra ? '<h3>Prática por dia</h3>' + chips('pd', [10, 15, 20, 30, 45, 60].map(function (n) { return [n, G.hm(n)]; }), P.pd) + '<h3>Dias por semana</h3>' + conta('dd', P.dd, 'dia', 'dias') : '') + (viv ? '<h3>Interação em grupo</h3>' + chips('vi', [[30, '30 min'], [45, '45 min'], [60, '1h'], [90, '1h30']], P.vi) : '') : ''; },
    cam: function () { var fa = P.fa || O.OBJ[P.o].e, K = G.caminho(G.confere(P)).fa, z = 0, qd = function (x, i) { var y = String(x[0]).trim() && K[z++]; return E(P.sm ? 'Foco ' + (i + 1) : y ? y.q : 'Etapa ' + (i + 1)); }; return '<h2>' + (P.sm ? 'Focos' : 'Etapas') + '</h2>' + chips('sm', [['', 'Mês a mês'], ['1', 'De forma geral, sem meses']], P.sm ? '1' : '') + '<h3>Modelo pronto</h3>' + chips('o', Object.keys(O.OBJ).map(function (k) { return [k, O.OBJ[k].n]; }), P.o) + '<div class="px-l px-ad">' + fa.map(function (x, i) { return '<div class="px-pa"><label class="px-c"><span>' + qd(x, i) + '</span>' + inp('fa.' + i + '.0', x[0], { m: 60, p: 'Ex.: conduzir uma reunião' }) + '</label>' + (fa.length > 1 ? tira('fa', i, 'Tirar etapa') : '') + '</div>'; }).join('') + '</div>' + (fa.length < 6 ? '<button type="button" class="prp-b2" data-px="mais" data-k="fa">' + ic('mais1') + (P.sm ? 'Outro foco' : 'Outra etapa') + '</button>' : ''); },
    val: function () {
      if (P.mo) return '<h2>Valor</h2>' + (P.m2 ? '<h2 class="px-f2">' + G.FORM[P.t] + '</h2>' : '') + valores() + (P.m2 ? '<h2 class="px-f2">' + G.FORM[G.PAR[P.t]] + '</h2>' + valores(1) : '') + '<div id="px-rc">' + recom() + '</div><p class="prp-em nt" id="px-li">' + E(resumoV()) + '</p>' + mais();
      var t = preco(P), mm = P.vt === 'meses';
      return '<h2>Valor</h2>' + (mm ? '' : '<div class="prp-va"><label><small>Você decide</small><span>R$ <input data-pk="v" inputmode="decimal" size="7" placeholder="0" aria-label="Valor" value="' + din(P.v) + '"></span></label></div>') + '<div class="px-vt">' + chips('vt', [['mes', 'Por mês'], ['total', 'No total'], ['meses', 'Um valor em cada mês']], P.vt) + '</div>' +
        (mm ? '<div class="px-ms v">' + P.ms.map(function (n, i) { var m = G.cap(nomeMes(i)); return '<label class="px-m' + (n ? '' : ' z') + '"><span>' + m + '<small>' + G.pl(n, 'aula', 'aulas') + '</small></span><div><em>R$</em><input data-pv="' + i + '" inputmode="decimal" placeholder="0" value="' + din(P.vs[i]) + '" aria-label="Valor de ' + m + '"></div></label>'; }).join('') + '</div><div id="px-rv">' + repete('vs', PV) + '</div>' : '') +
        '<p class="prp-em nt" id="px-li">' + E(resumoV()) + '</p>' + (t && !mm && P.v !== t ? '<button type="button" class="prp-tb" data-px="tab">' + ic('repetir') + 'Usar a tabela, ' + O.rs(t) + '</button>' : '') + mais();
    }
  };
  function valores(m2) { var u = umSo(); return (u ? '' : opcoes('a', G.cap(G.quando({ mi: P.mi, me: P.me }, 0, 1)), G.MOA, m2)) + (P.me > 1 ? opcoes('b', G.cap(G.quando({ mi: P.mi, me: P.me }, u ? 0 : 1, P.me)), G.MOB, m2) : ''); }
  /* uma escolha só pro plano todo: o 1º mês fica sem valor próprio */
  function umSo() { return P.me > 1 && !Object.keys(P.mo.a).length; }
  /* o cliente monta: um valor pra cada opção. Vazio não aparece pra ele */
  function opcoes(k, t, l, m2) { return '<h3>' + E(t) + '<small>valor do mês</small></h3><div class="px-ms v">' + l.map(function (n) { var r = G.MOT[k][n], v = (m2 ? P.m2 : P.mo)[k][n]; return '<label class="px-m' + (v ? '' : ' z') + '"><span>' + r[0] + ' ' + r[1] + '<small>' + G.pl(n, 'aula', 'aulas') + '</small></span><div><em>R$</em><input data-po="' + (m2 ? 'm2.' : '') + k + '.' + n + '" inputmode="decimal" placeholder="não aparece" value="' + din(v) + '" aria-label="Valor de ' + r[0] + ' ' + r[1] + (m2 ? ', ' + G.FORM[G.PAR[P.t]].toLowerCase() : '') + '"></div></label>'; }).join('') + '</div>'; }
  /* o pacote que abre marcado na proposta, com o selo Recomendado (29/12) */
  function recom() { var c = G.confere(P); return c.mo ? '<h3>Qual você recomenda<small>abre marcado</small></h3>' + ['a', 'b'].map(function (k, i) { return c.mo[k].length ? chips('r' + k, c.mo[k].map(function (o) { var r = G.MOT[k][o[0]].join(' '); return [o[0], !c.mo.a.length ? G.cap(r) : i ? 'Depois, ' + r : '1º mês, ' + r]; }), c.ms[i]) : ''; }).join('') : ''; }
  function mais() {
    return '<button type="button" class="px-sub" data-px="ma" aria-expanded="' + MA + '">' + (P.mo ? 'Pagamento e validade' : 'Pagamento, validade e outra opção') + '<small>' + E([!P.mo && P.vt === 'mes' ? '' : (P.pa || 6) > 1 ? 'em ' + (P.pa || 6) + 'x' : 'só à vista', P.pg, 'vale ' + G.pl(P.val, 'dia', 'dias'), !P.mo && P.op.length ? G.pl(P.op.length, 'opção a mais', 'opções a mais') : ''].filter(Boolean).join(' · ')) + '</small>' + ic('baixo') + '</button>' + (MA ? (!P.mo && P.vt === 'mes' ? '' : '<h3>Parcelas sem juros</h3>' + conta('pa', P.pa || 6, 'vez', 'vezes')) + '<h3>Vale por</h3>' + chips('val', [[3, '3 dias'], [7, '7 dias'], [15, '15 dias'], [30, '30 dias']], P.val) + campo('Pagamento ou observação', 'pg', P.pg, { m: 90, p: 'Ex.: no boleto' }) +
        (P.mo ? '' : P.op.map(function (x, i) { return '<div class="px-op"><h3>Opção ' + (i + 2) + '</h3>' + tira('op', i, 'Tirar opção') + inp('op.' + i + '.n', x.n, { m: 50, p: 'Nome do plano' }) + inp('op.' + i + '.d', x.d, { m: 130, p: 'O que muda' }) + inp('op.' + i + '.v', din(x.v), { n: 1, p: 'Valor em R$' }) + chips('op.' + i + '.vt', [['mes', 'Por mês'], ['total', 'No total']], x.vt) + '</div>'; }).join('') + (P.op.length < 2 ? '<button type="button" class="prp-b2 px-ad" data-px="mais" data-k="op">' + ic('mais1') + 'Dar outra opção de plano</button>' : '')) : '');
  }
  /* depois de mexer num mês: um toque põe o mesmo número nos seguintes */
  function repete(k, i) { var l = P[k]; if (i < 0 || i >= l.length - 1 || !l.slice(i + 1).some(function (n) { return n !== l[i]; })) return ''; return '<button type="button" class="prp-b2 px-ad" data-px="rep" data-k="' + k + '" data-v="' + i + '">' + ic('baixo') + 'Pôr ' + (k === 'ms' ? l[i] : O.rs(l[i])) + ' em todos depois de ' + nomeMes(i) + '</button>'; }
  function resumoV() {
    if (P.mo) { var c = G.confere(P); if (!c.mo) return P.me > 1 ? 'Coloque pelo menos um valor em cada parte' : 'Coloque pelo menos um valor'; var fx = G.faixa(c); return (fx[0] === fx[1] ? '' : 'De ' + G.rs(fx[0]) + ' a ') + G.rs(fx[1]) + ' no total, conforme a escolha'; }
    var n = G.pl(total(), 'aula', 'aulas'); if (P.vt === 'meses') { var f = P.ms.map(function (x, i) { return x && !P.vs[i] ? nomeMes(i) : ''; }).filter(Boolean); return (G.soma(P.vs) ? G.valor(P, P.me, P).g + ' no total, ' : '') + n + (f.length ? f.length > 3 ? '. Faltam ' + f.length + ' meses sem valor' : '. Sem valor em ' + f.join(', ') : ''); }
    var v = G.valor(P, P.f === 'int' ? 1 : P.me); return P.v ? (v.l || v.g + ' ' + v.ao) + ', ' + n : '';
  }
  /* as partes que ficam recolhidas: nome e o que já tem dentro */
  var RES = {
    nec: ['Nível de hoje', function () { return (P.ni ? P.ni + ' · ' : '') + 'só pra você, não aparece na proposta'; }],
    ent: ['O que está incluso', function () { return G.pl(P.en.length, 'item', 'itens'); }],
    rot: ['Prática na semana', function () { return [P.en.some(function (e) { return e.k === 'pra'; }) ? G.hm(P.pd) + ', ' + G.pl(P.dd, 'dia', 'dias') : '', P.en.some(function (e) { return e.k === 'viv'; }) ? 'interação de ' + G.hm(P.vi) : ''].filter(Boolean).join(' · '); }],
  };
  var ORDEM = ['cli', 'cam', 'enc', 'val', 'ent', 'rot', 'nec'], ONDE = { cli: 'c-capa', nec: 'c-ent', enc: 'c-cam', ent: 'c-ent', rot: 'c-rot', cam: 'c-cam', val: 'c-val' };
  function novo(c, a) {
    C = c; A = a; if (!P) comeca(); cena = ''; fechaTela();
    C.innerHTML = '<div class="prp-or px"><div class="cs">' + ORDEM.map(function (k) { return '<section data-s="' + k + '"></section>'; }).join('') + (SUJO && !EDIT ? '<button type="button" class="prp-b2 px-desc" data-px="desc">' + ic('lixo') + 'Descartar este rascunho</button>' : '') + '</div><aside><div class="px-ce"><iframe title="Prévia da proposta" src="proposta.html#previa" tabindex="-1"></iframe></div><button type="button" class="prp-bt" data-px="gera">' + ic('link') + (EDIT ? 'Salvar mudanças' : 'Gerar link') + '</button><button type="button" class="prp-b2 px-so" data-px="tela">' + ic('olho') + 'Ver em tela cheia</button></aside></div>'; ORDEM.forEach(pinta); escala(); poeFotos();
  }
  function pinta(k) { var s = C.querySelector('[data-s="' + k + '"]'); if (!s) return; var h = SEC[k](), rs = RES[k]; if (h && rs) h = '<button type="button" class="px-ab" data-px="sec" data-v="' + k + '" aria-expanded="' + !!AB[k] + '"><span><b>' + rs[0] + '</b><small>' + E(rs[1]()) + '</small></span>' + ic('baixo') + '</button>' + (AB[k] ? h : ''); var x = [].map.call(s.querySelectorAll('.prp-bo,.px-im'), function (e) { return e.scrollLeft; }); s.innerHTML = h; s.style.display = h ? '' : 'none'; [].forEach.call(s.querySelectorAll('.prp-bo,.px-im'), function (e, i) { e.scrollLeft = x[i] || 0; }); }
  function escala() { var b = C && C.querySelector('.px-ce'), f = b && b.querySelector('iframe'); if (f && b.clientWidth) f.style.transform = 'scale(' + b.clientWidth / 390 + ')'; }
  addEventListener('resize', escala);
  function mandaPara(f, d) { try { f.contentWindow.postMessage(d, location.origin); } catch (e) {} }
  var PI = null, PT = null;
  function previa(ir, tiro) { if (ir) { PI = ir; PT = tiro == null ? null : tiro; } clearTimeout(q); q = setTimeout(function () { guardaRasc(); var f = C.querySelector('.px-ce iframe'); if (f && f.offsetParent) mandaPara(f, { prop: P, ir: PI, tiro: PT }); PI = PT = null; }, 220); }
  addEventListener('message', function (e) { if (e.origin !== location.origin || !e.data || !e.data.previa || !P) return; [].forEach.call(D.querySelectorAll('.px-ce iframe,.px-ve iframe'), function (f) { if (f.contentWindow === e.source) mandaPara(f, { prop: P }); }); });
  function vaiCena(e) { var s = e.target.closest && e.target.closest('.prp-or.px [data-s]'); if (!s) return; var k = ONDE[s.dataset.s], x = e.target.closest('.px-e'); if (k + (x ? x.dataset.i : '') === cena) return; cena = k + (x ? x.dataset.i : ''); previa(k, x ? +x.dataset.i : null); }
  D.addEventListener('focusin', vaiCena); D.addEventListener('pointerdown', vaiCena);
  W.addEventListener('keydown', function (e) { if (e.key === 'Escape' && fechaTela()) e.stopImmediatePropagation(); }, true);
  function fechaTela() { var v = D.querySelector('.px-ve'); if (v) v.remove(); return !!v; }
  function poe(k, v) { var c = k.split('.'), o = P; if (c[0] === 'fa' && !P.fa) { P.fa = JSON.parse(JSON.stringify(O.OBJ[P.o].e)); } if (c[0] === 'fa') FASES = true; for (var i = 0; i < c.length - 1; i++) o = o[c[i]]; o[c[c.length - 1]] = v; }
  D.addEventListener('input', function (e) {
    var ds = e.target.dataset || {}, k = ds.pk, v = e.target.value, li; if (!P) return;
    if (ds.pm) { P.ms[PM = +ds.pm] = Math.min(60, parseInt(v.replace(/\D/g, ''), 10) || 0); SUJO = true; meses(); ['ent', 'val'].forEach(pinta); C.querySelector('#px-rm').innerHTML = repete('ms', PM); C.querySelector('[data-s=enc] h3 small').textContent = G.pl(total(), 'aula', 'aulas') + ' no total'; marca(); return previa('c-cam'); }
    if (ds.pv) { P.vs[PV = +ds.pv] = num(v); vm = SUJO = true; C.querySelector('#px-rv').innerHTML = repete('vs', PV); C.querySelector('#px-li').textContent = resumoV(); return previa('c-val'); }
    if (ds.po) { var w = ds.po.split('.'), vn = num(v); var mv = w[0] === 'm2' ? P[w.shift()] : P.mo; if (vn) mv[w[0]][w[1]] = vn; else delete mv[w[0]][w[1]]; SUJO = vm = true; e.target.closest('.px-m').classList.toggle('z', !vn); C.querySelector('#px-li').textContent = resumoV(); C.querySelector('#px-rc').innerHTML = recom(); return previa('c-val'); }
    if (ds.pf !== undefined) { if (e.target.files[0]) { e.target.closest('label').style.opacity = .5; poeFoto(e.target.files[0]); } return; }
    if (!k) return; SUJO = true; if (/(^|\.)v$/.test(k)) { v = num(v); if (k === 'v') vm = true; } poe(k, v);
    if (k === 'v') { var z = C.querySelector('#px-li'); if (z) z.textContent = resumoV(); } if (/^en\.\d+\.[tfq]$/.test(k)) { var i = k.split('.')[1], b = C.querySelector('.px-e[data-i="' + i + '"] .abre'); if (b) { var d = G.confere(Object.assign({}, P, { en: [P.en[i]] })).en[0] || {}; b.firstChild.nodeValue = d.t || 'Novo entregável'; b.querySelector('small').textContent = [d.f, d.q].filter(Boolean).join(' · '); } } previa();
  });
  function marca() { var m = modelo(); [].forEach.call(C.querySelectorAll('[data-s=enc] [data-k=f]'), function (b) { b.setAttribute('aria-pressed', b.dataset.v === m); }); }
  D.addEventListener('focusin', function (e) { var d = e.target.dataset || {}; if (P && (d.pm || d.pv || d.po)) e.target.select(); });
  /* arrastar pra mudar a ordem: segurar na alça */
  D.addEventListener('pointerdown', function (e) {
    var h = e.target.closest && e.target.closest('.px-e .pega'); if (!h) return; e.preventDefault(); var r = h.closest('.px-e'), l = r.parentNode, y0 = e.clientY; r.classList.add('vai'); try { h.setPointerCapture(e.pointerId); } catch (x) {}
    function mv(v) { var d = v.clientY - y0, a = r.previousElementSibling, b = r.nextElementSibling; if (a && d < -a.offsetHeight / 2) { y0 -= a.offsetHeight + 10; l.insertBefore(r, a); } else if (b && d > b.offsetHeight / 2) { y0 += b.offsetHeight + 10; l.insertBefore(b, r); } r.style.transform = 'translateY(' + (v.clientY - y0) + 'px)'; }
    function up() { D.removeEventListener('pointermove', mv); D.removeEventListener('pointerup', up); D.removeEventListener('pointercancel', up); var n = [].map.call(l.children, function (x) { return +x.dataset.i; }); if (ab >= 0) ab = n.indexOf(ab); P.en = n.map(function (i) { return P.en[i]; }); SUJO = true; pinta('ent'); previa(); }
    D.addEventListener('pointermove', mv); D.addEventListener('pointerup', up); D.addEventListener('pointercancel', up);
  });
  async function gera(b) {
    P.ne = P.ne.filter(function (x) { return x[0].trim(); }); var falta = !P.n.trim() ? ['n', 'Coloque o nome'] : P.mo ? (G.confere(P).mo ? null : ['o', 'Coloque o valor das opções']) : !total() ? ['m', 'Coloque as aulas de cada mês'] : !(G.valor(P, P.me, P).t > 0) ? ['v', 'Coloque o valor'] : null; if (falta) { pinta('nec'); var f = C.querySelector(falta[0] === 'o' ? '[data-po]' : falta[0] === 'm' ? '[data-pm]' : falta[0] === 'v' && P.vt === 'meses' ? '[data-pv]' : '[data-pk="' + falta[0] + '"]'); f.scrollIntoView({ block: 'center' }); f.focus(); return A.aviso(falta[1]); }
    b.disabled = true; var x = EDIT || {}, antes = x.p; try { if (BD === null) await le(); x.p = JSON.parse(JSON.stringify(P)); if (!EDIT) x.zap = ZAP; await guarda(x); if (antes && antes.ft && antes.ft !== x.p.ft) tiraFoto(antes.ft); } catch (e) { x.p = antes; b.disabled = false; return A.aviso('Não salvou. Tenta de novo.'); }
    clearTimeout(q); tiraRasc(RK); P = null; EDIT = null; ZAP = ''; SUJO = false; fo = 'feitos'; A.vai('orc'); abre(x.k);
  }
  function tela() { var o = D.createElement('div'); o.className = 'px-ve'; o.innerHTML = '<header><button type="button" data-px="fecha">' + ic('esq') + 'Voltar</button></header><iframe title="Prévia da proposta" src="proposta.html#previa"></iframe>'; D.body.appendChild(o); }

  D.addEventListener('click', async function (e) {
    var b = e.target.closest && e.target.closest('[data-px]'); if (!b) return; var a = b.dataset.px, v = b.dataset.v, k = b.dataset.k, x = acha(v);
    if (a === 'nova') { comeca(); return A.abre('novo'); }
    if (a === 'rasc') { var r = rascs().filter(function (y) { return y.k === v; })[0]; if (!r) return; comeca({ pronta: r.p }); P.dt = G.ymd(new Date()); RK = r.k; SUJO = true; ZAP = r.zap || ''; EDIT = r.id || r.lk ? acha(r.lk || r.id) || { k: r.id, id: r.id, p: r.p } : null; if (EDIT && !EDIT.k) EDIT = null; return A.abre('novo'); }
    if (a === 'desc') { if (!b.dataset.ok) { b.dataset.ok = 1; b.lastChild.nodeValue = 'Descartar mesmo'; return; } clearTimeout(q); tiraRasc(RK); P = null; SUJO = false; return A.vai('orc'); }
    if (a === 'fo') { fo = v; return lista(C, A); } if (a === 'ver') return abre(v);
    if (a === 'cop') return A.copia(link(x)); if (a === 'zap') return A.zap(x.zap || '', 'Oi, ' + String(x.p.n).trim().split(' ')[0] + '! Preparei o seu plano de inglês. Dá uma olhada:\n' + link(x)); if (a === 'edita') { NV.fechaFolha(); comeca({ pronta: x.p }); EDIT = x; ZAP = x.zap || ''; return A.abre('novo'); } if (a === 'dupl') { NV.fechaFolha(); duplica(x.p); A.abre('novo'); setTimeout(function () { var i = C.querySelector('[data-pk=n]'); if (i) i.focus(); }, 350); return A.aviso('Plano e valor copiados. Falta o nome'); }
    if (a === 'apaga') { if (!b.dataset.ok) { b.dataset.ok = 1; b.lastChild.nodeValue = 'Apagar mesmo'; return; } if (BD && x.id) { var d = await _sb.from('propostas').delete().eq('id', x.id); if (d.error) return A.aviso('Não apagou. Tenta de novo.'); tiraFoto(x.p.ft); } L = L.filter(function (y) { return y !== x; }); if (!BD) sv('nv_propostas', L); NV.fechaFolha(); return lista(C, A); }
    if (a === 'tela') return tela(); if (a === 'fecha') return fechaTela(); if (!P) return; if (a === 'gera') return gera(b); if (a === 'sec') { AB[v] = !AB[v]; pinta(v); return previa(ONDE[v]); } if (a === 'ma') { MA = !MA; return pinta('val'); } SUJO = SUJO || a !== 'abre';
    if (a === 'aluno') { var g = A.aluno(v); if (P.n !== g.n) delete P.ft; P.n = g.n; if (G.TIPO[g.t]) P.t = g.t; if (G.FR[g.f] && P.f !== 'livre') ritmo(g.f); if (/^[ABC][12]$/.test(g.ni)) P.ni = g.ni; if (O.OBJ[g.o]) { P.o = g.o; if (!FASES) P.fa = null; } ZAP = g.zap || ''; tabela(); ORDEM.forEach(pinta); return previa('c-capa'); }
    if (a === 'set' && k === 'mo') { P.mo = v ? P.mo || G.tabMo(P.t) : null; if (!v) { delete P.m2; var cc = G.confere(P); P.ms = cc.ms; meses(); } }
    else if (a === 'set' && k === 'ig') { P.mo.a = v ? {} : G.tabMo(P.t).a; if (P.m2) P.m2.a = v ? {} : G.tabMo(G.PAR[P.t]).a; P.ms = G.confere(P).ms; }
    else if (a === 'set' && k === 'm2') { if (v) P.m2 = P.m2 || G.tabMo(G.PAR[P.t]); else delete P.m2; if (P.m2 && umSo()) P.m2.a = {}; }
    else if (a === 'set' && /^r[ab]$/.test(k)) { var cr = G.confere(P).ms, a1 = k === 'ra' ? +v : cr[0], b1 = k === 'rb' ? +v : cr[1]; P.ms = [a1].concat(G.rep(b1, P.me - 1)); }
    else if (a === 'set') { if (k === 'ni') P.ni = P.ni === v ? '' : v; else if (k === 'f') { PM = -1; ritmo(v); } else if (k !== 'vt') poe(k, /^(du|pd|vi|val)$/.test(k) ? +v : v); if (k === 'o' && !FASES) P.fa = null; if (k === 't' && v === 'casal' && P.f === 'int') ritmo('x1'); if (k === 't') P.pg = v === 'grupo' ? P.pg || 'Valor por pessoa' : P.pg === 'Valor por pessoa' ? '' : P.pg; if (k === 'vt' && v !== P.vt) { if (v === 'meses') { P.vs = P.ms.map(function (n) { return P.vt === 'mes' && n ? P.v : 0; }); PV = 0; } else if (P.vt === 'meses') P.v = v === 'total' ? G.valor(P, P.me, P).t : 0; P.vt = v; vm = true; } if (k === 't') { tabela(); if (P.mo) { P.mo = G.tabMo(P.t); if (P.m2) { if (G.PAR[v]) P.m2 = G.tabMo(G.PAR[v]); else delete P.m2; } } } }
    if (a === 'semft') delete P.ft;
    if (a === 'mi') { var d0 = new Date(+P.mi.slice(0, 4), +P.mi.slice(5) - 1 + +v, 1); P.mi = G.ymd(d0).slice(0, 7); } if (a === 'mm') { P.ms[PM = +b.dataset.i] = Math.max(0, Math.min(60, P.ms[PM] + +v)); meses(); } if (a === 'rep') { var de = +v; P[k] = P[k].map(function (n, i) { return i > de ? k === 'vs' && !P.ms[i] ? 0 : P[k][de] : n; }); if (k === 'ms') meses(); else vm = true; }
    if (a === 'soma') { var s = +v; if (k === 'me') { var n1 = Math.max(1, Math.min(24, P.me + s)), md = modelo(); if (P.f === 'int') P.f = ''; P.ms = MOD[md] && n1 > 1 ? MOD[md][1](n1) : n1 > P.me ? P.ms.concat(G.rep(P.ms[P.me - 1], n1 - P.me)) : P.ms.slice(0, n1); meses(); } else { var lim = { dd: [1, 7], pa: [1, 24] }[k]; P[k] = Math.max(lim[0], Math.min(lim[1], (P[k] || (k === 'pa' ? 6 : 1)) + s)); } }
    if (a === 'mais') { if (k === 'fa') { P.fa = P.fa || JSON.parse(JSON.stringify(O.OBJ[P.o].e)); P.fa.push(['', '']); FASES = true; } else P[k].push(k === 'ne' ? ['', ''] : { n: '', d: '', v: 0, vt: 'mes' }); }
    if (a === 'tira') { if (k === 'fa') { P.fa = P.fa || JSON.parse(JSON.stringify(O.OBJ[P.o].e)); FASES = true; } P[k].splice(+v, 1); if (k === 'en') ab = -1; }
    if (a === 'abre') ab = ab === +v ? -1 : +v; if (a === 'poe') { P.en.push(v ? { k: v } : { t: '', d: '', f: '', q: '', c: '', im: 'livro' }); ab = v ? -1 : P.en.length - 1; } if (a === 'im') P.en[+b.dataset.i].im = v; if (a === 'tab') { vm = false; tabela(); }
    var sc = b.closest('[data-s]'); (/^(t|f|me|mo|m2|ig|du|en|pd|dd|vi)$/.test(k || '') || /^(poe|mi|mm|rep)$/.test(a) ? ['cam', 'enc', 'ent', 'rot', 'val'] : sc ? [sc.dataset.s] : []).forEach(pinta); previa(sc && ONDE[sc.dataset.s], a === 'abre' && ab >= 0 ? ab : null);
    var fo2 = a === 'mm' && C.querySelector('[data-px=mm][data-i="' + b.dataset.i + '"][data-v="' + v + '"]'); if (fo2) fo2.focus({ preventScroll: true });
    if (a === 'mais' && sc) { var n = sc.querySelectorAll('[data-pk^="' + k + '."]'); n = [].filter.call(n, function (y) { return !y.value; })[0]; if (n) n.focus(); }
  });
  W.EBG_PROPED = { lista: lista, novo: novo, comeca: comeca };
})();
