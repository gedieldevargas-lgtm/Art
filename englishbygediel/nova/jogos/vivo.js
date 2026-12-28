/* ÁREA NOVA · jogos: o quiz no visual novo, sozinho ou em grupo por link. Entra por cima da jogos.html (só na jogos-area.html).
   Quem cria manda na partida; os convidados entram pela jogar.html sem cadastro (nova/jogos/sala.js). */
(function () {
  'use strict';
  var K = window.EBG_KQ, S = window.EBG_SOM, D = document, esc = K.esc, NV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], GUARDA = 'jogos:sala';
  function le(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function poe(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function eProf() { try { return !!(parent !== window && parent._isAdmin); } catch (e) { return false; } }
  function primeiroNome() { try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^sb-.*-auth-token$/.test(k)) { var u = (JSON.parse(localStorage.getItem(k)) || {}).user, m = (u && u.user_metadata) || {}, n = m.apelido && m.apelido !== '-' ? m.apelido : m.full_name || m.name || ''; if (n) return String(n).trim().split(/\s+/)[0]; } } } catch (e) {} return ST.players && ST.players[0] || ''; }
  function nivel() { if (NV.indexOf(ST.nv) >= 0) return ST.nv; var c = String(le('jogos:ctx', {}).nivel || '').toUpperCase().slice(0, 2); return NV.indexOf(c) >= 0 ? c : ['A1', 'A2', 'B2', 'C1'][ST.lvl] || 'A2'; }
  function baralha(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* perguntas do nível, primeiro as que a pessoa ainda não viu */
  function sorteia(nv, n) {
    var B = window.EBG_JB.quiz[nv], V = le('jogos:vistas', {}), v = V[nv] || [], novas = baralha(B.filter(function (q) { return v.indexOf(q.q) < 0; })), velhas = baralha(B.filter(function (q) { return v.indexOf(q.q) >= 0; })), r = novas.concat(velhas).slice(0, n);
    V[nv] = (novas.length <= n ? [] : v).concat(r.map(function (q) { return q.q; })); poe('jogos:vistas', V);
    return r.map(function (q) { var ops = baralha(q.o); return { q: q.q, ops: ops, c: ops.indexOf(q.o[0]), x: q.x }; });
  }
  function frase(q) { return /_{2,}/.test(q.q) ? q.q.replace(/_{2,}/g, q.ops[q.c]).replace(/^[AB]:\s*/, '') : q.ops[q.c]; }

  function quiz(g) {
    var cfg = Object.assign({ n: 10, t: 20, jogo: !eProf() }, le('jogos:quiz', {})), nv = nivel(), fase = 'casa', sala = null, Q = [], i = 0, T0 = 0, tempo = null, tic = null, R = {}, ganho = {}, conta = [0, 0, 0, 0], eu = null, erros = [], fimDe = 0, resumo = [], morto = false;
    if (eProf() && le('jogos:quiz', {}).jogo === undefined) cfg.jogo = false;
    A().innerHTML = ''; var E = D.createElement('div'); E.className = 'kq'; E.setAttribute('role', 'application'); D.body.appendChild(E); S.mudo(ST.mute);
    var solo = { id: 'dono', n: '', c: 0, pts: 0, seq: 0, on: 1, eu: true };
    function gente() { return sala ? sala.gente : [solo]; }
    function jogam() { return gente().filter(function (p) { return p.on; }); }
    function solta() { if (sala) { sala.solta(); lembra(); } }
    function lembra() { if (sala) try { sessionStorage.setItem(GUARDA, JSON.stringify({ g: g.id, cod: sala.cod, t: Date.now(), gente: sala.gente, Q: Q, i: i, fase: fase, nv: nv, cfg: cfg, erros: erros, resumo: resumo })); } catch (e) {} }
    function esquece() { try { sessionStorage.removeItem(GUARDA); } catch (e) {} }

    function topo(meio, extra) { return '<div class="ktop"><button type="button" class="kico" id="kv" aria-label="Voltar">' + K.ic('esq') + '</button><div class="kmeio">' + (meio || '') + '</div>' + (extra || '') + (sala && D.fullscreenEnabled ? '<button type="button" class="kico" id="kt" aria-label="Tela cheia">' + K.ic('ampliar') + '</button>' : '') + '<button type="button" class="kico" id="km" aria-label="' + (S.mudo() ? 'Ligar o som' : 'Desligar o som') + '">' + K.ic(S.mudo() ? 'mudo' : 'som') + '</button></div>'; }
    function pinta(meio, corpo, extra) { E.innerHTML = topo(meio, extra) + corpo; E.scrollTop = 0; liga('kv', voltar); liga('km', function () { ST.mute = !S.mudo(); save(); S.mudo(ST.mute); if (!ST.mute) { S.toca('toque'); if (fase === 'pergunta') S.fundo(true); } var b = q('#km'); b.innerHTML = K.ic(ST.mute ? 'mudo' : 'som'); b.setAttribute('aria-label', ST.mute ? 'Ligar o som' : 'Desligar o som'); }); liga('kt', function () { if (D.fullscreenElement) D.exitFullscreen(); else D.documentElement.requestFullscreen().catch(function () {}); }); }
    function q(s) { return E.querySelector(s); }
    function liga(id, f) { var b = q('#' + id); if (b) b.onclick = f; return b; }
    function passos() { return '<div class="kpass" role="img" aria-label="Pergunta ' + (i + 1) + ' de ' + Q.length + '">' + Q.map(function (_, k) { return '<i class="' + (k === i && fase === 'pergunta' ? 'n' : k <= i && resumo[k] !== undefined ? (resumo[k] || !eu ? 'd' : 'e') : k === i ? 'n' : '') + '"></i>'; }).join('') + '</div>'; }

    /* ---------- começo ---------- */
    function seg(nome, vals, atual, icone) { return '<div class="kseg" role="group" data-seg="' + nome + '">' + vals.map(function (v) { return '<button type="button" data-v="' + v[0] + '" aria-pressed="' + (v[0] === atual) + '" class="' + (v[0] === atual ? 'on' : '') + '">' + (icone ? K.ic(icone) : '') + v[1] + '</button>'; }).join('') + '</div>'; }
    function casa() {
      fase = 'casa'; pinta('', '<div class="kcorpo"><img class="kfig" src="nova/img/jogos/gq.webp" alt=""><h1>' + esc(g.n) + '</h1><div class="kesc">' + seg('nv', NV.map(function (n) { return [n, n]; }), nv) + seg('n', [[5, '5'], [10, '10'], [15, '15']], cfg.n, 'pergunta') + seg('t', [[10, '10 s'], [20, '20 s'], [30, '30 s']], cfg.t, 'relogio') + '</div><div class="kacoes">' + (sala ? K.bot('Voltar pra sala', { id: 'kg', i: 'pessoas', c: 'g' }) : K.bot('Jogar sozinho', { id: 'ks', i: 'play', c: 'g br' }) + K.bot('Jogar em grupo', { id: 'kg', i: 'pessoas', c: 'g' })) + '</div></div>');
      E.querySelectorAll('[data-seg] button').forEach(function (b) { b.onclick = function () { var s = b.parentNode.dataset.seg, v = b.dataset.v; if (s === 'nv') { nv = v; ST.nv = v; ST.lvl = { A1: 1, A2: 1, B1: 2, B2: 2, C1: 3, C2: 3 }[v]; ST.lvlManual = 1; save(); try { applyLevel(); } catch (e) {} } else { cfg[s] = +v; poe('jogos:quiz', cfg); } S.toca('escolhe'); b.parentNode.querySelectorAll('button').forEach(function (o) { var on = o === b; o.classList.toggle('on', on); o.setAttribute('aria-pressed', on); }); }; });
      liga('ks', function () { S.toca('toque'); solo.pts = solo.seq = 0; eu = solo; comeca(); }); liga('kg', function () { S.toca('toque'); abreSala(); });
    }

    /* ---------- sala ---------- */
    function abreSala(volta) {
      if (!sala) sala = EBG_SALA.cria({ jogo: 'quiz', cod: volta && volta.cod, gente: volta && volta.gente, estado: estado, aoEntrar: function () { S.toca('entrou', sala.gente.length - 1); }, aoMudar: function () { mudou(); }, aoResposta: responde, aoLigar: function () { sinal(); } });
      if (cfg.jogo) eu = sala.eu(cfg.nome || primeiroNome() || 'Eu', 0); else { eu = null; semMim(); } lembra(); if (!volta || fase === 'sala') telaSala();
    }
    function semMim() { for (var k = sala.gente.length - 1; k >= 0; k--) if (sala.gente[k].eu) sala.gente.splice(k, 1); }
    function qr(t) { var c = window.qrcode(0, 'M'); c.addData(t); c.make(); var n = c.getModuleCount(), p = ''; for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (c.isDark(y, x)) p += 'M' + x + ' ' + y + 'h1v1h-1z'; return '<svg viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges" role="img" aria-label="QR code pra entrar na partida"><path fill="#13214f" d="' + p + '"/></svg>'; }
    function telaSala() {
      fase = 'sala'; var conv = 'Vem jogar inglês comigo: ' + sala.link;
      pinta('<h2>' + esc(g.n) + ' · ' + nv + '</h2>', '<div class="kcorpo sobe"><div class="ksala"><div class="kvid kconv"><div class="kqr">' + qr(sala.link) + '</div><div class="kcod">' + sala.cod + '</div>' + K.bot('Chamar no WhatsApp', { id: 'kw', i: 'whatsapp', m: 1, c: 'zp' }) + '<div class="kdois">' + K.bot('Copiar link', { id: 'kc', i: 'link', c: 'br' }) + K.bot(navigator.share ? 'Enviar' : 'Abrir', { id: 'ke', i: navigator.share ? 'compartilhar' : 'celular', c: 'br' }) + '</div></div>' +
        '<div class="kvid" style="display:grid;gap:18px"><h2 id="kq"></h2><div class="kgente" id="kl"></div><div class="kliga"><span>Eu também jogo</span><button type="button" class="kch' + (cfg.jogo ? ' on' : '') + '" id="kj" role="switch" aria-checked="' + !!cfg.jogo + '" aria-label="Eu também jogo"></button></div>' + (cfg.jogo ? '<input class="knome" id="kn" maxlength="14" autocomplete="off" aria-label="Seu nome" placeholder="Seu nome" value="' + esc(eu ? eu.n : '') + '">' : '') + K.bot('Começar', { id: 'kgo', i: 'play', c: 'g vd' }) + '</div></div></div>');
      liga('kw', function () { S.toca('toque'); window.open('https://wa.me/?text=' + encodeURIComponent(conv), '_blank', 'noopener'); });
      liga('kc', function () { S.toca('toque'); var b = q('#kc span'); copia(sala.link).then(function () { b.textContent = 'Copiado'; setTimeout(function () { if (b.isConnected) b.textContent = 'Copiar link'; }, 1600); }, function () { prompt('Copie o link:', sala.link); }); });
      liga('ke', function () { S.toca('toque'); if (navigator.share) navigator.share({ title: g.n, text: 'Vem jogar inglês comigo', url: sala.link }).catch(function () {}); else window.open(sala.link, '_blank', 'noopener'); });
      liga('kj', function () { S.toca('escolhe'); cfg.jogo = !cfg.jogo; poe('jogos:quiz', cfg); if (cfg.jogo) eu = sala.eu(cfg.nome || primeiroNome() || 'Eu', 0); else { eu = null; semMim(); } telaSala(); solta(); });
      var n = q('#kn'); if (n) n.oninput = function () { eu.n = EBG_SALA.limpo(n.value, 14) || 'Eu'; cfg.nome = EBG_SALA.limpo(n.value, 14); poe('jogos:quiz', cfg); lista(); solta(); };
      liga('kgo', function () { S.toca('toque'); comeca(); }); lista(); solta();
    }
    function copia(t) { if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t); return new Promise(function (ok, no) { var a = D.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; D.body.appendChild(a); a.select(); D.execCommand('copy') ? ok() : no(); a.remove(); }); }
    function lista() { var l = q('#kl'), J = gente(), h = q('#kq'); if (!l) return; h.textContent = J.length ? J.length + (J.length > 1 ? ' jogadores' : ' jogador') : 'Esperando a galera'; var tem = {}; [].slice.call(l.children).forEach(function (e) { var g = J.filter(function (p) { return p.id === e.dataset.g; })[0]; if (!g) return e.remove(); tem[g.id] = 1; e.classList.toggle('off', !g.on); var b = e.querySelector('b'); if (b.textContent !== g.n) { b.textContent = g.n; e.querySelector('.kbola').textContent = g.n.charAt(0).toUpperCase(); } }); J.forEach(function (p) { if (!tem[p.id]) l.insertAdjacentHTML('beforeend', K.pessoa(p, true)); }); l.querySelectorAll('[data-tira]').forEach(function (b) { b.onclick = function () { sala.tira(b.dataset.tira); lista(); }; }); if (!J.length) l.innerHTML = '<div class="kvazia"><div class="kgira" style="margin:0 auto"></div></div>'; q('#kgo').disabled = !J.length || !sala.ligada(); }
    function sinal() { if (fase === 'sala') lista(); }
    function mudou() { if (fase === 'sala') lista(); else if (fase === 'pergunta') quantos(); lembra(); }

    /* ---------- partida ---------- */
    function comeca() { Q = sorteia(nv, cfg.n); i = 0; erros = []; resumo = []; ganho = {}; gente().forEach(function (p) { p.pts = 0; p.seq = 0; p.ac = 0; }); contagem(); }
    function contagem() {
      fase = 'conta'; solta(); var n = 3; (function f() { if (morto || fase !== 'conta') return; if (!n) { S.toca('ja'); return pergunta(); } pinta('<h2>' + nv + '</h2>', '<div class="kcorpo"><div class="kcont">' + n + '</div></div>'); S.toca('conta'); n--; tempo = setTimeout(f, 850); })();
    }
    function pergunta() {
      fase = 'pergunta'; R = {}; ganho = {}; conta = [0, 0, 0, 0]; T0 = Date.now(); fimDe = T0 + cfg.t * 1000; var p = Q[i];
      pinta(passos() + K.relogio(cfg.t * 1000, cfg.t * 1000), '<div class="kcorpo"><div class="kper' + (p.q.length > 85 ? ' m' : '') + '"><div>' + K.pergunta(p.q) + '</div></div>' + K.opcoes({ ops: p.ops, trava: !eu }) + (sala ? '<div class="kresp" id="kr"></div>' : '') + '</div>');
      if (eu) E.querySelectorAll('.kop').forEach(function (b) { b.onclick = function () { responde(eu, { i: i, k: +b.dataset.k, ms: Date.now() - T0 }); }; });
      S.fundo(true); solta(); quantos(); clearInterval(tic); tic = setInterval(function () { var r = Math.ceil((fimDe - Date.now()) / 1000), e = q('.krel'); if (!e) return; e.querySelector('b').textContent = Math.max(0, r); if (r <= 5 && r > 0 && e.dataset.r !== String(r)) { e.dataset.r = r; e.classList.add('fim'); S.apressa(); S.toca('tic'); } if (Date.now() >= fimDe + (sala ? 700 : 0)) { if (!R.dono && eu) S.toca('tempo'); revela(); } }, 120);
    }
    function responde(p, d) {
      if (fase !== 'pergunta' || d.i !== i || R[p.id] || !(d.k >= 0 && d.k <= 3)) return; var ja = Date.now() - T0, ms = Math.min(cfg.t * 1000, Math.max(0, +d.ms || 0, p.eu ? 0 : ja - 4000)); R[p.id] = { k: d.k | 0, ms: ms };   // atraso da internet não tira ponto; tempo inventado também não ajuda
      if (p.eu) { S.toca('escolhe'); var o = q('.kops'); o.classList.add('foi'); o.querySelectorAll('.kop').forEach(function (b, k) { b.disabled = true; b.classList.toggle('minha', k === d.k); }); } else S.toca('entrou', Object.keys(R).length); quantos();
      if (jogam().every(function (x) { return R[x.id]; })) { clearInterval(tic); S.fundo(false); tempo = setTimeout(revela, p.eu && !sala ? 260 : 550); }
    }
    function quantos() { var e = q('#kr'); if (!e) return; var f = gente().filter(function (p) { return R[p.id]; }), n = jogam().length; e.innerHTML = '<span style="display:flex">' + f.slice(-8).map(function (p) { return K.bola(p); }).join('') + '</span><b>' + f.length + ' de ' + Math.max(n, f.length) + '</b>'; }
    function revela() {
      if (fase !== 'pergunta' || morto) return; clearInterval(tic); clearTimeout(tempo); S.fundo(false); fase = 'revela'; var p = Q[i];
      gente().forEach(function (x) { var r = R[x.id]; if (r) conta[r.k]++; if (r && r.k === p.c) { x.seq = (x.seq || 0) + 1; x.ac = (x.ac || 0) + 1; ganho[x.id] = Math.round((1000 - 500 * r.ms / (cfg.t * 1000)) / 10) * 10 + Math.min(5, x.seq - 1) * 100; x.pts += ganho[x.id]; } else { x.seq = 0; ganho[x.id] = 0; } });
      var m = eu && R.dono, ok = m && m.k === p.c; resumo[i] = eu ? !!ok : true; if (eu && !ok) erros.push(p);
      pinta(passos(), '<div class="kcorpo"><div class="kper' + (p.q.length > 85 ? ' m' : '') + '" style="animation:none"><div>' + K.pergunta(p.q, /_{2,}/.test(p.q) ? p.ops[p.c] : null) + '</div></div>' + K.opcoes({ ops: p.ops, minha: m ? m.k : null, certa: p.c, conta: sala ? conta : null }) +
        '<div class="kfaixa ' + (eu ? (ok ? 'ok' : 'no') : '') + '">' + (eu ? '<b class="kgan">' + (ok ? '+' + ganho.dono : '0') + '</b>' : '') + '<span>' + esc(p.x) + '</span>' + (eu && eu.seq > 1 ? '<b class="kseq">' + K.ic('fogo') + eu.seq + '</b>' : '') + '<button type="button" class="kico" id="kf" aria-label="Ouvir">' + K.ic('ouvir') + '</button></div>' + K.bot(sala ? 'Ver o placar' : i + 1 < Q.length ? 'Próxima' : 'Ver resultado', { id: 'kx', i: sala ? 'trofeu' : 'dir', c: 'g' }) + '</div>');
      S.toca(!eu ? 'certo' : ok ? 'certo' : 'errado'); liga('kf', function () { say(frase(p)); }); liga('kx', function () { S.toca('toque'); if (sala) placar(); else segue(); }); q('#kx').focus({ preventScroll: true }); solta();
      if (eu && !sala && ok) tempo = setTimeout(function () { if (fase === 'revela' && !S.mudo()) say(frase(p)); }, 520);
    }
    function placar() { if (i + 1 >= Q.length) return podio(); fase = 'placar'; pinta(passos(), '<div class="kcorpo"><h2>Placar</h2>' + K.placar(gente(), ganho, eu && 'dono', 6) + K.bot('Próxima pergunta', { id: 'kx', i: 'dir', c: 'g' }) + '</div>'); K.conta(E); S.toca('sobe'); liga('kx', function () { S.toca('toque'); segue(); }); q('#kx').focus({ preventScroll: true }); solta(); }
    function segue() { clearTimeout(tempo); if ('speechSynthesis' in window) speechSynthesis.cancel(); i++; if (i >= Q.length) return sala ? podio() : final(); pergunta(); }
    function podio() {
      fase = 'podio'; pinta('<h2>' + nv + '</h2>', '<div class="kcorpo sobe"><h1>Pódio</h1>' + K.podio(gente(), eu && 'dono') + '<div class="kacoes">' + K.bot('Jogar de novo', { id: 'kd', i: 'repetir', c: 'g' }) + K.bot('Trocar o nível', { id: 'kz', i: 'escada', c: 'g vi' }) + '</div></div>');
      S.toca('tambor'); tempo = setTimeout(function () { if (fase === 'podio' && !morto) { S.toca('vitoria'); K.festa(); } }, gente().length > 2 ? 1300 : 800); liga('kd', function () { S.toca('toque'); telaSala(); }); liga('kz', function () { S.toca('toque'); casa(); solta(); }); solta(); if (eu) marca(eu.pts);
    }
    function marca(pts) { if (eProf()) return; try { played(g.id); addXP(Math.max(5, Math.round(pts / 60))); best(g.id, Math.round(pts / 60)); } catch (e) {} }   // mesma escala dos recordes de antes; professor não pontua
    function final() {
      fase = 'final'; var ac = Q.length - erros.length, bom = ac / Q.length >= .8; marca(solo.pts);
      pinta('<h2>' + nv + '</h2>', '<div class="kcorpo' + (erros.length > 2 ? ' sobe' : '') + '"><div class="knum">' + ac + '<small style="font-size:.45em;opacity:.7">/' + Q.length + '</small></div><h2>' + solo.pts + ' pontos</h2><div class="kacoes">' + (bom && nv !== 'C2' ? K.bot('Subir pro ' + NV[NV.indexOf(nv) + 1], { id: 'ku', i: 'escada', c: 'g vd' }) : '') + K.bot('Jogar de novo', { id: 'kd', i: 'repetir', c: 'g' }) + K.bot('Chamar alguém', { id: 'kg', i: 'pessoas', c: 'g vi' }) + '</div>' +
        (erros.length ? '<div class="krev">' + erros.map(function (p) { return '<div>' + (/_{2,}/.test(p.q) ? K.pergunta(p.q, p.ops[p.c]) : esc(p.q) + ' <mark>' + esc(p.ops[p.c]) + '</mark>') + '<small>' + esc(p.x) + '</small></div>'; }).join('') + '</div>' : '') + '</div>');
      if (bom) { S.toca('vitoria'); K.festa(); } else S.toca('sobe');
      liga('kd', function () { S.toca('toque'); solo.pts = 0; comeca(); }); liga('ku', function () { nv = NV[NV.indexOf(nv) + 1]; ST.nv = nv; save(); S.toca('toque'); solo.pts = 0; comeca(); }); liga('kg', function () { S.toca('toque'); abreSala(); });
    }
    /* o que os convidados recebem: a resposta certa só vai junto depois que o tempo acaba */
    function estado() {
      var e = { f: fase, i: i, n: Q.length, nv: nv, t: cfg.t * 1000, tit: g.n }, p = Q[i];
      if (fase === 'pergunta') { e.q = p.q; e.o = p.ops; e.r = Math.max(0, fimDe - Date.now()); e.ja = Object.keys(R); } else if (fase === 'revela') { e.q = p.q; e.o = p.ops; e.c = p.c; e.x = p.x; e.ct = conta; e.re = {}; Object.keys(R).forEach(function (k) { e.re[k] = [R[k].k, ganho[k] || 0]; }); } else if (fase === 'placar') e.ga = ganho; return e;
    }

    /* ---------- sair ---------- */
    function sai() { location.hash = ''; if (E.isConnected && window.CLEAN) { window.CLEAN(); window.CLEAN = null; menu(); } }
    function voltar() {
      S.toca('toque'); if (!sala && fase === 'casa') return sai(); if (!sala) { limpa(); return casa(); } if (fase === 'casa') return telaSala();
      var m = D.createElement('div'); m.className = 'kfim'; m.innerHTML = '<div role="dialog" aria-label="Encerrar a partida"><h2>Encerrar a partida?</h2>' + K.bot('Continuar jogando', { id: 'kn0', c: '' }) + K.bot('Encerrar', { id: 'ks0', c: 'ver' }) + '</div>'; E.appendChild(m); m.onclick = function (e) { if (e.target === m) m.remove(); }; liga('kn0', function () { m.remove(); }); liga('ks0', function () { var s = sala; sala = null; esquece(); s.fecha(); limpa(); solo.pts = 0; casa(); });
    }
    function limpa() { clearTimeout(tempo); clearInterval(tic); S.fundo(false); if ('speechSynthesis' in window) speechSynthesis.cancel(); }
    function tecla(e) { if (e.target.tagName === 'INPUT') return; var k = '1234'.indexOf(e.key); if (k < 0) k = 'abcd'.indexOf(e.key.toLowerCase()); if (fase === 'pergunta' && eu && k >= 0 && e.key.length === 1) responde(eu, { i: i, k: k, ms: Date.now() - T0 }); }
    D.addEventListener('keydown', tecla);
    window.CLEAN = function () { morto = true; limpa(); D.removeEventListener('keydown', tecla); E.remove(); if (sala) { var s = sala; sala = null; esquece(); s.fecha(); } };

    /* se a página recarregar no meio, a partida continua de onde estava */
    var V = null; try { V = JSON.parse(sessionStorage.getItem(GUARDA)); } catch (e) {}
    if (V && V.g === g.id && Date.now() - V.t < 20 * 60e3) { Q = V.Q; i = V.i; nv = V.nv; cfg = V.cfg; erros = V.erros; resumo = V.resumo; fase = V.fase; if (fase === 'casa') fase = 'sala'; V.gente.forEach(function (p) { if (!p.eu) p.on = 0; }); abreSala(V); if (fase === 'conta' || fase === 'pergunta') { fase = 'conta'; contagem(); } else if (fase === 'revela' || fase === 'placar') placar(); else if (fase === 'podio') podio(); } else casa();
  }
  window.EBG_QUIZ = { abre: quiz, nivel: nivel, NV: NV };
  Object.assign(RUN, { gq: quiz });
  if (location.hash === '#g/gq') openG('gq');
})();
