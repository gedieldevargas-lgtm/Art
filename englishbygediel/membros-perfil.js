/* Meu perfil: topo da gaveta (menu) + painel do perfil. Toda foto do próprio aluno leva pra cá. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var U = null, posts = null, desde = null, curt = {}, conq = [];
  var sb = function () { return window._sb; };
  var MF = { maratona: [0.5005, 0.5009, 0.3942], eom: [0.4971, 0.4982, 0.3988], genio: [0.4974, 0.5004, 0.3949], inteligente: [0.4979, 0.4982, 0.396], gratis: [0.5, 0.4983, 0.41], professor: [0.5, 0.4983, 0.41] };
  var NOME = { gratis: '🌱 Grátis', inteligente: '🧠 Inteligente', genio: '⭐ Gênio', eom: '📖 English on Mission', maratona: '🏁 Maratona', professor: '🎓 Professor' };
  /* moldura 3D em volta da foto: a cor/emblema vem do plano */
  var PRI = ['professor', 'genio', 'maratona', 'inteligente', 'eom', 'gratis'];
  function lista(pl) { var a = Array.isArray(pl) ? pl : String(pl || '').split(','); a = a.map(function (x) { return x.trim(); }).filter(function (x) { return MF[x]; }); return PRI.filter(function (x) { return a.indexOf(x) >= 0; }); }
  window.EBG_MOLDURA = { nomes: NOME, lista: lista, cerca: function (core, plano) {
    var l = lista(plano); if (!l.length) return core;
    var sel = l, n = sel.length;
    var em = sel.map(function (x, i) { var a = (135 + (i - (n - 1) / 2) * 40) * Math.PI / 180; return '<img class="mf-s" src="img/planos/' + x + '.webp?v=1" alt="' + (NOME[x] || x) + '" title="' + (NOME[x] || x) + '" style="left:' + (50 + 50 * Math.sin(a)).toFixed(1) + '%;top:' + (50 - 50 * Math.cos(a)).toFixed(1) + '%">'; }).join('');
    return '<span class="mf" data-pl="' + l[0] + '">' + core + em + '</span>'; } };
  function prof() { return !!(window._isAdmin || ((window.EBG_ACESSO || {}).estado || {}).admin); }
  function plano() { if (prof()) return 'professor'; var l = window.EBG_ACESSO && EBG_ACESSO.planos ? EBG_ACESSO.planos() : null; return l && l.length ? l.join(',') : (window.EBG_ACESSO && EBG_ACESSO.plano ? EBG_ACESSO.plano() : null); }
  window.EBG_MOLDURA.meus = plano;
  var salvou = null;
  async function salvarPlano() {
    var pl = plano(); if (!pl || !U || salvou === pl || !sb()) return;
    try { var r = await sb().from('mi_perfis').update({ plano: pl }).eq('user_id', U.id); if (!r.error) salvou = pl; else salvou = pl; } catch (e) {}
  }

  function css() {
    if ($('mi-perfil-css')) return;
    var s = document.createElement('style'); s.id = 'mi-perfil-css';
    s.textContent =
      '.mf{position:relative;display:inline-flex;flex:none;align-self:flex-start;width:fit-content;height:fit-content;line-height:0;margin:4px;border-radius:50%;--c:#94a3b8}.mf[data-pl=inteligente]{--c:#5b7bff}.mf[data-pl=genio]{--c:#f5b301}.mf[data-pl=eom]{--c:#22c55e}.mf[data-pl=maratona]{--c:#ef4444}.mf[data-pl=professor]{--c:#a855f7}' +
      '.mf::before,.mf::after{content:"";position:absolute;inset:-3px;border-radius:50%;pointer-events:none}' +
      '.mf::before{border:1.5px solid var(--c);opacity:.55}' +
      '.mf::after{padding:1.5px;background:conic-gradient(from 0deg,transparent 0 62%,var(--c) 82%,#fff 92%,transparent 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:mfgira 4.5s linear infinite;filter:drop-shadow(0 0 3px var(--c))}' +
      '.mf[data-pl=genio]::after{animation-duration:3.2s;filter:drop-shadow(0 0 5px var(--c))}' +
      '.pf-po{cursor:pointer;transition:transform .15s,box-shadow .15s}.pf-po:hover{transform:translateY(-1px);box-shadow:var(--shadow-md)}#pf-lb{position:fixed;inset:0;z-index:9500;background:rgba(5,6,10,.88);display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(6px)}#pf-lb .bx{max-width:min(920px,100%);max-height:100%;overflow:auto;background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:14px;display:flex;flex-direction:column;gap:10px}#pf-lb img,#pf-lb video{max-width:100%;max-height:72vh;object-fit:contain;border-radius:12px;align-self:center}#pf-lb .tx{font-size:14.5px;line-height:1.5;white-space:pre-wrap;word-break:break-word}#pf-lb .mt{font-size:12.5px;color:var(--fg3);font-weight:700}#pf-lb .x{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:14px;width:38px;height:38px;border:0;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;font-size:20px;cursor:pointer}' +
      '.mf-s{position:absolute;width:max(15px,36%);height:auto;aspect-ratio:1;transform:translate(-50%,-50%);object-fit:contain;filter:drop-shadow(0 1px 3px rgba(0,0,0,.55));pointer-events:none;z-index:2}' +
      '@keyframes mfgira{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.mf::after{animation:none}}' +
      '#mi-meuperfil{display:flex;align-items:center;gap:11px;margin:10px 10px 4px;padding:10px 12px;border-radius:14px;background:var(--card,rgba(255,255,255,.05));border:1px solid var(--border);cursor:pointer}' +
      '#mi-meuperfil .mf{margin:4px 6px 4px 4px}#mi-meuperfil .pa{width:34px;height:34px;border-radius:50%;flex:none;overflow:hidden;background:var(--accent);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;border:0}' +
      '#mi-meuperfil .pa img{width:100%;height:100%;object-fit:cover}' +
      '#mi-meuperfil .pn{font-weight:800;font-size:14px;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
      '#mi-meuperfil .ps{font-size:11.5px;color:var(--fg3)}' +
      '#mi-meuperfil:hover{border-color:var(--accent)}@media(max-width:680px){#nav-config{justify-content:flex-start!important}}' +
      '#pane-perfil .pf{max-width:640px;margin:0 auto;display:flex;flex-direction:column;gap:16px;padding-bottom:90px}' +
      '#pane-perfil .pf-top{display:flex;gap:18px;align-items:center}' +
      '#pane-perfil .pf .mf{margin:6px}#pane-perfil .pf-ava{width:92px;height:92px;border-radius:50%;flex:none;overflow:hidden;background:var(--accent);color:#fff;font-size:34px;font-weight:800;display:flex;align-items:center;justify-content:center;border:0}' +
      '#pane-perfil .pf-ava img{width:100%;height:100%;object-fit:cover}' +
      '#pane-perfil .pf-nm{font-size:20px;font-weight:800}' +
      '#pane-perfil .pf-tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}' +
      '#pane-perfil .pf-tag{font-size:12px;font-weight:700;padding:3px 10px;border-radius:99px;background:var(--card,rgba(255,255,255,.06));border:1px solid var(--border)}' +
      '#pane-perfil .pf-st{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}' +
      '#pane-perfil .pf-st div{text-align:center;padding:12px 6px;border-radius:14px;background:var(--card,rgba(255,255,255,.05));border:1px solid var(--border)}' +
      '#pane-perfil .pf-st b{display:block;font-size:20px}#pane-perfil .pf-st span{font-size:11.5px;color:var(--fg3)}' +
      '#pane-perfil h3{font-size:15px;font-weight:800;margin-bottom:8px}' +
      '#pane-perfil .pf-po{display:flex;gap:10px;padding:8px;border-radius:12px;background:var(--card,rgba(255,255,255,.05));border:1px solid var(--border);font-size:13px;margin-bottom:6px;align-items:center}' +
      '#pane-perfil .pf-po .th{width:64px;height:64px;border-radius:10px;overflow:hidden;flex:none;background:var(--surface2);display:flex;align-items:center;justify-content:center;font-size:22px}#pane-perfil .pf-po .th img{width:100%;height:100%;object-fit:cover}' +
      '#pane-perfil .pf-po .tx{min-width:0;flex:1}#pane-perfil .pf-po .tx>div:first-child{overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;word-break:break-word}#pane-perfil .pf-po .mt{font-size:11.5px;color:var(--fg3);margin-top:3px;font-weight:700}' +
      '#pane-perfil .pf-po img{max-width:100%;border-radius:10px;margin-top:8px;display:block}' +
      '#pane-perfil .pf-cq{display:grid;grid-template-columns:repeat(auto-fill,minmax(56px,1fr));gap:10px 8px;justify-items:center}#pane-perfil .pf-c{appearance:none;background:none;border:0;padding:0;margin:0;cursor:pointer;width:100%;max-width:64px;aspect-ratio:1;display:flex;align-items:center;justify-content:center;transition:transform .15s}#pane-perfil .pf-c:hover{transform:scale(1.1)}#pane-perfil .pf-c img{width:100%;height:100%;object-fit:contain}#pane-perfil .pf-c.off img{filter:grayscale(1);opacity:.4}@media(max-width:600px){#pane-perfil .pf-cq{grid-template-columns:repeat(5,1fr)}}#cq-lb{position:fixed;inset:0;z-index:9500;background:rgba(5,6,10,.88);display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(6px)}#cq-lb .bx{width:min(340px,100%);background:var(--surface);color:var(--fg);border-radius:20px;padding:22px 20px 20px;text-align:center;position:relative;display:flex;flex-direction:column;align-items:center;gap:10px}#cq-lb .bk{position:absolute;left:10px;top:10px;appearance:none;border:0;background:none;color:var(--fg2,var(--fg));font-size:22px;line-height:1;cursor:pointer;padding:6px 10px}#cq-lb img{width:120px;height:120px;object-fit:contain}#cq-lb img.off{filter:grayscale(1);opacity:.45}#cq-lb h4{margin:0;font-size:18px}#cq-lb p{margin:0;font-size:14px;color:var(--fg2,var(--fg))}#cq-lb .st{font-size:12.5px;font-weight:700;color:var(--fg3,var(--fg))}#cq-lb .fl{font-size:13px;font-weight:700;color:#d98a00}' +
      '#pane-perfil .pf-ed{font-size:12.5px;font-weight:700;color:var(--accent);background:none;border:none;cursor:pointer;padding:0;margin-top:6px}';
    document.head.appendChild(s);
  }
  function foto() { var p = window.EBG_FOTO && EBG_FOTO.perfil && EBG_FOTO.perfil(); return (p && p.status !== 'rejeitada' && p.foto) || (U && (U.user_metadata || {}).avatar_url) || ''; }
  function nome() { return U ? ((U.user_metadata || {}).full_name || (U.user_metadata || {}).name || (U.email || '').split('@')[0]) : ''; }
  function avaHtml() { var f = foto(); return f ? '<img src="' + esc(f) + '" alt="">' : esc((nome() || 'A').charAt(0).toUpperCase()); }

  function gaveta() {
    var sbar = document.querySelector('.sidebar'); if (!sbar) return;
    var b = $('mi-meuperfil');
    if (!b) {
      b = document.createElement('div'); b.id = 'mi-meuperfil'; b.setAttribute('role', 'button'); b.setAttribute('tabindex', '0');
      var lg = sbar.querySelector('.sidebar-logo'); if (lg) lg.insertAdjacentElement('afterend', b); else sbar.insertBefore(b, sbar.firstChild);
    }
    var pa = '<div class="pa">' + avaHtml() + '</div>'; if (plano()) pa = EBG_MOLDURA.cerca(pa, plano());
    b.innerHTML = pa + '<div style="min-width:0"><div class="pn">' + esc(nome() || 'Meu perfil') + '</div><div class="ps">' + (prof() ? '🎓 Professor' : 'Meu perfil') + '</div></div>';
  }
  function abrir() {
    var m = document.querySelector('.sidebar'); if (m) m.classList.remove('mi-open'); var sh = $('mi-shade'); if (sh) sh.classList.remove('on');
    if (!$('pane-perfil')) montar();
    window.goTo('perfil', null);
  }
  function montar() {
    var home = $('pane-home'); if (!home || $('pane-perfil')) return;
    var p = document.createElement('div'); p.className = 'pane'; p.id = 'pane-perfil'; home.parentNode.appendChild(p);
    if (window.TITLES) TITLES.perfil = 'Meu perfil';
  }
  function tempo(d) {
    var ini = new Date(d); if (isNaN(ini)) return ''; var m = Math.floor((Date.now() - ini) / 2629800000);
    if (m < 1) { var dd = Math.max(1, Math.floor((Date.now() - ini) / 86400000)); return dd + (dd === 1 ? ' dia' : ' dias'); }
    if (m < 12) return m + (m === 1 ? ' mês' : ' meses'); var a = Math.floor(m / 12), r = m % 12;
    return a + (a === 1 ? ' ano' : ' anos') + (r ? ' e ' + r + (r === 1 ? ' mês' : ' meses') : '');
  }
  async function carregar() {
    if (!U || !sb()) return;
    try { var q = await sb().from('mi_perfis').select('aluno_desde').eq('user_id', U.id).maybeSingle(); desde = (q.data && q.data.aluno_desde) || null; } catch (e) {}
    if (!desde) {
      var cs = ((window.EBG_ACESSO || {}).estado || {}).compras || [], ds = cs.map(function (c) { return c.created_at; }).filter(Boolean).sort();
      desde = ds[0] || U.created_at || null;
    }
    try { var r = await sb().from('mi_feed_posts').select('*').eq('user_id', U.id).order('criado', { ascending: false }).limit(30); posts = r.data || []; } catch (e) { posts = []; }
    try { var cq = await sb().from('mi_conquistas').select('badge,concedido_em').eq('user_id', U.id); conq = cq.data || []; } catch (e) { conq = []; }
    curt = {}; try { var ids = posts.map(function (x) { return x.id; }); if (ids.length) { var lk = await sb().from('mi_feed_likes').select('post_id').in('post_id', ids); (lk.data || []).forEach(function (l) { curt[l.post_id] = (curt[l.post_id] || 0) + 1; }); } } catch (e) {}
    desenhar();
  }
  function desenhar() {
    var el = $('pane-perfil'); if (!el) return;
    var e = (window.MI_APP && MI_APP.eu && MI_APP.eu()) || {};
    var tags = prof() ? '<span class="pf-tag">🎓 Professor</span><span class="pf-tag">Usuário da plataforma</span>' : ((e.nivel ? '<span class="pf-tag">' + (/^[abc][12]$/i.test(e.nivel) ? '<img src="img/selos/' + e.nivel.toLowerCase() + '.webp?v=1" alt="" style="width:20px;height:20px;object-fit:contain;margin-right:4px">' : '') + esc(e.nivel) + '</span>' : '') + (e.intel ? '<span class="pf-tag">' + e.intel.ic + ' ' + esc(e.intel.nome) + '</span>' : ''));
    var po = (posts || []).map(function (x) {
      var img = x.midia_url && x.midia_tipo === 'imagem' ? '<img src="' + esc(x.midia_url) + '" alt="" loading="lazy">' : (x.midia_tipo === 'youtube' ? '<span class="pf-yt">▶</span>' : (x.midia_url ? '<span class="pf-yt">🎬</span>' : ''));
      var n = curt[x.id] || 0, dt = x.criado ? new Date(x.criado).toLocaleDateString('en-US', { day: 'numeric', month: 'short' }) : '';
      return '<div class="pf-po" data-pid="' + x.id + '" tabindex="0" role="button">' + (img ? '<div class="th">' + img + '</div>' : '') + '<div class="tx"><div>' + esc(x.texto || '') + '</div><div class="mt">' + (n ? '❤️ ' + n : '🤍 0') + (dt ? ' · ' + dt : '') + '</div></div></div>';
    }).join('');
    var big = '<div class="pf-ava">' + avaHtml() + '</div>'; if (plano()) big = EBG_MOLDURA.cerca(big, plano());
    var pn = '';
    el.innerHTML = '<div class="pf"><div class="pf-top">' + big + '<div style="min-width:0"><div class="pf-nm">' + esc(nome()) + '</div><div class="pf-tags">' + (tags || '<span class="pf-tag">Faça o diagnóstico</span>') + '</div>' +
      (desde && !prof() ? '<div style="font-size:12.5px;color:var(--fg3);margin-top:6px">🎓 Aluno há ' + tempo(desde) + '</div>' : '') + '<button type="button" class="pf-ed" data-pf="foto">📷 Trocar foto</button></div></div>' +
      '<div class="pf-st"><div><b>' + ((e.seq && e.seq.n) || 0) + '</b><span>Dias seguidos</span></div><div><b>' + (e.aulas || 0) + '</b><span>Aulas vistas</span></div><div><b>' + (posts ? posts.length : '–') + '</b><span>Posts</span></div></div>' +
      (window.EBG_CONQ ? (function () { var got = {}; conq.forEach(function (c) { got[c.badge] = c.concedido_em || 1; }); var all = EBG_CONQ.CAT, n = all.filter(function (b) { return got[b.id]; }).length;
        return '<div><h3>Achievements ' + n + '/' + all.length + '</h3><div class="pf-cq">' + all.map(function (b) { return '<button type="button" class="pf-c' + (got[b.id] ? '' : ' off') + '" data-cq="' + b.id + '" aria-label="' + esc(b.nome) + '"><img src="img/selos/' + b.id + '.webp?v=1" alt="" loading="lazy"></button>'; }).join('') + '</div></div>'; })() : '') + '<div><h3>Meus posts</h3>' + (po || '<div style="color:var(--fg3);font-size:13px">' + (posts ? 'Você ainda não postou. Conte uma vitória na Comunidade! 💬' : 'Carregando…') + '</div>') + '</div></div>';
  }
  function ytId(u) { var m = String(u || '').match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : (/^[\w-]{11}$/.test(u || '') ? u : ''); }
  function falta(id) {
    var e = (window.MI_APP && MI_APP.eu && MI_APP.eu()) || {}, m, n;
    if ((m = id.match(/^fogo(\d+)$/))) { n = +m[1] - ((e.seq && e.seq.n) || 0); return n > 0 ? 'Faltam ' + n + ' dias seguidos.' : ''; }
    if (id === 'aulas50') { n = 50 - (e.aulas || 0); return n > 0 ? 'Faltam ' + n + ' aulas.' : ''; }
    if ((m = id.match(/^casa(\d+)$/)) && desde) { var d = new Date(desde); if (!isNaN(d)) { n = Math.ceil(+m[1] - (Date.now() - d) / 2629800000); return n > 0 ? 'Faltam ' + n + (n === 1 ? ' mês.' : ' meses.') : ''; } }
    return '';
  }
  function fechaCq() { var l = $('cq-lb'); if (l) l.remove(); }
  function abrirCq(id) {
    var b = window.EBG_CONQ && EBG_CONQ.POR[id]; if (!b) return; fechaCq();
    var g = (conq || []).filter(function (c) { return c.badge === id; })[0], ok = !!g;
    var dt = ok && g.concedido_em ? new Date(g.concedido_em + (String(g.concedido_em).length <= 10 ? 'T12:00:00' : '')).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
    var l = document.createElement('div'); l.id = 'cq-lb';
    l.innerHTML = '<div class="bx"><button type="button" class="bk" aria-label="Back">←</button><img class="' + (ok ? '' : 'off') + '" src="img/selos/' + id + '.webp?v=1" alt=""><h4>' + esc(b.nome) + '</h4><p>' + esc(b.desc || '') + '</p>' +
      (ok ? '<div class="st">✓ ' + (dt || 'Conquistado') + '</div>' : '<div class="fl">' + esc(falta(id) || 'Ainda não conquistado.') + '</div>') + '</div>';
    l.addEventListener('click', function (e) { if (e.target === l || e.target.closest('.bk')) fechaCq(); });
    document.body.appendChild(l);
  }
  function fechaLb() { var l = $('pf-lb'); if (l) l.remove(); }
  function abrirPost(id) {
    var x = (posts || []).filter(function (p) { return String(p.id) === String(id); })[0]; if (!x) return; fechaLb();
    var m = '';
    if (x.midia_url && x.midia_tipo === 'imagem') m = '<img src="' + esc(x.midia_url) + '" alt="">';
    else if (x.midia_tipo === 'youtube' && ytId(x.midia_url)) m = '<iframe referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/' + ytId(x.midia_url) + '" style="width:100%;aspect-ratio:16/9;border:0;border-radius:12px" allowfullscreen></iframe>';
    else if (x.midia_url) m = '<video src="' + esc(x.midia_url) + '" controls playsinline></video>';
    var n = curt[x.id] || 0, dt = x.criado ? new Date(x.criado).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
    var l = document.createElement('div'); l.id = 'pf-lb';
    l.innerHTML = '<button type="button" class="x" aria-label="Fechar">✕</button><div class="bx">' + m + '<div class="tx">' + esc(x.texto || '') + '</div><div class="mt">' + (n ? '❤️ ' + n : '🤍 0') + (dt ? ' · ' + dt : '') + '</div></div>';
    l.addEventListener('click', function (e) { if (e.target === l || e.target.closest('.x')) fechaLb(); });
    document.body.appendChild(l);
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { fechaLb(); fechaCq(); } if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('pf-po')) { e.preventDefault(); abrirPost(e.target.dataset.pid); } });
  document.addEventListener('click', function (ev) {
    var cqb = ev.target.closest('#pane-perfil .pf-c'); if (cqb) { abrirCq(cqb.dataset.cq); return; }
    var po = ev.target.closest('#pane-perfil .pf-po'); if (po) { abrirPost(po.dataset.pid); return; }
    if (ev.target.closest('#mi-meuperfil') || ev.target.closest('[data-meu-perfil]') || ev.target.closest('#sidebar-ava')) { ev.preventDefault(); ev.stopPropagation(); abrir(); return; }
    var t = ev.target.closest('#pane-perfil [data-pf="foto"]'); if (t && window.EBG_FOTO && EBG_FOTO.abrir) EBG_FOTO.abrir();
  }, true);
  document.addEventListener('keydown', function (ev) { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.id === 'mi-meuperfil') { ev.preventDefault(); abrir(); } });

  /* a foto fica em mi_perfis: mostra ela também no modal de Configurações e na bolinha do menu */
  function sincFoto() {
    var f = foto(); if (!f) return;
    var big = $('set-ava-big'); if (big && !big.querySelector('img')) big.innerHTML = '<img src="' + esc(f) + '" alt="">';
    var sa = $('sidebar-ava'); if (sa && !sa.querySelector('img')) sa.innerHTML = '<img src="' + esc(f) + '" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">';
    try { if (window.profile && !window.profile.photoUrl) window.profile.photoUrl = f; } catch (e) {}
  }
  var o0 = null;
  function envolverSet() {
    if (o0 || !window.openSettings) return; o0 = window.openSettings;
    window.openSettings = function () { var r = o0.apply(this, arguments); setTimeout(sincFoto, 30); setTimeout(sincFoto, 600); return r; };
  }
  var g0 = null;
  function envolver() {
    if (g0 || !window.goTo) return; g0 = window.goTo;
    window.goTo = function (page) { if (page === 'perfil' && !$('pane-perfil')) montar(); var r = g0.apply(this, arguments); if (page === 'perfil') { desenhar(); carregar(); } return r; };
  }
  async function iniciar() {
    css(); montar(); envolver(); envolverSet(); setInterval(function () { envolverSet(); sincFoto(); gaveta(); salvarPlano(); }, 3000);
    var t = 0, iv = setInterval(async function () {
      t++; if (!window._sb) { if (t > 60) clearInterval(iv); return; }
      try { var r = await sb().auth.getSession(); if (r.data && r.data.session) { U = r.data.session.user; clearInterval(iv); gaveta(); setInterval(gaveta, 4000); } } catch (e) {}
      if (t > 60) clearInterval(iv);
    }, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
