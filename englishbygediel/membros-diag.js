/* Diagnóstico: abrir membros.html?diag=1 mostra o que o app enxerga (login, módulos, aulas). Pra aluno mandar print. */
(function () {
  if (!/[?&]diag=1/.test(location.search)) return;
  var o = document.createElement('pre'); o.setAttribute('data-notr', '1');
  o.style.cssText = 'position:fixed;inset:0;z-index:99999;margin:0;padding:16px;overflow:auto;background:#0b1220;color:#d1fae5;font:13px/1.5 ui-monospace,Menlo,monospace;white-space:pre-wrap';
  o.textContent = 'Diagnóstico… aguarde';
  document.body.appendChild(o);
  var x = document.createElement('button'); x.textContent = 'Fechar'; x.style.cssText = 'position:fixed;top:10px;right:10px;z-index:100000;padding:8px 12px'; x.onclick = function () { o.remove(); x.remove(); }; document.body.appendChild(x);
  setTimeout(async function () {
    var L = [];
    try {
      var sb = window._sb; L.push('versão: ' + (document.querySelector('script[src*="membros-diag"]') || {}).src);
      var ss = (await sb.auth.getSession()).data.session;
      L.push('sessão: ' + (ss ? 'SIM' : 'NÃO (visitante)'));
      var u = (await sb.auth.getUser()).data.user;
      L.push('e-mail: ' + (u ? u.email : '—')); L.push('confirmado: ' + (u && u.email_confirmed_at ? 'sim' : 'NÃO')); L.push('id: ' + (u ? u.id : '—'));
      var m = await sb.from('mi_modules').select('id,name,trilha'); L.push('módulos: ' + (m.error ? 'ERRO ' + m.error.message : (m.data || []).length));
      var l = await sb.from('mi_lessons').select('id,published,youtube_url'); L.push('aulas: ' + (l.error ? 'ERRO ' + l.error.message : (l.data || []).length + ' (publicadas ' + (l.data || []).filter(function (a) { return a.published; }).length + ')'));
      var a = await sb.from('compras').select('produto').limit(20); L.push('compras visíveis: ' + (a.error ? 'ERRO ' + a.error.message : JSON.stringify((a.data || []).map(function (c) { return c.produto; }))));
      L.push('cache de módulos: ' + (localStorage.getItem('mi_mods_cache') ? 'tem' : 'vazio'));
      L.push('service worker: ' + ((navigator.serviceWorker && navigator.serviceWorker.controller) ? 'ativo' : 'não'));
      L.push('aparelho: ' + navigator.userAgent);
    } catch (e) { L.push('ERRO: ' + (e.message || e)); }
    o.textContent = L.join('\n');
  }, 2500);
})();
