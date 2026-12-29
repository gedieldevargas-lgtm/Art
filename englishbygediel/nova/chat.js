/* ÁREA NOVA · chat (29/12): conversa entre quem está no Programa (Inteligente e Gênio) e o Gediel.
   Quem pode falar é o banco que decide (supabase/RODAR-29-CHAT.sql): só as duas pessoas leem, e tudo é gravado por função. Aqui é só a tela.
   Enquanto o SQL não rodar, o botão não aparece e as conversas antigas (nova/gente.js) seguem como estavam. */
(function () {
  'use strict';
  var W = window, D = document, NV = W.NV; if (!NV) return;
  var ic = NV.ic, E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  var L = { g: function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, s: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  var T = function (pt, en) { return W.EBG_LANG && EBG_LANG.get() === 'en' ? en : pt; };   // a tela inteira num idioma só; o que a pessoa escreve nunca é traduzido
  var aviso = function (t) { if (W.toast) toast(t, '#c8372d'); };
  var toque = matchMedia('(pointer:coarse)').matches, largo = function () { return matchMedia('(min-width:900px)').matches; }, calmo = function () { return matchMedia('(prefers-reduced-motion:reduce)').matches; };
  var FORMA = { resp: 'M232,200a8,8,0,0,1-16,0,88.1,88.1,0,0,0-88-88H51.31l34.35,34.34a8,8,0,0,1-11.32,11.32l-48-48a8,8,0,0,1,0-11.32l48-48A8,8,0,0,1,85.66,61.66L51.31,96H128A104.11,104.11,0,0,1,232,200Z', copia: 'M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z' };
  var ip = function (k) { return '<i class="nvi" aria-hidden="true"><svg viewBox="0 0 256 256"><path d="' + FORMA[k] + '"/></svg></i>'; };
  var TK = '<svg viewBox="0 0 18 11" width="17" height="11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6l3.4 3.6L11 1.6M8.4 9.4l.3.2L16 1.6"/></svg>';

  /* ───────── fundo e cores ───────── */
  var FUNDO = { marinho: ['Marinho', 'Navy'], verde: ['Verde', 'Green'], grafite: ['Grafite', 'Graphite'], terra: ['Terra', 'Earth'], areia: ['Areia', 'Sand'], neve: ['Névoa', 'Mist'] };
  var MEU = { verde: '#0b6b52', azul: '#2357cf', marinho: '#1d3f94', petroleo: '#0f6472', dourado: '#80590f', terracota: '#9c4524', vinho: '#8a2f50', grafite: '#414a5c' };
  var DELE = { branco: ['#ffffff', 1], areia: ['#f3e8d2', 1], ceu: ['#dce8ff', 1], menta: ['#d8f1e4', 1], marinho: ['#243a7c', 0], grafite: ['#343d4e', 0] };
  var NCOR = { verde: ['verde', 'green'], azul: ['azul', 'blue'], marinho: ['azul-marinho', 'navy'], petroleo: ['petróleo', 'teal'], dourado: ['dourado', 'gold'], terracota: ['terracota', 'terracotta'], vinho: ['vinho', 'wine'], grafite: ['grafite', 'graphite'], branco: ['branco', 'white'], areia: ['areia', 'sand'], ceu: ['azul claro', 'light blue'], menta: ['verde claro', 'light green'] };
  var G = { fundo: 'marinho', meu: 'verde', dele: 'branco' };

  /* ───────── estado ───────── */
  var S = { eu: null, pode: null, novas: 0, pes: {}, lista: [], blo: {}, ao: 0, canal: null, rasc: {} }, C = null, el = null;   // C: conversa aberta
  var sb = function () { return W._sb; }, rpc = function (n, a) { return sb().rpc(n, a).then(function (r) { if (r.error) throw r.error; return r.data; }); };
  var sala = function (a, b) { return a < b ? a + '_' + b : b + '_' + a; };
  var nome = function (id) { return (S.pes[id] || {}).nome || T('Aluno', 'Student'); }, prim = function (id) { return nome(id).split(/\s+/)[0]; };
  var foto = function (id) { return NV.av ? NV.av(id, nome(id)) : '<span class="gp-av">' + E(nome(id)[0]) + '</span>'; };
  var hora = function (t) { var d = new Date(t); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); };
  function dia(t) { var d = new Date(t), h = new Date(), o = new Date(h); o.setDate(h.getDate() - 1); return d.toDateString() === h.toDateString() ? T('Hoje', 'Today') : d.toDateString() === o.toDateString() ? T('Ontem', 'Yesterday') : d.toLocaleDateString(T('pt-BR', 'en-US'), d.getFullYear() === h.getFullYear() ? { day: 'numeric', month: 'long' } : { day: 'numeric', month: 'long', year: 'numeric' }); }
  function curto(t) { var d = new Date(t); return d.toDateString() === new Date().toDateString() ? hora(t) : d.toLocaleDateString(T('pt-BR', 'en-US'), { day: '2-digit', month: '2-digit' }); }

  /* botão no alto, ao lado do sino */
  function botao() {
    if (S.pode === null) return;
    [[D.querySelector('.topbar'), function (b) { return [].filter.call(b.querySelectorAll('.tb-btn'), function (x) { return x.querySelector('.notif-dot'); })[0]; }], [D.querySelector('.prp-h'), function (b) { return b.lastElementChild; }]].forEach(function (x) {   // área do aluno e modo professor
      var bar = x[0], b; if (!bar) return; b = bar.querySelector('.cht-bt');
      if (!b) { b = D.createElement('button'); b.type = 'button'; b.className = 'tb-btn cht-bt'; b.setAttribute('data-notr', ''); b.onclick = function () { abrir(); }; bar.insertBefore(b, x[1](bar) || null); }
      b.setAttribute('aria-label', S.pode ? T('Conversas', 'Chats') + (S.novas ? ', ' + S.novas + T(' novas', ' new') : '') : T('Conversas, a partir do plano Inteligente', 'Chats, from the Inteligente plan up'));
      b.innerHTML = ic('conversa') + (!S.pode ? '<span class="cd">' + ic('cadeado', 1) + '</span>' : S.novas ? '<span class="n">' + (S.novas > 99 ? '99+' : S.novas) + '</span>' : '');
    });
  }
  async function estado() {
    if (!sb() || D.hidden) return; var u = S.eu; if (!u) { try { var r = await sb().auth.getSession(); u = r.data && r.data.session && r.data.session.user; } catch (e) {} if (!u) return; S.eu = u; }
    try { var x = await rpc('chat_estado'); S.pode = !!x.pode; S.novas = x.novas || 0; if (S.pode && !S.canal) aoVivo(); } catch (e) { return; }
    botao();
  }
  /* chega na hora. Se a ligação ao vivo cair, a conversa aberta confere sozinha de 5 em 5 segundos */
  function aoVivo() {
    if (!sb().channel) return; var f = function (x) { if (x.new && x.new.id) chegou(x.new); }, o = function (ev, k) { return { event: ev, schema: 'public', table: 'mi_chat', filter: k + '=eq.' + S.eu.id }; };
    S.canal = sb().channel('chat-' + S.eu.id).on('postgres_changes', o('*', 'para'), f).on('postgres_changes', o('*', 'de'), f).subscribe(function (s) { var a = S.ao; S.ao = s === 'SUBSCRIBED' ? 1 : 0; if (S.ao && !a && C) puxa(); });
  }
  var tl = 0;
  function chegou(m) {
    var com = m.de === S.eu.id ? m.para : m.de; if (C && C.u === com) junta([m]);
    clearTimeout(tl); tl = setTimeout(function () { estado(); if (el) lista(); }, 500);
  }

  /* ───────── janela: lista e conversa ───────── */
  async function abrir(id) {
    if (S.pode === null) await estado(); if (S.pode === null) return; if (!S.pode) { if (NV.fechaFolha) NV.fechaFolha(); return NV.go('planos'); }
    if (NV.fechaFolha) NV.fechaFolha();
    if (!el) {
      el = D.createElement('div'); el.className = 'cht nv-cru'; el.setAttribute('data-notr', ''); el.dataset.v = 'lista';
      el.innerHTML = '<aside class="cht-l"><div class="cht-h"><button type="button" class="cht-i x" data-ct="fecha" aria-label="' + T('Voltar', 'Back') + '">' + ic('esq') + '</button><h2>' + T('Conversas', 'Chats') + '</h2><button type="button" class="cht-i" data-ct="gosto" aria-label="' + T('Fundo e cores', 'Background and colors') + '">' + ic('paleta') + '</button></div><label class="cht-s">' + ic('lupa') + '<input type="search" placeholder="' + T('Buscar pessoa', 'Search people') + '" autocomplete="off" aria-label="' + T('Buscar pessoa', 'Search people') + '"></label><div class="cht-g"></div></aside><section class="cht-p"></section>';
      D.body.appendChild(el); D.documentElement.classList.add('cht-on'); el.querySelector('.cht-s input').oninput = desenhaLista; vazio(); gosto(); cabe();
      requestAnimationFrame(function () { if (el) el.classList.add('on'); });
      try { var r = await Promise.all([rpc('chat_pessoas'), NV.nomes ? NV.nomes() : 0, sb().from('mi_chat_bloqueios').select('quem'), sb().from('mi_chat_gosto').select('dados').maybeSingle()]); } catch (e) { fechar(); return aviso(T('Não consegui abrir agora. Tenta de novo.', 'Could not open it now. Try again.')); }
      if (!el) return; S.pes = {}; (r[0] || []).forEach(function (p) { S.pes[p.user_id] = p; }); S.blo = {}; (r[2].data || []).forEach(function (b) { S.blo[b.quem] = 1; }); if (r[3].data) { Object.assign(G, r[3].data.dados); gosto(); }
      await lista();
    }
    if (id) return papo(id); if (largo() && !C) { var c = S.lista[0]; if (c) papo(c.com, true); }
  }
  function fechar() { if (!el) return; sair(); el.remove(); el = null; D.documentElement.classList.remove('cht-on'); camadas(); estado(); }
  function sair() { if (!C) return; var t = el.querySelector('.cht-t'); if (t) S.rasc[C.u] = t.value; clearInterval(C.t); C = null; }
  function vazio() { el.querySelector('.cht-p').innerHTML = '<div class="cht-z">' + ic('conversa') + '<p>' + T('Escolha uma conversa', 'Choose a chat') + '</p></div>'; }
  async function lista() { try { var l = await rpc('chat_lista'); if (!el) return; S.lista = (l || []).sort(function (a, b) { return b.id - a.id; }); S.novas = S.lista.reduce(function (s, x) { return s + (S.blo[x.com] ? 0 : x.novas); }, 0); botao(); desenhaLista(); } catch (e) {} }
  var sem = function (t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); };
  var RES = { gif: ['gif', 'GIF', 'GIF'], img: ['imagem', 'Foto', 'Photo'] };
  function resumo(m) { var r = RES[m.tipo]; return m.apagada || m.apagada_em ? '<em>' + T('Mensagem apagada', 'Message deleted') + '</em>' : r ? ic(r[0]) + E(m.texto || T(r[1], r[2])) : E(m.texto); }
  function desenhaLista() {
    if (!el) return; var q = sem(el.querySelector('.cht-s input').value), g = el.querySelector('.cht-g'), tem = {}, topo = g.scrollTop, bate = function (id) { return !q || sem(nome(id)).indexOf(q) >= 0; };
    var h = S.lista.filter(function (x) { tem[x.com] = 1; return bate(x.com); }).map(function (x) {
      return '<button type="button" class="cht-c' + (C && C.u === x.com ? ' on' : '') + (x.novas && !S.blo[x.com] ? ' nv' : '') + '" data-ct="papo" data-u="' + x.com + '">' + foto(x.com) + '<span class="tx"><span class="a"><b>' + E(nome(x.com)) + '</b><time>' + curto(x.criado_em) + '</time></span><span class="b"><small>' + (x.minha && !x.apagada ? '<i class="tk' + (x.lido_em ? ' li' : '') + '">' + TK + '</i>' : '') + resumo(x) + '</small>' + (x.novas && !S.blo[x.com] ? '<i class="n">' + x.novas + '</i>' : '') + '</span></span></button>';
    }).join('');
    var p = Object.keys(S.pes).filter(function (i) { return !tem[i] && S.pes[i].pode && !S.blo[i] && bate(i); }).sort(function (a, b) { return (S.pes[b].prof ? 1 : 0) - (S.pes[a].prof ? 1 : 0) || nome(a).localeCompare(nome(b)); });
    if (p.length) h += (S.lista.length ? '<h3>' + T('Começar conversa', 'Start a chat') + '</h3>' : '') + p.map(function (i) { return '<button type="button" class="cht-c' + (C && C.u === i ? ' on' : '') + '" data-ct="papo" data-u="' + i + '">' + foto(i) + '<span class="tx"><b>' + E(nome(i)) + '</b>' + (S.pes[i].prof ? '<small>' + T('Professor', 'Teacher') + '</small>' : '') + '</span></button>'; }).join('');
    g.innerHTML = h || '<p class="cht-n">' + (q ? T('Ninguém com esse nome.', 'Nobody with that name.') : T('Ninguém por aqui ainda.', 'Nobody here yet.')) + '</p>'; g.scrollTop = topo; if (NV.fotos) NV.fotos(g);
  }

  /* ───────── conversa ───────── */
  async function papo(id, quieto) {
    if (C && C.u === id) { el.dataset.v = 'papo'; return; } if (!S.pes[id]) return aviso(T('Essa pessoa não está no chat.', 'This person is not in the chat.')); sair();
    var p = el.querySelector('.cht-p'), c = C = { u: id, m: {}, ids: [], sl: sala(S.eu.id, id), t: setInterval(puxa, 5000), resp: null };
    p.innerHTML = '<div class="cht-h"><button type="button" class="cht-i x cel" data-ct="lista" aria-label="' + T('Voltar', 'Back') + '">' + ic('esq') + '</button><button type="button" class="q" data-ct="perfil">' + foto(id) + '<span><b>' + E(nome(id)) + '</b>' + (S.pes[id].prof ? '<small>' + T('Professor', 'Teacher') + '</small>' : '') + '</span></button><button type="button" class="cht-i" data-ct="gosto" aria-label="' + T('Fundo e cores', 'Background and colors') + '">' + ic('paleta') + '</button>' + (S.pes[id].prof ? '' : '<button type="button" class="cht-i" data-ct="mais" aria-label="' + T('Mais opções', 'More options') + '">' + ic('pontos') + '</button>') + '</div><div class="cht-m" role="log" aria-label="' + T('Mensagens', 'Messages') + '"><div class="cht-w"></div></div><button type="button" class="cht-fim" data-ct="fim" aria-label="' + T('Ir pra última mensagem', 'Go to the latest message') + '" hidden>' + ic('seta-b') + '</button><div class="cht-r" hidden></div><div class="cht-b0"></div><div class="cht-e" hidden></div>';
    el.dataset.v = 'papo'; barra(); if (NV.fotos) NV.fotos(p); desenhaLista();
    var m = p.querySelector('.cht-m'); m.onscroll = function () { seta(); if (m.scrollTop < 60 && c.tem && !c.indo) antigas(); };
    var l = await busca(c); if (C !== c) return; if (!l) { p.querySelector('.cht-w').innerHTML = '<p class="cht-o">' + T('Sem conexão. Tentando de novo.', 'No connection. Trying again.') + '</p>'; return; }
    c.tem = l.length === 40; c.ok = 1; junta(l.reverse(), true); if (!l.length) oi(); if (!quieto && !toque) foca(); ler();
  }
  function seta() { var m = el && el.querySelector('.cht-m'), b = el && el.querySelector('.cht-fim'); if (b) b.hidden = m.scrollHeight - m.scrollTop - m.clientHeight < 300; }
  function oi() { var w = el.querySelector('.cht-w'); w.innerHTML = '<div class="cht-oi">' + foto(C.u) + '<p>' + T('Manda um oi pra ', 'Say hi to ') + E(prim(C.u)) + '</p></div>'; if (NV.fotos) NV.fotos(w); }
  var busca = function (c, antes) { var q = sb().from('mi_chat').select('*').eq('sala', c.sl).order('id', { ascending: false }).limit(40); if (antes) q = q.lt('id', antes); return q.then(function (r) { return r.error ? null : r.data; }, function () { return null; }); };
  async function antigas() { var c = C; c.indo = 1; var l = await busca(c, c.ids[0]); if (C !== c) return; c.indo = 0; if (!l) return; c.tem = l.length === 40; l.reverse().forEach(function (x) { c.m[x.id] = x; }); c.ids = l.map(function (x) { return x.id; }).concat(c.ids); var m = el.querySelector('.cht-m'), h = m.scrollHeight; tudo(); m.scrollTop += m.scrollHeight - h; }
  /* o que mudou desde a última vez: mensagem nova, lida, apagada ou com reação */
  async function puxa() {
    if (!C || D.hidden) return; var c = C; if (S.ao && c.ok && (c.v = (c.v || 0) + 1) % 9) return;   // ao vivo: confere só de 45 em 45 s
    if (!c.ok) { var l0 = await busca(c); if (C === c && l0) { c.ok = 1; c.tem = l0.length === 40; el.querySelector('.cht-w').innerHTML = ''; junta(l0.reverse(), true); if (!l0.length) oi(); ler(); } return; }
    var q = sb().from('mi_chat').select('*').eq('sala', c.sl).order('id').limit(200); if (c.ate) q = q.gt('mudou_em', new Date(new Date(c.ate) - 3000).toISOString());
    var r = await q; if (C === c && !r.error && r.data.length) junta(r.data);
  }
  function junta(l, primeira) {
    var c = C, novo = [], w = el.querySelector('.cht-w'), m = el.querySelector('.cht-m'), perto = m.scrollHeight - m.scrollTop - m.clientHeight < 160, meu = false;
    l.forEach(function (x) {
      if (!c.ate || x.mudou_em > c.ate) c.ate = x.mudou_em; var a = c.m[x.id];
      if (a) { if (a.mudou_em === x.mudou_em) return; c.m[x.id] = Object.assign(a, x); troca(x.id); return; }
      if (c.ids.length && x.id < c.ids[0]) return;   // mudança numa antiga que ainda não está na tela
      var p = x.de === S.eu.id && c.pend && c.pend.filter(function (y) { return y.tipo === x.tipo && (y.texto || '') === (x.texto || '') && (x.tipo === 'texto' || y.midia === x.midia); })[0];
      c.m[x.id] = x; c.ids.push(x.id); if (p) { c.pend.splice(c.pend.indexOf(p), 1); x.url = p.url; var n1 = monta(x, anterior(x.id)), v = p.el, d1 = v.querySelector('.md'), op = n1.querySelector('.cht-op'); v.m = x; v.dataset.id = x.id; if (d1) d1.m = x; v.querySelector('.h').replaceWith(n1.querySelector('.h')); if (op) v.querySelector('.cht-k').appendChild(op); return; } novo.push(x); if (x.de === S.eu.id) meu = true;
    });
    if (!novo.length) return; var o = w.querySelector('.cht-oi,.cht-o'); if (o) o.remove(); c.ids.sort(function (a, b) { return a - b; });
    novo.forEach(function (x) { poe(monta(x, anterior(x.id), !primeira)); });
    if (primeira || perto || meu) fim(primeira); if (!primeira && !D.hidden && novo.some(function (x) { return x.de === c.u; })) ler();
  }
  function poe(e) { var w = el.querySelector('.cht-w'); w.appendChild(e); viva(e); }
  function anterior(id) { var i = C.ids.indexOf(id); return i > 0 ? C.m[C.ids[i - 1]] : null; }
  function tudo() { var w = el.querySelector('.cht-w'); w.innerHTML = ''; C.ids.forEach(function (i, k) { poe(monta(C.m[i], k ? C.m[C.ids[k - 1]] : null)); }); (C.pend || []).forEach(function (p) { w.appendChild(p.el); }); }
  function troca(id) { var e = el.querySelector('.cht-x1[data-id="' + id + '"]'); if (!e) return; var n = monta(C.m[id], anterior(id)); if (C.m[id].tipo !== 'texto' && !C.m[id].apagada_em) { var a = e.querySelector('.md'), b = n.querySelector('.md'); if (a && b) b.replaceWith(a); } e.replaceWith(n); viva(n); seta(); }
  function fim(ja) { var m = el.querySelector('.cht-m'), f = function () { m.scrollTo({ top: m.scrollHeight, behavior: ja || calmo() ? 'auto' : 'smooth' }); }; f(); if (ja) setTimeout(function () { if (el && el.contains(m)) f(); }, 60); }
  var tr = 0; function ler() { var c = C; if (!c || !c.ids.some(function (i) { var x = c.m[i]; return x.de === c.u && !x.lido_em; })) return; clearTimeout(tr); tr = setTimeout(function () { if (C !== c || D.hidden) return; c.ids.forEach(function (i) { var x = c.m[i]; if (x.de === c.u) x.lido_em = x.lido_em || 1; }); rpc('chat_ler', { com: c.u }).then(lista, function () {}); }, 250); }

  /* um balão */
  var SOEMO = /^(?:\p{Extended_Pictographic}(?:\uFE0F|[\u{1F3FB}-\u{1F3FF}]|\u200D\p{Extended_Pictographic}\uFE0F?)*\s*){1,3}$/u;
  function link(t) { return E(t).replace(/\bhttps?:\/\/[^\s<]+[^\s<.,;:!?)\]]/g, function (u) { return '<a href="' + u + '" target="_blank" rel="noopener noreferrer nofollow">' + u + '</a>'; }).replace(/\n/g, '<br>'); }
  function cita(m) { return '<b>' + (m.de === S.eu.id ? T('Você', 'You') : E(prim(m.de))) + '</b><small>' + resumo(m) + '</small>'; }
  function monta(m, a, anima) {
    var meu = m.de === S.eu.id, e = D.createElement('div'), nd = !a || new Date(a.criado_em).toDateString() !== new Date(m.criado_em).toDateString(), seg = !nd && a.de === m.de && new Date(m.criado_em) - new Date(a.criado_em) < 3e5, ap = m.apagada_em, so = !ap && m.tipo === 'texto' && !m.responde && SOEMO.test(m.texto || '');
    var r = m.responde && !ap && C.m[m.responde], re = Object.keys(m.reacoes || {}), ct = {}; re.forEach(function (k) { ct[m.reacoes[k]] = (ct[m.reacoes[k]] || 0) + 1; });
    e.className = 'cht-x1' + (meu ? ' me' : '') + (seg ? ' sg' : '') + (anima ? ' nasce' : '') + (re.length && !ap ? ' cr' : ''); if (m.id) e.dataset.id = m.id;
    e.innerHTML = (nd ? '<div class="cht-d"><span>' + dia(m.criado_em) + '</span></div>' : '') + '<div class="cht-k"><div class="cht-b' + (so ? ' so' : '') + (ap ? ' ap' : '') + (m.tipo !== 'texto' && !ap ? ' mi' : '') + '">' + (r ? '<button type="button" class="ci" data-ct="vai" data-m="' + m.responde + '">' + cita(r) + '</button>' : m.responde && !ap ? '<span class="ci"><small>' + T('Mensagem anterior', 'Earlier message') + '</small></span>' : '') +
      (ap ? '<span class="t">' + ic('proibido') + T('Mensagem apagada', 'Message deleted') + '</span>' : (m.tipo !== 'texto' ? '<button type="button" class="md" data-ct="' + (m.tipo === 'gif' ? 'gif' : 'ver') + '" style="aspect-ratio:1/' + (m.prop || 1) + '" aria-label="' + (m.tipo === 'gif' ? 'GIF' : T('Abrir a foto', 'Open the photo')) + '"></button>' : '') + (m.texto ? '<span class="t">' + link(m.texto) + '</span>' : '')) +
      '<span class="h">' + (m.falhou ? '<button type="button" class="fa" data-ct="denovo">' + T('Não foi. Tentar de novo', 'Not sent. Try again') + '</button>' : hora(m.criado_em) + (meu && !ap ? m.id ? '<i class="tk' + (m.lido_em ? ' li' : '') + '" aria-label="' + (m.lido_em ? T('lida', 'read') : T('enviada', 'sent')) + '">' + TK + '</i>' : '<i class="tk">' + ic('relogio') + '</i>' : '')) + '</span></div>' +
      (m.id && !ap ? '<button type="button" class="cht-op" data-ct="op" aria-label="' + T('Reagir e mais', 'React and more') + '">' + ic('rosto') + '</button>' : '') + (re.length && !ap ? '<button type="button" class="cht-re" data-ct="op">' + Object.keys(ct).map(function (k) { return '<span>' + E(k) + '</span>'; }).join('') + (re.length > 1 ? '<small>' + re.length + '</small>' : '') + '</button>' : '') + '</div>';
    e.m = m; return e;
  }
  /* GIF anda por 9 s e para; tocou, anda de novo. Foto vem da pasta privada e fica guardada no aparelho de quem está na conversa */
  var olho = 'IntersectionObserver' in W ? new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) { olho.unobserve(x.target); midia(x.target); } }); }, { rootMargin: '300px' }) : null;
  function viva(e) { var d = e.querySelector('.md'); if (d && !d.firstChild) { d.m = e.m; olho ? olho.observe(d) : midia(d); } }
  async function midia(d) {
    var m = d.m; if (m.tipo === 'gif') return anda(d); var u = m.url || await arquivo(m.midia); if (!u) { d.innerHTML = '<span class="nd">' + ic('imagem') + T('Foto indisponível', 'Photo not available') + '</span>'; return; }
    m.url = u; var i = new Image(); i.alt = T('Foto', 'Photo'); i.src = u; d.appendChild(i);
  }
  function anda(d) {
    if (d.querySelector('img')) return; var i = new Image(), u = 'nova/img/gifs/' + encodeURIComponent(d.m.midia) + '.webp'; i.alt = 'GIF'; i.src = u; clearTimeout(d.tm);
    i.onload = function () { d.innerHTML = ''; d.appendChild(i); d.tm = setTimeout(function () { if (!i.isConnected) return; var c = D.createElement('canvas'); c.width = i.naturalWidth; c.height = i.naturalHeight; try { c.getContext('2d').drawImage(i, 0, 0); } catch (e) { return; } i.replaceWith(c); d.insertAdjacentHTML('beforeend', '<span class="gi">GIF</span>'); }, calmo() ? 60 : 9000); };
    i.onerror = function () { d.innerHTML = '<span class="nd">GIF</span>'; };
  }
  var CX = function () { return 'ebg-chat-' + S.eu.id; }, urls = {};
  async function arquivo(p) {
    if (urls[p]) return urls[p]; var k = '/__chat/' + p, c = null, b = null; try { c = W.caches && await caches.open(CX()); var h = c && await c.match(k); if (h) b = await h.blob(); } catch (e) {}
    if (!b) { var r = await sb().storage.from('chat').download(p); if (r.error) return null; b = r.data; if (c) c.put(k, new Response(b, { headers: { 'content-type': b.type || 'image/webp' } })).catch(function () {}); }
    return (urls[p] = URL.createObjectURL(b));
  }
  function limpa(tudo) { if (!W.caches) return; caches.keys().then(function (l) { l.forEach(function (k) { if (/^ebg-chat-/.test(k) && (tudo || k !== CX())) caches.delete(k); }); }).catch(function () {}); }   // saiu da conta: as fotos saem do aparelho

  /* ───────── escrever ───────── */
  function barra() {
    var b = el.querySelector('.cht-b0'), id = C.u, x = S.pes[id];
    if (S.blo[id]) { b.innerHTML = '<div class="cht-f"><span>' + T('Você bloqueou ', 'You blocked ') + E(prim(id)) + '</span><button type="button" class="nv-btn m2" data-ct="desblo">' + T('Desbloquear', 'Unblock') + '</button></div>'; return; }
    if (!x.pode) { b.innerHTML = '<div class="cht-f"><span>' + E(prim(id)) + T(' não está mais no Programa.', ' is no longer in the Program.') + '</span></div>'; return; }
    b.innerHTML = '<form class="cht-fm"><div class="cx"><button type="button" class="cht-i" data-ct="emo" aria-label="Emoji">' + ic('rosto') + '</button><textarea class="cht-t" rows="1" maxlength="2000" placeholder="' + T('Mensagem', 'Message') + '" aria-label="' + T('Mensagem', 'Message') + '"' + (toque ? '' : ' enterkeyhint="send"') + '></textarea><button type="button" class="cht-i" data-ct="gifs" aria-label="GIF">' + ic('gif') + '</button><button type="button" class="cht-i" data-ct="img" aria-label="' + T('Foto', 'Photo') + '">' + ic('camera') + '</button></div><button type="submit" class="cht-en" aria-label="' + T('Enviar', 'Send') + '">' + ic('seta-c') + '</button><input type="file" accept="image/*" hidden></form>';
    var t = b.querySelector('.cht-t'), f = b.querySelector('input'); t.value = S.rasc[id] || ''; cresce(t); t.oninput = function () { cresce(t); };
    t.onkeydown = function (e) { if (e.key === 'Enter' && !e.shiftKey && !toque && !e.isComposing) { e.preventDefault(); manda(); } }; t.onpaste = function (e) { var i = [].filter.call((e.clipboardData || {}).files || [], function (x) { return /^image\//.test(x.type); })[0]; if (i) { e.preventDefault(); previa(i); } };
    b.querySelector('.cht-en').onpointerdown = function (e) { e.preventDefault(); }; b.querySelector('form').onsubmit = function (e) { e.preventDefault(); manda(); }; f.onchange = function () { if (f.files[0]) previa(f.files[0]); f.value = ''; };
  }
  function cresce(t) { t.style.height = 'auto'; t.style.height = Math.min(140, t.scrollHeight) + 'px'; var f = t.closest('form'); if (f) f.classList.toggle('tem', !!t.value.trim()); }
  function foca() { var t = el && el.querySelector('.cht-t'); if (t) t.focus({ preventScroll: true }); }
  function manda() { var t = el.querySelector('.cht-t'), v = t && t.value.trim(); if (!v || !C) return; t.value = ''; S.rasc[C.u] = ''; cresce(t); vai({ tipo: 'texto', texto: v }); }
  async function vai(o) {
    var c = C, r = c.resp, p = o.el ? o : Object.assign({ de: S.eu.id, para: c.u, responde: r && r.id, reacoes: {} }, o); p.falhou = 0; p.criado_em = new Date().toISOString(); respo(null); painel(false);
    c.pend = c.pend || []; if (c.pend.indexOf(p) < 0) c.pend.push(p); var oi0 = el.querySelector('.cht-oi'); if (oi0) oi0.remove(); var a = c.m[c.ids[c.ids.length - 1]], n = monta(p, a, !p.el); if (p.el) p.el.replaceWith(n); else el.querySelector('.cht-w').appendChild(n); p.el = n; viva(n); fim();
    try {
      if (p.blob && !p.midia) { var cam = c.sl + '/' + S.eu.id + '/' + (W.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2, 12)) + (p.blob.type === 'image/webp' ? '.webp' : '.jpg'), up = await sb().storage.from('chat').upload(cam, p.blob, { contentType: p.blob.type, upsert: false, cacheControl: '60' }); if (up.error) throw up.error; p.midia = cam; urls[cam] = p.url; }
      var m = await rpc('chat_mandar', { p_para: p.para, p_tipo: p.tipo, p_texto: p.texto || null, p_midia: p.midia || null, p_prop: p.prop || null, p_responde: p.responde || null }); if (Array.isArray(m)) m = m[0];
      if (C === c) junta([m]); lista();
    } catch (e) {
      var i = /chat_nao_pode/.test(e.message) ? T('Não dá pra mandar pra essa pessoa agora.', "You can't message this person right now.") : /chat_plano/.test(e.message) ? T('O chat é a partir do plano Inteligente.', 'The chat starts at the Inteligente plan.') : /chat_rapido/.test(e.message) ? T('Calma aí, foram muitas de uma vez.', 'Easy there, too many at once.') : ''; if (i) aviso(i);
      p.falhou = 1; if (C === c) { var x = monta(p, a); p.el.replaceWith(x); p.el = x; viva(x); }
    }
  }
  function respo(m) { if (!C) return; C.resp = m; var r = el.querySelector('.cht-r'); r.hidden = !m; r.innerHTML = m ? '<div>' + cita(m) + '</div><button type="button" class="cht-i" data-ct="semresp" aria-label="' + T('Cancelar resposta', 'Cancel reply') + '">' + ic('x') + '</button>' : ''; if (m) foca(); }

  /* foto: menor (até 1280 px) e mais leve antes de subir; a posição (GPS) sai junto */
  async function reduz(f, max, q) {
    var u = URL.createObjectURL(f), i = new Image(); try { await new Promise(function (ok, no) { i.onload = ok; i.onerror = no; i.src = u; }); } finally { setTimeout(function () { URL.revokeObjectURL(u); }, 4000); }
    var k = Math.min(1, max / Math.max(i.naturalWidth, i.naturalHeight)), c = D.createElement('canvas'); c.width = Math.max(1, Math.round(i.naturalWidth * k)); c.height = Math.max(1, Math.round(i.naturalHeight * k)); var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height);
    var b = function (t, z) { return new Promise(function (ok) { c.toBlob(ok, t, z); }); }, r = null;
    for (; q > .3; q -= .14) { r = await b('image/webp', q); if (!r || r.type !== 'image/webp') r = await b('image/jpeg', q); if (r && r.size < 420000) break; }
    if (!r || r.size > 600000) throw new Error('grande'); return { blob: r, prop: Math.min(5, Math.max(.2, c.height / c.width)) };
  }
  async function previa(f) {
    var r; try { r = await reduz(f, 1280, .74); } catch (e) { return aviso(T('Não consegui abrir essa foto.', 'Could not open this photo.')); } if (!C) return; var u = URL.createObjectURL(r.blob), t = el.querySelector('.cht-t'), v = t ? t.value : '';
    var o = camada('cht-pv', '<div class="tp"><button type="button" class="cht-i x" data-ct="solta" aria-label="' + T('Voltar', 'Back') + '">' + ic('esq') + '</button></div><div class="ph"><img src="' + u + '" alt=""></div><form><textarea rows="1" maxlength="2000" placeholder="' + T('Legenda', 'Caption') + '" aria-label="' + T('Legenda', 'Caption') + '">' + E(v) + '</textarea><button type="submit" class="cht-en" aria-label="' + T('Enviar', 'Send') + '">' + ic('seta-c') + '</button></form>');
    var a = o.querySelector('textarea'), e = function (x) { if (x) x.preventDefault(); var g = a.value.trim(); solta(o); if (t && t.isConnected) { t.value = ''; cresce(t); } vai({ tipo: 'img', texto: g, blob: r.blob, prop: r.prop, url: u }); };
    o.querySelector('form').onsubmit = e; a.onkeydown = function (x) { if (x.key === 'Enter' && !x.shiftKey && !toque) e(x); }; if (!toque) a.focus();
  }

  /* ───────── emoji ───────── */
  var EMO = [['relogio', 'Recentes', 'Recent', ''], ['rosto', 'Rostos', 'Faces', '😀 😃 😄 😁 😆 😅 😂 🤣 🥲 😊 😇 🙂 🙃 😉 😌 😍 🥰 😘 😋 😛 😜 🤪 🤓 😎 🥳 🤩 😏 😒 😞 😔 😟 😕 🙁 😣 😖 😫 😩 🥺 😢 😭 😤 😠 😡 🤯 😳 🥵 🥶 😱 😨 😰 🤗 🤔 🫣 🤭 🤫 🤥 😶 😐 😬 🙄 😯 😲 🥱 😴 🤤 😪 🤐 🥴 🤢 🤧 😷 🤒 🤠 🫡 🫠'], ['mao', 'Gestos', 'Gestures', '👍 👎 👏 🙌 🫶 👐 🤝 🙏 ✌️ 🤞 🤟 🤘 👌 🤌 🤏 👈 👉 👆 👇 ☝️ ✋ 🖐️ 👋 🤙 💪 ✍️ 👀 🧠 🫀 🏃 🚶 🙋 🤷 🤦 🙇 💁 🧑‍🏫 🧑‍🎓 🧑‍💻'], ['coracao', 'Corações', 'Hearts', '❤️ 🧡 💛 💚 💙 🤎 🖤 🤍 💔 ❤️‍🔥 💯 ✨ ⭐ 🌟 🔥 💥 💫 🎉 🎊 🏆 🥇 🎯 ✅ ❌ ❓ ❗ ⚡ 💡 🔔 ⏰ 📌'], ['natureza', 'Natureza', 'Nature', '🌞 🌙 ☁️ 🌧️ ⛈️ ❄️ 🌈 🌊 🌵 🌲 🌴 🌱 🍀 🌻 🐶 🐱 🐴 🐮 🐷 🐔 🐧 🐦 🦅 🦁 🐯 🐻 🐼 🐵 🐢 🐟 🐬 🦋 🐝'], ['cafe', 'Comida', 'Food', '☕ 🧉 🍵 🥤 🧃 🍞 🥐 🧀 🍳 🥞 🍔 🍟 🍕 🌭 🌮 🥗 🍝 🍣 🍚 🍗 🥩 🍎 🍌 🍇 🍓 🍉 🍍 🥑 🍿 🍩 🍪 🍫 🍰 🎂 🍦'], ['aviao', 'Viagem e coisas', 'Travel and things', '✈️ 🧳 🗺️ 🏝️ 🏖️ 🏔️ 🗽 🏰 🌍 🚗 🚌 🚆 🚕 🚲 ⛵ 🏠 🏫 ⛪ 🏢 📚 📖 ✏️ 📝 🎒 💻 📱 🎧 🎤 🎵 🎶 🎸 🎹 🎬 📷 🎮 ⚽ 🏀 🏐 🥊 🏋️ 🇧🇷 🇺🇸 🇬🇧 🇨🇦 🇦🇺 🇮🇪']];
  var RAP = ['👍', '❤️', '😂', '😮', '😢', '🙏'];
  function usou(x) { var l = L.g('nv_emo', []).filter(function (y) { return y !== x; }); l.unshift(x); L.s('nv_emo', l.slice(0, 24)); }
  function emojis(box, fn) {
    var rec = L.g('nv_emo', []), k = rec.length > 7 ? 0 : 1; box.innerHTML = '<div class="ab" role="tablist">' + EMO.map(function (g, i) { return i || rec.length ? '<button type="button" role="tab" data-k="' + i + '" aria-label="' + T(g[1], g[2]) + '">' + ic(g[0]) + '</button>' : ''; }).join('') + '</div><div class="gr"></div>';
    var p = function () { [].forEach.call(box.querySelectorAll('.ab button'), function (b) { b.setAttribute('aria-selected', +b.dataset.k === k); }); var g = box.querySelector('.gr'); g.innerHTML = (k ? EMO[k][3].split(' ') : rec).map(function (x) { return '<button type="button" data-e="' + E(x) + '">' + E(x) + '</button>'; }).join(''); g.scrollTop = 0; }; p();
    box.onclick = function (e) { var a = e.target.closest('[data-k]'), b = e.target.closest('[data-e]'); if (a) { k = +a.dataset.k; p(); } if (b) { usou(b.dataset.e); fn(b.dataset.e); } };
  }
  function painel(sim) {
    var p = el && el.querySelector('.cht-e'), b = el && el.querySelector('[data-ct="emo"]'); if (!p) return; if (sim === undefined) sim = p.hidden; if (p.hidden === !sim) return; p.hidden = !sim; if (b) { b.innerHTML = ic(sim ? 'teclado' : 'rosto'); b.setAttribute('aria-expanded', sim); } if (!sim) return; var t = el.querySelector('.cht-t'); if (toque) t.blur();
    emojis(p, function (x) { var i = t.selectionStart, f = t.selectionEnd; t.value = t.value.slice(0, i) + x + t.value.slice(f); t.selectionStart = t.selectionEnd = i + x.length; cresce(t); if (!toque) t.focus(); }); var m = el.querySelector('.cht-m'); m.scrollTop = m.scrollHeight;
  }

  /* ───────── camadas por cima (cada uma com o seu Voltar) ───────── */
  var CM = [];
  function camada(c, h) { var o = D.createElement('div'); o.className = 'cht-cm ' + c; o.setAttribute('data-notr', ''); o.classList.add('nv-cru'); o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.innerHTML = h; D.body.appendChild(o); CM.push(o); o.addEventListener('click', function (e) { if (e.target === o || e.target.closest('[data-ct="solta"]')) solta(o); }); requestAnimationFrame(function () { o.classList.add('on'); }); return o; }
  function solta(o) { o = o || CM[CM.length - 1]; var i = CM.indexOf(o); if (i < 0) return; CM.splice(i, 1); if (o.aoSoltar) o.aoSoltar(); o.remove(); }
  function camadas() { while (CM.length) solta(); }

  /* reagir, responder, copiar, apagar */
  function opcoes(x1) {
    var m = x1.m; if (!m || !m.id || m.apagada_em || S.blo[C.u]) return; var meu = m.de === S.eu.id, minha = (m.reacoes || {})[S.eu.id], ok = S.pes[C.u].pode; painel(false);
    var b = function (a, i, t, c) { return '<button type="button" data-a="' + a + '"' + (c ? ' class="' + c + '"' : '') + '>' + i + t + '</button>'; };
    var o = camada('cht-ac' + (meu ? ' me' : ''), '<button type="button" class="x cht-vs" data-ct="solta">' + T('Voltar', 'Back') + '</button><div class="bx">' + (ok ? '<div class="rp">' + RAP.map(function (e) { return '<button type="button" data-r="' + e + '"' + (minha === e ? ' class="on" aria-pressed="true"' : '') + '>' + e + '</button>'; }).join('') + '<button type="button" class="ms" data-a="mais" aria-label="' + T('Mais emojis', 'More emojis') + '">' + ic('mais1') + '</button></div>' : '') + '<div class="cp"></div><div class="mn">' + (ok ? b('resp', ip('resp'), T('Responder', 'Reply')) : '') + (m.texto ? b('copia', ip('copia'), T('Copiar', 'Copy')) : '') + (meu ? b('apaga', ic('lixo'), T('Apagar pra todos', 'Delete for everyone'), 'r') : '') + '</div></div>');
    var bal = x1.querySelector('.cht-b'), cp = bal.cloneNode(true), cv = bal.querySelector('canvas'); if (cv) { var c2 = cp.querySelector('canvas'); c2.getContext('2d').drawImage(cv, 0, 0); } var cx = o.querySelector('.cp'); cx.appendChild(cp); cores(cx);
    var q = o.querySelector('.bx'), r = bal.getBoundingClientRect(); cp.style.width = Math.ceil(r.width + 1) + 'px'; var H = innerHeight, topo = Math.min(Math.max(12, r.top - (ok ? q.querySelector('.rp').offsetHeight + 8 : 0)), Math.max(12, H - q.offsetHeight - 12)); q.style.top = topo + 'px'; if (meu) q.style.right = Math.max(10, innerWidth - r.right) + 'px'; else q.style.left = Math.max(10, r.left) + 'px';
    o.querySelector('.bx').onclick = function (e) {
      var k = e.target.closest('[data-r]'), a = e.target.closest('[data-a]'); if (k) { solta(o); return reage(m, k.dataset.r); } if (!a) { if (!e.target.closest('.cp')) return; return solta(o); } a = a.dataset.a;
      if (a === 'mais') { q.classList.add('em'); q.querySelector('.rp').remove(); q.querySelector('.mn').remove(); var z = D.createElement('div'); z.className = 'cht-e'; q.appendChild(z); emojis(z, function (y) { solta(o); reage(m, y); }); q.style.top = Math.max(12, Math.min(topo, H - q.offsetHeight - 12)) + 'px'; return; }
      if (a === 'apaga' && !e.target.closest('[data-a]').dataset.ok) { var y = e.target.closest('[data-a]'); y.dataset.ok = 1; y.lastChild.nodeValue = T('Tocar de novo pra apagar', 'Tap again to delete'); return; } solta(o);
      if (a === 'resp') respo(m); if (a === 'copia' && navigator.clipboard) navigator.clipboard.writeText(m.texto).then(function () { if (W.toast) toast(T('Copiado', 'Copied'), '#12805c'); }, function () {}); if (a === 'apaga') apaga(m);
    };
  }
  async function reage(m, e) {
    var a = Object.assign({}, m.reacoes), n = a[S.eu.id] === e ? '' : e; if (n) { m.reacoes = Object.assign({}, a); m.reacoes[S.eu.id] = n; usou(n); } else { m.reacoes = Object.assign({}, a); delete m.reacoes[S.eu.id]; } troca(m.id);
    var x = el.querySelector('.cht-x1[data-id="' + m.id + '"] .cht-re'); if (x && n) x.classList.add('pop'); try { await rpc('chat_reagir', { msg: m.id, emoji: n }); } catch (z) { m.reacoes = a; if (C && C.m[m.id]) troca(m.id); aviso(T('A reação não foi. Tenta de novo.', 'The reaction was not sent. Try again.')); }
  }
  async function apaga(m) { var f = m.tipo === 'img' && m.midia; try { await rpc('chat_apagar', { msg: m.id }); if (f) { sb().storage.from('chat').remove([f]).then(function () {}, function () {}); if (W.caches) caches.open(CX()).then(function (c) { c.delete('/__chat/' + f); }); } m.apagada_em = new Date().toISOString(); m.texto = m.midia = null; m.reacoes = {}; if (C && C.m[m.id]) troca(m.id); lista(); } catch (e) { aviso(T('Não consegui apagar. Tenta de novo.', 'Could not delete it. Try again.')); } }

  /* bloquear */
  function mais(b) { var id = C.u, s = S.blo[id], r = b.getBoundingClientRect(), o = camada('cht-ac', '<button type="button" class="x cht-vs" data-ct="solta">' + T('Voltar', 'Back') + '</button><div class="bx" style="top:' + (r.bottom + 6) + 'px;right:' + Math.max(10, innerWidth - r.right) + 'px"><div class="mn"><button type="button" data-a="p">' + ic('pessoa') + T('Ver perfil', 'See profile') + '</button><button type="button" data-a="b" class="' + (s ? '' : 'r') + '">' + ic('proibido') + (s ? T('Desbloquear', 'Unblock') : T('Bloquear', 'Block')) + '</button></div></div>'); o.querySelector('.bx').onclick = function (e) { var a = e.target.closest('[data-a]'); if (!a) return; if (a.dataset.a === 'p') { solta(o); return perfil(); } if (!s && !a.dataset.ok) { a.dataset.ok = 1; a.lastChild.nodeValue = T('Tocar de novo pra bloquear', 'Tap again to block'); return; } solta(o); bloqueia(!s); }; }
  async function bloqueia(sim) { var id = C.u; try { await rpc('chat_bloquear', { p_quem: id, p_sim: sim }); if (sim) S.blo[id] = 1; else delete S.blo[id]; if (C && C.u === id) barra(); lista(); } catch (e) { aviso(T('Não consegui agora. Tenta de novo.', 'Could not do it now. Try again.')); } }
  function perfil() { var id = C && C.u; if (!id || !NV.pessoa) return; fechar(); NV.pessoa(id); }

  /* ───────── fundo e cores: muda na hora, vale nos outros aparelhos ───────── */
  function cores(e) { var d = DELE[G.dele] || DELE.branco; e.style.setProperty('--meu', MEU[G.meu] || MEU.verde); e.style.setProperty('--dele', d[0]); e.style.setProperty('--delet', d[1] ? '#13203b' : '#fff'); e.style.setProperty('--deleh', d[1] ? 'rgba(19,32,59,.66)' : 'rgba(255,255,255,.74)'); }
  async function gosto() { if (!el) return; cores(el); var f = String(G.fundo || 'marinho'), p = el.querySelector('.cht-p'), ft = f.indexOf('foto:') === 0; p.dataset.f = ft ? 'foto' : FUNDO[f] ? f : 'marinho'; if (!ft) return p.style.removeProperty('--foto'); var u = await arquivo(f.slice(5)); if (el && G.fundo === f && u) p.style.setProperty('--foto', 'url("' + u + '")'); }
  var tg = 0; function guarda() { clearTimeout(tg); tg = setTimeout(function () { sb().from('mi_chat_gosto').upsert({ user_id: S.eu.id, dados: G }).then(function (r) { if (r.error) aviso(T('Não consegui guardar o visual.', 'Could not save the look.')); }); }, 600); }
  function personaliza() {
    var bol = function (k, l, a) { return '<div class="bo" role="radiogroup" aria-label="' + a + '">' + Object.keys(l).map(function (c) { var v = l[c]; return '<button type="button" role="radio" data-g="' + k + '" data-v="' + c + '" aria-checked="' + (G[k] === c) + '" aria-label="' + T(NCOR[c][0], NCOR[c][1]) + '" style="--c:' + (v[0].length > 1 ? v[0] : v) + '"></button>'; }).join('') + '</div>'; };
    var o = camada('cht-gs', '<div class="bx"><div class="tp"><button type="button" class="cht-i x" data-ct="solta" aria-label="' + T('Voltar', 'Back') + '">' + ic('esq') + '</button><h2>' + T('Fundo e cores', 'Background and colors') + '</h2></div><div class="mo cht-p"><div class="cht-w"><div class="cht-x1"><div class="cht-k"><div class="cht-b"><span class="t">Hey! How was class?</span></div></div></div><div class="cht-x1 me"><div class="cht-k"><div class="cht-b"><span class="t">Awesome. I got it all!</span></div></div></div></div></div><h3>' + T('Fundo', 'Background') + '</h3><div class="fu" role="radiogroup" aria-label="' + T('Fundo', 'Background') + '">' + Object.keys(FUNDO).map(function (f) { return '<button type="button" role="radio" class="cht-p" data-f="' + f + '" data-g="fundo" data-v="' + f + '" aria-checked="' + (G.fundo === f) + '"><span>' + T(FUNDO[f][0], FUNDO[f][1]) + '</span></button>'; }).join('') + '<button type="button" class="ft" data-g="foto" aria-checked="' + (String(G.fundo).indexOf('foto:') === 0) + '">' + ic('imagem') + '<span>' + T('Minha foto', 'My photo') + '</span></button></div><h3>' + T('Meus balões', 'My bubbles') + '</h3>' + bol('meu', MEU, T('Meus balões', 'My bubbles')) + '<h3>' + T('Balões da outra pessoa', "The other person's bubbles") + '</h3>' + bol('dele', DELE, T('Balões da outra pessoa', "The other person's bubbles")) + '<input type="file" accept="image/*" hidden></div>');
    var mo = o.querySelector('.mo'), pin = function () { cores(o); var p = el.querySelector('.cht-p'); mo.dataset.f = p.dataset.f; mo.style.setProperty('--foto', p.style.getPropertyValue('--foto')); [].forEach.call(o.querySelectorAll('[data-g]'), function (b) { b.setAttribute('aria-checked', b.dataset.g === 'foto' ? String(G.fundo).indexOf('foto:') === 0 : G[b.dataset.g] === b.dataset.v); }); }, f = o.querySelector('input'); pin();
    o.querySelector('.bx').addEventListener('click', function (e) { var b = e.target.closest('[data-g]'); if (!b) return; if (b.dataset.g === 'foto') return f.click(); var a = G.fundo; G[b.dataset.g] = b.dataset.v; tira(a); gosto(); pin(); guarda(); });
    f.onchange = async function () { var x = f.files[0]; f.value = ''; if (!x) return; try { var r = await reduz(x, 1400, .62), c = S.eu.id + '/fundo-' + Date.now().toString(36) + (r.blob.type === 'image/webp' ? '.webp' : '.jpg'), up = await sb().storage.from('chat').upload(c, r.blob, { contentType: r.blob.type, cacheControl: '60' }); if (up.error) throw up.error; urls[c] = URL.createObjectURL(r.blob); var a = G.fundo; G.fundo = 'foto:' + c; tira(a); await gosto(); pin(); guarda(); } catch (e) { aviso(T('Não consegui usar essa foto.', 'Could not use this photo.')); } };
  }
  function tira(f) { if (String(f).indexOf('foto:') === 0 && f !== G.fundo) sb().storage.from('chat').remove([f.slice(5)]); }   // a foto de fundo antiga não fica ocupando espaço

  /* ───────── toques ───────── */
  D.addEventListener('click', function (e) {
    if (!el) return; var b = e.target.closest('.cht [data-ct]'); if (!b) return; var a = b.dataset.ct, x = b.closest('.cht-x1');
    if (a === 'fecha') return fechar(); if (a === 'lista') { sair(); el.dataset.v = 'lista'; vazio(); return lista(); } if (a === 'papo') return papo(b.dataset.u); if (a === 'gosto') return personaliza(); if (a === 'mais') return mais(b); if (a === 'perfil') return perfil(); if (a === 'desblo') return bloqueia(false);
    if (a === 'emo') return painel(); if (a === 'img') return el.querySelector('.cht-fm input[type=file]').click(); if (a === 'semresp') return respo(null); if (a === 'fim') return fim(); if (a === 'op') return opcoes(x); if (a === 'denovo') return vai(x.m);
    if (a === 'gifs') { painel(false); return W.EBG_GIF && EBG_GIF.abrir(function (u) { var n = (String(u).match(/([\w-]+)\.webp$/) || [])[1]; if (!n || !C) return; var i = new Image(), f = function () { vai({ tipo: 'gif', midia: n, prop: i.naturalWidth ? i.naturalHeight / i.naturalWidth : 1 }); }; i.onload = i.onerror = f; i.src = 'nova/img/gifs/' + n + '.webp'; }); }
    if (a === 'gif') return anda(b); if (a === 'ver') { var m = x.m; if (m.url) camada('cht-vw', '<div class="tp"><button type="button" class="cht-i x" data-ct="solta" aria-label="' + T('Voltar', 'Back') + '">' + ic('esq') + '</button></div><img src="' + m.url + '" alt="' + T('Foto', 'Photo') + '" data-ct="solta">'); return; }
    if (a === 'vai') { var v = el.querySelector('.cht-x1[data-id="' + b.dataset.m + '"]'); if (v) { v.scrollIntoView({ block: 'center', behavior: calmo() ? 'auto' : 'smooth' }); v.classList.add('luz'); setTimeout(function () { v.classList.remove('luz'); }, 1200); } }
  });
  /* segurar o balão (celular) ou botão direito (computador) */
  var sg = 0, px = 0, py = 0, segurou = 0;
  D.addEventListener('pointerdown', function (e) { if (!el || e.pointerType === 'mouse') return; var b = e.target.closest('.cht-p .cht-b'); if (!b || b.closest('.cht-cm')) return; px = e.clientX; py = e.clientY; clearTimeout(sg); sg = setTimeout(function () { segurou = Date.now(); if (navigator.vibrate) try { navigator.vibrate(8); } catch (x) {} opcoes(b.closest('.cht-x1')); }, 420); });
  ['pointerup', 'pointercancel'].forEach(function (t) { D.addEventListener(t, function () { clearTimeout(sg); }); }); D.addEventListener('pointermove', function (e) { if (Math.abs(e.clientX - px) + Math.abs(e.clientY - py) > 12) clearTimeout(sg); }); D.addEventListener('scroll', function () { clearTimeout(sg); }, true);
  D.addEventListener('contextmenu', function (e) { if (!el) return; var b = e.target.closest('.cht-p .cht-b'); if (!b || b.closest('.cht-cm') || e.target.closest('a')) return; e.preventDefault(); if (Date.now() - segurou > 900 && !toque) opcoes(b.closest('.cht-x1')); });
  W.addEventListener('click', function (e) { if (segurou && Date.now() - segurou < 700 && e.target.closest && e.target.closest('.cht,.cht-cm')) { segurou = 0; e.preventDefault(); e.stopImmediatePropagation(); } }, true);   // o dedo que solta depois de segurar não conta como toque
  W.addEventListener('keydown', function (e) { if (!el || e.key !== 'Escape') return; e.stopImmediatePropagation(); var g = D.querySelector('.gf .gx'); if (g) return g.click(); if (CM.length) return solta(); var p = el.querySelector('.cht-e'); if (p && !p.hidden) return painel(false); if (C && C.resp) return respo(null); fechar(); }, true);
  /* os botões "Conversar" e "Conversas" que já existiam no perfil passam a abrir o chat */
  W.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-gp="conv"],[data-gp="convs"]'); if (!b || S.pode === null) return; e.preventDefault(); e.stopImmediatePropagation(); abrir(b.dataset.u); }, true);
  /* teclado do celular: a janela acompanha a parte visível da tela */
  function cabe() { if (!el || !W.visualViewport) return; var v = visualViewport; el.style.setProperty('--vh', Math.round(v.height) + 'px'); el.style.setProperty('--vt', Math.round(v.offsetTop) + 'px'); el.classList.toggle('tc', innerHeight - v.height > 120); var m = el.querySelector('.cht-m'); if (m && m.scrollHeight - m.scrollTop - m.clientHeight < 420) m.scrollTop = m.scrollHeight; }
  if (W.visualViewport) { visualViewport.addEventListener('resize', cabe); visualViewport.addEventListener('scroll', cabe); }
  D.addEventListener('visibilitychange', function () { if (D.hidden) return; estado(); if (C) { C.v = 0; if (S.ao) C.v = 8; puxa(); ler(); } });
  if (W._sb) _sb.auth.onAuthStateChange(function (ev, s) { if (ev === 'SIGNED_OUT' || (s && S.eu && s.user.id !== S.eu.id)) { if (S.canal) sb().removeChannel(S.canal); fechar(); limpa(true); S.canal = S.eu = null; S.pode = null; S.ao = 0; S.novas = 0; S.rasc = {}; urls = {}; [].forEach.call(D.querySelectorAll('.cht-bt'), function (b) { b.remove(); }); } if (s) setTimeout(estado, 3500); });
  setTimeout(estado, 4500); setInterval(function () { if (!S.ao || S.pode === null) estado(); }, 90000);
  new MutationObserver(function () { var h = D.querySelector('.prp-h'); if (h && !h.querySelector('.cht-bt')) botao(); }).observe(D.body, { attributes: true, attributeFilter: ['class'] });   // o topo do modo professor é desenhado depois
  NV.chat = { abrir: abrir, pode: function (id) { return S.pode && (!Object.keys(S.pes).length || !!(S.pes[id] || {}).pode); }, ligado: function () { return S.pode !== null; }, novas: function () { return S.novas; }, pessoas: function () { return S.pode && !Object.keys(S.pes).length ? rpc('chat_pessoas').then(function (l) { (l || []).forEach(function (p) { S.pes[p.user_id] = p; }); }, function () {}) : Promise.resolve(); } };
})();
