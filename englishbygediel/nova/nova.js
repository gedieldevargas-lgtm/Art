/* ÁREA NOVA · visual e telas por cima da área atual. Só roda na area.html.
   Regra da casa: nada aqui troca dado, tabela ou função de negócio. Desenha de novo a tela com o que a área atual já carregou. */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); }, D = document, I = window.NVI || {}, C = window.NVC || { modulos: {}, lugares: {} };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var svg = function (n, f) { return '<svg viewBox="0 0 256 256" aria-hidden="true">' + ((I[n] || I.brilho || ['', ''])[f ? 1 : 0]) + '</svg>'; };
  var ic = function (n, f, cl) { return '<i class="nvi' + (cl ? ' ' + cl : '') + '" aria-hidden="true">' + svg(n, f) + '</i>'; };
  var pill = function (p) { return [].filter.call(D.querySelectorAll('.sidebar .nav-pill'), function (n) { return (n.getAttribute('onclick') || '').indexOf("goTo('" + p + "'") >= 0; })[0] || null; };
  var go = function (p) { window.goTo(p, pill(p)); };
  var celular = function () { return matchMedia('(max-width:680px)').matches; };
  window.TITLES = window.TITLES || {}; TITLES.mais = 'Mais';

  /* ───────── 1. cores e letras: tira o roxo antigo dos estilos que cada arquivo injeta ───────── */
  function recolor(t) {
    return t.replace(/#4f6ef7\s*,\s*#8b5cf6/gi, '#5b95ff,#2a5df0').replace(/#4f6ef7\s*,\s*#7c3aed/gi, '#5b95ff,#2a5df0').replace(/#4f6ef7/gi, '#2f6bff').replace(/#8b5cf6|#7c3aed|#6366f1/gi, '#2a5df0')
      .replace(/rgba\(79,\s*110,\s*247/g, 'rgba(47,107,255').replace(/rgba\(139,\s*92,\s*246/g, 'rgba(42,93,240').replace(/['"]?Plus Jakarta Sans['"]?/g, '"Albert Sans"').replace(/['"]Archivo Black['"]/g, 'Advercase')
      .replace(/background:\s*var\(--accent(?:,\s*#\w+)?\)(?=\s*(?:!important\s*)?[;}"']|\s*$)/g, 'background:var(--g)');   // no escuro o azul do destaque é claro: botão com letra branca usa o degradê
  }
  var letra = function (t) { return t.replace(/font-size:\s*(\d+(?:\.\d+)?)px/g, function (m, n) { n = +n; return n < 9 ? 'font-size:11px' : n < 12 ? 'font-size:12.5px' : n < 14 ? 'font-size:' + (n + 1.5) + 'px' : m; }); };
  function estilo(s) { if (s.__nv || !s.textContent) return; s.__nv = 1; var a = s.textContent, b = NVT.tok(letra(recolor(a))); if (a !== b) s.textContent = b; }
  function inline(e) { var a = e.getAttribute('style'); if (!a || !/background:\s*var\(--accent(?:,\s*#\w+)?\)|#4f6ef7|#8b5cf6|#7c3aed|79,\s*110|139,\s*92|font-size:\s*[\d.]+px|font-weight:\s*[6-9]00|(padding|margin|gap)[\w-]*:[^;]*\dpx/i.test(a) || a.indexOf('--nvt') >= 0) return; var b = NVT.linha(letra(recolor(a))); if (a !== b) e.setAttribute('style', b); }

  /* ───────── 2. ícones de linha no lugar dos 3D e dos emojis de menu e botão ───────── */
  var ARQ = { maratona: 'bandeira', agendar2: 'agendar', 'aula-casal': 'casal', 'aula-conversa': 'conversa', 'aula-grupo': 'grupo', calendario: 'calendario', admin: 'escudo', editar: 'lapis', menu: 'mais', pin: 'alfinete', refazer: 'repetir', 'tema-claro': 'sol', 'tema-escuro': 'lua',
    'ctx-familia': 'familia', 'i-corporal': 'corrida', 'i-existencial': 'existencial', 'i-interpessoal': 'grupo', 'i-intrapessoal': 'espelho', 'i-linguistica': 'letras', 'i-logica': 'numeros', 'i-musical': 'musica', 'i-naturalista': 'natureza', 'i-visual': 'paleta',
    'jogo-couple': 'casal', 'jogo-border': 'viagens', 'jogo-build': 'peca', 'jogo-cw': 'cruzadas', 'jogo-deep': 'conversa', 'jogo-dice': 'dado', 'jogo-dict': 'livro', 'jogo-draw': 'desenho', 'jogo-drop': 'seta-b', 'jogo-duel': 'trofeu', 'jogo-faith': 'oracao', 'jogo-five': '5min', 'jogo-gq': 'pergunta', 'jogo-hang': 'letras', 'jogo-heads': 'celular', 'jogo-hotel': 'predio', 'jogo-ice': 'conversa', 'jogo-job': 'trabalho', 'jogo-mem': 'cerebro', 'jogo-pitch': 'megafone', 'jogo-pro': 'microfone', 'jogo-quiz': 'pergunta', 'jogo-remote': 'laptop', 'jogo-scr': 'peca', 'jogo-show': 'milhao', 'jogo-snake': 'jogos', 'jogo-speak': 'falar', 'jogo-stop': 'cronometro', 'jogo-story': 'ler', 'jogo-student': 'formado', 'jogo-sudo': 'numeros', 'jogo-taboo': 'proibido', 'jogo-verse': 'eom', 'jogo-visa': 'visto', 'jogo-who': 'quem', 'jogo-ws': 'palavras', 'jogo-wyr': 'escolha' };
  var REAL = { youtube: 'yt-real', instagram: 'ig-real' };
  function trocaImg(m) {
    var a = (m.getAttribute('src') || '').match(/img\/icons\/([\w-]+)\.(?:webp|svg)/); if (!a) return; var n = a[1];
    if (/-real$/.test(n)) { m.classList.add('nv-real'); return; }
    if (REAL[n]) { m.src = 'img/icons/' + REAL[n] + '.svg'; m.classList.add('nv-real'); return; }
    var k = ARQ[n] || (I[n] ? n : I[n.replace(/^ctx-/, '')] ? n.replace(/^ctx-/, '') : null); if (!k) return;
    var s = D.createElement('i'); s.className = 'nvi ' + m.className.replace('ic3d', '').trim(); s.setAttribute('aria-hidden', 'true'); s.innerHTML = svg(k); m.replaceWith(s);
  }
  var EMO = {};
  ('⏭seta-d 🐣rosto 🏔bandeira 😳mudo 📐ferramenta 🫥ampulheta 🙅x 🎲dado 🧮numeros 🏃corrida 🎨paleta 🧘espelho 🛍carrinho 🚪sair ✅okc 💬feed ✓ok ▶play 🙏oracao ✕x ✖x ❌x 🎬culture 🔥fogo 🔒cadeado 🔓cadeado 🔐cadeado 🏁bandeira ⏳ampulheta ⌛ampulheta 📚modulos 🎓formado 🎵musica 🎶musica 🗣falar 📖ler 🃏letras 💌email 🪧lista 🎮jogos 🗑lixo 🎯alvo ❤coracao 🤍coracao 🎉confete 🎊confete 📘livro 📗livro 📙livro 📕livro 📔livro ✏lapis 🖼imagem 🙋mao 🏆trofeu 📋lista 📱celular 📲celular 📅calendario 🗓calendario 📆calendario ✍escrever 🔗link 🎙microfone ⚠aviso 📺tv 🎧ouvir ⏱cronometro ⏰relogio 📝nota ✨brilho 📸camera 📷camera 🌍globo 🌎globo 🌐globo ⭐estrela 🌟estrela ★estrela 🚀foguete 🛒carrinho 👂orelha 💼trabalho 🔄trocar 🔁repetir ↻trocar 🧭bussola ✈viagens 🔔sino 🧠cerebro 👑planos 👀olho 👁olho 💾salvar 🌱planta 🌿folha 🍃folha 💪peso 🏋peso 🧩peca 🔊som 🔇mudo 👥grupo 🔑chave ➕mais1 ⬇baixar 📥baixar 📤subir ⬆subir 📧email ✉email 📨email 🎁presente 🏠home 👇seta-b 👉seta-d 👆seta-c ⬅seta-e 🎥gravar 🎞filme 🙂rosto 😊rosto 😄rosto 😉rosto 😕triste 😔triste 😴dormir 🥱acordar 👏palmas 🙌palmas ☀sol 🌅acordar 🌙lua 🛡escudo 🤖robo 🏅medalha 🥇medalha 🥈medalha 🥉medalha 🔎lupa 🔍lupa 🤝aperto 💑casal 👫casal 👩pessoa 👨pessoa 👧pessoa 👤pessoa 🧑pessoa ✝cruz ⛪igreja 🎤palco ☕cafe 📦caixa 📊grafico 📈tendencia 🔷prisma 💎prisma 👋acenar ⚙config 🏫predio 🏢predio 🏨predio ⚡raio 🏃corrida 🚶caminhada 🔤letras 🔠letras ❓pergunta ❔pergunta 🤔pergunta 🚌transporte 🚗carro 🎨paleta 📄arquivo 📃arquivo 🕓relogio 🕐relogio 🚫proibido 💻laptop 📍local 📌alfinete 🗽local 🛠ferramenta 🔧ferramenta 📰jornal 📣megafone 📢megafone 📡sinal 💳cartao 💰dinheiro 💵dinheiro 🎲dado 🆕brilho 🍳cozinha 🍽almoco 🚿banho 🧹limpeza 🛋sofa 🛒mercado 🧘foco 💡5min 🎭culture 🎹musica 🎸musica 🧰ferramenta 🔀trocar 🪪visto 🛂visto 🗂arquivo 🧾arquivo 🏷indicar 🫂familia 👪familia 🪞espelho 🔢numeros 🧮numeros 🥳confete 🎈confete ☎suporte 📞suporte 💭feed 🗨feed ⏸pausa 🧪ferramenta 🪜tendencia 🐾natureza 🌳natureza 🏡casa 🛌dormir 🧳viagens ✋mao 🖐mao 🖊lapis 🖍lapis 🏪mercado 🕹jogos 🤓ler ⚽bola 🟦prisma').split(' ').forEach(function (x) { var m = x.match(/^(\W+)([\w-]+)$/); if (m && I[m[2]]) EMO[m[1]] = m[2]; });
  EMO['5'] && delete EMO['5'];
  var PONTO = { '🟢': '#12a150', '🔴': '#e5484d', '🟡': '#e0a100', '🔵': '#2f6bff', '🟠': '#e8702a', '⚪': '#aab2c4', '⚫': '#333a4c', '🟣': '#2a5df0' };
  var RX = /(?:\p{Extended_Pictographic}|[✕✖✓★↻])(?:\uFE0F|[\u{1F3FB}-\u{1F3FF}]|\u200D\p{Extended_Pictographic}\uFE0F?)*/gu;
  /* não mexe no que é conteúdo de aluno ou de aula (recados, comentários, Get By, quiz) nem onde emoji é o próprio assunto (reações, seletor de emoji) */
  var PULA = '.ai-msgs,.nv-emo,script,style,textarea,select,option,[contenteditable="true"],.fd-tx,.react-row,.react-btn,.lesson-desc,.cm-body,#les-comments,#aula-livro,.aula-livro,.mr-tx,.mur-tx,.nv-cru,[class*="emoji"],[class*="emo-"],.gf-pop,#game-grid,pre,.topbar .tb-btn,.tb-theme-btn';
  function emo(raiz) {
    var w = D.createTreeWalker(raiz, NodeFilter.SHOW_TEXT), l = [], n;
    if (raiz.nodeType === 3) l.push(raiz); else while ((n = w.nextNode())) l.push(n);
    l.forEach(function (t) {
      var v = t.nodeValue; if (!v) return; RX.lastIndex = 0; if (!RX.test(v)) return;
      var p = t.parentElement; if (!p || p.closest(PULA)) return;
      var f = D.createDocumentFragment(), i = 0, m, mudou = false; RX.lastIndex = 0;
      while ((m = RX.exec(v))) {
        var ch = Array.from(m[0])[0], k = EMO[ch], cor = PONTO[ch]; if (!k && !cor) continue; mudou = true;
        if (m.index > i) f.appendChild(D.createTextNode(v.slice(i, m.index)));
        var s = D.createElement('i'); s.setAttribute('aria-hidden', 'true');
        if (cor) { s.className = 'nv-pt'; s.style.background = cor; } else { s.className = 'nvi tx' + (ch === '❤' ? ' cheio' : ''); s.innerHTML = svg(k, ch === '❤' || ch === '▶' || ch === '★'); }
        f.appendChild(s); i = m.index + m[0].length;
      }
      if (!mudou) return; if (i < v.length) f.appendChild(D.createTextNode(v.slice(i))); t.replaceWith(f);
    });
  }
  function pintar(raiz) {
    if (!raiz) return; if (raiz.nodeType === 3) { if (raiz.parentNode) emo(raiz); return; } if (raiz.nodeType !== 1 || raiz.closest('svg')) return;
    if (raiz.matches('img[src*="img/icons/"]')) return trocaImg(raiz);
    [].forEach.call(raiz.querySelectorAll('img[src*="img/icons/"]'), trocaImg);
    [].forEach.call(raiz.querySelectorAll('[data-nvi]:empty'), function (e) { e.innerHTML = ic(e.dataset.nvi); }); if (raiz.matches('[data-nvi]:empty')) raiz.innerHTML = ic(raiz.dataset.nvi);
    if (raiz.hasAttribute('style')) inline(raiz); [].forEach.call(raiz.querySelectorAll('[style]'), inline);
    emo(raiz);
  }

  /* ───────── 3. moldura: menu, topo, barra do celular ───────── */
  var LADO = ['home', 'maratona', 'lives', 'modulos', 'jogos', 'feed', 'eom', 'viagens', 'culture', 'materiais', 'mentoria', 'admin', 'mais'], EXTRA = { materiais: 30, mentoria: 31, admin: 84, mais: 85 };   // 28/12: ordem que ele pediu; Materiais fica embaixo da linha, como extra
  var MENU_IC = { home: 'home', maratona: 'check', lives: 'lives', modulos: 'modulos', jogos: 'jogos', materiais: 'materiais', feed: 'feed', eom: 'eom', culture: 'culture', viagens: 'viagens', mentoria: 'giz', admin: 'escudo', mais: 'mais', plano: 'calendario', devocionais: 'oracao', prompts: 'prompts', agendar: 'agendar', planos: 'planos', indicar: 'indicar', bussola: 'bussola', prisma: 'prisma', suporte: 'suporte', config: 'config', mt10: 'bandeira', maratonas: 'corrida', perfil: 'perfil', filmes: 'culture', diagnostico: 'alvo', relatorios: 'arquivo', biblia: 'livro' };
  var JUNTO = ['devocionais', 'bussola', 'prisma'];   // moram dentro de English on Mission e de Diagnóstico
  var GUARDADO = ['plano', 'devocionais', 'prompts', 'agendar', 'planos', 'indicar', 'mt10', 'maratonas', 'bussola', 'prisma', 'suporte', 'config', 'filmes'];
  function chave(n) { var o = n.getAttribute('onclick') || '', m = o.match(/goTo\('([\w-]+)'/); return m ? m[1] : n.id === 'nav-suporte' ? 'suporte' : /openSettings/.test(o) ? 'config' : n.dataset.k || ''; }
  var CURTO = { maratona: 'Checklist', eom: 'English on Mission' };
  /* o que o Gediel muda no Modo administrador (só na área nova): ordem do menu, ícones e capas enviadas por ele */
  var MEXE = function () { return ((window.EBG_ACESSO || {}).estado || {}).cfg || {}; }, FIXO = ['home', 'maratona', 'lives', 'modulos'];
  var icDe = function (k) { var x = (MEXE().nvIcones || {})[k]; return x && window.NVI[x] ? x : MENU_IC[k]; };
  function menu() {
    var nav = D.querySelector('.sidebar-nav'); if (!nav) return;
    if (!pill('mais')) {
      var m = D.createElement('div'); m.className = 'nav-pill'; m.setAttribute('onclick', "goTo('mais',this)"); m.innerHTML = '<span class="nav-icon" data-ic3d="1"></span><span>Mais</span>'; nav.appendChild(m);
      var a = D.createElement('div'); a.className = 'pane'; a.id = 'pane-mais'; $('pane-home').parentNode.appendChild(a);
      var h = D.createElement('hr'); h.className = 'nv-hr'; h.style.order = 20; nav.appendChild(h);
    }
    [].forEach.call(D.querySelectorAll('.sidebar .nav-pill'), function (n) {
      var k = chave(n), s = n.querySelector('.nav-icon'), ico = icDe(k), OM = MEXE().nvOrdemV === 2 ? MEXE().nvOrdem : null; if (OM && OM.length && FIXO.indexOf(k) < 0 && k !== 'mais') { var iO = k === 'admin' ? 95 : OM.indexOf(k); n.dataset.nvo = iO < 0 ? 90 : iO; } else delete n.dataset.nvo; if (n.closest('.sidebar-footer') || n.id === 'mi-meuperfil') { n.classList.add('nv-fora'); return; }
      if (s && (!s.querySelector('.r') || (ico && s.dataset.ico !== ico))) { s.dataset.ic3d = '1'; s.dataset.ico = ico || ''; s.innerHTML = ico ? '<i class="r">' + svg(ico) + '</i><i class="f">' + svg(ico, 1) + '</i>' : (s.innerHTML || ''); if (!ico) { var i = s.querySelector('svg'); s.innerHTML = '<i class="r f2">' + (i ? i.outerHTML : svg('brilho')) + '</i>'; } }
      if (k === 'feed' && s && s.querySelector('img')) s.innerHTML = '<i class="r">' + svg(ico) + '</i><i class="f">' + svg(ico, 1) + '</i>';
      n.classList.toggle('nv-fora', GUARDADO.indexOf(k) >= 0);
      var p = LADO.indexOf(k); var o = p < 0 ? 40 : EXTRA[k] || p;
      if (OM && OM.length && !EXTRA[k] && k !== 'admin' && k !== 'mais' && FIXO.indexOf(k) < 0) { if (p >= 0) { var r0 = OM.filter(function (x) { return LADO.indexOf(x) >= 0 && !EXTRA[x] && FIXO.indexOf(x) < 0; }).indexOf(k); o = r0 < 0 ? 15 : 4 + r0; } else o = 100 + +n.dataset.nvo; }
      n.style.order = o;
      var l = n.querySelectorAll(':scope>span')[1]; if (l && CURTO[k] && !l.dataset.nvok && /Checklist de hoje|English On Mission/i.test(l.textContent)) { l.dataset.nvok = 1; l.textContent = CURTO[k]; }
      if (k === 'home' && l) { var hm = window.NVR && NVR.gratis() ? 'Início' : 'Home'; if (l.textContent !== hm) l.textContent = hm; }
      var t = window.NVR && NVR.trancado(k) || (n.classList.contains('trancado') && k !== 'modulos'), cd = n.querySelector('.nv-cad');
      if (t && !cd) n.insertAdjacentHTML('beforeend', ic('cadeado', 1, 'nv-cad')); else if (!t && cd) cd.remove();
    });
  }
  var visivel = function (n) { return n && n.style.display !== 'none' && !n.classList.contains('mi-oculto') && !n.classList.contains('mi-esconde'); };
  function mais() {
    var p = $('pane-mais'); if (!p) return; var h = '', cel = celular();
    var it = function (k, t, trava) { h += '<button type="button" data-nvgo="' + k + '">' + ic(icDe(k) || 'brilho') + (trava ? '<i class="nv-sel">' + svg('cadeado', 1) + '</i>' : '') + '<span>' + E(t) + '</span></button>'; };
    it('perfil', 'Meu perfil');
    if (!cel) it('biblia', 'Bíblia Linear', !!(window.NVR && NVR.biblia && !NVR.biblia()));   // no celular ela mora só dentro do English on Mission (29/12)
    var vis = [].filter.call(D.querySelectorAll('.sidebar .nav-pill'), function (n) { var k = chave(n); if (!k || k === 'mais' || JUNTO.indexOf(k) >= 0 || !visivel(n)) return false; return cel ? ['home', 'maratona', 'lives', 'modulos'].indexOf(k) < 0 : GUARDADO.indexOf(k) >= 0; });
    var ordem = function (n) { return n.dataset.nvo ? 100 + +n.dataset.nvo : chave(n) === 'mentoria' ? 39 : +n.style.order || 99; }; vis.sort(function (a, b) { return ordem(a) - ordem(b); });
    var feito = {}, novos = 0, junto = function () { if (novos) return; novos = 1; it('diagnostico', 'Diagnóstico'); it('relatorios', 'Relatórios e documentos'); };
    vis.forEach(function (n) { var k = chave(n); if (feito[k]) return; feito[k] = 1; if (k !== 'mentoria' && !n.dataset.nvo && ordem(n) >= 40) junto(); var s = n.querySelectorAll(':scope>span')[1]; it(k, k === 'mentoria' ? 'Mentorias' : k === 'admin' ? 'Administrador' : (s || n).textContent.trim(), !!n.querySelector('.nv-cad')); }); junto();
    if (window.miTour && !cel) h += '<button type="button" data-nvgo="tour">' + ic('bussola') + '<span>Fazer o tour</span></button>';
    p.innerHTML = '<h1 class="nv-h1">' + (cel ? 'Menu' : 'Mais') + '</h1><div class="nv-ig">' + h + '</div>';
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-nvgo]'); if (!b) return; var k = b.dataset.nvgo;
    if (k === 'fala') return window.EBG_TREINO && EBG_TREINO.abrir();
    if (k === 'tour') { go('home'); setTimeout(function () { miTour('todos'); }, 500); return; }
    if (k === 'perfil') { var m = $('mi-meuperfil'); return m ? m.click() : go('perfil'); }
    if (k === 'busca') { var q = $('bs-btn'); return q && q.click(); }
    var n = [].filter.call(D.querySelectorAll('.sidebar .nav-pill'), function (x) { return chave(x) === k; })[0]; if (n) n.click(); else go(k);
  });
  /* laterais que minimizam no computador: o menu vira só ícones e a coluna do Início some. Fica guardado no aparelho */
  window.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#nv-cfg')) { e.stopPropagation(); e.preventDefault(); openSettings(); } }, true);   // antes do clique do perfil
  var LADOS = { menu: ['nv-mini', 'o menu'], coluna: ['nv-semcol', 'a coluna'] };
  function lerLado(k) { try { return localStorage.getItem('nv_lat_' + k); } catch (e) { return null; } }
  function rotulo(k) { var b = $('nv-lat-' + k), f = D.body.classList.contains(LADOS[k][0]), t = (f ? 'Abrir ' : 'Minimizar ') + LADOS[k][1]; if (b && b.title !== t) { b.title = t; b.setAttribute('aria-label', t); b.setAttribute('aria-expanded', String(!f)); } }
  function laterais() {
    /* quem já minimizava na área antiga continua minimizado aqui */
    [['menu', 'mi-mini'], ['coluna', 'rail-off']].forEach(function (x) { if (D.body.classList.contains(x[1])) { D.body.classList.remove(x[1]); if (lerLado(x[0]) === null) D.body.classList.add(LADOS[x[0]][0]); } });
    [['menu', '.sidebar-logo'], ['coluna', '.main']].forEach(function (x) {
      var p = D.querySelector(x[1]); if (p && !$('nv-lat-' + x[0])) { var b = D.createElement('button'); b.type = 'button'; b.id = 'nv-lat-' + x[0]; b.className = 'nv-lat'; b.innerHTML = ic('lateral'); b.addEventListener('click', function (e) { e.stopPropagation(); var on = D.body.classList.toggle(LADOS[x[0]][0]); try { localStorage.setItem('nv_lat_' + x[0], on ? '1' : '0'); } catch (z) {} rotulo(x[0]); setTimeout(function () { window.dispatchEvent(new Event('resize')); }, 260); }); p.appendChild(b); }
      rotulo(x[0]);
    });
  }
  Object.keys(LADOS).forEach(function (k) { if (lerLado(k) === '1') D.body.classList.add(LADOS[k][0]); });
  function topo() {
    var t = D.querySelector('.topbar'); laterais(); if (!t) return; var vt = $('mm-volta'); D.body.classList.toggle('nv-vendo', !!(vt && getComputedStyle(vt).display !== 'none'));
    if (vt && $('mi-ed-btn') && window.MI_EDIT) { var ed = $('nv-ed'), le = D.body.classList.contains('mi-edit'); if (!ed) { ed = D.createElement('button'); ed.id = 'nv-ed'; ed.type = 'button'; ed.addEventListener('click', function () { MI_EDIT.ligar(!D.body.classList.contains('mi-edit')); topo(); }); vt.insertBefore(ed, vt.querySelector('.mm-troca')); } if (ed.dataset.on !== String(le)) { ed.dataset.on = le; ed.innerHTML = ic(le ? 'ok' : 'lapis') + (le ? 'Concluir' : 'Editar'); } }
    var b = $('bs-btn'); if (b && !b.dataset.nvok) { b.dataset.nvok = 1; b.innerHTML = ic('lupa'); b.title = 'Buscar'; b.setAttribute('aria-label', 'Buscar aula, jogo ou livro'); b.removeAttribute('data-notr'); }
    var mp = $('mi-meuperfil'); if (mp && !$('nv-cfg')) { var cf = D.createElement('button'); cf.id = 'nv-cfg'; cf.type = 'button'; cf.title = 'Configurações'; cf.setAttribute('aria-label', 'Configurações'); cf.innerHTML = ic(icDe('config') || 'ferramenta'); mp.appendChild(cf); cf.insertAdjacentHTML('beforebegin', NVT.botao('nv-tam')); }
    var f = $('nv-fogo'); if (!f) { f = D.createElement('button'); f.id = 'nv-fogo'; f.type = 'button'; f.title = 'Dias seguidos'; f.setAttribute('aria-label', 'Dias seguidos'); f.dataset.nvgo = 'perfil'; t.appendChild(f); }
    var n = 0; try { n = MI_APP.sequencia().n || 0; } catch (e) {} if (f.dataset.n !== String(n)) { f.dataset.n = n; f.innerHTML = ic('fogo', 1) + n; }
    var v = $('mi-voltar'); if (v && !v.querySelector('.nvi')) v.innerHTML = ic('esq') + '<span>Voltar</span>';
    var bn = $('mi-bnav'); if (bn && !bn.dataset.nvok) {
      bn.dataset.nvok = 1; var pg = window.currentPage || 'home';
      bn.innerHTML = [['home', 'Início'], ['maratona', 'Checklist'], ['lives', 'Lives'], ['modulos', 'Módulos'], ['mais', 'Menu']].map(function (x) { return '<button type="button" data-bn="' + x[0] + '"' + (x[0] === 'lives' ? ' data-dv="1"' : '') + ' aria-label="' + x[1] + '" title="' + x[1] + '"' + (x[0] === pg ? ' class="on"' : '') + '><span class="pl"><span class="r">' + svg(MENU_IC[x[0]]) + '</span><span class="f">' + svg(MENU_IC[x[0]], 1) + '</span></span></button>'; }).join('');
    }
  }

  /* ───────── 4. módulos ───────── */
  var norm = function (s) { return String(s || '').replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim().toLowerCase(); }, FOTO = {};
  Object.keys(C.modulos).forEach(function (k) { FOTO[norm(k)] = 'nova/img/' + C.modulos[k] + '.webp'; });
  var COR = ['azul', 'ciano', 'roxo', 'verde', 'ambar', 'rosa'];
  function fotoMod(m, i) { return (MEXE().nvCapas || {})[m.id] || FOTO[norm(m.name)] || m.cover_url || 'img/capas/base-' + COR[(i || 0) % 2] + '.webp'; }
  function capaMod(m, i) { return '<span class="im" style="background-image:url(\'' + E(fotoMod(m, i)) + '\')"><span class="tt' + (/\S{13}/.test(m.name) ? ' lg' : '') + '">' + E(m.name) + '</span></span>' + (window.NVR && !NVR.quantas(m) ? '<i class="nv-sel mod">' + svg('cadeado', 1) + '</i>' : ''); }
  var doPrograma = function (l) { return (l || []).filter(function (m) { return (m.trilha || 'programa') === 'programa'; }); };
  window._modHtml = function (mods, byMod) {
    var vis = doPrograma(mods);
    return { vis: vis, html: vis.map(function (m, i) { var c = byMod[m.id] || { t: 0 }; return '<div class="module-card ready nv-cd" role="button" tabindex="0" data-m="' + E(m.id) + '" ' + (c.t ? 'onclick="openModule(\'' + E(m.id) + '\')"' : '') + '>' + capaMod(m, i) + '</div>'; }).join('') };
  };
  D.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.nv-nome,.nv-cd[role=button],.lesson-item[role=button],.ctx-chip')) { e.preventDefault(); e.target.click(); } });
  var vista = function (id) { try { return !!MI_APP.vista(id); } catch (e) { return false; } };
  function listaAulas(m) {
    var v = $('mod-view-lessons'), ls = (window._stLessons || {})[m.id] || [], i0 = doPrograma(window._stMods).indexOf(m), prog = (m.trilha || 'programa') === 'programa';
    var h = '<div class="nv-modh"><span class="im" style="background-image:url(\'' + E(fotoMod(m, Math.max(0, i0))) + '\')"></span><div><h1 class="nv-h1">' + E(m.name) + '</h1>' + (m.sub ? '<p class="nv-day">' + E(m.sub) + '</p>' : '') + '</div></div>';
    if (!ls.length) { v.innerHTML = h + '<p class="nv-day">As aulas deste módulo ainda vão entrar.</p>'; return; }
    h += '<div class="lesson-list nv-st' + (prog && window.lessonCover ? ' nv-aus' : '') + '">' + ls.map(function (l, i) {
      var op = isOpen(l), pode = !window.NVR || NVR.podeAula(m, l.id), vi = op && vista(l.id), st = !pode ? '' : relFuture(l) ? fmtRel(l) : !op ? 'Em breve' : '';
      if (prog && window.lessonCover) { var cv = lessonCover(l), au = /img\/aulas\//.test(cv || '');
        return '<div class="lesson-item nv-au' + (op && pode ? '' : ' locked') + (vi ? ' vista' : '') + '" role="button" tabindex="0" onclick="openLesson(\'' + E(l.id) + '\')"><span class="cp">' + (cv ? '<img loading="lazy" alt="" src="' + E(au ? cv.replace(/\.webp$/, '-p.webp') : cv) + '">' : capaAuto(l.title, i)) + (pode ? '' : '<i class="nvi cadn" title="Nos planos">' + svg('cadeado', 1) + '</i>') + '<span class="no">' + (vi ? svg('ok') : i + 1) + '</span>' + (st ? '<small>' + E(st) + '</small>' : '') + '</span><b class="lt">' + E(l.title) + '</b></div>';
      }
      return '<div class="lesson-item nv-li nv-gx' + (op && pode ? '' : ' locked') + (vi ? ' vista' : '') + '" role="button" tabindex="0" onclick="openLesson(\'' + E(l.id) + '\')"><span class="nv-ring" style="--p:' + (vi ? 100 : 0) + '%">' + (vi ? svg('ok') : i + 1) + '</span><span class="tx"><b class="lt">' + E(l.title) + '</b>' + (st ? '<small>' + E(st) + '</small>' : '') + '</span>' + (!pode ? '<i class="nvi cadn" title="Nos planos">' + svg('cadeado', 1) + '</i>' : op ? '<span class="nv-play">' + svg('play') + '</span>' : ic('ampulheta')) + '</div>';
    }).join('') + '</div>';
    v.innerHTML = h;
  }
  function ligarModulos() {
    var o = window.openModule;
    window.openModule = async function (id) { var r = await o.apply(this, arguments), m = window._stCurMod; if (m && m.id === id && $('mod-view-lessons').style.display === 'block') listaAulas(m); topoRolagem(); return r; };
    var l = window.openLesson;
    window.openLesson = async function () { var r = await l.apply(this, arguments); topoRolagem(); return r; };
  }
  function topoRolagem() { var c = D.querySelector('.content'); if (c) c.scrollTop = 0; }

  /* ───────── 5. início ───────── */
  var seta = function (id) { return '<span class="nv-ars"><button type="button" data-nvsl="' + id + ':-1" aria-label="Anterior">' + ic('esq') + '</button><button type="button" data-nvsl="' + id + ':1" aria-label="Próximo">' + ic('dir') + '</button></span>'; };
  /* saudação: sempre em inglês, muda a cada visita e nas datas que o Gediel quer (sem Halloween) */
  var OLA = ['Hello, #!', "What's up, #?", "How's it going, #?", 'Hey, #!', 'Good to see you, #!', 'How are you doing, #?', 'Welcome back, #!', 'Hi there, #!', 'Ready to learn, #?', 'Nice to see you, #!', "How's your day, #?"], olaDe = '';
  function festa(d) {
    var m = d.getMonth() + 1, x = d.getDate(), y = d.getFullYear();
    if (m === 12 && (x === 24 || x === 25)) return ['Merry Christmas, #!', 'Hi, #! Merry Christmas!', 'Have a blessed Christmas, #!'];
    if ((m === 12 && x === 31) || (m === 1 && x === 1)) return ['Happy New Year, #!', 'Hi, #! Happy New Year!'];
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - c % 4) % 7, k = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * k + 114;
    if (m === Math.floor(n / 31) && x === n % 31 + 1) return ['Happy Easter, #!', 'Hi, #! Happy Easter!'];
    if (m === 11 && d.getDay() === 4 && x > 21 && x < 29) return ['Happy Thanksgiving, #!', 'Hi, #! Happy Thanksgiving!'];
    return null;
  }
  function W0() { try { return !!(window.NVR && NVR.gratis && NVR.gratis()); } catch (e) { return false; } }   // no grátis, tudo em português
  var olaPt = null;
  function saudar(nm) {
    var pt = W0(); if (olaPt !== pt) { olaPt = pt; olaDe = ''; }   // o plano chega depois da primeira pintura
    if (!olaDe) { var L = (pt ? ['Oi, #!', 'Que bom te ver, #!', 'Boas-vindas, #!', 'Bora treinar, #?'] : festa(new Date()) || OLA), u = ''; try { u = localStorage.getItem('nv_ola') || ''; } catch (e) {} var R = L.filter(function (x) { return x !== u; }); olaDe = R[Math.floor(Math.random() * R.length)]; try { localStorage.setItem('nv_ola', olaDe); } catch (e) {} }
    if (!nm) return E(olaDe.replace(', #', ''));
    var q = olaDe.split('#'); return E(q[0]) + '<span role="button" tabindex="0" class="nv-nome" data-nvap="abrir" title="Trocar apelido">' + E(nm) + '</span>' + E(q[1]);
  }
  /* apelido: a pessoa diz como gosta de ser chamada. Fica no cadastro dela (user_metadata), sem mexer no banco */
  var AP = { lido: false, nome: '', abrir: false };
  function lerApelido() {
    if (AP.lido || !window._sb) return; AP.lido = true;
    _sb.auth.getSession().then(function (r) { var u = r.data && r.data.session && r.data.session.user; if (!u) { AP.lido = false; return; } var a = (u.user_metadata || {}).apelido; AP.nome = a && a !== '-' ? String(a) : ''; AP.abrir = !a; var h = $('pane-home'), w = h && h.querySelector('.nv-home'); if (w && window.MI_APP) MI_APP.renderHome(); }, function () { AP.lido = false; });
  }
  function caixaApelido() { return AP.abrir ? '<form class="nv-ap nv-gx" data-nvapf><label for="nv-apin">Como você gosta de ser chamado?</label><div><input id="nv-apin" type="text" maxlength="18" autocomplete="nickname" placeholder="Seu apelido" value="' + E(AP.nome) + '"><button type="submit" class="nv-btn">Salvar</button><button type="button" class="nv-apx" data-nvap="fechar" aria-label="Agora não">' + ic('x') + '</button></div></form>' : ''; }
  function gravarApelido(v) { AP.abrir = false; if (v !== '-') AP.nome = v; if (window._sb) _sb.auth.updateUser({ data: { apelido: v } }).catch(function () {}); if (window.MI_APP) MI_APP.renderHome(); }
  D.addEventListener('submit', function (e) { if (!e.target.matches('[data-nvapf]')) return; e.preventDefault(); var v = $('nv-apin').value.replace(/[^\p{L}\p{M}\p{N}\s.'-]/gu, '').replace(/\s+/g, ' ').trim(); gravarApelido(v || AP.nome || '-'); });
  D.addEventListener('click', function (e) { var b = e.target.closest('[data-nvap]'); if (!b) return; if (b.dataset.nvap === 'fechar') return gravarApelido(AP.nome || '-'); AP.abrir = !AP.abrir; MI_APP.renderHome(); if (AP.abrir) setTimeout(function () { var i = $('nv-apin'); if (i) { i.focus(); i.select(); } }, 60); });
  /* cards das aulas no Início: módulo já visto fica mais escuro com um check cinza; a fila abre no próximo */
  var AULAS = null, aulasPede = false;
  function lerAulas() {
    if (AULAS || aulasPede || !window._sb) return; aulasPede = true;
    _sb.from('mi_lessons').select('id,module_id,ord,created_at,title,description,published,release_at,youtube_url').order('ord').order('created_at').then(function (r) {
      aulasPede = false; if (r.error || !r.data || !r.data.length) return; AULAS = {}; r.data.forEach(function (l) { (AULAS[l.module_id] = AULAS[l.module_id] || []).push(l); });
      var h = $('pane-home'); if (h && h.querySelector('.nv-home') && window.MI_APP) MI_APP.renderHome();
    }, function () { aulasPede = false; });
  }
  function andamento() {
    lerAulas(); var L = AULAS || {}, prox = '', algum = false, feitos = {};
    doPrograma(window._stMods).forEach(function (m) {
      var ab = (L[m.id] || []).filter(function (l) { return isOpen(l) && (!window.NVR || NVR.temPrograma() || L[m.id].indexOf(l) < NVR.quantas(m)); }), v = ab.filter(function (l) { return vista(l.id); }).length;
      if (v) algum = true; if (ab.length && v === ab.length) feitos[m.id] = 1; else if (ab.length && !prox) prox = m.id;
    });
    return { feitos: feitos, prox: prox, algum: algum };
  }
  function modulosLinha() {
    var A = andamento();
    return doPrograma(window._stMods).map(function (m, i) { var f = A.feitos[m.id], x = m.id === A.prox; return '<button type="button" class="nv-cd' + (f ? ' feito' : '') + '" data-nvm="' + E(m.id) + '"' + (x ? ' data-prox="1"' : '') + '>' + capaMod(m, i) + (f ? '<i class="nv-ok" title="Já assistido">' + svg('ok') + '</i>' : '') + (x ? '<span class="nv-aq">' + (A.algum ? 'Continue daqui' : 'Comece aqui') + '</span>' : '') + '</button>'; }).join('');
  }
  var filaX = null;
  function abrirFila() {
    var r = $('nv-r1'); if (!r) return; var c = r.querySelector('[data-prox]'); if (c && c.previousElementSibling && c.previousElementSibling.classList.contains('feito')) c = c.previousElementSibling;   // o último já visto aparece ao lado do próximo
    r.style.scrollBehavior = 'auto'; r.scrollLeft = filaX != null ? filaX : c ? Math.max(0, c.offsetLeft - r.offsetLeft - parseFloat(getComputedStyle(r).paddingLeft)) : 0; r.style.scrollBehavior = '';
    ['pointerdown', 'wheel', 'touchstart'].forEach(function (ev) { r.addEventListener(ev, function () { r.dataset.mexeu = 1; }, { passive: true }); });
    r.addEventListener('scroll', function () { if (r.dataset.mexeu) filaX = r.scrollLeft; }, { passive: true });
  }
  function inicio() {
    var p = $('pane-home'), g = p && p.querySelector('.hm-greet'); if (!g || p.querySelector('.nv-home')) return;
    var nm = (g.textContent.split(',')[1] || '').replace(/[^\p{L}\p{M}\s'-]/gu, '').trim(), ck = p.querySelector('.hm-check .pg'), ck1 = ck ? ck.textContent.trim() : '', bar = p.querySelector('.hm-check .bar i'), pct = bar ? bar.style.width : '0%', tr = window.NVR && NVR.trancado('maratona');
    var falta = !/^\d+\/\d+$/.test(ck1), w = D.createElement('div'); w.className = 'nv-home';
    w.innerHTML = '<h1 class="nv-h1 nv-ola" data-notr="1" lang="en">' + saudar(AP.nome || nm) + '</h1>' + caixaApelido()
      + '<section aria-label="Suas aulas"><div class="nv-row" id="nv-r1">' + modulosLinha() + '</div></section>'
      + '<section class="nv-seg"><div class="nv-hd"><h2 id="nv-cont">Continue de onde parou</h2></div><div class="nv-cont"><div class="nv-slot"></div><div class="nv-st">'
      + '<button type="button" class="nv-li nv-gx" data-nvgo="maratona"><span class="nv-ring" style="--p:' + (tr || falta ? 0 : pct) + '">' + (tr || falta ? svg('check') : E(ck1)) + '</span><span class="tx"><b>Checklist de hoje</b></span><span class="nv-play">' + svg(tr || falta ? 'cadeado' : 'play', 1) + '</span></button>'
      + '<button type="button" class="nv-li nv-gx" data-nvgo="fala">' + ic('falar') + '<span class="tx"><b>Treinar falando</b></span><span class="nv-play">' + svg('microfone', 1) + '</span></button></div></div></section>';
    var au = $('hm-aula'), mes = p.querySelector('.hm-mes'), ins = p.querySelector('.hm-install');
    [].forEach.call(p.children, function (e) { if (/hm-greet|hm-sub|hm-row|sec-hd|mi-lg-marca/.test(e.className)) e.classList.add('nv-velho'); });
    p.insertBefore(w, p.firstChild); abrirFila(); lerApelido();
    if (au) { w.querySelector('.nv-slot').appendChild(au); kick(au); livI = -1; aulaLivre(); }
    if (ins) w.insertBefore(ins, w.querySelector('section')); if (mes) w.appendChild(mes);
  }
  /* quem não tem o Programa: o card de aula do Início mostra só as aulas abertas (as 4 de Sons & Pronúncia), nunca uma trancada */
  var LIV = null, livI = -1, livPede = false;
  async function lerLivres() {
    if (LIV || livPede) return; var m = doPrograma(window._stMods).filter(function (x) { return NVR.quantas(x); })[0]; if (!m) return; livPede = true;
    try { var r = await _sb.from('mi_lessons').select('*').eq('module_id', m.id).order('ord').order('created_at').limit(NVR.quantas(m)); if (!r.error && r.data && r.data.length) LIV = r.data.map(function (l, i) { return { m: m, l: l, n: i + 1 }; }); } catch (e) {}
    livPede = false; aulaLivre();
  }
  function aulaLivre() {
    var b = $('hm-aula'), S = (window.EBG_ACESSO || {}).estado || {}; if (!b || !window.NVR || !S.pronto || NVR.temPrograma()) return;
    if (!LIV) { if (!b.classList.contains('nv-esp')) b.classList.add('nv-esp'); lerLivres(); return; }
    b.classList.remove('nv-esp'); if (!b.querySelector('[data-hm]') && b.querySelector('[data-nvau]')) return;
    var visto = LIV.filter(function (x) { return vista(x.l.id); }).length;
    if (livI < 0) { livI = 0; for (var i = 0; i < LIV.length; i++) if (!vista(LIV[i].l.id)) { livI = i; break; } }
    var x = LIV[livI], cov = window.lessonCover ? lessonCover(x.l) : '', v = vista(x.l.id);
    b.innerHTML = '<div class="cv" data-nvau="abrir">' + (cov ? '<img src="' + E(cov) + '" alt="">' : '') + '<span class="kick">' + (v ? 'JÁ ASSISTIDA' : visto ? 'PRÓXIMA AULA' : 'COMECE POR AQUI') + '</span><span class="play">' + ic('play') + '</span></div>'
      + '<div class="bd"><div class="md">' + E(x.m.name) + ' · AULA ' + x.n + ' DE ' + LIV.length + '</div><div class="tt">' + E(x.l.title) + '</div><div class="hm-nav"><button data-nvau="ant" ' + (livI ? '' : 'disabled') + ' aria-label="Aula anterior">◀</button><button class="main" data-nvau="abrir">▶ Assistir</button><button data-nvau="prox" ' + (livI < LIV.length - 1 ? '' : 'disabled') + ' aria-label="Próxima aula">▶</button></div></div>';
    kick(b);
  }
  D.addEventListener('click', function (e) { var a = e.target.closest('[data-nvau]'); if (!a || !LIV) return; var q = a.dataset.nvau; if (q === 'abrir') return MI_APP.abrirAula(LIV[livI].m.id, LIV[livI].l.id); livI = Math.max(0, Math.min(LIV.length - 1, livI + (q === 'prox' ? 1 : -1))); $('hm-aula').innerHTML = ''; aulaLivre(); });
  function kick(au) { var k = au.querySelector('.kick'), t = $('nv-cont'); if (!k || !t) return; var s = k.dataset.pt || k.textContent; t.textContent = { 'COMECE POR AQUI': 'Comece por aqui', 'JÁ ASSISTIDA': 'Assistir de novo', 'PRÓXIMA AULA': 'Próxima aula', 'START HERE': 'Start here', 'WATCHED': 'Watch again', 'NEXT LESSON': 'Next lesson', 'KEEP GOING': 'Keep going' }[s.trim()] || 'Continue de onde parou'; }
  D.addEventListener('click', function (e) {
    var s = e.target.closest('[data-nvsl]'); if (s) { var a = s.dataset.nvsl.split(':'), r = $(a[0]); if (r) r.dataset.mexeu = 1; if (r) r.scrollBy({ left: +a[1] * r.clientWidth * .8, behavior: 'smooth' }); return; }
    var m = e.target.closest('[data-nvm]'); if (m) { MI_APP.abrirAula(m.dataset.nvm); return; }
  });

  /* ───────── 6. barra da direita (só no Início) ───────── */
  var TURMA = null, turmaEm = 0;
  /* só quem faz mentoria em grupo tem turma: a do Programa não existe */
  async function lerTurma() {
    if (Date.now() - turmaEm < 60000 || !window._sb) return; turmaEm = Date.now();
    try { var u = (await _sb.auth.getSession()).data.session, r = u && await _sb.from('mi_mentorias').select('nome,emails,dias,hora,live_id').eq('ativo', true).eq('tipo', 'turma'); if (!r || r.error) return; TURMA = (r.data || []).filter(function (x) { return !x.live_id && (x.emails || []).some(function (m) { return String(m).toLowerCase() === u.user.email.toLowerCase(); }); }); trilho(true); } catch (e) {}
  }
  function fotoLive(l) { return l.id === 'devocional' || /devocional/i.test(l.title) ? 'devocional' : ({ a1a2: 'm-conversa', b1b2: 'm-conversa-b1', series: 'm-series' })[l.id] || 'live'; }
  function trilho(forca) {
    var r = D.querySelector('.right-rail'); if (!r || (!forca && r.querySelector('.nv-rail'))) return; var a = r.querySelector('.nv-rail'); if (a) a.remove();
    var w = D.createElement('div'), dv = D.body.classList.contains('nv-dv'), h = '', lv = null; w.className = 'nv-rail'; try { lv = MI_APP.proxLives()[0]; } catch (e) {}
    if (TURMA && TURMA.length && !dv) h += '<div class="nv-hd"><h2>Sua turma</h2></div>' + TURMA.map(function (x, i) { return '<button type="button" class="nv-act" data-nvgo="mentoria"><span class="ini c' + i % 4 + '">' + ic('grupo') + '</span><span class="tx"><b>' + E(x.nome) + '</b><small>' + E((x.dias || []).map(function (d) { return ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][d]; }).join(' e ') + (x.hora ? ' às ' + x.hora : '')) + '</small></span></button>'; }).join('');
    if (lv) h += '<div class="nv-live"><span class="im" style="background-image:url(nova/img/' + fotoLive(lv.lv) + '.webp)"></span><div class="bx"><b>' + E(lv.lv.title) + '</b><small>' + (lv.aoVivo ? 'Ao vivo agora' : E(lv.st.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })) + ', ' + lv.st.getHours() + 'h' + (lv.st.getMinutes() ? ('0' + lv.st.getMinutes()).slice(-2) : '')) + '</small><button type="button" class="nv-btn br" data-nvgo="lives">' + (lv.aoVivo ? 'Entrar' : 'Ver lives') + '</button></div></div>';
    w.innerHTML = h; r.insertBefore(w, r.firstChild);
  }

  /* ───────── 7. detalhes de cada tela ───────── */
  function telas(n) {
    var bl = [].slice.call((n.querySelectorAll ? n : D).querySelectorAll('.ctx-chip:not([data-nvf])')); if (n.matches && n.matches('.ctx-chip:not([data-nvf])')) bl.push(n);   // a própria bolinha pode ser o que acabou de entrar
    bl.forEach(function (c) { var f = C.lugares[c.dataset.k], s = c.querySelector('.ce'); if (!f || !s) return; c.dataset.nvf = 1; c.tabIndex = 0; s.innerHTML = ''; s.style.backgroundImage = 'url(nova/img/' + f + '.webp)'; });
  }
  /* o nome de verdade da tela é o título grande; frase de enfeite sai */
  var TIT = { planos: ['.pl-top h1', 'Planos'], indicar: ['.in-hero h1', 'Indique e ganhe'], culture: ['.th-cult h1', 'Culture English'], feed: ['.fd h2', 'Comunidade'], viagens: [':scope>[style*="font-size:21px"]', 'Viagens'], plano: ['.pl h2', 'Meu plano'], devocionais: [':scope>[style*="font-size:21px"]', 'Devocionais'] };
  /* primeiro acesso do grátis: 4 aulas de Sons & Pronúncia abertas */
  function tutorial() {
    var t = $('mi-tut'); if (!t || !t.isConnected || !window.NVR || !NVR.gratis()) return;
    [].forEach.call(t.querySelectorAll('li:not([data-nvl]),span:not([data-nvl]),div:not([data-nvl])'), function (e) { if (e.children.length > 2) return; if (/^\s*Aulas, módulos e Checklist de hoje/.test(e.textContent)) { e.dataset.nvl = 1; [].forEach.call(e.childNodes, function (n) { if (n.nodeType === 3) n.nodeValue = n.nodeValue.replace('Aulas, módulos e Checklist de hoje', 'Todas as aulas e o Checklist de hoje'); }); } if (/^\s*Jogos liberados pra praticar/.test(e.textContent) && !e.children[2]) { e.dataset.nvl = 1; var b = e.querySelector('b'); if (b && b.nextSibling) { b.textContent = '4 aulas'; b.nextSibling.nodeValue = ' de Sons & Pronúncia e jogos pra praticar'; } } });
  }
  function titulos() {
    var k = window.currentPage, p = $('pane-' + k), t = TIT[k]; if (!p) return;
    if (t) { var h = p.querySelector(t[0]); if (h && h.dataset.nvt !== '1') { h.dataset.nvt = '1'; h.textContent = t[1]; } }
    if (k === 'eom' && !p.querySelector('.nv-tit')) p.insertAdjacentHTML('afterbegin', '<div class="nv-eomt"><h1 class="nv-tit">English on Mission</h1></div>');
    if (k === 'eom') { var et = p.querySelector('.nv-eomt'), fb = $('eom-fab'); if (et && fb && fb.parentNode !== et) et.appendChild(fb); }
    if (k === 'perfil' && window.NVR && NVR.gratis()) [].forEach.call(p.querySelectorAll('h3'), function (h) { if (/^Achievements/.test(h.textContent)) h.textContent = h.textContent.replace('Achievements', 'Conquistas'); });
    [].forEach.call(p.querySelectorAll(':scope>[style*="font-size:21px"]:not([data-nvs]),:scope>div>[style*="font-size:21px"]:not([data-nvs]),.pl>div>h2:not([data-nvs]),.mr-h:not([data-nvs])'), function (h) { h.dataset.nvs = 1; var n = h.nextElementSibling; if (n && k !== 'modulos' && (/^(DIV|P)$/.test(n.tagName)) && !n.children.length && n.textContent.length > 12 && !n.id && !n.onclick) n.classList.add('nv-sub'); });
    if (k === 'maratona') anel(p);
  }
  D.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[onclick*="chkMarTask"]')) setTimeout(function () { var p = $('pane-maratona'); if (p) anel(p); }, 30); });
  function anel(p) { var l = p.querySelectorAll('#mar-tasks-list .mar-task'), a = $('nv-ck'), f = [].filter.call(l, function (t) { var c = t.querySelector('[onclick*="chkMarTask"]'); return c ? c.classList.contains('chk') : t.classList.contains('done'); }).length, x = f + '/' + l.length; if (!l.length) { if (a) a.remove(); return; } if (!a) { a = D.createElement('span'); a.id = 'nv-ck'; a.className = 'nv-ring'; p.appendChild(a); } if (a.dataset.x !== x) { a.dataset.x = x; a.textContent = x; a.style.setProperty('--p', f / l.length * 100 + '%'); } }
  /* jogos: a página é a mesma (jogos.html), aqui só recebe a cor e os ícones novos */
  /* voz gravada também dentro dos jogos e dos testes (são páginas à parte) */
  function vozNo(d) { if (!d || !d.head || d.getElementById('nvz')) return; (window.NV_VOZ || []).forEach(function (f, i) { var s = d.createElement('script'); if (!i) s.id = 'nvz'; s.async = false; s.src = f; d.head.appendChild(s); }); }
  function vozTeste() { var f = D.querySelector('#mi-teste.on iframe'), d; try { d = f && f.contentDocument; } catch (e) { return; } if (d && d.URL !== 'about:blank' && d.readyState !== 'loading') vozNo(d); }
  /* no menu dos jogos a tela rola inteira, sem cortar as caixas no meio; dentro de um jogo volta a caber na janela */
  var jgMenu = null;
  function alturaJogos(f, d, menu) {
    var w = f.parentNode, ap = d.getElementById('app'); if (!w || !ap) return;
    if (ap.dataset.nvAlt !== '1' && f.contentWindow.ResizeObserver) { ap.dataset.nvAlt = '1'; new f.contentWindow.ResizeObserver(function () { if (d.documentElement.classList.contains('nvm')) alturaJogos(f, d, true); }).observe(ap); }
    var c = w.closest('.content'), muda = jgMenu !== null && jgMenu !== menu && window.currentPage === 'jogos'; if (muda && !menu && c) jgY = c.scrollTop;
    if (menu) { var h = Math.ceil(ap.getBoundingClientRect().height); if (h > 200 && Math.abs(h - (parseFloat(w.style.height) || 0)) > 2) w.style.height = h + 'px'; } else if (w.style.height) w.style.height = '';
    w.classList.toggle('menu', menu); if (muda && c) { var y = menu ? jgY : 0; c.scrollTop = y; if (y) setTimeout(function () { if (jgMenu) c.scrollTop = y; }, 120); } jgMenu = menu;
  }
  var jgY = 0;
  /* fora da tela dos jogos nenhum jogo fica aberto: senão a tela cheia dele cobre a barra de baixo (era o que o gesto de voltar do iPhone fazia no Início) */
  function fechaJogo(f, d) {
    f.parentNode.classList.remove('nv-palco'); D.documentElement.classList.remove('nv-jogando');
    if ((d.querySelector('.kq') || d.documentElement.classList.contains('kpalco')) && f.contentWindow.EBG_FECHA) f.contentWindow.EBG_FECHA();
  }
  /* os jogos são uma página à parte e pesada: começam a carregar quando o Menu abre, antes do toque em Jogos */
  function preJogos() { var f = $('games-frame'); if (!f || f.src || navigator.onLine === false) return; f.loading = 'eager'; f.src = f.getAttribute('data-src'); }
  function jogos() {
    var f = $('games-frame'), d; try { d = f && f.contentDocument; } catch (e) { return; } if (!d || !d.head || !d.body || d.URL === 'about:blank') return;
    if (window.currentPage !== 'jogos') return fechaJogo(f, d);
    var esc = getComputedStyle(D.documentElement).getPropertyValue('--rcx').trim() === '1'; d.documentElement.classList.toggle('esc', esc);
    vozNo(d);
    if (!d.getElementById('nvj')) { d.documentElement.classList.add('nvj'); var ap = d.getElementById('app'); if (ap && f.contentWindow.MutationObserver) new f.contentWindow.MutationObserver(function () { jogos(); }).observe(ap, { childList: true }); var kj = d.documentElement.classList.contains('kj'), l = d.createElement('link'); l.id = 'nvj'; if (kj) l.media = 'not all'; l.rel = 'stylesheet'; l.href = 'nova/jogos-estilo.css?v=' + (window.NVV || 1); d.head.appendChild(l); var g = d.createElement('link'); g.rel = 'stylesheet'; g.href = 'https://fonts.googleapis.com/css2?family=Albert+Sans:wght@300..700&display=swap'; d.head.appendChild(g); [].forEach.call(d.querySelectorAll('style'), function (s) { s.textContent = NVT.tok(s.textContent); }); d.documentElement.setAttribute('data-tam', D.documentElement.getAttribute('data-tam')); }
    [].forEach.call(d.querySelectorAll('.cv:not([data-nvc])'), function (c) { c.dataset.nvc = 1; var m = (c.getAttribute('onclick') || '').match(/'[gs]\/(\w+)'/), i = c.querySelector('.ce'); if (!i) { i = d.createElement('div'); i.className = 'ce'; c.insertBefore(i, c.firstChild); } var k = m && (JG[m[1]] || ARQ['jogo-' + m[1]]); if (m && JGIMG.indexOf(' ' + m[1] + ' ') >= 0) { i.className = 'ce nv3'; i.innerHTML = '<img src="nova/img/jogos/' + m[1] + '.webp?v=1" alt="" width="112" height="112" draggable="false">'; } else i.innerHTML = svg(k || 'jogos'); c.classList.remove('art'); if (c.title) { c.setAttribute('aria-description', c.title); c.removeAttribute('title'); } });
    [].forEach.call(d.querySelectorAll('.ttl:not([data-nvc])'), function (t) { t.dataset.nvc = 1; t.style.display = 'none'; });
    f.parentNode.classList.toggle('nv-pr', !!d.querySelector('.covers,.kq') || d.documentElement.classList.contains('kpalco'));   // pronto: sai o aviso de carregando
    var palco = !!d.querySelector('.kq') || d.documentElement.classList.contains('kpalco'); if (f.parentNode.classList.contains('nv-palco') !== palco) { f.parentNode.classList.toggle('nv-palco', palco); D.documentElement.classList.toggle('nv-jogando', palco); }   // jogo no visual novo ocupa a tela toda
    var menuJ = d.querySelector('.covers'); d.documentElement.classList.toggle('nvm', !!menuJ); alturaJogos(f, d, !!menuJ);
    if (menuJ) {
      [].forEach.call(d.querySelectorAll('img.ic3d:not([data-nvc])'), function (m) { m.dataset.nvc = 1; var s = m.getAttribute('src') || ''; m.outerHTML = '<i class="nvi" aria-hidden="true">' + svg(/fogo/.test(s) ? 'fogo' : /jogos/.test(s) ? 'jogos' : 'conversa') + '</i>'; });
      [].forEach.call(d.querySelectorAll('.lvseg button>span:not([data-nvc])'), function (e, i) { e.dataset.nvc = 1; e.innerHTML = '<i class="nvi" aria-hidden="true">' + svg(['planta', 'folha', 'natureza'][i % 3]) + '</i>'; });
      [].forEach.call(d.querySelectorAll('.lvbar>.chip:not([data-nvc])'), function (e) { e.dataset.nvc = 1; e.textContent = e.textContent.replace(/^[^\p{L}]+/u, ''); });
      [].forEach.call(d.querySelectorAll('#mut,.lvbar .mono,.fsync,.lvbar .mut,.fsync button'), function (e) { pintar(e); });
    }
  }
  /* ícones 3D dos jogos (25/12): desenhos próprios em nova/img/jogos; a imagem é o botão. Jogo novo sem imagem cai no ícone de linha */
  var JGIMG = ' border build couple cw deep dice dict draw drop duel faith fc five gq hang heads hotel ice job mem pitch pro quiz remote scr show snake speak stop story student sudo taboo verse visa who ws wyr ';
  var JG = { fl: 'letras', math: 'numeros', fc: 'cartas', snake: 'cobra', gq: 'escada', quiz: 'relampago', scr: 'embaralhar', build: 'quebra', five: 'cinco', dict: 'orelha', ice: 'gelo', deep: 'ondas', stop: 'cronometro' };
  /* a pergunta "Onde você está agora?" abre com as fotos novas (nova/aluno.js); no grátis ou se a pessoa respondeu há pouco, cai direto no Início */
  function entrada() {
    var e = $('mi-entry'); if (e && !e.classList.contains('on') && window.NVONDE && NVONDE.pronto()) go('maratona');   // escolheu onde está e quanto tempo tem: cai direto no Checklist
    if (!e || !e.classList.contains('on')) return;
    var pula = function (x) { if (e.classList.contains('nv-pula') !== x) e.classList.toggle('nv-pula', x); };   // só mexe se mudar: senão o observador entra em laço
    var p1 = e.querySelector('.mi-steps span'); if (p1 && /diga onde você está/.test(p1.textContent)) p1.innerHTML = '<strong>Ao abrir o app</strong>, arraste e escolha onde você está. O checklist já vem pronto pro seu momento.';
    if (window.NVONDE && NVONDE.assumir(e)) return pula(false);
    var s = e.querySelector('[data-ent="ctx"][data-k=""]'); if (s) { pula(true); if (!e.dataset.indo && !s.dataset.nvok) { s.dataset.nvok = 1; s.click(); } return; }
    var t = e.querySelector('.mi-tmg [data-tm].on') || e.querySelector('.mi-tmg [data-tm="10"]');
    if (t) { pula(true); if (!t.dataset.nvok) { t.dataset.nvok = 1; t.click(); } return; }
    pula(false);
  }

  /* ───────── 8. liga tudo ───────── */
  var velho = [];
  [].forEach.call(D.querySelectorAll('style'), estilo);
  ligarModulos(); if (window.NVR) NVR.ligar();
  (function () {
    var g = window.goTo;
    window.goTo = function (p, el) {
      if (p === 'mais') mais();
      if (p === 'modulos' && window.currentPage === 'modulos' && window.modShow && !window.__voltando) { modShow('grid'); topoRolagem(); }
      var r = g.apply(this, arguments); pagina(); if (window.currentPage === 'mais') setTimeout(preJogos, 350); jogos(); setTimeout(topoRolagem, 160); return r;
    };
    // voltar de um mini curso leva pro universo de onde a pessoa veio
    D.addEventListener('click', function (e) { if (!e.target.closest('#mi-voltar')) return; var b = window._miniBack; if (b && window.currentPage === 'modulos' && $('mod-view-lessons').style.display === 'block') { e.stopPropagation(); e.preventDefault(); goTo(b.uni, b.pill); } }, true);
  })();
  function pagina() { var p = window.currentPage || 'home'; if (D.body.dataset.pg !== p) D.body.dataset.pg = p; }
  var g0 = $('modules-grid'); if (g0) { g0.innerHTML = ''; delete g0.dataset.sig; if (window._stMods) loadStudentModules(true); }

  pintar(D.body); menu(); topo(); telas(D); pagina(); inicio(); trilho();
  new MutationObserver(function (ms) {
    var casa = false, rail = false, lado = false;
    ms.forEach(function (m) {
      if (m.type === 'attributes') { if (m.target.id === 'mi-entry') entrada(); return; }
      [].forEach.call(m.addedNodes, function (n) { if (!n.isConnected) return; if (n.nodeType === 1 && n.tagName === 'STYLE') return estilo(n); pintar(n); if (n.nodeType === 1) telas(n); });
      var t = m.target; if (t.nodeType !== 1) return;
      if (t.id === 'pane-home') casa = true; else if (t.classList.contains('right-rail')) rail = true; else if (t.closest('.sidebar')) lado = true; else if (t.id === 'hm-aula') { kick(t); aulaLivre(); } else if (t.id === 'mi-entry') entrada(); else if (t.closest('.topbar')) lado = true;
    });
    if (casa) { inicio(); aulaLivre(); } titulos(); if (rail) trilho(); if (lado) { menu(); topo(); }
  }).observe(D.documentElement, { childList: true, subtree: true });
  var en = $('mi-entry'); if (en) { new MutationObserver(entrada).observe(en, { attributes: true, attributeFilter: ['class'], childList: true, subtree: true }); entrada(); }
  var ult = '', pedi = 0;
  setInterval(function () {
    var S = (window.EBG_ACESSO || {}).estado || {}, sig = [S.pronto, S.programa, S.admin, window._isAdmin, (window._stMods || []).length, D.body.classList.contains('nv-dv')].join();
    pagina(); titulos(); tutorial(); vozTeste(); if (window.currentPage === 'jogos') jogos(); if (sig !== ult) { ult = sig; menu(); var h = $('pane-home'), w = h && h.querySelector('.nv-home'); if (w && window.MI_APP) MI_APP.renderHome(); trilho(true); if (window.currentPage === 'mais') mais(); }
    if (S.pronto && !(window._stMods || []).length && Date.now() - pedi > 4000) { pedi = Date.now(); loadStudentModules(true); }
    topo(); if (S.pronto && window.currentPage === 'home') { lerTurma(); aulaLivre(); }
  }, 700);
  window.NV = { ic: ic, icDe: icDe, chave: chave, mais: mais, fotoMod: fotoMod, svg: svg, pintar: pintar, inicio: inicio, menu: menu, go: go, apelido: function (v) { AP.nome = v === '-' ? '' : v; AP.abrir = false; } };
})();
