/* Tutorial "Ponha o app no celular" (iPhone e Android). Abre com EBG_INSTALAR.abrir(cb): cb('ok') se a pessoa tocou "Pronto, instalei", cb('voltar') se só voltou.
   Escolhe sozinho a aba do aparelho; no Android com instalação direta mostra o botão "Instalar agora". Avisa quem está dentro do Instagram/WhatsApp. */
(function () {
  'use strict';
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  var dentro = /Instagram|FBAN|FBAV|FB_IAB|WhatsApp|TikTok|Line\//i.test(ua);
  var jaApp = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  var pronto = null, aba = ios ? 'ios' : 'and', volta = null;
  window.addEventListener('beforeinstallprompt', function (e) { pronto = e; });

  var css = document.createElement('style');
  css.textContent =
    '#mi-ins{position:fixed;inset:0;z-index:9700;display:none;overflow:auto;background:linear-gradient(180deg,#14382c,#0a1c14);color:#17261f;padding:max(14px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left))}#mi-ins.on{display:block}' +
    '#mi-ins .w{max-width:520px;margin:0 auto}' +
    '#mi-ins .bar{display:flex;align-items:center;gap:10px;margin:2px 0 12px}#mi-ins .bk{height:54px;border:0;border-radius:16px;background:#fbf5e4;color:#14261c;font:inherit;font-size:18px;font-weight:800;padding:0 18px;cursor:pointer;flex:none}' +
    '#mi-ins h2{color:#f3e2a8;font-size:22px;line-height:1.2;font-weight:800}' +
    '#mi-ins .tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 12px}#mi-ins .tabs button{height:58px;border:2.5px solid #d4b25c;border-radius:16px;background:transparent;color:#f3e2a8;font:inherit;font-size:19px;font-weight:800;cursor:pointer}#mi-ins .tabs button.on{background:linear-gradient(135deg,#f3e2a8,#d4b25c);color:#14261c}' +
    '#mi-ins .av{background:#fff3c9;border:2px solid #d4b25c;border-radius:16px;padding:12px 14px;font-size:17px;line-height:1.45;margin:0 0 12px;font-weight:600}' +
    '#mi-ins .st{display:flex;gap:14px;align-items:center;background:#fbf5e4;border-radius:20px;padding:14px;margin:0 0 10px}' +
    '#mi-ins .ic{position:relative;flex:none;width:68px;height:68px;border-radius:18px;background:#1b4d3e;color:#f3e2a8;display:flex;align-items:center;justify-content:center}#mi-ins .ic svg{width:38px;height:38px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '#mi-ins .ic.az{background:#0a84ff;color:#fff}#mi-ins .ic i{position:absolute;left:-8px;top:-8px;width:28px;height:28px;border-radius:50%;background:#d4b25c;color:#14261c;font-style:normal;font-size:16px;font-weight:800;display:flex;align-items:center;justify-content:center}' +
    '#mi-ins .tx{font-size:19px;line-height:1.4;color:#33433b}#mi-ins .tx b{color:#14261c}' +
    '#mi-ins .go{display:block;width:100%;height:64px;border:0;border-radius:18px;background:linear-gradient(135deg,#f3e2a8,#d4b25c);color:#14261c;font:inherit;font-size:20px;font-weight:800;cursor:pointer;margin:6px 0 0;box-shadow:0 8px 20px rgba(212,178,92,.4)}' +
    '#mi-ins .go.v{background:#1b4d3e;color:#fff;box-shadow:none}' +
    '#mi-ins .fim{color:#fbf5e4;font-size:16.5px;line-height:1.45;text-align:center;margin:12px 4px 0}';
  document.head.appendChild(css);
  var ov = document.createElement('div'); ov.id = 'mi-ins'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Como pôr o app no celular'); document.body.appendChild(ov);

  var SV = {
    safari: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>',
    share: '<svg viewBox="0 0 24 24"><path d="M12 15V3M8 7l4-4 4 4"/><path d="M7 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-1"/></svg>',
    mais: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3.5"/><path d="M12 8v8M8 12h8"/></svg>',
    ok: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke-width="2.6"/></svg>',
    chrome: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 8.5h8.2M9 13.8L4.9 6.7M15 13.8l-4.1 7.1"/></svg>',
    pontos: '<svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><circle cx="12" cy="5" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="12" cy="19" r="2.2"/></svg>',
    baixar: '<svg viewBox="0 0 24 24"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 8v6M9 12l3 3 3-3"/></svg>'
  };
  var PASSOS = {
    ios: [
      ['safari', 'az', 'Abra este site no <b>Safari</b>, o ícone da <b>bússola azul</b>.'],
      ['share', 'az', 'Toque no botão <b>Compartilhar</b>: o quadrado com uma <b>seta pra cima</b>. Fica <b>embaixo</b>, no meio da tela.'],
      ['mais', 'az', 'Role a lista pra cima e toque em <b>“Adicionar à Tela de Início”</b>.'],
      ['ok', 'az', 'Toque em <b>“Adicionar”</b>, lá em cima à direita. Pronto! O ícone aparece na sua tela.']
    ],
    and: [
      ['chrome', '', 'Abra este site no <b>Chrome</b>, o ícone redondo vermelho, amarelo, verde e azul.'],
      ['pontos', '', 'Toque nos <b>3 pontinhos</b> no canto de <b>cima, à direita</b>.'],
      ['baixar', '', 'Toque em <b>“Instalar app”</b> ou <b>“Adicionar à tela inicial”</b>.'],
      ['ok', '', 'Toque em <b>“Instalar”</b>. Pronto! O ícone aparece na sua tela, como qualquer app.']
    ]
  };

  function desenha() {
    var P = PASSOS[aba], inst = aba === 'and' && pronto;
    ov.innerHTML = '<div class="w"><div class="bar"><button type="button" class="bk" data-i="volta">← Voltar</button><h2>Ponha o app no seu celular</h2></div>' +
      '<div class="tabs"><button type="button" data-i="ios" class="' + (aba === 'ios' ? 'on' : '') + '">iPhone</button><button type="button" data-i="and" class="' + (aba === 'and' ? 'on' : '') + '">Android</button></div>' +
      (jaApp ? '<div class="av">✅ Você já está usando como app. Está tudo certo!</div>' : '') +
      (dentro ? '<div class="av">⚠️ Você abriu pelo Instagram, Facebook ou WhatsApp. Antes, toque nos <b>3 pontinhos</b> e escolha <b>“Abrir no navegador”</b> (Safari ou Chrome). Depois siga os passos.</div>' : '') +
      (inst ? '<button type="button" class="go" data-i="agora" style="margin:0 0 12px">⚡ Instalar agora (1 toque)</button>' : '') +
      P.map(function (p, i) { return '<div class="st"><div class="ic ' + p[1] + '">' + SV[p[0]] + '<i>' + (i + 1) + '</i></div><div class="tx">' + p[2] + '</div></div>'; }).join('') +
      '<button type="button" class="go" data-i="ok">Pronto, instalei</button><button type="button" class="go v" data-i="volta" style="margin-top:10px">Agora não</button>' +
      '<div class="fim">' + (aba === 'ios' ? 'Dica: no iPhone precisa ser o <b>Safari</b>. Se o botão Compartilhar não aparecer, toque uma vez na parte de baixo da tela.' : 'Dica: se for o <b>Samsung Internet</b>, toque no menu e escolha “Adicionar à tela inicial”.') + '</div></div>';
    ov.scrollTop = 0;
  }
  ov.addEventListener('click', function (e) {
    var b = e.target.closest('[data-i]'); if (!b) return; var a = b.dataset.i;
    if (a === 'ios' || a === 'and') { aba = a; desenha(); }
    else if (a === 'agora' && pronto) { try { pronto.prompt(); } catch (x) {} pronto = null; fechar('ok'); }
    else if (a === 'ok') fechar('ok');
    else if (a === 'volta') fechar('voltar');
  });
  function fechar(r) { ov.classList.remove('on'); ov.innerHTML = ''; var f = volta; volta = null; if (f) try { f(r); } catch (x) {} }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('on')) fechar('voltar'); });
  function abrir(cb, qual) { volta = cb || null; aba = qual || (ios ? 'ios' : 'and'); desenha(); ov.classList.add('on'); }
  window.EBG_INSTALAR = { abrir: abrir, jaApp: function () { return !!jaApp; } };
})();
