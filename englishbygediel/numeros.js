/* Números da landing: visita, cliques e seções vistas, nas mesmas tabelas do Hub (o painel já lê).
   Só grava no site publicado: no endereço de teste não grava nada. */
(() => {
  const CFG = window.EBG_CONFIG || {}, SB = (CFG.supabaseUrl || '').replace(/\/$/, ''), CH = { apikey: CFG.supabaseAnonKey, Authorization: `Bearer ${CFG.supabaseAnonKey}` };
  const $$ = s => [...document.querySelectorAll(s)];
  window.EBG_VALE = /^(www\.)?gedielvargas\.com$|^englishbygediel\.netlify\.app$/.test(location.hostname);
  window.EBG_NUM = () => {}; window.EBG_VER = () => {};
  if (!SB || !CFG.supabaseAnonKey || !window.EBG_VALE) return;
  const id = () => crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
  let visitante = null, nova = false;
  try { visitante = localStorage.getItem('ebg:visitante'); if (!visitante) { visitante = id(); nova = true; localStorage.setItem('ebg:visitante', visitante); } } catch (e) { visitante = id(); nova = true; }
  const sessao = id(), corta = (v, n) => v == null ? null : String(v).slice(0, n);
  const post = (t, l) => fetch(`${SB}/rest/v1/${t}`, { method: 'POST', keepalive: true, headers: { ...CH, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(l) }).catch(() => {});
  const evento = (tipo, item, rotulo, secao, valor) => post('hub_eventos', [{ visitante, sessao, tipo, item: corta(item, 120), rotulo: corta(rotulo, 200), secao: corta(secao, 60), modo: corta(window.EBG_MODO || null, 40), valor: valor == null ? null : Math.round(valor) }]);
  const q = new URLSearchParams(location.search), ua = navigator.userAgent || '';
  post('hub_visitas', [{ visitante, sessao, nova, pagina: corta(location.pathname + location.search, 300), origem: corta(document.referrer || null, 500),
    utm_source: corta(q.get('utm_source'), 120), utm_medium: corta(q.get('utm_medium'), 120), utm_campaign: corta(q.get('utm_campaign'), 160), utm_content: corta(q.get('utm_content'), 160),
    de: corta(q.get('de'), 60), dispositivo: corta(ua, 400), tipo_aparelho: /iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'celular' : 'computador',
    tela: `${screen.width}x${screen.height}`, idioma: corta(navigator.language, 30), fuso: corta(Intl.DateTimeFormat().resolvedOptions().timeZone, 60) }]);
  document.addEventListener('click', e => { const a = e.target.closest('a'); if (!a || e.defaultPrevented) return; const s = a.closest('section,header,footer');
    evento(a.dataset.item === 'login' ? 'login' : 'link', a.dataset.item || a.href, (a.getAttribute('aria-label') || a.innerText || '').replace(/\s+/g, ' ').trim(), s ? s.id : ''); });
  /* seções vistas: na landing do modo só contam depois que a pessoa passa pelos dados (antes elas estão atrás da porta) */
  let vendo = false; const ver = () => { if (vendo) return; vendo = true;
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); evento('secao', x.target.id, '', x.target.id); } }), { threshold: .35 }); $$('section[id],footer[id]').forEach(s => io.observe(s)); } };
  if (document.getElementById('porta')) window.EBG_VER = ver; else ver();
  addEventListener('pagehide', () => evento('tempo', 'pagina', null, null, performance.now() / 1000));
  window.EBG_NUM = evento;
})();
