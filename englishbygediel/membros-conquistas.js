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
  ].map(function (x) { return { id: x[0], emoji: x[1], ic: '<img src="img/selos/' + x[0] + '.webp?v=1" alt="" style="width:1.5em;height:1.5em;object-fit:contain;vertical-align:middle">', nome: x[2], grupo: x[3], desc: DESC[x[0]] || '' }; });
  var DESC = {
    fogo10: 'Estude 10 dias seguidos sem quebrar a ofensiva.', fogo30: 'Estude 30 dias seguidos sem quebrar a ofensiva.', fogo100: 'Estude 100 dias seguidos sem quebrar a ofensiva.',
    aula1: 'Assista sua primeira aula completa.', aulas50: 'Assista 50 aulas.', leitor: 'Leia os livros e textos da plataforma com dedicação.',
    check: 'Mantenha o checklist em dia.', coment: 'Comente nos posts dos colegas na Comunidade.', estrela: 'Avalie aulas com 5 estrelas.',
    foto1: 'Poste sua primeira foto na Comunidade.', prova: 'Poste uma foto de prova de que você praticou.', perfil: 'Complete seu perfil com foto e dados.',
    colega: 'Faça colegas na plataforma.', embaixador: 'Indique alguém que entre na plataforma.',
    a2: 'Suba do nível A1 para A2.', b1: 'Suba do nível A2 para B1.', b2: 'Suba do nível B1 para B2.', c1: 'Suba do nível B2 para C1.',
    maratona: 'Complete a Maratona até o fim.', top3: 'Fique entre os 3 primeiros do ranking.', campeao: 'Seja o campeão da Maratona.',
    casa3: 'Complete 3 meses como aluno.', casa6: 'Complete 6 meses como aluno.', casa10: 'Complete 10 meses como aluno.', casa12: 'Complete 1 ano como aluno.', casa24: 'Complete 2 anos como aluno.',
    vip: 'Destaque dado pelo professor a quem se dedica de verdade.'
  };
  var POR = {}; CAT.forEach(function (c) { POR[c.id] = c; });
  /* selos de tempo sugeridos a partir da data de entrada */
  function porTempo(desde) {
    var d = new Date(desde); if (isNaN(d)) return []; var m = (Date.now() - d) / 2629800000, out = [];
    [[3, 'casa3'], [6, 'casa6'], [10, 'casa10'], [12, 'casa12'], [24, 'casa24']].forEach(function (p) { if (m >= p[0]) out.push(p[1]); });
    return out;
  }
  window.EBG_CONQ = { CAT: CAT, POR: POR, porTempo: porTempo };
})();
