/* ÁREA NOVA · ajustes (diretrizes de 24/12): planos, marcar aula, mentoria, indique e ganhe e configurações. */
(function () {
  'use strict';
  var W = window, D = document, NV = W.NV, ic = NV.ic, $ = function (i) { return D.getElementById(i); };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var AS = function () { return (W.EBG_ACESSO || {}).estado || {}; };
  function olha(id, fn) { var n = $(id), t = 0; if (!n) return setTimeout(function () { olha(id, fn); }, 600); new MutationObserver(function () { if (!t) t = setTimeout(function () { t = 0; fn(n); }, 20); }).observe(n, { childList: true, subtree: true }); fn(n); }
  function troca(el, a, b) { var w = D.createTreeWalker(el, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) if (a.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(a, b); }

  /* ───────── planos: Inteligente é o recomendado, Gênio é o premium ───────── */
  function planos(p) {
    [].forEach.call(p.querySelectorAll('.pl-card:not([data-pk])'), function (c) {
      var n = ((c.querySelector('.pl-nm') || {}).textContent || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), k = (n.match(/inteligente|genio|mission|gratis|institui?cao|institution/) || [''])[0]; if (/^instit/.test(k)) k = 'instituicao'; c.dataset.pk = k; var r = c.querySelector('.pl-rib');
      if (k === 'inteligente' || k === 'genio') { if (!r) { r = D.createElement('div'); r.className = 'pl-rib'; c.insertBefore(r, c.firstChild); } r.innerHTML = ic(k === 'genio' ? 'planos' : 'estrela') + (k === 'genio' ? 'Premium' : 'Recomendado'); }
      [].forEach.call(c.querySelectorAll('.pl-btn[data-pl] .ic3d'), function (m) { var w = D.createElement('span'); w.className = 'wz'; w.setAttribute('aria-hidden', 'true'); w.innerHTML = '<img src="img/icons/wa-real.svg" alt="" width="22" height="22">'; m.replaceWith(w); });
      var s = c.querySelector('.pl-nm'); if (s) troca(s, /^\s*Plano /, '');
      [].forEach.call(c.querySelectorAll('li'), function (l) { if (/^Pode pedir aula particular/.test(l.textContent)) l.textContent = 'Pedir aula particular'; });
    });
    var a = p.querySelector('.pl-aviso'); if (a && !a.dataset.pk) { a.dataset.pk = 1; a.className = 'pl-foot'; a.textContent = 'O valor da aula particular é combinado à parte, direto com o Gediel.'; }
  }

  /* ───────── marcar aula: sem explicar preço na entrada (o valor aparece no fim) ───────── */
  function agendar(p) {
    var s = p.querySelector('.ag-sub'); if (s && /^Escolha o tipo, o dia e o horário\. Eu recebo/.test(s.textContent)) s.textContent = 'Escolha o tipo, o dia e o horário.';
    [].forEach.call(p.querySelectorAll('.pl-aviso'), function (a) { if (/paga à parte/.test(a.textContent)) a.remove(); });
    [].forEach.call(p.querySelectorAll('.ag-box div'), function (d) { if (!d.children.length && /A aula é paga à parte/.test(d.textContent)) d.textContent = 'Com o Inteligente você já pode pedir seu horário com o Gediel.'; });
    if (!p.querySelector('.gp-pres') && (AS().compras || []).some(function (c) { return /^Prêmio: 2 aulas/.test(c.produto || ''); }) && p.querySelector('.ag-tipos')) p.querySelector('.ag-wrap').insertAdjacentHTML('afterbegin', '<div class="gp-pres">' + ic('presente') + '<b>Você ganhou 2 aulas particulares</b></div>');
  }
  /* ───────── mentoria: textos curtos, botão sempre numa linha ───────── */
  function mentoria(p) {
    troca(p, /\+ Marcar encontro extra \(normal, intensivo…\)/, 'Marcar encontro extra'); troca(p, /Sala aberta sempre que você quiser · Gediel offline/, 'Gediel fora da sala agora'); troca(p, /Sua mentoria está sendo preparada\. Fale com o Gediel.*/, 'Sua mentoria está sendo preparada.');
    [].forEach.call(p.querySelectorAll('.mt-al .mt-btn'), function (b) { if (/Entrar na sala com /.test(b.textContent)) troca(b, /Entrar na sala com .*/, 'Entrar na sala'); });
  }

  /* ───────── indique e ganhe: 1 amigo = e-book de viagem · 2 = Gênio + 2 aulas particulares · 5 = +3 meses.
     Quem confere a venda e libera o prêmio é a função indicacao.js (no servidor); aqui só mostra. ───────── */
  var PR = [[1, 'livro', 'E-book de viagem'], [2, 'planos', 'Plano Gênio', '+ 2 aulas particulares'], [5, 'trofeu', '+3 meses grátis']], IND = null, pediu = 0;
  function indicar(p) {
    var t = p.querySelectorAll('.in-passo'); if (!t.length) return; var n = Math.max([].filter.call(t, function (x) { return x.classList.contains('ok'); }).length, IND ? Math.min(5, IND.n) : 0), v = p.querySelector('.nv-ind'), sig = n + '|' + (IND ? IND.espera : ''); if (v && v.dataset.s === sig) return; if (v) v.remove(); v = D.createElement('div'); v.className = 'nv-ind'; v.dataset.s = sig;
    v.innerHTML = '<div class="nv-indb"><div class="hd"><b>Seus amigos</b><b>' + n + ' de 5</b></div><div class="seg" role="img" aria-label="' + n + ' de 5">' + [1, 2, 3, 4, 5].map(function (i) { return '<i class="' + (i <= n ? 'y' : '') + '"></i>'; }).join('') + '</div></div><div class="nv-prem">' + PR.map(function (x) { var ok = n >= x[0], es = ok && IND && IND.liberado < x[0]; return '<div class="nv-pr' + (ok ? ' ok' : '') + '"><span class="pi">' + ic(x[1]) + '</span><span class="tx"><b>' + x[2] + '</b>' + (x[3] ? '<b class="s">' + x[3] + '</b>' : '') + '<small>' + (es ? 'Libera 7 dias depois da compra' : ok ? 'Você ganhou' : x[0] + (x[0] > 1 ? ' amigos' : ' amigo')) + '</small></span>' + (ok && !es ? ic('okc') : '') + '</div>'; }).join('') + '</div>';
    t[0].parentNode.parentNode.insertBefore(v, t[0].parentNode);
    var c = p.querySelector('.in-como'); if (c && !c.dataset.gp) { c.dataset.gp = 1; c.innerHTML = '<ol><li>Mande o seu link.</li><li>Seu amigo compra por ele.</li><li>O prêmio libera sozinho aqui.</li></ol>'; }
    var z = p.querySelector('[data-in="zap"]'); if (z) troca(z, /Mandar meu convite no WhatsApp/, 'Mandar meu convite'); var s = p.querySelector('.in-cupom span'); if (s) troca(s, / \(a partir da 2ª indicação fechada, vira 10%\)/, '');
  }
  async function confere(email) {
    if (!W._sb || (!email && Date.now() - pediu < 6e4)) return; if (!email) pediu = Date.now();
    try { var s = (await _sb.auth.getSession()).data.session; if (!s) return; var r = await fetch('/.netlify/functions/indicacao', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + s.access_token }, body: JSON.stringify(email ? { email: email } : {}) }); if (!r.ok) return; var j = await r.json(); if (!email && j && j.n != null) { IND = j; var p = $('pane-indicar'); if (p) indicar(p); if (j.novo && W.EBG_ACESSO && EBG_ACESSO.recarregar) EBG_ACESSO.recarregar(); } } catch (e) {}
  }
  /* o professor registrou uma indicação à mão: o servidor completa o que o painel antigo não libera (as 2 aulas) */
  D.addEventListener('click', function (e) { if (e.target.closest('[data-in="add"]')) { var m = (($('in-ind') || {}).value || '').trim().toLowerCase(); if (m) setTimeout(function () { confere(m); }, 4000); } });

  /* ───────── configurações ───────── */
  async function dados() { try { var u = (await _sb.auth.getSession()).data.session.user; return u; } catch (e) { return null; } }
  function linha(k, i, t, c) { return '<button type="button" class="cf-l ' + (c || '') + '" data-cf="' + k + '">' + ic(i) + '<b>' + t + '</b>' + ic('dir') + '</button>'; }
  function seg(k, i, t, l, at) { return '<div class="cf-l cf-s">' + ic(i) + '<b>' + t + '</b><div class="cf-sg" role="group" aria-label="' + t + '">' + l.map(function (x) { return '<button type="button" data-cfs="' + k + ':' + x[0] + '" aria-pressed="' + (x[0] === at) + '"' + (x[2] ? ' title="' + x[2] + '"' : '') + '>' + x[1] + '</button>'; }).join('') + '</div></div>'; }
  function tema() { try { return localStorage.getItem('mi_tema') || 'auto'; } catch (e) { return 'auto'; } }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cfs]'); if (!b) return; var x = b.dataset.cfs.split(':'), v = x[1];
    if (x[0] === 'lg') { if (EBG_LANG.get() !== v) { NV.fechaFolha(); EBG_LANG.set(v, true); } return; }
    if (x[0] === 'sa') { NVAB.som(v); if (v === '1') NVAB.sopro(); [].forEach.call(b.parentNode.children, function (n) { n.setAttribute('aria-pressed', n === b); }); return; }
    if (tema() === v) return; var o = ['auto', 'claro', 'escuro']; try { localStorage.setItem('mi_tema', o[(o.indexOf(v) + 2) % 3]); } catch (z) { return; } W.toggleTheme();
    [].forEach.call(b.parentNode.children, function (n) { n.setAttribute('aria-pressed', n === b); });
  });
  async function config() {
    var u = await dados(), m = (u && u.user_metadata) || {}, im = D.querySelector('#sidebar-ava img,#mi-meuperfil .pa img'), n = m.full_name || m.name || (W.profile || {}).name || '';
    NV.folha('<div class="cf-t"><button type="button" class="gp-ft" data-cf="foto" aria-label="Trocar foto">' + NV.mf('<span class="gp-av g"' + (im ? ' style="background-image:url(\'' + E(im.src) + '\')"' : '') + '>' + (im ? '' : E((n[0] || 'A').toUpperCase())) + '</span>', NV.meuPlano()) + '<i class="pf-ed">' + ic('camera') + '</i></button><h2>' + E(n) + '</h2><p>' + E(u ? u.email : '') + '</p></div><div class="cf-g">' + linha('dados', 'pessoa', 'Meus dados') + linha('tour', 'bussola', 'Tutorial') + ($('btn-gerenciar') ? linha('ger', 'ferramenta', 'Acessos e materiais') : '') + '</div><div class="cf-g">' + seg('tm', 'lua', 'Tema', [['claro', 'Claro'], ['escuro', 'Escuro'], ['auto', 'Auto', 'Escuro das 20h às 6h']], tema()) + '<div class="cf-l cf-s">' + ic('letras') + '<b>Tamanho</b>' + NVT.escolha() + '</div>' + seg('sa', 'som', 'Som de abertura', [['1', 'Ligado'], ['0', 'Desligado']], NVAB.som()) + (W.EBG_LANG && !D.body.classList.contains('nv-gratis') ? seg('lg', 'idioma', 'Idioma', [['pt', 'Português'], ['en', 'English']], EBG_LANG.get() === 'en' ? 'en' : 'pt') : '') + '</div>' + ($('mi-ed-btn') && W.EBG_MODOS ? '<div class="cf-g">' + linha('editar', 'lapis', D.body.classList.contains('mi-edit') ? 'Concluir a edição' : 'Editar a tela') + linha('modo', 'escudo', 'Trocar de modo') + '</div>' : '') + '<div class="cf-g">' + linha('troca', 'trocar', 'Trocar de conta') + linha('sair', 'sair', 'Sair', 'v') + '</div>', 'fo-cf', 'Configurações');
  }
  async function editar() {
    var u = await dados(), m = (u && u.user_metadata) || {}; if (!u) return; var c = function (id, r, v, x) { return '<label class="cf-c"><span>' + r + '</span><input id="' + id + '" value="' + E(v || '') + '" ' + x + '></label>'; };
    NV.folha('<h2>Meus dados</h2><form id="cf-f">' + c('cf-n', 'Nome completo', m.full_name || m.name, 'maxlength="80" autocomplete="name" required') + c('cf-a', 'Apelido', m.apelido === '-' ? '' : m.apelido, 'maxlength="18" autocomplete="nickname"') + c('cf-w', 'WhatsApp', m.whatsapp, 'maxlength="25" inputmode="tel" autocomplete="tel" placeholder="(11) 99999-9999"') + c('cf-e', 'E-mail', u.email, 'readonly') + '<button type="submit" class="nv-btn">Salvar</button></form>', 'fo-cf', 'Meus dados');
  }
  D.addEventListener('submit', async function (e) {
    if (e.target.id !== 'cf-f') return; e.preventDefault(); var v = function (i) { return $(i).value.replace(/\s+/g, ' ').trim(); }, n = v('cf-n'), b = e.target.querySelector('.nv-btn'); if (n.length < 2) return; b.disabled = true;
    var r = await _sb.auth.updateUser({ data: { full_name: n, name: n, apelido: v('cf-a') || '-', whatsapp: v('cf-w') } }); if (r.error) { b.disabled = false; return toast('Não consegui salvar. Tenta de novo.', '#ef4444'); }
    try { await _sb.from('mi_perfis').update({ nome: n }).eq('user_id', r.data.user.id); } catch (x) {} if (W.profile) profile.name = n; var s = $('sidebar-name'); if (s) s.textContent = n; if (NV.apelido) NV.apelido(v('cf-a')); toast('Dados salvos', '#10b981'); config();
  });
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cf]'); if (!b) return; var k = b.dataset.cf;
    if (k === 'dados') return editar(); if (k === 'sair' || k === 'troca') { if (!b.dataset.ok) { b.dataset.ok = 1; b.querySelector('b').textContent = k === 'sair' ? 'Toque de novo pra sair' : 'Toque de novo pra trocar'; return; } NV.fechaFolha(); return confirmLogout(); }
    NV.fechaFolha(); if (k === 'foto') return pickPhoto(); if (k === 'editar') return MI_EDIT.ligar(!D.body.classList.contains('mi-edit')); if (k === 'modo') return EBG_MODOS.abrir(); if (k === 'ger') return $('btn-gerenciar').click(); if (k === 'tour') { goTo('home'); setTimeout(function () { miTour('todos'); }, 500); }
  });
  function ligaCfg() { W.openSettings = config; }

  setTimeout(function () {
    ligaCfg(); olha('pane-planos', planos); olha('pane-agendar', agendar); olha('pane-mentoria', mentoria); olha('pane-indicar', indicar);
    var g = W.goTo; W.goTo = function (p) { var r = g.apply(this, arguments); if (p === 'indicar') confere(); return r; };
  }, 0);
})();
