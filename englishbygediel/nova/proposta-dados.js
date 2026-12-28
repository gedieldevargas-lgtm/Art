/* PROPOSTA PREMIUM · os dados (pedido de 28/12). Usado pela página do cliente (proposta.html) e pela tela em que o Gediel preenche (proposta-editor.js).
   Preço, frequência e etapas de cada objetivo vêm de ofertas.js. Aqui ficam os entregáveis, as contas da rotina e o link.
   Nome, necessidade ou valor de cliente NUNCA entram neste arquivo: o repositório é público. */
(function () {
  'use strict';
  var O = window.EBG_OFERTAS, IMG = { livro: 'm-escrita', trabalho: 'm-business', mapa: 'm-orientacao', palavra: 'm-vocabulario', mesa: 'm-conversa', fone: 'm-conversa-b1', degrau: 'm-phrasal', peca: 'm-gramatica-a2', base: 'm-gramatica-a1', som: 'm-sons', musica: 'm-musica', digital: 'm-diagnostico', tela: 'm-series' };
  /* frequência: texto, encontros por mês, e em que colunas da semana ele aparece (o dia de verdade é sempre a combinar) */
  var FR = { mes: ['1x por mês', 1, [1]], quinz: ['A cada 15 dias', 2, [1]], x1: ['1x por semana', 4, [1]], x2: ['2x por semana', 8, [0, 2]], x3: ['3x por semana', 12, [0, 2, 4]], x4: ['4x por semana', 16, [0, 1, 2, 4]], int: ['Todos os dias', 30, [0, 1, 2, 3, 4, 5, 6]], hora: ['Nos dias que você escolher', 4, [1]] };
  var TIPO = { ind: ['Individual', 'Encontros só seus'], casal: ['Casal', 'Encontros só de vocês dois'], grupo: ['Grupo', 'Encontros só do seu grupo'], pres: ['Presencial', 'Encontros frente a frente'] };
  var pl = function (n, a, b) { return n + ' ' + (n === 1 ? a : b); }, hm = function (m) { var h = Math.floor(m / 60), r = m % 60; return h ? h + 'h' + (r ? String(r).padStart(2, '0') : '') : r + ' min'; };
  var rs = function (n) { n = +n || 0; return 'R$\u00a0' + n.toLocaleString('pt-BR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
  /* entregáveis prontos. v = a cena que ele desenha na página. Tudo pode ser reescrito na tela de preenchimento */
  var LIB = {
    enc: function (p) { return { t: TIPO[p.t][1], d: 'Ao vivo com o Gediel, com correção na hora.', f: FR[p.f][0], q: pl(p.ec, 'encontro', 'encontros') + ' de ' + hm(p.du), c: p.t === 'pres' ? 'Presencial' : 'Sala de vídeo da plataforma', v: p.t === 'pres' ? 'foto' : 'sala', im: 'mesa' }; },
    diag: function () { return { t: 'Diagnóstico completo', d: 'O seu nível de hoje e o jeito que você aprende melhor.', f: 'Na primeira semana', q: '2 testes', c: 'Celular ou computador', v: 'nivel', im: 'digital' }; },
    plat: function (p) { return { t: 'Plataforma completa', d: 'Aulas gravadas, exercícios e jogos num lugar só.', f: 'Quando você quiser', q: pl(p.me, 'mês', 'meses') + ' de acesso', c: 'Celular ou computador', v: 'capas', im: 'tela' }; },
    pra: function (p) { return { t: 'Prática de todo dia', d: 'Um checklist curto, feito pra caber na sua rotina.', f: pl(p.dd, 'dia', 'dias') + ' por semana', q: hm(p.pd) + ' por dia', c: 'Checklist da plataforma', v: 'lista', im: 'mapa' }; },
    voz: function () { return { t: 'Treino de fala', d: 'Conversa por voz com IA, pra errar sem plateia.', f: 'Junto da prática do dia', q: 'Livre', c: 'Por voz, no celular', v: 'onda', im: 'som' }; },
    viv: function (p) { return { t: 'Conversação em grupo', d: 'Ao vivo, com gente do seu nível.', f: '1x por semana', q: hm(p.vi) + ' por encontro', c: 'Ao vivo, na plataforma', v: 'grupo', im: 'mesa' }; },
    rel: function () { return { t: 'Relatório da sua evolução', d: 'O que melhorou e qual é o próximo passo.', f: 'Depois dos encontros', q: 'Um por encontro', c: 'Na plataforma', v: 'ficha', im: 'degrau' }; },
    duv: function () { return { t: 'Dúvidas com o Gediel', d: 'Travou no meio da semana? Pergunte e ele responde.', f: 'Quando precisar', q: 'Direto com ele', c: 'Na plataforma', v: 'papo', im: 'fone' }; },
    med: function () { return { t: 'Material do seu mundo', d: 'Vocabulário e situações do seu trabalho e da sua vida.', f: 'Ao longo do plano', q: 'Feito pra você', c: 'Nos encontros', v: 'foto', im: 'trabalho' }; }
  };
  var PADRAO = ['enc', 'diag', 'plat', 'pra', 'voz', 'viv', 'rel', 'duv'], CAMPOS = ['t', 'd', 'f', 'q', 'c'];
  var ymd = function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  function nova() { return { t: 'ind', f: 'x1', me: 6, ec: 0, du: 60, pd: 20, dd: 6, vi: 60, o: 'conversa', n: '', g: '', ni: '', ne: [], en: PADRAO.map(function (k) { return { k: k }; }), fa: null, v: 0, vt: 'mes', pa: 0, pg: '', op: [], dt: ymd(new Date()), val: 7 }; }
  var autoEnc = function (p) { return p.f === 'int' ? 30 : FR[p.f][1] * p.me; };

  /* só passa o que a página sabe mostrar, no tamanho certo: link mexido vira nada */
  function confere(x) {
    if (!x || typeof x !== 'object' || Array.isArray(x)) return null; var b = nova(), s = function (v, n) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, n); }, i = function (v, a, z, d) { v = Math.round(+v); return v >= a && v <= z ? v : d; }, l = function (v, n) { return (Array.isArray(v) ? v : []).slice(0, n); }, um = function (o, v, d) { return typeof v === 'string' && Object.prototype.hasOwnProperty.call(o, v) ? v : d; }, din = function (v) { v = Math.round(+v * 100) / 100; return v > 0 && v <= 1e6 ? v : 0; };
    var p = { t: um(TIPO, x.t, 'ind'), f: um(FR, x.f, 'x1'), me: i(x.me, 1, 24, 6), du: i(x.du, 15, 240, 60), pd: i(x.pd, 5, 180, 20), dd: i(x.dd, 1, 7, 6), vi: i(x.vi, 15, 180, 60), o: um(O.OBJ, x.o, 'conversa'), n: s(x.n, 40), g: s(x.g, 120), ni: /^[ABC][12]$/.test(x.ni) ? x.ni : '', v: din(x.v), vt: x.vt === 'total' ? 'total' : 'mes', pa: i(x.pa, 0, 24, 0), pg: s(x.pg, 90), dt: /^\d{4}-\d\d-\d\d$/.test(x.dt) ? x.dt : b.dt, val: i(x.val, 1, 90, 7), ex: x.ex ? 1 : 0 };
    if (p.f === 'int') p.me = 1; p.ec = i(x.ec, 1, 400, 0) || autoEnc(p);
    p.ne = l(x.ne, 5).map(function (y) { return Array.isArray(y) ? [s(y[0], 90), s(y[1], 110)] : ['', '']; }).filter(function (y) { return y[0]; });
    p.en = l(x.en === undefined ? b.en : x.en, 12).map(function (y) { if (!y || typeof y !== 'object') return null; var k = um(LIB, y.k, ''), d = k ? LIB[k](p) : { t: '', d: '', f: '', q: '', c: '', v: 'foto', im: 'livro' }; CAMPOS.forEach(function (c) { if (y[c] !== undefined) d[c] = s(y[c], c === 'd' ? 130 : 60); }); if (y.im) d.im = um(IMG, y.im, d.im); d.k = k; return d.t ? d : null; }).filter(Boolean);
    var pr = O.OBJ[p.o].e; p.fa = l(Array.isArray(x.fa) && x.fa.length ? x.fa : pr, 6).map(function (y) { return Array.isArray(y) ? [s(y[0], 60), s(y[1], 110)] : ['', '']; }).filter(function (y) { return y[0]; }); if (!p.fa.length) p.fa = pr;
    p.op = l(x.op, 2).map(function (y) { y = y || {}; return { n: s(y.n, 50), d: s(y.d, 130), v: din(y.v), vt: y.vt === 'total' ? 'total' : 'mes', me: i(y.me, 1, 24, p.me) }; }).filter(function (y) { return y.n && y.v; });
    return p;
  }
  /* pro link ficar curto, sai tudo que é igual ao padrão */
  function enxuga(x) {
    var b = nova(), r = {}; Object.keys(x).forEach(function (k) { if (/^(t|f|me|du|pd|dd|vi|o|n|g|ni|ne|en|fa|v|vt|pa|pg|op|val|ex|ec)$/.test(k) && x[k] != null && x[k] !== '' && JSON.stringify(x[k]) !== JSON.stringify(b[k])) r[k] = x[k]; });
    ['ne', 'fa', 'op'].forEach(function (k) { if (r[k] && !r[k].length) delete r[k]; }); if (r.ec === autoEnc(Object.assign(b, x))) delete r.ec; r.dt = x.dt || b.dt; return r;
  }
  function codifica(x) { return btoa(unescape(encodeURIComponent(JSON.stringify(enxuga(x))))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function decodifica(s) { try { return JSON.parse(decodeURIComponent(escape(atob(String(s).replace(/-/g, '+').replace(/_/g, '/'))))); } catch (e) { return null; } }

  /* contas que a página e a tela de preenchimento mostram iguais */
  var tem = function (p, k) { return p.en.some(function (e) { return e.k === k; }); };
  function semana(p) {
    var d = [0, 1, 2, 3, 4, 5, 6].map(function () { return { pra: 0, viv: 0, enc: 0 }; }); if (tem(p, 'pra')) for (var i = 0; i < p.dd; i++) d[i].pra = p.pd; if (tem(p, 'viv')) d[3].viv = p.vi; if (tem(p, 'enc')) FR[p.f][2].forEach(function (j) { d[j].enc = p.du; });
    var tot = 0, mx = 0; d.forEach(function (x) { x.s = x.pra + x.viv + x.enc; tot += x.s; mx = Math.max(mx, x.s); }); return { d: d, tot: tot, mx: mx, alterna: /^(quinz|mes|hora)$/.test(p.f) };
  }
  /* o plano inteiro: encontros por mês (ou por semana, em plano curto) e que etapa cobre cada coluna */
  function caminho(p) {
    var sem = p.me < 3, u = sem ? p.me * 4 : p.me, c = [], i; for (i = 0; i < u; i++) c.push(Math.floor((i + 1) * p.ec / u) - Math.floor(i * p.ec / u));
    var fa = p.fa.slice(0, Math.min(p.fa.length, u)), n = fa.length, no = sem ? ['Semana', 'Semanas'] : ['Mês', 'Meses'];
    return { c: c, u: no[0], fa: fa.map(function (f, k) { var a = Math.floor(k * u / n), b = Math.floor((k + 1) * u / n), z = 0; for (i = 0; i < b; i++) z += c[i]; return { a: a, b: b, t: f[0], d: f[1], q: b - a === 1 ? no[0] + ' ' + b : no[1] + ' ' + (a + 1) + ' a ' + b, z: z }; }) };
  }
  var plano = function (p) { return TIPO[p.t][0] + ', ' + (p.f === 'hora' ? pl(p.ec, 'encontro', 'encontros') : FR[p.f][0].toLowerCase()) + ', ' + (p.f === 'int' ? '30 dias' : pl(p.me, 'mês', 'meses')); };
  function valor(x, me) { var t = x.vt === 'mes' ? x.v * me : x.v; return { g: rs(x.v), ao: x.vt === 'mes' ? 'por mês' : 'no total', l: x.vt === 'mes' ? (me > 1 ? me + ' meses, ' + rs(t) + ' no total' : '') : x.pa > 1 ? x.pa + 'x de ' + rs(Math.round(t / x.pa * 100) / 100) : '', t: t }; }
  function vence(p) { var a = p.dt.split('-'), d = new Date(+a[0], a[1] - 1, +a[2], 23, 59, 59); d.setDate(d.getDate() + p.val); return d; }
  /* cliente inventado, só pra ver a página montada */
  var EXEMPLO = { ex: 1, n: 'Helena', g: 'Conduzir reuniões em inglês com o time de Londres.', t: 'ind', f: 'x1', me: 6, ni: 'B1', o: 'trabalho', ne: [['Travo quando a reunião sai do roteiro', 'Reuniões simuladas em todo encontro'], ['Entendo o e-mail, mas não o sotaque', 'Áudio real, do lento ao rápido'], ['Minha agenda muda toda semana', 'Dia e horário combinados semana a semana']], fa: [['Sua fala de um minuto', 'Quem é você e o que o seu time faz'], ['Abrir e conduzir a reunião', 'Pauta, tempo e a vez de cada um'], ['Discordar com elegância', 'Opinar, perguntar e negociar'], ['Apresentar resultados', 'Sua apresentação, ensaiada e corrigida']], en: ['enc', 'diag', 'med', 'plat', 'pra', 'voz', 'viv', 'rel', 'duv'].map(function (k) { return { k: k }; }), v: 1500, vt: 'mes', val: 7 };
  window.EBG_PROP = { O: O, IMG: IMG, FR: FR, TIPO: TIPO, LIB: LIB, CAMPOS: CAMPOS, nova: nova, confere: confere, enxuga: enxuga, codifica: codifica, decodifica: decodifica, autoEnc: autoEnc, tem: tem, semana: semana, caminho: caminho, plano: plano, valor: valor, vence: vence, rs: rs, hm: hm, pl: pl, ymd: ymd, EXEMPLO: EXEMPLO };
})();
