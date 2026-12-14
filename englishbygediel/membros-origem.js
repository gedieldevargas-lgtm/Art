/* Painel admin: ORIGEM de cada aluno (por onde entrou) + filtros (origem, pago x grátis) + blocos por plano.
   Usado pelas duas listas de alunos (👥 Alunos em membros.html e 🎓 Alunos em membros-alunos.js).
   De onde vem a origem (nada novo no banco: tudo está no login do aluno, user_metadata):
   · origem_manual: o que o Gediel marcou na ficha (vale mais que tudo)
   · via: o que o cadastro guardou do link (?de= da bio, utm de anúncio, site de onde veio) — origem-via.js
   · origem (gratis/eom/culture/devocional), convite, maratona, pedido (conta criada pela compra na Kiwify)
   O que não dá pra saber (alunos antigos) fica "Desconhecida". */
(function () {
  'use strict';
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var O = [
    { k: 'trafego', nome: 'Tráfego pago', cor: '#ef4444' },
    { k: 'instagram', nome: 'Instagram', cor: '#d946ef' },
    { k: 'facebook', nome: 'Facebook', cor: '#2563eb' },
    { k: 'youtube', nome: 'YouTube', cor: '#dc2626' },
    { k: 'whatsapp', nome: 'WhatsApp', cor: '#16a34a' },
    { k: 'tiktok', nome: 'TikTok', cor: '#0f172a' },
    { k: 'compra', nome: 'Compra Kiwify', cor: '#f59e0b' },
    { k: 'convite', nome: 'Link privado', cor: '#6366f1' },
    { k: 'maratona', nome: 'Maratona', cor: '#0ea5e9' },
    { k: 'eom', nome: 'Link EOM', cor: '#10b981' },
    { k: 'devocional', nome: 'Devocional', cor: '#14b8a6' },
    { k: 'culture', nome: 'Link Culture', cor: '#8b5cf6' },
    { k: 'gratis', nome: 'Link geral', cor: '#3b82f6' },
    { k: 'indicacao', nome: 'Indicação', cor: '#ec4899' },
    { k: 'painel', nome: 'Criado por você', cor: '#64748b' },
    { k: 'desconhecida', nome: 'Desconhecida', cor: '#94a3b8' }
  ];
  var MAP = {}; O.forEach(function (o) { MAP[o.k] = o; });
  var LINKS = ['devocional', 'eom', 'culture', 'gratis'];
  var PERFIS = { eom: '@englishonmission', metodo: '@metodointeligente', escola: '@escolainfly', viagens: '@inflyviagens', ebg: '@englishbygediel' };
  var PL = [
    { k: 'inteligente', nome: 'Inteligente', ic: 'prisma.webp?v=2' },
    { k: 'genio', nome: 'Gênio', ic: 'planos.svg' },
    { k: 'eom', nome: 'Mission', ic: 'eom.webp?v=2' },
    { k: 'gratis', nome: 'Grátis', ic: 'indicar.webp?v=2' }
  ];
  var kiwify = function (c) { return !/^(manual|convite|maratona)-/i.test(String(c.pedido || '')); };

  // canal (rede/anúncio) a partir do que o cadastro guardou do link
  function canal(v) {
    if (!v || typeof v !== 'object') return '';
    var med = String(v.med || ''), src = String(v.src || ''), de = String(v.de || ''), ref = String(v.ref || ''), tudo = [de, src, ref].join(' ');
    if (v.gc || /pag|paid|cpc|ppc|ads|anuncio|trafego|sponsor|patrocin/.test(med) || /ads|anuncio|trafego/.test(src)) return 'trafego';
    if (/youtu/.test(tudo)) return 'youtube';
    if (/whats|wa\.me|^wa$|(^| )wa( |$)/.test(tudo)) return 'whatsapp';
    if (/tiktok/.test(tudo)) return 'tiktok';
    if (/insta|(^| )ig( |$)/.test(tudo) || (de && PERFIS[de])) return 'instagram';
    if (/facebook|(^| )fb( |$)/.test(tudo)) return 'facebook';
    if (de) return 'instagram';                       // ?de= é sempre o link da bio de um perfil do Instagram
    if (v.fb) return 'instagram';                     // fbclid sem outra pista: link vindo do Instagram/Facebook
    return '';
  }
  function detCanal(v) {
    if (!v) return '';
    var p = [];
    if (v.de) p.push(PERFIS[v.de] || (v.de === 'instagram' ? 'bio' : 'bio ' + v.de));
    if (v.camp) p.push(v.camp);
    else if (v.src && !v.de) p.push(v.src);
    return p.join(' · ');
  }
  // { k, nome, cor, det, manual }
  function de(u, rows) {
    var m = (u && u.user_metadata) || {}, rs = rows || [], r;
    var link = m.convite ? 'convite' : m.maratona ? 'maratona' : LINKS.indexOf(String(m.origem || '').toLowerCase()) >= 0 ? String(m.origem).toLowerCase() : '';
    var compra = rs.filter(kiwify)[0];
    if (!link && (m.pedido || compra)) link = 'compra';
    var cn = canal(m.via);
    if (m.origem_manual && MAP[m.origem_manual]) r = { k: m.origem_manual, manual: true, det: '' };
    else if (cn) r = { k: cn, det: [detCanal(m.via), link ? MAP[link].nome : ''].filter(Boolean).join(' · ') };
    else if (link) r = { k: link, det: link === 'compra' ? String((compra && compra.produto) || m.produto || '') : '' };
    else r = { k: 'desconhecida', det: '' };
    r.nome = MAP[r.k].nome; r.cor = MAP[r.k].cor;
    return r;
  }
  function chip(o, extra) { return '<span class="or-c" style="--c:' + o.cor + '"' + (o.det ? ' title="' + esc(o.det) + '"' : '') + '>' + esc(o.nome) + (extra || '') + '</span>'; }

  // items: [{ o: de(...), p: { k, pago, lib } }]  ·  f: { o: 'todas', pg: 'todos' }
  function passa(it, f) {
    var okO = !f.o || f.o === 'todas' || it.o.k === f.o;
    var t = it.p.pago ? 'pago' : it.p.lib ? 'lib' : 'gratis';
    return okO && (!f.pg || f.pg === 'todos' || f.pg === t);
  }
  function barras(items, f, ns) {
    var cp = { todos: items.length, pago: 0, lib: 0, gratis: 0 }, co = {};
    items.forEach(function (it) { cp[it.p.pago ? 'pago' : it.p.lib ? 'lib' : 'gratis']++; co[it.o.k] = (co[it.o.k] || 0) + 1; });
    var b = function (tipo, v, txt, n, cor) {
      var on = (f[tipo] || (tipo === 'o' ? 'todas' : 'todos')) === v;
      return '<button type="button" class="' + (on ? 'on' : '') + '" data-or="' + ns + '|' + tipo + '|' + v + '">' + (cor ? '<i style="background:' + cor + '"></i>' : '') + esc(txt) + ' <span>' + n + '</span></button>';
    };
    var pg = [['todos', 'Todos'], ['pago', 'Pagos'], ['lib', 'Liberados'], ['gratis', 'Grátis']].filter(function (x) { return x[0] !== 'lib' || cp.lib; })
      .map(function (x) { return b('pg', x[0], x[1], cp[x[0]], x[0] === 'pago' ? '#d4a017' : x[0] === 'gratis' ? '#94a3b8' : x[0] === 'lib' ? '#22c55e' : ''); }).join('');
    var or = b('o', 'todas', 'Todas', items.length) + O.filter(function (o) { return co[o.k]; }).map(function (o) { return b('o', o.k, o.nome, co[o.k], o.cor); }).join('');
    return '<div class="or-bar">' + pg + '</div><div class="or-bar or-bar-o">' + or + '</div>';
  }
  // ordem: Inteligente, Gênio, Mission, Grátis
  function grupos(items) {
    return PL.map(function (g) { return { k: g.k, nome: g.nome, ic: 'img/icons/' + g.ic, items: items.filter(function (it) { return it.p.k === g.k; }) }; })
      .filter(function (g) { return g.items.length; });
  }
  function cab(g) { return '<div class="or-gh"><img src="' + g.ic + '" alt="" draggable="false"><b>' + esc(g.nome) + '</b><span>' + g.items.length + '</span></div>'; }
  // clique nas barras: devolve { tipo, v } se o clique foi numa barra deste ns
  function clique(e, ns) {
    var b = e.target.closest && e.target.closest('[data-or]'); if (!b) return null;
    var p = b.getAttribute('data-or').split('|'); if (p[0] !== ns) return null;
    return { tipo: p[1], v: p[2] };
  }
  // escolher a origem na ficha (tocar na marcada de novo volta pro automático)
  function seletor(u, rows, ns) {
    var o = de(u, rows), m = (u.user_metadata || {});
    return '<div class="or-sel">' + O.filter(function (x) { return x.k !== 'desconhecida'; }).map(function (x) {
      var on = o.k === x.k;
      return '<button type="button" class="' + (on ? 'on' : '') + '" style="--c:' + x.cor + '" data-or-set="' + ns + '|' + u.id + '|' + (on && m.origem_manual ? '' : x.k) + '">' + esc(x.nome) + '</button>';
    }).join('') + '</div>' + (o.det || o.manual || o.k === 'desconhecida' ? '<div class="or-det">' + esc(o.k === 'desconhecida' ? 'Desconhecida: toque numa pra marcar' : o.manual ? 'Marcada por você · toque de novo pra voltar ao automático' : o.det) + '</div>' : '');
  }
  async function salvar(uid, k) {
    if (!window.admFetch) throw new Error('sem acesso de admin');
    var r = await admFetch('/auth/v1/admin/users/' + uid, { method: 'PUT', body: JSON.stringify({ user_metadata: { origem_manual: k || null } }) });
    if (!r.ok) { var j = await r.json().catch(function () { return {}; }); throw new Error(j.msg || j.erro || ('erro ' + r.status)); }
    return r.json().catch(function () { return null; });
  }
  function css() {
    if (document.getElementById('or-css')) return;
    var s = document.createElement('style'); s.id = 'or-css';
    s.textContent = '.or-c{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:700;line-height:1;color:var(--fg2);background:var(--surface2);border:1px solid var(--border);border-radius:99px;padding:4px 8px 4px 7px;white-space:nowrap;max-width:100%;vertical-align:middle}' +
      '.or-c::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--c);flex:none}' +
      '.or-bar{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-bottom:8px;padding-bottom:2px}.or-bar::-webkit-scrollbar{display:none}' +
      '.or-bar button{display:inline-flex;align-items:center;gap:6px;flex:none;border:1px solid var(--border);background:var(--surface2);color:var(--fg2);border-radius:99px;padding:6px 11px;font:inherit;font-size:12px;font-weight:700;cursor:pointer;line-height:1.2}' +
      '.or-bar button i{width:8px;height:8px;border-radius:50%;flex:none}.or-bar button span{opacity:.6;font-weight:800}' +
      '.or-bar button.on{background:var(--fg);color:var(--bg,#fff);border-color:var(--fg)}.or-bar button.on span{opacity:.8}' +
      '.or-bar-o{margin-bottom:12px}' +
      '.or-gh{display:flex;align-items:center;gap:8px;margin:14px 0 8px;font-size:14px}.or-gh:first-child{margin-top:0}.or-gh img{width:26px;height:26px;border-radius:8px;flex:none;display:block}.or-gh b{font-weight:800}.or-gh span{font-size:12px;font-weight:800;color:var(--fg3);background:var(--surface2);border-radius:99px;padding:2px 8px}' +
      '.or-sel{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:4px}.or-sel button{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--border);background:var(--surface2);color:var(--fg3);border-radius:99px;padding:6px 11px;font:inherit;font-size:12px;font-weight:700;cursor:pointer}' +
      '.or-sel button::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--c);opacity:.5}.or-sel button.on{color:var(--fg);border-color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent)}.or-sel button.on::before{opacity:1}' +
      '.or-det{font-size:11.5px;color:var(--fg3);margin-bottom:6px}';
    document.head.appendChild(s);
  }
  css();
  window.EBG_ORIGEM = { lista: O, de: de, chip: chip, passa: passa, barras: barras, grupos: grupos, cab: cab, clique: clique, seletor: seletor, salvar: salvar, canal: canal };
})();
