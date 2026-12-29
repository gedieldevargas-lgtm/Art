/* PROPOSTA PREMIUM · a página que o cliente abre. Slides que descem, um depois do outro. "Ver meu plano" anda sozinho; o de pausar só aparece depois dele.
   O conteúdo vem do link (depois do #, que não sai do aparelho) ou, se supabase/RODAR-27-PROPOSTAS.sql já rodou, do banco pelo código de 20 letras.
   O WhatsApp do aceite é sempre o do Gediel: link mexido não muda pra quem vai a mensagem. */
(function () {
  'use strict';
  var G = window.EBG_PROP, D = document, m = D.getElementById('m'), B = D.body, ZAP = '5555999895429', PREVIA = location.hash === '#previa' && window.parent !== window;
  var SB = 'https://jzdxcefnlwjgimymgsux.supabase.co', AK = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp6ZHhjZWZubHdqZ2lteW1nc3V4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQyMTgzNjMsImV4cCI6MjEwOTc5NDM2M30.Ehq4MCc_0LhgF757ngpimBGzyh0O2o9xSb4Qkr4zybI';
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ic = function (n) { var x = (window.NVI || {})[n]; return x ? '<i class="nvi" aria-hidden="true"><svg viewBox="0 0 256 256">' + x[0] + '</svg></i>' : ''; };
  var img = function (k, c) { return '<img class="' + (c || 'fo') + '" src="nova/img/' + G.IMG[k] + '.webp" alt="">'; }, DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  var OK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>';

  var PI = 'nova/img/proposta/', LIC = { pra: 'check', cul: 'filme', viv: 'grupo', dev: 'livro', enc: 'pessoa' };
  var foto = function (s, a, c) { return '<img src="' + s + '" alt="' + (a || '') + '"' + (c ? ' class="' + c + '"' : '') + ' loading="lazy" decoding="async">'; };
  var fatos = function (l) { return '<p class="fc">' + l.filter(function (x) { return x[1]; }).map(function (x) { return '<span>' + ic(x[0]) + E(x[1]) + '</span>'; }).join('') + '</p>'; };
  var topo = function (e, l) { return '<div class="tx"><h2>' + E(e.t) + '</h2><p class="d">' + E(e.d) + '</p>' + fatos(l || [['calendario', e.f], ['relogio', e.q]]) + '</div>'; };
  var slide = function (id, c, h, en) { return '<section class="sl ' + c + '" id="' + id + '"' + (en ? ' data-en="' + en.join(' ') + '"' : '') + '>' + h + '</section>'; };

  /* ───────── um slide pra cada entregável ───────── */
  var SL = {
    /* encontros individuais: só fotos dele, no lugar em que ele dá aula hoje (pedido de 28/12, 17h24) */
    enc: function (e, p) {
      var m = [[PI + 'gediel-dando-aula.webp', 'Gediel dando aula ao vivo', 'g'], ['img/vitrine-gediel.webp', 'Gediel no escritório', 'h'], ['img/etapa-certificado.webp', 'Gediel no escritório, sorrindo', 'l1']], F = p.t === 'ind' && p.fo.length > 2 ? p.fo.slice(0, 3).map(function (f) { return SB + '/storage/v1/object/public/propostas-fotos/' + f + '.webp'; }) : null;
      if (F) m = [m[0], [F[0], 'Mentoria individual ao vivo', 'a1'], [F[1], 'Aluno na mentoria individual', 'a2'], [F[2], 'Aluna na mentoria individual', 'a3'], [m[2][0], m[2][1], 'a4']];
      return topo(e, [['calendario', G.igual(p) ? e.f : G.pl(p.ec, 'mentoria', 'mentorias') + ' em ' + G.pl(p.me, 'mês', 'meses')], ['relogio', G.hm(p.du) + ' cada']]) + '<div class="mt' + (F ? ' al' : '') + '">' + m.map(function (x) { return '<figure class="' + x[2] + '">' + foto(x[0], x[1]) + '</figure>'; }).join('') + '</div>';
    },
    /* níveis: a linha sobe e a flecha para no nível de hoje. Sem nível preenchido, para no B1, só pra dar a noção */
    diag: function (e, p) {
      var N = [['A1', 'Primeiras frases'], ['A2', 'Dia a dia'], ['B1', 'Conversa'], ['B2', 'Trabalho'], ['C1', 'Fluência'], ['C2', 'Domínio']], X = [60, 176, 292, 408, 524, 640], Y = [306, 272, 226, 172, 112, 50], k = Math.max(0, N.map(function (n) { return n[0]; }).indexOf(p.ni || 'B1'));
      var cam = function (a, b) { var d = 'M' + X[a] + ' ' + Y[a]; for (var i = a + 1; i <= b; i++) { var dx = (X[i] - X[i - 1]) * .45; d += ' C' + (X[i - 1] + dx) + ' ' + (Y[i - 1] - (i > 1 ? 15 : 8)) + ' ' + (X[i] - dx) + ' ' + (Y[i] + 18) + ' ' + X[i] + ' ' + Y[i]; } return d; };
      return '<div class="pin">' + topo(e) + '<div class="gr"><svg viewBox="0 0 700 400" role="img" aria-label="Níveis do A1 ao C2. ' + (p.ni ? 'Seu nível hoje: ' + p.ni : 'Exemplo parando no B1') + '."><defs><linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcb768" stop-opacity=".34"/><stop offset="1" stop-color="#dcb768" stop-opacity="0"/></linearGradient><linearGradient id="gB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6d8fd8"/><stop offset="1" stop-color="#dcb768"/></linearGradient></defs>' +
        [90, 162, 234, 306].map(function (y) { return '<path class="gl" d="M40 ' + y + 'H670"/>'; }).join('') + '<path class="rs" d="' + cam(0, 5) + '"/>' + (k ? '<path class="ar" d="' + cam(0, k) + ' V340 H60 Z" fill="url(#gA)"/><path class="su" pathLength="1" d="' + cam(0, k) + '" stroke="url(#gB)"/>' : '') +
        N.map(function (n, i) { return '<g class="no' + (i < k ? ' ja' : i === k ? ' aq' : '') + '"><circle cx="' + X[i] + '" cy="' + Y[i] + '" r="' + (i === k ? 10 : 5) + '"/><text x="' + X[i] + '" y="362">' + n[0] + '</text><text class="p" x="' + X[i] + '" y="386">' + n[1] + '</text></g>'; }).join('') +
        '<path class="pt" d="M-17 -13L9 0L-17 13L-11 0Z"/><g class="bal" transform="translate(' + X[k] + ' ' + Y[k] + ')"><path d="M0 -24v-34M-8 -34L0 -23L8 -34" /><rect x="-78" y="-98" width="156" height="40" rx="20"/><text y="-72">' + (p.ni ? 'Você, hoje' : 'Exemplo: B1') + '</text></g></svg></div></div>';
    },
    plat: function (e) { return topo(e) + '<div class="app"><figure class="d">' + foto(PI + 'app-modulos.webp', 'Módulos de aulas da plataforma') + '</figure><figure class="a">' + foto(PI + 'app-checklist.webp', 'Checklist do dia no celular') + '</figure><figure class="b">' + foto(PI + 'app-jogos.webp', 'Jogos no celular') + '</figure></div>'; },
    /* a proporção de cada print vai no estilo: a montagem fecha certinha em qualquer largura. Os nomes foram apagados dos prints */
    viv: function (e) { return topo(e) + '<div class="gp">' + [[[1, 2.163], [4, 1]], [[5, 1.751], [7, 1.153], [6, .669]], [[2, 3.247], [3, 3.261]]].map(function (l) { return '<div>' + l.map(function (x) { return '<figure class="g' + x[0] + '" style="--r:' + x[1] + '">' + foto(PI + 'grupo-' + x[0] + '.webp', 'Turma num encontro ao vivo') + '</figure>'; }).join('') + '</div>'; }).join('') + '</div>'; },
    /* o print é a página de relatório que a plataforma já gera depois da mentoria, com pessoa e notas inventadas */
    rel: function (e) {
      return topo(e, [['calendario', e.f]]) + '<div class="rl"><figure class="me"><div class="eu"><i>' + ic('pessoa') + '</i><span>Você</span></div><div class="el">' + foto('img/card-aulas.webp', 'Gediel numa aula ao vivo') + '<span>Gediel Vargas</span></div></figure><figure class="pa">' + foto(PI + 'relatorio.webp', 'Relatório de exemplo: notas de conversação e pronúncia, palavras novas, habilidades e evolução') + '<figcaption>Exemplo com dados inventados</figcaption></figure></div>';
    }
  };
  var CARD = {
    pra: function () { return '<div class="mv jan lis">' + ['Ouvir', 'Repetir em voz alta', 'Revisar palavras', 'Usar numa frase sua'].map(function (t, k) { return '<div style="--k:' + k + '"><i>' + OK + '</i>' + t + '</div>'; }).join('') + '</div>'; },
    voz: function () { var h = ''; for (var k = 0; k < 34; k++) h += '<i style="--k:' + k + ';--h:' + Math.round(16 + 74 * Math.abs(Math.sin(k * .52) * Math.cos(k * .21 + .4))) + '%"' + (k > 11 && k < 22 ? ' class="c"' : '') + '></i>'; return '<div class="mv ond"><div class="ba">' + h + '</div><b lang="en">Walk me through it.</b><span>Me explica passo a passo.</span></div>'; }
  };
  var cartao = function (e) { return '<article class="ca"><div class="vz">' + img(e.im) + (CARD[e.k] ? CARD[e.k]() : '') + '</div><h3>' + E(e.t) + '</h3>' + (e.d ? '<p>' + E(e.d) + '</p>' : '') + fatos([['calendario', e.f], ['relogio', e.q]]) + '</article>'; };
  /* lives e dúvidas não têm slide próprio: aparecem na semana e na lista do que está incluso */
  function entregas(p) {
    var h = [], par = null, n = 0; p.en.forEach(function (e, i) { if (/^(cul|dev|duv)$/.test(e.k)) return; if (SL[e.k]) { h.push([[i], 's-' + e.k, SL[e.k](e, p), e.t]); return; } if (!par || par[0].length > 1) { par = [[], 'duo', '', '']; h.push(par); } par[0].push(i); par[2] += cartao(e); par[3] += (par[3] ? ' e ' : '') + e.t; });
    return h.map(function (x) { return [n++ ? 'c-ent' + n : 'c-ent', x[3], slide(n > 1 ? 'c-ent' + n : 'c-ent', x[1] + (x[0].length < 2 && x[1] === 'duo' ? ' um' : ''), x[2], x[0])]; });
  }

  /* o cliente monta o pacote: escolhe o 1º mês e os outros, e vê os encontros caindo em cada mês */
  function montar(p, ate, bt) {
    var g = function (k, q) { var i = k === 'a' ? 0 : 1; return '<fieldset class="esc"><legend>' + E(q) + '</legend><div style="--n:' + [0, 1, 2, 3, 2, 3][p.mo[k].length] + ';--c:' + Math.min(p.mo[k].length, p.mo[k].length > 3 ? 2 : 3) + '">' + p.mo[k].map(function (o) { var r = G.MOT[k][o[0]], on = p.ms[i] === o[0]; return '<label' + (on ? ' class="on"' : '') + '><input type="radio" name="mo' + k + '" value="' + o[0] + '"' + (on ? ' checked' : '') + '><b>' + r[0] + '</b><span>' + r[1] + '<small>' + G.rs(o[1]) + (k === 'b' && p.me > 2 ? ' por mês' : '') + '</small></span></label>'; }).join('') + '</div></fieldset>'; };
    return '<div class="e1"><h2>Monte o seu pacote</h2>' + g('a', 'Quantas mentorias ' + G.quando(p, 0, 1) + '?') + (p.me > 1 ? g('b', 'E depois, ' + G.quando(p, 1, p.me) + '?') : '') + '</div><div class="dis' + (p.me > 12 ? ' mm' : p.me > 6 ? ' m' : '') + '">' + p.ms.map(function (n, i) { var h = ''; for (var k = 0; k < 12; k++) h += '<i></i>'; return '<div><small>' + E(G.cap(G.mes(p, i))) + '</small><div class="pts" aria-hidden="true">' + h + '</div><b data-dn></b><span data-dv></span></div>'; }).join('') + '<p>Cada ponto é uma mentoria. Datas a combinar.</p></div><div class="e2"><div aria-live="polite"><p class="va"><i data-pn></i><b data-va></b><span data-ao></span></p><p class="av" data-av></p></div><p class="li" data-li></p><a class="ini" target="_blank" rel="noopener" data-zap href="#">' + bt + '<span>Aceitar a proposta</span></a><p class="no">Abre o WhatsApp do Gediel com a sua escolha. Vale até ' + ate + '.</p></div>';
  }
  function corpo(p) {
    var S = G.semana(p), K = G.caminho(p), fim = G.vence(p), venceu = !p.ex && Date.now() > fim, h = '', L = [];
    var FT = '<div class="ft"><img src="img/card-particular.webp" alt="Gediel Vargas"></div>';
    D.title = (p.n ? p.n + ', seu' : 'Seu') + ' plano de inglês';
    h += '<header class="capa" id="c-capa">' + FT + '<div class="tx"><h1>' + (p.n ? E(p.n) + ', este é o seu plano.' : 'Este é o seu plano.') + '</h1>' + (p.g ? '<p>' + E(p.g) + '</p>' : '') + '<button type="button" class="ini" data-a="play"><span>Ver meu plano</span></button></div></header>'; L.push(['c-capa', 'Começo']);
    entregas(p).forEach(function (x) { h += x[2]; L.push([x[0], x[1]]); });
    /* a semana: o gráfico fica à vista e cresce a cada passo que sobe */
    if (S.l.length) {
      var alt = function (m) { return (m / S.mx * 100).toFixed(1); }, pe = S.l.filter(function (x) { return x.k === 'enc'; })[0], cor = pe && (G.igual(p) || p.f === 'int') ? G.cap(G.FR[p.f] && p.f !== 'livre' ? G.FR[p.f][0] : p.ms[0] + ' por mês') : G.cap(G.frase(p));
      h += '<section class="rot" id="c-rot"><div class="pas"><h2>Sua semana</h2>' + S.l.map(function (x, i) { return '<div class="ps c-' + x.k + '" data-p="' + i + '"><i>' + ic(LIC[x.k]) + '</i><div><b>' + E(x.t) + '</b>' + (x.k === 'enc' ? (x.op.length > 1 ? '<p>Quanto mais mentorias, mais tempo de fala. Toque pra comparar:</p><div class="hs" role="group" aria-label="Horas por semana com o Gediel">' + x.op.map(function (n) { return '<button type="button" data-h="' + n + '" aria-pressed="' + (n === x.n) + '">' + G.hm(n * p.du) + '</button>'; }).join('') + '</div>' : '') + '<p class="se">No seu plano: ' + E(cor.charAt(0).toLowerCase() + cor.slice(1)) + '.</p>' : (x.d ? '<p>' + E(x.d) + '</p><p class="se">' : '<p>') + E(x.s) + '</p>') + '</div></div>'; }).join('') + '</div><div class="qd"><div class="tot"><b data-tot>' + G.hm(0) + '</b><span data-qd>por semana</span></div><div class="sem" role="img" aria-label="' + E(S.l.map(function (x) { return x.t + (x.s ? ': ' + x.s : ''); }).join('. ')) + '.">' + S.d.map(function (d, i) { return '<div><div class="co">' + ['pra', 'cul', 'viv', 'dev'].map(function (k) { return d[k] ? '<i class="c-' + k + (G.LIVE[k] && G.LIVE[k].opc ? ' mes' : '') + '" data-b="' + k + '" style="--k:' + i + ';--h:' + alt(d[k]) + '%">' + ic(LIC[k]) + '<span>' + (k === 'cul' && G.LIVE.cul.mes ? '1x/mês' : G.hm(d[k])) + '</span></i>' : ''; }).join('') + (pe ? '<i class="c-enc" data-b="enc" data-d="' + i + '" style="--k:' + i + ';--h:' + alt(p.du) + '%">' + ic(LIC.enc) + '<span>' + G.hm(p.du) + '</span></i>' : '') + '</div><small>' + DIAS[i] + '</small></div>'; }).join('') + '</div></div></section>'; L.push(['c-rot', 'Sua semana']);
    }
    if (G.tem(p, 'enc')) { h += slide('c-cam', 's-cam', '<h2>' + (p.f === 'int' ? 'Seus 30 dias' : p.me > 1 ? 'Seus ' + p.me + ' meses' : 'Seu mês') + '</h2><p class="d">O que você vai conseguir fazer em cada etapa.</p><ol>' + K.fa.map(function (f, k) { var n = K.c.slice(f.a, f.b).reduce(function (a, b) { return a + b; }, 0); return '<li style="--k:' + k + '"><small>' + f.q + '<em>' + G.pl(n, 'mentoria', 'mentorias') + '</em></small><div><b>' + E(f.t) + '</b>' + (f.d ? '<p>' + E(f.d) + '</p>' : '') + '</div></li>'; }).join('') + '</ol>'); L.push(['c-cam', 'Seu caminho']); }
    if (p.en.length) { h += '<section class="papel sl" id="c-tab"><h2>Tudo que está incluso</h2><p class="d">' + E((G.tem(p, 'enc') ? G.pl(p.ec, 'mentoria', 'mentorias') + ' em ' : '') + (p.f === 'int' ? '30 dias' : G.pl(p.me, 'mês', 'meses'))) + '. Datas e horários a combinar.</p><table><thead><tr><th>O que é</th><th>Quando</th><th>Quanto</th></tr></thead><tbody>' + p.en.map(function (e) { return '<tr><th scope="row">' + E(e.t) + (G.LIVE[e.k] && e.d ? '<small>' + E(e.d) + '</small>' : '') + '</th><td>' + E(e.f) + '</td><td>' + E(e.q) + '</td></tr>'; }).join('') + '</tbody></table></section>'; L.push(['c-tab', 'Tudo que está incluso']); }
    /* valor */
    var ate = fim.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }), op = [{ n: G.plano(p), d: '', v: p.v, vt: p.vt, vs: p.vs, pa: p.pa, me: p.me }].concat(p.op.map(function (o) { return Object.assign({}, o, { pa: o.pa || p.pa }); })), bt = '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + NVMARCA.whatsapp[0] + '"/></svg>';
    if (p.mo && !venceu) { h += '<section class="inv mon" id="c-val">' + FT.replace('alt="Gediel Vargas"', 'alt="" loading="lazy"') + montar(p, ate, bt) + '</section>'; L.push(['c-val', 'Monte o seu pacote']); }
    else { h += '<section class="inv" id="c-val">' + FT.replace('alt="Gediel Vargas"', 'alt="" loading="lazy"') + '<div class="tx"><h2>' + (venceu ? 'Esta proposta venceu' : 'Seu investimento') + '</h2>' + (venceu ? '<p class="pl">Ela valia até ' + ate + '. O plano continua o mesmo, é só pedir o valor de hoje.</p>' : p.v ? '<p class="pl" data-pl></p><p class="va"><i data-pn></i><b data-va></b><span data-ao></span></p><p class="av" data-av></p><ul class="fx" data-fx></ul><p class="li" data-li></p>' + (op.length > 1 ? '<fieldset class="ops"><legend>Escolha o plano</legend>' + op.map(function (o, i) { var z = G.valor(o, o.me, p); return '<label><input type="radio" name="op" value="' + i + '"' + (i ? '' : ' checked') + '><span><b>' + E(o.n) + '</b>' + (o.d ? '<small>' + E(o.d) + '</small>' : '') + '</span><span>' + z.g + (o.vt === 'mes' ? ' por mês' : '') + '</span></label>'; }).join('') + '</fieldset>' : '') : '<p class="pl">O valor deste plano é combinado direto com o Gediel.</p>') + '<a class="ini" target="_blank" rel="noopener" data-zap href="#">' + bt + '<span>' + (venceu ? 'Pedir o valor de hoje' : 'Aceitar a proposta') + '</span></a><p class="no">Abre o WhatsApp do Gediel.' + (venceu || !p.v ? '' : ' Vale até ' + ate + '.') + '</p></div></section>'; L.push(['c-val', 'Seu investimento']); }
    return { h: h, L: L, S: S, op: op, venceu: venceu };
  }
  function monta(p, cru) {
    var c = corpo(p), h = c.h, L = c.L, S = c.S, op = c.op, venceu = c.venceu;
    m.innerHTML = '<nav class="tm" aria-label="Partes da proposta"><ol>' + L.map(function (x) { return '<li><button type="button" data-ir="' + x[0] + '" aria-label="' + E(x[1]) + '" title="' + E(x[1]) + '"><i></i></button></li>'; }).join('') + '</ol>' + (p.ex ? '<span class="ex">Exemplo</span>' : '') + '<button type="button" class="pp" data-a="play" aria-label="Continuar" hidden>' + ic('play') + '</button></nav><main>' + h + '</main><button type="button" class="px" data-a="prox" aria-label="Próxima parte">' + ic('baixo') + '</button>';
    /* em destaque a parcela; embaixo, menor, o total à vista (pedido dele, 28/12 21h43) */
    function poeValor(z) { var q = function (s) { return m.querySelector(s); }, g = z.pc ? z.pc.v : z.g; q('[data-pn]').textContent = z.pc ? z.pc.n : ''; q('[data-va]').textContent = g; q('[data-va]').style.setProperty('--l', g.length); q('[data-ao]').textContent = z.pc ? '' : z.ao; q('[data-av]').textContent = z.pc ? z.pc.av : ''; }
    function escolhe(i) {
      var o = op[i], z = G.valor(o, o.me, p), q = function (s) { return m.querySelector(s); }; if (q('[data-va]')) { q('[data-pl]').textContent = z.fx && z.fx.length ? o.n.split(':')[0] : o.n; poeValor(z); q('[data-li]').textContent = [z.l, p.pg].filter(Boolean).join('. '); q('[data-fx]').innerHTML = (z.fx || []).map(function (y) { return '<li><span>' + E(y[0]) + '</span><b>' + E(y[1]) + '</b></li>'; }).join(''); }
      var t = venceu ? 'Oi, Gediel! Minha proposta venceu. Pode me passar o valor de hoje? ' + o.n + '.' : 'Oi, Gediel! Vi a proposta e quero seguir: ' + o.n + (o.v ? ', ' + G.zv(z) + (z.z ? ' (' + z.z.replace(/\u00a0/g, ' ') + ')' : '') : '') + '.'; q('[data-zap]').href = 'https://wa.me/' + ZAP + '?text=' + encodeURIComponent(t + (p.n ? ' ' + p.n : ''));
    }
    /* mudou a escolha: refaz as contas e troca só os textos que dependem dela, sem mexer na rolagem */
    function pacote() {
      m.querySelectorAll('.dis>div').forEach(function (x, i) { var n = p.ms[i], z = x.querySelectorAll('.pts i'), w, k; for (w = 0; w < 4; w++) for (k = 0; k < 3; k++) z[w * 3 + k].className = k < Math.ceil((w + 1) * n / 4) - Math.ceil(w * n / 4) ? 'on' : ''; x.querySelector('[data-dn]').textContent = n; x.querySelector('[data-dv]').textContent = G.rs(p.vs[i]); });
      var a = p.ms[0], b = p.ms[1], z = G.valor(p, p.me, p), r = function (k, n) { return G.MOT[k][n].join(' '); }, q = function (s) { return m.querySelector(s); };
      poeValor(z); q('[data-li]').textContent = [G.pl(p.ec, 'mentoria', 'mentorias') + ' em ' + G.pl(p.me, 'mês', 'meses'), p.pg].filter(Boolean).join('. ');
      q('[data-zap]').href = 'https://wa.me/' + ZAP + '?text=' + encodeURIComponent('Oi, Gediel! Montei o meu pacote: ' + r('a', a) + ' ' + G.quando(p, 0, 1) + (p.me > 1 ? ' e ' + r('b', b) + ' ' + G.quando(p, 1, p.me) : '') + '. ' + G.pl(p.ec, 'mentoria', 'mentorias') + ', ' + G.zv(z) + '.' + (p.n ? ' ' + p.n : ''));
    }
    if (p.mo && !venceu) {
      pacote(); m.querySelectorAll('.esc input').forEach(function (r) { r.onchange = function () {
        var v = function (k) { var e = m.querySelector('[name=mo' + k + ']:checked'); return e ? +e.value : 0; }, a = v('a'), b = v('b'); p = G.confere(Object.assign({}, cru, { ms: [a].concat(G.rep(b, p.me - 1)) })); m.querySelectorAll('.esc label').forEach(function (l) { l.classList.toggle('on', l.firstChild.checked); }); pacote();
        var c2 = corpo(p), T = D.createElement('div'); T.innerHTML = c2.h; ['#c-ent .fc', '#c-cam ol', '#c-tab .d', '#c-tab tbody', '.ps .se'].forEach(function (s) { var x = m.querySelector(s), y = T.querySelector(s); if (x && y) x.innerHTML = y.innerHTML; }); anda.nova(p, c2.S);
      }; }); return anda(p, L, S);
    }
    escolhe(0); m.querySelectorAll('[name=op]').forEach(function (r) { r.onchange = function () { escolhe(+r.value); }; });
    anda(p, L, S);
  }

  /* ───────── a rolagem: slides que descem. Cada um aparece quando chega; só a semana guarda o gráfico à vista ───────── */
  var solta = null;
  function anda(p, L, S) {
    if (solta) solta(); var RM = matchMedia('(prefers-reduced-motion:reduce)'), calmo = false, tq = 0, toca = 0, raf = 0, esp = 0, imp = 0, roda = 0, rodaT = 0, vh = innerHeight, passo = -2, horas = 0;
    var $ = function (s, r) { return (r || m).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || m).querySelectorAll(s)); };
    var sec = L.map(function (x) { return D.getElementById(x[0]); }), nav = $$('.tm li i'), pp = $('.pp'), px = $('.px'), papel = $('.papel'), rot = $('.rot'), ps = $$('.ps'), bs = $$('[data-b]'), tot = $('[data-tot]'), fl = $$('.mt figure,.app figure');
    var pe = S.l.filter(function (x) { return x.k === 'enc'; })[0]; if (pe) horas = pe.n;
    function numero(a) { if (!tot || tot._a === a) return; var de = tot._a || 0, t0 = performance.now(); tot._a = a; if (calmo) { tot.textContent = G.hm(a); return; } (function vai1(t) { if (tot._a !== a) return; var k = Math.min(1, Math.max(0, t - t0) / 600), e = 1 - Math.pow(1 - k, 3); tot.textContent = G.hm(Math.round((de + (a - de) * e) / 5) * 5); if (k < 1) requestAnimationFrame(vai1); else tot.textContent = G.hm(a); })(t0); }
    function semana(i, f) { if (i === passo && !f) return; passo = i; ps.forEach(function (x, k) { x.classList.toggle('on', calmo || k === i); x.classList.toggle('ja', k <= i); }); bs.forEach(function (b) { var k = S.l.map(function (x) { return x.k; }).indexOf(b.dataset.b), v = k <= i; if (b.dataset.b === 'enc') v = v && G.SEMANA[horas].indexOf(+b.dataset.d) >= 0; b.classList.toggle('ja', v); }); var q = $('[data-qd]'); if (q) q.textContent = i >= 0 && S.l[i].k === 'enc' && horas === pe.n ? S.q : 'por semana'; numero(i < 0 ? 0 : S.l[i].k === 'enc' ? S.base + horas * p.du : S.l[i].tot); }
    var topoDe = function (e) { return e.getBoundingClientRect().top + scrollY; };
    var alvo = function (e) { var r = e.getBoundingClientRect(); return r.top + scrollY - Math.max(0, (vh - r.height) / 2); };
    function rola() {
      tq = 0; vh = innerHeight; var y = scrollY, q;
      sec.forEach(function (s) { if (calmo || s.getBoundingClientRect().top < vh * .9) s.classList.add('on'); });
      if (rot) { q = -1; var lim = innerWidth > 760 ? vh * .66 : vh * .86; ps.forEach(function (x, k) { if (x.getBoundingClientRect().top < lim) q = k; }); semana(calmo ? ps.length - 1 : q); }
      if (!calmo) fl.forEach(function (f, i) { var r = f.parentNode.getBoundingClientRect(); if (r.bottom < -80 || r.top > vh + 80) return; f.style.setProperty('--y', ((r.top + r.height / 2 - vh / 2) * [.05, -.04, .09, -.07, .03, -.1][i % 6]).toFixed(1) + 'px'); });
      nav.forEach(function (b, i) { var a = sec[i].offsetTop, f = i + 1 < sec.length ? sec[i + 1].offsetTop : m.scrollHeight - vh + 1; b.style.setProperty('--p', Math.max(0, Math.min(1, (y - a + (i ? vh * .4 : 0)) / Math.max(1, f - a))).toFixed(3)); });
      if (papel) { q = papel.getBoundingClientRect(); B.classList.toggle('no-papel', q.top < 30 && q.bottom > 30); B.classList.toggle('pe-papel', q.top < vh - 50 && q.bottom > vh - 50); } flecha(); px.classList.toggle('fim', y < vh * .3 || y + vh > D.documentElement.scrollHeight - vh * .5);
    }
    /* a flecha acompanha a rolagem (pedido dele, 28/12 17h44): desce a página, ela sobe do A1 até o nível; volta a página, ela volta. O gráfico fica parado na tela enquanto isso */
    var gr = $('.gr'), su = gr && $('.su', gr), nos = gr ? $$('.no', gr) : [], kn = nos.map(function (n) { return n.classList.contains('aq'); }).indexOf(true), sd = gr && gr.closest('.sl'), voo = 0, ka = -1, kq = 0;
    function nivel(k) {
      if (k === ka) return;
      var c = su.getTotalLength(); if (!(c > 0) || !isFinite(k)) return; ka = k; var a = su.getPointAtLength(c * k), z = su.getPointAtLength(Math.max(0, c * k - 5)), b = su.getPointAtLength(Math.min(c, c * k + 5));
      gr.classList.toggle('fim', k >= 1); gr.classList.toggle('sobe', k < 1); su.style.strokeDashoffset = 1 - k; $('.pt', gr).setAttribute('transform', 'translate(' + a.x + ' ' + a.y + ') rotate(' + (Math.atan2(b.y - z.y, b.x - z.x) * 180 / Math.PI).toFixed(1) + ')');
      nos.forEach(function (n, i) { n.classList.toggle('ja', i < kn && +n.querySelector('circle').getAttribute('cx') <= a.x + 2); n.classList.toggle('aq', i === kn && k >= 1); });
    }
    function flecha() {
      if (!su) return; var a = sd.offsetHeight - vh; kq = imp ? 1 : Math.max(0, Math.min(1, (vh * .3 - sd.getBoundingClientRect().top) / (vh * .3 + a * .86)));
      if (calmo || imp) { cancelAnimationFrame(voo); voo = 0; return nivel(kq); } if (!voo && kq !== ka) voo = requestAnimationFrame(segueFlecha);
    }
    function segueFlecha() { var d = kq - ka; nivel(Math.abs(d) < .004 ? kq : ka + d * .2); voo = kq === ka ? 0 : requestAnimationFrame(segueFlecha); }
    function pede() { if (!tq) tq = requestAnimationFrame(rola); }
    /* pontos de parada: onde, e quanto tempo pra ler */
    function pontos() { var l = []; sec.forEach(function (s) { if (s === rot) ps.forEach(function (x) { l.push([innerWidth > 760 ? alvo(x) : topoDe(x) - vh * .66, 2600]); }); else { var t = s.offsetTop, h = s.offsetHeight; l.push([t, s === sd ? 700 : s.id === 'c-capa' ? 1600 : 3800]); if (h > vh * 1.25) l.push([t + h - vh, 3200, s === sd ? 2600 : 0]); } }); return l; }
    function vai(y, f, tp) { cancelAnimationFrame(raf); var a = scrollY, t0 = 0, dur = tp || Math.min(1300, 600 + Math.abs(y - a) * .5); if (calmo) { scrollTo(0, y); return f && f(); } raf = requestAnimationFrame(function p1(t) { t0 = t0 || t; var k = Math.min(1, (t - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; scrollTo(0, a + (y - a) * e); if (k < 1) raf = requestAnimationFrame(p1); else if (f) f(); }); }
    function prox() { var y = scrollY, l = pontos().filter(function (x) { return x[0] > y + 24; }); if (l.length) vai(l[0][0], 0, l[0][2] && 1500); }
    function estado(x) { toca = x; pp.innerHTML = ic(x ? 'pausa' : 'play'); pp.hidden = false; pp.setAttribute('aria-label', x ? 'Pausar' : 'Continuar'); }
    function para() { if (!toca) return; estado(0); clearTimeout(esp); cancelAnimationFrame(raf); }
    function segue() { if (!toca) return; var y = scrollY, l = pontos().filter(function (x) { return x[0] > y + 24; }); if (!l.length) return para(); vai(l[0][0], function () { if (l.length === 1) return para(); esp = setTimeout(segue, l[0][1]); }, l[0][2]); }
    function comeca() { if (calmo) return prox(); if (toca) return para(); if (scrollY + vh > D.documentElement.scrollHeight - 30) scrollTo(0, 0); estado(Date.now()); segue(); }
    function clica(e) { var h = e.target.closest('[data-h]'), a = e.target.closest('[data-a],[data-ir]'); if (h) { para(); horas = +h.dataset.h; $$('[data-h]').forEach(function (b) { b.setAttribute('aria-pressed', b === h); }); return semana(S.l.length - 1, 1); } if (!a) return; if (a.dataset.a === 'play') return comeca(); para(); if (a.dataset.a) return prox(); scrollTo(0, D.getElementById(a.dataset.ir).offsetTop); }
    function tecla(e) { if (e.target.closest && e.target.closest('input')) return; var k = e.key; if (k === ' ' && !(e.target.closest && e.target.closest('button,a'))) { e.preventDefault(); return comeca(); } if (k === 'ArrowRight') { para(); prox(); } else if (k === 'ArrowLeft') { para(); var x = pontos().filter(function (z) { return z[0] < scrollY - 24; }).pop(); vai(x ? x[0] : 0); } else if (/Arrow|Page|Home|End/.test(k)) para(); }
    function modo() { vh = innerHeight; calmo = RM.matches; imp = 0; B.classList.toggle('calmo', calmo); titulo(); if (calmo) para(); passo = -2; rola(); }
    /* nome comprido: o título da capa diminui até caber, sem partir palavra */
    function titulo() { var t = $('.capa h1'), f; t.style.fontSize = ''; t.style.overflowWrap = 'normal'; f = parseFloat(getComputedStyle(t).fontSize); while (f > 26 && (t.scrollWidth > t.clientWidth + 1 || t.offsetHeight > innerHeight * .42)) t.style.fontSize = (f -= 2) + 'px'; t.style.overflowWrap = ''; }
    /* o resto do embalo do trackpad e o dedo encostado no mouse não pausam; rolar de verdade, sim */
    function mexe(e) { if (!toca) return; var t = Date.now(); if (t - rodaT > 260) roda = 0; rodaT = t; roda += Math.abs(e.deltaY); if (t - toca > 700 && roda > 90) para(); }
    function some() { if (!toca) return; clearTimeout(esp); if (D.hidden) cancelAnimationFrame(raf); else esp = setTimeout(segue, 600); }
    function imprime() { para(); calmo = true; imp = 1; B.classList.add('calmo'); $$('img').forEach(function (i) { i.loading = 'eager'; }); passo = -2; rola(); }
    var larg = innerWidth, ev = [[window, 'scroll', pede], [window, 'resize', function () { if (innerWidth === larg && B.clientWidth < 761) return pede(); var y0 = scrollY, q = sec.filter(function (s) { return s.offsetTop <= y0 + 2; }).pop() || sec[0], r = (y0 - q.offsetTop) / Math.max(1, q.offsetHeight); larg = innerWidth; requestAnimationFrame(function () { modo(); scrollTo(0, q.offsetTop + r * q.offsetHeight); }); }], [window, 'wheel', mexe], [D, 'visibilitychange', some], [window, 'mousedown', function (e) { if (e.target === D.documentElement) para(); }], [window, 'touchstart', function (e) { if (!e.target.closest('[data-a]')) para(); }], [D, 'keydown', tecla], [m, 'click', clica], [window, 'beforeprint', imprime], [window, 'afterprint', modo], [RM, 'change', modo]]; ev.forEach(function (x) { x[0].addEventListener(x[1], x[2], /scroll|wheel|touch/.test(x[1]) ? { passive: true } : false); });
    solta = function () { para(); ev.forEach(function (x) { x[0].removeEventListener(x[1], x[2]); }); }; if (su) nivel(0); modo(); if (D.fonts && D.fonts.ready) D.fonts.ready.then(modo);
    anda.nova = function (np, ns) { p = np; S = ns; pe = S.l.filter(function (x) { return x.k === 'enc'; })[0]; if (pe) horas = pe.n; $$('[data-h]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.h === horas); }); semana(passo, 1); };
    anda.vai = function (id) { var s = D.getElementById(id); if (s) scrollTo(0, s.offsetTop); };
    anda.tiro = function (i) { var s = $$('[data-en]').filter(function (x) { return x.dataset.en.split(' ').indexOf(String(i)) >= 0; })[0] || $('#c-tab'); if (s) scrollTo(0, s.offsetTop + (s === sd ? s.offsetHeight - innerHeight : 0)); };
  }

  /* se um print do banco não abrir, a montagem volta pras fotos do Gediel no site: nunca fica quadro vazio */
  D.addEventListener('error', function (e) { var g = e.target.closest && e.target.closest('.mt.al'), a = g && g.querySelectorAll('figure'); if (!a || a.length < 5) return; g.classList.remove('al'); a[1].className = 'h'; a[1].querySelector('img').src = 'img/vitrine-gediel.webp'; a[2].style.display = a[3].style.display = 'none'; a[4].className = 'l1'; }, true);
  function vazio() { m.innerHTML = '<div class="nada"><h1>Este link não abriu</h1><p>Peça o link de novo pro Gediel.</p></div>'; }
  function desenha(x) { var p = G.confere(x); if (!p) return vazio(); monta(p, x); }
  if (PREVIA) { D.documentElement.classList.add('previa'); addEventListener('message', function (e) { if (e.origin !== location.origin || !e.data || !e.data.prop) return; var y = scrollY, mesma = !e.data.ir || e.data.ir + e.data.tiro === PREVIA; if (e.data.ir) PREVIA = e.data.ir + e.data.tiro; B.classList.toggle('quieto', mesma); setTimeout(function () { B.classList.remove('quieto'); }, 90); desenha(e.data.prop); scrollTo(0, y); if (e.data.tiro != null) anda.tiro(e.data.tiro); else if (e.data.ir) anda.vai(e.data.ir); }); parent.postMessage({ previa: 1 }, location.origin); return; }
  var id = new URLSearchParams(location.search), hs = (location.hash.match(/^#p=([\w-]+)$/) || [])[1];
  if (hs) { var x = G.decodifica(hs); if (x) x.ex = 0; desenha(x); }
  else if (/^[0-9a-f]{20}$/.test(id.get('p') || '')) fetch(SB + '/rest/v1/rpc/proposta_ver', { method: 'POST', headers: { apikey: AK, Authorization: 'Bearer ' + AK, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_id: id.get('p') }) }).then(function (r) { return r.ok ? r.json() : null; }).then(desenha).catch(vazio);
  else if (id.has('exemplo')) desenha(G.EXEMPLO);
  else vazio();
  addEventListener('hashchange', function () { location.reload(); });
})();
