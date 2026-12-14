/* Plano B de conexão: em alguns provedores de internet (e redes de casa) o endereço do Supabase não abre
   ou fica pendurado ("Load failed", "Entrando..." eterno). Aqui tentamos direto; se falhar, a mesma chamada
   passa pelo nosso próprio site (/sb/ → Supabase) e lembramos a escolha nesse aparelho. */
(function () {
  var HOST = 'jzdxcefnlwjgimymgsux.supabase.co';
  var K = 'mi_sbproxy';
  function flag() { try { return localStorage.getItem(K) === '1'; } catch (e) { return false; } }
  function setFlag() { try { localStorage.setItem(K, '1'); } catch (e) {} }
  function viaProxy(url) { return location.origin + '/sb' + url.slice(url.indexOf(HOST) + HOST.length); }
  function toUrl(input) { return typeof input === 'string' ? input : (input && input.url) || ''; }
  window.EBG_SB_FETCH = function (input, init) {
    var url = toUrl(input);
    if (url.indexOf('https://' + HOST) !== 0) return fetch(input, init);
    var px = viaProxy(url);
    if (flag()) return fetch(typeof input === 'string' ? px : new Request(px, input), init);
    var ctl = null, t = null, opts = init || {};
    var userSignal = opts.signal || (typeof input !== 'string' && input.signal) || null;
    if (typeof AbortController !== 'undefined' && !userSignal) {
      ctl = new AbortController();
      t = setTimeout(function () { try { ctl.abort(); } catch (e) {} }, 8000);
      opts = Object.assign({}, opts, { signal: ctl.signal });
    }
    var direto;
    try { direto = fetch(input, opts); } catch (e) { direto = Promise.reject(e); }
    return direto.then(function (r) { if (t) clearTimeout(t); return r; }, function (err) {
      if (t) clearTimeout(t);
      if (userSignal && userSignal.aborted) throw err;          // cancelado de propósito: não tenta de novo
      setFlag();
      return fetch(typeof input === 'string' ? px : new Request(px, input), init);
    });
  };
})();
