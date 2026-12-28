/* ÁREA NOVA · jogos: a tela de quem foi convidado (jogar.html#CODIGO). Só pede um apelido. Não lê nem grava nada do banco: só recebe e responde esta partida. */
(function () {
  'use strict';
  var K = window.EBG_KQ, S = window.EBG_SOM, D = document, E = D.getElementById('kq'), esc = K.esc, cod = (location.hash.slice(1).toUpperCase().match(/[A-Z0-9]{4,8}/) || [''])[0], sala = null, e = null, chave = '', minha = null, fimDe = 0, ini = 0, tic = null, tanto = 0, cor = Math.floor(Math.random() * 8);
  function le(k) { try { return localStorage.getItem(k) || ''; } catch (x) { return ''; } } function poe(k, v) { try { localStorage.setItem(k, v); } catch (x) {} }
  S.mudo(le('jg_mudo') === '1');
  function q(s) { return E.querySelector(s); }
  function pinta(meio, corpo) {
    E.innerHTML = '<div class="ktop">' + (sala ? '<button type="button" class="kico" id="kv" aria-label="Sair da partida">' + K.ic('x') + '</button>' : '<span style="width:46px"></span>') + '<div class="kmeio">' + (meio || '') + '</div><button type="button" class="kico" id="km" aria-label="Som">' + K.ic(S.mudo() ? 'mudo' : 'som') + '</button></div>' + corpo; E.scrollTop = 0;
    q('#km').onclick = function () { var m = !S.mudo(); S.mudo(m); poe('jg_mudo', m ? '1' : ''); this.innerHTML = K.ic(m ? 'mudo' : 'som'); if (!m) S.toca('toque'); };
    if (q('#kv')) q('#kv').onclick = function () { S.toca('toque'); var m = D.createElement('div'); m.className = 'kfim'; m.innerHTML = '<div role="dialog" aria-label="Sair da partida"><h2>Sair da partida?</h2>' + K.bot('Continuar jogando', { id: 'kn0' }) + K.bot('Sair', { id: 'ks0', c: 'ver' }) + '</div>'; E.appendChild(m); q('#kn0').onclick = function () { m.remove(); }; q('#ks0').onclick = function () { sala.sai(); sala = null; chave = ''; clearInterval(tic); porta(); }; };
  }
  function centro(h) { return '<div class="kcorpo">' + h + '</div>'; }
  /* ---------- porta: só o apelido (e o código, se veio sem) ---------- */
  function porta(aviso) {
    pinta('', centro('<img class="kfig" src="nova/img/jogos/gq.webp" alt=""><h1>Bora jogar inglês</h1>' + (aviso ? '<div class="kfaixa no" style="max-width:420px"><span>' + esc(aviso) + '</span></div>' : '') + '<form class="kesc" style="max-width:380px" id="kf">' + (cod && !aviso ? '' : '<input class="knome" id="kc" maxlength="8" autocapitalize="characters" autocomplete="off" aria-label="Código da partida" placeholder="Código" value="">') + '<input class="knome" id="kn" maxlength="14" autocomplete="given-name" aria-label="Seu nome" placeholder="Seu nome" value="' + esc(le('jg_nome')) + '">' + K.bot('Entrar', { id: 'ke', i: 'play', c: 'g vd' }) + '</form>'));
    q('#ke').type = 'submit'; q('#kf').onsubmit = function (ev) { ev.preventDefault(); S.acorda(); var c = q('#kc'), n = EBG_SALA.limpo(q('#kn').value, 14); if (c) cod = c.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (c && cod.length < 4) return c.focus(); if (!n) return q('#kn').focus(); poe('jg_nome', n); S.toca('toque'); entra(n); };
    if (matchMedia('(pointer:fine)').matches && q('#kn')) q('#kn').focus();
  }
  function entra(n) {
    history.replaceState(null, '', '#' + cod); chave = ''; e = null;
    sala = EBG_SALA.entra(cod, { nome: n, cor: cor, aoEstado: chega, aoSituacao: function (s) {
      if (s === 'entrando') pinta('', centro('<div class="kgira"></div><h2>Entrando</h2>'));
      else if (s === 'sumiu') { chave = ''; para(); pinta('', centro('<div class="kgira"></div><h2>' + (e ? 'Reconectando' : 'Essa partida não está aberta agora') + '</h2>')); }
      else if (s === 'fim' || s === 'fora') { para(); sala = null; cod = ''; e = null; pinta('', centro('<img class="kfig" src="nova/img/jogos/gq.webp" alt=""><h1>' + (s === 'fim' ? 'Partida encerrada' : 'Você saiu da partida') + '</h1>' + K.bot('Entrar em outra', { id: 'ko', i: 'play', c: 'g' }))); q('#ko').onclick = function () { S.toca('toque'); porta(); }; }
    } });
    pinta('', centro('<div class="kgira"></div><h2>Entrando</h2>'));
  }
  function para() { clearInterval(tic); S.fundo(false); }
  function G(x) { return (x.g || []).map(function (g) { return { id: g[0], n: g[1], c: g[2], pts: g[3], seq: g[4], on: g[5] }; }); }
  function meio(x) { return '<b style="font-weight:600">' + (x.i + 1) + ' de ' + x.n + '</b>'; }
  function lugar(x) { return K.ordem(G(x)).map(function (g) { return g.id; }).indexOf(x.eu.id) + 1; }
  /* ---------- cada estado que chega ---------- */
  function chega(x) {
    var ant = e, c = x.f + ':' + x.i + ':' + x.nv; e = x; if (x.f === 'pergunta') fimDe = Date.now() + x.r; if (c === chave) { if (x.f === 'sala') espera(x, true); else if (x.f === 'pergunta') resta(); return; } chave = c; para();
    if (x.f === 'sala' || x.f === 'casa') espera(x);
    else if (x.f === 'conta') { pinta('', centro('<div class="kcont" style="font-size:88px">Prepare-se</div>')); S.toca('conta'); }
    else if (x.f === 'pergunta') per(x); else if (x.f === 'revela') rev(x);
    else if (x.f === 'placar') { pinta(meio(x), centro('<h2>Você está em ' + lugar(x) + 'º</h2>' + K.placar(G(x), x.ga || {}, x.eu.id, 5))); K.conta(E); S.toca('sobe'); }
    else if (x.f === 'podio') { var l = lugar(x); pinta('', '<div class="kcorpo sobe"><h1>' + (l === 1 ? 'Você venceu!' : l + 'º lugar') + '</h1>' + K.podio(G(x), x.eu.id) + '</div>'); S.toca('tambor'); setTimeout(function () { if (e && e.f === 'podio') { S.toca('vitoria'); K.festa(); } }, x.g.length > 2 ? 1300 : 800); }
  }
  function espera(x, so) {
    var J = G(x); if (so && q('#kl')) { var tem = {}; [].slice.call(q('#kl').children).forEach(function (el) { var g = J.filter(function (p) { return p.id === el.dataset.g; })[0]; if (!g) return el.remove(); tem[g.id] = 1; el.classList.toggle('off', !g.on); el.querySelector('b').textContent = g.n; }); J.forEach(function (g) { if (!tem[g.id]) { q('#kl').insertAdjacentHTML('beforeend', K.pessoa(g)); S.toca('entrou', J.length); } }); return; }
    pinta('', centro('<h1>' + esc(x.eu.n) + ', você está dentro</h1><div class="kgente" id="kl">' + J.map(function (g) { return K.pessoa(g); }).join('') + '</div><div class="kresp"><div class="kgira" style="width:30px;height:30px;border-width:4px"></div>Já vai começar</div>')); S.toca('ja');
  }
  function resta() { var r = Math.ceil((fimDe - Date.now()) / 1000), el = q('.krel'); if (el) el.querySelector('b').textContent = Math.max(0, r); return r; }
  function per(x) {
    minha = null; ini = Date.now() - (x.t - x.r); var feito = (x.ja || []).indexOf(x.eu.id) >= 0;
    pinta(meio(x) + K.relogio(x.t, x.r), '<div class="kcorpo"><div class="kper' + (x.q.length > 85 ? ' m' : '') + '"><div>' + K.pergunta(x.q) + '</div></div>' + K.opcoes({ ops: x.o, trava: feito }) + '<div class="kresp" id="kr" aria-live="polite">' + (feito ? 'Resposta enviada' : '') + '</div></div>');
    E.querySelectorAll('.kop').forEach(function (b) { b.onclick = function () { if (minha != null) return; minha = +b.dataset.k; S.toca('escolhe'); S.fundo(false); var o = q('.kops'), i = x.i; o.classList.add('foi'); b.classList.add('minha'); o.querySelectorAll('.kop').forEach(function (y) { y.disabled = true; }); if (navigator.vibrate) navigator.vibrate(25); q('#kr').textContent = 'Enviando'; sala.responde({ i: i, k: minha, ms: Math.max(0, Date.now() - ini) }).then(function () { if (e && e.i === i && q('#kr')) q('#kr').textContent = 'Resposta enviada'; }, function () { if (e && e.i === i && e.f === 'pergunta') { minha = null; o.classList.remove('foi'); b.classList.remove('minha'); o.querySelectorAll('.kop').forEach(function (y) { y.disabled = false; }); q('#kr').textContent = 'Sem internet. Toque de novo.'; } }); }; });
    if (!feito) S.fundo(true); var ult = 9; tic = setInterval(function () { var r = resta(); if (r <= 5 && r > 0 && r !== ult && minha == null) { ult = r; q('.krel').classList.add('fim'); S.apressa(); S.toca('tic'); } if (r <= 0) { para(); E.querySelectorAll('.kop').forEach(function (b) { b.disabled = true; }); } }, 150);
  }
  function rev(x) {
    var m = (x.re || {})[x.eu.id], ok = m && m[0] === x.c;
    pinta(meio(x), '<div class="kcorpo"><h1>' + (ok ? 'Acertou!' : m ? 'Quase!' : 'Acabou o tempo') + '</h1><div class="kper m" style="animation:none;min-height:0"><div>' + K.pergunta(x.q, /_{2,}/.test(x.q) ? x.o[x.c] : null) + '</div></div>' + K.opcoes({ ops: x.o, minha: m ? m[0] : null, certa: x.c, conta: x.ct }) + '<div class="kfaixa ' + (ok ? 'ok' : 'no') + '"><b class="kgan">' + (ok ? '+' + m[1] : '0') + '</b><span>' + esc(x.x) + '</span>' + (x.eu.seq > 1 ? '<b class="kseq">' + K.ic('fogo') + x.eu.seq + '</b>' : '') + '</div></div>');
    S.toca(ok ? 'certo' : 'errado'); if (navigator.vibrate) navigator.vibrate(ok ? [30, 40, 30] : 120);
  }
  addEventListener('hashchange', function () { var c = (location.hash.slice(1).toUpperCase().match(/[A-Z0-9]{4,8}/) || [''])[0]; if (c && c !== cod) { if (sala) sala.sai(); sala = null; cod = c; para(); porta(); } });
  porta();
})();
