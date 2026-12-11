/* Regras de quem está no plano GRÁTIS e veio pelo link do Devocional (EBG_DV.livre):
   tudo em português · Comunidade com blur · Módulos abre mas a aula não · Marcar aula = falar com o Gediel. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var WA = '5555999895429';
  var dv = function () { return !!(window.EBG_DV && EBG_DV.livre && EBG_DV.livre()); };
  var ir = function (p) { try { if (window.go2) go2(p); else if (window.goTo) goTo(p); } catch (e) {} };

  var css = document.createElement('style');
  css.textContent =
    'body.dv-gratis #lang-btn{display:none!important}' +
    'body.dv-gratis #pane-feed.active .fd{filter:blur(7px);pointer-events:none;user-select:none;opacity:.9}' +
    '#dvg-fd{position:fixed;left:50%;top:46%;transform:translate(-50%,-50%);z-index:60;display:none;width:min(300px,84vw);text-align:center;background:var(--surface,#fff);color:var(--fg,#111);border:1px solid var(--border,#ddd);border-radius:20px;padding:18px 16px;box-shadow:0 18px 50px rgba(0,0,0,.35)}' +
    '#dvg-fd.on{display:block}#dvg-fd .l{font-size:30px}#dvg-fd b{display:block;font-size:16px;margin:4px 0 12px;line-height:1.3}' +
    '.dvg-bt{border:0;border-radius:14px;background:linear-gradient(135deg,#4f6ef7,#8b5cf6);color:#fff;font:inherit;font-weight:800;font-size:14.5px;padding:12px 16px;cursor:pointer;width:100%;text-decoration:none;display:block;box-sizing:border-box;text-align:center}' +
    '.dvg-bt.v{background:var(--surface2,#eef);color:var(--fg,#111);margin-top:8px}.dvg-bt.zap{background:#12a150}' +
    '#dvg-md{position:fixed;inset:0;z-index:9700;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(8,10,20,.62);backdrop-filter:blur(6px)}#dvg-md.on{display:flex}' +
    '#dvg-md .c{background:var(--surface,#fff);color:var(--fg,#111);border-radius:22px;max-width:360px;width:100%;padding:22px 18px;text-align:center}#dvg-md h3{font-size:19px;margin:6px 0 6px}#dvg-md p{font-size:14px;line-height:1.45;color:var(--fg2,#667);margin:0 0 14px}' +
    '.dvg-ag{max-width:520px;margin:0 auto;text-align:center}.dvg-ag h1{font-size:22px;font-weight:800;margin:0 0 14px}.dvg-ag .bx{background:var(--surface,#fff);border:1px solid var(--border,#ddd);border-radius:20px;padding:24px 18px}.dvg-ag .bx h3{font-size:19px;margin:6px 0}.dvg-ag .bx p{font-size:14.5px;line-height:1.5;color:var(--fg2,#667);margin:0 0 16px}' +
    'body.dv-gratis .lesson-item .ls .dvl{color:#b87a12;font-weight:700}';
  document.head.appendChild(css);

  var fd = document.createElement('div'); fd.id = 'dvg-fd';
  fd.innerHTML = '<div class="l">🔒</div><b>A partir do plano Inteligente</b><button type="button" class="dvg-bt" data-g="planos">Ver os planos</button>';
  document.body.appendChild(fd);
  var md = document.createElement('div'); md.id = 'dvg-md'; document.body.appendChild(md);

  function modal(t, x, btn, acao) {
    md.innerHTML = '<div class="c"><div style="font-size:34px">🔒</div><h3>' + t + '</h3><p>' + x + '</p>' +
      '<button type="button" class="dvg-bt" data-g="' + acao + '">' + btn + '</button><button type="button" class="dvg-bt v" data-g="fechar">Voltar</button></div>';
    md.classList.add('on');
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-g]'); if (b) {
      var g = b.dataset.g;
      if (g === 'planos') { md.classList.remove('on'); ir('planos'); }
      else if (g === 'fechar') md.classList.remove('on');
      else if (g === 'zap') { window.open('https://wa.me/' + WA + '?text=' + encodeURIComponent('Oi Gediel! Vim pela plataforma e quero marcar uma aula experimental.'), '_blank', 'noopener'); }
      return;
    }
    if (e.target === md) md.classList.remove('on');
    var lk = e.target.closest('.dev.dv-lk');
    if (lk && dv()) { e.stopPropagation(); modal('Devocional para assinantes', 'Os devocionais anteriores são para quem assina. O mais recente está liberado pra você.', 'Conhecer os planos', 'planos'); }
  }, true);

  /* Módulos: lista abre, aula não */
  function envolver() {
    if (window.openLesson && !window.openLesson.__dv) {
      var o = window.openLesson;
      window.openLesson = function (id) { if (dv()) { modal('Ver a aula faz parte dos planos', 'Você já pode olhar os módulos e ver quantas aulas existem. Para assistir, escolha um plano.', 'Conhecer os planos', 'planos'); return; } return o.apply(this, arguments); };
      window.openLesson.__dv = 1;
    }
    if (window.openModule && !window.openModule.__dv) {
      var m = window.openModule;
      window.openModule = async function () { var r = await m.apply(this, arguments); if (dv()) setTimeout(marcarAulas, 30); return r; };
      window.openModule.__dv = 1;
    }
  }
  function marcarAulas() {
    [].forEach.call(document.querySelectorAll('#mod-view-lessons .lesson-item .ls'), function (ls) {
      if (ls.querySelector('.dvl')) return;
      [].forEach.call(ls.querySelectorAll('span'), function (sp) { if (/Dispon|Vista/.test(sp.textContent)) sp.style.display = 'none'; });
      var s = document.createElement('span'); s.className = 'dvl'; s.textContent = '🔒 Nos planos'; ls.insertBefore(s, ls.firstChild);
    });
  }

  /* Marcar aula: só falar com o Gediel */
  var agObs = null, escrevendo = false;
  function pintarAg() {
    var p = $('pane-agendar'); if (!p || !dv() || escrevendo) return;
    if (p.querySelector('.dvg-ag')) return;
    escrevendo = true;
    p.innerHTML = '<div class="dvg-ag"><h1>Marcar aula</h1><div class="bx"><div style="font-size:38px">👋</div><h3>Aula experimental</h3><p>Fale direto com o Gediel pra marcar a sua aula experimental.</p>' +
      '<button type="button" class="dvg-bt zap" data-g="zap">Falar com o Gediel no WhatsApp</button></div></div>';
    escrevendo = false;
  }
  function ligaAg() {
    var p = $('pane-agendar'); if (!p || agObs) return;
    agObs = new MutationObserver(function () { if (dv() && !escrevendo) pintarAg(); });
    agObs.observe(p, { childList: true });
  }

  var pt = false;
  setInterval(function () {
    var on = dv();
    document.body.classList.toggle('dv-gratis', on);
    envolver(); ligaAg();
    fd.classList.toggle('on', on && window.currentPage === 'feed');
    if (on && window.currentPage === 'agendar') pintarAg();
    if (on && !pt) {
      pt = true;
      try { if (localStorage.getItem('mi_lang') === 'en') { localStorage.setItem('mi_lang', 'pt'); if (!sessionStorage.getItem('dv_pt')) { sessionStorage.setItem('dv_pt', '1'); location.reload(); } } } catch (e) {}
    }
  }, 400);
})();
