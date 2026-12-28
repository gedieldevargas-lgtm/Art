/* LANDING DE CADA MODO (modo.html?m=fe, ?m=carreira…): o que cada uma mostra.
   Textos dos modos, fotos, alunos, planos e preços vêm do painel do Hub (hub-dados.js e o que você salva em /admin → Hub).
   Aqui fica só a frase grande, a foto do topo e quais cards aparecem. Modo novo criado no painel ganha uma landing sozinho. */
window.LANDING = {
  /* true: a pessoa deixa nome e WhatsApp ANTES de ver a landing do modo.
     false: ela vê a landing primeiro e deixa os dados quando escolhe um plano. Pra inverter, troque só esta palavra. */
  DADOS_ANTES: true,
  // titulo: 'branco|azul' · foto: topo da landing · cards: ids dos cards do Hub · foco: objetivo que vai pro painel
  modos: {
    fe:          { titulo: 'Inglês com|a Bíblia',        foto: 'img/gediel-reading.webp', pos: '62% 30%', cards: ['biblia', 'eom', 'devocionais'], foco: 'fe',
                   texto: 'Devocionais, versículos e o vocabulário da fé, do jeito que você vive.' },
    carreira:    { titulo: 'Fale na reunião,|em inglês', foto: 'img/perfil-trabalho.webp', pos: '50% 20%', cards: ['salas', 'cronograma', 'teste'], foco: 'trabalho' },
    viagem:      { titulo: 'Viaje|sem travar',           foto: 'img/card-viagem-ingles.webp', pos: '50% 70%', cards: ['inglesviagem', 'salas', 'toronto'], foco: 'viagem' },
    zero:        { titulo: 'O começo|certo',             foto: 'img/perfil-zero.webp', pos: '50% 25%', cards: ['teste', 'aulas', 'cronograma'], foco: 'zero' },
    intercambio: { titulo: 'Chegue lá|preparado',        foto: 'img/card-europa.webp', pos: '50% 60%', cards: ['toronto', 'viagens', 'inglesviagem'], foco: 'viagem' },
    filmes:      { titulo: 'Aprenda com o que|você já assiste', foto: 'img/card-filmes.webp', pos: '50% 45%', cards: ['seriesingles', 'filmes', 'musica'], foco: 'fala',
                   texto: 'Séries, filmes e músicas virando aula: expressões, sotaques e o inglês que não está no livro.' },
    casal:       { titulo: 'Inglês|a dois',              foto: 'img/maratona-casal.webp', pos: '50% 25%', cards: ['particular', 'aulas', 'cronograma'], foco: 'fala',
                   texto: 'Pra viajar juntos, criar os filhos num lar bilíngue e aproveitar as oportunidades que aparecerem.' }
  },
  // cards do Hub sem foto própria
  fotos: { biblia: 'img/biblia-linear.png' },
  nomes: { biblia: 'Bíblia bilíngue' },   // inclusa no Mission
  // nome curto que vai no endereço: Modo Filmes e Séries → filmes
  slug: m => { const s = String(m.nome || m.id).replace(/^Modo /, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); return s.startsWith('filmes') ? 'filmes' : s.replace(/^do-/, ''); }
};
