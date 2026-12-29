/* ÁREA NOVA · os filmes que viram missão. Um filme = um bloco em NVMISSOES, com o mesmo id de filmes-dados.js / filmes-cristaos.js. Filme sem bloco aqui continua abrindo a ficha de sempre.
   Regras: nada de trecho, imagem de cena, roteiro ou legenda copiada; as perguntas são escritas por nós e as falas são curtas.
   · min: minuto do filme (versão de cinema), sempre de fonte lida, nunca de cabeça. Sem fonte, use quando: 'perto do começo' | 'no meio' | 'no final'.
   · Em toda pergunta, a PRIMEIRA opção é a certa: a tela embaralha.
   · onde: conferido na data de onde.em. Quando mudar, troque a lista e a data. */
window.NVMISSOES = {
  'back-to-the-future-1985': {
    br: 'De Volta para o Futuro', nivel: 'B1', dur: '1h56', idade: '12+',
    onde: {
      em: '29/12/2026', link: 'https://www.justwatch.com/br/filme/de-volta-para-o-futuro',
      lista: [['Prime Video', 'Aluguel', 'R$ 6,90'], ['Apple TV', 'Aluguel', 'R$ 9,90'], ['Telecine', 'Assinatura, dentro do Prime Video', ''], ['Universal+', 'Assinatura, dentro do Prime Video', '']]
    },
    pessoas: [
      ['musica', 'Marty McFly', 'A student who plays the guitar.'], ['raio', 'Doc Brown', 'A scientist and Marty’s friend.'], ['livro', 'George McFly', 'Marty’s shy father.'],
      ['coracao', 'Lorraine', 'Marty’s mother.'], ['proibido', 'Biff Tannen', 'The town bully.'], ['estrela', 'Jennifer', 'Marty’s girlfriend.']
    ],
    cenas: [
      { min: 3, t: 'At Doc’s house', q: 'What does Marty break?', o: ['An amplifier', 'A window', 'A clock'] },
      { min: 10, t: 'The flyer', q: 'What does the woman want to save?', o: ['The clock tower', 'The high school', 'The shopping mall'] },
      { min: 12, t: 'The car in front of the house', q: 'Who crashed the family’s car?', o: ['Biff', 'George', 'Marty’s brother'] },
      { min: 20, t: 'The first test', q: 'Who is the first time traveler?', o: ['Einstein, the dog', 'Doc Brown', 'Marty'] },
      { min: 31, t: 'Welcome to 1955', q: 'What does Marty crash into?', o: ['A barn', 'A school', 'A gas station'] },
      { min: 42, t: 'An accident in the street', q: 'Who hits Marty with his car?', o: ['Lorraine’s father', 'Doc Brown', 'The school principal'] },
      { min: 54, t: 'Doc’s big idea', q: 'What will give the car enough power?', o: ['A lightning bolt', 'A new battery', 'More gasoline'] },
      { min: 62, t: 'A visitor at night', q: 'Who does Marty pretend to be?', o: ['Darth Vader', 'Superman', 'A ghost'] },
      { min: 83, t: 'The parking lot', q: 'Who knocks Biff out?', o: ['George', 'Marty', 'Mr. Strickland'] },
      { min: 94, t: 'The storm', q: 'What goes wrong with the plan?', o: ['The cable comes apart', 'The clock stops early', 'Doc loses the car keys'] }
    ],
    quem: [
      { q: 'He climbs the clock tower during the storm.', o: ['Doc Brown', 'George', 'Biff'] },
      { q: 'She takes care of Marty after the accident.', o: ['Lorraine', 'Jennifer', 'Marty’s sister'] },
      { q: 'He works at the café in 1955 and becomes the mayor.', o: ['Goldie Wilson', 'George', 'Doc Brown'] },
      { q: 'He writes science fiction stories.', o: ['George', 'Biff', 'Doc Brown'] },
      { q: 'He plays the guitar at the school dance.', o: ['Marty', 'George', 'Biff'] },
      { q: 'She gets in the car with Marty at the end.', o: ['Jennifer', 'Lorraine', 'Marty’s sister'] }
    ],
    historia: [
      { q: 'Why can’t Marty just drive back to 1985?', o: ['He has no plutonium', 'Biff stole his car', 'He forgot the date'] },
      { q: 'Why do his brother and sister disappear from the photo?', o: ['Their parents may never get together', 'The photo got wet in the rain', 'They traveled to the future'] },
      { q: 'Why does Lorraine fall for Marty and not for George?', o: ['The car hit Marty instead of George', 'George moved to another city', 'Marty wrote her a letter'] },
      { q: 'What was Marty’s plan for the dance?', o: ['George would rescue Lorraine', 'Doc would teach George to fight', 'Biff would say he was sorry'] },
      { q: 'Why does Marty play with the band?', o: ['The guitarist hurt his hand', 'He won the audition', 'Lorraine paid the band'] },
      { q: 'What does Doc do first with Marty’s letter?', o: ['He tears it up', 'He reads it out loud', 'He gives it to George'] },
      { q: 'How does Doc survive the attack in 1985?', o: ['He was wearing a bulletproof vest', 'He ran into the mall', 'Marty stopped the van'] },
      { q: 'What is different about Biff in the new 1985?', o: ['He works for George', 'He is the mayor', 'He lives with Doc'] }
    ],
    frases: [
      { q: 'If George doesn’t kiss Lorraine, Marty will ___.', o: ['disappear', 'disappeared', 'disappearing'] },
      { q: 'Marty wishes he ___ more plutonium.', o: ['had', 'has', 'have'] },
      { q: 'The car has to ___ 88 miles per hour.', o: ['reach', 'arrive', 'touch'] },
      { q: 'Marty writes a letter to ___ Doc about the danger.', o: ['warn', 'hide', 'forget'] },
      { q: 'George is late, but he finally stands ___ to Biff.', o: ['up', 'off', 'over'] },
      { quem: 'Marty', q: 'This is ___.', o: ['heavy', 'light', 'soft'] },
      { quem: 'George', q: 'I’m your ___. I mean, your destiny.', o: ['density', 'dentist', 'identity'] },
      { quem: 'Doc', q: 'Where we’re going, we don’t need ___.', o: ['roads', 'maps', 'wheels'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I had a time machine, I would…']
  }
};
/* o que a tela diz, pra quem usa a plataforma em inglês (entra no dicionário antes de o idioma carregar) */
window.EBG_DIC9 = Object.assign(window.EBG_DIC9 || {}, {
  'Onde assistir': 'Where to watch', 'No Brasil o nome é': 'In Brazil the title is', 'Personagens': 'Characters', 'Guia de cenas': 'Scene guide', 'Quem é quem': 'Who is who', 'O que aconteceu': 'What happened', 'Complete a frase': 'Complete the sentence', 'Conte o filme': 'Tell the movie',
  'Antes': 'Before', 'Durante': 'During', 'Depois': 'After', 'Começar a missão': 'Start the mission', 'Continuar a missão': 'Continue the mission', 'Ver minha missão': 'See my mission', 'Status e nota': 'Status and rating',
  'Aluguel': 'Rent', 'Assinatura, dentro do Prime Video': 'Subscription, inside Prime Video', 'Ver no JustWatch': 'See on JustWatch', 'Escolha o áudio e a legenda em inglês.': 'Choose English audio and English subtitles.',
  'Abra o guia na hora da cena. O minuto pode variar um pouco.': 'Open the guide during the scene. The minute may vary a little.', 'Refazer': 'Try again', 'Apagar as respostas e refazer?': 'Clear the answers and try again?', 'Conferido em': 'Checked on', 'Próxima etapa': 'Next step', 'Concluir a missão': 'Finish the mission', 'Missão cumprida': 'Mission complete',
  'Escolher outro filme': 'Choose another movie', 'Toque e conte em inglês': 'Tap and tell it in English', 'Pode falar': 'Go ahead', 'Termine as etapas de cima': 'Finish the steps above', 'Vou assistir': 'I will watch it'
});
