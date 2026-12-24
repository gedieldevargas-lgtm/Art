/* ÁREA NOVA · páginas que juntam coisas num botão só (pedido de 24/12):
   · English on Mission com os devocionais dentro (um universo só; o botão Devocionais sai do menu)
   · Diagnóstico: um botão, e lá dentro a pessoa escolhe Bússola ou Prisma
   · Relatórios e documentos: o que a pessoa já formou (diagnóstico, relatórios da mentoria liberados, documentos)
   Não muda nada no banco: as permissões de leitura do aluno já existem em supabase/RODAR-19-MENTORIA-RELATORIOS.sql. */
(function () {
  var D = document, NV = window.NV, ic = NV.ic, $ = function (id) { return D.getElementById(id); };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var A = function () { return window.EBG_ACESSO || {}; }, S = function () { return A().estado || {}; };
  var admin = function () { return !!(S().admin || window._isAdmin); };
  var temEom = function () { var p = A().planos && A().planos(); return !!p && p.indexOf('eom') >= 0; };
  var dvg = function () { return !!(window.EBG_DV && EBG_DV.livre && EBG_DV.livre()); };
  var gratis = function () { return D.body.classList.contains('nv-gratis'); };
  var data = function (d) { d = new Date(String(d).length === 10 ? d + 'T12:00:00' : d); return isNaN(d) ? '' : d.toLocaleDateString(gratis() ? 'pt-BR' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }); };
  ['diagnostico', 'relatorios'].forEach(function (k) { if ($('pane-' + k)) return; var p = D.createElement('div'); p.className = 'pane'; p.id = 'pane-' + k; $('pane-home').parentNode.appendChild(p); });
  if (window.TITLES) { TITLES.diagnostico = 'Diagnóstico'; TITLES.relatorios = 'Relatórios e documentos'; }

  /* ───── Diagnóstico ───── */
  function diagnostico() {
    var p = $('pane-diagnostico'), eu = {}; try { eu = MI_APP.eu() || {}; } catch (e) {}
    var card = function (k, t, s, feito) { return '<button type="button" class="nv-dgc ' + k + '" data-nvgo="' + k + '">' + ic(k) + '<span class="tx"><b>' + t + '</b><small>' + s + '</small></span><span class="st">' + (feito ? ic('okc', 1) + E(feito) : 'Fazer agora') + '</span></button>'; };
    p.innerHTML = '<h1 class="nv-h1">Diagnóstico</h1><div class="nv-dg">'
      + card('bussola', 'Bússola', 'Descubra seu nível de inglês', eu.nivel && 'Nível ' + eu.nivel)
      + card('prisma', 'Prisma', 'Descubra como você aprende melhor', eu.intel && eu.intel.nome) + '</div>';
  }

  /* ───── Relatórios e documentos ───── */
  var REL = [], vez = 0;
  function linha(icone, t, s, at) { return '<button type="button" class="nv-li nv-gx" ' + at + '>' + ic(icone) + '<span class="tx"><b>' + E(t) + '</b>' + (s ? '<small>' + E(s) + '</small>' : '') + '</span>' + ic('dir') + '</button>'; }
  function bloco(t, l) { return l.length ? '<section class="nv-seg"><div class="nv-hd"><h2>' + t + '</h2></div><div class="nv-st">' + l.join('') + '</div></section>' : ''; }
  var lerT = function (t, sel) { return window._sb.from(t).select(sel).order('created_at', { ascending: false }).limit(60).then(function (r) { return r.error ? [] : r.data || []; }, function () { return []; }); };
  async function relatorios() {
    var p = $('pane-relatorios'), n = ++vez, eu = {}; try { eu = MI_APP.eu() || {}; } catch (e) {}
    var dg = []; if (eu.nivel) dg.push(linha('bussola', 'Seu nível de inglês', 'Nível ' + eu.nivel, 'data-nvgo="bussola"')); if (eu.intel) dg.push(linha('prisma', 'Como você aprende', eu.intel.nome, 'data-nvgo="prisma"'));
    var pinta = function (mais) { p.innerHTML = '<h1 class="nv-h1">Relatórios e documentos</h1>' + (mais || '') + bloco('Seu diagnóstico', dg) + (dg.length || mais ? '' : '<div class="nv-ag nv-gx"><b>Ainda não tem nada aqui</b><p>Faça seu diagnóstico: o resultado fica guardado nesta página.</p><button type="button" class="nv-btn" data-nvgo="diagnostico">Fazer o diagnóstico</button></div>'); };
    pinta('');
    var adm = admin(), NM = {}, r = await Promise.all([lerT('mi_mentoria_rel_gerados', 'id,mentoria_id,de,ate,titulo,dados,nota_prof,enviado,created_at'), lerT('mi_mentoria_docs', 'id,mentoria_id,tipo,titulo,url,visivel,created_at')].concat(adm ? [lerT('mi_mentorias', 'id,nome,created_at')] : []));
    if (n !== vez) return; (r[2] || []).forEach(function (x) { NM[x.id] = x.nome; }); REL = r[0].filter(function (x) { return adm || x.enviado; });
    var nome = function (x) { return NM[x.mentoria_id] ? NM[x.mentoria_id] + ' · ' : ''; };
    var h = bloco('Mentoria', REL.map(function (x, i) { return linha('grafico', x.titulo || 'Relatório de evolução', nome(x) + data(x.de) + ' – ' + data(x.ate) + (adm && !x.enviado ? ' · só você vê' : ''), 'data-nvrel="' + i + '"'); }))
      + bloco('Documentos', r[1].filter(function (x) { return (adm || x.visivel) && /^https:\/\//i.test(x.url || ''); }).map(function (x) { return linha(x.tipo === 'certificado' ? 'medalha' : 'arquivo', x.titulo, nome(x) + data(x.created_at), 'data-nvdoc="' + E(x.url) + '"'); }));
    pinta(h);
  }
  function estiloRel() { if ($('md-css') || $('nv-rel')) return; var l = D.createElement('link'); l.id = 'nv-rel'; l.rel = 'stylesheet'; l.href = 'nova/relatorio.css'; D.head.appendChild(l); }
  function abrirRel(x) {
    var o = $('nv-relv'); if (!o) { o = D.createElement('div'); o.id = 'nv-relv'; D.body.appendChild(o); }
    var h = ''; try { h = window.EBG_MDASH._html(x.dados, x.nota_prof || ''); } catch (e) {}
    if (!h) { if (window.toast) toast('Não consegui abrir esse relatório. Avise o Gediel.'); return; }
    estiloRel(); o.innerHTML = h; var b = o.querySelector('.rp-bar'); if (b) b.innerHTML = '<button type="button" class="nv-volta" data-nvrelx="x">' + ic('esq') + 'Voltar</button><button type="button" class="nv-volta" data-nvrelx="pdf">' + ic('baixar') + 'PDF</button>';
    [].forEach.call(o.querySelectorAll('[data-md],[contenteditable]'), function (e) { e.removeAttribute('data-md'); e.removeAttribute('contenteditable'); });
    o.classList.add('on'); o.scrollTop = 0; D.documentElement.style.overflow = 'hidden';
  }
  D.addEventListener('click', function (e) {
    var t = e.target, b;
    if ((b = t.closest('[data-nvrel]'))) return abrirRel(REL[+b.dataset.nvrel]);
    if ((b = t.closest('[data-nvdoc]'))) return void window.open(b.dataset.nvdoc, '_blank', 'noopener');
    if ((b = t.closest('[data-nvrelx]'))) { if (b.dataset.nvrelx === 'pdf') return window.print(); $('nv-relv').classList.remove('on'); D.documentElement.style.overflow = ''; }
  });
  /* professor: no relatório aberto pelo painel, um botão pra liberar (ou tirar) do aluno */
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-md="ver"][data-g]'); if (!b || !admin()) return; var id = b.dataset.g;
    setTimeout(async function () {
      var bar = D.querySelector('#md-rp.on .rp-bar'); if (!bar || bar.querySelector('.nv-lib')) return;
      var r = await window._sb.from('mi_mentoria_rel_gerados').select('enviado').eq('id', id).single(); if (r.error) return;
      var on = !!r.data.enviado, k = D.createElement('button'); k.type = 'button'; k.className = 'md-b s nv-lib';
      var pinta = function () { k.textContent = on ? 'O aluno já vê · tirar' : 'Liberar pro aluno'; }; pinta();
      k.onclick = async function (ev) { ev.stopPropagation(); k.disabled = true; var u = await window._sb.from('mi_mentoria_rel_gerados').update({ enviado: !on }).eq('id', id); k.disabled = false; if (u.error) { if (window.toast) toast('Não consegui mudar agora', '#ef4444'); return; } on = !on; pinta(); if (window.toast) toast(on ? 'Liberado: já aparece em Relatórios e documentos do aluno' : 'O aluno não vê mais', '#10b981'); };
      bar.insertBefore(k, bar.firstChild);
    }, 60);
  }, true);

  /* ───── English on Mission: os devocionais entram na própria página ───── */
  var DEV = null, lendo = false, quem = '';
  async function lerDev() {
    var s = [S().pronto, temEom(), dvg()].join(); if (!S().pronto || lendo || (DEV && quem === s)) return; lendo = true; quem = s;
    try { var r = temEom() ? await window._sb.from('devocionais').select('*').order('ordem') : dvg() ? await window._sb.rpc('devocionais_livre') : { data: [] }; DEV = r.data || []; } catch (e) { DEV = []; }
    lendo = false; eom();
  }
  function capa(v) {
    if (v.video_id) return '<span class="im"><img loading="lazy" alt="" src="' + E(v.capa || 'https://i.ytimg.com/vi/' + v.video_id + '/hqdefault.jpg') + '"></span>';
    var t = String(v.titulo || ''), m = t.match(/(?:aula|devocional)\s*0*(\d+)/i), n = m ? ('0' + m[1]).slice(-2) : '', src = /devocional\s+extra/i.test(t) ? 'devocional-extra' : n ? 'aula' + n : '';
    return '<span class="im">' + (src ? '<img loading="lazy" alt="" src="img/capas-eom/' + src + '.webp" onerror="this.remove()">' : '') + '<i class="nv-sel mod">' + ic('cadeado', 1) + '</i></span>';
  }
  function eom() {
    var p = $('pane-eom'); if (!p || window.currentPage !== 'eom') return;
    if (DEV && DEV.length) [].forEach.call(p.querySelectorAll('.eom-side .uni-card .tt'), function (t) { if (/^devocionais$/i.test(t.textContent.trim())) t.closest('.uni-card').classList.add('nv-fora'); });
    var h = p.querySelector('.th-hero'); if (!h || !DEV || p.querySelector('.nv-dev') || !DEV.length) return;
    h.insertAdjacentHTML('afterend', '<section class="nv-dev"><div class="nv-hd"><h2>Devocionais</h2><button type="button" class="ar tx" data-nvgo="devocionais">Ver todos' + ic('dir') + '</button></div><div class="nv-row">'
      + DEV.slice(0, 10).map(function (v) { return '<div class="dev' + (v.video_id ? '' : ' dv-lk') + '"' + (v.video_id ? ' data-vid="' + E(v.video_id) + '"' : '') + ' role="button" tabindex="0">' + capa(v) + '<b>' + E(v.titulo) + '</b></div>'; }).join('') + '</div></section>');
  }
  setInterval(function () { if (window.currentPage === 'eom') { lerDev(); eom(); } }, 500);

  var g = window.goTo;
  window.goTo = function (k) {
    if (k === 'diagnostico') diagnostico();
    var r = g.apply(this, arguments);
    if (k === 'relatorios') relatorios();
    if (k === 'eom') { lerDev(); eom(); }
    D.body.classList.toggle('nv-dvp', k === 'devocionais'); if (k === 'devocionais') D.body.classList.add('theme-eom');
    return r;
  };
})();
