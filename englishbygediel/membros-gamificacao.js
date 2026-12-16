/* COMUNIDADE GAMIFICADA — atividade automática (lista ao lado do mural), posts com foto/texto no mural, estrelas no fim da aula, foto de prova do checklist
   e selinhos "+N pts" (pontos só pra quem está na maratona). SQL: supabase/comunidade-gamificada.sql.
   Tudo é "melhor esforço": se algo falhar (ou o SQL não rodou), a plataforma segue normal. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var sb = function () { return window._sb; };
  var LS = { g: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, s: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var U = null;
  async function usuario() { if (U) return U; try { var s = (await sb().auth.getSession()).data.session; U = s ? s.user : null; } catch (e) {} return U; }
  // professor/admin ou modo editor ligado: nada de pontos, selinhos, posts ou atividade automática
  function prof() { try { var S = (window.EBG_ACESSO || {}).estado || {}; return !!(window._isAdmin || S.admin || (window.EBG_ED && EBG_ED.on && EBG_ED.on()) || document.body.classList.contains('mi-edit')); } catch (e) { return false; } }
  function dentro() { if (prof()) return false; try { return !!(window.EBG_MARATONA && EBG_MARATONA.dentro && EBG_MARATONA.dentro()); } catch (e) { return false; } }
  function primeiroNome(u) { var n = (u.user_metadata || {}).full_name || (u.user_metadata || {}).name || (u.email || '').split('@')[0]; return String(n).trim().split(/\s+/)[0] || 'Aluno'; }
  function nomeCompleto(u) { return (u.user_metadata || {}).full_name || (u.user_metadata || {}).name || (u.email || '').split('@')[0]; }

  var css = document.createElement('style');
  css.textContent =
    '[data-pts]{position:relative}' +
    '[data-pts]::after{content:attr(data-pts);position:absolute;top:-9px;right:-6px;background:linear-gradient(135deg,#f59e0b,#f97316);color:#fff;font:800 10.5px/1 system-ui,sans-serif;padding:3px 7px;border-radius:99px;box-shadow:0 2px 8px rgba(249,115,22,.45);pointer-events:none;white-space:nowrap;z-index:2}' +
    '.gm-pt{display:inline-block;background:linear-gradient(135deg,#f59e0b,#f97316);color:#fff;font:800 11px/1 system-ui,sans-serif;padding:3px 8px;border-radius:99px;margin-left:6px;vertical-align:middle}' +
    '.gm-voa{position:fixed;left:50%;top:38%;transform:translateX(-50%);z-index:100000;font:900 34px/1 system-ui,sans-serif;color:#f97316;text-shadow:0 3px 14px rgba(249,115,22,.5);pointer-events:none;animation:gmVoa 1.5s ease-out forwards}' +
    '@keyframes gmVoa{0%{opacity:0;transform:translate(-50%,10px) scale(.6)}20%{opacity:1;transform:translate(-50%,0) scale(1.15)}100%{opacity:0;transform:translate(-50%,-70px) scale(1)}}' +
    '.gm-ov{position:fixed;inset:0;z-index:99990;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;animation:gmOv .2s}' +
    '@keyframes gmOv{from{opacity:0}to{opacity:1}}' +
    '.gm-sh{width:100%;max-width:480px;background:var(--surface,#fff);color:var(--fg,#111);border-radius:22px 22px 0 0;padding:20px 18px calc(20px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:12px;animation:gmUp .25s ease-out}' +
    '@keyframes gmUp{from{transform:translateY(40px)}to{transform:none}}' +
    '.gm-sh h3{font-size:18px;font-weight:800;margin:0}.gm-sh p{font-size:13.5px;color:var(--fg2,#555);margin:0}' +
    '.gm-st{display:flex;gap:6px;justify-content:center}.gm-st button{border:0;background:none;font-size:38px;line-height:1;cursor:pointer;filter:grayscale(1) opacity(.35);transition:transform .12s,filter .12s}.gm-st button.on{filter:none}.gm-st button:active{transform:scale(1.2)}' +
    '.gm-sh textarea{width:100%;min-height:70px;resize:vertical;border:1px solid var(--border,#ddd);background:var(--surface2,#f5f5f5);color:inherit;border-radius:14px;padding:11px 13px;font:inherit;font-size:15px}' +
    '.gm-row{display:flex;gap:8px}.gm-row button{flex:1;border:0;border-radius:14px;padding:13px;font:inherit;font-weight:800;font-size:14.5px;cursor:pointer;background:var(--surface2,#eee);color:var(--fg,#111)}' +
    '.gm-row button.p{background:var(--accent,#4f6ef7);color:#fff;flex:2}.gm-row button:disabled{opacity:.5}' +
    '.gm-prev{border-radius:14px;overflow:hidden;max-height:200px;background:#000}.gm-prev img{width:100%;max-height:200px;object-fit:contain;display:block}';
  document.head.appendChild(css);

  /* ───────── selinhos "+N pts" (só maratona) ───────── */
  var CHIPS = [['#btn-vista', 10], ['.comment-box .admin-btn-primary', 5]];
  function pintar() {
    var on = dentro();
    CHIPS.forEach(function (c) { var e = document.querySelector(c[0]); if (!e) return; if (on) { if (e.getAttribute('data-pts') !== '+' + c[1] + ' pts') e.setAttribute('data-pts', '+' + c[1] + ' pts'); } else e.removeAttribute('data-pts'); });
  }
  var tPintar = null;
  new MutationObserver(function () { clearTimeout(tPintar); tPintar = setTimeout(pintar, 250); }).observe(document.body, { childList: true, subtree: true });
  setInterval(pintar, 3000);

  function voa(n) {
    var e = document.createElement('div'); e.className = 'gm-voa'; e.textContent = '+' + n + ' pts'; document.body.appendChild(e);
    setTimeout(function () { e.remove(); }, 1600);
  }
  // dá os pontos (só maratona) e mostra o "+N pts" voando
  async function ganhar(tipo, ref, n) {
    if (!dentro()) return false;
    var ok = await EBG_MARATONA.evento(tipo, ref); if (ok) voa(n); return ok;
  }

  /* ───────── post automático (mural ou lista de atividade, conforme o tipo) ───────── */
  async function postarAuto(o) {
    try {
      if (prof()) return false;
      var u = await usuario(); if (!u || !sb()) return false;
      if (o.k) {
        if (LS.g('gm_' + u.id + '_' + o.k)) return false;
        var ex = await sb().from('mi_feed_posts').select('id').eq('user_id', u.id).contains('meta', { k: o.k }).limit(1);
        if (!ex.error && ex.data && ex.data.length) { LS.s('gm_' + u.id + '_' + o.k, '1'); return false; }
      }
      var linha = { user_id: u.id, nome: nomeCompleto(u), texto: o.texto, midia_url: o.midia || null, midia_tipo: o.midia ? 'imagem' : null, tipo: o.tipo, meta: Object.assign({ k: o.k || null }, o.meta || {}), pts: dentro() && o.pts ? o.pts : null };
      var r = await sb().from('mi_feed_posts').insert(linha);
      if (r.error && /tipo|meta|pts|column|schema/i.test(r.error.message || '')) {   // SQL novo ainda não rodou: posta simples
        r = await sb().from('mi_feed_posts').insert({ user_id: u.id, nome: linha.nome, texto: o.texto, midia_url: linha.midia_url, midia_tipo: linha.midia_tipo });
      }
      if (r.error) return false;
      if (o.k) LS.s('gm_' + u.id + '_' + o.k, '1');
      if (window.EBG_FEED) { if (/^(atividade|avaliou|streak|voto|compra|conquista)$/.test(o.tipo || '') && EBG_FEED.atividade) EBG_FEED.atividade(); else EBG_FEED.recarregar(); }
      return true;
    } catch (e) { return false; }
  }

  /* atividade: vai só pra lista "Atividade da turma" ao lado do mural (não aparece no mural) */
  async function atividade(acao, k, texto, meta) {
    if (prof()) return false;
    var u = await usuario(); if (!u) return false;
    return postarAuto({ tipo: 'atividade', k: k, meta: Object.assign({ acao: acao }, meta || {}), texto: texto.replace('{n}', primeiroNome(u)) });
  }

  /* ───────── 1) ofensiva de 10 em 10 ───────── */
  async function checarOfensiva() {
    try {
      if (!window.MI_APP || !MI_APP.sequencia) return;
      var n = MI_APP.sequencia().n; if (n < 10 || n % 10) return;
      var u = await usuario(); if (!u) return;
      var feito = await postarAuto({ tipo: 'streak', k: 'streak-' + n + '-' + new Date().toISOString().slice(0, 7), pts: 10, meta: { dias: n },
        texto: '🔥 ' + primeiroNome(u) + ' chegou a ' + n + ' dias seguidos estudando inglês! Bora dar parabéns?' });
      if (feito) { ganhar('conquista', 'streak-' + n, 10); if (window.toast) toast('🔥 ' + n + ' dias seguidos! Postei na Comunidade.', '#f97316'); }
    } catch (e) {}
  }

  /* ───────── 2) estrelas + feedback no fim da aula ───────── */
  function folha(html) {
    var ov = document.createElement('div'); ov.className = 'gm-ov'; ov.innerHTML = '<div class="gm-sh" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(ov); ov.addEventListener('click', function (e) { if (e.target === ov) ov.remove(); });
    return ov;
  }
  async function feedbackAula(l) {
    try {
      if (prof()) return;
      var u = await usuario(); if (!u || !l || !l.id) return;
      var chave = 'gm_fb_' + u.id + '_' + l.id; if (LS.g(chave)) return;
      var ex = await sb().from('mi_lesson_ratings').select('lesson_id').eq('lesson_id', l.id).eq('user_id', u.id).limit(1);
      if (!ex.error && ex.data && ex.data.length) { LS.s(chave, '1'); return; }
      var est = 0, pts = dentro();
      var ov = folha('<h3>Como foi essa aula? ⭐</h3><p>' + esc(l.title || '') + '</p><div class="gm-st">' + [1, 2, 3, 4, 5].map(function (i) { return '<button type="button" data-e="' + i + '" aria-label="' + i + ' estrelas">⭐</button>'; }).join('') + '</div>' +
        '<textarea maxlength="400" placeholder="Conta pra gente o que achou (opcional)"></textarea>' +
        '<div class="gm-row"><button type="button" data-a="pular">Agora não</button><button type="button" class="p" data-a="enviar" disabled' + (pts ? ' data-pts="+5 pts"' : '') + '>Enviar</button></div>');
      var btn = ov.querySelector('[data-a=enviar]'), ta = ov.querySelector('textarea');
      ov.addEventListener('click', async function (e) {
        var s = e.target.closest('[data-e]'); if (s) { est = +s.dataset.e; ov.querySelectorAll('[data-e]').forEach(function (b) { b.classList.toggle('on', +b.dataset.e <= est); }); btn.disabled = false; return; }
        var a = e.target.closest('[data-a]'); if (!a) return;
        if (a.dataset.a === 'pular') { LS.s(chave, '1'); ov.remove(); return; }
        if (!est) return; btn.disabled = true; btn.textContent = 'Enviando…';
        var texto = ta.value.trim(), estrelas = '⭐'.repeat(est);
        LS.s(chave, '1');
        await sb().from('mi_lesson_ratings').upsert({ lesson_id: l.id, user_id: u.id, estrelas: est, texto: texto || null });
        await sb().from('mi_lesson_comments').insert({ lesson_id: l.id, user_id: u.id, user_name: nomeCompleto(u), body: estrelas + (texto ? ' ' + texto : ''), is_admin: !!window._isAdmin });
        // com texto escrito vai pro mural; só as estrelas vão pra lista de atividade
        await postarAuto({ tipo: texto ? 'feedback' : 'avaliou', k: 'fb-' + l.id, pts: 5, meta: { lesson: l.id, estrelas: est, escreveu: !!texto },
          texto: estrelas + ' ' + primeiroNome(u) + ' avaliou a aula “' + (l.title || '') + '”' + (texto ? ':\n“' + texto + '”' : '') });
        ganhar('feedback', l.id, 5);
        ov.remove(); if (window.toast) toast(texto ? 'Valeu pelo feedback! Já está no mural 💬' : 'Valeu pela avaliação! ⭐', '#10b981');
        try { if (window.loadComments) loadComments(); } catch (e2) {}
      });
    } catch (e) {}
  }

  /* ───────── 3) foto de prova na tarefa do checklist ───────── */
  function comprimir(file) {
    return new Promise(function (ok, no) {
      var fr = new FileReader(); fr.onerror = no;
      fr.onload = function () { var i = new Image(); i.onerror = no; i.onload = function () {
        var k = Math.min(1, 1800 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas');
        c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
        c.toBlob(function (b) { b ? ok(b) : no(new Error('blob')); }, 'image/jpeg', 0.86); }; i.src = fr.result; };
      fr.readAsDataURL(file);
    });
  }
  async function provaTarefa(key, i) {
    try {
      if (prof()) return;
      var u = await usuario(); if (!u) return;
      var t = ((window.CTX_TASKS || {})[key] || [])[i]; if (!t) return;
      var d = new Date().toISOString().slice(0, 10), chave = 'gm_pv_' + u.id + '_' + d + '_' + key + '_' + i; if (LS.g(chave)) return;
      LS.s(chave, '1');
      var blob = null, gifUrl = null, pts = dentro();
      var ov = folha('<h3>📸 Mostra que você fez!</h3><p>' + esc((t.icon || '') + ' ' + (t.title || '')) + '<br>Uma foto ou um GIF pra turma ver e se motivar. É opcional' + (pts ? ' e rende bônus' : '') + '.</p>' +
        '<div class="gm-prev" id="gm-prev" hidden></div><input type="file" accept="image/*" id="gm-file" style="display:none">' +
        '<div class="gm-row"><button type="button" data-a="pular">Agora não</button><button type="button" data-a="gif">🎞️ GIF</button><button type="button" class="p" data-a="foto"' + (pts ? ' data-pts="+10 pts"' : '') + '>📷 Enviar foto</button></div>');
      var f = ov.querySelector('#gm-file'), pv = ov.querySelector('#gm-prev'), bt = ov.querySelector('[data-a=foto]');
      f.addEventListener('change', async function () {
        var arq = f.files && f.files[0]; if (!arq) return;
        try { blob = await comprimir(arq); pv.hidden = false; pv.innerHTML = '<img alt="Prévia da foto">'; pv.firstChild.src = URL.createObjectURL(blob); bt.textContent = '🚀 Postar na Comunidade'; bt.dataset.a = 'postar'; }
        catch (e) { if (window.toast) toast('Não consegui abrir essa foto', '#ef4444'); }
      });
      var _colar = function (e) { if (!document.body.contains(ov)) return document.removeEventListener('paste', _colar); var l = [].slice.call((e.clipboardData && e.clipboardData.files) || []).filter(function (x) { return /^image\//.test(x.type); })[0]; if (!l) return; e.preventDefault(); var dt = new DataTransfer(); dt.items.add(l); f.files = dt.files; f.dispatchEvent(new Event('change')); };
      document.addEventListener('paste', _colar);
      ov.addEventListener('click', async function (e) {
        var a = e.target.closest('[data-a]'); if (!a) return;
        if (a.dataset.a === 'pular') return ov.remove();
        if (a.dataset.a === 'foto') return f.click();
        if (a.dataset.a === 'gif') { if (window.EBG_GIF) EBG_GIF.abrir(function (g) { gifUrl = g; blob = null; pv.hidden = false; pv.innerHTML = '<img alt="GIF">'; pv.firstChild.src = g; var pb = ov.querySelector('[data-a=foto],[data-a=postar]'); pb.textContent = '🚀 Postar na Comunidade'; pb.dataset.a = 'postar'; }); return; }
        if (a.dataset.a === 'postar' && (blob || gifUrl)) {
          a.disabled = true; a.textContent = 'Enviando…';
          var url = gifUrl;
          if (!url) {
            var path = u.id + '/prova-' + Date.now() + '.jpg';
            var up = await sb().storage.from('feed').upload(path, blob, { contentType: 'image/jpeg', upsert: false });
            if (up.error) { a.disabled = false; a.textContent = '📷 Tentar de novo'; if (window.toast) toast('Não consegui enviar a foto', '#ef4444'); return; }
            url = sb().storage.from('feed').getPublicUrl(path).data.publicUrl;
          }
          await postarAuto({ tipo: 'prova', k: 'prova-' + d + '-' + key + '-' + i, pts: 10, midia: url, meta: { tarefa: t.title },
            texto: '📸 ' + primeiroNome(u) + ' fez: ' + (t.icon || '') + ' ' + (t.title || '') });
          ganhar('prova', d, 10);
          ov.remove(); if (window.toast) toast('Foto na Comunidade! 🎉', '#10b981');
        }
      });
    } catch (e) {}
  }
  function atvCheck(key, i) {
    var t = ((window.CTX_TASKS || {})[key] || [])[i]; if (!t) return;
    var d = new Date().toISOString().slice(0, 10);
    atividade('check', 'chk-' + d + '-' + key + '-' + i, '✅ {n} fez: ' + (t.icon || '') + ' ' + (t.title || ''), { tarefa: t.title });
    var lista = (window.CTX_TASKS || {})[key] || [], ok = (window._ctxChecked || {})[key] || [];
    if (lista.length && lista.every(function (x, j) { return !!ok[j]; })) atividade('checklist', 'chkall-' + d + '-' + key, '🏁 {n} completou o checklist de hoje!');
  }
  function envolverChecklist() {
    if (!window.chkMarTask || window.chkMarTask._gm) return false;
    var o = window.chkMarTask;
    window.chkMarTask = function (el, key, i) { var r = o.apply(this, arguments); try { if (el && el.classList.contains('chk')) { setTimeout(function () { provaTarefa(key, i); }, 450); atvCheck(key, i); } } catch (e) {} return r; };
    window.chkMarTask._gm = 1; return true;
  }

  /* ───────── 4) comentário, voto e compra viram post ───────── */
  async function aposComentario(l, body) {
    var u = await usuario(); if (!u || !l || !body) return;
    var t = body.length > 140 ? body.slice(0, 137) + '…' : body;
    postarAuto({ tipo: 'comentario', k: 'cm-' + l.id + '-' + Date.now(), pts: 5, meta: { lesson: l.id }, texto: '💬 ' + primeiroNome(u) + ' comentou na aula “' + (l.title || '') + '”:\n“' + t + '”' });
  }
  async function aposVoto(l) {
    var u = await usuario(); if (!u || !l) return;
    postarAuto({ tipo: 'voto', k: 'voto-' + l.id, meta: { lesson: l.id }, texto: '🙋 ' + primeiroNome(u) + ' votou esperando a aula “' + (l.title || '') + '”. Quem mais tá na fila?' });
  }
  async function checarCompras() {
    try {
      var u = await usuario(), S = (window.EBG_ACESSO || {}).estado; if (!u || !S || !S.pronto) return;
      var lim = Date.now() - 7 * 864e5;
      for (var c of (S.compras || [])) {
        var nome = c.produto || ''; if (!nome || /programa|maratona|plano/i.test(nome)) continue;
        if (!c.created_at || new Date(c.created_at).getTime() < lim) continue;
        postarAuto({ tipo: 'compra', k: 'compra-' + (c.pedido || nome), meta: { produto: nome }, texto: '🛒 ' + primeiroNome(u) + ' garantiu o material “' + nome + '”. Bons estudos! 📘' });
      }
    } catch (e) {}
  }

  /* ───────── encaixe nas funções do app ───────── */
  function encaixar() {
    envolverChecklist();
    if (window.altVista && !window.altVista._gm) {
      var o = window.altVista;
      window.altVista = function () { var antes = window.MI_APP && _stCurLes && MI_APP.vista(_stCurLes.id), l = window._stCurLes; var r = o.apply(this, arguments); try { if (!antes && l) { atividade('assistiu', 'vista-' + l.id, '▶️ {n} assistiu a aula “' + (l.title || '') + '”', { lesson: l.id }); setTimeout(function () { feedbackAula(l); checarOfensiva(); }, 500); } } catch (e) {} return r; };
      window.altVista._gm = 1;
    }
    if (window.postComment && !window.postComment._gm) {
      var p = window.postComment;
      window.postComment = async function () { var t = $('les-comment-txt'), b = t ? t.value.trim() : '', l = window._stCurLes; var r = await p.apply(this, arguments); try { if (b && t && !t.value && l) aposComentario(l, b); } catch (e) {} return r; };
      window.postComment._gm = 1;
    }
  }
  setInterval(encaixar, 1000);
  setTimeout(checarOfensiva, 6000); setTimeout(checarCompras, 8000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) checarOfensiva(); });
  window.EBG_GAME = { aposVoto: aposVoto, feedbackAula: feedbackAula, ganhar: ganhar, voa: voa, dentro: dentro, prof: prof, atividade: atividade };
})();
