/* Admin › 📋 Planilha: todos os alunos numa tabela (nome, e-mail, plano, nível, início/fim, último acesso, WhatsApp). Busca, ordena e baixa em CSV. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var sb = function () { return window._sb; };
  var L = [], ord = { k: 'nome', d: 1 }, carregado = false;
  var COLS = [['nome', 'Nome'], ['email', 'E-mail'], ['plano', 'Plano'], ['nivel', 'Nível'], ['inicio', 'Início'], ['fim', 'Fim'], ['ultimo', 'Último acesso'], ['wpp', 'WhatsApp']];
  var css = document.createElement('style');
  css.textContent = '#pl-tab-wrap{overflow:auto;border:1px solid var(--border);border-radius:12px;max-height:68vh}#pl-tab{border-collapse:collapse;width:100%;font-size:12.5px}#pl-tab th{position:sticky;top:0;background:var(--surface2);text-align:left;padding:9px 10px;cursor:pointer;white-space:nowrap;font-weight:800;border-bottom:1px solid var(--border)}#pl-tab td{padding:8px 10px;border-bottom:1px solid var(--border);white-space:nowrap}#pl-tab tr:hover td{background:var(--surface2)}#pl-tab a{color:var(--accent);font-weight:700;text-decoration:none}';
  document.head.appendChild(css);
  var mes = function (d) { if (!d) return ''; var p = String(d).slice(0, 7).split('-'); return p[1] + '/' + p[0]; };
  var dt = function (d) { if (!d) return ''; var x = new Date(d); return isNaN(x) ? '' : x.toLocaleDateString('pt-BR'); };
  async function dados() {
    var ses = (await sb().auth.getSession()).data.session, us = [];
    try { var r = await fetch('/.netlify/functions/membros-admin', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (ses ? ses.access_token : '') }, body: JSON.stringify({ path: '/auth/v1/admin/users?page=1&per_page=1000', method: 'GET' }) }); us = (await r.json()).users || []; } catch (e) {}
    var q = function (t, s) { return sb().from(t).select(s).then(function (x) { return x.data || []; }, function () { return []; }); };
    var R = await Promise.all([q('mi_perfis', '*'), q('mi_mentorias', '*'), q('mi_ultimo_acesso', 'user_id,ultimo'), q('mi_mentoria_notas', '*'), q('compras', 'email,produto')]);
    var pf = {}, ua = {}, mn = {}; R[0].forEach(function (x) { pf[x.user_id] = x; }); R[2].forEach(function (x) { ua[x.user_id] = x.ultimo; });
    var nt = {}; R[3].forEach(function (x) { nt[x.mentoria_id] = x; });
    R[1].forEach(function (m) { (m.emails || []).forEach(function (e) { mn[String(e).toLowerCase()] = m; }); });
    var cp = {}; R[4].forEach(function (c) { var e = String(c.email || '').toLowerCase(); (cp[e] = cp[e] || []).push(c.produto || ''); });
    L = us.filter(function (u) { return u.email; }).map(function (u) {
      var e = u.email.toLowerCase(), p = pf[u.id] || {}, m = mn[e] || {}, md = u.user_metadata || {}, n = nt[m.id] || {};
      var plano = p.plano || (cp[e] ? cp[e].join(' + ') : '') || 'Grátis';
      return { nome: md.full_name || md.name || e.split('@')[0], email: e, plano: plano, nivel: n.nivel || '', inicio: m.inicio || p.aluno_desde || '', fim: m.fim || '', ultimo: ua[u.id] || u.last_sign_in_at || '', wpp: p.whatsapp || m.whatsapp || md.whatsapp || '' };
    });
    carregado = true;
  }
  function tabela() {
    var q = ($('pl-busca').value || '').toLowerCase(), l = L.filter(function (x) { return !q || (x.nome + ' ' + x.email + ' ' + x.plano).toLowerCase().indexOf(q) >= 0; });
    l.sort(function (a, b) { return String(a[ord.k] || '').localeCompare(String(b[ord.k] || ''), 'pt-BR', { numeric: true }) * ord.d; });
    $('pl-n').textContent = l.length + ' alunos';
    $('pl-tab').innerHTML = '<tr>' + COLS.map(function (c) { return '<th data-k="' + c[0] + '">' + c[1] + (ord.k === c[0] ? (ord.d > 0 ? ' ▲' : ' ▼') : '') + '</th>'; }).join('') + '</tr>' + l.map(function (x) {
      var n = String(x.wpp).replace(/\D/g, '');
      return '<tr><td><b>' + esc(x.nome) + '</b></td><td>' + esc(x.email) + '</td><td>' + esc(x.plano) + '</td><td>' + esc(x.nivel) + '</td><td>' + esc(mes(x.inicio)) + '</td><td>' + esc(mes(x.fim)) + '</td><td>' + esc(dt(x.ultimo)) + '</td><td>' + (n ? '<a target="_blank" rel="noopener" href="https://web.whatsapp.com/send?phone=' + n + '">' + esc(x.wpp) + '</a>' : '') + '</td></tr>';
    }).join('');
    tabela.atual = l;
  }
  function csv() {
    var l = tabela.atual || L, lin = [COLS.map(function (c) { return c[1]; }).join(';')].concat(l.map(function (x) { return COLS.map(function (c) { return '"' + String(c[0] === 'ultimo' ? dt(x.ultimo) : (c[0] === 'inicio' || c[0] === 'fim') ? mes(x[c[0]]) : x[c[0]] || '').replace(/"/g, '""') + '"'; }).join(';'); }));
    var b = new Blob(['﻿' + lin.join('\n')], { type: 'text/csv;charset=utf-8' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'alunos.csv'; document.body.appendChild(a); a.click(); a.remove();
  }
  async function abrir() {
    var pa = $('adm-planilha'); if (!pa) return;
    if (!$('pl-busca')) {
      pa.innerHTML = '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px"><input class="admin-inp" id="pl-busca" placeholder="Buscar por nome, e-mail ou plano…" style="flex:1;min-width:200px"><span id="pl-n" style="font-size:12px;color:var(--fg2)"></span><button class="admin-btn admin-btn-primary admin-btn-sm" id="pl-csv">⬇ Baixar CSV</button><button class="admin-btn admin-btn-ghost admin-btn-sm" id="pl-rec">↻</button></div><div id="pl-tab-wrap"><table id="pl-tab"></table></div>';
      $('pl-busca').addEventListener('input', tabela); $('pl-csv').addEventListener('click', csv); $('pl-rec').addEventListener('click', async function () { carregado = false; $('pl-tab').innerHTML = '<tr><td>Carregando…</td></tr>'; await dados(); tabela(); });
      $('pl-tab').addEventListener('click', function (e) { var h = e.target.closest('th[data-k]'); if (!h) return; ord = { k: h.dataset.k, d: ord.k === h.dataset.k ? -ord.d : 1 }; tabela(); });
    }
    if (!carregado) { $('pl-tab').innerHTML = '<tr><td>Carregando…</td></tr>'; await dados(); }
    tabela();
  }
  function montar() {
    var tabs = document.querySelector('#pane-admin .admin-tabs'), ref = $('adm-usuarios'); if (!tabs || !ref) return false;
    if ($('adm-planilha')) return true;
    var bt = document.createElement('button'); bt.className = 'admin-tab'; bt.textContent = '📋 Planilha'; bt.setAttribute('onclick', "adminTab('planilha',this)"); tabs.appendChild(bt);
    var pa = document.createElement('div'); pa.className = 'admin-panel'; pa.id = 'adm-planilha'; ref.parentNode.appendChild(pa);
    bt.addEventListener('click', abrir); return true;
  }
  var t = setInterval(function () { if (montar()) clearInterval(t); }, 600);
})();
