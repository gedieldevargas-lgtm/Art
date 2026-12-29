/* ÁREA NOVA · textos curtos do checklist: na lista entra só o nome da tarefa e, embaixo, o tempo e a frase. O resto aparece quando a tarefa abre. */
(function () {
  'use strict';
  var W = window, D = document;
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  /* começo do título de sempre → nome curto (os mesmos nomes da tarefa aberta) */
  var C = [
    [/^Frase pra usar agora/i, 'Frase do dia'], [/^Escrever a sua vers[ãa]o de.*/i, 'Escreva do seu jeito'], [/^Perguntar em ingl[êe]s pra algu[ée]m.*/i, 'Pergunte em casa'], [/^Orar em ingl[êe]s/i, 'Ore em inglês'],
    [/^Mandar um recado em ingl[êe]s.*/i, 'Recado no grupo'], [/^Escrever no bloco de notas.*/i, 'Escreva sua frase'], [/^Ler 1 vers[íi]culo em ingl[êe]s: /i, 'Versículo: '],
    [/^Ouvir 30 segundos de uma m[úu]sica.*/i, '30 segundos de música'], [/^Ouvir 1 m[úu]sica e ca[çc]ar 3 palavras.*/i, '1 música, 3 palavras'], [/^Ouvir 1 m[úu]sica em ingl[êe]s/i, '1 música em inglês'], [/^Cantar o refr[ãa]o.*/i, 'Cante um refrão'],
    [/^Achar 3 coisas aqui.*/i, '3 coisas por aqui'], [/^Aprender 6 palavras.*/i, '6 palavras daqui'], [/^Assistir 1 cena de s[ée]rie.*/i, '1 cena de série'], [/^Assistir 1 v[íi]deo curto.*/i, '1 vídeo curto'],
    [/^Ca[çc]ar (\d+) palavras.*/i, '$1 palavras parecidas'], [/^Comentar em ingl[êe]s.*/i, 'Comente numa aula'], [/^Ensinar 3 palavras.*/i, 'Ensine 3 palavras'], [/^Escrever 1 e-mail.*/i, '1 e-mail em inglês'],
    [/^Escrever 5 frases.*/i, '5 frases da semana'], [/^Escrever 3 frases.*/i, '3 frases do seu dia'], [/^Ler 1 not[íi]cia.*/i, '1 notícia curta'], [/^Ler uma hist[óo]ria curta.*/i, '1 história curta'], [/^Narrar o que voc[êe] est[áa] fazendo.*/i, 'Narre o que você faz'],
    [/^Ouvir \d+ min de podcast.*/i, 'Podcast'], [/^Pergunte pro ChatGPT.*/i, 'Converse com a IA'], [/^Postar um story.*/i, 'Story em inglês'], [/^Shadowing.*/i, 'Ouça e repita'], [/^([34]) frases [úu]teis.*/i, '$1 frases úteis'],
    [/^Treinar o ingl[êe]s da sua profiss[ãa]o.*/i, 'Inglês da profissão'], [/^Ouvir a hist[óo]ria: epis[óo]dio/i, 'História, episódio'], [/^Ouvir a hist[óo]ria/i, 'História'], [/^Fazer 1 debate/i, 'Debate'], [/^Fazer 1 ditado/i, 'Ditado'], [/^A pr[óo]xima aula do seu caminho/i, 'Próxima aula']
  ];
  function curto(t) {
    var s = String(t.title || '').replace(/<[^>]*>/g, '').trim(), q = (s.match(/["“]([^"”]+)["”]\s*$/) || [])[1] || ''; if (q) s = s.replace(/[:\s]*["“][^"”]+["”]\s*$/, '');
    for (var i = 0; i < C.length; i++) if (C[i][0].test(s)) { s = s.replace(C[i][0], C[i][1]); break; }
    return { t: s, q: q };
  }
  function lista(k) {
    var l = (W.CTX_TASKS || {})[k] || [];
    [].forEach.call(D.querySelectorAll('#mar-tasks-list .mar-task-title'), function (el, i) {
      var t = l[i]; if (!t || el.dataset.ct === t.title) return; var c = curto(t), mn = el.querySelector('.mi-mn'), tm = mn ? mn.textContent.replace(/^\D+/, '').trim() : '';
      el.dataset.ct = t.title;
      el.innerHTML = '<span class="ti">' + E(t.icon || '') + '</span><span class="tt">' + E(c.t) + '</span>' + (tm || c.q ? '<span class="ts">' + (tm ? '<span class="mi-mn">' + E(tm) + '</span>' : '') + (c.q ? '<q lang="en">' + E(c.q) + '</q>' : '') + '</span>' : '');
    });
    var h = D.getElementById('mar-ctx-title'); if (h) h.textContent = 'Tarefas';   // o lugar já está marcado na bolinha
  }
  var rm = W.renderMarTasks; if (!rm) return;
  W.renderMarTasks = function (k) { var r = rm.apply(this, arguments); try { var v = D.querySelector('#mar-tasks-list [onclick*="chkMarTask"]'), m = v && v.getAttribute('onclick').match(/chkMarTask\(this,'((?:[^'\\]|\\.)*)'/); lista(m ? m[1].replace(/\\'/g, "'") : k); } catch (e) {} return r; };
  W.EBG_CURTO = curto;
  /* no celular não existe Ctrl+V: a caixa da Comunidade só pergunta */
  var ir = W.goTo; if (ir) W.goTo = function (k) { var r = ir.apply(this, arguments); if (k === 'feed' && W.innerWidth < 681) [80, 600, 1600].forEach(function (t) { setTimeout(function () { var x = D.getElementById('fd-tx'); if (x) x.placeholder = 'O que há de novo?'; }, t); }); return r; };
})();
