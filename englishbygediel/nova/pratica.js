/* ÁREA NOVA · práticas do nível (28/12: "É por nível também, mas pode fazer tudo, um de cada vez").
   Moram dentro do Treinar falando (nova/fala.js), com a mesma tela, os mesmos sons e a mesma memória, e entram no checklist como tarefa.
   Debates: duas pessoas defendem lados diferentes, o aluno escolhe o seu e fala (nova/conteudo/debates.txt). Sem IA: conta o tempo, as palavras e as expressões do nível que ele usou.
   História em episódios: a mesma história em seis níveis (nova/conteudo/historia.txt). O próximo episódio abre quando a pessoa termina o de agora. */
(function () {
  'use strict';
  var W = window, D = document, ic = W.NV && NV.ic, T = W.EBG_TREINO, F = T && T.base, OUV = W.EBG_OUVIR; if (!F || !OUV || !W.NVN) return;
  var E = F.E, som = F.som, ORD = F.ORD, CT = null;   // CT: tarefa do checklist que trouxe a pessoa
  var pagina = function (t, h, p) { F.tela(F.topo(p) + '<div class="fl-bb">' + (t ? '<h1>' + t + '</h1>' : '') + h + '</div>'); var o = F.corpo(); if (o) o.scrollTop = 0; };
  var niveis = function (k, L) { return '<div class="fl-nv" role="group" aria-label="Nível">' + ORD.map(function (n) { return '<button type="button" aria-pressed="' + (n === L) + '" data-pt="' + k + ':' + n + '">' + n + '</button>'; }).join('') + '</div>'; };
  /* ───── a vez de cada prática no checklist (28/12: "conforme elas forem voltando, elas podem fazer essas atividades ali também") ─────
     A lista do dia guarda qual episódio ou debate mostrou, pra não trocar debaixo do certinho; no outro dia, ou quando a pessoa muda o tempo, vem o próximo que falta.
     Marca como feita só o que a pessoa terminou: pelo checklist ou direto no Treinar falando, dá no mesmo. */
  var MIN = { historia: [7, 7, 6, 6, 6, 6], debate: [5, 5, 5, 5, 6, 7], ditado: [6, 6, 6, 6, 6, 6], profissao: [6, 6, 5, 5, 5, 5] };   // minutos por nível, estimados com o áudio, o texto, as perguntas e a fala de cada uma
  var ULT = '', dn = function () { return Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5); };
  function caixa() { var m = 10, c = F.le('chk'); try { m = JSON.parse(localStorage.getItem('mi_tempo')).m || m; } catch (e) {} return c && c.d === dn() && c.m === m ? c : { d: dn(), m: m, i: {}, f: {}, o: {} }; }
  function acabou(id, L, n) { return id === 'historia' ? hv(L) >= n : id === 'debate' ? !!feitos()[chaveD(L, n)] : id === 'profissao' ? !!(W.EBG_MEUTRAB && EBG_MEUTRAB.feito(L)) : false; }
  function falta(id, L) { var n = 1, t = { historia: 6, debate: (DB[L] || []).length, ditado: 1, profissao: 1 }[id]; while (n <= t && acabou(id, L, n)) n++; return n <= t ? n : 0; }
  /* que episódio ou debate esta lista mostra (0: já fez tudo do nível) */
  function daVez(id, L, lugar) {
    ULT = lugar; var c = caixa(), k = L + '|' + lugar + '|' + id, n = c.i[k]; if (n && !(acabou(id, L, n) && c.f[k] !== n)) return n;
    n = falta(id, L); if (n && F.pronto()) { c.i[k] = n; F.guarda('chk', c); } return n;
  }
  /* quem vem na frente hoje: história e debate se revezam; a cada três dias, ditado ou profissão */
  function ordem(L) {
    var c = caixa(); if (c.o[L]) return c.o[L]; var f = feitos(), n = hv(L) + (DB[L] || []).filter(function (x, i) { return f[chaveD(L, i + 1)]; }).length, o = n % 2 ? ['debate', 'historia'] : ['historia', 'debate'], d = dn() % 6;
    o = d === 2 ? ['ditado'].concat(o, 'profissao') : d === 5 ? ['profissao'].concat(o, 'ditado') : o.concat('ditado', 'profissao'); if (F.pronto()) { c.o[L] = o; F.guarda('chk', c); } return o;
  }
  function fez(id, n, L) {
    var c = CT, k = c ? c.key : ULT, l = (W.CTX_TASKS || {})[k] || [], vale = function (t) { return t && t._id === id && t._nv === L && (n == null || t._n === n); }, i = c && vale(l[c.i]) ? c.i : l.map(vale).indexOf(true);
    if (i < 0) return F.marcaTarefa(null); CT = null; var x = caixa(); x.f[L + '|' + k + '|' + id] = l[i]._n; F.guarda('chk', x); F.marcaTarefa({ key: k, i: i });
  }
  /* a lista pode ter sido montada antes de a memória da pessoa chegar */
  setTimeout(function () { F.carregar().then(function () { var o = F.corpo(); if (!ULT || !W.renderMarTasks || (o && o.classList.contains('on'))) return; if (((W.CTX_TASKS || {})[ULT] || []).some(function (t) { return t._n && t._n !== daVez(t._id, t._nv, ULT); }) || !caixa().o[NVN.nivel()]) F.refazLista(); }); }, 2700);
  /* capa de livro: a imagem é o botão, com o título dentro (28/12: "uma capa para cada história, como se fosse um livro que a gente está lendo") */
  var capa = function (ac, img, t, ok, fechada, sub) { return '<button type="button" class="cp" data-pt="' + ac + '"' + (fechada ? ' disabled' : '') + '><span class="cp-i"><img src="nova/img/capas/' + img + '.webp" alt="" loading="lazy" width="480" height="720" onerror="this.remove()"><b lang="en">' + E(t) + '</b>' + (ok ? '<em class="ok">' + ic('check') + '</em>' : fechada ? '<em>' + ic('cadeado', 1) + '</em>' : '') + '</span>' + (sub ? '<small>' + E(sub) + '</small>' : '') + '</button>'; };
  /* perguntas depois de ouvir: uma de cada vez, com som e a certa sempre à mostra */
  function perguntas(el, q, fim) {
    var i = 0, ac = 0; (function uma() {
      var x = q[i], o = OUV.ops(x); el.innerHTML = '<h2 class="fl-bt"' + (/[?].*[ãõçáéíóú]|^(Qu|O que|De |Por que|Há |On|Co)/.test(x[0]) ? '' : ' lang="en"') + '>' + E(x[0]) + '</h2><div class="fl-li">' + o.ops.map(function (t, n) { return '<button type="button" class="fl-i pt-o" data-n="' + n + '"><span><b>' + E(t) + '</b></span></button>'; }).join('') + '</div><small class="pt-c">' + (i + 1) + ' de ' + q.length + '</small>';
      el.onclick = function (e) {
        var b = e.target.closest('.pt-o'); if (!b || el._t) return; var ok = +b.dataset.n === o.c; if (ok) ac++; som(ok ? 'certo' : 'errado'); b.classList.add(ok ? 'ok' : 'no'); el.querySelectorAll('.pt-o')[o.c].classList.add('ok');
        el._t = setTimeout(function () { el._t = 0; if (!el.isConnected) return; if (++i < q.length) return uma(); el.onclick = null; fim(ac); }, ok ? 800 : 1700);
      };
    })();
  }

  /* ───── história em episódios ───── */
  var HT = ['The Wrong Backpack', 'The Café', 'The Key', 'Mr. Webb', 'The Storm', 'Ten Past Four'], H = null;
  var hv = function (L) { return ((F.le('hist') || {})[L]) || 0; };   // quantos episódios a pessoa terminou nesse nível
  function historia(L) {
    H = { L: L || (H && H.L) || NVN.nivel(), n: 0 }; L = H.L; F.modo({ volta: sai }); var n = hv(L), livre = F.admin();
    pagina('Ten Past Four', '<p>Leo chega de mochila trocada numa cidade em que o relógio parou.</p>' + niveis('hist', L) + '<div class="cp-g">' + HT.map(function (t, i) { var ab = livre || i <= n; return capa('ep:' + (i + 1), 'h' + (i + 1), t, i < n, !ab); }).join('') + '</div>');
  }
  function episodio(n) {
    var L = H.L; H.n = n; F.modo({ volta: function () { historia(L); } }); pagina('', '<p>Abrindo o episódio…</p>');
    OUV.carrega('historia-' + L.toLowerCase() + '-' + n).then(function (d) {
      if (!H || H.n !== n || H.L !== L) return; if (!d) return pagina('', '<div class="fl-vz"><p>Sem internet agora. Tente de novo.</p></div>');
      pagina('', '<span class="fl-k">Episódio ' + n + ' · ' + L + '</span><h1 lang="en">' + HT[n - 1] + '</h1>' + OUV.html(d) + '<div class="pt-q"><button type="button" class="nv-btn fl-c" data-pt="perg">Já ouvi</button></div>'); H.d = d;
      var b = F.corpo().querySelector('[data-ov=ler]'); if (b) b.click();
    });
  }
  function fimEp(ac) {
    var L = H.L, n = H.n, m = F.le('hist') || {}; if ((m[L] || 0) < n) { m[L] = n; F.guarda('hist', m); } som(ac === 3 ? 'vitoria' : 'sobe'); fez('historia', n, L); var q = F.corpo().querySelector('.pt-q');
    q.innerHTML = '<h2 class="fl-bt">' + (ac === 3 ? 'Entendeu tudo!' : ac + ' de 3') + '</h2><button type="button" class="nv-btn fl-c" data-pt="falaep">' + ic('microfone', 1) + 'Falar frases do episódio</button><div class="fl-2">' + (n < 6 ? '<button type="button" data-pt="ep:' + (n + 1) + '">' + ic('play', 1) + 'Próximo episódio</button>' : '') + '<button type="button" data-pt="ouvede">' + ic('repetir') + 'Ouvir de novo</button></div>'; q.scrollIntoView({ block: 'center' });
  }
  /* frases curtas do episódio, primeiro o que as pessoas dizem */
  function falaEp() { var n = H.n, l = []; H.d.f.forEach(function (x) { x[1].match(/[^.!?]+[.!?]+/g).forEach(function (s) { s = s.trim(); var c = s.split(/\s+/).length; if (c >= 3 && c <= (H.L < 'B' ? 8 : 13)) l.push([x[0] === 'N' ? 1 : 0, { en: s, pt: '', de: 'hist' }]); }); }); l = F.mistura(l).sort(function (a, b) { return a[0] - b[0]; }).slice(0, 6).map(function (x) { return x[1]; }); F.modo({ volta: function () { episodio(n); } }); F.treina(l); }

  /* ───── debates: ouve os dois lados, escolhe o seu, defende falando e responde a uma provocação ───── */
  var DB = W.EBG_DEBATES || {}, G = null, ALVO = { A1: 10, A2: 20, B1: 30, B2: 45, C1: 60, C2: 90 }, INI = {
    A1: 'I like … because …=Eu gosto de … porque …|For me, … is better.=Pra mim, … é melhor.|I don\'t like …=Eu não gosto de …|It is good because …=É bom porque …',
    A2: 'I prefer … because …=Eu prefiro … porque …|I think …=Eu acho …|I don\'t agree.=Eu não concordo.|The best thing is …=A melhor coisa é …',
    B1: 'In my opinion, …=Na minha opinião, …|For example, …=Por exemplo, …|I agree that …, but …=Concordo que …, mas …|If I had to choose, …=Se eu tivesse que escolher, …',
    B2: 'As far as I\'m concerned, …=No que me diz respeito, …|What worries me is …=O que me preocupa é …|That\'s a fair point, but …=É um bom ponto, mas …|On the other hand, …=Por outro lado, …',
    C1: 'I\'d argue that …=Eu diria que …|What it comes down to is …=No fim, a questão é …|I see where you\'re coming from, but …=Entendo o seu lado, mas …|That may well be true, yet …=Pode até ser verdade, mas …',
    C2: 'I\'d go so far as to say …=Eu chegaria a dizer …|Granted, …=Admito, …|That rather misses the point.=Isso foge um pouco da questão.|Let me put it another way.=Deixa eu dizer de outro jeito.' };
  var feitos = function () { return F.le('deb') || {}; }, chaveD = function (L, n) { return L + n; };
  function debates(L) {
    G = { L: L || (G && G.L) || NVN.nivel() }; L = G.L; F.modo({ volta: sai }); var f = feitos();
    pagina('Debates', '<p>Escolha uma pergunta e defenda o seu lado falando.</p>' + niveis('deb', L) + '<div class="cp-g d">' + (DB[L] || []).map(function (x, i) { return capa('dn:' + (i + 1), 'd-' + L.toLowerCase() + '-' + (i + 1), x[0], f[chaveD(L, i + 1)], 0, x[1]); }).join('') + '</div>');
  }
  function debate(n) {
    var L = G.L, x = DB[L][n - 1]; G = { L: L, n: n, tot: 0, pal: 0, usou: {} }; F.modo({ volta: function () { debates(L); } }); pagina('', '<p>Abrindo o debate…</p>');
    OUV.carrega('debate-' + L.toLowerCase() + '-' + n).then(function (d) {
      if (!G || G.n !== n || G.L !== L) return; if (!d) return pagina('', '<div class="fl-vz"><p>Sem internet agora. Tente de novo.</p></div>'); G.d = d;
      pagina('', '<span class="fl-k">Debate · ' + L + '</span><h1 lang="en">' + E(x[0]) + '</h1>' + (x[1] ? '<p>' + E(x[1]) + '</p>' : '') + OUV.html(d) + '<h2 class="fl-bt">Qual é o seu lado?</h2><div class="pt-l">' + ['F', 'M'].map(function (k, i) { return '<button type="button" lang="en" data-pt="lado:' + (i + 1) + '">' + E(d.n[k]) + '</button>'; }).join('') + '</div>');
      if (L < 'B2') { var b = F.corpo().querySelector('[data-ov=ler]'); if (b) b.click(); }
    });
  }
  function nucleo(s) { return T.pals(s.replace(/…/g, ' ')).join(' '); }
  function achou(ini, dito) { var a = String(ini).split('…').map(nucleo).filter(function (x) { return x; })[0] || '', t = ' ' + T.pals(dito).join(' ') + ' '; return !!a && t.indexOf(' ' + a + ' ') >= 0; }
  function fala(v) {   // v 1: defende o lado; v 2: responde à provocação
    var L = G.L, d = G.d, lado = G.lado, l = NVN.pares(INI[L]).slice(v === 1 ? 0 : 1), r = d.r[lado - 1]; G.v = v; F.modo({ volta: function () { debate(G.n); } });
    pagina('', '<span class="fl-k" lang="en">' + E(d.n[lado === 1 ? 'F' : 'M']) + '</span>' + (v === 1 ? '<h2 lang="en">' + E(d.t) + '</h2><p>Defenda o seu lado em inglês.</p>' : '<h2 lang="en">' + E(r[0]) + '</h2>' + (r[1] ? '<p>' + E(r[1]) + '</p>' : '') + '<div class="fl-2"><button type="button" data-pt="prov">' + ic('som', 1) + 'Ouvir</button></div>')
      + '<div class="pt-i">' + l.map(function (x) { return '<button type="button" data-pt="ini" data-t="' + E(x.en) + '"><b lang="en">' + E(x.en) + '</b>' + (L < 'B2' ? '<small>' + E(x.pt) + '</small>' : '') + '</button>'; }).join('') + '</div><div class="pt-m"><button type="button" class="fl-mic" data-pt="mic" aria-label="Falar">' + ic('microfone', 1) + '</button><small>Toque e fale por ' + ALVO[L] + ' segundos</small></div><div class="pt-r" aria-live="polite"></div>', v === 1 ? 33 : 66); if (v === 2) tocaProv();
  }
  function tocaProv() { try { G.a = G.a || new Audio(); G.a.src = G.d.r[G.lado - 1][2]; G.a.play().catch(function () {}); } catch (e) {} }
  var RG = null;   // gravação em andamento
  function mic() {
    if (RG) return RG.fim(); var o = F.corpo(), b = o.querySelector('.pt-m .fl-mic'), s = o.querySelector('.pt-m small'), al = ALVO[G.L], t0 = Date.now(), dito = '', parc = '', r = null, me = {}, SR = F.SR; if (G.a) G.a.pause(); som('escolhe');
    var tm = setInterval(function () { if (!b.isConnected) return me.fim(1); var n = Math.floor((Date.now() - t0) / 1000); s.textContent = n >= al ? n + ' s. Toque pra terminar' : n + ' de ' + al + ' s'; b.style.setProperty('--p', Math.min(100, n / al * 100) + '%'); marca(dito + ' ' + parc); if (n >= al * 2.5) me.fim(); }, 250);
    function marca(x) { [].forEach.call(o.querySelectorAll('.pt-i button'), function (y) { if (achou(y.dataset.t, x)) { if (!y.classList.contains('ok')) som('conta'); y.classList.add('ok'); G.usou[y.dataset.t] = 1; } }); }
    me.fim = function (fora) { if (RG !== me) return; RG = null; clearInterval(tm); b.classList.remove('on'); if (r) { r.onend = null; try { r.stop(); } catch (e) {} } if (me.gr) return me.gr.stop(); if (fora) return; if (SR) setTimeout(function () { pronto((dito + ' ' + parc).trim(), (Date.now() - t0) / 1000); }, 350); };
    RG = me; b.classList.add('on');
    function grava() { if (!navigator.mediaDevices || !W.MediaRecorder) return negou(); navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) { if (RG !== me) return st.getTracks().forEach(function (x) { x.stop(); }); var p = [], m = me.gr = new MediaRecorder(st); t0 = Date.now(); m.ondataavailable = function (e) { if (e.data.size) p.push(e.data); }; m.onstop = function () { st.getTracks().forEach(function (x) { x.stop(); }); pronto(null, (Date.now() - t0) / 1000, URL.createObjectURL(new Blob(p, { type: m.mimeType || 'audio/mp4' }))); }; m.start(); }, negou); }
    function negou() { RG = null; clearInterval(tm); b.classList.remove('on'); s.textContent = 'Libere o microfone deste site e toque de novo.'; }
    if (!SR) return grava();
    (function ouve() { r = new SR(); r.lang = 'en-US'; r.continuous = true; r.interimResults = true; var base = dito; r.onresult = function (ev) { var l = []; parc = ''; for (var i = 0; i < ev.results.length; i++) { var x = ev.results[i], tx = x[0].transcript.trim(); if (!x.isFinal) { parc += ' ' + tx; continue; } var u = l[l.length - 1]; if (u != null && tx.toLowerCase().indexOf(u.toLowerCase()) === 0) l[l.length - 1] = tx; else if (tx) l.push(tx); } /* no Android cada trecho final repete o anterior */ dito = (base + ' ' + l.join(' ')).trim(); marca(dito + ' ' + parc); };
      r.onerror = function (ev) { if (/not-allowed/.test(ev.error)) { r.onend = null; negou(); } else if (/service|language|network/.test(ev.error)) { r.onend = null; SR = null; grava(); } }; r.onend = function () { if (RG === me) setTimeout(function () { if (RG === me) ouve(); }, 120); }; try { r.start(); } catch (e) { SR = null; grava(); } })();
  }
  function pronto(dito, seg, url) {
    if (!G || !F.corpo() || !F.corpo().querySelector('.pt-r')) return; var n = dito ? dito.split(/\s+/).filter(Boolean).length : 0, r = F.corpo().querySelector('.pt-r'), s = F.corpo().querySelector('.pt-m small'); seg = Math.round(seg);
    if (dito != null && n < 2) { s.textContent = 'Não ouvi nada. Toque e fale mais perto.'; return; } G.tot += seg; G.pal += n; var ok = seg >= ALVO[G.L] * .8; som(ok ? 'certo' : 'conta'); s.textContent = 'Toque pra falar de novo';
    r.innerHTML = '<div class="fl-n"><span><b>' + seg + ' s</b>falando</span>' + (dito != null ? '<span><b>' + n + '</b>palavras</span>' : '') + '<span><b>' + F.corpo().querySelectorAll('.pt-i .ok').length + ' de ' + F.corpo().querySelectorAll('.pt-i button').length + '</b>expressões</span></div>' + (dito ? '<p class="pt-d" lang="en">' + E(dito) + '</p>' : '') + (url ? '<audio controls src="' + url + '"></audio>' : '') + '<button type="button" class="nv-btn fl-c" data-pt="' + (G.v === 1 ? 'fala2' : 'fimdeb') + '">' + (G.v === 1 ? 'Responder a provocação' : 'Terminar') + '</button>'; r.scrollIntoView({ block: 'end' });
  }
  function fimDeb() {
    var f = feitos(), L = G.L, n = G.n, us = Object.keys(G.usou).length; f[chaveD(L, n)] = 1; F.guarda('deb', f); som('vitoria'); fez('debate', n, L); F.modo({ volta: function () { debates(L); } });
    F.tela(F.topo(100) + '<div class="fl-m">' + ic('palmas', 0, 'fl-g') + '<h1>Bom debate!</h1><div class="fl-n"><span><b>' + G.tot + ' s</b>falando</span>' + (G.pal ? '<span><b>' + G.pal + '</b>palavras</span>' : '') + '<span><b>' + us + '</b>' + (us === 1 ? 'expressão usada' : 'expressões usadas') + '</span></div><button type="button" class="nv-btn fl-c" data-pt="deb:' + L + '">Outro debate</button><div class="fl-2"><button type="button" data-pt="lado:' + (3 - G.lado) + '">' + ic('trocar') + 'Defender o outro lado</button></div></div>');
  }

  function sai() { H = G = null; CT = null; F.modo(null); F.inicio(); }
  var NIV = {}, AB = { historia: historia, debate: debates };
  function abre(k, ct, n) { CT = ct || null; F.modo({ volta: sai }); pagina('', '<p>Abrindo…</p>'); F.carregar().then(function () { if (n && k === 'historia') { H = { L: NVN.nivel(), n: 0 }; return episodio(n); } if (n && k === 'debate') { G = { L: NVN.nivel() }; return debate(n); } AB[k](); }); }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pt]'); if (!b) return; var p = b.dataset.pt.split(':'), k = p[0]; if (k !== 'mic' && k !== 'ini') som('toque'); if (k !== 'perg' && k !== 'mic') try { NVN.parar(); } catch (x) {}
    if (k === 'abre') return abre(p[1]); if (k === 'hist') return historia(p[1]); if (NIV[k]) return NIV[k](p[1]); if (k === 'ep') return episodio(+p[1]); if (k === 'falaep') return falaEp(); if (k === 'ouvede') return episodio(H.n);
    if (k === 'deb') return debates(p[1]); if (k === 'dn') return debate(+p[1]); if (k === 'lado') { G.lado = +p[1]; G.tot = G.pal = 0; G.usou = {}; return fala(1); } if (k === 'mic') return mic(); if (k === 'prov') return tocaProv(); if (k === 'ini') return F.dizer(b.dataset.t.replace(/…/g, ' ').trim()); if (k === 'fala2') return fala(2); if (k === 'fimdeb') return fimDeb();
    if (k === 'perg') { NVN.parar(); var q = b.closest('.pt-q'); perguntas(q, H.d.q, fimEp); q.scrollIntoView({ block: 'center' }); }
  });
  var CARD = [['historia', 'livro', 'História'], ['debate', 'conversa', 'Debates']];
  W.EBG_PRATICA = { sai: sai, fez: fez, pagina: pagina, tarefa: function () { var c = CT; CT = null; return c; }, niveis: niveis, poe: function (id, i, nome, fn, k) { AB[id] = fn; NIV[k] = fn; CARD.push([id, i, nome]); }, abre: abre, cartoes: function () { return '<div class="pt-g">' + CARD.filter(function (c) { return (W.EBG_PRONTO || []).indexOf(c[0]) >= 0; }).map(function (c) { return '<button type="button" data-pt="abre:' + c[0] + '">' + ic(c[1]) + '<b>' + c[2] + '</b></button>'; }).join('') + '</div>'; }, HT: HT, DB: DB, MIN: MIN, daVez: daVez, ordem: ordem };

  /* ───── no checklist ───── */
  var ml = W.miLink; W.miLink = function (u) { var m = /^#pratica:(\w+)(?::(\d+))?/.exec(u); if (m) return abre(m[1], W._curTask && { key: W._curTask.key, i: W._curTask.i }, +m[2]); return ml && ml.apply(this, arguments); };
})();
