/* ÁREA NOVA · jogos: a sala da partida por link (quem cria + convidados sem cadastro).
   Não usa tabela nenhuma: a partida vive só no aparelho de quem criou, e as mensagens passam pelo tempo real do Supabase
   (canal público com um código sorteado). Fechou a partida, o link para de funcionar e nada fica guardado.
   Dois canais por sala: os convidados escutam "j" (o que o dono manda) e o dono escuta "h" (o que os convidados mandam);
   assim uma resposta não é repetida pra sala inteira (cota do plano grátis: 2 milhões de mensagens por mês, 200 pessoas ao mesmo tempo). */
(function () {
  'use strict';
  var REF = 'https://jzdxcefnlwjgimymgsux.supabase.co', AK = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp6ZHhjZWZubHdqZ2lteW1nc3V4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQyMTgzNjMsImV4cCI6MjEwOTc5NDM2M30.Ehq4MCc_0LhgF757ngpimBGzyh0O2o9xSb4Qkr4zybI';
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) REF = location.protocol + '//' + location.hostname + ':5601';   // teste no computador
  var LET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', DUR = 3 * 3600e3;   // a sala dura no máximo 3 horas
  function sorteia(n) { var a = new Uint8Array(n), s = ''; crypto.getRandomValues(a); for (var i = 0; i < n; i++) s += LET[a[i] % LET.length]; return s; }
  function limpo(t, n) { return String(t == null ? '' : t).replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, n); }

  /* escuta um canal; reconecta sozinho */
  function escuta(topico, aoMsg, aoEstado) {
    var ws = null, ref = 0, bate = null, volta = null, fim = false, tent = 0, ok = false;
    function est(v) { if (ok !== v) { ok = v; if (aoEstado) aoEstado(v); } }
    function manda(o) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); }
    function abre() {
      if (fim) return; clearTimeout(volta);
      try { ws = new WebSocket(REF.replace(/^http/, 'ws') + '/realtime/v1/websocket?apikey=' + AK + '&vsn=1.0.0'); } catch (e) { return cai(); }
      var eu = ws, vivo = Date.now();
      eu.onopen = function () {
        manda({ topic: 'realtime:' + topico, event: 'phx_join', payload: { config: { broadcast: { ack: false, self: false }, presence: { key: '' }, private: false } }, ref: String(++ref), join_ref: '1' });
        clearInterval(bate); bate = setInterval(function () { if (Date.now() - vivo > 60e3) { try { eu.close(); } catch (e) {} return; } manda({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(++ref) }); }, 20e3);
      };
      eu.onmessage = function (e) {
        vivo = Date.now(); var m; try { m = JSON.parse(e.data); } catch (x) { return; }
        if (m.event === 'phx_reply' && m.topic === 'realtime:' + topico && m.payload) { if (m.payload.status === 'ok') { tent = 0; est(true); } else { tent = Math.max(tent, 3); try { eu.close(); } catch (x) {} } }
        else if (m.event === 'phx_error' || m.event === 'phx_close') { if (m.topic === 'realtime:' + topico) try { eu.close(); } catch (x) {} }
        else if (m.event === 'broadcast' && m.payload) aoMsg(m.payload.event, m.payload.payload || {});
      };
      eu.onclose = function () { if (eu === ws) cai(); };
    }
    function cai() { clearInterval(bate); est(false); if (fim) return; volta = setTimeout(abre, Math.min(8000, 500 * Math.pow(1.7, tent++))); }
    function acorda() { if (!fim && document.visibilityState === 'visible' && (!ws || ws.readyState > 1)) { tent = 0; abre(); } }
    document.addEventListener('visibilitychange', acorda); addEventListener('online', acorda); abre();
    return { fecha: function () { fim = true; clearTimeout(volta); clearInterval(bate); document.removeEventListener('visibilitychange', acorda); removeEventListener('online', acorda); try { ws.close(); } catch (e) {} },
      manda: function (ev, d) { manda({ topic: 'realtime:' + topico, event: 'broadcast', payload: { type: 'broadcast', event: ev, payload: d }, ref: String(++ref) }); }, ok: function () { return ok; } };
  }
  /* manda sem escutar (uma ida só); tenta de novo se a rede falhar */
  function envia(topico, ev, d, n) {
    return fetch(REF + '/realtime/v1/api/broadcast', { method: 'POST', headers: { apikey: AK, 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: [{ topic: topico, event: ev, payload: d, private: false }] }) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return true; })
      .catch(function (e) { n = n || 0; if (n >= 4) throw e; return new Promise(function (s) { setTimeout(s, 350 * Math.pow(2, n)); }).then(function () { return envia(topico, ev, d, n + 1); }); });
  }

  /* ---------- quem cria ---------- */
  function cria(o) {   // o: {jogo, aoMudar(), aoResposta(p, d), estado() → objeto, cod?, gente?}
    var cod = o.cod || sorteia(6), T = Date.now(), G = o.gente || [], fora = {}, seq = Date.now() % 1e6, adia = null, lock = null, morto = false;
    function acha(id) { for (var i = 0; i < G.length; i++) if (G[i].id === id) return G[i]; return null; }
    function nome(n, id) { n = limpo(n, 14) || 'Convidado'; var b = n, k = 2; while (G.some(function (g) { return g.id !== id && g.n.toLowerCase() === n.toLowerCase(); })) n = b.slice(0, 12) + ' ' + (k++); return n; }
    var c = escuta('jg-j-' + cod, function () {}, function (v) { if (v) solta(); if (o.aoLigar) o.aoLigar(v && h.ok()); });
    var h = escuta('jg-h-' + cod, function (ev, d) {
      if (morto || !d || typeof d.p !== 'string' || d.p.length > 24 || fora[d.p]) return; var g = acha(d.p);
      if (ev === 'oi') {
        if (!g) { if (G.length >= 60) return; g = { id: d.p, n: nome(d.n, d.p), c: (d.c | 0) % 8, pts: 0, seq: 0, on: 1, eu: false }; G.push(g); if (o.aoEntrar) o.aoEntrar(g); }
        g.on = 1; g.ts = Date.now(); solta(); if (o.aoMudar) o.aoMudar();
      } else if (g) { g.ts = Date.now(); g.on = 1; if (ev === 'x') { g.on = 0; if (o.aoMudar) o.aoMudar(); } else if (ev === 'r' && o.aoResposta) o.aoResposta(g, d); else if (o.aoEvento) o.aoEvento(g, ev, d); }
    }, function (v) { if (o.aoLigar) o.aoLigar(v && c.ok()); });
    function agora() { if (morto) return; var e = o.estado(); e.j = o.jogo; e.seq = ++seq; e.g = G.map(function (g) { return [g.id, g.n, g.c, g.pts, g.seq || 0, g.on]; }); c.manda('e', e); }
    function solta() { if (adia) return; adia = setTimeout(function () { adia = null; agora(); }, 120); }   // junta pedidos que chegam grudados
    var pulso = setInterval(function () { if (Date.now() - T > DUR) return fecha(); agora(); }, 12e3);
    function acordado() { try { if (navigator.wakeLock && document.visibilityState === 'visible') navigator.wakeLock.request('screen').then(function (l) { lock = l; }, function () {}); } catch (e) {} }
    function visivel() { if (document.visibilityState === 'visible') { acordado(); solta(); } } acordado(); document.addEventListener('visibilitychange', visivel);
    function fecha() { if (morto) return; c.manda('fim', {}); morto = true; clearInterval(pulso); document.removeEventListener('visibilitychange', visivel); try { if (lock) lock.release(); } catch (e) {} setTimeout(function () { c.fecha(); h.fecha(); }, 400); if (o.aoFechar) o.aoFechar(); }
    return { cod: cod, link: new URL('jogar.html', location.href).href.replace(/[?#].*$/, '') + '#' + cod, gente: G, manda: function (ev, d) { if (!morto) c.manda(ev, d); }, solta: solta, agora: agora, fecha: fecha,
      eu: function (n, c0) { var g = acha('dono'); if (!g) { g = { id: 'dono', n: nome(n, 'dono'), c: c0 || 0, pts: 0, seq: 0, on: 1, eu: true }; G.unshift(g); } return g; },
      tira: function (id) { fora[id] = 1; for (var i = 0; i < G.length; i++) if (G[i].id === id) G.splice(i, 1); c.manda('tira', { p: id }); solta(); }, ligada: function () { return c.ok() && h.ok(); } };
  }

  /* ---------- convidado ---------- */
  function entra(cod, o) {   // o: {nome, cor, aoEstado(e), aoSituacao('entrando'|'dentro'|'sumiu'|'fim'|'fora')}
    cod = limpo(cod, 8).toUpperCase().replace(/[^A-Z0-9]/g, ''); var K = 'jg_' + cod, id; try { id = sessionStorage.getItem(K) || localStorage.getItem(K); } catch (e) {} if (!id) id = 'c' + sorteia(10); try { sessionStorage.setItem(K, id); localStorage.setItem(K, id); } catch (e) {}
    var visto = 0, sit = '', n0 = 0, ini = Date.now(), t = null, fim = false, H = 'jg-h-' + cod;
    function s(v) { if (sit !== v) { sit = v; o.aoSituacao(v); } }
    function oi() { envia(H, 'oi', { p: id, n: limpo(o.nome, 14), c: o.cor | 0 }).catch(function () {}); }
    var j = escuta('jg-j-' + cod, function (ev, d) {
      if (fim) return;
      if (ev === 'fim') { s('fim'); return para(); } if (ev === 'tira') { if (d.p === id) { s('fora'); para(); } return; }
      if (ev !== 'e') { if (sit === 'dentro' && o.aoEvento) o.aoEvento(ev, d); return; } if (visto && d.seq <= n0 && Date.now() - visto < 30e3) return; n0 = d.seq; visto = Date.now();
      var eu = (d.g || []).filter(function (g) { return g[0] === id; })[0]; if (!eu) { if (sit !== 'entrando') s('entrando'); return; }
      if (!eu[5]) oi(); d.eu = { id: id, n: eu[1], c: eu[2], pts: eu[3], seq: eu[4] }; s('dentro'); o.aoEstado(d);
    }, function (v) { if (v) oi(); });
    s('entrando');
    t = setInterval(function () { if (fim) return; if (sit === 'entrando') { oi(); if (Date.now() - ini > 14e3 && !visto) s('sumiu'); } else if (sit === 'sumiu') oi(); else if (sit === 'dentro' && Date.now() - visto > 32e3) { s('sumiu'); oi(); } }, 3500);
    function para() { fim = true; clearInterval(t); j.fecha(); }
    addEventListener('pagehide', function () { if (!fim && sit === 'dentro') try { fetch(REF + '/realtime/v1/api/broadcast', { method: 'POST', keepalive: true, headers: { apikey: AK, 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: [{ topic: H, event: 'x', payload: { p: id }, private: false }] }) }); } catch (e) {} });
    addEventListener('pageshow', function (e) { if (e.persisted && !fim) oi(); });
    return { id: id, manda: function (ev, d) { d.p = id; return envia(H, ev, d); }, responde: function (d) { d.p = id; return envia(H, 'r', d); }, sai: function () { envia(H, 'x', { p: id }).catch(function () {}); para(); } };
  }
  window.EBG_SALA = { cria: cria, entra: entra, limpo: limpo, sorteia: sorteia };
})();
