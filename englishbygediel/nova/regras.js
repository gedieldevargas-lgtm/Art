/* ÁREA NOVA · regras de acesso (entra no lugar de membros-modo.js e membros-gratis.js, só na area.html).
   · Grátis, Mission e pago usam a MESMA área: todo mundo vê tudo, e o que não é da pessoa tem cadeado.
   · No grátis abrem só as 4 primeiras aulas de Sons & Pronúncia; as outras têm cadeado (24/12: "so libera 4 aulas de pronuncia os outros pode fechar").
     Pra mudar: troque o nome ou o número em ABERTAS, logo abaixo.
   · Quem está no grátis vê a plataforma toda em português.
   · Continua igual: Marcar aula do grátis é pelo WhatsApp, e a Comunidade de quem veio pelo link do devocional fica protegida.
   O cadeado das outras aulas é visual, igual ao que já existe na área atual. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var WA = '5555999895429';
  var S = function () { return (window.EBG_ACESSO || {}).estado || {}; };
  var LS = { g: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, s: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var admin = function () { return !!(S().admin || window._isAdmin); };
  var temPrograma = function () { var s = S(); return !s.ok || !!s.programa || !!s.tudo || admin(); };   // mesma régua da área atual
  var temEom = function () { var s = S(), m = String(s.meta || ''); return (s.compras || []).some(function (c) { return /mission|eom/i.test(c.produto || ''); }) || /mission|eom/i.test(m); };
  var gratis = function () { var s = S(); return !!s.pronto && !temPrograma() && !temEom(); };             // sem Programa e sem Mission
  var dv = function () { return !!(window.EBG_DV && EBG_DV.livre && EBG_DV.livre()); };                    // grátis que veio pelo link do devocional

  try { window.NVIR = (new URLSearchParams(location.search).get('ir') || sessionStorage.getItem('ebg_ir') || '').replace(/[^\w-]/g, ''); } catch (e) {}   // destino pedido no link (lido antes de o acesso gastar)

  // a área nova não tem "menu enxuto" por universo: o menu é um só
  window.EBG_MODO = { rapido: function () { return ''; }, modo: function () { return 'full'; }, irPara: function () {}, aplicar: function () {} };

  /* os cards dos universos eram pedidos antes de a pessoa terminar de digitar a senha: voltavam vazios e ficavam vazios ("Nenhum card ainda") até recarregar. O mesmo com os e-books das aulas em Materiais.
     Aqui o pedido espera o login. */
  (function () {
    var c = window._sb; if (!c || !c.from) return; var f = c.from.bind(c), entrou = false;
    c.auth.onAuthStateChange(function (ev, s) { if (s) entrou = true; });
    var espera = function () { return new Promise(function (ok) { (function v() { if (entrou) return ok(); c.auth.getSession().then(function (r) { if (r.data && r.data.session) { entrou = true; ok(); } else setTimeout(v, 400); }, function () { setTimeout(v, 800); }); })(); }); };
    c.from = function (t) {
      var q = f(t); if (!/^mi_(uni_cards|modules|lessons)$/.test(t) || entrou) return q; var sel = q.select.bind(q);
      q.select = function () { var b = sel.apply(null, arguments), th = b.then.bind(b); b.then = function (ok, no) { return espera().then(function () { return th(ok, no); }); }; return b; };
      return q;
    };
  })();

  var ABERTAS = { 'Sons & Pronúncia': 4 };
  function quantas(mod) { return ABERTAS[String((mod && mod.name) || '').trim()] || 0; }
  function aberta(mod, id) { return ((window._stLessons || {})[mod && mod.id] || []).slice(0, quantas(mod)).some(function (l) { return l.id === id; }); }
  /* aula liberada pra esta pessoa? (não olha se a gravação já saiu, só o plano) */
  function podeAula(mod, id) { if (temPrograma() || !mod || (mod.trilha || 'programa') !== 'programa') return true; return aberta(mod, id); }

  function oferta(nome) { if (window.irCheckout) irCheckout('', nome); }

  /* envolve por fora de tudo: roda depois que os outros arquivos já embrulharam o goTo e o openLesson */
  function ligar() {
    var g = window.goTo;
    window.goTo = function (page, el) {
      var s = S();
      if (page === 'modulos' && s.pronto && s.ok && !temPrograma()) {      // Módulos abre pra todo mundo (o cadeado fica na aula), sem pedir teste antes
        var E = window.EBG_DV = window.EBG_DV || {}, l0 = E.livre; E.livre = function () { return true; };
        try { return g.apply(this, arguments); } finally { E.livre = l0; }
      }
      if (page === 'filmes' && s.pronto && gratis()) { oferta('Filmes por nível'); return; }      // antes caía numa página de planos vazia
      var r = g.apply(this, arguments);
      if (page !== 'planos' && window.currentPage === 'planos') { var pp = $('pane-planos'); if (pp && !pp.innerHTML.trim()) g.call(this, 'planos', null); }   // quem é mandado pros planos vê os planos, nunca a tela vazia
      return r;
    };
    var o = window.openLesson;
    window.openLesson = function (id) {
      var m = window._stCurMod, l = ((window._stLessons || {})[m && m.id] || []).filter(function (x) { return x.id === id; })[0];
      if (l && !podeAula(m, id)) { oferta(l.title); return Promise.resolve(); }
      return o.apply(this, arguments);
    };
  }

  /* Marcar aula sem o Programa (Grátis e Mission): conversa direta com o Gediel */
  var ob = null, pintando = false;
  function pintarAg() {
    var p = $('pane-agendar'); if (!p || !S().pronto || temPrograma() || pintando || p.querySelector('.nv-ag')) return;
    pintando = true;
    p.innerHTML = '<h1 class="nv-h1">Marcar aula</h1><div class="nv-ag nv-gx"><b>Aula experimental</b><p>Fale direto com o Gediel e combine o horário.</p><button type="button" class="nv-btn" data-nvg="zap"><img src="img/icons/wa-real.svg" alt="" width="24" height="24"> Chamar no WhatsApp</button></div>';
    pintando = false;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-nvg]');
    if (b) {
      if (b.dataset.nvg === 'zap') window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent('Oi Gediel! Vim pela plataforma e quero marcar uma aula experimental.'), '_blank', 'noopener');
      if (b.dataset.nvg === 'planos' && window.go2) go2('planos');
      return;
    }
    var k = e.target.closest('.dev.dv-lk'); if (k && dv()) { e.stopPropagation(); if (window.go2) go2('planos'); }
  }, true);

  var pt = false, fd = null;
  setInterval(function () {
    var s = S(); if (!s.pronto) return;
    var f = gratis(), d = dv(), b = document.body;
    b.classList.toggle('nv-gratis', f); b.classList.toggle('nv-semprog', !temPrograma()); b.classList.toggle('nv-dv', d);
    if (f && !pt) {
      pt = true;
      if (window.EBG_LANG) EBG_LANG.depoisTour = function () {};
      if (LS.g('mi_lang') === 'en') { LS.s('mi_lang', 'pt'); try { if (!sessionStorage.getItem('nv_pt')) { sessionStorage.setItem('nv_pt', '1'); location.reload(); return; } } catch (e) {} }
    }
    var p = $('pane-agendar'); if (p && !ob) { ob = new MutationObserver(pintarAg); ob.observe(p, { childList: true }); }
    if (!temPrograma() && window.currentPage === 'agendar') pintarAg();
    if (d && !fd && $('pane-feed')) { fd = document.createElement('div'); fd.className = 'nv-feedlk nv-gx'; fd.innerHTML = '<span data-nvi="cadeado"></span><b>A partir do plano Inteligente</b><button type="button" class="nv-btn" data-nvg="planos">Ver os planos</button>'; $('pane-feed').insertAdjacentElement('afterbegin', fd); if (window.NV) NV.pintar(fd); }
    if (fd && !fd.isConnected && d) $('pane-feed').insertAdjacentElement('afterbegin', fd);
  }, 400);

  /* jogos, simulações, aulas e materiais com assunto (29/12): viagem e cultura abrem no Programa; fé, no Programa ou no Mission */
  function acesso() { var p = temPrograma(); return { p: p, m: p || temEom() || !!(window.NVR.biblia && NVR.biblia()) }; }
  function abre(area, nome) { if (!window.irCheckout) return; window.EBG_OFEOM = area === 'fe'; try { irCheckout('', nome); } finally { window.EBG_OFEOM = false; } }   // fé: a oferta é o plano Mission
  var visto = '';
  setInterval(function () { if (!S().pronto) return; var a = JSON.stringify(acesso()); if (a === visto) return; visto = a; LS.s('jogos:ab', a); try { var w = $('games-frame').contentWindow; if (w.EBG_ACESSO_MUDOU) w.EBG_ACESSO_MUDOU(); } catch (e) {} }, 700);

  window.NVR = { acesso: acesso, abre: abre, ligar: ligar, podeAula: podeAula, quantas: quantas, temPrograma: temPrograma, gratis: gratis, admin: admin, oferta: oferta, trancado: function (p) { return !temPrograma() && (p === 'maratona' || p === 'indicar'); } };
})();

/* O que é só sinal escrito nas regras ("subject + verb", "go → went") aparece na tela, mas não é falado: vira uma pausa curta.
   O emoji do cartão também não é falado.
   Só mexe no sinal solto entre espaços: "18+" e "+55" continuam iguais. */
window.EBG_FALA = function (t) {
  return String(t == null ? '' : t).replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, ' ').replace(/\s+(?:\+|→)\s+/g, ', ').replace(/^\s*(?:\+|→)\s+|\s+(?:\+|→)\s*$/g, '').trim() || ' ';
};
(function () {
  if (!('speechSynthesis' in window)) return;
  var fala = speechSynthesis.speak.bind(speechSynthesis);
  speechSynthesis.speak = function (u) { try { var t = EBG_FALA(u.text); if (t !== u.text) u.text = t; } catch (e) {} return fala(u); };
})();
