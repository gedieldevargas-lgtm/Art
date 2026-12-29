/* ÁREA NOVA · terminou uma tarefa / terminou o checklist do dia.
   Tarefa: um aviso pequeno em cima da barra, que some sozinho, com Publicar. Nada trava a tela.
   Checklist completo: uma tela com a foto do lugar, a frase do dia e os jeitos de publicar. Só publica quando a pessoa toca.
   A frase é uma só por dia, igual nos dois, e é ela que vai no post. Pra trocar ou aumentar: é só mexer na lista F. */
(function () {
  'use strict';
  var W = window, D = document, NV = W.NV, ic = NV.ic;
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var F = [
    'Hoje o inglês não ficou pra amanhã.', 'Eu disse que ia fazer. Fiz.', 'A preguiça tentou. Hoje não deu pra ela.', 'Não foi perfeito. Foi feito.', 'Um dia eu vou agradecer por hoje.',
    'O difícil era começar. Comecei.', 'Troquei uns minutos de rolagem por inglês.', 'Quem me viu travar ainda vai me ouvir falar.', 'Sem vontade também conta. Fiz assim mesmo.', 'Meu eu do ano que vem me deve um café.',
    'Errei, repeti, saiu.', 'O inglês de hoje tá pago.', 'Um passo curto ainda é pra frente.', 'Fiz antes de inventar desculpa.', 'Cumpri o combinado comigo.',
    'Pouco, mas todo dia. É assim que vai.', 'Ninguém aprende por mim. Então fui lá.', 'Meu inglês saiu do papel hoje.', 'Hoje eu apareci. É isso que conta.', 'Falei em voz alta e o mundo não acabou.',
    'Deu trabalho. Deu certo.', 'Antes eu adiava. Hoje eu fiz.', 'Se deu hoje, amanhã dá de novo.', 'Ainda não é fluência, mas hoje chegou mais perto.', 'Mais um tijolo no meu inglês.',
    'Constância não é talento. É fazer hoje.', 'Meu plano era só começar. Olha onde eu tô.', 'Um dia de cada vez, e esse já foi.', 'O sofá chamou. O inglês chamou primeiro.', 'Menos promessa, mais prática.', 'Hoje eu treinei. Amanhã eu falo melhor.'
  ];
  function dia() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function frase() { var d = new Date(); return F[Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) % F.length]; }
  function foto(k) { return 'nova/img/' + (((W.NVC || {}).lugares || {})[k] || 'c-casa') + '.webp'; }
  function tarefa(k, i) { return ((W.CTX_TASKS || {})[k] || [])[i]; }
  function limpa(t) { return String(t || '').replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, '').replace(/\s+/g, ' ').trim(); }
  function completa(k) { var t = (W.CTX_TASKS || {})[k] || [], c = (W._ctxChecked || {})[k] || []; return t.length > 0 && t.every(function (x, i) { return c[i]; }); }
  function calar(k, i) { try { EBG_GAME.usuario().then(function (u) { if (u) localStorage.setItem('gm_pv_' + u.id + '_' + new Date().toISOString().slice(0, 10) + '_' + k + '_' + i, '1'); }); } catch (e) {} }   // o convite antigo, que abria uma folha a cada tarefa

  /* ───────── terminou uma tarefa ───────── */
  var av = null, tav = 0;
  function some() { clearTimeout(tav); var a = av; av = null; if (!a) return; a.classList.remove('on'); setTimeout(function () { a.remove(); }, 260); }
  function feita(k, i) {
    calar(k, i); some(); if (completa(k)) return;   // a última do dia vai direto pra tela do checklist completo
    av = D.createElement('div'); av.className = 'vt-a'; av.setAttribute('role', 'status'); av.innerHTML = '<span class="ok">' + ic('okc', 1) + '</span><b>' + E(frase()) + '</b><button type="button">Publicar</button>';
    D.body.appendChild(av); var eu = av; requestAnimationFrame(function () { requestAnimationFrame(function () { eu.classList.add('on'); }); }); tav = setTimeout(some, 6500);
    av.querySelector('button').addEventListener('click', function () { some(); tela({ k: k, i: i }); });
  }

  /* ───────── a tela de publicar ───────── */
  var t = null, midia = null;
  function fecha() { if (!t) return; if (midia && midia.blob) URL.revokeObjectURL(midia.url); midia = null; var x = t; t = null; x.classList.remove('on'); setTimeout(function () { x.remove(); }, 240); }
  function tela(o) {
    fecha(); var tx = o.i == null ? null : tarefa(o.k, o.i), n = 0; try { n = MI_APP.sequencia().n || 0; } catch (e) {} o.oque = tx ? limpa(tx.title) : 'Checklist do dia completo'; o.frase = frase();
    t = D.createElement('div'); t.className = 'vt'; t.setAttribute('role', 'dialog'); t.setAttribute('aria-modal', 'true'); t.setAttribute('aria-label', o.oque);
    t.innerHTML = '<button type="button" class="vt-x" data-vt="x" aria-label="Voltar">' + ic('esq') + '</button><div class="vt-m"><div class="vt-f"><i></i><span style="background-image:url(' + foto(o.k) + ')"></span><em>' + ic('okc', 1) + '</em></div><div class="vt-g" hidden><img alt=""><button type="button" data-vt="tira" aria-label="Tirar a imagem">' + ic('x') + '</button></div>'
      + '<h2>' + E(o.frase) + '</h2><p>' + (tx ? E(o.oque) : 'Checklist completo') + (n > 1 ? '<span>' + ic('fogo', 1) + n + ' dias seguidos</span>' : '') + '</p></div>'
      + '<div class="vt-b"><input type="file" accept="image/*" hidden><div class="vt-o"><button type="button" data-vt="foto"><i>' + ic('camera') + '</i>Foto</button><button type="button" data-vt="gif"><i>' + ic('rosto') + '</i>GIF</button><button type="button" data-vt="story"><i><img src="img/icons/ig-real.svg" alt=""></i>Story</button></div><button type="button" class="vt-p" data-vt="vai">Publicar na Comunidade</button></div>';
    D.body.appendChild(t); var eu = t, f = t.querySelector('input'); requestAnimationFrame(function () { requestAnimationFrame(function () { eu.classList.add('on'); }); }); try { if (o.i == null && navigator.vibrate) navigator.vibrate(18); } catch (e) {}
    function mostra() { if (t !== eu) return; eu.classList.toggle('cm', !!midia); var g = eu.querySelector('.vt-g'); g.hidden = !midia; if (midia) g.querySelector('img').src = midia.url; }
    f.addEventListener('change', async function () { var a = f.files && f.files[0]; f.value = ''; if (!a) return; try { var b = await EBG_GAME.comprimir(a); midia = { blob: b, url: URL.createObjectURL(b) }; mostra(); } catch (e) { toast('Não consegui abrir essa foto', '#c9342f'); } });
    t.addEventListener('click', function (e) {
      var b = e.target.closest('[data-vt]'); if (!b) return; var a = b.dataset.vt;
      if (a === 'x') return fecha(); if (a === 'foto') return f.click(); if (a === 'tira') { midia = null; return mostra(); }
      if (a === 'gif') return EBG_GIF.abrir(function (u) { midia = { url: u }; mostra(); });
      if (a === 'story') { fecha(); return MI_APP.compartilharDia(); }
      if (a === 'ver') { fecha(); if (W.closeTaskModal) closeTaskModal(); return goTo('feed', null); }
      if (a === 'vai') return publica(o, b, eu);
    });
  }
  async function publica(o, b, eu) {
    b.disabled = true; b.textContent = 'Publicando'; var u = await EBG_GAME.usuario(), url = midia ? midia.url : null, ok = false, d = dia();
    try {
      if (midia && midia.blob) { var p = u.id + '/prova-' + Date.now() + '.jpg', up = await W._sb.storage.from('feed').upload(p, midia.blob, { contentType: 'image/jpeg', upsert: false }); if (up.error) throw up.error; url = W._sb.storage.from('feed').getPublicUrl(p).data.publicUrl; }
      ok = await EBG_GAME.postar({ tipo: url ? 'prova' : 'conquista', k: 'vt-' + d + '-' + o.k + '-' + (o.i == null ? 'fim' : o.i) + '-' + Date.now().toString(36), pts: url ? 10 : 0, midia: url, meta: { tarefa: o.oque }, texto: o.frase + '\n' + o.oque });
    } catch (e) {}
    if (!ok) { b.disabled = false; b.textContent = 'Tentar de novo'; return toast('Não deu pra publicar agora', '#c9342f'); }
    if (url) EBG_GAME.ganhar('prova', new Date().toISOString().slice(0, 10), 10); if (t !== eu) return; eu.classList.add('foi'); b.disabled = false; b.dataset.vt = 'ver'; b.innerHTML = ic('okc', 1) + 'Publicado. Ver na Comunidade';
  }
  W.NVVIT = { feita: feita, dia: function (k) { some(); tela({ k: k }); }, frases: F, frase: frase };

  /* marcar direto na bolinha da lista também conta */
  (function instala() {
    var ant = W.chkMarTask; if (!ant) return setTimeout(instala, 200);
    W.chkMarTask = function (el, k, i) { calar(k, i); var r = ant.apply(this, arguments); if (((W._ctxChecked || {})[k] || [])[i]) feita(k, i); else some(); return r; }; if (ant._gm) W.chkMarTask._gm = 1;
  })();

  /* aparelho novo: a lista de iniciante aparecia antes de o progresso chegar do banco e só trocava depois da primeira tarefa marcada. Quem é iniciante mesmo continua nela */
  var g = W.goTo; if (g) W.goTo = function (p) { var r = g.apply(this, arguments); if (p === 'maratona' && W.renderMarTasks && D.querySelector('#mar-tasks-list [onclick*="\'Primeiros passos\'"]')) renderMarTasks('Em Casa'); return r; };
})();
