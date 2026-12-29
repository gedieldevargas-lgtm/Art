/* ÁREA NOVA · os filmes que viram missão. Um filme = um bloco em NVMISSOES, com o mesmo id de filmes-dados.js / filmes-cristaos.js. Filme sem bloco aqui continua abrindo a ficha de sempre.
   Regras: nada de trecho, imagem de cena, roteiro ou legenda copiada; as perguntas são escritas por nós e as falas são curtas.
   · min: minuto APROXIMADO (versão de cinema), sempre de fonte lida, nunca de cabeça; a tela mostra com ~. Não foi cronometrado com o filme. Sem fonte, use quando: 'Começo' | 'Meio' | 'Final'.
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
  },
  'enchanted-2007': {
    br: 'Encantada', nivel: 'B1', dur: '1h47', idade: 'Livre',
    onde: {
      em: '29/12/2026', link: 'https://www.justwatch.com/br/filme/encantada',
      lista: [['Disney+', 'Assinatura', '']]
    },
    pessoas: [
      ['brilho', 'Giselle', 'A cheerful girl from a magic land.'],
      ['predio', 'Robert', 'A divorce lawyer in New York.'],
      ['estrela', 'Morgan', 'Robert’s young daughter.'],
      ['escudo', 'Prince Edward', 'Giselle’s brave prince.'],
      ['proibido', 'Queen Narissa', 'Edward’s stepmother. She loves power.'],
      ['natureza', 'Pip', 'A chipmunk and Giselle’s best friend.']
    ],
    cenas: [
      { min: 3, t: 'In the little forest house', q: 'What is Giselle making?', o: ['A statue of her dream prince', 'A cake for her friends', 'A bed for the animals'] },
      { min: 9, t: 'On the way to the wedding', q: 'Where does the old woman push Giselle?', o: ['Into a well', 'Into a river', 'Into a dark cave'] },
      { min: 18, t: 'Lost in the rain', q: 'Where is Giselle standing?', o: ['On a billboard', 'On a bridge', 'On a bus'] },
      { min: 25, t: 'Time to clean!', q: 'Who helps Giselle clean the apartment?', o: ['Animals from the city', 'The neighbors', 'Robert and Nancy'] },
      { min: 32, t: 'Something new to wear', q: 'What is Giselle’s new dress made from?', o: ['The curtains', 'A tablecloth', 'Robert’s shirts'] },
      { min: 44, t: 'A stop in the park', q: 'Who does Giselle give the money to?', o: ['An old woman', 'A bus driver', 'A young singer'] },
      { min: 50, t: 'A special delivery', q: 'Who takes the flowers to Nancy?', o: ['Some birds', 'A taxi driver', 'Morgan'] },
      { min: 60, t: 'Dinner at the restaurant', q: 'What does Pip stop Giselle from doing?', o: ['Drinking from her glass', 'Paying for the dinner', 'Calling Prince Edward'] },
      { min: 69, t: 'Edward at the apartment', q: 'What does Giselle ask Edward for?', o: ['A date', 'A new ring', 'A horse'] },
      { min: 91, t: 'At the top of the building', q: 'Who saves Robert?', o: ['Giselle', 'Edward', 'Nathaniel'] }
    ],
    quem: [
      { q: 'He follows Edward and brings poisoned apples.', o: ['Nathaniel', 'Robert', 'Pip'] },
      { q: 'She believes that Giselle is a real princess.', o: ['Morgan', 'Nancy', 'Queen Narissa'] },
      { q: 'He can’t speak in New York.', o: ['Pip', 'Edward', 'Nathaniel'] },
      { q: 'She marries Edward in the end.', o: ['Nancy', 'Giselle', 'Morgan'] },
      { q: 'He says he doesn’t dance, but he can.', o: ['Robert', 'Pip', 'Nathaniel'] },
      { q: 'She disguises herself as an old woman.', o: ['Queen Narissa', 'Nancy', 'Giselle'] }
    ],
    historia: [
      { q: 'Why is Narissa against the wedding?', o: ['She will lose her throne', 'She wants to marry Edward', 'She has no money for a party'] },
      { q: 'How does Edward get to New York?', o: ['He goes down the well', 'He flies on a dragon', 'He walks through a mirror'] },
      { q: 'Why does Robert let Giselle stay?', o: ['Morgan wants her to stay', 'Nancy asks him to help', 'Giselle pays him well'] },
      { q: 'Why does Nancy leave the apartment?', o: ['She thinks Robert is cheating', 'She is afraid of the animals', 'She is late for the ball'] },
      { q: 'Where is the costume ball?', o: ['At the Woolworth Building', 'At the Empire State Building', 'At Robert’s office'] },
      { q: 'What does Narissa say the apple will do?', o: ['Make Giselle forget Robert', 'Make Giselle a queen', 'Make Giselle’s voice better'] },
      { q: 'Whose kiss wakes Giselle up?', o: ['Robert’s', 'Edward’s', 'Nathaniel’s'] },
      { q: 'What does Giselle do for work in the end?', o: ['She makes clothes', 'She teaches singing', 'She works as a lawyer'] }
    ],
    frases: [
      { q: 'If Edward gets married, Narissa will ___ her throne.', o: ['lose', 'loses', 'losing'] },
      { q: 'Giselle had never ___ to New York before.', o: ['been', 'being', 'went'] },
      { q: 'Robert wishes Giselle ___ stop singing in public.', o: ['would', 'will', 'can'] },
      { q: 'Giselle slowly falls ___ love with Robert.', o: ['in', 'on', 'for'] },
      { q: 'At the ball, Narissa turns ___ a dragon.', o: ['into', 'onto', 'over'] },
      { q: 'Pip knows about the plan, but he can’t ___ Edward.', o: ['tell', 'say', 'speak'] },
      { quem: 'Giselle', q: 'No one has been very ___ to me.', o: ['nice', 'bad', 'late'] },
      { quem: 'Robert', q: 'Yeah, well, welcome to ___.', o: ['New York', 'Andalasia', 'the castle'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I met a princess in my city, I would…']
  },
  'forrest-gump-1994': {
    br: 'Forrest Gump: O Contador de Histórias', nivel: 'B1', dur: '2h22', idade: '14+',
    onde: {
      em: '29/12/2026', link: 'https://www.justwatch.com/br/filme/forrest-gump-o-contador-de-historias',
      lista: [['Paramount+', 'Assinatura', ''], ['Paramount+', 'Assinatura, dentro do Prime Video', ''], ['Prime Video', 'Aluguel', 'R$ 9,90'], ['Apple TV', 'Aluguel', 'R$ 11,90']]
    },
    pessoas: [
      ['corrida', 'Forrest Gump', 'A kind man who tells his life story.'],
      ['musica', 'Jenny Curran', 'Forrest’s best friend from school.'],
      ['casa', 'Mrs. Gump', 'Forrest’s mother, who rents out rooms.'],
      ['aperto', 'Bubba Blue', 'A soldier who loves shrimp.'],
      ['escudo', 'Lt. Dan Taylor', 'Forrest’s leader in the Army.'],
      ['trofeu', 'Coach Bryant', 'The coach of the college football team.']
    ],
    cenas: [
      { min: 2, t: 'At the bus stop', q: 'What does Forrest keep in his case?', o: ['A white feather', 'A red flower', 'A gold watch'] },
      { min: 12, t: 'The first day of school', q: 'Who lets Forrest sit down on the bus?', o: ['Jenny', 'The bus driver', 'His teacher'] },
      { min: 29, t: 'A visit to the White House', q: 'What is Forrest’s problem there?', o: ['He needs the bathroom', 'He lost his ticket', 'He forgot his speech'] },
      { min: 31, t: 'A new life in the Army', q: 'What does Bubba love to talk about?', o: ['Shrimp', 'Football', 'Music'] },
      { min: 48, t: 'Under attack', q: 'What does Forrest do after he runs away?', o: ['He goes back to help the others', 'He hides until the next morning', 'He phones his mother for help'] },
      { min: 91, t: 'Life on the boat', q: 'What is the problem with the new business?', o: ['They can’t catch any shrimp', 'They can’t start the engine', 'They can’t agree on a name'] },
      { min: 98, t: 'A phone call from home', q: 'Why does Forrest leave the boat?', o: ['His mother is ill', 'The Army needs him', 'He is afraid of storms'] },
      { min: 103, t: 'A visitor at the house', q: 'What is Forrest doing when Jenny arrives?', o: ['He is cutting the grass', 'He is painting the door', 'He is playing ping-pong'] },
      { min: 112, t: 'On the road', q: 'How long does Forrest keep running?', o: ['For more than three years', 'For about three weeks', 'For one long summer'] },
      { min: 120, t: 'A surprise in Savannah', q: 'Who does Forrest meet at Jenny’s home?', o: ['A boy with the same name as him', 'A soldier from his old group', 'A coach from his old college'] }
    ],
    quem: [
      { q: 'He loses his legs in the war.', o: ['Lt. Dan', 'Bubba', 'Forrest'] },
      { q: 'He wants to buy a shrimp boat after the war.', o: ['Bubba', 'Lt. Dan', 'Coach Bryant'] },
      { q: 'She dreams of becoming a famous singer.', o: ['Jenny', 'Mrs. Gump', 'The bus driver'] },
      { q: 'He copies the way young Forrest dances.', o: ['Elvis Presley', 'John Lennon', 'President Kennedy'] },
      { q: 'She says that life is like a box of chocolates.', o: ['Mrs. Gump', 'Jenny', 'Bubba’s mother'] },
      { q: 'He is one of the smartest children in his class.', o: ['Forrest’s son', 'Young Forrest', 'Young Bubba'] }
    ],
    historia: [
      { q: 'Why doesn’t the school want Forrest at first?', o: ['His IQ score is too low', 'He is too old for the class', 'He lives too far away'] },
      { q: 'How does Forrest find out that he can run fast?', o: ['He runs away from some bullies', 'He enters a race at school', 'His mother gives him lessons'] },
      { q: 'Why does a college give Forrest a place?', o: ['He is a very fast football player', 'He gets high grades in every test', 'He wins a singing competition'] },
      { q: 'Why is Lt. Dan angry when Forrest saves him?', o: ['He wanted to die in battle', 'He wanted to win a medal', 'He wanted to save Bubba'] },
      { q: 'How does Forrest pay for his boat?', o: ['With money from a ping-pong ad', 'With money from his football team', 'With money from Jenny’s concerts'] },
      { q: 'Why does the shrimp business finally do well?', o: ['A storm destroys the other boats', 'A famous chef buys the company', 'They move the boat to California'] },
      { q: 'How does Lt. Dan make them even richer?', o: ['He buys shares in Apple', 'He opens a big hotel', 'He wins the lottery'] },
      { q: 'Why is Forrest waiting at the bus stop?', o: ['He is going to visit Jenny', 'He is going back to the Army', 'He is going to meet Lt. Dan'] }
    ],
    frases: [
      { q: 'If Forrest hadn’t run, the bullies ___ him.', o: ['would have caught', 'will have caught', 'had caught'] },
      { q: 'Forrest is very good ___ ping-pong.', o: ['at', 'on', 'of'] },
      { q: 'Forrest keeps his ___ to Bubba and buys a boat.', o: ['promise', 'permission', 'advice'] },
      { q: 'Forrest asks Jenny to marry him, but she ___ no.', o: ['says', 'tells', 'speaks'] },
      { q: 'After three years, Forrest gives ___ running and goes home.', o: ['up', 'off', 'over'] },
      { quem: 'Forrest', q: 'Life was like a box of ___.', o: ['chocolates', 'flowers', 'tools'] },
      { quem: 'Forrest', q: 'Stupid is as stupid ___.', o: ['does', 'do', 'doing'] },
      { quem: 'Forrest', q: 'I’m pretty tired. I think I’ll go ___ now.', o: ['home', 'house', 'homes'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I could run across my country, I would…']
  },
  'harry-potter-and-the-sorcerer-s-stone-2001': {
    br: 'Harry Potter e a Pedra Filosofal', nivel: 'B1', dur: '2h32', idade: '10+',
    onde: {
      em: '29/12/2026', link: 'https://www.justwatch.com/br/filme/harry-potter-e-a-pedra-filosofal',
      lista: [['Prime Video', 'Assinatura', ''], ['HBO Max', 'Assinatura', ''], ['HBO Max', 'Assinatura, dentro do Prime Video', ''], ['Apple TV', 'Aluguel', 'R$ 7,90']]
    },
    pessoas: [
      ['raio', 'Harry Potter', 'A boy with a scar on his forehead.'],
      ['aperto', 'Ron Weasley', 'A boy Harry meets on the train.'],
      ['livro', 'Hermione Granger', 'A very good student.'],
      ['natureza', 'Hagrid', 'A giant man who works at the school.'],
      ['estrela', 'Dumbledore', 'The head of the school.'],
      ['olho', 'Snape', 'The Potions teacher.']
    ],
    cenas: [
      { min: 7, t: 'A day at the zoo', q: 'What suddenly disappears?', o: ['The glass', 'The door', 'The sign'] },
      { min: 14, t: 'A late visitor', q: 'What does Hagrid bring for Harry?', o: ['A birthday cake', 'A broomstick', 'A pair of glasses'] },
      { min: 25, t: 'In a very old shop', q: 'What is Harry looking for?', o: ['A wand', 'A hat', 'A cat'] },
      { min: 45, t: 'The talking hat', q: 'Which house does Harry want to avoid?', o: ['Slytherin', 'Gryffindor', 'Hufflepuff'] },
      { min: 57, t: 'The first flying lesson', q: 'What does Draco take?', o: ['Neville’s Remembrall', 'Harry’s glasses', 'Ron’s wand'] },
      { min: 59, t: 'The wrong door', q: 'What do the three friends find?', o: ['A dog with three heads', 'A box full of gold', 'A teacher asleep in a chair'] },
      { min: 70, t: 'Danger in the bathroom', q: 'Who is trapped with the troll?', o: ['Hermione', 'Neville', 'Professor McGonagall'] },
      { min: 82, t: 'The big match', q: 'Where does Harry catch the Golden Snitch?', o: ['In his mouth', 'In his shoe', 'In his hat'] },
      { min: 87, t: 'A present with no name', q: 'What can Harry do with his present?', o: ['Become invisible', 'Speak to ghosts', 'Travel in time'] },
      { min: 125, t: 'A dangerous game', q: 'Why does Ron let the queen hit him?', o: ['So that Harry can win the game', 'So that Hermione can run away', 'So that the game can start again'] }
    ],
    quem: [
      { q: 'He gives Harry an owl for his birthday.', o: ['Hagrid', 'Dumbledore', 'Ron'] },
      { q: 'She repairs Harry’s glasses on the train.', o: ['Hermione', 'Mrs. Weasley', 'Professor McGonagall'] },
      { q: 'He falls off his broom and breaks his wrist.', o: ['Neville', 'Ron', 'Draco'] },
      { q: 'She takes Harry to meet the team captain.', o: ['Professor McGonagall', 'Madame Hooch', 'Hermione'] },
      { q: 'He is the captain of the Gryffindor team.', o: ['Oliver Wood', 'Percy Weasley', 'Draco Malfoy'] },
      { q: 'He gets a pig’s tail from Hagrid.', o: ['Dudley', 'Uncle Vernon', 'Draco'] }
    ],
    historia: [
      { q: 'Why can’t Harry read his first letters?', o: ['The Dursleys take them away', 'The owls lose them at sea', 'They are in another language'] },
      { q: 'Why is Harry already famous?', o: ['He survived Voldemort’s attack', 'He won a big Quidditch match', 'He is Dumbledore’s grandson'] },
      { q: 'Why does Hermione become friends with the boys?', o: ['They save her from the troll', 'They help her with homework', 'They find her lost cat'] },
      { q: 'What does Harry see first in the magic mirror?', o: ['His parents', 'His old bedroom', 'His teachers'] },
      { q: 'How can you make the three-headed dog sleep?', o: ['You play music', 'You give it milk', 'You turn off the lights'] },
      { q: 'Who really wanted to steal the Stone for Voldemort?', o: ['Professor Quirrell', 'Professor Snape', 'Hagrid'] },
      { q: 'What protected Harry from Voldemort?', o: ['His mother’s sacrifice', 'His new magic wand', 'His father’s old cloak'] },
      { q: 'Why does Neville win points at the end?', o: ['He stood up to his friends', 'He won the chess game', 'He found the Stone'] }
    ],
    frases: [
      { q: 'If Harry didn’t have the cloak, Filch ___ see him.', o: ['would', 'will', 'does'] },
      { q: 'Harry wishes he ___ talk to his parents.', o: ['could', 'can', 'will'] },
      { q: 'Harry gets ___ well with Ron from the first day.', o: ['on', 'up', 'over'] },
      { q: 'Hermione ___ a lie to protect Harry and Ron.', o: ['tells', 'says', 'speaks'] },
      { q: 'Harry is looking forward to ___ magic at Hogwarts.', o: ['learning', 'learn', 'learned'] },
      { quem: 'Hagrid', q: 'You’re a ___, Harry.', o: ['wizard', 'magic', 'school'] },
      { quem: 'Hagrid', q: 'Shouldn’t have ___ that.', o: ['said', 'say', 'saying'] },
      { quem: 'Dumbledore', q: 'I would trust Hagrid ___ my life.', o: ['with', 'from', 'at'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I had an invisibility cloak, I would…']
  },
  'jumanji-1995': {
    br: 'Jumanji', nivel: 'B1', dur: '1h44', idade: 'Livre',
    onde: {
      em: '29/12/2026', link: 'https://www.justwatch.com/br/filme/jumanji',
      lista: [['Netflix', 'Assinatura', ''], ['HBO Max', 'Assinatura', ''], ['Sony One', 'Assinatura, dentro do Prime Video', ''], ['Prime Video', 'Aluguel', 'R$ 4,90'], ['Apple TV', 'Aluguel', 'R$ 11,90']]
    },
    pessoas: [
      ['planta', 'Alan Parrish', 'A boy who finds a strange game.'],
      ['estrela', 'Sarah Whittle', 'Alan’s friend in 1969.'],
      ['coracao', 'Judy Shepherd', 'Peter’s older sister.'],
      ['numeros', 'Peter Shepherd', 'A quiet boy with an older sister.'],
      ['trabalho', 'Carl Bentley', 'A worker at the shoe factory.'],
      ['proibido', 'Van Pelt', 'A dangerous hunter.']
    ],
    cenas: [
      { min: 14, t: 'The first game, in 1969', q: 'What chases Sarah out of the house?', o: ['A group of bats', 'A big spider', 'An angry dog'] },
      { min: 26, t: 'Noise in the kitchen', q: 'Who is making a mess?', o: ['Some monkeys', 'Some birds', 'Some rats'] },
      { min: 31, t: 'A man from the jungle', q: 'Which numbers could bring Alan back?', o: ['A five or an eight', 'A three or a ten', 'A six or a nine'] },
      { min: 36, t: 'The old factory', q: 'Why did the factory close?', o: ['The owner was looking for his son', 'The owner moved to another country', 'The owner lost a card game'] },
      { min: 49, t: 'Sarah says no', q: 'How does Alan make Sarah play again?', o: ['He tricks her with the dice', 'He offers her some money', 'He calls her mother'] },
      { min: 55, t: 'A new enemy', q: 'Who comes out of the game?', o: ['A hunter', 'A pirate', 'A king'] },
      { min: 59, t: 'Run!', q: 'What is coming through the house?', o: ['A lot of wild animals', 'A river of hot mud', 'A very fast train'] },
      { min: 79, t: 'Bad weather', q: 'What starts inside the house?', o: ['A rainstorm', 'A snowstorm', 'A sandstorm'] },
      { min: 85, t: 'In the attic', q: 'Where is Alan stuck?', o: ['In the floor', 'In a mirror', 'In the chimney'] },
      { min: 97, t: 'A Christmas party', q: 'What does Alan offer to Jim Shepherd?', o: ['A job', 'A car', 'A dog'] }
    ],
    quem: [
      { q: 'He becomes a police officer.', o: ['Carl', 'Sam Parrish', 'Van Pelt'] },
      { q: 'She works as a fortune-teller in 1995.', o: ['Sarah', 'Aunt Nora', 'Judy'] },
      { q: 'He starts to turn into a monkey.', o: ['Peter', 'Alan', 'Carl'] },
      { q: 'She moves into the old house with Judy and Peter.', o: ['Aunt Nora', 'Sarah', 'Alan’s mother'] },
      { q: 'He owns the shoe factory in 1969.', o: ['Sam Parrish', 'Carl', 'Van Pelt'] },
      { q: 'She invents a story about her parents’ work.', o: ['Judy', 'Sarah', 'Aunt Nora'] }
    ],
    historia: [
      { q: 'Why does Carl lose his job in 1969?', o: ['He takes the blame for Alan', 'He arrives late every day', 'He steals a pair of shoes'] },
      { q: 'How does Alan find the game?', o: ['He hears the sound of drums', 'He sees an ad in a newspaper', 'He gets it for his birthday'] },
      { q: 'What do Alan and his father argue about?', o: ['A boarding school', 'A broken window', 'A summer holiday'] },
      { q: 'Why do the children decide to keep playing?', o: ['To make everything normal again', 'To win a prize of real gold', 'To become famous in their town'] },
      { q: 'Why do they need to find Sarah?', o: ['It is her turn to play', 'She has the only key', 'She can talk to animals'] },
      { q: 'Which animal takes the game?', o: ['A pelican', 'A monkey', 'A zebra'] },
      { q: 'Why does Peter’s body start to change?', o: ['He tried to cheat in the game', 'He ate a fruit from the jungle', 'He touched the purple flower'] },
      { q: 'What year is it for Alan after he wins the game?', o: ['1969', '1995', '1869'] }
    ],
    frases: [
      { q: 'If they don’t finish the game, the animals ___ go away.', o: ['won’t', 'wouldn’t', 'didn’t'] },
      { q: 'When Alan returns, he has ___ in the jungle for 26 years.', o: ['been', 'be', 'was'] },
      { q: 'Sarah wishes she ___ never played the game.', o: ['had', 'has', 'have'] },
      { q: 'The children are afraid ___ the lion.', o: ['of', 'from', 'with'] },
      { q: 'Peter ___ have cheated. Now he looks like a monkey.', o: ['shouldn’t', 'didn’t', 'isn’t'] },
      { q: 'The hunter is looking ___ Alan all over the town.', o: ['for', 'after', 'like'] },
      { quem: 'Alan', q: 'Crying never helped anybody ___ anything, okay?', o: ['do', 'does', 'did'] },
      { quem: 'Van Pelt', q: 'End of the ___, Sonny Jim.', o: ['line', 'door', 'table'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I had to play Jumanji, I would…']
  },
  'legally-blonde-2001': {
    br: 'Legalmente Loira', nivel: 'B1', dur: '1h36', idade: '10+',
    onde: {
      em: '29/12/2026', link: 'https://www.justwatch.com/br/filme/legalmente-loira',
      lista: [['MGM+', 'Assinatura, dentro do Prime Video', ''], ['Universal+', 'Assinatura, dentro do Prime Video', ''], ['MGM+', 'Assinatura, dentro da Apple TV', ''], ['Prime Video', 'Aluguel', 'R$ 11,90'], ['Apple TV', 'Aluguel', 'R$ 11,90']]
    },
    pessoas: [
      ['estrela', 'Elle Woods', 'A fashion student with a little dog.'],
      ['bandeira', 'Warner', 'Elle’s boyfriend. He wants to be a senator.'],
      ['maleta', 'Emmett', 'A young lawyer.'],
      ['livro', 'Vivian', 'A serious law student.'],
      ['brilho', 'Paulette', 'Elle’s new friend outside the university.'],
      ['predio', 'Professor Callahan', 'A law professor with his own firm.']
    ],
    cenas: [
      { min: 4, t: 'Shopping for a dress', q: 'How does the saleswoman try to trick Elle?', o: ['She says an old dress is new', 'She hides the red dress', 'She gives her the wrong size'] },
      { min: 7, t: 'A special dinner', q: 'What does Elle expect from Warner?', o: ['A marriage proposal', 'A trip to Paris', 'A new car'] },
      { min: 11, t: 'A broken heart', q: 'What does Elle throw at the screen?', o: ['A box of chocolates', 'A glass of water', 'A pink shoe'] },
      { min: 13, t: 'A talk about the future', q: 'How many back-up schools does Elle want?', o: ['None', 'Two', 'Five'] },
      { min: 20, t: 'The first day at Harvard', q: 'Who arrives at Harvard with Elle?', o: ['Her dog', 'Her mother', 'Her professor'] },
      { min: 30, t: 'After a bad day', q: 'Where does Elle go to feel better?', o: ['To a beauty salon', 'To the library', 'To the gym'] },
      { min: 52, t: 'Back at the salon', q: 'What does Elle have in her hair?', o: ['Two flowers', 'A blue scarf', 'Her sunglasses'] },
      { min: 75, t: 'In the elevator', q: 'What has Elle decided to do?', o: ['Leave law school', 'Go to a party', 'Buy a new suit'] },
      { min: 82, t: 'In court', q: 'What is Elle wearing?', o: ['A pink dress', 'A black suit', 'A gray coat'] },
      { min: 89, t: 'Outside the court', q: 'What does Warner want now?', o: ['To be Elle’s boyfriend again', 'To work for Emmett', 'To say goodbye to Vivian'] }
    ],
    quem: [
      { q: 'He works for Callahan and believes in Elle.', o: ['Emmett', 'Warner', 'Enrique'] },
      { q: 'She does nails and misses her dog.', o: ['Paulette', 'Vivian', 'Brooke'] },
      { q: 'She gets engaged to Warner.', o: ['Vivian', 'Paulette', 'Brooke'] },
      { q: 'She tells Elle to leave her class.', o: ['Professor Stromwell', 'Paulette', 'Brooke'] },
      { q: 'She is a famous fitness instructor.', o: ['Brooke', 'Chutney', 'Vivian'] },
      { q: 'She says she was in the shower.', o: ['Chutney', 'Paulette', 'Vivian'] }
    ],
    historia: [
      { q: 'Why does Warner break up with Elle?', o: ['He says she isn’t serious enough', 'He says she studies too much', 'He says she lives too far away'] },
      { q: 'What helps Elle get into Harvard?', o: ['A great test score', 'A letter from Warner', 'A gift from her father'] },
      { q: 'What trick does Vivian play on Elle?', o: ['She says it’s a costume party', 'She hides Elle’s books', 'She changes Elle’s test'] },
      { q: 'How does Elle help Paulette?', o: ['She gets her dog back', 'She pays her rent', 'She paints her salon'] },
      { q: 'Why does Brooke hide where she was?', o: ['She’s worried about her reputation', 'She can’t remember anything', 'She wants to help Chutney'] },
      { q: 'Why does Vivian start to respect Elle?', o: ['Elle keeps Brooke’s secret', 'Elle does her homework', 'Elle gives her a dress'] },
      { q: 'What shows that Chutney isn’t telling the truth?', o: ['Her perfect curls', 'Her new car', 'Her phone bill'] },
      { q: 'What does Elle do at the graduation?', o: ['She gives a speech', 'She sings a song', 'She arrives too late'] }
    ],
    frases: [
      { q: 'Elle wishes Warner ___ her seriously.', o: ['took', 'takes', 'has taken'] },
      { q: 'Elle has to study hard if she ___ to get into Harvard.', o: ['wants', 'wanted', 'will want'] },
      { q: 'After the breakup, Elle ___ up her mind to go to Harvard.', o: ['makes', 'does', 'takes'] },
      { q: 'Brooke asks Elle not to ___ anyone her secret.', o: ['tell', 'say', 'speak'] },
      { q: 'If Elle ___ up, she would never have won the case.', o: ['had given', 'has given', 'gives'] },
      { quem: 'Elle', q: 'Endorphins ___ you happy.', o: ['make', 'do', 'give'] },
      { quem: 'Elle', q: 'I don’t need ___. I’m going to Harvard.', o: ['back-ups', 'check-ups', 'pick-ups'] },
      { quem: 'Elle', q: 'What, like it’s ___?', o: ['hard', 'hardly', 'harden'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I were a lawyer, I would…']
  },
  'mamma-mia-2008': {
    br: 'Mamma Mia!', nivel: 'B1', dur: '1h48', idade: '10+',
    onde: {
      em: '29/12/2026', link: 'https://www.justwatch.com/br/filme/mamma-mia',
      lista: [['Apple TV', 'Assinatura', ''], ['Telecine', 'Assinatura, dentro do Prime Video', ''], ['Apple TV', 'Assinatura, dentro do Prime Video', ''], ['Prime Video', 'Aluguel', 'R$ 6,90'], ['Apple TV', 'Aluguel', 'R$ 9,90']]
    },
    pessoas: [
      ['coracao', 'Sophie', 'A young woman who is getting married.'],
      ['casa', 'Donna', 'Sophie’s mother.'],
      ['sol', 'Sky', 'Sophie’s fiancé.'],
      ['aviao', 'Sam', 'An Irish man from Donna’s past.'],
      ['maleta', 'Bill and Harry', 'Two more men from Donna’s past.'],
      ['musica', 'Rosie and Tanya', 'Donna’s old friends from her band.']
    ],
    cenas: [
      { min: 8, t: 'At the dock', q: 'What do Sam and Harry miss?', o: ['The boat', 'The wedding', 'The train'] },
      { min: 11, t: 'Old friends arrive', q: 'Who meets Tanya and Rosie on the pier?', o: ['Donna', 'Sky', 'Sam'] },
      { min: 22, t: 'A place to hide', q: 'Where does Sophie take the three men?', o: ['To the goat house', 'To the chapel', 'To her bedroom'] },
      { min: 26, t: 'A shock for Donna', q: 'Why is Donna so surprised?', o: ['She sees three men from her past', 'She loses the wedding rings', 'She hears that Sky has left'] },
      { min: 34, t: 'In Donna’s bedroom', q: 'What do Rosie and Tanya want to do?', o: ['Cheer Donna up', 'Buy the hotel', 'Go back home'] },
      { min: 40, t: 'A trip around the island', q: 'Whose boat are they on?', o: ['Bill’s', 'Sam’s', 'Harry’s'] },
      { min: 48, t: 'A show at the party', q: 'What is the name of Donna’s old band?', o: ['Donna and the Dynamos', 'Donna and the Dreamers', 'Donna and the Diamonds'] },
      { min: 69, t: 'Fun on the beach', q: 'Who does Tanya flirt with?', o: ['Pepper', 'Sky', 'Harry'] },
      { min: 81, t: 'The wedding begins', q: 'Who walks down the aisle with Sophie?', o: ['Her mother', 'Bill', 'Sam'] },
      { quando: 'Final', t: 'The last party', q: 'What suddenly comes out of the ground?', o: ['Water', 'Smoke', 'Gold coins'] }
    ],
    quem: [
      { q: 'He works as an architect.', o: ['Sam', 'Bill', 'Harry'] },
      { q: 'He is a British banker.', o: ['Harry', 'Bill', 'Sky'] },
      { q: 'He is a travel writer from Sweden.', o: ['Bill', 'Sam', 'Harry'] },
      { q: 'She has been divorced three times.', o: ['Tanya', 'Rosie', 'Donna'] },
      { q: 'She owns the hotel on the island.', o: ['Donna', 'Rosie', 'Tanya'] },
      { q: 'She sends three secret invitations.', o: ['Sophie', 'Donna', 'Rosie'] }
    ],
    historia: [
      { q: 'How does Sophie find out about the three men?', o: ['She reads her mother’s diary', 'She talks to her grandmother', 'She sees them on TV'] },
      { q: 'Why does Sophie invite the three men?', o: ['She wants to find her father', 'She wants to sell them the hotel', 'She needs money for the wedding'] },
      { q: 'Where did the money for Donna’s villa come from?', o: ['Bill’s great-aunt', 'Sam’s company', 'Donna’s mother'] },
      { q: 'What happens to Sophie at the end of her party?', o: ['She faints', 'She falls into the sea', 'She breaks her arm'] },
      { q: 'Why does Sky get angry with Sophie?', o: ['She hid her plan from him', 'She forgot to invite his family', 'She lost his passport'] },
      { q: 'What do the three men decide about Sophie?', o: ['To share the role of father', 'To take a test in Athens', 'To never see her again'] },
      { q: 'Who gets married at the end?', o: ['Donna and Sam', 'Sophie and Sky', 'Rosie and Bill'] },
      { q: 'What do Sophie and Sky decide to do?', o: ['Travel the world', 'Buy another hotel', 'Move in with Harry'] }
    ],
    frases: [
      { q: 'Sophie wishes she ___ who her father is.', o: ['knew', 'knows', 'has known'] },
      { q: 'Donna hasn’t seen the three men ___ about 20 years.', o: ['for', 'since', 'during'] },
      { q: 'Sophie wants her father to give her ___ at the wedding.', o: ['away', 'off', 'out'] },
      { q: 'Sophie and Sky put ___ their wedding and go traveling.', o: ['off', 'in', 'up'] },
      { q: 'Donna is very proud ___ her daughter.', o: ['of', 'for', 'with'] },
      { q: 'Before the men arrived, Sophie ___ them invitations.', o: ['had sent', 'has sent', 'sends'] },
      { quem: 'Donna', q: 'I used to ___ fun!', o: ['have', 'having', 'had'] },
      { quem: 'Donna', q: 'I ___ up.', o: ['grew', 'grown', 'growing'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I lived on a Greek island, I would…']
  },
  'mrs-doubtfire-1993': {
    br: 'Uma Babá Quase Perfeita', nivel: 'B1', dur: '2h05', idade: 'Livre',
    onde: {
      em: '29/12/2026', link: 'https://www.justwatch.com/br/filme/uma-baba-quase-perfeita',
      lista: [['Disney+', 'Assinatura', '']]
    },
    pessoas: [
      ['estrela', 'Daniel Hillard', 'A voice actor and a loving father.'],
      ['trabalho', 'Miranda Hillard', 'A busy mother with an important job.'],
      ['familia', 'Lydia, Chris and Natalie', 'Daniel and Miranda’s children.'],
      ['coracao', 'Stu Dunmeyer', 'An old friend of Miranda’s.'],
      ['lapis', 'Frank', 'Daniel’s brother, a makeup artist.'],
      ['lupa', 'Mrs. Sellner', 'She checks Daniel’s new home.']
    ],
    cenas: [
      { min: 3, t: 'A problem at work', q: 'What does Daniel do in this scene?', o: ['He quits his job', 'He gets a better job', 'He falls asleep'] },
      { min: 9, t: 'The party is over', q: 'Whose birthday is it?', o: ['Chris’s', 'Natalie’s', 'Lydia’s'] },
      { min: 32, t: 'A name on the phone', q: 'Where does he find the name Doubtfire?', o: ['In a newspaper', 'In a phone book', 'On a street sign'] },
      { min: 49, t: 'Tea for the visitor', q: 'What does he use to hide his face?', o: ['Cake frosting', 'Shaving foam', 'A kitchen towel'] },
      { min: 55, t: 'The first dinner', q: 'What goes wrong in the kitchen?', o: ['The cook’s clothes catch fire', 'The oven door falls off', 'The dog eats the dinner'] },
      { min: 68, t: 'The secret', q: 'Which children learn the truth?', o: ['Chris and Lydia', 'Lydia and Natalie', 'Natalie and Chris'] },
      { min: 81, t: 'At the pool', q: 'What does Mrs. Doubtfire throw at Stu?', o: ['A lime', 'A shoe', 'A towel'] },
      { min: 104, t: 'Help at the restaurant', q: 'What stops Stu from breathing?', o: ['A shrimp', 'A grape', 'A piece of bread'] },
      { min: 106, t: 'Back in court', q: 'Who does the judge give the children to?', o: ['Miranda', 'Daniel', 'Both parents'] },
      { min: 119, t: 'A letter from a girl', q: 'What is the girl worried about?', o: ['Her parents’ separation', 'A test at school', 'Her sick grandmother'] }
    ],
    quem: [
      { q: 'He helps Daniel look like an old woman.', o: ['Frank', 'Stu', 'Mr. Lundy'] },
      { q: 'She hires Mrs. Doubtfire.', o: ['Miranda', 'Mrs. Sellner', 'Lydia'] },
      { q: 'She steps on a mouse trap in Daniel’s apartment.', o: ['Mrs. Sellner', 'Miranda', 'Natalie'] },
      { q: 'He is allergic to pepper.', o: ['Stu', 'Chris', 'Mr. Lundy'] },
      { q: 'He offers Daniel a TV show.', o: ['Mr. Lundy', 'Frank', 'Stu'] },
      { q: 'He opens the bathroom door at the wrong time.', o: ['Chris', 'Stu', 'Frank'] }
    ],
    historia: [
      { q: 'Why does Daniel leave his job at the start?', o: ['He disagrees with the script', 'The pay is too low', 'He wants to move to England'] },
      { q: 'What does Daniel need before he can share custody?', o: ['A steady job and a good home', 'A new car and a telephone', 'A good lawyer and a nanny'] },
      { q: 'What does Daniel secretly change in Miranda’s ad?', o: ['The phone number', 'The name of the street', 'The number of children'] },
      { q: 'Who does Daniel have to meet on Miranda’s big night?', o: ['Mr. Lundy', 'The judge', 'Mrs. Sellner'] },
      { q: 'What does Daniel forget before he goes back to his boss?', o: ['To take off the costume', 'To pay for the drinks', 'To bring his script'] },
      { q: 'What does Daniel secretly put in Stu’s food?', o: ['Hot pepper', 'Too much sugar', 'Cold coffee'] },
      { q: 'How do the children feel without Mrs. Doubtfire?', o: ['They are sad', 'They are relaxed', 'They are proud'] },
      { q: 'What does Miranda agree to at the end?', o: ['Daniel can see the children every day', 'Daniel can live in the house again', 'Daniel can work in her office'] }
    ],
    frases: [
      { q: 'If Miranda finds out, Daniel ___ lose his children.', o: ['will', 'would', 'had'] },
      { q: 'Daniel wishes he ___ see his children every day.', o: ['could', 'can', 'will'] },
      { q: 'Miranda is looking ___ a housekeeper.', o: ['for', 'to', 'of'] },
      { q: 'Mrs. Doubtfire tells the children to ___ their homework.', o: ['do', 'make', 'work'] },
      { q: 'At first the children were angry, but they ended up ___ her.', o: ['loving', 'to love', 'love'] },
      { q: 'When the mask came off, Lydia had already ___ the truth.', o: ['learned', 'learn', 'learning'] },
      { quem: 'Daniel', q: 'No, I quit. For reasons of ___.', o: ['conscience', 'science', 'silence'] },
      { quem: 'Miranda', q: 'Hello, are you calling in ___ to the ad?', o: ['response', 'respond', 'responsible'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I needed a disguise, I would…']
  },
  'night-at-the-museum-2006': {
    br: 'Uma Noite no Museu', nivel: 'B1', dur: '1h48', idade: 'Livre',
    onde: {
      em: '29/12/2026', link: 'https://www.justwatch.com/br/filme/uma-noite-no-museu',
      lista: [['Disney+', 'Assinatura', ''], ['Apple TV', 'Assinatura', ''], ['Apple TV', 'Assinatura, dentro do Prime Video', '']]
    },
    pessoas: [
      ['escudo', 'Larry Daley', 'The new night guard.'],
      ['familia', 'Nick', 'Larry’s ten-year-old son.'],
      ['lua', 'Cecil', 'An old guard who is about to retire.'],
      ['livro', 'Rebecca', 'She is writing about Sacagawea.'],
      ['medalha', 'Theodore Roosevelt', 'A president on a horse, made of wax.'],
      ['natureza', 'Dexter', 'A monkey that loves trouble.']
    ],
    cenas: [
      { min: 10, t: 'First visit to the museum', q: 'What is Rebecca’s job?', o: ['Museum guide', 'Night guard', 'School teacher'] },
      { min: 17, t: 'Before the first night', q: 'What does Cecil give Larry?', o: ['Keys and a flashlight', 'A radio and a map', 'A hat and a whistle'] },
      { min: 22, t: 'Something is missing', q: 'How does Larry calm the T-rex?', o: ['He throws a bone', 'He turns on the lights', 'He plays some music'] },
      { min: 24, t: 'The big stone head', q: 'What does the head call Larry?', o: ['Dum-Dum', 'Big Boy', 'Mr. Guard'] },
      { min: 30, t: 'The monkey', q: 'What does Dexter take from Larry?', o: ['His keys', 'His shoes', 'His phone'] },
      { min: 59, t: 'A magic trick', q: 'Who does Larry want to impress?', o: ['Attila the Hun', 'Dr. McPhee', 'The stone head'] },
      { min: 65, t: 'The open window', q: 'Who leaves the museum?', o: ['A caveman', 'A cowboy', 'A Roman soldier'] },
      { min: 71, t: 'Larry tells his secret', q: 'What does Rebecca think?', o: ['Larry is making fun of her', 'Larry is a great guard', 'Larry wants to buy the museum'] },
      { min: 92, t: 'The chase in the park', q: 'What word stops the horses?', o: ['Dakota', 'Texas', 'Montana'] },
      { min: 100, t: 'The news on TV', q: 'What did people find in the snow?', o: ['Dinosaur tracks', 'Gold coins', 'A Roman helmet'] }
    ],
    quem: [
      { q: 'He saves Larry from the tiny people.', o: ['Theodore Roosevelt', 'Attila', 'Cecil'] },
      { q: 'He is the leader of the tiny cowboys.', o: ['Jedediah', 'Octavius', 'Attila'] },
      { q: 'He is a pharaoh, and he speaks English.', o: ['Ahkmenrah', 'Octavius', 'Columbus'] },
      { q: 'He is the director of the museum.', o: ['Dr. McPhee', 'Don', 'Reginald'] },
      { q: 'He wants to be a bond trader like Don.', o: ['Nick', 'Larry', 'Gus'] },
      { q: 'She sees the exhibits from a taxi.', o: ['Rebecca', 'Erica', 'Sacagawea'] }
    ],
    historia: [
      { q: 'Why does Larry take the museum job?', o: ['He needs steady work', 'He loves old animals', 'He wants to write a book'] },
      { q: 'Why do the exhibits come to life at night?', o: ['Because of a golden tablet', 'Because of a big storm', 'Because of a broken clock'] },
      { q: 'What happens to an exhibit outside at sunrise?', o: ['It turns to dust', 'It becomes human', 'It gets bigger'] },
      { q: 'What does Cecil tell Larry to study?', o: ['History', 'Music', 'Medicine'] },
      { q: 'Why do the old guards want the tablet’s power?', o: ['It gives them energy and health', 'It helps them speak Latin', 'It makes them invisible'] },
      { q: 'Who do the old guards plan to blame?', o: ['Larry', 'Rebecca', 'Dr. McPhee'] },
      { q: 'Why does Larry get his job back?', o: ['More people visit the museum', 'He pays for the damage', 'The old guards ask for him'] },
      { q: 'What happens to the old guards at the end?', o: ['They clean the museum', 'They go to prison', 'They move to Egypt'] }
    ],
    frases: [
      { q: 'If exhibits ___ outside at sunrise, they turn to dust.', o: ['are', 'were', 'will be'] },
      { q: 'Larry’s job is to look ___ the museum at night.', o: ['after', 'like', 'forward'] },
      { q: 'Larry reads books because he wishes he ___ more history.', o: ['knew', 'knows', 'know'] },
      { q: 'The guards were stealing the tablet when Larry ___ them.', o: ['found', 'finds', 'has found'] },
      { q: 'Dexter is very good at ___ keys.', o: ['stealing', 'steal', 'stole'] },
      { q: 'Roosevelt is too shy ___ to Sacagawea.', o: ['to talk', 'talking', 'talk'] },
      { q: 'Rebecca didn’t believe Larry until she ___ the magic.', o: ['saw', 'sees', 'seen'] },
      { quem: 'Cecil', q: 'Don’t let anything in or ___.', o: ['out', 'off', 'away'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I worked in that museum at night, I would…']
  },
  'remember-the-titans-2000': {
    br: 'Duelo de Titãs', nivel: 'B1', dur: '1h53', idade: 'Livre',
    onde: {
      em: '29/12/2026', link: 'https://www.justwatch.com/br/filme/duelo-de-titas-2000',
      lista: [['Disney+', 'Assinatura', ''], ['Oldflix', 'Assinatura', '']]
    },
    pessoas: [
      ['trofeu', 'Herman Boone', 'The new head coach.'],
      ['estrela', 'Bill Yoast', 'A popular coach at the school.'],
      ['medalha', 'Gerry Bertier', 'The team captain.'],
      ['escudo', 'Julius Campbell', 'A strong player on defense.'],
      ['sol', 'Sunshine', 'A relaxed new quarterback.'],
      ['coracao', 'Sheryl Yoast', 'A coach’s daughter who loves football.']
    ],
    cenas: [
      { min: 6, t: 'A crowd at the door', q: 'What does the crowd want Boone to do?', o: ['Coach the team', 'Run for mayor', 'Leave the city'] },
      { min: 11, t: 'Rules for the trip', q: 'What must the players wear to camp?', o: ['A jacket and tie', 'Their team uniform', 'A black T-shirt'] },
      { min: 17, t: 'Everybody off the bus', q: 'How does Boone divide the two buses?', o: ['Offense and defense', 'Tall and short players', 'New and old players'] },
      { min: 18, t: 'New roommates', q: 'What do Gerry and Julius argue about?', o: ['A poster on the wall', 'The bigger bed', 'A noisy radio'] },
      { min: 32, t: 'A run in the dark', q: 'Where does Boone stop the run to talk?', o: ['At a famous battlefield', 'At a football stadium', 'At a train station'] },
      { min: 35, t: 'A new team shout', q: 'Who shouts “strong side” with Gerry?', o: ['Julius', 'Ray', 'Sunshine'] },
      { min: 50, t: 'Yoast has an idea', q: 'Where does Yoast put Petey?', o: ['On defense', 'On the team bus', 'In the stands'] },
      { min: 67, t: 'A different warm-up', q: 'What do the players do before the game?', o: ['They dance', 'They swim', 'They paint a wall'] },
      { min: 87, t: 'A visit to the hospital', q: 'What does Gerry call Julius?', o: ['His brother', 'His teacher', 'His neighbor'] },
      { min: 102, t: 'The last play', q: 'Who suggests the trick play to Boone?', o: ['Yoast', 'Sheryl', 'The referee'] }
    ],
    quem: [
      { q: 'He leaves North Carolina for a new job.', o: ['Herman Boone', 'Bill Yoast', 'Gerry Bertier'] },
      { q: 'He moves from California and joins the team.', o: ['Sunshine', 'Julius Campbell', 'Ray Budds'] },
      { q: 'She hates playing with dolls.', o: ['Sheryl Yoast', 'Emma', 'Carol Boone'] },
      { q: 'He is Gerry’s roommate at camp.', o: ['Julius Campbell', 'Petey Jones', 'Rev Harris'] },
      { q: 'He helps Louie with his studies.', o: ['Rev Harris', 'Ray Budds', 'Sunshine'] },
      { q: 'She won’t shake Julius’s hand at first.', o: ['Emma', 'Sheryl Yoast', 'Carol Boone'] }
    ],
    historia: [
      { q: 'Why does Yoast agree to be an assistant?', o: ['His players won’t play without him', 'The school offers him more money', 'Boone decides to go home'] },
      { q: 'What will happen if Boone loses one game?', o: ['He will lose his job', 'He will move to defense', 'He will coach another sport'] },
      { q: 'What must each player do every day at camp?', o: ['Get to know a teammate', 'Write a letter to his parents', 'Cook dinner for the team'] },
      { q: 'Why does Sunshine become the quarterback?', o: ['Rev hurts his wrist', 'Rev fails a school test', 'Rev moves to another city'] },
      { q: 'Who finally tells Ray to leave the team?', o: ['Gerry', 'Julius', 'Petey'] },
      { q: 'How does Yoast stop the unfair referee?', o: ['He threatens to tell the press', 'He offers him some money', 'He sends his players home'] },
      { q: 'What does Yoast lose by being honest?', o: ['His place in the Hall of Fame', 'His job at the school', 'His house in Virginia'] },
      { q: 'Why does Alan leave the field in the final?', o: ['He wants Petey to play', 'He has hurt his leg', 'He is angry with Boone'] }
    ],
    frases: [
      { q: 'If the Titans ___ one game, Boone will be fired.', o: ['lose', 'will lose', 'losing'] },
      { q: 'At first, Gerry and Julius don’t ___ along.', o: ['get', 'make', 'take'] },
      { q: 'Boone makes the players ___ up at 3 a.m.', o: ['wake', 'to wake', 'waking'] },
      { q: 'Yoast ___ out that the game won’t be fair.', o: ['finds', 'looks', 'goes'] },
      { q: 'If Rev hadn’t hurt his wrist, he ___ quarterback.', o: ['would have stayed', 'will stay', 'has stayed'] },
      { quem: 'Julius', q: 'Attitude reflects ___, captain.', o: ['leadership', 'friendship', 'membership'] },
      { quem: 'Yoast', q: 'Leave no ___!', o: ['doubt', 'light', 'noise'] },
      { quem: 'Louie', q: 'I’m with ___, Julius.', o: ['everybody', 'nobody', 'somebody'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I were the coach of this team, I would…']
  },
  'school-of-rock-2003': {
    br: 'Escola de Rock', nivel: 'B1', dur: '1h49', idade: '10+',
    onde: {
      em: '29/12/2026', link: 'https://www.justwatch.com/br/filme/escola-de-rock',
      lista: [['Paramount+', 'Assinatura', ''], ['Paramount+', 'Assinatura, dentro do Prime Video', ''], ['Universal+', 'Assinatura, dentro do Prime Video', ''], ['Prime Video', 'Aluguel', 'R$ 9,90'], ['Apple TV', 'Aluguel', 'R$ 11,90']]
    },
    pessoas: [
      ['musica', 'Dewey Finn', 'A guitarist who needs money.'],
      ['casa', 'Ned Schneebly', 'Dewey’s best friend and roommate.'],
      ['predio', 'Ms. Mullins', 'The principal of Horace Green.'],
      ['medalha', 'Summer', 'A student who loves good grades.'],
      ['raio', 'Zack', 'A student who plays the guitar.'],
      ['proibido', 'Patty', 'Ned’s bossy girlfriend.']
    ],
    cenas: [
      { min: 7, t: 'Bad news at practice', q: 'What does Dewey find out?', o: ['He is out of the band', 'The band won a prize', 'The show is in another city'] },
      { min: 19, t: 'A surprising sound', q: 'What does Dewey hear?', o: ['The students’ music class', 'A phone in the office', 'A radio in the street'] },
      { min: 32, t: 'Summer is not happy', q: 'What job does Summer get?', o: ['Band manager', 'Backup singer', 'Drummer'] },
      { min: 43, t: 'Tomika speaks up', q: 'What does Tomika really want to do?', o: ['Sing in the band', 'Leave the school', 'Play the drums'] },
      { min: 53, t: 'Out of school', q: 'Where is Dewey taking the band?', o: ['To an audition', 'To a museum', 'To a recording studio'] },
      { min: 57, t: 'Where is Freddy?', q: 'Where was Freddy?', o: ['In a van with some musicians', 'In the school library', 'In Dewey’s apartment'] },
      { min: 62, t: 'A sudden lesson', q: 'What is Dewey’s funny song about?', o: ['Math', 'History', 'Geography'] },
      { min: 68, t: 'A drink after work', q: 'Whose song does Dewey choose?', o: ['Stevie Nicks’s', 'Aretha Franklin’s', 'Christina Aguilera’s'] },
      { min: 78, t: 'Mail for Ned', q: 'What did Ned receive?', o: ['A check from the school', 'A ticket for the show', 'A letter from his old band'] },
      { min: 94, t: 'The big show', q: 'Who wrote the song they play?', o: ['Zack', 'Dewey', 'Lawrence'] }
    ],
    quem: [
      { q: 'He plays the drums.', o: ['Freddy', 'Zack', 'Lawrence'] },
      { q: 'She plays the cello and learns the bass.', o: ['Katie', 'Tomika', 'Summer'] },
      { q: 'He thinks he isn’t cool enough for the band.', o: ['Lawrence', 'Zack', 'Freddy'] },
      { q: 'He makes the clothes for the show.', o: ['Billy', 'Lawrence', 'Zack'] },
      { q: 'He takes Dewey’s place in No Vacancy.', o: ['Spider', 'Ned', 'Freddy'] },
      { q: 'She wants Dewey to pay the rent.', o: ['Patty', 'Ms. Mullins', 'Summer'] }
    ],
    historia: [
      { q: 'Why does Dewey take the teaching job?', o: ['He needs money for the rent', 'He loves working with kids', 'Ned asks him for help'] },
      { q: 'How does Dewey get the job?', o: ['He pretends to be Ned', 'He passes a difficult test', 'He knows the principal'] },
      { q: 'Why do the students call him “Mr. S”?', o: ['He can’t spell Ned’s last name', 'His real name starts with S', 'The principal chose the name'] },
      { q: 'What does Dewey say the band is?', o: ['A secret school project', 'A gift for the parents', 'An idea from the principal'] },
      { q: 'What story helps the band get into the contest?', o: ['The kids are very sick', 'The kids are famous abroad', 'The kids lost their instruments'] },
      { q: 'Why does Zack have a problem at home?', o: ['His father is against rock music', 'His mother sold his guitar', 'His parents want a new school'] },
      { q: 'What do the students do after Dewey is fired?', o: ['They go to his apartment', 'They choose a new singer', 'They sell the instruments'] },
      { q: 'Who wins the Battle of the Bands?', o: ['No Vacancy', 'School of Rock', 'Nobody, the show stops'] }
    ],
    frases: [
      { q: 'If Dewey doesn’t pay the rent, he will ___ to move out.', o: ['have', 'has', 'having'] },
      { q: 'Dewey pretends ___ a substitute teacher.', o: ['to be', 'being', 'be'] },
      { q: 'Zack wishes his father ___ rock music.', o: ['liked', 'likes', 'like'] },
      { q: 'Ned found out that Dewey had ___ his name.', o: ['used', 'use', 'using'] },
      { q: 'Dewey and Ms. Mullins get ___ well at the bar.', o: ['along', 'away', 'across'] },
      { quem: 'Dewey', q: 'Would you tell Picasso to sell his ___?', o: ['guitars', 'paintings', 'brushes'] },
      { quem: 'Dewey', q: 'We’re not goofing off. We’re ___ musical fusion.', o: ['creating', 'create', 'creates'] },
      { quem: 'Ms. Mullins', q: 'I’ve just been informed that all of your children are ___.', o: ['missing', 'singing', 'sleeping'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I had a rock band, I would…']
  },
  'the-intern-2015': {
    br: 'Um Senhor Estagiário', nivel: 'B1', dur: '2h01', idade: '10+',
    onde: {
      em: '29/12/2026', link: 'https://www.justwatch.com/br/filme/um-senhor-estagiario',
      lista: [['HBO Max', 'Assinatura', ''], ['HBO Max', 'Assinatura, dentro do Prime Video', ''], ['Prime Video', 'Aluguel', 'R$ 11,90'], ['Apple TV', 'Aluguel', 'R$ 11,90']]
    },
    pessoas: [
      ['maleta', 'Ben Whittaker', 'A retired man who wants to work again.'],
      ['trabalho', 'Jules Ostin', 'The boss of an online fashion company.'],
      ['casa', 'Matt', 'Jules’s husband, a stay-at-home dad.'],
      ['sol', 'Paige', 'Jules and Matt’s little girl.'],
      ['lapis', 'Becky', 'Jules’s very busy assistant.'],
      ['coracao', 'Fiona', 'The massage therapist at the office.']
    ],
    cenas: [
      { min: 12, t: 'Ready for the first day', q: 'How many alarm clocks does Ben have?', o: ['Two', 'One', 'Five'] },
      { min: 17, t: 'An appointment with the boss', q: 'What time is Ben’s meeting with Jules?', o: ['3:55', '2:15', '5:30'] },
      { min: 27, t: 'A nice surprise for everyone', q: 'What does Ben clean?', o: ['A messy desk', 'The office kitchen', 'The front windows'] },
      { min: 42, t: 'Coffee with the family', q: 'What does Paige think is very funny?', o: ['Ben is an intern', 'Ben can’t cook', 'Ben has a small car'] },
      { min: 51, t: 'Pizza after work', q: 'What did Ben’s old company make?', o: ['Phone books', 'Office chairs', 'Car parts'] },
      { min: 58, t: 'A dangerous ride', q: 'Who almost crashes the car?', o: ['Doris', 'Becky', 'Davis'] },
      { min: 70, t: 'A secret mission', q: 'What does the team have to delete?', o: ['An e-mail', 'A photo', 'A video'] },
      { min: 85, t: 'A surprise in the street', q: 'Who does Ben see?', o: ['Matt', 'Cameron', 'Jules’s mother'] },
      { min: 93, t: 'Everybody out!', q: 'Why are the hotel guests outside?', o: ['The fire alarm went off', 'The hotel has no rooms', 'They are waiting for a bus'] },
      { min: 111, t: 'Good news from a customer', q: 'What does Jules look at?', o: ['A photo of the bridesmaids', 'A plan for a new office', 'A drawing by Paige'] }
    ],
    quem: [
      { q: 'She goes to a funeral with Ben.', o: ['Fiona', 'Becky', 'Doris'] },
      { q: 'He moves into Ben’s house.', o: ['Davis', 'Jason', 'Cameron'] },
      { q: 'He has a problem with Becky and asks Ben for help.', o: ['Jason', 'Lewis', 'Matt'] },
      { q: 'She cries because she feels bad about her work.', o: ['Becky', 'Fiona', 'Doris'] },
      { q: 'He tells Jules that the investors want a new CEO.', o: ['Cameron', 'Davis', 'Lewis'] },
      { q: 'He left a good career to take care of Paige.', o: ['Matt', 'Cameron', 'Jason'] }
    ],
    historia: [
      { q: 'Why does Ben apply for the job?', o: ['He is bored with retirement', 'He needs to pay a debt', 'His son works there'] },
      { q: 'How does Ben apply for the job?', o: ['He sends a video', 'He writes a long letter', 'He calls Jules at home'] },
      { q: 'Why does Ben start driving Jules?', o: ['Her driver was drinking', 'Her car is too old', 'She lost her license'] },
      { q: 'What is special about the office building?', o: ['Ben worked there for many years', 'Ben’s wife was born there', 'Jules went to school there'] },
      { q: 'Why is Jules’s e-mail a big problem?', o: ['She sent it to her mother', 'She sent it to all the customers', 'She forgot to send it'] },
      { q: 'What do the investors think about Jules?', o: ['She has too much work', 'She is too old for the job', 'She travels too much'] },
      { q: 'Why do Ben and Jules go to San Francisco?', o: ['To meet a possible CEO', 'To visit Jules’s mother', 'To open a new store'] },
      { q: 'What does Jules decide in the end?', o: ['To keep running her company', 'To sell her company', 'To move to San Francisco'] }
    ],
    frases: [
      { q: 'If Jules hired a new CEO, she ___ a new boss.', o: ['would have', 'will have', 'has'] },
      { q: 'Ben is used to ___ a suit to work.', o: ['wearing', 'wear', 'wore'] },
      { q: 'Jules wishes she ___ more time for her family.', o: ['had', 'has', 'have'] },
      { q: 'Matt gave ___ his job to stay at home.', o: ['up', 'off', 'over'] },
      { q: 'Jules was worried because she had ___ the wrong e-mail.', o: ['sent', 'send', 'sending'] },
      { q: 'Ben helps Jules ___ a difficult decision.', o: ['make', 'do', 'have'] },
      { quem: 'Ben', q: 'You’re never wrong to do the ___ thing.', o: ['right', 'easy', 'same'] },
      { quem: 'Jules', q: 'Look and ___, boys, because this is what cool is.', o: ['learn', 'laugh', 'leave'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I were an intern at 70, I would…']
  },
  'the-karate-kid-1984': {
    br: 'Karatê Kid - A Hora da Verdade', nivel: 'B1', dur: '2h07', idade: '12+',
    onde: {
      em: '29/12/2026', link: 'https://www.justwatch.com/br/filme/karate-kid-a-hora-da-verdade',
      lista: [['HBO Max', 'Assinatura', ''], ['HBO Max', 'Assinatura, dentro do Prime Video', ''], ['Sony One', 'Assinatura, dentro do Prime Video', ''], ['Prime Video', 'Aluguel', 'R$ 11,90'], ['Apple TV', 'Aluguel', 'R$ 11,90']]
    },
    pessoas: [
      ['maleta', 'Daniel LaRusso', 'A teenager who is new in California.'],
      ['planta', 'Mr. Miyagi', 'The handyman who loves small trees.'],
      ['coracao', 'Ali Mills', 'A cheerleader Daniel meets at the beach.'],
      ['proibido', 'Johnny Lawrence', 'A top karate student and a bully.'],
      ['raio', 'John Kreese', 'The hard teacher at Cobra Kai.'],
      ['casa', 'Lucille LaRusso', 'Daniel’s mother.']
    ],
    cenas: [
      { min: 8, t: 'Looking for the fix-it man', q: 'What is Mr. Miyagi trying to catch?', o: ['A fly', 'A mouse', 'A bird'] },
      { min: 12, t: 'Trouble at the beach', q: 'What does Johnny break?', o: ['Ali’s radio', 'Freddy’s guitar', 'Ali’s camera'] },
      { min: 29, t: 'A surprise outside', q: 'Who fixed Daniel’s bike?', o: ['Mr. Miyagi', 'His mother', 'Freddy'] },
      { min: 35, t: 'Ready for the dance', q: 'What is Daniel’s costume?', o: ['A shower', 'A ghost', 'A cowboy'] },
      { min: 51, t: 'A deal with Kreese', q: 'Where will Daniel face these students?', o: ['At a karate tournament', 'At the next school dance', 'At Mr. Miyagi’s house'] },
      { min: 55, t: 'The first day of training', q: 'What is Daniel’s first job?', o: ['Cleaning and waxing cars', 'Painting the fence', 'Sanding the floor'] },
      { min: 76, t: 'Now it makes sense', q: 'What was Daniel learning all this time?', o: ['How to block', 'How to kick', 'How to fall'] },
      { min: 79, t: 'A strange move at the beach', q: 'What animal is this move named after?', o: ['The crane', 'The tiger', 'The snake'] },
      { min: 98, t: 'One more present', q: 'What does Mr. Miyagi give Daniel?', o: ['A car', 'A boat', 'A motorcycle'] },
      { min: 122, t: 'The last point', q: 'How does Daniel win?', o: ['With a kick', 'With a punch', 'With an elbow'] }
    ],
    quem: [
      { q: 'She drives Daniel to his first date with Ali.', o: ['Lucille', 'Susan', 'Ali’s mother'] },
      { q: 'She hits Johnny at the club.', o: ['Ali', 'Susan', 'Lucille'] },
      { q: 'He teaches his students to show no mercy.', o: ['John Kreese', 'Mr. Miyagi', 'Freddy'] },
      { q: 'He won an important medal in World War II.', o: ['Mr. Miyagi', 'John Kreese', 'Johnny'] },
      { q: 'He is disqualified at the tournament.', o: ['Bobby', 'Johnny', 'Dutch'] },
      { q: 'He gives Daniel the trophy.', o: ['Johnny', 'Mr. Miyagi', 'John Kreese'] }
    ],
    historia: [
      { q: 'Why does Daniel move to California?', o: ['His mother has a new job', 'He wants to learn karate', 'He wins a scholarship'] },
      { q: 'Why does Johnny fight Daniel at the beach?', o: ['Daniel tries to help Ali', 'Daniel takes his motorcycle', 'Daniel laughs at his hair'] },
      { q: 'What does Miyagi say about bad students?', o: ['There are only bad teachers', 'They need more homework', 'They should change schools'] },
      { q: 'What does Kreese agree to before the tournament?', o: ['No more attacks on Daniel for now', 'Free karate lessons for Daniel', 'A new teacher for his students'] },
      { q: 'Why does Daniel get angry during his training?', o: ['He thinks he is just doing chores', 'Miyagi is also training Johnny', 'The lessons are too expensive'] },
      { q: 'What sad story does Daniel learn about Miyagi?', o: ['He lost his wife and baby', 'He lost his house in a fire', 'He lost his brother at sea'] },
      { q: 'Why does Daniel leave the club?', o: ['He sees Johnny kissing Ali', 'He forgets his invitation', 'He is late for his training'] },
      { q: 'How can Daniel fight in the final with a hurt leg?', o: ['Miyagi treats the pain', 'The doctor gives him pills', 'The final is on another day'] }
    ],
    frases: [
      { q: 'If Daniel misses the tournament, the bullies ___ stop.', o: ['won’t', 'didn’t', 'haven’t'] },
      { q: 'When Daniel saw his bike, Miyagi had already ___ it.', o: ['fixed', 'fix', 'fixing'] },
      { q: 'Daniel wishes he ___ still in New Jersey.', o: ['were', 'is', 'be'] },
      { q: 'Daniel is tired ___ painting and cleaning.', o: ['of', 'about', 'for'] },
      { q: 'Daniel’s leg hurts, but he doesn’t give ___.', o: ['up', 'away', 'back'] },
      { quem: 'Miyagi', q: 'Wax on, wax ___.', o: ['off', 'out', 'away'] },
      { quem: 'Daniel', q: 'You’re the best friend I’ve ___ had.', o: ['ever', 'yet', 'still'] },
      { quem: 'Ali', q: 'He thinks he can do ___ he wants to people.', o: ['whatever', 'whenever', 'whoever'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I had a teacher like Mr. Miyagi, I would…']
  },
  'the-pursuit-of-happyness-2006': {
    br: 'À Procura da Felicidade', nivel: 'B1', dur: '1h57', idade: '10+',
    onde: {
      em: '28/12/2026', link: 'https://www.adorocinema.com/filmes/filme-54098/',
      lista: [['HBO Max', 'Assinatura', ''], ['Prime Video', 'Aluguel', 'R$ 9,90']]
    },
    pessoas: [
      ['maleta', 'Chris Gardner', 'A salesman in San Francisco.'],
      ['desenho', 'Christopher', 'Chris’s little boy.'],
      ['trabalho', 'Linda', 'Chris’s wife. She works long hours.'],
      ['aperto', 'Jay Twistle', 'A manager at a big finance company.'],
      ['predio', 'Martin Frohm', 'An important boss at the same company.'],
      ['dinheiro', 'Walter Ribbon', 'A man who manages pension money.']
    ],
    cenas: [
      { quando: 'Começo', t: 'The red car', q: 'What is the job of the man with the red car?', o: ['He’s a stockbroker', 'He’s a doctor', 'He’s a taxi driver'] },
      { quando: 'Começo', t: 'The street singer', q: 'What does Chris leave with the singer?', o: ['One of his scanners', 'His car keys', 'His lunch'] },
      { min: 24, t: 'Sharing a taxi', q: 'What does Chris solve during the ride?', o: ['A Rubik’s Cube', 'A crossword', 'A math test'] },
      { min: 30, t: 'Running for the train', q: 'What gets caught in the train door?', o: ['A scanner', 'A shoe', 'A guitar'] },
      { quando: 'Meio', t: 'The interview', q: 'What is Chris wearing?', o: ['Old clothes with paint on them', 'A new black suit', 'A white doctor’s coat'] },
      { quando: 'Meio', t: 'On the basketball court', q: 'What does Chris tell his son to protect?', o: ['His dream', 'His ball', 'His money'] },
      { quando: 'Meio', t: 'An accident in the street', q: 'What does Chris lose when a car hits him?', o: ['A shoe', 'A tooth', 'His wedding ring'] },
      { quando: 'Meio', t: 'A night at the station', q: 'Where do Chris and his son sleep?', o: ['In a restroom', 'In a ticket office', 'In a small café'] },
      { min: 100, t: 'In line for a bed', q: 'Why can’t they sleep at the shelter?', o: ['It’s already full', 'It’s closed for cleaning', 'It’s too expensive'] },
      { quando: 'Final', t: 'The last day', q: 'What does Mr. Frohm offer Chris?', o: ['A full-time job', 'A free apartment', 'A ticket to New York'] }
    ],
    quem: [
      { q: 'She leaves to start again in New York.', o: ['Linda', 'Mrs. Chu', 'The street singer'] },
      { q: 'He shares a taxi with Chris.', o: ['Jay Twistle', 'Walter Ribbon', 'Wayne'] },
      { q: 'He borrows five dollars from Chris.', o: ['Martin Frohm', 'Jay Twistle', 'Walter Ribbon'] },
      { q: 'He takes Chris and his son to a football game.', o: ['Walter Ribbon', 'Martin Frohm', 'Wayne'] },
      { q: 'He loses his Captain America toy.', o: ['Christopher', 'Wayne', 'Jay Twistle'] },
      { q: 'He is a friend who owes Chris 14 dollars.', o: ['Wayne', 'Walter Ribbon', 'Martin Frohm'] }
    ],
    historia: [
      { q: 'Why are the scanners so hard to sell?', o: ['They cost too much', 'They are too old', 'They are against the law'] },
      { q: 'Why does Chris run from the taxi driver?', o: ['He can’t pay for the ride', 'He is late for dinner', 'He took the driver’s hat'] },
      { q: 'Why does Chris spend a night in jail?', o: ['He has unpaid parking tickets', 'He had a fight with a neighbor', 'He broke a shop window'] },
      { q: 'How much do the interns get paid?', o: ['Nothing', 'Five dollars an hour', 'A hundred dollars a week'] },
      { q: 'Why does money disappear from Chris’s bank?', o: ['The government takes it for taxes', 'Linda uses it for a trip', 'A thief steals his card'] },
      { q: 'What does Chris hide from the people at work?', o: ['He has no home', 'He can’t drive', 'He speaks Chinese'] },
      { q: 'Why does Chris leave work early every day?', o: ['To get a bed at the shelter', 'To take a night class', 'To have dinner with Linda'] },
      { q: 'Where does Chris go after the good news?', o: ['To his son’s daycare', 'To the airport', 'To the red car shop'] }
    ],
    frases: [
      { q: 'Chris can’t afford ___ the rent.', o: ['to pay', 'paying', 'pay'] },
      { q: 'Chris wishes he ___ more money.', o: ['had', 'has', 'will have'] },
      { q: 'After Linda leaves, Chris looks ___ his son alone.', o: ['after', 'into', 'up'] },
      { q: 'They ___ to sleep in the station because they had no home.', o: ['had', 'must', 'should'] },
      { q: 'On the wall, the word “happiness” is ___ wrong.', o: ['spelled', 'spoken', 'told'] },
      { quem: 'Chris', q: 'You got a dream, you gotta ___ it.', o: ['protect', 'prevent', 'pretend'] },
      { quem: 'Chris', q: 'You want something, go ___ it. Period.', o: ['get', 'got', 'getting'] },
      { quem: 'Chris', q: 'He must have ___ on some really nice pants.', o: ['had', 'has', 'having'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I lost my home, I would…']
  },
  'wonder-2017': {
    br: 'Extraordinário', nivel: 'B1', dur: '1h53', idade: '10+',
    onde: {
      em: '29/12/2026', link: 'https://www.justwatch.com/br/filme/wonder-encantador',
      lista: [['Univer Vídeo', 'Assinatura', ''], ['Telecine', 'Assinatura, dentro do Prime Video', ''], ['Lionsgate+', 'Assinatura, dentro do Prime Video', ''], ['Filmelier+', 'Assinatura, dentro do Prime Video', ''], ['Prime Video', 'Aluguel', 'R$ 9,90'], ['Apple TV', 'Aluguel', 'R$ 11,90']]
    },
    pessoas: [
      ['foguete', 'Auggie Pullman', 'A ten-year-old boy who loves science.'],
      ['estrela', 'Via Pullman', 'Auggie’s older sister.'],
      ['coracao', 'Isabel Pullman', 'Auggie’s mother and first teacher.'],
      ['aperto', 'Jack Will', 'A classmate who shows Auggie the school.'],
      ['proibido', 'Julian', 'The class bully.'],
      ['predio', 'Mr. Tushman', 'The school principal.']
    ],
    cenas: [
      { min: 1, t: 'Meet Auggie', q: 'How many operations has Auggie had?', o: ['27', '7', '17'] },
      { min: 13, t: 'Dad’s two rules', q: 'How often should Auggie raise his hand?', o: ['Once in each class', 'Every five minutes', 'Only on Fridays'] },
      { min: 18, t: 'Star Wars talk', q: 'Who is Auggie’s favorite character?', o: ['Boba Fett', 'Yoda', 'Luke Skywalker'] },
      { min: 26, t: 'Via’s side of the story', q: 'What does Via compare Auggie to?', o: ['The sun', 'The ocean', 'A clock'] },
      { min: 44, t: 'Halloween at school', q: 'Which costume does Auggie wear to school?', o: ['Ghostface', 'Boba Fett', 'An astronaut'] },
      { min: 51, t: 'Jack thinks about Auggie', q: 'What does Jack want now?', o: ['To be Auggie’s friend', 'To change schools', 'To win a prize alone'] },
      { min: 70, t: 'An argument at home', q: 'What was Via hiding from her mother?', o: ['The school play', 'A bad grade', 'A lost phone'] },
      { min: 80, t: 'Opening night', q: 'What does the audience do after the play?', o: ['They stand up and clap', 'They leave without a word', 'They ask for their money'] },
      { min: 98, t: 'Back from the trip', q: 'What does Auggie show his parents?', o: ['His hurt elbow', 'His new helmet', 'A letter from Julian'] },
      { min: 102, t: 'The last day of school', q: 'What does Auggie receive?', o: ['A medal', 'A guitar', 'A new costume'] }
    ],
    quem: [
      { q: 'She tells Via that Via is her favorite.', o: ['Grans', 'Miranda', 'Summer'] },
      { q: 'He teaches the class a new precept every month.', o: ['Mr. Browne', 'Mr. Tushman', 'Nate'] },
      { q: 'She pretends to be sick on opening night.', o: ['Miranda', 'Via', 'Summer'] },
      { q: 'She sits with Auggie at lunch after Halloween.', o: ['Summer', 'Miranda', 'Via'] },
      { q: 'He hid Auggie’s helmet in his office.', o: ['Nate', 'Mr. Tushman', 'Mr. Browne'] },
      { q: 'He is Via’s boyfriend.', o: ['Justin', 'Jack', 'Amos'] }
    ],
    historia: [
      { q: 'Why does Auggie change his Halloween costume?', o: ['The dog made a mess on it', 'It was too small for him', 'Via wanted to wear it'] },
      { q: 'Why doesn’t Jack see that Auggie is there?', o: ['Auggie’s face is covered', 'The lights are off', 'Jack lost his glasses'] },
      { q: 'Which word does Summer give Jack as a clue?', o: ['Ghostface', 'Minecraft', 'Astronaut'] },
      { q: 'Why does Jack hit Julian?', o: ['Julian insults Auggie', 'Julian takes Jack’s lunch', 'Julian breaks the project'] },
      { q: 'What do Auggie and Jack build for the fair?', o: ['A camera obscura', 'A model volcano', 'A talking robot'] },
      { q: 'What did Miranda invent at summer camp?', o: ['A family like Via’s', 'A trip to England', 'A job in a theater'] },
      { q: 'What does Isabel finally finish?', o: ['Her thesis', 'Her new kitchen', 'Her first marathon'] },
      { q: 'Who helps Auggie and Jack on the trip?', o: ['Amos and his friends', 'Julian and his mother', 'Via and Justin'] }
    ],
    frases: [
      { q: 'Before Beecher Prep, Auggie ___ always studied at home.', o: ['had', 'has', 'was'] },
      { q: 'Auggie is very good ___ science.', o: ['at', 'on', 'to'] },
      { q: 'On Halloween, Isabel has to ___ Auggie up from school.', o: ['pick', 'catch', 'bring'] },
      { q: 'Auggie stops talking to Jack, but later they ___ up.', o: ['make', 'do', 'put'] },
      { q: 'If Miranda hadn’t lied, Via ___ on stage that night.', o: ['wouldn’t have been', 'won’t be', 'isn’t'] },
      { quem: 'Auggie', q: 'Be kind, for everyone is fighting a hard ___.', o: ['battle', 'bottle', 'button'] },
      { quem: 'Mr. Tushman', q: 'Auggie can’t change the way he ___.', o: ['looks', 'sings', 'runs'] },
      { quem: 'Isabel', q: 'You really are a ___, Auggie.', o: ['wonder', 'worker', 'winter'] }
    ],
    conte: ['The movie is about…', 'My favorite scene is when…', 'If I were in Auggie’s class, I would…']
  }
};
/* o que a tela diz, pra quem usa a plataforma em inglês (entra no dicionário antes de o idioma carregar) */
window.EBG_DIC9 = Object.assign(window.EBG_DIC9 || {}, {
  'Onde assistir': 'Where to watch', 'No Brasil o nome é': 'In Brazil the title is', 'Personagens': 'Characters', 'Guia de cenas': 'Scene guide', 'Quem é quem': 'Who is who', 'O que aconteceu': 'What happened', 'Complete a frase': 'Complete the sentence', 'Conte o filme': 'Tell the movie',
  'Antes': 'Before', 'Durante': 'During', 'Depois': 'After', 'Começar a missão': 'Start the mission', 'Continuar a missão': 'Continue the mission', 'Ver minha missão': 'See my mission', 'Status e nota': 'Status and rating',
  'Aluguel': 'Rent', 'Assinatura, dentro do Prime Video': 'Subscription, inside Prime Video', 'Assinatura, dentro da Apple TV': 'Subscription, inside Apple TV', 'Ver no JustWatch': 'See on JustWatch', 'Ver no AdoroCinema': 'See on AdoroCinema', 'Escolha o áudio e a legenda em inglês.': 'Choose English audio and English subtitles.',
  'Abra o guia na hora da cena. Os minutos são aproximados.': 'Open the guide during the scene. The minutes are approximate.', 'Começo': 'Start', 'Meio': 'Middle', 'Final': 'End', 'Refazer': 'Try again', 'Apagar as respostas e refazer?': 'Clear the answers and try again?', 'Conferido em': 'Checked on', 'Próxima etapa': 'Next step', 'Concluir a missão': 'Finish the mission', 'Missão cumprida': 'Mission complete',
  'Escolher outro filme': 'Choose another movie', 'Toque e conte em inglês': 'Tap and tell it in English', 'Pode falar': 'Go ahead', 'Termine as etapas de cima': 'Finish the steps above', 'Vou assistir': 'I will watch it'
});
