/* ÁREA NOVA · checklist no nível e no jeito de cada pessoa (28/12: "que as tarefas de checklist se adapte ao nível de inglês das pessoas").
   Nível: Bússola (MI_APP.eu().nivel). Jeito de aprender: Prisma (MI_APP.eu().prisma e as 3 maiores).
   Conteúdo: nova/nivel-frases.js (frases, objetos, expressões, textos) e nova/nivel-midia.js (vídeos, séries e podcasts, todos tocando aqui dentro).
   O que decide lugar, tempo e regras de cada tarefa continua em membros-tarefas.js: aqui a gente reordena pelo jeito da pessoa e troca o conteúdo pelo do nível dela. */
(function () {
  'use strict';
  var W = window, D = document, F = W.NVFR, V = W.NVM, NV = W.NV, ic = NV.ic, T = W.EBG_TAREFAS, ORD = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']; if (!F || !V || !T) return;
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var LS = { get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  function hash(x) { var h = 0; x = String(x); for (var i = 0; i < x.length; i++) h = (h * 31 + x.charCodeAt(i)) | 0; return Math.abs(h); }
  function eu() { try { return MI_APP.eu() || {}; } catch (e) { return {}; } }
  function admin() { return !!(((W.EBG_ACESSO || {}).estado || {}).admin || W._isAdmin); }
  function nivel() { var m = String(eu().nivel || '').match(/[ABC][12]/); return m ? m[0] : admin() ? 'C2' : 'A1'; }
  var alias = function (k) { return k === 'espacial' ? 'visual' : k; };
  function jeitos() { var e = eu(), l = []; [e.prisma].concat(e.prismaTop || []).forEach(function (k) { k = alias(k && k.k || k); if (typeof k === 'string' && k && l.indexOf(k) < 0) l.push(k); }); return l; }
  var CURTO = { musical: 'Musical', linguistica: 'Linguístico', logica: 'Lógico', corporal: 'Corporal', visual: 'Visual', interpessoal: 'Interpessoal', intrapessoal: 'Intrapessoal', naturalista: 'Naturalista', existencial: 'Existencial' };
  function pares(s) { return String(s || '').split('|').filter(Boolean).map(function (x) { var i = x.indexOf('='); return { en: x.slice(0, i), pt: x.slice(i + 1) }; }); }
  var dia = function () { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5); };

  /* ───── vídeos, séries e podcasts ───── */
  /* o que a pessoa já viu só sai da frente no dia seguinte, pra lista de hoje não mudar no meio do caminho */
  function visto(id) { var v = LS.get('nv_midia', {})[id]; return !!v && v < dia(); }
  function pontos(m, L) { var j = jeitos(), s = (hash(dia() + m[1]) % 40) / 10; j.slice(0, 3).forEach(function (k, i) { var p = V.I.indexOf(k); if (p >= 0 && m[4].indexOf(p) >= 0) s += [6, 3, 2][i]; }); return s - (visto(m[1]) ? 12 : 0); }
  function escolhe(tp, L, max, n) {
    var l = (V.M[L] || []).filter(function (m) { return m[0] === tp; }), cabe = l.filter(function (m) { return !max || (m[3] || 4) <= max; }); if (cabe.length) l = cabe;
    if (tp === 's') { var i = 0; while (i < l.length && visto(l[i][1])) i++; if (i >= l.length) i = 0; return l.slice(i).concat(l.slice(0, i)).slice(0, n || 3); }
    return l.map(function (m) { return [pontos(m, L), m]; }).sort(function (a, b) { return b[0] - a[0]; }).slice(0, n || 3).map(function (x) { return x[1]; });
  }
  var LEG = { A1: 'Assista com a legenda em inglês. Pode repetir quantas vezes quiser.', A2: 'Assista com a legenda em inglês e anote o que entendeu.', B1: 'Assista 1 vez com legenda e 1 vez sem.', B2: 'Assista sem legenda. Só ligue se perder o fio.', C1: 'Assista sem legenda e repare em como a pessoa argumenta.', C2: 'Assista sem legenda e repare nas escolhas de palavra.' };
  var OUV = { A1: 'Ouça 2 vezes. Na segunda, repita o que conseguir.', A2: 'Ouça 2 vezes e pesque as palavras que você conhece.', B1: 'Ouça sem parar. Depois conte o que entendeu.', B2: 'Ouça 1 vez só e resuma em inglês.', C1: 'Ouça e repare nas expressões de quem fala.', C2: 'Ouça e pense: como você responderia?' };
  var CAM = { A1: ['1 palavra que você ouviu'], A2: ['2 palavras que você ouviu'], B1: ['1 frase que você entendeu'], B2: ['Sum it up in one sentence'], C1: ['One expression worth stealing', 'Sum it up in one sentence'], C2: ['Do you agree? Why?'] };
  var campos = function (l) { return '<div class="tf-cs">' + l.map(function (x, i) { return '<input class="tf-in" data-tfi="' + i + '" type="text" autocomplete="off" placeholder="' + E(x) + '" value="">'; }).join('') + '</div>'; };
  function quadro(m) { return '<iframe title="' + E(m[2]) + '" src="https://www.youtube-nocookie.com/embed/' + m[1] + '?rel=0&modestbranding=1&playsinline=1&hl=en&cc_lang_pref=en' + (/^[AB]/.test(nivel()) && nivel() !== 'B2' ? '&cc_load_policy=1' : '') + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'; }
  function corpoVideo(l, L) {
    return '<div class="nm" data-nm="' + E(l[0][1]) + '"><div class="nm-v">' + quadro(l[0]) + '</div><div class="nm-l" role="group" aria-label="Outros vídeos">' + l.map(function (m, i) {
      return '<button type="button" class="nm-o' + (i ? '' : ' on') + '" data-nmv="' + E(JSON.stringify(m)) + '"><span class="c" style="background-image:url(https://i.ytimg.com/vi/' + m[1] + '/mqdefault.jpg)"><em>' + (m[3] || 3) + ' min</em></span><b lang="en">' + E(m[2]) + '</b></button>'; }).join('') + '</div></div>' + campos(CAM[L]);
  }
  function corpoAudio(l, L) {
    setTimeout(function () { var x = D.querySelector('#task-modal-body .ov'); if (x) EBG_OUVIR.podcast(x); }, 60);
    return '<div class="nm ov" data-nm="' + E(l[0][1]) + '" data-ovp="-"><div class="nm-l au">' + l.map(function (m, i) {
      return '<div class="nm-a' + (i ? '' : ' on') + '" data-nma="' + E(m[1]) + '"><button type="button" class="nm-pl" data-nmp aria-label="Tocar">' + ic('play', 1) + '</button><div class="i"><b lang="en">' + E(m[2]) + '</b><span class="br"><input type="range" min="0" max="1000" value="0" step="1" aria-label="Posição"><small>' + (m[3] || 3) + ':00</small></span></div><button type="button" class="nm-ve" data-nmr aria-label="Velocidade">1x</button></div>'; }).join('') + '</div>' + EBG_OUVIR.botoes(0).replace('class="ov-b"', 'class="ov-b" hidden') + '<div class="ov-t" hidden></div></div>' + campos(CAM[L]);
  }

  /* ───── textos do nível ───── */
  function corpoTexto(L, n) {
    var t = F.TX[L][n % F.TX[L].length], c = t.lastIndexOf('|'), tr = t.slice(c + 1).split(';'), i = 0, puro = t.slice(0, c).replace(/[{}]/g, '');
    return '<button type="button" class="tf-f nm-ov" data-tfo="' + E(puro) + '"><span><b>Ouvir o texto</b></span>' + ic('som', 1) + '</button><p class="tf-txt nm-t" lang="en">' + E(t.slice(0, c)).replace(/\{([^}]*)\}/g, function (_, x) { return '<span role="button" tabindex="0" class="nm-x" data-nmx="' + E(tr[i++]) + '">' + x + '</span>'; }) + '</p><p class="nm-g" aria-live="polite">Toque nas expressões marcadas</p>' + campos([L < 'B2' ? 'O texto em 1 frase' : 'Sum it up in one sentence']);
  }

  /* ───── cada tarefa com o conteúdo do nível ───── */
  function frs(place, L) { var pr = place === 'No Trabalho' && W.EBG_MEUTRAB ? EBG_MEUTRAB.frases(L) : []; if (pr.length > 3) return pr; return pares((F.FR[place] || F.FR['Em Casa'])[L]); }
  function ex(L, n, k) { var l = pares(F.EX[L]), i = (dia() * 3 + (k || 0)) % l.length, o = []; for (var j = 0; j < n; j++) o.push(l[(i + j) % l.length]); return o; }
  function passos(l, o) { o.info = Object.assign({}, o.info, { steps: l.map(function (x) { return x.en + ' = ' + x.pt; }) }); o._fr = l; }
  function sem(o) { o.info = Object.assign({}, o.info, { links: [] }); }
  function adapta(o, place, L, max) {
    var d = dia(), f = L === 'A1' ? (place === 'No Trabalho' && W.EBG_MEUTRAB && EBG_MEUTRAB.frases(L).length ? frs(place, L) : null) : frs(place, L), id = o._id, x, l;
    if (id === 'video4' || id === 'serie') {
      l = escolhe(id === 'serie' ? 's' : 'v', L, max); if (!l.length) return o; sem(o); o._mn = o.mn = l[0][3] || o._mn;
      o.title = id === 'serie' ? 'Ver a série: ' + V.SER[L] : 'Ver 1 vídeo: ' + l[0][2]; o.sub = id === 'serie' ? 'Episódio ' + l[0][6] + ' · ' + l[0][2] : 'Nível ' + L;
      o._g = { t: id === 'serie' ? V.SER[L] : 'Vídeo do seu nível', f: LEG[L], tempo: 0, semLink: 1, b: function () { return corpoVideo(l, L); } };
    } else if (o._fam === 'pod') {
      l = escolhe('p', L, 0, Math.max(3, Math.ceil(o._mn / 3))); if (!l.length) return o; sem(o); o.title = 'Ouvir ' + (o._mn <= 5 ? '1 conversa' : Math.round(o._mn / 4) + ' conversas') + ' em inglês'; o.sub = 'Nível ' + L;
      o._g = { t: 'Podcast do seu nível', f: OUV[L], tempo: 0, semLink: 1, b: function () { return corpoAudio(l, L); } };
    } else if (id === 'historia') {
      x = o._n; o.title = 'Ouvir a história: episódio ' + x; o.sub = W.EBG_PRATICA.HT[x - 1]; o.info.links[0].u += ':' + x; o._g = { t: 'História do seu nível', f: 'Ouça o episódio ' + x + ', responda 3 perguntas e fale algumas frases.', go: 1 };
    } else if (id === 'profissao') {
      x = W.EBG_MEUTRAB && EBG_MEUTRAB.nome(); o.sub = x ? x + ' · nível ' + L : 'Escolha a sua área'; o._g = { t: 'Inglês da profissão', f: 'Ouça as frases do seu trabalho e treine falando.', go: 1 };
    } else if (id === 'ditado') {
      o.title = 'Ditado: 5 frases do nível ' + L; o.sub = 'Ouça, escreva e veja na hora onde errou'; o._g = { t: 'Ditado do seu nível', f: 'Ouça a frase, escreva e veja palavra por palavra o que acertou.', go: 1 };
    } else if (id === 'debate') {
      x = W.EBG_PRATICA.DB[L][o._n - 1]; o.info.links[0].u += ':' + o._n; { o.title = 'Debate: ' + x[0]; o.sub = x[1] || 'Escolha o seu lado e defenda falando'; } o._g = { t: 'Debate do seu nível', f: 'Ouça os dois lados, escolha o seu e defenda falando.', go: 1 };
    } else if (id === 'expr') {
      l = ex(L, 3); passos(l, o); o.title = '3 expressões do nível ' + L; o.sub = l.map(function (y) { return y.en; }).join(' · '); o._g = { t: '3 expressões do seu nível', f: 'Ouça, repita e use 1 delas ainda hoje.', x: 1 };
    } else if (id === 'cognatos' || id === 'noticia') {
      sem(o); if (L === 'A1') { if (id === 'noticia') o._igual = 'cognatos'; return o; }
      x = d * 2 + (id === 'noticia' ? 1 : 0); o.title = id === 'noticia' ? 'Ler uma história curta em inglês' : 'Ler 1 texto do nível ' + L; o.sub = '5 expressões pra levar com você'; o._g = { t: 'Leitura do seu nível', f: 'Leia em voz alta. Toque nas expressões marcadas pra ver o que significam.', semLink: 1, b: function () { return corpoTexto(L, x); } };
    } else if (id === 'diario' || id === 'diario5') {
      l = F.DI[L].split('|'); if (id === 'diario5') l = l.concat(F.DI[ORD[Math.max(0, ORD.indexOf(L) - 1)]].split('|').slice(0, 2)); o.sub = 'Comece com: ' + l.join(' · '); o._g = { b: function () { return campos(l); } };
    } else if (id === 'emailTrab') { o._g = { b: function () { return '<textarea class="tf-in" data-tfi="0" rows="9" lang="en">' + E(F.EM[L]) + '</textarea>'; } }; }
    else if (id === 'comentar') { l = pares(F.CO[L]); passos(l, o); }
    else if (id === 'perguntaFam') { l = pares(F.PF[L]); passos(l, o); o.title = 'Perguntar em inglês pra alguém de casa: "' + l[0].en + '"'; o.sub = l[0].pt; }
    else if (id === 'shadow') { l = f ? f : ex('A1', 4, 1); passos(l, o); o._g = { f: 'Ouça e fale junto, imitando o ritmo da voz.', x: 1, b: 0 }; }
    else if (!f) return o;
    else if (id === 'frase1') { x = f[d % 4]; passos([x], o); o.title = 'Frase pra usar agora: "' + x.en + '"'; o.sub = x.pt; }
    else if (id === 'frases3' || id === 'frases4') { l = id === 'frases3' ? [0, 1, 2].map(function (i) { return f[(d + i) % 4]; }) : f; passos(l, o); o.sub = l[0].en + ' · ' + l[1].en; }
    else if (id === 'frase1esc') { x = f[(d + 1) % 4]; passos([x], o); o.title = 'Escrever a sua versão de: "' + x.en + '"'; o.sub = 'Copie e troque uma parte pela sua realidade'; }
    else if (id === 'story' || id === 'storyFam') { x = f[(d + 2) % 4]; passos([x], o); o.sub = 'Ex.: "' + x.en + '"'; }
    else if (L > 'B' && (id === 'nomear' || id === 'objetos6')) { l = pares(((F.OB[place] || F.OB['Em Casa'])[L < 'C' ? 'B' : 'C'])); if (id === 'nomear') l = [0, 1, 2].map(function (i) { return l[(d + i) % 6]; }); passos(l, o); o.sub = l.slice(0, 3).map(function (y) { return y.en; }).join(' · '); }
    else if (L > 'B' && id === 'narrar') { l = pares(F.NA[L]); passos(l, o); o.title = 'Narrar o que você está fazendo por 1 minuto'; o.sub = l[0].en + ' …'; o._g = { f: 'Fale por 1 minuto sobre o que está fazendo. Comece com estas frases.', x: 1 }; }
    return o;
  }

  /* ───── o que combina com o jeito da pessoa ───── */
  var JT = {
    musical: 'historia musica cantar shadow pod ouvir30', linguistica: 'ditado historia cognatos noticia expr diario diario5 frase1esc comentar emailTrab', logica: 'ditado debate jogoComplete jogoMonta jogoFlash cognatos expr noticia', corporal: 'narrar shadow nomear objetos6 cantar story',
    visual: 'video4 ditado serie jogoImagem objetos6 nomear story', interpessoal: 'debate chatgpt5 grupo perguntaFam ensinar comentar storyFam', intrapessoal: 'diario diario5 frase1esc orar frase1 pod', naturalista: 'narrar nomear objetos6 video4 pod', existencial: 'debate historia versiculo orar diario noticia pod video4'
  };
  T.CATALOGO.push({ id: 'expr', kind: 'expr', mn: 2, need: {}, not: ['Na igreja'], b: function () { return { icon: '💬', title: '3 expressões do seu nível', sub: '', info: { why: 'Expressão pronta é o que faz a fala soar natural.', steps: [] } }; } });
  /* práticas do nível (nova/pratica.js): a tarefa abre a tela da prática, que marca sozinha quando a pessoa termina */
  function pratica(id, icon, title, sub, why, bt) { return { icon: icon, title: title, sub: sub, info: { why: why, steps: [], links: [{ t: bt, u: '#pratica:' + id }] } }; }
  T.CATALOGO.push({ id: 'historia', kind: 'ouvir', mn: 3, need: { e: 1, s: 1 }, not: ['No Trabalho', 'Na igreja'], b: function () { return pratica('historia', '📖', 'Ouvir a história', '', 'História faz você querer ouvir o próximo capítulo em inglês.', 'Ouvir o episódio'); } });
  T.CATALOGO.push({ id: 'debate', kind: 'falar', mn: 4, need: { v: 2, s: 1 }, not: ['Na igreja', 'No Trabalho'], b: function () { return pratica('debate', '💬', 'Fazer 1 debate', '', 'Defender uma ideia tira a frase pronta do caminho.', 'Entrar no debate'); } });
  T.CATALOGO.push({ id: 'ditado', kind: 'escrever', mn: 3, need: { e: 1, s: 2 }, not: ['Na igreja', 'No Trabalho'], b: function () { return pratica('ditado', '✍️', 'Fazer 1 ditado', '', 'Escrever o que ouviu mostra qual som ainda escapa de você.', 'Começar o ditado'); } });
  T.CATALOGO.push({ id: 'profissao', kind: 'falar', mn: 3, need: { v: 1 }, not: ['Na igreja', 'Prestes a dormir', 'No carro', 'Vou pro banho'], b: function () { return pratica('profissao', '💼', 'Treinar o inglês da sua profissão', '', 'A frase que você usa no trabalho é a que mais fica.', 'Abrir as frases'); } });
  var CAT = {}, g0 = T.gerar, a0 = T.alternativas; T.CATALOGO.forEach(function (t) { CAT[t.id] = t; });
  var FACIL = 'nomear objetos6 jogoImagem jogoOuvir ouvir30 cognatos0'.split(' ');
  var PRAT = ['historia', 'debate', 'ditado', 'profissao'];
  /* a prática entra inteira ou não entra: cabe a partir de 10 minutos (28/12: "quando tiver no tempo certo"); com 60 entram três */
  function praticas(place, tier, L, T0) {
    var P = W.EBG_PRATICA, r = {}, on = W.EBG_PRONTO || [], max = tier === 10 ? 8 : T0.max; PRAT.forEach(function (id) { CAT[id].mn = 99; }); if (!P || !P.daVez) return r;
    P.ordem(L).forEach(function (id) { var m = P.MIN[id][ORD.indexOf(L)], n = on.indexOf(id) >= 0 && m <= max && P.daVez(id, L, place); if (n) { CAT[id].mn = Math.min(m, T0.max); r[id] = { mn: m, n: n }; } }); return r;
  }
  function candidatas(place, tier, X, excl) {
    var L = nivel(), T0 = T.TIER[place === 'Só 5 minutos' ? Math.min(tier, 5) : tier] || T.TIER[10], j = jeitos(), n = ORD.indexOf(L);
    // o tempo de cada tarefa é o do vídeo ou episódio de verdade
    var s = escolhe('s', L, T0.max, 1)[0], v = escolhe('v', L, T0.max, 1)[0]; if (s) CAT.serie.mn = s[3] || 5; if (v) CAT.video4.mn = v[3] || 4; if (n > 0 || !X.baixo) CAT.serie.adv = false; else CAT.serie.adv = true;
    CAT.noticia.links = 0; var vez = dia() % 3, ex0 = excl || [], pr = praticas(place, tier, L, T0), fila = W.EBG_PRATICA && EBG_PRATICA.ordem ? EBG_PRATICA.ordem(L) : [], vagas = tier >= 60 ? 3 : 1;
    var l0 = a0.call(T, place, tier, X, []), frente = fila.filter(function (id) { return pr[id] && l0.some(function (o) { return o._id === id; }); }).slice(0, vagas);
    return l0.map(function (o) {
      var sc = o._sc || 0; j.slice(0, 3).forEach(function (k, i) { if ((' ' + (JT[k] || '') + ' ').indexOf(' ' + (o._fam === 'pod' ? 'pod' : o._id) + ' ') >= 0) sc += [5, 2.5, 1.5][i]; });
      if (n >= 3 && FACIL.indexOf(o._id) >= 0) sc -= 6; if (o._id === 'expr') sc += 4;
      if (o._id === 'video4') sc += vez === 0 ? 7 : 3; if (o._fam === 'pod') sc += vez === 1 ? 7 : 3; if (o._id === 'serie') sc += vez === 2 ? 7 : 3; if (pr[o._id]) { o._n = pr[o._id].n; o._nv = L; o._mn = o.mn = pr[o._id].mn; if (frente.indexOf(o._id) >= 0) sc += 40; }
      o = adapta(o, place, L, T0.max); if (o._igual) return null; o._sc = sc; return o;
    }).filter(function (o) { return o && (o._mn <= T0.max || pr[o._id]) && ex0.indexOf(o.title) < 0; }).sort(function (a, b) { return b._sc - a._sc; });
  }
  T.gerar = function (place, tier, X) {
    if (place === 'Só 5 minutos') tier = Math.min(tier, 5); var T0 = T.TIER[tier] || T.TIER[10], el = candidatas(place, tier, X), out = [], tot = 0, tipos = {}, soc = 0, LG = T.LUGARES[place] || {}, sum = T0.sum - (tier >= 5 && LG.v >= 1 && LG.s >= 1 ? 3 : 0);   // 3 minutos ficam pro Treinar falando (nova/fala.js)
    var aula = (g0.apply(this, arguments) || []).filter(function (o) { return o._kind === 'aula'; })[0];
    function cabe(o) { return out.length < T0.n + (tier >= 60 ? 1 : 0) && tot + o._mn <= sum + 1e-9 && out.every(function (x) { return x.title !== o.title && x._fam !== o._fam; }) && !(o._kind === 'social' && soc); }
    function poe(o) { out.push(o); tot += o._mn; tipos[o._kind] = (tipos[o._kind] || 0) + 1; if (o._kind === 'social') soc++; }
    if (aula) poe(aula);
    el.forEach(function (o) { if (cabe(o) && !tipos[o._kind]) poe(o); }); el.forEach(function (o) { if (cabe(o) && (tipos[o._kind] || 0) < 2) poe(o); });
    if (!out.length && el.length) poe(el.slice().sort(function (a, b) { return a._mn - b._mn; })[0]);
    return out;
  };
  T.alternativas = function (place, tier, X, excl) { return candidatas(place, place === 'Só 5 minutos' ? Math.min(tier, 5) : tier, X, excl); };

  /* ───── nível e jeito escritos no topo da lista (toque pra ver ou refazer o teste) ───── */
  /* professor: o nível é C2 e um toque troca, só neste aparelho, pra praticar ou ver o checklist de cada nível */
  function selo() {
    var t = D.getElementById('mar-ctx-title'); if (!t) return; var b = D.getElementById('nv-nivel'), e = eu(), a = admin(), n = nivel(), j = jeitos()[0], h = '<button type="button" data-nmi="' + (a ? 'troca" aria-expanded="false' : 'bussola') + '">' + ic('bussola') + (e.nivel || a ? 'Nível ' + n : 'Descobrir meu nível') + '</button><button type="button" data-nmi="prisma">' + ic('prisma') + (j ? CURTO[j] || j : 'Descobrir meu jeito') + '</button>' + (a ? '<div class="nv-ls" role="group" aria-label="Nível" hidden>' + ORD.map(function (x) { return '<button type="button" data-nmn="' + x + '" aria-pressed="' + (x === n) + '">' + x + '</button>'; }).join('') + '</div>' : '');
    if (!b) { b = D.createElement('div'); b.id = 'nv-nivel'; t.insertAdjacentElement('afterend', b); } if (b.dataset.h !== h) { b.dataset.h = h; b.innerHTML = h; }
  }
  function refaz() { var c = LS.get('mi_ctx', {}).k, v = D.querySelector('.ctx-chip.active'); if (W.renderMarTasks) W.renderMarTasks(v && v.dataset.k || c || 'Em Casa'); var ls = D.querySelector('#nv-nivel .nv-ls'); if (ls) ls.hidden = false; }
  var rm = W.renderMarTasks; if (rm) W.renderMarTasks = function () { var r = rm.apply(this, arguments); try { selo(); } catch (e) {} return r; };
  var ir = W.goTo; if (ir) W.goTo = function (k) { var r = ir.apply(this, arguments); if (k === 'maratona') try { selo(); } catch (e) {} return r; };   // o nível chega depois do login
  setTimeout(function () { try { selo(); } catch (e) {} }, 1200);

  /* ───── tocadores ───── */
  var AU = null, AT = null;
  function tempo(s) { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function parar() { if (AU) { try { AU.pause(); } catch (e) {} } if (AT) { var b = AT.querySelector('.nm-pl'); if (b) b.innerHTML = ic('play', 1); } }
  function tocar(a) {
    if (AT === a && AU && !AU.paused) return parar(); try { W.EBG_GRAVADA && EBG_GRAVADA.para(); } catch (e) {}
    if (AT !== a) {
      parar(); AT = a; AU = AU || new Audio(); AU.src = a.dataset.nma; AU.playbackRate = AU.defaultPlaybackRate = parseFloat(a.querySelector('.nm-ve').textContent) || 1; var r = a.querySelector('input'), s = a.querySelector('small');
      AU.ontimeupdate = function () { if (AT !== a) return; a.dispatchEvent(new CustomEvent('nm-t', { bubbles: true, detail: AU.currentTime })); if (!r._m && AU.duration) r.value = AU.currentTime / AU.duration * 1000; r.style.setProperty('--p', r.value / 10 + '%'); if (AU.duration) s.textContent = tempo(AU.duration - AU.currentTime); };
      AU.onplaying = function () { (function anda() { if (AT !== a || AU.paused) return; a.dispatchEvent(new CustomEvent('nm-t', { bubbles: true, detail: AU.currentTime })); requestAnimationFrame(anda); })(); };   // a palavra acende na hora certa: o relógio do áudio só avisa 4 vezes por segundo
      AU.onended = function () { parar(); a.classList.add('ok'); }; AU.onerror = function () { s.textContent = 'sem internet'; parar(); };
      [].forEach.call(a.parentNode.children, function (x) { x.classList.toggle('on', x === a); }); a.closest('.nm').dataset.nm = a.dataset.nma;
    }
    var p = AU.play(); if (p && p.catch) p.catch(function () {}); a.querySelector('.nm-pl').innerHTML = ic('pausa', 1);
  }
  /* toca a partir de um ponto (nova/ouvir.js) */
  function tocaEm(a, t) { if (!a) return; var ja = AT === a && AU; if (!ja || AU.paused) tocar(a); if (AU.readyState > 0) AU.currentTime = t; else AU.addEventListener('loadedmetadata', function f() { AU.removeEventListener('loadedmetadata', f); AU.currentTime = t; }); }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-nmn]'); if (b) { LS.set('nv_prof_nivel', b.dataset.nmn); return refaz(); }
    if ((b = e.target.closest('[data-nmi=troca]'))) { var ls = D.querySelector('#nv-nivel .nv-ls'); ls.hidden = !ls.hidden; b.setAttribute('aria-expanded', !ls.hidden); return; }
    if ((b = e.target.closest('[data-nmi]'))) return W.go2 ? go2(b.dataset.nmi) : NV.go(b.dataset.nmi);
    if ((b = e.target.closest('[data-nmv]'))) { var m = JSON.parse(b.dataset.nmv), n = b.closest('.nm'); if (n.dataset.nm === m[1]) return; n.dataset.nm = m[1]; n.querySelector('.nm-v').innerHTML = quadro(m); [].forEach.call(n.querySelectorAll('.nm-o'), function (x) { x.classList.toggle('on', x === b); }); return; }
    if ((b = e.target.closest('[data-nmp]'))) return tocar(b.closest('.nm-a'));
    if ((b = e.target.closest('[data-nmr]'))) { var v = { '1x': '1.25x', '1.25x': '0.75x', '0.75x': '1x' }[b.textContent] || '1x'; b.textContent = v; if (AU && AT === b.closest('.nm-a')) AU.playbackRate = parseFloat(v); return; }
    if ((b = e.target.closest('[data-nmx]'))) { b.classList.add('on'); var g = b.closest('.tf').querySelector('.nm-g'); g.innerHTML = '<b lang="en">' + E(b.textContent) + '</b> ' + E(b.dataset.nmx); if (W.miFalar) miFalar(b.textContent); }
  });
  D.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches && e.target.matches('.nm-x')) e.target.click(); });
  D.addEventListener('input', function (e) { var a = e.target.closest && e.target.closest('.nm-a'); if (!a || e.target.type !== 'range') return; e.target.style.setProperty('--p', e.target.value / 10 + '%'); if (AT === a && AU && AU.duration) AU.currentTime = e.target.value / 1000 * AU.duration; });
  /* fechou a tarefa: para o som e o vídeo. Concluiu: guarda o que a pessoa viu, pra amanhã vir outro */
  var fc = W.closeTaskModal; if (fc) W.closeTaskModal = function () { parar(); AT = null; var b = D.getElementById('task-modal-body'), f = b && b.querySelectorAll('.nm-v iframe'); if (f) [].forEach.call(f, function (x) { x.remove(); }); return fc.apply(this, arguments); };
  var td = W.taskDone; if (td) W.taskDone = function () { try { var n = D.querySelector('#task-modal-body .nm'); if (n && D.getElementById('task-modal').classList.contains('open')) { var v = LS.get('nv_midia', {}); v[n.dataset.nm] = dia(); LS.set('nv_midia', v); } } catch (e) {} return td.apply(this, arguments); };

  W.NVN = { tocaEm: tocaEm, parar: parar, nivel: nivel, jeitos: jeitos, pares: pares, escolhe: escolhe, ORD: ORD, frases: function (L) { var o = [], v = {}; function p(l) { l.forEach(function (x) { if (!v[x.en]) { v[x.en] = 1; o.push(x); } }); } if (L === 'A1') Object.keys(T.PACOTES).forEach(function (k) { p(T.PACOTES[k].f.map(function (x) { return { en: x[0], pt: x[1] }; })); }); else Object.keys(F.FR).forEach(function (k) { p(pares(F.FR[k][L])); }); return o; }, expressoes: function (L) { return pares(F.EX[L]); } };
})();
