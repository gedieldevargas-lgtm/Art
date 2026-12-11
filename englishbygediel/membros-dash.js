/* Painel Admin = dashboard: pendências do dia + números + gráficos. Também arruma as abas do admin. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var sb = function () { return window._sb; };
  var DIA = 864e5;

  function css() {
    if ($('dash-css')) return; var s = document.createElement('style'); s.id = 'dash-css';
    s.textContent = '#adm-painel .ds-sec{font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--fg3);margin:18px 0 8px}#adm-painel .ds-sec:first-child{margin-top:0}' +
      '#adm-painel .ds-todo{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px}' +
      '#adm-painel .ds-t{display:flex;flex-direction:column;gap:4px;text-align:left;border:1px solid var(--border);background:var(--surface);color:var(--fg);border-radius:16px;padding:14px;font:inherit;cursor:pointer;transition:transform .15s,box-shadow .15s}#adm-painel .ds-t:hover{transform:translateY(-2px);box-shadow:var(--shadow-md)}' +
      '#adm-painel .ds-t b{font-size:28px;line-height:1;font-weight:800}#adm-painel .ds-t span{font-size:12.5px;color:var(--fg2);font-weight:700}#adm-painel .ds-t.hot{border-color:var(--c,#ef4444);background:color-mix(in srgb,var(--c,#ef4444) 9%,var(--surface))}#adm-painel .ds-t.hot b{color:var(--c,#ef4444)}#adm-painel .ds-t.zero{opacity:.62}' +
      '#adm-painel .ds-num{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}#adm-painel .ds-n{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:14px}#adm-painel .ds-n b{display:block;font-size:26px;font-weight:800;line-height:1.1}#adm-painel .ds-n small{color:var(--fg2);font-size:12px;font-weight:700}' +
      '#adm-painel .ds-gr{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px}#adm-painel .ds-c{background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:14px;min-width:0}#adm-painel .ds-c h4{margin:0 0 10px;font-size:13px;font-weight:800}' +
      '#adm-painel svg{width:100%;height:auto;display:block;overflow:visible}#adm-painel .ds-bar{display:flex;height:16px;border-radius:99px;overflow:hidden;background:var(--surface2)}#adm-painel .ds-lg{display:flex;gap:12px;flex-wrap:wrap;margin-top:10px;font-size:12px;color:var(--fg2);font-weight:700}#adm-painel .ds-lg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px}' +
      '#adm-painel .ds-h{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px}#adm-painel .ds-h b{font-size:15px}' +
      '#adm-painel .ds-hb{display:flex;align-items:center;gap:8px;font-size:12.5px;margin:6px 0}#adm-painel .ds-hb span{flex:none;width:44%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--fg2);font-weight:700}#adm-painel .ds-hb div{flex:1;height:10px;background:var(--surface2);border-radius:99px;overflow:hidden}#adm-painel .ds-hb div i{display:block;height:100%;background:var(--accent);border-radius:99px}#adm-painel .ds-hb em{font-style:normal;font-weight:800;width:26px;text-align:right}' +
      '#adm-painel .ds-rc{display:flex;gap:10px;align-items:center;padding:7px 0;border-top:1px solid var(--border);font-size:13px}#adm-painel .ds-rc:first-of-type{border-top:0}#adm-painel .ds-rc small{color:var(--fg3);margin-left:auto;font-size:11.5px;flex:none}';
    document.head.appendChild(s);
  }

  /* gráfico de barras em SVG (usa as cores do tema) */
  function barras(vals, labels, cor) {
    var W = 320, H = 120, n = vals.length, mx = Math.max.apply(null, vals.concat([1])), bw = W / n, g = '';
    vals.forEach(function (v, i) {
      var h = Math.round((v / mx) * (H - 22)), x = i * bw + bw * .16, w = bw * .68, y = H - 14 - h;
      g += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + w.toFixed(1) + '" height="' + Math.max(h, v ? 2 : 0) + '" rx="4" fill="' + cor + '" opacity="' + (v ? 1 : .25) + '"/>' +
        (v ? '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y - 3) + '" text-anchor="middle" font-size="9" font-weight="800" fill="var(--fg2)">' + v + '</text>' : '') +
        '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (H - 2) + '" text-anchor="middle" font-size="8.5" fill="var(--fg3)">' + esc(labels[i]) + '</text>';
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img">' + g + '</svg>';
  }
  function porSemana(datas, n) {   // últimas n semanas (segunda a domingo)
    var hoje = new Date(); hoje.setHours(0, 0, 0, 0); var seg = new Date(hoje); seg.setDate(seg.getDate() - ((seg.getDay() + 6) % 7));
    var v = [], l = [];
    for (var i = n - 1; i >= 0; i--) {
      var ini = new Date(seg); ini.setDate(ini.getDate() - i * 7); var fim = new Date(ini); fim.setDate(fim.getDate() + 7);
      v.push(datas.filter(function (d) { return d >= ini && d < fim; }).length); l.push(ini.getDate() + '/' + (ini.getMonth() + 1));
    }
    return { v: v, l: l };
  }
  function porDia(datas, n) {
    var hoje = new Date(); hoje.setHours(0, 0, 0, 0); var v = [], l = [];
    for (var i = n - 1; i >= 0; i--) { var ini = new Date(hoje); ini.setDate(ini.getDate() - i); var fim = new Date(ini); fim.setDate(fim.getDate() + 1); v.push(datas.filter(function (d) { return d >= ini && d < fim; }).length); l.push(String(ini.getDate())); }
    return { v: v, l: l };
  }
  function ultima(u) {
    var m = (u.user_metadata || {}).mi || {}, c = [u.last_sign_in_at, m.ultima, (m.dias || []).slice(-1)[0]].filter(Boolean).map(function (x) { return new Date(x).getTime(); }).filter(function (x) { return !isNaN(x); });
    return c.length ? Math.max.apply(null, c) : 0;
  }
  var nomeDe = function (u) { var m = u.user_metadata || {}; return m.full_name || m.name || (u.email || '').split('@')[0]; };

  var carregando = false;
  async function painel() {
    var el = $('adm-painel-c'); if (!el || carregando) return; carregando = true;
    if (!el.dataset.ok) el.innerHTML = '<div class="admin-loading">Carregando painel…</div>';
    try {
      var us = [];
      try { for (var pg = 1; pg <= 6; pg++) { var r = await admFetch('/auth/v1/admin/users?page=' + pg + '&per_page=100'); var j = await r.json(); var l = j.users || []; us = us.concat(l); if (l.length < 100) break; } } catch (e) {}
      var q = function (p) { return Promise.resolve(p).then(function (r) { return r.data || []; }, function () { return []; }); };
      var res = await Promise.all([
        q(sb().from('compras').select('pedido,email,produto,created_at').order('created_at', { ascending: false }).limit(1000)),
        q(sb().from('mi_feed_posts').select('criado').gte('criado', new Date(Date.now() - 30 * DIA).toISOString()).limit(1000)),
        q(sb().from('mi_questions').select('id,answer')),
        q(sb().from('mi_lesson_comments').select('id,lesson_id,is_admin,created_at').order('created_at', { ascending: false }).limit(300))
      ]);
      var compras = res[0], posts = res[1], duv = res[2], coms = res[3];
      var ped = 0; try { var D = window.EBG_MENTORIA && EBG_MENTORIA.dados ? EBG_MENTORIA.dados() : null; ped = D ? D.enc.filter(function (e) { return e.status === 'pedido'; }).length : 0; } catch (e) {}
      var duvPend = duv.filter(function (x) { return !x.answer; }).length;
      // comentários de aluno sem resposta do professor depois
      var semResp = 0, ultimoAdm = {}; coms.forEach(function (c) { if (c.is_admin) { var t = new Date(c.created_at).getTime(); if (!ultimoAdm[c.lesson_id] || t > ultimoAdm[c.lesson_id]) ultimoAdm[c.lesson_id] = t; } });
      coms.forEach(function (c) { if (!c.is_admin && new Date(c.created_at).getTime() > (ultimoAdm[c.lesson_id] || 0) && Date.now() - new Date(c.created_at) < 30 * DIA) semResp++; });
      var agora = Date.now(), ativos = 0, parados = 0, inativos = 0, nunca = 0, pend = 0;
      us.forEach(function (u) { var t = ultima(u), d = t ? Math.floor((agora - t) / DIA) : 9999; if (!u.email_confirmed_at) pend++; if (d < 7) ativos++; else if (d < 30) parados++; else inativos++; });
      var novos30 = us.filter(function (u) { return agora - new Date(u.created_at) < 30 * DIA; }).length;
      var vistos = {}; compras = compras.filter(function (c) { var k = String(c.pedido || ''); if (/^manual-/i.test(k)) return false; if (k) { if (vistos[k]) return false; vistos[k] = 1; } return true; });
      var vend30 = compras.filter(function (c) { return agora - new Date(c.created_at) < 30 * DIA; });
      var entDia = porDia(us.map(ultima).filter(Boolean).map(function (t) { return new Date(t); }), 14), posDia = porDia(posts.map(function (p) { return new Date(p.criado); }), 14);
      var por = {}; vend30.forEach(function (c) { var k = c.produto || '—'; por[k] = (por[k] || 0) + 1; });
      var tops = Object.keys(por).sort(function (a, b) { return por[b] - por[a]; }).slice(0, 5), mxT = tops.length ? por[tops[0]] : 1;
      var rec = us.slice().sort(function (a, b) { return new Date(b.created_at) - new Date(a.created_at); }).slice(0, 6);
      var tot = Math.max(us.length, 1);
      var todo = [
        { n: duvPend, t: 'Dúvidas esperando', c: '#ef4444', go: 'prof:duvidas' },
        { n: ped, t: 'Pedidos de mentoria', c: '#f59e0b', go: 'prof:mentorias' },
        { n: semResp, t: 'Comentários sem resposta', c: '#5b7bff', go: 'prof:comentarios' },
        { n: parados + inativos, t: 'Alunos sem entrar há 7+ dias', c: '#f59e0b', go: 'adm:alunos' },
        { n: pend, t: 'Acessos não confirmados', c: '#94a3b8', go: 'adm:usuarios' }
      ];
      el.dataset.ok = '1';
      el.innerHTML =
        '<div class="ds-h"><b>📊 Painel do dia</b><button class="admin-btn admin-btn-ghost admin-btn-sm" data-ds="recarregar">🔄 Atualizar</button></div>' +
        '<div class="ds-sec">Pra resolver agora</div><div class="ds-todo">' + todo.map(function (x) { return '<button type="button" class="ds-t' + (x.n ? ' hot' : ' zero') + '" style="--c:' + x.c + '" data-ds-go="' + x.go + '"><b>' + x.n + '</b><span>' + x.t + '</span></button>'; }).join('') + '</div>' +
        '<div class="ds-sec">Números</div><div class="ds-num">' +
        '<div class="ds-n"><b>' + us.length + '</b><small>Alunos no total</small></div><div class="ds-n"><b style="color:var(--green)">' + novos30 + '</b><small>Novos (30 dias)</small></div><div class="ds-n"><b style="color:var(--accent)">' + ativos + '</b><small>Ativos (7 dias)</small></div><div class="ds-n"><b style="color:var(--gold)">' + vend30.length + '</b><small>Vendas (30 dias)</small></div></div>' +
        '<div class="ds-sec">Gráficos</div><div class="ds-gr">' +
        '<div class="ds-c"><h4>Alunos que entraram (últimos 14 dias)</h4>' + barras(entDia.v, entDia.l, 'var(--green)') + '<small style="color:var(--fg3);font-size:11.5px">Conta a última vez que cada aluno abriu a plataforma.</small></div>' +
        '<div class="ds-c"><h4>Posts na comunidade (14 dias)</h4>' + barras(posDia.v, posDia.l, 'var(--accent)') + '</div>' +
        '<div class="ds-c"><h4>Como está a turma</h4><div class="ds-bar"><i style="width:' + (ativos / tot * 100) + '%;background:#22c55e"></i><i style="width:' + (parados / tot * 100) + '%;background:#f59e0b"></i><i style="width:' + (inativos / tot * 100) + '%;background:#ef4444"></i></div>' +
        '<div class="ds-lg"><span><i style="background:#22c55e"></i>Ativos ' + ativos + '</span><span><i style="background:#f59e0b"></i>Parados ' + parados + '</span><span><i style="background:#ef4444"></i>Inativos ' + inativos + '</span></div></div>' +
        '<div class="ds-c"><h4>Mais vendidos (30 dias)</h4>' + (tops.length ? tops.map(function (k) { return '<div class="ds-hb"><span>' + esc(k) + '</span><div><i style="width:' + (por[k] / mxT * 100) + '%"></i></div><em>' + por[k] + '</em></div>'; }).join('') : '<div style="color:var(--fg3);font-size:12.5px">Nenhuma venda nos últimos 30 dias.</div>') + '</div>' +
        '<div class="ds-c"><h4>Últimos cadastros</h4>' + rec.map(function (u) { return '<div class="ds-rc"><b>' + esc(nomeDe(u)) + '</b><small>' + new Date(u.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + '</small></div>'; }).join('') + '</div></div>';
    } catch (e) { el.innerHTML = '<div class="admin-loading" style="color:var(--red)">Não consegui montar o painel: ' + esc(e.message || e) + '</div>'; }
    carregando = false;
  }

  function ir(go) {
    var p = go.split(':'), k = p[0], v = p[1];
    if (k === 'adm') { var bt = [].filter.call(document.querySelectorAll('#pane-admin .admin-tab'), function (b) { return (b.getAttribute('onclick') || '').indexOf("'" + v + "'") >= 0; })[0]; if (bt) bt.click(); return; }
    if (window.EBG_MODOS) { EBG_MODOS.professor(); setTimeout(function () { var b = document.querySelector('#mm-prof .mm-tab[data-t="' + v + '"]'); if (b) b.click(); }, 120); }
  }
  document.addEventListener('click', function (e) {
    var g = e.target.closest('[data-ds-go]'); if (g) { ir(g.dataset.dsGo); return; }
    if (e.target.closest('[data-ds="recarregar"]')) painel();
  });

  var RENOMEAR = { usuarios: '🔑 Acessos', mt10: '⚙️ Maratona 10 meses' }, ESCONDER = ['metricas', 'duvidas', 'mentorias'];
  function arrumar() {
    var tabs = document.querySelector('#pane-admin .admin-tabs'); if (!tabs) return false;
    css();
    if (!$('adm-painel')) {
      var us = $('adm-usuarios'); if (!us) return false;
      var p = document.createElement('div'); p.className = 'admin-panel'; p.id = 'adm-painel'; p.innerHTML = '<div id="adm-painel-c"></div>'; us.parentNode.insertBefore(p, us);
      var b = document.createElement('button'); b.className = 'admin-tab'; b.textContent = '📊 Painel'; b.setAttribute('onclick', "adminTab('painel',this)"); tabs.insertBefore(b, tabs.firstChild);
      var ant = window.adminTab; window.adminTab = function (tab) { var r = ant.apply(this, arguments); if (tab === 'painel') painel(); return r; };
      document.querySelectorAll('#pane-admin .admin-tab.active').forEach(function (x) { x.classList.remove('active'); }); us.classList.remove('active'); b.classList.add('active'); p.classList.add('active');
      painel();
    }
    [].forEach.call(tabs.querySelectorAll('.admin-tab'), function (b) {
      var m = (b.getAttribute('onclick') || '').match(/adminTab\('([\w-]+)'/); if (!m) return; var k = m[1];
      if (RENOMEAR[k] && b.textContent !== RENOMEAR[k]) b.textContent = RENOMEAR[k];
      if (ESCONDER.indexOf(k) >= 0) b.style.display = 'none';
    });
    return true;
  }
  var t0 = setInterval(function () { if (window.admFetch && window.adminTab && arrumar()) { clearInterval(t0); setInterval(arrumar, 2500); } }, 700);
  window.EBG_DASH = { recarregar: painel };
})();
