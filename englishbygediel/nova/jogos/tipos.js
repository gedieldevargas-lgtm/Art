/* ÁREA NOVA · jogos: as telas de cada tipo de rodada. O dono da partida e o convidado veem a mesma tela, feita daqui.
   Tipos: escolha (quiz e "você prefere"), ordem (letras e frases), escreve (ditado), carta (conversa, uma pessoa por vez), segredo (um sabe a palavra), desenho, stop.
   Cada um: rodada(x, a) devolve o miolo; liga(e, x, a) põe os cliques; muda(e, x, a) atualiza sem redesenhar; revela(x, a) mostra a resposta.
   x = o estado da partida; a = {eu: id ou null, gente, nome(id), manda(d), fala(t), som} */
(function () {
  'use strict';
  var K = window.EBG_KQ, S = window.EBG_SOM, esc = K.esc, T = window.EBG_TIPOS = {};
  function norma(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').replace(/^(the|a|an) /, '').trim(); }
  function marca(t) { var h = 5381, s = norma(t); for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }   // confere no aparelho sem mostrar a resposta
  T.norma = norma; T.marca = marca;
  function per(html, longo) { return '<div class="kper' + (longo ? ' m' : '') + '"><div>' + html + '</div></div>'; }
  function longo(t) { return String(t).length > 85; }
  function resp(x, a) { return '<div class="kresp" id="kr" aria-live="polite"></div>'; }
  function quem(x, a) { var e = a.raiz && a.raiz.querySelector('#kr'); if (!e) return; var J = a.gente.filter(function (g) { return g.on && (!x.d.vez || g.id !== x.d.vez || x.d.inv); }), f = a.gente.filter(function (g) { return (x.ja || []).indexOf(g.id) >= 0; }); e.innerHTML = '<span style="display:flex">' + f.slice(-8).map(function (g) { return K.bola(g); }).join('') + '</span><b>' + f.length + ' de ' + Math.max(J.length, f.length) + '</b>'; }
  T.quem = quem;
  function ouvir(t) { return '<button type="button" class="kico" data-fala="' + esc(t) + '" aria-label="Ouvir">' + K.ic('ouvir') + '</button>'; }
  function falas(e, a) { e.querySelectorAll('[data-fala]').forEach(function (b) { b.onclick = function () { a.fala(b.dataset.fala); }; }); }
  function faixa(x, a, m, txt, som) { return '<div class="kfaixa ' + (a.eu ? (m && m[1] ? 'ok' : 'no') : '') + '">' + (a.eu ? '<b class="kgan">' + (m && m[1] ? '+' + m[1] : '0') + '</b>' : '') + '<span>' + esc(txt) + '</span>' + (a.seq > 1 ? '<b class="kseq">' + K.ic('fogo') + a.seq + '</b>' : '') + (som ? ouvir(som) : '') + '</div>'; }
  function vez(x, a, faz) { var g = a.gente.filter(function (p) { return p.id === x.d.vez; })[0]; return '<div class="kvez">' + (g ? K.bola(g) : K.ic('microfone')) + '<b>' + (x.d.vez === a.eu ? 'Sua vez' : 'Vez de ' + esc(g ? g.n : 'alguém')) + '</b>' + (faz ? '<span>' + esc(faz) + '</span>' : '') + '</div>'; }

  /* ---------- escolha: A B C D, ou A e B sem certo e errado ---------- */
  T.escolha = {
    rodada: function (x, a) { return per(K.pergunta(x.d.q), longo(x.d.q)) + (x.d.voto ? duas(x, null) : K.opcoes({ ops: x.d.ops, trava: !a.eu || a.ja })) + resp(); },
    liga: function (e, x, a) { var foi = !a.eu || a.ja; e.querySelectorAll('.kop').forEach(function (b, k) { b.onclick = function () { if (foi) return; foi = true; S.toca('escolhe'); var o = b.parentNode; o.classList.add('foi'); b.classList.add('minha'); o.querySelectorAll('.kop').forEach(function (y) { y.disabled = true; }); a.manda({ k: k }, function () { foi = false; o.classList.remove('foi'); b.classList.remove('minha'); o.querySelectorAll('.kop').forEach(function (y) { y.disabled = false; }); }); }; }); if (a.ja) e.querySelectorAll('.kop').forEach(function (b) { b.disabled = true; }); },
    revela: function (x, a) {
      var s = x.s, m = a.eu ? s.re[a.eu] : null; if (x.d.voto) return per(K.pergunta(x.d.q), true) + duas(x, s, m) + (s.vez ? vez({ d: { vez: s.vez } }, a, 'Explique em inglês') : '') + '<div class="kfaixa"><span>“' + esc(s.frase) + '”</span>' + ouvir(s.frase) + '</div>';
      return per(K.pergunta(x.d.q, /_{2,}/.test(x.d.q) ? x.d.ops[s.c] : null), longo(x.d.q)) + K.opcoes({ ops: x.d.ops, minha: m ? m[0] : null, certa: s.c, conta: x.so ? null : s.ct }) + faixa(x, a, m, s.x, s.som);
    }, titulo: function (x, a) { var m = x.s.re[a.eu]; return x.d.voto ? '' : m && m[0] === x.s.c ? 'Acertou!' : m ? 'Quase!' : 'Acabou o tempo'; }
  };
  function duas(x, s, m) { var tot = s ? s.ct[0] + s.ct[1] : 0; return '<div class="kops kduas' + (s ? ' rev' : '') + '">' + x.d.ops.map(function (t, k) { var p = tot ? Math.round(s.ct[k] / tot * 100) : 0; return '<button type="button" class="kop o' + (k ? 2 : 0) + (m && m[0] === k ? ' minha escolhi' : '') + '"' + (s ? ' disabled style="--p:' + p + '%"' : '') + '><span>' + esc(t) + '</span>' + (s ? '<em>' + p + '%</em>' : '') + '</button>'; }).join('<b class="kou">or</b>') + '</div>'; }

  /* ---------- ordem: montar a palavra ou a frase tocando nas peças ---------- */
  T.ordem = {
    rodada: function (x, a) { return '<div class="kper m kdica"><div>' + esc(x.d.q) + (x.d.ref ? '<small>' + esc(x.d.ref) + '</small>' : '') + '</div></div><div class="kmonta' + (x.d.sep ? ' fr' : '') + '" id="km1" aria-live="polite"></div><div class="kpecas' + (x.d.sep ? ' fr' : '') + '">' + x.d.pcs.map(function (p, k) { return '<button type="button" class="kpc" data-p="' + k + '"' + (!a.eu || a.ja ? ' disabled' : '') + '>' + esc(p) + '</button>'; }).join('') + '</div>' + resp(); },
    liga: function (e, x, a) {
      var pos = [], erros = 0, fim = !a.eu || a.ja, m = e.querySelector('#km1'), pc = e.querySelectorAll('.kpc'); if (!m) return;
      function pinta() { m.innerHTML = x.d.pcs.map(function (_, i) { return pos[i] === undefined ? '<i class="kvz"></i>' : '<button type="button" class="kpc" data-i="' + i + '">' + esc(x.d.pcs[pos[i]]) + '</button>'; }).join(''); pc.forEach(function (b, k) { b.classList.toggle('usada', pos.indexOf(k) >= 0); }); m.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { if (fim) return; pos.splice(+b.dataset.i, 1); S.toca('toque'); pinta(); }; }); }
      pc.forEach(function (b, k) { b.onclick = function () { if (fim || pos.indexOf(k) >= 0) return; pos.push(k); S.toca('escolhe'); pinta(); if (pos.length === x.d.pcs.length) confere(); }; }); pinta();
      function confere() { var t = pos.map(function (k) { return x.d.pcs[k]; }).join(x.d.sep); if (marca(t) === x.d.h) { fim = true; m.classList.add('certo'); S.toca('certo'); a.manda({ ok: 1, er: erros }); } else { erros++; S.toca('errado'); m.classList.remove('treme'); void m.offsetWidth; m.classList.add('treme'); setTimeout(function () { if (fim) return; pos = []; pinta(); }, 420); } }
    },
    revela: function (x, a) { var m = a.eu ? x.s.re[a.eu] : null; return per('<mark>' + esc(x.s.certa) + '</mark>', longo(x.s.certa)) + faixa(x, a, m, x.s.x, x.s.certa); }, titulo: function (x, a) { return x.s.re[a.eu] ? 'Acertou!' : 'Acabou o tempo'; }
  };

  /* ---------- escreve: ouvir e escrever ---------- */
  T.escreve = {
    rodada: function (x, a) { return '<div class="kper"><div><div class="kouve">' + K.bot('Ouvir', { id: 'ko1', i: 'ouvir', c: 'g' }) + K.bot('Devagar', { id: 'ko2', i: 'ouvir', c: 'g vi2' }) + '</div></div></div>' + caixa(a, 'Escreva o que ouviu') + resp(); },
    liga: function (e, x, a) { var f = function (v) { return function () { a.fala(x.d.som, v); }; }; e.querySelector('#ko1').onclick = f(); e.querySelector('#ko2').onclick = f(.6); if (!a.dono || a.eu) setTimeout(f(), 350); escreve(e, x, a); },
    revela: function (x, a) { var m = a.eu ? x.s.re[a.eu] : null; return per('<mark>' + esc(x.s.certa) + '</mark>', longo(x.s.certa)) + faixa(x, a, m, x.s.x, x.s.certa); }, titulo: T.ordem.titulo
  };
  function caixa(a, dica) { return a.eu ? '<form class="kcaixa" id="kcx"><input class="knome" id="kin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="' + dica + '" placeholder="' + dica + '"' + (a.ja ? ' disabled' : '') + '>' + K.bot('', { id: 'kev', i: 'dir', c: 'vd', dica: 'Enviar' }) + '</form>' : ''; }
  function escreve(e, x, a) { var f = e.querySelector('#kcx'), i = e.querySelector('#kin'), er = 0; if (!f) return; e.querySelector('#kev').type = 'submit'; if (!a.ja && matchMedia('(pointer:fine)').matches) i.focus(); f.onsubmit = function (ev) { ev.preventDefault(); if (i.disabled || !norma(i.value)) return; if (x.d.h.indexOf(marca(i.value)) >= 0) { i.disabled = true; f.classList.add('certo'); i.blur(); S.toca('certo'); a.manda({ ok: 1, er: er }); } else { er++; S.toca('errado'); f.classList.remove('treme'); void f.offsetWidth; f.classList.add('treme'); i.select(); } }; }

  /* ---------- carta: uma pessoa fala, os outros aplaudem ---------- */
  T.carta = {
    rodada: function (x, a) { var d = x.d, meu = d.vez === a.eu; return vez(x, a, d.faz) + '<div class="kcarta"><div class="kct">' + (d.cima ? '<small>' + esc(d.cima) + '</small>' : '') + '<b class="' + (d.txt.length > 70 ? 'm' : '') + '">' + esc(d.txt) + '</b>' + (d.pt ? '<button type="button" class="kpt" id="kpt">' + K.ic('olho') + '<span>Ver em português</span></button>' : '') + (d.pal ? '<div class="kpals">' + d.pal.map(function (p) { return '<button type="button" data-fala="' + esc(p) + '">' + esc(p) + '</button>'; }).join('') + '</div>' : '') + '</div></div>' + (d.dic && d.dic.length ? '<div class="kdicas">' + d.dic.map(function (t) { return '<button type="button" data-fala="' + esc(t.replace('…', '')) + '">' + esc(t) + '</button>'; }).join('') + '</div>' : '') + '<div class="kacoes">' + ouvirG(d.txt) + (a.eu && !meu ? K.bot(d.julga ? 'Conseguiu' : 'Aplaudir', { id: 'kap', i: d.julga ? 'check' : 'palmas', c: 'g vd', off: a.ja }) : '') + '</div><div class="kresp" id="kr"></div>'; },
    liga: function (e, x, a) { falas(e, a); var p = e.querySelector('#kpt'); if (p) p.onclick = function () { p.outerHTML = '<span class="kpt on">' + esc(x.d.pt) + '</span>'; S.toca('toque'); }; var b = e.querySelector('#kap'); if (b) b.onclick = function () { b.disabled = true; S.toca('escolhe'); a.manda({ ap: 1 }); }; T.carta.muda(e, x, a); },
    muda: function (e, x, a) { var r = e.querySelector('#kr'), n = (x.ja || []).length; if (r) r.innerHTML = n ? '<span class="kpal">' + K.ic(x.d.julga ? 'check' : 'palmas') + '<b>' + n + '</b></span>' : ''; }
  };
  function ouvirG(t) { return '<button type="button" class="k3 g br" data-fala="' + esc(t) + '">' + K.ic('ouvir') + '<span>Ouvir</span></button>'; }

  /* ---------- segredo: quem é da vez sabe a palavra e explica; os outros escrevem o palpite. inv: ao contrário (na testa) ---------- */
  function sabe(x, a) { return x.d.inv ? x.d.vez !== a.eu : x.d.vez === a.eu; }
  T.segredo = {
    rodada: function (x, a) {
      var d = x.d, s = sabe(x, a) && a.eu || (!a.eu && d.inv); return vez(x, a, d.inv ? (d.vez === a.eu ? 'Pergunte e adivinhe' : 'Dê dicas em inglês') : (d.vez === a.eu ? 'Explique em inglês' : 'Adivinhe a palavra')) +
        '<div class="kcarta"><div class="kct">' + (d.cat ? '<small>' + esc(d.cat) + '</small>' : '') + (s ? '<b class="gd">' + esc(d.w) + '</b>' + (d.pt ? '<i>' + esc(d.pt) + '</i>' : '') + (d.pro && d.pro.length ? '<div class="kproib">' + d.pro.map(function (p) { return '<span>' + K.ic('x') + esc(p) + '</span>'; }).join('') + '</div>' : '') : '<b class="gd">' + mascara(d.w) + '</b>') + (d.dicas && !s && a.eu ? '<div class="kpals">' + d.dicas.map(function (p) { return '<button type="button" data-fala="' + esc(p) + '">' + esc(p) + '</button>'; }).join('') + '</div>' : '') + '</div></div>' + (a.eu && !s ? caixa(a, 'Seu palpite em inglês') : '') + resp(); },
    liga: function (e, x, a) { falas(e, a); escreve(e, x, a); },
    revela: function (x, a) { var m = a.eu ? x.s.re[a.eu] : null; return per('<mark>' + esc(x.d.w) + '</mark>' + (x.d.pt ? '<small class="kbaixo">' + esc(x.d.pt) + '</small>' : '')) + faixa(x, a, m, x.s.x, x.d.w); },
    titulo: function (x, a) { var m = x.s.re[a.eu]; return m && m[1] ? 'Boa!' : 'Acabou o tempo'; }
  };
  function mascara(w) { return w.split(' ').map(function (p) { return '<u>' + p.replace(/[A-Za-zÀ-ÿ0-9]/g, '_').split('').join(' ') + '</u>'; }).join('&nbsp;&nbsp; '); }

  /* ---------- desenho: o da vez desenha, todo mundo vê na hora ---------- */
  var COR = ['#14265e', '#2b5fee', '#08997a', '#ec8503', '#e2486c', '#6c4fdd', '#ffffff'];
  T.desenho = {
    rodada: function (x, a) { var eu = x.d.vez === a.eu; return vez(x, a, eu ? '' : 'Adivinhe em inglês') + (eu ? '<div class="kpalavra"><b>' + esc(x.d.w) + '</b>' + (x.d.pt ? '<span>' + esc(x.d.pt) + '</span>' : '') + '</div>' : '<div class="kpalavra"><b class="kms">' + mascara(x.d.w) + '</b></div>') + '<div class="kquadro"><canvas width="900" height="620" id="kcv"></canvas></div>' + (eu ? '<div class="kcores">' + COR.map(function (c, k) { return '<button type="button" data-c="' + k + '" style="--c:' + c + '" class="' + (k ? '' : 'on') + '" aria-label="' + (k === 6 ? 'Borracha' : 'Cor ' + (k + 1)) + '">' + (k === 6 ? K.ic('x') : '') + '</button>'; }).join('') + '<button type="button" class="kico" id="klp" aria-label="Limpar">' + K.ic('lixo') + '</button></div>' : '') + (a.eu && !eu ? caixa(a, 'Seu palpite em inglês') : '') + resp(); },
    liga: function (e, x, a) {
      escreve(e, x, a); var c = e.querySelector('#kcv'), g = c.getContext('2d'); g.lineCap = g.lineJoin = 'round'; a.risca = function (l) { l.forEach(function (t) { risca(g, t); }); }; g.fillStyle = '#fff'; g.fillRect(0, 0, 900, 620); (x.tr || []).forEach(function (t) { risca(g, t); }); if (x.d.vez !== a.eu) return;
      var cor = 0, at = null, fila = [], tm = null; function P(ev) { var r = c.getBoundingClientRect(); return [Math.round((ev.clientX - r.left) / r.width * 900), Math.round((ev.clientY - r.top) / r.height * 620)]; }
      function vai() { tm = null; if (at && at.length > 3) { fila.push(at); at = [cor, at[at.length - 2], at[at.length - 1]]; } if (fila.length) { a.traco(fila); fila = []; } }
      function marca1() { if (!tm) tm = setTimeout(vai, 380); }
      c.onpointerdown = function (ev) { ev.preventDefault(); c.setPointerCapture(ev.pointerId); var p = P(ev); at = [cor, p[0], p[1], p[0] + 1, p[1]]; risca(g, at); marca1(); };
      c.onpointermove = function (ev) { if (!at) return; var p = P(ev), n = at.length; if (Math.abs(p[0] - at[n - 2]) + Math.abs(p[1] - at[n - 1]) < 5) return; risca(g, [cor, at[n - 2], at[n - 1], p[0], p[1]]); at.push(p[0], p[1]); marca1(); };
      c.onpointerup = c.onpointercancel = function () { if (!at) return; fila.push(at); at = null; marca1(); };
      e.querySelectorAll('[data-c]').forEach(function (b) { b.onclick = function () { cor = +b.dataset.c; e.querySelectorAll('[data-c]').forEach(function (o) { o.classList.toggle('on', o === b); }); S.toca('toque'); }; }); e.querySelector('#klp').onclick = function () { fila = [[-1]]; at = null; risca(g, [-1]); marca1(); S.toca('passa'); };
    }, revela: T.segredo.revela, titulo: T.segredo.titulo
  };
  function risca(g, t) { if (t[0] < 0) { g.fillStyle = '#fff'; g.fillRect(0, 0, 900, 620); return; } g.strokeStyle = COR[t[0]] || COR[0]; g.lineWidth = t[0] === 6 ? 46 : 9; g.beginPath(); g.moveTo(t[1], t[2]); for (var i = 3; i < t.length; i += 2) g.lineTo(t[i], t[i + 1]); g.stroke(); }

  /* ---------- stop ---------- */
  T.stop = {
    rodada: function (x, a) { return '<div class="kletra">' + esc(x.d.L) + '</div>' + (a.eu ? '<form class="kstop" id="kst">' + x.d.cats.map(function (c, i) { return '<label><span>' + esc(c[0]) + (c[1] ? '<small>' + esc(c[1]) + '</small>' : '') + '</span><input class="knome" data-i="' + i + '" maxlength="30" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(x.d.L) + '"></label>'; }).join('') + K.bot('STOP!', { id: 'ksp', i: 'mao', c: 'g ver' }) + '</form>' : '<div class="kstop so">' + x.d.cats.map(function (c) { return '<div>' + esc(c[0]) + '</div>'; }).join('') + '</div>') + resp(); },
    liga: function (e, x, a) { var f = e.querySelector('#kst'); if (!f) return; var foi = a.ja; f.onsubmit = function (ev) { ev.preventDefault(); }; if (matchMedia('(pointer:fine)').matches) f.querySelector('input').focus(); a.entrega = function (parou) { if (foi) return; foi = true; f.querySelectorAll('input,button').forEach(function (b) { b.disabled = true; }); a.manda({ a: [].map.call(f.querySelectorAll('input'), function (i) { return i.value.trim().slice(0, 30); }), stop: parou ? 1 : 0 }); }; if (foi) f.querySelectorAll('input,button').forEach(function (b) { b.disabled = true; }); e.querySelector('#ksp').onclick = function () { S.toca('tempo'); a.entrega(true); }; },
    muda: function (e, x, a) { quem(x, a); if (x.par && a.entrega) a.entrega(false); },
    revela: function (x, a) { return '<div class="kletra p">' + esc(x.d.L) + '</div><div class="ktab">' + x.s.tab.map(function (l, i) { return '<div><h3>' + esc(x.d.cats[i][0]) + '</h3>' + (l.length ? l.map(function (r, k) { return '<button type="button" class="kst ' + (r[2] ? 'ok' : 'no') + '"' + (a.dono ? ' data-ac="' + i + ',' + k + '"' : ' disabled') + '>' + K.ic(r[2] ? 'check' : 'x') + '<span>' + esc(r[1]) + '</span><small>' + esc(a.nome(r[0])) + (r[2] ? ' +' + r[2] : '') + '</small></button>'; }).join('') : '<p>' + esc((x.s.ex[i] || []).join(', ') || 'Ninguém escreveu') + '</p>') + '</div>'; }).join('') + '</div>'; }, titulo: function () { return ''; }
  };
})();
