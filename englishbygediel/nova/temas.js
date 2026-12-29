/* ÁREA NOVA · o que combina com cada menu (29/12): jogos, simulações, aulas e materiais que já existem na plataforma, mostrados em Viagens, Culture English e English on Mission.
   Quem tem o plano abre; quem não tem vê com cadeado e cai no plano que libera. Aula só aparece depois que sai. Pra mudar a escolha, é só mexer em T. O cadeado dos jogos mora em nova/jogos/trava.js. */
(function () {
  'use strict';
  var W = window, D = document, NV = W.NV, ic = NV.ic, $ = function (i) { return D.getElementById(i); };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var T = {
    viagens: { a: 'viagem', h: 'Jogos e simulações', j: [['s/border', 'Imigração no aeroporto', 'sim/border'], ['s/hotel', 'Check\u2011in no hotel', 'sim/hotel'], ['s/visa', 'Visto de turista', 'sim/visa'], ['s/student', 'Visto de estudante', 'sim/student'], ['g/fc~viagem', 'Palavras de viagem', 'c-viagem']],
      l: /travel|viage|hotel|street food|road trip|abroad|out of country|countries/i, depois: '.uni-hero' },
    culture: { a: 'culture', h: 'Jogos', j: [['g/who~culture', 'Quem sou eu?', 'jogos/who'], ['g/fc~culture', 'Palavras de cultura', 'm-series']],
      l: /séries|filmes|movie|\bon tv\b|music|músic|karaok|canta, mas/i, mod: /^inglês (por séries|pela música)$/i, nao: /worship/i, m: /^(inglês com séries|caderno de séries|culture english)/i, depois: '.cu-f' },
    eom: { a: 'fe', h: 'Jogos', j: [['g/verse', 'Versículo montado', 'jogos/verse'], ['g/faith', 'Quiz da fé', 'jogos/faith'], ['g/who~fe', 'Quem sou eu? da Bíblia', 'jogos/who'], ['g/deep~fe', 'Conversas sobre fé', 'jogos/deep']],
      l: /worship|bíblia|^fé,/i, m: /^english on mission/i, antes: '#eom-mural' }
  };
  function abre(a) { var x = W.NVR && NVR.acesso ? NVR.acesso() : {}; return !!x.p || (a === 'fe' && !!x.m); }
  function carta(at, img, nome, fx, mudo) { return '<button type="button" class="nv-cd tmc' + (mudo && /img\/aulas\//.test(img) ? ' tmw' : '') + '" ' + at + (mudo ? ' aria-label="' + E(nome) + '"' : '') + '><span class="im" style="background-image:url(\'' + E(img) + '\')">' + (mudo ? '' : '<span class="tt' + (/\S{11}/.test(nome) ? ' lg' : '') + '">' + E(nome) + '</span>') + '</span>' + (fx ? '<i class="nv-sel mod">' + ic('cadeado', 1) + '</i>' : '') + '</button>'; }
  var AU = null, pedindo = 0;   // as aulas de todos os módulos, lidas uma vez por visita
  async function leAulas() { if (AU || pedindo || !W._sb) return; pedindo = 1; try { if (!W._stMods && W.loadStudentModules) await W.loadStudentModules(); var x = await W._sb.from('mi_lessons').select('id,module_id,title,published,youtube_url,release_at,ord').order('ord'); if (!x.error && (x.data || []).length) { var o = {}; x.data.forEach(function (l) { (o[l.module_id] = o[l.module_id] || []).push(l); }); AU = o; } } catch (e) {} if (!AU) setTimeout(function () { pedindo = 0; }, 8000); }
  function aulas(t) {
    var r = [], por = AU || {}; (W._stMods || []).forEach(function (m) {
      if ((m.trilha || 'programa') !== 'programa') return; var tudo = t.mod && t.mod.test(String(m.name).trim());
      (por[m.id] || []).forEach(function (l) { if ((tudo || t.l.test(l.title)) && !(t.nao && t.nao.test(l.title)) && W.isOpen && W.isOpen(l)) r.push([m, l]); });
    }); return r.slice(0, 12);
  }
  function mats(t) { return t.m ? (((W.EBG_ACESSO || {}).estado || {}).mats || []).filter(function (m) { return m.tipo === 'programa' && m.ativo !== false && t.m.test(m.nome); }) : []; }
  function bloco(h, x) { return '<div class="nv-hd"><h2>' + h + '</h2></div><div class="nv-row">' + x + '</div>'; }
  function pinta() {
    var k = W.currentPage, t = T[k], p = t && $('pane-' + k), st = (W.EBG_ACESSO || {}).estado || {}; if (!t || !p || !st.pronto) return; var ref = p.querySelector(t.depois || t.antes); if (!ref) return;
    leAulas();
    var ok = abre(t.a), pr = !!(NVR.acesso().p), A = aulas(t), M = mats(t), sig = [ok, pr, A.map(function (x) { return x[1].id + NVR.podeAula(x[0], x[1].id); }), M.length].join(), v = p.querySelector('.tm'); if (v && v.dataset.s === sig) return; if (v) v.remove();
    var h = bloco(t.h, t.j.map(function (x) { return carta('data-tmj="' + x[0] + '"', 'nova/img/' + x[2] + '.webp', x[1], !ok); }).join(''));
    if (A.length) h += bloco('Aulas', A.map(function (x) { var cv = W.lessonCover && lessonCover(x[1]), au = /img\/aulas\//.test(cv || ''); return carta('data-tml="' + E(x[0].id) + ':' + E(x[1].id) + '"', au ? cv.replace(/\.webp$/, '-p.webp') : cv || 'img/capas/base-azul.webp', x[1].title, !NVR.podeAula(x[0], x[1].id), au); }).join(''));
    if (M.length) h += bloco('Materiais', M.map(function (m) { return carta('data-mat="' + E(m.id) + '"', m.capa_url || 'img/capas/base-azul.webp', m.nome, !pr, !!m.capa_url); }).join(''));
    var s = D.createElement('section'); s.className = 'tm'; s.dataset.s = sig; s.innerHTML = h; ref.insertAdjacentElement(t.antes ? 'beforebegin' : 'afterend', s);
  }
  function joga(ir) {
    var f = $('games-frame'), de = T[W.currentPage] ? W.currentPage : ''; if (!f) return; try { if (f.contentWindow.EBG_FECHA) f.contentWindow.EBG_FECHA(); } catch (e) {} W.go2 ? go2('jogos') : goTo('jogos', null);
    var n = 0, t = setInterval(function () { var w = null; try { w = f.contentWindow; } catch (e) {} if (++n > 150 || W.currentPage !== 'jogos') return clearInterval(t); if (!w || !w.EBG_TRAVA || !w.EBG_SAI || !w.document.querySelector('.kmenu')) return; clearInterval(t); w.location.hash = ir; try { w.history.replaceState({ jg: 1 }, ''); } catch (e) {}
      /* fechou o jogo: volta pro menu de onde a pessoa veio */
      setTimeout(function () { var v = setInterval(function () { if (W.currentPage !== 'jogos') return clearInterval(v); if (w.location.hash || !w.document.querySelector('.kmenu')) return; clearInterval(v); if (de) W.go2 ? go2(de) : goTo(de, null); }, 200); }, 500); }, 60);
  }
  D.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.tm [data-tmj],.tm [data-tml]'); if (!b) return; var d = b.dataset, t = T[W.currentPage] || {}, fx = !!b.querySelector('.nv-sel'), nome = b.getAttribute('aria-label') || b.textContent.trim();
    if (d.tmj) return fx ? NVR.abre(t.a, nome) : joga(d.tmj);
    if (d.tml) { var x = d.tml.split(':'); return fx ? NVR.abre('', nome) : MI_APP.abrirAula(x[0], x[1]); }
  });
  setInterval(pinta, 400); var g = W.goTo; if (g) W.goTo = function () { var r = g.apply(this, arguments); setTimeout(pinta, 60); return r; };
})();
