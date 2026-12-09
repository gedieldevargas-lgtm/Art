/* IDIOMA DA PLATAFORMA — botão 🇧🇷 | 🇺🇸 no topo. Começa em português; ao terminar o tutorial (que mostra o botão)
   a plataforma passa pro inglês sozinha, e a pessoa troca quando quiser. A escolha fica salva no aparelho.
   Como funciona: troca os textos que estão no DICIONÁRIO (menus, telas, botões, tutorial). Texto que não está
   no dicionário fica como está (aulas, descrições e comentários não são traduzidos). Pra traduzir mais: é só
   acrescentar linhas em DIC (português : inglês). */
(function () {
  var DIC = {
    // menus e telas
    'Início': 'Home', 'Checklist de hoje': "Today's checklist", 'Lives': 'Lives', 'Módulos': 'Modules', 'Jogos': 'Games', 'Materiais': 'Materials',
    'Bússola CEFR': 'CEFR Compass', 'Prisma de Talentos': 'Talent Prism', 'Configurações': 'Settings', 'Comunidade': 'Community', 'Painel Admin': 'Admin Panel',
    'Agendar': 'Book a class', 'Prompts': 'Prompts', 'Devocionais': 'Devotionals', 'Viagens': 'Travel', 'Menu': 'Menu', 'Novo': 'New', 'Perfil': 'Profile',
    'Mentorias': 'Mentoring', 'Mural': 'Wall', 'Maratona': 'Marathon', 'Ranking': 'Ranking', 'Tema': 'Theme', 'Sair': 'Log out',
    'Início · Sua aula': 'Home · Your lesson', 'Sua aula': 'Your lesson', 'Aulas': 'Lessons', 'Ver aula': 'Watch lesson', 'Marcar aula': 'Book a class',
    // aulas
    'Marcar como assistida': 'Mark as watched', '✓ Aula assistida': '✓ Lesson watched', 'JÁ ASSISTIDA': 'WATCHED', 'PRÓXIMA AULA': 'NEXT LESSON',
    'CONTINUE DE ONDE PAROU': 'KEEP GOING', 'COMECE POR AQUI': 'START HERE', '▶ Disponível': '▶ Available', 'Assistir a aula da vez': "Watch today's lesson",
    'Comentar': 'Comment', 'Comentários': 'Comments', 'Descrição': 'Description', 'Quiz': 'Quiz', 'Fim do módulo': 'End of module', 'Em gravação': 'Being recorded',
    'Próxima aula': 'Next lesson', 'Aula anterior': 'Previous lesson', 'Voltar': 'Back', 'Fechar': 'Close', 'Salvar': 'Save', 'Cancelar': 'Cancel', 'Enviar': 'Send',
    'Agora não': 'Not now', 'Publicar': 'Post', 'Apagar': 'Delete', 'Ver mais': 'See more', 'Atualizar': 'Refresh', 'Continuar': 'Continue', 'Próximo': 'Next', 'Pular': 'Skip', 'Entendi': 'Got it',
    'Deixa sua dúvida ou comentário sobre a aula...': 'Leave your question or comment about the lesson...',
    // comunidade e pontos
    'O que você quer compartilhar hoje?': 'What do you want to share today?', 'Escrever post': 'Write a post', '📷 Foto': '📷 Photo', '🎬 Vídeo': '🎬 Video',
    '💬 Comunidade': '💬 Community', 'Como foi essa aula? ⭐': 'How was this lesson? ⭐', 'Conta pra gente o que achou (opcional)': 'Tell us what you thought (optional)',
    '📸 Mostra que você fez!': '📸 Show you did it!', '📷 Enviar foto': '📷 Send photo', '🚀 Postar na Comunidade': '🚀 Post to the Community',
    '🔥 Ofensiva': '🔥 Streak', '⭐ Avaliação': '⭐ Review', '💬 Comentário': '💬 Comment', '🙋 Esperando': '🙋 Waiting', '🛒 Novo material': '🛒 New material', '📸 Prova do dia': "📸 Today's proof", '🏆 Conquista': '🏆 Achievement',
    'Ainda não tem posts. Seja o primeiro! 🙌': 'No posts yet. Be the first! 🙌', 'Carregando…': 'Loading…',
    // home
    'AO VIVO': 'LIVE', 'Ao vivo': 'Live', 'Tela inicial': 'Home screen', 'Navegação': 'Navigation', 'Novidade no app ✨': 'New in the app ✨', 'Barra de atalhos': 'Shortcuts bar',
    // tutorial (tour)
    'Sua tela do dia: o checklist, as lives e a aula da vez. Comece sempre por aqui.': 'Your daily screen: the checklist, the lives and the lesson of the day. Always start here.',
    'O checklist de hoje, montado pro lugar onde você está. Toque em cada tarefa: tem o passo a passo, o conteúdo pra usar e uma provinha rápida.': "Today's checklist, built for where you are right now. Tap each task: step-by-step, the content to use and a quick check.",
    'A agenda das aulas ao vivo. Quando uma estiver no ar, aparece "AO VIVO" e é só tocar pra entrar.': 'The schedule of live classes. When one is on air, "LIVE" shows up and you just tap to join.',
    'As aulas gravadas do Programa, liberadas 2 por semana. Cada aula tem quiz e comentários. Nas que ainda vão sair, vote em "estou esperando".': 'The recorded lessons, released 2 per week. Each lesson has a quiz and comments. For the ones coming soon, vote "I\'m waiting".',
    'Treine vocabulário e frases jogando. Os que têm o selo JOGAR já funcionam; os outros estão chegando.': 'Practice vocabulary and phrases by playing. Games with the PLAY badge already work; the others are coming.',
    'Seus PDFs e e-books: o que é gratuito e o que você já comprou ficam aqui.': 'Your PDFs and e-books: what is free and what you already bought live here.',
    'Descubra seu nível de inglês, do A1 ao C2.': 'Find out your English level, from A1 to C2.',
    'Descubra como você aprende melhor. Isso deixa seu estudo do seu jeito.': 'Discover how you learn best. This makes your study your own.',
    'Seu nome e foto. Aqui também dá pra rever o vídeo de boas-vindas e este tour.': 'Your name and photo. You can also rewatch the welcome video and this tour here.',
    'O seu checklist de hoje. A barra mostra quanto falta pra fechar o dia.': "Your checklist for today. The bar shows how much is left to close the day.",
    'A próxima live. Quando estiver acontecendo, fica vermelho com AO VIVO.': 'The next live. When it is happening, it turns red with LIVE.',
    'A sua aula da vez. Use ◀ ▶ pra voltar ou avançar entre as aulas.': "Your lesson of the day. Use ◀ ▶ to go back or forward between lessons.",
    'Os atalhos do dia a dia ficam aqui embaixo. Em "Menu" estão todas as outras áreas.': 'Your everyday shortcuts are down here. "Menu" has all the other areas.',
    'Idioma': 'Language',
    'Aqui você troca o idioma da plataforma entre português e inglês. Quando terminar este tutorial, ela já fica toda em inglês pra você treinar. Dá pra voltar pro português quando quiser.': 'Here you switch the platform language between Portuguese and English. When this tutorial ends, everything switches to English so you can practice. You can go back to Portuguese anytime.'
  };
  Object.assign(DIC, window.EBG_DIC1 || {}, window.EBG_DIC2 || {}, window.EBG_DIC3 || {}, window.EBG_DIC4 || {}, window.EBG_DIC5 || {}, window.EBG_DIC6 || {}, window.EBG_DIC7 || {}, window.EBG_DIC8 || {}, window.EBG_DIC9 || {});
  var SAUD = { 'Bom dia': 'Good morning', 'Boa tarde': 'Good afternoon', 'Boa noite': 'Good evening' };
  var RX = null;
  function montarRX() {
    var ks = Object.keys(DIC).filter(function (k) { return k.trim().length >= 7; }).sort(function (a, b) { return b.length - a.length; });
    RX = ks.length ? new RegExp(ks.map(function (k) { return k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|'), 'g') : null;
  }
  montarRX();
  var PER = {'no mês passado':'last month','na semana passada':'last week','ontem':'yesterday'};
  var PAT = [
    [/^Você está (\d+)% mais comprometido que (no mês passado|na semana passada|ontem)\.$/, function (m, n, w) { return 'You are ' + n + '% more committed than ' + PER[w] + '.'; }],
    [/^Você está (\d+)% menos comprometido que (no mês passado|na semana passada|ontem)\. Bora recuperar\?$/, function (m, n, w) { return 'You are ' + n + '% less committed than ' + PER[w] + '. Let\'s catch up?'; }],
    [/^Mesmo ritmo que (no mês passado|na semana passada|ontem)\.$/, function (m, w) { return 'Same pace as ' + PER[w] + '.'; }],
    [/^Bom começo: mais tarefas feitas que (no mês passado|na semana passada|ontem)\.$/, function (m, w) { return 'Good start: more tasks done than ' + PER[w] + '.'; }],
    [/^(Bom dia|Boa tarde|Boa noite)(.*)$/, function (m, a, b) { return SAUD[a] + b; }],
    [/^(\d+) dias?$/i, '$1 days'], [/^(\d+) aulas?$/i, '$1 lessons'], [/^Libera (.+)$/, 'Opens $1'], [/^📅 Libera (.+)$/, '📅 Opens $1'], [/^(\d+) min$/, '$1 min'],
    [/^Passo (\d+) de (\d+)$/i, 'Step $1 of $2'], [/^Semana (\d+)$/i, 'Week $1'], [/^Sessão (\d+)$/i, 'Session $1']
  ];
  var LS = { g: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, s: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var lang = LS.g('mi_lang') === 'en' ? 'en' : 'pt', orig = new Map(), busy = false;   // orig: nó → [texto em português]
  var ATTR = ['placeholder', 'title', 'aria-label'];
  function tr(s) {
    var t = s.trim(); if (!t) return null;
    var r = DIC[t];
    if (r == null) for (var i = 0; i < PAT.length; i++) if (PAT[i][0].test(t)) { r = t.replace(PAT[i][0], PAT[i][1]); break; }
    if (r == null && RX && t.length <= 500) { var x = t.replace(RX, function (m) { return DIC[m]; }); if (x !== t) r = x; }
    return r == null ? null : s.replace(t, r);
  }
  function pular(n) { var p = n.parentNode; return !p || /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(p.nodeName) || (p.closest && p.closest('[data-notr]')); }
  function varrer(raiz) {
    if (lang !== 'en' || !raiz) return; busy = true;
    try {
      if (raiz.nodeType === 3) { if (!pular(raiz)) um(raiz); }
      else if (raiz.nodeType === 1) {
        var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) if (!pular(n)) um(n);
        var els = raiz.querySelectorAll ? raiz.querySelectorAll('[placeholder],[title],[aria-label]') : []; for (var i = 0; i < els.length; i++) attrs(els[i]);
        attrs(raiz);
      }
    } finally { busy = false; }
  }
  function um(n) { var v = n.nodeValue, r = tr(v); if (r != null && r !== v) { if (!orig.has(n)) orig.set(n, v); n.nodeValue = r; } }
  function attrs(e) {
    if (!e.getAttribute || (e.closest && e.closest('[data-notr]'))) return;
    ATTR.forEach(function (a) { var v = e.getAttribute(a); if (!v) return; var r = tr(v); if (r != null && r !== v) { var k = '_pt_' + a; if (!e[k]) e[k] = v; e.setAttribute(a, r); } });
  }
  function voltar() {
    busy = true;
    orig.forEach(function (v, n) { if (n.isConnected) n.nodeValue = v; }); orig = new Map();
    [].forEach.call(document.querySelectorAll('[placeholder],[title],[aria-label]'), function (e) { ATTR.forEach(function (a) { var k = '_pt_' + a; if (e[k]) { e.setAttribute(a, e[k]); e[k] = null; } }); });
    busy = false;
  }
  var obs = new MutationObserver(function (ms) {
    if (busy || lang !== 'en') return;
    ms.forEach(function (m) { if (m.type === 'characterData') varrer(m.target); else m.addedNodes.forEach(varrer); if (m.type === 'attributes') attrs(m.target); });
  });
  function aplicar() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    if (lang === 'en') varrer(document.body); else voltar();
    pintarBotao();
  }
  /* ───────── botão no topo ───────── */
  var BR = '<svg viewBox="0 0 24 17" width="22" height="16" aria-hidden="true"><rect width="24" height="17" rx="2.5" fill="#1b9a46"/><path d="M12 2.2 21.4 8.5 12 14.8 2.6 8.5z" fill="#f7d117"/><circle cx="12" cy="8.5" r="3.4" fill="#25358f"/></svg>';
  var US = '<svg viewBox="0 0 24 17" width="22" height="16" aria-hidden="true"><rect width="24" height="17" rx="2.5" fill="#fff"/><g fill="#c8283b"><rect width="24" height="1.7"/><rect y="3.4" width="24" height="1.7"/><rect y="6.8" width="24" height="1.7"/><rect y="10.2" width="24" height="1.7"/><rect y="13.6" width="24" height="1.7"/></g><rect width="11" height="9.2" fill="#2b3f8f"/><g fill="#fff"><circle cx="2.5" cy="2.3" r=".7"/><circle cx="5.5" cy="2.3" r=".7"/><circle cx="8.5" cy="2.3" r=".7"/><circle cx="4" cy="4.6" r=".7"/><circle cx="7" cy="4.6" r=".7"/><circle cx="2.5" cy="6.9" r=".7"/><circle cx="5.5" cy="6.9" r=".7"/><circle cx="8.5" cy="6.9" r=".7"/></g></svg>';
  var css = document.createElement('style');
  css.textContent = '#lang-btn{display:inline-flex;align-items:center;gap:4px;background:var(--surface2);border:1px solid var(--border);border-radius:10px;padding:4px 6px;cursor:pointer;line-height:0}' +
    '#lang-btn span{display:inline-flex;border-radius:4px;padding:2px;opacity:.38;transition:opacity .15s,background .15s,transform .15s}#lang-btn span.on{opacity:1;background:var(--surface);box-shadow:0 1px 5px rgba(0,0,0,.25);transform:scale(1.06)}' +
    '#lang-btn:active{transform:scale(.94)}';
  document.head.appendChild(css);
  function pintarBotao() {
    var b = document.getElementById('lang-btn'); if (!b) return;
    b.innerHTML = '<span class="' + (lang === 'pt' ? 'on' : '') + '">' + BR + '</span><span class="' + (lang === 'en' ? 'on' : '') + '">' + US + '</span>';
    b.setAttribute('aria-label', lang === 'en' ? 'Language: English. Switch to Portuguese' : 'Idioma: português. Trocar para inglês'); b.setAttribute('data-notr', '1');
  }
  function montar() {
    if (document.getElementById('lang-btn')) return true;
    var t = document.getElementById('theme-toggle'); if (!t || !t.parentNode) return false;
    var b = document.createElement('button'); b.type = 'button'; b.id = 'lang-btn'; t.parentNode.insertBefore(b, t);
    b.addEventListener('click', function () { definir(lang === 'en' ? 'pt' : 'en', true); });
    pintarBotao(); return true;
  }
  function definir(l, manual) {
    var novo = l === 'en' ? 'en' : 'pt'; if (novo === lang) return;
    LS.s('mi_lang', novo); if (manual) LS.s('mi_lang_manual', '1');
    try { sessionStorage.setItem('mi_lang_toast', manual ? '' : novo); } catch (e) {}
    setTimeout(function () { location.reload(); }, manual ? 60 : 1600);   // recarrega: tudo (datas, menus, textos) nasce já no idioma escolhido, sem mistura
  }
  // chamado quando a pessoa termina o tutorial: vira inglês, a não ser que ela já tenha escolhido por conta própria
  function depoisTour() { if (!LS.g('mi_lang_manual') && lang !== 'en') setTimeout(function () { definir('en', false); }, 400); }
  try { if (sessionStorage.getItem('mi_lang_toast') === 'en') { sessionStorage.removeItem('mi_lang_toast'); setTimeout(function () { if (window.toast) toast('🇺🇸 Now the platform is in English! Tap the flag to switch back.', '#4f6ef7'); }, 1800); } } catch (e) {}
  obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  var t = setInterval(function () { if (montar()) { clearInterval(t); if (lang === 'en') varrer(document.body); } }, 400);
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
  window.EBG_LANG = { get: function () { return lang; }, set: definir, depoisTour: depoisTour };
})();
