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
    carreira:    { titulo: 'Fale na reunião,|em inglês', foto: 'img/perfil-trabalho.webp', pos: '50% 20%', cards: ['salas', 'cronograma', 'teste'], foco: 'trabalho',
                   // "Por dentro" em lista: [ícone, nome, uma linha]. Só entra o que existe na plataforma.
                   lista: [
                     ['alvo',     'Simulações',               'Entrevista e vaga remota'],
                     ['jogo',     'Jogos',                    'Seu pitch em 45 segundos'],
                     ['maleta',   'Business English',         'Reunião e e-mail · abre em julho'],
                     ['video',    'Videoaulas',               'Aulas novas toda semana'],
                     ['texto',    'Gramática',                'Do A1 ao B1'],
                     ['check',    'Checklist diário',         'O que praticar hoje'],
                     ['grupo',    'Encontros de conversação', 'Em grupo, ao vivo'],
                     ['calenda',  'Cronograma',               'Pra reunião, e-mail ou entrevista'],
                     ['fala',     'Prompts de trabalho',      'Reunião, ligação e networking'],
                     ['livro',    'E-books das aulas',        'Um por aula, pra ler e revisar'],
                     ['nivel',    'Teste de nível',           'Saiba de onde você parte'],
                     ['pessoa',   'Mentoria individual',      'À parte, a partir do Inteligente']
                   ],
                   apoio: [['img/landing/cronograma.webp', '50% 20%'], ['img/landing/salas.webp', '50% 30%'], ['img/landing/nivel.webp', '50% 24%']],
                   naoGratis: ['Aulas do Programa', 'Checklist diário', 'Encontros de conversação'] },
    viagem:      { titulo: 'Viaje|sem travar',           foto: 'img/card-viagem-ingles.webp', pos: '50% 70%', cards: ['inglesviagem', 'salas', 'toronto'], foco: 'viagem' },
    zero:        { titulo: 'O começo|certo',             foto: 'img/perfil-zero.webp', pos: '50% 25%', cards: ['teste', 'aulas', 'cronograma'], foco: 'zero' },
    intercambio: { titulo: 'Chegue lá|preparado',        foto: 'img/card-europa.webp', pos: '50% 60%', cards: ['toronto', 'viagens', 'inglesviagem'], foco: 'viagem' },
    filmes:      { titulo: 'Aprenda com o que|você já assiste', foto: 'img/card-filmes.webp', pos: '50% 45%', cards: ['seriesingles', 'filmes', 'musica'], foco: 'fala',
                   texto: 'Séries, filmes e músicas virando aula: expressões, sotaques e o inglês que não está no livro.' },
    casal:       { titulo: 'Inglês|a dois',              foto: 'img/maratona-casal.webp', pos: '50% 25%', cards: ['particular', 'aulas', 'cronograma'], foco: 'fala',
                   texto: 'Pra viajar juntos, criar os filhos num lar bilíngue e aproveitar as oportunidades que aparecerem.' }
  },
  // ícones de linha da lista (24x24)
  icones: {
    alvo: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".8"/>',
    jogo: '<rect x="2.500" y="7" width="19" height="11" rx="5.500"/><path d="M8 10.500v4M6 12.500h4M15.500 11.500h.01M18 13.500h.01"/>',
    maleta: '<rect x="3" y="7.500" width="18" height="12" rx="2.500"/><path d="M8.500 7.500V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.500M3 12.500h18"/>',
    video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9.200 5 2.800-5 2.800z"/>',
    texto: '<path d="M4 18 8.500 6 13 18M5.600 14h5.800M15 18c4 0 5-1.500 5-3.200S18.500 12 17.500 12 15 13 15 14.800"/>',
    check: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="m8.300 12.200 2.600 2.600 5-5.400"/>',
    grupo: '<circle cx="9" cy="8.500" r="3.200"/><path d="M3 19c.4-3.400 2.800-5.200 6-5.200s5.600 1.800 6 5.200M15.500 5.600a3 3 0 0 1 0 5.800M17.500 14.200c2 .7 3.200 2.300 3.500 4.800"/>',
    calenda: '<rect x="3.500" y="5" width="17" height="15" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2"/>',
    fala: '<path d="M20.500 11.500c0 4-3.800 7-8.500 7-1.200 0-2.300-.2-3.300-.5L4 19.800l1.300-3.600c-1.100-1.200-1.800-2.900-1.800-4.700 0-4 3.800-7 8.500-7s8.500 3 8.500 7zM8.500 11.500h.01M12 11.500h.01M15.500 11.500h.01"/>',
    livro: '<path d="M12 6.500C10 5 7 4.500 3.500 4.700v13C7 17.500 10 18 12 19.500c2-1.500 5-2 8.500-1.800v-13C17 4.500 14 5 12 6.500zM12 6.500v13"/>',
    nivel: '<path d="M5 19v-5M12 19V9.500M19 19V5"/>',
    pessoa: '<circle cx="12" cy="8" r="3.700"/><path d="M4.800 20c.6-4 3.400-6.200 7.200-6.200s6.600 2.200 7.200 6.200"/>'
  },
  // cards do Hub sem foto própria
  fotos: { biblia: 'img/biblia-linear.png' },
  nomes: { biblia: 'Bíblia bilíngue' },   // inclusa no Mission
  // nome curto que vai no endereço: Modo Filmes e Séries → filmes
  slug: m => { const s = String(m.nome || m.id).replace(/^Modo /, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); return s.startsWith('filmes') ? 'filmes' : s.replace(/^do-/, ''); }
};
