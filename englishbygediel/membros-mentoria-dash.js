/* Painel de Mentorias do Modo professor (tela cheia).
   - Painel: próximos encontros à esquerda, bolinhas de todos os mentorados.
   - Sala do aluno: resumos do Meet (Gemini) por data com filtro de assunto, relatórios gerados,
     recado, link, entrar na sala, dados, acessos e fim do plano.
   - Gerar relatório: escolhe o período, junta os resumos do Meet + o uso da plataforma e salva.
   Os dados vêm de uma "fonte" (window.EBG_MDASH_FONTE): a real usa o Supabase; a prévia usa dados de exemplo. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var norm = function (x) { return String(x || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  var tx = function (m, c) { if (window.toast) toast(m, c); };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var ymd = function (d) { d = new Date(d); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var dataEN = function (d, op) { return new Date(d).toLocaleDateString('en-US', op || { day: 'numeric', month: 'short', year: 'numeric' }); };
  var diaEN = function (d) { d = new Date(d); return d.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' }) + ' · ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); };
  // paleta de séries validada (dataviz, ordem fixa) + tokens da plataforma
  var COR = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'];

  /* ───────────── ícones (traço, mesmo peso) ───────────── */
  var I = function (p, s) { return '<svg viewBox="0 0 24 24" width="' + (s || 18) + '" height="' + (s || 18) + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; };
  var IC = {
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#008a17" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/></svg>',
    voltar: I('<path d="M15 18l-6-6 6-6"/>'),
    video: I('<rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10l5-3v10l-5-3"/>'),
    link: I('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    recado: I('<path d="M4 5h16v11H9l-5 4z"/>'),
    doc: I('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>'),
    graf: I('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    cal: I('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    user: I('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>'),
    chave: I('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>'),
    busca: I('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'),
    pasta: I('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
    mais: I('<path d="M12 5v14M5 12h14"/>'),
    imprimir: I('<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>'),
    whats: I('<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/>'),
    lista: I('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),
    fechar: I('<path d="M6 6l12 12M18 6L6 18"/>'),
    sync: I('<path d="M20 11A8 8 0 0 0 6 6l-2 2M4 13a8 8 0 0 0 14 5l2-2"/><path d="M4 4v4h4M20 20v-4h-4"/>')
  };

  /* ───────────── estilos ───────────── */
  function css() {
    if ($('md-css')) return;
    var s = document.createElement('style'); s.id = 'md-css';
    s.textContent =
      '#md-root{position:fixed;inset:0;z-index:9995;background:var(--bg);color:var(--fg);overflow:auto;display:none;font-family:"Plus Jakarta Sans",system-ui,sans-serif}' +
      '#md-root.on{display:block}' +
      '.md-top{position:sticky;top:0;z-index:3;display:flex;align-items:center;gap:12px;padding:14px max(20px,env(safe-area-inset-left,0px));background:var(--bg);border-bottom:1px solid var(--border)}' +
      '.md-top h1{font-size:22px;font-weight:800;margin:0;letter-spacing:-.01em}.md-top .sp{flex:1}' +
      '.md-b{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--border);background:var(--surface);color:var(--fg);border-radius:12px;padding:9px 14px;font-size:13.5px;font-weight:700;cursor:pointer;text-decoration:none;white-space:nowrap;transition:transform .15s,box-shadow .15s}' +
      '.md-b:hover{transform:scale(1.03);box-shadow:0 6px 18px rgba(17,24,39,.10)}.md-b.p{background:var(--accent);border-color:var(--accent);color:#fff}.md-b.s{padding:6px 10px;font-size:12.5px;border-radius:10px}' +
      '.md-b:disabled{opacity:.5;cursor:default;transform:none;box-shadow:none}' +
      '.md-grid{display:grid;grid-template-columns:320px 1fr;gap:20px;padding:20px max(20px,env(safe-area-inset-left,0px)) 40px}' +
      '@media(max-width:900px){.md-grid{grid-template-columns:1fr}}' +
      '.md-cx{background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:16px}' +
      '.md-cx h2{font-size:15px;font-weight:800;margin:0 0 12px;display:flex;align-items:center;gap:8px}.md-cx h2 small{margin-left:auto;color:var(--fg2);font-weight:600;font-size:12px}' +
      '.md-ag{display:flex;align-items:center;gap:10px;padding:10px;border-radius:12px;cursor:pointer}.md-ag:hover{background:var(--surface2)}' +
      '.md-ag .d{width:46px;flex:none;text-align:center;border-radius:10px;background:var(--surface2);padding:5px 0;line-height:1.1}.md-ag .d b{display:block;font-size:17px}.md-ag .d span{font-size:10.5px;color:var(--fg2);font-weight:700;text-transform:uppercase}' +
      '.md-ag .t{flex:1;min-width:0}.md-ag .t b{display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.md-ag .t small{color:var(--fg2);font-size:12px}' +
      '.md-ag.hoje .d{background:var(--accent);color:#fff}.md-ag.hoje .d span{color:#fff}' +
      '.md-in{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;width:38px;height:38px;border-radius:50%;border:0;background:var(--accent);color:#fff;cursor:pointer;transition:transform .15s,box-shadow .15s}.md-in:hover{transform:scale(1.08);box-shadow:0 6px 16px rgba(17,24,39,.18)}.md-in svg{width:18px;height:18px}' +
      '.md-in.b{width:auto;height:auto;padding:7px 14px;border-radius:999px;font:600 12.5px inherit;margin-top:2px}' +
      '.md-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:16px}@media(max-width:700px){.md-kpis{grid-template-columns:repeat(2,1fr)}}' +
      '.md-kpi{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:14px}.md-kpi b{display:block;font-size:26px;font-weight:800;letter-spacing:-.02em}.md-kpi span{color:var(--fg2);font-size:12.5px;font-weight:600}' +
      '.md-busca{display:flex;align-items:center;gap:8px;background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:8px 12px;color:var(--fg2);flex:1;max-width:320px}.md-busca input{border:0;outline:0;background:transparent;color:var(--fg);font-size:14px;width:100%}' +
      '.md-bols{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:14px}' +
      '.md-bol{display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 8px 14px;border-radius:18px;background:var(--surface);border:1px solid var(--border);cursor:pointer;text-align:center;transition:transform .15s,box-shadow .15s;position:relative}' +
      '.md-bol:hover{transform:scale(1.04);box-shadow:0 10px 26px rgba(17,24,39,.12)}' +
      '.md-av{width:78px;height:78px;border-radius:50%;background:var(--surface2) center/cover no-repeat;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:22px;color:var(--fg2);border:3px solid var(--surface);box-shadow:0 0 0 2px var(--border)}' +
      '.md-av.g{width:96px;height:96px;font-size:28px}.md-av.p{width:38px;height:38px;font-size:13px;border-width:2px}' +
      '.md-bol b{font-size:13.5px;line-height:1.2}.md-bol small{color:var(--fg2);font-size:11.5px}' +
      '.md-dot{position:absolute;top:12px;right:14px;width:11px;height:11px;border-radius:50%;background:#0aac23;box-shadow:0 0 0 3px var(--surface)}' +
      '.md-tag{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;font-weight:700;padding:3px 9px;border-radius:99px;background:var(--surface2);color:var(--fg2)}.md-tag.av{background:#fff3db;color:#8a5a00}.md-tag.ok{background:#e3f7e6;color:#006c10}.md-tag.ru{background:#fde4e4;color:#a31d1e}' +
      '.md-sec{font-size:12px;font-weight:800;color:var(--fg2);text-transform:uppercase;letter-spacing:.06em;margin:22px 0 10px}' +
      /* sala do aluno */
      '.md-hero{display:flex;align-items:center;gap:18px;flex-wrap:wrap}.md-hero h1{font-size:26px;margin:0 0 6px;font-weight:800}.md-hero .ac{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}' +
      '.md-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:18px 0 14px}.md-tab{border:0;background:transparent;color:var(--fg2);font-weight:700;font-size:14px;padding:9px 14px;border-radius:11px;cursor:pointer}.md-tab.on{background:var(--surface);color:var(--fg);box-shadow:0 0 0 1px var(--border)}' +
      '.md-chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}.md-chip{border:1px solid var(--border);background:var(--surface);color:var(--fg2);border-radius:99px;padding:5px 11px;font-size:12.5px;font-weight:700;cursor:pointer}.md-chip.on{background:var(--fg);color:var(--bg);border-color:var(--fg)}' +
      '.md-rel{display:grid;grid-template-columns:86px 1fr auto;gap:14px;align-items:start;padding:14px 4px;border-top:1px solid var(--border)}.md-rel:first-child{border-top:0}' +
      '.md-rel .d b{display:block;font-size:15px}.md-rel .d small{color:var(--fg2);font-size:12px}.md-rel p{margin:4px 0 8px;font-size:13.5px;line-height:1.5;color:var(--fg)}.md-rel h4{margin:0;font-size:14.5px}' +
      '.md-rel details summary{cursor:pointer;color:var(--accent);font-weight:700;font-size:12.5px}.md-rel pre{white-space:pre-wrap;font:inherit;font-size:13px;line-height:1.55;color:var(--fg);background:var(--surface2);border-radius:12px;padding:12px;margin:8px 0 0}' +
      '.md-vz{color:var(--fg2);font-size:13.5px;padding:18px 4px;text-align:center}' +
      '.md-f{display:grid;grid-template-columns:150px 1fr;gap:8px 14px;font-size:13.5px}.md-f dt{color:var(--fg2);font-weight:600}.md-f dd{margin:0;font-weight:600}' +
      '.md-ta{width:100%;min-height:96px;border:1px solid var(--border);border-radius:12px;background:var(--surface2);color:var(--fg);padding:12px;font-size:14px;resize:vertical;box-sizing:border-box}' +
      '.md-two{display:grid;grid-template-columns:1fr 1fr;gap:16px}@media(max-width:800px){.md-two{grid-template-columns:1fr}}' +
      '.md-per{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.md-per input,.md-per select{border:1px solid var(--border);background:var(--surface2);color:var(--fg);border-radius:10px;padding:8px 10px;font-size:13.5px}' +
      /* relatório */
      '#md-rp{position:fixed;inset:0;z-index:9997;background:rgba(17,24,39,.55);display:none;overflow:auto;padding:24px 12px}#md-rp.on{display:block}' +
      '.rp{max-width:1000px;margin:0 auto;background:#ffffff;color:#191919;border-radius:24px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.35)}' +
      '.rp-bar{position:sticky;top:0;display:flex;gap:6px;justify-content:flex-end;padding:8px 12px;background:#f9f9f9;border-bottom:1px solid #ececec;z-index:2}.rp-bar .md-b{font-size:12px;padding:6px 10px}' +
      '.rp{font-size:12.5px;line-height:1.45}.rp-cap{padding:16px 22px;background:linear-gradient(120deg,#0e3d7e,#257de0 60%,#00b894);color:#fff;display:flex;gap:14px;align-items:center}' +
      '.rp-cap .md-av{border-color:rgba(255,255,255,.9);box-shadow:none;width:52px;height:52px;font-size:18px}.rp-cap h1{margin:0;font-size:19px;font-weight:800;letter-spacing:-.01em}.rp-cap p{margin:2px 0 0;opacity:.9;font-size:11.5px}.rp-cap .tag{margin-left:auto;background:rgba(255,255,255,.18);border-radius:99px;padding:5px 11px;font-size:11px;font-weight:700;white-space:nowrap}' +
      '.rp-in{padding:16px 22px 22px}.rp h2{font-size:11px;font-weight:800;margin:18px 0 8px;color:#666;text-transform:uppercase;letter-spacing:.07em}.rp h2 span{text-transform:none;letter-spacing:0;font-weight:600;margin-left:6px}' +
      '.rp-k{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}@media(max-width:700px){.rp-k{grid-template-columns:repeat(3,1fr)}.rp-in,.rp-cap{padding-left:14px;padding-right:14px}}' +
      '.rp-k div{border-radius:12px;padding:8px 10px;background:#f7f8fb;display:flex;flex-direction:column;gap:1px}.rp-k b{font-size:17px;font-weight:800;color:#191919;display:flex;align-items:center;gap:6px}.rp-k b i{width:8px;height:8px;border-radius:3px;flex:none}.rp-k span{font-size:10.5px;color:#666;font-weight:600}' +
      '.rp-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}@media(max-width:760px){.rp-g{grid-template-columns:1fr}}' +
      '.rp-c{border:1px solid #ececec;border-radius:14px;padding:12px;background:#fff}.rp-c h3{margin:0 0 8px;font-size:12px;font-weight:800;color:#191919}.rp-c h3 small{font-weight:600;color:#666;margin-left:5px;font-size:10.5px}' +
      '.rp-c svg text{font-family:inherit}.rp-leg{display:flex;gap:10px;flex-wrap:wrap;font-size:10.5px;color:#666;margin-top:6px}.rp-leg i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:4px}' +
      '.rp-w{display:flex;flex-wrap:wrap;gap:5px}.rp-w span{border-radius:99px;padding:3px 9px;font-weight:700;font-size:11px;background:#eef4fd;color:#0e3d7e}' +
      '.rp-at{display:flex;flex-direction:column;gap:6px}.rp-at div{display:flex;gap:8px;align-items:flex-start;font-size:12px}.rp-at svg{flex:none;margin-top:1px}' +
      '.rp-at span,.rp-cl{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.rp.ed .rp-at span,.rp.ed .rp-cl{display:block}' +
      '.rp-foco{border-radius:16px;padding:14px;background:linear-gradient(135deg,#f2f6fd,#eafaf5);display:grid;grid-template-columns:1.2fr 1fr;gap:14px}@media(max-width:760px){.rp-foco{grid-template-columns:1fr}}' +
      '.rp-nx{display:flex;flex-direction:column;gap:7px}.rp-nx div{display:flex;gap:9px;background:#fff;border-radius:12px;padding:9px 10px;align-items:flex-start}.rp-nx em{font-style:normal;flex:none;width:20px;height:20px;border-radius:7px;color:#fff;font-weight:800;font-size:11px;display:grid;place-items:center}.rp-nx b{display:block;font-size:12px;color:#191919}.rp-nx span{font-size:11.5px;color:#444}' +
      '.rp-meta{display:flex;flex-direction:column;gap:10px}.rp-meta div{font-size:11px;color:#444}.rp-meta div b{color:#191919;font-size:11.5px}.rp-meta .tr{position:relative;height:8px;border-radius:8px;background:#fff;margin-top:4px}.rp-meta .tr i{position:absolute;left:0;top:0;bottom:0;border-radius:8px}.rp-meta .tr u{position:absolute;top:-3px;width:2px;height:14px;background:#191919;border-radius:2px}' +
      '.rp-tl{display:flex;flex-wrap:wrap;gap:6px}.rp-tl div{border:1px solid #ececec;border-radius:10px;padding:6px 9px;font-size:11px;color:#444;max-width:240px}.rp-tl b{color:#257de0;margin-right:5px}' +
      '.rp-nota{font-size:10px;color:#888;margin-top:12px}.rp-prof{border-left:3px solid #257de0;background:#f9f9f9;border-radius:10px;padding:9px 12px;font-size:12px;line-height:1.5;white-space:pre-wrap}' +
      '.rp-conv{display:flex;gap:14px;align-items:center;flex-wrap:wrap;background:linear-gradient(120deg,#eef5fe,#f4f1fd);border-radius:16px;padding:12px 14px;margin-bottom:10px}.rp-conv>div{display:flex;flex-direction:column;gap:2px;flex:1;min-width:180px}.rp-conv small{font-size:10px;font-weight:800;color:#666;text-transform:uppercase;letter-spacing:.06em}.rp-conv small em{font-style:normal;margin-left:6px;text-transform:none;letter-spacing:0}.rp-conv small em.up{color:#008a17}.rp-conv small em.dn{color:#ec4647}.rp-conv small em.eq{color:#999}.rp-conv b{font-size:14px;color:#191919}.rp-conv span{font-size:11.5px;color:#444}' +
      '.rp-conv .rp-pr{display:flex;gap:10px;align-items:center;flex:1;min-width:220px;flex-direction:row;border-left:1px solid #dfe3ee;padding-left:14px}.rp-pr>div{display:flex;flex-direction:column;gap:2px}' +
      '.rp-g3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}@media(max-width:700px){.rp-g3{grid-template-columns:1fr}}.rp-gr{display:flex;flex-direction:column;gap:7px}.rp-gr>div{display:flex;flex-direction:column;gap:3px}.rp-gr b{font-size:12px;color:#3b2a8f}.rp-gr span{display:flex;gap:4px;flex-wrap:wrap}.rp-gr i{font-style:normal;font-size:10.5px;background:#f4f1fd;color:#3b2a8f;border-radius:6px;padding:2px 6px}' +
      '#md-sair{position:fixed;inset:0;z-index:9998;background:rgba(17,24,39,.55);display:none;align-items:center;justify-content:center;padding:16px}#md-sair.on{display:flex}#md-sair .bx{background:#fff;color:#191919;border-radius:22px;max-width:440px;width:100%;padding:20px;box-shadow:0 30px 80px rgba(0,0,0,.35);font-size:13px}#md-sair h3{margin:0 0 4px;font-size:17px}#md-sair p{margin:0 0 14px;color:#666;font-size:12px}' +
      '#md-sair .op{display:flex;gap:12px;align-items:center;width:100%;text-align:left;border:1.5px solid #e6e8ee;background:#fff;border-radius:14px;padding:12px;margin-bottom:8px;cursor:pointer;font:inherit;color:#191919}#md-sair .op:hover{border-color:#257de0;background:#f4f8fe}#md-sair .op b{display:block;font-size:13.5px}#md-sair .op span{font-size:11.5px;color:#666}#md-sair .op .ic{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;flex:none}' +
      '#md-sair .nt{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;margin:6px 0 12px}#md-sair .nt button{border:1.5px solid #e6e8ee;background:#fff;border-radius:9px;padding:8px 0;font:inherit;font-weight:800;cursor:pointer;color:#191919}#md-sair .nt button.on{background:#257de0;border-color:#257de0;color:#fff}#md-sair .cp{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 10px}#md-sair .cp button{border:1.5px solid #e6e8ee;background:#fff;border-radius:99px;padding:5px 11px;font:inherit;font-size:11.5px;cursor:pointer;color:#191919}#md-sair .cp button.on{background:#e3f7f1;border-color:#00b894;color:#006c50}#md-sair textarea{width:100%;box-sizing:border-box;border:1.5px solid #e6e8ee;border-radius:12px;padding:9px;font:inherit;min-height:56px;resize:vertical}#md-sair .rd{display:flex;gap:8px;justify-content:flex-end;margin-top:12px}#md-sair label{font-size:10.5px;font-weight:800;color:#666;text-transform:uppercase;letter-spacing:.06em}' +
      '.rp-k em{font-style:normal;margin-left:5px;font-size:10px;font-weight:800}.rp-k em.up{color:#008a17}.rp-k em.dn{color:#ec4647}.rp-k em.eq{color:#999}.rp-cmp{margin:6px 0 0;font-size:10.5px;color:#888}' +
      '.rp-cal{grid-column:1/-1;display:flex;align-items:center;gap:14px;flex-wrap:wrap;padding:8px 12px}.rp-cal h3{margin:0}.rp-cal .rp-leg{margin:0}' +
      '.rp-tip{position:fixed;pointer-events:none;background:#191919;color:#fff;font-size:11px;font-weight:600;padding:5px 8px;border-radius:7px;z-index:9999;display:none}' +
      '@media print{body>*:not(#md-rp){display:none!important}#md-rp{position:static;background:#fff;padding:0;display:block!important}.rp{box-shadow:none;border-radius:0;max-width:none}.rp-bar{display:none}.rp-c,.rp-k div,.rp-foco{break-inside:avoid}}';
    document.head.appendChild(s);
  }

  /* ───────────── estado ───────────── */
  var E = { aberto: false, aluno: null, aba: 'meet', filtro: '', busca: '', cache: {}, rel: null };
  var F = function () { return window.EBG_MDASH_FONTE; };

  function av(a, cls) {
    var f = a && (a.foto || a._foto);
    return '<span class="md-av ' + (cls || '') + '"' + (f ? ' style="background-image:url(' + esc(f) + ')"' : '') + '>' + (f ? '' : esc(String((a && a.nome) || '?').trim().slice(0, 2).toUpperCase())) + '</span>';
  }

  /* fim do plano: pela mentoria (mês final) e pelas compras (Mission 6m/12m, programa 6m, maratona 10m) */
  function fimDoPlano(a, compras) {
    var cfg = ((window.EBG_ACESSO || {}).estado || {}).cfg || {};
    var V = Object.assign({ programaMeses: 6, maratonaMeses: 10, maratonaTrechos: [] }, cfg.validade || {});
    var prog = (cfg.programa || []).concat(['Plano Inteligente', 'Plano Gênio']).map(norm);
    var mara = (V.maratonaTrechos || []).map(norm);
    var mis = (V.missionPlanos || [{ trecho: 'Plano Mission 6 meses', meses: 6 }, { trecho: 'Plano Mission Anual', meses: 12 }]).map(function (x) { return { t: norm(x.trecho), m: +x.meses || 0 }; });
    var lista = (compras || []).map(function (c) {
      var n = norm(c.produto), m = 0;
      mis.forEach(function (x) { if (!m && x.t && n.indexOf(x.t) >= 0) m = x.m; });
      if (!m && mara.some(function (t) { return t && n.indexOf(t) >= 0; })) m = V.maratonaMeses;
      if (!m && prog.some(function (t) { return t && n.indexOf(t) >= 0; })) m = V.programaMeses;
      var fim = null; if (m && c.created_at && String(c.pedido || '').indexOf('manual-') !== 0) { fim = new Date(c.created_at); fim.setMonth(fim.getMonth() + m); }
      return { produto: c.produto, desde: c.created_at, fim: fim };
    });
    var mfim = a && a.fim ? (function () { var y = new Date(String(a.fim).slice(0, 7) + '-01T00:00:00'); y.setMonth(y.getMonth() + 1); y.setDate(0); return y; })() : null;
    return { compras: lista, mentoria: mfim };
  }
  function diasAte(d) { return d ? Math.ceil((new Date(d) - new Date()) / 864e5) : null; }
  function tagFim(d) {
    var n = diasAte(d); if (n == null) return '<span class="md-tag">Sem data de fim</span>';
    if (n < 0) return '<span class="md-tag ru">Acabou ' + esc(dataEN(d)) + '</span>';
    return '<span class="md-tag ' + (n <= 30 ? 'av' : 'ok') + '">Acaba ' + esc(dataEN(d)) + (n <= 30 ? ' · ' + n + ' dias' : '') + '</span>';
  }

  /* ───────────── painel (tela cheia) ───────────── */
  function proximos(D) {
    var l = [], agora = new Date();
    (D.alunos || []).filter(function (a) { return a.ativo !== false && !a.live_id; }).forEach(function (a) {
      (F().fixos ? F().fixos(a, 4) : []).forEach(function (t) { l.push({ a: a, t: new Date(t), tipo: 'Fixo' }); });
    });
    (D.enc || []).forEach(function (e) {
      if ((e.status === 'confirmado' || e.status === 'pedido') && new Date(e.inicio) > agora) {
        var a = (D.alunos || []).filter(function (x) { return x.id === e.mentoria_id; })[0];
        if (a && !l.some(function (x) { return x.a.id === a.id && Math.abs(x.t - new Date(e.inicio)) < 6e4; })) l.push({ a: a, t: new Date(e.inicio), tipo: e.status === 'pedido' ? 'Pedido' : (e.tipo || 'Confirmado') });
      }
    });
    return l.sort(function (x, y) { return x.t - y.t; }).slice(0, 12);
  }

  function pintarPainel() {
    var D = F().dados(), R = $('md-root');
    var alunos = (D.alunos || []).filter(function (a) { return !a.live_id; });
    var ativos = alunos.filter(function (a) { return a.ativo !== false; });
    var q = norm(E.busca), vis = alunos.filter(function (a) { return !q || norm(a.nome).indexOf(q) >= 0 || norm((a.emails || []).join(' ')).indexOf(q) >= 0; });
    var px = proximos(D), hoje = ymd(new Date());
    var semana = px.filter(function (x) { return x.t - new Date() < 7 * 864e5; }).length;
    var ped = (D.enc || []).filter(function (e) { return e.status === 'pedido'; }).length;
    var acaba = ativos.filter(function (a) { var f = fimDoPlano(a, []).mentoria; var n = diasAte(f); return n != null && n >= 0 && n <= 30; }).length;
    R.innerHTML =
      '<div class="md-top"><button type="button" class="md-b" data-md="sair">' + IC.voltar + 'Painel do professor</button><h1>Mentorias</h1><span class="sp"></span>' +
      '<label class="md-busca">' + IC.busca + '<input id="md-q" placeholder="Buscar aluno" value="' + esc(E.busca) + '"></label>' +
      (F().minhaSala ? '<button type="button" class="md-b p" data-md="minhasala">' + IC.video + 'Minha sala</button>' : '') +
      (F().gerenciar ? '<button type="button" class="md-b" data-md="gerenciar">' + IC.lista + 'Gerenciar</button>' : '') + '</div>' +
      '<div class="md-grid"><aside><div class="md-cx"><h2>' + IC.cal + 'Próximos encontros<small>' + px.length + '</small></h2>' +
      (px.length ? px.map(function (x) {
        return '<div class="md-ag' + (ymd(x.t) === hoje ? ' hoje' : '') + '" data-md="aluno" data-id="' + x.a.id + '"><div class="d"><span>' + esc(x.t.toLocaleDateString('en-US', { weekday: 'short' })) + '</span><b>' + x.t.getDate() + '</b></div>' +
          av(x.a, 'p') + '<div class="t"><b>' + esc(x.a.nome) + '</b><small>' + esc(x.t.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })) + ' · ' + esc(x.tipo) + '</small></div>' +
          (F().entrar ? '<button type="button" class="md-in" data-md="entrar-dir" data-id="' + x.a.id + '" title="Entrar na sala" aria-label="Entrar na sala de ' + esc(x.a.nome) + '">' + IC.video + '</button>' : '') + '</div>';
      }).join('') : '<div class="md-vz">Nenhum encontro marcado.</div>') + '</div></aside>' +
      '<main><div class="md-kpis"><div class="md-kpi"><b>' + ativos.length + '</b><span>Alunos ativos</span></div><div class="md-kpi"><b>' + semana + '</b><span>Encontros em 7 dias</span></div><div class="md-kpi"><b>' + ped + '</b><span>Pedidos</span></div><div class="md-kpi"><b>' + acaba + '</b><span>Acabam em 30 dias</span></div></div>' +
      '<div class="md-bols">' + (vis.length ? vis.map(function (a) {
        var f = fimDoPlano(a, []).mentoria, n = diasAte(f);
        return '<div class="md-bol" data-md="aluno" data-id="' + a.id + '" style="' + (a.ativo === false ? 'opacity:.55' : '') + '">' + (F().on && F().on(a) ? '<i class="md-dot" title="Na sala agora"></i>' : '') + av(a) +
          '<b>' + esc(a.nome) + '</b><small>' + esc(a.nivel || a.tipo || '') + (n != null && n >= 0 && n <= 30 ? ' · acaba em ' + n + 'd' : '') + '</small>' +
          (F().entrar && a.ativo !== false ? '<button type="button" class="md-in b" data-md="entrar-dir" data-id="' + a.id + '">' + IC.video + 'Entrar</button>' : '') + '</div>';
      }).join('') : '<div class="md-vz">' + (D.ok === false ? 'Os dados ligam depois que o SQL das mentorias for rodado.' : 'Nenhum aluno encontrado.') + '</div>') + '</div></main></div>';
  }

  /* ───────────── sala do aluno ───────────── */
  async function abrirAluno(id) {
    var a = (F().dados().alunos || []).filter(function (x) { return x.id === id; })[0]; if (!a) return;
    E.aluno = a; E.aba = 'meet'; E.filtro = ''; E.rel = null;
    $('md-root').scrollTop = 0;
    pintarAluno(true);
    try { E.cache[id] = await F().ficha(a); } catch (e) { E.cache[id] = { erro: String(e && e.message || e) }; }
    if (E.aluno && E.aluno.id === id) pintarAluno();
  }

  function assuntosDe(rels) {
    var c = {}; (rels || []).forEach(function (r) { (r.assuntos || []).forEach(function (t) { c[t] = (c[t] || 0) + 1; }); });
    return Object.keys(c).sort(function (x, y) { return c[y] - c[x]; }).slice(0, 14);
  }

  function pintarAluno(carregando) {
    var a = E.aluno, X = E.cache[a.id] || {}, R = $('md-root');
    var P = fimDoPlano(a, X.compras || []);
    var fimTag = P.mentoria ? tagFim(P.mentoria) : '';
    var abas = [['meet', IC.doc, 'Resumos do Meet'], ['rel', IC.graf, 'Relatórios'], ['dados', IC.user, 'Dados e acessos'], ['recado', IC.recado, 'Recado']];
    var h = '<div class="md-top"><button type="button" class="md-b" data-md="painel">' + IC.voltar + 'Todos os alunos</button><span class="sp"></span>' +
      (X.pasta ? '<a class="md-b" href="' + esc(X.pasta) + '" target="_blank" rel="noopener">' + IC.pasta + 'Pasta no Drive</a>' : '') + '</div>' +
      '<div style="padding:20px max(20px,env(safe-area-inset-left,0px)) 40px;max-width:1180px;margin:0 auto"><div class="md-hero">' + av(Object.assign({}, a, { _foto: X.foto }), 'g') +
      '<div><h1>' + esc(a.nome) + '</h1><div style="display:flex;gap:6px;flex-wrap:wrap">' + (a.nivel ? '<span class="md-tag">' + esc(a.nivel) + '</span>' : '') + '<span class="md-tag">' + esc(a.tipo || 'particular') + '</span>' + fimTag + '</div>' +
      '<div class="ac">' + (F().entrar ? '<button type="button" class="md-b p" data-md="entrar">' + IC.video + 'Entrar na sala</button>' : '') +
      (F().link ? '<button type="button" class="md-b" data-md="link">' + IC.link + 'Copiar link</button>' : '') +
      '<button type="button" class="md-b" data-md="concluir">' + IC.check + 'Concluir mentoria</button>' +
      '<button type="button" class="md-b" data-md="aba" data-t="recado">' + IC.recado + 'Recado</button>' +
      '<button type="button" class="md-b" data-md="aba" data-t="rel">' + IC.graf + 'Gerar relatório</button></div></div></div>' +
      '<div class="md-tabs">' + abas.map(function (x) { return '<button type="button" class="md-tab' + (E.aba === x[0] ? ' on' : '') + '" data-md="aba" data-t="' + x[0] + '">' + x[2] + '</button>'; }).join('') + '</div>';
    if (carregando && !E.cache[a.id]) h += '<div class="md-cx"><div class="md-vz">Carregando…</div></div>';
    else if (X.erro) h += '<div class="md-cx"><div class="md-vz">Não consegui abrir este aluno agora (' + esc(X.erro) + ').</div></div>';
    else if (E.aba === 'meet') h += abaMeet(X);
    else if (E.aba === 'rel') h += abaRel(a, X);
    else if (E.aba === 'dados') h += abaDados(a, X, P);
    else h += abaRecado(a, X);
    R.innerHTML = h + '</div>';
  }

  function abaMeet(X) {
    var rels = X.relatorios || [], ass = assuntosDe(rels), q = norm(E.busca2 || '');
    var vis = rels.filter(function (r) { return (!E.filtro || (r.assuntos || []).indexOf(E.filtro) >= 0) && (!q || norm(r.titulo + ' ' + r.resumo + ' ' + r.texto).indexOf(q) >= 0); });
    return '<div class="md-cx"><h2>' + IC.doc + 'Resumos do Meet por data<small>' + rels.length + '</small></h2>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:10px"><label class="md-busca">' + IC.busca + '<input id="md-q2" placeholder="Buscar nos resumos" value="' + esc(E.busca2 || '') + '"></label></div>' +
      (ass.length ? '<div class="md-chips"><button type="button" class="md-chip' + (!E.filtro ? ' on' : '') + '" data-md="filtro" data-f="">Todos</button>' + ass.map(function (t) { return '<button type="button" class="md-chip' + (E.filtro === t ? ' on' : '') + '" data-md="filtro" data-f="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div>' : '') +
      (vis.length ? vis.map(function (r) {
        var d = new Date(r.data);
        return '<div class="md-rel"><div class="d"><b>' + esc(dataEN(d, { day: 'numeric', month: 'short' })) + '</b><small>' + esc(d.getFullYear()) + ' · ' + esc(d.toLocaleDateString('en-US', { weekday: 'short' })) + '</small></div>' +
          '<div><h4>' + esc(r.titulo || 'Resumo do encontro') + '</h4><p>' + esc(String(r.resumo || r.texto || '').slice(0, 420)) + '</p>' +
          ((r.assuntos || []).length ? '<div class="md-chips" style="margin:0 0 6px">' + r.assuntos.map(function (t) { return '<span class="md-tag">' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
          ((r.proximos || r.texto) ? '<details><summary>Ver tudo</summary><pre>' + esc(r.texto || '') + (r.proximos && (r.texto || '').indexOf(r.proximos) < 0 ? '\n\nPróximos passos\n' + esc(r.proximos) : '') + '</pre></details>' : '') + '</div>' +
          '<div style="display:flex;flex-direction:column;gap:6px"><button type="button" class="md-b s p" data-md="rel-enc" data-i="' + rels.indexOf(r) + '">' + IC.graf + 'Relatório</button>' + (r.doc_url ? '<a class="md-b s" href="' + esc(r.doc_url) + '" target="_blank" rel="noopener">' + IC.doc + 'Abrir doc</a>' : '') + '</div></div>';
      }).join('') : '<div class="md-vz">' + (rels.length ? 'Nada com esse filtro.' : 'Ainda sem resumos. Eles chegam aqui sozinhos depois de cada encontro com as anotações do Gemini ligadas.') + '</div>') + '</div>';
  }

  function abaRel(a, X) {
    var hoje = new Date(), ini = new Date(hoje.getFullYear(), hoje.getMonth() - 1, 1), fim = new Date(hoje.getFullYear(), hoje.getMonth(), 0);
    var meses = []; for (var i = 0; i < 12; i++) { var m = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1); meses.push(m); }
    var gs = X.gerados || [];
    return '<div class="md-two"><div class="md-cx"><h2>' + IC.graf + 'Gerar relatório</h2>' +
      '<div class="md-per" style="margin-bottom:10px"><select id="md-pm"><option value="">Escolha um mês…</option><option value="tudo">Todo o período</option>' + meses.map(function (m) { return '<option value="' + ymd(m) + '">' + esc(m.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })) + '</option>'; }).join('') + '</select></div>' +
      '<div class="md-per"><label>De <input type="date" id="md-de" value="' + ymd(ini) + '"></label><label>Até <input type="date" id="md-ate" value="' + ymd(fim) + '"></label></div>' +
      '<div style="margin-top:12px"><textarea class="md-ta" id="md-nota" placeholder="Seu recado pro aluno (opcional, aparece no fim do relatório)"></textarea></div>' +
      '<div style="margin-top:12px"><button type="button" class="md-b p" data-md="gerar">' + IC.graf + 'Gerar relatório</button></div></div>' +
      '<div class="md-cx"><h2>' + IC.lista + 'Relatórios salvos<small>' + gs.length + '</small></h2>' +
      (gs.length ? gs.map(function (g) {
        return '<div class="md-rel" style="grid-template-columns:1fr auto"><div><h4>' + esc(g.titulo || 'Relatório') + '</h4><small style="color:var(--fg2)">' + esc(dataEN(g.de)) + ' – ' + esc(dataEN(g.ate)) + ' · feito em ' + esc(dataEN(g.created_at)) + '</small></div>' +
          '<div><button type="button" class="md-b s" data-md="ver" data-g="' + esc(g.id) + '">Abrir</button></div></div>';
      }).join('') : '<div class="md-vz">Nenhum relatório ainda.</div>') + '</div></div>';
  }

  function abaDados(a, X, P) {
    var u = X.usuario || {}, est = X.estado || {};
    var lin = function (k, v) { return '<dt>' + esc(k) + '</dt><dd>' + (v || '—') + '</dd>'; };
    return '<div class="md-two"><div class="md-cx"><h2>' + IC.user + 'Aluno</h2><dl class="md-f">' +
      lin('Nome', esc(a.nome)) + lin('E-mail', esc((a.emails || []).join(', '))) + lin('WhatsApp', a.whatsapp ? esc(a.whatsapp) : '') +
      lin('Nível', esc(a.nivel || est.nivel || '')) + lin('Inteligência principal', esc(X.intel || '')) + lin('Objetivo', esc(a.objetivo || '')) +
      lin('Horário', esc(((a.dias || []).join(', ')) + (a.hora ? ' · ' + a.hora : ''))) +
      lin('Encontros feitos', esc((X.feitos != null ? X.feitos : '') + (a.encontros_total ? ' de ' + a.encontros_total : ''))) +
      lin('Aluno desde', u.created_at ? esc(dataEN(u.created_at)) : '') + lin('Último acesso', u.last_sign_in_at ? esc(dataEN(u.last_sign_in_at)) : '') +
      lin('Dias ativos', esc((est.dias || []).length)) + lin('Aulas vistas', esc((est.vistas || []).length)) + '</dl></div>' +
      '<div class="md-cx"><h2>' + IC.chave + 'Acessos e plano</h2>' +
      (P.mentoria ? '<div style="margin-bottom:12px"><b style="font-size:13.5px">Mentoria</b> ' + tagFim(P.mentoria) + '</div>' : '') +
      (P.compras.length ? '<table class="rp-t" style="color:var(--fg)"><tr><th>Produto</th><th>Desde</th><th>Acaba</th></tr>' + P.compras.map(function (c) {
        return '<tr><td style="color:var(--fg)">' + esc(c.produto) + '</td><td style="color:var(--fg)">' + (c.desde ? esc(dataEN(c.desde)) : '—') + '</td><td>' + (c.fim ? tagFim(c.fim) : '<span class="md-tag">Sem fim</span>') + '</td></tr>';
      }).join('') + '</table>' : '<div class="md-vz">Nenhuma compra com este e-mail.</div>') + '</div></div>';
  }

  function abaRecado(a, X) {
    var rs = X.recados || [], w = String(a.whatsapp || '').replace(/\D/g, '');
    return '<div class="md-two"><div class="md-cx"><h2>' + IC.recado + 'Recado pra ' + esc(String(a.nome).split(' ')[0]) + '</h2>' +
      '<textarea class="md-ta" id="md-rc" placeholder="Escreva o recado. Ele aparece na área de Mentoria do aluno."></textarea>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" class="md-b p" data-md="recado">' + IC.recado + 'Salvar na área do aluno</button>' +
      (w ? '<button type="button" class="md-b" data-md="whats">' + IC.whats + 'Abrir no WhatsApp</button>' : '') + '</div>' +
      '<p style="color:var(--fg2);font-size:12.5px;margin:10px 0 0">O WhatsApp abre com o texto pronto. Você aperta enviar lá.</p></div>' +
      '<div class="md-cx"><h2>' + IC.lista + 'Enviados<small>' + rs.length + '</small></h2>' + (rs.length ? rs.map(function (r) {
        return '<div class="md-rel" style="grid-template-columns:86px 1fr"><div class="d"><b>' + esc(dataEN(r.created_at, { day: 'numeric', month: 'short' })) + '</b><small>' + (r.lido_em ? 'Lido' : 'Não lido') + '</small></div><div><p style="margin:0">' + esc(r.texto) + '</p></div></div>';
      }).join('') : '<div class="md-vz">Nenhum recado ainda.</div>') + '</div></div>';
  }

  /* ───────────── análise do período ───────────── */
  var HAB = {   // palavras nos títulos das aulas e nos resumos do Meet → habilidade
    Listening: ['listening', 'ouvir', 'audio', 'áudio', 'podcast', 'music', 'musica', 'música', 'song', 'shadowing', 'series', 'série', 'filme', 'movie', 'elllo', 'compreensao', 'escuta'],
    Speaking: ['speaking', 'falar', 'fala', 'conversa', 'conversation', 'pronuncia', 'pronúncia', 'pronunciation', 'speech', 'dialog', 'diálogo', 'live', 'role play', 'entrevista', 'interview', 'accent', 'sotaque'],
    Reading: ['reading', 'leitura', 'ler', 'texto', 'text', 'story', 'historia', 'história', 'ebook', 'artigo', 'article', 'devocional'],
    Writing: ['writing', 'escrita', 'escrever', 'write', 'diario', 'diário', 'journal', 'email', 'e-mail', 'redação', 'redacao', 'message', 'mensagem']
  };
  var GRAM = {
    'Present simple': ['present simple', 'simple present', 'presente simples'], 'Present continuous': ['present continuous', 'gerúndio', 'gerundio', 'am doing', 'is doing', 'are doing'],
    'Past simple': ['past simple', 'simple past', 'passado', 'past tense', 'irregular verbs', 'verbos irregulares'], 'Present perfect': ['present perfect', 'have been', 'has been'],
    'Future': ['future', 'futuro', 'will ', 'going to'], 'Modal verbs': ['modal', 'can ', 'could', 'should', 'must', 'would', 'might'],
    'Conditionals': ['conditional', 'condicional', 'if clause', 'would have'], 'Phrasal verbs': ['phrasal'], 'Prepositions': ['preposition', 'preposição', 'preposicao', ' in on at'],
    'Questions': ['question', 'perguntas', 'wh-', 'do you', 'does'], 'Comparatives': ['comparative', 'comparativo', 'superlative', 'superlativo'],
    'Passive voice': ['passive', 'voz passiva'], 'Reported speech': ['reported speech', 'discurso indireto'], 'Articles': ['article', 'artigo a an the'], 'Pronouns': ['pronoun', 'pronome']
  };
  var INT = { musical: 'Musical', linguistica: 'Linguística', logica: 'Lógica', corporal: 'Corporal', visual: 'Visual', interpessoal: 'Interpessoal', intrapessoal: 'Intrapessoal', naturalista: 'Naturalista' };
  var PARA = 'a o e de da do das dos que em um uma para com no na nos nas por se os as ao mais muito como mas foi ele ela eles elas isso esse essa este esta ser ter tem são está sobre também já pelo pela the and to of a in is it you that for on with was are be this have i we he she they at as but not or an his her my your our can will just so do did about what there their them from by were been has had would could should also ensure discussed gediel aluno aluna student session sessão reunião meeting notes anotações gemini resumo summary next steps próximas etapas detalhes details'.split(' ');
  var STOP = {}; PARA.forEach(function (w) { STOP[w] = 1; });

  function conta(txt, lista) { var t = ' ' + norm(txt) + ' ', n = 0; lista.forEach(function (k) { var kk = norm(k); var i = t.indexOf(kk); while (i >= 0) { n++; i = t.indexOf(kk, i + kk.length); } }); return n; }
  function dificuldades(rels) {
    var out = [], re = /(dificuldade|difficult|struggl|confund|confus|erro|errou|mistake|trouble|duvida|dúvida|question about|precisa melhorar|needs to improve|needs to work|work on|hesit|travou|esqueceu|forgot|nao lembr|não lembr|pronuncia|pronúncia|pronunciation)/i;
    rels.forEach(function (r) {
      String((r.texto || '') + '\n' + (r.resumo || '')).split(/\n|(?<=[.!?])\s+/).forEach(function (f) {
        f = f.replace(/^[\s•*\-–]+/, '').trim();
        if (f.length > 25 && f.length < 260 && re.test(f) && out.indexOf(f) < 0) out.push(f);
      });
    });
    return out.slice(0, 8);
  }
  function palavrasChave(rels, aulas, nome) {
    var c = {}, forma = {}, fora = {};
    norm(nome).split(/\s+/).forEach(function (w) { fora[w] = 1; });
    'fazer ingles english have dela dele estava sobre ainda quando muito bem como aula aulas'.split(' ').forEach(function (w) { fora[w] = 1; });
    var frases = {};
    rels.forEach(function (r) { (r.assuntos || []).forEach(function (t) { var k = norm(t); frases[k] = 1; c[k] = (c[k] || 0) + 4; forma[k] = forma[k] || t; }); });
    var add = function (txt, peso) {
      String(txt || '').toLowerCase().replace(/[^a-zà-ú0-9' \n-]/g, ' ').split(/\s+/).forEach(function (w) {
        var k = norm(w); if (k.length < 4 || STOP[k] || fora[k] || /^\d+$/.test(k)) return;
        if (Object.keys(frases).some(function (f) { return f.indexOf(' ') > 0 && f.split(' ').indexOf(k) >= 0; })) return;   // já está numa frase-assunto
        c[k] = (c[k] || 0) + peso; forma[k] = forma[k] || w;
      });
    };
    rels.forEach(function (r) {   // dos resumos só entram os termos entre aspas (ex.: "schedule", "bring up")
      (String((r.resumo || '') + ' ' + (r.texto || '')).match(/["“]([^"”]{2,30})["”]/g) || []).forEach(function (q) { var t = q.replace(/["“”]/g, '').trim(), k = norm(t); if (k.length < 3 || fora[k]) return; c[k] = (c[k] || 0) + 1; forma[k] = forma[k] || t; });
    });
    aulas.forEach(function (l) { add(l.title, 2); });
    return Object.keys(c).sort(function (x, y) { return c[y] - c[x]; }).slice(0, 22).map(function (w) { return { w: forma[w], n: c[w] }; });
  }

  // junta tudo num objeto "dados" que é salvo junto com o relatório (o relatório antigo continua igual mesmo se a plataforma mudar)
  function analisar(a, X, U, de, ate) {
    var rels = (X.relatorios || []).filter(function (r) { var d = ymd(r.data); return d >= de && d <= ate; }).sort(function (x, y) { return new Date(x.data) - new Date(y.data); });
    var aulas = U.aulas || [], dias = (U.dias || []).filter(function (d) { return d >= de && d <= ate; });
    var prog = U.prog || {}, diasProg = Object.keys(prog).filter(function (d) { return d >= de && d <= ate; });
    var tarefas = diasProg.reduce(function (s, d) { return s + (prog[d] || 0); }, 0);   // fração do checklist do dia
    var quiz = (U.quiz || []), quizPct = quiz.length ? Math.round(100 * quiz.reduce(function (s, q) { return s + q.score / q.total; }, 0) / quiz.length) : null;
    var voc = U.vocab || { vistas: 0, dominadas: 0, lista: [] };
    // horas: estimativa pelas atividades (aula 20 min, checklist completo 30 min, quiz 3 min, palavra revisada 0,3 min, jogo 2 min)
    var min = aulas.length * 20 + tarefas * 30 + quiz.length * 3 + voc.vistas * 0.3 + (U.jogos || 0) * 2 + rels.length * 50;
    var pontos = dias.length * 10 + aulas.length * 10 + (U.comentarios || 0) * 5 + quiz.reduce(function (s, q) { return s + q.score * 2; }, 0) + (U.jogos || 0);
    // habilidades
    var txtAulas = aulas.map(function (l) { return l.title + ' ' + (l.modulo || ''); }).join(' \n ');
    var txtMeet = rels.map(function (r) { return (r.resumo || '') + ' ' + (r.texto || '') + ' ' + (r.assuntos || []).join(' '); }).join(' \n ');
    var hab = {};
    Object.keys(HAB).forEach(function (k) { hab[k] = conta(txtAulas, HAB[k]) * 2 + conta(txtMeet, HAB[k]); });
    hab.Speaking += rels.length * 4;                     // cada encontro ao vivo é fala
    hab.Listening += rels.length * 3 + Math.round(aulas.length * 1.5);   // aula em vídeo = escuta
    hab.Reading += Math.round(voc.vistas / 15) + quiz.length;
    hab.Writing += (U.comentarios || 0) * 2;
    var hmax = Math.max.apply(null, Object.keys(hab).map(function (k) { return hab[k]; }).concat([1]));
    var habPct = {}; Object.keys(hab).forEach(function (k) { habPct[k] = Math.round(100 * hab[k] / hmax); });
    // gramática
    var gram = Object.keys(GRAM).map(function (k) { return { t: k, n: conta(txtAulas, GRAM[k]) + conta(txtMeet, GRAM[k]) }; }).filter(function (x) { return x.n > 0; }).sort(function (x, y) { return y.n - x.n; }).slice(0, 8);
    // inteligências prováveis (pelas atividades)
    var it = { musical: hab.Listening, linguistica: hab.Reading + hab.Writing, logica: quiz.length * 2 + gram.length * 2, corporal: (U.jogos || 0) + rels.length * 2, visual: aulas.length * 2 + voc.vistas / 20, interpessoal: rels.length * 4 + (U.comentarios || 0) * 2, intrapessoal: dias.length + diasProg.length, naturalista: voc.dominadas / 10 };
    var imax = Math.max.apply(null, Object.keys(it).map(function (k) { return it[k]; }).concat([1]));
    var intel = Object.keys(it).map(function (k) { return { k: k, t: INT[k], v: Math.round(100 * it[k] / imax) }; }).sort(function (x, y) { return y.v - x.v; });
    // série semanal (dias ativos, aulas por semana usando o histórico)
    var sem = [], d0 = new Date(de + 'T00:00:00'), d1 = new Date(ate + 'T00:00:00');
    for (var s = new Date(d0); s <= d1; s.setDate(s.getDate() + 7)) {
      var a0 = ymd(s), e0 = new Date(s); e0.setDate(e0.getDate() + 6); var a1 = ymd(e0 > d1 ? d1 : e0);
      sem.push({ de: a0, ate: a1, dias: dias.filter(function (x) { return x >= a0 && x <= a1; }).length, aulas: (U.aulasDia || []).filter(function (x) { return x.d >= a0 && x.d <= a1; }).length, meet: rels.filter(function (r) { var x = ymd(r.data); return x >= a0 && x <= a1; }).length });
    }
    var difs = dificuldades(rels), kw = palavrasChave(rels, aulas, a.nome);
    var proximos = rels.map(function (r) { return r.proximos; }).filter(Boolean);
    // próximo período
    var fraca = Object.keys(habPct).sort(function (x, y) { return habPct[x] - habPct[y]; })[0];
    var dicas = [];
    var diasPer = Math.max(1, Math.round((d1 - d0) / 864e5) + 1), freq = dias.length / diasPer;
    if (freq < 0.4) dicas.push({ t: 'Ritmo', d: '4 dias por semana, 15 minutos já contam.' });
    else dicas.push({ t: 'Ritmo', d: 'Boa constância. Some 1 estudo mais longo por semana.' });
    var DH = { Listening: '10 min de shadowing por dia com música ou série.', Speaking: 'Grave 1 min de áudio por dia respondendo uma pergunta.', Reading: '1 texto curto por dia em voz alta, 5 palavras novas.', Writing: '3 frases por dia no diário com as expressões do encontro.' };
    dicas.push({ t: 'Foco em ' + fraca, d: DH[fraca] });
    if (difs.length) dicas.push({ t: 'Treinar o ponto mais difícil', d: difs[0].replace(/\.$/, '') + '.' });
    else if (quizPct != null && quizPct < 70) dicas.push({ t: 'Quizzes', d: 'Refazer os quizzes abaixo de 70%.' });
    else dicas.push({ t: 'Vocabulário', d: 'Flashcards todo dia, 5 minutos.' });
    return {
      v: 1, aluno: { nome: a.nome, nivel: a.nivel || (U.nivel || ''), foto: X.foto || a.foto || '', intel: X.intelK || '' }, de: de, ate: ate,
      kpi: { encontros: rels.length, dias: dias.length, aulas: aulas.length, tarefas: Math.round(tarefas * 10) / 10, horas: Math.round(min / 6) / 10, pontos: Math.round(pontos), quiz: quizPct, palavras: voc.vistas, dominadas: voc.dominadas, comentarios: U.comentarios || 0, jogos: U.jogos || 0 },
      sem: sem, hab: habPct, habRaw: hab, itRaw: it, gram: gram, intel: intel, kw: kw, difs: difs, proximos: proximos.slice(-3), dicas: dicas,
      encontros: rels.map(function (r) { return { data: r.data, titulo: r.titulo, assuntos: r.assuntos || [], resumo: String(r.resumo || '').slice(0, 300), doc: r.doc_url || '' }; }),
      aulasLista: aulas.slice(0, 40).map(function (l) { return { t: l.title, m: l.modulo || '', q: l.quiz != null ? l.quiz : null }; }),
      palavrasLista: (voc.lista || []).slice(0, 30), conquistas: U.conquistas || [],
      dias: dias
    };
  }

  /* ───────────── gráficos (SVG, hover com tooltip) ───────────── */
  function tip(t) { return ' data-tip="' + esc(t) + '"'; }
  function gLinha(sem, ant, nPrev) {   // semanas do período anterior (cinza) + deste período (azul) + previsão (tracejado)
    var A = (ant || []).map(function (x) { return { de: x.de, v: x.dias, k: 'a', s: x }; }), C = sem.map(function (x) { return { de: x.de, v: x.dias, k: 'c', s: x }; });
    var all = A.concat(C), n0 = all.length; if (!n0) return '';
    var nf = nPrev ? Math.min(4, Math.max(1, C.length)) : 0, xs = all.map(function (_, i) { return i; }), ys = all.map(function (p) { return p.v; });
    var mx_ = xs.reduce(function (s, v) { return s + v; }, 0) / n0, my = ys.reduce(function (s, v) { return s + v; }, 0) / n0, num = 0, den = 0;
    xs.forEach(function (x, i) { num += (x - mx_) * (ys[i] - my); den += (x - mx_) * (x - mx_); });
    var sl = den ? num / den : 0, last = C.length ? C[C.length - 1].v : my, F2 = [];
    for (var j = 1; j <= nf; j++) F2.push({ v: Math.max(0, Math.min(7, Math.round((last + sl * j) * 10) / 10)), k: 'f', de: addDias((C.length ? C[C.length - 1].de : all[n0 - 1].de), 7 * j) });
    var pts = all.concat(F2), n = pts.length, W = 440, H = 170, L = 26, B = 22, T = 10;
    var x = function (i) { return L + (n === 1 ? (W - L - 10) / 2 : i * (W - L - 12) / (n - 1)); }, y = function (v) { return T + (H - T - B) * (1 - v / 7); };
    var g = ''; [0, 3.5, 7].forEach(function (v) { g += '<line x1="' + L + '" x2="' + (W - 6) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#ececec"/><text x="' + (L - 5) + '" y="' + (y(v) + 4) + '" font-size="10" fill="#666" text-anchor="end">' + (v === 3.5 ? '' : v) + '</text>'; });
    if (A.length && C.length) g += '<line x1="' + ((x(A.length - 1) + x(A.length)) / 2) + '" x2="' + ((x(A.length - 1) + x(A.length)) / 2) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="#d0d0d0" stroke-dasharray="3 3"/>';
    pts.forEach(function (p, i) { if (n <= 9 || i % 2 === 0) g += '<text x="' + x(i) + '" y="' + (H - 6) + '" font-size="10" fill="#666" text-anchor="middle">' + esc(dataEN(p.de + 'T12:00:00', { day: 'numeric', month: 'short' })) + '</text>'; });
    var linha = function (arr, off, cor, dash) { return arr.length ? '<polyline points="' + arr.map(function (p, i) { return x(i + off) + ',' + y(p.v); }).join(' ') + '" fill="none" stroke="' + cor + '" stroke-width="2" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>' : ''; };
    var ponte = C.length && F2.length ? [C[C.length - 1]].concat(F2) : [];
    var pontos = pts.map(function (p, i) {
      var cor = p.k === 'a' ? '#a8aeb9' : '#257de0', t = p.k === 'f' ? 'Previsão, semana de ' + dataEN(p.de + 'T12:00:00', { day: 'numeric', month: 'short' }) + ': ~' + p.v + ' dias' : (p.k === 'a' ? 'Período anterior' : 'Este período') + ', semana de ' + dataEN(p.de + 'T12:00:00', { day: 'numeric', month: 'short' }) + ': ' + p.v + ' dias ativos · ' + p.s.aulas + ' aulas';
      return '<circle cx="' + x(i) + '" cy="' + y(p.v) + '" r="4" fill="' + (p.k === 'f' ? '#fff' : cor) + '" stroke="' + (p.k === 'f' ? '#257de0' : '#fff') + '" stroke-width="2"/><rect x="' + (x(i) - 14) + '" y="' + T + '" width="28" height="' + (H - T - B) + '" fill="transparent"' + tip(t) + '/>';
    }).join('');
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%">' + g + linha(A, 0, '#a8aeb9') + linha(C, A.length, '#257de0') + linha(ponte, A.length + C.length - 1, '#257de0', 1) + pontos + '</svg>' +
      '<div class="rp-leg">' + (A.length ? '<span><i style="background:#a8aeb9"></i>Período anterior</span>' : '') + '<span><i style="background:#257de0"></i>Este período</span>' + (nf ? '<span><i style="background:#fff;border:1.5px dashed #257de0"></i>Previsão</span>' : '') + '</div>';
  }
  function gComp(R) {   // anterior x este período x previsão, cada métrica na sua escala
    var P = R.ant, V = R.prev || {}, k = R.kpi;
    var it = [['Dias ativos', P.kpi.dias, k.dias, V.dias, ''], ['Aulas', P.kpi.aulas, k.aulas, V.aulas, ''], ['Encontros', P.kpi.encontros, k.encontros, V.encontros, ''], ['Horas', P.kpi.horas, k.horas, V.horas, 'h']];
    var W = 440, H = 170, B = 34, T = 16, gw = (W - 10) / it.length, bw = 22, out = '';
    it.forEach(function (r, i) {
      var mx = Math.max(r[1] || 0, r[2] || 0, r[3] || 0, 1), x0 = 10 + i * gw + (gw - bw * 3 - 8) / 2;
      [[r[1], '#a8aeb9', 'Anterior'], [r[2], '#257de0', 'Este período'], [r[3], '#257de0', 'Previsão']].forEach(function (c, j) {
        var v = c[0] == null ? 0 : c[0], h = Math.max(2, (H - B - T) * v / mx), xx = x0 + j * (bw + 4), yy = H - B - h;
        out += '<rect x="' + xx + '" y="' + yy + '" width="' + bw + '" height="' + h + '" rx="4" fill="' + (j === 2 ? '#d7e6fa' : c[1]) + '"' + (j === 2 ? ' stroke="#257de0" stroke-dasharray="3 2"' : '') + tip(r[0] + ' · ' + c[2] + ': ' + String(v).replace('.', ',') + r[4]) + '/><text x="' + (xx + bw / 2) + '" y="' + (yy - 4) + '" font-size="10" fill="#444" text-anchor="middle">' + String(v).replace('.', ',') + '</text>';
      });
      var d = (r[2] || 0) - (r[1] || 0), cor = d > 0 ? '#008a17' : d < 0 ? '#ec4647' : '#666';
      out += '<text x="' + (10 + i * gw + gw / 2) + '" y="' + (H - 18) + '" font-size="11" font-weight="700" fill="#191919" text-anchor="middle">' + r[0] + '</text><text x="' + (10 + i * gw + gw / 2) + '" y="' + (H - 5) + '" font-size="10" font-weight="700" fill="' + cor + '" text-anchor="middle">' + (d > 0 ? '▲ +' : d < 0 ? '▼ ' : '= ') + (d ? String(Math.round(d * 10) / 10).replace('.', ',') : '') + '</text>';
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%">' + out + '</svg><div class="rp-leg"><span><i style="background:#a8aeb9"></i>Anterior</span><span><i style="background:#257de0"></i>Este período</span><span><i style="background:#d7e6fa;border:1.5px dashed #257de0"></i>Previsão</span></div>';
  }
  function gRosca(hab) {
    var ks = Object.keys(hab), tot = ks.reduce(function (s, k) { return s + Math.max(hab[k], 1); }, 0), R = 70, r = 44, cx = 90, cy = 90, ang = -Math.PI / 2, out = '';
    ks.forEach(function (k, i) {
      var v = Math.max(hab[k], 1) / tot, a2 = ang + v * Math.PI * 2 - 0.03, big = v > 0.5 ? 1 : 0;
      var p = function (rr, aa) { return (cx + rr * Math.cos(aa)).toFixed(1) + ',' + (cy + rr * Math.sin(aa)).toFixed(1); };
      out += '<path d="M' + p(R, ang) + ' A' + R + ',' + R + ' 0 ' + big + ' 1 ' + p(R, a2) + ' L' + p(r, a2) + ' A' + r + ',' + r + ' 0 ' + big + ' 0 ' + p(r, ang) + 'Z" fill="' + COR[i] + '"' + tip(k + ': ' + Math.round(v * 100) + '% da prática') + '/>';
      ang += v * Math.PI * 2;
    });
    var top = ks.slice().sort(function (x, y) { return hab[y] - hab[x]; })[0];
    return '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap"><svg viewBox="0 0 180 180" width="170">' + out + '<text x="90" y="86" text-anchor="middle" font-size="12" fill="#666">Mais praticada</text><text x="90" y="106" text-anchor="middle" font-size="16" font-weight="800" fill="#191919">' + esc(top) + '</text></svg>' +
      '<div class="rp-leg" style="flex-direction:column;gap:6px">' + ks.map(function (k, i) { return '<span><i style="background:' + COR[i] + '"></i>' + esc(k) + ' · <b style="color:#191919">' + Math.round(100 * Math.max(hab[k], 1) / tot) + '%</b></span>'; }).join('') + '</div></div>';
  }
  function gBarras(lista, cor) {   // x.p = valor do período anterior (barra cinza fina)
    var temP = lista.some(function (x) { return x.p != null; }), W = 440, h = temP ? 30 : 26, L = 110, H = lista.length * h + 6;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%">' + lista.map(function (x, i) {
      var w = Math.max(4, (W - L - 50) * x.v / 100), yy = 4 + i * h, d = x.p != null ? x.v - x.p : null;
      return '<text x="' + (L - 8) + '" y="' + (yy + 13) + '" font-size="12" fill="#191919" text-anchor="end">' + esc(x.t) + '</text><rect x="' + L + '" y="' + (yy + 3) + '" width="' + w + '" height="12" rx="4" fill="' + (cor || COR[i % COR.length]) + '"' + tip(x.t + ': ' + x.v + '%' + (x.p != null ? ' (antes ' + x.p + '%)' : '')) + '/>' +
        (x.p != null ? '<rect x="' + L + '" y="' + (yy + 18) + '" width="' + Math.max(2, (W - L - 50) * x.p / 100) + '" height="4" rx="2" fill="#c3c8d1"' + tip(x.t + ' no período anterior: ' + x.p + '%') + '/>' : '') +
        '<text x="' + (L + w + 6) + '" y="' + (yy + 13) + '" font-size="11" fill="' + (d == null ? '#666' : d > 0 ? '#008a17' : d < 0 ? '#ec4647' : '#666') + '" font-weight="' + (d ? 700 : 400) + '">' + (d == null ? x.v + '%' : (d > 0 ? '+' + d : d < 0 ? d : '=')) + '</text>';
    }).join('') + '</svg>' + (temP ? '<div class="rp-leg"><span><i style="background:#257de0"></i>Este período</span><span><i style="background:#c3c8d1"></i>Anterior</span></div>' : '');
  }
  function gRadar(hab, ant) {
    var ks = Object.keys(hab), cx = 110, cy = 105, R = 78, n = ks.length, g = '';
    var p = function (i, v) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return [(cx + R * v * Math.cos(a)).toFixed(1), (cy + R * v * Math.sin(a)).toFixed(1)]; };
    [0.33, 0.66, 1].forEach(function (k) { g += '<polygon points="' + ks.map(function (_, i) { return p(i, k).join(','); }).join(' ') + '" fill="none" stroke="#ececec"/>'; });
    ks.forEach(function (k, i) { var e = p(i, 1), t = p(i, 1.22); g += '<line x1="' + cx + '" y1="' + cy + '" x2="' + e[0] + '" y2="' + e[1] + '" stroke="#ececec"/><text x="' + t[0] + '" y="' + (+t[1] + 4) + '" font-size="12" font-weight="700" fill="#191919" text-anchor="middle">' + esc(k) + '</text>'; });
    var poly = ks.map(function (k, i) { return p(i, Math.max(hab[k], 4) / 100).join(','); }).join(' ');
    var pa = ant ? '<polygon points="' + ks.map(function (k, i) { return p(i, Math.max(ant[k] || 0, 4) / 100).join(','); }).join(' ') + '" fill="none" stroke="#a8aeb9" stroke-width="1.5" stroke-dasharray="4 3"/>' : '';
    return '<svg viewBox="0 0 220 215" width="100%" style="max-width:250px;display:block;margin:0 auto">' + g + pa + '<polygon points="' + poly + '" fill="#00b894" opacity=".22" stroke="#00b894" stroke-width="2"/>' +
      ks.map(function (k, i) { var q = p(i, Math.max(hab[k], 4) / 100); return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="6" fill="#00b894" stroke="#fff" stroke-width="2"' + tip(k + ': ' + hab[k] + (ant ? ' (antes ' + (ant[k] || 0) + ')' : '')) + '/>'; }).join('') + '</svg>' + (ant ? '<div class="rp-leg" style="justify-content:center"><span><i style="background:#00b894"></i>Este período</span><span><i style="background:#fff;border:1.5px dashed #a8aeb9"></i>Anterior</span></div>' : '');
  }
  function gCalor(dias, de, ate) {
    var s = {}; dias.forEach(function (d) { s[d] = 1; });
    var d0 = new Date(de + 'T12:00:00'), d1 = new Date(ate + 'T12:00:00'); d0.setDate(d0.getDate() - d0.getDay());
    var cols = [], c = [], k = 0;
    for (var d = new Date(d0); d <= d1; d.setDate(d.getDate() + 1)) { var y = ymd(d), dentro = y >= de; c.push({ y: y, on: !!s[y], dentro: dentro }); if (c.length === 7) { cols.push(c); c = []; } k++; }
    if (c.length) cols.push(c);
    var sz = 8, gp = 2, W = cols.length * (sz + gp) + 16, H = 7 * (sz + gp) + 2, nomes = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '">' + nomes.map(function (n, i) { return i % 2 ? '<text x="0" y="' + (i * (sz + gp) + 7) + '" font-size="7" fill="#888">' + n + '</text>' : ''; }).join('') +
      cols.map(function (col, ci) { return col.map(function (q, ri) { return '<rect x="' + (12 + ci * (sz + gp)) + '" y="' + (ri * (sz + gp)) + '" width="' + sz + '" height="' + sz + '" rx="2" fill="' + (!q.dentro ? 'transparent' : q.on ? '#008a17' : '#efefef') + '"' + (q.dentro ? tip(dataEN(q.y + 'T12:00:00', { weekday: 'short', day: 'numeric', month: 'short' }) + (q.on ? ': estudou' : ': sem estudo')) : '') + '/>'; }).join(''); }).join('') + '</svg>';
  }

  function gBarrasN(lista, cor) {   // barras com rótulo de texto livre (lab)
    var W = 440, h = 24, L = 130, H = lista.length * h + 4;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%">' + lista.map(function (x, i) {
      var w = Math.max(4, (W - L - 40) * x.v / 100), yy = 2 + i * h;
      return '<text x="' + (L - 8) + '" y="' + (yy + 14) + '" font-size="12" fill="#191919" text-anchor="end">' + esc(x.t) + '</text><rect x="' + L + '" y="' + (yy + 4) + '" width="' + w + '" height="13" rx="4" fill="' + (cor || COR[i % COR.length]) + '"' + tip(x.t + ': ' + x.lab) + '/><text x="' + (L + w + 6) + '" y="' + (yy + 14) + '" font-size="11.5" fill="#666">' + esc(x.lab) + '</text>';
    }).join('') + '</svg>';
  }
  function gAnel(parte, tot, cor, txt) {
    var R = 40, c = 2 * Math.PI * R, f = tot ? Math.min(1, parte / tot) : 0;
    return '<svg viewBox="0 0 100 100" width="92" style="flex:none"><circle cx="50" cy="50" r="' + R + '" fill="none" stroke="#efefef" stroke-width="11"/><circle cx="50" cy="50" r="' + R + '" fill="none" stroke="' + cor + '" stroke-width="11" stroke-linecap="round" stroke-dasharray="' + (c * f).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 50 50)"' + tip(txt) + '/><text x="50" y="55" text-anchor="middle" font-size="17" font-weight="800" fill="#191919">' + Math.round(f * 100) + '%</text></svg>';
  }
  function metas(R) {   // atual x meta do próximo período (simples e motivador)
    var k = R.kpi, V = R.prev || null, sem = Math.max(1, (R.sem || []).length), dSem = Math.round(k.dias / sem * 10) / 10;
    var l = [
      { t: 'Dias de estudo por semana', a: dSem, m: Math.min(7, Math.max(4, Math.ceil(dSem) + 1)), max: 7, c: COR[0], pv: V ? Math.round(V.dias / sem * 10) / 10 : null },
      { t: 'Aulas no período', a: k.aulas, m: k.aulas + Math.max(2, Math.round(k.aulas * 0.25)), c: COR[2], pv: V ? V.aulas : null },
      { t: 'Média nos quizzes', a: k.quiz != null ? k.quiz : 0, m: k.quiz != null ? Math.min(100, Math.max(80, k.quiz + 5)) : 80, max: 100, suf: '%', c: COR[1], pv: V && V.quiz != null ? V.quiz : null }
    ];
    return '<div class="rp-meta">' + l.map(function (x) {
      var mx = x.max || Math.max(x.m, x.a) * 1.15, s = x.suf || '';
      return '<div><b>' + esc(x.t) + '</b> · agora ' + String(x.a).replace('.', ',') + s + ' → meta ' + x.m + s + (x.pv != null ? ' <span style="color:#888">(no ritmo atual: ~' + String(x.pv).replace('.', ',') + s + ')</span>' : '') + '<div class="tr"><i style="width:' + Math.min(100, 100 * x.a / mx).toFixed(1) + '%;background:' + x.c + '"></i><u style="left:' + Math.min(99, 100 * x.m / mx).toFixed(1) + '%"' + tip('Meta: ' + x.m + s) + '></u></div></div>';
    }).join('') + '</div>';
  }
  var IC_AT = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#f47230" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 17h.01"/></svg>';
  function htmlRelatorio(R, nota) {
    var k = R.kpi, per = dataEN(R.de + 'T12:00:00') + ' – ' + dataEN(R.ate + 'T12:00:00');
    var P = R.ant ? R.ant.kpi : null;
    var kp = function (v, t, c, pv, suf) {
      var dl = ''; if (P && pv != null && v != null && v !== '—') { var d = Math.round((parseFloat(v) - pv) * 10) / 10; dl = '<em class="' + (d > 0 ? 'up' : d < 0 ? 'dn' : 'eq') + '"' + tip('Período anterior: ' + String(pv).replace('.', ',') + (suf || '')) + '>' + (d > 0 ? '▲ +' + String(d).replace('.', ',') : d < 0 ? '▼ ' + String(d).replace('.', ',') : '=') + '</em>'; }
      return '<div><b><i style="background:' + c + '"></i>' + esc(String(v).replace('.', ',')) + (suf || '') + '</b><span>' + esc(t) + dl + '</span></div>';
    };
    var gmx = R.gram.length ? R.gram[0].n : 1, gram = R.gram.slice(0, 5).map(function (g) { return { t: g.t, v: Math.round(100 * g.n / gmx), lab: g.n + 'x' }; });
    var h = '<div class="rp"><div class="rp-bar"><button type="button" class="md-b s" data-md="editar">' + IC.doc + 'Editar textos</button><button type="button" class="md-b s p" data-md="salvar-rp" style="display:none">Salvar alterações</button>' + (E.relAtual && E.relAtual.g ? '<button type="button" class="md-b s" data-md="regerar">' + IC.sync + 'Gerar de novo</button>' : '') + '<button type="button" class="md-b s" data-md="imprimir">' + IC.imprimir + 'PDF</button><button type="button" class="md-b s" data-md="fechar-rp">' + IC.fechar + 'Fechar</button></div>' +
      '<div class="rp-cap">' + av({ nome: R.aluno.nome, foto: R.aluno.foto }, 'g') + '<div><p style="margin:0 0 2px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;font-size:10px">Relatório de evolução</p><h1>' + esc(R.aluno.nome) + '</h1><p>' + esc(per) + '</p></div>' + (R.aluno.nivel ? '<span class="tag">Nível ' + esc(R.aluno.nivel) + '</span>' : '') + '</div><div class="rp-in">' +
      '<div class="rp-k">' + kp(k.encontros, 'Encontros', COR[0], P && P.encontros) + kp(k.horas, 'De prática', COR[1], P && P.horas, 'h') + kp(k.aulas, 'Aulas', COR[2], P && P.aulas) + kp(k.dias, 'Dias ativos', COR[5], P && P.dias) + (k.quiz != null ? kp(k.quiz, 'Quizzes', COR[4], P && P.quiz, '%') : kp('—', 'Quizzes', COR[4])) + kp(k.pontos, 'Pontos', COR[3], P && P.pontos) + '</div>' +
      (R.ant ? '<p class="rp-cmp">Comparado com ' + esc(dataEN(R.ant.de + 'T12:00:00', { day: 'numeric', month: 'short' }) + ' – ' + dataEN(R.ant.ate + 'T12:00:00', { day: 'numeric', month: 'short' })) + '</p>' : '') +
      '<h2>Evolução</h2><div class="rp-g"><div class="rp-c"><h3>Ritmo<small>dias ativos por semana</small></h3>' + gLinha(R.sem, R.ant && R.ant.sem, !!R.ant) + '</div>' +
      (R.ant ? '<div class="rp-c"><h3>Antes, agora e previsão</h3>' + gComp(R) + '</div>' : '') +
      '<div class="rp-c rp-cal"><h3>Calendário</h3>' + gCalor(R.dias || [], R.de, R.ate) + '<div class="rp-leg"><span><i style="background:#008a17"></i>Estudou</span><span><i style="background:#efefef"></i>Sem estudo</span></div></div></div>' +
      '<h2>Habilidades</h2><div class="rp-g"><div class="rp-c"><h3>As 4 habilidades</h3>' + gRadar(R.hab, R.ant && R.ant.hab) + '</div><div class="rp-c"><h3>Inteligências estimuladas' + (R.aluno.intel ? '<small>principal: ' + esc(INT[R.aluno.intel] || R.aluno.intel) + '</small>' : '') + '</h3>' + gBarras(R.intel.slice(0, 5).map(function (x) { return { t: x.t, v: x.v, p: R.ant ? (R.ant.intel[x.k] || 0) : null }; })) + '</div></div>' +
      '<h2>Conteúdo</h2><div class="rp-g"><div class="rp-c"><h3>Gramática praticada</h3>' + (gram.length ? gBarrasN(gram, '#6a4ce2') : '<span style="color:#666">Nenhum tema identificado.</span>') + '</div>' +
      '<div class="rp-c"><h3>Vocabulário</h3><div style="display:flex;gap:12px;align-items:center">' + gAnel(k.dominadas, k.palavras, '#00b894', k.dominadas + ' de ' + k.palavras + ' palavras dominadas') + '<div><div style="font-size:11px;color:#666;margin-bottom:6px"><b style="color:#191919;font-size:13px">' + k.dominadas + '</b> dominadas de ' + k.palavras + ' revisadas</div><div class="rp-w">' + R.kw.slice(0, 10).map(function (w) { return '<span>' + esc(w.w) + '</span>'; }).join('') + '</div></div></div></div></div>' +
      '<h2>Pontos de atenção</h2><div class="rp-c">' + (R.difs.length ? '<div class="rp-at">' + R.difs.slice(0, 4).map(function (d, i) { return '<div>' + IC_AT + '<span data-ed="difs:' + i + '">' + esc(d) + '</span></div>'; }).join('') + '</div>' : '<span style="color:#666">Nenhuma dificuldade registrada nos encontros.</span>') + '</div>' +
      '<h2>Como melhorar no próximo período</h2><div class="rp-foco"><div class="rp-nx">' + R.dicas.map(function (d, i) { return '<div><em style="background:' + COR[i] + '">' + (i + 1) + '</em><div><b data-ed="dicaT:' + i + '">' + esc(d.t) + '</b><span data-ed="dicaD:' + i + '">' + esc(d.d) + '</span></div></div>'; }).join('') + '</div>' + metas(R) + '</div>' +
      (R.encontros.length ? '<h2>Encontros ao vivo<span>' + R.encontros.length + '</span></h2><div class="rp-tl">' + R.encontros.map(function (e) { return '<div><b>' + esc(dataEN(e.data, { day: 'numeric', month: 'short' })) + '</b>' + esc((e.assuntos || []).slice(0, 3).join(' · ') || 'Encontro') + '</div>'; }).join('') + '</div>' : '') +
      (R.proximos.length ? '<h2>Combinado nos encontros</h2><div class="rp-c"><div class="rp-at">' + R.proximos.slice(-3).map(function (p) { return '<div><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#257de0" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:1px"><path d="M5 12l5 5L20 7"/></svg><span>' + esc(String(p).split('\n')[0]) + '</span></div>'; }).join('') + '</div></div>' : '') +
      (nota ? '<h2>Recado do professor</h2><div class="rp-prof" data-ed="nota">' + esc(nota) + '</div>' : '<div class="rp-prof" data-ed="nota" data-vazio="1" style="display:none"></div>') +
      '<p class="rp-nota">Horas, habilidades e inteligências são estimativas a partir das atividades na plataforma e dos resumos dos encontros.</p></div></div>';
    return h;
  }
  function lerEdicao() {   // devolve pro objeto o que o professor editou no relatório aberto
    var A = E.relAtual; if (!A) return; var R = A.R;
    [].forEach.call(document.querySelectorAll('#md-rp [data-ed]'), function (el) {
      var k = el.dataset.ed.split(':'), v = el.innerText.trim(), i = +k[1];
      if (k[0] === 'eres') R.resumo = v; else if (k[0] === 'eok') R.ok[i] = v; else if (k[0] === 'etr') R.treinar[i] = v; else if (k[0] === 'convc') R.conv.txt = v; else if (k[0] === 'difs') R.difs[i] = v; else if (k[0] === 'dicaT') R.dicas[i].t = v; else if (k[0] === 'dicaD') R.dicas[i].d = v; else if (k[0] === 'enc') R.encontros[i].resumo = v; else if (k[0] === 'nota') A.nota = v;
    });
    if (R.difs) R.difs = R.difs.filter(Boolean);
  }
  function editar(on) {
    var o = $('md-rp'), rp0 = o.querySelector('.rp'); if (rp0) rp0.classList.toggle('ed', !!on); [].forEach.call(o.querySelectorAll('[data-ed]'), function (el) { el.contentEditable = on ? 'true' : 'false'; el.style.outline = on ? '2px dashed #84b9f3' : ''; el.style.outlineOffset = '3px'; if (el.dataset.vazio) { el.style.display = on ? '' : 'none'; if (on && !el.innerText.trim()) el.setAttribute('placeholder', 'Recado pro aluno'); } });
    var b = o.querySelector('[data-md="salvar-rp"]'), e2 = o.querySelector('[data-md="editar"]'); if (b) b.style.display = on ? '' : 'none'; if (e2) e2.style.display = on ? 'none' : '';
    if (on) tx('Clique nos textos com borda azul pra editar', '#257de0');
  }
  async function salvarEdicao() {
    lerEdicao(); var A = E.relAtual;
    try {
      if (A.tipo !== 'enc' && A.g && F().atualizarGerado) { await F().atualizarGerado(A.g, { dados: A.R, nota_prof: A.nota || null }); A.g.dados = A.R; A.g.nota_prof = A.nota || null; }
      if (A.tipo === 'enc') { if (F().salvarEncontro) await F().salvarEncontro(E.aluno, A.R, A.nota); tx('Alterações salvas', '#10b981'); return mostrarEncontroR(A.R, A.nota); }
      tx('Alterações salvas', '#10b981'); mostrarRelatorio(A.R, A.nota, A.g);
    } catch (e) { tx('Não consegui salvar: ' + (e && e.message || e), '#ef4444'); }
  }
  function addDias(y, n) { var d = new Date(y + 'T12:00:00'); d.setDate(d.getDate() + n); return ymd(d); }
  function periodoAnterior(de, ate) {   // mês inteiro → mês anterior; senão, o mesmo número de dias logo antes
    var d0 = new Date(de + 'T12:00:00'), d1 = new Date(ate + 'T12:00:00'), fimMes = new Date(d1.getFullYear(), d1.getMonth() + 1, 0).getDate();
    if (d0.getDate() === 1 && d1.getDate() === fimMes && de.slice(0, 7) === ate.slice(0, 7)) { var p0 = new Date(d0.getFullYear(), d0.getMonth() - 1, 1), p1 = new Date(d0.getFullYear(), d0.getMonth(), 0); return [ymd(p0), ymd(p1)]; }
    var n = Math.round((d1 - d0) / 864e5) + 1; return [addDias(de, -n), addDias(de, -1)];
  }
  async function analisarComAnterior(a, X, de, ate) {
    var R = analisar(a, X, await F().plataforma(a, de, ate), de, ate), pp = periodoAnterior(de, ate), P = null;
    try { P = analisar(a, X, await F().plataforma(a, pp[0], pp[1]), pp[0], pp[1]); } catch (e) { P = null; }
    if (!P || !(P.kpi.dias || P.kpi.aulas || P.kpi.encontros)) { R.ant = null; return R; }
    var hm = Math.max.apply(null, Object.keys(R.habRaw).map(function (k) { return Math.max(R.habRaw[k], P.habRaw[k] || 0); }).concat([1]));
    var ph = {}; Object.keys(R.habRaw).forEach(function (k) { R.hab[k] = Math.round(100 * R.habRaw[k] / hm); ph[k] = Math.round(100 * (P.habRaw[k] || 0) / hm); });
    var im = Math.max.apply(null, Object.keys(R.itRaw).map(function (k) { return Math.max(R.itRaw[k], P.itRaw[k] || 0); }).concat([1]));
    var pi = {}; R.intel.forEach(function (x) { x.v = Math.round(100 * R.itRaw[x.k] / im); pi[x.k] = Math.round(100 * (P.itRaw[x.k] || 0) / im); });
    R.intel.sort(function (x, y) { return y.v - x.v; });
    R.ant = { de: pp[0], ate: pp[1], kpi: P.kpi, sem: P.sem, hab: ph, intel: pi };
    // previsão do próximo período: segue a tendência (metade da variação), sem passar dos limites
    var pv = function (c, p, mx) { var v = c + (c - p) * 0.5; v = Math.max(0, mx ? Math.min(mx, v) : v); return Math.round(v * 10) / 10; };
    var nd = Math.round((new Date(ate + 'T12:00:00') - new Date(de + 'T12:00:00')) / 864e5) + 1;
    R.prev = { dias: Math.round(pv(R.kpi.dias, P.kpi.dias, nd)), aulas: Math.round(pv(R.kpi.aulas, P.kpi.aulas)), encontros: Math.round(pv(R.kpi.encontros, P.kpi.encontros)), horas: pv(R.kpi.horas, P.kpi.horas), quiz: R.kpi.quiz != null && P.kpi.quiz != null ? Math.round(pv(R.kpi.quiz, P.kpi.quiz, 100)) : R.kpi.quiz };
    return R;
  }
  async function regerar() {
    var A = E.relAtual; if (!A || !A.g || !E.aluno) return;
    try {
      var a = E.aluno, X = E.cache[a.id] || {}, R = await analisarComAnterior(a, X, A.g.de, A.g.ate);
      if (F().atualizarGerado) await F().atualizarGerado(A.g, { dados: R, nota_prof: A.nota || null });
      A.g.dados = R; mostrarRelatorio(R, A.nota, A.g); tx('Relatório gerado de novo', '#10b981');
    } catch (e) { tx('Não consegui gerar de novo: ' + (e && e.message || e), '#ef4444'); }
  }
  function mostrarRelatorio(R, nota, g) {
    E.relAtual = { R: R, nota: nota || '', g: g || null };
    var o = $('md-rp'); if (!o) { o = document.createElement('div'); o.id = 'md-rp'; document.body.appendChild(o); }
    o.innerHTML = htmlRelatorio(R, nota); o.classList.add('on'); o.scrollTop = 0;
  }

  async function gerar() {
    var a = E.aluno, X = E.cache[a.id] || {}, de = ($('md-de') || {}).value, ate = ($('md-ate') || {}).value, nota = (($('md-nota') || {}).value || '').trim();
    if (!de || !ate || de > ate) return tx('Escolha um período válido.', '#ef4444');
    var b = document.querySelector('[data-md="gerar"]'); if (b) { b.disabled = true; b.textContent = 'Gerando…'; }
    try {
      var R = await analisarComAnterior(a, X, de, ate);
      var titulo = 'Relatório ' + (de.slice(0, 7) === ate.slice(0, 7) ? new Date(de + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : dataEN(de + 'T12:00:00') + ' – ' + dataEN(ate + 'T12:00:00'));
      var g = await F().salvarGerado(a, { de: de, ate: ate, titulo: titulo, dados: R, nota_prof: nota || null });
      X.gerados = [g].concat(X.gerados || []); mostrarRelatorio(R, nota, g); tx('Relatório salvo', '#10b981');
      if (E.aba === 'rel') pintarAluno();
    } catch (e) { tx('Não consegui gerar agora: ' + (e && e.message || e), '#ef4444'); }
    if (b) { b.disabled = false; b.innerHTML = IC.graf + 'Gerar relatório'; }
  }


  /* ───────────── relatório de UM encontro (sai das anotações do Gemini + nota de conversação do professor) ───────────── */
  var BOM = /(melhorou|evoluiu|corretamente|conseguiu|ganhou ritmo|entendeu|boa |bom |ótim|otim|bem nas|bem no|segura|fluente|seguidos|sem legenda|acertou|certinh|well|improved|correctly|confident)/i;
  var PRON = /(pron[uú]nci|pronunci|sotaque|accent|som de|sound)/i, VOCN = /(vocabul[aá]rio novo|palavras novas|new words|new vocabulary|aprendeu as palavras|aprendeu)/i;
  // verbos em inglês: forma usada → forma base (irregulares e os mais comuns em aula)
  var VERB = {}; ('be:am,is,are,was,were,been,being|have:have,has,had,having|do:do,does,did,done|go:go,goes,went,gone,going|make:make,makes,made|take:take,takes,took,taken|get:get,gets,got,gotten|send:send,sends,sent|say:say,says,said|tell:tell,tells,told|think:think,thinks,thought|know:know,knows,knew,known|see:see,sees,saw,seen|come:come,comes,came|give:give,gives,gave,given|find:find,finds,found|speak:speak,speaks,spoke,spoken|write:write,writes,wrote,written|meet:meet,meets,met|lead:lead,leads,led|bring:bring,brings,brought|buy:buy,buys,bought|pay:pay,pays,paid|leave:leave,leaves,left|feel:feel,feels,felt|keep:keep,keeps,kept|begin:begin,began,begun|run:run,ran|put:put,puts|set:set,sets|read:read,reads|understand:understand,understood|work:work,works,worked,working|finish:finish,finishes,finished|present:present,presented|ask:ask,asks,asked|answer:answer,answered|need:need,needs,needed|want:want,wants,wanted|plan:plan,planned|start:start,started|deliver:deliver,delivered|manage:manage,managed|call:call,called|help:help,helped|talk:talk,talked|travel:travel,traveled,travelled|live:live,lived|study:study,studied|learn:learn,learned,learnt|use:use,used|try:try,tried|like:like,liked|love:love,loved|open:open,opened|close:close,closed|check:check,checked|share:share,shared|review:review,reviewed|schedule:scheduled|wrap up:wrap up,wrapped up|catch up:catch up,caught up|follow up:follow up,followed up|set up:set up|bring up:bring up,brought up|put off:put off|kick off:kick off,kicked off|look forward:look forward,looking forward').split('|').forEach(function (l) { var p = l.split(':'); p[1].split(',').forEach(function (f) { VERB[f] = p[0]; }); });
  var AUX = { am: 1, is: 1, are: 1, was: 1, were: 1, have: 1, has: 1, had: 1, do: 1, does: 1, did: 1 };
  function linhasNota(r) { return String((r.texto || '') + '\n' + (r.resumo || '')).split(/\n|(?<=[.!?])\s+/).map(function (f) { return f.replace(/^[\s•*\-–]+/, '').replace(/\s*\(\d{1,2}:\d{2}(:\d{2})?\)\s*$/, '').trim(); }).filter(function (f) { return f.length > 12 && !/^(resumo|detalhes|summary|details|pr[oó]ximas etapas.*|next steps)$/i.test(f); }); }
  function semEtapas(r) { return Object.assign({}, r, { texto: String(r.texto || '').split(/\n\s*(pr[oó]ximas etapas|next steps)[^\n]*\n/i)[0] }); }   // o que é tarefa não entra
  function termos(f) { var o = []; String(f).replace(/["“]([^"”]{1,40})["”]/g, function (_, w) { w = w.trim(); if (w.length > 2 && o.indexOf(w) < 0) o.push(w); }); return o; }
  function difsReais(r) { return dificuldades([semEtapas(r)]).filter(function (f) { return !(BOM.test(f) && !/precisa melhorar|ainda|confund|errou|trocou|hesit|travou/i.test(f)); }); }   // linha que só elogia (ex.: pronúncia melhorou) não é ponto de atenção
  function habEnc(r) {
    var t = (r.texto || '') + ' ' + (r.resumo || '') + ' ' + (r.assuntos || []).join(' '), h = {};
    Object.keys(HAB).forEach(function (k) { h[k] = conta(t, HAB[k]) * 2; });
    h.Speaking += 4; h.Listening += 3; return h;
  }
  function pronEnc(r, antes) {   // nota de pronúncia 1–10 a partir das linhas sobre pronúncia; "melhorou" = palavras que ela errava e agora saíram certas
    var ls = linhasNota(semEtapas(r)).filter(function (f) { return PRON.test(f); }); if (!ls.length) return null;
    var err = [], bom = [];
    ls.forEach(function (f) { var t = termos(f).filter(function (w) { return w.length > 2; }); if (BOM.test(f) && !/precisa melhorar|ainda/i.test(f)) bom = bom.concat(t); else err = err.concat(t.length ? t : ['geral']); });
    var antigos = []; (antes || []).forEach(function (x) { linhasNota(semEtapas(x)).filter(function (f) { return PRON.test(f) && !(BOM.test(f) && !/precisa melhorar|ainda/i.test(f)); }).forEach(function (f) { antigos = antigos.concat(termos(f)); }); });
    var melhorou = bom.filter(function (w, i, s) { return s.indexOf(w) === i; }).sort(function (x, y) { return (antigos.indexOf(y) >= 0) - (antigos.indexOf(x) >= 0); });
    var n = 7 + Math.min(melhorou.length, 4) * 0.5 - Math.min(err.filter(function (w) { return w !== 'geral'; }).length || (err.length ? 1 : 0), 6) * 0.5;
    return { nota: Math.max(1, Math.min(10, Math.round(n * 2) / 2)), errou: err.filter(function (w) { return w !== 'geral'; }), melhorou: melhorou };
  }
  function convSugerida(r) {   // sugestão inicial; quem decide a nota é o professor ao concluir
    var ls = linhasNota(semEtapas(r)), ok = ls.filter(function (f) { return BOM.test(f); }).length, tr = difsReais(r).length;
    var n = 7 + Math.min(ok, 4) * 0.5 - Math.min(tr, 4) * 0.5 + (/minutos? seguidos|sem travar|fluente|fluent/i.test(ls.join(' ')) ? 1 : 0);
    return Math.max(1, Math.min(10, Math.round(n)));
  }
  function convComentario(r, nota) {
    var ass = (r.assuntos || []).filter(function (x) { return !GRAM[x] && !/^(speaking|listening|reading|writing|pron[uú]ncia)$/i.test(x); }).slice(0, 2).map(function (x) { return x.toLowerCase(); });
    return (ass.length ? 'Conversa sobre ' + ass.join(' e ') : 'Conversa livre') + ' · ' + (nota >= 8 ? 'tudo certo, com leveza' : nota >= 6 ? 'foi bem, com alguns ajustes' : 'travou um pouco, vamos com calma');
  }
  function verbosEnc(r) {   // verbos falados: lê só o inglês entre aspas e as listas entre parênteses
    var en = [], tt = (r.texto || '') + ' ' + (r.resumo || ''); tt.replace(/["“]([^"”]{1,80})["”]/g, function (_, w) { en.push(w); }); tt.replace(/\(([a-z][a-z ,'’….-]{3,80})\)/gi, function (_, g) { en.push(g); });
    var out = {}, ordem = [];
    en.forEach(function (s) {
      var w = s.toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean);
      for (var i = 0; i < w.length; i++) {
        var dois = w[i] + ' ' + (w[i + 1] || ''), base = VERB[dois] ? dois : null, forma = base ? dois : w[i];
        if (!base) { if (/^(the|a|an|my|your|our|his|her|their)$/.test(w[i - 1] || '')) continue; if (AUX[w[i]] && w[i + 1] && (VERB[w[i + 1]] || /ed$|ing$/.test(w[i + 1]))) continue; if (!VERB[w[i]]) continue; }
        var b = VERB[forma]; if (!out[b]) { out[b] = []; ordem.push(b); } if (out[b].indexOf(forma) < 0) out[b].push(forma); if (base) i++;
      }
    });
    return ordem.map(function (b) { return { b: b, f: out[b].filter(function (f) { return f !== b; }) }; });
  }
  function analisarEncontro(a, X, r, U) {
    var rels = (X.relatorios || []).slice().sort(function (x, y) { return new Date(x.data) - new Date(y.data); }), pos = rels.indexOf(r), ant = pos > 0 ? rels[pos - 1] : null, antes = rels.slice(Math.max(0, pos - 4), pos);
    var rr = semEtapas(r), ls = linhasNota(rr), treinar = difsReais(r).slice(0, 4), ok = ls.filter(function (f) { return BOM.test(f) && treinar.indexOf(f) < 0; }).slice(0, 4);
    // palavras que mais errou: termos citados nas linhas de dificuldade, contando também os últimos encontros
    var errHoje = []; treinar.forEach(function (f) { termos(f).forEach(function (w) { if (errHoje.indexOf(w) < 0) errHoje.push(w); }); });
    var vezes = {}; antes.concat([r]).forEach(function (x) { difsReais(x).forEach(function (f) { termos(f).forEach(function (w) { vezes[w] = (vezes[w] || 0) + 1; }); }); });
    var errou = errHoje.map(function (w) { return { w: w, n: vezes[w] || 1 }; }).sort(function (x, y) { return y.n - x.n; }).slice(0, 8);
    var todos = termos((rr.texto || '') + ' ' + (rr.resumo || ''));
    ((rr.resumo || '') + ' ' + (rr.texto || '')).replace(/\(([a-z][a-z ,'’-]{3,60})\)/gi, function (_, g) { g.split(/,\s*/).forEach(function (w) { w = w.replace(/…|\.\.\./g, '').trim(); if (w && /^[a-z' -]+$/i.test(w) && todos.indexOf(w) < 0) todos.push(w); }); });
    var vocLinha = []; ls.filter(function (f) { return VOCN.test(f); }).forEach(function (f) { vocLinha = vocLinha.concat(termos(f)); });
    var livre = todos.filter(function (w) { return errHoje.indexOf(w) < 0 && !/^[a-z]{1,2}$/i.test(w) && !/\//.test(w) && w.split(/\s+/).length <= 5; });
    var exprs = livre.filter(function (w) { return /\s/.test(w); }).slice(0, 10);
    var velhas = []; antes.forEach(function (x) { velhas = velhas.concat(termos((x.texto || '') + ' ' + (x.resumo || ''))); });
    var novas = vocLinha.filter(function (w) { return !/\s/.test(w); }).concat(livre.filter(function (w) { return !/\s/.test(w) && vocLinha.indexOf(w) < 0; })).filter(function (w, i, s) { return s.indexOf(w) === i && (vocLinha.indexOf(w) >= 0 || velhas.indexOf(w) < 0); }).slice(0, 10);
    var verbos = verbosEnc(rr).slice(0, 12);
    var tx0 = (rr.texto || '') + ' ' + (rr.resumo || '') + ' ' + (r.assuntos || []).join(' ');
    var gram = Object.keys(GRAM).filter(function (k) { return conta(tx0, GRAM[k]) > 0; }).map(function (k) {
      var ex = todos.filter(function (w) { return /\s/.test(w) && (k === 'Present perfect' ? /\b(have|has)\b/i.test(w) : k === 'Past simple' ? /\b\w+ed\b|\b(went|made|sent|took|did)\b/i.test(w) && !/\b(have|has)\b/i.test(w) : k === 'Phrasal verbs' ? VERB[w.toLowerCase()] && /\s/.test(w) : false); }).slice(0, 3);
      return { t: k, ex: ex };
    });
    var temas = (r.assuntos || []).filter(function (x) { return !GRAM[x] && !/^(speaking|listening|reading|writing|pron[uú]ncia|perguntas)$/i.test(x); });
    var h = habEnc(r), hp = ant ? habEnc(ant) : null, mx = Math.max.apply(null, Object.keys(h).map(function (k) { return Math.max(h[k], hp ? hp[k] : 0); }).concat([1]));
    var hab = {}, habA = hp ? {} : null; Object.keys(h).forEach(function (k) { hab[k] = Math.round(100 * h[k] / mx); if (hp) habA[k] = Math.round(100 * hp[k] / mx); });
    var notaDe = function (x) { return x.nota_conv != null ? +x.nota_conv : convSugerida(x); };
    var pron = pronEnc(r, antes), pronA = ant ? pronEnc(ant, rels.slice(Math.max(0, pos - 5), pos - 1)) : null;
    var hist = rels.slice(Math.max(0, pos - 5), pos + 1).map(function (x, j, s) { var p = pronEnc(x, rels.slice(0, rels.indexOf(x))); return { data: x.data, conv: notaDe(x), pron: p ? p.nota : null, eu: x === r }; });
    var conv = r.nota_conv != null ? +r.nota_conv : null, sug = convSugerida(r);
    var nx = null; try { nx = (F().fixos(a, 1) || [])[0] || null; } catch (e) {}
    var ed = r.edicao || {}; if (ed.ok) ok = ed.ok; if (ed.treinar) treinar = ed.treinar;
    return { tipo: 'enc', rid: r.id || null, aluno: { nome: a.nome, nivel: a.nivel || '', foto: X.foto || a.foto || '' }, data: r.data, num: pos + 1, dur: r.dur || null, titulo: r.titulo || '', assuntos: r.assuntos || [], resumo: ed.resumo || String(r.resumo || '').split(/(?<=[.!?])\s+/)[0] || '',
      conv: { nota: conv != null ? conv : sug, prof: conv != null, sug: sug, txt: ed.conv || r.comentario_conv || convComentario(r, conv != null ? conv : sug), ant: ant ? notaDe(ant) : null },
      pron: pron, pronA: pronA ? pronA.nota : null, ok: ok, treinar: treinar, errou: errou, exprs: exprs, novas: novas, verbos: verbos, gram: gram, temas: temas,
      hab: hab, habA: habA, hist: hist,
      ant: ant ? { data: ant.data, ex: termos(semEtapas(ant).texto || '').filter(function (w) { return /\s/.test(w); }).length, nv: termos(semEtapas(ant).texto || '').filter(function (w) { return !/\s/.test(w); }).length, vb: verbosEnc(semEtapas(ant)).length, tr: difsReais(ant).length } : null,
      entre: { dias: ((U && U.dias) || []).length, aulas: ((U && U.aulas) || []).length }, prox: nx ? new Date(nx).toISOString() : null, doc: r.doc_url || '' };
  }
  function gNotas(h) {   // por encontro: nota de conversação (azul) e de pronúncia (roxo), 0–10
    var W = 440, H = 150, B = 22, T = 14, n = h.length, gw = (W - 20) / Math.max(n, 1), bw = Math.min(16, gw / 3), out = '';
    [5, 10].forEach(function (v) { var y = H - B - (H - B - T) * v / 10; out += '<line x1="6" x2="' + (W - 6) + '" y1="' + y + '" y2="' + y + '" stroke="#ececec"/><text x="4" y="' + (y - 3) + '" font-size="9" fill="#aaa">' + v + '</text>'; });
    h.forEach(function (x, i) {
      var cx = 14 + i * gw + gw / 2, a1 = (H - B - T) * x.conv / 10, a2 = x.pron != null ? (H - B - T) * x.pron / 10 : 0, dt = dataEN(x.data, { day: 'numeric', month: 'short' }), op = x.eu ? '' : ' opacity=".45"';
      out += '<rect x="' + (cx - bw - 2) + '" y="' + (H - B - a1) + '" width="' + bw + '" height="' + Math.max(2, a1) + '" rx="3" fill="#257de0"' + op + tip(dt + ': conversação ' + x.conv) + '/>' +
        (x.pron != null ? '<rect x="' + (cx + 2) + '" y="' + (H - B - a2) + '" width="' + bw + '" height="' + Math.max(2, a2) + '" rx="3" fill="#6a4ce2"' + op + tip(dt + ': pronúncia ' + x.pron) + '/>' : '') +
        '<text x="' + cx + '" y="' + (H - 6) + '" font-size="10" fill="' + (x.eu ? '#191919' : '#888') + '" font-weight="' + (x.eu ? 800 : 400) + '" text-anchor="middle">' + esc(dt) + '</text>';
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%">' + out + '</svg><div class="rp-leg"><span><i style="background:#257de0"></i>Conversação</span><span><i style="background:#6a4ce2"></i>Pronúncia</span></div>';
  }
  function anelNota(v, cor, rot) {   // anel 0–10 com a nota no meio
    var r = 26, c = 2 * Math.PI * r, p = Math.max(0, Math.min(10, v)) / 10;
    return '<svg width="68" height="68" viewBox="0 0 68 68"' + tip(rot + ': ' + v + ' de 10') + '><circle cx="34" cy="34" r="' + r + '" fill="none" stroke="#eef0f4" stroke-width="7"/><circle cx="34" cy="34" r="' + r + '" fill="none" stroke="' + cor + '" stroke-width="7" stroke-linecap="round" stroke-dasharray="' + (c * p).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 34 34)"/><text x="34" y="39" text-anchor="middle" font-size="17" font-weight="800" fill="#191919">' + String(v).replace('.', ',') + '</text></svg>';
  }
  function htmlEncontro(R, nota) {
    var A = R.ant, d = new Date(R.data), C = R.conv, P = R.pron;
    var dl = function (v, pv, inv) { if (pv == null || v == null) return ''; var x = Math.round((v - pv) * 10) / 10, bom = inv ? x < 0 : x > 0; return '<em class="' + (x === 0 ? 'eq' : bom ? 'up' : 'dn') + '"' + tip('Encontro anterior: ' + pv) + '>' + (x > 0 ? '▲ +' + String(x).replace('.', ',') : x < 0 ? '▼ ' + String(x).replace('.', ',') : '=') + '</em>'; };
    var kp = function (v, t, c, pv, inv) { return '<div><b><i style="background:' + c + '"></i>' + esc(String(v).replace('.', ',')) + '</b><span>' + esc(t) + dl(typeof v === 'number' ? v : null, pv, inv) + '</span></div>'; };
    var CK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00b894" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="flex:none;margin-top:1px"><path d="M5 12l5 5L20 7"/></svg>';
    var chips = function (l, bg, fg) { return l.length ? '<div class="rp-w">' + l.map(function (w) { return '<span style="background:' + bg + ';color:' + fg + '">' + w + '</span>'; }).join('') + '</div>' : '<span style="color:#888">Nada marcado neste encontro.</span>'; };
    return '<div class="rp"><div class="rp-bar"><button type="button" class="md-b s" data-md="editar">' + IC.doc + 'Editar textos</button><button type="button" class="md-b s p" data-md="salvar-rp" style="display:none">Salvar alterações</button><button type="button" class="md-b s" data-md="imprimir">' + IC.imprimir + 'PDF</button><button type="button" class="md-b s" data-md="fechar-rp">' + IC.fechar + 'Fechar</button></div>' +
      '<div class="rp-cap" style="background:linear-gradient(120deg,#3b2a8f,#6a4ce2 55%,#257de0)">' + av({ nome: R.aluno.nome, foto: R.aluno.foto }, 'g') + '<div><p style="margin:0 0 2px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;font-size:10px">Relatório da mentoria' + (R.num ? ' · nº ' + R.num : '') + '</p><h1>' + esc(R.aluno.nome) + '</h1><p>' + esc(d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) + ' · ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })) + (R.dur ? ' · ' + R.dur + ' min' : '') + (R.prox ? ' · next: ' + esc(new Date(R.prox).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })) : '') + '</p></div>' + (R.aluno.nivel ? '<span class="tag">Nível ' + esc(R.aluno.nivel) + '</span>' : '') + '</div><div class="rp-in">' +
      // nota de conversação em destaque
      '<div class="rp-conv">' + anelNota(C.nota, '#257de0', 'Conversação') + '<div><small>Conversação hoje' + (C.prof ? '' : ' · nota sugerida') + dl(C.nota, C.ant) + '</small><b data-ed="convc">' + esc(C.txt) + '</b>' + (R.resumo ? '<span data-ed="eres">' + esc(R.resumo) + '</span>' : '') + '</div>' +
      (P ? '<div class="rp-pr">' + anelNota(P.nota, '#6a4ce2', 'Pronúncia') + '<div><small>Pronúncia' + dl(P.nota, R.pronA) + '</small>' + (P.melhorou.length ? '<span><b style="color:#008a17">Melhorou:</b> ' + esc(P.melhorou.join(', ')) + '</span>' : '') + (P.errou.length ? '<span><b style="color:#c2410c">Ajustar:</b> ' + esc(P.errou.join(', ')) + '</span>' : '') + '</div></div>' : '') + '</div>' +
      '<div class="rp-k">' + kp(R.exprs.length, 'Expressões', COR[6], A && A.ex) + kp(R.novas.length, 'Palavras novas', COR[2], A && A.nv) + kp(R.verbos.length, 'Verbos falados', COR[0], A && A.vb) + kp(R.errou.length, 'Palavras pra ajustar', COR[1], A && A.tr, 1) + kp(R.gram.length, 'Gramática', COR[3]) + kp(R.entre.dias, 'Dias de estudo antes', COR[5]) + '</div>' +
      (A ? '<p class="rp-cmp">Comparado com a mentoria de ' + esc(dataEN(A.data, { day: 'numeric', month: 'short' })) + '</p>' : '') +
      '<h2>Habilidades e evolução</h2><div class="rp-g"><div class="rp-c"><h3>Habilidades trabalhadas</h3>' + gRadar(R.hab, R.habA) + '</div><div class="rp-c"><h3>Notas por mentoria<small>conversação e pronúncia</small></h3>' + gNotas(R.hist) + '</div></div>' +
      '<h2>Conteúdos trabalhados</h2><div class="rp-g"><div class="rp-c"><h3>Gramática</h3>' + (R.gram.length ? '<div class="rp-gr">' + R.gram.map(function (g) { return '<div><b>' + esc(g.t) + '</b>' + (g.ex.length ? '<span>' + g.ex.map(function (x) { return '<i>' + esc(x) + '</i>'; }).join('') + '</span>' : '') + '</div>'; }).join('') + '</div>' : '<span style="color:#888">Nenhum tema de gramática marcado.</span>') + '</div>' +
      '<div class="rp-c"><h3>Vocabulário' + (R.temas.length ? '<small>' + esc(R.temas.join(' · ')) + '</small>' : '') + '</h3>' + chips(R.novas.map(esc), '#e3f7f1', '#006c50') + '</div></div>' +
      '<h2>Palavras da aula</h2><div class="rp-g3">' +
      '<div class="rp-c"><h3>Mais errou</h3>' + chips(R.errou.map(function (x) { return esc(x.w) + (x.n > 1 ? ' <small style="opacity:.7">×' + x.n + '</small>' : ''); }), '#fdeee5', '#b4400c') + '</div>' +
      '<div class="rp-c"><h3>Expressões aprendidas</h3>' + chips(R.exprs.map(esc), '#ece8fb', '#3b2a8f') + '</div>' +
      '<div class="rp-c"><h3>Verbos falados</h3>' + chips(R.verbos.map(function (v) { return esc(v.b) + (v.f.length ? ' <small style="opacity:.65">' + esc(v.f.join(', ')) + '</small>' : ''); }), '#e6f0fc', '#0e3d7e') + '</div></div>' +
      '<h2>Na conversa</h2><div class="rp-g"><div class="rp-c"><h3>Deu certo</h3><div class="rp-at">' + (R.ok.length ? R.ok.map(function (x, i) { return '<div>' + CK + '<span data-ed="eok:' + i + '">' + esc(x) + '</span></div>'; }).join('') : '<span style="color:#666">—</span>') + '</div></div>' +
      '<div class="rp-c"><h3>Pontos de atenção</h3><div class="rp-at">' + (R.treinar.length ? R.treinar.map(function (x, i) { return '<div>' + IC_AT + '<span data-ed="etr:' + i + '">' + esc(x) + '</span></div>'; }).join('') : '<span style="color:#666">Nada marcado.</span>') + '</div></div></div>' +
      (nota ? '<h2>Recado do professor</h2><div class="rp-prof" data-ed="nota">' + esc(nota) + '</div>' : '<div class="rp-prof" data-ed="nota" data-vazio="1" style="display:none"></div>') +
      '<p class="rp-nota">Gerado ao concluir a mentoria, a partir das anotações do Gemini no Meet e da nota de conversação do professor' + (R.doc ? ' · <a href="' + esc(R.doc) + '" target="_blank" rel="noopener">abrir anotações</a>' : '') + '.</p></div></div>';
  }
  function mostrarEncontroR(R, nota) {
    E.relAtual = { R: R, nota: nota || '', g: null, tipo: 'enc' };
    var o = $('md-rp'); if (!o) { o = document.createElement('div'); o.id = 'md-rp'; document.body.appendChild(o); }
    o.innerHTML = htmlEncontro(R, nota); o.classList.add('on'); o.scrollTop = 0;
  }
  async function abrirEncontro(i) {
    var a = E.aluno, X = E.cache[a.id] || {}, r = (X.relatorios || [])[i]; if (!r) return;
    try {
      var rels = (X.relatorios || []).slice().sort(function (x, y) { return new Date(x.data) - new Date(y.data); }), pos = rels.indexOf(r), ant = pos > 0 ? rels[pos - 1] : null;
      var de = ant ? addDias(ymd(new Date(ant.data)), 1) : addDias(ymd(new Date(r.data)), -7), ate = addDias(ymd(new Date(r.data)), -1), U = null;
      try { U = de <= ate ? await F().plataforma(a, de, ate) : null; } catch (e) { U = null; }
      mostrarEncontroR(analisarEncontro(a, X, r, U), r.nota_prof || '');
    } catch (e) { tx('Não consegui abrir: ' + (e && e.message || e), '#ef4444'); }
  }

  /* ───────────── saída da sala: concluir a mentoria (gera o relatório) ou só sair (dá pra voltar) ───────────── */
  var SAI = { a: null, nota: null, cps: [] };
  function caixaSair() { var o = $('md-sair'); if (!o) { o = document.createElement('div'); o.id = 'md-sair'; document.body.appendChild(o); o.addEventListener('click', function (e) { if (e.target === o) return o.classList.remove('on'); onClick(e); }); } return o; }
  function sair(a) {   // a sala chama EBG_MDASH.sair(aluno) quando o professor aperta "Sair"
    SAI = { a: a || E.aluno, nota: null, cps: [] }; var o = caixaSair();
    o.innerHTML = '<div class="bx"><h3>Sair da sala</h3><p>' + esc(SAI.a ? SAI.a.nome : 'Mentoria') + '</p>' +
      '<button type="button" class="op" data-md="sair-concluir"><span class="ic" style="background:#e3f7f1">' + IC.check + '</span><div><b>Concluir mentoria</b><span>Fecha a aula e gera o relatório automático</span></div></button>' +
      '<button type="button" class="op" data-md="sair-so"><span class="ic" style="background:#eef0f4">' + IC.voltar + '</span><div><b>Só sair da sala</b><span>A mentoria continua aberta, dá pra voltar</span></div></button></div>';
    o.classList.add('on');
  }
  function formConcluir() {
    var o = caixaSair(), CPS = ['Tudo certo', 'Leveza', 'Muito engajado(a)', 'Evoluiu bem', 'Travou um pouco', 'Cansado(a) hoje'];
    o.innerHTML = '<div class="bx"><h3>Concluir mentoria</h3><p>Sua nota pra conversação de hoje entra no relatório de ' + esc(SAI.a ? SAI.a.nome.split(' ')[0] : 'aluno') + '.</p>' +
      '<label>Conversação</label><div class="nt">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<button type="button" data-md="sair-nota" data-n="' + n + '">' + n + '</button>'; }).join('') + '</div>' +
      '<label>Como foi</label><div class="cp">' + CPS.map(function (c) { return '<button type="button" data-md="sair-chip">' + esc(c) + '</button>'; }).join('') + '</div>' +
      '<textarea id="md-sair-tx" placeholder="Conversamos sobre…"></textarea>' +
      '<div class="rd"><button type="button" class="md-b" data-md="sair-volta">Voltar</button><button type="button" class="md-b p" data-md="sair-ok">' + IC.graf + 'Concluir e gerar relatório</button></div></div>';
  }
  async function concluirOk() {
    if (!SAI.nota) return tx('Escolha a nota de conversação.', '#ef4444');
    var t = ($('md-sair-tx').value || '').trim(), com = SAI.cps.join(', ') + (t ? (SAI.cps.length ? ' · ' : '') + t : '');
    caixaSair().classList.remove('on');
    try {
      var r = F().concluir ? await F().concluir(SAI.a, { nota_conv: SAI.nota, comentario_conv: com || null }) : null;
      if (r && r.relatorio != null) { tx('Mentoria concluída. Relatório gerado.', '#10b981'); return r.abrir ? r.abrir() : null; }
      tx('Mentoria concluída. O relatório sai quando as anotações do Meet chegarem.', '#10b981');
    } catch (e) { tx('Não consegui concluir: ' + (e && e.message || e), '#ef4444'); }
  }

  /* ───────────── eventos ───────────── */
  function onClick(e) {
    var t = e.target.closest('[data-md]'); if (!t) return;
    var k = t.dataset.md, a = E.aluno;
    if (k === 'sair') return fechar();
    if (k === 'painel') { E.aluno = null; return pintarPainel(); }
    if (k === 'aluno') return abrirAluno(t.dataset.id);
    if (k === 'minhasala') return F().minhaSala();
    if (k === 'gerenciar') { fechar(); return F().gerenciar(); }
    if (k === 'aba') { E.aba = t.dataset.t; return pintarAluno(); }
    if (k === 'filtro') { E.filtro = t.dataset.f; return pintarAluno(); }
    if (k === 'entrar' && a) return F().entrar(a);
    // um clique direto na sala do aluno (sem abrir a ficha)
    if (k === 'entrar-dir') { var ad = (F().dados().alunos || []).filter(function (x) { return x.id === t.dataset.id; })[0]; if (ad) return F().entrar(ad); return; }
    if (k === 'link' && a) return F().link(a);
    if (k === 'gerar') return gerar();
    if (k === 'ver') { var g = ((E.cache[a.id] || {}).gerados || []).filter(function (x) { return String(x.id) === t.dataset.g; })[0]; if (g) mostrarRelatorio(g.dados, g.nota_prof, g); return; }
    if (k === 'fechar-rp') return $('md-rp').classList.remove('on');
    if (k === 'imprimir') return window.print();
    if (k === 'editar') return editar(true);
    if (k === 'salvar-rp') return salvarEdicao();
    if (k === 'regerar') return regerar();
    if (k === 'rel-enc') return abrirEncontro(+t.dataset.i);
    if (k === 'concluir') return sair(a);
    if (k === 'sair-concluir') return formConcluir();
    if (k === 'sair-volta') return sair(SAI.a);
    if (k === 'sair-so') { caixaSair().classList.remove('on'); if (F().sairSala) F().sairSala(SAI.a); return tx('Você saiu da sala. A mentoria continua aberta.', '#257de0'); }
    if (k === 'sair-nota') { SAI.nota = +t.dataset.n; [].forEach.call(t.parentNode.children, function (b) { b.classList.toggle('on', b === t); }); return; }
    if (k === 'sair-chip') { var c = t.textContent, i = SAI.cps.indexOf(c); if (i < 0) SAI.cps.push(c); else SAI.cps.splice(i, 1); t.classList.toggle('on', i < 0); return; }
    if (k === 'sair-ok') return concluirOk();
    if (k === 'recado' && a) {
      var v = ($('md-rc').value || '').trim(); if (!v) return tx('Escreva o recado primeiro.', '#ef4444');
      return F().recado(a, v).then(function (r) { var X = E.cache[a.id]; X.recados = [r].concat(X.recados || []); tx('Recado salvo pra ' + a.nome, '#10b981'); pintarAluno(); }, function (er) { tx('Não consegui salvar: ' + (er && er.message || er), '#ef4444'); });
    }
    if (k === 'whats' && a) { var w = String(a.whatsapp || '').replace(/\D/g, ''), m = ($('md-rc').value || '').trim(); if (w.length <= 11) w = '55' + w; window.open('https://wa.me/' + w + (m ? '?text=' + encodeURIComponent(m) : ''), '_blank', 'noopener'); }
  }
  function onInput(e) {
    if (e.target.id === 'md-q') { E.busca = e.target.value; var p = e.target.selectionStart; pintarPainel(); var q = $('md-q'); q.focus(); q.setSelectionRange(p, p); }
    if (e.target.id === 'md-q2') { E.busca2 = e.target.value; var p2 = e.target.selectionStart; pintarAluno(); var q2 = $('md-q2'); q2.focus(); q2.setSelectionRange(p2, p2); }
  }
  function onChange(e) {
    if (e.target.id !== 'md-pm') return; var v = e.target.value; if (!v) return;
    var de = $('md-de'), ate = $('md-ate');
    if (v === 'tudo') { var a = E.aluno, ini = a.inicio ? String(a.inicio).slice(0, 7) + '-01' : ((E.cache[a.id] || {}).usuario || {}).created_at; de.value = ini ? ymd(ini.length === 10 ? ini + 'T12:00:00' : ini) : '2026-01-01'; ate.value = ymd(new Date()); return; }
    var d = new Date(v + 'T12:00:00'), f = new Date(d.getFullYear(), d.getMonth() + 1, 0); de.value = ymd(d); ate.value = ymd(f);
  }
  function onHover(e) {
    var t = e.target.closest && e.target.closest('[data-tip]'), b = $('rp-tip');
    if (!t) { if (b) b.style.display = 'none'; return; }
    if (!b) { b = document.createElement('div'); b.id = 'rp-tip'; b.className = 'rp-tip'; document.body.appendChild(b); }
    b.textContent = t.getAttribute('data-tip'); b.style.display = 'block'; b.style.left = Math.min(e.clientX + 12, innerWidth - 240) + 'px'; b.style.top = (e.clientY + 14) + 'px';
  }
  function onKey(e) { if (e.key === 'Escape') { var o = $('md-rp'); if (o && o.classList.contains('on')) o.classList.remove('on'); } }

  function abrir() {
    if (!F()) return false;
    css();
    var R = $('md-root'); if (!R) { R = document.createElement('div'); R.id = 'md-root'; document.body.appendChild(R); R.addEventListener('click', onClick); R.addEventListener('input', onInput); R.addEventListener('change', onChange); document.addEventListener('click', function (e) { if (e.target.closest('#md-rp')) onClick(e); }); document.addEventListener('mousemove', onHover); document.addEventListener('keydown', onKey); }
    R.classList.add('on'); document.documentElement.style.overflow = 'hidden'; E.aberto = true;
    if (E.aluno) pintarAluno(); else pintarPainel();
    return true;
  }
  function fechar() { var R = $('md-root'); if (R) R.classList.remove('on'); document.documentElement.style.overflow = ''; E.aberto = false; if (F().aoFechar) F().aoFechar(); }

  window.EBG_MDASH = { abrir: abrir, fechar: fechar, repintar: function () { if (E.aberto) { if (E.aluno) pintarAluno(); else pintarPainel(); } }, _analisar: analisar, _comparar: analisarComAnterior, _html: htmlRelatorio, _enc: analisarEncontro, _htmlEnc: htmlEncontro, encontro: abrirEncontro, sair: sair, aluno: abrirAluno, gerar: gerar };
})();
