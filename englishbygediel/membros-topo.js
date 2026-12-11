/* Cabeçalho no celular: tudo numa linha só, ícones menores, título corta com "…" em vez de quebrar. */
(function () {
  var s = document.createElement('style');
  s.textContent =
    '@media(max-width:700px){' +
    '.topbar{gap:6px!important;padding-left:8px!important;padding-right:8px!important;flex-wrap:nowrap!important;overflow:hidden}' +
    '.topbar>*{flex:0 0 auto!important;min-width:0!important}' +
    '.topbar>.topbar-title{flex:1 1 0!important;min-width:0!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap!important;display:block!important;font-size:14px!important;line-height:1.2}' +
    '.topbar .topbar-title img,.topbar .topbar-title svg{height:18px!important;width:auto!important;vertical-align:middle;display:inline-block!important;margin-right:4px}' +
    '.topbar .tb-btn,.topbar .tb-theme-btn,.topbar #bs-btn{min-width:0!important;min-height:0!important}' +
    '.topbar .tb-btn .ic3d,.topbar .tb-theme-btn .ic3d{width:30px!important;height:30px!important}' +
    '.topbar #bs-btn{width:32px!important;height:32px!important;font-size:14px!important}' +
    '.topbar .tb-btn,.topbar button{white-space:nowrap}' +
    '}' +
    '@media(max-width:430px){.topbar>.topbar-title{display:none!important}.topbar .tb-btn .ic3d,.topbar .tb-theme-btn .ic3d{width:28px!important;height:28px!important}}';
  document.head.appendChild(s);
})();
