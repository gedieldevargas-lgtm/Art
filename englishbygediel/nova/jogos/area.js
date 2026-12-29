/* ÁREA NOVA · jogos: a tela de escolha e o visual novo de todos os jogos (por cima da jogos.html, só na jogos-area.html). O desenho está em ui.css e pele.css. */
(function () {
  'use strict';
  var K = window.EBG_KQ, S = window.EBG_SOM, D = document, H = D.documentElement, N = window.EBG_NVS, esc = K.esc, ic = K.ic; H.classList.add('kj');
  function nomeNv() { LV[ST.lvl] = { n: EBG_NV(), c: EBG_NV(), e: '' }; }
  function salvaNv(n) { ST.nv = N.escolhe(n) || undefined; ST.lvl = N.faixa[EBG_NV()]; ST.lvlManual = !!ST.nv; save(); nomeNv(); try { applyLevel(); } catch (e) {} }
  window.EBG_NIVEL_MUDA = salvaNv;
  if (ST.lvl !== N.faixa[EBG_NV()]) { ST.lvl = N.faixa[EBG_NV()]; save(); } nomeNv();

  /* sons novos nos jogos antigos */
  var MAPA = { ok: 'certo', bad: 'errado', win: 'vitoria', flip: 'passa', deal: 'passa', tick: 'tic', pop: 'toque', sus: 'tambor', buzz: 'tempo' };
  S.mudo(ST.mute); sfx = function (k) { S.mudo(!!ST.mute); S.toca(MAPA[k] || 'toque'); }; beep = function () { S.mudo(!!ST.mute); S.toca('tempo'); }; confetti = function () { K.festa(); };
  D.addEventListener('pointerdown', function (e) { var b = e.target.closest && e.target.closest('.kj #app button'); if (b && !b.disabled && !b.closest('.kjg,.kb,.wsg,.sdk')) { S.mudo(!!ST.mute); S.toca('toque'); } }, true);

  /* ---------- topo dos jogos ---------- */
  function atual() { var m = location.hash.match(/^#([gs])\/(\w+)/); return m ? m[2] : ''; }
  function mudoBot() { return '<button type="button" class="kico" data-mudo aria-label="' + (ST.mute ? 'Ligar o som' : 'Desligar o som') + '">' + ic(ST.mute ? 'mudo' : 'som') + '</button>'; }
  head = function (g, extra) { return '<div class="top kt"><button type="button" class="kico" data-volta aria-label="Voltar">' + ic('esq') + '</button><div class="mono"><span class="lvp">' + EBG_NV() + '</span><span class="ktn">' + esc(g.n) + '</span></div>' + (extra || '') + mudoBot() + '</div>'; };
  D.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-volta],[data-mudo]'); if (!t) return;
    if (t.hasAttribute('data-volta')) { EBG_SAI(); return; }
    ST.mute = !ST.mute; save(); S.mudo(!!ST.mute); t.innerHTML = ic(ST.mute ? 'mudo' : 'som'); t.setAttribute('aria-label', ST.mute ? 'Ligar o som' : 'Desligar o som'); if (!ST.mute) S.toca('toque');
  });

  /* ---------- emojis viram ícones de linha (menos onde a figura é o próprio jogo: memória, dado, avatar) ---------- */
  var EMO = {}; ('✅check ❌x ✕x ✖x ⏭dir ⏰relogio ⏱relogio 🔊ouvir 🔀embaralhar 🔁repetir 🔄repetir 🎲dado ✋mao 🚫proibido 🏆trofeu 👑trofeu 🔥fogo 💡brilho 🤝aperto 👥pessoas 📱celular 🎤microfone 🎙microfone 📡sinal 📘livro 📗livro ⭐estrela 👁olho 🧽trocar 🗑lixo ✏lapis 🎰dado 🐢ampulheta 🌊ondas ☀sol 🏳bandeira ✂tesoura 🎁presente 🎉confete 🥇medalha 🥈medalha 🥉medalha ⏩dir ▶play ⬆subir ⌫esq 😕triste 🙂rosto 🆕mais1 🧠cerebro 🎨paleta ⚔aperto 🎧ouvir 📝nota ✍escrever 💼trabalho 👂orelha 🐌ampulheta 🎯alvo ⚠aviso 🌱planta 🌿folha 🌳natureza 💪peso 🛂arquivo 📚modulos 🔎lupa 🔍lupa 🏅medalha 🙏oracao 🌶fogo 💬conversa ❤coracao ♥coracao 💛coracao 🎭palco 🏠casa ◀esq 🧊gelo ♻repetir 🏷lista 🐾folha 📺tv 🦸raio 🎬filme 📜livro').split(' ').forEach(function (p) { var c = Array.from(p)[0]; EMO[c] = p.slice(c.length); });
  var RX = /(?:\p{Extended_Pictographic}|[✕✖⌫◀])(?:\uFE0F|[\u{1F3FB}-\u{1F3FF}]|\u200D\p{Extended_Pictographic}\uFE0F?)*/gu, PULA = '.mc,.cube,.fface,.pc-q,.pc-logo,script,style,textarea,.stamp,.kq,.fh-name,.fh-cd,svg';
  function limpa(r) {
    if (window.EBG_TRAVA) EBG_TRAVA.temas();
    var g = atual(); r.querySelectorAll('.ce-big').forEach(function (e) { if (!g || e.dataset.k) return; e.dataset.k = 1; e.innerHTML = '<img class="kfig" src="nova/img/jogos/' + g + '.webp" alt="" onerror="this.remove()">'; });
    r.querySelectorAll('.av').forEach(function (e) { if (!g || e.dataset.k) return; e.dataset.k = 1; e.innerHTML = '<img src="nova/img/jogos/' + g + '.webp" alt="" onerror="this.remove()">'; });
    r.querySelectorAll('ol.how').forEach(function (e) { if (e.parentNode.tagName === 'DETAILS') return; var d = D.createElement('details'); d.className = 'kcomo'; d.innerHTML = '<summary>' + ic('pergunta') + '<span>Como se joga</span></summary>'; e.replaceWith(d); d.appendChild(e); });
    r.querySelectorAll('[placeholder]').forEach(function (e) { RX.lastIndex = 0; if (RX.test(e.placeholder)) e.placeholder = e.placeholder.replace(RX, '').replace('fale no  ou', 'fale ou'); });
    var w = D.createTreeWalker(r, NodeFilter.SHOW_TEXT), l = [], n; while ((n = w.nextNode())) { RX.lastIndex = 0; if (RX.test(n.nodeValue)) l.push(n); }
    l.forEach(function (t) { var p = t.parentElement; if (!p || p.closest(PULA)) return; var v = t.nodeValue, f = D.createDocumentFragment(), i = 0, m; RX.lastIndex = 0; if (p.tagName === 'OPTION') { t.nodeValue = v.replace(RX, '').trim(); return; } while ((m = RX.exec(v))) { if (m.index > i) f.appendChild(D.createTextNode(v.slice(i, m.index))); var k = EMO[Array.from(m[0])[0]]; if (k && ic(k)) { var s = D.createElement('i'); s.className = 'kii'; s.innerHTML = ic(k); f.appendChild(s); } i = m.index + m[0].length; } if (i < v.length) f.appendChild(D.createTextNode(v.slice(i))); t.replaceWith(f); });
    r.querySelectorAll('.stage.card>h2,.stage>h2').forEach(function (h) { h.normalize(); });
  }
  var alvo = D.getElementById('app'), obs = new MutationObserver(function (ms) { obs.disconnect(); try { limpa(alvo); if (ms.some(function (m) { return [].some.call(m.addedNodes, function (n) { return n.nodeType === 1 && n.classList.contains('top'); }); })) scrollTo(0, 0); } catch (e) {} vigia(); }); function vigia() { obs.observe(alvo, { childList: true, subtree: true, characterData: true }); } limpa(alvo); vigia();

  /* ---------- a tela de escolha ---------- */
  var FILTRO = [['todos', 'Todos', 'grade'], ['grupo', 'Em grupo', 'pessoas'], ['sozinho', 'Sozinho', 'pessoa'], ['conversa', 'Conversa', 'conversa'], ['quiz', 'Quiz', 'pergunta'], ['clássicos', 'Clássicos', 'cubo'], ['casal', 'Casal', 'coracao'], ['fé', 'Fé', 'cruz'], ['profissional', 'Trabalho', 'trabalho']], fil = 'todos', gente = false; try { fil = localStorage.getItem('jogos:fil') || 'todos'; } catch (e) {} if (!FILTRO.some(function (f) { return f[0] === fil; })) fil = 'todos';
  var EM_GRUPO = /^(grupo|amigos|competição)$/;
  function passa(g) { return fil === 'todos' || (fil === 'grupo' ? g.t.some(function (t) { return EM_GRUPO.test(t); }) : g.t.indexOf(fil) >= 0); }
  function carta(x, t) { var f = window.EBG_TRAVA && EBG_TRAVA.fechado(t, x.id); return '<button type="button" class="kjg' + (f ? ' fx' : '') + '" data-ir="' + t + '/' + x.id + '" style="--c1:' + x.c[0] + ';--c2:' + x.c[1] + '"><i><img src="nova/img/jogos/' + x.id + '.webp" alt="" draggable="false" loading="lazy" onerror="this.parentNode.classList.add(\'sem\');this.outerHTML=EBG_KQ.ic(\'jogos\')">' + (f ? '<em>' + ic('cadeado') + '</em>' : '') + '</i><b>' + esc(x.n) + '</b></button>'; }
  menu = function () {
    var h = location.hash.slice(1); if (h.indexOf('s/') === 0) return openSim(h.slice(2)); if (h.indexOf('g/') === 0 && RUN[h.slice(2).split('~')[0]]) return openG(h.slice(2)); H.classList.remove('kpalco'); stopT(); cln(); if ('speechSynthesis' in window) speechSynthesis.cancel(); var sim = ST.tab === 'sim', nv = EBG_NV(), P = ST.players || [];
    A().innerHTML = '<div class="kmenu"><div class="kmt"><div class="kseg kab"><button type="button" data-aba="" class="' + (sim ? '' : 'on') + '">' + ic('jogos') + 'Jogos</button><button type="button" data-aba="sim" class="' + (sim ? 'on' : '') + '">' + ic('conversa') + 'Simulações</button></div><button type="button" class="kico' + (gente ? ' on' : '') + '" id="kgt" aria-label="Jogadores">' + ic('novo-usuario') + (P.length ? '<em>' + P.length + '</em>' : '') + '</button>' + mudoBot() + '</div>' +
      '<div class="kseg knv" role="group" aria-label="Nível">' + N.lista.map(function (n) { return '<button type="button" data-n="' + n + '" class="' + (n === nv ? 'on' : '') + '" aria-pressed="' + (n === nv) + '">' + n + '</button>'; }).join('') + '</div>' +
      (gente ? '<div class="kvid kgp"><form id="kpf"><input class="knome" id="kpn" maxlength="14" autocomplete="off" placeholder="Nome do jogador" aria-label="Nome do jogador">' + K.bot('', { id: 'kpa', i: 'mais1', c: 'vd', dica: 'Adicionar' }) + '</form><div class="kgente">' + P.map(function (n, i) { return '<div class="kpes">' + K.bola({ n: n, c: i }) + '<b>' + esc(n) + '</b>' + (ST.night[n] ? '<em>' + ST.night[n] + '</em>' : '') + '<button type="button" class="ktira" data-pt1="' + i + '" aria-label="Tirar ' + esc(n) + '">' + ic('x') + '</button></div>'; }).join('') + '</div></div>' : '') +
      (sim ? '' : '<div class="kfil">' + FILTRO.map(function (f) { return '<button type="button" data-f1="' + f[0] + '" class="' + (f[0] === fil ? 'on' : '') + '">' + ic(f[2]) + '<span>' + f[1] + '</span></button>'; }).join('') + '</div>') +
      '<div class="covers kgrade">' + (sim ? SIMS.map(function (x) { return carta(x, 's'); }) : G.filter(passa).map(function (x) { return carta(x, 'g'); })).join('') + '</div></div>';
    var T = function (s, f) { A().querySelectorAll(s).forEach(function (b) { b.onclick = function () { f(b); }; }); };
    T('[data-ir]', function (b) { var x = b.dataset.ir.split('/'); if (b.classList.contains('fx')) return EBG_TRAVA.oferta(x[0], x[1], ''); S.mudo(!!ST.mute); S.toca('escolhe'); location.hash = b.dataset.ir; try { history.replaceState({ jg: 1 }, ''); } catch (e) {} }); T('[data-aba]', function (b) { ST.tab = b.dataset.aba; save(); menu(); }); T('[data-n]', function (b) { salvaNv(b.dataset.n); menu(); }); T('[data-f1]', function (b) { fil = b.dataset.f1; try { localStorage.setItem('jogos:fil', fil); } catch (e) {} var x = b.parentNode.scrollLeft; menu(); var f = A().querySelector('.kfil'); if (f) f.scrollLeft = x; });
    T('#kgt', function () { gente = !gente; menu(); if (gente) A().querySelector('#kpn').focus({ preventScroll: true }); }); T('[data-pt1]', function (b) { var n = ST.players.splice(+b.dataset.pt1, 1)[0]; delete ST.night[n]; save(); menu(); });
    var pf = A().querySelector('#kpf'); if (pf) { A().querySelector('#kpa').type = 'submit'; pf.onsubmit = function (e) { e.preventDefault(); var i = A().querySelector('#kpn'), v = i.value.trim(); if (!v || ST.players.indexOf(v) >= 0) return; ST.players.push(v); save(); menu(); A().querySelector('#kpn').focus({ preventScroll: true }); }; }
  };
  /* sair de um jogo: gasta a entrada que ele abriu no histórico, em vez de criar outra. Assim o gesto de voltar do celular fecha o jogo aberto e nunca reabre um antigo */
  function semHash() { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} menu(); }
  window.EBG_SAI = function () { if (!location.hash) return menu(); if (history.state && history.state.jg) history.back(); else semHash(); };
  window.EBG_FECHA = semHash;   // a área saiu da tela dos jogos: fecha o que ficou aberto, sem mexer no histórico
  var _abre = openG, _sim = openSim; openG = function (id) { id = String(id).split('~')[0]; if (window.EBG_TRAVA && !EBG_TRAVA.entra('g', id)) return volta0(); H.classList.add('kpalco'); return _abre(id); }; openSim = function (id) { if (window.EBG_TRAVA && !EBG_TRAVA.entra('s', id)) return volta0(); H.classList.add('kpalco'); return _sim(id); };
  function volta0() { H.classList.remove('kpalco'); setTimeout(function () { if (location.hash) semHash(); else menu(); }, 0); }   // com cadeado: a oferta abre por cima e a lista continua atrás
  window.EBG_ACESSO_MUDOU = function () { if (!location.hash && A().querySelector('.kmenu')) menu(); };
  try { applyLevel(); } catch (e) {} route();
})();
