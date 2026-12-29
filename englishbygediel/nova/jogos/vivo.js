/* ÁREA NOVA · jogos: a partida no visual novo, sozinho ou em grupo por link. Entra por cima da jogos.html (só na jogos-area.html).
   Quem cria manda na partida; os convidados entram pela jogar.html sem cadastro (nova/jogos/sala.js). As telas de cada rodada estão em tipos.js; o que cada jogo sorteia, em fontes.js. */
(function () {
  'use strict';
  var K = window.EBG_KQ, S = window.EBG_SOM, T = window.EBG_TIPOS, D = document, esc = K.esc, NV = window.EBG_NVS.lista, GUARDA = 'jogos:sala', JG = window.EBG_FONTES;
  function le(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function poe(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function eProf() { try { return !!(parent !== window && parent._isAdmin); } catch (e) { return false; } }
  function primeiroNome() { try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^sb-.*-auth-token$/.test(k)) { var u = (JSON.parse(localStorage.getItem(k)) || {}).user, m = (u && u.user_metadata) || {}, n = m.apelido && m.apelido !== '-' ? m.apelido : m.full_name || m.name || ''; if (n) return String(n).trim().split(/\s+/)[0]; } } } catch (e) {} return ST.players && ST.players[0] || ''; }

  function partida(g, F, antigo) {
    var CH = 'jogos:p:' + g.id, cfg = Object.assign({ n: F.n[1], t: F.t[1], jogo: !eProf() }, le(CH, {})), nv = EBG_NV(), fase = 'casa', sala = null, Q = [], i = 0, T0 = 0, tempo = null, tic = null, R = {}, ganho = {}, eu = null, erros = [], fimDe = 0, resumo = [], morto = false, rev = null, TR = [], ordem = [], a = null, votos = {}, parou = false;
    if (F.n.indexOf(cfg.n) < 0) cfg.n = F.n[1]; if (F.t.indexOf(cfg.t) < 0) cfg.t = F.t[1];
    A().innerHTML = ''; D.documentElement.classList.add('kpalco'); var E = D.createElement('div'); E.className = 'kq'; E.setAttribute('role', 'application'); D.body.appendChild(E); S.mudo(!!ST.mute);
    var solo = { id: 'dono', n: '', c: 0, pts: 0, seq: 0, on: 1, eu: true }, tipo = F.tipo, img = 'nova/img/jogos/' + g.id + '.webp';
    function gente() { return sala ? sala.gente : [solo]; }
    function jogam() { return gente().filter(function (p) { return p.on; }); }
    function solta() { if (sala) { sala.solta(); lembra(); } }
    function lembra() { if (sala) try { sessionStorage.setItem(GUARDA, JSON.stringify({ g: g.id, cod: sala.cod, t: Date.now(), gente: sala.gente, Q: Q, i: i, fase: fase, nv: nv, cfg: cfg, erros: erros, resumo: resumo, ordem: ordem, votos: votos })); } catch (e) {} }
    function esquece() { try { sessionStorage.removeItem(GUARDA); } catch (e) {} }
    function guardaCfg() { poe(CH, cfg); }

    function topo(meio, extra) { return '<div class="ktop"><button type="button" class="kico" id="kv" aria-label="Voltar">' + K.ic('esq') + '</button><div class="kmeio">' + (meio || '') + '</div>' + (extra || '') + (sala && D.fullscreenEnabled ? '<button type="button" class="kico" id="kt" aria-label="Tela cheia">' + K.ic('ampliar') + '</button>' : '') + '<button type="button" class="kico" id="km" aria-label="' + (S.mudo() ? 'Ligar o som' : 'Desligar o som') + '">' + K.ic(S.mudo() ? 'mudo' : 'som') + '</button></div>'; }
    function pinta(meio, corpo, extra) { E.innerHTML = topo(meio, extra) + corpo; E.scrollTop = 0; liga('kv', voltar); liga('km', function () { ST.mute = !S.mudo(); save(); S.mudo(ST.mute); if (!ST.mute) { S.toca('toque'); if (fase === 'rodada' && F.musica) S.fundo(true); } var b = q('#km'); b.innerHTML = K.ic(ST.mute ? 'mudo' : 'som'); b.setAttribute('aria-label', ST.mute ? 'Ligar o som' : 'Desligar o som'); }); liga('kt', function () { if (D.fullscreenElement) D.exitFullscreen(); else D.documentElement.requestFullscreen().catch(function () {}); }); }
    function q(s) { return E.querySelector(s); }
    function liga(id, f) { var b = q('#' + id); if (b) b.onclick = f; return b; }
    function passos() { return '<div class="kpass" role="img" aria-label="' + (i + 1) + ' de ' + Q.length + '">' + Q.map(function (_, k) { return '<i class="' + (k === i && fase === 'rodada' ? 'n' : k <= i && resumo[k] !== undefined ? (resumo[k] ? 'd' : 'e') : k === i ? 'n' : '') + '"></i>'; }).join('') + '</div>'; }

    /* ---------- começo ---------- */
    function seg(nome, vals, atual, icone) { return '<div class="kseg" role="group" data-seg="' + nome + '">' + vals.map(function (v) { return '<button type="button" data-v="' + esc(v[0]) + '" aria-pressed="' + (v[0] === atual) + '" class="' + (v[0] === atual ? 'on' : '') + '">' + (icone ? K.ic(icone) : '') + esc(v[1]) + '</button>'; }).join('') + '</div>'; }
    function casa() {
      fase = 'casa'; var C = F.cats ? F.cats() : null; if (C && C.indexOf(cfg.cat) < 0) cfg.cat = C[0];
      pinta('', '<div class="kcorpo"><img class="kfig" src="' + img + '" alt=""><h1>' + esc(g.n) + '</h1><div class="kesc">' + seg('nv', NV.map(function (n) { return [n, n]; }), nv) + (C ? '<div class="kfil" data-seg="cat">' + C.map(function (c) { return '<button type="button" data-v="' + esc(c) + '" class="' + (c === cfg.cat ? 'on' : '') + '">' + esc(c) + '</button>'; }).join('') + '</div>' : '') + seg('n', F.n.map(function (n) { return [n, String(n)]; }), cfg.n, F.in || 'pergunta') + seg('t', F.t.map(function (n) { return [n, n + ' s']; }), cfg.t, 'relogio') + '</div><div class="kacoes">' + (sala ? K.bot('Voltar pra sala', { id: 'kg', i: 'pessoas', c: 'g' }) : K.bot(F.solo ? 'Jogar sozinho' : F.aqui || 'Jogar aqui', { id: 'ks', i: 'play', c: 'g br' }) + K.bot('Jogar por link', { id: 'kg', i: 'pessoas', c: 'g' })) + '</div></div>');
      E.querySelectorAll('[data-seg] button').forEach(function (b) { b.onclick = function () { var s = b.parentNode.dataset.seg, v = b.dataset.v; if (s === 'nv') { nv = v; window.EBG_NIVEL_MUDA(v); if (F.cats) { S.toca('escolhe'); return casa(); } } else { cfg[s] = s === 'cat' ? v : +v; guardaCfg(); } S.toca('escolhe'); b.parentNode.querySelectorAll('button').forEach(function (o) { var on = o === b; o.classList.toggle('on', on); o.setAttribute('aria-pressed', on); }); }; });
      liga('ks', function () { S.toca('toque'); if (F.solo) { solo.pts = solo.seq = 0; eu = solo; comeca(); } else { window.CLEAN(); window.CLEAN = null; antigo(g); } }); liga('kg', function () { S.toca('toque'); abreSala(); });
    }

    /* ---------- sala ---------- */
    function abreSala(volta) {
      if (!sala) sala = EBG_SALA.cria({ jogo: g.id, cod: volta && volta.cod, gente: volta && volta.gente, estado: estado, aoEntrar: function () { S.toca('entrou', sala.gente.length - 1); }, aoMudar: function () { mudou(); }, aoResposta: responde, aoEvento: function (p, ev, d) { if (ev === 'd' && fase === 'rodada' && d.i === i && Q[i].d.vez === p.id && Array.isArray(d.l)) traco(p.id, d.l); }, aoLigar: function () { if (fase === 'sala') lista(); } });
      if (cfg.jogo) eu = sala.eu(cfg.nome || primeiroNome() || 'Eu', 0); else { eu = null; semMim(); } lembra(); if (!volta || fase === 'sala') telaSala();
    }
    function semMim() { for (var k = sala.gente.length - 1; k >= 0; k--) if (sala.gente[k].eu) sala.gente.splice(k, 1); }
    function qr(t) { var c = window.qrcode(0, 'M'); c.addData(t); c.make(); var n = c.getModuleCount(), p = ''; for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (c.isDark(y, x)) p += 'M' + x + ' ' + y + 'h1v1h-1z'; return '<svg viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges" role="img" aria-label="QR code pra entrar na partida"><path fill="#13214f" d="' + p + '"/></svg>'; }
    function telaSala() {
      fase = 'sala'; var conv = 'Vem jogar inglês comigo: ' + sala.link;
      pinta('<h2>' + esc(g.n) + ' · ' + nv + '</h2>', '<div class="kcorpo sobe"><div class="ksala"><div class="kvid kconv"><div class="kqr">' + qr(sala.link) + '</div><div class="kcod">' + sala.cod + '</div>' + K.bot('Chamar no WhatsApp', { id: 'kw', i: 'whatsapp', m: 1, c: 'zp' }) + '<div class="kdois">' + K.bot('Copiar link', { id: 'kc', i: 'link', c: 'br' }) + K.bot(navigator.share ? 'Enviar' : 'Abrir', { id: 'ke', i: navigator.share ? 'compartilhar' : 'celular', c: 'br' }) + '</div></div>' +
        '<div class="kvid" style="display:grid;gap:18px"><h2 id="kq"></h2><div class="kgente" id="kl"></div><div class="kliga"><span>Eu também jogo</span><button type="button" class="kch' + (cfg.jogo ? ' on' : '') + '" id="kj" role="switch" aria-checked="' + !!cfg.jogo + '" aria-label="Eu também jogo"></button></div>' + (cfg.jogo ? '<input class="knome" id="kn" maxlength="14" autocomplete="off" aria-label="Seu nome" placeholder="Seu nome" value="' + esc(eu ? eu.n : '') + '">' : '') + K.bot('Começar', { id: 'kgo', i: 'play', c: 'g vd' }) + '</div></div></div>');
      liga('kw', function () { S.toca('toque'); window.open('https://wa.me/?text=' + encodeURIComponent(conv), '_blank', 'noopener'); });
      liga('kc', function () { S.toca('toque'); var b = q('#kc span'); copia(sala.link).then(function () { b.textContent = 'Copiado'; setTimeout(function () { if (b.isConnected) b.textContent = 'Copiar link'; }, 1600); }, function () { b.textContent = sala.cod; }); });
      liga('ke', function () { S.toca('toque'); if (navigator.share) navigator.share({ title: g.n, text: 'Vem jogar inglês comigo', url: sala.link }).catch(function () {}); else window.open(sala.link, '_blank', 'noopener'); });
      liga('kj', function () { S.toca('escolhe'); cfg.jogo = !cfg.jogo; guardaCfg(); if (cfg.jogo) eu = sala.eu(cfg.nome || primeiroNome() || 'Eu', 0); else { eu = null; semMim(); } telaSala(); solta(); });
      var n = q('#kn'); if (n) n.oninput = function () { eu.n = EBG_SALA.limpo(n.value, 14) || 'Eu'; cfg.nome = EBG_SALA.limpo(n.value, 14); guardaCfg(); lista(); solta(); };
      liga('kgo', function () { S.toca('toque'); comeca(); }); lista(); solta();
    }
    function copia(t) { if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t); return new Promise(function (ok, no) { var x = D.createElement('textarea'); x.value = t; x.style.cssText = 'position:fixed;opacity:0'; D.body.appendChild(x); x.select(); D.execCommand('copy') ? ok() : no(); x.remove(); }); }
    function lista() { var l = q('#kl'), J = gente(), h = q('#kq'), min = F.min || 1; if (!l) return; h.textContent = J.length ? J.length + (J.length > 1 ? ' jogadores' : ' jogador') : 'Esperando a galera'; var tem = {}; [].slice.call(l.children).forEach(function (e) { var p = J.filter(function (y) { return y.id === e.dataset.g; })[0]; if (!p) return e.remove(); tem[p.id] = 1; e.classList.toggle('off', !p.on); var b = e.querySelector('b'); if (b.textContent !== p.n) { b.textContent = p.n; e.querySelector('.kbola').textContent = p.n.charAt(0).toUpperCase(); } }); J.forEach(function (p) { if (!tem[p.id]) l.insertAdjacentHTML('beforeend', K.pessoa(p, true)); }); l.querySelectorAll('[data-tira]').forEach(function (b) { b.onclick = function () { sala.tira(b.dataset.tira); lista(); }; }); if (!J.length) l.innerHTML = '<div class="kvazia"><div class="kgira" style="margin:0 auto"></div></div>'; var go = q('#kgo'), falta = min - jogam().length; go.disabled = falta > 0 || !sala.ligada(); go.querySelector('span').textContent = falta > 0 && J.length ? 'Falta ' + falta + ' pra começar' : 'Começar'; }
    function mudou() { if (fase === 'sala') lista(); else if (fase === 'rodada') { conta(); if (Q[i].d.vez && !gente().some(function (p) { return p.on && p.id === Q[i].d.vez; }) && tipo !== 'carta') tempo = setTimeout(function () { if (fase === 'rodada' && !gente().some(function (p) { return p.on && p.id === Q[i].d.vez; })) revela(); }, 9000); } lembra(); }

    /* ---------- partida ---------- */
    function comeca() { Q = F.fonte(nv, cfg.n, cfg.cat, jogam().length); i = 0; erros = []; resumo = []; ganho = {}; votos = {}; ordem = embaralha(jogam().map(function (p) { return p.id; })); gente().forEach(function (p) { p.pts = 0; p.seq = 0; p.ac = 0; }); contagem(); }
    function embaralha(l) { l = l.slice(); for (var k = l.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), x = l[k]; l[k] = l[j]; l[j] = x; } return l; }
    function daVez() { jogam().forEach(function (p) { if (ordem.indexOf(p.id) < 0) ordem.push(p.id); }); var on = ordem.filter(function (id) { return jogam().some(function (p) { return p.id === id; }); }); if (!on.length) return ''; var id = on[0]; ordem.splice(ordem.indexOf(id), 1); ordem.push(id); return id; }
    function contagem() {
      fase = 'conta'; solta(); var n = 3; (function f() { if (morto || fase !== 'conta') return; if (!n) { S.toca('ja'); return rodada(); } pinta('<h2>' + nv + '</h2>', '<div class="kcorpo"><div class="kcont">' + n + '</div></div>'); S.toca('conta'); n--; tempo = setTimeout(f, 850); })();
    }
    function rodada() {
      fase = 'rodada'; R = {}; ganho = {}; TR = []; rev = null; parou = false; T0 = Date.now(); fimDe = T0 + cfg.t * 1000; var p = Q[i]; if (F.vez) p.d.vez = daVez();
      a = { raiz: E, eu: eu ? 'dono' : null, dono: true, gente: gente(), seq: eu ? eu.seq : 0, nome: nome, fala: fala, manda: function (d) { responde(eu, Object.assign({ i: i, ms: Date.now() - T0 }, d)); }, traco: function (l) { traco('dono', l); } };
      var x = estado(); if (!sala) x.so = 1; pinta(passos() + K.relogio(cfg.t * 1000, cfg.t * 1000), '<div class="kcorpo' + (tipo === 'stop' || tipo === 'desenho' ? ' sobe' : '') + '">' + T[tipo].rodada(x, a) + (sala ? '<div class="krod">' + (tipo === 'carta' ? K.bot(i + 1 < Q.length ? 'Próxima' : 'Ver o pódio', { id: 'kx', i: 'dir', c: 'g' }) : K.bot(tipo === 'stop' ? 'Encerrar' : 'Mostrar resposta', { id: 'kx', c: 'vi' })) + '</div>' : '') + '</div>'); T[tipo].liga(E, x, a);
      liga('kx', function () { S.toca('toque'); if (tipo === 'stop') return para(); revela(); }); if (F.musica) S.fundo(true); solta(); conta(); clearInterval(tic);
      tic = setInterval(function () { var r = Math.ceil((fimDe - Date.now()) / 1000), e = q('.krel'); if (!e) return; e.querySelector('b').textContent = Math.max(0, r); if (r <= 5 && r > 0 && e.dataset.r !== String(r)) { e.dataset.r = r; e.classList.add('fim'); S.apressa(); S.toca('tic'); } if (Date.now() >= fimDe + (sala ? 700 : 0)) { clearInterval(tic); if (tipo === 'carta') { S.toca('tempo'); return; } if (tipo === 'stop') return para(); if (!R.dono && eu) S.toca('tempo'); revela(); } }, 120);
    }
    function nome(id) { var p = gente().filter(function (y) { return y.id === id; })[0]; return p ? p.n : ''; }
    function fala(t, v) { if (window.say) say(t, v); }
    function traco(de, l) { l = l.slice(0, 60); TR = l.some(function (t) { return t[0] < 0; }) ? [] : TR.concat(l); if (de !== 'dono' && a.risca) a.risca(l); if (sala) sala.manda('d', { i: i, l: l, de: de }); }
    function quemResponde() { var v = Q[i].d.vez; return jogam().filter(function (p) { return !v || (Q[i].d.inv ? p.id === v : p.id !== v); }); }
    function responde(p, d) {
      if (fase !== 'rodada' || d.i !== i || R[p.id] || !p) return; var v = Q[i].d.vez, ja = Date.now() - T0, ms = Math.min(cfg.t * 1000, Math.max(0, +d.ms || 0, p.eu ? 0 : ja - 4000));   // atraso da internet não tira ponto; tempo inventado também não ajuda
      if (tipo === 'escolha') { if (!(d.k >= 0 && d.k <= 3)) return; R[p.id] = { k: d.k | 0, ms: ms }; } else if (tipo === 'stop') { R[p.id] = { a: (Array.isArray(d.a) ? d.a : []).slice(0, 12).map(function (t) { return EBG_SALA.limpo(t, 30); }), ms: ms }; if (d.stop && !parou) para(); }
      else { if (v && tipo !== 'carta' && (Q[i].d.inv ? p.id !== v : p.id === v)) return; R[p.id] = { ok: 1, er: Math.min(9, d.er | 0), ms: ms }; }
      if (!p.eu) S.toca('entrou', Object.keys(R).length); conta(); if (sala) sala.solta(); if (tipo === 'carta') return;
      if (quemResponde().every(function (y) { return R[y.id]; })) { clearInterval(tic); S.fundo(false); clearTimeout(tempo); tempo = setTimeout(revela, p.eu && !sala ? 260 : 550); }
    }
    function para() { if (parou || fase !== 'rodada') return; parou = true; clearInterval(tic); S.toca('tempo'); solta(); if (a.entrega) a.entrega(false); tempo = setTimeout(revela, sala ? 2600 : 200); }   // STOP: todo mundo entrega o que escreveu
    function conta() { if (fase !== 'rodada' || !a) return; a.gente = gente(); var x = estado(); if (T[tipo].muda) T[tipo].muda(E, x, a); else T.quem(x, a); }
    function pontos(r) { return Math.max(200, Math.round((1000 - 500 * r.ms / (cfg.t * 1000)) / 10) * 10 - (r.er || 0) * 100); }
    function da(p, n) { ganho[p.id] = (ganho[p.id] || 0) + n; p.pts += n; }
    function revela() {
      if (fase !== 'rodada' || morto) return; clearInterval(tic); clearTimeout(tempo); S.fundo(false); var p = Q[i], V = p.d.vez && gente().filter(function (y) { return y.id === p.d.vez; })[0];
      if (tipo === 'carta') { if (V) da(V, Object.keys(R).length * 100); resumo[i] = 1; return segue(); }
      rev = { re: {}, x: p.x || '', som: p.som };
      if (tipo === 'escolha') { rev.ct = [0, 0, 0, 0]; Object.keys(R).forEach(function (k) { rev.ct[R[k].k]++; }); }
      if (tipo === 'escolha' && p.d.voto) { Object.keys(R).forEach(function (k) { rev.re[k] = [R[k].k, 0]; (votos[k] = votos[k] || [])[i] = R[k].k; }); var vv = embaralha(Object.keys(R)); rev.vez = sala && vv[0]; var lado = vv.length ? R[vv[0]].k : 0; rev.frase = 'I would rather ' + p.d.ops[lado] + ' because…'; resumo[i] = 1; }
      else if (tipo === 'stop') { rev.tab = p.d.cats.map(function (c, k) { var l = []; Object.keys(R).forEach(function (id) { var w = R[id].a[k]; if (w) l.push([id, w, vale(p, k, w) ? 1 : 0]); }); return l; }); rev.ex = p.ex; somaStop(); resumo[i] = 1; }
      else {
        var certo = function (y) { var r = R[y.id]; return r && (tipo === 'escolha' ? r.k === p.c : r.ok); };
        gente().forEach(function (y) { if (y === V && !p.d.inv) return; if (p.d.inv && y !== V) return; if (certo(y)) { y.seq = (y.seq || 0) + 1; y.ac = (y.ac || 0) + 1; da(y, pontos(R[y.id]) + Math.min(5, y.seq - 1) * 100); } else if (!V) { y.seq = 0; } });
        if (V) { var ac = Object.keys(R).length; if (p.d.inv) { if (R[V.id]) gente().forEach(function (y) { if (y !== V && y.on) da(y, 200); }); } else if (ac) da(V, Math.min(1000, ac * 300)); }
        gente().forEach(function (y) { if (R[y.id] || ganho[y.id]) rev.re[y.id] = [R[y.id] ? R[y.id].k : null, ganho[y.id] || 0]; }); if (tipo === 'escolha') rev.c = p.c; rev.certa = p.certa; resumo[i] = eu ? !!ganho.dono : Object.keys(R).length > 0; if (eu && !ganho.dono && !V) erros.push(p);
      }
      fase = 'revela'; mostra(); if (tipo !== 'stop') S.toca(!eu || p.d.voto ? 'sobe' : ganho.dono ? 'certo' : 'errado'); else S.toca('sobe'); solta();
      if (eu && !sala && ganho.dono && p.som) tempo = setTimeout(function () { if (fase === 'revela' && !S.mudo()) fala(p.som); }, 520);
    }
    function vale(p, k, w) { var n = T.norma(w); return n && n[0] === p.d.L.toLowerCase() && (p.lista[k].indexOf(n) >= 0 || window.EBG_FONTES.existe(n, k, p)); }
    function somaStop() { gente().forEach(function (y) { if (ganho[y.id]) y.pts -= ganho[y.id]; ganho[y.id] = 0; }); rev.tab.forEach(function (l) { l.forEach(function (r) { if (r[2]) { var n = T.norma(r[1]), rep = l.filter(function (o) { return o[2] && T.norma(o[1]) === n; }).length > 1; r[2] = rep ? 50 : 100; var y = gente().filter(function (o) { return o.id === r[0]; })[0]; if (y) da(y, r[2]); } }); }); }
    function mostra() {
      var ult = i + 1 >= Q.length, p = Q[i]; a.gente = gente(); a.seq = eu ? eu.seq : 0; var x = estado(); if (!sala) x.so = 1;
      pinta(passos(), '<div class="kcorpo' + (tipo === 'stop' ? ' sobe' : '') + '">' + T[tipo].revela(x, a) + K.bot(sala && !p.d.voto ? 'Ver o placar' : ult ? 'Ver resultado' : 'Próxima', { id: 'kx', i: sala && !p.d.voto ? 'trofeu' : 'dir', c: 'g' }) + '</div>');
      E.querySelectorAll('[data-fala]').forEach(function (b) { b.onclick = function () { fala(b.dataset.fala); }; }); E.querySelectorAll('[data-ac]').forEach(function (b) { b.onclick = function () { var c = b.dataset.ac.split(','), r = rev.tab[c[0]][c[1]]; r[2] = r[2] ? 0 : 1; somaStop(); S.toca('escolhe'); mostra(); solta(); }; });
      liga('kx', function () { S.toca('toque'); if (sala && !p.d.voto) placar(); else segue(); }); if (tipo !== 'stop') q('#kx').focus({ preventScroll: true });
    }
    function placar() { if (i + 1 >= Q.length) return podio(); fase = 'placar'; pinta(passos(), '<div class="kcorpo"><h2>Placar</h2>' + K.placar(gente(), ganho, eu && 'dono', 6) + K.bot('Próxima rodada', { id: 'kx', i: 'dir', c: 'g' }) + '</div>'); K.conta(E); S.toca('sobe'); liga('kx', function () { S.toca('toque'); segue(); }); q('#kx').focus({ preventScroll: true }); solta(); }
    function segue() { clearTimeout(tempo); if ('speechSynthesis' in window) speechSynthesis.cancel(); i++; if (i >= Q.length) return sala ? podio() : final(); rodada(); }
    function par() { var ids = Object.keys(votos).filter(function (k) { return nome(k); }), m = null; for (var x = 0; x < ids.length; x++) for (var y = x + 1; y < ids.length; y++) { var t = 0, ig = 0; for (var k = 0; k < Q.length; k++) if (votos[ids[x]][k] != null && votos[ids[y]][k] != null) { t++; if (votos[ids[x]][k] === votos[ids[y]][k]) ig++; } if (t && (!m || ig / t > m[2] / 100)) m = [ids[x], ids[y], Math.round(ig / t * 100)]; } return m; }
    function podio() {
      if (i >= Q.length) i = Q.length - 1; fase = 'podio'; var v = Q[0] && Q[0].d.voto; rev = v ? { par: par() } : null;
      pinta('<h2>' + nv + '</h2>', '<div class="kcorpo sobe">' + (v ? K.par(rev.par, gente()) : '<h1>Pódio</h1>' + K.podio(gente(), eu && 'dono')) + '<div class="kacoes">' + K.bot('Jogar de novo', { id: 'kd', i: 'repetir', c: 'g' }) + K.bot('Trocar o nível', { id: 'kz', i: 'escada', c: 'g vi' }) + '</div></div>');
      S.toca('tambor'); tempo = setTimeout(function () { if (fase === 'podio' && !morto) { S.toca('vitoria'); K.festa(); } }, gente().length > 2 ? 1300 : 800); liga('kd', function () { S.toca('toque'); telaSala(); }); liga('kz', function () { S.toca('toque'); casa(); solta(); }); solta(); if (eu) marca(eu.pts);
    }
    function marca(pts) { if (eProf()) return; try { played(g.id); addXP(Math.max(5, Math.round(pts / 60))); best(g.id, Math.round(pts / 60)); } catch (e) {} }   // mesma escala dos recordes de antes; professor não pontua
    function final() {
      fase = 'final'; var ac = Q.length - erros.length, bom = ac / Q.length >= .8; marca(solo.pts);
      pinta('<h2>' + nv + '</h2>', '<div class="kcorpo' + (erros.length > 2 ? ' sobe' : '') + '"><div class="knum">' + ac + '<small style="font-size:.45em;opacity:.7">/' + Q.length + '</small></div><h2>' + solo.pts + ' pontos</h2><div class="kacoes">' + (bom && nv !== 'C2' ? K.bot('Subir pro ' + NV[NV.indexOf(nv) + 1], { id: 'ku', i: 'escada', c: 'g vd' }) : '') + K.bot('Jogar de novo', { id: 'kd', i: 'repetir', c: 'g' }) + K.bot('Chamar alguém', { id: 'kg', i: 'pessoas', c: 'g vi' }) + '</div>' +
        (erros.length ? '<div class="krev">' + erros.map(function (p) { return '<div>' + (tipo !== 'escolha' ? '<mark>' + esc(p.certa) + '</mark>' : /_{2,}/.test(p.d.q) ? K.pergunta(p.d.q, p.d.ops[p.c]) : esc(p.d.q) + ' <mark>' + esc(p.d.ops[p.c]) + '</mark>') + '<small>' + esc(p.x || '') + '</small></div>'; }).join('') + '</div>' : '') + '</div>');
      if (bom) { S.toca('vitoria'); K.festa(); } else S.toca('sobe');
      liga('kd', function () { S.toca('toque'); solo.pts = 0; comeca(); }); liga('ku', function () { nv = NV[NV.indexOf(nv) + 1]; window.EBG_NIVEL_MUDA(nv); S.toca('toque'); solo.pts = 0; comeca(); }); liga('kg', function () { S.toca('toque'); abreSala(); });
    }
    /* o que os convidados recebem; no quiz a resposta certa só vai junto depois que o tempo acaba */
    function estado() {
      var e = { f: fase, i: i, n: Q.length, nv: nv, t: cfg.t * 1000, tit: g.n, k: tipo }, p = Q[i];
      if (fase === 'rodada') { e.d = p.d; e.r = Math.max(0, fimDe - Date.now()); e.ja = Object.keys(R); if (parou) e.par = 1; if (tipo === 'desenho') e.tr = TR; } else if (fase === 'revela') { e.d = p.d; e.s = rev; } else if (fase === 'placar') e.ga = ganho; else if (fase === 'podio' && rev) e.s = rev; return e;
    }

    /* ---------- sair ---------- */
    function sai() { if (location.hash) location.hash = ''; else menu(); }
    function voltar() {
      S.toca('toque'); if (!sala && fase === 'casa') return sai(); if (!sala) { limpa(); return casa(); } if (fase === 'casa') return telaSala();
      var m = D.createElement('div'); m.className = 'kfim'; m.innerHTML = '<div role="dialog" aria-label="Encerrar a partida"><h2>Encerrar a partida?</h2>' + K.bot('Continuar jogando', { id: 'kn0', c: '' }) + K.bot('Encerrar', { id: 'ks0', c: 'ver' }) + '</div>'; E.appendChild(m); m.onclick = function (e) { if (e.target === m) m.remove(); }; liga('kn0', function () { m.remove(); }); liga('ks0', function () { var s = sala; sala = null; esquece(); s.fecha(); limpa(); solo.pts = 0; casa(); });
    }
    function limpa() { clearTimeout(tempo); clearInterval(tic); S.fundo(false); if ('speechSynthesis' in window) speechSynthesis.cancel(); }
    function tecla(e) { if (e.target.tagName === 'INPUT') return; var k = '1234'.indexOf(e.key); if (k < 0) k = 'abcd'.indexOf(e.key.toLowerCase()); if (fase === 'rodada' && tipo === 'escolha' && eu && k >= 0 && e.key.length === 1) { var b = E.querySelectorAll('.kop')[k]; if (b && !b.disabled) b.click(); } }
    D.addEventListener('keydown', tecla);
    window.CLEAN = function () { morto = true; limpa(); D.removeEventListener('keydown', tecla); E.remove(); if (sala) { var s = sala; sala = null; esquece(); s.fecha(); } };

    /* se a página recarregar no meio, a partida continua de onde estava */
    var V0 = null; try { V0 = JSON.parse(sessionStorage.getItem(GUARDA)); } catch (e) {}
    if (V0 && V0.g === g.id && V0.ordem && Date.now() - V0.t < 20 * 60e3) { Q = V0.Q; i = V0.i; nv = V0.nv; cfg = V0.cfg; erros = V0.erros; resumo = V0.resumo; ordem = V0.ordem; votos = V0.votos || {}; fase = V0.fase; if (fase === 'casa') fase = 'sala'; V0.gente.forEach(function (p) { if (!p.eu) p.on = 0; }); abreSala(V0); if (fase === 'conta' || fase === 'rodada') contagem(); else if (fase === 'revela' || fase === 'placar') { if (Q[i].d.voto) segue(); else placar(); } else if (fase === 'podio') podio(); } else casa();
  }
  Object.keys(JG.jogos).forEach(function (id) { var antigo = RUN[id]; RUN[id] = function (g) { partida(g, JG.jogos[id], antigo); }; });
  window.EBG_LINK = Object.keys(JG.jogos);
  if (/^#g\//.test(location.hash)) route(); else menu();
})();
