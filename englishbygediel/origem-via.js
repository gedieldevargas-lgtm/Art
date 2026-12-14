/* Guarda por onde a pessoa chegou (link da bio ?de=, anúncio, utm, site de onde veio) por 30 dias,
   pra o cadastro (cadastro.html, devocional.html) registrar a ORIGEM do aluno.
   Vale o primeiro toque; os parâmetros da própria página do cadastro têm prioridade. */
(function () {
  var K = 'ebg_via', DIAS = 30;
  var c = function (x) { return String(x || '').trim().toLowerCase().replace(/[^a-z0-9._ -]/g, '').slice(0, 40); };
  function ler() { try { var v = JSON.parse(localStorage.getItem(K) || 'null'); if (v && Date.now() - (v.t || 0) < DIAS * 864e5) return v; } catch (e) {} return null; }
  function daUrl() {
    var q = new URLSearchParams(location.search), v = {};
    if (q.get('de')) v.de = c(q.get('de'));
    if (q.get('utm_source')) v.src = c(q.get('utm_source'));
    if (q.get('utm_medium')) v.med = c(q.get('utm_medium'));
    if (q.get('utm_campaign')) v.camp = c(q.get('utm_campaign'));
    if (q.get('gclid')) v.gc = 1;          // clique de anúncio do Google
    if (q.get('fbclid')) v.fb = 1;         // veio de um link do Instagram/Facebook
    if (document.referrer) { try { var h = new URL(document.referrer).hostname.replace(/^www\./, ''); if (h && h !== location.hostname.replace(/^www\./, '')) v.ref = c(h); } catch (e) {} }
    return Object.keys(v).length ? v : null;
  }
  var nova = daUrl();
  if (nova && !ler()) { nova.t = Date.now(); nova.pg = c(location.pathname.split('/').pop() || 'index'); try { localStorage.setItem(K, JSON.stringify(nova)); } catch (e) {} }
  window.EBG_VIA = function () { var v = daUrl() || ler(); if (v) { v = JSON.parse(JSON.stringify(v)); delete v.t; } return v; };
})();
