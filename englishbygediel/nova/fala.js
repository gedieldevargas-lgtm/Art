/* ÁREA NOVA · Treinar falando (24/12: "pegue todos os conteúdos que a pessoa já treinou em checklist, conteúdos, e faça exercícios de treino de fala").
   De onde vêm as frases: aulas que a pessoa já viu (vocab/aulas.js), tarefas do checklist que ela marcou e a biblioteca do nível dela (nova/nivel-frases.js e vocab/banco-*.js).
   28/12: "mais sons nos botões ou quando a pessoa acertar", "no nível da pessoa", "uma biblioteca de palavras, frases e expressões conforme o nível", "conforme eu vou assistir nas aulas eu treino aquilo que eu aprendi".
   Sons: nova/jogos/som.js, os mesmos dos jogos.
   Como volta: frase que não saiu volta logo; frase que saiu bem volta em 1, 3, 7, 16, 35 e 90 dias (mesma régua dos jogos).
   Nota: compara o que o celular entendeu com a frase. Onde o navegador não entende fala (app do Instagram, tela de início do iPhone), a pessoa se grava, compara com a voz e se dá a nota.
   Memória: fica no aparelho; se existir a tabela mi_fala (supabase/RODAR-21-COLEGAS-CONVERSAS-USO-FALA.sql), vale em todos os aparelhos. */
(function () {
  var D = document, NV = window.NV, ic = NV.ic, $ = function (id) { return D.getElementById(id); }, W = window;
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var DIA = 864e5, INT = [0, 1, 3, 7, 16, 35, 90], POR = 8, hoje = function () { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / DIA); };
  var K = function (t) { return String(t || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim(); };
  var admin = function () { return !!(((W.EBG_ACESSO || {}).estado || {}).admin || W._isAdmin); };

  /* ───── memória ───── */
  var M = {}, uid = 'anon', nuvem = false, gT = null, PR = null, lido = false;   // PR: a leitura em andamento; lido: a memória da pessoa já chegou
  function gravar() {
    try { localStorage.setItem('fala:v1:' + uid, JSON.stringify(M)); } catch (e) {}
    if (nuvem) { clearTimeout(gT); gT = setTimeout(function () { W._sb.from('mi_fala').upsert({ user_id: uid, dados: M, updated_at: new Date().toISOString() }).then(function () {}, function () {}); }, 2000); }
  }
  function carregar() {
    if (!W._sb) return Promise.resolve();
    return W._sb.auth.getSession().then(function (r) {
      var u = r.data && r.data.session && r.data.session.user; if (!u) return; if (u.id === uid) return PR; uid = u.id; lido = false;
      try { M = JSON.parse(localStorage.getItem('fala:v1:' + uid)) || {}; } catch (e) { M = {}; }
      return PR = W._sb.from('mi_fala').select('dados').eq('user_id', uid).maybeSingle().then(function (q) {
        if (q.error) return; nuvem = true; var N = (q.data && q.data.dados) || {}; for (var k in N) if (!M[k] || (N[k][2] || 0) > (M[k][2] || 0)) M[k] = N[k]; lido = true; gravar();
      }, function () {}).then(function () { lido = true; });
    }).catch(function () {});
  }
  function marcar(x, nota) { var k = K(x.en), e = M[k], b = e ? e[0] : -1, nb = nota >= 85 ? (b < 1 ? 1 : Math.min(6, b + 1)) : nota >= 60 ? Math.max(1, Math.min(b, 2)) : 0; M[k] = [nb, hoje() + INT[nb], Math.floor(Date.now() / 1000), nota, x.en, x.pt || '']; gravar(); }

  /* ───── frases da pessoa ───── */
  function aulasDados() { return W.EBG_VOCAB_AULAS ? Promise.resolve() : new Promise(function (ok) { var s = D.createElement('script'); s.src = 'vocab/aulas.js?v=1'; s.onload = s.onerror = function () { ok(); }; D.head.appendChild(s); }); }
  function daTarefa(t) {
    if (t && t._fr) return t._fr.filter(function (x) { return x.en && x.en.split(/\s+/).length <= 18; });
    var inf = t && (t.info || (t.ref && W.TASK_INFO && (TASK_INFO[t.ref[0]] || [])[t.ref[1]])), st = (inf && inf.steps) || [], out = [];
    st.forEach(function (s, i) {
      if (typeof s !== 'string' || /[…]|\.\.\."|___/.test(s)) return; var h = W.taskAudio ? taskAudio(s) : '', d = D.createElement('div'); d.innerHTML = h;
      var par = s.match(/^(.+?) = (.+)$/), sig = String(st[i + 1] || '').match(/^Significa: (.+)$/);
      [].forEach.call(d.querySelectorAll('[data-t]'), function (b) { var en = b.dataset.t.trim(); if (en.split(/\s+/).length <= 16) out.push({ en: en, pt: par ? par[2] : sig ? sig[1] : '' }); });
    });
    return out;
  }
  function aprender(t) { daTarefa(t).forEach(function (x) { var k = K(x.en); if (k && !M[k]) M[k] = [0, hoje(), Math.floor(Date.now() / 1000), null, x.en, x.pt]; }); gravar(); }
  /* nível de uma aula, pelo módulo dela (nas de listening, o nível vem escrito) */
  var ORD = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], nivel = function () { return W.NVN ? NVN.nivel() : 'A1'; }, grau = function (l) { return Math.max(0, ORD.indexOf(l)); };
  function nivelAula(n) { n = String(n || ''); var m = n.match(/\b[ABC][12]\b/g); return m ? m[m.length - 1] : /level\s*1|orienta|diagn|sons/i.test(n) ? 'A1' : /level\s*2|vocabul/i.test(n) ? 'A2' : /idioms|s[ée]ries|escrita/i.test(n) ? 'B2' : 'B1'; }
  var limpo = function (en) { return String(en).split(' / ')[0].replace(/\s*\([^)]*\)\s*$/, ''); };
  function dados(x) { var m = M[K(x.en)]; x.b = m ? m[0] : -1; x.v = m ? m[1] : 0; x.n = m ? m[3] : null; return x; }
  function idsVistas() { var A = W.EBG_VOCAB_AULAS || {}, ids = []; try { ids = (JSON.parse(localStorage.getItem('jogos:ctx')) || {}).aulas || []; } catch (e) {} return ids.filter(function (id) { return A[id]; }); }
  function daAula(id) { var a = (W.EBG_VOCAB_AULAS || {})[id]; return a ? a.w.map(function (w) { return { en: limpo(w[0]), pt: w[1], de: 'aula', lv: nivelAula(a.n) }; }).filter(function (x) { return x.en && x.en.split(/\s+/).length <= 14; }) : []; }
  function minhas() {
    var P = {}; idsVistas().forEach(function (id) { daAula(id).forEach(function (x) { var k = K(x.en); if (k && !P[k]) P[k] = x; }); });
    for (var k in M) if (!P[k] && M[k][4]) P[k] = { en: M[k][4], pt: M[k][5], de: 'check' };
    return Object.keys(P).map(function (k) { return dados(P[k]); });
  }
  function doNivel(L) { return W.NVN ? NVN.frases(L).concat(NVN.expressoes(L)).map(function (x) { return dados({ en: x.en, pt: x.pt, de: 'nivel', lv: L }); }) : []; }
  var mistura = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* mais frase do que palavra solta: 3 frases pra cada palavra */
  function fr(a) { var f = a.filter(function (x) { return /\s\S+\s/.test(x.en); }), p = a.filter(function (x) { return !/\s\S+\s/.test(x.en); }), o = []; while (f.length || p.length) { o = o.concat(f.splice(0, 3), p.splice(0, 1)); } return o; }
  /* a rodada do dia: primeiro o que está na hora de voltar, depois o que veio das aulas vistas, e completa com o nível da pessoa */
  function rodada(so) {
    var l = minhas(), h = hoje(); if (so === 'dificil') return mistura(l.filter(dificil)).slice(0, POR);
    var g = grau(nivel()), ja = {}, o = [], volta = mistura(l.filter(function (x) { return x.b >= 0 && x.v <= h; })).sort(function (a, b) { return a.b - b.b; }), novas = l.filter(function (x) { return x.b < 0; }),
      perto = fr(mistura(novas.filter(function (x) { return grau(x.lv) >= g - 1; }))), longe = fr(mistura(novas.filter(function (x) { return grau(x.lv) < g - 1; }))), casa = mistura(doNivel(nivel()).filter(function (x) { return x.b < 0; })), resto = mistura(l.filter(function (x) { return x.b >= 0 && x.v > h; }));
    function pega(a, n) { a.forEach(function (x) { var k = K(x.en); if (n > 0 && o.length < POR && !ja[k]) { ja[k] = 1; o.push(x); n--; } }); }
    pega(volta, 4); pega(perto, 3); pega(casa, POR - o.length > 2 && longe.length && !perto.length ? POR - o.length - 1 : POR); pega(longe, 1); pega(volta, POR); pega(perto, POR); pega(longe, POR); pega(resto, POR); return o;
  }
  function dificil(x) { return x.n != null && x.n < 85; }

  /* ───── nota ───── */
  var NUM = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' '), DEZ = { 30: 'thirty', 40: 'forty', 50: 'fifty', 60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety', 100: 'hundred' };
  var IGUAL = [['to', 'too', 'two'], ['for', 'four'], ['their', 'there', 'theyre'], ['your', 'youre'], ['hear', 'here'], ['see', 'sea'], ['by', 'buy', 'bye'], ['no', 'know'], ['right', 'write'], ['son', 'sun'], ['ate', 'eight'], ['one', 'won'], ['meet', 'meat'], ['week', 'weak'], ['wear', 'where'], ['would', 'wood'], ['our', 'hour'], ['ok', 'okay'], ['whos', 'whose'], ['mom', 'mum'], ['gray', 'grey']], IG = {};
  IGUAL.forEach(function (g) { g.forEach(function (w) { IG[w] = g[0]; }); });
  function pals(t) {
    return String(t).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\$(\d+)/g, '$1 dollars').replace(/%/g, ' percent ')
      .replace(/\bcan't\b|\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/\blet's\b/g, 'let us').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/'ve\b/g, ' have').replace(/\b(it|he|she|that|what|where|who|how|there|here)'s\b/g, '$1 is').replace(/\b(i|you|he|she|we|they)'d\b/g, '$1 would').replace(/\bgonna\b/g, 'going to').replace(/\bwanna\b/g, 'want to')
      .replace(/\b(\d+)\b/g, function (_, n) { n = +n; return n <= 20 ? NUM[n] : DEZ[n] || (n < 100 ? DEZ[n - n % 10] + ' ' + NUM[n % 10] : String(n)); }).replace(/'/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean).map(function (w) { return IG[w] || w; });
  }
  function dist(a, b) { var p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j; for (i = 1; i <= a.length; i++) { var q = [i]; for (j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; } return p[b.length]; }
  function nota(alvo, ditos) {
    var ws = alvo.split(/\s+/), melhor = null;
    ditos.forEach(function (d) {
      if (/\bit['’]s\b/i.test(alvo)) d = d.replace(/\bits\b/gi, "it's"); var B = pals(d), A = [], dono = []; ws.forEach(function (w, i) { pals(w).forEach(function (x) { A.push(x); dono.push(i); }); });
      if (A.join('') === B.join('')) B = A.slice();
      var n = A.length, m = B.length, T = [], i, j, igual = function (x, y) { return x === y || (x.length > 4 && dist(x, y) <= 1); };   // alinhamento na ordem da frase
      for (i = 0; i <= n; i++) { T[i] = []; for (j = 0; j <= m; j++) T[i][j] = !i || !j ? 0 : igual(A[i - 1], B[j - 1]) ? T[i - 1][j - 1] + 1 : Math.max(T[i - 1][j], T[i][j - 1]); }
      var ok = {}; i = n; j = m; while (i && j) { if (igual(A[i - 1], B[j - 1]) && T[i][j] === T[i - 1][j - 1] + 1) { ok[i - 1] = 1; i--; j--; } else if (T[i - 1][j] >= T[i][j - 1]) i--; else j--; }
      var marca = ws.map(function () { return true; }); A.forEach(function (_, i) { if (!ok[i]) marca[dono[i]] = false; });
      var ac = Object.keys(ok).length, nt = Math.max(ac === n ? 70 : 0, Math.round((ac - Math.max(0, m - n) * .34) / Math.max(1, n) * 100)); if (!melhor || nt > melhor.nota) melhor = { nota: nt, marca: marca, dito: d };
    });
    return melhor || { nota: 0, marca: ws.map(function () { return false; }), dito: '' };
  }

  /* ───── ouvir a pessoa ───── */
  var SR = W.SpeechRecognition || W.webkitSpeechRecognition, semNota = !SR, rec = null, gr = null, fluxo = null, minhaVoz = null;
  function ditar(fim) {
    var r = new SR(), t, deu = false, sai = function (o) { if (deu) return; deu = true; clearTimeout(t); rec = null; try { r.stop(); } catch (e) {} fim(o); };
    r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 5; rec = { para: function () { try { r.stop(); } catch (e) {} setTimeout(function () { sai({ nada: 1 }); }, 1500); } };
    r.onresult = function (ev) { var a = [], q = ev.results[ev.results.length - 1]; for (var i = 0; i < q.length; i++) a.push(q[i].transcript); sai({ ditos: a }); };
    r.onerror = function (ev) { sai(/not-allowed/.test(ev.error) ? { negado: 1, servico: ev.error === 'service-not-allowed' } : ev.error === 'no-speech' ? { nada: 1 } : ev.error === 'aborted' ? { nada: 1 } : { semNota: 1 }); };
    r.onend = function () { setTimeout(function () { sai({ nada: 1 }); }, 250); };
    t = setTimeout(function () { sai({ nada: 1 }); }, 12000);
    try { r.start(); } catch (e) { sai({ semNota: 1 }); }
  }
  function gravarVoz(comecou, fim) {
    if (!navigator.mediaDevices || !W.MediaRecorder) return fim({ semMic: 1 });
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
      fluxo = s; var p = [], m = new MediaRecorder(s); m.ondataavailable = function (e) { if (e.data.size) p.push(e.data); };
      m.onstop = function () { s.getTracks().forEach(function (x) { x.stop(); }); fluxo = null; gr = null; if (minhaVoz) URL.revokeObjectURL(minhaVoz); minhaVoz = URL.createObjectURL(new Blob(p, { type: m.mimeType || 'audio/mp4' })); fim({ gravou: 1 }); };
      gr = { para: function () { if (m.state !== 'inactive') m.stop(); } }; m.start(); comecou(); setTimeout(function () { if (gr) gr.para(); }, 10000);
    }, function () { fim({ semMic: 1 }); });
  }
  function calar() { if (rec) rec.para(); if (gr) gr.para(); try { speechSynthesis.cancel(); } catch (e) {} }
  function dizer(t, lento) { try { var u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = lento ? .6 : .9; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { if (W.EBG_GRAVADA) EBG_GRAVADA.toca(t, lento); } }

  var MIUDA = /^(the|a|an|is|are|am|at|on|in|of|to|and|or|my|it|i|you|he|she|we|they|be|for|do|does)$/i;

  /* ───── tela ───── */
  var o = null, R = null, atual = null;
  function tela(h) { if (!o) { o = D.createElement('div'); o.id = 'nv-fala'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Treinar falando'); D.body.appendChild(o); } o.innerHTML = h; o.classList.add('on'); D.documentElement.style.overflow = 'hidden'; }
  var X = null;   // tela de nova/pratica.js que está aberta: {volta}
  function fechar() { X = null; calar(); try { NVN.parar(); } catch (e) {} if (o) { o.classList.remove('on'); o.innerHTML = ''; } D.documentElement.style.overflow = ''; R = null; }
  /* sons: os mesmos dos jogos; o botão no alto desliga e o aparelho lembra */
  var SOM = W.EBG_SOM || { toca: function () {}, mudo: function () {} }, som = function (k, a) { try { SOM.toca(k, a); } catch (e) {} }; try { if (localStorage.getItem('nv_som_fala') === '0') SOM.mudo(true); } catch (e) {}
  var topo = function (p) { return '<div class="fl-t"><button type="button" class="fl-v" data-fl="sair">' + ic('esq') + 'Voltar</button>' + (p == null ? '<span class="fl-x"></span>' : '<span class="fl-b"><i style="width:' + p + '%"></i></span>') + '<button type="button" class="fl-s" data-fl="mudo" aria-pressed="' + !SOM.mudo() + '" aria-label="Sons">' + ic(SOM.mudo() ? 'mudo' : 'som') + '</button></div>'; };
  var B = null;   // biblioteca aberta: {lv, aba, g}
  function inicio() {
    B = X = null; tela(topo() + '<div class="fl-m"><p class="nv-day">Abrindo suas frases…</p></div>');
    Promise.all([carregar(), aulasDados()]).then(function () {
      if (!o || !o.classList.contains('on') || R || B || X) return; var l = minhas(), df = l.filter(dificil).length, bem = l.filter(function (x) { return x.b >= 1 && !dificil(x); }).length, na = idsVistas().length;
      tela(topo() + '<div class="fl-m">' + ic('falar', 0, 'fl-g') + '<h1>Treinar falando</h1><p>' + (na ? 'Suas aulas e o nível ' + nivel() : 'Nível ' + nivel()) + '</p>'
        + '<div class="fl-n"><span><b>' + (l.length || doNivel(nivel()).length) + '</b>' + (l.length ? 'frases suas' : 'frases do nível') + '</span><span><b>' + bem + '</b>já saem bem</span><span><b>' + df + '</b>pra melhorar</span></div>'
        + '<button type="button" class="nv-btn fl-c" data-fl="comecar">' + ic('microfone', 1) + 'Começar</button><div class="fl-2"><button type="button" data-fl="bib">' + ic('livros') + 'Biblioteca</button>' + (df ? '<button type="button" data-fl="dificil">' + ic('alvo') + 'Só as difíceis</button>' : '') + '</div>' + (W.EBG_PRATICA ? EBG_PRATICA.cartoes() : '') + '</div>');
    });
  }

  /* ───── biblioteca: das aulas, frases, expressões e palavras, de cada nível ───── */
  var BANCO = {}, ABAS = [['aulas', 'Das aulas'], ['frases', 'Frases'], ['expr', 'Expressões'], ['pal', 'Palavras']];
  function banco(L) {
    if (BANCO[L]) return Promise.resolve(BANCO[L]);
    var pega = function () { return (W.EBG_BANCO || []).filter(function (g) { return g[0] === L; }).map(function (g) { return { t: g[1], l: g[2].split('|').map(function (x) { var i = x.indexOf('='); return { en: limpo(x.slice(0, i)), pt: x.slice(i + 1), lv: L }; }).filter(function (x) { return x.en && x.pt; }) }; }); }, g = pega();
    if (g.length) return Promise.resolve(BANCO[L] = g);
    return new Promise(function (ok) { var s = D.createElement('script'); s.src = 'vocab/banco-' + L.toLowerCase() + '.js?v=2'; s.onload = s.onerror = function () { var g = pega(); if (g.length) BANCO[L] = g; ok(g); }; D.head.appendChild(s); });
  }
  function grupos() {
    var A = W.EBG_VOCAB_AULAS || {}, L = B.lv;
    if (B.aba === 'aulas') return Promise.resolve(idsVistas().slice().reverse().map(function (id) { return { t: A[id].t, s: nivelAula(A[id].n), l: daAula(id) }; }).filter(function (g) { return g.l.length; }).sort(function (a, b) { return grau(b.s) - grau(a.s); }));
    if (B.aba === 'expr') return Promise.resolve([{ t: 'Expressões do ' + L, l: NVN.expressoes(L) }]); if (B.aba === 'pal') return banco(L);
    var P = EBG_TAREFAS.PACOTES, F = (W.NVFR || {}).FR || {}; return Promise.resolve(Object.keys(L === 'A1' ? P : F).map(function (k) { return { t: k, l: L === 'A1' ? P[k].f.map(function (x) { return { en: x[0], pt: x[1] }; }) : NVN.pares(F[k][L]) }; }));
  }
  function bib(lv, aba, g) {
    B = { lv: lv || nivel(), aba: aba || (idsVistas().length ? 'aulas' : 'frases'), g: g == null ? -1 : g }; R = null; var eu = B;
    aulasDados().then(grupos).then(function (gs) {
      if (B !== eu) return; B.gs = gs; if (B.aba === 'expr') B.g = 0; var at = gs[B.g], h = '';
      if (at) {
        var l = at.l.map(dados); h = '<h2 class="fl-bt">' + E(at.t) + '</h2><button type="button" class="nv-btn fl-c" data-fl="treina">' + ic('microfone', 1) + 'Treinar ' + (l.length > POR ? POR + ' agora' : 'agora') + '</button><div class="fl-li">' + l.map(function (x) { return '<button type="button" class="fl-i" data-fl="w" data-w="' + E(x.en) + '"><i class="fl-d ' + (x.b < 0 ? '' : x.n != null && x.n < 85 ? 'qs' : 'ok') + '"></i><span><b lang="en">' + E(x.en) + '</b><small>' + E(x.pt || '') + '</small></span>' + ic('som') + '</button>'; }).join('') + '</div>';
      } else h = gs.length ? '<div class="fl-li g">' + gs.map(function (x, i) { var l = x.l.map(dados), n = l.filter(function (y) { return y.b >= 1 && !dificil(y); }).length; return '<button type="button" class="fl-i" data-fl="grupo:' + i + '"><span><b>' + E(x.t) + '</b><small>' + (x.s ? x.s + ' · ' : '') + n + ' de ' + l.length + '</small></span><em style="--p:' + Math.round(n / l.length * 100) + '%"></em>' + ic('dir') + '</button>'; }).join('') + '</div>' : '<div class="fl-vz"><p>' + (B.aba === 'aulas' ? 'As frases de cada aula entram aqui quando você assiste.' : 'Sem internet agora. Tente de novo.') + '</p>' + (B.aba === 'aulas' ? '<button type="button" class="nv-btn fl-c" data-fl="aulas">Ir pras aulas</button>' : '') + '</div>';
      var rol = o && o.scrollTop; tela(topo() + '<div class="fl-bb"><h1>Biblioteca</h1><div class="fl-ab" role="tablist">' + ABAS.map(function (x) { return '<button type="button" role="tab" aria-selected="' + (x[0] === B.aba) + '" data-fl="aba:' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' + (B.aba === 'aulas' ? '' : '<div class="fl-nv" role="group" aria-label="Nível">' + ORD.map(function (n) { return '<button type="button" aria-pressed="' + (n === B.lv) + '" data-fl="lv:' + n + '">' + n + '</button>'; }).join('') + '</div>') + h + '</div>'); if (o) o.scrollTop = at || !rol ? 0 : rol;
    });
  }
  /* treina um grupo: o que está pra voltar, depois o que é novo */
  function treinar(l) { var h = hoje(); l = mistura(l.map(dados)); var a = l.filter(function (x) { return x.b >= 0 && x.v <= h; }), b = l.filter(function (x) { return x.b < 0; }), c = l.filter(function (x) { return x.b >= 0 && x.v > h; }); montar(a.concat(b, c).slice(0, POR)); }
  var TIPO = { leia: ['Leia em voz alta', 1], como: ['Como se diz em inglês?', 0], ouca: ['Ouça e repita', 0] };
  /* frase nova: primeiro ouve ou lê; traduzir de cabeça só o que a pessoa já viu */
  function tipos(l) { var c = ['ouca', 'leia', 'como'], g = Math.floor(Math.random() * 3); return l.map(function (x, i) { var t = c[(i + g) % 3]; if (t === 'como' && (!x.pt || x.b < 0 && x.de !== 'aula' && x.de !== 'check')) t = i % 2 ? 'leia' : 'ouca'; return { x: x, t: t }; }); }
  function montar(l, op) { if (!l.length) return inicio(); alvoBib = B; B = null; R = { op: op, fila: op ? l.map(function (x) { return { x: x, t: op.t }; }) : tipos(l), i: 0, tot: l.length, notas: [], pal: {}, seq: 0, voz: Math.random() < .5 ? 'f' : 'm' }; mostrar(); }
  var alvoBib = null;
  function comecar(so) { alvoBib = X = null; montar(rodada(so)); }
  function mostrar() {
    var q = R.fila[R.i]; if (!q) return final(); atual = q; q.fase = ''; if (W.EBG_GRAVADA) EBG_GRAVADA.voz(R.i % 2 ? (R.voz === 'f' ? 'm' : 'f') : R.voz);
    var x = q.x, h = q.t === 'como' ? '<h2>' + E(x.pt) + '</h2>' : q.t === 'leia' ? '<h2 lang="en">' + E(x.en) + '</h2>' : '<button type="button" class="fl-o" data-fl="ouvir" aria-label="Ouvir">' + ic('som', 1) + '</button>' + (x.pt ? '<p class="pt">' + E(x.pt) + '</p>' : '');
    tela(topo(Math.round(R.i / R.fila.length * 100)) + '<div class="fl-m q"><span class="fl-k">' + (R.op ? R.op.k : TIPO[q.t][0]) + '</span>' + (R.op ? '<p class="fl-op">' + R.op.p + '</p>' : '') + '<div class="fl-f">' + h + '</div><div class="fl-r" aria-live="polite"></div><div class="fl-a"><button type="button" class="fl-mic" data-fl="mic" aria-label="Falar">' + ic('microfone', 1) + '</button><small>Toque e fale</small></div>' + (R.op ? '<div class="fl-2">' + (q.t === 'como' ? '<button type="button" data-fl="ver">' + ic('livro') + 'Ver a frase</button>' : '<button type="button" data-fl="ouvir">' + ic('som', 1) + 'Ouvir</button>') + '<button type="button" data-fl="proxima">Pular</button></div>' : '') + '</div>');
    if (q.t === 'ouca') dizer(x.en);
  }
  var mic = function (on, tx) { var b = o.querySelector('.fl-mic'), s = o.querySelector('.fl-a small'); if (b) b.classList.toggle('on', on); if (s) s.textContent = tx; };
  function falar() {
    if (rec) return rec.para(); if (gr) return gr.para(); som('escolhe'); try { speechSynthesis.cancel(); } catch (e) {} var q = atual;
    if (semNota) return gravarVoz(function () { mic(true, 'Gravando. Toque pra parar'); }, function (r) { if (q !== atual || !R) return; if (r.semMic) return aviso('Libere o microfone deste site pra treinar falando.', 1); comparar(q); });
    mic(true, 'Pode falar'); ditar(function (r) {
      if (q !== atual || !R) return; mic(false, 'Toque e fale');
      if (r.ditos) return resultado(q, nota(q.x.en, r.ditos)); if (r.nada) return aviso('Não ouvi nada. Toque e fale mais perto.'); if (r.negado && !r.servico) return aviso('Libere o microfone deste site e toque de novo.', 1);
      semNota = true; aviso('Aqui o celular não dá nota. Grave sua voz e compare. Pra ter nota, abra pelo Safari ou Chrome.', 1);
    });
  }
  function aviso(t, pular) { mic(false, 'Toque e fale'); var r = o.querySelector('.fl-r'); if (r) r.innerHTML = '<p>' + E(t) + '</p>' + (pular ? '<button type="button" class="fl-l" data-fl="proxima">Pular esta</button>' : ''); }
  function frase(x, marca) { return '<p class="en" lang="en">' + x.en.split(/\s+/).map(function (w, i) { return marca ? '<b class="' + (marca[i] ? 'ok' : 'no') + '">' + E(w) + '</b>' : E(w); }).join(' ') + '</p>' + (x.pt ? '<p class="pt">' + E(x.pt) + '</p>' : ''); }
  function acoes(n) { return '<div class="fl-2"><button type="button" data-fl="ouvir">' + ic('som', 1) + 'Ouvir</button><button type="button" data-fl="lento">' + ic('som') + 'Devagar</button>' + (n ? '<button type="button" data-fl="denovo">' + ic('repetir') + 'De novo</button>' : '') + '</div>'; }
  function resultado(q, r) {
    q.r = r; q.fase = 'r'; R.seq = r.nota >= 85 ? (R.seq || 0) + 1 : 0; som(r.nota >= 85 ? (R.seq >= 3 ? 'sobe' : 'certo') : r.nota >= 60 ? 'conta' : 'errado'); q.x.en.split(/\s+/).forEach(function (w, i) { if (!r.marca[i]) { w = w.replace(/^[^\w']+|[^\w']+$/g, ''); if (w.length > 1 && !MIUDA.test(w)) R.pal[w.toLowerCase()] = w; } });
    var c = r.nota >= 85 ? 'ok' : r.nota >= 60 ? 'qs' : 'no', t = r.nota >= 85 ? 'Muito bom' : r.nota >= 60 ? 'Quase lá' : 'Vamos de novo';
    o.querySelector('.fl-m').innerHTML = '<span class="fl-k">' + (R.seq >= 2 ? ic('fogo', 1) + R.seq + ' seguidas' : R.op ? R.op.k : TIPO[q.t][0]) + '</span><div class="fl-nt ' + c + '" style="--p:' + r.nota + '%"><b>' + r.nota + '</b></div><h3>' + t + '</h3>' + frase(q.x, r.marca) + (r.nota < 85 && r.dito ? '<p class="ent">Entendi: <span lang="en">' + E(r.dito) + '</span></p>' : '') + acoes(1) + '<button type="button" class="nv-btn fl-c" data-fl="proxima">Próxima</button>';
  }
  function comparar(q) {
    q.fase = 'c'; o.querySelector('.fl-m').innerHTML = '<span class="fl-k">Compare</span>' + frase(q.x) + '<div class="fl-2"><button type="button" data-fl="eu">' + ic('microfone', 1) + 'Minha voz</button><button type="button" data-fl="ouvir">' + ic('som', 1) + 'A voz certa</button></div><h3>Como saiu?</h3><div class="fl-3"><button type="button" data-fl="n40">Diferente</button><button type="button" data-fl="n70">Parecido</button><button type="button" data-fl="n95">Igual</button></div><button type="button" class="fl-l" data-fl="denovo">Gravar de novo</button>';
    var a = new Audio(minhaVoz); a.play().catch(function () {});
  }
  function proxima() {
    var q = atual; if (q.r) { R.notas.push(q.r.nota); marcar(q.x, q.r.nota); try { if (W.EBG_VOCAB && q.x.en.split(/\s+/).length <= 3) EBG_VOCAB.marcar(q.x.en, q.r.nota >= 60); } catch (e) {} if (q.r.nota < 60 && !q.volta && R.fila.length < R.tot + 3) R.fila.push({ x: q.x, t: 'ouca', volta: 1 }); }
    R.i++; mostrar();
  }
  function final() {
    if (R.op) { var fim = R.op.fim; R = null; return fim(); }   // passo de uma prática guiada: quem chamou diz o que vem depois
    var n = R.notas, md = n.length ? Math.round(n.reduce(function (a, b) { return a + b; }, 0) / n.length) : 0, p = Object.keys(R.pal).map(function (k) { return R.pal[k]; }).slice(0, 10); if (n.length) { feito(); som('vitoria'); }
    tela(topo(100) + '<div class="fl-m">' + (n.length ? '<div class="fl-nt ' + (md >= 85 ? 'ok' : md >= 60 ? 'qs' : 'no') + '" style="--p:' + md + '%"><b>' + md + '</b></div><h1>' + (md >= 85 ? 'Mandou bem!' : 'Treino feito') + '</h1>' : '<h1>Treino encerrado</h1>') + (p.length ? '<p>Toque pra ouvir as palavras pra melhorar</p><div class="fl-p">' + p.map(function (w) { return '<button type="button" lang="en" data-fl="w" data-w="' + E(w) + '">' + E(w) + '</button>'; }).join('') + '</div>' : n.length ? '<p>Todas as palavras saíram certas.</p>' : '') + '<button type="button" class="nv-btn fl-c" data-fl="comecar">Treinar mais</button><button type="button" class="fl-l" data-fl="sair">Sair</button></div>'); R.fim = 1;
  }
  /* terminou o treino: marca a tarefa do checklist sozinha */
  function feito() { try { MI_APP.marcarDia(); } catch (e) {} if (doCheck) { var q = doCheck; doCheck = null; if (!((W._ctxChecked || {})[q.key] || [])[q.i]) { W._curTask = q; try { taskDone(); } catch (e) {} } return; } var T = W.CTX_TASKS || {}, C = W._ctxChecked || {}, el = D.querySelector('#mar-tasks-list'), k = alvo; if (!k) return; var i = (T[k] || []).map(function (t) { return t._fam; }).indexOf('fala'); alvo = ''; if (i < 0 || (C[k] || [])[i]) return; W._curTask = { key: k, i: i }; try { taskDone(); } catch (e) {} }
  var alvo = '', doCheck = null;
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-fl]'); if (!b) return; var a = b.dataset.fl;
    if (!/^(mic|ouvir|lento|w|eu)$/.test(a)) som(a === 'proxima' ? 'passa' : 'toque');
    if (a === 'mudo') { var m = !SOM.mudo(); SOM.mudo(m); try { localStorage.setItem('nv_som_fala', m ? '0' : '1'); } catch (x) {} b.innerHTML = ic(m ? 'mudo' : 'som'); b.setAttribute('aria-pressed', !m); return som('toque'); }
    if (a === 'sair') { if (X) { R = null; calar(); try { NVN.parar(); } catch (x) {} return X.volta(); } if (R && !R.fim) { R = null; calar(); return alvoBib ? bib(alvoBib.lv, alvoBib.aba, alvoBib.g) : inicio(); } if (B) return B.g >= 0 && B.aba !== 'expr' ? bib(B.lv, B.aba) : inicio(); return fechar(); }
    if (a === 'bib') return bib(); if (a === 'treina') return treinar(B.gs[B.g].l); var p = a.split(':'); if (p[0] === 'aba') return bib(B.lv, p[1]); if (p[0] === 'lv') return bib(p[1], B.aba); if (p[0] === 'grupo') return bib(B.lv, B.aba, +p[1]); if (a === 'aulas') { fechar(); return NV.go('modulos'); }
    if (a === 'comecar' || a === 'dificil') { if (W.EBG_GRAVADA) EBG_GRAVADA.para(); return comecar(a); } if (a === 'mic') return falar(); if (a === 'ouvir') return dizer(atual.x.en); if (a === 'lento') return dizer(atual.x.en, 1); if (a === 'w') return dizer(b.dataset.w);
    if (a === 'ver') { b.outerHTML = '<button type="button" data-fl="ouvir">' + ic('som', 1) + 'Ouvir</button>'; o.querySelector('.fl-r').innerHTML = '<p class="en" lang="en">' + E(atual.x.en) + '</p>'; return; } if (a === 'denovo') { atual.r = null; return mostrar(); } if (a === 'proxima') return proxima(); if (a === 'eu') { calar(); return void new Audio(minhaVoz).play().catch(function () {}); }
    if (/^n\d/.test(a)) { atual.r = { nota: +a.slice(1), marca: [] }; return proxima(); }
  });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && o && o.classList.contains('on')) fechar(); });
  D.addEventListener('visibilitychange', function () { if (D.hidden && R) calar(); });

  /* peças que nova/pratica.js usa: a mesma tela, os mesmos sons e a mesma memória. O que não é frase fica em M com chave _nome (as frases nunca têm _) */
  function le(k) { var e = M['_' + k]; return e ? e[0] : null; } function guarda(k, v) { M['_' + k] = [v, 0, Math.floor(Date.now() / 1000)]; gravar(); }
  function marcaTarefa(ct) { try { MI_APP.marcarDia(); } catch (e) {} if (!ct || ((W._ctxChecked || {})[ct.key] || [])[ct.i]) return; W._curTask = ct; try { taskDone(); } catch (e) {} }
  function abrir(chave) { X = null; doCheck = null; alvo = chave || ''; R = null; alvoBib = null; inicio(); }
  /* treina só as frases de uma tarefa; no fim marca essa tarefa */
  function com(l, ct) { alvo = ''; doCheck = ct || null; alvoBib = null; if (W.EBG_GRAVADA) EBG_GRAVADA.para(); carregar(); B = null; montar(l.slice(0, POR).map(dados)); }
  /* treina o que uma aula ensina (botão dentro da aula) */
  function aula(id) { X = null; alvo = ''; doCheck = null; alvoBib = null; return Promise.all([carregar(), aulasDados()]).then(function () { var l = daAula(id); if (l.length) treinar(l); return l.length; }); }
  W.EBG_TREINO = { aula: aula, temAula: function (id) { return aulasDados().then(function () { return daAula(id).length; }); }, biblioteca: function (lv, aba) { doCheck = null; alvo = ''; bib(lv, aba); }, com: com, abrir: abrir, fechar: fechar, minhas: minhas, nota: nota, pals: pals, base: { E: E, K: K, tela: tela, topo: topo, som: som, le: le, guarda: guarda, carregar: function () { return Promise.all([carregar(), aulasDados()]); }, inicio: inicio, treina: function (l, ct, op) { B = null; alvoBib = null; doCheck = ct || null; alvo = ''; montar(l.slice(0, POR).map(dados), op); }, dizer: dizer, mistura: mistura, doNivel: doNivel, idsVistas: idsVistas, daAula: daAula, grau: grau, admin: admin, ORD: ORD, SR: SR, gravarVoz: gravarVoz, calar: calar, voz: function () { return minhaVoz; }, rec: function (r) { rec = r; }, marcaTarefa: marcaTarefa, pronto: function () { return lido; }, refazLista: refazLista, modo: function (x) { X = x; if (x) { R = null; B = null; } }, corpo: function () { return o; } }, aprender: aprender, daTarefa: daTarefa };

  /* ───── checklist: aprende com o que foi marcado e ganha a tarefa de fala ───── */
  aulasDados(); var tinha = 0;
  setTimeout(function () { carregar().then(aulasDados).then(function () {   // primeira vez: a lista do dia já estava na tela antes de as frases chegarem
    if (tinha || minhas().length < 4 || !W.renderMarTasks || (o && o.classList.contains('on'))) return; refazLista(); }); }, 2500);
  function refazLista() { var k = 'Em Casa'; try { k = JSON.parse(localStorage.getItem('mi_ctx')).k || k; } catch (e) {} renderMarTasks(k); var tt = $('mar-ctx-title'), ch = [].filter.call(D.querySelectorAll('.ctx-chip'), function (c) { return c.dataset.k === k; })[0]; if (tt && ch && !D.body.classList.contains('mi-beg')) tt.textContent = 'Tarefas de hoje · ' + (ch.innerText.trim() || k).replace(/\s+/g, ' '); }
  var ck = W.chkMarTask; if (ck) { W.chkMarTask = function (el, k, i) { var r = ck.apply(this, arguments); try { if ((_ctxChecked[k] || [])[i]) aprender(CTX_TASKS[k][i]); } catch (e) {} return r; }; W.chkMarTask._gm = ck._gm; }
  var td = W.taskDone; if (td) W.taskDone = function () { var c = W._curTask; try { if (c) aprender((CTX_TASKS[c.key] || [])[c.i]); } catch (e) {} return td.apply(this, arguments); };
  var ml = W.miLink; W.miLink = function (u) { if (u === '#fala') return abrir(W._curTask && W._curTask.key); return ml && ml.apply(this, arguments); };
  var T = W.EBG_TAREFAS, ge = T && T.gerar;
  if (ge) T.gerar = function (lugar, tempo) {
    var l = ge.apply(this, arguments), L = T.LUGARES[lugar]; if (tempo < 5 || !L || L.v < 1 || L.s < 1) return l; tinha = 1;
    return l.concat({ icon: '🎤', title: 'Treinar falando', sub: 'Das suas aulas e do nível ' + nivel() + (L.v === 1 ? ' · fale baixinho' : ''), _mn: 3, _kind: 'fala', _fam: 'fala', _id: 'fala', mn: 3,
      info: { why: 'Falar o que você já viu é o que faz a frase sair na hora da conversa.', steps: ['Abra o treino e toque no microfone', 'Leia, traduza ou repita cada frase falando', 'As que não saírem bem voltam pra você treinar de novo'], links: [{ t: 'Começar o treino de fala', u: '#fala' }] } });
  };
})();
