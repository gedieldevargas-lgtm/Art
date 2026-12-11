/* Perfil de colegas (toque na foto/nome) + lista de colegas + gráfico de evolução no Meu plano.
   Precisa do SQL RODAR-10-PERFIL-PUBLICO (mi_perfil_pub). Sem ele, o perfil abre só com foto, nome e posts. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var sb = function () { return window._sb; };
  var dia = function (d) { var p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); };

  var css = document.createElement('style');
  css.textContent =
    '[data-uid],[data-colega-nome]{cursor:pointer}' +
    '#cl-ov{position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px}' +
    '#cl-ov .cl-bx{width:100%;max-width:440px;max-height:88vh;overflow:auto;background:var(--bg2,#14281f);color:var(--fg,#f5efe0);border:1px solid rgba(243,226,168,.25);border-radius:22px;padding:22px 18px 18px;position:relative}' +
    '#cl-ov .cl-x{position:absolute;top:10px;right:12px;border:0;background:none;color:inherit;font-size:20px;cursor:pointer;opacity:.7}' +
    '#cl-ov .cl-top{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;margin-bottom:14px}' +
    '#cl-ov .cl-ft{width:96px;height:96px;border-radius:50%;background:#d4b25c center/cover;display:flex;align-items:center;justify-content:center;font-size:38px;font-weight:800;color:#14281f}' +
    '#cl-ov .cl-nm{font-size:20px;font-weight:800}' +
    '#cl-ov .cl-st{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:6px 0 14px}' +
    '#cl-ov .cl-st span{background:rgba(255,255,255,.07);border:1px solid rgba(243,226,168,.2);border-radius:99px;padding:6px 12px;font-size:13px;font-weight:700}' +
    '#cl-ov h5{margin:14px 0 8px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.65}' +
    '#cl-ov .cl-cq{display:flex;flex-wrap:wrap;gap:8px}#cl-ov .cl-cq span{font-size:12px;background:rgba(255,255,255,.06);border-radius:12px;padding:6px 10px;display:flex;gap:6px;align-items:center}' +
    '#cl-ov .cl-po{background:rgba(255,255,255,.05);border-radius:14px;padding:10px 12px;margin-bottom:8px;font-size:13.5px;line-height:1.4;white-space:pre-wrap;word-break:break-word}#cl-ov .cl-po small{display:block;opacity:.55;margin-top:4px;font-size:11px}' +
    '#cl-ov .cl-li{display:flex;align-items:center;gap:10px;padding:8px;border-radius:12px;cursor:pointer}#cl-ov .cl-li:hover{background:rgba(255,255,255,.07)}#cl-ov .cl-li .cl-ft{width:40px;height:40px;font-size:16px}' +
    '#cl-ov .cl-bs{width:100%;box-sizing:border-box;padding:10px 12px;border-radius:12px;border:1px solid rgba(243,226,168,.25);background:rgba(0,0,0,.25);color:inherit;margin-bottom:10px;font-size:14px}' +
    '#cl-btn{float:right;border:1px solid rgba(243,226,168,.3);background:rgba(0,0,0,.25);color:#f3e2a8;border-radius:99px;padding:5px 12px;font-size:12px;font-weight:800;cursor:pointer}' +
    '#pl-evo{margin-top:16px}#pl-evo .ev{display:flex;align-items:flex-end;gap:6px;height:90px;margin:8px 0 4px}#pl-evo .ev i{flex:1;border-radius:6px 6px 2px 2px;background:var(--accent,#5b7bff);min-height:3px;position:relative}#pl-evo .ev i b{position:absolute;top:-16px;left:0;right:0;text-align:center;font-size:11px;font-style:normal}' +
    '#pl-evo .lb{display:flex;gap:6px;font-size:10.5px;opacity:.6}#pl-evo .lb span{flex:1;text-align:center}';
  document.head.appendChild(css);

  function fechar() { var o = $('cl-ov'); if (o) o.remove(); }
  function caixa(html) {
    fechar();
    var o = document.createElement('div'); o.id = 'cl-ov'; o.setAttribute('data-notr', '1');
    o.innerHTML = '<div class="cl-bx" role="dialog" aria-modal="true"><button class="cl-x" type="button" aria-label="Fechar">✕</button>' + html + '</div>';
    o.addEventListener('click', function (e) { if (e.target === o || e.target.closest('.cl-x')) fechar(); });
    document.body.appendChild(o); return o;
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechar(); });

  function foto(pf, nome, prof) {
    var f = pf && pf.foto && pf.status !== 'reprovada' && pf.status !== 'rejeitada' ? pf.foto : '';
    var core = '<div class="cl-ft"' + (f ? ' style="background-image:url(' + esc(f) + ');font-size:0"' : '') + '>' + (f ? '' : esc((nome || '?')[0].toUpperCase())) + '</div>';
    var pl = prof ? 'professor' : pf && pf.plano;
    return window.EBG_MOLDURA && pl ? EBG_MOLDURA.cerca(core, pl) : core;
  }
  var ago = function (t) { return new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }); };

  async function abrir(uid, nomeFb) {
    if (!uid || !sb()) return;
    var o = caixa('<div style="padding:30px;text-align:center;opacity:.7">Carregando…</div>');
    var q = function (p) { return Promise.resolve(p).then(function (r) { return r.error ? null : (r.data || []); }, function () { return null; }); };
    var res = await Promise.all([
      q(sb().from('mi_perfis').select('user_id,nome,foto,status,plano').eq('user_id', uid).limit(1)),
      q(sb().from('mi_perfil_pub').select('*').eq('user_id', uid).limit(1)),
      q(sb().from('mi_conquistas').select('badge').eq('user_id', uid)),
      q(sb().from('mi_mural').select('body,tipo,created_at,status,parent_id,user_name,selo').eq('user_id', uid).order('created_at', { ascending: false }).limit(12))
    ]);
    var pf = (res[0] || [])[0] || {}, pub = (res[1] || [])[0], cq = res[2] || [], po = (res[3] || []).filter(function (x) { return !x.parent_id && x.status !== 'pendente'; }).slice(0, 4);
    var nome = pf.nome || (po[0] && po[0].user_name) || nomeFb || 'Aluno', prof = po.some(function (x) { return x.selo === 'prof'; });
    var st = '';
    if (pub && pub.nivel) st += '<span>🎯 ' + esc(pub.nivel) + '</span>';
    if (pub) st += '<span>🔥 ' + (pub.ofensiva || 0) + '</span><span>🎬 ' + (pub.vistas || 0) + '</span>';
    var cqh = '';
    if (cq.length && window.EBG_CONQ) cqh = '<h5>Conquistas</h5><div class="cl-cq">' + cq.map(function (c) { var m = EBG_CONQ.POR[c.badge]; return m ? '<span>' + m.ic + esc(m.nome) + '</span>' : ''; }).join('') + '</div>';
    var poh = po.length ? '<h5>No mural</h5>' + po.map(function (x) { return '<div class="cl-po">' + esc(x.body) + '<small>' + ago(x.created_at) + '</small></div>'; }).join('') : '';
    o.querySelector('.cl-bx').innerHTML = '<button class="cl-x" type="button" aria-label="Fechar">✕</button><div class="cl-top">' + foto(pf, nome, prof) + '<div class="cl-nm">' + esc(nome) + '</div></div>' +
      (st ? '<div class="cl-st">' + st + '</div>' : '') + cqh + poh;
  }

  async function lista() {
    var o = caixa('<h3 style="margin:0 0 10px">👥 Colegas</h3><input class="cl-bs" placeholder="🔍" id="cl-q"><div id="cl-l" style="opacity:.7;padding:10px">Carregando…</div>');
    var r = await sb().rpc('colegas_lista');
    if (r.error || !r.data) r = await sb().from('mi_perfis').select('user_id,nome,foto,status,plano').limit(500);
    var rows = (r.data || []).filter(function (x) { return x.nome; }).sort(function (a, b) { return a.nome.localeCompare(b.nome); });
    var pinta = function (t) {
      var f = rows.filter(function (x) { return !t || x.nome.toLowerCase().indexOf(t) >= 0; });
      $('cl-l').style.opacity = 1;
      $('cl-l').innerHTML = f.length ? f.map(function (x) { return '<div class="cl-li" data-cl-u="' + esc(x.user_id) + '">' + foto(x, x.nome) + '<b>' + esc(x.nome) + '</b></div>'; }).join('') : 'Ninguém por aqui ainda.';
    };
    pinta(''); $('cl-q').addEventListener('input', function () { pinta(this.value.trim().toLowerCase()); });
    o.addEventListener('click', function (e) { var li = e.target.closest('[data-cl-u]'); if (li) abrir(li.getAttribute('data-cl-u')); });
  }

  document.addEventListener('click', async function (e) {
    if (e.target.closest('#cl-ov') || e.target.closest('#cl-btn')) return;
    var a = e.target.closest('[data-uid]');
    if (a && a.getAttribute('data-uid')) { e.preventDefault(); e.stopPropagation(); abrir(a.getAttribute('data-uid')); return; }
    var n = e.target.closest('[data-colega-nome]');
    if (n) { var nm = n.getAttribute('data-colega-nome'); try { var r = await sb().from('mi_perfis').select('user_id').ilike('nome', nm).limit(1); var u = r.data && r.data[0]; if (u) abrir(u.user_id, nm); } catch (x) {} }
  }, true);
  document.addEventListener('click', function (e) { if (e.target.closest('#cl-btn')) lista(); });

  /* botão "Colegas" no mural */
  setInterval(function () {
    var h = document.querySelector('.mu-h'); if (!h || $('cl-btn') || !/Mural da turma/.test(h.textContent)) return;
    var b = document.createElement('button'); b.id = 'cl-btn'; b.type = 'button'; b.setAttribute('data-notr', '1'); b.textContent = '👥 Colegas'; h.appendChild(b);
  }, 1500);

  /* publica o resumo do próprio aluno (nível, ofensiva, dias) pra os colegas verem */
  var ult = 0;
  async function publicar() {
    try {
      if (!window.MI_APP || !MI_APP.pub || !sb() || Date.now() - ult < 5 * 60000) return;
      var u = (await sb().auth.getUser()).data.user; if (!u) return; ult = Date.now();
      var p = MI_APP.pub();
      await sb().from('mi_perfil_pub').upsert({ user_id: u.id, nivel: p.nivel || null, ofensiva: p.seq || 0, vistas: p.vistas || 0, dias: p.dias || [], atualizado: new Date().toISOString() });
    } catch (e) {}
  }
  setTimeout(publicar, 7000); setInterval(publicar, 6 * 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) publicar(); });

  /* gráfico de evolução dentro do Meu plano: dias estudados e tarefas feitas por semana (8 semanas) */
  function semanas() {
    var p = MI_APP.pub(), set = {}; (p.dias || []).forEach(function (d) { set[d] = 1; });
    var seg = new Date(); seg.setHours(0, 0, 0, 0); seg.setDate(seg.getDate() - ((seg.getDay() + 6) % 7));
    var out = [];
    for (var w = 7; w >= 0; w--) {
      var ini = new Date(seg), n = 0, soma = 0, c = 0; ini.setDate(ini.getDate() - 7 * w);
      for (var i = 0; i < 7; i++) { var d = new Date(ini); d.setDate(d.getDate() + i); var k = dia(d); if (set[k]) n++; if (p.prog && p.prog[k] != null) { soma += p.prog[k]; c++; } }
      out.push({ l: ini.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), dias: n, tar: c ? Math.round(soma / c * 100) : 0 });
    }
    return out;
  }
  function barras(v, max, fmt, cor) {
    return '<div class="ev">' + v.map(function (x) { return '<i style="height:' + Math.max(3, x / max * 100) + '%;background:' + cor + '"><b>' + (x ? fmt(x) : '') + '</b></i>'; }).join('') + '</div>';
  }
  setInterval(function () {
    try {
      var pn = $('pane-plano'); if (!pn || !window.MI_APP || !MI_APP.pub) return;
      var box = pn.querySelector('.pl'); if (!box || !pn.querySelector('.pl-dias') || $('pl-evo')) return;
      var s = semanas(), d = document.createElement('div'); d.id = 'pl-evo'; d.className = 'pl-box'; d.setAttribute('data-notr', '1');
      d.innerHTML = '<h3 style="margin:0">📈 Sua evolução</h3><div style="font-size:12px;opacity:.7;margin-top:6px">Dias estudados por semana</div>' + barras(s.map(function (x) { return x.dias; }), 7, String, 'var(--green,#22c55e)') + '<div class="lb">' + s.map(function (x) { return '<span>' + x.l + '</span>'; }).join('') + '</div>' +
        '<div style="font-size:12px;opacity:.7;margin-top:14px">Tarefas feitas (%)</div>' + barras(s.map(function (x) { return x.tar; }), 100, function (v) { return v + '%'; }, 'var(--gold,#d4b25c)') + '<div class="lb">' + s.map(function (x) { return '<span>' + x.l + '</span>'; }).join('') + '</div>';
      box.appendChild(d);
    } catch (e) {}
  }, 1200);
})();
