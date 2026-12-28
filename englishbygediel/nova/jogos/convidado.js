/* ÁREA NOVA · jogos: a tela de quem foi convidado (jogar.html#CODIGO). Só pede um apelido. Não lê nem grava nada do banco: só recebe e responde esta partida. */
(function () {
  'use strict';
  var K = window.EBG_KQ, S = window.EBG_SOM, T = window.EBG_TIPOS, D = document, E = D.getElementById('kq'), esc = K.esc, cod = (location.hash.slice(1).toUpperCase().match(/[A-Z0-9]{4,8}/) || [''])[0], sala = null, e = null, a = null, chave = '', fimDe = 0, ini = 0, tic = null, cor = Math.floor(Math.random() * 8), BAN = { escolha: 1, ordem: 1 };
  function le(k) { try { return localStorage.getItem(k) || ''; } catch (x) { return ''; } } function poe(k, v) { try { localStorage.setItem(k, v); } catch (x) {} }
  S.mudo(le('jg_mudo') === '1');
  function q(s) { return E.querySelector(s); }
  function pinta(meio, corpo) {
    E.innerHTML = '<div class="ktop">' + (sala ? '<button type="button" class="kico" id="kv" aria-label="Sair da partida">' + K.ic('x') + '</button>' : '<span style="width:46px"></span>') + '<div class="kmeio">' + (meio || '') + '</div><button type="button" class="kico" id="km" aria-label="Som">' + K.ic(S.mudo() ? 'mudo' : 'som') + '</button></div>' + corpo; E.scrollTop = 0;
    q('#km').onclick = function () { var m = !S.mudo(); S.mudo(m); poe('jg_mudo', m ? '1' : ''); this.innerHTML = K.ic(m ? 'mudo' : 'som'); if (!m) S.toca('toque'); };
    if (q('#kv')) q('#kv').onclick = function () { S.toca('toque'); var m = D.createElement('div'); m.className = 'kfim'; m.innerHTML = '<div role="dialog" aria-label="Sair da partida"><h2>Sair da partida?</h2>' + K.bot('Continuar jogando', { id: 'kn0' }) + K.bot('Sair', { id: 'ks0', c: 'ver' }) + '</div>'; E.appendChild(m); q('#kn0').onclick = function () { m.remove(); }; q('#ks0').onclick = function () { if (sala) sala.sai(); sala = null; chave = ''; para(); porta(); }; };
  }
  function centro(h) { return '<div class="kcorpo">' + h + '</div>'; }
  function fig(x) { return '<img class="kfig" src="nova/img/jogos/' + (x && /^[a-z]+$/.test(x.j) ? x.j : 'gq') + '.webp" alt="">'; }
  /* voz do próprio aparelho */
  function fala(t, v) { try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t), l = speechSynthesis.getVoices().filter(function (y) { return /^en[-_]US/i.test(y.lang); }); u.lang = 'en-US'; if (l.length) u.voice = l.filter(function (y) { return /natural|premium|enhanced|samantha|ava|google/i.test(y.name); })[0] || l[0]; u.rate = v || .92; speechSynthesis.speak(u); } catch (x) {} }
  /* ---------- porta: só o apelido (e o código, se veio sem) ---------- */
  function porta() {
    pinta('', centro(fig() + '<h1>Bora jogar inglês</h1><form class="kesc" style="max-width:380px" id="kf">' + (cod ? '' : '<input class="knome" id="kc" maxlength="8" autocapitalize="characters" autocomplete="off" aria-label="Código da partida" placeholder="Código" value="">') + '<input class="knome" id="kn" maxlength="14" autocomplete="given-name" aria-label="Seu nome" placeholder="Seu nome" value="' + esc(le('jg_nome')) + '">' + K.bot('Entrar', { id: 'ke', i: 'play', c: 'g vd' }) + '</form>'));
    q('#ke').type = 'submit'; q('#kf').onsubmit = function (ev) { ev.preventDefault(); S.acorda(); fala(' '); var c = q('#kc'), n = EBG_SALA.limpo(q('#kn').value, 14); if (c) cod = c.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (c && cod.length < 4) return c.focus(); if (!n) return q('#kn').focus(); poe('jg_nome', n); S.toca('toque'); entra(n); };
    if (matchMedia('(pointer:fine)').matches && q('#kn')) q('#kn').focus();
  }
  function entra(n) {
    history.replaceState(null, '', '#' + cod); chave = ''; e = null;
    sala = EBG_SALA.entra(cod, { nome: n, cor: cor, aoEstado: chega, aoEvento: function (ev, d) { if (ev === 'd' && e && a && a.risca && e.f === 'rodada' && d.i === e.i && d.de !== a.eu && Array.isArray(d.l)) a.risca(d.l); }, aoSituacao: function (s) {
      if (s === 'entrando') pinta('', centro('<div class="kgira"></div><h2>Entrando</h2>'));
      else if (s === 'sumiu') { chave = ''; para(); pinta('', centro('<div class="kgira"></div><h2>' + (e ? 'Reconectando' : 'Essa partida não está aberta agora') + '</h2>')); }
      else if (s === 'fim' || s === 'fora') { para(); sala = null; cod = ''; var u = e; e = null; pinta('', centro(fig(u) + '<h1>' + (s === 'fim' ? 'Partida encerrada' : 'Você saiu da partida') + '</h1>' + K.bot('Entrar em outra', { id: 'ko', i: 'play', c: 'g' }))); q('#ko').onclick = function () { S.toca('toque'); porta(); }; }
    } });
    pinta('', centro('<div class="kgira"></div><h2>Entrando</h2>'));
  }
  function para() { clearInterval(tic); S.fundo(false); }
  function G(x) { return (x.g || []).map(function (g) { return { id: g[0], n: g[1], c: g[2] % 8, pts: +g[3] || 0, seq: g[4], on: g[5] }; }); }
  function meio(x) { return '<b style="font-weight:600">' + (x.i + 1) + ' de ' + x.n + '</b>'; }
  function lugar(x) { return K.ordem(G(x)).map(function (g) { return g.id; }).indexOf(x.eu.id) + 1; }
  function nome(id) { var g = G(e).filter(function (y) { return y.id === id; })[0]; return g ? g.n : ''; }
  /* ---------- cada estado que chega ---------- */
  function chega(x) {
    var c = x.f + ':' + x.i + ':' + x.nv; if (x.f === 'revela' && x.k === 'stop') c += JSON.stringify(x.s.tab); e = x; if (x.f === 'rodada') fimDe = Date.now() + x.r; if (c === chave) { if (x.f === 'sala' || x.f === 'casa') espera(x, true); else if (x.f === 'rodada' && a) { a.gente = G(x); resta(); if (T[x.k].muda) T[x.k].muda(E, x, a); else T.quem(x, a); } return; }
    chave = c; para(); if (x.f !== 'rodada' && x.f !== 'revela') a = null; if (x.k && !T[x.k]) return;
    if (x.f === 'sala' || x.f === 'casa') espera(x);
    else if (x.f === 'conta') { pinta('', centro('<div class="kcont" style="font-size:88px">Prepare-se</div>')); S.toca('conta'); }
    else if (x.f === 'rodada') rodada(x); else if (x.f === 'revela') revela(x);
    else if (x.f === 'placar') { pinta(meio(x), centro('<h2>Você está em ' + lugar(x) + 'º</h2>' + K.placar(G(x), x.ga || {}, x.eu.id, 5))); K.conta(E); S.toca('sobe'); }
    else if (x.f === 'podio') { var l = lugar(x); pinta('', '<div class="kcorpo sobe">' + (x.s ? K.par(x.s.par, G(x)) : '<h1>' + (l === 1 ? 'Você venceu!' : l + 'º lugar') + '</h1>' + K.podio(G(x), x.eu.id)) + '</div>'); S.toca('tambor'); setTimeout(function () { if (e && e.f === 'podio') { S.toca('vitoria'); K.festa(); } }, x.g.length > 2 ? 1300 : 800); }
  }
  function espera(x, so) {
    var J = G(x); if (so && q('#kl')) { var tem = {}; [].slice.call(q('#kl').children).forEach(function (el) { var g = J.filter(function (p) { return p.id === el.dataset.g; })[0]; if (!g) return el.remove(); tem[g.id] = 1; el.classList.toggle('off', !g.on); el.querySelector('b').textContent = g.n; }); J.forEach(function (g) { if (!tem[g.id]) { q('#kl').insertAdjacentHTML('beforeend', K.pessoa(g)); S.toca('entrou', J.length); } }); return; }
    pinta('', centro(fig(x) + '<h1>' + esc(x.eu.n) + ', você está dentro</h1><div class="kgente" id="kl">' + J.map(function (g) { return K.pessoa(g); }).join('') + '</div><div class="kresp"><div class="kgira" style="width:30px;height:30px;border-width:4px"></div>Já vai começar</div>')); S.toca('ja');
  }
  function resta() { var r = Math.ceil((fimDe - Date.now()) / 1000), el = q('.krel'); if (el) el.querySelector('b').textContent = Math.max(0, r); return r; }
  function rodada(x) {
    ini = Date.now() - (x.t - x.r); var i = x.i;
    a = { raiz: E, eu: x.eu.id, dono: false, gente: G(x), seq: x.eu.seq, nome: nome, fala: fala, ja: (x.ja || []).indexOf(x.eu.id) >= 0,
      traco: function (l) { if (sala) sala.manda('d', { i: i, l: l }).catch(function () {}); },
      manda: function (d, falhou) { S.fundo(false); if (navigator.vibrate) navigator.vibrate(25); a.foi = 1; sala.responde(Object.assign({ i: i, ms: Math.max(0, Date.now() - ini) }, d)).catch(function () { if (e && e.i === i && e.f === 'rodada' && falhou) falhou(); }); } };
    pinta(meio(x) + K.relogio(x.t, x.r), '<div class="kcorpo' + (x.k === 'stop' || x.k === 'desenho' ? ' sobe' : '') + '">' + T[x.k].rodada(x, a) + '</div>'); T[x.k].liga(E, x, a); if (T[x.k].muda) T[x.k].muda(E, x, a); else T.quem(x, a);
    if (x.k === 'escolha' && !x.d.voto && !a.ja) S.fundo(true); if (x.d.vez === a.eu) { S.toca('ja'); if (navigator.vibrate) navigator.vibrate([40, 60, 40]); }
    var ult = 9; tic = setInterval(function () { var r = resta(), el = q('.krel'); if (r <= 5 && r > 0 && r !== ult) { ult = r; if (el) el.classList.add('fim'); if (!a.foi) { S.apressa(); S.toca('tic'); } } if (r <= 0) { para(); if (x.k === 'escolha') E.querySelectorAll('.kop').forEach(function (b) { b.disabled = true; }); if (x.k === 'stop' && a.entrega) a.entrega(false); } }, 150);
  }
  function revela(x) {
    a = { raiz: E, eu: x.eu.id, dono: false, gente: G(x), seq: x.eu.seq, nome: nome, fala: fala }; var t = T[x.k].titulo ? T[x.k].titulo(x, a) : '', m = x.s.re && x.s.re[a.eu], ok = m && m[1];
    pinta(meio(x), '<div class="kcorpo' + (x.k === 'stop' ? ' sobe' : '') + '">' + (t ? '<h1>' + t + '</h1>' : '') + T[x.k].revela(x, a) + '</div>'); E.querySelectorAll('[data-fala]').forEach(function (b) { b.onclick = function () { fala(b.dataset.fala); }; });
    S.toca(x.d.voto || x.k === 'stop' ? 'sobe' : ok ? 'certo' : 'errado'); if (navigator.vibrate) navigator.vibrate(ok ? [30, 40, 30] : 60);
  }
  addEventListener('hashchange', function () { var c = (location.hash.slice(1).toUpperCase().match(/[A-Z0-9]{4,8}/) || [''])[0]; if (c && c !== cod) { if (sala) sala.sai(); sala = null; cod = c; para(); porta(); } });
  porta();
})();
