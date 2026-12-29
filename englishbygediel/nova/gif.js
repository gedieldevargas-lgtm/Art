/* ÁREA NOVA · GIFs de cena, reação e meme pra publicar na Comunidade. EBG_GIF.abrir(function (url) {...}).
   Vêm da KLIPY (docs.klipy.com), direto do aparelho pro site deles: a regra deles não deixa passar por servidor nosso nem guardar cópia. Filtro de conteúdo no máximo.
   A chave não fica no código: mora no banco (site_config, id "klipy") e o Gediel cola uma vez, aqui mesmo na tela. Sem chave, o aluno não vê o botão de GIF. */
(function () {
  'use strict';
  var W = window, D = document, BASE = 'https://api.klipy.com/api/v1/', K = '', ov = null, cb = null, q = '', pg = 1, mais = false, indo = 0, tm = 0;
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k) || ''; localStorage.setItem(k, v); } catch (e) { return ''; } };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var R = [['Em alta', '', 'tendencia'], ['Consegui', 'yes i did it', 'trofeu'], ['Rindo', 'laughing', 'rosto'], ['Palmas', 'applause', 'palmas'], ['Dancinha', 'happy dance', 'musica'], ['Chocado', 'shocked', 'aviso'], ['Orgulho', 'proud of you', 'medalha'], ['Cansado', 'so tired', 'lua'], ['Estudando', 'studying', 'livro'], ['Café', 'need coffee', 'cafe'], ['Filmes', 'movie reaction', 'filme'], ['Séries', 'tv show reaction', 'tv']];
  function admin() { return !!W._isAdmin; }
  function marca() { D.documentElement.classList.toggle('sem-gif', !K && !admin()); }
  function quem() { var c = ls('nv_gif_id'); if (!c) { c = 'a' + Math.random().toString(36).slice(2) + Date.now().toString(36); ls('nv_gif_id', c); } return c; }   // número sorteado do aparelho, nada da pessoa
  async function chave() {
    try { var r = await W._sb.from('site_config').select('dados').eq('id', 'klipy').maybeSingle(); if (!r.error) { K = String((r.data && r.data.dados && r.data.dados.k) || '').trim(); ls('nv_gif_k', K); } } catch (e) {} marca(); return K;
  }
  K = ls('nv_gif_k'); marca(); (function espera(n) { if (W._sb && (W.EBG_ACESSO || {}).estado && EBG_ACESSO.estado.pronto) return chave(); if (n < 90) setTimeout(function () { espera(n + 1); }, 1000); })(0);

  function busca(limpa) {
    if (!K || !ov) return; if (limpa) { pg = 1; mais = false; ov.querySelector('.gg').innerHTML = '<p class="gv">Carregando</p>'; } var eu = ++indo, u = BASE + encodeURIComponent(K) + '/gifs/' + (q ? 'search' : 'trending') + '?per_page=24&page=' + pg + '&content_filter=high&format_filter=webp,gif&customer_id=' + quem() + '&locale=' + (ov.dataset.pt || !q ? 'pt_BR' : 'en_US') + (q ? '&q=' + encodeURIComponent(q) : '');
    fetch(u).then(function (r) { if (!r.ok) throw r.status; return r.json(); }).then(function (j) {
      if (eu !== indo || !ov) return; var d = (j && j.data) || {}, g = ov.querySelector('.gg'), l = d.data || []; if (pg === 1) g.innerHTML = l.length ? '' : '<p class="gv">Nada com essa busca</p>'; mais = !!d.has_next;
      l.forEach(function (x) { var f = x.file || {}, p = f.sm || f.xs || f.md || {}, m = f.md || f.sm || {}, a = (p.webp || p.gif || {}), z = (m.webp || m.gif || a); if (!a.url || !z.url) return; var b = D.createElement('button'); b.type = 'button'; b.dataset.u = z.url; b.dataset.s = x.slug || ''; b.setAttribute('aria-label', x.title || 'GIF'); b.style.aspectRatio = (a.width || 4) + '/' + (a.height || 3); b.innerHTML = '<img src="' + E(a.url) + '" alt="" loading="lazy">'; if (!g.querySelector('.gc')) { var n = Math.max(2, Math.min(6, Math.floor(g.clientWidth / 210))); g.innerHTML = new Array(n + 1).join('<div class="gc"></div>'); g._h = new Array(n).join('0,').split(',').map(function () { return 0; }); } var c = g.querySelectorAll('.gc'), i = g._h.indexOf(Math.min.apply(null, g._h)); g._h[i] += (a.height || 3) / (a.width || 4); c[i].appendChild(b); });
    }).catch(function (s) { if (eu !== indo || !ov) return; if (pg === 1) ov.querySelector('.gg').innerHTML = '<p class="gv">' + (s === 429 ? 'Muita gente buscando agora. Tente de novo em alguns minutos.' : 'Os GIFs não carregaram. Tente de novo.') + '</p>'; });
  }
  function conta(slug) { try { fetch(BASE + encodeURIComponent(K) + '/gifs/share/' + encodeURIComponent(slug), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ customer_id: quem(), q: q }) }).catch(function () {}); } catch (e) {} }
  function fecha() { if (ov) ov.remove(); ov = null; }
  function abrir(fn) {
    fecha(); cb = fn; q = ''; var ic = W.NV.ic; ov = D.createElement('div'); ov.className = 'gf'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'GIFs');
    ov.innerHTML = '<div class="gt"><button type="button" class="gx" data-gf="x" aria-label="Voltar">' + ic('esq') + '</button>' + (K ? '<label>' + ic('lupa') + '<input type="search" placeholder="Search KLIPY" aria-label="Buscar GIF" autocomplete="off" enterkeyhint="search"></label>' : '<b>GIFs</b>') + '</div>'
      + (K ? '<div class="gr">' + R.map(function (r, i) { return '<button type="button" data-gr="' + i + '"' + (i ? '' : ' class="on"') + '>' + ic(r[2]) + r[0] + '</button>'; }).join('') + '</div><div class="gg"></div><small class="gp">Powered by KLIPY</small>'
        : '<form class="gk"><p>Falta a chave da KLIPY. Cole aqui uma vez e os GIFs aparecem pra todos.</p><input name="k" autocomplete="off" spellcheck="false" placeholder="Chave (API key)" aria-label="Chave da KLIPY"><button class="nv-btn">Ligar os GIFs</button><a href="https://partner.klipy.com" target="_blank" rel="noopener">Abrir o painel da KLIPY</a></form>');
    D.body.appendChild(ov); busca(true);
    ov.addEventListener('click', function (e) {
      if (e.target.closest('[data-gf=x]')) return fecha(); var r = e.target.closest('[data-gr]'), b = e.target.closest('[data-u]');
      if (r) { [].forEach.call(ov.querySelectorAll('[data-gr]'), function (x) { x.classList.toggle('on', x === r); }); ov.querySelector('input').value = ''; delete ov.dataset.pt; q = R[+r.dataset.gr][1]; ov.querySelector('.gg').scrollTop = 0; return busca(true); }
      if (b) { conta(b.dataset.s); var f = cb, u = b.dataset.u; fecha(); if (f) f(u); }
    });
    var i = ov.querySelector('input[type=search]'), g = ov.querySelector('.gg');
    if (i) i.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { if (!ov) return; q = i.value.trim(); if (q) ov.dataset.pt = 1; else delete ov.dataset.pt; [].forEach.call(ov.querySelectorAll('[data-gr]'), function (x, n) { x.classList.toggle('on', !q && !n); }); busca(true); }, 450); });
    if (g) g.addEventListener('scroll', function () { if (mais && g.scrollTop + g.clientHeight > g.scrollHeight - 500) { mais = false; pg++; busca(); } }, { passive: true });
    var fm = ov.querySelector('.gk'); if (fm) fm.addEventListener('submit', async function (e) { e.preventDefault(); var k = fm.k.value.trim(), b = fm.querySelector('button'); if (!k) return; b.disabled = true; var r = await W._sb.from('site_config').upsert({ id: 'klipy', dados: { k: k }, updated_at: new Date().toISOString() }); b.disabled = false; if (r.error) return W.toast && toast('Não deu pra guardar a chave', '#c9342f'); await chave(); abrir(cb); });
  }
  W.EBG_GIF = { abrir: abrir, tem: function () { return !!K || admin(); }, chave: chave, fecha: fecha };
  setInterval(marca, 3000);
})();
