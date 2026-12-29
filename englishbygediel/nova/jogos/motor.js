/* GERADO por scripts/nova-area.mjs a partir de vocab/motor.js. Não editar aqui. */
/* Motor de vocabulário: lembra o que cada aluno já sabe e escolhe as próximas palavras.
   - Guarda por palavra: [caixa, dia em que volta, quando mudou]. Caixa 0 = errou agora; 1 a 6 = aprendendo (volta em 1, 3, 7, 16, 35, 90 dias); 9 = "já domino" (não volta).
   - Fica salvo no aparelho (localStorage "vocab:v1:<usuário>") e, com login, na tabela mi_vocab do Supabase (supabase/RODAR-11-VOCAB.sql).
   - Sem a tabela, continua funcionando só no aparelho.
   - O banco (vocab/banco-*.js) e o vocabulário das aulas (vocab/aulas.js) são opcionais aqui: marcar() funciona sem eles (ex.: no livro da aula). */
(function () {
  var DIA = 86400000, INT = [0, 1, 3, 7, 16, 35, 90], ORDEM = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  var hoje = function () { return Math.floor(Date.now() / DIA); };
  var K = function (en) { return String(en || '').toLowerCase().replace(/[’‘]/g, "'").replace(/\s*\([^)]*\)\s*$/, '').replace(/\s+/g, ' ').trim(); };
  var uid = 'anon', M = {}, sb = null, semNuvem = false, salvarT = null, ouvintes = [], LISTA = null, POR_K = null;

  function ler(u) { try { return JSON.parse(localStorage.getItem('vocab:v1:' + u)) || {}; } catch (e) { return {}; } }
  function gravarLocal() { try { localStorage.setItem('vocab:v1:' + uid, JSON.stringify(M)); } catch (e) {} }
  function juntar(a, b) { var o = {}, k; for (k in a) o[k] = a[k]; for (k in b) if (!o[k] || (b[k][2] || 0) > (o[k][2] || 0)) o[k] = b[k]; return o; }
  function avisar() { ouvintes.forEach(function (f) { try { f(); } catch (e) {} }); }

  function acharSb() { try { if (window._sb) return window._sb; if (window.parent && window.parent !== window && window.parent._sb) return window.parent._sb; } catch (e) {} return null; }
  function salvarNuvem() {
    if (!sb || semNuvem || uid === 'anon') return;
    clearTimeout(salvarT);
    salvarT = setTimeout(function () {
      sb.from('mi_vocab').upsert({ user_id: uid, dados: M, updated_at: new Date().toISOString() }).then(function (r) { if (r && r.error) semNuvem = true; }, function () { semNuvem = true; });
    }, 2500);
  }
  function iniciar() {
    M = ler('anon');
    sb = acharSb();
    if (!sb) return Promise.resolve();
    return sb.auth.getSession().then(function (r) {
      var u = r && r.data && r.data.session && r.data.session.user; if (!u) return;
      uid = u.id; M = juntar(ler(uid), M); gravarLocal(); try { localStorage.removeItem('vocab:v1:anon'); } catch (e) {}
      return sb.from('mi_vocab').select('dados').eq('user_id', uid).maybeSingle().then(function (q) {
        if (q.error) { semNuvem = true; return; }
        if (q.data && q.data.dados) { M = juntar(M, q.data.dados); gravarLocal(); }
        salvarNuvem(); avisar();
      });
    }).catch(function () {});
  }

  /* r: 'nao' | 'quase' | 'sei' | 'domino', ou true/false quando vem de um jogo (acerto/erro). */
  function marcar(en, r) {
    var k = K(en); if (!k) return;
    var e = M[k], b = e ? e[0] : -1, h = hoje(), nb;
    if (r === 'domino') nb = 9;
    else if (r === 'nao' || r === false) nb = 0;
    else if (r === 'quase') nb = Math.max(1, b === 9 ? 3 : b);
    else if (r === 'sei') nb = b < 0 ? 4 : b === 9 ? 9 : Math.min(6, b + 1);
    else if (r === true) nb = b < 0 ? 2 : b === 9 ? 9 : Math.min(6, b + 1);
    else return;
    M[k] = [nb, nb === 9 ? 0 : h + (INT[nb] || 0), Math.floor(Date.now() / 1000)];
    gravarLocal(); salvarNuvem();
  }
  function estado(en) { var e = M[K(en)]; return e ? e[0] : -1; }

  function contexto() { try { return JSON.parse(localStorage.getItem('jogos:ctx')) || {}; } catch (e) { return {}; } }
  function nivelDaAula(n) { n = String(n || ''); var m = n.match(/\b([ABC][12])\b/); if (m) return m[1]; if (/level\s*1/i.test(n)) return 'A1'; if (/level\s*2/i.test(n)) return 'A2'; if (/level\s*3/i.test(n)) return 'B1'; if (/business|idioms|phrasal/i.test(n)) return 'B1'; return 'A2'; }

  /* Lista única: banco + aulas. Cada item: {en, pt, lv, t, k, aula?} */
  function todas() {
    if (LISTA) return LISTA;
    LISTA = []; POR_K = {};
    (window.EBG_BANCO || []).forEach(function (g) {
      g[2].split('|').forEach(function (p) {
        var i = p.indexOf('='); if (i < 1) return;
        var en = p.slice(0, i).trim(), pt = p.slice(i + 1).trim(), k = K(en);
        if (!pt || POR_K[k]) return;
        var it = { en: en.replace(/\s*\([^)]*\)\s*$/, ''), pt: pt, lv: g[0], t: g[1], k: k }; POR_K[k] = it; LISTA.push(it);
      });
    });
    var A = window.EBG_VOCAB_AULAS || {};
    Object.keys(A).forEach(function (id) {
      var a = A[id], lv = nivelDaAula(a.n);
      a.w.forEach(function (w) {
        var k = K(w[0]);
        if (POR_K[k]) { (POR_K[k].aulas = POR_K[k].aulas || []).push(id); return; }
        var it = { en: w[0], pt: w[1], lv: lv, t: 'Aula: ' + a.t, k: k, aulas: [id], soAula: true }; POR_K[k] = it; LISTA.push(it);
      });
    });
    return LISTA;
  }
  function embaralhar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* Níveis do aluno: o da plataforma (CEFR exato) ou, sem ele, a faixa escolhida nos jogos (1, 2 ou 3). */
  function niveis(faixa) {
    var c = window.EBG_NV ? EBG_NV() : contexto().nivel;
    
    if (ORDEM.indexOf(c) >= 0 && !faixa) { var i = ORDEM.indexOf(c); return { alvo: [c], abaixo: ORDEM.slice(0, i), acima: ORDEM.slice(i + 1) }; }
    var f = faixa || 1;
    return f === 1 ? { alvo: ['A1', 'A2'], abaixo: [], acima: ['B1', 'B2', 'C1'] } : f === 2 ? { alvo: ['B1', 'B2'], abaixo: ['A1', 'A2'], acima: ['C1'] } : { alvo: ['B2', 'C1'], abaixo: ['A1', 'A2', 'B1'], acima: [] };
  }
  function vistas() { var o = {}; (contexto().aulas || []).forEach(function (id) { o[id] = 1; }); return o; }
  function daMinhaAula(it, V) { return (it.aulas || []).some(function (id) { return V[id]; }); }

  /* Monta uma rodada de n cartas. modo: 'mix' | 'aulas' | 'revisao' | 'novas'; tema opcional. */
  function sessao(n, o) {
    o = o || {}; var L = todas(), h = hoje(), V = vistas(), N = niveis(o.faixa), modo = o.modo || 'mix';
    var pool = o.tema ? L.filter(function (x) { return x.t === o.tema; }) : L;
    var devidas = [], aulasNovas = [], novasAlvo = [], novasAbaixo = [], novasAcima = [];
    pool.forEach(function (it) {
      var e = M[it.k];
      if (e) { if (e[0] !== 9 && e[1] <= h) devidas.push(it); return; }
      if (daMinhaAula(it, V)) { aulasNovas.push(it); return; }
      if (it.soAula && !o.tema) return; // frases de aulas que o aluno ainda não viu ficam pra depois
      if (N.alvo.indexOf(it.lv) >= 0) novasAlvo.push(it); else if (N.abaixo.indexOf(it.lv) >= 0) novasAbaixo.push(it); else novasAcima.push(it);
    });
    devidas.sort(function (a, b) { return M[a.k][0] - M[b.k][0] || M[a.k][1] - M[b.k][1]; });
    var out = [], pega = function (arr, q) { for (var i = 0; i < arr.length && q > 0 && out.length < n; i++) if (out.indexOf(arr[i]) < 0) { out.push(arr[i]); q--; } };
    if (modo === 'revisao') pega(devidas, n);
    else if (modo === 'aulas') { pega(embaralhar(aulasNovas), n); pega(devidas.filter(function (x) { return daMinhaAula(x, V); }), n); }
    else if (modo === 'novas') { pega(embaralhar(novasAlvo), n); pega(embaralhar(novasAcima), n); }
    else {
      pega(devidas, Math.ceil(n * 0.4));
      pega(embaralhar(aulasNovas), Math.ceil(n * 0.3));
      pega(embaralhar(novasAlvo), n);
      pega(embaralhar(novasAbaixo), Math.ceil(n * 0.15));
      pega(devidas, n); pega(embaralhar(novasAcima), n); pega(embaralhar(novasAbaixo), n);
    }
    return modo === 'revisao' ? out : embaralhar(out);
  }

  /* Palavras para os outros jogos (quiz, forca, caça-palavras…): do nível, sem as que o aluno domina, puxando as das aulas e as que estão em revisão. */
  function amostra(n, faixa) {
    var L = todas(), V = vistas(), N = niveis(faixa), h = hoje(), a = [], b = [], c = [];
    L.forEach(function (it) {
      var e = M[it.k]; if (e && e[0] === 9) return;
      if (it.en.split(' ').length > 3) return;
      if (daMinhaAula(it, V) || (e && e[1] <= h)) a.push(it);
      else if (it.soAula) return;
      else if (N.alvo.indexOf(it.lv) >= 0) (e && e[0] >= 4 ? c : b).push(it);
    });
    var out = embaralhar(a).slice(0, Math.ceil(n * 0.35)).concat(embaralhar(b).slice(0, n));
    if (out.length < n) out = out.concat(embaralhar(c).slice(0, n - out.length));
    return embaralhar(out).slice(0, n);
  }

  function resumo(faixa) {
    var L = todas(), N = niveis(faixa), h = hoje(), V = vistas(), r = { total: L.length, nivel: 0, domina: 0, aprendendo: 0, revisar: 0, aulas: 0, aulasNovas: 0, novasNivel: 0 };
    L.forEach(function (it) {
      var e = M[it.k], noNivel = N.alvo.indexOf(it.lv) >= 0 && !it.soAula, minha = daMinhaAula(it, V);
      if (noNivel) r.nivel++; if (minha) r.aulas++;
      if (!e) { if (minha) r.aulasNovas++; else if (noNivel) r.novasNivel++; return; }
      if (e[0] === 9 || e[0] >= 5) r.domina++; else r.aprendendo++;
      if (e[0] !== 9 && e[1] <= h) r.revisar++;
    });
    return r;
  }
  function temas(faixa) { var N = niveis(faixa), o = {}; todas().forEach(function (it) { if (!it.soAula && N.alvo.indexOf(it.lv) >= 0) o[it.t] = (o[it.t] || 0) + 1; }); return Object.keys(o).sort(function (a, b) { return a.localeCompare(b); }).map(function (t) { return { t: t, n: o[t] }; }); }

  window.EBG_VOCAB = { iniciar: iniciar, marcar: marcar, estado: estado, sessao: sessao, amostra: amostra, resumo: resumo, temas: temas, todas: todas, contexto: contexto, niveis: niveis,
    aoMudar: function (f) { ouvintes.push(f); }, zerar: function () { M = {}; gravarLocal(); salvarNuvem(); }, _M: function () { return M; } };
  window.EBG_VOCAB.pronto = iniciar();
})();
