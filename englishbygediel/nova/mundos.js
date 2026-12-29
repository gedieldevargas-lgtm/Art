/* ÁREA NOVA · mundos (diretrizes de 24/12): English on Mission, Culture English, filmes por nível, maratonas e avisos.
   Só redesenha: os dados, os links e o que cada botão faz são os da área atual. */
(function () {
  'use strict';
  var W = window, D = document, NV = W.NV, ic = NV.ic, $ = function (i) { return D.getElementById(i); };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ld = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, sv = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  function olha(id, fn) { var n = $(id); if (!n || n.dataset.nvobs) return; n.dataset.nvobs = 1; var t = 0; new MutationObserver(function () { if (!t) t = setTimeout(function () { t = 0; fn(n); }, 30); }).observe(n, { childList: true, subtree: true }); fn(n); }
  /* folha que sobe de baixo, com voltar */
  function folha(html, cls, rot) {
    fecha(); var o = D.createElement('div'); o.className = 'fol ' + (cls || ''); o.innerHTML = '<div class="fol-b" role="dialog" aria-modal="true" aria-label="' + E(rot || '') + '"><button type="button" class="fol-x" data-fox aria-label="Voltar">' + ic('esq') + '</button>' + html + '</div>'; D.body.appendChild(o); setTimeout(function () { o.classList.add('on'); }, 20); return o;
  }
  function fecha() { var o = D.querySelector('.fol'); if (o) o.remove(); }
  NV.folha = folha; NV.fechaFolha = fecha;
  D.addEventListener('click', function (e) { if (e.target.closest('[data-fox]') || (e.target.classList && e.target.classList.contains('fol'))) fecha(); });
  D.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecha(); });

  /* ───────── English on Mission: os três botões do mural numa linha ───────── */
  function eom(p) { [].forEach.call(p.querySelectorAll('.mu-tipos button:not([data-nvc])'), function (b) { b.dataset.nvc = 1; if (/^\W*Pedido de oração/.test(b.textContent) && b.parentNode.children.length > 3) b.textContent = 'Oração'; }); }

  /* ───────── Culture English ───────── */
  function culture(p) {
    var h = p.querySelector('.th-cult'); if (!h || p.querySelector('.cu')) return; var cards = p.querySelectorAll('.uni-card'), zap = [].filter.call(cards, function (c) { return /grupo do whatsapp/i.test(c.textContent); })[0], jg = [].filter.call(cards, function (c) { return /^\s*jogos/i.test((c.querySelector('.tt') || c).textContent); })[0];
    [].forEach.call(p.querySelectorAll('.uni-hero'), function (u) { if (/lives?/i.test(u.textContent)) u.classList.add('au-some'); });
    [].forEach.call([zap, jg], function (c) { if (c) c.classList.add('au-some'); });
    var t = D.createElement('div'); t.className = 'cu'; t.innerHTML = (zap ? '<button type="button" data-cu="zap" aria-label="Grupo do WhatsApp">' + NV.marca('whatsapp') + '</button>' : '') + '<button type="button" data-cu="jogos" aria-label="Jogos">' + ic('jogos') + '</button>'; h.appendChild(t);
    h.dataset.cu = 'live'; h.setAttribute('role', 'button'); h.tabIndex = 0; h.setAttribute('aria-label', 'Próximo encontro: abrir as lives');
    var f = D.createElement('section'); f.className = 'cu-f'; f.innerHTML = '<div class="nv-hd"><h2>Filmes</h2><button type="button" class="ar tx" data-cu="filmes">Ver todos' + ic('dir') + '</button></div>' + fila(nivel()); h.insertAdjacentElement('afterend', f);
    var q = h.querySelector('.th-prox>span'); if (q) q.innerHTML = E(q.textContent).replace(/ · /, '<br>');
    p._zap = zap;
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cu]'); if (!b) return; var a = b.dataset.cu, p = $('pane-culture');
    if (a === 'zap') { e.stopPropagation(); if (p._zap) p._zap.click(); } else if (a === 'jogos') { e.stopPropagation(); W.go2('jogos'); } else if (a === 'filmes') W.go2('filmes'); else if (!e.target.closest('a,button')) W.go2('lives');
  });

  /* ───────── filmes: fileiras por nível, como nos apps de filme ───────── */
  var F = W.EBG_FILMES || [], NIVEIS = [['A1', 'Iniciante'], ['A2', 'Básico'], ['B1', 'Intermediário'], ['B2', 'Intermediário avançado'], ['C1', 'Avançado'], ['CR', 'Cristãos']], FL = 'todos', DB = ld('mi_filmes', {}), IMG = ld('mi_fl_img3', {});
  var acha = function (id) { return F.filter(function (f) { return f.id === id; })[0]; }, est = function (id) { return DB[id] || {}; };
  function nivel() { var n = ''; try { n = MI_APP.eu().nivel || ''; } catch (e) {} return n === 'C2' ? 'C1' : /^[ABC][12]$/.test(n) ? n : 'A1'; }
  function poster(f) { var s = est(f.id).s, u = IMG[f.id]; return '<button type="button" class="flv" data-fv="' + E(f.id) + '" aria-label="' + E(f.t) + '"><span class="fn">' + E(f.t) + '</span>' + (u === '' ? '' : '<img alt="" loading="lazy" data-fid="' + E(f.id) + '" src="' + E(u || 'img/cinema/' + f.id + '.jpg') + '">') + (s === 'visto' || s === 'quero' ? '<i class="fls ' + s + '">' + ic(s === 'visto' ? 'ok' : 'estrela') + '</i>' : '') + (W.NVMIS && NVMIS.tem(f.id) ? '<i class="flm' + (NVMIS.fim(f.id) ? ' ok' : '') + '">' + ic(NVMIS.fim(f.id) ? 'trofeu' : 'alvo') + '</i>' : '') + '</button>'; }
  function fila(n) { return '<div class="flr">' + F.filter(function (f) { var s = est(f.id).s || 'nao'; return f.n === n && (FL === 'todos' || s === FL); }).map(poster).join('') + '</div>'; }
  function filmes(el) {
    if (!el) return; var eu = nivel(), ord = NIVEIS.slice().sort(function (a, b) { return (b[0] === eu) - (a[0] === eu); }), rol = {}; [].forEach.call(el.querySelectorAll('.flr'), function (r) { rol[r.parentNode.dataset.n] = r.scrollLeft; });
    el.innerHTML = '<div class="fz"><h1 class="nv-h1">Filmes</h1><div class="ff" role="group" aria-label="Filtrar">' + [['todos', 'Todos'], ['quero', 'Quero ver'], ['visto', 'Assisti'], ['nao', 'Não vi']].map(function (x) { return '<button type="button" data-ffx="' + x[0] + '" aria-pressed="' + (x[0] === FL) + '">' + x[1] + '</button>'; }).join('') + '</div>'
      + ord.map(function (n) { var h = fila(n[0]); return /flv/.test(h) ? '<section data-n="' + n[0] + '"><h2>' + (n[0] === 'CR' ? 'Cristãos' : n[0] + '<small>' + n[1] + '</small>') + (n[0] === eu ? '<em>Seu nível</em>' : '') + '</h2>' + h + '</section>' : ''; }).join('') + '<p class="cr">Pôsteres: The Movie Database (TMDB). Este produto usa dados do TMDB, mas não é endossado nem certificado por ele.</p></div>';
    if (!el.querySelector('.flr')) el.querySelector('.ff').insertAdjacentHTML('afterend', '<p class="nv-day">Nenhum filme nessa lista ainda.</p>');
    [].forEach.call(el.querySelectorAll('.flr'), function (r) { if (rol[r.parentNode.dataset.n]) r.scrollLeft = rol[r.parentNode.dataset.n]; });
  }
  function ficha(id) {
    var f = acha(id), e = est(id), s = e.s || 'nao'; if (!f) return;
    folha('<div class="fli">' + poster(f).replace('<button type="button"', '<div').replace(/<\/button>$/, '</div>').replace(/data-fv="[^"]*"/, '') + '<div><h2>' + E(f.t) + '</h2><p>' + f.y + ', ' + E(f.g) + '<br>' + E(f.d.charAt(0).toUpperCase() + f.d.slice(1)) + '</p></div></div><div class="fle" role="group">' + [['quero', 'Quero ver'], ['visto', 'Assisti'], ['nao', 'Não vi']].map(function (x) { return '<button type="button" data-fst="' + E(id) + ':' + x[0] + '" aria-pressed="' + (s === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div><div class="flx" role="group" aria-label="Sua nota">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-fnt="' + E(id) + ':' + n + '" class="' + ((e.r || 0) >= n ? 'on' : '') + '" aria-label="' + n + ' de 5">' + ic('estrela', (e.r || 0) >= n ? 1 : 0) + '</button>'; }).join('') + '</div><textarea data-fcm="' + E(id) + '" rows="2" placeholder="I loved this movie because…" aria-label="Seu comentário">' + E(e.c || '') + '</textarea>', 'fo-f', f.t);
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-fv],[data-ffx],[data-fst],[data-fnt]'); if (!b) return; var d = b.dataset, a;
    if (d.fv) return W.NVMIS && NVMIS.tem(d.fv) ? NVMIS.abre(d.fv) : ficha(d.fv);   // filme com missão abre a missão (nova/missoes.js)
    if (d.ffx) { FL = d.ffx; return filmes($('pane-filmes')); } a = (d.fst || d.fnt).split(':'); var x = DB[a[0]] = DB[a[0]] || {};
    if (d.fst) x.s = a[1]; else x.r = x.r === +a[1] ? 0 : +a[1]; sv('mi_filmes', DB); ficha(a[0]); D.querySelector('.fol').classList.add('on'); atualiza();
  });
  D.addEventListener('input', function (e) { var t = e.target; if (t.dataset && t.dataset.fcm) { (DB[t.dataset.fcm] = DB[t.dataset.fcm] || {}).c = t.value; sv('mi_filmes', DB); } });
  function atualiza() { if (W.currentPage === 'filmes') filmes($('pane-filmes')); else { var c = D.querySelector('.cu-f .flr'); if (c) { var l = c.scrollLeft; c.outerHTML = fila(nivel()); D.querySelector('.cu-f .flr').scrollLeft = l; } } }
  W.EBG_FILMES_UI = { ficha: ficha, est: est, atualiza: atualiza, marca: function (id, k, v) { (DB[id] = DB[id] || {})[k] = v; sv('mi_filmes', DB); }, render: filmes, setTab: function (n) { FL = 'todos'; var p = $('pane-filmes'); filmes(p); setTimeout(function () { var s = p.querySelector('[data-n="' + n + '"]'); if (s) s.scrollIntoView({ block: 'start' }); }, 250); } };

  /* ───────── maratonas: lista com o título grande; a explicação abre no toque ───────── */
  var MR = W.EBG_MARATONAS;
  function esgotada(m) { var s = MR.status(m); return s === 'andamento' || s === 'encerrada'; }
  function maratonas(p) {
    if (!MR || !p.querySelector('.mr-grid') || p.querySelector('.mrl')) return; var g = p.querySelector('.mr-grid'), l = D.createElement('div'); l.className = 'mrl';
    l.innerHTML = MR.lista.slice().sort(function (a, b) { return esgotada(a) - esgotada(b); }).map(function (m) { var x = esgotada(m); return '<button type="button" class="mrt' + (x ? ' es' : '') + '" data-ma="' + E(m.id) + '"><span class="im" style="background-image:url(\'' + E(m.img) + '\');background-position:' + E(m.pos || 'center') + '"></span><span class="tx"><b>' + E(m.nome) + '</b><small>' + (x ? 'Vagas esgotadas' : E(String(m.quando).replace(/^Começa em /, 'Começa em '))) + '</small></span>' + ic('dir') + '</button>'; }).join(''); g.insertAdjacentElement('beforebegin', l);
    var ov = p.querySelector('#mr-ov'); if (ov) { [].forEach.call(D.querySelectorAll('body>#mr-ov'), function (x) { x.remove(); }); D.body.appendChild(ov); }   // fora da página, pra cobrir a tela toda
  }
  function verMaratona(id) {
    var m = MR.porId(id); if (!m) return; var x = esgotada(m), s = MR.status(m), ja = false, px = m.proxima && MR.porId(m.proxima); try { ja = !!localStorage.getItem('ebg:maratona:' + (x && px ? px.id : m.id)); } catch (e) {}
    var bt = ja ? '<p class="ok">' + ic('ok') + 'Você já está na lista</p>' : x ? (px ? '<button type="button" class="nv-btn" data-mr="' + E(px.id) + '" data-fox>Entrar na próxima turma</button>' : '') : '<button type="button" class="nv-btn" data-mr="' + E(m.id) + '" data-fox>' + (s === 'em-breve' ? 'Me avise quando abrir' : 'Quero me inscrever') + '</button>';
    folha('<span class="im" style="background-image:url(\'' + E(m.img) + '\');background-position:' + E(m.pos || 'center') + '"></span><h2>' + E(m.nome) + '</h2><p class="q">' + E(x ? 'Vagas esgotadas' : m.quando) + (m.duracao ? ', ' + E(m.duracao) : '') + '</p><p>' + E(m.promessa) + '</p><p><b>Pra quem:</b> ' + E(m.pra.charAt(0).toLowerCase() + m.pra.slice(1)) + '</p>' + bt, 'fo-m', m.nome);
  }
  D.addEventListener('click', function (e) { var b = e.target.closest('[data-ma]'); if (b) verMaratona(b.dataset.ma); });
  /* Maratona (a turma): cada assunto é um título; o texto abre quando a pessoa toca */
  function maratona(p) {
    [].forEach.call(p.querySelectorAll('.mt-box:not([data-nvc])'), function (b) {
      b.dataset.nvc = 1; var h = b.querySelector('h3'); if (!h || b.querySelector('.mt-rk,.mt-post,#mt-link,.mt-adm-top')) return; b.classList.add('ab'); h.setAttribute('role', 'button'); h.tabIndex = 0; h.setAttribute('aria-expanded', 'false'); h.insertAdjacentHTML('beforeend', ic('dir'));
    });
  }
  function abreCx(h) { var b = h.parentNode, on = b.classList.toggle('on'); h.setAttribute('aria-expanded', on); }
  D.addEventListener('click', function (e) { var h = e.target.closest('.mt-box.ab>h3'); if (h) abreCx(h); });
  D.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.mt-box.ab>h3')) { e.preventDefault(); abreCx(e.target); } });

  /* ───────── avisos: uma linha com o que importa, sem repetir a frase ───────── */
  var CURTO = { 'Aula nova liberada': 'Aula nova', 'Sessão de hoje do seu plano': 'Seu plano de hoje', 'O Gediel respondeu sua dúvida': 'Sua dúvida foi respondida' };
  function avisos(p) {
    [].forEach.call(p.querySelectorAll('.i:not([data-nvc])'), function (i) {
      i.dataset.nvc = 1; var t = i.querySelector('.t'), s = i.querySelector('.s'), w = i.querySelector('.w'), a = t ? t.textContent.trim() : '', n = function (x) { return String(x).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(); };
      if (CURTO[a]) t.textContent = CURTO[a]; if (/^Live: /.test(a)) { t.textContent = a.slice(6); if (w) w.remove(); } if (/^AO VIVO agora: /.test(a)) { t.textContent = 'Ao vivo: ' + a.slice(15); if (w) w.remove(); if (s) s.remove(); } if (/plano/.test(a) && w) w.remove();
      if (s && s.isConnected) { if (n(s.textContent) === n(a) || n(a).indexOf(n(s.textContent)) >= 0) s.remove(); else s.textContent = NV.limpa(s.textContent); }
      if (w && w.isConnected) w.textContent = w.textContent.replace(/^“[\s\S]*” · /, '').replace(/^há /, '');
    });
  }

  setTimeout(function () {
    olha('pane-eom', eom); olha('pane-culture', culture); olha('nt-pop', avisos);
    var t = setInterval(function () { if ($('pane-maratonas') && $('pane-mt10')) { clearInterval(t); olha('pane-maratonas', maratonas); olha('pane-mt10', maratona); } }, 400);
  }, 0);
})();
