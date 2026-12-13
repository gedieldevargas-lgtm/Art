/* Jornada do Devocional: quem se cadastra pelo link do grupo (devocional.html) tem origem "devocional" e só quer entrar na live.
   · 1º acesso: tutorial curto em letras grandes até o botão da live, tour do que é grátis x planos e a pergunta final (grátis ou planos)
   · acessos seguintes (enquanto não tiver plano): cai direto nas Lives
   · botão "Entrar na live" do Devocional abre o vídeo AQUI dentro (20 min antes até o fim), com botão de voltar
   · admin cola o link da live da semana na página Lives (cfg.linkDevocional)
   Testar (admin): membros.html?devocional=1  ·  Reabrir: EBG_DV.abrir() */
(function () {
  'use strict';
  var AS = function () { return (window.EBG_ACESSO || {}).estado || {}; };
  var $ = function (i) { return document.getElementById(i); };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var LS = { g: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, s: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var U = null, forca = new URLSearchParams(location.search).get('devocional');
  var ANTES = 20 * 60000;   // o botão abre 20 min antes

  function eh(user) { return !!user && String((user.user_metadata || {}).origem || '').toLowerCase() === 'devocional'; }
  function pago() { var S = AS(); return !!(S.admin || window._isAdmin || S.programa || S.tudo || (S.compras && S.compras.length)); }
  function livre(user) { var u = user || U; return !!u && eh(u) && !pago(); }
  function dvLive() { return (window.LIVES || []).filter(function (x) { return x.id === 'devocional'; })[0] || null; }
  function proxima() { var lv = dvLive(); return lv && window.nextOccurrence ? nextOccurrence(lv) : null; }
  /* link da live: só vale o que o admin colou PRA ESTA semana (salvo até 3 dias antes do início). Nunca cai no link fixo antigo. */
  function inicioSemana() { var lv = dvLive(), nx = proxima(); if (!lv || !nx) return null; return new Date(nx.getTime() - 3 * 864e5); }
  function link() {
    var cfg = AS().cfg || {}, c = String(cfg.linkDevocional || '').trim(); if (!c) return '';
    var em = cfg.linkDevocionalEm ? new Date(cfg.linkDevocionalEm) : null, ini = inicioSemana();
    if (ini && (!em || isNaN(em) || em < ini)) return '';   // link de uma semana passada: espera o novo
    return c;
  }
  /* busca o link de novo no banco (quem já estava com o app aberto pega o link que o admin acabou de colar) */
  var ultBusca = 0;
  async function atualizarLink(forcar) {
    if (!window._sb || (!forcar && Date.now() - ultBusca < 20000)) return; ultBusca = Date.now();
    try {
      var r = await window._sb.from('acesso').select('dados').eq('id', 'cfg').maybeSingle(); if (r.error || !r.data) return;
      var d = r.data.dados || {}, S = AS(); if (!S.cfg) return;
      var antes = link(); S.cfg.linkDevocional = d.linkDevocional || ''; S.cfg.linkDevocionalEm = d.linkDevocionalEm || '';
      if (link() !== antes) { if (window.renderLives) renderLives(); if (window.EBG_EOM) EBG_EOM.refresh(); }
    } catch (e) {}
  }
  function pertoDaLive() { var lv = dvLive(), nx = proxima(); if (!lv || !nx) return false; var en = new Date(nx); en.setHours(lv.endH, lv.endM, 0, 0); return Date.now() >= nx.getTime() - 60 * 60000 && Date.now() <= en.getTime(); }
  setInterval(function () { if (pertoDaLive() && !document.hidden) atualizarLink(); }, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && pertoDaLive()) atualizarLink(true); });
  function yid(u) { var m = String(u || '').match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/); return m ? m[1] : ''; }
  function hh(d) { return String(d.getHours()).padStart(2, '0') + 'h' + (d.getMinutes() ? String(d.getMinutes()).padStart(2, '0') : ''); }
  function primeiroNome() { var m = (U && U.user_metadata) || {}, n = String(m.full_name || m.name || '').trim().split(/\s+/)[0] || ''; return n ? n.charAt(0).toUpperCase() + n.slice(1) : ''; }
  function ir(p) { try { if (window.go2) go2(p); else if (window.goTo) goTo(p); } catch (e) {} }

  var css = document.createElement('style');
  css.textContent =
    '#mi-dv,#mi-dvp{position:fixed;inset:0;display:none;color:#17261f}#mi-dv.on,#mi-dvp.on{display:flex}' +
    '#mi-dv{z-index:9600;align-items:center;justify-content:center;overflow:auto;padding:max(18px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));background:radial-gradient(ellipse at 80% -10%,rgba(212,178,92,.28),transparent 55%),linear-gradient(180deg,#14382c,#0a1c14)}' +
    '#mi-dv .dv-b{width:100%;max-width:520px;margin:auto}' +
    '#mi-dv .dv-c{background:#fbf5e4;border-radius:26px;padding:26px 22px 22px;box-shadow:0 24px 60px rgba(0,0,0,.45);text-align:center}' +
    '#mi-dv .dv-i img{width:96px;height:96px;object-fit:contain;margin-bottom:6px}#mi-dv .dv-i .em{font-size:64px;line-height:1.1;margin-bottom:6px}' +
    '#mi-dv .dv-t{font-size:clamp(25px,7vw,31px);font-weight:800;line-height:1.2;margin:4px 0 12px;text-wrap:balance}' +
    '#mi-dv .dv-x{font-size:19px;line-height:1.55;color:#33433b;text-align:left}#mi-dv .dv-x b{color:#14261c}#mi-dv .dv-x.c{text-align:center}' +
    '#mi-dv .dv-l{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:9px}#mi-dv .dv-l li{display:flex;gap:12px;align-items:center;background:#fff;border:2px solid #e9dfbf;border-radius:14px;padding:12px 14px;font-size:18px;line-height:1.35;text-align:left}#mi-dv .dv-l li i{font-style:normal;font-size:26px;flex:none}#mi-dv .dv-l.lk li{background:#f3efe0;border-style:dashed;color:#4d5a53}' +
    '#mi-dv .dv-d{display:flex;gap:8px;justify-content:center;margin:18px 0 14px}#mi-dv .dv-d i{width:10px;height:10px;border-radius:50%;background:#d7cda9}#mi-dv .dv-d i.on{background:#1b4d3e;width:26px;border-radius:99px}' +
    '#mi-dv .dv-a{display:grid;gap:10px}' +
    '#mi-dv button,#mi-dvp button,#mi-dvc button{font-family:inherit;cursor:pointer}' +
    '.dv-p{height:68px;border:0;border-radius:18px;background:linear-gradient(135deg,#f3e2a8,#d4b25c);color:#14261c;font-size:21px;font-weight:800;box-shadow:0 8px 20px rgba(212,178,92,.45);width:100%;padding:0 14px}' +
    '.dv-s{height:60px;border:2.5px solid #1b4d3e;border-radius:18px;background:transparent;color:#1b4d3e;font-size:19px;font-weight:800;width:100%;padding:0 14px}' +
    '.dv-g{height:58px;border:0;border-radius:18px;background:#1b4d3e;color:#fff;font-size:19px;font-weight:800;width:100%;text-decoration:none;display:flex;align-items:center;justify-content:center;padding:0 14px}' +
    '.dv-k{border:0;background:none;color:#1b4d3e;font-size:18px;font-weight:800;padding:12px 8px;min-height:48px;text-decoration:underline;margin-top:2px}' +
    '#mi-dv .dv-em{background:#fff3c9;border:2px solid #d4b25c;border-radius:14px;padding:12px 14px;font-size:18px;margin-top:12px;text-align:center;word-break:break-all}' +
    /* coach: anel em volta do card real + folha embaixo */
    '#mi-dvc{position:fixed;inset:0;z-index:9550;display:none;pointer-events:none}#mi-dvc.on{display:block}' +
    '#mi-dvc .sp{position:fixed;border-radius:20px;box-shadow:0 0 0 9999px rgba(6,14,10,.78),0 0 0 4px #f3e2a8;transition:all .3s;pointer-events:none}' +
    '#mi-dvc .sh{position:fixed;left:0;right:0;bottom:0;pointer-events:auto;background:#fbf5e4;color:#17261f;border-radius:26px 26px 0 0;padding:20px max(18px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(18px,env(safe-area-inset-left));box-shadow:0 -14px 40px rgba(0,0,0,.45)}' +
    '#mi-dvc .sh .in{max-width:520px;margin:0 auto}#mi-dvc .sh h3{font-size:22px;line-height:1.2;margin:0 0 6px;font-weight:800}#mi-dvc .sh p{font-size:17px;line-height:1.45;margin:0 0 12px;color:#33433b}#mi-dvc .sh .dv-p{height:60px;font-size:20px}#mi-dvc .sh .dv-k{min-height:44px;padding:6px}#mi-dvc .sh p b{color:#14261c}' +
    '#mi-dvc .sh .dv-a{display:grid;gap:8px}#mi-dvc .sh.top{top:0;bottom:auto;border-radius:0 0 26px 26px;padding-top:max(18px,env(safe-area-inset-top));box-shadow:0 14px 40px rgba(0,0,0,.45)}' +
    /* player */
    '#mi-dvp{z-index:9650;flex-direction:column;background:#0a1c14;padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(14px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left))}' +
    '#mi-dvp .bar{display:flex;align-items:center;gap:12px;margin-bottom:10px}#mi-dvp .bar b{color:#f3e2a8;font-size:18px;line-height:1.2}' +
    '#mi-dvp .vt{height:56px;border:0;border-radius:16px;background:#fbf5e4;color:#14261c;font-size:19px;font-weight:800;padding:0 20px;flex:none}' +
    '#mi-dvp .vd{width:100%;max-width:980px;margin:0 auto;aspect-ratio:16/9;background:#000;border-radius:16px;overflow:hidden}#mi-dvp iframe{width:100%;height:100%;border:0;display:block}' +
    '#mi-dvp .ft{max-width:980px;margin:14px auto 0;text-align:center;color:#fbf5e4;font-size:17px;line-height:1.5}#mi-dvp .ft a{color:#f3e2a8;font-weight:800}' +
    '.dv-bw{display:flex;flex-direction:column;gap:6px;align-items:flex-start}.dv-aqui{border:0;background:none;color:var(--fg2);font:inherit;font-size:13px;font-weight:700;text-decoration:underline;cursor:pointer;padding:2px 4px}.dv-dica{font-size:12.5px;font-weight:700;color:#0f8a5f}' +
    /* aviso na página Lives */
    '#dv-help{margin:0 0 14px;background:linear-gradient(135deg,#1b4d3e,#0e271d);border:1px solid rgba(243,226,168,.35);border-radius:18px;padding:16px;color:#fbf5e4;display:flex;gap:14px;align-items:center;flex-wrap:wrap}#dv-help b{font-size:17px;display:block;color:#f3e2a8}#dv-help span{font-size:14.5px;line-height:1.4;opacity:.92}#dv-help .tx{flex:1;min-width:200px}#dv-help button{height:50px;border:0;border-radius:14px;background:linear-gradient(135deg,#f3e2a8,#d4b25c);color:#14261c;font:inherit;font-size:16px;font-weight:800;padding:0 18px;cursor:pointer}' +
    '#dv-adm{margin:0 0 14px;background:var(--surface);border:1px dashed var(--border);border-radius:16px;padding:14px}#dv-adm b{font-size:14px}#dv-adm small{display:block;color:var(--fg3);margin:2px 0 8px;font-size:12px}#dv-adm .r{display:flex;gap:8px;flex-wrap:wrap}#dv-adm input{flex:1;min-width:200px;background:var(--surface2);border:1px solid var(--border);color:var(--fg);border-radius:10px;padding:10px 12px;font:inherit;font-size:14px}#dv-adm button{border:0;border-radius:10px;background:var(--accent);color:#fff;font:inherit;font-weight:800;padding:10px 16px;cursor:pointer}';
  document.head.appendChild(css);

  var ov = document.createElement('div'); ov.id = 'mi-dv'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Como entrar na live'); document.body.appendChild(ov);
  var co = document.createElement('div'); co.id = 'mi-dvc'; document.body.appendChild(co);
  var pl = document.createElement('div'); pl.id = 'mi-dvp'; pl.setAttribute('role', 'dialog'); pl.setAttribute('aria-label', 'Devocional ao vivo'); document.body.appendChild(pl);

  function L(items, lock) { return '<ul class="dv-l' + (lock ? ' lk' : '') + '">' + items.map(function (x) { return '<li><i>' + x[0] + '</i><span>' + x[1] + '</span></li>'; }).join('') + '</ul>'; }
  function agendaLink() {
    var lv = dvLive(), nx = proxima(); if (!lv || !nx) return '';
    var f = function (d) { return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'; }, en = new Date(nx); en.setHours(lv.endH, lv.endM, 0, 0);
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Devocional em Inglês · Gediel') + '&dates=' + f(nx) + '/' + f(en) + '&recur=' + encodeURIComponent('RRULE:FREQ=WEEKLY;BYDAY=SA') +
      '&details=' + encodeURIComponent('Entre pela plataforma, no menu Lives. O botão abre 20 minutos antes.');
  }

  /* ───────── passos do tutorial (tela cheia) ───────── */
  function passos() {
    var nome = primeiroNome(), mail = U && U.email || '';
    return [
      { ic: '🙏', t: 'Bem-vindo(a)' + (nome ? ', ' + E(nome) : '') + '!', x: 'Seu acesso grátis está pronto.<br><br>Em <b>poucos passos</b> eu mostro onde fica o botão pra entrar na live do <b>Devocional</b>.', b: 'Vamos lá' },
      { img: 'lives.webp', t: 'Procure este ícone', x: 'No <b>menu de baixo</b> da tela, procure o ícone da <b>TV</b>, chamado <b>Lives</b>.<br><br>É ali que fica a live de todo <b>sábado</b>, às <b>9h</b>.', b: 'Me mostre onde', acao: 'icone' },
      { ic: '📲', t: 'Deixe como app no celular', x: 'Ponha um <b>ícone na tela do celular</b>, como um aplicativo. Fica a um toque, sem digitar o endereço.<br><br>Pra entrar de novo, use este e-mail e a senha que você criou:<div class="dv-em">' + E(mail) + '</div>', b: 'Me ensine como', acao: 'instalar', alt: ['Agora não', 'prox'] },
      { ic: '🧭', t: 'Quer conhecer o resto?', x: 'A plataforma tem mais coisas. Vou mostrar <b>em 30 segundos</b> o que já é seu e o que existe nos planos.', b: 'Mostrar rapidinho', alt: ['Já entendi, quero ir pra live', 'fim'] },
      { ic: '🎁', t: 'O que já é seu, de graça', x: L([['✝️', '<b>Devocional</b> ao vivo, todo sábado'], ['🎬', '<b>Culture English</b> ao vivo (começa em janeiro)'], ['🎮', '<b>Jogos</b> pra praticar inglês'], ['💬', '<b>Mural</b> do English on Mission'], ['📚', '<b>Materiais gratuitos</b>'], ['🧭', '<b>Teste de nível:</b> descubra seu nível de inglês']]), b: 'Próximo' },
      { ic: '🔒', t: 'O que existe nos planos', x: 'Aparece com cadeado no menu. Você só olha, sem compromisso:' + L([['🎓', '<b>Aulas</b> e checklist de estudo diário'], ['💬', '<b>Lives de conversação</b> (A1/A2 e B1/B2)'], ['🙏', '<b>Devocionais gravados</b> e pregações'], ['📘', '<b>E-books</b> e mini cursos']], true), b: 'Próximo' },
      { ic: '🌟', t: 'Você gostaria de continuar no plano gratuito ou conhecer nossos planos?', x: 'Pode ficar no <b>grátis pra sempre</b>: a live, os jogos e os materiais continuam seus.<br>Nada é cobrado se você não escolher um plano e confirmar a compra.', fim: true }
    ];
  }
  var passo = 0, lista = [];
  function mostrar(i) {
    passo = i; lista = lista.length ? lista : passos(); var s = lista[i], ult = !!s.fim;
    ov.classList.add('on'); co.classList.remove('on');
    var ico = s.img ? '<img src="img/icons/' + s.img + '" alt="">' : '<div class="em">' + s.ic + '</div>';
    ov.innerHTML = '<div class="dv-b"><div class="dv-c"><div class="dv-i">' + ico + '</div><h2 class="dv-t">' + s.t + '</h2><div class="dv-x' + (/<ul/.test(s.x) ? '' : ' c') + '">' + s.x + '</div>' +
      '<div class="dv-d">' + lista.map(function (_, k) { return '<i class="' + (k === i ? 'on' : '') + '"></i>'; }).join('') + '</div><div class="dv-a">' +
      (s.agenda && agendaLink() ? '<a class="dv-g" target="_blank" rel="noopener" href="' + E(agendaLink()) + '">📅 Pôr na agenda</a>' : '') +
      (ult ? '<button class="dv-p" data-dv="gratis">Continuar no grátis</button><button class="dv-s" data-dv="planos">Conhecer os planos</button>' : '<button class="dv-p" data-dv="' + (s.acao || 'prox') + '">' + s.b + '</button>') +
      (s.alt ? '<button class="dv-s" data-dv="' + s.alt[1] + '">' + s.alt[0] + '</button>' : '') +
      (i > 0 ? '<button class="dv-k" data-dv="volta">← Voltar</button>' : '') + '</div></div></div>';
    ov.scrollTop = 0;
  }
  ov.addEventListener('click', function (e) {
    var b = e.target.closest('[data-dv]'); if (!b) return; var a = b.dataset.dv;
    if (a === 'prox') mostrar(Math.min(passo + 1, lista.length - 1));
    else if (a === 'volta') mostrar(Math.max(passo - 1, 0));
    else if (a === 'icone') icone();
    else if (a === 'coach') coach();
    else if (a === 'instalar') { if (window.EBG_INSTALAR) EBG_INSTALAR.abrir(function (r) { if (r === 'ok') mostrar(Math.min(passo + 1, lista.length - 1)); }); else mostrar(Math.min(passo + 1, lista.length - 1)); }
    else if (a === 'fim') terminar('gratis', true);
    else if (a === 'gratis') terminar('gratis');
    else if (a === 'planos') terminar('planos');
  });

  /* ───────── passo 2: aponta o card real na página Lives ───────── */
  var coachT = null;

  /* ───────── passo 1b: mostra o ícone Lives no menu, antes de abrir a página ───────── */
  function icone() {
    ov.classList.remove('on'); ir('home');
    var n = 0;
    (function achar() {
      var el = document.querySelector('.bottom-nav [data-bn="lives"], [data-bn="lives"]');
      var ok = el && el.getBoundingClientRect().width > 0;
      if (!ok) el = [].filter.call(document.querySelectorAll('.nav-pill'), function (x) { return (x.getAttribute('onclick') || '').indexOf("'lives'") >= 0 && x.getBoundingClientRect().width > 0; })[0];
      if (!el && n++ < 25) { setTimeout(achar, 200); return; }
      iconeMostrar(el);
    })();
  }
  function iconeMostrar(el) {
    co.innerHTML = '<div class="sp" id="dvc-sp" style="display:none"></div><div class="sh top"><div class="in"><h3>Este é o ícone 👇</h3>' +
      '<p>Lá embaixo, no <b>menu</b>: a <b>TV</b> chamada <b>Lives</b>. Toque nela sempre que quiser entrar na live.</p>' +
      '<div class="dv-a"><button class="dv-p" data-c="lives">Abrir as Lives</button><button class="dv-k" data-c="volta">← Voltar</button></div></div></div>';
    co.classList.add('on');
    function pos() {
      var sp = $('dvc-sp'); if (!sp) return; if (!el || !document.body.contains(el)) { sp.style.display = 'none'; return; }
      var r = el.getBoundingClientRect(), pad = 8; sp.style.display = 'block';
      sp.style.left = (r.left - pad) + 'px'; sp.style.top = (r.top - pad) + 'px'; sp.style.width = (r.width + pad * 2) + 'px'; sp.style.height = (r.height + pad * 2) + 'px';
    }
    pos(); setTimeout(pos, 150); clearInterval(coachT); coachT = setInterval(pos, 400);
  }
  function coach() {
    ov.classList.remove('on'); ir('lives');
    var n = 0;
    (function achar() {
      var card = document.querySelector('#live-cards-container .live-card[data-lid="devocional"]');
      if (!card && n++ < 25) { setTimeout(achar, 200); return; }
      coachMostrar(card);
    })();
  }
  function rolar(card) {
    try {
      card.scrollIntoView({ block: 'start', behavior: 'auto' });
      var alvo = 96, d = card.getBoundingClientRect().top - alvo; if (!d) return;
      var p = card.parentElement; while (p && p !== document.body) { var cs = getComputedStyle(p); if (/(auto|scroll)/.test(cs.overflowY) && p.scrollHeight > p.clientHeight) { p.scrollTop += d; return; } p = p.parentElement; }
      window.scrollBy(0, d);
    } catch (e) {}
  }
  function coachMostrar(card) {
    var nx = proxima(), hora = nx ? hh(new Date(nx.getTime() - ANTES)) : '8h40';
    co.innerHTML = '<div class="sp" id="dvc-sp" style="display:none"></div><div class="sh"><div class="in"><h3>É aqui que você entra 👆</h3>' +
      '<p>No <b>sábado</b>, a partir das <b>' + E(hora) + '</b>, aparece neste card o botão verde <b>“Entrar na live”</b>. Ele abre o <b>YouTube</b>: lá você <b>comenta no chat</b>, curte e se inscreve.</p>' +
      '<div class="dv-a"><button class="dv-p" data-c="ok">Entendi</button><button class="dv-k" data-c="volta">← Voltar</button></div></div></div>';
    co.classList.add('on');
    function pos() {
      var sp = $('dvc-sp'); if (!sp) return; if (!card || !document.body.contains(card)) { sp.style.display = 'none'; return; }
      var r = card.getBoundingClientRect(), pad = 6; sp.style.display = 'block';
      sp.style.left = (r.left - pad) + 'px'; sp.style.top = (r.top - pad) + 'px'; sp.style.width = (r.width + pad * 2) + 'px'; sp.style.height = (r.height + pad * 2) + 'px';
    }
    if (card) { rolar(card); [200, 600, 1200].forEach(function (ms) { setTimeout(function () { if (!card.isConnected || !co.classList.contains('on')) return; if (Math.abs(card.getBoundingClientRect().top - 96) > 10) rolar(card); pos(); }, ms); }); }
    pos(); setTimeout(pos, 120); clearInterval(coachT); coachT = setInterval(pos, 400);
  }
  co.addEventListener('click', function (e) {
    var b = e.target.closest('[data-c]'); if (!b) return; clearInterval(coachT);
    co.classList.remove('on'); co.innerHTML = '';
    if (b.dataset.c === 'lives') coach();
    else if (b.dataset.c === 'volta') { ir('home'); mostrar(passo); } else mostrar(Math.min(passo + 1, lista.length - 1));
  });

  /* ───────── fim: guarda a escolha e leva pra onde a pessoa quis ───────── */
  function gravar(escolha) {
    var v = 'ok:' + escolha; LS.s('mi_dv_' + (U && U.id || ''), v);
    try { window._sb.auth.updateUser({ data: { dv: v, dv_em: new Date().toISOString().slice(0, 10) } }); } catch (e) {}
  }
  function terminar(escolha, pulou) {
    clearInterval(coachT); ov.classList.remove('on'); ov.innerHTML = ''; co.classList.remove('on'); lista = [];
    if (!forca) gravar(pulou ? 'pulou' : escolha);
    if (escolha === 'planos') {
      var topo = function () { try { ir('planos'); window.scrollTo(0, 0); var m = document.querySelector('.main'); if (m) m.scrollTop = 0; var pn = document.getElementById('pane-planos'); if (pn) { pn.scrollTop = 0; if (pn.scrollIntoView) pn.scrollIntoView({ block: 'start' }); } document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch (e) {} };
      topo(); [150, 500, 1100].forEach(function (ms) { setTimeout(function () { if (window.currentPage === 'planos') topo(); }, ms); });
      return;
    }
    ir('lives');
    if (window.toast) setTimeout(function () { toast('✅ Pronto! Te esperamos no sábado às 9h 🙏', '#10b981'); }, 400);
  }

  /* ───────── entrada: chamada pelo membros-app (entrar) ───────── */
  async function iniciar(user, normal) {
    U = user; ov.classList.add('on');
    ov.innerHTML = '<div class="dv-b"><div class="dv-c"><div class="dv-i"><div class="em">🙏</div></div><h2 class="dv-t">Preparando o seu acesso…</h2></div></div>';
    var t = 0; while (!AS().pronto && t++ < 25) await new Promise(function (r) { setTimeout(r, 200); });
    if (pago()) { ov.classList.remove('on'); ov.innerHTML = ''; return normal && normal(); }   // já comprou algum plano: fluxo normal
    var meta = user.user_metadata || {}, visto = meta.dv || LS.g('mi_dv_' + user.id);
    if (visto && !forca) { ov.classList.remove('on'); ov.innerHTML = ''; ir('lives'); return; }
    lista = []; mostrar(0);
  }
  function abrir() { lista = []; mostrar(0); }
  function entrarForcado(user) { U = user; abrir(); }

  /* ───────── botão do card Devocional + player dentro da plataforma ───────── */
  function botao(lv, nx, agora) {
    var pronto = agora || (nx - Date.now() <= ANTES && nx > Date.now() - 1), u = link();
    if (!pronto) return '<button type="button" class="live-btn live-btn-off" disabled>O botão abre às ' + hh(new Date(nx.getTime() - ANTES)) + '</button>';
    return '<span class="dv-bw">' + (u ? '<a class="live-btn live-btn-on" href="' + E(u) + '" target="_blank" rel="noopener">▶ Entrar na live</a>' : '<button type="button" class="live-btn live-btn-off" disabled>O link ainda não foi liberado</button>') +
      (u && yid(u) ? '<button type="button" class="dv-aqui" onclick="EBG_DV.assistir()">Assistir aqui dentro</button>' : '') + '<span class="dv-dica">💬 Comente no chat durante a live!</span></span>';
  }
  function assistir() {
    var u = link(), id = yid(u);
    if (!id) { if (u) window.open(u, '_blank', 'noopener'); else if (window.toast) toast('O link da live ainda não foi liberado. Tente de novo daqui a pouco.', '#f59e0b'); return; }
    pl.innerHTML = '<div class="bar"><button type="button" class="vt" data-p="x">← Voltar</button><b>Devocional em Inglês · ao vivo</b></div>' +
      '<div class="vd"><iframe referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>' +
      '<div class="ft">Se o som estiver desligado, toque no vídeo.<br>O vídeo não apareceu? <a target="_blank" rel="noopener" href="' + E(u) + '">Toque aqui pra abrir no YouTube</a></div>';
    pl.classList.add('on');
  }
  function fechaPlayer() { pl.classList.remove('on'); pl.innerHTML = ''; }
  pl.addEventListener('click', function (e) { if (e.target.closest('[data-p="x"]')) fechaPlayer(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechaPlayer(); });

  /* ───────── página Lives: ajuda pro iniciante + campo do link (admin) ───────── */
  function pintar(c) {
    var host = c && c.parentNode; if (!host) return; if (pertoDaLive()) atualizarLink();
    var sig = [livre() ? 1 : 0, (AS().admin || window._isAdmin) ? 1 : 0, link()].join('|'), old = $('dv-box');
    if (old && old.dataset.sig === sig) return; if (old) old.remove();
    var h = '';
    if (livre()) h += '<div id="dv-help"><div class="tx"><b>Primeira vez aqui?</b><span>Veja como entrar na live do Devocional, passo a passo.</span></div><button type="button" data-dv-ajuda="1">Ver como entrar</button>' + (window.EBG_INSTALAR && !EBG_INSTALAR.jaApp() ? '<button type="button" data-dv-inst="1" style="background:#fbf5e4">📲 Pôr o app no celular</button>' : '') + '</div>';
    if (AS().admin || window._isAdmin) h += '<div id="dv-adm"><b>🔗 Link da live do Devocional (só você vê)</b><small>Cole o link da transmissão desta semana. Quem já está com o app aberto recebe o link novo sozinho, em até 30 segundos.</small><div class="r"><input id="dv-adm-in" type="url" placeholder="https://youtube.com/live/..." value="' + E(link()) + '"><button type="button" data-dv-salvar="1">Salvar</button></div></div>';
    if (!h) return;
    var d = document.createElement('div'); d.id = 'dv-box'; d.dataset.sig = sig; d.innerHTML = h; host.insertBefore(d, c);
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-dv-ajuda]')) { lista = []; mostrar(0); return; }
    if (e.target.closest('[data-dv-inst]')) { if (window.EBG_INSTALAR) EBG_INSTALAR.abrir(); return; }
    if (e.target.closest('[data-dv-salvar]')) salvarLink();
  });
  async function salvarLink() {
    var v = ($('dv-adm-in').value || '').trim();
    if (v && !/youtube\.com|youtu\.be/i.test(v)) { if (window.toast) toast('Cole um link do YouTube', '#ef4444'); return; }
    try {
      var cur = await window._sb.from('acesso').select('dados').eq('id', 'cfg').maybeSingle();
      var em = v ? new Date().toISOString() : '', dados = Object.assign({}, (cur.data && cur.data.dados) || {}, { linkDevocional: v, linkDevocionalEm: em });
      var r = await window._sb.from('acesso').upsert({ id: 'cfg', dados: dados });
      if (r.error) { if (window.toast) toast('Não salvou: ' + r.error.message, '#ef4444'); return; }
      var S = AS(); if (S.cfg) { S.cfg.linkDevocional = v; S.cfg.linkDevocionalEm = em; }
      if (window.toast) toast('✅ Link da live salvo', '#10b981');
      if (window.renderLives) renderLives(); if (window.EBG_EOM) EBG_EOM.refresh();
    } catch (x) { if (window.toast) toast('Não salvou. Tente de novo.', '#ef4444'); }
  }

  /* ───────── menu de baixo: quem está no modo devocional vê o atalho Lives no lugar de Módulos ───────── */
  var guarda = null;
  setInterval(function () {
    var bn = $('mi-bnav'); if (!bn) return;
    var b = bn.querySelector('[data-bn="modulos"],[data-bn="lives"][data-dv]');
    if (!b) return;
    if (livre() && b.dataset.bn === 'modulos') { guarda = b.innerHTML; b.dataset.bn = 'lives'; b.dataset.dv = '1'; b.setAttribute('aria-label', 'Lives'); b.setAttribute('title', 'Lives'); b.innerHTML = '<span><img class="ic3d" src="img/icons/lives.webp" alt="" draggable="false"></span>'; }
    else if (!livre() && b.dataset.dv && guarda) { b.dataset.bn = 'modulos'; delete b.dataset.dv; b.setAttribute('aria-label', 'Módulos'); b.setAttribute('title', 'Módulos'); b.innerHTML = guarda; }
  }, 800);

  window.EBG_DV = { eh: eh, iniciar: iniciar, abrir: abrir, assistir: assistir, botao: botao, pintar: pintar, livre: livre, forcar: entrarForcado, link: link, atualizar: atualizarLink };
  /* admin testa o tutorial com ?devocional=1 */
  if (forca) setTimeout(function () { var t = 0; (function w() { if (window.profile && window.profile.email) { U = { email: window.profile.email, user_metadata: { full_name: window.profile.name }, id: 'teste' }; lista = []; mostrar(0); } else if (t++ < 40) setTimeout(w, 300); })(); }, 800);
})();
