/* Catálogo de conquistas/selos. O professor concede no painel (aba Alunos); o aluno vê no perfil. */
(function () {
  'use strict';
  var CAT = [
    ['fogo10', '🔥', '10 dias seguidos', 'Ofensiva'], ['fogo30', '🔥', '30 dias seguidos', 'Ofensiva'], ['fogo100', '🔥', '100 dias seguidos', 'Ofensiva'],
    ['aula1', '▶️', 'Primeira aula', 'Estudo'], ['aulas50', '🎬', '50 aulas vistas', 'Estudo'], ['leitor', '📖', 'Leitor dedicado', 'Estudo'],
    ['check', '✅', 'Checklist em dia', 'Estudo'], ['coment', '💬', 'Comentarista', 'Comunidade'], ['estrela', '⭐', 'Avaliador 5 estrelas', 'Comunidade'],
    ['foto1', '📷', 'Primeira foto', 'Comunidade'], ['prova', '📸', 'Foto de prova', 'Comunidade'], ['perfil', '👤', 'Perfil completo', 'Comunidade'],
    ['colega', '🤝', 'Fez colegas', 'Comunidade'], ['embaixador', '📣', 'Embaixador (indicou alguém)', 'Comunidade'],
    ['a2', '🅰️', 'Subiu pra A2', 'Nível'], ['b1', '🅱️', 'Subiu pra B1', 'Nível'], ['b2', '🅱️', 'Subiu pra B2', 'Nível'], ['c1', '©️', 'Subiu pra C1', 'Nível'],
    ['maratona', '🏁', 'Completou a Maratona', 'Maratona'], ['top3', '🏆', 'Top 3 do ranking', 'Maratona'], ['campeao', '🥇', 'Campeão da Maratona', 'Maratona'],
    ['casa3', '🎓', '3 meses de casa', 'Tempo'], ['casa6', '🎓', '6 meses de casa', 'Tempo'], ['casa10', '🏅', '10 meses de casa', 'Tempo'], ['casa12', '🏅', '1 ano de casa', 'Tempo'], ['casa24', '👑', '2 anos de casa', 'Tempo'],
    ['vip', '👑', 'Aluno destaque', 'Especial']
  ].map(function (x) { return { id: x[0], emoji: x[1], ic: '<img src="img/selos/' + x[0] + '.webp?v=1" alt="" style="width:1.5em;height:1.5em;object-fit:contain;vertical-align:middle">', nome: x[2], grupo: x[3] }; });
  var POR = {}; CAT.forEach(function (c) { POR[c.id] = c; });
  /* selos de tempo sugeridos a partir da data de entrada */
  function porTempo(desde) {
    var d = new Date(desde); if (isNaN(d)) return []; var m = (Date.now() - d) / 2629800000, out = [];
    [[3, 'casa3'], [6, 'casa6'], [10, 'casa10'], [12, 'casa12'], [24, 'casa24']].forEach(function (p) { if (m >= p[0]) out.push(p[1]); });
    return out;
  }
  window.EBG_CONQ = { CAT: CAT, POR: POR, porTempo: porTempo };
})();
