/* ÁREA NOVA · leitor do livro completo. Nada é copiado pra cá: o livro se monta na hora, com os módulos e as aulas do banco e o material de cada aula (livro/aulas/, o Get By).
   Aula nova, ordem trocada, título mudado ou material editado aparecem na próxima vez que ele abrir. A aula sem material fica fora do livro e aparece na lista "Ainda sem material".
   Os exercícios são os do Get By e os mesmos que o e-book da aula (livro/ebook.html) monta pro papel, com a mesma conta, sem repetir os que são iguais. */
(function () {
  'use strict';
  var W = window, D = document, ic = W.NV.ic, L = null, em = null, cheia = {}, abaMod = null;
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var limpa = W.NV.limpa, chave = function (t) { return String(t || '').toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim(); };
  var LS = { g: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, s: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  /* ───────── o que existe agora ───────── */
  function texto(u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { return r.ok && !/text\/html/.test(r.headers.get('content-type') || '') ? r.text() : null; }).catch(function () { return null; }); }
  function script(src, tem) { return tem() ? Promise.resolve() : new Promise(function (ok) { var s = D.createElement('script'); s.src = src; s.onload = s.onerror = ok; D.head.appendChild(s); }); }
  async function indice() {
    var fe = W.EBG_MAT ? await EBG_MAT.lista(1) : null;   // { id da aula: { b: material } }: só existe quem tem material. null = cópia de teste sem a função
    var r = await Promise.all([_sb.from('mi_modules').select('id,name,ord').order('ord'), _sb.from('mi_lessons').select('id,module_id,title,description,ord,cover_url').order('ord'), fe ? '[]' : texto('livro/aulas/_lista.json'),
      script('livro/dicas.js', function () { return W.LIVRO_DICAS; }), script('livro/imagens.js', function () { return W.LIVRO_IMAGENS; })]);
    if (r[0].error || r[1].error || !r[2]) throw new Error('indice');
    var li = JSON.parse(r[2]), les = r[1].data || [], falta = [];
    /* material novo que ainda não entrou na lista: procura o arquivo pelo nome antes de dizer que falta */
    await Promise.all(les.map(function (l) { if (fe) { l.tem = !!fe[l.id]; l.livro = l.tem ? fe[l.id].b : null; return null; } l.livro = livroDaAula(l); l.tem = li.indexOf(l.livro) >= 0; return l.tem || !l.livro ? null : texto('livro/aulas/' + encodeURIComponent(l.livro) + '.js').then(function (t) { l.tem = !!t && t.indexOf('LIVRO_AULAS') >= 0; }); }));
    var mods = (r[0].data || []).map(function (m, i) {
      var t = les.filter(function (l) { return l.module_id === m.id; }); t.forEach(function (l, k) { l.n = k + 1; l.mod = m; });   // número da aula: o mesmo da tela da aula
      falta.push({ m: m, l: t.filter(function (l) { return !l.tem; }) }); return { m: m, foto: W.NV.fotoMod(m, i), l: t.filter(function (l) { return l.tem; }) };
    }).filter(function (x) { return x.l.length; });
    mods.forEach(function (x, i) { x.n = i + 1; });
    return { mods: mods, falta: falta.filter(function (x) { return x.l.length; }), aulas: mods.reduce(function (a, x) { return a.concat(x.l); }, []) };
  }
  /* cópia limpa do material, sem o que a tela da aula encurta na hora de mostrar */
  function material(l) {
    var id = l.livro; if (cheia[id]) return cheia[id];
    return cheia[id] = (W.EBG_MAT ? EBG_MAT.texto('aulas', id) : texto('livro/aulas/' + encodeURIComponent(id) + '.js')).then(function (t) {
      if (!t) throw new Error(id); var w = {}; Function('window', t)(w); var a = (w.LIVRO_AULAS || {})[id]; if (!a) throw new Error(id);
      return new Promise(function (ok) { W.EBG_OUVIR ? EBG_OUVIR.junta(id, a, ok) : ok(a); }).then(conversa);
    }).catch(function (e) { delete cheia[id]; throw e; });
  }
  /* Listening com conversa nossa: quem fala no resumo e no mapa é quem está na gravação, como no e-book dela (scripts/ebooks-listening.mjs) */
  function conversa(a) {
    var o = (a.midiaPrincipal || {})._ov, n = o && o.n; if (!n || !n.F || !n.M) return a; var q = n.F + ' e ' + n.M;
    a.ebook.mapa.ramos.forEach(function (r) { if (r.t === 'Ouça') r.itens = ['1ª vez: só ouvindo', '2ª: lendo junto']; if (r.t === 'Quem fala') r.itens = [q]; });
    a.ebook.resumo = a.ebook.resumo.map(function (x) { return /quem fala, os sotaques/.test(x) ? 'Entender a conversa entre ' + q + '.' : x; }); return a;
  }
  function capa(l) { var c = W.lessonCover ? W.lessonCover(l) : null; return c ? c.replace(/(nova\/img\/aulas\/[a-z0-9-]*\d)\.webp$/, '$1-l.webp') : ''; }
  function figura(en) {   // só a figura certa da palavra (a genérica do módulo fica de fora)
    var M = W.LIVRO_IMAGENS || {}, s = M[chave(en)] || M[chave(String(en).split(' / ')[0])], m = /img\/om\/([0-9A-Fa-f-]+)\.svg$/.exec(s || ''); if (!s) return '';
    try { return m ? m[1].split('-').map(function (h) { return String.fromCodePoint(parseInt(h, 16)); }).join('') : ''; } catch (e) { return ''; }
  }

  /* ───────── exercícios de papel: mesma conta do livro/ebook.html ───────── */
  function sem(s) { var x = s, o = []; for (var i = 0; i < 12; i++) { x = (x * 9301 + 49297) % 233280; o.push(x / 233280); } return o; }
  function mix(arr, k) { var a = arr.slice(), r = sem(k || 7); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r[i % 12] * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var LN = '<i class="ln"></i>', VAO = '<u class="vao"></u>', som = function (t) { return '<button type="button" class="lvr-s" data-fala="' + E(t) + '" aria-label="Ouvir">' + ic('som') + '</button>'; };
  function exercicios(a) {
    var X = [], G = [], ab = 'abcdefghijklmnopqrstuvwxyz', por = function (id) { return a.exercicios.filter(function (e) { return e.id === id; })[0]; };
    function poe(t, corpo, resp, cl) { X.push('<section class="ex' + (cl ? ' ' + cl : '') + '"><h4><b>' + (X.length + 1) + '</b>' + E(t) + '</h4>' + corpo + '</section>'); if (resp) G.push([X.length, t, resp]); }
    var item = function (n, h) { return '<div class="it"><b>' + n + '</b><div>' + h + '</div></div>'; };
    var vocabs = a.revisar.filter(function (b) { return b.tipo === 'vocab'; }), todos = []; vocabs.forEach(function (b) { b.itens.forEach(function (it) { if (it[1]) todos.push(it); }); });
    var FR = (vocabs[1] || { itens: [] }).itens; if (!FR.length) FR = todos.filter(function (it) { return it[0].split(' ').length >= 3; });
    var simples = todos.filter(function (it) { return it[0].split(' ').length <= 3 && !/[→\/]/.test(it[0]); });
    /* ligue */
    var pr = a.exercicios.filter(function (e) { return e.tipo === 'pares'; })[0], P = pr ? pr.itens.map(function (x) { return [x.en, x.pt]; }) : (simples.length >= 5 ? simples : todos).slice(0, 8);
    if (P.length >= 4) { var d = P.map(function (_, i) { return (i + 3) % P.length; }); poe('Ligue o inglês ao português', '<div class="lig">' + P.map(function (p, i) { return '<span><b>' + (i + 1) + '</b>' + E(p[0].split(' / ')[0]) + '</span><span><i>(&emsp;)</i>' + E(P[d[i]][1]) + '</span>'; }).join('') + '</div>', P.map(function (p, i) { return (i + 1) + ' ' + p[0].split(' / ')[0] + ' = ' + p[1]; })); }
    /* complete */
    var comp = [], banco = [];
    FR.forEach(function (f) {
      if (comp.length >= 6) return; var ws = f[0].split(' '), alvo = null;
      simples.forEach(function (v) { var k = v[0].toLowerCase().split(' / ')[0]; if (!alvo && k.split(' ').length === 1 && ws.some(function (w) { return w.toLowerCase().replace(/[^a-z']/g, '') === k; })) alvo = k; });
      if (!alvo) alvo = ws.slice().sort(function (x, y) { return y.replace(/[^a-z]/gi, '').length - x.replace(/[^a-z]/gi, '').length; })[0].replace(/[^A-Za-z']/g, '');
      if (!alvo) return; comp.push([f[0].replace(new RegExp('\\b' + alvo + '\\b', 'i'), '_____'), alvo, f[1]]); banco.push(alvo);
    });
    if (comp.length >= 3) poe('Complete com as palavras do quadro', '<p class="bco">' + mix(banco, 3).map(E).join(' · ') + '</p>' + comp.map(function (c, i) { return item(ab[i], E(c[0]).replace('_____', VAO) + '<small>' + E(c[2]) + '</small>'); }).join(''), comp.map(function (c) { return c[1]; }));
    /* os quizzes do Get By, inteiros */
    a.exercicios.forEach(function (e) {
      if (e.tipo !== 'escolha') return; var l = e.itens.filter(function (x) { return x.p || x.emoji; }); if (!l.length) return;
      poe(limpa(e.titulo), l.map(function (x, i) { return item(i + 1, (x.emoji ? x.emoji + ' ' : '') + E(x.p) + '<div class="ops">' + x.ops.map(function (o, j) { return '<span><b>' + ab[j] + '</b>' + E(o) + '</span>'; }).join('') + '</div>'); }).join(''), l.map(function (x) { return ab[x.c] + ') ' + x.ops[x.c]; }));
    });
    a.exercicios.forEach(function (e) {
      if (e.tipo === 'ditado') poe('Ouça e escreva', e.itens.map(function (x, i) { return item(ab[i], '<span class="ou">' + som(x.resp[0]) + LN + '</span>'); }).join(''), e.itens.map(function (x) { return x.resp[0]; }));
      if (e.tipo === 'montar') { var q = e.itens.filter(function (x) { return x.ouvir !== x.resp; }); if (q.length) poe('Ouça e responda', q.map(function (x, i) { return item(ab[i], '<span class="ou">' + som(x.ouvir) + '<span>' + E(x.ouvir) + '</span></span><em>' + mix(x.resp.split(' '), i + 2).map(E).join(' / ') + '</em>' + LN); }).join(''), q.map(function (x) { return x.resp; })); }
    });
    var org = FR.slice(2).concat(FR.slice(0, 2)).filter(function (f) { var n = f[0].split(' ').length; return n >= 3 && n <= 9; }).slice(0, 5);
    if (org.length) poe('Coloque as palavras na ordem', org.map(function (f, i) { var w = f[0].replace(/[.!?]$/, '').split(' '), m = mix(w, i + 2); if (m.join(' ') === w.join(' ')) m.push(m.shift()); return item(ab[i], '<em>' + m.map(E).join(' / ') + '</em>' + LN); }).join(''), org.map(function (f) { return f[0]; }));
    if (FR.length) poe('Escreva em inglês', FR.slice(0, 5).map(function (f, i) { return item(ab[i], E(f[1]) + LN); }).join(''), FR.slice(0, 5).map(function (f) { return f[0]; }));
    if (FR.length) { var pt = FR.slice(-4); poe('O que significa?', pt.map(function (f, i) { return item(ab[i], E(f[0]) + LN); }).join(''), pt.map(function (f) { return f[1]; })); }
    a.ebook.imprimir.forEach(function (it) {
      var e = it.ref && por(it.ref);
      if (it.tipo === 'lacunas') poe(it.titulo, it.linhas.map(function (l) { return item(E(l[0]), E(l[1]).replace(/___/g, VAO)); }).join(''), it.linhas.map(function (l) { return l[2].join(', '); }), 'fa');
      else if (it.tipo === 'conversa' && it.ref !== 'traduzir' && e) poe(it.titulo, e.linhas.map(function (l) { return item(E(l.quem), E(l.pt) + LN); }).join(''), e.linhas.map(function (l) { return l.resp[0]; }), 'fa');
    });
    /* caça-palavras */
    var cw = simples.map(function (v) { return v[0].split(' / ')[0].toUpperCase().replace(/[^A-Z]/g, ''); }).filter(function (w) { return w.length >= 3 && w.length <= 10; }); cw = cw.filter(function (w, i) { return cw.indexOf(w) === i; }).slice(0, 7);
    if (cw.length >= 4) {
      var S = 11, T = [], r = sem(cw.length * 13 + 5), ri = 0, R = function () { ri++; r = ri % 12 ? r : sem(ri * 7 + 3); return r[ri % 12]; }, postas = [], x, y; for (y = 0; y < S; y++) { T.push([]); for (x = 0; x < S; x++) T[y].push(''); }
      cw.forEach(function (w, wi) { for (var t = 0; t < 60; t++) { var h = wi % 2 ? [0, 1] : [1, 0], x0 = Math.floor(R() * (S - (h[0] ? w.length : 0))), y0 = Math.floor(R() * (S - (h[1] ? w.length : 0))), ok = true, k; for (k = 0; k < w.length; k++) { var c = T[y0 + h[1] * k][x0 + h[0] * k]; if (c && c !== w[k]) { ok = false; break; } } if (ok) { for (k = 0; k < w.length; k++) T[y0 + h[1] * k][x0 + h[0] * k] = w[k]; postas.push([w, x0, y0, h]); break; } } });
      var AB = 'ABCDEFGHIJKLMNOPRSTUVWY'; for (y = 0; y < S; y++) for (x = 0; x < S; x++) if (!T[y][x]) T[y][x] = AB[Math.floor(R() * AB.length)];
      poe('Caça-palavras', '<p class="bco">' + postas.map(function (p) { return p[0]; }).join(' · ') + '</p><table class="caca">' + T.map(function (l) { return '<tr>' + l.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>', postas.map(function (p) { return p[0] + ': linha ' + (p[2] + 1) + ', coluna ' + (p[1] + 1) + (p[3][0] ? ', na horizontal' : ', na vertical'); }));
    }
    var ms = a.missao || {}, n = Math.min(ms.frases || 0, 15);
    if (ms.tarefa || ms.falar || n) poe('Missão da aula', (ms.tarefa ? '<p>' + E(ms.tarefa.replace(/^Pratique:\s*/, '')) + '</p>' : '') + (ms.falar ? '<p class="ou">' + som(ms.falar) + '<span>Fale 2 vezes: <strong>' + E(ms.falar) + '</strong></span></p>' : '') + (n ? '<p>Escreva ' + n + ' frases com o que aprendeu.</p>' + new Array(n + 1).join(LN) : ''), null, 'mi');
    return { x: X.join(''), g: G };
  }

  /* ───────── uma aula ───────── */
  var CORES = ['#2f6bff', '#0f8f8a', '#c2571a', '#7a4fd0', '#12853f', '#b0336b'];
  function aula(l, a) {
    var x = exercicios(a), e = a.ebook, av = (W.LIVRO_DICAS || {})[a.id], mp = a.midiaPrincipal || {}, ov = mp._ov, c = capa(l), sub = a.subtitulo || '', h = '';
    h += '<header class="lvr-h">' + (c ? '<img src="' + E(c) + '" alt="">' : '') + '<div><small>' + E(l.mod.name) + ' · Aula ' + l.n + '</small><h2>' + E(limpa(l.title)) + '</h2>' + (sub ? '<p>' + E(sub) + '</p>' : '') + '<button type="button" class="au-b vai" data-lvr="aula">' + ic('play') + '<span>Abrir a aula</span></button></div></header>';
    h += '<section class="bl"><h3>O que você aprende</h3><ul class="res">' + e.resumo.map(function (r) { return '<li>' + E(r) + '</li>'; }).join('') + '</ul></section>';
    h += '<section class="bl"><h3>Mapa mental</h3><div class="mapa"><b class="ce">' + E(e.mapa.centro) + '</b><div class="ra">' + e.mapa.ramos.map(function (r, i) { return '<div style="--c:' + CORES[i % 6] + '"><b>' + E(r.t) + '</b>' + r.itens.filter(Boolean).map(function (t) { return '<span>' + E(t) + '</span>'; }).join('') + '</div>'; }).join('') + '</div></div></section>';
    if (av) h += '<p class="di at"><b>Atenção</b>' + E(av) + '</p>';
    a.revisar.forEach(function (b) {
      if (b.tipo === 'vocab') h += '<section class="bl"><h3>' + E(b.titulo) + '</h3><div class="voc' + (b.itens.some(function (t) { return t[0].length > 24; }) ? ' lg' : '') + '">' + b.itens.map(function (t) { var f = t[2] || figura(t[0]); return '<div class="v"><span class="em" aria-hidden="true">' + f + '</span><div><b lang="en">' + E(t[0]) + '</b><small>' + E(t[1]) + '</small></div>' + som(t[0].split(' / ')[0]) + '</div>'; }).join('') + '</div></section>';
      else if (b.tipo === 'dialogo') h += '<section class="bl"><h3>' + E(b.titulo) + '</h3>' + falas(b.falas) + '</section>';
      else if (b.tipo === 'dica') h += '<p class="di"><b>Dica</b>' + E(b.texto) + '</p>';
    });
    if (e.escala) h += '<section class="bl"><h3>' + E(e.escala.titulo) + '</h3><div class="esc">' + e.escala.itens.map(function (t) { return '<span style="--p:' + t[1] + '">' + E(t[0]) + '</span>'; }).join('') + '</div></section>';
    if (e.dia) h += '<section class="bl"><h3>' + E(e.dia.titulo) + '</h3><div class="voc">' + e.dia.itens.map(function (t) { return '<div class="v"><span class="em">' + t[4] + '</span><div><b lang="en">' + E(t[0]) + '</b><small>' + E(t[1]) + ' · ' + t[2] + 'h às ' + t[3] + 'h</small></div>' + som(t[0]) + '</div>'; }).join('') + '</div>' + (e.dia.nota ? '<p>' + E(e.dia.nota) + '</p>' : '') + '</section>';
    if (ov) h += '<section class="bl"><h3>A conversa</h3><audio controls preload="none" src="' + E(ov.mp3) + '"></audio>' + falas(ov.f.map(function (f) { return [(ov.n || {})[f[0]] || '', f[1], f[2]]; })) + '</section>';
    else if (mp.link || mp.youtube) h += '<section class="bl"><h3>' + (mp.youtube ? 'O vídeo da lição' : 'A conversa') + '</h3><p class="lk">' + (mp.youtube ? '<a href="https://www.youtube.com/watch?v=' + E(mp.youtube.split('/embed/')[1].split('?')[0]) + '" target="_blank" rel="noopener">Assistir no YouTube</a>' : '') + (mp.link ? '<a href="' + E(mp.link) + '" target="_blank" rel="noopener">Transcrição</a>' : '') + '<small>' + E(mp.credito || '') + '</small></p></section>';
    h += '<section class="exs"><h3>Exercícios</h3><div class="xs">' + x.x + '</div></section><details class="gab"><summary>' + ic('check') + 'Gabarito</summary><div>' + x.g.map(function (g) { return '<section><b>' + g[0] + '. ' + E(g[1]) + '</b><ol>' + g[2].map(function (r) { return '<li>' + E(r) + '</li>'; }).join('') + '</ol></section>'; }).join('') + '</div></details>';
    return '<article class="lvr-a nv-cru" id="lvr-' + E(l.id) + '">' + h + '</article>';
  }
  function falas(f) { var q = []; return '<div class="fal">' + f.map(function (t) { if (q.indexOf(t[0]) < 0) q.push(t[0]); return '<div class="f' + (q.indexOf(t[0]) % 2 ? ' b' : '') + '">' + (t[0] ? '<b>' + E(t[0]) + '</b>' : '') + '<div><span lang="en">' + E(t[1]) + '</span>' + (t[2] ? '<small>' + E(t[2]) + '</small>' : '') + '</div>' + som(t[1]) + '</div>'; }).join('') + '</div>'; }

  /* ───────── capa e sumário ───────── */
  function rosto(sub) { return '<div class="lvr-capa"><img class="lo" src="img/logo-mi.svg" alt="Método Inteligente"><h1>Inglês Inteligente</h1><p>' + E(sub || 'Livro completo') + '</p><small>Gediel Vargas</small></div>'; }
  function sumario(imp) {
    return '<nav class="lvr-su" aria-label="Sumário">' + L.mods.map(function (x) {
      var on = imp || abaMod === x.m.id; return '<section class="' + (on ? 'on' : '') + '">' + (imp ? '<h3><b>' + x.n + '</b>' + E(x.m.name) + '</h3>' : '<button type="button" class="hd" data-lvm="' + E(x.m.id) + '" aria-expanded="' + on + '"><span class="im" style="background-image:url(\'' + E(x.foto) + '\')"></span><b>' + E(x.m.name) + '</b><small>' + x.l.length + '</small>' + ic('dir') + '</button>')
        + (on ? '<ol>' + x.l.map(function (l) { return '<li><a href="#lvr-' + E(l.id) + '" data-lvi="' + E(l.id) + '"' + (!imp && em === l.id ? ' aria-current="true"' : '') + '><i>' + l.n + '</i>' + E(limpa(l.title)) + '</a></li>'; }).join('') + '</ol>' : '') + '</section>';
    }).join('') + '</nav>' + (imp || !L.falta.length ? '' : '<details class="lvr-fa"><summary>Ainda sem material <small>' + L.falta.reduce(function (n, x) { return n + x.l.length; }, 0) + '</small></summary>' + L.falta.map(function (x) { return '<b>' + E(x.m.name) + '</b><ul>' + x.l.map(function (l) { return '<li>' + E(limpa(l.title)) + '</li>'; }).join('') + '</ul>'; }).join('') + '</details>');
  }

  /* ───────── tela ───────── */
  var o = null, $o = function (s) { return o.querySelector(s); }, acha = function (id) { return L.aulas.filter(function (l) { return l.id === id; })[0]; };
  function monta() {
    o = D.createElement('div'); o.id = 'lvr'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Livro completo');
    o.innerHTML = '<div class="lvr-bar"><button type="button" class="au-b" data-lvr="volta" aria-label="Voltar">' + ic('esq') + '<span>Voltar</span></button><b class="tt"></b><button type="button" class="au-b" data-lvr="sum" aria-label="Sumário">' + ic('lista') + '<span>Sumário</span></button><button type="button" class="au-b" data-lvr="baixa" aria-label="Baixar ou imprimir">' + ic('baixar') + '<span>Baixar</span></button></div><div class="lvr-g"><aside></aside><main tabindex="-1"></main></div>';
    D.body.appendChild(o);
  }
  function largo() { return matchMedia('(min-width:1000px)').matches; }
  function lado() { var a = $o('aside'), t = a.scrollTop; a.innerHTML = sumario(); a.scrollTop = t; }
  function inicio() {
    em = null; o.className = 'on lvr-i'; $o('.tt').textContent = 'Livro completo'; var u = acha(LS.g('nv_lvr') || '');
    $o('main').innerHTML = '<div class="lvr-ini">' + rosto() + '<div class="ac">' + (u ? '<button type="button" class="nv-btn" data-lvi="' + E(u.id) + '">Continuar</button><p>' + E(limpa(u.title)) + '</p>' : '<button type="button" class="nv-btn" data-lvi="' + E(L.aulas[0].id) + '">Começar</button>') + '</div></div>' + (largo() ? '' : '<div class="lvr-cel">' + sumario() + '</div>'); lado(); $o('main').scrollTop = 0;
  }
  var vez = 0;
  async function vai(id) {
    var l = acha(id), v = ++vez, m = $o('main'); if (!l) return inicio(); em = id; abaMod = l.module_id; LS.s('nv_lvr', id); o.className = 'on'; $o('.tt').textContent = limpa(l.title); lado(); var at = $o('aside [aria-current]'); if (at) at.scrollIntoView({ block: 'nearest' });
    m.innerHTML = '<p class="lvr-es">Abrindo…</p>'; m.scrollTop = 0; var a; try { a = await material(l); } catch (e) { a = null; } if (v !== vez) return;
    if (!a) { m.innerHTML = '<p class="lvr-es">Não consegui abrir esta aula agora.</p>'; return; }
    var i = L.aulas.indexOf(l), p = L.aulas[i - 1], n = L.aulas[i + 1], bt = function (z, s) { return z ? '<button type="button" class="' + s + '" data-lvi="' + E(z.id) + '">' + ic(s === 'an' ? 'esq' : 'dir') + '<span><small>' + (s === 'an' ? 'Anterior' : 'Próxima') + '</small>' + E(limpa(z.title)) + '</span></button>' : '<span></span>'; };
    m.innerHTML = aula(l, a) + '<nav class="lvr-pn">' + bt(p, 'an') + bt(n, 'pr') + '</nav>'; m.scrollTop = 0;
  }
  async function abre() {
    if (!o) monta(); cheia = {}; o.className = 'on lvr-i'; D.documentElement.classList.add('lvr-on'); $o('.tt').textContent = 'Livro completo'; $o('main').innerHTML = '<p class="lvr-es">Montando o livro…</p>'; $o('aside').innerHTML = '';
    try { L = await indice(); } catch (e) { L = null; $o('main').innerHTML = '<p class="lvr-es">Não consegui montar agora. Feche e abra de novo.</p>'; return; }
    inicio();
  }
  function fecha() { cala(); o.className = ''; D.documentElement.classList.remove('lvr-on'); fechaFolha(); }

  /* ───────── ouvir (mesma voz gravada do Get By; o "+" das regras não é falado) ───────── */
  function cala() { try { if (W.EBG_GRAVADA) EBG_GRAVADA.para(); speechSynthesis.cancel(); } catch (e) {} }
  function fala(b) {
    if (!('speechSynthesis' in W)) return; cala(); var t = b.dataset.fala, s = b.closest('section'), u = new SpeechSynthesisUtterance(W.EBG_FALA ? EBG_FALA(t) : t); u.lang = 'en-US'; u.rate = .92;
    if (W.EBG_GRAVADA && s) EBG_GRAVADA.voz([].indexOf.call(s.parentNode.children, s) % 2 ? 'm' : 'f'); if (W.EBG_VOZ && EBG_VOZ.voice && EBG_VOZ.voice() && !/iPhone|iPad/.test(navigator.userAgent)) u.voice = EBG_VOZ.voice(); speechSynthesis.speak(u);
  }

  /* ───────── baixar e imprimir: a impressão do aparelho, que também salva em PDF ───────── */
  function fechaFolha() { var f = D.getElementById('lvr-f'); if (f) f.remove(); }
  function folha() {
    fechaFolha(); if (!L) return; var l = em && acha(em), f = D.createElement('div'), nm = l && L.mods.filter(function (x) { return x.m.id === l.module_id; })[0]; f.id = 'lvr-f'; f.setAttribute('role', 'dialog'); f.setAttribute('aria-label', 'Baixar ou imprimir');
    var op = function (k, t, s) { return '<button type="button" class="op" data-lvp="' + k + '">' + ic('baixar') + '<span><b>' + t + '</b><small>' + E(s) + '</small></span></button>'; };
    f.innerHTML = '<div class="cx"><button type="button" class="x" data-lvr="fx" aria-label="Fechar">' + ic('x') + '</button><h2>Baixar ou imprimir</h2>' + (l ? op('aula', 'Esta aula', limpa(l.title)) + op('mod', 'Este módulo', nm.m.name + ' · ' + nm.l.length + (nm.l.length > 1 ? ' aulas' : ' aula')) : '') + op('tudo', 'Livro completo', L.aulas.length + ' aulas') + '<p class="st" role="status">Na janela que abrir, escolha a impressora ou Salvar como PDF.</p></div>'; D.body.appendChild(f);
  }
  /* foto em JPEG no papel: o PDF do livro inteiro fica várias vezes menor */
  function leve(i) { try { var c = D.createElement('canvas'), k = Math.min(1, (i.closest('.lvr-mo') ? 1100 : 620) / i.naturalWidth); if (!i.naturalWidth || !/\.webp/.test(i.src)) return; c.width = i.naturalWidth * k; c.height = i.naturalHeight * k; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); i.src = c.toDataURL('image/jpeg', .82); } catch (e) {} }
  /* o que vai pro papel: capa, sumário, abertura de cada módulo e as aulas */
  async function papel(esc, av) {
    var l = em && acha(em), ms = L.mods, um = esc === 'aula', nome = 'Inglês Inteligente · Livro completo', feito = 0, h = '';
    if (esc !== 'tudo') ms = L.mods.filter(function (x) { return x.m.id === l.module_id; }).map(function (x) { return um ? { m: x.m, n: x.n, foto: x.foto, l: [l] } : x; });
    if (um) nome = limpa(l.title); else if (esc === 'mod') nome = 'Inglês Inteligente · ' + ms[0].m.name;
    var fila = ms.reduce(function (a, x) { return a.concat(x.l); }, []), tot = fila.length, H = {}, pos = 0, erro = [], fal = fila.filter(function (z) { return !cheia[z.livro]; }).map(function (z) { return z.livro; });
    if (W.EBG_MAT && fal.length > 8) await EBG_MAT.varios(fal);
    async function anda() { while (pos < tot) { var z = fila[pos++]; try { H[z.id] = aula(z, await material(z)).replace('<details class="gab"', '<details open class="gab"'); } catch (e) { erro.push(z); } if (av) av(++feito, tot); } }
    await Promise.all([anda(), anda(), anda(), anda(), anda(), anda()]); if (erro.length) throw new Error('faltou ' + erro.length);
    var L0 = L; if (!um) { L = { mods: ms, falta: [], aulas: fila }; h += rosto(esc === 'mod' ? ms[0].m.name : '') + '<div class="lvr-sp"><h2>Sumário</h2>' + sumario(1) + '</div>'; L = L0; }
    ms.forEach(function (x) { if (!um) h += '<div class="lvr-mo"><img src="' + E(x.foto) + '" alt=""><div><small>Módulo ' + x.n + '</small><h2>' + E(x.m.name) + '</h2></div></div>'; h += x.l.map(function (z) { return H[z.id]; }).join(''); });
    var p = D.getElementById('lvr-imp') || D.body.appendChild(D.createElement('div')); p.id = 'lvr-imp'; p.innerHTML = h; p.dataset.nome = nome;
    await Promise.all([].map.call(p.querySelectorAll('img'), function (i) { return i.complete ? 0 : new Promise(function (ok) { i.onload = i.onerror = ok; setTimeout(ok, 15000); }); }));
    [].forEach.call(p.querySelectorAll('.lvr-h img,.lvr-mo img'), leve); try { await Promise.all([].map.call(p.querySelectorAll('img'), function (i) { return i.decode ? i.decode().catch(function () {}) : 0; })); await D.fonts.ready; } catch (e) {} return p;
  }
  var ocupado = false;
  async function imprime(esc, b) {
    if (ocupado) return; ocupado = true; var st = b.closest('.cx').querySelector('.st'), t0 = D.title, p;
    try { p = await papel(esc, function (n, t) { st.textContent = 'Preparando ' + n + ' de ' + t; }); } catch (e) { st.textContent = 'Não consegui preparar agora. Tente de novo.'; ocupado = false; return; }
    ocupado = false; if (!st.isConnected) { p.remove(); return; } D.title = p.dataset.nome; D.documentElement.classList.add('lvr-print'); st.textContent = 'Na janela que abrir, escolha a impressora ou Salvar como PDF.';
    addEventListener('afterprint', function f() { removeEventListener('afterprint', f); D.title = t0; setTimeout(function () { D.documentElement.classList.remove('lvr-print'); if (!ocupado) p.remove(); }, 800); }); setTimeout(function () { W.print(); }, 60);
  }

  async function irAula(l) {   // sai do livro e abre a aula na plataforma
    fecha(); goTo('modulos', [].filter.call(D.querySelectorAll('.nav-pill'), function (n) { return /'modulos'/.test(n.getAttribute('onclick') || ''); })[0]);
    for (var i = 0; i < 40 && !((W._stMods || []).some(function (x) { return x.id === l.module_id; })); i++) await new Promise(function (r) { setTimeout(r, 150); }); try { await openModule(l.module_id); await openLesson(l.id); } catch (e) {}
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('#lvr [data-lvr],#lvr [data-lvi],#lvr [data-lvm],#lvr [data-fala],#lvr-f [data-lvr],#lvr-f [data-lvp]'), d; if (!b) { if (e.target.id === 'lvr-f') fechaFolha(); return; } d = b.dataset;
    if (d.fala != null) return fala(b); if (d.lvi) { e.preventDefault(); cala(); return vai(d.lvi); } if (d.lvp) return imprime(d.lvp, b);
    if (d.lvm) { abaMod = abaMod === d.lvm ? null : d.lvm; var c = $o('.lvr-cel'), m = $o('main'), t = m.scrollTop; lado(); if (c) { c.innerHTML = sumario(); m.scrollTop = t; } return; }
    if (d.lvr === 'volta') return em ? (cala(), inicio()) : fecha(); if (d.lvr === 'sum') { cala(); return inicio(); } if (d.lvr === 'baixa') return folha(); if (d.lvr === 'fx') return fechaFolha(); if (d.lvr === 'aula') return irAula(acha(em));
  });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && o && o.classList.contains('on')) { if (D.getElementById('lvr-f')) fechaFolha(); else $o('[data-lvr=volta]').click(); } });
  W.NVLV_LEITOR = { abre: function () { if (W.NVLV && NVLV.pode()) return abre(); }, papel: papel, vai: vai, indice: function () { return L; } };
})();
