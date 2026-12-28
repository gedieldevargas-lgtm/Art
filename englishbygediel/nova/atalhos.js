/* ÁREA NOVA · atalhos (28/12): a Bíblia Linear bem à vista, com o passo a passo pra virar app, e o WhatsApp que abre direto o grupo.
   Os convites dos grupos ficam só no banco (tabela acesso, linha 'grupos', lida só com login), que o Gediel preenche em Administrador > Links. Sem convite, o botão faz o de sempre: chama o Gediel. */
(function () {
  'use strict';
  var W = window, D = document, NV = W.NV, ic = NV.ic, $ = function (i) { return D.getElementById(i); };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var S = function () { return (W.EBG_ACESSO || {}).estado || {}; }, admin = function () { return !!(S().admin || W._isAdmin); };

  /* ───────── Bíblia Linear ───────── */
  var SITE = 'https://biblia-bilingue-eom.netlify.app/', IMG = 'nova/img/biblia.webp', K = 'nv_bib';
  var le = function () { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } }, guarda = function (k) { var m = le(); m[k] = 1; try { localStorage.setItem(K, JSON.stringify(m)); } catch (e) {} };
  var tem = function () { var s = S(); var p = W.EBG_ACESSO && EBG_ACESSO.planos && EBG_ACESSO.planos(); return !s.ok || admin() || !!s.tudo || !!p && p.indexOf('eom') >= 0 || (s.compras || []).some(function (c) { return /mission|eom/i.test(c.produto || ''); }); };   // Mission e Gênio, como hoje
  var ua = navigator.userAgent || '', IOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1), AND = /Android/i.test(ua), MEU = IOS ? 'ios' : AND ? 'and' : 'pc';
  var DENTRO = /Instagram|FBAN|FBAV|FB_IAB|WhatsApp|TikTok|Line\//i.test(ua), APP = (W.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  if (W.NVR) NVR.biblia = tem;
  function vai() { W.open((S().cfg || {}).linkBiblia || SITE, '_blank', 'noopener'); }
  function abre() {
    if (!tem()) return W.EBG_PORTA && EBG_PORTA.biblia();   // sem o plano: a mesma assinatura de sempre
    var m = le(); if (m.v || m.i) return vai(); guarda('v');
    NV.folha('<img class="bb-g" src="' + IMG + '" alt=""><h2>Bíblia Linear</h2><p>Deixe ela na tela do seu ' + (MEU === 'pc' ? 'computador' : 'celular') + ', como um app.</p><button type="button" class="nv-btn" data-bb="guia">' + ic('instalar') + 'Criar o app</button><button type="button" class="nv-btn m2" data-bb="vai">Só abrir agora</button>', 'fo-bb c', 'Bíblia Linear');
  }
  var N = function (t) { return '<b>' + t + '</b>'; }, X = function (h) { return '<span class="hl">' + h + '</span>'; };
  var app = '<span class="ap"><img src="' + IMG + '" alt=""><b>Bíblia EOM</b></span>';
  /* cada passo: a frase e o desenho do que a pessoa vê na tela, com o lugar do toque marcado */
  var PASSOS = {
    ios: [
      ['Toque nos ' + N('três pontinhos') + ', embaixo', '<span class="br"><i>biblia-bilingue-eom</i>' + X('<b class="pt">•••</b>') + '</span>'],
      ['Toque em ' + N('Compartilhar'), X('Compartilhar' + ic('subir')) + '<span>Favoritos</span>'],
      ['Toque em ' + N('Adicionar à Tela de Início'), '<span>Copiar</span>' + X('Adicionar à Tela de Início' + ic('mais1'))],
      ['Toque em ' + N('Adicionar'), '<span class="ln">' + app + X('Adicionar') + '</span>']],
    and: [
      ['Na Bíblia, toque em ' + N('Menu'), '<span class="nb"><i>Bible</i><i>Practice</i><i>Progress</i>' + X('Menu') + '</span>'],
      ['Toque em ' + N('Install on your phone'), X('Install on your phone' + ic('dir')) + '<span>Notes</span>'],
      ['Toque em ' + N('Install the app'), '<span class="ln">' + app + X('Install the app') + '</span>']],
    pc: [
      ['Clique no ' + N('ícone de instalar') + ', na barra de cima', '<span class="br"><i>biblia-bilingue-eom</i>' + X(ic('baixar')) + '</span>'],
      ['Clique em ' + N('Instalar'), '<span class="ln">' + app + X('Instalar') + '</span>']]
  };
  var DICA = { ios: 'Não tem os três pontinhos? No iPhone mais antigo, o Compartilhar já fica embaixo, no meio da tela.', and: 'O botão não apareceu? Toque nos três pontinhos do Chrome e em Instalar app.', pc: 'No Safari do Mac: Compartilhar e Adicionar ao Dock.' };
  var NOME = { ios: 'iPhone', and: 'Android', pc: 'Computador' };
  function guia(q) {
    guarda('v'); q = q || MEU; var P = PASSOS[q], at = q !== MEU ? '' : DENTRO ? 'Você está dentro de outro app. Abra esta página no ' + (IOS ? 'Safari' : 'Chrome') + ' primeiro.' : q === 'ios' && !/Version\/[\d.]+.*Safari/.test(ua) && !APP ? 'No iPhone funciona melhor pelo Safari.' : '';
    var f = NV.folha('<h2>' + P.length + ' toques e vira app</h2>' + (at ? '<p class="at">' + ic('aviso') + at + '</p>' : '') + '<ol>' + P.map(function (p, i) { return '<li><p><em>' + (i + 1) + '</em><span>' + p[0] + '</span></p><div class="tl" aria-hidden="true">' + p[1] + '</div></li>'; }).join('') + '</ol><p class="dc">' + DICA[q] + '</p><div class="ou">' + ['ios', 'and', 'pc'].filter(function (k) { return k !== q; }).map(function (k) { return '<button type="button" data-bb="guia" data-q="' + k + '">' + NOME[k] + '</button>'; }).join('') + '</div><div class="pe"><button type="button" class="nv-btn" data-bb="faz">Abrir a Bíblia e fazer</button></div>', 'fo-bb', 'Como criar o app da Bíblia');
    f.querySelector('.fol-b').scrollTop = 0;
  }
  function fez() { NV.folha('<img class="bb-g" src="' + IMG + '" alt=""><h2>Deu certo?</h2><button type="button" class="nv-btn" data-bb="ja">' + ic('ok') + 'Já instalei</button><button type="button" class="nv-btn m2" data-bb="guia">Ver os passos de novo</button>', 'fo-bb c', 'Deu certo?'); }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-bb],[data-nvgo="biblia"]'); if (!b) return; var a = b.dataset.bb;
    if (a === 'guia') guia(b.dataset.q); else if (a === 'vai') { NV.fechaFolha(); vai(); } else if (a === 'faz') { vai(); fez(); } else if (a === 'ja') { guarda('i'); NV.fechaFolha(); cartao(); if (W.toast) toast('Pronto, a Bíblia já está com você', '#10b981'); } else { e.stopImmediatePropagation(); abre(); }
  }, true);
  function cartao() {
    var p = $('pane-eom'), t = p && p.querySelector('.nv-eomt'); if (!t || !S().pronto) return;
    var ok = tem(), i = le().i, sig = [ok, i].join(), c = p.querySelector('.bbl'); if (c && c.dataset.s === sig) return; if (c) c.remove();
    c = D.createElement('section'); c.className = 'bbl'; c.dataset.s = sig;
    c.innerHTML = '<button type="button" class="bi" data-bb="abrir" aria-label="Abrir a Bíblia Linear"><img src="' + IMG + '" alt="">' + (ok ? '' : '<i class="nv-sel">' + ic('cadeado', 1) + '</i>') + '</button><div><h2>Bíblia Linear</h2><div class="bb">' + (ok ? '<button type="button" class="nv-btn" data-bb="abrir">Abrir</button>' + (i ? '' : '<button type="button" class="nv-btn m2" data-bb="guia">' + ic('instalar') + 'Criar o app</button>') : '<span>No plano Mission</span>') + '</div></div>';
    t.insertAdjacentElement('afterend', c);
  }

  /* ───────── WhatsApp direto no grupo ───────── */
  var CONV = /^https:\/\/chat\.whatsapp\.com\/[\w-]{10,}(\?[\w=&-]*)?$/, GR = [['eom', 'English on Mission'], ['culture', 'Culture English'], ['toronto', 'Toronto']];
  var G = null, lendo = false;
  async function leGrupos() { if (G || lendo || !S().pronto || !W._sb) return; lendo = true; try { var r = await W._sb.from('acesso').select('dados').eq('id', 'grupos').maybeSingle(); if (!r.error) G = (r.data && r.data.dados) || {}; } catch (e) {} lendo = false; }
  var convite = function (k) { var u = String((G || {})[k] || '').trim(); return CONV.test(u) ? u : ''; };
  var titulo = function (c) { return ((c.querySelector('.tt') || c).textContent || '').trim(); };
  function qual(t) {   // de que grupo é este botão
    var b = t.closest('#eom-fab [data-fab="wa"],[data-dv="grupo"],[data-th="grupo"],[data-cu="zap"],[data-gz]'); if (b) return b.dataset.gz || (b.dataset.cu ? 'culture' : b.closest('#pane-culture') ? 'culture' : 'eom');
    var c = t.closest('[data-unicard]'), p = c && c.closest('.pane'); if (!c || !p) return ''; var n = titulo(c);
    return /grupo de toronto/i.test(n) ? 'toronto' : /^grupo do whatsapp/i.test(n) ? { 'pane-eom': 'eom', 'pane-culture': 'culture' }[p.id] || '' : '';
  }
  W.addEventListener('click', function (e) {
    if (!e.target.closest || W.EBG_ED && EBG_ED.on && EBG_ED.on()) return; var k = qual(e.target); if (!k) return; var u = convite(k);
    if (u) { e.stopPropagation(); e.preventDefault(); W.open(u, '_blank', 'noopener'); return; }
    if (k === 'toronto' && e.target.closest('[data-gz]')) { var c = cardToronto(); if (c) c.click(); }
  }, true);
  var velho = W.miGrupoEom; W.miGrupoEom = function () { var u = convite('eom'); if (u) W.open(u, '_blank', 'noopener'); else if (velho) velho(); };
  function cardToronto() { return [].filter.call(D.querySelectorAll('#pane-viagens [data-unicard]'), function (c) { return /grupo de toronto/i.test(titulo(c)); })[0]; }
  function viagens() {   // sem card: só o ícone, no alto da página
    var p = $('pane-viagens'), c = cardToronto(); if (!p || !c) return; c.classList.add('au-some');
    if (!p.querySelector('.gz')) p.insertAdjacentHTML('beforeend', '<button type="button" class="gz" data-gz="toronto" aria-label="Grupo de Toronto no WhatsApp">' + NV.marca('whatsapp') + '</button>');
  }

  /* onde o Gediel cola os convites: Administrador > Links */
  NV.grupos = async function (el) {
    if (!el) return; G = null; await leGrupos(); if (!G) return toast('Não consegui ler os links dos grupos', '#ef4444'); if (!el.isConnected || el.querySelector('#gz-f')) return; var g = G;
    el.insertAdjacentHTML('afterbegin', '<form id="gz-f"><h2>' + NV.marca('whatsapp') + 'Grupos do WhatsApp</h2>' + GR.map(function (x) { return '<label class="cf-c"><span>' + x[1] + '</span><input name="' + x[0] + '" type="url" inputmode="url" autocomplete="off" placeholder="https://chat.whatsapp.com/" value="' + E(g[x[0]] || '') + '"></label>'; }).join('') + '<button type="submit" class="nv-btn">Salvar os links</button></form>');
  };
  D.addEventListener('submit', async function (e) {
    if (e.target.id !== 'gz-f') return; e.preventDefault(); var f = e.target, n = {}, ruim = '';
    GR.forEach(function (x) { var v = f.elements[x[0]].value.trim(); if (v && !CONV.test(v)) ruim = ruim || x[1]; n[x[0]] = v; });
    if (ruim) return toast('O link de ' + ruim + ' não é um convite do WhatsApp', '#ef4444');
    var b = f.querySelector('button'); b.disabled = true;
    try { var r = await W._sb.from('acesso').upsert({ id: 'grupos', dados: n }); if (r.error) throw r.error; G = n; toast('Links salvos', '#10b981'); } catch (x) { toast('Não salvou: ' + (x.message || x), '#ef4444'); } b.disabled = false;
  });

  setInterval(function () { leGrupos(); var k = W.currentPage; if (k === 'eom') cartao(); else if (k === 'viagens') viagens(); }, 350);
})();
