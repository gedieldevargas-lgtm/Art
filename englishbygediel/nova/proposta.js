/* PROPOSTA PREMIUM · a página que o cliente abre. Três partes curtas (pedido dele, 29/12: menos páginas, letra menor, menos informação):
   1. o plano e as etapas · 2. o que está incluso · 3. o pacote recomendado em destaque, com o "monte o seu" do lado (no celular, embaixo).
   O recomendado é o pacote com que a proposta abre (o primeiro mês e os outros que o Gediel marcou).
   O conteúdo vem do link (depois do #, que não sai do aparelho) ou do banco pelo código de 20 letras.
   O WhatsApp do aceite é sempre o do Gediel: link mexido não muda pra quem vai a mensagem. */
(function () {
  'use strict';
  var G = window.EBG_PROP, D = document, m = D.getElementById('m'), B = D.body, ZAP = '5555999895429', PREVIA = location.hash === '#previa' && window.parent !== window, ver = null;
  var SB = 'https://jzdxcefnlwjgimymgsux.supabase.co', AK = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp6ZHhjZWZubHdqZ2lteW1nc3V4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQyMTgzNjMsImV4cCI6MjEwOTc5NDM2M30.Ehq4MCc_0LhgF757ngpimBGzyh0O2o9xSb4Qkr4zybI';
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var PI = 'nova/img/proposta/', q = function (s) { return m.querySelector(s); }, qq = function (s) { return [].slice.call(m.querySelectorAll(s)); };
  var OK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>', WA = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + NVMARCA.whatsapp[0] + '"/></svg>';
  var botao = function (t) { return '<a class="ini" target="_blank" rel="noopener" data-zap href="#">' + WA + '<span>' + t + '</span></a>'; };
  var zap = function (t) { q('[data-zap]').href = 'https://wa.me/' + ZAP + '?text=' + encodeURIComponent(t); };

  /* o que está incluso: uma foto, o nome e uma linha. A prática e o treino de fala entram na plataforma; Culture e Devocional, que são opcionais, ficam numa linha só embaixo */
  function inclusos(p) {
    var pra = 0, voz = 0, opc = [], l = [], F = { enc: p.t === 'ind' && p.fo[0] ? SB + '/storage/v1/object/public/propostas-fotos/' + p.fo[0] + '.webp' : PI + 'gediel-dando-aula.webp', diag: 'nova/img/m-diagnostico.webp', plat: PI + 'app-modulos.webp', viv: PI + 'grupo-5.webp', rel: PI + 'relatorio.webp', duv: 'img/card-particular.webp' };
    var igual = function (e) { var d = G.LIB[e.k](p); return e.t === d.t && e.f === d.f && e.q === d.q; }, plat = G.tem(p, 'plat');
    p.en.forEach(function (e) {
      if (/^(cul|dev)$/.test(e.k)) return opc.push(E(e.t) + ' (' + E(e.f.charAt(0).toLowerCase() + e.f.slice(1)) + ')');
      if (plat && /^(pra|voz)$/.test(e.k) && igual(e)) { if (e.k === 'pra') pra = 1; else voz = 1; return; }
      l.push([e.k, e.t, e.k === 'enc' ? G.hm(p.du) + ' cada, ' + (p.m2 ? '' : p.t === 'pres' ? 'frente a frente ' : 'ao vivo ') + 'com o Gediel' : e.k === 'plat' ? '' : /^(viv|pra|)$/.test(e.k) ? [e.f, e.q].filter(Boolean).join(', ') : e.f, F[e.k] || 'nova/img/' + G.IMG[e.im] + '.webp', e.f]);
    });
    l.forEach(function (x) { if (x[0] === 'plat') x[2] = pra || voz ? ['Aulas', voz ? 'treino de fala' : '', pra ? G.hm(p.pd) + ' de prática por dia' : ''].filter(Boolean).join(', ') : x[4]; });
    return l.length || opc.length ? '<section class="inc" id="c-tab"><h2>O que está incluso</h2><ul>' + l.map(function (x) { return '<li class="i-' + x[0] + '"' + (x[0] === 'rel' ? ' data-ex="Exemplo"' : '') + '><img src="' + E(x[3]) + '" alt="" loading="lazy" decoding="async"><div><b>' + E(x[1]) + '</b>' + (x[2] ? '<span>' + E(x[2]) + '</span>' : '') + '</div></li>'; }).join('') + '</ul>' + (opc.length ? '<p>Opcionais, ao vivo: ' + opc.join(' e ') + '.</p>' : '') + '</section>' : '';
  }
  /* dois grupos de opções; o que o Gediel recomenda leva um ponto claro */
  function grupo(p, k, t, rc) { var i = k === 'a' ? 0 : 1; return '<fieldset class="esc"><legend>' + E(t) + '</legend><div style="--n:' + p.mo[k].length + ';--c:' + (p.mo[k].length > 3 ? 2 : p.mo[k].length) + '">' + p.mo[k].map(function (o) { var r = G.MOT[k][o[0]], on = p.ms[i] === o[0]; return '<label class="' + (on ? 'on' : '') + (rc && rc[i] === o[0] ? ' rec' : '') + '"><input type="radio" name="mo' + k + '" value="' + o[0] + '"' + (on ? ' checked' : '') + '><b>' + r.join(' ') + '</b><small>' + G.rs(o[1]) + (k === 'b' && p.me > 2 ? ' por mês' : '') + '</small></label>'; }).join('') + '</div></fieldset>'; }
  function grupos(p, rc) { var u = !p.mo.a.length; return (u ? '' : grupo(p, 'a', G.cap(G.mes(p, 0)), rc)) + (p.me > 1 ? grupo(p, 'b', u ? G.cap(G.quando(p, 0, p.me).replace(/^(de|em|nos?) /, '')) : resto(p), rc) : ''); }
  var resto = function (p) { return G.cap(G.quando(p, 1, p.me).replace(/^(de|em|nos?) /, '')); };
  /* só quando o Gediel deixa trocar: os dois botões, colados no preço (pedido dele, 29/12) */
  function formato(p) { return '<fieldset class="esc fo"><legend>Formato</legend><div style="--n:2;--c:2">' + ['ind', 'pres'].map(function (t) { var on = t === p.t; return '<label class="' + (on ? 'on rec' : '') + '"><input type="radio" name="fo" value="' + t + '"' + (on ? ' checked' : '') + '><b>' + G.FORM[t] + '</b></label>'; }).join('') + '</div><p data-lo></p></fieldset>'; }
  /* só o primeiro mês, vendido sozinho, ao lado do plano inteiro. O valor pago vira entrada se a pessoa fechar o plano ainda nesse mês */
  function soUm(p) { var o = p.so, z = G.valor({ vt: 'total', v: o.v, pa: o.pa }, 1), w = o.n / o.s, r = w % 1 ? G.pl(o.n, 'mentoria', 'mentorias') + ' em ' + G.pl(o.s, 'semana', 'semanas') : w + 'x por semana, ' + G.pl(o.s, 'semana', 'semanas'), m = G.mes(p, 0);
    return { z: z, zap: 'Oi, Gediel! Quero só o intensivo de ' + m + ': ' + G.pl(o.n, 'mentoria individual', 'mentorias individuais') + ', ' + r.replace(', ', ' por ') + ', ' + G.zv(z) + '.' + (p.n ? ' ' + p.n : ''),
      h: '<div class="card um"><div><div class="tt"><h3>Só o intensivo de ' + E(m) + '</h3></div><dl><div><dt>' + E(G.cap(m)) + '</dt><dd>' + r + '</dd></div><div><dt>Total</dt><dd>' + G.pl(o.n, 'mentoria individual', 'mentorias individuais') + '</dd></div></dl></div><div><p class="va">' + (z.pc ? '<i>' + z.pc.n + '</i><b>' + z.pc.v : '<b>' + z.g) + '</b></p>' + (z.pc ? '<p class="av">' + z.pc.av + '</p>' : '') + '<a class="ini" target="_blank" rel="noopener" data-zs href="#">' + WA + '<span>Quero só o intensivo</span></a><p class="no">Vale até ' + G.vence(p).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' }) + '.</p></div></div>' }; }
  function vira(p) { var t = G.valor(p, p.me, p).t - p.so.v, n = p.ec - p.so.n; return t > 0 && n > 0 ? '<p class="cre">Se você começar pelo intensivo e fechar os ' + G.pl(p.me, 'mês', 'meses') + ' até o fim de ' + E(G.mes(p, 0)) + ', os ' + G.rs(p.so.v) + ' viram entrada: faltam ' + G.rs(t) + ', pra mais ' + G.pl(n, 'mentoria', 'mentorias') + '.</p>' : ''; }
  var PRECO = '<p class="va"><i data-pn></i><b data-va></b><span data-ao></span></p><p class="av" data-av></p>';

  function monta(p, cru) {
    var K = G.caminho(p), fim = G.vence(p), venceu = !p.ex && Date.now() > fim, ate = fim.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' }), mo = p.mo && !venceu, um = mo && !p.m2 && p.mo.a.length < 2 && p.mo.b.length < 2, rec = [p.ms[0], p.ms[1], p.t], so = mo && p.so && p.me > 1 ? soUm(p) : null, h;
    var op = [{ n: G.plano(p), d: '', v: p.v, vt: p.vt, vs: p.vs, pa: p.pa, me: p.me }].concat(p.op.map(function (o) { return Object.assign({}, o, { pa: o.pa || p.pa }); }));
    D.title = (p.n ? p.n + ', seu' : 'Seu') + ' plano de inglês';
    h = '<header class="capa" id="c-capa"><div class="tx">' + (p.ft ? '<img class="eu" src="' + SB + '/storage/v1/object/public/propostas-fotos/cli-' + p.ft + '.webp" alt="' + E(p.n) + '" width="76" height="76">' : '') + '<h1>' + (p.n ? E(p.n) + ', este é o seu plano.' : 'Este é o seu plano.') + '</h1>' + (p.g ? '<p>' + E(p.g) + '</p>' : '') + '<button type="button" class="ini" data-ir="c-val">Ver meu pacote</button></div>' +
      (G.tem(p, 'enc') ? (p.sm ? '<ul class="cam foc">' + p.fa.map(function (f) { return '<li><b>' + E(f[0]) + '</b></li>'; }).join('') + '</ul>' : '<ol class="cam">' + K.fa.map(function (f, k) { return '<li style="--k:' + k + '"><small>' + f.q + '</small><b>' + E(f.t) + '</b></li>'; }).join('') + '</ol>') : '') + '</header>' + inclusos(p);
    h += '<section class="val" id="c-val"><h2>' + (venceu ? 'Esta proposta venceu' : so ? 'Dois jeitos de começar' : mo ? 'Seu pacote' : 'Seu investimento') + '</h2><div class="cx' + (so ? ' dois' : mo && !um ? '' : ' so') + '">';
    if (mo) h += (so ? so.h : '') + '<div class="card" data-card><div>' + (so ? '<div class="tt"><h3>Programa de ' + G.pl(p.me, 'mês', 'meses') + '</h3>' : '') + (um ? '' : '<p class="sel"><span class="r">' + OK + 'Recomendado</span><span class="s">Do seu jeito</span></p>') + (so ? '</div>' : '') + '<dl>' + (!p.m2 && p.t === 'pres' ? '<div class="fm"><dt>Formato</dt><dd data-rf></dd></div>' : '') + '<div><dt data-ta></dt><dd data-ra></dd></div>' + (p.me > 1 ? '<div data-lb><dt>' + E(resto(p)) + '</dt><dd data-rb></dd></div>' : '') + '<div><dt>Total</dt><dd data-li></dd></div></dl></div><div>' + (p.m2 ? formato(p) : '') + '<div aria-live="polite">' + PRECO + '</div>' + (p.pg ? '<p class="pg">' + E(p.pg) + '</p>' : '') + botao(so ? 'Quero o programa de ' + G.pl(p.me, 'mês', 'meses') : 'Aceitar a proposta') + '<p class="no">Vale até ' + ate + '.</p></div></div>' + (so ? vira(p) : '') + (um ? '' :
      '<div class="mon"><h3>Ou monte o seu' + (so ? ' programa de ' + G.pl(p.me, 'mês', 'meses') : '') + '</h3>' + (so && p.mo.a.length ? '<p class="av">Estes valores de ' + E(G.mes(p, 0)) + ' valem só dentro do programa de ' + G.pl(p.me, 'mês', 'meses') + '.</p>' : '') + '<div class="grs">' + grupos(p, rec) + '</div><p class="vol" hidden><span data-ag></span><button type="button" data-volta>Voltar pro recomendado</button></p></div>');
    else h += '<div class="card"><div>' + (venceu ? '<p class="pl">Valia até ' + ate + '. O plano continua o mesmo, é só pedir o valor de hoje.</p>' : p.v ? '<p class="pl" data-pl></p>' + PRECO + '<p class="pg" data-li></p></div><div><ul class="fx" data-fx></ul>' + (op.length > 1 ? '<fieldset class="ops"><legend>Escolha o plano</legend>' + op.map(function (o, i) { var z = G.valor(o, o.me, p); return '<label><input type="radio" name="op" value="' + i + '"' + (i ? '' : ' checked') + '><span><b>' + E(o.n) + '</b>' + (o.d ? '<small>' + E(o.d) + '</small>' : '') + '</span><span>' + z.g + (o.vt === 'mes' ? ' por mês' : '') + '</span></label>'; }).join('') + '</fieldset>' : '') : '<p class="pl">O valor deste plano é combinado direto com o Gediel.</p>') + (venceu || !p.v ? '</div><div>' : '') + botao(venceu ? 'Pedir o valor de hoje' : 'Aceitar a proposta') + (venceu || !p.v ? '' : '<p class="no">Vale até ' + ate + '.</p>') + '</div></div>';
    m.innerHTML = (p.ex ? '<span class="ex">Exemplo</span>' : '') + '<main>' + h + '</div></section></main>';

    if (so) q('[data-zs]').href = 'https://wa.me/' + ZAP + '?text=' + encodeURIComponent(so.zap);
    /* em destaque a parcela; embaixo, menor, o total à vista (pedido dele, 28/12 21h43) */
    function poeValor(z) { q('[data-pn]').textContent = z.pc ? z.pc.n : ''; q('[data-va]').textContent = z.pc ? z.pc.v : z.g; q('[data-ao]').textContent = z.pc ? '' : z.ao; q('[data-av]').textContent = z.pc ? z.pc.av : ''; }
    function escolhe(i) {
      var o = op[i], z = G.valor(o, o.me, p); if (q('[data-va]')) { q('[data-pl]').textContent = z.fx && z.fx.length ? o.n.split(':')[0] : o.n; poeValor(z); q('[data-li]').textContent = [z.l, p.pg].filter(Boolean).join('. '); q('[data-fx]').innerHTML = (z.fx || []).map(function (y) { return '<li><span>' + E(y[0]) + '</span><b>' + E(y[1]) + '</b></li>'; }).join(''); }
      zap((venceu ? 'Oi, Gediel! Minha proposta venceu. Pode me passar o valor de hoje? ' + o.n + '.' : 'Oi, Gediel! Vi a proposta e quero seguir: ' + o.n + (o.v ? ', ' + G.zv(z) + (z.z ? ' (' + z.z.replace(/\u00a0/g, ' ') + ')' : '') : '') + '.') + (p.n ? ' ' + p.n : ''));
    }
    /* mudou a escolha: refaz as contas. Igual ao recomendado, o selo volta */
    function pacote() {
      var a = p.ms[0], b = p.ms[1], z = G.valor(p, p.me, p), r = function (k, n) { return (G.MOT[k][n] || G.MOT.b[n]).join(' '); }, R = a === rec[0] && b === rec[1] && p.t === rec[2], ig = p.me > 1 && r('a', a) === r('b', b), tudo = G.quando(p, 0, p.me), fm = p.m2 || p.t === 'pres' ? ', ' + G.FORM[p.t].toLowerCase() : '', li = G.pl(p.ec, 'mentoria', 'mentorias') + ' em ' + G.pl(p.me, 'mês', 'meses');
      poeValor(z); q('[data-card]').classList.toggle('meu', !R); if (!um) { q('.vol').hidden = R; q('[data-ag]').textContent = z.pc ? z.pc.n + ' ' + z.pc.v : z.g; } if (p.m2) q('[data-lo]').textContent = p.t === 'pres' ? p.lo || 'Onde você preferir' : 'Ao vivo, por vídeo'; else if (fm) q('[data-rf]').innerHTML = G.FORM[p.t] + (p.t === 'pres' && p.lo ? '<small>' + E(p.lo) + '</small>' : ''); q('[data-ta]').textContent = G.cap(ig ? tudo.replace(/^(de|em|nos?) /, '') : G.mes(p, 0)); q('[data-ra]').textContent = r('a', a); if (p.me > 1) { q('[data-lb]').hidden = ig; q('[data-rb]').textContent = r('b', b); } q('[data-li]').textContent = li;
      zap((um ? 'Oi, Gediel! Vi a proposta e quero seguir: ' : R ? 'Oi, Gediel! Quero o pacote recomendado: ' : 'Oi, Gediel! Montei o meu pacote: ') + r('a', a) + ' ' + (ig ? tudo : G.quando(p, 0, 1) + (p.me > 1 ? ' e ' + r('b', b) + ' ' + G.quando(p, 1, p.me) : '')) + fm + '. ' + li + ', ' + G.zv(z) + '.' + (p.n ? ' ' + p.n : ''));
    }
    function liga() { qq('.esc input').forEach(function (r) { r.onchange = function () { troca(); }; }); }
    function troca(ms) { var v = function (k) { var e = q('[name=mo' + k + ']:checked'); return e ? +e.value : 0; }; var f = p.m2 ? q('[name=fo]:checked').value : p.t, mudou = f !== p.t, x = Object.assign({}, cru, { ms: ms || [v('a')].concat(G.rep(v('b'), p.me - 1)) });
      if (f !== rec[2]) { x.t = f; x.mo = cru.m2; x.m2 = cru.mo; } p = G.confere(x);
      if (mudou) { q('.grs').innerHTML = grupos(p, f === rec[2] && rec); liga(); var i = q('.i-enc'), t = D.createElement('div'); if (i) { t.innerHTML = inclusos(p); i.innerHTML = t.querySelector('.i-enc').innerHTML; } } qq('.esc label').forEach(function (l) { l.classList.toggle('on', l.firstChild.checked); }); pacote(); }
    if (um) pacote(); else if (mo) { pacote(); liga(); q('[data-volta]').onclick = function () { if (p.m2) q('.fo .rec input').checked = true; qq('.grs input').forEach(function (i) { i.checked = +i.value === rec[i.name === 'moa' ? 0 : 1]; }); troca([rec[0]].concat(G.rep(rec[1], p.me - 1))); q('.grs .on input').focus({ preventScroll: true }); }; }
    else { escolhe(0); qq('[name=op]').forEach(function (r) { r.onchange = function () { escolhe(+r.value); }; }); }
    q('[data-ir]').onclick = function () { q('#c-val').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); };
    /* cada parte aparece uma vez, quando chega */
    if (ver) ver.disconnect(); ver = null; if (PREVIA || !window.IntersectionObserver) return B.classList.add('calmo');
    ver = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('on'); ver.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' }); qq('main>*').forEach(function (s) { ver.observe(s); });
  }

  /* se o print do banco não abrir, entra a foto do Gediel no site: nunca fica quadro vazio. A foto do cliente só some */
  D.addEventListener('error', function (e) { var i = e.target; if (i.className === 'eu') return i.remove(); if (i.tagName === 'IMG' && !i.dataset.x) { i.dataset.x = 1; i.src = PI + 'gediel-dando-aula.webp'; } }, true);
  function vazio() { m.innerHTML = '<div class="nada"><h1>Este link não abriu</h1><p>Peça o link de novo pro Gediel.</p></div>'; }
  function desenha(x) { var p = G.confere(x); if (!p) return vazio(); monta(p, x); }
  /* a prévia do modo professor: os nomes de parte de antes levam pra parte em que aquilo está hoje */
  if (PREVIA) { D.documentElement.classList.add('previa'); addEventListener('message', function (e) { if (e.origin !== location.origin || !e.data || !e.data.prop) return; var y = scrollY, i = e.data.ir; desenha(e.data.prop); scrollTo(0, y); if (i) { i = q('#' + ({ 'c-ent': 'c-tab', 'c-rot': 'c-tab', 'c-cam': 'c-capa' }[i] || i)); if (i) scrollTo(0, i.offsetTop); } }); parent.postMessage({ previa: 1 }, location.origin); return; }
  var id = new URLSearchParams(location.search), hs = (location.hash.match(/^#p=([\w-]+)$/) || [])[1];
  if (hs) { var x = G.decodifica(hs); if (x) x.ex = 0; desenha(x); }
  else if (/^[0-9a-f]{20}$/.test(id.get('p') || '')) fetch(SB + '/rest/v1/rpc/proposta_ver', { method: 'POST', headers: { apikey: AK, Authorization: 'Bearer ' + AK, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_id: id.get('p') }) }).then(function (r) { return r.ok ? r.json() : null; }).then(desenha).catch(vazio);
  else if (id.has('exemplo')) desenha(G.EXEMPLO);
  else vazio();
  addEventListener('hashchange', function () { location.reload(); });
})();
