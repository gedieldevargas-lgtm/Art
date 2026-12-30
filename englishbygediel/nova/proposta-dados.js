/* PROPOSTA PREMIUM · os dados (pedido de 28/12). Usado pela página do cliente (proposta.html) e pela tela em que o Gediel preenche (proposta-editor.js).
   Preço, frequência e etapas de cada objetivo vêm de ofertas.js. Aqui ficam os entregáveis, as contas da rotina e o link.
   Nome, necessidade ou valor de cliente NUNCA entram neste arquivo: o repositório é público. */
(function () {
  'use strict';
  var O = window.EBG_OFERTAS, IMG = { livro: 'm-escrita', trabalho: 'm-business', mapa: 'm-orientacao', palavra: 'm-vocabulario', mesa: 'm-conversa', fone: 'm-conversa-b1', degrau: 'm-phrasal', peca: 'm-gramatica-a2', base: 'm-gramatica-a1', som: 'm-sons', musica: 'm-musica', digital: 'm-diagnostico', tela: 'm-series' };
  /* frequência: texto, encontros por mês, e em que colunas da semana ele aparece (o dia de verdade é sempre a combinar) */
  var FR = { mes: ['1x por mês', 1, [1]], quinz: ['A cada 15 dias', 2, [1]], x1: ['1x por semana', 4, [1]], x2: ['2x por semana', 8, [0, 2]], x3: ['3x por semana', 12, [0, 2, 4]], x4: ['4x por semana', 16, [0, 1, 2, 4]], int: ['Todos os dias', 30, [0, 1, 2, 3, 4, 5, 6]], hora: ['Nos dias que você escolher', 4, [1]], livre: ['No ritmo de cada mês', 0, [1]] };
  var MES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], SEMANA = { 1: [0], 2: [0, 2], 3: [0, 2, 4], 4: [0, 1, 2, 4], 5: [0, 1, 2, 3, 4], 6: [0, 1, 2, 3, 4, 5], 7: [0, 1, 2, 3, 4, 5, 6] };
  var TIPO = { ind: ['Individual', 'Mentorias individuais'], casal: ['Casal', 'Mentorias só de vocês dois'], grupo: ['Grupo', 'Mentorias só do seu grupo'], pres: ['Presencial', 'Mentorias individuais'] };
  /* lives que entram na semana. cor e ícone são os da página; o dia é o da plataforma (telas de Lives). Interação e conversação são na quinta.
     CULTURE: 'mes' = 1x por mês (2ª terça), não soma na semana; 'sem' = toda terça, soma 1 hora. Só o Gediel decide isso */
  var CULTURE = 'mes', /* opc: o Gediel está ao vivo naquele horário e vai quem quiser (pedido dele, 28/12 21h41). Aparece na semana, mas não soma no tempo */ LIVE = { cul: { dia: 1, m: 60, mes: CULTURE === 'mes', opc: 1 }, viv: { dia: 3 }, dev: { dia: 5, m: 60, opc: 1 } };
  var pl = function (n, a, b) { return n + ' ' + (n === 1 ? a : b); }, hm = function (m) { var h = Math.floor(m / 60), r = m % 60; return h ? h + 'h' + (r ? String(r).padStart(2, '0') : '') : r + ' min'; };
  var rs = function (n) { n = +n || 0; return 'R$\u00a0' + n.toLocaleString('pt-BR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); };
  var cap = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); }, rep = function (n, k) { var l = []; while (k-- > 0) l.push(n); return l; }, soma = function (l) { return l.reduce(function (a, b) { return a + b; }, 0); }, junta = function (l) { return / e /.test(l.join('')) ? l.join(', ') : l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1]; };
  /* meses de verdade: p.mi é o mês em que o plano começa (AAAA-MM). Sem ele, vira "mês 1", "mês 2" */
  var mes = function (p, i) { if (!p.mi) return 'mês ' + (i + 1); var m = +p.mi.slice(5) - 1 + i; return MES[m % 12] + (p.me > 12 ? ' de ' + (+p.mi.slice(0, 4) + Math.floor(m / 12)) : ''); };
  var periodo = function (p, a, b) { return b - a === 1 ? mes(p, a) : p.mi ? mes(p, a).replace(mes(p, b - 1).slice(-8), '') + (b - a === 2 ? ' e ' : ' a ') + mes(p, b - 1) : 'meses ' + (a + 1) + (b - a === 2 ? ' e ' : ' a ') + b; };
  var quando = function (p, a, b) { return (p.mi ? b - a > 2 ? 'de ' : 'em ' : b - a === 1 ? 'no ' : 'nos ') + periodo(p, a, b); };
  /* meses seguidos com o mesmo número viram um trecho só */
  var trechos = function (l) { var t = []; l.forEach(function (n, i) { var u = t[t.length - 1]; if (u && u.n === n) u.b = i + 1; else t.push({ a: i, b: i + 1, n: n }); }); return t; };
  var ritmoDe = function (ms) { var n = ms[0], k; if (ms.some(function (x) { return x !== n; })) return 'livre'; for (k in FR) if (k !== 'int' && k !== 'hora' && k !== 'livre' && FR[k][1] === n) return k; return 'livre'; };
  var vezes = function (n) { return { 1: '1x por mês', 2: 'a cada 15 dias', 4: '1x por semana', 8: '2x por semana', 12: '3x por semana', 16: '4x por semana', 20: '5x por semana', 24: '6x por semana' }[n] || n + ' por mês'; };
  var igual = function (p) { return trechos(p.ms).length === 1; };
  var frase = function (p) { return junta(trechos(p.ms).map(function (x) { return x.n ? x.n + (x.b - x.a > 1 ? ' por mês ' : ' ') + quando(p, x.a, x.b) : 'pausa ' + quando(p, x.a, x.b); })); };
  var ritmo = function (p) { return p.f !== 'livre' ? FR[p.f][0] : igual(p) ? cap(vezes(p.ms[0])) : trechos(p.ms).length < 4 && frase(p).length < 61 ? cap(frase(p)) : FR.livre[0]; };
  /* entregáveis prontos. v = a cena que ele desenha na página. Tudo pode ser reescrito na tela de preenchimento */
  var LIB = {
    enc: function (p) { return { t: TIPO[p.t][1], d: 'Ao vivo com o Gediel, com correção na hora.', f: ritmo(p), q: pl(p.ec, 'mentoria', 'mentorias') + ' de ' + hm(p.du), c: p.t === 'pres' ? 'Presencial' : 'Sala de vídeo da plataforma', v: p.t === 'pres' ? 'foto' : 'sala', im: 'mesa' }; },
    diag: function () { return { t: 'Diagnóstico completo', d: 'Seu nível de hoje e o seu jeito de aprender.', f: 'Na primeira semana', q: '2 testes', c: 'Celular ou computador', v: 'nivel', im: 'digital' }; },
    plat: function (p) { return { t: 'Plataforma completa', d: 'Aulas, exercícios e jogos num lugar só.', f: 'Quando você quiser', q: pl(p.me, 'mês', 'meses') + ' de acesso', c: 'Celular ou computador', v: 'capas', im: 'tela' }; },
    pra: function (p) { return { t: 'Prática de todo dia', d: 'Um checklist curto, que cabe na sua rotina.', f: pl(p.dd, 'dia', 'dias') + ' por semana', q: hm(p.pd) + ' por dia', c: 'Checklist da plataforma', v: 'lista', im: 'mapa' }; },
    voz: function () { return { t: 'Treino de fala', d: 'Conversa por voz com IA, pra errar sem plateia.', f: 'Junto da prática do dia', q: 'Livre', c: 'Por voz, no celular', v: 'onda', im: 'som' }; },
    viv: function (p) { return { t: 'Interação em grupo', d: 'Jogos, quizzes e aulas ao vivo, com gente do seu nível.', f: 'Quinta', q: hm(p.vi), c: 'Ao vivo, na plataforma', v: 'grupo', im: 'mesa' }; },
    rel: function () { return { t: 'Relatório da sua evolução', d: 'O que melhorou e o próximo passo, gerado sempre depois de cada mentoria.', f: 'Depois de cada mentoria', q: 'Um por mentoria', c: 'Na plataforma', v: 'ficha', im: 'degrau' }; },
    duv: function () { return { t: 'Dúvidas com o Gediel', d: 'Travou no meio da semana? Pergunte e ele responde.', f: 'Quando precisar', q: 'Direto com ele', c: 'Na plataforma', v: 'papo', im: 'fone' }; },
    cul: function () { return { t: 'Culture English', d: 'Inglês com séries, filmes e música.', f: CULTURE === 'mes' ? 'Terça, 1x por mês' : 'Toda terça', q: '1h, opcional', c: 'Ao vivo, na plataforma', v: 'live', im: 'tela' }; },
    dev: function () { return { t: 'Devocional em inglês', d: 'Inglês com a Bíblia, música e oração.', f: 'Sábado de manhã', q: '1h, opcional', c: 'Ao vivo, na plataforma', v: 'live', im: 'livro' }; }
  };
  /* pacote que o cliente monta: no 1º mês escolhe por semana, nos outros por mês. Cada opção é [encontros no mês, valor do mês], sempre com o valor que o Gediel digitou. Sem valor, a opção não aparece */
  var MOA = [4, 8, 12], MOB = [1, 2, 4, 8, 12], MOT = { a: { 4: ['1x', 'por semana'], 8: ['2x', 'por semana'], 12: ['3x', 'por semana'] }, b: { 1: ['1', 'por mês'], 2: ['2', 'por mês'], 4: ['1x', 'por semana'], 8: ['2x', 'por semana'], 12: ['3x', 'por semana'] } };
  var tabMo = function (t) { var v = {}, f = O.TIPOS[t].f || {}, r = { a: {}, b: {} }, k; for (k in f) if (f[k][2] && f[k][1]) v[f[k][2]] = f[k][1]; MOA.forEach(function (n) { if (v[n]) r.a[n] = v[n]; }); MOB.forEach(function (n) { if (v[n]) r.b[n] = v[n]; }); return r; };
  /* formato que o cliente pode trocar (29/12): online ou presencial, cada um com os seus valores. mo é o do formato recomendado (p.t) e m2 o do outro */
  var PAR = { ind: 'pres', pres: 'ind' }, FORM = { ind: 'Online', pres: 'Presencial' };
  var faixa = function (p) { var f = p.me - 1, l = [], so = function (k) { return k.map(function (x) { return x[1]; }); }; [p.mo, p.m2].forEach(function (m) { if (!m) return; var b = f ? so(m.b) : [0], a = m.a.length ? so(m.a) : b; l.push(Math.min.apply(null, a) + f * Math.min.apply(null, b), Math.max.apply(null, a) + f * Math.max.apply(null, b)); }); return [Math.min.apply(null, l), Math.max.apply(null, l)]; };
  var PADRAO = ['enc', 'diag', 'plat', 'pra', 'voz', 'viv', 'rel', 'cul', 'dev', 'duv'], CAMPOS = ['t', 'd', 'f', 'q', 'c'];
  var ymd = function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  /* do dia 21 em diante, o plano começa no mês que vem */
  var proximo = function () { var d = new Date(); return ymd(new Date(d.getFullYear(), d.getMonth() + (d.getDate() > 20 ? 1 : 0), 1)).slice(0, 7); };
  function nova() { return { t: 'ind', f: 'x1', me: 6, mi: proximo(), ms: rep(4, 6), vs: [], ec: 0, du: 60, pd: 15, dd: 7, vi: 60, o: 'conversa', n: '', g: '', ni: '', ne: [], en: PADRAO.map(function (k) { return { k: k }; }), fa: null, v: 0, vt: 'mes', pa: 0, pg: '', op: [], dt: ymd(new Date()), val: 7 }; }

  /* só passa o que a página sabe mostrar, no tamanho certo: link mexido vira nada */
  function confere(x) {
    if (!x || typeof x !== 'object' || Array.isArray(x)) return null; var b = nova(), s = function (v, n) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().slice(0, n); }, i = function (v, a, z, d) { v = Math.round(+v); return v >= a && v <= z ? v : d; }, l = function (v, n) { return (Array.isArray(v) ? v : []).slice(0, n); }, um = function (o, v, d) { return typeof v === 'string' && Object.prototype.hasOwnProperty.call(o, v) ? v : d; }, din = function (v) { v = Math.round(+v * 100) / 100; return v > 0 && v <= 1e6 ? v : 0; };
    var p = { t: um(TIPO, x.t, 'ind'), f: um(FR, x.f, 'x1'), me: i(x.me, 1, 24, 6), du: i(x.du, 15, 240, 60), pd: i(x.pd, 5, 180, 15), dd: i(x.dd, 1, 7, 7), vi: i(x.vi, 15, 180, 60), o: um(O.OBJ, x.o, 'conversa'), n: s(x.n, 40), g: s(x.g, 120), lo: s(x.lo, 60), /* sm = focos gerais, sem dizer o mês de cada um */ sm: x.sm ? 1 : 0, ni: /^[ABC][12]$/.test(x.ni) ? x.ni : '', v: din(x.v), mi: /^20\d\d-(0[1-9]|1[0-2])$/.test(x.mi) ? x.mi : '', vt: x.vt === 'total' || x.vt === 'meses' ? x.vt : 'mes', /* parcelas do valor total: 6 quando ele não mexe, 1 = só à vista */ pa: i(x.pa || 6, 1, 24, 6), pg: s(x.pg, 90), dt: /^\d{4}-\d\d-\d\d$/.test(x.dt) ? x.dt : b.dt, val: i(x.val, 1, 90, 7), ex: x.ex ? 1 : 0 };
    /* quantas aulas em cada mês. Link antigo não tem ms: sai da frequência */
    var ms = l(x.ms, 24).map(function (n) { return i(n, 0, 60, 0); });
    if (soma(ms)) { p.me = ms.length; if (p.f !== 'hora' && !(p.f === 'int' && ms.length === 1 && ms[0] === 30)) p.f = ritmoDe(ms); } else { if (p.f === 'livre') p.f = 'x1'; if (p.f === 'int') p.me = 1; var tt = i(x.ec, 1, 400, 0) || (p.f === 'int' ? 30 : FR[p.f][1] * p.me); ms = rep(0, p.me).map(function (z, k) { return Math.floor((k + 1) * tt / p.me) - Math.floor(k * tt / p.me); }); if (p.f !== 'hora' && p.f !== 'int') p.f = ritmoDe(ms); }
    /* prints de aluno: só o código da foto, que mora no banco dele. Endereço de foto de aluno nunca entra no repositório, que é público */
    p.fo = l(x.fo, 4).filter(function (y) { return /^[0-9a-f]{20}$/.test(y); });
    /* foto do cliente, opcional: arquivo cli-<código>.webp na mesma pasta. O prefixo não deixa ela entrar sozinha na proposta de outra pessoa */
    p.ft = /^[0-9a-f]{20}$/.test(x.ft) ? x.ft : '';
    /* so = só o começo, vendido sozinho ao lado do plano inteiro (30/12): n mentorias em s semanas, valor v em pa vezes. Se a pessoa fechar o plano depois, o valor vira entrada */
    p.so = null; if (x.so && typeof x.so === 'object' && din(x.so.v)) p.so = { n: i(x.so.n, 1, 60, 1), s: i(x.so.s, 1, 8, 1), v: din(x.so.v), pa: i(x.so.pa, 1, 24, 1) };
    p.mo = p.m2 = null; if (x.mo && typeof x.mo === 'object') {
      var opc = function (o, l) { return l.map(function (n) { return [n, din(o && o[n])]; }).filter(function (y) { return y[1]; }); }, a = opc(x.mo.a, MOA), z = opc(x.mo.b, MOB), acha = function (l, n) { return l.filter(function (y) { return y[0] === n; })[0] || l[0]; };
      /* sem valor próprio no 1º mês, a mesma escolha vale o plano todo */ if (p.me < 2 ? a.length : z.length) { var c2 = p.me > 1 ? acha(z, ms[1]) : [0, 0], c1 = a.length ? acha(a, ms[0]) : c2; p.mo = { a: a, b: p.me > 1 ? z : [] }; ms = [c1[0]].concat(rep(c2[0], p.me - 1)); p.f = ritmoDe(ms); p.vt = 'meses'; if (PAR[p.t] && x.m2 && typeof x.m2 === 'object') { var a2 = opc(x.m2.a, MOA), z2 = p.me > 1 ? opc(x.m2.b, MOB) : []; if (p.me < 2 ? a2.length : z2.length) p.m2 = { a: a2, b: z2 }; } x = Object.assign({}, x, { vs: [c1[1]].concat(rep(c2[1], p.me - 1)), op: [] }); }
    }
    p.ms = ms; p.ec = soma(ms); p.vs = p.vt === 'meses' ? ms.map(function (z, k) { return din((x.vs || [])[k]); }) : []; if (p.vt === 'meses') p.v = Math.round(soma(p.vs) * 100) / 100;
    p.ne = l(x.ne, 5).map(function (y) { return Array.isArray(y) ? [s(y[0], 90), s(y[1], 110)] : ['', '']; }).filter(function (y) { return y[0]; });
    p.en = l(x.en === undefined ? b.en : x.en, 12).map(function (y) { if (!y || typeof y !== 'object') return null; var k = um(LIB, y.k, ''), d = k ? LIB[k](p) : { t: '', d: '', f: '', q: '', c: '', v: 'foto', im: 'livro' }; CAMPOS.forEach(function (c) { if (y[c] !== undefined) d[c] = s(y[c], c === 'd' ? 130 : 60); }); if (y.im) d.im = um(IMG, y.im, d.im); d.k = k; return d.t ? d : null; }).filter(Boolean);
    var pr = O.OBJ[p.o].e; p.fa = l(Array.isArray(x.fa) && x.fa.length ? x.fa : pr, 6).map(function (y) { return Array.isArray(y) ? [s(y[0], 60), s(y[1], 110)] : ['', '']; }).filter(function (y) { return y[0]; }); if (!p.fa.length) p.fa = pr;
    p.op = l(x.op, 2).map(function (y) { y = y || {}; return { n: s(y.n, 50), d: s(y.d, 130), v: din(y.v), vt: y.vt === 'total' ? 'total' : 'mes', me: p.me }; }).filter(function (y) { return y.n && y.v; });
    return p;
  }
  /* pro link ficar curto, sai tudo que é igual ao padrão */
  function enxuga(x) {
    var b = nova(), r = {}; Object.keys(x).forEach(function (k) { if (/^(t|f|ft|lo|sm|so|ms|mo|m2|fo|vs|du|pd|dd|vi|o|n|g|ni|ne|en|fa|v|vt|pa|pg|op|val|ex)$/.test(k) && x[k] != null && x[k] !== '' && JSON.stringify(x[k]) !== JSON.stringify(b[k])) r[k] = x[k]; });
    ['ne', 'fa', 'op'].forEach(function (k) { if (r[k] && !r[k].length) delete r[k]; }); if (r.vt === 'meses') delete r.v; else delete r.vs; if (r.f !== 'int' && r.f !== 'hora') delete r.f; r.ms = x.ms || confere(x).ms; if (x.mo && confere(x).mo) { delete r.v; delete r.vs; delete r.vt; delete r.f; } if (!confere(x).m2) delete r.m2; if (x.mi) r.mi = x.mi; r.dt = x.dt || b.dt; return r;
  }
  function codifica(x) { return btoa(unescape(encodeURIComponent(JSON.stringify(enxuga(x))))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function decodifica(s) { try { return JSON.parse(decodeURIComponent(escape(atob(String(s).replace(/-/g, '+').replace(/_/g, '/'))))); } catch (e) { return null; } }

  /* contas que a página e a tela de preenchimento mostram iguais */
  var tem = function (p, k) { return p.en.some(function (e) { return e.k === k; }); };
  /* a semana, do mínimo pro máximo: prática do dia, lives e, por fim, os encontros com o Gediel (de 1 a 4 por semana, pra pessoa ver quanto tempo daria).
     n = encontros por semana no mês mais cheio do plano. Live mensal aparece, mas não soma */
  function semana(p) {
    var d = [0, 1, 2, 3, 4, 5, 6].map(function () { return {}; }), l = [], t = 0, enc = tem(p, 'enc'), n = p.f === 'int' ? 7 : p.f === 'hora' ? 1 : Math.max(1, Math.min(7, Math.ceil(Math.max.apply(null, p.ms) / 4)));
    if (tem(p, 'pra')) { for (var i = 0; i < p.dd; i++) d[i].pra = p.pd; t += p.pd * p.dd; l.push({ k: 'pra', t: 'Prática do dia', s: hm(p.pd) + ' por dia, ' + (p.dd === 7 ? 'todo dia' : pl(p.dd, 'dia', 'dias') + ' por semana'), tot: t }); }
    ['cul', 'viv', 'dev'].forEach(function (k) { if (!tem(p, k)) return; var v = LIVE[k], m = v.m || p.vi, e = p.en.filter(function (x) { return x.k === k; })[0]; d[v.dia][k] = m; if (!v.mes && !v.opc) t += m; l.push({ k: k, t: e.t, d: e.d, s: (v.opc ? ['Opcional: ao vivo na segunda', 'Opcional: ao vivo na terça', 'Opcional: ao vivo na quarta', 'Opcional: ao vivo na quinta', 'Opcional: ao vivo na sexta', 'Opcional: ao vivo no sábado de manhã', 'Opcional: ao vivo no domingo'] : ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado de manhã', 'Domingo'])[v.dia] + ', ' + hm(m) + (v.mes ? ', 1x por mês' : ''), mes: v.mes, tot: t }); });
    if (enc) l.push({ k: 'enc', t: TIPO[p.t][1], n: n, op: n > 4 ? [n] : [1, 2, 3, 4], tot: t + n * p.du });
    var mx = 60; d.forEach(function (x) { var z = enc ? p.du : 0; for (var k in x) z += x[k]; mx = Math.max(mx, z); }); /* quando é que a semana fica assim: ritmo que muda ao longo do plano diz o mês mais cheio */
    var top = Math.max.apply(null, p.ms), ms = p.ms.map(function (x, k) { return x === top ? k : -1; }).filter(function (k) { return k >= 0; }), a = ms[0], b = ms[ms.length - 1];
    return { d: d, l: l, mx: mx, base: t, n: n, q: top < 4 ? 'na semana de mentoria' : igual(p) || p.f === 'hora' ? 'por semana' : 'por semana ' + (b - a === ms.length - 1 ? quando(p, a, b + 1) : 'nos meses mais cheios') };
  }
  /* o plano inteiro: encontros em cada mês (ou por semana, em plano curto de ritmo igual) e que etapa cobre cada coluna */
  function caminho(p) {
    var sem = p.me < 2 || (p.me < 3 && igual(p)), u = sem ? p.me * 4 : p.me, c = [], i; for (i = 0; i < u; i++) c.push(sem ? Math.floor((i + 1) * p.ec / u) - Math.floor(i * p.ec / u) : p.ms[i]);
    var fa = p.fa.slice(0, Math.min(p.fa.length, u)), n = fa.length;
    return { c: c, lb: c.map(function (z, k) { return sem ? 'Semana ' + (k + 1) : p.mi ? cap(mes(p, k)) : 'Mês ' + (k + 1); }), sem: sem, fa: fa.map(function (f, k) { var a = Math.floor(k * u / n), b = Math.floor((k + 1) * u / n), z = 0; for (i = 0; i < b; i++) z += c[i]; return { a: a, b: b, t: f[0], d: f[1], q: cap(sem ? (b - a === 1 ? 'semana ' + b : 'semanas ' + (a + 1) + ' a ' + b) : periodo(p, a, b)), z: z }; }) };
  }
  var plano = function (p) { var d = p.f === 'int' ? '30 dias' : pl(p.me, 'mês', 'meses'); return TIPO[p.t][0] + ', ' + (p.f === 'hora' ? pl(p.ec, 'mentoria', 'mentorias') + ', ' + d : igual(p) ? ritmo(p).toLowerCase() + ', ' + d : p.ec + ' mentorias em ' + d + (trechos(p.ms).length < 4 ? ': ' + frase(p) : '')); };
  /* o valor é sempre o que o Gediel digitou. vt: por mês, no total, ou um valor em cada mês (aí o total é a soma) */
  /* parcela sem juros, arredondada pra baixo no centavo: a soma nunca passa do total */
  function parc(x, t) { return x.vt !== 'mes' && x.pa > 1 && t > 0 ? { n: x.pa + 'x de', v: rs(Math.floor(Math.round(t * 100) / x.pa) / 100), av: 'ou ' + rs(t) + ' à vista' } : null; }
  function valor(x, me, p) {
    if (x.vt === 'meses') { var s = Math.round(soma(x.vs) * 100) / 100, f = trechos(x.vs).filter(function (y) { return y.n; }); return { g: rs(s), ao: 'no total', l: '', t: s, pc: parc(x, s), fx: f.map(function (y) { return [cap(periodo(p || x, y.a, y.b)), rs(y.n) + (y.b - y.a > 1 ? ' por mês' : '')]; }), z: junta(f.map(function (y) { return rs(y.n) + (y.b - y.a > 1 ? ' por mês ' : ' ') + quando(p || x, y.a, y.b); })) }; }
    var t = x.vt === 'mes' ? x.v * me : x.v; return { g: rs(x.v), ao: x.vt === 'mes' ? 'por mês' : 'no total', l: x.vt === 'mes' ? (me > 1 ? me + ' meses, ' + rs(t) + ' no total' : '') : '', t: t, pc: parc(x, t) };
  }
  /* o valor em texto corrido, pro WhatsApp */
  function zv(z) { return (z.pc ? z.pc.n + ' ' + z.pc.v + ', ' + z.pc.av : z.g + ' ' + z.ao).replace(/\u00a0/g, ' '); }
  function vence(p) { var a = p.dt.split('-'), d = new Date(+a[0], a[1] - 1, +a[2], 23, 59, 59); d.setDate(d.getDate() + p.val); return d; }
  /* cliente inventado, só pra ver a página montada */
  var EXEMPLO = { ex: 1, n: 'Helena', g: 'Conduzir reuniões em inglês.', t: 'ind', ms: [12, 2, 2, 2, 2, 2], mi: proximo(), ni: 'B1', o: 'trabalho', fa: [['Se apresentar sem travar', 'Dizer quem você é e o que o seu time faz'], ['Conduzir uma reunião', 'Abrir, passar a palavra e fechar'], ['Discordar e negociar', 'Dar a sua opinião com segurança'], ['Apresentar resultados', 'A sua apresentação, ensaiada e corrigida']], en: PADRAO.map(function (k) { return { k: k }; }), mo: tabMo('ind'), val: 7 };
  window.EBG_PROP = { zv: zv, MOA: MOA, MOB: MOB, MOT: MOT, PAR: PAR, FORM: FORM, tabMo: tabMo, faixa: faixa, quando: quando, SEMANA: SEMANA, LIVE: LIVE, frase: frase, O: O, IMG: IMG, FR: FR, TIPO: TIPO, LIB: LIB, CAMPOS: CAMPOS, nova: nova, confere: confere, enxuga: enxuga, codifica: codifica, decodifica: decodifica, MES: MES, mes: mes, cap: cap, rep: rep, soma: soma, igual: igual, trechos: trechos, ritmoDe: ritmoDe, tem: tem, semana: semana, caminho: caminho, plano: plano, valor: valor, vence: vence, rs: rs, hm: hm, pl: pl, ymd: ymd, EXEMPLO: EXEMPLO };
})();
