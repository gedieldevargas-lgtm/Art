/* ÁREA NOVA · versão do aluno (diretrizes do Gediel de 24/12, 20h24): "Onde você está agora?", checklist e tarefa aberta. */
(function () {
  'use strict';
  var D = document, W = window, NV = W.NV, ic = NV.ic, svg = NV.svg, $ = function (id) { return D.getElementById(id); }, C = W.NVC || { lugares: {} };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var LS = { get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  var limpa = function (t) { return String(t || '').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').replace(/\s+/g, ' ').trim(); };
  var marca = function (n) { var m = (W.NVMARCA || {})[n]; return m ? '<i class="nvi" aria-hidden="true"><svg viewBox="0 0 24 24" style="fill:' + m[1] + '"><path d="' + m[0] + '"/></svg></i>' : ''; };
  var foto = function (k) { return 'nova/img/' + (C.lugares[k] || 'c-casa') + '.webp'; };
  var calmo = W.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  NV.marca = marca;

  /* ───────── 1. Onde você está agora? + quantos minutos ─────────
     Por baixo continua a pergunta da plataforma: aqui a gente troca a tela e, na escolha, toca no botão original dela. */
  var VALE = 2 * 36e5, passo = null;   // respondeu há menos de 2 horas: não pergunta de novo
  function recente() { return Date.now() - LS.get('nv_onde', 0) < VALE; }
  /* devolve true quando a tela nova assume; false = pula a pergunta, como quem só veio olhar */
  function assumir(e) {
    if (e.querySelector('.nv-on')) return true; if (W.NVR && NVR.trancado('maratona')) return false;
    var c = e.querySelector('.mi-ctx'), t = e.querySelector('.mi-tmg');
    if (c) { if (recente()) return ja(); lugar(e, c); return true; }
    if (t) { if (!passo && recente()) return ja(); tempo(e, t); return true; }
    return false;
  }
  /* já escolheu há pouco: não pergunta de novo, mas também entra pelo Checklist (quem tocou em "Agora não" entra pelo Início) */
  function ja() { var x = LS.get('mi_ctx', {}), d = new Date(), h = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); if (x.k && x.d === h && !LS.get('nv_pulou', 0)) vai = Date.now(); return false; }
  function caixa(e, h, cl) { var o = D.createElement('div'); o.className = 'nv-on ' + (cl || ''); o.innerHTML = h; e.appendChild(o); e.scrollTop = 0; return o; }
  function lugar(e, c) {
    var sm = $('mi-som'); if (sm) sm.remove();   // o botão de som da tela antiga se repinta sem parar
    var l = [].map.call(c.querySelectorAll('[data-ent="ctx"]'), function (b) { var pt = b.querySelector('.pt'), lb = b.querySelector('.lb'); return { k: b.dataset.k, t: (lb || pt || b).textContent.trim() }; });
    var o = caixa(e, '<h1>Onde você está agora?</h1><div class="on-est" role="listbox" aria-label="Onde você está agora?">' + l.map(function (x) { return '<button type="button" role="option" class="on-b" data-k="' + E(x.k) + '"><span class="ph" style="background-image:url(' + foto(x.k) + ')"></span><b>' + E(x.t) + '</b></button>'; }).join('') + '</div><button type="button" class="on-p">Agora não</button>', 'on-l');
    var r = o.querySelector('.on-est'), bs = [].slice.call(r.querySelectorAll('.on-b')), q = false;
    function cresce() { q = false; var m = r.scrollLeft + r.clientWidth / 2; bs.forEach(function (b) { var d = Math.min(1, Math.abs(b.offsetLeft + b.offsetWidth / 2 - m) / (b.offsetWidth * 1.25)); b.style.setProperty('--z', (1 - d * .34).toFixed(3)); b.style.setProperty('--o', (1 - d * .5).toFixed(3)); }); }
    r.addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(cresce); } }, { passive: true });
    requestAnimationFrame(function () { var h = new Date().getHours(), ini = h < 8 ? 'Acabei de acordar' : h >= 22 ? 'Prestes a dormir' : 'Em Casa', a = bs.filter(function (b) { return b.dataset.k === ini; })[0] || bs[0]; if (a) r.scrollLeft = a.offsetLeft + a.offsetWidth / 2 - r.clientWidth / 2; cresce(); arrasta(r); });
    o.addEventListener('click', function (ev) {
      if (r.dataset.arr) return;
      if (ev.target.closest('.on-p')) { LS.set('nv_onde', Date.now()); passo = null; vai = 0; LS.set('nv_pulou', 1); o.remove(); e.classList.add('nv-pula'); return toque(e, '[data-ent="ctx"][data-k=""]'); }
      var b = ev.target.closest('.on-b'); if (!b || o.dataset.foi) return; o.dataset.foi = 1; b.setAttribute('aria-selected', 'true');
      var s = b.querySelector('.ph').getBoundingClientRect(); passo = { k: b.dataset.k, x: s.left + s.width / 2, y: s.top + s.height / 2, w: s.width }; o.classList.add('foi'); b.classList.add('eu');
      try { navigator.vibrate && navigator.vibrate(12); } catch (x) {}
      setTimeout(function () { toque(e, '[data-ent="ctx"][data-k="' + passo.k.replace(/"/g, '\\"') + '"]'); }, calmo ? 60 : 620);
    });
  }
  function toque(e, q) { var b = e.querySelector('.mi-ent-box ' + q) || e.querySelector(q); if (b) b.click(); }
  /* no computador a fileira também anda arrastando com o mouse */
  function arrasta(r) {
    var x = null, s = 0; r.addEventListener('mousedown', function (e) { x = e.clientX; s = r.scrollLeft; r.style.scrollSnapType = 'none'; e.preventDefault(); });
    W.addEventListener('mousemove', function (e) { if (x === null) return; if (Math.abs(e.clientX - x) > 6) r.dataset.arr = 1; r.scrollLeft = s - (e.clientX - x); }); W.addEventListener('mouseup', function () { if (x === null) return; x = null; r.style.scrollSnapType = ''; setTimeout(function () { delete r.dataset.arr; }, 30); });
  }
  NV.arrasta = arrasta;
  function tempo(e, t) {
    var l = [].map.call(t.querySelectorAll('[data-tm]'), function (b) { return { m: +b.dataset.tm, on: b.classList.contains('on') }; }), at = l.map(function (x) { return x.on; }).indexOf(true); if (at < 0) at = 2;
    var o = caixa(e, (passo ? '<span class="on-f" style="background-image:url(' + foto(passo.k) + ')"></span>' : '') + '<h1>Quantos minutos você tem?</h1><div class="on-roda"><i></i><div class="rl" tabindex="0" role="listbox" aria-label="Minutos">' + l.map(function (x) { return '<div role="option" data-m="' + x.m + '">' + x.m + '</div>'; }).join('') + '</div><span>min</span></div><button type="button" class="nv-btn on-ok">Montar meu checklist</button>', 'on-t');
    var r = o.querySelector('.rl'), it = [].slice.call(r.children), H = 0, sel = at, q = false;
    function pinta() { q = false; H = it[0].offsetHeight; var c = r.scrollTop / H; it.forEach(function (x, i) { var d = Math.min(2, Math.abs(i - c)); x.style.opacity = 1 - d * .4; x.style.transform = 'scale(' + (1 - d * .22) + ')'; }); var n = Math.max(0, Math.min(it.length - 1, Math.round(c))); if (n !== sel) { sel = n; try { navigator.vibrate && navigator.vibrate(5); } catch (x) {} } it.forEach(function (x, i) { x.setAttribute('aria-selected', i === sel); }); }
    r.addEventListener('scroll', function () { if (!q) { q = true; requestAnimationFrame(pinta); } }, { passive: true });
    r.addEventListener('click', function (ev) { var x = ev.target.closest('[data-m]'); if (x) r.scrollTo({ top: it.indexOf(x) * it[0].offsetHeight, behavior: calmo ? 'auto' : 'smooth' }); });
    r.addEventListener('keydown', function (ev) { var d = ev.key === 'ArrowDown' ? 1 : ev.key === 'ArrowUp' ? -1 : 0; if (d) { ev.preventDefault(); r.scrollTo({ top: Math.max(0, sel + d) * it[0].offsetHeight }); } });
    var y = null, s0 = 0; r.addEventListener('mousedown', function (ev) { y = ev.clientY; s0 = r.scrollTop; r.style.scrollSnapType = 'none'; }); W.addEventListener('mousemove', function (ev) { if (y !== null) r.scrollTop = s0 - (ev.clientY - y); }); W.addEventListener('mouseup', function () { if (y !== null) { y = null; r.style.scrollSnapType = ''; } });
    requestAnimationFrame(function () { r.scrollTop = at * it[0].offsetHeight; pinta(); });
    o.querySelector('.on-ok').addEventListener('click', function () { if (o.dataset.foi) return; o.dataset.foi = 1; LS.set('nv_onde', Date.now()); passo = null; vai = Date.now(); LS.set('nv_pulou', 0); o.classList.add('foi'); setTimeout(function () { toque(e, '[data-tm="' + l[sel].m + '"]'); }, calmo ? 0 : 220); });
  }
  var vai = 0;   // marcado quando a pessoa termina de escolher: a tela seguinte é o Checklist, não o Início
  W.NVONDE = { assumir: assumir, pronto: function () { var x = vai && Date.now() - vai < 8000; vai = 0; return !!x; } };

  /* ───────── 2. checklist: sem o aviso dos 30 minutos ───────── */
  function semAviso() { [].forEach.call(D.querySelectorAll('#mi-inicio .mi-ini.beg'), function (x) { var b = x.querySelector('b'); if (b && /Aula fica pra quando/.test(b.textContent)) x.remove(); }); }
  var pm = $('pane-maratona'); if (pm) { new MutationObserver(semAviso).observe(pm, { childList: true, subtree: true }); semAviso(); }

  /* ───────── 3. tarefa aberta: diz o que fazer e já traz tudo dentro ───────── */
  var SPOT = '3hcF84KR80VqykVNeJy4x5';
  var spot = function () { return '<iframe class="tf-sp" title="Músicas em inglês" src="https://open.spotify.com/embed/playlist/' + SPOT + '?theme=0" allow="autoplay; encrypted-media; fullscreen" loading="lazy"></iframe>'; };
  var campo = function (n, ph, v, alto) { return alto ? '<textarea class="tf-in" data-tfi="' + n + '" rows="4" lang="en" autocapitalize="sentences" placeholder="' + E(ph) + '">' + E(v || '') + '</textarea>' : '<input class="tf-in" data-tfi="' + n + '" type="text" lang="en" autocomplete="off" placeholder="' + E(ph) + '" value="' + E(v || '') + '">'; };
  var campos = function (l) { return '<div class="tf-cs">' + l.map(function (x, i) { return campo(i, x); }).join('') + '</div>'; };
  var relogio = function (m) { return '<button type="button" class="tf-tm" data-tft="' + Math.round(m * 60) + '"><span class="nv-ring" style="--p:0%"><em>' + (m < 1 ? '30s' : m + ':00') + '</em></span><b>Contar o tempo</b></button>'; };
  var copia = function (tx, rot) { return '<button type="button" class="tf-b" data-tfc="' + E(tx) + '">' + ic('lista') + '<span>' + (rot || 'Copiar') + '</span></button>'; };
  var TEXTOS = [
    ['Maria is a doctor. She works in a hospital in the center of the city. In the morning she drinks chocolate and listens to classical music. Her family is very important.', 'doctor hospital center city classical music family important chocolate'],
    ['This hotel is perfect for a romantic vacation. It has an elegant restaurant, a modern bar and a tropical garden. The service is excellent and the location is ideal.', 'hotel perfect romantic elegant restaurant modern bar tropical service excellent location ideal'],
    ['Our company needs a new project. The director wants a simple solution and a positive result. We have a conference in October to present the final version.', 'company project director simple solution positive result conference october present final version'],
    ['The museum has an incredible collection of modern art. The entrance is free for students. My favorite part is the history of music and photography.', 'museum incredible collection modern art entrance students favorite part history music photography']
  ];
  function caca(d) { var t = TEXTOS[d % TEXTOS.length], ok = ' ' + t[1] + ' '; return '<p class="tf-txt" data-cg="0">' + t[0].split(' ').map(function (w) { var k = w.toLowerCase().replace(/[^a-z]/g, ''); return '<span class="' + (ok.indexOf(' ' + k + ' ') >= 0 ? 'cg' : '') + '" data-tfw="' + k + '">' + E(w) + '</span>'; }).join(' ') + '</p><p class="tf-pl"><b>0</b> de 5</p>'; }
  /* f = o que fazer, numa frase. b = o que a tarefa já entrega pronto. x = as frases com ouvir e treinar */
  var G = {
    frase1: { t: 'Frase pra usar agora', f: 'Ouça, repita em voz alta e use essa frase ainda hoje.', x: 1 },
    ouvir30: { t: '30 segundos de música', f: 'Dê o play e tente pescar 1 palavra que você conhece.', b: function () { return spot() + relogio(.5); } },
    nomear: { t: '3 coisas aqui perto', f: 'Ache essas 3 coisas aí perto, aponte e diga o nome em inglês.', x: 1 },
    grupo: { t: 'Recado em inglês', f: 'Copie esse recado e mande no grupo ou pra um amigo.', x: 1, b: function (t, x) { return x[0] ? copia(x[0].en, 'Copiar o recado') + '<a class="tf-b" href="https://wa.me/?text=' + encodeURIComponent(x[0].en) + '" target="_blank" rel="noopener">' + marca('whatsapp') + '<span>Mandar no WhatsApp</span></a>' : ''; } },
    story: { t: 'Story em inglês', f: 'Tire uma foto agora e poste no story com essa frase.', x: 1, b: function (t, x) { return x[0] ? copia(x[0].en, 'Copiar a frase') : ''; } },
    comentar: { t: 'Comentário em inglês', f: 'Entre numa aula que você já viu e deixe esse comentário.', x: 1, b: function (t, x) { return x[0] ? copia(x[0].en, 'Copiar o comentário') : ''; } },
    chatgpt5: { t: '5 minutos com a IA', f: 'Copie, cole na IA e ligue o modo de voz. Ela pergunta, você responde falando.', semLink: 1, b: function () { return copia('@prompt:q1', 'Copiar o prompt') + '<div class="tf-2"><a class="tf-b" href="https://chatgpt.com/" target="_blank" rel="noopener">' + marca('gpt') + '<span>ChatGPT</span></a><a class="tf-b" href="https://claude.ai/new" target="_blank" rel="noopener">' + marca('claude') + '<span>Claude</span></a></div>'; } },
    perguntaFam: { t: 'Pergunte em inglês', f: 'Faça essa pergunta pra alguém aí da sua casa.', x: 1, so1: 1 },
    frase1esc: { t: 'Escreva sua frase', f: 'Escreva a sua versão, trocando o final da frase.', x: 1, so1: 1, b: function (t, x) { return campo(0, 'Sua frase em inglês'); } },
    orar: { t: 'Oração em inglês', f: 'Ouça a frase e ore com ela em inglês, no seu ritmo.', x: 1 },
    frases3: { t: 'Frases úteis', f: 'Ouça cada frase e repita. Depois treine falando.', x: 1 },
    musica: { t: '1 música em inglês', f: 'Dê o play e toque nas palavras que você ouvir.', b: function () { return spot() + '<div class="tf-ch">' + 'love you heart time night day way life never always want know'.split(' ').map(function (w) { return '<button type="button" data-tfx lang="en">' + w + '</button>'; }).join('') + '</div>'; } },
    cantar: { t: 'Cante o refrão', f: 'Dê o play, espere o refrão e cante junto. Pode errar.', b: function () { return spot(); } },
    narrar: { t: 'Narre o que você faz', f: 'Diga essas frases em voz alta enquanto faz as suas coisas.', x: 1 },
    jogo: { f: 'Jogue uma rodada inteira.' },
    cognatos: { t: 'Palavras parecidas', f: 'Leia o texto e toque em 5 palavras que parecem português.', semLink: 1, b: function (t, x, d) { return caca(d); } },
    versiculo: { f: 'Ouça o versículo e leia em voz alta 2 vezes.', x: 1 },
    diario: { t: '3 frases do seu dia', f: 'Complete as 3 frases sobre o seu dia.', b: function (t) { return campos(((t.sub || '').replace(/^.*?:\s*/, '')).split(' · ').map(function (x) { return x; })); } },
    objetos6: { t: '6 palavras daqui', f: 'Ouça cada palavra e procure a coisa aí perto de você.', x: 1 },
    shadow: { t: 'Fale junto', f: 'Ouça e fale junto, imitando o ritmo da voz.', b: function () { return meus(4); } },
    pod: { t: 'Podcast', f: 'Escolha 1 episódio, dê o play e escreva 1 coisa que você entendeu.', tempo: 1, b: function () { return campo(0, 'O que você entendeu? Pode ser em português'); } },
    noticia: { t: '1 notícia curta', f: 'Leia 1 notícia curta e anote 3 palavras novas.', b: function () { return campos(['Palavra 1', 'Palavra 2', 'Palavra 3']); } },
    emailTrab: { t: '1 e-mail em inglês', f: 'Complete o e-mail com algo do seu trabalho.', b: function () { return campo(0, '', 'Hi, \n\nI will send the ______ today.\nCan you check it, please?\n\nThanks!', 1); } },
    video4: { t: '1 vídeo curto', f: 'Assista 1 vídeo com legenda em inglês e anote 1 palavra nova.', b: function () { return campo(0, 'Palavra nova'); } },
    serie: { t: '1 cena de série', f: 'Assista 1 cena com áudio e legenda em inglês. Anote 2 frases que você gostou.', tempo: 1, b: function () { return campos(['Frase 1', 'Frase 2']); } },
    diario5: { t: '5 frases da semana', f: 'Complete 5 frases sobre a sua semana.', b: function () { return campos(['This week I…', 'I want to…', 'I learned…', 'I felt…', 'Next week I will…']); } },
    ensinar: { t: 'Ensine 3 palavras', f: 'Ensine essas 3 palavras pra alguém de casa. Peça pra pessoa repetir.', x: 1 },
    aula: { t: 'Aula de hoje', f: 'Assista a aula e faça a prática logo embaixo do vídeo.' },
    fala: { t: 'Treinar falando', f: 'Toque no microfone e fale. O treino dá a nota e marca a tarefa sozinho.' },
    idioma: { t: 'Celular em inglês', f: 'Troque o idioma do seu celular pra inglês. Leva 1 minuto.' }
  };
  G.storyFam = G.story; G.frases4 = G.frases3; G.podcast5c = G.podcast10 = G.podcast15 = G.pod; G.jogoImagem = G.jogoOuvir = G.jogoFlash = G.jogoComplete = G.jogoMonta = G.jogo;
  function meus(n) { var l = []; try { l = EBG_TREINO.minhas().filter(function (x) { return x.en.split(' ').length > 2; }); } catch (e) {} if (l.length < n) l = [{ en: 'How are you doing today?', pt: 'Como você está hoje?' }, { en: "I'm learning English every day.", pt: 'Estou aprendendo inglês todo dia.' }, { en: 'Can you say that again, please?', pt: 'Pode repetir, por favor?' }, { en: 'See you tomorrow!', pt: 'Até amanhã!' }]; var i = new Date().getDate() % Math.max(1, l.length - n + 1); return cartoes(l.slice(i, i + n)); }
  function cartoes(l) { return l.length ? '<div class="tf-fr" data-tffr="' + E(JSON.stringify(l.map(function (x) { return [x.en, x.pt || '']; }))) + '">' + l.map(function (x) { return '<button type="button" class="tf-f" data-tfo="' + E(x.en) + '"><span><b lang="en">' + E(x.en) + '</b>' + (x.pt ? '<small>' + E(x.pt) + '</small>' : '') + '</span>' + ic('som', 1) + '</button>'; }).join('') + '</div>' : ''; }
  function tipo(t, inf) {
    var id = t._id; if (id && (G[id] || t._g)) return id; var l = ((inf && inf.links) || []).map(function (x) { return x.u; }).join(' '), T = (t.title || '') + ' ' + (t.sub || '');
    if (/#fala/.test(l)) return 'fala'; if (/#aula:/.test(l)) return 'aula'; if (/#jogo/.test(l)) return 'jogo'; if (/#prompts/.test(l)) return 'chatgpt5'; if (/palavras que (você já conhece|parecem)/i.test(T)) return 'cognatos'; if (/podcast/i.test(T)) return 'pod'; if (/m[uú]sica|louvor|playlist/i.test(T) && !/cantar/i.test(T)) return 'musica'; return '';
  }
  function frases(t, inf) {
    if (t._fr) return t._fr.slice(); var l = []; try { l = EBG_TREINO.daTarefa(t); } catch (e) {}   // _fr: frases do nível (nova/nivel.js)
    if (t._id === 'nomear' && inf) { l = []; String(inf.steps[1] || '').split(' · ').forEach(function (x) { var m = x.match(/^(.+?) \((.+)\)$/); if (m) l.push({ en: m[1], pt: m[2] }); }); }
    if ((t._id === 'grupo' || t._id === 'perguntaFam') && l[0] && !l[0].pt) l[0].pt = t.sub || ''; return l;
  }
  var ROT = { aula: 'Assistir a aula', jogo: 'Jogar agora', fala: 'Começar o treino', pod: 'Abrir os episódios', noticia: 'Escolher a notícia', video4: 'Escolher o vídeo', comentar: 'Abrir as aulas', versiculo: 'Abrir na Bíblia' };
  function abrir(key, i) {
    var t = (W.CTX_TASKS[key] || [])[i], bd = $('task-modal-body'); if (!t || !bd) return; var inf = t.info || (t.ref ? ((W.TASK_INFO || {})[t.ref[0]] || [])[t.ref[1]] : ((W.TASK_INFO || {})[key] || [])[i]), k = key === '_idioma' ? 'idioma' : tipo(t, inf), g = Object.assign({}, G[k], t._g), x = frases(t, inf), d = new Date().getDate(), chv = d + ':' + (t._id || limpa(t.title));
    if (g.so1) x = x.slice(0, 1);
    var ls = ((inf && inf.links) || []).filter(function () { return !g.semLink; }), h = '';
    $('task-modal-title').textContent = g.t || limpa(t.title);
    h += '<p class="tf-q">' + E(g.f || limpa(t.sub) || 'Siga os passos abaixo.') + '</p>';
    if (!g.f || k === 'idioma') h += '<ol class="tf-ol">' + ((inf && inf.steps) || []).filter(function (s) { return !/ = /.test(s) || !x.length; }).slice(0, 5).map(function (s) { return '<li>' + String(s).replace(/<(?!\/?(b|strong|i|em)\b)[^>]*>/g, '') + '</li>'; }).join('') + '</ol>';
    if (g.x || (!g.f && x.length)) h += cartoes(x);
    var princ = /^jogo/.test(k) || k === 'aula' || k === 'fala' || !!g.go, rk = /^jogo/.test(k) ? 'jogo' : /^pod/.test(k) ? 'pod' : k, antes = /^(pod|noticia|video4)$/.test(rk), meio = g.b ? g.b(t, x, d) : ''; if (!antes) h += meio;
    ls.forEach(function (l, n) { var u = l.u, r = n === 0 && ROT[rk] || limpa(l.t).replace(/^Abrir:\s*/, ''), yt = /youtube|youtu\.be/.test(u), sp = /spotify/.test(u); if (sp && /embed\/playlist/.test(h)) return;
      h += u.charAt(0) === '#' ? '<button type="button" class="tf-b' + (princ && !n ? ' go' : '') + '" data-tfl="' + E(u) + '">' + ic(k === 'fala' ? 'microfone' : 'play', 1) + '<span>' + E(r) + '</span></button>' : '<a class="tf-b" href="' + E(u) + '" target="_blank" rel="noopener">' + (yt ? marca('youtube') : sp ? marca('spotify') : ic('som')) + '<span>' + E(r) + '</span></a>'; });
    if (antes) h += meio;
    if (g.tempo && t._mn >= 1) h += relogio(t._mn);
    if ((g.x && x.length && k !== 'grupo' && k !== 'story' && k !== 'storyFam') || k === 'shadow') h += '<button type="button" class="tf-b" data-tftr>' + ic('microfone', 1) + '<span>Treinar falando</span></button>';
    if (inf && inf.quiz && inf.quiz.length) h += inf.quiz.map(function (q, qi) { return '<div class="quiz-q"><div class="qt">' + E(q.q) + '</div>' + q.a.map(function (a, ai) { return '<div class="quiz-opt" onclick="taskQuizPick(this,' + qi + ',' + ai + ',' + q.c + ')"><span class="letter">' + 'ABCD'[ai] + '</span><span>' + E(a) + '</span></div>'; }).join('') + '</div>'; }).join('');
    h += '<button type="button" class="nv-btn tf-ok' + (princ ? ' fr' : '') + '" onclick="taskDone()">' + ic('check') + '<span>Concluir</span></button>';
    bd.innerHTML = '<div class="tf" data-tfk="' + E(chv) + '">' + h + '</div>';
    var v = LS.get('nv_tf:' + chv, {}); [].forEach.call(bd.querySelectorAll('[data-tfi]'), function (c) { if (v[c.dataset.tfi] != null) c.value = v[c.dataset.tfi]; });
  }
  var ot = W.openTask; if (ot) W.openTask = function (key, i) { var r = ot.apply(this, arguments); try { abrir(key, i); } catch (e) { try { console.error('tarefa', e); } catch (x) {} } return r; };
  D.addEventListener('input', function (e) { var c = e.target.closest && e.target.closest('[data-tfi]'); if (!c) return; var k = 'nv_tf:' + c.closest('.tf').dataset.tfk, v = LS.get(k, {}); v[c.dataset.tfi] = c.value; LS.set(k, v); });
  function copiar(t) { var ok = function () { if (W.toast) toast('Copiado', '#10b981'); }; if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(ok, function () {}); var a = D.createElement('textarea'); a.value = t; D.body.appendChild(a); a.select(); try { D.execCommand('copy'); ok(); } catch (e) {} a.remove(); }
  NV.copiar = copiar; var tT = null;
  D.addEventListener('click', function (e) {
    var tf = e.target.closest('.tf'); if (!tf) return; var b;
    if ((b = e.target.closest('[data-tfo]'))) { [].forEach.call(tf.querySelectorAll('.tf-f.on'), function (x) { x.classList.remove('on'); }); b.classList.add('on'); return W.miFalar && miFalar(b.dataset.tfo); }
    if ((b = e.target.closest('[data-tfl]'))) { var u = b.dataset.tfl; closeTaskModal(); return W.miLink && miLink(u); }
    if ((b = e.target.closest('[data-tfc]'))) { var c = b.dataset.tfc; if (/^@prompt:/.test(c)) c = NV.prompt(c.slice(8)); b.classList.add('ok'); b.querySelector('span').textContent = 'Copiado'; return copiar(c); }
    if ((b = e.target.closest('[data-tfx]'))) return b.classList.toggle('on');
    if ((b = e.target.closest('[data-tfw]'))) { if (b.classList.contains('on')) return; b.classList.add(b.classList.contains('cg') ? 'on' : 'nao'); if (b.classList.contains('on')) { if (W.miFalar) miFalar(b.dataset.tfw); var n = tf.querySelectorAll('.tf-txt .on').length, p = tf.querySelector('.tf-pl b'); if (p) p.textContent = Math.min(5, n); if (n >= 5) tf.querySelector('.tf-pl').classList.add('ok'); } return; }
    if ((b = e.target.closest('[data-tftr]'))) { var l = JSON.parse(tf.querySelector('[data-tffr]').dataset.tffr).map(function (x) { return { en: x[0], pt: x[1] }; }), ct = W._curTask; closeTaskModal(); return EBG_TREINO.com(l, ct); }
    if ((b = e.target.closest('[data-tft]'))) {
      if (tT) { clearInterval(tT); tT = null; b.querySelector('b').textContent = 'Contar o tempo'; return; } var tot = +b.dataset.tft, f = Date.now() + tot * 1000, a = b.querySelector('.nv-ring'), m = b.querySelector('em'); b.querySelector('b').textContent = 'Contando';
      tT = setInterval(function () { if (!b.isConnected) { clearInterval(tT); tT = null; return; } var r = Math.max(0, Math.round((f - Date.now()) / 1000)); a.style.setProperty('--p', (100 - r / tot * 100) + '%'); m.textContent = Math.floor(r / 60) + ':' + ('0' + r % 60).slice(-2); if (!r) { clearInterval(tT); tT = null; b.classList.add('ok'); b.querySelector('b').textContent = 'Tempo feito'; } }, 250);
    }
  });
})();

/* o convite pra mandar foto ou GIF aparece uma vez, quando a lista inteira fica pronta (e não a cada tarefa marcada) */
(function () {
  var W = window, D = document, FIM = { classList: { contains: function () { return true; } } };
  function hoje() { return new Date().toISOString().slice(0, 10); }
  function guarda(k) { try { localStorage.setItem(k, '1'); } catch (e) {} }
  function calar(k, i) { try { _sb.auth.getSession().then(function (r) { var s = r.data.session; if (s) guarda('gm_pv_' + s.user.id + '_' + hoje() + '_' + k + '_' + i); }); } catch (e) {} }
  function completa(k) { var t = (W.CTX_TASKS || {})[k] || [], c = (W._ctxChecked || {})[k] || []; return t.length > 0 && t.every(function (x, i) { return c[i]; }); }
  function aberto(id) { var e = D.getElementById(id); return !!(e && (e.classList.contains('on') || e.classList.contains('open'))); }
  function pedir(k) {
    if (!k || !completa(k)) return; var f = 'nv_prova_' + hoje() + '_' + k, nk = '_fim ' + k; try { if (localStorage.getItem(f)) return; } catch (e) {} guarda(f);
    if (!CTX_TASKS[nk]) Object.defineProperty(CTX_TASKS, nk, { value: [{ icon: '✅', title: 'Checklist concluído' }], enumerable: false });
    var n = 0; setTimeout(function vez() { if (!completa(k)) { try { localStorage.removeItem(f); } catch (e) {} return; } if ((aberto('mi-festa') || aberto('mi-story') || D.querySelector('.gm-ov') || !W.chkMarTask._gm) && n++ < 1200) return setTimeout(vez, 500); W.chkMarTask(FIM, nk, 0); }, 1100);
  }
  (function instala() {
    var ant = W.chkMarTask, feita = W.taskDone; if (!ant) return setTimeout(instala, 200);
    W.chkMarTask = function (el, k, i) { if (el === FIM) return; calar(k, i); var r = ant.apply(this, arguments); pedir(k); return r; };
    if (feita) W.taskDone = function () { var q = W._curTask, r = feita.apply(this, arguments); if (q) pedir(q.key); return r; };
  })();
})();
