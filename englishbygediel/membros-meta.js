/* Home do aluno: 🎯 meta semanal (dias de estudo) com confete curto + 🆕 aviso de aula nova. Sem SQL. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var p2 = function (n) { return (n < 10 ? '0' : '') + n; };
  var dia = function (d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); };
  var LS = { g: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, s: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

  var css = document.createElement('style');
  css.textContent =
    '#meta-sem,#nova-aula{margin:0 0 12px;border:1px solid var(--border);background:var(--surface,rgba(255,255,255,.05));border-radius:16px;padding:12px 14px;display:flex;align-items:center;gap:12px;flex-wrap:wrap}' +
    '#meta-sem .mt{font-weight:800;font-size:15px;white-space:nowrap}#meta-sem .dots{display:flex;gap:6px;flex:1;min-width:150px}' +
    '#meta-sem .dots i{flex:1;height:10px;border-radius:99px;background:rgba(127,127,127,.25);max-width:34px}#meta-sem .dots i.on{background:var(--green,#22c55e)}#meta-sem .dots i.hj{outline:2px solid var(--accent,#5b7bff);outline-offset:1px}' +
    '#meta-sem button.ch{border:1px solid var(--border);background:none;color:var(--fg);border-radius:99px;padding:5px 10px;font-weight:700;font-size:12px;cursor:pointer}' +
    '#meta-sem .alvo{display:none;gap:6px;width:100%}#meta-sem .alvo.on{display:flex;flex-wrap:wrap}#meta-sem .alvo button{width:38px;height:38px;border-radius:50%;border:1px solid var(--border);background:var(--surface2,rgba(127,127,127,.15));color:var(--fg);font-weight:800;cursor:pointer}#meta-sem .alvo button.sel{background:var(--accent,#5b7bff);color:#fff;border-color:transparent}' +
    '#nova-aula{border-color:var(--accent,#5b7bff);cursor:pointer}#nova-aula b{flex:1;min-width:0;font-size:14px}#nova-aula .x{border:0;background:none;color:var(--fg);opacity:.6;font-size:16px;cursor:pointer;padding:4px 8px}' +
    '.cf-p{position:fixed;top:-12px;width:9px;height:14px;z-index:9900;pointer-events:none;border-radius:2px;animation:cfq 1.7s ease-in forwards}@keyframes cfq{to{transform:translateY(105vh) rotate(540deg);opacity:.9}}';
  document.head.appendChild(css);

  function confete() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var cs = ['#22c55e', '#f59e0b', '#5b7bff', '#ef4444', '#d4b25c', '#ec4899'];
    for (var i = 0; i < 46; i++) {
      var e = document.createElement('i'); e.className = 'cf-p'; e.setAttribute('data-notr', '1');
      e.style.left = (Math.random() * 100) + 'vw'; e.style.background = cs[i % cs.length]; e.style.animationDelay = (Math.random() * .5) + 's'; e.style.animationDuration = (1.3 + Math.random() * .8) + 's';
      document.body.appendChild(e); (function (x) { setTimeout(function () { x.remove(); }, 2800); })(e);
    }
  }

  function semana() {
    var seg = new Date(); seg.setHours(0, 0, 0, 0); seg.setDate(seg.getDate() - ((seg.getDay() + 6) % 7));
    var set = {}; ((MI_APP.pub().dias) || []).forEach(function (d) { set[d] = 1; });
    var hoje = dia(new Date()), out = [], n = 0;
    for (var i = 0; i < 7; i++) { var d = new Date(seg); d.setDate(d.getDate() + i); var k = dia(d), on = !!set[k]; if (on) n++; out.push({ on: on, hj: k === hoje }); }
    return { dots: out, n: n, chave: dia(seg) };
  }

  function pintarMeta(home) {
    var m = MI_APP.meta(), alvo = (m && m.n) || 3, w = semana(), b = $('meta-sem');
    var html = '<span class="mt">🎯 ' + Math.min(w.n, 7) + '/' + alvo + '</span><div class="dots">' + w.dots.map(function (x) { return '<i class="' + (x.on ? 'on' : '') + (x.hj ? ' hj' : '') + '"></i>'; }).join('') + '</div><button type="button" class="ch" data-mt="ch">✎</button>' +
      '<div class="alvo" id="meta-alvo">' + [1, 2, 3, 4, 5, 6, 7].map(function (n) { return '<button type="button" data-mt="n" data-n="' + n + '" class="' + (n === alvo ? 'sel' : '') + '">' + n + '</button>'; }).join('') + '</div>';
    if (!b) { b = document.createElement('div'); b.id = 'meta-sem'; b.setAttribute('data-notr', '1'); home.insertBefore(b, home.firstChild); b.addEventListener('click', function (e) { var t = e.target.closest('[data-mt]'); if (!t) return; if (t.dataset.mt === 'ch') $('meta-alvo').classList.toggle('on'); else if (t.dataset.mt === 'n') { MI_APP.setMeta(+t.dataset.n); b.dataset.sig = ''; } }); }
    var sig = html + (b.querySelector('.alvo.on') ? 'o' : ''); if (b.dataset.sig === sig) return;
    var aberto = b.querySelector('.alvo.on'); b.innerHTML = html; if (aberto) $('meta-alvo').classList.add('on'); b.dataset.sig = sig;
    var fk = 'mi_meta_conf_' + w.chave;
    if (w.n >= alvo && !LS.g(fk)) { LS.s(fk, '1'); confete(); }
  }

  /* 🆕 aula nova: publicada nos últimos 10 dias e ainda não vista/dispensada */
  var novas = null, ult = 0;
  async function acharNova() {
    if (Date.now() - ult < 5 * 60000) return; ult = Date.now();
    try {
      var r = await window._sb.from('mi_lessons').select('id,module_id,title,published,youtube_url,release_at,created_at').eq('published', true).order('created_at', { ascending: false }).limit(30);
      if (r.error) return; var lim = Date.now() - 10 * 864e5, visto = {};
      try { visto = JSON.parse(LS.g('mi_nova_vista') || '{}'); } catch (e) {}
      novas = (r.data || []).filter(function (l) { var t = new Date(l.release_at || l.created_at).getTime(); return l.youtube_url && t >= lim && t <= Date.now() && !visto[l.id] && !(window.MI_APP && MI_APP.vista(l.id)); })[0] || null;
    } catch (e) {}
  }
  function pintarNova(home) {
    var b = $('nova-aula');
    if (!novas) { if (b) b.remove(); return; }
    if (b && b.dataset.id === novas.id) return; if (b) b.remove();
    b = document.createElement('div'); b.id = 'nova-aula'; b.dataset.id = novas.id; b.setAttribute('data-notr', '1');
    b.innerHTML = '<span style="font-size:22px">🆕</span><b>' + esc(novas.title) + '</b><button type="button" class="x" aria-label="Fechar">✕</button>';
    b.addEventListener('click', function (e) {
      var v = {}; try { v = JSON.parse(LS.g('mi_nova_vista') || '{}'); } catch (x) {} v[novas.id] = 1; LS.s('mi_nova_vista', JSON.stringify(v));
      var l = novas; novas = null; b.remove();
      if (e.target.closest('.x')) return;
      if (window.goTo) { try { goTo('modulos'); } catch (x) {} }
      setTimeout(function () { Promise.resolve(window.openModule && openModule(l.module_id)).then(function () { if (window.openLesson) openLesson(l.id); }); }, 400);
    });
    home.insertBefore(b, home.firstChild);
  }

  setInterval(function () {
    var home = $('pane-home'); if (!home || !home.classList.contains('active') || !window.MI_APP || !MI_APP.pub || !MI_APP.meta) return;
    if (!home.querySelector('.admin-loading')) { pintarMeta(home); acharNova().then(function () { pintarNova(home); }); }
  }, 1500);
})();
