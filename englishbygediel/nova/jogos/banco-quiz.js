/* ÁREA NOVA · jogos: perguntas do quiz, seis níveis (A1 a C2). Cada linha: pergunta | certa | errada | errada | errada | explicação. */
(function () {
  var Q = {
A1: `I ___ from Brazil.|am|is|are|be|Com I usamos AM.
They ___ my friends.|are|is|am|be|Com they usamos ARE.
My mother ___ in a school.|works|work|working|to work|Com she, he e it o verbo ganha S.
___ your name?|What's|Who's|Where's|How's|What's your name? = Qual é o seu nome?
I have two ___.|children|childs|childrens|child|O plural de child é children.
There ___ a book on the table.|is|are|am|be|Uma coisa só: THERE IS.
There ___ three cats in the garden.|are|is|am|be|Mais de uma: THERE ARE.
___ old are you?|How|What|Who|When|How old = quantos anos.
I get up ___ 7 o'clock.|at|on|in|to|Hora usa AT.
My birthday is ___ May.|in|on|at|to|Mês usa IN.
We have English class ___ Monday.|on|in|at|to|Dia da semana usa ON.
She ___ like coffee.|doesn't|don't|isn't|not|Com she, a negativa é DOESN'T.
Can you ___ English?|speak|speaks|speaking|to speak|Depois de CAN o verbo fica puro.
This is Ana. ___ is my sister.|She|He|It|Her|Ana é mulher: SHE.
I like ___ car. It's new.|your|you|you're|yours|YOUR = seu, antes da coisa.
What is the opposite of “big”?|small|tall|old|long|Big = grande, small = pequeno.
Which one is a fruit?|apple|bread|cheese|chicken|Apple = maçã.
Which one is a color?|green|spoon|chair|shoe|Green = verde.
You drink ___.|water|bread|rice|meat|Water = água. As outras a gente come.
You sleep in a ___.|bed|fridge|bus stop|cup|Bed = cama.
“Good night” is for…|when you go to sleep|the morning|lunch time|saying thank you|Good night é despedida, na hora de dormir.
A: Thank you! B: ___|You're welcome.|Please.|Good morning.|I'm sorry.|You're welcome = de nada.
How much ___ this shirt?|is|are|do|does|Uma camisa só: IS.
He is ___ engineer.|an|a|the a|one|Antes de som de vogal: AN.
My father's father is my ___.|grandfather|uncle|cousin|brother|Grandfather = avô.
After Tuesday comes ___.|Wednesday|Thursday|Monday|Sunday|Tuesday = terça, Wednesday = quarta.`,
A2: `Yesterday I ___ to the beach.|went|go|goed|gone|O passado de GO é WENT.
We ___ watch TV last night.|didn't|don't|weren't|doesn't|Negativa no passado: DIDN'T + verbo puro.
What are you ___ now?|doing|do|did|does|Agora: ARE + verbo com ING.
She is ___ than her brother.|taller|more tall|tallest|the tallest|Adjetivo curto: TALLER THAN.
This is the ___ hotel in the city.|best|better|goodest|most good|Good, better, THE BEST.
I'm going ___ visit my parents on Sunday.|to|for|at|in|Plano: GOING TO + verbo.
How ___ water do you drink?|much|many|few|lot|Água não se conta: MUCH.
There aren't ___ eggs in the fridge.|any|some|a|no|Na negativa: ANY.
You ___ smoke in the hospital.|mustn't|don't have|haven't|aren't|MUSTN'T = é proibido.
I was cooking when you ___.|called|call|were calling|calling|Ação curta que interrompe: passado simples.
Did you ___ my message?|see|saw|seen|seeing|Com DID o verbo volta pro normal.
He drives very ___.|carefully|careful|care|carefuly|Como ele dirige? Advérbio com LY.
I ___ my keys. I can't find them.|lost|losed|lose|losted|O passado de LOSE é LOST.
We usually have dinner ___ home.|at|in|on|to|AT HOME = em casa.
“I'm hungry” means you want to…|eat|sleep|drink|work|Hungry = com fome.
If you have a headache, you…|take some medicine|open an umbrella|buy a ticket|cut your hair|Headache = dor de cabeça.
You buy medicine at the ___.|pharmacy|library|bakery|bank|Pharmacy = farmácia.
“Library” is a place with…|books to borrow|books to buy|bread|money|Library = biblioteca. Livraria é bookstore.
Can I ___ your pen for a minute?|borrow|lend|give|rent|Eu pego emprestado: BORROW.
What's the weather ___ today?|like|as|how|is|What's the weather like? = Como está o tempo?
I don't like fish, and my sister doesn't ___.|either|too|also|neither|Na negativa, “também” é EITHER.
Turn ___ the light, please. It's dark.|on|off|up|in|Turn on = acender.
The bus was late, ___ I took a taxi.|so|because|but|or|SO = então.
She ___ a red dress at the party.|wore|weared|worn|wear|O passado de WEAR é WORE.
A: How about pizza tonight? B: ___|Sounds good!|I'm pizza.|Yes, I am.|At eight.|Sounds good = boa ideia.
We arrived ___ the airport at 6.|at|to|in the|on|Arrive AT um lugar específico.`,
B1: `I ___ in this city since 2015.|have lived|live|lived|am living|Começou no passado e continua: HAVE LIVED.
Have you ever ___ sushi?|eaten|ate|eat|eating|Present perfect pede particípio: EATEN.
If it rains tomorrow, we ___ at home.|will stay|stayed|would stay|stay to|First conditional: IF + presente, WILL.
I used to ___ in a small town.|live|living|lived|lives|USED TO + verbo puro.
The movie ___ we saw was amazing.|that|who|what|where|Coisa: THAT ou WHICH.
She asked me where I ___.|worked|do work|did work|am work|Pergunta indireta: sem auxiliar.
This bridge ___ in 1990.|was built|built|is build|has built|Voz passiva no passado: WAS BUILT.
I'm looking forward to ___ you.|seeing|see|saw|seen|Look forward TO + verbo com ING.
You ___ tell him. It's a secret.|shouldn't|don't|needn't to|haven't|SHOULDN'T = não deveria.
I've ___ finished my homework.|already|yet|ever|still not|ALREADY = já, em frase afirmativa.
“Actually” means…|in fact|now|today|probably|Falso amigo: actually = na verdade.
“I ran out of milk” means…|I have no more milk|I bought milk|I spilled the milk|I like milk|Run out of = ficar sem.
He gave ___ smoking last year.|up|off|in|out|Give up = parar, desistir.
I'm not used to ___ early.|waking up|wake up|woke up|woken up|BE USED TO + ING = estar acostumado.
We had a great time, ___ the bad weather.|despite|although|because|however|DESPITE + substantivo.
She's ___ tired to go out tonight.|too|enough|very|so|TOO tired TO = cansada demais pra.
A person who gets angry easily is…|bad-tempered|easy-going|shy|reliable|Bad-tempered = pavio curto.
“To make up your mind” means to…|decide|forget|imagine|apologize|Make up your mind = decidir.
I wish I ___ more free time.|had|have|will have|having|WISH no presente usa verbo no passado.
Which sentence is correct?|He told me the truth.|He said me the truth.|He told to me the truth.|He said the truth me.|TELL alguém, SAY algo.
The meeting was put ___ until Friday.|off|up|on|in|Put off = adiar.
By the time I arrived, the class ___.|had started|has started|starts|was start|Antes de outro passado: HAD + particípio.
Could you tell me what time ___?|it is|is it|does it|it does|Pergunta indireta: ordem de afirmação.
My phone needs ___.|charging|charge|to charging|charged it|NEED + ING = precisa ser.
A “deadline” is…|the last day to finish something|a long line|a boring job|a phone problem|Deadline = prazo final.
He speaks as if he ___ everything.|knew|know|knows to|knowing|AS IF imaginário usa passado.`,
B2: `If I had known, I ___ earlier.|would have come|would come|will come|had come|Third conditional: WOULD HAVE + particípio.
She suggested ___ a taxi.|taking|to take|take to|took|SUGGEST + verbo com ING.
You'd better ___ now or you'll be late.|leave|to leave|leaving|left|HAD BETTER + verbo puro.
He denied ___ the money.|taking|to take|take|took|DENY + verbo com ING.
This time next week I ___ on the beach.|will be lying|will lie|lie|am lying|Ação em andamento no futuro: WILL BE + ING.
The report ___ by the time you get here.|will have been finished|will finish|has finished|is finishing|Pronto antes de um ponto no futuro.
I'd rather you ___ anyone.|didn't tell|don't tell|not tell|won't tell|WOULD RATHER + outra pessoa pede passado.
He must ___ the message. He's not here.|have missed|miss|missed|had missed|Dedução sobre o passado: MUST HAVE.
She was made ___ the letter again.|to write|write|writing|wrote|Na passiva, MAKE ganha TO.
Not until I got home ___ my wallet was gone.|did I realize|I realized|I did realize|realized I|Negativa no começo inverte a ordem.
“To cut corners” means to…|do something badly to save time|take a shorter road|share the work|finish early|Cut corners = fazer de qualquer jeito.
“It slipped my mind” means…|I forgot|I changed my mind|I fell|I guessed|Slip your mind = esquecer.
We need someone who can think outside the ___.|box|house|line|book|Think outside the box = pensar diferente.
The company is ___ a new app next month.|launching|throwing|raising|lifting|Launch = lançar um produto.
Prices have gone up ___.|sharply|sharp|hardly|deep|Go up sharply = subir muito.
I can't put up ___ this noise anymore.|with|for|to|on|Put up with = aguentar.
He's very ___. He always keeps his promises.|reliable|reluctant|careless|stubborn|Reliable = confiável.
“To get the hang of it” means to…|learn how to do it|hang a picture|lose it|be tired of it|Get the hang of = pegar o jeito.
The more you practice, ___ you get.|the better|better|the best|more better|THE MORE…, THE BETTER.
Hardly anyone came, ___?|did they|didn't they|did he|doesn't it|HARDLY já é negativo: a tag é afirmativa.
She takes ___ her mother.|after|for|up|over|Take after = puxar, parecer com.
The word closest to “nevertheless” is…|however|therefore|besides|meanwhile|Nevertheless = mesmo assim.
I'm in two ___ about the offer.|minds|heads|ways|sides|Be in two minds = estar em dúvida.
He talked me ___ buying the car.|into|to|for|on|Talk into = convencer a fazer.
Had it not been for you, I ___.|would have failed|will fail|had failed|failed|Mesmo sentido de IF IT HADN'T BEEN.
The instructions were so ___ that nobody understood.|confusing|confused|confuse|confusedly|Causa a confusão: ING.`,
C1: `Seldom ___ such a clear explanation.|have I heard|I have heard|I heard|did I heard|A negative adverb at the start inverts subject and auxiliary.
Were she ___ the offer, we would celebrate.|to accept|accept|accepting|accepted|Formal conditional: WERE + subject + TO.
It's high time we ___ this conversation.|had|have|will have|have had|HIGH TIME takes a past form.
The proposal was turned down on the ___ that it was too expensive.|grounds|basis of|reasons|floor|On the grounds that = because.
She has a real ___ for languages.|flair|flare|glare|blur|Flair = natural talent. Flare is a sudden light.
“To play devil's advocate” means to…|argue the opposite side on purpose|tell lies|defend a criminal|start a fight|You test an idea by arguing against it.
He was reluctant, ___ not opposed, to the plan.|if|so|as|but if|IF NOT / IF used to grade an idea.
The two reports ___ on one key point.|differ|differentiate|diverse|vary from|Differ ON a point.
Her argument doesn't hold ___.|water|air|ground up|weight on|Hold water = be logically sound.
What he lacks in experience, he ___ in energy.|makes up for|makes out of|takes up|does up for|Make up for = compensate.
“To sweep something under the rug” is to…|hide a problem|clean carefully|find a solution|start over|You hide it instead of solving it.
The minister's remarks were taken out of ___.|context|contest|content|contrast|Out of context = without the full situation.
I would sooner quit ___ lie to a client.|than|that|to|instead|WOULD SOONER … THAN.
The findings are consistent ___ earlier studies.|with|to|in|of|Consistent WITH.
So ___ that nobody dared to speak.|tense was the room|the room was tense|tense the room was|was tense the room|SO + adjective at the start inverts the verb.
Choose the closest word to “ubiquitous”.|everywhere|unique|unclear|ancient|Ubiquitous = found everywhere.
A “white elephant” is something…|costly and useless|rare and beautiful|very big|easy to sell|Expensive to keep, hard to get rid of.
He gave a ___ answer to avoid the question.|vague|vacant|vain|vast|Vague = not clear.
The law comes into ___ next month.|force|power on|act|valid|Come into force = start to be applied.
We should err on the side of ___.|caution|careful|fear|warning|Err on the side of caution = prefer the safer option.
___ you need anything, just call.|Should|Would|If should|Might|SHOULD at the start = IF you should need.
Her success is down ___ hard work.|to|for|by|from|Be down to = be caused by.
They ___ the new rules as unfair.|slammed|slapped|clapped|kicked|Slam = criticise strongly (news English).
The plan fell ___ at the last minute.|through|over|behind|apart from|Fall through = not happen.
“Tongue-in-cheek” describes a comment that is…|not serious|very rude|badly pronounced|secret|Said as a joke, with a straight face.
I couldn't help ___ how tired you look.|noticing|notice|to notice|noticed|CAN'T HELP + ING.`,
C2: `Try ___ he might, he couldn't open it.|as|though|however|like|TRY AS HE MIGHT = although he tried hard.
The speech was long on promises but short ___ detail.|on|in|of|at|Long on X, short ON Y.
“To damn with faint praise” is to…|criticise by praising weakly|swear at someone|praise too much|forgive slowly|The weak praise is the criticism.
Far be it from me ___, but this is a mistake.|to interfere|interfering|interfere|I interfere|FAR BE IT FROM ME + TO.
The word closest to “perfunctory” is…|done without real interest|perfect|done in secret|very practical|A perfunctory nod is quick and careless.
He has a chip on his ___ about not going to college.|shoulder|head|hand|tooth|A chip on your shoulder = lasting resentment.
Her prose is ___: every word earns its place.|spare|spared|sparse of|sparing for|Spare prose = plain, with nothing extra.
Little ___ that the call would change her life.|did she know|she knew|she did know|knew she|LITTLE at the start inverts the order.
The committee's silence ___ volumes.|speaks|tells|says|talks|Speak volumes = reveal a lot.
“Pyrrhic” describes a victory that…|costs too much|comes too late|surprises everyone|needs no effort|You win, but the price is ruinous.
Which one is NOT a hedge?|undoubtedly|arguably|seemingly|to some extent|Hedges soften a claim. Undoubtedly strengthens it.
He was, to all ___ and purposes, the boss.|intents|intentions|intense|extents|To all intents and purposes = in practice.
The scandal sounded the ___ for his career.|death knell|dead bell|last straw|final call|Sound the death knell = signal the end.
She has an uncanny ___ for spotting talent.|knack|knock|neck|nick|Have a knack for = be naturally good at.
The two versions are ___ identical.|all but|nothing but|anything but|but all|ALL BUT = almost.
His apology was ___ sincere. Nobody believed it.|anything but|all but|nothing but|everything but|ANYTHING BUT = not at all.
“To rest on your laurels” means to…|stop trying after a success|take a holiday|be proud of your family|win twice|Past success makes you lazy.
Such ___ the demand that tickets sold out in minutes.|was|did|had|were|SUCH at the start: verb before the subject.
The word closest to “to obviate” is…|to make unnecessary|to make clear|to make worse|to observe|A good manual obviates the need for calls.
The report pulls no ___.|punches|strings|legs|plugs|Pull no punches = speak very directly.
Lest he ___, she wrote everything down.|forget|forgets|would forget|forgot|LEST takes the bare form.
He is nothing if ___ persistent.|not|never|no|so|NOTHING IF NOT = extremely.
A “moot point” is one that…|is open to debate or no longer matters|is proved|is silent|is offensive|The meaning depends on the variety of English.
The deal hangs ___ the balance.|in|on|at|by|Hang in the balance = be uncertain.
Her comment was a thinly ___ threat.|veiled|sliced|worn|spread|Thinly veiled = barely hidden.
Which phrase is the most formal?|I would be grateful if you could reply.|Can you get back to me?|Drop me a line.|Let me know, ok?|Conditional plus “grateful” sets a formal register.`
  };
  var J = window.EBG_JB = window.EBG_JB || {}; J.NV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']; J.quiz = {};
  J.NV.forEach(function (n) { J.quiz[n] = Q[n].split('\n').map(function (l) { var p = l.split('|'); return { nv: n, q: p[0], o: p.slice(1, 5), x: p[5] || '' }; }); });
})();
