/* ÁREA NOVA · jogos: perguntas de conversa por nível (quebra-gelo e perguntas profundas). Uma por linha: inglês | português. No C1 e no C2 a carta fica só em inglês.
   O que não está aqui (B1 das Profundas) é o baralho de sempre da jogos.html. */
(function () {
  'use strict';
  var J = window.EBG_JB = window.EBG_JB || {};
  function P(s) { return s.trim().split('\n').map(function (l) { var p = l.split('|'); return p[1] ? [p[0].trim(), p[1].trim()] : [p[0].trim()]; }); }
  J.ice = {
A1: P(`
What is your name and where are you from?|Qual seu nome e de onde você é?
What food do you like?|De que comida você gosta?
Do you have brothers or sisters?|Você tem irmãos ou irmãs?
What is your favorite color?|Qual sua cor favorita?
Do you like coffee or tea?|Você gosta de café ou chá?
What time do you wake up?|A que horas você acorda?
Do you have a pet?|Você tem um bichinho de estimação?
What music do you like?|De que música você gosta?
What do you do on Sunday?|O que você faz no domingo?
Who is your best friend?|Quem é seu melhor amigo?
Can you cook? What can you make?|Você sabe cozinhar? O que sabe fazer?
What is in your bag today?|O que tem na sua bolsa hoje?
Do you like hot days or cold days?|Você gosta de dias quentes ou frios?
What sport do you like to watch?|Que esporte você gosta de assistir?`),
A2: P(`
What did you do last weekend?|O que você fez no fim de semana passado?
What are you going to do tonight?|O que você vai fazer hoje à noite?
What is the best place in your city?|Qual o melhor lugar da sua cidade?
What was your favorite toy when you were a child?|Qual era seu brinquedo favorito quando criança?
What do you usually have for breakfast?|O que você costuma comer no café da manhã?
Which is better for you: morning or night? Why?|O que é melhor pra você: manhã ou noite? Por quê?
Tell us about a person in your family.|Conte sobre uma pessoa da sua família.
What was the last movie you watched?|Qual foi o último filme que você viu?
What do you do when you are bored?|O que você faz quando está entediado(a)?
How often do you eat out?|Com que frequência você come fora?
What is something you cannot do well?|O que você não sabe fazer bem?
Where did you go on your last vacation?|Aonde você foi nas últimas férias?
What do you like to buy when you have money?|O que você gosta de comprar quando tem dinheiro?
What are you good at?|Em que você é bom(boa)?`),
B1: P(`
Tell us about the best trip you have ever taken.|Conte sobre a melhor viagem que você já fez.
What is something you are really good at?|Em que você é muito bom(boa)?
What is the best advice you have ever received?|Qual o melhor conselho que você já recebeu?
If you could have dinner with anyone, who would it be?|Se pudesse jantar com qualquer pessoa, quem seria?
What is a skill you would like to learn this year?|Que habilidade você gostaria de aprender este ano?
Tell us about a time you were really embarrassed.|Conte uma vez em que você passou muita vergonha.
Two truths and a lie: tell us three facts about you!|Duas verdades e uma mentira: conte três fatos sobre você!
What was your dream job when you were a kid?|Qual era o emprego dos seus sonhos quando criança?
What is the best meal you have ever had?|Qual a melhor refeição da sua vida?
Describe your perfect day in three sentences.|Descreva seu dia perfeito em três frases.
What is something that always makes you laugh?|O que sempre te faz rir?
If you won the lottery, what is the first thing you would do?|Se ganhasse na loteria, qual a primeira coisa que faria?
What is a movie everybody should watch?|Que filme todo mundo deveria ver?
What have you changed your mind about recently?|Sobre o que você mudou de ideia ultimamente?`),
B2: P(`
What is a popular opinion you completely disagree with?|De que opinião popular você discorda totalmente?
If you had to teach a class about anything, what would it be?|Se tivesse que dar uma aula sobre qualquer coisa, sobre o que seria?
What is something you used to believe that you no longer do?|No que você acreditava e não acredita mais?
What would you do with an extra two hours every day?|O que você faria com duas horas a mais por dia?
Which decade would you have liked to grow up in, and why?|Em que década você gostaria de ter crescido, e por quê?
What is the most useful thing you have learned outside of school?|Qual a coisa mais útil que você aprendeu fora da escola?
Talk about a risk you took that turned out well.|Fale de um risco que você correu e que deu certo.
What small habit has made the biggest difference in your life?|Que pequeno hábito fez a maior diferença na sua vida?
If your life were a book, what would this chapter be called?|Se sua vida fosse um livro, como se chamaria este capítulo?
What is something worth spending a lot of money on?|Em que vale a pena gastar muito dinheiro?
Who has influenced the way you work, and how?|Quem influenciou seu jeito de trabalhar, e como?
What do people often get wrong about you?|O que as pessoas costumam entender errado sobre você?
What would you never do, no matter how much you were paid?|O que você nunca faria, não importa quanto te pagassem?
Tell us about a problem you solved in an unusual way.|Conte um problema que você resolveu de um jeito diferente.`),
C1: P(`
What is an unwritten rule that you find absurd?
Which of your convictions has been tested the most?
What is something that sounds trivial but matters deeply to you?
If you could settle one long-standing debate for good, which one would it be?
What is the most eye-opening conversation you have ever had?
What do you find yourself defending that most people dismiss?
Describe a moment when you had to think on your feet.
Which skill do you take for granted that others struggle with?
What would you do differently if you were starting your career from scratch?
What is a luxury you have come to regard as a necessity?
When was the last time you were pleasantly surprised by someone?
What trend do you wish had never caught on?
What piece of conventional wisdom has let you down?
If you had to give a talk with no preparation, what could you speak about for an hour?`),
C2: P(`
What hill are you willing to die on, and is it really worth it?
Which of your quirks would a biographer be sure to dwell on?
What have you made your peace with that once kept you up at night?
What is something you know to be true but could never quite put into words?
Which compliment have you received that turned out to be a backhanded one?
Where do you draw the line between being principled and being stubborn?
What do you hold to be sacred, for want of a better word?
Which story about yourself have you embellished over the years?
What is an idea so good that you resent not having come up with it?
What is the most elegant solution to a messy problem you have come across?
When did you last eat humble pie, and how did it go down?
What would the world be worse off without, however unassuming it seems?
Which question do you dread being asked at parties, and why?
What are you, by your own admission, an insufferable snob about?`) };

  function D(o) { var r = {}; Object.keys(o).forEach(function (k) { r[k] = { Leve: P(o[k][0]), Profundo: P(o[k][1]) }; }); return r; }
  J.deep = {
A1: D({
Casal: [`
What is your favorite photo of us?|Qual sua foto favorita de nós dois?
What food do we like?|De que comida nós gostamos?
What is our song?|Qual é a nossa música?
Where do you want to go with me?|Aonde você quer ir comigo?
What do you like about my family?|Do que você gosta na minha família?`, `
What do you love about me?|O que você ama em mim?
Are you happy today? Why?|Você está feliz hoje? Por quê?
When do you miss me?|Quando você sente minha falta?
What makes you feel good at home?|O que te faz sentir bem em casa?
How can I help you this week?|Como posso te ajudar esta semana?`],
Amigos: [`
What do you do with your friends?|O que você faz com seus amigos?
Who is your oldest friend?|Quem é seu amigo mais antigo?
What is your favorite snack?|Qual seu lanche favorito?
What game do you like?|De que jogo você gosta?
What makes you laugh?|O que te faz rir?`, `
Who do you call when you are sad?|Pra quem você liga quando está triste?
What is a good friend for you?|O que é um bom amigo pra você?
What are you afraid of?|Do que você tem medo?
Who helps you every day?|Quem te ajuda todo dia?
What do you want for your friends?|O que você deseja pros seus amigos?`],
Família: [`
Who is in your family?|Quem é da sua família?
Who cooks in your house?|Quem cozinha na sua casa?
What do you eat on Sundays?|O que vocês comem aos domingos?
Who is the funny person in your family?|Quem é a pessoa engraçada da família?
What do you watch together?|O que vocês assistem juntos?`, `
What do you love about your mother or father?|O que você ama na sua mãe ou no seu pai?
Who are you similar to in your family?|Com quem da família você se parece?
What is important in your house?|O que é importante na sua casa?
Who do you want to hug today?|Quem você quer abraçar hoje?
What do you say to your family every day?|O que você diz pra sua família todo dia?`],
Autoconhecimento: [`
What is your favorite day of the week?|Qual seu dia da semana favorito?
What are three words about you?|Quais três palavras falam de você?
What do you do to relax?|O que você faz pra relaxar?
Are you a morning person?|Você é uma pessoa da manhã?
What is your favorite place at home?|Qual seu lugar favorito em casa?`, `
What makes you happy?|O que te faz feliz?
What makes you sad?|O que te deixa triste?
What is important to you?|O que é importante pra você?
What do you do when you are angry?|O que você faz quando está com raiva?
What do you like about yourself?|Do que você gosta em você?`],
Fé: [`
What is your favorite Bible story?|Qual sua história da Bíblia favorita?
What is your favorite worship song?|Qual seu louvor favorito?
When do you pray?|Quando você ora?
Who do you pray for?|Por quem você ora?
What do you like about your church?|Do que você gosta na sua igreja?`, `
Who is God for you?|Quem é Deus pra você?
What do you say thank you for today?|Pelo que você agradece hoje?
What do you ask God for?|O que você pede a Deus?
When do you feel peace?|Quando você sente paz?
Who needs your prayer now?|Quem precisa da sua oração agora?`],
Sonhos: [`
What country do you want to visit?|Que país você quer visitar?
What do you want to buy one day?|O que você quer comprar um dia?
What job do you like?|De que profissão você gosta?
What do you want to learn?|O que você quer aprender?
Beach house or city apartment?|Casa na praia ou apartamento na cidade?`, `
What is your big dream?|Qual seu grande sonho?
Why do you study English?|Por que você estuda inglês?
Who is with you in your dream?|Quem está com você no seu sonho?
What do you need for your dream?|Do que você precisa pro seu sonho?
What can you do today for your dream?|O que você pode fazer hoje pelo seu sonho?`] }),
A2: D({
Casal: [`
What did you think when you first saw me?|O que você pensou quando me viu pela primeira vez?
What was our best trip?|Qual foi nossa melhor viagem?
What do you like to cook for me?|O que você gosta de cozinhar pra mim?
What are we going to do on our next free day?|O que vamos fazer na nossa próxima folga?
Who is more organized, you or me?|Quem é mais organizado, você ou eu?`, `
When did you know that you loved me?|Quando você soube que me amava?
What was the hardest day for us?|Qual foi o dia mais difícil pra nós?
What do I do that helps you the most?|O que eu faço que mais te ajuda?
What do you want us to do more often?|O que você quer que a gente faça mais?
What did I say that you never forgot?|O que eu disse que você nunca esqueceu?`],
Amigos: [`
How did you meet your best friend?|Como você conheceu seu melhor amigo?
What was the funniest day with your friends?|Qual foi o dia mais engraçado com seus amigos?
What do you and your friends always talk about?|Sobre o que você e seus amigos sempre conversam?
Which friend is the most different from you?|Que amigo é o mais diferente de você?
What did you do together last month?|O que vocês fizeram juntos no mês passado?`, `
Did a friend ever help you on a bad day?|Algum amigo já te ajudou num dia ruim?
Which old friend do you miss?|De que amigo antigo você sente falta?
What is more important in a friend: honesty or humor?|O que é mais importante num amigo: sinceridade ou humor?
What did you learn from a friend?|O que você aprendeu com um amigo?
When was the last time you said sorry to a friend?|Quando foi a última vez que você pediu desculpa a um amigo?`],
Família: [`
What did you play with your brothers, sisters or cousins?|Do que você brincava com irmãos ou primos?
What is the best food your grandmother makes or made?|Qual a melhor comida da sua avó?
Where did your parents meet?|Onde seus pais se conheceram?
What does your family do at Christmas?|O que sua família faz no Natal?
Who talks the most in your family?|Quem fala mais na sua família?`, `
What did your parents teach you?|O que seus pais te ensinaram?
What was a difficult time for your family?|Qual foi uma época difícil pra sua família?
What do you want to do better with your family?|O que você quer fazer melhor com sua família?
Who was your hero when you were a child?|Quem era seu herói quando criança?
What story does your family always tell?|Que história sua família sempre conta?`],
Autoconhecimento: [`
What did you like to do when you were ten?|O que você gostava de fazer aos dez anos?
What was the best day of this month?|Qual foi o melhor dia deste mês?
What do you do better now than before?|O que você faz melhor hoje do que antes?
What are you going to change next year?|O que você vai mudar no ano que vem?
What do you never leave home without?|Sem o que você nunca sai de casa?`, `
When were you very brave?|Quando você foi muito corajoso(a)?
What makes you nervous, and what do you do about it?|O que te deixa nervoso(a), e o que você faz?
What was the best decision of your life?|Qual foi a melhor decisão da sua vida?
What do you worry about at night?|Com o que você se preocupa à noite?
What did you learn from a mistake?|O que você aprendeu com um erro?`],
Fé: [`
Who took you to church for the first time?|Quem te levou à igreja pela primeira vez?
What verse did you learn when you were a child?|Que versículo você aprendeu quando criança?
What is the best time of the day for you to pray?|Qual a melhor hora do dia pra você orar?
Which person in the Bible do you like the most?|De que pessoa da Bíblia você mais gosta?
What did you hear at church last week?|O que você ouviu na igreja na semana passada?`, `
When did God surprise you?|Quando Deus te surpreendeu?
What prayer did God answer?|Que oração Deus respondeu?
When was it difficult to believe?|Quando foi difícil acreditar?
What are you thankful for this year?|Pelo que você é grato(a) este ano?
How did your faith change your life?|Como a fé mudou sua vida?`],
Sonhos: [`
What did you want to be when you were a child?|O que você queria ser quando criança?
Which city is more interesting for you, London or New York?|Que cidade é mais interessante pra você, Londres ou Nova York?
What are you going to do when you speak English very well?|O que você vai fazer quando falar inglês muito bem?
What is the biggest thing on your list?|Qual a maior coisa da sua lista?
Where do you want to live when you are older?|Onde você quer morar quando for mais velho(a)?`, `
What dream did you leave in the past?|Que sonho você deixou no passado?
What stops you from starting?|O que te impede de começar?
Who believed in you first?|Quem acreditou em você primeiro?
What are you going to do this month for your dream?|O que você vai fazer este mês pelo seu sonho?
What dream came true for you?|Que sonho seu se realizou?`] }),
B2: D({
Casal: [`
What is something I do without realizing it that you love?|O que eu faço sem perceber e que você ama?
If we could relive one day together, which one would you choose?|Se pudéssemos reviver um dia juntos, qual você escolheria?
What would our friends say is our best quality as a couple?|O que nossos amigos diriam que é nossa melhor qualidade como casal?
What is a tradition you would like us to start?|Que tradição você gostaria que a gente começasse?
Which of our disagreements makes you laugh now?|Qual das nossas brigas te faz rir hoje?`, `
What have I helped you understand about yourself?|O que eu te ajudei a entender sobre você?
When have you felt that we were on different pages?|Quando você sentiu que a gente não estava na mesma página?
What do you wish we talked about more openly?|Sobre o que você queria que a gente falasse mais abertamente?
How have your expectations about love changed over the years?|Como suas expectativas sobre o amor mudaram com os anos?
What would you like us to look back on with pride?|Do que você gostaria que a gente se orgulhasse olhando pra trás?`],
Amigos: [`
What is the most spontaneous thing you have ever done with a friend?|Qual a coisa mais espontânea que você já fez com um amigo?
Which friend would you trust to plan your entire trip?|Em qual amigo você confiaria pra planejar sua viagem inteira?
What role do you usually play in your group of friends?|Que papel você costuma ter no seu grupo de amigos?
What would you be famous for among your friends?|Pelo que você seria famoso(a) entre seus amigos?
What is a friendship that began in an unlikely way?|Que amizade começou de um jeito improvável?`, `
Have you ever outgrown a friendship? What happened?|Você já deixou uma amizade pra trás por ter mudado? O que aconteceu?
What is the hardest truth a friend has told you?|Qual a verdade mais dura que um amigo te disse?
How do you know when someone truly has your back?|Como você sabe quando alguém está mesmo do seu lado?
What makes it difficult for you to ask for help?|O que torna difícil pra você pedir ajuda?
Which friendship would you repair if you could?|Que amizade você consertaria se pudesse?`],
Família: [`
Which family habit did you swear you would never pick up, but did?|Que mania da família você jurou nunca pegar, mas pegou?
What would a documentary about your family be called?|Como se chamaria um documentário sobre a sua família?
Whose cooking would you miss the most?|De que comida, e de quem, você mais sentiria falta?
What did your family do that you thought was normal until you grew up?|O que sua família fazia que você achava normal até crescer?
Which relative would survive the longest on a desert island?|Que parente sobreviveria mais tempo numa ilha deserta?`, `
What pattern in your family would you like to break?|Que padrão da sua família você gostaria de quebrar?
What do you understand about your parents now that you did not before?|O que você entende hoje sobre seus pais que antes não entendia?
What sacrifice did someone make for you that you only noticed later?|Que sacrifício fizeram por você que só depois você percebeu?
What would you want your children to say about you?|O que você queria que seus filhos dissessem de você?
Is there something you have been meaning to thank someone at home for?|Tem algo pelo qual você está pra agradecer a alguém de casa?`],
Autoconhecimento: [`
What are you surprisingly competitive about?|Em que você é surpreendentemente competitivo(a)?
What would your ideal ordinary Tuesday look like?|Como seria a sua terça-feira comum ideal?
Which compliment do you find hard to accept?|Que elogio você acha difícil aceitar?
What could you talk about for hours without getting tired?|Sobre o que você falaria por horas sem cansar?
What is something you do differently from most people?|O que você faz diferente da maioria das pessoas?`, `
What have you been putting off, and what is behind it?|O que você está adiando, e o que está por trás disso?
Which of your strengths can also be a weakness?|Qual das suas forças também pode ser uma fraqueza?
What would you do if you stopped caring what others think?|O que você faria se parasse de ligar pro que os outros pensam?
When did you last do something for the first time?|Quando foi a última vez que você fez algo pela primeira vez?
What are you learning to let go of?|O que você está aprendendo a soltar?`],
Fé: [`
What is a hymn or worship song that has stayed with you over the years?|Que hino ou louvor te acompanha ao longo dos anos?
Which Bible character would you have liked to have dinner with?|Com que personagem bíblico você gostaria de ter jantado?
What have you recently read that strengthened your faith?|O que você leu recentemente que fortaleceu sua fé?
What do you think your guardian or mentor saw in you?|O que você acha que quem te guiou viu em você?
How would you explain your faith to a curious child?|Como você explicaria sua fé pra uma criança curiosa?`, `
What doubt has actually made your faith stronger?|Que dúvida acabou fortalecendo sua fé?
What have you been asked to wait for?|O que te pediram pra esperar?
When has forgiveness cost you something?|Quando o perdão te custou alguma coisa?
How has your picture of God changed since you were young?|Como sua visão de Deus mudou desde jovem?
What would you do if you were certain God was with you in it?|O que você faria se tivesse certeza de que Deus está nisso com você?`],
Sonhos: [`
What would you attempt if money were not an issue?|O que você tentaria se dinheiro não fosse problema?
Which place would you move to tomorrow if you could?|Pra onde você se mudaria amanhã se pudesse?
What is something you want to have done before you turn a certain age?|O que você quer ter feito antes de certa idade?
What would your dream project look like?|Como seria o projeto dos seus sonhos?
Whose career path do you admire, and why?|De quem você admira a trajetória profissional, e por quê?`, `
What are you willing to give up in order to get where you want to be?|Do que você está disposto(a) a abrir mão pra chegar aonde quer?
Which dream have you kept to yourself, and why?|Que sonho você guardou só pra você, e por quê?
What would failure look like to you, and could you live with it?|Como seria o fracasso pra você, e você conseguiria viver com ele?
How will you know that you have made it?|Como você vai saber que chegou lá?
What would you regret not having tried?|O que você se arrependeria de não ter tentado?`] }),
C1: D({
Casal: [`
What inside joke of ours would take the longest to explain?
Which of my quirks have you grown fond of, against all odds?
If we wrote a guide to living with each other, what would the first rule be?
What do we do better than any other couple we know?
Which ordinary moment with me would you bottle up if you could?`, `
What do you tend to hold back from telling me, and what would make it easier?
How do you think we handle conflict, and what might we be overlooking?
In what ways have we shaped each other, for better or for worse?
What does commitment mean to you beyond simply staying?
What have we survived that ought to give us confidence?`],
Amigos: [`
Which friend would make the best witness if your life were on trial?
What is the most far-fetched story you have that is entirely true?
What do your friends rely on you for, whether you like it or not?
Which friendship defies all logic, and why does it work?
What would your group of friends be insufferable without?`, `
What boundary did you wish you had set sooner?
Have you ever been the friend who let someone down? How did you come to terms with it?
What do you find hardest to forgive in a friend?
To what extent should a friend tell you what you do not want to hear?
Which goodbye has never quite felt finished?`],
Família: [`
What family saying has made its way into your everyday vocabulary?
Which relative has the most selective memory?
What would an outsider find baffling about your family gatherings?
What skill has been handed down in your family?
Which family photo tells a different story from what it shows?`, `
What was left unsaid in your home while you were growing up?
Which expectations did you inherit, and which have you chosen to keep?
How do you honor where you come from without being defined by it?
What did you have to unlearn once you left home?
What conversation would change everything, if only someone started it?`],
Autoconhecimento: [`
What are you unapologetically old-fashioned about?
Which of your opinions tends to raise eyebrows?
What is your most elaborate way of procrastinating?
What do you notice in a room before anyone else does?
Which rule do you bend without the slightest guilt?`, `
What story do you keep telling yourself that may no longer hold true?
What would you have to admit in order to move forward?
When do you mistake being busy for being fulfilled?
What are you overcompensating for?
Which version of yourself have you had to grieve?`],
Fé: [`
Which parable strikes you as the most misunderstood?
What tradition has gained new meaning for you over time?
Which hymn's words hit you harder as an adult?
What place makes you feel closest to God, and what is it about it?
Who lives out their faith in a way that puts you to shame, in a good way?`, `
How do you reconcile unanswered prayers with your trust in God?
What does it mean to you to be faithful when no one is watching?
Where do you sense a gap between what you profess and how you live?
What has suffering taught you that comfort never could?
In what area of your life do you find surrender the hardest?`],
Sonhos: [`
What far-fetched idea of yours deserves a second look?
What would you build if you had a small team and a whole year?
Which door are you glad you never managed to open?
What would you like to be remembered for by people who barely knew you?
What would you do with a year off and no strings attached?`, `
Which of your ambitions is truly yours, and which was handed to you?
What would you still pursue even if you were bound to fail?
At what point does perseverance turn into stubbornness for you?
What are you trading your time for, and is it a fair exchange?
What would you have to stop doing for your dream to stand a chance?`] }),
C2: D({
Casal: [`
What is the most endearing lie I have ever told you?
Which of us is the better storyteller, and which is the more reliable one?
What have we turned into a ritual without ever agreeing to it?
If our relationship were a genre, which conventions would it subvert?
What do you put up with for my sake that you suspect I am oblivious to?`, `
What do you make of the silences between us?
Is there a version of me you fell for that you occasionally miss?
What have we tacitly agreed never to mention?
How do we love each other when neither of us is particularly lovable?
What would it take for us to become strangers, and how do we guard against it?`],
Amigos: [`
Which friend could talk you into virtually anything, and what is their secret?
What escapade do you all remember differently?
Who among your friends has the gift of saying the unsayable?
What would your friends put on your epitaph, tongue in cheek?
Which of your friendships runs almost entirely on sarcasm?`, `
Have you ever envied a friend you genuinely wished well? What did it reveal?
What do you owe to someone who knew you before you knew yourself?
Is it possible to be entirely candid and still be kind? Where have you got that wrong?
Which friendship ended not with a bang but a whimper?
What have you forgiven without ever having received an apology?`],
Família: [`
Which family legend would collapse under the slightest scrutiny?
What heirloom, however worthless, would you fight tooth and nail for?
Whose turn of phrase do you catch yourself echoing?
What unspoken hierarchy governs your family table?
Which quarrel has outlived any memory of its cause?`, `
What did your parents carry that was never theirs to bear?
In what ways are you your family's rebuttal, and in what ways its echo?
What do you suspect you will only understand once it is too late to ask?
How do you tell loyalty apart from mere obligation?
What would it mean to be at home in your own family?`],
Autoconhecimento: [`
What are you a connoisseur of that nobody has ever asked about?
Which virtue do you find frankly tedious in other people?
What would a well-meaning critic say about your sense of humor?
What is your most defensible bad habit?
Which word do you overuse, and what does it give away?`, `
What truth about yourself do you keep at arm's length?
Where does your self-awareness end and self-absorption begin?
What have you mistaken for your personality that was merely a coping mechanism?
What would be left of you if your work were taken away?
Which of your certainties would you be loath to have examined?`],
Fé: [`
Which verse has been quoted at you so often that it lost its edge, and what would restore it?
What strikes you as the most quietly radical teaching of Jesus?
Which biblical figure is, to your mind, the most unfairly maligned?
What small liturgy holds your week together?
Where have you stumbled upon grace in the least likely of places?`, `
How do you hold conviction and humility in the same hand?
What would you believe if you had been born elsewhere, and does the question unsettle you?
When has God's silence been, in hindsight, an answer?
What does it look like to love an enemy who has no intention of changing?
What are you clinging to that you have dressed up as faith?`],
Sonhos: [`
Which of your abandoned projects still haunts you?
What would you undertake purely for the sheer absurdity of it?
Whose life would you borrow for a fortnight, and to what end?
What do you hope will be named after you, however modest?
Which dream of yours sounds pretentious the moment you say it out loud?`, `
If you were to succeed beyond your wildest dreams, what might you lose along the way?
What would constitute a life well lived, in your own terms?
Which sacrifice would your younger self never forgive you for?
Are you moving toward something or merely away from something else?
What would you set in motion today if you knew you would never see it finished?`] }) };
})();
