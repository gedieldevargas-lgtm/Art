/* LANDING DE CADA MODO (modo.html?m=fe, ?m=carreira…): o que cada uma mostra.
   Textos dos modos, fotos, alunos, planos e preços vêm do painel do Hub (hub-dados.js e o que você salva em /admin → Hub).
   Aqui fica só a frase grande, a foto do topo e quais cards aparecem. Modo novo criado no painel ganha uma landing sozinho. */
/* itens que se repetem: [ícone, nome, uma linha]. Só entra o que já foi criado e o aluno já consegue abrir. */
const NIVEL = ['nivel', 'Teste de nível', 'Saiba de onde você parte'], CHECK = ['check', 'Checklist diário', 'O que praticar hoje'],
  SALAS = ['grupo', 'Encontros de conversação', 'Em grupo, ao vivo'], VIDEO = ['video', 'Videoaulas', 'Pronúncia, do som ao ritmo'],
  OUVIR = ['som', 'Listening', 'Áudios do A1 ao C2'], MENTORIA = ['pessoa', 'Mentoria individual', 'À parte, a partir do Inteligente'],
  PROGRAMA = ['Aulas do Programa', 'Checklist diário', 'Encontros de conversação'],
  CRONO = ['img/landing/cronograma.webp', '50% 20%'], TURMA = ['img/landing/salas.webp', '50% 30%'], TESTE = ['img/landing/nivel.webp', '50% 24%'];
window.LANDING = {
  /* true: a pessoa deixa nome e WhatsApp ANTES de ver a landing do modo.
     false: ela vê a landing primeiro e deixa os dados quando escolhe um plano. Pra inverter, troque só esta palavra. */
  DADOS_ANTES: true,
  // titulo: 'branco|azul' · foto: topo da landing · cards: ids dos cards do Hub · foco: objetivo que vai pro painel
  modos: {
    fe:          { alunos: ['alycia', 'eomgabriel', 'eomguilherme', 'gabriela'],
                   titulo: 'Inglês com|a Bíblia',        foto: 'img/gediel-reading.webp', pos: '62% 30%', cards: ['biblia', 'eom', 'devocionais'], foco: 'fe',
                   texto: 'Devocionais, versículos e o vocabulário da fé, do jeito que você vive.',
                   lista: [
                     ['livro',    'Bíblia bilíngue',          'Português e inglês juntos'],
                     ['video',    'Devocionais gravados',     'Pra ver e rever'],
                     ['alvo',     'Inglês bíblico',           'Cinco aulas com versículos'],
                     ['aovivo',   'Devocional ao vivo',       'Aos sábados, de graça'],
                     ['jogo',     'Jogos da fé',              'Versículo Montado e Quiz da Fé'],
                     ['pessoa',   'Quem sou eu?',             'Adivinhe personagens bíblicos'],
                     ['fala',     'Prompts',                  'Converse sobre a Bíblia em inglês'],
                     ['som',      'Playlist no Spotify',      'Louvores pra treinar o ouvido'],
                     ['grupo',    'Comunidade',               'English on Mission no WhatsApp'],
                     ['calenda',  'Plano de 360 dias',        'Do zero ao inglês, grátis'],
                     NIVEL, MENTORIA
                   ],
                   apoio: [['img/landing/devocionais.webp', '50% 45%'], ['img/landing/aovivo.webp', '50% 20%'], ['img/landing/aulas.webp', '50% 60%']], naoGratis: ['Bíblia bilíngue', 'Devocionais gravados', 'Inglês bíblico na prática'] },
    carreira:    { alunos: ['luiz', 'levi', 'thaiur', 'braga', 'thiago', 'bruno'],
                   titulo: 'Fale na reunião,|em inglês', foto: 'img/landing/topo-carreira.webp', pos: '50% 22%', cards: ['salas', 'cronograma', 'teste'], foco: 'trabalho',
                   lista: [
                     ['alvo',     'Simulações',               'Entrevista e vaga remota'],
                     ['jogo',     'Elevator Pitch',           'Convença em 45 segundos'],
                     ['fala',     'Prompts de trabalho',      'Reunião, ligação e networking'],
                     ['calenda',  'Cronograma',               'Pra reunião, e-mail ou entrevista'],
                     CHECK, SALAS, VIDEO, OUVIR,
                     ['texto',    'Quiz de gramática',        'No seu nível, com explicação'],
                     ['livro',    'E-books das aulas',        'Um por aula, pra ler e revisar'],
                     NIVEL, MENTORIA
                   ],
                   apoio: [CRONO, TURMA, TESTE], naoGratis: PROGRAMA },
    viagem:      { alunos: ['laura', 'elissajoao', 'daiane', 'thiagoviagem'],
                   titulo: 'Viaje|sem travar',           foto: 'img/card-viagem-ingles.webp', pos: '50% 70%', cards: ['inglesviagem', 'salas', 'toronto'], foco: 'viagem',
                   lista: [
                     ['alvo',     'Simulações',               'Imigração, hotel e visto'],
                     ['fala',     'Prompts de viagem',        'Aeroporto, restaurante, imprevisto'],
                     ['som',      'Listening',                'Dicas e histórias de viagem'],
                     ['calenda',  'Cronograma',               'Pra se virar na viagem'],
                     ['video',    'Vlogs',                    'Londres, Paris e Bruxelas'],
                     ['mala',     'Ajuda pra planejar',       'Me conte o destino e a data'],
                     VIDEO, CHECK, SALAS,
                     ['jogo',     'Flashcards',               'Mais de 5.000 palavras'],
                     NIVEL, MENTORIA
                   ],
                   apoio: [['img/landing/toronto.webp', '50% 45%'], ['img/landing/infly-viagens.webp', '50% 30%'], TURMA], naoGratis: PROGRAMA },
    zero:        { alunos: ['levi', 'mateus', 'marcela', 'miguel', 'alycia', 'bruno'],
                   titulo: 'O começo|certo',             foto: 'img/perfil-zero.webp', pos: '50% 25%', cards: ['teste', 'aulas', 'cronograma'], foco: 'zero',
                   lista: [
                     NIVEL,
                     ['alvo',     'Prisma',                   'Descubra como você aprende'],
                     ['livro',    'Plano de 360 dias',        'Do zero ao inglês, grátis'],
                     VIDEO,
                     ['som',      'Listening A1',             'Comece pelos áudios fáceis'],
                     ['texto',    'Flashcards',               'Mais de 5.000 palavras'],
                     ['jogo',     'Jogos',                    'Forca, memória e Monta a Frase'],
                     CHECK,
                     ['calenda',  'Cronograma',               'Do A1 pro A2'],
                     ['grupo',    'Encontros de conversação', 'Turma A1 e A2, ao vivo'],
                     ['fala',     'Prompts',                  'Cinco minutos por dia'],
                     MENTORIA
                   ],
                   apoio: [CRONO, TESTE, TURMA], naoGratis: PROGRAMA },
    intercambio: { alunos: ['brunony', 'isabela', 'lauraindia', 'leticia'],
                   titulo: 'Chegue lá|preparado',        foto: 'img/card-europa.webp', pos: '50% 60%', cards: ['toronto', 'viagens', 'inglesviagem'], foco: 'viagem',
                   lista: [
                     ['alvo',     'Simulações',               'Visto de estudante e imigração'],
                     ['fala',     'Prompts',                  'Entrevista de intercâmbio e visto'],
                     ['calenda',  'Cronograma',               'Pra intercâmbio, visto ou prova'],
                     ['som',      'Listening',                'Estudar e viver em outro país'],
                     ['mala',     'Toronto 2027',             'Inscrições abertas, à parte'],
                     ['aviao',    'Infly Viagens',            'Viagens em grupo, à parte'],
                     ['video',    'Vlogs',                    'Londres, Paris e Bruxelas'],
                     VIDEO, CHECK, SALAS, NIVEL, MENTORIA
                   ],
                   apoio: [['img/landing/infly-viagens.webp', '50% 30%'], ['img/landing/toronto.webp', '50% 45%'], TESTE], naoGratis: PROGRAMA },
    filmes:      { alunos: ['brunonetflix', 'mateusjogos', 'bragamusica'],
                   titulo: 'Aprenda com o que|você já assiste', foto: 'img/card-filmes.webp', pos: '50% 45%', cards: ['seriesingles', 'filmes', 'musica'], foco: 'fala',
                   texto: 'Séries, filmes e músicas virando aula: expressões, sotaques e o inglês que não está no livro.',
                   lista: [
                     ['aovivo',   'Culture English ao vivo',  'Séries e filmes, todo mês'],
                     ['livro',    'E-book Inglês com Séries', 'Um episódio de cada vez'],
                     ['texto',    'Caderno de Séries',        'Pra imprimir e anotar'],
                     ['tela',     'E-book Culture English',   'Edição visual'],
                     ['grupo',    'Comunidade Culture',       'Dicas no WhatsApp'],
                     ['fala',     'Prompts',                  'Filme, série e música como aula'],
                     ['calenda',  'Cronograma',               'Pra largar a legenda'],
                     ['video',    'Videoaulas',               'Como o nativo conecta as palavras'],
                     OUVIR,
                     ['jogo',     'Quem sou eu?',             'Famosos, heróis e desenhos'],
                     CHECK, MENTORIA
                   ],
                   apoio: [['img/landing/series.webp', '50% 30%'], ['img/landing/musica.webp', '50% 50%'], TURMA], naoGratis: ['Aulas do Programa', 'Checklist diário', 'E-books de séries'] },
    casal:       { alunos: ['elissajoao'],
                   titulo: 'Inglês|a dois',              foto: 'img/maratona-casal.webp', pos: '50% 25%', cards: ['particular', 'aulas', 'cronograma'], foco: 'fala',
                   texto: 'Pra viajar juntos, criar os filhos num lar bilíngue e aproveitar as oportunidades que aparecerem.',
                   lista: [
                     ['coracao',  'Casal em inglês',          'Perguntas pra conversar a dois'],
                     ['fala',     'Perguntas Profundas',      'Do leve ao profundo'],
                     ['alvo',     'Would you rather?',        'Escolham e expliquem o porquê'],
                     ['jogo',     'Duelo Cara a Cara',        'Um de cada lado do celular'],
                     ['livro',    'Templates de Casais',      '15 meses, pra imprimir'],
                     ['calenda',  'Cronograma',               'Inglês em casa com os filhos'],
                     VIDEO, OUVIR, CHECK, SALAS, NIVEL,
                     ['pessoa',   'Mentoria a dois',          'À parte, a partir do Inteligente']
                   ],
                   apoio: [['img/landing/aulas.webp', '50% 60%'], CRONO, TURMA], naoGratis: PROGRAMA }
  },
  // ícones de linha da lista (24x24)
  icones: {
    som: '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="3" y="13" width="4.500" height="7" rx="2"/><rect x="16.500" y="13" width="4.500" height="7" rx="2"/>',
    aovivo: '<circle cx="12" cy="12" r="2.200"/><path d="M7.800 16.200a6 6 0 0 1 0-8.400M16.200 7.800a6 6 0 0 1 0 8.400M5 19a10 10 0 0 1 0-14M19 5a10 10 0 0 1 0 14"/>',
    mala: '<rect x="5" y="7" width="14" height="13" rx="2.500"/><path d="M9 7V4.500h6V7M9 11v5M15 11v5"/>',
    aviao: '<path d="M20.500 3.500 3.500 10.500l6 3 3 6z"/><path d="m9.500 13.500 4-4"/>',
    tela: '<rect x="3" y="4.500" width="18" height="12" rx="2.500"/><path d="M8.500 20h7M12 16.500V20"/>',
    coracao: '<path d="M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z"/>',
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
  /* DEPOIMENTOS NOVOS. texto: o que o próprio aluno diz no vídeo dele (legenda do vídeo) ou escreveu no story, sem mudar palavra.
     quem: a linha pequena · post: o vídeo no Instagram · foto: fica no banco (bucket capas, arquivos landing-alunos-…), nunca neste repositório.
     Um id do painel (levi, laura…) usa o card que já existe lá; `de` puxa foto e vídeo desse card e troca só a frase. */
  alunos: {
    thaiur:      { nome: 'Thaiur', quem: 'Cientista e professor universitário', texto: 'Eu já me sentia destravado completamente', post: 'DQK_4QpjOmo', foto: 'thaiur.jpg' },
    braga:       { nome: 'Gabriel Braga', quem: 'Músico profissional', texto: 'Estou muito, muito orgulhoso de mim mesmo pelo resultado que tenho obtido', post: 'DTyLLULEVcY', foto: 'braga.jpg' },
    thiago:      { nome: 'Thiago', quem: 'Agrônomo, nos Estados Unidos', texto: 'Pra chegar aqui nos Estados Unidos você realmente precisa se virar com o inglês', post: 'CcnhjNxjJRO', foto: 'thiago.jpg' },
    thiagoviagem:{ nome: 'Thiago', quem: 'Agrônomo, nos Estados Unidos', texto: 'Pra chegar aqui nos Estados Unidos você realmente precisa se virar com o inglês', post: 'CcnhjNxjJRO', foto: 'thiago-viagem.jpg' },
    daiane:      { nome: 'Daiane', quem: 'Em Nova York', texto: 'Em apenas 7 aulas desbloqueou meu inglês', post: 'CsjgC8NJCsw', foto: 'daiane.jpg' },
    elissajoao:  { nome: 'Elissa e João Vitor', quem: 'Viajando pela Europa', texto: 'Estar aqui na Europa tem sido uma experiência incrível', post: 'DN9HsxdEStM', foto: 'elissa-joao.jpg' },
    leticia:     { nome: 'Letícia', quem: 'Intercâmbio na Irlanda', texto: 'Hoje eu estou vendo os resultados da dedicação', post: 'CrYpRDHMvM3', foto: 'leticia.jpg' },
    isabela:     { nome: 'Isabella', quem: 'Estudando em Londres', texto: 'Essas aulas me ajudaram muito', post: 'C7H8gd0BjRS', foto: 'isabela.jpg' },
    lauraindia:  { nome: 'Laura Zanella Gomes', quem: 'Dentista, voluntária na Índia', texto: 'Me sinto mais confiante com o meu inglês', post: 'Cn7FB2NP8Je', foto: 'laura.jpg' },
    mateus:      { nome: 'Mateus', quem: 'Depois de 8 meses de aula', texto: 'A aula é muito prática, imersa e divertida', post: 'CwRAQDYJMvZ', foto: 'mateus.jpg' },
    mateusjogos: { nome: 'Mateus', quem: 'Começou pelos jogos', texto: 'Estudar com o professor Gediel foi maravilhoso', post: 'CwRAQDYJMvZ', foto: 'mateus.jpg' },
    marcela:     { nome: 'Marcela', quem: 'Com dois meses de aula', texto: 'Tenho evoluído muito muito rápido', foto: 'marcela.jpg' },
    miguel:      { nome: 'Miguel', quem: 'Já no nível avançado', texto: 'Agora eu falo e estou aprendendo muito bem', post: 'Cp2jDKrjpIA', foto: 'miguel.jpg' },
    gabriela:    { nome: 'Gabriela', quem: 'Quase um ano de aula', texto: 'Foi uma experiência única para mim', post: 'Cpu8vBNrTMk', foto: 'gabriela.jpg' },
    bragamusica: { nome: 'Gabriel Braga', quem: 'Músico profissional', texto: 'Estou muito, muito orgulhoso de mim mesmo pelo resultado que tenho obtido', post: 'DTyLLULEVcY', foto: 'braga-musica.jpg' },
    brunonetflix:{ de: 'bruno', texto: 'Assisto Netflix sem legendas e explico memes pros amigos', post: 'DQhFBLKkenT' },
    brunony:     { de: 'bruno', texto: 'Em poucos meses, já falava sobre vários temas', quem: 'Bruno Gastaldo', post: 'DQhFBLKkenT' }
  },
  // cards do Hub sem foto própria
  fotos: { biblia: 'img/biblia-linear.png' },
  nomes: { biblia: 'Bíblia bilíngue' },   // inclusa no Mission
  // nome curto que vai no endereço: Modo Filmes e Séries → filmes
  slug: m => { const s = String(m.nome || m.id).replace(/^Modo /, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); return s.startsWith('filmes') ? 'filmes' : s.replace(/^do-/, ''); }
};
