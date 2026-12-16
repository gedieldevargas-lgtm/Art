/* FEED DA COMUNIDADE — mini "twitter" da área de membros: texto, foto e vídeo.
   Tabelas: mi_feed_posts, mi_feed_likes, mi_perfis · Pasta de arquivos: feed (supabase/feed-foto.sql).
   Foto: comprimida no aparelho (máx 1280px). Vídeo: até 30 MB, ou cole um link do YouTube no texto.
   Sem animação automática: vídeo só toca quando a pessoa aperta o play. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var S = function () { return (window.EBG_ACESSO || {}).estado || {}; };
  var POR = 20, MAXV = 30 * 1048576;
  var U = null, posts = [], curt = {}, meus = {}, perfis = {}, mais = false, carregando = false, erro = '', anexo = null, enviando = false, confRep = null;
  /* Mural = fotos e textos escritos pela pessoa. O resto (assistiu, avaliou só com estrelas, curtiu, marcou check,
     ofensiva, compra, voto) vai pra lista "Atividade da turma" ao lado. Os pontos continuam contando igual. */
  var ATV = ['atividade', 'avaliou', 'streak', 'voto', 'compra', 'conquista'], atv = [];
  function ehAtv(p) {
    var t = p.tipo || ''; if (ATV.indexOf(t) >= 0) return true;
    return t === 'feedback' && !(p.meta && p.meta.escreveu) && !/\n“/.test(p.texto || '');   // avaliação antiga só com estrelas
  }

  var css = document.createElement('style');
  css.textContent =
    '#pane-feed .fd{max-width:640px;margin:0 auto;display:flex;flex-direction:column;gap:14px;padding-bottom:90px}' +
    '#pane-feed .fd h2{font-size:21px;font-weight:800}#pane-feed .fd .sub{font-size:13.5px;color:var(--fg2);margin-top:3px}' +
    '.fd-box{background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:14px;transition:box-shadow .15s}' +
    '.fd-box.hv:hover{box-shadow:0 8px 24px rgba(0,0,0,.09)}' +
    '.fd-ava{width:42px;height:42px;border-radius:50%;flex:none;background:var(--accent);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:16px}.fd-ava img{width:100%;height:100%;object-fit:cover}' +
    '.fd-comp{display:flex;gap:11px;align-items:flex-start}.fd-comp .col{flex:1;min-width:0;display:flex;flex-direction:column;gap:10px}' +
    '.fd-comp{padding:12px 14px!important}.fd-comp .col{gap:6px}.fd-comp .fd-ava{width:36px;height:36px}' +
    '.fd-comp textarea{width:100%;min-height:28px;max-height:160px;resize:none;border:0;background:transparent;color:var(--fg);padding:6px 0;font:inherit;font-size:15px;line-height:1.4;overflow:hidden}' +
    '.fd-comp textarea:focus{outline:none}' +
    '.fd-i{border:0;background:none;color:var(--fg3);width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}.fd-i:hover{background:var(--surface2);color:var(--fg)}.fd-i:disabled{opacity:.4}' +
    '.fd-b.sm{padding:6px 16px;border-radius:99px;font-size:13px}' +
    '.fd-bar{display:flex;align-items:center;gap:2px}.fd-bar .n{margin-left:auto;font-size:12px;color:var(--fg3);font-weight:700}' +
    '.fd-b{border:0;border-radius:12px;padding:9px 14px;font:inherit;font-weight:800;font-size:13.5px;cursor:pointer;background:var(--surface2);color:var(--fg);transition:transform .15s,box-shadow .15s}' +
    '.fd-b:hover{transform:translateY(-1px);box-shadow:0 6px 16px rgba(0,0,0,.12)}.fd-b.p{background:var(--accent);color:#fff}.fd-b:disabled{opacity:.5;cursor:default;transform:none;box-shadow:none}' +
    '.fd-prev{position:relative;border-radius:14px;overflow:hidden;background:var(--surface2)}.fd-prev img,.fd-prev video{display:block;width:100%;max-height:260px;object-fit:contain}' +
    '.fd-prev .x{position:absolute;top:8px;right:8px;border:0;border-radius:99px;width:30px;height:30px;background:rgba(0,0,0,.65);color:#fff;font-size:16px;cursor:pointer}' +
    '.fd-post.auto{border-left:4px solid #f97316}.fd-tag{font-size:11.5px;font-weight:800;color:#f97316;letter-spacing:.02em;text-transform:uppercase}' +
    '.fd-msg{font-size:13px;font-weight:700;color:#ef4444}' +
    '.fd-post{display:flex;gap:11px}.fd-post .col{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px}' +
    '.fd-top{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.fd-top b{font-size:14.5px}.fd-top small{color:var(--fg3);font-size:12px}' +
    '.fd-tx{font-size:15px;line-height:1.5;white-space:pre-wrap;word-break:break-word}.fd-tx a{color:var(--accent);font-weight:700}' +
    '.fd-med img,.fd-med video{display:block;width:100%;max-height:460px;object-fit:contain;border-radius:14px;background:var(--surface2)}' +
    '.fd-med .yt{position:relative;width:100%;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000}.fd-med .yt iframe{position:absolute;inset:0;width:100%;height:100%;border:0}' +
    '.fd-act{display:flex;gap:8px;align-items:center;flex-wrap:wrap}' +
    '.fd-lk{border:0;background:var(--surface2);color:var(--fg2);border-radius:99px;padding:7px 13px;font:inherit;font-weight:800;font-size:13px;cursor:pointer;transition:transform .15s,box-shadow .15s}.fd-lk:hover{transform:translateY(-1px);box-shadow:0 6px 14px rgba(0,0,0,.1)}' +
    '.fd-lk.on{background:rgba(239,68,68,.13);color:#ef4444}' +
    '.fd-mini{border:0;background:none;color:var(--fg3);font:inherit;font-size:12px;font-weight:700;cursor:pointer;padding:6px 8px;border-radius:8px}.fd-mini:hover{background:var(--surface2);color:var(--fg)}' +
    '.fd-vazio{text-align:center;color:var(--fg2);font-size:14px;padding:30px 10px}' +
    /* compacto: menos margem, mídia num tamanho padrão */
    '#pane-feed .fd{max-width:560px;gap:8px}#pane-feed .fd h2{font-size:18px}#pane-feed .fd .sub{display:none}' +
    '.fd-box{padding:10px 12px!important;border-radius:14px}.fd-post{gap:8px}.fd-post .col{gap:5px}.fd-ava{width:34px;height:34px;font-size:14px}' +
    '.fd-post .mf,.fd-comp .mf{margin:4px}.fd-top{gap:6px}.fd-top b{font-size:13.5px}.fd-tx{font-size:14px;line-height:1.4}.fd-post.auto{border-left-width:3px}' +
    '.fd-med img,.fd-med video{width:auto;max-width:100%;max-height:240px;aspect-ratio:auto;object-fit:cover;border-radius:12px}' +
    '.fd-med .yt{max-width:380px}.fd-prev img,.fd-prev video{max-height:160px}' +
    '.fd-lk{padding:5px 11px;font-size:12.5px}.fd-act{gap:4px}' +
    /* atividade da turma: coluna ao lado do mural só no computador */
    '.fd-wrap{display:flex;gap:20px;justify-content:center;align-items:flex-start}.fd-wrap>.fd{flex:1;min-width:0;margin:0}' +
    '.fd-atv{width:300px;flex:none;align-self:stretch;background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:12px 12px 8px}' +
    '.fd-atv h3{font-size:15px;font-weight:800;margin:0 0 8px}' +
    '.fa-r{display:flex;gap:9px;align-items:flex-start;padding:7px 0;border-top:1px solid var(--border)}.fa-r:first-of-type{border-top:0}' +
    '.fa-r .fd-ava{width:26px;height:26px;font-size:11px;margin-top:1px}.fa-r .fd-ava img{width:100%;height:100%}' +
    '.fa-t{flex:1;min-width:0;font-size:12.5px;line-height:1.35;color:var(--fg);word-break:break-word}.fa-t small{display:block;color:var(--fg3);font-size:11px;margin-top:1px}' +
    '.fa-p{flex:none;align-self:center;font-size:10.5px;font-weight:800;color:#f97316;background:rgba(249,115,22,.12);border-radius:99px;padding:2px 7px}' +
    '.fa-fim{min-height:24px;text-align:center;font-size:12px;color:var(--fg3);padding:8px 0}' +
    '.fa-vz{font-size:12.5px;color:var(--fg2);padding:6px 0 8px}' +
    '@media (max-width:899px){.fd-wrap{display:block}.fd-atv{display:none}}';   /* no celular a Comunidade mostra só o mural */
  document.head.appendChild(css);

  var inicial = function (n) { return esc(String(n || '?').trim().charAt(0).toUpperCase() || '?'); };
  var quando = function (iso) {
    var m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
    if (m < 1) return 'agora'; if (m < 60) return m + ' min'; if (m < 1440) return Math.round(m / 60) + ' h';
    var d = Math.round(m / 1440); if (d < 7) return d + ' d'; return new Date(iso).toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
  };
  var ehAdmin = function () { return !!(window._isAdmin || S().admin); };
  function ava(uid, nome) {
    var p = perfis[uid]; var f = p && p.status !== 'rejeitada' && p.foto, own = !!(U && uid === U.id);
    if (!f && own) f = (U.user_metadata || {}).avatar_url;
    var core = '<div class="fd-ava' + (own ? ' meu' : '') + '"' + (own ? ' data-meu-perfil="1" style="cursor:pointer"' : '') + '>' + (f ? '<img src="' + esc(f) + '" alt="">' : inicial(nome || (p && p.nome))) + '</div>';
    var pl = own ? (window.EBG_MOLDURA && EBG_MOLDURA.meus && EBG_MOLDURA.meus()) : (p && p.plano);
    return window.EBG_MOLDURA && pl ? EBG_MOLDURA.cerca(core, pl) : core;
  }
  function linkar(t) {
    return esc(t).replace(/(https?:\/\/[^\s<]+)/g, function (u) { return '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + (u.length > 48 ? u.slice(0, 46) + '…' : u) + '</a>'; });
  }
  function ytId(t) {
    var m = /(?:youtube\.com\/(?:watch\?(?:[^\s]*&)?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/.exec(t || ''); return m ? m[1] : null;
  }

  /* ───────── dados ───────── */
  async function usuario() {
    if (U) return U; try { var s = (await _sb.auth.getSession()).data.session; U = s ? s.user : null; } catch (e) {} return U;
  }
  async function carregar(maisUm) {
    if (carregando || !window._sb) return; carregando = true; erro = ''; desenhar();
    await usuario();
    var de = maisUm ? posts.length : 0;
    var q = function (filtrar) { var x = _sb.from('mi_feed_posts').select('*'); if (filtrar) x = x.not('tipo', 'in', '(' + ATV.join(',') + ')'); return x.order('criado', { ascending: false }).range(de, de + POR - 1); };
    var r = await q(true);
    if (r.error && /tipo|column/i.test(r.error.message || '')) r = await q(false);   // coluna tipo ainda não existe
    if (!maisUm) carregarAtv();
    if (r.error) { erro = /relation|does not exist|schema cache/i.test(r.error.message || '') ? 'O feed ainda não foi ativado. Rode o SQL feed-foto.sql no Supabase.' : 'Não consegui carregar o feed: ' + r.error.message; carregando = false; return desenhar(); }
    var nov = r.data || []; mais = nov.length === POR; nov = nov.filter(function (p) { return !ehAtv(p); }); posts = maisUm ? posts.concat(nov) : nov;
    var ids = nov.map(function (p) { return p.id; }), us = {}; nov.forEach(function (p) { us[p.user_id] = 1; });
    if (U) us[U.id] = 1;
    var uids = Object.keys(us);
    var res = await Promise.all([
      ids.length ? _sb.from('mi_feed_likes').select('post_id,user_id').in('post_id', ids) : Promise.resolve({ data: [] }),
      uids.length ? _sb.from('mi_perfis').select('user_id,nome,foto,status,plano').in('user_id', uids) : Promise.resolve({ data: [] })
    ]);
    if (res[1] && res[1].error && uids.length) res[1] = await _sb.from('mi_perfis').select('user_id,nome,foto,status').in('user_id', uids);
    if (!maisUm) { curt = {}; meus = {}; }
    ((res[0] && res[0].data) || []).forEach(function (l) { curt[l.post_id] = (curt[l.post_id] || 0) + 1; if (U && l.user_id === U.id) meus[l.post_id] = 1; });
    ((res[1] && res[1].data) || []).forEach(function (p) { perfis[p.user_id] = p; });
    carregando = false; desenhar();
  }

  var celular = function () { return !!(window.matchMedia && matchMedia('(max-width:899px)').matches); };
  // carrega 40 de cada vez; "mais" busca as próximas (rolagem infinita), sem "mais" só junta as novas no topo
  var atvMais = true, atvCarregando = false, atvVisto = 0;
  async function carregarAtv(mais) {
    if (!window._sb || celular() || atvCarregando || (mais && !atvMais)) return;
    atvCarregando = true;
    var de = mais ? atvVisto : 0;
    var r = await _sb.from('mi_feed_posts').select('id,user_id,nome,texto,tipo,meta,pts,criado').in('tipo', ATV.concat(['feedback'])).order('criado', { ascending: false }).range(de, de + 39);
    atvCarregando = false;
    if (r.error) return;
    var nov = r.data || [];
    if (mais) { atvVisto += nov.length; atvMais = nov.length === 40; atv = atv.concat(nov.filter(ehAtv)); }
    else if (!atv.length) { atvVisto = nov.length; atvMais = nov.length === 40; atv = nov.filter(ehAtv); }
    else { var tem = {}; atv.forEach(function (p) { tem[p.id] = 1; }); var novas = nov.filter(function (p) { return !tem[p.id] && ehAtv(p); }); if (!novas.length) return; atvVisto += novas.length; atv = novas.concat(atv); }
    var falta = {}; atv.forEach(function (p) { if (!perfis[p.user_id]) falta[p.user_id] = 1; });
    var ids = Object.keys(falta);
    if (ids.length) { var pf = await _sb.from('mi_perfis').select('user_id,nome,foto,status,plano').in('user_id', ids); ((pf && pf.data) || []).forEach(function (x) { perfis[x.user_id] = x; }); }
    desenharAtv();
  }
  // junta "fez X", "fez Y" da mesma pessoa no mesmo dia numa linha só
  function agruparAtv() {
    var out = [];
    atv.forEach(function (p) {
      var a = p.meta && p.meta.acao, ult = out[out.length - 1];
      if (a === 'check' && ult && ult.user_id === p.user_id && ult.acao === 'check' && String(ult.criado).slice(0, 10) === String(p.criado).slice(0, 10)) { ult.n++; ult.pts += p.pts || 0; return; }
      out.push({ user_id: p.user_id, nome: p.nome, texto: p.texto, criado: p.criado, acao: a, n: 1, pts: p.pts || 0 });
    });
    return out;
  }
  function htmlAtv() {
    var linhas = agruparAtv().map(function (x) {
      var nome = (x.nome || (perfis[x.user_id] || {}).nome || 'Aluno').trim().split(/\s+/)[0];
      var t = x.acao === 'check' && x.n > 1 ? '✅ ' + nome + ' fez ' + x.n + ' tarefas do checklist' : (x.texto || '');
      return '<div class="fa-r">' + ava(x.user_id, x.nome) + '<div class="fa-t">' + esc(t) + '<small>' + quando(x.criado) + '</small></div>' + (x.pts ? '<span class="fa-p">+' + x.pts + '</span>' : '') + '</div>';
    }).join('');
    return '<h3>Atividade da turma</h3>' + (linhas || '<div class="fa-vz">Quando alguém assistir, avaliar ou marcar o checklist, aparece aqui.</div>') +
      (atvMais && linhas ? '<div class="fa-fim" id="fa-fim">' + (atvCarregando ? 'Carregando…' : '') + '</div>' : '');
  }
  // rolagem infinita: quando o fim da lista aparece na tela, carrega mais
  var atvObs = window.IntersectionObserver ? new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) carregarAtv(true); }, { rootMargin: '400px 0px' }) : null;
  function vigiarFim() { var f = $('fa-fim'); if (atvObs) { atvObs.disconnect(); if (f) atvObs.observe(f); } }
  function desenharAtv() { var b = $('fd-atv'); if (b) { b.innerHTML = htmlAtv(); vigiarFim(); } }

  /* ───────── tela ───────── */
  function cartao(p) {
    var minha = U && p.user_id === U.id, pode = minha || ehAdmin(), midia = '';
    if (p.midia_tipo === 'imagem') midia = '<img class="fd-zoom" data-full="' + esc(p.midia_url) + '" src="' + esc(p.midia_url) + '" alt="Foto do post" loading="lazy" style="cursor:zoom-in">';
    else if (p.midia_tipo === 'video') midia = '<video src="' + esc(p.midia_url) + '" controls preload="metadata" playsinline></video>';
    else if (p.midia_tipo === 'youtube') midia = '<div class="yt"><iframe referrerpolicy="strict-origin-when-cross-origin" src="https://www.youtube-nocookie.com/embed/' + esc(p.midia_url) + '" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen title="Vídeo"></iframe></div>';
    var n = curt[p.id] || 0, eu = !!meus[p.id], TG = { streak: '🔥 Ofensiva', feedback: '⭐ Avaliação', comentario: '💬 Comentário', voto: '🙋 Esperando', compra: '🛒 Novo material', prova: '📸 Prova do dia', conquista: '🏆 Conquista' }, tag = TG[p.tipo || ''];
    return '<div class="fd-box hv fd-post' + (tag ? ' auto' : '') + '"' + (p.pts ? ' data-pts="+' + p.pts + ' pts"' : '') + ' data-p="' + p.id + '">' + ava(p.user_id, p.nome) + '<div class="col">' +
      (tag ? '<div class="fd-tag">' + tag + '</div>' : '') + '<div class="fd-top"><b>' + esc(p.nome || (perfis[p.user_id] || {}).nome || 'Aluno') + '</b><small>' + quando(p.criado) + '</small></div>' +
      (p.texto ? '<div class="fd-tx">' + linkar(p.texto) + '</div>' : '') +
      (midia ? '<div class="fd-med">' + midia + '</div>' : '') +
      '<div class="fd-act"><button type="button" class="fd-lk' + (eu ? ' on' : '') + '" data-fd="like" data-id="' + p.id + '" aria-pressed="' + eu + '">' + (eu ? '❤️' : '🤍') + ' ' + (n || '') + '</button>' +
      (pode ? '<button type="button" class="fd-mini" data-fd="apagar" data-id="' + p.id + '">' + (confRep === 'del' + p.id ? 'Apagar mesmo?' : '🗑️ Apagar') + '</button>' : '') +
      (ehAdmin() && !minha ? '<button type="button" class="fd-mini" data-fd="reprovar" data-id="' + p.id + '">' + (confRep === 'rep' + p.id ? 'Reprovar a foto desta pessoa?' : '🚫 Foto') + '</button>' : '') +
      '</div></div></div>';
  }
  var SV = {
    foto: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4.5 4 3.5 3-2.5 4 3.5"/></svg>',
    gif: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3.5"/><text x="12" y="15" text-anchor="middle" font-size="7.5" font-weight="800" fill="currentColor" stroke="none" font-family="Arial,sans-serif">GIF</text></svg>',
    video: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="6" width="13" height="12" rx="3"/><path d="M16 10.5l5-2.5v8l-5-2.5z"/></svg>'
  };
  function desenhar() {
    var el = $('pane-feed'); if (!el) return;
    var foco = document.activeElement && document.activeElement.id === 'fd-tx', val = ($('fd-tx') || {}).value || '', ini = foco ? document.activeElement.selectionStart : 0;
    var nome = U && ((U.user_metadata || {}).full_name || (U.user_metadata || {}).name || (U.email || '').split('@')[0]);
    var prev = '';
    if (anexo) prev = '<div class="fd-prev">' + (anexo.tipo === 'imagem' ? '<img src="' + anexo.url + '" alt="Prévia">' : '<video src="' + anexo.url + '" controls preload="metadata" playsinline></video>') + '<button type="button" class="x" data-fd="tirar" aria-label="Tirar anexo">✕</button></div>';
    el.innerHTML = '<div class="fd-wrap"><div class="fd"><div><h2>💬 Comunidade</h2><div class="sub">Compartilhe uma vitória, uma dúvida, uma foto ou um vídeo curto com a turma.</div></div>' +
      '<div class="fd-box fd-comp">' + (U ? ava(U.id, nome) : '') + '<div class="col">' +
      '<textarea id="fd-tx" rows="1" maxlength="600" placeholder="O que há de novo? Dá pra colar um print aqui (Ctrl/Cmd+V)" aria-label="Escrever post"></textarea>' + prev +
      '<input type="file" id="fd-foto" accept="image/*" style="display:none"><input type="file" id="fd-video" accept="video/*" style="display:none">' +
      '<div class="fd-bar"><button type="button" class="fd-i" data-fd="foto" aria-label="Foto"' + (enviando ? ' disabled' : '') + '>' + SV.foto + '</button><button type="button" class="fd-i" data-fd="gif" aria-label="GIF"' + (enviando ? ' disabled' : '') + '>' + SV.gif + '</button><button type="button" class="fd-i" data-fd="video" aria-label="Vídeo"' + (enviando ? ' disabled' : '') + '>' + SV.video + '</button>' +
      '<span class="n" id="fd-n"></span><button type="button" class="fd-b p sm" data-fd="postar"' + (enviando ? ' disabled' : '') + '>' + (enviando ? 'Enviando…' : 'Publicar') + '</button></div>' +
      '<div class="fd-msg" id="fd-err" aria-live="polite"></div></div></div>' +
      (erro ? '<div class="fd-box"><div class="fd-msg">' + esc(erro) + '</div></div>' : '') +
      posts.map(cartao).join('') +
      (!posts.length && !carregando && !erro ? '<div class="fd-vazio">Ainda não tem posts. Seja o primeiro! 🙌</div>' : '') +
      (carregando ? '<div class="fd-vazio">Carregando…</div>' : '') +
      '<div style="display:flex;gap:8px;justify-content:center">' + (mais && !carregando ? '<button type="button" class="fd-b" data-fd="mais">Ver mais</button>' : '') + '<button type="button" class="fd-b" data-fd="atualizar">↻ Atualizar</button></div></div>' +
      '<aside class="fd-atv" id="fd-atv" aria-label="Atividade da turma">' + htmlAtv() + '</aside></div>';
    vigiarFim();
    var t = $('fd-tx'); if (t) { t.value = val; $('fd-n').textContent = val.length > 450 ? val.length + '/600' : ''; if (val) { t.style.height = 'auto'; t.style.height = Math.min(160, t.scrollHeight) + 'px'; } if (foco) { t.focus(); try { t.setSelectionRange(ini, ini); } catch (e) {} } }
  }
  function aviso(t) { var e = $('fd-err'); if (e) e.textContent = t || ''; }

  /* ───────── enviar ───────── */
  function comprimirImagem(file) {
    return new Promise(function (ok, no) {
      var fr = new FileReader(); fr.onerror = no;
      fr.onload = function () {
        var i = new Image(); i.onerror = no;
        i.onload = function () {
          var k = Math.min(1, 1800 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas');
          c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
          c.toBlob(function (b) { b ? ok(b) : no(new Error('blob')); }, 'image/jpeg', 0.86);
        }; i.src = fr.result;
      }; fr.readAsDataURL(file);
    });
  }
  async function pegarAnexo(tipo, file) {
    aviso('');
    if (anexo && anexo.url) URL.revokeObjectURL(anexo.url);
    if (tipo === 'video') {
      if (file.size > MAXV) { anexo = null; desenhar(); return aviso('Esse vídeo tem ' + Math.round(file.size / 1048576) + ' MB. O limite é 30 MB. Corte o vídeo ou cole um link do YouTube no texto.'); }
      anexo = { tipo: 'video', blob: file, url: URL.createObjectURL(file), ext: (/\.(mp4|webm|mov|m4v)$/i.exec(file.name) || [0, 'mp4'])[1].toLowerCase(), ct: file.type || 'video/mp4' };
    } else {
      try { var b = await comprimirImagem(file); anexo = { tipo: 'imagem', blob: b, url: URL.createObjectURL(b), ext: 'jpg', ct: 'image/jpeg' }; }
      catch (e) { anexo = null; desenhar(); return aviso('Não consegui abrir essa foto.'); }
    }
    desenhar();
  }
  async function postar() {
    if (enviando) return; await usuario(); if (!U) return;
    var texto = (($('fd-tx') || {}).value || '').trim(), yt = null, midiaUrl = null, tipo = null, path = null;
    if (!texto && !anexo) return aviso('Escreva algo ou anexe uma foto/vídeo.');
    if (!anexo) { yt = ytId(texto); if (yt) { tipo = 'youtube'; midiaUrl = yt; texto = texto.replace(/https?:\/\/\S*(youtube\.com|youtu\.be)\S*/g, '').trim(); } }
    enviando = true; var guard = texto; desenhar(); $('fd-tx').value = guard; $('fd-n').textContent = guard.length > 450 ? guard.length + '/600' : '';
    try {
      if (anexo && anexo.gif) { midiaUrl = anexo.url; tipo = 'imagem'; }
      else if (anexo) {
        path = U.id + '/' + Date.now() + '.' + anexo.ext;
        var up = await _sb.storage.from('feed').upload(path, anexo.blob, { contentType: anexo.ct, upsert: false });
        if (up.error) throw new Error(/bucket|not found/i.test(up.error.message) ? 'A pasta de arquivos do feed ainda não existe (rode o SQL feed-foto.sql).' : up.error.message);
        midiaUrl = _sb.storage.from('feed').getPublicUrl(path).data.publicUrl; tipo = anexo.tipo;
      }
      var nome = (U.user_metadata || {}).full_name || (U.user_metadata || {}).name || (U.email || '').split('@')[0];
      var r = await _sb.from('mi_feed_posts').insert({ user_id: U.id, nome: nome, texto: texto || null, midia_url: midiaUrl, midia_tipo: tipo }).select().single();
      if (r.error) { if (path) _sb.storage.from('feed').remove([path]); throw new Error(r.error.message); }
      if (anexo && anexo.url && !anexo.gif) URL.revokeObjectURL(anexo.url);
      anexo = null; posts.unshift(r.data); enviando = false; desenhar();
      if (window.toast) toast('✅ Publicado!', '#10b981');
    } catch (e) { enviando = false; desenhar(); $('fd-tx').value = guard; $('fd-n').textContent = guard.length > 450 ? guard.length + '/600' : ''; aviso(e.message || 'Não deu para publicar.'); }
  }
  function pintarLike(id) {
    var eu = !!meus[id], n = curt[id] || 0;
    [].forEach.call(document.querySelectorAll('#pane-feed [data-fd="like"][data-id="' + id + '"]'), function (b) {
      b.classList.toggle('on', eu); b.setAttribute('aria-pressed', eu); b.textContent = (eu ? '❤️' : '🤍') + ' ' + (n || '');
    });
  }
  async function curtir(id) {
    await usuario(); if (!U) return; var eu = !!meus[id];
    if (eu) { delete meus[id]; curt[id] = Math.max(0, (curt[id] || 1) - 1); } else { meus[id] = 1; curt[id] = (curt[id] || 0) + 1; }
    pintarLike(id);
    var r = eu ? await _sb.from('mi_feed_likes').delete().eq('post_id', id).eq('user_id', U.id) : await _sb.from('mi_feed_likes').insert({ post_id: id, user_id: U.id });
    if (!r.error && !eu && window.EBG_GAME && EBG_GAME.atividade) {
      var po = posts.filter(function (x) { return x.id === id; })[0];
      if (po && po.user_id !== U.id) EBG_GAME.atividade('curtiu', 'like-' + id, '❤️ {n} curtiu o post de ' + String(po.nome || 'alguém').trim().split(/\s+/)[0]);
    }
    if (r.error && !/duplicate/i.test(r.error.message || '')) { if (eu) { meus[id] = 1; curt[id] = (curt[id] || 0) + 1; } else { delete meus[id]; curt[id] = Math.max(0, (curt[id] || 1) - 1); } pintarLike(id); }
  }
  async function apagar(id) {
    if (confRep !== 'del' + id) { confRep = 'del' + id; desenhar(); setTimeout(function () { if (confRep === 'del' + id) { confRep = null; desenhar(); } }, 4000); return; }
    confRep = null; var p = posts.filter(function (x) { return x.id === id; })[0];
    var r = await _sb.from('mi_feed_posts').delete().eq('id', id);
    if (r.error) { erro = 'Não consegui apagar: ' + r.error.message; return desenhar(); }
    if (p && p.midia_url && /\/object\/public\/feed\//.test(p.midia_url)) { try { await _sb.storage.from('feed').remove([decodeURIComponent(p.midia_url.split('/object/public/feed/')[1].split('?')[0])]); } catch (e) {} }
    posts = posts.filter(function (x) { return x.id !== id; }); desenhar();
  }
  async function reprovarFoto(id) {
    if (confRep !== 'rep' + id) { confRep = 'rep' + id; desenhar(); setTimeout(function () { if (confRep === 'rep' + id) { confRep = null; desenhar(); } }, 4000); return; }
    confRep = null; var p = posts.filter(function (x) { return x.id === id; })[0]; if (!p || !window.EBG_FOTO) return desenhar();
    await EBG_FOTO.reprovar(p.user_id); if (perfis[p.user_id]) perfis[p.user_id].status = 'rejeitada'; desenhar();
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('#pane-feed [data-fd]'); if (!t) return; var a = t.dataset.fd, id = t.dataset.id;
    if (a === 'foto') $('fd-foto').click();
    else if (a === 'video') $('fd-video').click();
    else if (a === 'gif') { if (window.EBG_GIF) EBG_GIF.abrir(function (u) { if (anexo && anexo.url && !anexo.gif) URL.revokeObjectURL(anexo.url); anexo = { tipo: 'imagem', gif: true, url: u }; desenhar(); }); }
    else if (a === 'tirar') { if (anexo && anexo.url) URL.revokeObjectURL(anexo.url); anexo = null; desenhar(); }
    else if (a === 'postar') postar();
    else if (a === 'like') curtir(id);
    else if (a === 'apagar') apagar(id);
    else if (a === 'reprovar') reprovarFoto(id);
    else if (a === 'mais') carregar(true);
    else if (a === 'atualizar') carregar(false);

  });
  document.addEventListener('change', function (e) {
    if (e.target.id !== 'fd-foto' && e.target.id !== 'fd-video') return;
    var f = e.target.files && e.target.files[0]; if (!f) return;
    pegarAnexo(e.target.id === 'fd-video' ? 'video' : 'imagem', f);
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'fd-tx') { var t = e.target; t.style.height = 'auto'; t.style.height = Math.min(160, t.scrollHeight) + 'px'; var n = $('fd-n'); if (n) n.textContent = t.value.length > 450 ? t.value.length + '/600' : ''; } });

  /* ───────── ligação com a navegação ───────── */
  function montar() {
    if ($('pane-feed')) return true;
    var home = $('pane-home'); if (!home || !home.parentNode) return false;
    var p = document.createElement('div'); p.className = 'pane'; p.id = 'pane-feed'; home.parentNode.appendChild(p);
    if (window.TITLES) TITLES.feed = 'Comunidade';
    var base = $('nav-plano') || [].filter.call(document.querySelectorAll('.nav-pill'), function (n) { return /goTo\('maratona'/.test(n.getAttribute('onclick') || ''); })[0];
    if (base && !$('nav-feed')) {
      var n = document.createElement('div'); n.className = 'nav-pill'; n.id = 'nav-feed'; n.setAttribute('onclick', "goTo('feed',this)");
      n.innerHTML = '<span class="nav-icon" data-ic3d="1">' + (window.IC ? IC('feed') : '💬') + '</span><span>Comunidade</span><span class="nav-badge">Novo</span>'; base.insertAdjacentElement('afterend', n);
    }
    return true;
  }
  /* Comunidade sempre entre os 4 primeiros itens do menu (mesmo se a ordem salva mudar) */
  function fixaPosicao() {
    if (document.body.classList.contains('mi-edit')) return;
    var f = $('nav-feed'); if (!f || !f.parentNode) return;
    var ps = [].filter.call(f.parentNode.querySelectorAll('.nav-pill'), function (n) { return n === f || (!n.classList.contains('mi-oculto') && n.style.display !== 'none' && n.offsetParent !== null); });
    var i = ps.indexOf(f);
    if (i > 3 && ps[3]) ps[3].parentNode.insertBefore(f, ps[3]);
  }
  setInterval(fixaPosicao, 1200);
  /* visualizador provisório em tela cheia (sem abrir aba nova) */
  (function () {
    var st = document.createElement('style');
    st.textContent = '#fd-vz{position:fixed;inset:0;z-index:9800;background:rgba(5,6,10,.94);display:flex;align-items:center;justify-content:center;padding:max(12px,env(safe-area-inset-top,0px)) 12px max(12px,env(safe-area-inset-bottom,0px));cursor:zoom-out;animation:fdvz .15s ease-out}#fd-vz img{max-width:100%;max-height:100%;object-fit:contain;border-radius:8px;box-shadow:0 10px 50px rgba(0,0,0,.6)}#fd-vz button{position:absolute;top:calc(12px + env(safe-area-inset-top,0px));right:14px;width:42px;height:42px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:22px;cursor:pointer}@keyframes fdvz{from{opacity:0}to{opacity:1}}';
    document.head.appendChild(st);
    function fecha() { var v = document.getElementById('fd-vz'); if (v) v.remove(); }
    document.addEventListener('click', function (e) {
      var im = e.target.closest && e.target.closest('img.fd-zoom'); if (!im) return;
      e.preventDefault(); fecha();
      var v = document.createElement('div'); v.id = 'fd-vz';
      v.innerHTML = '<img src="' + im.getAttribute('data-full') + '" alt=""><button type="button" aria-label="Fechar">✕</button>';
      v.addEventListener('click', fecha); document.body.appendChild(v);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecha(); });
  })();
  var env = false;
  function envolver() {
    if (env || !window.goTo) return; env = true; var g0 = window.goTo;
    window.goTo = function (page) { var r = g0.apply(this, arguments); if (page === 'feed') { desenhar(); carregar(false); } return r; };
  }
  setInterval(function () { if (!S().pronto) return; if (montar()) envolver(); }, 600);
  window.EBG_FEED = { recarregar: function () { if ($('pane-feed') && $('pane-feed').classList.contains('active')) carregar(false); }, atividade: function () { if ($('pane-feed') && $('pane-feed').classList.contains('active')) carregarAtv(); } };
  // a lista de atividade se atualiza sozinha a cada 45 s enquanto a Comunidade está aberta (só a lista, sem mexer no que a pessoa digita)
  setInterval(function () { var p = $('pane-feed'); if (p && p.classList.contains('active') && !document.hidden) carregarAtv(); }, 45000);

  /* colar print (Ctrl/Cmd+V) ou arrastar imagem pra dentro da caixa de post */
  function imgDe(dt) { var l = (dt && dt.files) ? [].slice.call(dt.files) : []; return l.filter(function (f) { return /^image\//.test(f.type) || /\.hei[cf]$/i.test(f.name || ''); })[0]; }
  document.addEventListener('paste', function (e) {
    var t = e.target; if (!t || t.id !== 'fd-tx') return;
    var f = imgDe(e.clipboardData); if (!f) return;
    e.preventDefault(); pegarAnexo('imagem', f);
  });
  document.addEventListener('dragover', function (e) { if (e.target.closest && e.target.closest('.fd-comp')) e.preventDefault(); });
  document.addEventListener('drop', function (e) {
    if (!e.target.closest || !e.target.closest('.fd-comp')) return;
    var f = imgDe(e.dataTransfer); if (!f) return; e.preventDefault(); pegarAnexo('imagem', f);
  });
})();
