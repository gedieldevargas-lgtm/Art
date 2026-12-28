/* PROPOSTA PREMIUM · a tela em que o Gediel preenche e gera o link (modo professor dele > Orçamentos). professor.js só carrega este arquivo quando a aba abre.
   Onde fica guardado: na tabela propostas, se supabase/RODAR-27-PROPOSTAS.sql já rodou (link curto, vale em qualquer aparelho, mostra quem abriu);
   sem ela, só neste aparelho, e a proposta vai inteira dentro do link. */
(function () {
  'use strict';
  var W = window, D = document, G = W.EBG_PROP, O = G.O, NV = W.NV, ic = NV.ic, A = null, C = null;
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ld = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, sv = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var P = null, vm = false, ab = -1, BD = null, L = [], fo = 'feitos', cena = '', q = 0, FASES = false;
  if (W.NVT) fetch('nova/proposta-editor.css').then(function (r) { return r.text(); }).then(function (t) { var s = D.createElement('style'); s.textContent = NVT.tok(t); D.head.appendChild(s); if (P) escala(); });

  /* ───────── guardar ───────── */
  async function le() {
    if (BD !== false) { var r = await _sb.from('propostas').select('id,dados,criado_em,visto_em').order('criado_em', { ascending: false }).limit(80); if (!r.error) { BD = true; L = (r.data || []).map(function (x) { return { id: x.id, p: x.dados, visto: x.visto_em }; }); return; } if (/^(PGRST205|42P01)$/.test(r.error.code || '')) BD = false; else throw r.error; }
    L = ld('nv_propostas', []);
  }
  var link = function (x) { var b = location.origin + location.pathname.replace(/[^/]*$/, '') + 'proposta.html'; return x.id && BD ? b + '?p=' + x.id : b + '#p=' + G.codifica(x.p); };
  async function guarda(x) {
    if (BD) { var r = x.id ? await _sb.from('propostas').update({ dados: G.enxuga(x.p) }).eq('id', x.id).select('id').single() : await _sb.from('propostas').insert({ dados: G.enxuga(x.p) }).select('id').single(); if (r.error) throw r.error; x.id = r.data.id; }
    L = L.filter(function (y) { return y !== x && !(x.id && y.id === x.id); }); L.unshift(x); if (!BD) sv('nv_propostas', L.slice(0, 60));
  }

  /* ───────── lista ───────── */
  function lista(c, a) {
    C = c; A = a; var r = ld('nv_prop_rasc', null), h = '<button type="button" class="prp-bt n" data-px="nova">' + ic('mais1') + 'Nova proposta</button><div class="prp-pl"><button type="button" data-px="fo" data-v="feitos" class="' + (fo === 'feitos' ? 'on' : '') + '">Já feitas</button><button type="button" data-px="fo" data-v="val" class="' + (fo === 'val' ? 'on' : '') + '">Tabela de valores</button></div>';
    if (fo === 'val') { C.innerHTML = h + A.tabela(); return; }
    var li = function (at, t, s, e) { return '<button type="button" class="prp-li" ' + at + '><span class="prp-av">' + E((t || '?').slice(0, 1).toUpperCase()) + '</span><span class="tx"><b>' + E(t) + '</b><small>' + E(s) + '</small></span>' + (e || '') + ic('dir') + '</button>'; };
    h += '<div class="prp-l px-l">' + (r && r.p && r.p.n ? li('data-px="rasc"', r.p.n, 'Continuar de onde parou', '<em>Rascunho</em>') : '') + L.map(function (x, i) { var p = G.confere(x.p); return p ? li('data-px="ver" data-v="' + i + '"', p.n, G.valor(p, p.me).g + (p.vt === 'mes' ? ' por mês' : '') + ' · ' + G.plano(p), G.vence(p) < Date.now() ? '<em class="v">Venceu</em>' : x.visto ? '<em class="s">Abriu</em>' : '') : ''; }).join('') + A.antigos.map(function (o, i) { return li('data-prp="orc" data-id="' + i + '"', o.n || 'Orçamento', O.rs(o.p) + ' · modelo antigo'); }).join('') + '</div>' + '<a class="prp-b2 px-ad" href="proposta.html?exemplo" target="_blank" rel="noopener">' + ic('olho') + 'Ver um exemplo pronto</a>';
    C.innerHTML = h; if (lista.leu && Date.now() - lista.leu < 3e4) return; lista.leu = Date.now(); le().then(function () { if (C.querySelector('[data-px=nova]') && fo === 'feitos') lista(C, A); }, function () { A.aviso('Não consegui abrir as propostas guardadas'); lista.leu = 0; });
  }
  function abre(i) {
    var x = L[i], p = x && G.confere(x.p); if (!p) return; var v = G.valor(p, p.me);
    NV.folha('<div class="prp-ph"><div><h2>' + E(p.n) + '</h2><p>' + E(G.plano(p)) + '<br><b>' + v.g + '</b> ' + v.ao + ', até ' + G.vence(p).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' }) + '</p></div></div><button type="button" class="nv-btn wa" data-px="zap" data-v="' + i + '">' + NV.marca('whatsapp') + 'Mandar no WhatsApp</button><div class="prp-2"><a class="prp-b2" href="' + E(link(x)) + '" target="_blank" rel="noopener">' + ic('olho') + 'Ver</a><button type="button" class="prp-b2" data-px="cop" data-v="' + i + '">' + ic('link') + 'Copiar link</button><button type="button" class="prp-b2" data-px="edita" data-v="' + i + '">' + ic('lapis') + (BD ? 'Mudar' : 'Usar de novo') + '</button><button type="button" class="prp-b2 r" data-px="apaga" data-v="' + i + '">' + ic('lixo') + 'Apagar</button></div>', 'fo-prp', 'Proposta');
  }

  /* ───────── preencher ───────── */
  function preco(p) { var t = O.TIPOS[p.t].f || {}; return (t[p.f] || [])[1] || 0; }
  /* começa do zero, de um aluno, de uma linha da tabela ou de uma proposta pronta */
  function comeca(o) {
    o = o || {}; vm = false; ab = -1; FASES = false; EDIT = null; if (o.pronta) { P = Object.assign(G.nova(), JSON.parse(JSON.stringify(o.pronta))); vm = true; FASES = !!P.fa; P.dt = G.ymd(new Date()); delete P.ex; return; }
    P = G.nova(); if (o.t === 'horas') { P.f = 'hora'; P.ec = o.h || 4; P.me = o.m || 1; P.v = O.preco({ t: 'horas', h: P.ec, m: P.me }); P.vt = 'total'; vm = true; return; }
    if (G.TIPO[o.t]) P.t = o.t; if (G.FR[o.f]) P.f = o.f; if (o.n) P.n = o.n; if (/^[ABC][12]$/.test(o.ni)) P.ni = o.ni; if (O.OBJ[o.o]) P.o = o.o; if (o.zap) ZAP = o.zap; if (P.t === 'grupo') P.pg = 'Valor por pessoa'; tabela();
  }
  var EDIT = null, ZAP = '';
  function tabela() { var v = preco(P); if (!v) { if (!vm) P.v = 0; return; } if (!vm) { P.v = v; P.vt = P.f === 'int' ? 'total' : 'mes'; } }
  var campo = function (r, k, v, o) { o = o || {}; return '<label class="px-c"><span>' + r + '</span>' + inp(k, v, o) + '</label>'; };
  var inp = function (k, v, o) { o = o || {}; return o.a ? '<textarea class="prp-in" rows="2" data-pk="' + k + '" maxlength="' + (o.m || 120) + '" placeholder="' + E(o.p || '') + '" aria-label="' + E(o.r || o.p || '') + '">' + E(v) + '</textarea>' : '<input class="prp-in" data-pk="' + k + '" maxlength="' + (o.m || 60) + '" placeholder="' + E(o.p || '') + '" aria-label="' + E(o.r || o.p || '') + '" autocomplete="off"' + (o.n ? ' inputmode="decimal"' : '') + ' value="' + E(v) + '">'; };
  var chips = function (k, l, s) { return '<div class="prp-op">' + l.map(function (x) { return '<button type="button" data-px="set" data-k="' + k + '" data-v="' + x[0] + '" aria-pressed="' + (String(s) === String(x[0])) + '">' + x[1] + '</button>'; }).join('') + '</div>'; };
  var conta = function (k, v, a, b) { return '<div class="prp-ct"><button type="button" data-px="soma" data-k="' + k + '" data-v="-1" aria-label="Menos"><i></i></button><b>' + v + '<small>' + (v === 1 ? a : b) + '</small></b><button type="button" data-px="soma" data-k="' + k + '" data-v="1" aria-label="Mais">' + ic('mais1') + '</button></div>'; };
  var X = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>', ALCA = '<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><circle cx="6" cy="4" r="1.6"/><circle cx="12" cy="4" r="1.6"/><circle cx="6" cy="9" r="1.6"/><circle cx="12" cy="9" r="1.6"/><circle cx="6" cy="14" r="1.6"/><circle cx="12" cy="14" r="1.6"/></svg>';
  var tira = function (k, i, r) { return '<button type="button" class="px-tira" data-px="tira" data-k="' + k + '" data-v="' + i + '" aria-label="' + r + '">' + X + '</button>'; };
  var din = function (n) { return n ? Number(n).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) : ''; }, num = function (s) { s = String(s).replace(/[^\d,]/g, '').replace(',', '.'); return Math.round(parseFloat(s) * 100) / 100 || 0; };
  var SEC = {
    cli: function () { return '<h2>Cliente</h2>' + (A.alunos.length ? '<div class="prp-bo" style="margin-top:0;margin-bottom:14px">' + A.alunos.map(function (a) { return '<button type="button" data-px="aluno" data-v="' + a.id + '">' + a.av + '<small>' + E(a.n) + '</small></button>'; }).join('') + '</div>' : '') + campo('Nome', 'n', P.n, { m: 40, p: 'Como a pessoa gosta de ser chamada' }) + campo('Objetivo em uma frase', 'g', P.g, { m: 120, a: 1, p: 'Ex.: conduzir reuniões em inglês' }) + '<h3>Nível de hoje</h3>' + chips('ni', ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].map(function (x) { return [x, x]; }), P.ni); },
    nec: function () { return '<h2>Necessidades</h2><div class="px-l">' + (P.ne.length ? P.ne : (P.ne = [['', '']])).map(function (x, i) { return '<div class="px-pa">' + inp('ne.' + i + '.0', x[0], { m: 90, p: 'O que a pessoa contou' }) + inp('ne.' + i + '.1', x[1], { m: 110, p: 'O que você vai fazer' }) + tira('ne', i, 'Tirar') + '</div>'; }).join('') + '</div>' + (P.ne.length < 5 ? '<button type="button" class="prp-b2" data-px="mais" data-k="ne">' + ic('mais1') + 'Outra necessidade</button>' : ''); },
    enc: function () { var fr = P.t === 'casal' ? ['mes', 'quinz', 'x1', 'x2'] : ['quinz', 'x1', 'x2', 'x3', 'x4', 'int']; return '<h2>Encontros</h2>' + chips('t', Object.keys(G.TIPO).map(function (k) { return [k, G.TIPO[k][0]]; }), P.t) + '<h3>Frequência</h3>' + chips('f', fr.concat('hora').map(function (k) { return [k, k === 'hora' ? 'Horas avulsas' : G.FR[k][0]]; }), P.f) + (P.f === 'int' ? '' : '<h3>Duração do plano</h3>' + conta('me', P.me, 'mês', 'meses')) + '<h3>Total de encontros</h3>' + conta('ec', P.ec || G.autoEnc(P), 'encontro', 'encontros') + '<h3>Cada encontro</h3>' + chips('du', [[30, '30 min'], [45, '45 min'], [60, '1h'], [90, '1h30'], [120, '2h']], P.du); },
    ent: function () {
      var c = G.confere(P), usados = P.en.map(function (e) { return e.k; }), livres = Object.keys(G.LIB).filter(function (k) { return usados.indexOf(k) < 0; });
      return '<h2>Entregáveis</h2><div class="px-l" id="px-en">' + P.en.map(function (e, i) { var d = Object.assign({ t: '', d: '', f: '', q: '', c: '', v: 'foto', im: 'livro' }, e.k ? G.LIB[e.k](c) : {}, e); return '<div class="px-e" data-i="' + i + '"><header><button type="button" class="pega" aria-label="Segurar e arrastar">' + ALCA + '</button><button type="button" class="abre" data-px="abre" data-v="' + i + '" aria-expanded="' + (ab === i) + '">' + E(d.t || 'Novo entregável') + '<small>' + E([d.f, d.q].filter(Boolean).join(' · ')) + '</small></button>' + tira('en', i, 'Tirar ' + E(d.t)) + '</header>' + (ab === i ? '<div class="de">' + inp('en.' + i + '.t', d.t, { p: 'Nome' }) + inp('en.' + i + '.d', d.d, { m: 130, a: 1, p: 'Uma frase' }) + '<div class="px-2">' + inp('en.' + i + '.f', d.f, { p: 'Quando' }) + inp('en.' + i + '.q', d.q, { p: 'Quanto' }) + '</div>' + inp('en.' + i + '.c', d.c, { p: 'Onde' }) + (d.v === 'foto' ? '<div class="px-im">' + Object.keys(G.IMG).map(function (k) { return '<button type="button" data-px="im" data-i="' + i + '" data-v="' + k + '" aria-pressed="' + (d.im === k) + '" aria-label="Imagem ' + k + '" style="background-image:url(nova/img/' + G.IMG[k] + '.webp)"></button>'; }).join('') + '</div>' : '') + '</div>' : '') + '</div>'; }).join('') + '</div>' +
        '<div class="prp-op px-ad">' + livres.map(function (k) { return '<button type="button" data-px="poe" data-v="' + k + '">' + ic('mais1') + E(G.LIB[k](c).t) + '</button>'; }).join('') + (P.en.length < 12 ? '<button type="button" data-px="poe" data-v="">' + ic('mais1') + 'Criar outro</button>' : '') + '</div>';
    },
    rot: function () { var pra = P.en.some(function (e) { return e.k === 'pra'; }), viv = P.en.some(function (e) { return e.k === 'viv'; }); return pra || viv ? '<h2>Semana</h2>' + (pra ? '<h3>Prática por dia</h3>' + chips('pd', [10, 15, 20, 30, 45, 60].map(function (n) { return [n, G.hm(n)]; }), P.pd) + '<h3>Dias por semana</h3>' + conta('dd', P.dd, 'dia', 'dias') : '') + (viv ? '<h3>Conversação em grupo</h3>' + chips('vi', [[30, '30 min'], [45, '45 min'], [60, '1h'], [90, '1h30']], P.vi) : '') : ''; },
    cam: function () { var fa = P.fa || O.OBJ[P.o].e; return '<h2>Caminho</h2>' + chips('o', Object.keys(O.OBJ).map(function (k) { return [k, O.OBJ[k].n]; }), P.o) + '<div class="px-l px-ad">' + fa.map(function (x, i) { return '<div class="px-pa">' + inp('fa.' + i + '.0', x[0], { m: 60, p: 'Etapa' }) + inp('fa.' + i + '.1', x[1], { m: 110, p: 'O que acontece nela' }) + (fa.length > 1 ? tira('fa', i, 'Tirar etapa') : '') + '</div>'; }).join('') + '</div>' + (fa.length < 6 ? '<button type="button" class="prp-b2" data-px="mais" data-k="fa">' + ic('mais1') + 'Outra etapa</button>' : ''); },
    val: function () {
      var t = preco(P), v = G.valor(P, P.f === 'int' ? 1 : P.me); return '<h2>Valor</h2><div class="prp-va"><label><small>Você decide</small><span>R$ <input data-pk="v" inputmode="decimal" size="7" placeholder="0" aria-label="Valor" value="' + din(P.v) + '"></span></label></div>' + chips('vt', [['mes', 'Por mês'], ['total', 'No total']], P.vt) + '<p class="prp-em nt" id="px-li">' + E(v.l) + '</p>' + (t && P.v !== t ? '<button type="button" class="prp-tb" data-px="tab">' + ic('repetir') + 'Usar a tabela, ' + O.rs(t) + '</button>' : '') + (P.vt === 'total' ? '<h3>Parcelas</h3>' + conta('pa', P.pa || 1, 'vez', 'vezes') : '') + campo('Pagamento ou observação', 'pg', P.pg, { m: 90, p: 'Ex.: no boleto' }) +
        P.op.map(function (x, i) { return '<div class="px-op"><h3>Opção ' + (i + 2) + '</h3>' + tira('op', i, 'Tirar opção') + inp('op.' + i + '.n', x.n, { m: 50, p: 'Nome do plano' }) + inp('op.' + i + '.d', x.d, { m: 130, p: 'O que muda' }) + inp('op.' + i + '.v', din(x.v), { n: 1, p: 'Valor em R$' }) + chips('op.' + i + '.vt', [['mes', 'Por mês'], ['total', 'No total']], x.vt) + '</div>'; }).join('') + (P.op.length < 2 ? '<button type="button" class="prp-b2 px-ad" data-px="mais" data-k="op">' + ic('mais1') + 'Dar outra opção de plano</button>' : '') + '<h3>Vale por</h3>' + chips('val', [[3, '3 dias'], [7, '7 dias'], [15, '15 dias'], [30, '30 dias']], P.val);
    }
  };
  var ONDE = { cli: 'c-capa', nec: 'c-nec', enc: 'c-cam', ent: 'c-ent', rot: 'c-rot', cam: 'c-cam', val: 'c-val' };
  function novo(c, a) {
    C = c; A = a; if (!P) comeca(); cena = '';
    C.innerHTML = '<div class="prp-or px"><div class="cs">' + Object.keys(SEC).map(function (k) { return '<section data-s="' + k + '"></section>'; }).join('') + '</div><aside><div class="px-ce"><iframe title="Prévia da proposta" src="proposta.html#previa" tabindex="-1"></iframe></div><button type="button" class="prp-b2 px-so" data-px="tela">' + ic('olho') + 'Ver como fica</button><button type="button" class="prp-bt" data-px="gera">' + ic('link') + (EDIT ? 'Salvar mudanças' : 'Gerar link') + '</button></aside></div>'; Object.keys(SEC).forEach(pinta); escala();
  }
  function pinta(k) { var s = C.querySelector('[data-s="' + k + '"]'); if (!s) return; var h = SEC[k](), x = [].map.call(s.querySelectorAll('.prp-bo,.px-im'), function (e) { return e.scrollLeft; }); s.innerHTML = h; s.style.display = h ? '' : 'none'; [].forEach.call(s.querySelectorAll('.prp-bo,.px-im'), function (e, i) { e.scrollLeft = x[i] || 0; }); }
  function escala() { var b = C && C.querySelector('.px-ce'), f = b && b.querySelector('iframe'); if (f && b.clientWidth) f.style.transform = 'scale(' + b.clientWidth / 390 + ')'; }
  addEventListener('resize', escala);
  function mandaPara(f, d) { try { f.contentWindow.postMessage(d, location.origin); } catch (e) {} }
  var PI = null, PT = null;
  function previa(ir, tiro) { if (ir) { PI = ir; PT = tiro == null ? null : tiro; } clearTimeout(q); q = setTimeout(function () { sv('nv_prop_rasc', { p: P, id: EDIT && EDIT.id }); var f = C.querySelector('.px-ce iframe'); if (f && f.offsetParent) mandaPara(f, { prop: P, ir: PI, tiro: PT }); PI = PT = null; }, 220); }
  addEventListener('message', function (e) { if (e.origin !== location.origin || !e.data || !e.data.previa || !P) return; [].forEach.call(D.querySelectorAll('.px-ce iframe,.px-ve iframe'), function (f) { if (f.contentWindow === e.source) mandaPara(f, { prop: P }); }); });
  function vaiCena(e) { var s = e.target.closest && e.target.closest('.prp-or.px [data-s]'); if (!s) return; var k = ONDE[s.dataset.s], x = e.target.closest('.px-e'); if (k + (x ? x.dataset.i : '') === cena) return; cena = k + (x ? x.dataset.i : ''); previa(k, x ? +x.dataset.i : null); }
  D.addEventListener('focusin', vaiCena); D.addEventListener('pointerdown', vaiCena);
  function poe(k, v) { var c = k.split('.'), o = P; if (c[0] === 'fa' && !P.fa) { P.fa = JSON.parse(JSON.stringify(O.OBJ[P.o].e)); } if (c[0] === 'fa') FASES = true; for (var i = 0; i < c.length - 1; i++) o = o[c[i]]; o[c[c.length - 1]] = v; }
  D.addEventListener('input', function (e) {
    var k = e.target.dataset && e.target.dataset.pk; if (!k || !P) return; var v = e.target.value; if (/(^|\.)v$/.test(k)) { v = num(v); if (k === 'v') vm = true; } poe(k, v);
    if (k === 'v') { var z = C.querySelector('#px-li'); if (z) z.textContent = G.valor(P, P.f === 'int' ? 1 : P.me).l; } if (/^en\.\d+\.[tfq]$/.test(k)) { var i = k.split('.')[1], b = C.querySelector('.px-e[data-i="' + i + '"] .abre'); if (b) { var d = G.confere(Object.assign({}, P, { en: [P.en[i]] })).en[0] || {}; b.firstChild.nodeValue = d.t || 'Novo entregável'; b.querySelector('small').textContent = [d.f, d.q].filter(Boolean).join(' · '); } } previa();
  });
  /* arrastar pra mudar a ordem: segurar na alça */
  D.addEventListener('pointerdown', function (e) {
    var h = e.target.closest && e.target.closest('.px-e .pega'); if (!h) return; e.preventDefault(); var r = h.closest('.px-e'), l = r.parentNode, y0 = e.clientY; r.classList.add('vai'); try { h.setPointerCapture(e.pointerId); } catch (x) {}
    function mv(v) { var d = v.clientY - y0, a = r.previousElementSibling, b = r.nextElementSibling; if (a && d < -a.offsetHeight / 2) { y0 -= a.offsetHeight + 10; l.insertBefore(r, a); } else if (b && d > b.offsetHeight / 2) { y0 += b.offsetHeight + 10; l.insertBefore(b, r); } r.style.transform = 'translateY(' + (v.clientY - y0) + 'px)'; }
    function up() { D.removeEventListener('pointermove', mv); D.removeEventListener('pointerup', up); D.removeEventListener('pointercancel', up); var n = [].map.call(l.children, function (x) { return +x.dataset.i; }); if (ab >= 0) ab = n.indexOf(ab); P.en = n.map(function (i) { return P.en[i]; }); pinta('ent'); previa(); }
    D.addEventListener('pointermove', mv); D.addEventListener('pointerup', up); D.addEventListener('pointercancel', up);
  });
  async function gera(b) {
    P.ne = P.ne.filter(function (x) { return x[0].trim(); }); var falta = !P.n.trim() ? ['n', 'Coloque o nome'] : !(P.v > 0) ? ['v', 'Coloque o valor'] : null; if (falta) { pinta('nec'); var f = C.querySelector('[data-pk="' + falta[0] + '"]'); f.scrollIntoView({ block: 'center' }); f.focus(); return A.aviso(falta[1]); }
    b.disabled = true; var x = EDIT || {}, antes = x.p; try { if (BD === null) await le(); x.p = JSON.parse(JSON.stringify(P)); if (!EDIT) x.zap = ZAP; await guarda(x); } catch (e) { x.p = antes; b.disabled = false; return A.aviso('Não salvou. Tenta de novo.'); }
    clearTimeout(q); try { localStorage.removeItem('nv_prop_rasc'); } catch (e) {} P = null; EDIT = null; ZAP = ''; fo = 'feitos'; A.vai('orc'); abre(0);
  }
  function tela() { var o = D.createElement('div'); o.className = 'px-ve'; o.innerHTML = '<header><button type="button" data-px="fecha">' + ic('esq') + 'Voltar</button></header><iframe title="Prévia da proposta" src="proposta.html#previa"></iframe>'; D.body.appendChild(o); }

  D.addEventListener('click', async function (e) {
    var b = e.target.closest && e.target.closest('[data-px]'); if (!b) return; var a = b.dataset.px, v = b.dataset.v, k = b.dataset.k, x = L[+v];
    if (a === 'nova') { comeca(); return A.abre('novo'); } if (a === 'rasc') { var r = ld('nv_prop_rasc', {}); comeca({ pronta: r.p }); EDIT = r.id ? L.filter(function (y) { return y.id === r.id; })[0] || null : null; return A.abre('novo'); } if (a === 'fo') { fo = v; return lista(C, A); } if (a === 'ver') return abre(+v);
    if (a === 'cop') return A.copia(link(x)); if (a === 'zap') return A.zap(x.zap || '', 'Oi, ' + String(x.p.n).trim().split(' ')[0] + '! Preparei o seu plano de inglês. Dá uma olhada:\n' + link(x)); if (a === 'edita') { NV.fechaFolha(); comeca({ pronta: x.p }); if (BD) EDIT = x; return A.abre('novo'); }
    if (a === 'apaga') { if (!b.dataset.ok) { b.dataset.ok = 1; b.lastChild.nodeValue = 'Apagar mesmo'; return; } if (BD && x.id) { var d = await _sb.from('propostas').delete().eq('id', x.id); if (d.error) return A.aviso('Não apagou. Tenta de novo.'); } L.splice(+v, 1); if (!BD) sv('nv_propostas', L); NV.fechaFolha(); return lista(C, A); }
    if (a === 'tela') return tela(); if (a === 'fecha') return D.querySelector('.px-ve').remove(); if (!P) return; if (a === 'gera') return gera(b);
    if (a === 'aluno') { var g = A.aluno(v); P.n = g.n; if (G.TIPO[g.t]) P.t = g.t; if (G.FR[g.f]) P.f = g.f; if (/^[ABC][12]$/.test(g.ni)) P.ni = g.ni; if (O.OBJ[g.o]) { P.o = g.o; if (!FASES) P.fa = null; } ZAP = g.zap || ''; P.ec = 0; tabela(); Object.keys(SEC).forEach(pinta); return previa('c-capa'); }
    if (a === 'set') { if (k === 'ni') P.ni = P.ni === v ? '' : v; else poe(k, /^(du|pd|vi|val)$/.test(k) ? +v : v); if (k === 'o' && !FASES) P.fa = null; if (k === 't' && v === 'casal' && !/^(mes|quinz|x1|x2|hora)$/.test(P.f)) P.f = 'x1'; if (k === 't' && v !== 'casal' && P.f === 'mes') P.f = 'quinz'; if (k === 't') P.pg = v === 'grupo' ? P.pg || 'Valor por pessoa' : P.pg === 'Valor por pessoa' ? '' : P.pg; if (k === 'vt') vm = true; if (/^(t|f)$/.test(k)) { P.ec = 0; if (k === 'f' && v !== 'int' && P.me < 2 && v !== 'hora') P.me = 6; if (v === 'int') P.me = 1; tabela(); } }
    if (a === 'soma') { var s = +v, lim = { me: [1, 24], ec: [1, 400], dd: [1, 7], pa: [1, 24] }[k], at = k === 'ec' ? P.ec || G.autoEnc(P) : P[k] || 1; P[k] = Math.max(lim[0], Math.min(lim[1], at + s)); if (k === 'me') P.ec = 0; }
    if (a === 'mais') { if (k === 'fa') { P.fa = P.fa || JSON.parse(JSON.stringify(O.OBJ[P.o].e)); P.fa.push(['', '']); FASES = true; } else P[k].push(k === 'ne' ? ['', ''] : { n: '', d: '', v: 0, vt: 'mes' }); }
    if (a === 'tira') { if (k === 'fa') { P.fa = P.fa || JSON.parse(JSON.stringify(O.OBJ[P.o].e)); FASES = true; } P[k].splice(+v, 1); if (k === 'en') ab = -1; }
    if (a === 'abre') ab = ab === +v ? -1 : +v; if (a === 'poe') { P.en.push(v ? { k: v } : { t: '', d: '', f: '', q: '', c: '', im: 'livro' }); ab = v ? -1 : P.en.length - 1; } if (a === 'im') P.en[+b.dataset.i].im = v; if (a === 'tab') { vm = false; tabela(); }
    var sc = b.closest('[data-s]'); (/^(t|f|me|ec|du|en|pd|dd|vi)$/.test(k || '') || a === 'poe' ? ['enc', 'ent', 'rot', 'val'] : sc ? [sc.dataset.s] : []).forEach(pinta); previa(sc && ONDE[sc.dataset.s], a === 'abre' && ab >= 0 ? ab : null);
    if (a === 'mais' && sc) { var n = sc.querySelectorAll('[data-pk^="' + k + '."]'); n = [].filter.call(n, function (y) { return !y.value; })[0]; if (n) n.focus(); }
  });
  W.EBG_PROPED = { lista: lista, novo: novo, comeca: comeca };
})();
