/* Tema: Automático (claro de dia, escuro das 20h às 6h) · Claro · Escuro. O botão do topo alterna entre os 3. */
(function () {
  var K = 'mi_tema', prev = window.toggleTheme, ordem = ['auto', 'claro', 'escuro'];
  var NOMES = { auto: 'Automático (escuro das 20h às 6h)', claro: 'Claro', escuro: 'Escuro' };
  function ler() { try { var v = localStorage.getItem(K); return ordem.indexOf(v) >= 0 ? v : 'auto'; } catch (e) { return 'auto'; } }
  function gravar(v) { try { localStorage.setItem(K, v); } catch (e) {} }
  function noite() { var h = new Date().getHours(); return h >= 20 || h < 6; }
  function quer(m) { return m === 'escuro' || (m === 'auto' && noite()); }
  function aplicar() {
    var m = ler(), alvo = quer(m) ? 'dark' : 'light', atual = document.documentElement.getAttribute('data-theme');
    var b = document.getElementById('theme-toggle'); if (b) { b.dataset.modo = m; b.title = 'Tema: ' + NOMES[m] + ' (clique pra trocar)'; }
    if (atual === alvo) return;
    if (prev) { window.dark = alvo !== 'dark'; try { prev(); } catch (e) {} }
    document.documentElement.setAttribute('data-theme', alvo);
    try { if (window.__iconesTopo) window.__iconesTopo(); } catch (e) {}
  }
  window.toggleTheme = function () {
    var m = ordem[(ordem.indexOf(ler()) + 1) % ordem.length]; gravar(m); aplicar();
    if (window.toast) window.toast('Tema: ' + NOMES[m]);
  };
  var st = document.createElement('style');
  st.textContent = '#theme-toggle{position:relative}#theme-toggle[data-modo=auto]::after{content:"A";position:absolute;right:-2px;bottom:-2px;min-width:14px;height:14px;border-radius:99px;background:var(--accent,#5b7bff);color:#fff;font:800 9px/14px system-ui,sans-serif;text-align:center;pointer-events:none}';
  document.head.appendChild(st);
  function ini() { aplicar(); setInterval(aplicar, 60000); setTimeout(aplicar, 1500); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
})();
