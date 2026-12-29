/* ÁREA NOVA · Prompts (24/12): tutorial só na primeira vez (depois fica num botão), e a tela já começa na prática: cria o prompt ou pega um pronto. */
(function () {
  'use strict';
  var W = window, D = document, P = W.EBG_PROMPTS || { cats: [], lista: [] }, NV = W.NV, ic = NV.ic, S = { cat: 'rapido', ab: null, min: 5, tx: '' };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var LV = { A1: 'A1 (iniciante): entendo só palavras e frases muito simples. Use perguntas curtíssimas, vocabulário básico e fale bem devagar.', A2: 'A2 (básico): me viro em situações simples do dia a dia. Use perguntas curtas, palavras comuns e fale devagar.', B1: 'B1 (intermediário): converso sobre assuntos conhecidos, mas travo com frequência. Use frases de tamanho médio e fale em velocidade normal-lenta.', B2: 'B2 (intermediário avançado): converso com certa fluência. Use perguntas mais elaboradas e fale em velocidade natural.', C1: 'C1 (avançado): converso com fluência. Use perguntas abertas e desafiadoras, em velocidade natural.', C2: 'C2 (proficiente): fluente. Desafie-me com nuances, expressões idiomáticas e velocidade nativa.' };
  function nivel() { var n = ''; try { n = MI_APP.eu().nivel; } catch (e) {} var m = String(n || '').match(/\b([ABC][12])\b/i); return m ? 'Meu nível de inglês: ' + LV[m[1].toUpperCase()] : 'Ainda não sei meu nível exato. Comece perguntando, em português, como eu me sinto falando inglês (do zero, básico, intermediário ou avançado) e ajuste a dificuldade a partir da minha resposta.'; }
  function monta(p) {
    return 'RESUMO DO ALUNO\n' + nivel() + '\n\n' + (p.cat === 'escrita' ? '' : 'COMO VAMOS PRATICAR (por voz, não por texto)\n1. Eu vou FALAR as respostas, usando o modo de voz. Não me peça pra escrever textos.\n2. Você FALA cada pergunta em inglês, devagar e com clareza.\n3. Logo depois, diga em português o que a pergunta significa, em uma frase curta, pra eu confirmar que entendi.\n4. Me ajude a responder: dê uma dica de como começar a frase em inglês (ex.: "comece com I usually..."), sem entregar a resposta pronta.\n5. Espere minha resposta falada. Depois corrija em UMA frase, repita a versão certa devagar e siga pra próxima pergunta.\n6. Se eu disser "não entendi", repita mais devagar e explique em português.\n\nA ATIVIDADE\n') + p.prompt;
  }
  var acha = function (id) { return P.lista.filter(function (x) { return x.id === id; })[0]; };
  NV.prompt = function (id) { var p = acha(id); return p ? monta(p) : ''; };
  function meu() { var t = S.tx.trim() || 'o meu dia a dia'; return monta({ prompt: 'Quero conversar em inglês sobre: ' + t + '. A conversa dura uns ' + S.min + ' minutos. Faça UMA pergunta por vez, sempre ligada a esse assunto, e use palavras que eu usaria de verdade nessa situação. No final, me diga 3 palavras novas que apareceram e 1 frase que eu posso melhorar.' }); }
  var IAS = '<a class="pr-ia" href="https://chatgpt.com/" target="_blank" rel="noopener">' + NV.marca('gpt') + 'ChatGPT</a><a class="pr-ia" href="https://claude.ai/new" target="_blank" rel="noopener">' + NV.marca('claude') + 'Claude</a>';
  function tutorial() {
    var o = D.createElement('div'); o.className = 'pr-tut'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'Como usar os prompts');
    o.innerHTML = '<div class="nv-gx"><h2>Como funciona</h2><ol><li>' + ic('lista') + '<b>Copie o prompt</b></li><li><span class="d">' + NV.marca('gpt') + NV.marca('claude') + '</span><b>Cole no ChatGPT ou no Claude</b></li><li>' + ic('microfone') + '<b>Ligue o modo de voz e responda falando</b></li></ol><button type="button" class="nv-btn" data-pr="entendi">Entendi</button></div>';
    D.body.appendChild(o); o.querySelector('button').focus({ preventScroll: true });
  }
  function card(p) { var on = S.ab === p.id; return '<div class="pr-c nv-gx' + (on ? ' on' : '') + '"><button type="button" class="tt" data-pr="ver:' + p.id + '" aria-expanded="' + on + '"><b>' + E(p.title) + '</b><small>' + p.minutes + ' min</small></button><button type="button" class="cp" data-pr="copiar:' + p.id + '" aria-label="Copiar">' + ic('lista') + '</button>' + (on ? '<p>' + E(p.subtitle) + '</p><pre>' + E(monta(p)) + '</pre>' : '') + '</div>'; }
  function render(el) {
    el = el || D.getElementById('pane-prompts'); if (!el) return; var sl = el.querySelector('.pr-cats'), x = sl ? sl.scrollLeft : 0;
    el.innerHTML = '<div class="pr"><div class="pr-hd"><h1 class="nv-h1">Prompts</h1><button type="button" class="pr-aj" data-pr="tutorial">' + ic('livro') + 'Tutorial</button></div>'
      + '<div class="pr-novo nv-gx"><input type="text" maxlength="140" id="pr-in" placeholder="Sobre o que você quer falar?" aria-label="Sobre o que você quer falar?" value="' + E(S.tx) + '"><div class="pr-mn" role="group" aria-label="Minutos">' + [5, 10, 20, 30].map(function (m) { return '<button type="button" data-pr="min:' + m + '" aria-pressed="' + (m === S.min) + '">' + m + ' min</button>'; }).join('') + '</div><button type="button" class="nv-btn" data-pr="criar">' + ic('lista') + '<span>Criar e copiar</span></button><div class="pr-ias">' + IAS + '</div></div>'
      + '<div class="pr-cats">' + P.cats.map(function (c) { return '<button type="button" data-pr="cat:' + c.id + '" aria-pressed="' + (c.id === S.cat) + '">' + E(c.short) + '</button>'; }).join('') + '</div><div class="pr-l">' + P.lista.filter(function (p) { return p.cat === S.cat; }).map(card).join('') + '</div></div>';
    var n = el.querySelector('.pr-cats'); if (n) n.scrollLeft = x;
    var v; try { v = localStorage.getItem('nv_prtut'); } catch (e) {} if (!v && W.currentPage === 'prompts' && !D.querySelector('.pr-tut')) tutorial();
  }
  D.addEventListener('input', function (e) { if (e.target.id === 'pr-in') S.tx = e.target.value; });
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pr]'); if (!b) return; var a = b.dataset.pr.split(':');
    if (a[0] === 'entendi') { try { localStorage.setItem('nv_prtut', '1'); } catch (x) {} return b.closest('.pr-tut').remove(); } if (a[0] === 'tutorial') return tutorial();
    if (a[0] === 'min') { S.min = +a[1]; return render(); } if (a[0] === 'cat') { S.cat = a[1]; S.ab = null; return render(); } if (a[0] === 'ver') { S.ab = S.ab === a[1] ? null : a[1]; return render(); }
    if (a[0] === 'copiar' || a[0] === 'criar') { NV.copiar(a[0] === 'criar' ? meu() : NV.prompt(a[1])); b.classList.add('ok'); setTimeout(function () { b.classList.remove('ok'); }, 1600); }
  });
  W.EBG_PROMPTS_UI = { render: render, abrir: function (c) { if (c) { S.cat = c; S.ab = null; } } };
})();
