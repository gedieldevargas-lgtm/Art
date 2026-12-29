/* ÁREA NOVA · preços e produtos do modo professor. Um lugar só: mudou aqui, muda no gerador, na página do aluno e na aba Produtos.
   Mentorias: tabela de valores de 11/11/2026. Casal quinzenal = metade, mensal = um quarto (04/12). Valor 0 = sob consulta.
   Horas avulsas = programa do mês + R$ 300 por hora: conta nossa, a confirmar com o Gediel (aConfirmar). */
(function () {
  'use strict';
  var PROGRAMA = 297, HORA = 300;
  var TIPOS = {
    ind: { n: 'Individual', ic: 'pessoa', gente: 1, plano: 'Gênio', f: { quinz: ['Quinzenal', 779, 2], x1: ['1x por semana', 1500, 4], x2: ['2x por semana', 2600, 8], x3: ['3x por semana', 3400, 12], x4: ['4x por semana', 0, 16], int: ['Intensivo 30 dias', 15000, 0] } },
    casal: { n: 'Casal', ic: 'casal', gente: 2, plano: 'Inteligente', f: { mes: ['1x por mês', 482, 1], quinz: ['Quinzenal', 965, 2], x1: ['1x por semana', 1929, 4] } },
    grupo: { n: 'Grupo', ic: 'pessoas', gente: 4, plano: 'Inteligente', f: { x1: ['1x por semana', 447, 4] } },
    pres: { n: 'Presencial', ic: 'alfinete', gente: 1, plano: 'Gênio', f: { quinz: ['Quinzenal', 1625, 2], x1: ['1x por semana', 2500, 4], x2: ['2x por semana', 0, 8] } },
    horas: { n: 'Horas', ic: 'relogio', gente: 1, plano: 'Gênio', aConfirmar: true }
  };
  var OBJ = {
    conversa: { n: 'Conversar', t: 'conversar sem travar', img: 'm-conversa', e: [['Destravar a boca', 'Suas frases de todo dia, em voz alta'], ['Entender e responder', 'Conversa real, no seu ritmo'], ['Contar histórias', 'Falar de ontem, de hoje e de planos'], ['Conversa solta', 'Assunto livre, sem roteiro']] },
    viagem: { n: 'Viajar', t: 'viajar sem depender de ninguém', img: 'm-orientacao', e: [['Kit de sobrevivência', 'As frases que resolvem quase tudo'], ['Aeroporto e hotel', 'Imigração, check-in e transporte'], ['Rua e restaurante', 'Pedir, perguntar e entender a resposta'], ['Ensaio da viagem', 'A viagem inteira simulada em inglês']] },
    trabalho: { n: 'Trabalho', t: 'crescer no trabalho', img: 'm-business', e: [['Seu trabalho em inglês', 'Explicar o que você faz em um minuto'], ['E-mails e mensagens', 'Escrever claro, sem tradutor'], ['Reuniões', 'Opinar, perguntar e discordar'], ['Apresentar ao vivo', 'Sua apresentação ensaiada e corrigida']] },
    entrevista: { n: 'Entrevista', t: 'passar na entrevista', img: 'm-conversa-b1', e: [['Sua história', 'Quem é você, em dois minutos'], ['Perguntas que caem', 'Respostas suas, não decoradas'], ['Simulado gravado', 'Você se ouve e a gente ajusta'], ['Dia da entrevista', 'Ensaio completo, do oi ao obrigado']] },
    fora: { n: 'Morar fora', t: 'viver em outro país', img: 'm-phrasal', e: [['Primeira semana lá', 'Banco, aluguel e telefone'], ['Resolver problemas', 'Médico, trabalho e documentos'], ['Fazer amigos', 'Conversa leve e gírias do dia a dia'], ['Vida em inglês', 'Um dia inteiro sem português']] },
    prova: { n: 'Prova', t: 'chegar pronto na prova', img: 'm-escrita', e: [['Mapa da prova', 'O que cai e onde você perde ponto'], ['Ouvir e ler', 'Treino com tempo contado'], ['Falar e escrever', 'Correção de cada resposta'], ['Simulado final', 'A prova inteira antes da prova']] },
    musica: { n: 'Música', t: 'cantar e entender de verdade', img: 'm-musica', e: [['Suas músicas', 'Entender o que você já canta'], ['Pronúncia', 'Os sons que o brasileiro troca'], ['Cantar com intenção', 'Ritmo, ligação e emoção'], ['Falar com o público', 'Apresentar a música em inglês']] }
  };
  var TRAVA = {
    vergonha: ['Vergonha de falar', 'Você fala desde o primeiro encontro'], ouvir: ['Não entendo nativos', 'Áudio real toda semana, do lento ao rápido'], palavra: ['Faltam palavras', 'Vocabulário do seu dia, revisado na hora certa'],
    rotina: ['Falta constância', 'Checklist diário que cabe na sua rotina'], gramatica: ['Travo na gramática', 'Estrutura pela fala, sem decorar regra'], som: ['Pronúncia', 'Correção som por som, com gravação']
  };
  var NIVEL = { zero: 'Do zero', A1: 'A1', A2: 'A2', B1: 'B1', B2: 'B2', C1: 'C1' }, TEMPO = { 10: '10 min', 20: '20 min', 30: '30 min', 60: '1 hora' };
  var rs = function (n) { return 'R$ ' + Number(n || 0).toLocaleString('pt-BR', { maximumFractionDigits: 0 }); };
  function preco(q) { if (q.t === 'horas') return PROGRAMA * q.m + HORA * q.h; var f = (TIPOS[q.t].f || {})[q.f]; return f ? f[1] : 0; }
  function meses(q) { return q.f === 'int' ? 1 : q.m; }
  function ritmo(q) { if (q.t === 'horas') return q.h + (q.h > 1 ? ' horas' : ' hora') + ' de mentoria'; var f = TIPOS[q.t].f[q.f]; return f ? f[0] : ''; }
  function encontros(q) { if (q.t === 'horas') return q.h + (q.h > 1 ? ' encontros' : ' encontro') + ' de 1 hora'; if (q.f === 'int') return 'Encontro todo dia, 1h30'; var n = TIPOS[q.t].f[q.f][2]; return n + (n > 1 ? ' encontros por mês' : ' encontro por mês'); }
  /* a jornada: quatro etapas do objetivo espalhadas no tempo contratado */
  function jornada(q) {
    var e = OBJ[q.o].e, m = meses(q);
    if (q.t === 'horas') { var n = Math.min(4, q.h), pega = n === 1 ? [3] : n === 2 ? [0, 3] : n === 3 ? [0, 1, 3] : [0, 1, 2, 3]; return pega.map(function (k, i) { var a = Math.floor(i * q.h / n) + 1, b = Math.floor((i + 1) * q.h / n); return [a === b ? 'Encontro ' + a : 'Encontros ' + a + ' a ' + b, e[k][0], e[k][1]]; }); }
    return e.map(function (x, i) { var u = m < 4 ? 'Semana' : 'Mês', T = m < 4 ? m * 4 : m, a = Math.floor(i * T / 4) + 1, b = Math.floor((i + 1) * T / 4); return [a === b ? u + ' ' + a : (m < 4 ? 'Semanas ' : 'Meses ') + a + ' a ' + b, x[0], x[1]]; });
  }
  function incluso(q) {
    var l = [['calendario', encontros(q)], ['modulos', 'Programa completo, plano ' + TIPOS[q.t].plano], ['camera', 'Lives com replay']];
    l.push(TIPOS[q.t].plano === 'Gênio' ? ['livros', 'Todos os e-books'] : ['livros', 'Todos os materiais']); l.push(['microfone', 'Prática de fala por voz'], ['jogos', 'Jogos e filmes em inglês'], ['grafico', 'Relatório da sua evolução'], ['conversa', 'Tira-dúvidas com o professor']); return l;
  }
  function resumo(q) { var m = meses(q); if (q.t === 'horas') return ritmo(q) + ', ' + m + (m > 1 ? ' meses' : ' mês'); return TIPOS[q.t].n + ', ' + ritmo(q).replace(/^\D/, function (c) { return c.toLowerCase(); }) + (q.f === 'int' ? '' : ', ' + m + (m > 1 ? ' meses' : ' mês')); }
  /* o orçamento viaja no próprio link enquanto o banco não guarda */
  function codifica(q) { return btoa(unescape(encodeURIComponent(JSON.stringify(q)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function decodifica(s) { try { return JSON.parse(decodeURIComponent(escape(atob(String(s).replace(/-/g, '+').replace(/_/g, '/'))))); } catch (e) { return null; } }
  /* só entra o que o gerador sabe fazer: link mexido vira nada */
  function confere(q) {
    if (!q || typeof q !== 'object' || !TIPOS[q.t] || !OBJ[q.o]) return null; var s = function (x, n) { return String(x == null ? '' : x).replace(/\s+/g, ' ').trim().slice(0, n); }, i = function (x, a, b, d) { x = Math.round(+x); return x >= a && x <= b ? x : d; };
    var o = { t: q.t, o: q.o, n: s(q.n, 40), m: i(q.m, 1, 24, 6), h: i(q.h, 1, 60, 4), q: i(q.q, 1, 60, TIPOS[q.t].gente), f: q.f, ni: NIVEL[q.ni] ? q.ni : '', td: TEMPO[q.td] ? +q.td : 0, x: s(q.x, 220), pr: s(q.pr, 60), w: String(q.w || '').replace(/\D/g, '').slice(0, 15), g: q.g ? 1 : 0, d: /^\d{4}-\d\d-\d\d$/.test(q.d) ? q.d : '', val: i(q.val, 1, 60, 7) };
    if (q.t !== 'horas' && !TIPOS[q.t].f[q.f]) return null; o.i = (Array.isArray(q.i) ? q.i : []).filter(function (k) { return /^[a-z]{4,14}$/.test(k); }).slice(0, 2); o.tr = (Array.isArray(q.tr) ? q.tr : []).filter(function (k) { return TRAVA[k]; }).slice(0, 3); o.p = i(q.p, 1, 200000, preco(o)); return o.p ? o : null;
  }
  var P = 'https://pay.kiwify.com.br/', N = '.netlify.app/';
  /* captador: 3 perguntas rápidas e a oferta. pagar: direto no pagamento, pra quem já decidiu. Conferidos em 25/12/2026 */
  var PROD = [
    { k: 'programa', n: 'Programa Inteligente', v: '6x ' + rs(PROGRAMA), img: 'nova/img/programa.webp', s: ['curso'], l: 'https://diagnosticogediel' + N, p: P + 'CohRPDI', m: 'esse teste rápido mostra por onde começar o seu inglês e como o programa pode te ajudar' },
    { k: 'mission', n: 'Plano Mission', v: 'R$ 25 por mês', img: 'nova/img/devocional.webp', s: ['curso', 'fe'], l: 'https://captadoreom' + N, p: P + 'oIjfTK8', m: 'aqui você aprende inglês com a Bíblia, em devocionais curtos' },
    { k: 'secreta', n: 'Aula Secreta', v: 'R$ 47', img: 'nova/img/m-idioms.webp', s: ['curso', 'fala'], l: 'https://aulasecreta' + N, p: P + 'jykOqZL', m: 'essa aula mostra o que destrava a fala antes de estudar mais' },
    { k: 'viagem', n: 'Passaporte do Inglês', v: 'R$ 27', img: 'img/capa-viagens.webp', s: ['viagem', 'livro'], l: 'https://ebookviagens' + N, p: P + 'KLUPohN', m: 'pra sua viagem: o que falar do aeroporto ao restaurante' },
    { k: 'visto', n: 'Guia do Visto', v: 'E-book', img: 'img/ebooks/visto.webp', s: ['viagem', 'livro'], l: 'https://guiavistoamericano' + N, m: 'pra treinar a entrevista do visto americano em inglês' },
    { k: 'destrave', n: 'Destrave Seu Inglês', v: 'R$ 14,90', img: 'img/ebooks/destrave.webp', s: ['fala', 'livro'], l: 'https://intelligentpronounciation' + N, p: P + 'ODOhEzc', m: 'pronúncia escrita do jeito que a gente lê em português' },
    { k: 'kit', n: 'Kit de Frases', v: 'R$ 12,90', img: 'img/ebooks/kit.webp', s: ['fala', 'zero', 'livro'], l: 'https://kitdefrases' + N, p: P + 'Alm4r49', m: 'frases prontas pra situações reais, pra usar hoje mesmo' },
    { k: 'guia', n: 'Guia A1 a B2', v: 'R$ 29,90', img: 'img/ebooks/guia.webp', s: ['zero', 'livro'], l: 'https://guia-a1-b2' + N, p: P + 'XDP7hfQ', m: 'o mapa do que estudar em cada nível, do A1 ao B2' },
    { k: 'dois', n: 'Inglês a Dois', v: 'R$ 37', img: 'img/ebooks/dois.webp', s: ['casal', 'livro'], l: 'https://inglesadois' + N, m: 'um plano de 15 meses pra casal aprender junto' },
    { k: 'biblia', n: 'Bíblia Linear', v: 'R$ 37', img: 'nova/img/biblia.webp', s: ['fe', 'livro'], p: P + 'M3SRe7s', m: 'as cartas de João em inglês e português, linha por linha' },
    { k: 'bussola', n: 'Teste de nível', v: 'Grátis', img: 'nova/img/m-orientacao.webp', s: ['gratis', 'zero'], l: 'https://englishbygediel' + N + 'nivel.html', m: 'descobre o seu nível de inglês, é grátis' },
    { k: 'prisma', n: 'Teste de inteligências', v: 'Grátis', img: 'nova/img/m-diagnostico.webp', s: ['gratis'], l: 'https://englishbygediel' + N + 'prisma.html', m: 'descobre o jeito que você aprende melhor, é grátis' },
    { k: 'cadastro', n: 'Área gratuita', v: 'Grátis', img: 'nova/img/cu-hero.webp', s: ['gratis', 'zero'], l: 'https://englishbygediel' + N + 'cadastro.html?u=gratis', m: 'entra na área de alunos sem pagar nada: jogos, testes e lives abertas' }
  ];
  var FILTRO = [['', 'Tudo'], ['zero', 'Do zero'], ['fala', 'Fala'], ['viagem', 'Viagem'], ['casal', 'Casal'], ['fe', 'Fé'], ['curso', 'Cursos'], ['livro', 'E-books'], ['gratis', 'Grátis']];
  window.EBG_OFERTAS = { PROGRAMA: PROGRAMA, HORA: HORA, TIPOS: TIPOS, OBJ: OBJ, TRAVA: TRAVA, NIVEL: NIVEL, TEMPO: TEMPO, PROD: PROD, FILTRO: FILTRO, rs: rs, preco: preco, meses: meses, ritmo: ritmo, jornada: jornada, incluso: incluso, resumo: resumo, codifica: codifica, decodifica: decodifica, confere: confere };
})();
