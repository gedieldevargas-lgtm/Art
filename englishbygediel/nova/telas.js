/* ÁREA NOVA · telas mais enxutas (diretrizes de 24/12): lives com thumbnail, materiais por módulo, Bússola com certificado e horas de uso.
   Nada aqui muda a área atual: só redesenha por cima do que ela já entrega. */
(function () {
  'use strict';
  var W = window, D = document, NV = W.NV, ic = NV.ic, $ = function (i) { return D.getElementById(i); };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var AS = function () { return (W.EBG_ACESSO || {}).estado || {}; }, seguro = function (f) { try { return f(); } catch (e) { return null; } };
  var limpa = function (t) { return String(t || '').replace(/^[^\p{L}\p{N}"'“¿]+/u, ''); };
  NV.limpa = limpa;

  /* ───────── lives: uma thumbnail, a data e os botões na mesma linha ───────── */
  var TH = { a1a2: ['Interação', 'A1 e A2', 'm-conversa'], b1b2: ['Conversação', 'B1 e B2', 'm-conversa-b1'], series: ['Culture English', 'Séries e filmes', 'm-series'] }, DEV = '', pedeu = 0;
  function yid(u) { var m = String(u || '').match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/); return m ? m[1] : ''; }
  async function capaDev() {   // thumbnail real: a da live desta semana ou, se o link ainda não saiu, a do último devocional
    if (pedeu || !W._sb) return; pedeu = 1;
    try { var r = await _sb.from('devocionais').select('video_id,capa').order('ordem').limit(1), v = (r.data || [])[0]; if (!v) { r = await _sb.rpc('devocionais_livre'); v = (r.data || []).filter(function (x) { return x.video_id; })[0]; } if (v) { DEV = v.capa || 'https://i.ytimg.com/vi/' + v.video_id + '/hqdefault.jpg'; if (W.renderLives) renderLives(); } } catch (e) { pedeu = 0; }
  }
  var CURTO = [[/A sala abre 5 min antes/, 'Abre 5 min antes'], [/O link abre na hora/, 'Abre na hora'], [/O botão abre às /, 'Abre às '], [/Dentro dos planos · ver planos/, 'Ver planos'], [/O link ainda não foi liberado/, 'Link em breve'], [/Assistir no YouTube/, 'Assistir'], [/Sala sendo preparada…/, 'Preparando a sala'], [/Pôr na agenda/, 'Agenda']];
  function encurta(el) { var w = D.createTreeWalker(el, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) CURTO.forEach(function (c) { if (c[0].test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(c[0], c[1]); }); }
  function lives() {
    var o = W.renderLives; if (!o || o.nv) return;
    W.renderLives = function () {
      var r = o.apply(this, arguments), c = $('live-cards-container'); if (!c) return r;
      [].forEach.call(c.querySelectorAll('.live-card'), function (k) {
        var id = k.dataset.lid, lv = (W.LIVES || []).filter(function (x) { return x.id === id; })[0] || {}, t = TH[id], y = id === 'devocional' ? yid(seguro(function () { return EBG_DV.link(); })) : '', d = D.createElement('div'), nome = String(lv.title || '');
        var img = lv.capa_url || lv.capa || (y ? 'https://i.ytimg.com/vi/' + y + '/hqdefault.jpg' : id === 'devocional' ? DEV : t ? 'nova/img/' + t[2] + '.webp' : '');
        d.className = 'lvx-th' + (id === 'devocional' && img ? ' yt' : ''); d.setAttribute('role', 'img'); d.setAttribute('aria-label', nome);
        d.innerHTML = '<img alt="" src="' + E(img || 'nova/img/live-w.webp') + '">' + (d.classList.contains('yt') ? '' : '<b>' + E(t ? t[0] : nome) + (t ? '<small>' + E(t[1]) + '</small>' : '') + '</b>');
        k.insertBefore(d, k.firstChild); k.classList.add('lvx'); encurta(k);
      });
      if (!DEV) capaDev();
      return r;
    }; W.renderLives.nv = 1; W.renderLives();
  }
  // a turma ao vivo do programa já aparece como live: não repete o mesmo encontro embaixo
  function semRepetir() { var nomes = (W.LIVES || []).map(function (l) { return String(l.title).toLowerCase(); }); [].forEach.call(D.querySelectorAll('#pane-lives #mi-mentorias .mm-card'), function (c) { var t = c.querySelector('.mm-t'); c.classList.toggle('au-some', !!t && nomes.indexOf(t.textContent.trim().toLowerCase()) >= 0 && !c.querySelector('button.mm-go')); encurta(c); }); }

  /* ───────── materiais: módulo, quantos já liberou, e os e-books dentro ─────────
     Quem diz qual é o material de cada aula e se o plano abre é a função do material (EBG_MAT.lista, em membros-mat-aulas.js).
     No aluno: o plano abre e já assistiu = baixar; abre e ainda não assistiu = ir pra aula; a aula tem dia marcado = calendário; ainda não gravada = relógio; o plano não abre = cadeado, que leva pros planos. Professor: tudo aberto. */
  var M = { aba: 'aulas', ab: null, d: null, li: null };
  async function carregaMat() {
    var fe = W.EBG_MAT ? await EBG_MAT.lista(M.d && M.fe).catch(function () { return undefined; }) : null; if (fe === undefined) { M.erro = !M.d; return; }
    if (!fe && !M.li) M.li = await fetch('livro/aulas/_lista.json?v=1').then(function (r) { return r.json(); }).catch(function () { return []; });
    var r = await Promise.all([_sb.from('mi_modules').select('id,name,ord,trilha').order('ord'), _sb.from('mi_lessons').select('id,module_id,title,ord,published,release_at' + (fe ? '' : ',description,youtube_url')).order('ord').order('created_at')]); if (r[0].error || r[1].error) { M.erro = !M.d; return; }
    var les = r[1].data || []; M.fe = !!fe; M.erro = false; M.d = (r[0].data || []).map(function (m) {
      var abre = quais(m, les.filter(function (l) { return l.module_id === m.id; }), fe); return { m: m, l: abre };
    }).filter(function (x) { return x.l.length; });
  }
  /* aulas do módulo com material: { l: aula, b: material, ok: o plano abre, pdf } */
  function quais(m, ls, fe) {
    var n = W.NVR ? NVR.quantas(m) : 0, livre = prof() || !W.NVR || NVR.temPrograma() || (m.trilha || 'programa') !== 'programa';
    return ls.map(function (l, i) {
      if (fe) { var f = fe[l.id]; return f ? { l: l, b: f.b, ok: !!f.ok, sai: f.sai, pdf: f.pdf } : null; }
      var b = W.livroDaAula ? livroDaAula(l) : null; if (!b || M.li.indexOf(b) < 0 || !prof() && !l.published && !l.release_at) return null; return { l: l, b: b, ok: livre || i < n, sai: prof() ? null : new Date(l.release_at || 0) > new Date() ? l.release_at : W.isOpen && !isOpen(l) ? 1 : null, pdf: pdfDe(b) };
    }).filter(Boolean);
  }
  function prof() { return !!(W.NVLV && NVLV.pode()); }
  function vista(y) { return prof() || y.ok && !y.sai && !!seguro(function () { return MI_APP.vista(y.l.id); }); }   // professor: todo material aberto
  function pdfDe(b) { return ((W.EBG_OVL || []).indexOf(b) >= 0 ? 'nova/pdf/' : 'livro/pdf/') + b + '.pdf'; }   // só na cópia de teste sem a função. Listening com conversa nossa tem o e-book dela, o mesmo da tela da aula
  function linha(x, y) {
    var k = E(x.m.id + '|' + y.l.id), t = E(limpa(y.l.title)), v = vista(y);
    return '<div class="li"><button type="button" class="t" data-mtir="' + k + '">' + t + '</button>' + (v && y.pdf ? '<a class="dl" href="' + E(y.pdf) + '" target="_blank" rel="noopener" download aria-label="Baixar e-book: ' + t + '">' + ic('baixar') + '</a>'
      : y.ok && y.sai ? '<button type="button" class="dl lk" data-mtir="' + k + '" aria-label="' + (y.sai === 1 ? 'Em breve' : 'Libera dia ' + new Date(y.sai).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })) + ': ' + t + '">' + ic(y.sai === 1 ? 'relogio' : 'calendario') + '</button>'
      : y.ok ? '<button type="button" class="dl lk" data-mtir="' + k + '" aria-label="Assistir à aula pra liberar: ' + t + '">' + ic('play') + '</button>'
      : '<button type="button" class="dl lk" data-mtir="' + k + '" aria-label="Fora do seu plano: ' + t + '">' + ic('cadeado') + '</button>') + '</div>';
  }
  function matHtml() {
    if (!M.d) return M.erro ? '<p class="nv-day">Não carregou. Abra de novo em instantes.</p>' : '<p class="nv-day">Carregando…</p>';
    return M.d.map(function (x, i) {
      var n = x.l.filter(vista).length, on = M.ab === x.m.id;
      return '<div class="mtx' + (on ? ' on' : '') + '"><button type="button" class="hd" data-mtx="' + E(x.m.id) + '" aria-expanded="' + on + '"><span class="im" style="background-image:url(\'' + E(NV.fotoMod(x.m, i)) + '\')"></span><b>' + E(x.m.name) + '</b><span class="q' + (n ? ' y' : '') + '" aria-label="' + n + ' de ' + x.l.length + ' liberados">' + n + '/' + x.l.length + '</span>' + ic('dir') + '</button>'
        + (on ? '<div class="ls">' + x.l.map(function (y) { return linha(x, y); }).join('') + '</div>' : '') + '</div>';
    }).join('');
  }
  function materiais() {
    var p = $('pane-materiais'), g = $('mat-grid'); if (!p || !g) return; var w = $('nv-mat');
    if (!w) {
      w = D.createElement('div'); w.id = 'nv-mat'; w.innerHTML = '<div class="nv-seg2" role="tablist"><button type="button" role="tab" data-mta="aulas">Das aulas</button><button type="button" role="tab" data-mta="livros">E-books</button></div><div class="mtl"></div>'; g.parentNode.insertBefore(w, g);
    }
    if (W.NVLV) NVLV.cartao(w, M.d ? M.d.reduce(function (n, x) { return n + x.l.length; }, 0) : 0);
    p.dataset.aba = M.aba; [].forEach.call(w.querySelectorAll('[data-mta]'), function (b) { b.setAttribute('aria-selected', b.dataset.mta === M.aba); });
    var h = matHtml(), l = w.querySelector('.mtl'); if (l.dataset.h !== h) { l.innerHTML = h; l.dataset.h = h; }
  }
  async function abreMat() { materiais(); await carregaMat(); materiais(); }
  function irMat(k) { var q = k.split('|'), x = (M.d || []).filter(function (z) { return z.m.id === q[0]; })[0], y = x && x.l.filter(function (z) { return z.l.id === q[1]; })[0]; if (y && !y.ok && !prof() && W.NVR) return NVR.oferta(y.l.title); return irAula(q[0], q[1]); }
  async function irAula(mod, les) {
    goTo('modulos', [].filter.call(D.querySelectorAll('.nav-pill'), function (n) { return /'modulos'/.test(n.getAttribute('onclick') || ''); })[0]);
    for (var i = 0; i < 40 && !((W._stMods || []).some(function (x) { return x.id === mod; })); i++) await new Promise(function (r) { setTimeout(r, 150); });
    try { await openModule(mod); await openLesson(les); } catch (e) {}
  }

  /* ───────── Bússola: níveis numa linha e o certificado ───────── */
  var CERT = null, USO = null;
  function eu() { return W._sb ? _sb.auth.getSession().then(function (r) { return r.data && r.data.session && r.data.session.user; }) : Promise.resolve(null); }
  W.addEventListener('message', function (e) {   // guarda o resultado do teste de verdade: o certificado nunca sai de um nível marcado à mão
    var d = e.data || {}, t = $('mi-teste'); if (e.origin !== location.origin || d.tipo !== 'bussola-resultado' || !t || !t.classList.contains('on') || !/^[ABC][12]$/.test(d.nivel)) return;
    CERT = { n: d.nivel, em: new Date().toISOString() }; if (W._sb) _sb.auth.updateUser({ data: { nv_cert: CERT } }).catch(function () {});
  });
  async function lerCert() { if (CERT) return CERT; var u = await eu(), c = u && (u.user_metadata || {}).nv_cert; if (c && /^[ABC][12]$/.test(c.n)) CERT = c; return CERT; }
  async function lerUso() { var r = await _sb.from('mi_uso').select('dia,segundos').eq('user_id', ((await eu()) || {}).id).order('dia'); var l = r.data || []; USO = { seg: l.reduce(function (a, x) { return a + x.segundos; }, 0), desde: l[0] && l[0].dia }; return USO; }
  NV.uso = lerUso; NV.horas = function (s) { var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? h + ' h' + (m ? ' ' + m + ' min' : '') : m + ' min'; };
  function bussola() {
    var p = $('pane-bussola'); if (!p || !p.firstElementChild || p.querySelector('.bsx')) return; var c = [].filter.call(p.querySelectorAll('.card'), function (x) { return x.querySelector('[onclick*="setManualLevel"]'); })[0]; if (!c) return;
    var r = c.querySelector('[onclick*="setManualLevel"]').parentNode; r.classList.add('bsx');
    var b = p.querySelector('.intel-banner'), bt = D.createElement('button'); bt.type = 'button'; bt.className = 'set-btn set-btn-ghost bs-cert'; bt.dataset.cert = '1'; bt.innerHTML = ic('formado') + ' Gerar certificado'; if (b) b.appendChild(bt);
  }
  var NIV = { A1: 'Iniciante', A2: 'Básico', B1: 'Intermediário', B2: 'Intermediário avançado', C1: 'Avançado', C2: 'Proficiente' };
  function carrega(src) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src; }); }
  async function desenhaCert(cv, nome) {
    var c = CERT, u = USO || {}, x = cv.getContext('2d'), L = cv.width = 2000, A = cv.height = 1414; try { await Promise.all([D.fonts.load('700 90px Advercase'), D.fonts.load('600 40px "Albert Sans"')]); } catch (e) {}
    var fundo = await carrega('nova/img/silk-azul.webp'), logo = await carrega('img/logo-mi-navy.svg'), ass = await carrega('nova/img/assinatura.png');
    x.fillStyle = '#fff'; x.fillRect(0, 0, L, A);
    if (fundo) { var W0 = 560, k = Math.max(W0 / fundo.width, A / fundo.height); x.save(); x.beginPath(); x.rect(0, 0, W0, A); x.clip(); x.drawImage(fundo, (W0 - fundo.width * k) / 2, (A - fundo.height * k) / 2, fundo.width * k, fundo.height * k); var gr = x.createLinearGradient(0, 0, 0, A); gr.addColorStop(0, 'rgba(11,24,74,.35)'); gr.addColorStop(.45, 'rgba(11,24,74,.82)'); gr.addColorStop(1, 'rgba(11,24,74,.9)'); x.fillStyle = gr; x.fillRect(0, 0, W0, A); x.restore(); }
    var sa = '"Albert Sans",Arial,sans-serif', ad = 'Advercase,Georgia,serif', X = 690, txt = function (t, f, cor, px, py) { x.font = f; x.fillStyle = cor; x.fillText(t, px, py); };
    x.textBaseline = 'alphabetic'; x.textAlign = 'center'; txt(c.n, '700 230px ' + ad, '#fff', 280, 760); txt(NIV[c.n], '600 42px ' + sa, '#fff', 280, 840); x.textAlign = 'left';
    txt('Certificado', '700 130px ' + ad, '#0b184a', X, 300);
    var t = 100; do { x.font = '700 ' + t + 'px ' + ad; t -= 4; } while (x.measureText(nome).width > L - X - 120 && t > 40); txt(nome, x.font, '#2258e0', X, 540);
    txt('fez o teste de nível Bússola, do A1 ao C2,', '500 44px ' + sa, '#20242e', X, 660); txt('e o resultado foi ' + c.n + ', ' + NIV[c.n].toLowerCase() + '.', '500 44px ' + sa, '#20242e', X, 724);
    var dt = function (s) { return new Date(s).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }); }, y = 850;
    if (u.seg >= 60) { txt(NV.horas(u.seg) + ' de estudo na plataforma', '700 48px ' + sa, '#0b184a', X, y); txt('contados desde ' + dt(u.desde + 'T12:00:00'), '500 36px ' + sa, '#5d6474', X, y + 56); }
    txt(dt(c.em), '600 38px ' + sa, '#20242e', X, 1245); txt('Data do teste', '500 32px ' + sa, '#5d6474', X, 1295);
    x.strokeStyle = '#9aa3b8'; x.lineWidth = 3; x.beginPath(); x.moveTo(1240, 1195); x.lineTo(1860, 1195); x.stroke(); if (ass) { var ka = Math.min(560 / ass.width, 190 / ass.height); x.drawImage(ass, 1270, 1185 - ass.height * ka, ass.width * ka, ass.height * ka); }
    txt('Gediel Vargas', '600 38px ' + sa, '#20242e', 1240, 1245); txt('Professor, Método Inteligente', '500 32px ' + sa, '#5d6474', 1240, 1295);
    if (logo) { var hl = 120, wl = hl * (logo.width / logo.height || 1); x.drawImage(logo, L - 140 - wl, 170, wl, hl); }
  }
  async function certificado() {
    var o = D.createElement('div'); o.className = 'nv-cert'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Certificado'); o.innerHTML = '<div class="bar"><button type="button" class="au-b" data-certx>' + ic('esq') + '<span>Voltar</span></button></div><div class="cc"><p class="nv-day">Carregando…</p></div>'; D.body.appendChild(o);
    var cc = o.querySelector('.cc'), c = await lerCert(); if (!c) { cc.innerHTML = '<div class="nv-gx vz">' + ic('formado') + '<h2>Faça o teste de nível</h2><p>O certificado sai na hora, com o resultado do teste.</p><button type="button" class="nv-btn" data-certt>Fazer o teste</button></div>'; return; }
    await lerUso().catch(function () {}); var u = await eu(), nome = ((u && u.user_metadata) || {}).full_name || ((u && u.user_metadata) || {}).name || 'Aluno';
    cc.innerHTML = '<canvas aria-label="Certificado de ' + E(nome) + ', nível ' + c.n + '"></canvas><button type="button" class="nv-btn" data-certb>' + ic('baixar', 1) + '<span>Baixar certificado</span></button>'; desenhaCert(cc.querySelector('canvas'), nome);
  }
  function baixaCert(cv) {
    cv.toBlob(async function (b) {
      var f = seguro(function () { return new File([b], 'certificado-ingles-' + CERT.n + '.png', { type: 'image/png' }); });
      if (f && navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      var a = D.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'certificado-ingles-' + CERT.n + '.png'; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
    }, 'image/png');
  }

  /* ───────── horas de uso: conta só com a tela aberta e a pessoa mexendo (ou com vídeo/jogo em foco); o banco soma no ritmo do relógio ───────── */
  var mexeu = Date.now(), junta = 0;
  ['pointerdown', 'keydown', 'touchmove', 'wheel'].forEach(function (e) { addEventListener(e, function () { mexeu = Date.now(); }, { passive: true, capture: true }); });
  setInterval(function () { var f = D.activeElement && D.activeElement.tagName === 'IFRAME'; if (!D.hidden && (f || Date.now() - mexeu < 180000)) junta += 5; }, 5000);
  async function mandaUso() { if (junta < 10 || !W._sb || !AS().pronto) return; var s = Math.min(120, junta); junta -= s; try { var r = await _sb.rpc('mi_uso_somar', { seg: s }); if (r.error) junta = Math.min(120, junta + s); } catch (e) { junta = Math.min(120, junta + s); } }
  setInterval(mandaUso, 60000); D.addEventListener('visibilitychange', function () { if (D.hidden) mandaUso(); });

  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mta],[data-mtx],[data-mtir],[data-cert],[data-certx],[data-certt],[data-certb]'); if (!b) return; var d = b.dataset;
    if (d.mta) { M.aba = d.mta; return materiais(); } if (d.mtx) { M.ab = M.ab === d.mtx ? null : d.mtx; return materiais(); } if (d.mtir) return irMat(d.mtir);
    if (d.cert) return certificado(); var o = b.closest('.nv-cert'); if ('certx' in d) return o.remove(); if ('certt' in d) { o.remove(); var t = D.querySelector('#pane-bussola [data-dg="bussola"]'); if (t) t.click(); return; } if ('certb' in d) baixaCert(o.querySelector('canvas'));
  });
  function olha(id, fn) { var n = $(id); if (!n) return; var t = 0, r = function () { t = 0; fn(); }; new MutationObserver(function () { if (!t) t = setTimeout(r, 30); }).observe(n, { childList: true, subtree: true }); fn(); }
  setTimeout(function () {
    lives(); olha('pane-lives', semRepetir); olha('pane-bussola', bussola); materiais();
    var g = W.goTo; W.goTo = function (p) { var r = g.apply(this, arguments); if (p === 'materiais') abreMat(); return r; };
  }, 0);
})();
