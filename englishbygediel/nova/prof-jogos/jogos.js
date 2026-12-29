/* ÁREA NOVA · jogos do professor (28 jogos): regras e conteúdo originais do Gediel, com nível até C2, link do aluno no nosso endereço, som que desliga e as telas da área nova.
   O conteúdo C1–C2 está em nivel-c.js. Nada daqui toca no banco: nomes e moedas ficam só no aparelho do professor. */
/* ---------- content ---------- */
const TYPES = {
  opinion:{label:"Opinion",how:"The answerer gives a clear opinion with at least two reasons. The asker follows up with “why?” or “can you give an example?”",
    fu:["What would someone who disagrees with you say?","Can you give a concrete example?","Has your opinion on this ever changed?"],
    lang:["As far as I'm concerned…","I'd argue that…","It depends on…","On balance, I think…"]},
  story:{label:"Story",how:"The answerer tells a real story with a beginning, a turning point and an ending. The asker asks about details and feelings.",
    fu:["How did you feel at that moment?","What happened after that?","What did you learn from it?"],
    lang:["It was back in…","What happened next was…","Looking back,…","The funny thing is…"]},
  debate:{label:"Debate",how:"The answerer picks a side. The asker defends the opposite side, politely, for at least two exchanges.",
    fu:["What's the strongest argument against your position?","Who would lose if your side won?","Is there any case where you'd change sides?"],
    lang:["I see your point, but…","That's not necessarily true.","Let me push back on that.","The evidence suggests…"]},
  dilemma:{label:"Dilemma",how:"The answerer must choose. No “both”, no “neither”. The asker tests the decision with a “what if”.",
    fu:["What if the situation were slightly different?","What would your family say about your choice?","Would you have chosen the same ten years ago?"],
    lang:["If I had to choose,…","The deciding factor for me is…","I'd go with… because…","It's a tough call, but…"]},
  roleplay:{label:"Role-play",how:"Both speak in character. Read the roles, take 15 seconds to prepare, then start. Stay in English and in character until time is up.",
    fu:["Asker: raise one unexpected problem.","Asker: push for a compromise.","Both: step out of character and say how it went."],
    lang:["Would you mind if…?","I understand. However,…","What I can offer is…","Let's meet halfway."]},
  explain:{label:"Explain",how:"The answerer explains clearly to someone who knows nothing about the subject. The asker asks for clarification whenever something is vague.",
    fu:["Can you say that in simpler words?","What's the most common mistake people make?","Can you walk us through an example?"],
    lang:["Basically, it works like this…","To put it simply,…","The main reason is…","For instance,…"]},
  hot:{label:"Hot Seat",how:"Everyone else asks the answerer one follow-up, one at a time. The answerer replies to each in at least two sentences.",
    fu:["Each person asks one question.","No yes/no questions.","Last person summarises what they heard."],
    lang:["That's a great question.","Let me think about that for a second.","To be honest,…","What I meant was…"]}
};
const WHEEL = ["opinion","story","debate","dilemma","roleplay","explain"];
/* simpler task rules and phrases for A1–A2 */
const TYPES_A = {
  opinion:{how:"Say what you like or think. Give one reason with “because”. The asker asks “Why?”",fu:["Why?","Can you give an example?"],lang:["I like… because…","I think…","For me,…","I don't like…"]},
  story:{how:"Say what happened. Use the past: went, saw, ate, was. The asker asks “And then?”",fu:["And then?","How did you feel?"],lang:["Last weekend I…","First,… then…","It was…","I felt…"]},
  debate:{how:"Say yes or no and give one reason. The asker says the opposite: “I don't agree, because…”",fu:["Why?","Are you sure?"],lang:["I agree because…","I don't agree because…","Yes, but…","Maybe…"]},
  dilemma:{how:"Choose one. Say why with “because”. The asker asks “Why not the other one?”",fu:["Why not the other one?","What does your family prefer?"],lang:["I prefer… because…","I choose…","… is better than…","I don't really like…"]},
  roleplay:{how:"Read your roles and speak in character. Short sentences are OK. Smile and be polite!",fu:["Asker: ask one more question.","Both: say goodbye politely."],lang:["Can I have…, please?","How much is it?","Excuse me,…","Thank you very much!"]},
  explain:{how:"Describe it with simple sentences: There is…, It has…, I usually… The asker asks one question.",fu:["Can you say more?","What colour / size / time is it?"],lang:["There is / There are…","It has…","I usually…","First,… then…"]},
  hot:{how:"Everyone asks one simple question. The answerer replies with a full sentence.",lang:["Good question!","Let me think…","I'm not sure, but…","Can you repeat, please?"]}
};
const isBasic=()=>LEVELS[S.level].band.includes(1);
const tx=k=>isBasic()?Object.assign({},TYPES[k],TYPES_A[k]):TYPES[k];
const TOPICS = {work:"Work & Career",tech:"Technology",travel:"Travel & Culture",society:"Society & Cities",edu:"Education",health:"Health & Lifestyle",money:"Money",media:"Media & the Arts"};
const LEVELS = {A1:{name:"A1",sub:"Beginner",l:[1],band:[1,2]},A2:{name:"A2",sub:"Elementary",l:[2],band:[1,2]},
  B1:{name:"B1",sub:"Intermediate",l:[3],band:[3,4,5]},B2:{name:"B2",sub:"Upper-int.",l:[4],band:[3,4,5]},C1:{name:"C1",sub:"Advanced",l:[5],band:[4,5,6]},C2:{name:"C2",sub:"Mastery",l:[6],band:[5,6]}};
const LVC = ["","A1","A2","B1","B2","C1","C2"];
const PCOL = ["#FF5FA2","#4F9DFF","#FFC93C","#2ED3A0","#E4CB91","#FF7A2F","#3FD5F0","#FF8A8E"];

// [topic, type, level, question, specific follow-up]
const RAW = [
["work","opinion",1,"What makes a job satisfying for you: the salary, the people, or the work itself?","Has your answer changed over the years?"],
["work","opinion",2,"Is it realistic to expect to love your job, or is that a modern myth?","Who benefits from the idea that you should love your work?"],
["work","story",1,"Tell us about the best or the worst boss you've ever had.","What did you learn from that person?"],
["work","story",2,"Describe a moment at work or school when something went completely wrong. How did you handle it?","What would you do differently today?"],
["work","debate",2,"Agree or disagree: Remote work makes people less productive.","How would you measure productivity fairly?"],
["work","debate",3,"Agree or disagree: Companies should publish every employee's salary.","Would you be comfortable with your own salary being public?"],
["work","dilemma",1,"Would you rather have a high-paying job you find boring, or a low-paying job you love?","How much more money would make you switch?"],
["work","dilemma",3,"You discover that a close colleague has been exaggerating their results to get a promotion. Do you report it?","Would your answer change if they were your best friend?"],
["work","roleplay",2,"Job interview. Asker: you're interviewing for a position the answerer really wants. Answerer: convince them you're the right person.","Interviewer, ask: “What is your biggest weakness?”"],
["work","roleplay",3,"Asking for a raise. Asker: you're a manager with a tight budget. Answerer: you believe you deserve a 15% raise.","Manager, offer something other than money."],
["work","explain",1,"Explain what you do (or study) to someone who knows nothing about your field.","What do people usually misunderstand about it?"],
["work","explain",2,"Which skills will matter most in the job market ten years from now? Explain why.","How are you developing those skills today?"],
["tech","opinion",1,"How has your smartphone changed the way you spend your free time?","Would you like to change anything about that?"],
["tech","opinion",2,"Should children under 14 have their own smartphones?","Who should decide: parents, schools or the law?"],
["tech","opinion",3,"Will artificial intelligence create more jobs than it destroys?","Which jobs do you think are safest?"],
["tech","story",1,"Tell us about a time technology failed you at the worst possible moment.","How did you solve the problem?"],
["tech","debate",2,"Agree or disagree: Social media does more harm than good.","What would you change about how social media works?"],
["tech","debate",3,"Agree or disagree: Governments should regulate AI the way they regulate medicine.","Who should be responsible when AI makes a mistake?"],
["tech","dilemma",2,"Would you rather lose access to the internet for a month, or to all transport (car, bus, metro) for a month?","How would your daily routine change?"],
["tech","dilemma",3,"Would you let an app read all your messages if it guaranteed you'd never forget anything important again?","Where is your limit for privacy?"],
["tech","roleplay",1,"Tech support. Asker: you're a call-centre agent. Answerer: your laptop died the night before an important presentation.","Agent, ask three diagnostic questions."],
["tech","explain",2,"Explain how you would teach an older relative to use a new app safely.","What warning would you give them first?"],
["travel","opinion",1,"Is it better to travel alone or with friends?","What's the biggest risk of each option?"],
["travel","opinion",2,"Does tourism help or harm the places people visit?","What can tourists do to reduce the harm?"],
["travel","story",1,"Describe the most memorable trip you've taken. What made it special?","Would you go back?"],
["travel","story",2,"Tell us about a cultural misunderstanding you experienced or witnessed.","How was it resolved?"],
["travel","debate",2,"Agree or disagree: You can't really know a country without speaking its language.","Which language would you learn for travel, and why?"],
["travel","dilemma",1,"Would you rather live abroad for five years, or visit a new country for one week every year?","Which country would you choose for the five years?"],
["travel","roleplay",1,"At the airport. Asker: you're an airline agent. Answerer: your flight was cancelled and you must arrive tomorrow for a wedding.","Agent, the only option is a flight with two connections."],
["travel","roleplay",2,"Hotel complaint. Asker: you're the hotel manager. Answerer: your room looks nothing like the photos online.","Manager, the hotel is fully booked."],
["travel","explain",1,"Recommend a place in your country to a foreign visitor. Explain why they should go.","What should they avoid doing there?"],
["travel","explain",3,"Explain a tradition from your culture that foreigners often find strange.","Do you think the tradition will survive?"],
["society","opinion",2,"What's the biggest problem in your city right now, and who is responsible for solving it?","What could ordinary citizens do about it?"],
["society","opinion",3,"Is it possible to be completely honest and still be successful?","Can you think of someone who proves your point?"],
["society","story",2,"Tell us about someone who changed your opinion about something important.","How did they convince you?"],
["society","debate",2,"Agree or disagree: Public transport should be free for everyone.","Who should pay for it?"],
["society","debate",3,"Agree or disagree: Voting should be optional.","What would happen to election results?"],
["society","dilemma",2,"You find a wallet with a lot of cash and no ID, only a family photo. What do you do?","Would you keep a small reward if you found the owner?"],
["society","dilemma",3,"Would you rather live in a very safe city with little freedom, or a free city with more crime?","What freedoms would you give up first?"],
["society","roleplay",2,"Neighbour dispute. Asker: your neighbour plays loud music every night. Answerer: you're that neighbour, you work night shifts and see things differently.","Find one rule you both accept."],
["society","explain",2,"Explain how a community you belong to (church, team, school, neighbourhood) makes decisions.","Is it a fair process?"],
["edu","opinion",1,"What's the most useful thing you learned outside school?","Who taught it to you?"],
["edu","opinion",2,"Should university be free?","Should there be any conditions?"],
["edu","story",1,"Tell us about a teacher who had a strong influence on you.","Have you ever told them?"],
["edu","story",2,"Describe a time you had to learn something very quickly.","What method worked best?"],
["edu","debate",2,"Agree or disagree: Homework should be abolished.","What should replace it?"],
["edu","debate",3,"Agree or disagree: Grades measure obedience more than intelligence.","How would you evaluate students instead?"],
["edu","dilemma",1,"Would you rather be fluent in five languages, or be an expert in one musical instrument?","Which languages or instrument?"],
["edu","roleplay",2,"Parent–teacher meeting. Asker: you're a teacher worried about a student. Answerer: you're the parent and you think the school is the problem.","Agree on one action for next month."],
["edu","explain",1,"Explain the strategy that has helped you most to learn English.","What strategy didn't work for you?"],
["edu","explain",3,"Describe the perfect school if you could design it from scratch.","What would you remove from today's schools?"],
["health","opinion",1,"What does a healthy lifestyle mean to you in practice?","What's the hardest part for you?"],
["health","opinion",2,"Are people today more stressed than their grandparents were?","What causes the most stress today?"],
["health","story",1,"Tell us about a habit you successfully changed, or tried to change.","What made it hard or easy?"],
["health","debate",2,"Agree or disagree: Companies are responsible for their employees' mental health.","Where does that responsibility end?"],
["health","debate",3,"Agree or disagree: Sugary drinks should be taxed like cigarettes.","Is that the government's job?"],
["health","dilemma",1,"Would you rather sleep 4 hours a night with endless energy, or 10 hours a night and feel great?","What would you do with the extra time?"],
["health","roleplay",1,"At the pharmacy. Asker: you're the pharmacist. Answerer: describe your symptoms and ask for advice.","Pharmacist, recommend seeing a doctor."],
["health","explain",2,"Explain how you get through a stressful week.","What do you do when that doesn't work?"],
["money","opinion",1,"Is it better to save money, or to spend it on experiences?","What's an experience that was worth every cent?"],
["money","opinion",3,"Does money buy happiness, or only comfort?","At what point does more money stop helping?"],
["money","story",1,"Tell us about the best or worst purchase you've ever made.","Would you buy it again?"],
["money","debate",2,"Agree or disagree: Credit cards shouldn't be available to people under 25.","What should young people learn about credit?"],
["money","dilemma",2,"Would you rather receive one million today, or ten thousand a month for the rest of your life?","What would you do in the first month?"],
["money","roleplay",2,"Negotiating a price. Asker: you're selling a used car. Answerer: you want it, but you think it's too expensive.","Seller, mention another interested buyer."],
["money","roleplay",3,"Pitching an idea. Asker: you're an investor with doubts. Answerer: pitch a small business idea in two minutes.","Investor, ask about competitors."],
["money","explain",2,"Explain how you would teach a teenager to manage their first salary.","What mistake did you make with your first salary?"],
["media","opinion",1,"What kind of music, series or books do you turn to when you need to relax?","Why do you think it works for you?"],
["media","opinion",2,"Are films and series today better or worse than they were 20 years ago?","Give one example that proves your point."],
["media","story",1,"Tell us about a book, film or song that came into your life at exactly the right moment.","Do you still go back to it?"],
["media","story",2,"Describe a live event (concert, game, service, show) you'll never forget.","Who were you with?"],
["media","debate",2,"Agree or disagree: Artists should keep their political opinions to themselves.","Does it change how you see their work?"],
["media","debate",3,"Agree or disagree: Music or art made by AI is real art.","Would you pay for it?"],
["media","dilemma",1,"Would you rather only listen to music from the past, or only music released from today on?","Which decade would you miss most?"],
["media","roleplay",2,"Talk show. Asker: you're a TV host. Answerer: you're a famous artist launching a new project.","Host, ask a slightly uncomfortable question."],
["media","explain",1,"Explain the plot of your favourite film without saying its name. The group has to guess it.","Why is it your favourite?"]
];
// A1 = 1, A2 = 2: [topic, type, level, question, follow-up, Portuguese]
const RAW_A = [
["work","opinion",1,"Do you like your job or your school? Why?","What do you like most there?","Você gosta do seu trabalho ou da sua escola? Por quê?"],
["tech","opinion",1,"What apps do you use every day?","Which app is your favourite?","Quais aplicativos você usa todos os dias?"],
["health","opinion",1,"What is your favourite food? Is it healthy?","Can you cook it?","Qual é a sua comida favorita? Ela é saudável?"],
["media","opinion",1,"What kind of music do you like?","Who is your favourite singer?","Que tipo de música você gosta?"],
["travel","opinion",2,"Do you prefer the beach or the mountains? Why?","What do you do there?","Você prefere praia ou montanha? Por quê?"],
["society","opinion",2,"What do you like about your city? What don't you like?","What can make it better?","Do que você gosta na sua cidade? Do que não gosta?"],
["money","opinion",2,"Is it easy to save money? Why or why not?","What do you save money for?","É fácil economizar dinheiro? Por quê?"],
["edu","opinion",2,"Why are you learning English?","What is difficult in English for you?","Por que você está aprendendo inglês?"],
["society","story",1,"What did you do last weekend?","Who were you with?","O que você fez no último fim de semana?"],
["travel","story",1,"Tell us about your last trip. Where did you go?","What did you eat there?","Conte sobre sua última viagem. Para onde você foi?"],
["edu","story",1,"Tell us about your first day at school or at work.","How did you feel?","Conte sobre seu primeiro dia na escola ou no trabalho."],
["work","story",1,"What did you do yesterday, from morning to night?","What was the best part of the day?","O que você fez ontem, de manhã até a noite?"],
["media","story",2,"Tell us about the last film or series you watched.","Did you like the ending?","Conte sobre o último filme ou série que você assistiu."],
["money","story",2,"Tell us about a gift you received and loved.","Who gave it to you?","Conte sobre um presente que você recebeu e amou."],
["health","story",2,"Tell us about a time you were sick. What happened?","Who helped you?","Conte sobre uma vez que você ficou doente. O que aconteceu?"],
["tech","story",2,"Tell us about your first phone or computer.","How old were you?","Conte sobre seu primeiro celular ou computador."],
["edu","debate",1,"Yes or no: English is easy.","What is easy? What is difficult?","Sim ou não: inglês é fácil."],
["tech","debate",1,"Yes or no: Children need a phone.","What is a good age for a first phone?","Sim ou não: crianças precisam de celular."],
["health","debate",1,"Yes or no: Coffee is good for you.","How many coffees do you drink a day?","Sim ou não: café faz bem."],
["travel","debate",1,"Yes or no: Travelling is the best way to spend money.","Where do you want to go next?","Sim ou não: viajar é a melhor forma de gastar dinheiro."],
["work","debate",2,"Yes or no: Working from home is better than working in an office.","Where do you work better?","Sim ou não: trabalhar de casa é melhor que trabalhar no escritório."],
["society","debate",2,"Yes or no: Big cities are better than small towns.","Where do you want to live in the future?","Sim ou não: cidades grandes são melhores que cidades pequenas."],
["media","debate",2,"Yes or no: Books are better than films.","What book or film do you recommend?","Sim ou não: livros são melhores que filmes."],
["money","debate",2,"Yes or no: Money makes people happy.","What makes you happy?","Sim ou não: dinheiro traz felicidade."],
["health","dilemma",1,"Pizza or hamburger? Coffee or tea? Choose and say why.","When do you eat it?","Pizza ou hambúrguer? Café ou chá? Escolha e diga por quê."],
["travel","dilemma",1,"Beach or city? Summer or winter? Choose and say why.","What do you do in summer?","Praia ou cidade? Verão ou inverno? Escolha e diga por quê."],
["media","dilemma",1,"Cinema or a film at home on the sofa?","What snacks do you like with a film?","Cinema ou filme em casa no sofá?"],
["tech","dilemma",1,"Phone or TV: you can only keep one for a week. Which one?","What do you do without it?","Celular ou TV: você só pode ficar com um por uma semana. Qual?"],
["work","dilemma",2,"Would you prefer to work four long days or five short days?","What do you do with a free day?","Você prefere trabalhar quatro dias longos ou cinco dias curtos?"],
["money","dilemma",2,"Would you prefer a big house far from the city or a small apartment in the centre?","Who do you live with now?","Você prefere uma casa grande longe da cidade ou um apartamento pequeno no centro?"],
["edu","dilemma",2,"Would you prefer to study English in London for one month or online for one year?","What do you want to see in London?","Você prefere estudar inglês em Londres por um mês ou online por um ano?"],
["society","dilemma",2,"Would you prefer to live next to a park or next to a shopping mall?","What do you do in your free time?","Você prefere morar perto de um parque ou de um shopping?"],
["travel","roleplay",1,"At the café. Asker: you are the waiter. Answerer: order something to eat and drink.","Waiter: ask “Anything else?”","No café. Quem pergunta: você é o garçom. Quem responde: peça algo para comer e beber."],
["money","roleplay",1,"At a clothes shop. Asker: you are the shop assistant. Answerer: you want a T-shirt in your size and favourite colour.","Assistant: say “Sorry, we don't have that size.”","Na loja de roupas. Quem pergunta: você é o vendedor. Quem responde: você quer uma camiseta no seu tamanho e cor favorita."],
["society","roleplay",1,"Meeting someone new. Asker: say hello and ask questions. Answerer: talk about your name, city, job and hobbies.","Asker: ask “What do you do in your free time?”","Conhecendo alguém. Quem pergunta: diga oi e faça perguntas. Quem responde: fale seu nome, cidade, trabalho e hobbies."],
["edu","roleplay",1,"First class. Asker: you are the teacher. Answerer: you are a new student. Answer the teacher's questions.","Teacher: ask “Why do you want to learn English?”","Primeira aula. Quem pergunta: você é o professor. Quem responde: você é um aluno novo."],
["travel","roleplay",2,"Asking for directions. Asker: you are a tourist and you are lost. Answerer: you live in the city. Give directions.","Tourist: ask “Is it far?”","Pedindo informação. Quem pergunta: você é um turista perdido. Quem responde: você mora na cidade e explica o caminho."],
["health","roleplay",2,"At the doctor. Asker: you are the doctor. Answerer: you feel sick. Explain your problem.","Doctor: ask “Since when?”","No médico. Quem pergunta: você é o médico. Quem responde: você está doente e explica o problema."],
["work","roleplay",2,"On the phone. Asker: call a restaurant and book a table. Answerer: you work at the restaurant.","Restaurant: say “Sorry, we're full at 8. Is 9 OK?”","Ao telefone. Quem pergunta: ligue e reserve uma mesa. Quem responde: você trabalha no restaurante."],
["tech","roleplay",2,"At the hotel. Asker: you are the receptionist. Answerer: check in and ask about breakfast and the Wi-Fi.","Receptionist: ask “How many nights?”","No hotel. Quem pergunta: você é o recepcionista. Quem responde: faça o check-in e pergunte sobre café da manhã e Wi-Fi."],
["society","explain",1,"Describe your family. How many people are there?","Who is the funniest person in your family?","Descreva sua família. Quantas pessoas são?"],
["work","explain",1,"Describe your house or apartment.","What is your favourite room?","Descreva sua casa ou apartamento."],
["health","explain",1,"Describe your morning routine.","What time do you wake up?","Descreva sua rotina de manhã."],
["media","explain",1,"Describe a famous person you like. The group guesses who it is.","Why do you like this person?","Descreva uma pessoa famosa que você gosta. O grupo adivinha quem é."],
["travel","explain",2,"Describe your favourite place in your city.","When do you go there?","Descreva seu lugar favorito na sua cidade."],
["tech","explain",2,"Explain how to make a video call, step by step.","What app do you use?","Explique como fazer uma chamada de vídeo, passo a passo."],
["money","explain",2,"Describe something you want to buy. Why do you want it?","How much is it?","Descreva algo que você quer comprar. Por que você quer?"],
["edu","explain",2,"Explain how you study English at home.","How many hours a week do you study?","Explique como você estuda inglês em casa."]
];
const BANK = RAW.map(r=>({t:r[0],k:r[1],l:r[2]+2,q:r[3],f:r[4]})).concat(RAW_A.map(r=>({t:r[0],k:r[1],l:r[2],q:r[3],f:r[4],pt:r[5]}))).map((q,i)=>Object.assign(q,{id:i}));

/* winding track: 4 rows of 7 stops, U-turns at the ends */
const BOARD = (()=>{const b=["start"];let j=0;for(let i=1;i<27;i++){b.push(i%7===0?"hot":WHEEL[j++%6])}b.push("finish");return b})();
const NODES = BOARD.map((k,i)=>{const r=Math.floor(i/7),c=i%7,x=r%2?900-c*800/6:100+c*800/6;return {x,y:90+r*160}});
const TRACK = "M100 90H900A80 80 0 0 1 900 250H100A80 80 0 0 0 100 410H900A80 80 0 0 1 900 570H100";

const DEFAULT_NAMES = ["Ana","Bruno","Carla","Diego","Elisa","Felipe","Gabi","Hugo","Iara","João","Karen","Lucas","Marina","Nico","Olívia","Paulo"];
const MARKS = [
  {k:"dev",who:"a",label:"Developed answer",sub:"reasons + example"},
  {k:"lang",who:"a",label:"Target language",sub:"used a card phrase"},
  {k:"acc",who:"a",label:"Clear & accurate",sub:"few blocking errors"},
  {k:"fol",who:"q",label:"Strong follow-up",sub:"asker"}
];

/* ---------- mini-game content (A = A1–A2, B = B1–C1) ---------- */
const BB = {A:[
["teacher","school","student","class"],["pizza","Italy","cheese","eat"],["doctor","hospital","sick","medicine"],["dog","animal","pet","cat"],
["beach","sea","sand","summer"],["phone","call","mobile","app"],["birthday","party","cake","age"],["coffee","drink","morning","hot"],
["bus","car","travel","street"],["kitchen","cook","house","food"],["football","ball","sport","goal"],["money","pay","buy","bank"],
["bed","sleep","night","bedroom"],["supermarket","buy","food","shop"],["shoes","feet","wear","walk"],["Christmas","December","gift","tree"],
["guitar","music","play","instrument"],["airport","plane","fly","travel"],["breakfast","morning","eat","food"],["mirror","see","face","glass"],
["clock","time","hour","watch"],["book","read","page","library"],["church","God","Sunday","pray"],["sun","hot","sky","day"],
["family","mother","father","house"],["chocolate","sweet","brown","eat"],["computer","internet","work","screen"],["key","door","open","lock"],
["umbrella","rain","wet","weather"],["ice cream","cold","sweet","summer"]
],B:[
["deadline","date","finish","project","late"],["interview","job","questions","company","hire"],["salary","money","job","pay","month"],
["jet lag","travel","tired","time","plane"],["password","computer","secret","login","account"],["procrastinate","later","delay","tomorrow","work"],
["influencer","Instagram","followers","social media","famous"],["mortgage","house","bank","loan","pay"],["podcast","listen","episode","audio","Spotify"],
["comfort zone","safe","comfortable","new","fear"],["burnout","tired","work","stress","exhausted"],["small talk","conversation","weather","chat","polite"],
["teamwork","group","together","people","work"],["budget","money","plan","spend","save"],["traffic jam","cars","road","stuck","city"],
["volunteer","help","free","money","community"],["recipe","cook","ingredients","food","kitchen"],["spoiler","film","series","ending","tell"],
["gossip","talk","people","secret","news"],["refund","money","back","shop","return"],["brainstorm","ideas","think","meeting","group"],
["wedding","marry","bride","church","ring"],["homesick","miss","home","family","sad"],["subscription","pay","month","Netflix","service"],
["scam","fake","money","steal","internet"],["jealous","feel","want","partner","envy"],["networking","contacts","people","job","LinkedIn"],
["sermon","church","pastor","speak","Bible"],["self-checkout","supermarket","pay","machine","cashier"],["hangover","alcohol","drink","party","headache"]
]};
const JAM = {A:["My favourite food","My family","My city","My weekend","My best friend","My job or my school","My favourite place","My morning routine",
"My phone","Music I like","My last holiday","My house","Animals","Sports","Shopping","The weather today","My dream trip","A person I admire",
"My favourite film","Christmas","Coffee","My bedroom","Breakfast","My hobbies"],
B:["The best advice I ever received","Why people are always busy","Social media","The perfect weekend","Something I changed my mind about",
"Working from home","A skill everyone should learn","The future of cities","Money and happiness","My biggest challenge this year","Fake news",
"Why we travel","Music that changed my life","The best teacher I had","Artificial intelligence","Leadership","Habits","Being on time","Gratitude",
"Learning from failure","Fashion","Sleep","The internet in 2040","Faith and everyday life"]};
const HP = {A:["Food","Animals","Jobs","Colours","Things in a kitchen","Clothes","Countries","Sports","Things in a classroom","Body parts","Drinks",
"Transport","Family members","Verbs (actions)","Adjectives for people","Things in a bedroom","Weather words","Fruits and vegetables","Places in a city","Numbers above 20"],
B:["Irregular verbs in the past","Phrasal verbs with GET","Phrasal verbs with UP","Adjectives ending in -ful","Words about money","Feelings and emotions",
"Things you do at work","Words with 3+ syllables","Things that are sticky","Reasons to be late","Things people collect","Personality adjectives",
"Words about technology","Collocations with MAKE","Collocations with DO","Things you find in an airport","Words about health","Verbs ending in -ize",
"Things that make noise","Excuses for not doing homework"]};
const FIX = {A:[
["She don't like coffee.","She doesn't like coffee.","He / she / it → doesn't"],["I am agree with you.","I agree with you.","“Agree” is a verb. No “am”."],
["I have 25 years.","I am 25 years old.","Age uses “be”, not “have”."],["He go to work by bus.","He goes to work by bus.","He / she / it + -s"],
["I didn't went to the party.","I didn't go to the party.","didn't + base verb"],["Where you live?","Where do you live?","Questions need do / does."],
["She is more tall than me.","She is taller than me.","Short adjectives: -er"],["I like very much pizza.","I like pizza very much.","“Very much” goes at the end."],
["There is many people here.","There are many people here.","Plural → there are"],["I'm going to the home.","I'm going home.","No “to the” before home."],
["Yesterday I go to the beach.","Yesterday I went to the beach.","Past: go → went"],["She can sings very well.","She can sing very well.","can + base verb"],
["My mother she is a teacher.","My mother is a teacher.","Don't repeat the subject."],["I'm live in São Paulo.","I live in São Paulo.","No “am” in the present simple."],
["He has a big house blue.","He has a big blue house.","The adjective goes before the noun."],["Do you can help me?","Can you help me?","No “do” with can."],
["I went to there last year.","I went there last year.","No “to” before there."],["The people is very nice.","The people are very nice.","“People” is plural."],
["I need to buy a new clothes.","I need to buy new clothes.","“Clothes” is plural. No “a”."],["I have a doubt about the homework.","I have a question about the homework.","Use “question” for “dúvida” here."]
],B:[
["I'm working here since 2019.","I've been working here since 2019.","since → present perfect"],["If I would have time, I would travel.","If I had time, I would travel.","Second conditional: if + past"],
["She suggested me to apply.","She suggested that I apply.","suggest + that / -ing"],["I look forward to see you.","I look forward to seeing you.","look forward to + -ing"],
["He explained me the problem.","He explained the problem to me.","explain something to someone"],["I'm used to wake up early.","I'm used to waking up early.","be used to + -ing"],
["Despite of the rain, we went out.","Despite the rain, we went out.","despite (no “of”)"],["The informations were useful.","The information was useful.","“Information” is uncountable."],
["It depends of the price.","It depends on the price.","depend on"],["She is married with a doctor.","She is married to a doctor.","married to"],
["I've seen him yesterday.","I saw him yesterday.","Finished time → past simple"],["We discussed about the budget.","We discussed the budget.","discuss (no “about”)"],
["He made me to wait an hour.","He made me wait an hour.","make + object + base verb"],["The meeting was postponed for next week.","The meeting was postponed until next week.","postpone until"],
["I wish I can speak French.","I wish I could speak French.","wish + past"],["Everybody have their own opinion.","Everybody has their own opinion.","everybody → singular verb"],
["She has much experience in sales.","She has a lot of experience in sales.","“Much” sounds odd in positive sentences."],["Let's make a pause.","Let's take a break.","take a break"],
["I didn't knew the answer.","I didn't know the answer.","didn't + base verb"],["He is a person very intelligent.","He is a very intelligent person.","Adjective before the noun."]
]};
const TT = {A:[["Coffee","Tea"],["Beach","Mountains"],["Summer","Winter"],["Dogs","Cats"],["Pizza","Sushi"],["Morning","Night"],["Books","Films"],
["City","Countryside"],["Football","Volleyball"],["Bus","Car"],["Sweet","Salty"],["Netflix","Cinema"],["Call","Text message"],["Online shopping","Shopping in a store"],
["Rice and beans","Pasta"],["Sunrise","Sunset"]],
B:[["Work from home","Work in the office"],["Save money","Spend on experiences"],["Live abroad","Live near family"],["Big company","Small startup"],
["Be famous","Be rich"],["Read the book","Watch the film"],["Plan everything","Be spontaneous"],["Know the future","Change the past"],
["A boss you like, low salary","A boss you hate, high salary"],["Lose your phone","Lose your wallet"],["Always 10 minutes late","Always 30 minutes early"],
["Learn a language","Learn an instrument"],["Live without music","Live without films"],["Best player on a bad team","Worst player on a great team"],
["Free university for all","Free healthcare for all"],["Speak every language","Talk to animals"]]};
const OPEN = {A:["Yesterday, Tom woke up and his cat was talking.","It was a normal Monday, but the bus didn't come.","Ana found a big box in front of her door.",
"The teacher opened the door and the classroom was empty.","On Sunday, the family went to the beach.","Paul bought a new phone, but it was very strange."],
B:["The email arrived at 3 a.m. with only one word: “Run.”","Nobody at the office knew why the CEO had resigned.","The flight was cancelled, and the only option was a 12-hour train.",
"When Maria opened her grandmother's letter, a key fell out.","It was supposed to be a quiet wedding.","The power went out in the middle of the job interview."]};
const SW = {A:["umbrella","pizza","dog","phone","money","rain","teacher","bus","birthday","key","friend","mountain","chocolate","guitar","doctor","party","ticket","map","window","football"],
B:["secret","mistake","neighbour","suitcase","deadline","stranger","promise","password","storm","contract","rumour","miracle","shortcut","apology","invitation","coincidence","hero","escape","lie","surprise"]};
const CONN = {A:["and then","but","because","so","after that","first"],B:["Suddenly,","However,","Because of that,","Meanwhile,","Unfortunately,","Luckily,","Eventually,","Despite this,"]};
const MQ = {A:[["a banana","Food"],["a cat","Animal"],["a teacher","Job"],["the sun","Nature"],["a bicycle","Transport"],["a fridge","Thing at home"],
["Neymar","Famous person"],["a doctor","Job"],["an elephant","Animal"],["a pencil","Thing at school"],["ice cream","Food"],["a guitar","Thing"],
["Brazil","Country"],["a smartphone","Thing"],["a bed","Thing at home"],["the moon","Nature"]],
B:[["Albert Einstein","Famous person"],["a passport","Object"],["a pilot","Job"],["Mount Everest","Place"],["Taylor Swift","Famous person"],["a vaccine","Thing"],
["the Eiffel Tower","Place"],["a lawyer","Job"],["a submarine","Transport"],["Moses","Famous person"],["WhatsApp","Technology"],["a wedding ring","Object"],
["Christmas","Event"],["the Amazon rainforest","Place"],["an electric car","Transport"],["Pelé","Famous person"]]};
const MQ_HELP = {A:["Is it…?","Is it a…?","Can you eat it?","Does it have…?","Is it big?"],B:["Is it something you can…?","Would you find it in…?","Has it ever been…?","Is it used for…?","Is he / she alive?"]};
// [question, options (first is correct)]
const QZ = {A:[
["What is the opposite of “cheap”?",["expensive","small","easy","old"]],["Choose: “She ___ a teacher.”",["is","are","am","be"]],
["What do you say when you meet someone?",["Nice to meet you","See you later","Good night","You're welcome"]],["Past of “eat”?",["ate","eated","eaten","eat"]],
["Where do you buy bread?",["bakery","library","pharmacy","bank"]],["“I'm hungry” means you want…",["food","sleep","water","money"]],
["Which one is a job?",["nurse","kitchen","Monday","happy"]],["“How much is it?” asks about the…",["price","time","age","place"]],
["Plural of “child”?",["children","childs","childes","child"]],["“Can I have the bill, please?” Where are you?",["restaurant","school","gym","church"]],
["Opposite of “early”?",["late","fast","before","soon"]],["Which day comes after Friday?",["Saturday","Thursday","Sunday","Monday"]],
["“What do you do?” asks about your…",["job","hobby","name","house"]],["Choose: “There ___ two cats.”",["are","is","be","am"]],
["Past of “go”?",["went","goed","gone","going"]],["“Turn left” is about…",["directions","food","weather","music"]],
["Which is a fruit?",["mango","carrot","rice","bread"]],["“I usually wake up at 7” talks about…",["a routine","the future","the past","a plan"]],
["Opposite of “tired”?",["rested","bored","sad","busy"]],["“Excuse me” is used to…",["get attention politely","say goodbye","say thank you","order food"]]
],B:[
["“Break the ice” means…",["start a conversation in a relaxed way","make someone angry","break something by accident","end a relationship"]],
["“Call it a day” means…",["stop working for now","make a phone call","plan a party","start early"]],
["Choose: “Please ___ the form before Friday.”",["fill in","fill up","fill on","fill at"]],["“Once in a blue moon” means…",["very rarely","every month","at night","when you're sad"]],
["“Look forward to” is followed by…",["the -ing form","the infinitive","the past simple","nothing"]],["“I ran out of coffee” means…",["there's no more coffee","I ran with coffee","I spilled coffee","I hate coffee"]],
["Which is correct?",["I've lived here for ten years.","I live here since ten years.","I'm living here for ten years ago.","I lived here since ten years."]],
["“Hit the books” means…",["study hard","throw books","buy books","go to the library"]],["“Be on the same page” means…",["understand things the same way","read the same book","work on paper","be confused"]],
["Synonym of “postpone”?",["put off","put on","put up","put in"]],["“A piece of cake” means…",["very easy","a dessert","a small part","very expensive"]],
["Choose: “If I ___ you, I'd accept the offer.”",["were","am","will be","would be"]],["“Get along with” someone means…",["have a good relationship","travel with them","argue with them","leave them"]],
["“Cut corners” means…",["do something badly to save time or money","take a shortcut while driving","cut paper","reduce prices"]],
["Which word is uncountable?",["advice","suggestion","idea","tip"]],["“Under the weather” means…",["a bit sick","very happy","outside in the rain","stressed at work"]],
["“Bring up” a topic means…",["mention it","finish it","avoid it","forget it"]],["“Make ends meet” means…",["have just enough money to live","finish a project","meet new people","tie something"]],
["Choose: “She's been working here ___ 2020.”",["since","for","during","from"]],["“Speak your mind” means…",["say what you really think","talk to yourself","speak quietly","meditate"]]
]};
const WO = {A:["I usually drink coffee in the morning.","Where do you live?","She doesn't like rainy days.","We went to the beach last Sunday.","Can you help me, please?",
"My brother is taller than me.","What time does the class start?","I am going to visit my grandmother.","There are three people in my family.","He plays football every weekend.",
"Do you want something to drink?","I have never been to London.","They are watching a film now.","How much is this T-shirt?","I didn't sleep well last night."],
B:["I have been learning English for three years.","If I had more time, I would travel more.","She asked me where I had bought my jacket.","I'm looking forward to meeting you.",
"The report should have been sent yesterday.","Could you tell me where the station is?","He has just finished his presentation.","I wish I had studied harder at school.",
"By the time we arrived, the film had started.","Not only is she smart, but she is also kind.","It's the first time I've eaten Japanese food.",
"You'd better leave now if you want to catch the bus.","The more you practise, the easier it gets.","I'd rather stay at home tonight.","She is said to be the best doctor in town."]};
const DM = {A:["Cats are better than dogs.","Summer is better than winter.","Living in a city is better than living in the countryside.","Homework is a good idea.",
"Breakfast is the most important meal of the day.","Everybody should learn to cook.","Phones should not be allowed at the dinner table.","Weekends should be three days long."],
B:["Social media does more harm than good.","Remote work is the future.","University should be free for everyone.","AI will make the world a better place.",
"Tourism should be limited in popular cities.","Voting should be optional.","Children should learn to code at school.","Money is the best motivator at work.",
"Celebrities have a responsibility to be role models.","Fast fashion should be banned.","Exams are not a good way to measure learning.","A four-day work week should be the law."]};

/* ---------- state ---------- */
const KEY="openfloor.v3";
let S = load() || fresh(legacy());
function fresh(prev){
  const p=prev||{};
  return {screen:"hub",names:p.names||DEFAULT_NAMES.slice(0,4),level:p.level||"B2",mute:!!p.mute,inter:p.inter||"pairs",timer:p.timer??90,
    topics:p.topics||Object.keys(TOPICS),theme:p.theme||"",showPT:!!p.showPT,filter:"All",mode:"cards",
    players:[],round:0,turn:null,used:[],pairs:{},deck:[],notes:[],last:{a:-1,q:-1},board:{pos:[],cur:0,winner:-1},history:[],wheelRot:0,
    game:null,gs:null,bank:{}};
}
function legacy(){try{return JSON.parse(localStorage.getItem("openfloor.v2"))}catch(e){return null}}
function load(){try{const v=JSON.parse(localStorage.getItem(KEY));if(!v||!v.names)return null;
  if(v.gs&&v.gs.state==="lit")v.gs.state="ready";if(v.screen==="game"&&!v.gs)v.screen="hub";v.sheet=0;return v}catch(e){return null}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function ensurePlayers(){
  S.names.forEach((n,i)=>{const nm=n.trim()||("Player "+(i+1));if(!S.players[i])S.players[i]={name:nm,pts:0,answered:0,asked:0,talk:0};else S.players[i].name=nm});
  S.players.length=S.names.length;
}

const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
const rand=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ini=n=>(n.trim()[0]||"?").toUpperCase();
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
const pc=i=>PCOL[i%PCOL.length];
const av=(i,cls="")=>`<span class="av ${cls}" style="--pc:${pc(i)}">${esc(ini(S.players[i]?S.players[i].name:S.names[i]||"?"))}</span>`;
const icon=(k,w=22)=>`<svg width="${w}" height="${w}" aria-hidden="true"><use href="#i-${k}"/></svg>`;
const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const band=()=>S.level[0];
const daFaixa=o=>o[band()]||o.B;
const nextP=i=>S.soloOn?0:(i+1)%S.players.length;
function toast(m){const t=$("#toast");t.innerHTML=m;t.hidden=false;t.style.animation="none";void t.offsetWidth;t.style.animation="";clearTimeout(toast.h);toast.h=setTimeout(()=>t.hidden=true,2200)}
// draws an item for the current level band without repeating until the list runs out
function draw(key,src){const arr=daFaixa(src),k=key+band();let used=(S.bank[k]||[]).filter(i=>i<arr.length);
  let free=arr.map((_,i)=>i).filter(i=>!used.includes(i));if(!free.length){used=[];free=arr.map((_,i)=>i)}
  const i=rand(free);used.push(i);S.bank[k]=used;return arr[i]}
function award(list){const parts=[];list.forEach(([i,n])=>{if(i<0||!n||!S.players[i])return;S.players[i].pts+=n;parts.push(`${esc(S.players[i].name)} +${n} <span class="coin"></span>`)});if(parts.length){toast(parts.join(" · "));fx.coins(list)}}
function picker(act,label,{exclude=[],done=[]}={}){
  return `<div class="picker"><span class="eyebrow">${label}</span><div class="pick-row">${S.players.map((p,i)=>exclude.includes(i)?"":
    `<button type="button" class="pk${done.includes(i)?" done":""}" data-g="${act}" data-i="${i}" ${done.includes(i)?"disabled":""}>${av(i)}<span>${esc(p.name)}</span></button>`).join("")}</div></div>`;
}
const spot=(i,role,sub)=>`<section class="panel spot">${av(i,"lg")}<div class="who"><span class="role">${role}</span><span class="nm">${esc(S.players[i].name)}</span>${sub?`<span class="hint">${sub}</span>`:""}</div></section>`;
const RC=2*Math.PI*44;
function ringHTML(){return `<section class="panel timer"><div class="ring" id="ring"><svg viewBox="0 0 104 104"><defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="#a8c6ff"/><stop offset="1" stop-color="#6aa2ff"/></linearGradient></defs><circle cx="52" cy="52" r="44" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="10"/><circle id="ringArc" cx="52" cy="52" r="44" fill="none" stroke="url(#rg)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${RC.toFixed(2)}"/></svg><span class="num" id="clock">0:00</span></div>
  <div class="tbtns"><button class="btn gold" id="tgo" data-act="timer">Start</button><button class="btn" data-act="treset">Reset</button></div></section>`}

/* ---------- conversation game logic (Spin the Wheel / The Track) ---------- */
function drawCard(type){
  if(TH[S.theme]){const tt="th-"+S.theme,mine=q=>q.k===type&&q.t===tt,pool=BANK.filter(q=>mine(q)&&!S.used.includes(q.id));
    if(pool.length){const c=rand(pool);S.used.push(c.id);return c.id}
    if(BANK.some(mine)){S.used=S.used.filter(id=>!mine(BANK[id]));return drawCard(type)}}
  const L=LEVELS[S.level], unused=q=>!S.used.includes(q.id), inBand=q=>q.k===type&&L.band.includes(q.l);
  const tiers=[q=>inBand(q)&&S.topics.includes(q.t)&&L.l.includes(q.l), q=>inBand(q)&&L.l.includes(q.l), q=>inBand(q)&&S.topics.includes(q.t), inBand];
  for(const f of tiers){const pool=BANK.filter(q=>f(q)&&unused(q)); if(pool.length){const c=rand(pool);S.used.push(c.id);return c.id}}
  S.used=S.used.filter(id=>!inBand(BANK[id])); return drawCard(type);
}
function nextDeckType(){
  const types=S.inter==="hot"?WHEEL.filter(t=>t!=="roleplay"):WHEEL;
  if(!S.deck.length||S.deck.some(t=>!types.includes(t))) S.deck=shuffle(types);
  return S.deck.pop();
}
const idx=()=>S.players.map((p,i)=>i);
function pickAnswerer(){
  if(S.soloOn)return 0;
  const ps=S.players, m=Math.min(...ps.map(p=>p.answered));
  let c=idx().filter(i=>ps[i].answered===m&&i!==S.last.a); if(!c.length) c=idx().filter(i=>ps[i].answered===m);
  return rand(c);
}
function pickAsker(ans){
  if(S.soloOn)return ans===0?1:0;
  const ps=S.players, c=idx().filter(i=>i!==ans);
  const sc=i=>ps[i].asked*10+(S.pairs[i+">"+ans]||0)*3+(i===S.last.q?1:0);
  const m=Math.min(...c.map(sc)); return rand(c.filter(i=>sc(i)===m));
}
function reveal(square){
  const t=S.turn, hotSq=square==="hot";
  t.hot=hotSq||S.inter==="hot";
  t.type=hotSq?rand(["opinion","dilemma","story"]):square;
  if(t.hot&&t.type==="roleplay") t.type="dilemma";
  t.asker=t.hot?-1:(t.asker>=0?t.asker:pickAsker(t.answerer));
  t.card=drawCard(t.type); t.phase="talk";
  resetTimer();
}
function newCardsTurn(){
  const a=pickAnswerer();
  S.turn={phase:"spin",answerer:a,asker:S.inter==="hot"?-1:pickAsker(a),marks:{}};
  resetTimer();
}
function boardTurnStart(){ S.turn={phase:"roll",answerer:S.board.cur,asker:-1,marks:{}}; resetTimer(); }
function startSession(){
  ensurePlayers();
  S.round=0;S.used=[];S.pairs={};S.deck=[];S.history=[];S.last={a:-1,q:-1};
  S.board={pos:S.players.map(()=>0),cur:0,winner:-1};
  S.gs.phase="play";
  if(S.mode==="board") boardTurnStart(); else newCardsTurn();
  save(); render();
}
function skipCard(){ const t=S.turn; t.card=drawCard(t.type); t.marks={}; resetTimer(); save(); render(); }
function commitTurn(){
  const t=S.turn; if(!t||t.phase!=="talk") return;
  const a=S.players[t.answerer];
  a.answered++; a.talk+=T.elapsed;
  let ap=0; MARKS.forEach(m=>{if(m.who==="a"&&t.marks[m.k]) ap++});
  a.pts+=ap;
  let qp=0;
  if(t.asker>=0){const q=S.players[t.asker]; q.asked++; if(t.marks.fol){q.pts++;qp=1} S.pairs[t.asker+">"+t.answerer]=(S.pairs[t.asker+">"+t.answerer]||0)+1}
  else idx().forEach(i=>{if(i!==t.answerer) S.players[i].asked++});
  S.history.push({r:S.round+1,a:t.answerer,q:t.asker,card:t.card,type:t.hot?"hot":t.type,ap,qp,secs:Math.round(T.elapsed)});
  S.round++; S.last={a:t.answerer,q:t.asker};
  stopTimer();
  const msg=[ap?`${esc(a.name)} +${ap} <span class="coin"></span>`:"",qp?`${esc(S.players[t.asker].name)} +1 <span class="coin"></span>`:""].filter(Boolean).join(" · ");
  if(msg){toast(msg);fx.coins([[t.answerer,ap],[t.asker,qp]])}
  if(S.mode==="board"){
    if(S.board.justWon){S.board.justWon=false; S.screen="summary"; save(); render(); return}
    S.board.cur=(S.board.cur+1)%S.players.length; boardTurnStart();
  } else newCardsTurn();
  save(); render();
}
function spin(){
  const t=S.turn; if(!t||t.phase!=="spin"||spin.busy) return;
  spin.busy=true;
  const type=nextDeckType(), i=WHEEL.indexOf(type), c=i*60+30;
  const cur=S.wheelRot||0, extra=((-c-cur)%360+360)%360;
  S.wheelRot=cur+360*5+extra;
  const g=$("#wheelRot"), hub=$("#spinBtn");
  if(hub){hub.disabled=true;hub.textContent="…"}
  if(g) g.style.transform=`rotate(${S.wheelRot}deg)`;
  setTimeout(()=>{spin.busy=false;if(S.turn!==t)return;reveal(type);save();render()},reduced()?150:3900);
}
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
function paintDie(n){const d=$("#die");if(!d)return;[...d.children].forEach((p,k)=>p.classList.toggle("on",(PIPS[n]||[]).includes(k)))}
function roll(){
  if(!S.turn||S.turn.phase!=="roll"||roll.busy) return;
  roll.busy=true; const btn=$("#rollBtn"); if(btn) btn.disabled=true;
  const die=$("#die"), final=1+Math.floor(Math.random()*6);
  let n=0; die.classList.add("rolling");
  const tick=setInterval(()=>{paintDie(1+Math.floor(Math.random()*6)); if(++n>=(reduced()?1:9)){clearInterval(tick);die.classList.remove("rolling");paintDie(final);hop(final)}},80);
}
function hop(d){
  const i=S.board.cur, from=S.board.pos[i], to=Math.min(27,from+d);
  S.board.lastRoll=d;
  const pawn=$("#pawn"+i); let s=from;
  const step=()=>{
    if(s>=to){S.board.pos[i]=to;roll.busy=false;land(to);return}
    s++; if(pawn){const n=NODES[s];pawn.style.transform=`translate(${n.x}px,${n.y-6}px)`}
    setTimeout(step,reduced()?0:260);
  };
  setTimeout(step,reduced()?0:200);
}
function land(p){
  const i=S.board.cur, sq=BOARD[p];
  if(sq==="finish"){ if(S.board.winner<0){S.board.winner=i;S.players[i].pts+=3;S.board.justWon=true} reveal("opinion") }
  else reveal(sq==="start"?"opinion":sq);
  S.turn.square=p;
  save(); render();
  const card=$(".qcard"); if(card) card.scrollIntoView({behavior:reduced()?"auto":"smooth",block:"center"});
  if(S.board.justWon) toast(`${esc(S.players[i].name)} reached the finish! +3 <span class="coin"></span>`);
}

/* ---------- timer ---------- */
const T={left:0,elapsed:0,running:false,h:null,beeped:false,limit:0,onEnd:null};
function resetTimer(lim=S.timer,onEnd=null){stopTimer();T.limit=lim;T.onEnd=onEnd;T.elapsed=0;T.left=lim;T.beeped=false;paintClock()}
function stopTimer(){T.running=false;clearInterval(T.h);T.h=null}
function toggleTimer(){
  if(T.running){stopTimer()} else {if(T.limit&&T.onEnd&&T.left<=0)return;T.running=true;let last=performance.now();
    T.h=setInterval(()=>{const now=performance.now(),dt=(now-last)/1000;last=now;T.elapsed+=dt;
      if(T.limit){T.left-=dt;if(T.left<=0&&!T.beeped){T.beeped=true;beep();if(T.onEnd){T.left=0;stopTimer();paintClock();T.onEnd();return}}}
      paintClock()},200)}
  paintClock();
}
function paintClock(){
  const num=$("#clock"), ring=$("#ring"), arc=$("#ringArc"), b=$("#tgo"); if(!num) return;
  let frac=1, cls="ring";
  if(T.limit){num.textContent=(T.left<0?"+":"")+fmt(Math.abs(T.left));frac=Math.max(0,T.left/T.limit);cls+=T.left<0?" over":T.left<=15?" low":""}
  else {num.textContent=fmt(T.elapsed);frac=(T.elapsed%60)/60||1}
  ring.className=cls;
  arc.style.strokeDashoffset=RC*(1-frac);
  arc.style.stroke=T.limit&&T.left<=15?(T.left<0?"var(--t-debate)":"var(--gold)"):"url(#rg)";
  if(b) b.textContent=T.running?"Pause":(T.elapsed>0?"Resume":"Start");
}
let AC=null;
function tone(f,dur,vol=.2,type="sine",at=0){if(S.mute)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const g=AC.createGain(),os=AC.createOscillator();os.type=type;os.frequency.value=f;os.connect(g);g.connect(AC.destination);const t=AC.currentTime+at;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);os.start(t);os.stop(t+dur+.02)}catch(e){}}
function toca(k){if(!S.mute&&window.EBG_SOM){EBG_SOM.mudo(false);EBG_SOM.toca(k)}}
function beep(){toca("tempo")}

/* hot potato fuse */
const PB={h:null};
function lightFuse(){
  const s=S.gs, fuse=(band()==="A"?30:20)+Math.random()*35, t0=performance.now(); let lastTick=0;
  clearInterval(PB.h);
  PB.h=setInterval(()=>{const el=(performance.now()-t0)/1000;
    if(el-lastTick>=.5){lastTick=el;tone(1300,.04,.12,"square")}
    if(el>=fuse){clearInterval(PB.h);PB.h=null;s.state="boom";s.loser=s.holder;
      S.players.forEach((p,i)=>{if(i!==s.holder)p.pts++});
      tone(90,.6,.4,"sawtooth");fx.lose("Boom!",null,900);tone(60,.8,.3,"square",.05);
      toast(`Everyone except ${esc(S.players[s.holder].name)} +1 <span class="coin"></span>`);save();render()}
  },100);
}
function stopAll(){stopTimer();clearInterval(PB.h);PB.h=null;spin.busy=false;roll.busy=false;if(S.gs&&S.gs.state==="lit")S.gs.state="ready"}

/* ---------- the games ---------- */
const DEB_STEPS=()=>{const A=band()==="A",o=A?45:60,q=A?60:90,r=A?30:45;
  return [{w:"for",l:"Opening · For",t:o},{w:"ag",l:"Opening · Against",t:o},{w:"all",l:"Questions from the class",t:q},{w:"for",l:"Rebuttal · For",t:r},{w:"ag",l:"Rebuttal · Against",t:r},{w:"vote",l:"Vote"}]};

/* ---------- STOP!, Hangman, Detective Cases, Grammar Lab ---------- */
const APP_URL=location.origin+location.pathname;
const STOP_LETTERS={a:"ABCDEFGHLMNPRSTW",b:"ABCDEFGHIJLMNOPRSTW",c:"ABCDEFGHILMNOPRSTUVW"};
const STOP_CATS={a:["Name","Animal","Food","Colour","Country","Job","Thing at home","Verb","Fruit or vegetable","Clothes","Sport","Body part","Adjective","Drink","Place in a city","Transport"],
b:["Job","Country or city","Food","Personality adjective","Verb (past tense)","Something in an office","Famous person","Brand","Hobby","Feeling","Something expensive","Reason to be late","Phrasal verb","Something you take on a trip","Film or TV series","Word about money","Sport","Animal"]};
// [word, category, clue 1, clue 2, clue 3]
const HM={A:[
["ELEPHANT","Animal","It is very big and grey.","It has a long nose.","It lives in Africa and Asia."],
["BREAKFAST","Food","You eat it every day.","You eat it in the morning.","Coffee, bread, eggs…"],
["TEACHER","Job","This person works at a school.","They help you learn.","You have one in this class!"],
["BIRTHDAY","Celebration","It happens once a year.","There is a cake.","People sing a song for you."],
["UMBRELLA","Object","You use it outside.","It is useful when it rains.","You open it over your head."],
["KITCHEN","Place at home","It is a room.","You cook there.","There is a fridge and a stove."],
["SUMMER","Season","It is a season.","It is hot.","People go to the beach."],
["BICYCLE","Transport","It has two wheels.","You don't need petrol.","You use your legs."],
["CHOCOLATE","Food","It is sweet.","It is usually brown.","People eat a lot of it at Easter."],
["HOSPITAL","Place","It is a big building.","Doctors and nurses work there.","You go there when you are very sick."],
["SUPERMARKET","Place","You go there to buy things.","It sells food and drinks.","There are trolleys and baskets."],
["GUITAR","Music","It is an instrument.","It has six strings.","Rock and samba musicians play it."],
["FOOTBALL","Sport","It is a sport.","Two teams of eleven players.","Brazil won five World Cups."],
["MONDAY","Time","It is a day of the week.","Many people don't like it.","It comes after Sunday."],
["GRANDMOTHER","Family","She is family.","She is older than your parents.","She is your mother's mother."],
["AIRPORT","Place","It is a place for travel.","There are many planes.","You need your passport there."],
["WINDOW","Thing at home","It is made of glass.","You can open it.","You look outside through it."],
["DENTIST","Job","This person is a doctor.","They work with your mouth.","They check your teeth."],
["CHICKEN","Animal","It is a farm animal.","It has feathers.","It gives us eggs."],
["HOSPITAL","Place","Doctors and nurses work there.","You go there when you are very sick.","Ambulances arrive there."],
["PENCIL","Object","You use it at school.","You write with it.","You can erase it."],
["SANDWICH","Food","You eat it with your hands.","It has bread.","Ham and cheese inside."],
["MONKEY","Animal","It lives in trees.","It loves bananas.","It is very funny and fast."],
["BICYCLE","Transport","It has two wheels.","You use your legs.","It doesn't need gas."],
["PILLOW","Thing at home","It is soft.","It is on your bed.","You put your head on it."],
["WINTER","Season","It is a season.","It is cold.","It comes after autumn."],
["SINGER","Job","This person works with music.","They use a microphone.","They sing on stage."],
["TOOTHBRUSH","Object","You use it every day.","It is in the bathroom.","You clean your teeth with it."],
["GRANDMOTHER","Family","She is family.","She is old and wise.","Your mother's mother."],
["SUPERMARKET","Place","You buy things there.","It has food and drinks.","You push a cart there."],
["RAINBOW","Nature","You see it in the sky.","It has seven colours.","It appears after the rain."],
["CHURCH","Place","People go there on Sunday.","They sing and pray there.","A house of God."],
["WATERMELON","Food","It is a fruit.","It is green outside and red inside.","It is very big and sweet."],
["HOLIDAY","Free time","You don't work or study.","People travel.","Christmas is one."],
["SHOULDER","Body","It is part of the body.","It is between your arm and your neck.","You carry a bag on it."],
["KEYBOARD","Technology","It has many letters.","You type with it.","It is part of a computer."]
],B:[
["PASSPORT","Travel","You need it to cross borders.","It has your photo and nationality.","Without it, you can't fly abroad."],
["DEADLINE","Work","Everybody at work worries about it.","Miss it and your boss gets angry.","The last date to finish a task."],
["NEIGHBOURHOOD","City","It's a part of a city.","You live in one.","The area where the people near you live."],
["INTERVIEW","Work","It's a conversation with questions.","You usually wear nice clothes for it.","You do one to get a job."],
["ACHIEVEMENT","Abstract noun","It comes from a verb.","You feel proud of it.","Something you succeed in doing."],
["THUNDERSTORM","Weather","It's a type of weather.","It's loud.","Rain with lightning and noise."],
["SCHOLARSHIP","Education","Students want one.","It means you don't pay.","Money given to a student for studying."],
["HEADQUARTERS","Business","It's a building.","The bosses work there.","A company's main office."],
["STRAWBERRY","Food","It's a fruit.","It's red with small seeds outside.","It's great with chocolate."],
["LIGHTHOUSE","Place","It's a tall building.","It's near the sea.","Its light helps ships at night."],
["WHEELCHAIR","Object","It has wheels.","It helps people move.","People who can't walk use it."],
["GRATITUDE","Feeling","It's a feeling.","You show it by saying thank you.","The opposite of being ungrateful."],
["SUBSCRIPTION","Money","You pay for it again and again.","Netflix and Spotify use it.","A monthly payment for a service."],
["CROSSROADS","Road","It's a place on a road.","Two roads meet there.","It can also mean an important decision."],
["BACKPACK","Object","You carry it.","You wear it on your back.","Students and travellers use it."],
["NEWSPAPER","Media","People read it.","It's printed every day.","The news, on paper."],
["FIREWORKS","Celebration","They make a lot of noise.","You see them in the sky.","People watch them on New Year's Eve."],
["COMMUTE","Work","Most workers do it twice a day.","It can take hours in big cities.","The journey between home and work."],
["SKYSCRAPER","City","It's a building.","It's extremely tall.","New York and Dubai have many."],
["VOLUNTEER","People","This person works for free.","They help others.","Many do this in churches and NGOs."],
["CHAMPIONSHIP","Sport","It's a competition.","Many teams take part.","The winner gets the trophy."],
["BLUEPRINT","Work","Architects make it.","It's a detailed plan.","It shows how to build something."],
["NIGHTMARE","Sleep","It happens at night.","It's scary.","A very bad dream."],
["ENTREPRENEUR","Business","This person starts businesses.","They take risks.","Someone who creates a company."],
["HEADPHONES","Technology","You wear them.","They go over your ears.","You listen to music privately."],
["SUNFLOWER","Nature","It's a plant.","It's yellow and very tall.","It turns towards the sun."],
["FORGIVENESS","Feeling","It's an important value.","You give it to someone who hurt you.","Saying it's OK after a mistake."],
["MOUNTAINEER","Sport","This person climbs.","They need ropes and boots.","Someone who climbs high peaks."],
["WAREHOUSE","Business","It's a big building.","Companies keep products there.","A place to store goods."],
["BUTTERFLY","Animal","It's an insect.","It has colourful wings.","It was a caterpillar before."],
["SEATBELT","Transport","It is in every car.","You wear it across your body.","It keeps you safe in an accident."],
["SPREADSHEET","Work","You use it on a computer.","It has rows and columns.","Excel is one."],
["HONEYMOON","Celebration","It happens after a wedding.","It's a trip.","The newly married couple travels."],
["UNDERGROUND","Transport","It runs below the city.","Londoners call it the Tube.","A train under the ground."],
["KNOWLEDGE","Abstract noun","You get it by studying.","It's in books and in your head.","What you know."],
["EARTHQUAKE","Nature","It happens suddenly.","The ground moves.","Japan has many."]
]};
const CASES={A:[
{id:"cake",title:"The Missing Cake",intro:"It's Ana's birthday. At 3 p.m. there was a big chocolate cake in the kitchen. At 4 p.m. the cake was gone! Who ate the cake?",
 sus:[{n:"Tom",role:"Ana's brother",q:"I was in my bedroom. I was playing video games."},{n:"Lucy",role:"Ana's friend",q:"I was in the garden with the dog."},{n:"Mr. Brown",role:"The neighbour",q:"I was at home. I never eat sugar."}],
 clues:["Tom's bedroom is next to the kitchen.","The dog is clean. It didn't go in the kitchen.","Lucy's shoes are very dirty from the garden, but the kitchen floor is clean.","Mr. Brown's door was locked all afternoon.","There is chocolate on the video game controller."],
 ans:0,why:"There is chocolate on Tom's controller, and his bedroom is next to the kitchen. Lucy's dirty shoes would leave marks on the clean floor."},
{id:"window",title:"The Broken Window",intro:"On Saturday morning, a school window was broken. There was a football on the classroom floor. Who broke the window?",
 sus:[{n:"Pedro",role:"Student",q:"I was at the beach all morning. Look at my photo!"},{n:"Julia",role:"Student",q:"I don't play football. I play volleyball."},{n:"Sam",role:"Student",q:"I was at the park with my football, far from the school."}],
 clues:["The park is next to the school.","Pedro's photo shows the beach on Saturday morning, with the date.","Julia was at volleyball practice from 8 to 12.","Sam's football is not at his house now.","The football on the floor has the letter S on it."],
 ans:2,why:"The park is next to the school, so Sam was not far away. His football is missing, and the ball on the floor has an S on it."},
{id:"phone",title:"The Lost Phone",intro:"Carla can't find her new pink phone. She used it at 7 p.m. at a café. Now it's 9 p.m. Who has the phone?",
 sus:[{n:"Leo",role:"The waiter",q:"I cleaned the tables at 8 p.m. I didn't see a phone."},{n:"Mia",role:"Carla's friend",q:"I left the café at 7:30. I went home by bus."},{n:"Mr. Silva",role:"The man at the next table",q:"I was reading a book. I didn't move."}],
 clues:["Mia's bus ticket says 7:40 p.m.","Mr. Silva is still at the café, reading the same book.","At 8 p.m., Leo put a bag of lost things behind the counter.","The bag has keys, an umbrella and a pink phone.","Leo looks nervous when Carla asks about the bag."],
 ans:0,why:"The pink phone is in Leo's bag of lost things, but he said he didn't see a phone. Mia left on the bus, and Mr. Silva didn't move."},
{id:"fridge",title:"The Empty Fridge",intro:"Mum bought food for the week on Monday. On Tuesday morning, the fridge was almost empty! Who took the food?",
 sus:[{n:"Dad",role:"Father",q:"I went to work very early. I had breakfast at a café."},{n:"Leo",role:"Teenage son",q:"I slept all night. I didn't wake up."},{n:"Grandpa",role:"Grandfather",q:"I don't like cold food. I never open the fridge."}],
 clues:["Mum heard a noise in the kitchen at 2 a.m.","Dad's café receipt says 6:15 a.m.","Grandpa takes medicine to sleep at 9 p.m. every night.","Leo's phone has a message at 2:05 a.m.: “I'm so hungry!”","There is pizza sauce on Leo's T-shirt."],
 ans:1,why:"Leo said he slept all night, but he sent a message at 2:05 a.m., right after the noise. And there is sauce on his T-shirt."}
],B:[
{id:"laptop",title:"The Office Laptop",intro:"On Friday evening, a laptop with the company's new project disappeared from the meeting room. The room was locked at 6 p.m. Only three people have a key.",
 sus:[{n:"Rachel",role:"The manager",q:"I left at 5:30 to pick up my kids from school. I've never even used that laptop."},{n:"Marcus",role:"The IT technician",q:"I was fixing the printer on the second floor until 7."},{n:"Olivia",role:"The intern",q:"I stayed late to finish a report at my desk, but I didn't go near the meeting room."}],
 clues:["The security system shows the meeting room was opened with a key at 6:40 p.m.","Rachel's car left the parking garage at 5:35 p.m., according to the camera.","Olivia emailed her report from her desk at 6:20 p.m. and left the building at 6:25.","The printer on the second floor was still broken on Monday, and the repair log is empty.","Marcus's key card opened the back door of the building at 6:38 p.m., although he said he was already inside."],
 ans:1,why:"Marcus can't have been fixing the printer: it was never repaired. His card shows he came back in at 6:38, two minutes before the door was opened. Rachel and Olivia had already left."},
{id:"ring",title:"The Wedding Ring",intro:"At a wedding party, the bride took off her diamond ring to wash her hands at 9 p.m. and left it next to the sink. Ten minutes later, it was gone.",
 sus:[{n:"Paula",role:"The photographer",q:"I was taking pictures of the guests in the garden the whole time."},{n:"Daniel",role:"The bride's cousin",q:"I was dancing all night. Ask anyone!"},{n:"Luis",role:"A waiter",q:"I was carrying drinks from the kitchen to the bar."}],
 clues:["The bathroom is between the kitchen and the bar.","Paula's camera has 40 photos taken in the garden between 9:00 and 9:10.","Two guests say Luis brought them drinks at the bar at 9:03 and 9:08.","The DJ says the music stopped from 9:00 to 9:15 because of a technical problem.","Daniel had borrowed a lot of money from the bride's family and hadn't paid it back."],
 ans:1,why:"Daniel's alibi is false: nobody was dancing because the music had stopped. He also had a motive. Paula's photos and the guests' statements clear the others."},
{id:"exam",title:"The Leaked Exam",intro:"The day before the final exam, the questions appeared in a students' WhatsApp group. The exam had been printed on Wednesday afternoon and left in the teachers' room.",
 sus:[{n:"Professor Lima",role:"Wrote the exam",q:"I sent the file to the printer and went straight to my class."},{n:"Bia",role:"Student assistant",q:"I was in the library all afternoon, studying."},{n:"Mr. Costa",role:"The cleaner",q:"I cleaned the teachers' room at 4 p.m. and went home."}],
 clues:["The photo was sent to the group at 4:47 p.m. It shows a printed page, not a screen.","Professor Lima taught from 3 to 5 p.m., and 30 students saw him there.","Mr. Costa's time sheet shows he left the building at 4:30 p.m.","The library entry system shows Bia left at 4:30 p.m. and came back at 4:55.","In the photo, there is a keychain with the letter B next to the exam."],
 ans:1,why:"Bia's alibi has a gap from 4:30 to 4:55, and the photo was taken at 4:47. Her keychain is in the picture. Lima was teaching and Costa had already left."},
{id:"painting",title:"The Missing Painting",intro:"A small painting disappeared from an art gallery during the opening night. The alarm didn't go off, so the thief must have known the code.",
 sus:[{n:"Helena",role:"The gallery owner",q:"Why would I steal from my own gallery? I was talking to journalists all night."},{n:"Victor",role:"A young artist",q:"My paintings were in the show too. I stayed next to them, talking to buyers."},{n:"Nina",role:"The security guard",q:"I was at the entrance the whole night, checking invitations."}],
 clues:["Only Helena and Nina know the alarm code.","The painting was insured for twice its real value, and the insurance pays Helena.","Two journalists say Helena was with them from 8 to 10 p.m., when the painting disappeared.","The entrance camera shows Nina left her post for 15 minutes at 9:20.","A guest found Nina's invitation list behind the storage room door."],
 ans:2,why:"Nina knew the code, lied about staying at the entrance, and her list was found at the storage room. Helena had a motive, but the journalists give her a strong alibi."}
]};
const CASE_LANG={A:["I think it's… because…","It isn't… because…","Maybe…","He / She was… at…"],B:["It must have been…","It can't have been… because…","She might have…","The evidence suggests…"]};
// grammar sets: [sentence with ___, hint, accepted answers (first is shown)]
const GT={
sp:{name:"Simple Present",lvl:"A1",items:[["She ___ coffee every morning.","drink",["drinks"]],["My parents ___ in São Paulo.","live",["live"]],["He ___ like spicy food.","not",["doesn't","does not"]],["___ you work on Saturdays?","",["Do"]],["The class ___ at 7 p.m.","start",["starts"]],["My brother ___ football every weekend.","play",["plays"]],["We ___ English twice a week.","study",["study"]],["___ she speak Spanish?","",["Does"]],["The shop ___ at 10 a.m.","open",["opens"]],["I ___ have a car.","not",["don't","do not"]]]},
there:{name:"There is / There are",lvl:"A1",items:[["There ___ a cat in the garden.","be",["is","'s"]],["There ___ many people at the party.","be",["are"]],["___ there a bank near here?","be",["Is"]],["There ___ any milk in the fridge.","not",["isn't","is not"]],["How many students ___ there in your class?","be",["are"]],["There ___ a problem with my computer yesterday.","be",["was"]],["There ___ two eggs left.","be",["are"]],["___ there any questions?","be",["Are"]],["There ___ a lot of traffic this morning.","be",["was"]],["There ___ many trees in my street.","not",["aren't","are not"]]]},
prep:{name:"In / On / At",lvl:"A1",items:[["My birthday is ___ May.","",["in"]],["The class starts ___ 7 o'clock.","",["at"]],["I'll see you ___ Monday.","",["on"]],["She lives ___ Brazil.","",["in"]],["The book is ___ the table.","",["on"]],["We met ___ 2019.","",["in"]],["I'm ___ home right now.","",["at"]],["Let's meet ___ the weekend.","",["at","on"]],["There's a party ___ Christmas Day.","",["on"]],["He works ___ night.","",["at"]]]},
pc:{name:"Present Continuous",lvl:"A2",items:[["Look! It ___ .","rain",["is raining","'s raining"]],["I ___ a book right now.","read",["am reading","'m reading"]],["They ___ TV at the moment.","watch",["are watching","'re watching"]],["She ___ dinner now.","cook",["is cooking","'s cooking"]],["We ___ for the bus.","wait",["are waiting","'re waiting"]],["He ___ not working today. He's on holiday.","be",["is"]],["___ you listening to me?","be",["Are"]],["The children ___ in the garden.","play",["are playing","'re playing"]],["I ___ not sleeping. I'm just resting.","be",["am","'m"]],["What ___ you doing?","be",["are"]]]},
past:{name:"Simple Past",lvl:"A2",items:[["Yesterday I ___ to the beach.","go",["went"]],["We ___ a great film last night.","watch",["watched"]],["She ___ her keys at home.","forget",["forgot"]],["They ___ come to the party.","not",["didn't","did not"]],["___ you see the game on Sunday?","",["Did"]],["I ___ a new phone last week.","buy",["bought"]],["He ___ very tired after work.","be",["was"]],["We ___ at home all weekend.","be",["were"]],["My grandmother ___ me a letter.","write",["wrote"]],["The train ___ late this morning.","arrive",["arrived"]]]},
comp:{name:"Comparatives",lvl:"A2",items:[["My brother is ___ than me.","tall",["taller"]],["This book is ___ than the film.","interesting",["more interesting"]],["Today is ___ than yesterday.","hot",["hotter"]],["My new phone is ___ than my old one.","good",["better"]],["The weather is ___ today than yesterday.","bad",["worse"]],["São Paulo is ___ than Curitiba.","big",["bigger"]],["English is ___ than Chinese.","easy",["easier"]],["This car is ___ than that one.","expensive",["more expensive"]],["She runs ___ than me.","fast",["faster"]],["My house is ___ from school than yours.","far",["farther","further"]]]},
sup:{name:"Superlatives",lvl:"A2",items:[["Everest is the ___ mountain in the world.","high",["highest"]],["This is the ___ day of my life!","happy",["happiest"]],["He is the ___ student in the class.","intelligent",["most intelligent"]],["That was the ___ film I've ever seen.","bad",["worst"]],["She is the ___ singer in the band.","good",["best"]],["The Amazon is the ___ rainforest in the world.","large",["largest"]],["January is the ___ month of the year in Rio.","hot",["hottest"]],["It's the ___ restaurant in town.","expensive",["most expensive"]],["Who is the ___ person in your family?","old",["oldest","eldest"]],["This is the ___ exercise in the book.","easy",["easiest"]]]},
qty:{name:"Much / Many / Some / Any",lvl:"A2",items:[["How ___ money do you have?","",["much"]],["How ___ brothers do you have?","",["many"]],["There isn't ___ time.","",["much"]],["Can I have ___ water, please?","",["some"]],["Are there ___ apples?","",["any"]],["She drinks too ___ coffee.","",["much"]],["I need ___ help with my homework.","",["some"]],["We don't have ___ chairs. We need more.","",["many","enough"]],["Do you have ___ questions?","",["any"]],["There are too ___ cars in this city.","",["many"]]]},
fut:{name:"Will / Going to",lvl:"A2",items:[["Look at those clouds! It ___ rain.","going to",["is going to","'s going to"]],["I think Brazil ___ win the next World Cup.","will",["will"]],["We ___ visit my parents next weekend. We bought the tickets.","going to",["are going to","'re going to"]],["The phone is ringing. I ___ answer it!","will",["will","'ll"]],["She ___ study medicine. She decided last year.","going to",["is going to","'s going to"]],["Don't worry, I ___ tell anyone.","will not",["won't","will not"]],["What ___ you going to do tonight?","be",["are"]],["Maybe it ___ be sunny tomorrow.","will",["will"]],["I'm hungry. I ___ make a sandwich.","will",["will","'ll"]],["They ___ get married in June. The date is set.","going to",["are going to","'re going to"]]]},
modal:{name:"Can / Should / Must",lvl:"B1",items:[["You ___ smoke here. It's forbidden.","must not",["mustn't","must not","can't","cannot"]],["I ___ swim very well. I learned as a child.","can",["can"]],["You look tired. You ___ go to bed early.","should",["should"]],["We ___ wear a uniform at work. It's the rule.","have to",["have to","must"]],["___ you help me with this box?","can",["Can","Could"]],["You ___ eat so much sugar. It's bad for you.","should not",["shouldn't","should not"]],["She ___ speak three languages.","can",["can"]],["You don't ___ to come if you're busy.","have",["have"]],["Students ___ use phones during the exam.","must not",["mustn't","must not","can't","cannot"]],["It's late. I ___ go now.","have to",["have to","must","should"]]]},
pastc:{name:"Past Continuous",lvl:"B1",items:[["I ___ dinner when you called.","cook",["was cooking"]],["They ___ TV at 9 p.m. last night.","watch",["were watching"]],["What ___ you doing at midnight?","be",["were"]],["It ___ when we left the house.","rain",["was raining"]],["She ___ while the teacher was explaining.","sleep",["was sleeping"]],["We ___ to music when the lights went out.","listen",["were listening"]],["He ___ not paying attention.","be",["was"]],["While I ___ home, I saw an old friend.","walk",["was walking"]],["The kids ___ in the garden all afternoon.","play",["were playing"]],["I ___ my phone when it fell.","use",["was using"]]]},
pp:{name:"Present Perfect",lvl:"B1",items:[["I have never ___ to Japan.","be",["been"]],["She ___ already finished her homework.","have",["has"]],["We ___ lived here since 2015.","have",["have"]],["Have you ever ___ sushi?","eat",["eaten"]],["He has just ___ the office.","leave",["left"]],["They ___ seen that film yet.","not",["haven't","have not"]],["I've ___ for this company for five years.","work",["worked"]],["___ she ever been to Europe?","",["Has"]],["We've known each other ___ 2010.","",["since"]],["I've lived here ___ ten years.","",["for"]]]},
cond:{name:"Conditionals",lvl:"B2",items:[["If it rains, we ___ at home.","stay",["will stay","'ll stay"]],["If I ___ rich, I would travel the world.","be",["were","was"]],["If you heat ice, it ___.","melt",["melts"]],["I would buy that car if I ___ more money.","have",["had"]],["If she studies, she ___ the exam.","pass",["will pass","'ll pass"]],["What would you do if you ___ the lottery?","win",["won"]],["If I ___ you, I'd talk to him.","be",["were"]],["We ___ late if we don't hurry.","be",["will be","'ll be"]],["If I had known, I ___ have helped you.","would",["would"]],["If they ___ earlier, they would have caught the train.","leave",["had left","'d left"]]]},
pass:{name:"Passive Voice",lvl:"B2",items:[["This house ___ built in 1950.","be",["was"]],["English ___ spoken all over the world.","be",["is"]],["The letters ___ delivered every morning.","be",["are"]],["The thief was ___ by the police.","catch",["caught"]],["The report will be ___ tomorrow.","send",["sent"]],["The Mona Lisa was ___ by Leonardo da Vinci.","paint",["painted"]],["Coffee ___ grown in Brazil.","be",["is"]],["The meeting has been ___.","cancel",["cancelled","canceled"]],["The windows ___ cleaned every week.","be",["are"]],["My phone was ___ last night.","steal",["stolen"]]]}
};

function rng(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}let a=h>>>0;
  return ()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const sshuffle=(arr,r)=>{const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const newSeed=()=>Math.random().toString(36).slice(2,7);
// same letter and categories on every phone for a given code and round
function stopRound(seed,b,n,th){const r=rng(`${seed}-${b}-${n}`),letter=sshuffle(STOP_LETTERS[b].split(""),r)[0],T0=th&&TH[th];
  return {letter,cats:T0?sshuffle(T0.cat,r).concat(sshuffle(STOP_CATS[b],r).slice(0,3)):sshuffle(STOP_CATS[b],r).slice(0,6)}}
const gramOrder=(t,seed)=>sshuffle(GT[t].items.map((_,i)=>i),rng(seed+t));
const norm=s=>String(s).toLowerCase().replace(/[’`]/g,"'").replace(/[.!?]+$/,"").replace(/\s+/g," ").trim();
const defTopic=()=>Object.keys(GT).find(k=>GT[k].lvl===S.level)||Object.keys(GT).find(k=>GT[k].lvl[0]===band())||"sp";
const hintChip=h=>h?`<span class="hintchip">(${esc(h==="not"?"negative":h)})</span>`:"";
function qrPanel(hash,title){const url=APP_URL+"#"+hash;
  return `<section class="panel qrbox"><div class="qr" data-url="${esc(url)}"></div><div class="qrcopy"><b class="disp">${title}</b><div class="qrb"><a class="btn zap" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent("Let's play! "+url)}">${marca("whatsapp")} WhatsApp</a><button class="btn" data-copy="${esc(url)}">${ic("link")} Copy link</button></div></div></section>`}
function renderQRs(){document.querySelectorAll(".qr[data-url]").forEach(el=>{if(el.dataset.done)return;el.dataset.done="1";
  try{const c=window.qrcode(0,"M");c.addData(el.dataset.url);c.make();const n=c.getModuleCount();let p="";for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(c.isDark(y,x))p+="M"+x+" "+y+"h1v1h-1z";
    el.innerHTML=`<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR code"><path fill="#13214f" d="${p}"/></svg>`}catch(e){el.hidden=true}})}
function copyText(txt){try{navigator.clipboard.writeText(txt).then(()=>toast("Link copied"),()=>fallbackCopy(txt))}catch(e){fallbackCopy(txt)}}
const LETTER_NAMES={A:"ay",B:"bee",C:"see",D:"dee",E:"ee",F:"eff",G:"gee",H:"aitch",I:"eye",J:"jay",K:"kay",L:"el",M:"em",N:"en",O:"oh",P:"pee",Q:"cue",R:"ar",S:"ess",T:"tee",U:"you",V:"vee",W:"double you",X:"ex",Y:"why",Z:"zee"};
function sayLetter(L){if(!ttsOK())return;speak(L==="Z"&&S.accent==="uk"?"zed":LETTER_NAMES[L]||L,.9)}
// hangman: never repeat a word until every word has been used (theme words first, then the level's list, then the other level)
function hmPick(){const th=TH[S.theme],b=band(),o=b==="A"?"B":b==="C"?"B":"C";
  const pool=[...(th&&th.hm?th.hm:[]),...HM[b],...HM[o]].filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i);
  let seen=S.hmSeen||[];let free=pool.filter(x=>!seen.includes(x[0]));
  if(!free.length){seen=seen.slice(-5);free=pool.filter(x=>!seen.includes(x[0]));toast("All words used. Starting the list again")}
  const lvl=th&&th.hm?free.filter(x=>th.hm.includes(x)):[];const pri=lvl.length?lvl:free.filter(x=>HM[b].includes(x));
  const pick=rand(pri.length?pri:free);seen.push(pick[0]);S.hmSeen=seen;return pick}
const KEYROWS=["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"];
function hangSVG(w){const p=['<circle cx="140" cy="70" r="18"/>','<path d="M140 88v55"/>','<path d="M140 100l-24 24"/>','<path d="M140 100l24 24"/>','<path d="M140 143l-20 34"/>','<path d="M140 143l20 34"/>'];
  return `<svg class="hangsvg" viewBox="0 0 200 220" aria-hidden="true"><path class="frame" d="M20 205h120M50 205V20h90v32"/><g class="hbody">${p.slice(0,w).join("")}</g></svg>`}
const hmPrize=s=>Math.max(1,3-(s.shown-1));

const NEW_GAMES=[
{id:"stop",name:"STOP!",icon:"stop",color:"#EF4444",skills:["Vocabulary"],format:"Whole class",phone:true,
 desc:"One letter, six categories. Write a word for each one. The first to finish shouts STOP! Students can play on their phones.",
 how:["Students scan the QR code to play on their phones, or use paper.","Reveal the letter. Everyone writes a word that starts with it for each category.","The first student to finish shouts STOP! Everyone stops writing.","Check together: 10 points for a unique answer, 5 if someone else has it, 0 if blank or wrong. Every 10 points is 1 coin."],
 init(){S.gs.seed=newSeed();S.gs.band=band().toLowerCase();S.gs.n=0;S.gs.th=TH[S.theme]?S.theme:""},
 options(){const s=S.gs;return qrPanel(`stop-${s.band}-${s.seed}${s.th?"-"+s.th:""}`,"Play on your phone","Scan the code or share the link. The letter and categories appear on every phone at the same time.")},
 act(a,d){const s=S.gs;
   if(a==="start"||a==="nextround"){s.phase="play";s.n++;s.step="play";s.ci=0;s.pts={};resetTimer(s.band==="a"?150:120,()=>{s.step="check";save();render()})}
   if(a==="stop"&&s.step==="play"){stopTimer();s.step="check";tone(300,.35,.3,"square");fx.flash("STOP!")}
   if(a==="nextcat"){if(s.ci<5)s.ci++;else s.step="score"}
   if(a==="prevcat"&&s.ci>0)s.ci--;
   if(a==="pt"){const i=+d.i;s.pts[i]=Math.max(0,(s.pts[i]||0)+(+d.v))}
   if(a==="coins"&&s.step==="score"){award(idx().map(i=>[i,Math.round((s.pts[i]||0)/10)]));s.step="done"}
   save();render()},
 stage(){const s=S.gs,{letter,cats}=stopRound(s.seed,s.band,s.n,s.th);
   const head=`<div class="stopgrid"><div class="octa"><span class="disp">${letter}</span></div><div class="cats">${cats.map((c,i)=>`<div class="cat${s.step==="check"&&i===s.ci?" on":""}"><span class="eyebrow">${i+1}</span><b>${esc(c)}</b></div>`).join("")}</div></div>`;
   let body="";
   if(s.step==="play") body=`<div class="controls">${ringHTML()}<section class="panel stopbox"><button class="stopbtn disp" data-g="stop">STOP!</button><span class="hint">Tap when a student shouts STOP.</span></section></div>`;
   if(s.step==="check") body=`<div class="banner"><span class="disp">${esc(cats[s.ci])}</span><span>Category ${s.ci+1} of ${cats.length}. Each student reads their answer aloud. Unique = 10, same as someone = 5.</span></div>
     <div class="actions"><button class="btn" data-g="prevcat" ${s.ci?"":"disabled"}>‹ Previous</button><span class="spacer"></span><button class="btn play" data-g="nextcat">${s.ci<cats.length-1?"Next category ›":"Enter scores ›"}</button></div>`;
   if(s.step==="score") body=`<section class="panel field"><span class="eyebrow">Round points · ask each student for their total · 10 points = 1 coin</span>
     <div class="scorelist">${S.players.map((p,i)=>`<div class="srow2">${av(i)}<b>${esc(p.name)}</b><span class="spacer"></span><button class="btn" data-g="pt" data-i="${i}" data-v="-5" aria-label="Minus 5">−5</button><span class="ptv disp">${s.pts[i]||0}</span><button class="btn" data-g="pt" data-i="${i}" data-v="5">+5</button><button class="btn" data-g="pt" data-i="${i}" data-v="10">+10</button></div>`).join("")}</div></section>
     <div class="actions"><span class="spacer"></span><button class="btn play" data-g="coins">Give coins ›</button></div>`;
   if(s.step==="done") body=`<div class="banner"><span class="disp">Round ${s.n} done</span><span>Coins added. Phones: tap › to go to round ${s.n+1}.</span></div><div class="actions"><span class="spacer"></span><button class="btn play" data-g="nextround">Round ${s.n+1} ›</button></div>`;
   return `<div class="hud"><span class="tag">Round ${s.n}</span><span class="tag">Phones should show round ${s.n}</span></div>${head}${body}${qrPanel(`stop-${s.band}-${s.seed}${s.th?"-"+s.th:""}`,"Late? Join on your phone","Scan the code, then use the arrows to reach the round number above.")}`},
 space(){const s=S.gs;if(s.step==="play")toggleTimer()}},
{id:"hangman",name:"Hangman",icon:"hangman",color:"#D9C08A",skills:["Vocabulary"],format:"Whole class",
 desc:"Guess the word letter by letter, with clues. Six wrong letters and the word wins.",
 how:["Students take turns saying a letter in English. Tap it on the screen keyboard, or type it: the voice says the letter's English name (ay, bee, see…).","Words don't repeat: every word is used once before the list starts again.","The first clue is free. Reveal more clues if the class is stuck, but the prize goes down.","Anyone who knows the word can raise their hand and say it.","Solve it: 3 coins, minus 1 for each extra clue (minimum 1)."],
 init(){S.gs.turn=-1},
 act(a,d){const s=S.gs;
   if(a==="start"||a==="next"){s.phase="play";const h=hmPick();s.w=h[0];s.cat=h[1];s.clues=h.slice(2);s.shown=1;s.g=[];s.end=null;s.turn=nextP(s.turn)}
   if(a==="key"&&!s.end){const L=d.k;if(s.g.includes(L))return;s.g.push(L);sayLetter(L);const hit=s.w.includes(L);if(!hit)fx.shake();tone(hit?660:200,.15,.15,hit?"sine":"square");
     if(s.w.split("").every(x=>s.g.includes(x))){s.end="won";s.by=s.turn;award([[s.turn,hmPrize(s)]]);fx.win(s.w,S.players[s.turn].name+" solved it");setTimeout(()=>speak(s.w.toLowerCase(),.9),700)}
     else if(s.g.filter(x=>!s.w.includes(x)).length>=6){s.end="lost";fx.lose("The word was",s.w)}
     else s.turn=nextP(s.turn)}
   if(a==="clue"&&!s.end&&s.shown<s.clues.length)s.shown++;
   if(a==="said"&&!s.end)s.end="pick";
   if(a==="solver"&&s.end==="pick"){s.by=+d.i;s.end="won";award([[s.by,hmPrize(s)]]);fx.win(s.w,S.players[s.by].name+" solved it");setTimeout(()=>speak(s.w.toLowerCase(),.9),700)}
   save();render()},
 stage(){const s=S.gs,wrong=s.g.filter(L=>!s.w.includes(L)),prize=hmPrize(s),all=s.end==="won"||s.end==="lost";
   const slots=s.w.split("").map(L=>{const ok=s.g.includes(L);return `<span class="slot${!ok&&s.end==="lost"?" miss":""}">${ok||all?L:""}</span>`}).join("");
   return `${s.end?"":spot(s.turn,"Your turn","Say a letter")}
   <section class="panel hang"><div class="hangart">${hangSVG(wrong.length)}<div class="lives">${Array.from({length:6},(_,i)=>`<i class="${i<6-wrong.length?"on":""}"></i>`).join("")}</div></div>
     <div class="hangmain"><span class="tag">${esc(s.cat)} · ${s.w.length} letters</span><div class="slots">${slots}</div>
       <div class="wrongs"><span class="eyebrow">Wrong letters</span> <b>${wrong.join(" ")||"–"}</b></div>
       <div class="cluelist">${s.clues.slice(0,s.shown).map((c,i)=>`<div class="clue"><b>${i+1}</b> ${esc(c)}</div>`).join("")}</div>
       ${!s.end&&s.shown<s.clues.length?`<div><button class="btn" data-g="clue">Reveal clue ${s.shown+1} (prize ${prize} → ${Math.max(1,prize-1)})</button></div>`:""}</div></section>
   ${s.end?"":`<div class="kbd">${KEYROWS.map(r=>`<div>${r.split("").map(L=>{const used=s.g.includes(L),hit=used&&s.w.includes(L);return `<button type="button" class="key${used?(hit?" hit":" miss"):""}" data-g="key" data-k="${L}" ${used?"disabled":""}>${L}</button>`}).join("")}</div>`).join("")}</div>`}
   ${s.end==="pick"?`<section class="panel">${picker("solver",`Who said the word? (+${prize})`)}</section>`:""}
   ${s.end==="won"?`<div class="banner"><span class="disp">${esc(s.w)}</span><span>${esc(S.players[s.by].name)} solved it: +${prize} coins.</span></div>`:""}
   ${s.end==="lost"?`<div class="banner"><span class="disp">${esc(s.w)}</span><span>The word wins this time.</span></div>`:""}
   <div class="actions">${s.end?"":`<button class="btn good" data-g="said">Someone said the word!</button>`}<span class="spacer"></span><button class="btn play" data-g="next">Next word ›</button></div>`},
 active(){return S.gs.end?[]:[S.gs.turn]}},
{id:"cases",name:"Detective Cases",icon:"magnifier",color:"#F5D0A9",skills:["Speaking","Reading"],format:"Whole class",phone:true,
 desc:"Read the case, listen to the suspects and reveal the clues one by one. Then vote: who did it?",
 how:["Read the case aloud. Students can also read it on their phones.","Reveal one clue at a time. After each clue, discuss in English: who could it be?","Vote: tap each student onto the suspect they accuse.","Reveal the answer. Right detectives win 2 coins. The best explanation wins 1 more."],
 act(a,d){const s=S.gs;
   if(a==="start"||a==="next"){s.phase="play";s.c=draw("cs",CASES);s.k=0;s.step="clues";s.v={};s.best=null}
   if(a==="clue"&&s.k<s.c.clues.length)s.k++;
   if(a==="vote")s.step="vote";
   if(a==="tap"&&s.step==="vote"){const i=d.i,c=s.v[i];if(c===undefined)s.v[i]=0;else if(c+1>=s.c.sus.length)delete s.v[i];else s.v[i]=c+1}
   if(a==="reveal"&&s.step==="vote"){s.step="solved";fx.win("Case closed",s.c.sus[s.c.ans].n+" did it");s.k=s.c.clues.length;award(Object.keys(s.v).filter(i=>s.v[i]===s.c.ans).map(i=>[+i,2]))}
   if(a==="best"&&s.best===null){s.best=+d.i;award([[s.best,1]])}
   save();render()},
 stage(){const s=S.gs,c=s.c,P=S.players,vot=k=>idx().filter(i=>s.v[i]===k),und=idx().filter(i=>s.v[i]===undefined);
   const sus=c.sus.map((x,k)=>{const guilty=s.step==="solved"&&k===c.ans,dim=s.step==="solved"&&k!==c.ans;
     return `<div class="suspect${guilty?" guilty":""}${dim?" dim":""}"><span class="sav disp">${esc(x.n.replace(/^(Mr\.|Professor) /,"")[0])}</span><b>${esc(x.n)}</b><span class="hint">${esc(x.role)}</span><p>“${esc(x.q)}”</p>${guilty?`<span class="stamp disp">Guilty</span>`:""}
       ${s.step!=="clues"?`<div class="voters">${vot(k).map(i=>`<button type="button" class="vt" data-g="tap" data-i="${i}" ${s.step==="vote"?"":"disabled"} aria-label="${esc(P[i].name)}">${av(i)}</button>`).join("")}</div>`:""}</div>`}).join("");
   return `<article class="qcard" style="--tc:#F5D0A9"><div class="qhead"><span class="tbadge">${icon("magnifier")}Case file</span><span class="topic">${esc(c.title)}</span></div><div class="qbody"><p class="question casei">${esc(c.intro)}</p></div></article>
   <div class="suspects">${sus}</div>
   <section class="panel field"><span class="eyebrow">Clues · ${s.k} of ${c.clues.length}</span>
     <div class="cluelist">${c.clues.slice(0,s.k).map((x,i)=>`<div class="clue"><b>${i+1}</b> ${esc(x)}</div>`).join("")||`<p class="hint">No clues yet. Read the statements: who sounds suspicious?</p>`}</div>
     ${s.step==="clues"&&s.k<c.clues.length?`<div><button class="btn gold" data-g="clue">Reveal clue ${s.k+1}</button></div>`:""}
     <div class="lang" style="--tc:var(--t-story)">${daFaixa(CASE_LANG).map(l=>`<span>${esc(l)}</span>`).join("")}</div></section>
   ${s.step==="vote"?`<section class="panel"><span class="eyebrow">Tap a student to accuse a suspect. Tap again to change.</span><div class="undec">${und.map(i=>`<button type="button" class="pk" data-g="tap" data-i="${i}">${av(i)}<span>${esc(P[i].name)}</span></button>`).join("")||`<span class="hint">Everyone has voted.</span>`}</div></section>`:""}
   ${s.step==="solved"?`<div class="banner"><span class="disp">${esc(c.sus[c.ans].n)}</span><span>${esc(c.why)}</span></div><section class="panel">${picker("best","Best detective explanation (+1)",{done:s.best===null?[]:[s.best]})}</section>`:""}
   <div class="actions"><span class="spacer"></span>${s.step==="clues"?`<button class="btn play" data-g="vote">Vote ›</button>`:s.step==="vote"?`<button class="btn play" data-g="reveal">Reveal the answer ›</button>`:`<button class="btn play" data-g="next">Next case ›</button>`}</div>
   ${s.step!=="solved"?qrPanel(`case-${c.id}`,"Read the case on your phone","The story and the statements. The clues appear on this screen."):""}`}},
{id:"grammar",name:"Grammar Lab",icon:"puzzle",color:"#FDE68A",skills:["Grammar"],format:"Whole class",phone:true,
 desc:"Fill the gap in themed sets: simple present, past, comparatives, conditionals and more. Students can practise on their phones.",
 how:["Choose a grammar topic below.","Show each sentence. Students say the missing word or words aloud.","Tap who got it first (+1 coin), then reveal the answer.","Share the QR code so students can do the same set on their phones, with instant checking."],
 init(){S.gs.seed=newSeed()},
 options(){const cur=S.gtopic||defTopic();return `<section class="panel field"><h2>Grammar topic</h2><div class="pills">${Object.keys(GT).map(k=>`<button type="button" class="pill" data-g="topic" data-t="${k}" aria-pressed="${k===cur}">${GT[k].name}<small>${GT[k].lvl}</small></button>`).join("")}</div></section>`},
 act(a,d){const s=S.gs;
   if(a==="topic"){S.gtopic=d.t;save();render();return}
   if(a==="start"||a==="again"){s.phase="play";s.t=S.gtopic||defTopic();s.order=gramOrder(s.t,s.seed);s.i=0;s.rev=false;s.done=false}
   if(a==="pick"&&!s.rev){award([[+d.i,1]]);s.rev=true;fx.win("Correct!",S.players[+d.i].name)}
   if(a==="reveal")s.rev=true;
   if(a==="next"){if(s.i<s.order.length-1){s.i++;s.rev=false}else s.done=true}
   if(a==="change")s.phase="intro";
   save();render()},
 stage(){const s=S.gs,T0=GT[s.t],qr=qrPanel(`gram-${s.t}-${s.seed}`,"Practise on your phone",`The same ${esc(T0.name)} set, with instant checking.`);
   if(s.done) return `<div class="banner"><span class="disp">Set complete!</span><span>${esc(T0.name)}: ${s.order.length} sentences done.</span></div><div class="actions"><button class="btn" data-g="change">Change topic</button><span class="spacer"></span><button class="btn play" data-g="again">Play again ›</button></div>${qr}`;
   const [sent,hint,ans]=T0.items[s.order[s.i]], parts=sent.split("___");
   return `<div class="hud"><span class="tag">${esc(T0.name)} · ${T0.lvl}</span><span class="tag">${s.i+1} / ${s.order.length}</span></div>
   <article class="qcard" style="--tc:#FDE68A"><div class="qbody"><p class="question gramq">${esc(parts[0])}<span class="gap${s.rev?" filled":""}">${s.rev?esc(ans[0]):"?"}</span>${esc(parts[1]||"")}</p>${hintChip(hint)}
     ${s.rev&&ans.length>1?`<p class="tip">Also correct: ${ans.slice(1).map(esc).join(" · ")}</p>`:""}</div></article>
   ${s.rev?"":`<section class="panel">${picker("pick","Who got it first? (+1 coin)")}</section>`}
   <div class="actions">${s.rev?"":`<button class="btn" data-g="reveal">Reveal answer</button>`}<span class="spacer"></span><button class="btn play" data-g="next">${s.i<s.order.length-1?"Next sentence ›":"Finish ›"}</button></div>${qr}`}}
];

/* ---------- student view (opened from a QR code or shared link) ---------- */
const STUDENT=(()=>{const m=location.hash.match(/^#(stop|gram|case|deck|who|build|hot)-([a-z0-9-]+)$/i);return m?{kind:m[1],arg:m[2].toLowerCase()}:null})();
const SKEY="openfloor.student";
let SS=(()=>{try{return JSON.parse(localStorage.getItem(SKEY))||{}}catch(e){return {}}})();
function saveSS(){try{localStorage.setItem(SKEY,JSON.stringify(SS))}catch(e){}}
function stopState(){const [b,seed,th]=STUDENT.arg.split("-");if(!SS.stop||SS.stop.seed!==seed)SS.stop={seed,th:th||"",b:/^[abc]$/.test(b)?b:"b",n:1,rounds:{}};const st=SS.stop;st.rounds[st.n]=st.rounds[st.n]||{ans:[],locked:false,marks:[]};return st}
function gramState(){const [t,seed]=STUDENT.arg.split("-"),key=t+"-"+seed;if(!GT[t])return null;if(!SS.gram||SS.gram.key!==key)SS.gram={key,t,seed,i:0,res:[],typed:[]};return SS.gram}
function renderStudent(){beforePaint();renderStudentCore();afterPaint()}
function renderStudentCore(){
  ["hub","game","summary"].forEach(id=>$("#"+id).hidden=true);
  topoAluno();
  const el=$("#student"); el.hidden=false; let h="";
  if(STUDENT.kind==="stop"){const st=stopState(),R=st.rounds[st.n],{letter,cats}=stopRound(st.seed,st.b,st.n,st.th);
    const tot=r=>r.marks.reduce((x,m)=>x+(m||0),0), grand=Object.values(st.rounds).reduce((x,r)=>x+tot(r),0);
    h=`<section class="panel sphead"><div class="field"><span class="eyebrow">STOP! · match your teacher's round</span>
        <div class="roundnav"><button class="btn" data-sact="prev" aria-label="Previous round" ${st.n>1?"":"disabled"}>‹</button><b class="disp">Round ${st.n}</b><button class="btn" data-sact="next" aria-label="Next round">›</button></div></div>
      <div class="octa sm"><span class="disp">${letter}</span></div></section>
      <p class="hint">Write one word that starts with <b>${letter}</b> for each category. Finished? Shout STOP!</p>
      <div class="sform">${cats.map((c,i)=>`<div class="srow"><label class="eyebrow" for="sa${i}">${esc(c)}</label><input class="sinput" id="sa${i}" data-sin="${i}" value="${esc(R.ans[i]||"")}" ${R.locked?"disabled":""} autocomplete="off" autocapitalize="characters" spellcheck="false">
        ${R.locked?`<div class="m3">${[10,5,0].map(v=>`<button type="button" class="pill" data-sact="mark" data-i="${i}" data-v="${v}" aria-pressed="${R.marks[i]===v}">${v}</button>`).join("")}</div>`:""}</div>`).join("")}</div>
      ${R.locked?`<section class="panel sptotal"><span class="eyebrow">This round</span><b class="disp">${tot(R)}</b><span class="hint">Tap 10 (unique), 5 (same as someone) or 0 for each answer while the class checks. Total for all rounds: ${grand}</span></section>`
        :`<button class="stopbtn disp wide" data-sact="stop">STOP!</button>`}`;
  }
  if(STUDENT.kind==="gram"){const g=gramState();
    if(!g)h=`<section class="panel"><p>This link is not valid. Ask your teacher for a new one.</p></section>`;
    else{const T0=GT[g.t],order=gramOrder(g.t,g.seed),n=order.length,score=g.res.filter(Boolean).length;
      if(g.i>=n) h=`<section class="panel sptotal"><span class="eyebrow">${esc(T0.name)} · finished</span><b class="disp">${score} / ${n}</b><span class="hint">Show this to your teacher.</span><button class="btn play" data-sact="gagain">Try again</button></section>`;
      else{const [sent,hint,ans]=T0.items[order[g.i]],parts=sent.split("___"),done=g.res[g.i]!==undefined;
        h=`<div class="hud"><span class="tag">${esc(T0.name)} · ${T0.lvl}</span><span class="tag">${g.i+1} / ${n} · ${score} correct</span></div>
        <div class="prog">${order.map((_,i)=>`<i class="${i<g.i?"on":""}"></i>`).join("")}</div>
        <article class="qcard" style="--tc:#FDE68A"><div class="qbody"><p class="question gramq">${esc(parts[0])}<span class="gap${done?" filled":""}">${done?esc(ans[0]):"?"}</span>${esc(parts[1]||"")}</p>${hintChip(hint)}
          <label class="eyebrow" for="gin">Your answer</label><input class="sinput" id="gin" value="${esc(g.typed[g.i]||"")}" ${done?"disabled":""} autocomplete="off" autocapitalize="off" spellcheck="false">
          ${done?`<div class="banner ${g.res[g.i]?"okb":"nob"}"><span class="disp">${g.res[g.i]?"Correct!":"Not quite"}</span><span>${g.res[g.i]?"":`Answer: ${esc(ans.join(" / "))}`}</span></div>`:""}</div></article>
        <div class="actions"><span class="spacer"></span>${done?`<button class="btn play" data-sact="gnext">${g.i<n-1?"Next ›":"See score ›"}</button>`:`<button class="btn gold" data-sact="gcheck">Check</button>`}</div>`}}
  }
  if(STUDENT.kind==="case"){const c=CASES.A.concat(CASES.B,CASES.C||[]).find(x=>x.id===STUDENT.arg);
    if(!c)h=`<section class="panel"><p>This case was not found. Ask your teacher for a new link.</p></section>`;
    else h=`<article class="qcard" style="--tc:#F5D0A9"><div class="qhead"><span class="tbadge">${icon("magnifier")}Case file</span><span class="topic">${esc(c.title)}</span></div><div class="qbody"><p class="question casei">${esc(c.intro)}</p></div></article>
      <div class="suspects">${c.sus.map(x=>`<div class="suspect"><span class="sav disp">${esc(x.n.replace(/^(Mr\.|Professor) /,"")[0])}</span><b>${esc(x.n)}</b><span class="hint">${esc(x.role)}</span><p>“${esc(x.q)}”</p></div>`).join("")}</div>
      <section class="panel field"><label class="eyebrow" for="snote">My notes</label><textarea class="sinput" id="snote" rows="5" placeholder="Who is lying? Why?">${esc((SS.notes||{})[c.id]||"")}</textarea>
      <span class="hint">The clues appear on your teacher's screen.</span></section>`;
  }
  if(V6_KINDS.includes(STUDENT.kind))h=studentV6();
  if(STUDENT.kind==="hot")h=studentHot(STUDENT.arg);
  el.innerHTML=h;
}
function studentAct(a,d){
  if(a==="som"){S.mute=!S.mute;save();toca("toque");topoAluno();return}
  if(V6_KINDS.includes(STUDENT.kind)){studentActV6(a,d);return}
  if(STUDENT.kind==="stop"){const st=stopState(),R=st.rounds[st.n];
    if(a==="stop"){R.locked=true;tone(300,.3,.3,"square");fx.flash("STOP!")}
    if(a==="mark")R.marks[+d.i]=+d.v;
    if(a==="next")st.n++;
    if(a==="prev"&&st.n>1)st.n--;}
  if(STUDENT.kind==="gram"){const g=gramState();if(!g)return;const T0=GT[g.t],order=gramOrder(g.t,g.seed);
    if(a==="gcheck"){const v=$("#gin").value;g.typed[g.i]=v;const ok=T0.items[order[g.i]][2].some(x=>norm(x)===norm(v));g.res[g.i]=ok;fxR(ok,"Correct!","Not quite","Answer: "+T0.items[order[g.i]][2][0])}
    if(a==="gnext")g.i++;
    if(a==="gagain"){g.i=0;g.res=[];g.typed=[]}}
  saveSS();renderStudent();
  if(a==="gnext"){const i=$("#gin");if(i)i.focus()}
}

const CREDITS=/*CREDITS*/{"gisele":{"credit":"Tiago Chediak","lic":"CC BY 2.0","file":"https://commons.wikimedia.org/wiki/File:Gisele_Bundchen2.jpg"},"shakira":{"credit":"Junta de Andalucía","lic":"CC BY-SA 2.0","file":"https://commons.wikimedia.org/wiki/File:2023-11-16_Gala_de_los_Latin_Grammy%2C_03_%28cropped%2902.jpg"},"taylor":{"credit":"iHeartRadioCA","lic":"CC BY 3.0","file":"https://commons.wikimedia.org/wiki/File:Taylor_Swift_at_the_2023_MTV_Video_Music_Awards_%283%29.png"},"pele":{"credit":"Unknown author","lic":"Public domain","file":"https://commons.wikimedia.org/wiki/File:Pele_con_brasil_%28cropped%29.jpg"},"senna":{"credit":"Instituto Ayrton Senna derivative w","lic":"CC BY 2.0","file":"https://commons.wikimedia.org/wiki/File:Ayrton_Senna_Pesawat_RC_Cropped.jpg"},"messi":{"credit":"Bryan Berlin","lic":"CC BY-SA 4.0","file":"https://commons.wikimedia.org/wiki/File:Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg"},"anitta":{"credit":"Attractive Mindset","lic":"CC BY 3.0","file":"https://commons.wikimedia.org/wiki/File:Anitta_for_Attractive_Mindset_podcast_02.jpg"},"neymar":{"credit":"Bryan Berlin","lic":"CC BY-SA 4.0","file":"https://commons.wikimedia.org/wiki/File:Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg"},"ronaldo":{"credit":"Bryan Berlin","lic":"CC BY-SA 4.0","file":"https://commons.wikimedia.org/wiki/File:Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg"},"beyonce":{"credit":"Raph_PH","lic":"CC BY 2.0","file":"https://commons.wikimedia.org/wiki/File:Beyonc%C3%A9_-_Tottenham_Hotspur_Stadium_-_1st_June_2023_%2810_of_118%29_%2852946364598%29_%28best_crop%29.jpg"},"mj":{"credit":"Matthew Rolston; Distributed by Epic Records","lic":"Public domain","file":"https://commons.wikimedia.org/wiki/File:Michael_Jackson_1983_%283x4_cropped%29_%28contrast%29.jpg"},"curie":{"credit":"Henri Manuel","lic":"Public domain","file":"https://commons.wikimedia.org/wiki/File:Marie_Curie_c._1920s.jpg"},"dumont":{"credit":"Zaida Ben-Yusuf / Adam Cuerden","lic":"Public domain","file":"https://commons.wikimedia.org/wiki/File:Alberto_Santos-Dumont_by_Zaida_Ben-Yusuf.jpg"},"frida":{"credit":"Guillermo Kahlo","lic":"Public domain","file":"https://commons.wikimedia.org/wiki/File:Frida_Kahlo%2C_by_Guillermo_Kahlo.jpg"},"jobs":{"credit":"Matthew Yohe","lic":"CC BY-SA 3.0","file":"https://commons.wikimedia.org/wiki/File:Steve_Jobs_Headshot_2010_%28cropped_4%29.jpg"},"rebeca":{"credit":"Sarah Ladot","lic":"CC BY-SA 4.0","file":"https://commons.wikimedia.org/wiki/File:Rebeca_Andrade_in_2023.jpg"},"marta":{"credit":"Hameltion","lic":"CC BY-SA 4.0","file":"https://commons.wikimedia.org/wiki/File:NC_Courage_vs_Orlando_Pride_%28Jun_2024%29_073_%28cropped%29.jpg"},"ivete":{"credit":"Multishow","lic":"CC BY 3.0","file":"https://commons.wikimedia.org/wiki/File:Ivete_Sangalo_%28Jul_2024%29.png"},"graham":{"credit":"Warren K. Leffler","lic":"Public domain","file":"https://commons.wikimedia.org/wiki/File:Billy_Graham_bw_photo%2C_April_11%2C_1966.jpg"},"tomlin":{"credit":"Charliehooks","lic":"CC BY-SA 4.0","file":"https://commons.wikimedia.org/wiki/File:030422_ChrisTomlin_08_2156.jpg"},"daigle":{"credit":"Justin Higuchi","lic":"CC BY 2.0","file":"https://commons.wikimedia.org/wiki/File:Lauren_Daigle_%40_The_Novo_05_11_2023_%2853048053550%29.jpg"},"franklin":{"credit":"CL Holly","lic":"CC BY 2.0","file":"https://commons.wikimedia.org/wiki/File:Kirk_Franklin_at_JoyFest_%2717_%28cropped%29.jpg"},"lecrae":{"credit":"Bebrophy","lic":"CC BY-SA 4.0","file":"https://commons.wikimedia.org/wiki/File:Lecrae_2.jpg"},"tobymac":{"credit":"Webgirljess","lic":"CC BY-SA 4.0","file":"https://commons.wikimedia.org/wiki/File:TobyMac_in_Concert.jpg"},"mwsmith":{"credit":"Gage Skidmore","lic":"CC BY-SA 3.0","file":"https://commons.wikimedia.org/wiki/File:Michael_W._Smith_by_Gage_Skidmore.jpg"},"amygrant":{"credit":"Angela George","lic":"CC BY-SA 3.0","file":"https://commons.wikimedia.org/wiki/File:AmyGrantHWOFSept2012.jpg"},"cecewinans":{"credit":"Pastorflex","lic":"CC BY-SA 3.0","file":"https://commons.wikimedia.org/wiki/File:Cece_Winans_%28cropped%29.jpg"},"wickham":{"credit":"Gage Skidmore","lic":"CC BY 4.0","file":"https://commons.wikimedia.org/wiki/File:Phil_Wickham_by_Gage_Skidmore.jpg"},"brandonlake":{"credit":"Gage Skidmore","lic":"CC BY 4.0","file":"https://commons.wikimedia.org/wiki/File:Brandon_Lake_by_Gage_Skidmore.jpg"},"tasha":{"credit":"robbiesaurus","lic":"CC BY-SA 2.0","file":"https://commons.wikimedia.org/wiki/File:Tasha_Cobbs.jpg"},"karijobe":{"credit":"Gage Skidmore","lic":"CC BY 4.0","file":"https://commons.wikimedia.org/wiki/File:Kari_Jobe_by_Gage_Skidmore.jpg"},"lucado":{"credit":"Official Proverbs 31 Ministries","lic":"CC BY 3.0","file":"https://commons.wikimedia.org/wiki/File:Max_Lucado_-_November_2019.jpg"},"caine":{"credit":"Ccoffice","lic":"CC BY-SA 4.0","file":"https://commons.wikimedia.org/wiki/File:Christine_Caine_%283x4_cropped%29.jpg"},"vujicic":{"credit":"Gage Skidmore from Surprise, AZ, United States of America","lic":"CC BY-SA 2.0","file":"https://commons.wikimedia.org/wiki/File:Nick_Vujicic_%2851770686466%29_%28cropped%29.jpg"},"zschech":{"credit":"Hillsfan","lic":"CC BY-SA 3.0","file":"https://commons.wikimedia.org/wiki/File:DarleneZschech2.jpg"},"joelhouston":{"credit":"Wikimedia Commons","lic":"Public domain","file":"https://commons.wikimedia.org/wiki/File:Joel_Houston_UNITED_LIVE.jpg"},"redman":{"credit":"Andy Hutchison","lic":"CC BY-SA 4.0","file":"https://commons.wikimedia.org/wiki/File:Matt_Redman_2019.jpg"},"gumbel":{"credit":"David Castor ( dcastor )","lic":"Public domain","file":"https://commons.wikimedia.org/wiki/File:Nicky_Gumbel.jpg"},"cslewis":{"credit":".mw-parser-output…","lic":"Public domain","file":"https://commons.wikimedia.org/wiki/File:CS_Lewis_photo_on_dust_jacket.jpg"},"stott":{"credit":"Photo owned by Langham Partnership International (…","lic":"CC BY 3.0","file":"https://commons.wikimedia.org/wiki/File:John_stott.jpg"},"tenboom":{"credit":"Unknown photographer","lic":"Public domain","file":"https://commons.wikimedia.org/wiki/File:CorrieTenBoom.jpg"},"luther":{"credit":".mw-parser-output…","lic":"Public domain","file":"https://commons.wikimedia.org/wiki/File:Lucas_Cranach_d.%C3%84._-_Martin_Luther%2C_1528_%28Veste_Coburg%29.jpg"},"alinebarros":{"credit":"Ana Perugini from Hortolândia, Brasil","lic":"CC BY 2.0","file":"https://commons.wikimedia.org/wiki/File:Hortol%C3%A2ndia_2013-10-19_-_Primeira_festa_do_Migrante_em_Hortol%C3%A2ndia_-_Cantora_Gospel_Aline_Barros_%287%29_%2810576982324%29.jpg"},"andersonfreire":{"credit":"Vovô Raul Gil","lic":"CC BY 3.0","file":"https://commons.wikimedia.org/wiki/File:Anderson_Freire_no_Programa_Raul_Gil_em_2018.png"},"gabrielarocha":{"credit":"Prefeitura de Olinda","lic":"CC BY 2.0","file":"https://commons.wikimedia.org/wiki/File:Festival_Alterna_Olinda_2020_-_41_%28cropped%29.jpg"},"brunakarla":{"credit":"Portal Arts News TV","lic":"CC BY 3.0","file":"https://commons.wikimedia.org/wiki/File:Bruna_Karla_2019.jpg"},"cassiane":{"credit":"WillDavid","lic":"CC BY-SA 4.0","file":"https://commons.wikimedia.org/wiki/File:Cassiane_%28cropped%29.png"},"anapaula":{"credit":"Leanndrofilho","lic":"CC BY-SA 4.0","file":"https://commons.wikimedia.org/wiki/File:Ana_Paula_Valad%C3%A3o_-_N%C3%A3o_Ficou_Assim.jpg"},"kaka":{"credit":"Евгений Асмолов","lic":"CC BY-SA 3.0","file":"https://commons.wikimedia.org/wiki/File:Kak%C3%A1_visited_Stadium_St._Petersburg.jpg"}}/*END*/;
/* ---------- famous people, flashcards, picture builder ---------- */
// [id, name, job, from, aliases, clues (first person), fact, sentences [topic, sentence]]
const CELEBS=[
["taylor","Taylor Swift","Singer-songwriter","USA",["taylor","swift"],["I'm a singer and I write my own songs.","I was born in the USA in 1989.","I started my career singing country music.","My fans are called Swifties.","My Eras Tour became the highest-grossing concert tour in history."],"Taylor Swift is an American singer-songwriter. She started in country music and became one of the biggest pop stars in the world.",[["sp","Taylor Swift writes her own songs."],["past","She started her career in country music."],["pp","She has won many Grammy Awards."],["pass","Her songs are streamed all over the world."]]],
["neymar","Neymar","Footballer","Brazil",["neymar","neymar jr"],["I'm a footballer.","I was born in São Paulo state in 1992.","I started my career at Santos.","I played for Barcelona and Paris Saint-Germain.","I often wear the number 10 shirt for Brazil."],"Neymar is a Brazilian footballer. He played for Santos, Barcelona and Paris Saint-Germain.",[["sp","Neymar plays football for Brazil."],["past","He played for Barcelona in Spain."],["pp","He has scored many goals for Brazil."],["sup","He is one of the most famous Brazilian players."]]],
["messi","Lionel Messi","Footballer","Argentina",["messi","leo messi"],["I'm a footballer.","I was born in Rosario, Argentina, in 1987.","I played for Barcelona for many years.","I won the World Cup in 2022.","I have won the Ballon d'Or eight times."],"Lionel Messi is an Argentine footballer. He won the World Cup with Argentina in 2022.",[["sp","Messi plays football for Argentina."],["past","He won the World Cup in 2022."],["pp","He has won the Ballon d'Or eight times."]]],
["ronaldo","Cristiano Ronaldo","Footballer","Portugal",["ronaldo","cristiano","cr7"],["I'm a footballer.","I was born on the island of Madeira in 1985.","I played for Manchester United and Real Madrid.","People call me CR7.","I won the European Championship with Portugal in 2016."],"Cristiano Ronaldo is a Portuguese footballer known as CR7.",[["sp","Cristiano Ronaldo comes from Portugal."],["past","He played for Real Madrid for nine years."],["pp","He has scored more than 900 goals in his career."]]],
["pele","Pelé","Footballer","Brazil",["pele","edson arantes do nascimento"],["I was a footballer.","I was born in Minas Gerais in 1940.","I played for Santos for almost twenty years.","I won three World Cups with Brazil.","People called me the King of Football."],"Pelé was a Brazilian footballer. He won three World Cups with Brazil.",[["past","Pelé won three World Cups with Brazil."],["pass","He was called the King of Football."],["sup","He was one of the greatest players of all time."]]],
["anitta","Anitta","Singer","Brazil",["anitta"],["I'm a singer.","I was born in Rio de Janeiro in 1993.","I sing in Portuguese, Spanish and English.","My song 'Show das Poderosas' made me famous.","In 2022, my song 'Envolver' reached number one on Spotify's global chart."],"Anitta is a Brazilian singer. She sings in Portuguese, Spanish and English.",[["sp","Anitta sings in three languages."],["past","She became famous in 2013."],["pp","She has performed all over the world."]]],
["gisele","Gisele Bündchen","Model","Brazil",["gisele","gisele bundchen","bundchen"],["I'm a model.","I was born in Rio Grande do Sul in 1980.","I started modelling when I was a teenager.","I was one of the highest-paid models in the world.","I walked for Victoria's Secret for many years."],"Gisele Bündchen is a Brazilian supermodel.",[["past","She started modelling as a teenager."],["sup","She was one of the highest-paid models in the world."],["pp","She has appeared on many magazine covers."]]],
["senna","Ayrton Senna","Racing driver","Brazil",["senna","ayrton"],["I was a racing driver.","I was born in São Paulo in 1960.","I raced in Formula 1.","I won the world championship three times.","I drove for McLaren."],"Ayrton Senna was a Brazilian Formula 1 driver and a three-time world champion.",[["past","Ayrton Senna won three Formula 1 world championships."],["pass","He is remembered as one of the greatest drivers ever."]]],
["einstein","Albert Einstein","Scientist","Germany",["einstein","albert"],["I was a scientist.","I was born in Germany in 1879.","My most famous equation is E = mc².","I developed the theory of relativity.","I won the Nobel Prize in Physics in 1921."],"Albert Einstein was a physicist who developed the theory of relativity.",[["past","Einstein developed the theory of relativity."],["pass","The Nobel Prize in Physics was given to him in 1921."],["sup","He is one of the most famous scientists in history."]]],
["beyonce","Beyoncé","Singer","USA",["beyonce"],["I'm a singer.","I was born in Houston, Texas, in 1981.","I started in a girl group called Destiny's Child.","One of my famous songs is 'Single Ladies'.","I have won more Grammy Awards than any other artist."],"Beyoncé is an American singer who started her career in Destiny's Child.",[["sp","Beyoncé sings and dances in her shows."],["past","She started her career in Destiny's Child."],["pp","She has won more Grammys than any other artist."]]],
["shakira","Shakira","Singer","Colombia",["shakira"],["I'm a singer.","I was born in Colombia in 1977.","One of my famous songs is 'Hips Don't Lie'.","I sang 'Waka Waka' for the 2010 World Cup.","I sing in Spanish and English."],"Shakira is a Colombian singer. She sang 'Waka Waka' for the 2010 World Cup.",[["sp","Shakira sings in Spanish and English."],["past","She sang the official song of the 2010 World Cup."],["pass","Her songs are known all over the world."]]],
["mj","Michael Jackson","Singer and dancer","USA",["michael jackson","jackson","mj"],["I was a singer and dancer.","I was born in the USA in 1958.","I started singing with my brothers in the Jackson 5.","My album 'Thriller' is the best-selling album of all time.","I made the moonwalk famous."],"Michael Jackson was an American singer known as the King of Pop.",[["past","Michael Jackson made the moonwalk famous."],["sup","'Thriller' is the best-selling album of all time."],["pass","He was called the King of Pop."]]],
["serena","Serena Williams","Tennis player","USA",["serena","williams"],["I'm a tennis player.","I was born in the USA in 1981.","My sister Venus is also a tennis champion.","I won 23 Grand Slam singles titles.","I retired from tennis in 2022."],"Serena Williams is an American tennis champion with 23 Grand Slam singles titles.",[["sp","Serena Williams has a sister who also plays tennis."],["past","She won 23 Grand Slam singles titles."],["comp","She won more Grand Slam titles than her sister."]]],
["bolt","Usain Bolt","Sprinter","Jamaica",["bolt","usain"],["I was a sprinter.","I was born in Jamaica in 1986.","I won eight Olympic gold medals.","I ran 100 metres in 9.58 seconds.","My famous pose looks like a lightning bolt."],"Usain Bolt is a Jamaican sprinter. He is the fastest man in history.",[["sup","Usain Bolt is the fastest man in history."],["past","He ran 100 metres in 9.58 seconds in 2009."],["comp","He was faster than every other runner of his time."],["pp","Nobody has broken his 100-metre world record."]]],
["curie","Marie Curie","Scientist","Poland",["curie","marie"],["I was a scientist.","I was born in Poland in 1867.","I studied radioactivity.","I discovered two new elements: polonium and radium.","I was the first woman to win a Nobel Prize."],"Marie Curie was a scientist and the first person to win Nobel Prizes in two different sciences.",[["past","Marie Curie discovered polonium and radium."],["pass","She was awarded two Nobel Prizes."]]],
["dumont","Santos-Dumont","Inventor and pilot","Brazil",["santos dumont","dumont","alberto santos dumont"],["I was an inventor and pilot.","I was born in Minas Gerais in 1873.","I lived in Paris for many years.","In 1906, I flew my plane, the 14-bis, in Paris.","Some people say I helped make the wristwatch popular."],"Alberto Santos-Dumont was a Brazilian aviation pioneer who flew the 14-bis in Paris in 1906.",[["past","Santos-Dumont flew the 14-bis in Paris in 1906."],["pass","The 14-bis was built by Santos-Dumont."]]],
["frida","Frida Kahlo","Painter","Mexico",["frida","kahlo"],["I was a painter.","I was born in Mexico City in 1907.","I painted many self-portraits.","My house in Mexico City is called the Blue House.","I was married to the painter Diego Rivera."],"Frida Kahlo was a Mexican painter famous for her self-portraits.",[["past","Frida Kahlo painted many self-portraits."],["pass","Her paintings are shown in museums around the world."]]],
["jobs","Steve Jobs","Businessman","USA",["steve jobs","jobs"],["I was a businessman and inventor.","I was born in San Francisco in 1955.","I started a company in a garage with my friend Steve Wozniak.","I presented the first iPhone in 2007.","My company's logo is an apple."],"Steve Jobs co-founded Apple and presented the first iPhone in 2007.",[["past","Steve Jobs co-founded Apple in 1976."],["pass","The first iPhone was presented in 2007."]]],
["emma","Emma Watson","Actress","United Kingdom",["emma","watson","hermione"],["I'm an actress.","I was born in Paris in 1990, but I grew up in England.","I played Hermione Granger.","I acted in all eight Harry Potter films.","I studied English literature at university."],"Emma Watson is a British actress who played Hermione in the Harry Potter films.",[["past","Emma Watson played Hermione in Harry Potter."],["pp","She has worked for women's rights with the United Nations."]]],
["ed","Ed Sheeran","Singer","United Kingdom",["ed sheeran","sheeran"],["I'm a singer.","I was born in England in 1991.","I usually play the guitar on stage.","One of my biggest hits is 'Shape of You'.","I often perform alone with a loop pedal."],"Ed Sheeran is a British singer-songwriter famous for 'Shape of You'.",[["sp","Ed Sheeran plays the guitar."],["past","He released 'Shape of You' in 2017."],["pass","'Shape of You' was streamed billions of times."]]],
["adele","Adele","Singer","United Kingdom",["adele"],["I'm a singer.","I was born in London in 1988.","One of my famous songs is 'Someone Like You'.","My song 'Hello' starts with the words 'Hello, it's me'.","My album names are numbers: 19, 21, 25 and 30."],"Adele is a British singer known for powerful ballads like 'Hello'.",[["sp","Adele sings emotional songs."],["past","She released 'Hello' in 2015."],["pp","She has sold millions of albums."]]],
["rebeca","Rebeca Andrade","Gymnast","Brazil",["rebeca","andrade"],["I'm a gymnast.","I was born in Guarulhos, São Paulo, in 1999.","I won an Olympic gold medal in Tokyo.","I won another gold medal in Paris in 2024.","I'm the Brazilian athlete with the most Olympic medals."],"Rebeca Andrade is a Brazilian gymnast and Olympic champion.",[["past","Rebeca Andrade won a gold medal in Paris in 2024."],["sup","She is the Brazilian athlete with the most Olympic medals."],["pp","She has won six Olympic medals."]]],
["marta","Marta","Footballer","Brazil",["marta","marta vieira"],["I'm a footballer.","I was born in Alagoas in 1986.","I was named FIFA World Player of the Year six times.","I have scored more World Cup goals than any other player, man or woman.","I have played for Brazil in six World Cups."],"Marta is a Brazilian footballer, six times FIFA World Player of the Year.",[["pass","Marta was named World Player of the Year six times."],["pp","She has scored 17 goals at World Cups."],["sup","She is the top scorer in World Cup history."]]],
["mlk","Martin Luther King Jr.","Pastor and activist","USA",["martin luther king","luther king","mlk","king"],["I was a pastor.","I was born in Atlanta, USA, in 1929.","I fought for civil rights with peaceful protests.","In 1963, I gave a famous speech: 'I have a dream'.","I won the Nobel Peace Prize in 1964."],"Martin Luther King Jr. was an American pastor and civil rights leader.",[["past","Martin Luther King Jr. gave the 'I Have a Dream' speech in 1963."],["pass","He was awarded the Nobel Peace Prize in 1964."]]],
["zendaya","Zendaya","Actress and singer","USA",["zendaya"],["I'm an actress and singer.","I was born in California in 1996.","I started my career on Disney Channel.","I played MJ in the Spider-Man films.","I also act in 'Euphoria' and 'Dune'."],"Zendaya is an American actress known for Spider-Man, Euphoria and Dune.",[["past","Zendaya started her career on Disney Channel."],["pp","She has won two Emmy Awards."]]],
["ivete","Ivete Sangalo","Singer","Brazil",["ivete","sangalo"],["I'm a singer.","I was born in Bahia in 1972.","I was the lead singer of Banda Eva.","I'm famous for singing at Carnival in Salvador.","My style of music is called axé."],"Ivete Sangalo is a Brazilian singer, famous for axé music and Carnival in Salvador.",[["sp","Ivete Sangalo sings axé music."],["past","She started her career in Banda Eva."]]]
].map(r=>({id:r[0],n:r[1],job:r[2],from:r[3],a:r[4],c:r[5],f:r[6],s:r[7],g:["general"]}));
// more famous people. Last field: groups (general, gospel)
const MORE_PEOPLE=[
["graham","Billy Graham","Evangelist","USA",["billy graham","graham"],["I was a preacher.","I was born in North Carolina, USA, in 1918.","I preached to millions of people in stadiums around the world.","I met many American presidents.","People called me 'America's pastor'."],"Billy Graham was an American evangelist who preached to millions of people around the world.",[["past","Billy Graham preached in stadiums all over the world."],["pass","He was known as America's pastor."],["sup","He was one of the most famous preachers of the 20th century."]],["gospel"]],
["tomlin","Chris Tomlin","Worship leader","USA",["tomlin","chris tomlin"],["I'm a worship leader and songwriter.","I was born in Texas in 1972.","I wrote 'How Great Is Our God'.","I also recorded 'Good Good Father'.","Churches around the world sing my songs every Sunday."],"Chris Tomlin is an American worship leader known for songs like 'How Great Is Our God'.",[["sp","Churches all over the world sing Chris Tomlin's songs."],["past","He wrote 'How Great Is Our God'."],["pp","He has written many famous worship songs."]],["gospel"]],
["daigle","Lauren Daigle","Christian singer","USA",["lauren daigle","daigle"],["I'm a Christian singer.","I was born in Louisiana, USA, in 1991.","One of my famous songs is 'You Say'.","I have won two Grammy Awards.","People love my deep, soulful voice."],"Lauren Daigle is an American Christian singer famous for the song 'You Say'.",[["sp","Lauren Daigle sings Christian pop music."],["past","She released 'You Say' in 2018."],["pp","She has won two Grammy Awards."]],["gospel"]],
["franklin","Kirk Franklin","Gospel musician","USA",["kirk franklin","franklin"],["I'm a gospel singer, songwriter and choir director.","I was born in Texas in 1970.","I mix gospel with hip-hop and R&B.","One of my famous songs is 'Stomp'.","I have won many Grammy Awards."],"Kirk Franklin is an American gospel musician who mixes gospel with hip-hop and R&B.",[["sp","Kirk Franklin mixes gospel with hip-hop."],["pp","He has won many Grammy Awards."],["past","He became famous in the 1990s."]],["gospel"]],
["lecrae","Lecrae","Christian rapper","USA",["lecrae"],["I'm a rapper.","I was born in Houston, Texas, in 1979.","My music talks about faith and real life.","My album 'Gravity' won a Grammy.","I co-founded a record label called Reach Records."],"Lecrae is an American Christian rapper. His album 'Gravity' won a Grammy.",[["sp","Lecrae raps about faith and real life."],["past","He co-founded Reach Records."],["pass","His album 'Gravity' was awarded a Grammy."]],["gospel"]],
["tobymac","TobyMac","Christian singer and rapper","USA",["tobymac","toby mac"],["I'm a Christian singer and rapper.","I was born in Virginia, USA, in 1964.","I was a member of the band DC Talk.","My real first name is Kevin.","I have made many solo albums since 2001."],"TobyMac is an American Christian singer and rapper who started in the band DC Talk.",[["past","TobyMac was a member of DC Talk."],["sp","He sings and raps about his faith."]],["gospel"]],
["mwsmith","Michael W. Smith","Christian singer and pianist","USA",["michael w smith","michael smith"],["I'm a Christian singer and pianist.","I was born in West Virginia, USA, in 1957.","One of my famous songs is 'Friends'.","In 2001, I recorded an album called 'Worship'.","I have sold millions of albums."],"Michael W. Smith is an American Christian singer, songwriter and pianist.",[["past","Michael W. Smith recorded the album 'Worship' in 2001."],["pp","He has sold millions of albums."]],["gospel"]],
["amygrant","Amy Grant","Singer","USA",["amy grant","grant"],["I'm a singer.","I was born in Georgia, USA, in 1960.","People call me the 'Queen of Christian Pop'.","My song 'Baby Baby' was a big pop hit in 1991.","I'm married to country singer Vince Gill."],"Amy Grant is an American singer known as the Queen of Christian Pop.",[["past","Amy Grant had a pop hit with 'Baby Baby' in 1991."],["pass","She is called the Queen of Christian Pop."]],["gospel"]],
["cecewinans","CeCe Winans","Gospel singer","USA",["cece winans","winans"],["I'm a gospel singer.","I was born in Detroit, USA, in 1964.","I come from a big musical family.","In 2021, I recorded 'Goodness of God'.","I have won more than ten Grammy Awards."],"CeCe Winans is an American gospel singer from a famous musical family in Detroit.",[["pp","CeCe Winans has won many Grammy Awards."],["past","She recorded 'Goodness of God' in 2021."]],["gospel"]],
["wickham","Phil Wickham","Worship singer","USA",["phil wickham","wickham"],["I'm a worship singer and songwriter.","I was born in California in 1984.","One of my famous songs is 'This Is Amazing Grace'.","Another one is 'Battle Belongs'.","I also sing 'House of the Lord'."],"Phil Wickham is an American worship singer known for 'This Is Amazing Grace'.",[["sp","Phil Wickham writes worship songs."],["past","He released 'This Is Amazing Grace' in 2013."]],["gospel"]],
["brandonlake","Brandon Lake","Worship leader","USA",["brandon lake","lake"],["I'm a worship leader and singer.","I was born in South Carolina, USA, in 1990.","I have worked with Bethel Music and Maverick City Music.","One of my famous songs is 'Gratitude'.","Another big song of mine is 'Praise You Anywhere'."],"Brandon Lake is an American worship leader known for 'Gratitude' and 'Praise You Anywhere'.",[["sp","Brandon Lake leads worship."],["past","He released 'Gratitude' in 2022."]],["gospel"]],
["tasha","Tasha Cobbs Leonard","Gospel singer","USA",["tasha cobbs","tasha cobbs leonard","tasha"],["I'm a gospel singer and worship leader.","I was born in Georgia, USA, in 1981.","One of my famous songs is 'Break Every Chain'.","'Break Every Chain' won a Grammy.","I have a very powerful voice."],"Tasha Cobbs Leonard is an American gospel singer famous for 'Break Every Chain'.",[["past","Tasha Cobbs Leonard won a Grammy for 'Break Every Chain'."],["sp","She sings powerful gospel songs."]],["gospel"]],
["karijobe","Kari Jobe","Worship singer","USA",["kari jobe","jobe"],["I'm a worship singer.","I was born in Texas in 1981.","I sang 'The Blessing' with my husband, Cody Carnes.","I have won Dove Awards.","I often lead worship at big conferences."],"Kari Jobe is an American worship singer who sang 'The Blessing' with her husband, Cody Carnes.",[["past","Kari Jobe recorded 'The Blessing' in 2020."],["sp","She sings worship songs with her husband."]],["gospel"]],
["lucado","Max Lucado","Pastor and author","USA",["max lucado","lucado"],["I'm a pastor and writer.","I was born in Texas in 1955.","I was a pastor in San Antonio for many years.","I wrote the children's book 'You Are Special'.","My books have sold millions of copies."],"Max Lucado is an American pastor and best-selling Christian author.",[["pp","Max Lucado has sold millions of books."],["past","He wrote 'You Are Special' for children."]],["gospel"]],
["warren","Rick Warren","Pastor and author","USA",["rick warren","warren"],["I'm a pastor and author.","I was born in California in 1954.","I started Saddleback Church.","My book 'The Purpose Driven Life' sold millions of copies.","I retired as senior pastor in 2022."],"Rick Warren is an American pastor who founded Saddleback Church and wrote 'The Purpose Driven Life'.",[["past","Rick Warren founded Saddleback Church."],["pass","'The Purpose Driven Life' was read by millions of people."]],["gospel"]],
["jakes","T. D. Jakes","Pastor and author","USA",["td jakes","jakes","t d jakes"],["I'm a pastor and author.","I was born in West Virginia, USA, in 1957.","I lead The Potter's House, a big church in Dallas.","I have written many books and produced films.","My book 'Woman, Thou Art Loosed!' became a film."],"T. D. Jakes is an American pastor, author and film producer who leads The Potter's House in Dallas.",[["sp","T. D. Jakes leads a church in Dallas."],["pass","One of his books was made into a film."]],["gospel"]],
["caine","Christine Caine","Preacher and author","Australia",["christine caine","caine"],["I'm a preacher and author.","I was born in Sydney, Australia, in 1966.","I started A21, an organisation that fights human trafficking.","I speak at conferences all over the world.","I wrote the book 'Unstoppable'."],"Christine Caine is an Australian preacher and the founder of A21, which fights human trafficking.",[["past","Christine Caine started A21 in 2008."],["sp","She speaks at conferences around the world."]],["gospel"]],
["vujicic","Nick Vujicic","Evangelist and speaker","Australia",["nick vujicic","vujicic"],["I'm a speaker and evangelist.","I was born in Melbourne, Australia, in 1982.","I was born without arms and legs.","I started an organisation called Life Without Limbs.","I wrote the book 'Life Without Limits'."],"Nick Vujicic is an Australian evangelist born without arms and legs who shares a message of hope.",[["sp","Nick Vujicic travels the world to share hope."],["past","He wrote 'Life Without Limits'."]],["gospel"]],
["zschech","Darlene Zschech","Worship leader","Australia",["darlene zschech","zschech","darlene"],["I'm a worship leader and songwriter.","I was born in Brisbane, Australia, in 1965.","I led worship at Hillsong Church for many years.","I wrote the song 'Shout to the Lord'.","Churches in many countries sing 'Shout to the Lord'."],"Darlene Zschech is an Australian worship leader who wrote 'Shout to the Lord'.",[["past","Darlene Zschech wrote 'Shout to the Lord' in 1993."],["pass","'Shout to the Lord' is sung all over the world."]],["gospel"]],
["joelhouston","Joel Houston","Musician and songwriter","Australia",["joel houston","houston"],["I'm a musician and songwriter.","I was born in Sydney, Australia, in 1979.","I'm one of the leaders of Hillsong United.","I helped write the song 'Oceans (Where Feet May Fail)'.","My band has played in stadiums around the world."],"Joel Houston is an Australian songwriter and a leader of Hillsong United.",[["past","Joel Houston co-wrote the song 'Oceans'."],["sp","He leads the band Hillsong United."]],["gospel"]],
["redman","Matt Redman","Worship leader","United Kingdom",["matt redman","redman"],["I'm a worship leader and songwriter.","I was born in England in 1974.","I wrote 'The Heart of Worship'.","My song '10,000 Reasons (Bless the Lord)' won two Grammy Awards.","I wrote '10,000 Reasons' with Jonas Myrin."],"Matt Redman is an English worship leader who wrote '10,000 Reasons (Bless the Lord)'.",[["past","Matt Redman wrote 'The Heart of Worship'."],["pp","He has won Grammy Awards."],["pass","'10,000 Reasons' is sung in churches everywhere."]],["gospel"]],
["gumbel","Nicky Gumbel","Priest and teacher","United Kingdom",["nicky gumbel","gumbel"],["I'm a priest in the Church of England.","I was born in London in 1955.","I worked as a lawyer before I became a priest.","I made the Alpha Course famous around the world.","Millions of people have done Alpha."],"Nicky Gumbel is an English priest known around the world for the Alpha Course.",[["past","Nicky Gumbel worked as a lawyer before he became a priest."],["pp","Millions of people have done the Alpha Course."]],["gospel"]],
["cslewis","C. S. Lewis","Writer and professor","United Kingdom",["cs lewis","c s lewis","lewis"],["I was a writer and professor.","I was born in Belfast in 1898.","I taught at Oxford and Cambridge.","I wrote 'The Chronicles of Narnia'.","I also wrote 'Mere Christianity'."],"C. S. Lewis was a British writer who wrote The Chronicles of Narnia and Mere Christianity.",[["past","C. S. Lewis wrote The Chronicles of Narnia."],["pass","His books have been translated into many languages."]],["gospel"]],
["spurgeon","Charles Spurgeon","Preacher","United Kingdom",["spurgeon","charles spurgeon"],["I was a Baptist preacher.","I was born in England in 1834.","I preached in London for almost 40 years.","People called me 'the Prince of Preachers'.","My sermons were printed and read all over the world."],"Charles Spurgeon was an English Baptist preacher known as the Prince of Preachers.",[["pass","Spurgeon was called the Prince of Preachers."],["past","He preached in London for almost 40 years."]],["gospel"]],
["stott","John Stott","Pastor and theologian","United Kingdom",["john stott","stott"],["I was a pastor and theologian.","I was born in London in 1921.","I was a pastor at All Souls Church in London.","I wrote the book 'Basic Christianity'.","I helped write the Lausanne Covenant in 1974."],"John Stott was an English pastor and theologian who wrote 'Basic Christianity'.",[["past","John Stott wrote 'Basic Christianity'."]],["gospel"]],
["motherteresa","Mother Teresa","Nun and missionary","India",["mother teresa","teresa"],["I was a nun.","I was born in Skopje in 1910.","I worked with the poorest people in Calcutta, India.","I started the Missionaries of Charity.","I won the Nobel Peace Prize in 1979."],"Mother Teresa was a nun who served the poorest people in Calcutta and won the Nobel Peace Prize.",[["past","Mother Teresa helped the poor in Calcutta."],["pass","She was awarded the Nobel Peace Prize in 1979."]],["gospel"]],
["tenboom","Corrie ten Boom","Watchmaker and writer","Netherlands",["corrie ten boom","ten boom","corrie"],["I was a watchmaker.","I was born in the Netherlands in 1892.","During World War II, my family hid Jewish people in our house.","I survived a concentration camp.","I wrote the book 'The Hiding Place'."],"Corrie ten Boom was a Dutch Christian who helped Jewish people hide during World War II.",[["past","Corrie ten Boom hid Jewish people in her house."],["pass","Her story was told in 'The Hiding Place'."]],["gospel"]],
["luther","Martin Luther","Reformer","Germany",["martin luther","luther"],["I was a monk and a teacher.","I was born in Germany in 1483.","In 1517, I wrote the 95 Theses.","I translated the Bible into German.","My ideas started the Protestant Reformation."],"Martin Luther was a German monk whose ideas started the Protestant Reformation.",[["past","Martin Luther wrote the 95 Theses in 1517."],["pass","The Bible was translated into German by Martin Luther."]],["gospel"]],
["alinebarros","Aline Barros","Gospel singer","Brazil",["aline barros","aline"],["I'm a Brazilian gospel singer.","I was born in Rio de Janeiro in 1976.","I sing for adults and for children.","My children's albums are called 'Aline Barros & Cia'.","I have won several Latin Grammy Awards."],"Aline Barros is a Brazilian gospel singer who sings for adults and children.",[["pp","Aline Barros has won several Latin Grammy Awards."],["sp","She sings for adults and children."]],["gospel"]],
["fernandinho","Fernandinho","Worship singer","Brazil",["fernandinho"],["I'm a Brazilian gospel singer.","One of my most famous songs is 'Galileu'.","I also sing 'Uma Nova História'.","Another song of mine is 'Faz Chover'.","My name means 'little Fernando'."],"Fernandinho is a Brazilian worship singer famous for 'Galileu'.",[["sp","Fernandinho sings worship songs."]],["gospel"]],
["thalles","Thalles Roberto","Gospel singer and songwriter","Brazil",["thalles roberto","thalles"],["I'm a Brazilian gospel singer and songwriter.","One of my famous songs is 'Arde Outra Vez'.","Another one is 'Deus Me Ama'.","Before gospel music, I worked as a musician with secular artists.","My concerts are full of energy."],"Thalles Roberto is a Brazilian gospel singer known for 'Arde Outra Vez' and 'Deus Me Ama'.",[["sp","Thalles Roberto sings with a lot of energy."]],["gospel"]],
["andersonfreire","Anderson Freire","Gospel singer and songwriter","Brazil",["anderson freire","anderson"],["I'm a Brazilian gospel singer and songwriter.","My song 'Raridade' says that every person is precious to God.","Another famous song of mine is 'Acalma o Meu Coração'.","I wrote 'Ressuscita-me', a hit sung by Aline Barros.","I write songs for many other gospel singers."],"Anderson Freire is a Brazilian gospel singer and songwriter famous for 'Raridade'.",[["past","Anderson Freire wrote 'Ressuscita-me' for Aline Barros."],["sp","He writes songs for other singers."]],["gospel"]],
["gabrielarocha","Gabriela Rocha","Worship singer","Brazil",["gabriela rocha","gabriela"],["I'm a Brazilian worship singer and songwriter.","One of my famous songs is 'Lugar Secreto'.","I have sung with Elevation Worship and CeCe Winans.","My YouTube channel has billions of views.","I also sing in Spanish."],"Gabriela Rocha is a Brazilian worship singer who has recorded with Elevation Worship and CeCe Winans.",[["pp","Gabriela Rocha has sung with international artists."],["sp","Millions of people watch her videos."]],["gospel"]],
["brunakarla","Bruna Karla","Gospel singer","Brazil",["bruna karla","bruna"],["I'm a Brazilian gospel singer.","One of my famous songs is 'Advogado Fiel'.","Another one is 'Sou Humano'.","I started singing very young.","My songs talk about God's love and faithfulness."],"Bruna Karla is a Brazilian gospel singer famous for 'Advogado Fiel'.",[["sp","Bruna Karla sings about God's faithfulness."]],["gospel"]],
["cassiane","Cassiane","Singer and pastor","Brazil",["cassiane"],["I'm a Brazilian singer, songwriter and pastor.","One of my most famous songs is 'Com Muito Louvor'.","I also sing 'Hino da Vitória'.","My album 'Sem Palavras' made me very well known.","Some of my albums sold over a million copies."],"Cassiane is a Brazilian gospel singer and pastor known for 'Com Muito Louvor'.",[["pass","Cassiane's albums were certified gold and platinum."],["sp","She is a singer and a pastor."]],["gospel"]],
["anapaula","Ana Paula Valadão","Worship leader and pastor","Brazil",["ana paula valadao","ana paula"],["I'm a Brazilian worship leader, singer and pastor.","I founded the group Diante do Trono.","My parents were pastors at Lagoinha Church in Belo Horizonte.","My brother André and my sister Mariana are also singers.","Since 2018, I have led a church in South Florida."],"Ana Paula Valadão is a Brazilian worship leader and pastor, founder of Diante do Trono.",[["past","Ana Paula Valadão founded Diante do Trono."],["pp","She has led a church in Florida since 2018."]],["gospel"]],
["isadora","Isadora Pompeo","Gospel singer","Brazil",["isadora pompeo","isadora"],["I'm a young Brazilian gospel singer.","I became famous on YouTube.","One of my famous songs is 'Bênçãos que Não Têm Fim'.","That song is a Portuguese version of 'Counting My Blessings'.","Many young Christians in Brazil sing my songs."],"Isadora Pompeo is a young Brazilian gospel singer who became famous on YouTube.",[["past","Isadora Pompeo became famous on YouTube."]],["gospel"]],
["hernandes","Hernandes Dias Lopes","Pastor and author","Brazil",["hernandes dias lopes","hernandes"],["I'm a Presbyterian pastor.","I was a pastor in Vitória, Espírito Santo, for many years.","I have written more than a hundred books.","I preach at conferences all over Brazil.","Many of my books explain books of the Bible."],"Hernandes Dias Lopes is a Brazilian Presbyterian pastor and the author of many Christian books.",[["pp","Hernandes Dias Lopes has written many books."]],["gospel"]],
["fernandabrum","Fernanda Brum","Singer and pastor","Brazil",["fernanda brum","fernanda"],["I'm a Brazilian gospel singer, writer and pastor.","Before music, I worked as a model.","My album 'Da Eternidade' won a Latin Grammy.","I recorded a live album in Israel.","I have been nominated for the Latin Grammy several times."],"Fernanda Brum is a Brazilian gospel singer and pastor who won a Latin Grammy with 'Da Eternidade'.",[["pass","Her album 'Da Eternidade' was awarded a Latin Grammy."],["past","She worked as a model before music."]],["gospel"]],
["deive","Deive Leonardo","Evangelist","Brazil",["deive leonardo","deive"],["I'm a Brazilian evangelist.","I became known for my videos on YouTube and social media.","I travel around Brazil to preach.","I have written books about faith.","Many famous people have watched my messages."],"Deive Leonardo is a Brazilian evangelist known for his messages on YouTube and social media.",[["sp","Deive Leonardo preaches all over Brazil."]],["gospel"]],
["kaka","Kaká","Footballer","Brazil",["kaka","ricardo kaka"],["I was a footballer.","I was born in Brasília in 1982.","I won the World Cup with Brazil in 2002.","I won the Ballon d'Or in 2007.","I often showed a T-shirt that said 'I belong to Jesus'."],"Kaká is a Brazilian former footballer, Ballon d'Or winner and an outspoken Christian.",[["past","Kaká won the Ballon d'Or in 2007."],["pass","He was named the best player in the world in 2007."]],["gospel","general"]],
["vini","Vinícius Júnior","Footballer","Brazil",["vinicius junior","vini jr","vinicius","vini"],["I'm a footballer.","I was born in Rio de Janeiro state in 2000.","I started my career at Flamengo.","I moved to Real Madrid in 2018.","I was named FIFA's best men's player in 2024."],"Vinícius Júnior is a Brazilian footballer who moved from Flamengo to Real Madrid.",[["past","Vinícius Júnior moved to Real Madrid in 2018."],["pass","He was named FIFA's best player in 2024."]],["general"]],
["gil","Gilberto Gil","Singer and songwriter","Brazil",["gilberto gil","gil"],["I'm a singer and songwriter.","I was born in Salvador, Bahia, in 1942.","I was part of the Tropicália movement.","I was Brazil's Minister of Culture.","I mix samba, reggae and Brazilian rhythms."],"Gilberto Gil is a Brazilian musician from Bahia and a leader of the Tropicália movement.",[["past","Gilberto Gil was Brazil's Minister of Culture."],["sp","He mixes samba, reggae and other rhythms."]],["general"]],
["caetano","Caetano Veloso","Singer and songwriter","Brazil",["caetano veloso","caetano"],["I'm a singer and songwriter.","I was born in Bahia in 1942.","I was a leader of the Tropicália movement.","I lived in London in the 1970s.","My sister Maria Bethânia is also a famous singer."],"Caetano Veloso is a Brazilian singer-songwriter and a leader of the Tropicália movement.",[["past","Caetano Veloso lived in London in the 1970s."],["sp","His sister is also a famous singer."]],["general"]],
["montenegro","Fernanda Montenegro","Actress","Brazil",["fernanda montenegro","montenegro"],["I'm an actress.","I was born in Rio de Janeiro in 1929.","I acted in the film 'Central do Brasil'.","I was the first Brazilian nominated for the Oscar for Best Actress.","I have acted in theatre, TV and cinema for over 70 years."],"Fernanda Montenegro is a Brazilian actress, the first Brazilian nominated for the Oscar for Best Actress.",[["pass","She was nominated for an Oscar for 'Central do Brasil'."],["pp","She has acted for more than 70 years."]],["general"]],
["santoro","Rodrigo Santoro","Actor","Brazil",["rodrigo santoro","santoro"],["I'm an actor.","I was born in Petrópolis, Rio de Janeiro, in 1975.","I played King Xerxes in the film '300'.","I acted in the series 'Westworld'.","I act in Portuguese and English."],"Rodrigo Santoro is a Brazilian actor known for '300' and 'Westworld'.",[["past","Rodrigo Santoro played Xerxes in the film '300'."],["sp","He acts in Portuguese and English."]],["general"]],
["alok","Alok","DJ and producer","Brazil",["alok"],["I'm a DJ and music producer.","I was born in Goiânia in 1991.","My parents were also DJs.","One of my famous songs is 'Hear Me Now'.","I play at big festivals around the world."],"Alok is a Brazilian DJ and producer famous for 'Hear Me Now'.",[["past","Alok released 'Hear Me Now' in 2016."],["sp","He plays at festivals around the world."]],["general"]],
["coelho","Paulo Coelho","Writer","Brazil",["paulo coelho","coelho"],["I'm a writer.","I was born in Rio de Janeiro in 1947.","My most famous book is 'The Alchemist'.","My books have been translated into more than 80 languages.","Before I became a writer, I wrote song lyrics."],"Paulo Coelho is a Brazilian writer famous for 'The Alchemist'.",[["past","Paulo Coelho wrote 'The Alchemist' in 1988."],["pass","His books have been translated into more than 80 languages."]],["general"]],
["niemeyer","Oscar Niemeyer","Architect","Brazil",["oscar niemeyer","niemeyer"],["I was an architect.","I was born in Rio de Janeiro in 1907.","I designed many buildings in Brasília.","I loved curves in my buildings.","I lived to be 104 years old."],"Oscar Niemeyer was a Brazilian architect who designed many of the buildings in Brasília.",[["past","Oscar Niemeyer designed buildings in Brasília."],["pass","Brasília's cathedral was designed by Niemeyer."]],["general"]],
["jobim","Tom Jobim","Composer and musician","Brazil",["tom jobim","jobim","antonio carlos jobim"],["I was a composer and pianist.","I was born in Rio de Janeiro in 1927.","I helped create bossa nova.","I wrote 'The Girl from Ipanema' with Vinícius de Moraes.","Rio's international airport has my name."],"Tom Jobim was a Brazilian composer and one of the creators of bossa nova.",[["past","Tom Jobim wrote 'The Girl from Ipanema'."],["pass","Rio's airport was named after him."]],["general"]],
["robertocarlos","Roberto Carlos","Singer","Brazil",["roberto carlos"],["I'm a singer and songwriter.","I was born in Espírito Santo in 1941.","People call me 'the King'.","I have a TV special almost every Christmas.","I have sold millions of records in Portuguese and Spanish."],"Roberto Carlos is a Brazilian singer known as 'the King'.",[["pass","Roberto Carlos is called the King."],["pp","He has sold millions of records."]],["general"]],
["hanks","Tom Hanks","Actor","USA",["tom hanks","hanks"],["I'm an actor.","I was born in California in 1956.","I played Forrest Gump.","I am the voice of Woody in 'Toy Story'.","I won the Oscar for Best Actor two years in a row."],"Tom Hanks is an American actor famous for Forrest Gump and the voice of Woody in Toy Story.",[["past","Tom Hanks played Forrest Gump."],["pp","He has won two Oscars."]],["general"]],
["keanu","Keanu Reeves","Actor","Canada",["keanu reeves","keanu","reeves"],["I'm an actor.","I was born in Beirut, Lebanon, in 1964, and I grew up in Canada.","I played Neo in 'The Matrix'.","I also play John Wick.","I love motorbikes."],"Keanu Reeves is a Canadian actor famous for The Matrix and John Wick.",[["past","Keanu Reeves played Neo in The Matrix."],["sp","He loves motorbikes."]],["general"]],
["rock","Dwayne Johnson","Actor","USA",["dwayne johnson","the rock","rock"],["I'm an actor.","I was born in California in 1972.","I was a famous wrestler called 'The Rock'.","I am the voice of Maui in 'Moana'.","I played American football at university."],"Dwayne 'The Rock' Johnson is an American actor and former wrestler.",[["past","Dwayne Johnson was a famous wrestler."],["sp","He works out every day."]],["general"]],
["federer","Roger Federer","Tennis player","Switzerland",["roger federer","federer"],["I was a tennis player.","I was born in Switzerland in 1981.","I won 20 Grand Slam singles titles.","I won Wimbledon eight times.","I retired in 2022."],"Roger Federer is a Swiss tennis legend with 20 Grand Slam titles.",[["past","Roger Federer won Wimbledon eight times."],["sup","Many people say he was the most elegant tennis player ever."]],["general"]],
["lebron","LeBron James","Basketball player","USA",["lebron james","lebron"],["I'm a basketball player.","I was born in Ohio, USA, in 1984.","I have won four NBA championships.","I'm the top scorer in NBA history.","I started a school for children in my hometown."],"LeBron James is an American basketball player and the top scorer in NBA history.",[["pp","LeBron James has won four NBA championships."],["sup","He is the top scorer in NBA history."]],["general"]],
["jordan","Michael Jordan","Basketball player","USA",["michael jordan","jordan"],["I was a basketball player.","I was born in New York in 1963.","I won six NBA championships with the Chicago Bulls.","My sneakers are called Air Jordan.","Many people say I'm the greatest basketball player of all time."],"Michael Jordan is an American basketball legend who won six NBA titles with the Chicago Bulls.",[["past","Michael Jordan won six championships with the Chicago Bulls."],["pass","His sneakers are called Air Jordan."]],["general"]],
["hamilton","Lewis Hamilton","Racing driver","United Kingdom",["lewis hamilton","hamilton"],["I'm a racing driver.","I was born in England in 1985.","I race in Formula 1.","I have won the world championship seven times.","Ayrton Senna was my childhood hero."],"Lewis Hamilton is a British Formula 1 driver and seven-time world champion.",[["pp","Lewis Hamilton has won seven world championships."],["comp","He has won more races than any other driver."]],["general"]],
["freeman","Morgan Freeman","Actor","USA",["morgan freeman","freeman"],["I'm an actor.","I was born in Tennessee, USA, in 1937.","My deep voice is very famous.","I won an Oscar for 'Million Dollar Baby'.","I played God in the comedy 'Bruce Almighty'."],"Morgan Freeman is an American actor famous for his deep voice.",[["past","Morgan Freeman played God in 'Bruce Almighty'."],["pass","He is known for his deep voice."]],["general"]],
["gates","Bill Gates","Businessman","USA",["bill gates","gates"],["I'm a businessman.","I was born in Seattle, USA, in 1955.","I started a company called Microsoft in 1975.","My company made Windows.","Today I give a lot of money to health projects."],"Bill Gates co-founded Microsoft and now supports global health projects.",[["past","Bill Gates co-founded Microsoft in 1975."],["sp","He gives money to health projects."]],["general"]],
["malala","Malala Yousafzai","Activist","Pakistan",["malala","malala yousafzai"],["I'm an activist.","I was born in Pakistan in 1997.","I fight for girls' right to go to school.","I was attacked because I wanted to study.","I am the youngest person to win the Nobel Peace Prize."],"Malala Yousafzai is a Pakistani activist for girls' education and the youngest Nobel Peace Prize winner.",[["sup","Malala is the youngest Nobel Peace Prize winner."],["pass","She was awarded the Nobel Peace Prize in 2014."]],["general"]],
["mandela","Nelson Mandela","President and activist","South Africa",["nelson mandela","mandela"],["I was a lawyer and activist.","I was born in South Africa in 1918.","I spent 27 years in prison.","I became South Africa's first Black president in 1994.","I won the Nobel Peace Prize in 1993."],"Nelson Mandela was South Africa's first Black president, after 27 years in prison.",[["past","Nelson Mandela spent 27 years in prison."],["pass","He was elected president in 1994."]],["general"]],
["gaga","Lady Gaga","Singer and actress","USA",["lady gaga","gaga"],["I'm a singer and actress.","I was born in New York in 1986.","One of my first hits was 'Poker Face'.","I acted in the film 'A Star Is Born'.","I won an Oscar for the song 'Shallow'."],"Lady Gaga is an American singer and actress who won an Oscar for 'Shallow'.",[["past","Lady Gaga acted in 'A Star Is Born'."],["pp","She has won many Grammy Awards."]],["general"]]
];

CELEBS.push(...MORE_PEOPLE.map(r=>({id:r[0],n:r[1],job:r[2],from:r[3],a:r[4],c:r[5],f:r[6],s:r[7],g:r[8]})));
CELEBS.find(c=>c.id==="mlk").g.push("gospel");
const CEL=Object.fromEntries(CELEBS.map(c=>[c.id,c]));
// picture games use only people with a photo, once there are enough of them
// famous-people mode: all, general or gospel
const famOf=m=>{m=m||S.fam||"all";return CELEBS.filter(c=>m==="all"||c.g.includes(m))};
const PHOTO_CELEBS=m=>{const pool=famOf(m),w=pool.filter(c=>CREDITS[c.id]);return w.length>=6?w:pool};
const photoOf=id=>CREDITS[id]?`nova/prof-jogos/img/${id}.jpg`:null;
const creditOf=id=>{const c=CREDITS[id];return c?`<a class="credit" href="${esc(c.file)}" target="_blank" rel="noopener">Photo: ${esc(c.credit||"Unknown")} · ${esc(c.lic||"Wikimedia Commons")}</a>`:""};
const photoBox=(id,cls="",blur=0)=>{const p=photoOf(id),c=CEL[id];return p?`<div class="photo ${cls}"><img src="${p}" alt="${blur?"Mystery person":esc(c.n)}" style="filter:blur(${blur}px)" draggable="false"></div>`
  :`<div class="photo ${cls} nophoto"><span class="disp">${blur?"?":esc(c.n[0])}</span></div>`};
const fold=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
const nameOk=(c,g)=>{g=fold(g);return !!g&&(g===fold(c.n)||c.a.some(x=>fold(x)===g))};
const WHO_PRIZE=[3,3,2,2,1], WHO_BLUR=[26,18,12,7,3];

const RULES={
sp:{form:["I / you / we / they + verb → I work.","he / she / it + verb-s → She works.","Negative: don't / doesn't + verb","Question: Do / Does + subject + verb?"],use:["Habits and routines: I drink coffee every day.","Facts: Water boils at 100 °C.","Timetables: The class starts at 7."]},
there:{form:["There is + singular → There is a cat.","There are + plural → There are two cats.","Past: there was / there were","Question: Is there…? Are there…?"],use:["Say that something exists or is in a place."]},
prep:{form:["AT + a point: at 7 p.m., at home, at night","ON + days and surfaces: on Monday, on the table","IN + months, years, places: in May, in 2019, in Brazil"],use:["AT is a point, ON is a day or surface, IN is inside a bigger space or period."]},
pc:{form:["am / is / are + verb-ing","I'm working. She's reading.","Negative: isn't / aren't + verb-ing","Question: Are you listening?"],use:["Actions happening now: I'm reading a book.","Temporary situations: I'm living with my parents this month.","Plans: We're meeting tomorrow."]},
past:{form:["Regular verbs: verb + -ed → worked, played","Irregular verbs: go → went, buy → bought","Negative: didn't + base verb","Question: Did + subject + base verb?"],use:["Finished actions at a time in the past: I went to the beach yesterday."]},
comp:{form:["Short adjectives: + -er than → taller than","Long adjectives: more + adjective + than","Irregular: good → better, bad → worse"],use:["Compare two people or things: My brother is taller than me."]},
sup:{form:["Short adjectives: the + -est → the tallest","Long adjectives: the most + adjective","Irregular: good → the best, bad → the worst"],use:["Compare one with the whole group: the highest mountain in the world."]},
qty:{form:["MUCH + uncountable: much money","MANY + plural: many friends","SOME in positive sentences and offers","ANY in negatives and questions"],use:["Ask and talk about quantity: How much…? How many…?"]},
fut:{form:["will + base verb → I'll help you.","be going to + base verb → It's going to rain."],use:["WILL: decisions now, predictions, promises.","GOING TO: plans already made, predictions with evidence."]},
modal:{form:["modal + base verb (no -s, no to) → She can swim.","can / could: ability and requests","should: advice","must / have to: obligation · mustn't: prohibition"],use:["Give advice, talk about rules, ability and permission."]},
pastc:{form:["was / were + verb-ing","I was cooking. They were watching TV."],use:["An action in progress in the past: At 9 p.m. I was studying.","Interrupted actions: I was cooking when you called."]},
pp:{form:["have / has + past participle","I have seen. She has finished.","ever, never, already, yet, just","for + a period · since + a point in time"],use:["Experiences: I've been to Japan.","Past actions with results now: I've lost my keys.","Situations that continue: I've lived here for ten years."]},
cond:{form:["Zero: if + present, present","First: if + present, will + verb","Second: if + past, would + verb","Third: if + had + participle, would have + participle"],use:["Real facts, possible futures, imaginary present and imaginary past."]},
pass:{form:["be + past participle","Present: is / are made","Past: was / were built","Future: will be sent"],use:["When the action matters more than who did it: English is spoken here.","Use by to say who: painted by Leonardo."]}
};
// [picture, word, Portuguese or meaning, example]
const VOC={
jobs:{name:"Jobs",lvl:"A1",cards:[["🧑‍⚕️","doctor","médico(a)","A doctor works in a hospital."],["🧑‍🏫","teacher","professor(a)","My teacher is very patient."],["🧑‍🍳","chef","cozinheiro(a)","The chef cooks Italian food."],["🧑‍🚒","firefighter","bombeiro(a)","Firefighters are very brave."],["👮","police officer","policial","The police officer helped me."],["🧑‍✈️","pilot","piloto","The pilot flies to London."],["🧑‍🌾","farmer","agricultor(a)","A farmer grows vegetables."],["🧑‍💻","programmer","programador(a)","She is a programmer at a big company."],["🧑‍🔧","mechanic","mecânico(a)","The mechanic fixed my car."],["👷","builder","pedreiro / construtor","Builders work on a building site."],["🎤","singer","cantor(a)","Ivete Sangalo is a famous singer."],["🧑‍🔬","scientist","cientista","Marie Curie was a scientist."]]},
food:{name:"Food and drink",lvl:"A1",cards:[["🍎","apple","maçã","I eat an apple every day."],["🍞","bread","pão","We buy bread at the bakery."],["🧀","cheese","queijo","Pão de queijo has cheese in it."],["🥚","eggs","ovos","I have eggs for breakfast."],["🍚","rice","arroz","Rice and beans is a Brazilian classic."],["🫘","beans","feijão","My grandmother cooks delicious beans."],["🥩","meat","carne","Brazilians love grilled meat."],["🐟","fish","peixe","Do you like fish?"],["🥕","carrot","cenoura","Carrots are orange."],["🍌","banana","banana","Bananas are cheap in Brazil."],["☕","coffee","café","I drink coffee in the morning."],["🥛","milk","leite","Children need milk."]]},
feelings:{name:"Feelings",lvl:"A1",cards:[["😊","happy","feliz","I'm happy today."],["😢","sad","triste","She is sad because her dog is sick."],["😠","angry","bravo(a), com raiva","My dad is angry with me."],["😨","scared","com medo","I'm scared of spiders."],["😴","tired","cansado(a)","I'm tired after work."],["😮","surprised","surpreso(a)","He was surprised by the party."],["😰","nervous","nervoso(a)","I'm nervous before exams."],["😌","relaxed","relaxado(a)","I feel relaxed at the beach."],["🤒","sick","doente","I'm sick. I have a fever."],["😕","confused","confuso(a)","I'm confused. Can you repeat?"],["🥱","bored","entediado(a)","The film was boring. I was bored."],["🤩","excited","animado(a)","We're excited about the trip!"]]},
routine:{name:"Daily routine",lvl:"A1",cards:[["⏰","wake up","acordar","I wake up at 6:30."],["🚿","take a shower","tomar banho","I take a shower in the morning."],["🪥","brush my teeth","escovar os dentes","I brush my teeth after breakfast."],["👕","get dressed","me vestir","I get dressed quickly."],["🍳","have breakfast","tomar café da manhã","I have breakfast with my family."],["🚌","go to work","ir ao trabalho","I go to work by bus."],["📚","study","estudar","I study English in the evening."],["🍽️","have lunch","almoçar","We have lunch at noon."],["🏃","go running","correr","She goes running on Saturdays."],["📺","watch TV","assistir TV","We watch TV after dinner."],["🍲","cook dinner","fazer o jantar","My husband cooks dinner."],["🛏️","go to bed","ir dormir","I go to bed at 11 p.m."]]},
places:{name:"Places in town",lvl:"A1",cards:[["🏥","hospital","hospital","The hospital is next to the park."],["🏦","bank","banco","I need to go to the bank."],["🏫","school","escola","The school is near my house."],["⛪","church","igreja","We go to church on Sunday."],["🛒","supermarket","supermercado","I buy food at the supermarket."],["🏨","hotel","hotel","The hotel has a pool."],["🏛️","museum","museu","The museum opens at 10."],["🏟️","stadium","estádio","The stadium was full."],["✈️","airport","aeroporto","The airport is far from the city."],["🚉","train station","estação de trem","Where is the train station?"],["🌳","park","parque","Let's go to the park."],["🏖️","beach","praia","Rio has beautiful beaches."]]},
irregular:{name:"Irregular verbs",lvl:"A2",cards:[["🚶","go","went · gone","Yesterday I went to the beach."],["🍽️","eat","ate · eaten","We ate pizza last night."],["👀","see","saw · seen","I saw a great film."],["✍️","write","wrote · written","She wrote a letter."],["🤲","take","took · taken","He took the bus."],["🛍️","buy","bought · bought","I bought new shoes."],["🤔","think","thought · thought","I thought about you."],["🎁","give","gave · given","They gave me a present."],["🗣️","speak","spoke · spoken","She spoke to the manager."],["🥤","drink","drank · drunk","I drank too much coffee."],["🏁","begin","began · begun","The class began at 7."],["🧠","know","knew · known","I knew the answer!"],["🏊","swim","swam · swum","We swam in the sea."],["🚗","drive","drove · driven","My dad drove to São Paulo."]]},
phrasal:{name:"Phrasal verbs",lvl:"B1",cards:[["🏳️","give up","stop trying","Don't give up! You can do it."],["👶","look after","take care of","She looks after her little brother."],["🔍","find out","discover information","I found out the truth."],["🙅","turn down","refuse an offer","He turned down the job offer."],["🪫","run out of","have no more","We ran out of milk."],["💪","get over","recover from","It took weeks to get over the flu."],["⏳","put off","postpone","Don't put off your homework."],["🧩","figure out","understand or solve","I can't figure out this problem."],["💡","come up with","think of an idea","She came up with a great plan."],["🤩","look forward to","be excited about","I'm looking forward to the holidays."],["🛠️","set up","start or organise","They set up a new company."],["➡️","carry on","continue","Carry on, you're doing great!"]]},
idioms:{name:"Idioms",lvl:"B2",cards:[["❄️","break the ice","start a conversation in a relaxed way","A good joke can break the ice."],["🍰","a piece of cake","very easy","The test was a piece of cake."],["🤒","under the weather","a bit sick","I'm feeling under the weather today."],["📚","hit the books","study hard","I need to hit the books this weekend."],["🌙","call it a day","stop working for now","It's late. Let's call it a day."],["🌕","once in a blue moon","very rarely","I eat fast food once in a blue moon."],["💸","cost an arm and a leg","be very expensive","That car cost an arm and a leg."],["🫘","spill the beans","tell a secret","Come on, spill the beans!"],["☁️","on cloud nine","extremely happy","She was on cloud nine after the wedding."],["🎾","the ball is in your court","it's your decision now","I made my offer. The ball is in your court."]]}
};

/* ---------- more vocabulary: bigger decks and new decks ---------- */
[["jobs",[["💇","hairdresser","cabeleireiro(a)","The hairdresser cut my hair too short."],["🧑‍💼","manager","gerente","The manager is in a meeting."],["🧑‍⚖️","lawyer","advogado(a)","She is a lawyer in a big firm."],["🦷","dentist","dentista","I go to the dentist twice a year."],["🧑‍🎨","designer","designer","He works as a graphic designer."],["🚕","taxi driver","taxista","The taxi driver knows every street."],["🏭","factory worker","operário(a)","My uncle is a factory worker."],["🛒","cashier","caixa","The cashier gave me my change."]]],
 ["food",[["🍗","chicken","frango","We're having chicken for dinner."],["🥔","potato","batata","I love mashed potatoes."],["🍅","tomato","tomate","Put some tomato in the salad."],["🧅","onion","cebola","Onions make me cry."],["🍝","pasta","macarrão","Italian pasta is delicious."],["🎂","cake","bolo","My mum makes a chocolate cake on Sundays."],["🍊","orange juice","suco de laranja","I drink orange juice at breakfast."],["🥗","salad","salada","I eat a salad every day."]]],
 ["feelings",[["😳","embarrassed","envergonhado(a)","I was embarrassed when I fell."],["🥰","in love","apaixonado(a)","They are in love."],["😤","frustrated","frustrado(a)","He's frustrated with his computer."],["🙂","calm","calmo(a)","Stay calm. Everything is OK."],["😟","worried","preocupado(a)","My mum is worried about me."],["😎","confident","confiante","She feels confident before the interview."],["😔","lonely","solitário(a)","He feels lonely in the new city."],["🙏","grateful","grato(a)","I'm grateful for my family."]]],
 ["routine",[["☕","make coffee","fazer café","I make coffee every morning."],["🐕","walk the dog","passear com o cachorro","I walk the dog after work."],["🧺","do the laundry","lavar roupa","I do the laundry on Saturdays."],["🧽","do the dishes","lavar a louça","My son does the dishes after dinner."],["📱","check my phone","olhar o celular","I check my phone too much."],["🙏","pray","orar","I pray before I sleep."],["📖","read a book","ler um livro","I read a book before bed."],["🚗","drive to work","dirigir para o trabalho","She drives to work every day."]]],
 ["places",[["💊","pharmacy","farmácia","The pharmacy is open 24 hours."],["🥖","bakery","padaria","I buy bread at the bakery."],["🏢","office","escritório","Our office is on the 10th floor."],["🍽️","restaurant","restaurante","Let's have dinner at a restaurant."],["🏋️","gym","academia","I go to the gym three times a week."],["⛽","gas station","posto de gasolina","Stop at the gas station, please."],["🎬","cinema","cinema","The cinema is in the mall."],["🏬","shopping mall","shopping","The shopping mall is crowded on Saturdays."]]],
 ["irregular",[["🏃","run","ran · run","I ran 5 km yesterday."],["💤","sleep","slept · slept","I slept for ten hours."],["🎤","sing","sang · sung","We sang at church."],["✉️","send","sent · sent","I sent you an email."],["👂","hear","heard · heard","Did you hear that noise?"],["🪑","sit","sat · sat","She sat next to me."],["🔦","find","found · found","I found my keys!"],["👛","lose","lost · lost","He lost his wallet."]]],
 ["phrasal",[["⏰","wake up","stop sleeping","I wake up at 6 every day."],["🔎","look for","search for","I'm looking for my glasses."],["🧥","put on","start wearing","Put on your jacket. It's cold."],["🚘","get in","enter a car","Get in the car, we're late!"],["📴","turn off","stop a machine","Turn off the lights, please."],["🧘","calm down","become relaxed","Calm down. It's not a problem."],["📉","cut down on","use less of","I'm cutting down on sugar."],["🤝","make up","become friends again","They argued but made up later."]]],
 ["idioms",[["🐘","the elephant in the room","an obvious problem nobody talks about","Money is the elephant in the room."],["🐦","kill two birds with one stone","solve two problems with one action","I'll visit Mum and buy bread on the way: two birds with one stone."],["🔨","hit the nail on the head","say exactly the right thing","You hit the nail on the head!"],["🧠","rack your brains","think very hard","I racked my brains, but I forgot his name."],["🌥️","every cloud has a silver lining","something good comes from bad things","I lost the job, but every cloud has a silver lining."],["🛤️","in the long run","eventually, after a long time","Studying every day pays off in the long run."]]]
].forEach(([id,cards])=>VOC[id].cards.push(...cards));
Object.assign(VOC,{
animals:{name:"Animals",lvl:"A1",cards:[["🐶","dog","cachorro","My dog loves the beach."],["🐱","cat","gato","The cat sleeps all day."],["🐦","bird","pássaro","A bird is singing outside."],["🐴","horse","cavalo","My grandfather rides a horse."],["🐄","cow","vaca","Cows give us milk."],["🐔","chicken","galinha","The chickens are in the garden."],["🐷","pig","porco","Pigs are very intelligent."],["🐑","sheep","ovelha","There are many sheep on the farm."],["🦁","lion","leão","The lion is the king of the jungle."],["🐘","elephant","elefante","Elephants never forget."],["🐒","monkey","macaco","The monkey is eating a banana."],["🐍","snake","cobra","I'm scared of snakes."],["🦋","butterfly","borboleta","What a beautiful butterfly!"],["🐢","turtle","tartaruga","Turtles live a long time."],["🐬","dolphin","golfinho","We saw dolphins at the beach."],["🐜","ant","formiga","There are ants in the kitchen!"]]},
family:{name:"Family",lvl:"A1",cards:[["👨","father","pai","My father is a teacher."],["👩","mother","mãe","My mother cooks very well."],["👦","son","filho","Their son is six years old."],["👧","daughter","filha","My daughter loves music."],["👫","brother and sister","irmão e irmã","I have one brother and two sisters."],["👴","grandfather","avô","My grandfather is 80."],["👵","grandmother","avó","My grandmother lives with us."],["🧔","uncle","tio","My uncle lives in Portugal."],["👩‍🦰","aunt","tia","My aunt has three children."],["🧒","cousin","primo(a)","My cousin is my best friend."],["💍","husband · wife","marido · esposa","My wife is from Bahia."],["👶","baby","bebê","The baby is sleeping."],["👪","parents","pais","My parents live in the countryside."],["🧑‍🤝‍🧑","nephew · niece","sobrinho · sobrinha","My niece is very funny."]]},
house:{name:"House and home",lvl:"A1",cards:[["🛋️","sofa","sofá","We watch TV on the sofa."],["🛏️","bed","cama","My bed is very comfortable."],["🚿","shower","chuveiro","The shower is too cold."],["🚪","door","porta","Close the door, please."],["🪟","window","janela","Open the window. It's hot."],["🧊","fridge","geladeira","The milk is in the fridge."],["🪑","chair","cadeira","Sit on this chair."],["💡","lamp","luminária","Turn on the lamp."],["🛁","bathtub","banheira","The bathtub is in the bathroom."],["🍳","stove","fogão","The pan is on the stove."],["📺","TV","televisão","The TV is in the living room."],["🧹","broom","vassoura","Where is the broom?"],["🪴","plant","planta","I have plants in my bedroom."],["🗝️","key","chave","I can't find my house key."],["🌷","garden","jardim","Our garden has many flowers."],["🧺","basket","cesto","Put the clothes in the basket."]]},
clothes:{name:"Clothes",lvl:"A1",cards:[["👕","T-shirt","camiseta","I'm wearing a white T-shirt."],["👖","jeans","calça jeans","These jeans are too tight."],["👗","dress","vestido","She bought a red dress."],["🧥","coat","casaco","Take a coat. It's cold."],["👟","sneakers","tênis","I run in my sneakers."],["👠","high heels","salto alto","She wore high heels to the wedding."],["🧢","cap","boné","He always wears a cap."],["🧣","scarf","cachecol","My grandmother made this scarf."],["🧤","gloves","luvas","I need gloves in winter."],["🧦","socks","meias","Where are my socks?"],["👔","shirt and tie","camisa e gravata","He wears a shirt and tie to work."],["🩳","shorts","bermuda","I wear shorts at the weekend."],["👙","swimsuit","roupa de banho","Don't forget your swimsuit!"],["🕶️","sunglasses","óculos de sol","I lost my sunglasses at the beach."],["👜","handbag","bolsa","Her handbag is very expensive."],["⌚","watch","relógio","My watch is five minutes fast."]]},
weather:{name:"Weather and seasons",lvl:"A1",cards:[["☀️","sunny","ensolarado","It's sunny today."],["🌧️","rainy","chuvoso","It's rainy, take an umbrella."],["☁️","cloudy","nublado","It's cloudy but not cold."],["🌬️","windy","ventando","It's very windy at the beach."],["❄️","snow","neve","It snows in the south of Brazil sometimes."],["⛈️","storm","tempestade","There was a big storm last night."],["🌈","rainbow","arco-íris","Look, a rainbow!"],["🌡️","hot","quente","It's very hot in Rio in January."],["🥶","cold","frio","I'm cold. Close the window."],["🌫️","foggy","com neblina","It's foggy in the morning."],["🍂","autumn","outono","Autumn is my favourite season."],["🌸","spring","primavera","Flowers grow in spring."]]},
body:{name:"Body and health",lvl:"A1",cards:[["👁️","eyes","olhos","She has green eyes."],["👂","ears","orelhas","My ears hurt."],["👃","nose","nariz","He has a big nose."],["👄","mouth","boca","Open your mouth, please."],["🦷","teeth","dentes","Brush your teeth after meals."],["✋","hand","mão","Raise your hand."],["🦶","foot","pé","My foot hurts."],["🦵","leg","perna","I broke my leg last year."],["💪","arm","braço","My arms are tired."],["🧠","brain","cérebro","Learning is good for your brain."],["❤️","heart","coração","Exercise is good for your heart."],["🤕","headache","dor de cabeça","I have a terrible headache."],["🤧","a cold","resfriado","I have a cold."],["🩺","check-up","exame de rotina","I have a check-up next week."]]},
transport:{name:"Transport",lvl:"A1",cards:[["🚗","car","carro","I go to work by car."],["🚌","bus","ônibus","The bus is late again."],["🚇","subway","metrô","The subway is faster than the bus."],["🚲","bike","bicicleta","I ride my bike to school."],["✈️","plane","avião","The plane takes off at 9."],["🚢","ship","navio","We travelled by ship."],["🚕","taxi","táxi","Let's take a taxi."],["🏍️","motorbike","moto","My brother has a motorbike."],["🚆","train","trem","The train is very comfortable."],["🛴","scooter","patinete","Electric scooters are popular now."],["🚁","helicopter","helicóptero","The helicopter is flying over the city."],["🚶","on foot","a pé","I go to church on foot."]]},
opposites:{name:"Opposites",lvl:"A1",cards:[["🐘","big ↔ small","grande ↔ pequeno","An elephant is big. A mouse is small."],["🔥","hot ↔ cold","quente ↔ frio","Coffee is hot. Ice cream is cold."],["🐇","fast ↔ slow","rápido ↔ lento","A rabbit is fast. A turtle is slow."],["👴","old ↔ young","velho ↔ jovem","My grandfather is old. My son is young."],["💰","expensive ↔ cheap","caro ↔ barato","This phone is expensive. That one is cheap."],["🏋️","heavy ↔ light","pesado ↔ leve","My suitcase is heavy. My backpack is light."],["📏","long ↔ short","longo ↔ curto","Her hair is long. His hair is short."],["🧼","clean ↔ dirty","limpo ↔ sujo","My shoes are dirty. Now they're clean."],["🔊","loud ↔ quiet","alto ↔ silencioso","The party is loud. The library is quiet."],["✅","easy ↔ difficult","fácil ↔ difícil","English is easy. Chinese is difficult."],["😀","happy ↔ sad","feliz ↔ triste","I'm happy today. Yesterday I was sad."],["🌅","early ↔ late","cedo ↔ tarde","I wake up early. My brother wakes up late."],["🥛","full ↔ empty","cheio ↔ vazio","The glass is full. Now it's empty."],["🏙️","near ↔ far","perto ↔ longe","The bank is near. The airport is far."],["🆕","new ↔ old","novo ↔ velho","My car is new. My bike is old."],["🌞","day ↔ night","dia ↔ noite","I work in the day and sleep at night."]]},
hobbies:{name:"Hobbies",lvl:"A2",cards:[["🎮","play video games","jogar videogame","My son plays video games every day."],["📷","take photos","tirar fotos","I love taking photos of nature."],["🎣","go fishing","pescar","My dad goes fishing on Sundays."],["🧶","knitting","tricô","My grandmother loves knitting."],["🎨","painting","pintura","Painting helps me relax."],["🌱","gardening","jardinagem","Gardening is my favourite hobby."],["🎲","board games","jogos de tabuleiro","We play board games on Friday nights."],["🏕️","camping","acampar","We went camping in the mountains."],["🎸","play the guitar","tocar violão","I'm learning to play the guitar."],["🧁","baking","confeitaria","She's very good at baking."],["🧗","climbing","escalada","Climbing is exciting but dangerous."],["📚","reading","leitura","Reading is the best hobby."],["💃","dancing","dançar","We go dancing on Saturdays."],["🥾","hiking","fazer trilha","We go hiking every month."]]},
christian:{name:"Christian words",lvl:"A1–A2",cards:[["🙏","pray","orar","We pray before dinner."],["⛪","church","igreja","Our church is near my house."],["📖","Bible","Bíblia","I read the Bible every day."],["📜","verse","versículo","John 3:16 is a famous verse."],["✝️","Jesus","Jesus","Jesus loves you."],["🕊️","Holy Spirit","Espírito Santo","The Holy Spirit is our helper."],["🎶","hymn","hino","My favourite hymn is 'Amazing Grace'."],["🙌","praise","louvar","Let's praise the Lord!"],["🤲","offering","oferta","We give an offering on Sundays."],["🗣️","pastor","pastor(a)","Our pastor preaches every Sunday."],["👼","angel","anjo","The angel spoke to Mary."],["🍞","communion","santa ceia","We have communion once a month."],["💧","baptism","batismo","My baptism was in 2015."],["✨","miracle","milagre","Jesus did many miracles."],["🌍","mission","missão","She went on a mission to Africa."],["✅","Amen","amém","Amen! God is good."]]}
});

function getDeck(id){
  if(id&&id.startsWith("th-")&&TH[id.slice(3)]){const th=TH[id.slice(3)];return {name:th.n,lvl:"Theme",theme:th.id,cards:th.v.map(([img,w,x,e])=>({img,w,x,e,c:th.c}))}}
  const FAMD={famous:["Famous people","general",0],"famous-br":["Famous Brazilians","general",1],gospel:["Gospel & Christian voices","gospel",0],"gospel-br":["Gospel Brazil","gospel",1],"gospel-world":["Gospel: USA, UK & Australia","gospel",2]};
  if(FAMD[id]){const [nm,m,br]=FAMD[id];const list=famOf(m).filter(c=>br===0||(br===1?c.from==="Brazil":c.from!=="Brazil"));
    return {name:nm,lvl:"A1–C1",cards:list.sort((a,b)=>(CREDITS[b.id]?1:0)-(CREDITS[a.id]?1:0)).map(c=>({photo:c.id,w:c.n,x:`${c.job} · ${c.from}`,e:c.f}))}}
  if(id&&id.startsWith("g-")&&GT[id.slice(2)]){const t=id.slice(2),T0=GT[t],R0=RULES[t];
    return {name:T0.name+" lesson",lvl:T0.lvl,grammar:t,cards:[{rule:{k:"Form",t:T0.name,lines:R0.form}},{rule:{k:"When to use it",t:T0.name,lines:R0.use}},
      ...T0.items.slice(0,8).map(([s,h,a])=>({q:s,h,a:s.replace("___",a[0])}))]}}
  const v=VOC[id]; return v?{name:v.name,lvl:v.lvl,cards:v.cards.map(([img,w,x,e])=>({img,w,x,e,c:DECK_COL[id]}))}:null;
}
const DECK_IDS=()=>["famous","famous-br","gospel","gospel-world","gospel-br",...Object.keys(VOC),...THEMES.map(t=>"th-"+t.id),...Object.keys(GT).map(t=>"g-"+t)];
function slideHTML(card,flip,showWord){
  if(card.rule) return `<div class="slide rule"><div class="face"><span class="eyebrow">${esc(card.rule.k)}</span><h2 class="disp">${esc(card.rule.t)}</h2><ul>${card.rule.lines.map(l=>`<li>${esc(l)}</li>`).join("")}</ul></div></div>`;
  const front=card.q?`<p class="question gramq">${esc(card.q).replace("___",'<span class="gap">?</span>')}</p>${hintChip(card.h)}<span class="hint">Tap to see the answer</span>`
    :`${card.photo?photoBox(card.photo,"big"):`${glyph(card.img,"big",card.c)}`}${showWord?`<b class="disp fw">${esc(card.w)}</b>`:`<span class="hint">${card.photo?"Who is it?":"What is it?"} Tap to check.</span>`}`;
  const back=card.q?`<p class="question gramq right">${esc(card.a)}</p>`
    :`${card.photo?photoBox(card.photo,"sm"):`${glyph(card.img,"md",card.c)}`}<b class="disp fw">${esc(card.w)}</b>${card.x?`<span class="xtra">${esc(card.x)}</span>`:""}<p class="ex">${esc(card.e)}</p>${card.photo?creditOf(card.photo):""}`;
  return `<div class="slide${flip?" flip":""}" data-flip role="button" tabindex="0" aria-label="Flip card"><div class="face front">${front}</div><div class="face back">${back}</div></div>`;
}
const PIC_TOPICS=()=>[...new Set(PHOTO_CELEBS().flatMap(c=>c.s.map(x=>x[0])))].filter(t=>GT[t]);
function picItems(t,seed,m){const all=PHOTO_CELEBS(m).flatMap(c=>c.s.filter(x=>t==="mix"||x[0]===t).map(x=>({c:c.id,t:x[0],s:x[1]})));return sshuffle(all,rng(seed+"pics"+t)).slice(0,10)}
function splitSent(s){const m=s.match(/^(.*?)([.?!])?$/);return {words:m[1].split(" "),end:m[2]||""}}
function scramble(words,r){let o;let n=0;do{o=sshuffle(words.map((_,i)=>i),r||Math.random)}while(++n<20&&words.length>2&&o.every((x,i)=>words[x]===words[i]));return o}

const V6_GAMES=[
{id:"cards",name:"Flashcards",icon:"cards",color:"#38BDF8",skills:["Vocabulary","Grammar"],format:"Slides",phone:true,
 desc:"Picture flashcards and grammar slides. Project them for the class or send the link so students study on their phones.",
 how:["Choose a deck: vocabulary, famous people or a grammar lesson.","Show the picture. Students say the word or the sentence.","Tap the card to flip it and check. Use the arrows or the keyboard.","Turn off the words to make it a quiz, or shuffle the deck."],
 init(){S.gs.deck=S.fdeck||"jobs";S.gs.i=0;S.gs.flip=false;S.gs.words=false},
 options(){const s=S.gs,grp=[["Vocabulary",Object.keys(VOC)],["Famous people",["famous","famous-br","gospel","gospel-world","gospel-br"]],["Areas",THEMES.map(t=>"th-"+t.id)],["Grammar lessons",Object.keys(GT).map(t=>"g-"+t)]];
   return `<section class="panel field"><h2>Choose a deck</h2>${grp.map(([g,ids])=>`<span class="eyebrow">${g}</span><div class="pills">${ids.map(id=>{const d=getDeck(id);return `<button type="button" class="pill" data-g="deck" data-d="${id}" aria-pressed="${id===s.deck}">${esc(d.name)}<small>${d.lvl}</small></button>`}).join("")}</div>`).join("")}</section>
   ${qrPanel(`deck-${s.deck}`,"Study on your phone",`The ${esc(getDeck(s.deck).name)} deck. Students tap to flip and swipe through the cards.`)}`},
 act(a,d){const s=S.gs,n=getDeck(s.deck).cards.length;
   if(a==="deck"){s.deck=d.d;S.fdeck=d.d;s.order=null}
   if(a==="start"){s.phase="play";s.order=getDeck(s.deck).cards.map((_,i)=>i);s.i=0;s.flip=false}
   if(a==="next"){s.i=(s.i+1)%n;s.flip=false}
   if(a==="prev"){s.i=(s.i-1+n)%n;s.flip=false}
   if(a==="flip") s.flip=!s.flip;
   if(a==="shuffle"){s.order=shuffle(s.order);s.i=0;s.flip=false}
   if(a==="words") s.words=!s.words;
   if(a==="change") s.phase="intro";
   save();render()},
 stage(){const s=S.gs,dk=getDeck(s.deck),card=dk.cards[s.order[s.i]];
   return `<div class="hud"><span class="tag">${esc(dk.name)} · ${dk.lvl}</span><span class="tag">${s.i+1} / ${dk.cards.length}</span></div>
   <div class="slidewrap">${slideHTML(card,s.flip,s.words)}</div>
   <div class="actions deckbar"><button class="btn" data-g="prev" aria-label="Previous card">‹</button><button class="btn gold" data-g="flip">Flip</button><button class="btn" data-g="next" aria-label="Next card">›</button>
     <span class="spacer"></span><button class="btn" data-g="words" aria-pressed="${s.words}">${s.words?"Hide words":"Show words"}</button><button class="btn" data-g="shuffle">Shuffle</button><button class="btn" data-g="change">Change deck</button></div>
   <p class="hint">Keyboard: ← → to move, space to flip.</p>`},
 space(){GM.cards.act("flip")}},
{id:"who",name:"Who Am I?",icon:"user",color:"#FB923C",skills:["Speaking","Reading"],format:"Whole class",phone:true,
 desc:"A famous person, a blurred photo and five clues in the first person. The photo gets clearer with every clue.",
 how:["Read the first clue aloud. The photo is blurred.","Reveal more clues. Each one makes the photo clearer.","Students raise their hand to guess. Fewer clues, more coins (3, 3, 2, 2, 1).","After the reveal, describe the person together: job, country, why they are famous."],
 init(){S.gs.seed=newSeed()},
 options(){return `<section class="panel field"><h2>Famous people</h2>${pills("fam",[{v:"all",t:"All"},{v:"general",t:"General"},{v:"gospel",t:"Gospel",s:"Christian voices"}],S.fam||"all")}<span class="hint">${famOf().length} people. Used in Who Am I?, Picture Builder, Slide Roulette and the famous-people flashcards.</span></section>`+qrPanel(`who-${S.gs.seed}-${S.fam||"all"}`,"Play on your phone","Students guess the famous people by typing the name. Great for homework or online classes.")},
 act(a,d){const s=S.gs;
   if(a==="start"||a==="next"){s.phase="play";s.c=draw("who",{A:PHOTO_CELEBS().map(c=>c.id),B:PHOTO_CELEBS().map(c=>c.id)});s.k=1;s.end=null}
   if(a==="clue"&&!s.end&&s.k<5)s.k++;
   if(a==="guessed"&&!s.end)s.end="pick";
   if(a==="by"&&s.end==="pick"){s.by=+d.i;s.end="won";award([[s.by,WHO_PRIZE[s.k-1]]]);fx.win(CEL[s.c].n,S.players[s.by].name+" guessed it")}
   if(a==="reveal")s.end="out";
   save();render()},
 stage(){const s=S.gs,c=CEL[s.c],open=s.end==="won"||s.end==="out";
   return `<section class="panel whobox"><div class="whophoto">${photoBox(c.id,"big",open?0:WHO_BLUR[s.k-1])}${open?creditOf(c.id):`<span class="tag">Prize now: ${WHO_PRIZE[s.k-1]} coins</span>`}</div>
     <div class="whomain">${open?`<span class="eyebrow">${esc(c.job)} · ${esc(c.from)}</span><h2 class="disp whoname">${esc(c.n)}</h2><p class="ex">${esc(c.f)}</p>`:`<span class="eyebrow">Who am I?</span>`}
       <div class="cluelist">${c.c.slice(0,s.k).map((x,i)=>`<div class="clue"><b>${i+1}</b> ${esc(x)}</div>`).join("")}</div>
       ${!s.end&&s.k<5?`<div><button class="btn gold" data-g="clue">Reveal clue ${s.k+1}</button></div>`:""}</div></section>
   ${s.end==="pick"?`<section class="panel">${picker("by",`Who guessed it? (+${WHO_PRIZE[s.k-1]})`)}</section>`:""}
   ${open?`<section class="panel field"><span class="eyebrow">Now talk about ${esc(c.n)}</span><div class="lang" style="--tc:var(--t-opinion)">${(isBasic()?["Where is he / she from?","What does he / she do?","Why is he / she famous?","Do you like him / her? Why?"]:["What has he / she achieved?","Why do you think he / she became famous?","Would you like to meet him / her? Why?","What would you ask him / her?"]).map(q=>`<span>${esc(q)}</span>`).join("")}</div></section>`:""}
   <div class="actions">${s.end?"":`<button class="btn" data-g="reveal">Give up and reveal</button><button class="btn good" data-g="guessed">Someone guessed!</button>`}<span class="spacer"></span><button class="btn play" data-g="next">Next person ›</button></div>`}},
{id:"pics",name:"Picture Builder",icon:"image",color:"#4ADE80",skills:["Grammar"],format:"Whole class",phone:true,
 desc:"A famous face and a scrambled sentence about them. Build the sentence, then make your own with the same grammar.",
 how:["Choose a grammar focus, or mix them.","Look at the photo. Students say the sentence in the right order.","Tap the words to build it on the screen and check.","Then each student makes a new sentence about the person with the same grammar."],
 init(){S.gs.seed=newSeed();S.gs.t=S.ptopic||"mix"},
 options(){const s=S.gs;return `<section class="panel field"><h2>Famous people</h2>${pills("fam",[{v:"all",t:"All"},{v:"general",t:"General"},{v:"gospel",t:"Gospel",s:"Christian voices"}],S.fam||"all")}<span class="hint">${famOf().length} people. Used in Who Am I?, Picture Builder, Slide Roulette and the famous-people flashcards.</span></section>`+`<section class="panel field"><h2>Grammar focus</h2><div class="pills"><button type="button" class="pill" data-g="topic" data-t="mix" aria-pressed="${s.t==="mix"}">Mixed</button>${PIC_TOPICS().map(t=>`<button type="button" class="pill" data-g="topic" data-t="${t}" aria-pressed="${s.t===t}">${GT[t].name}<small>${GT[t].lvl}</small></button>`).join("")}</div></section>
   ${qrPanel(`build-${s.t}-${s.seed}-${S.fam||"all"}`,"Play on your phone","The same sentences, with instant checking.")}`},
 act(a,d){const s=S.gs;
   if(a==="topic"){s.t=d.t;S.ptopic=d.t}
   if(a==="start"){s.phase="play";s.items=picItems(s.t,s.seed);s.i=-1;a="next"}
   if(a==="next"){s.i++;if(s.i>=s.items.length){s.done=true}else{s.done=false;const sp=splitSent(s.items[s.i].s);s.words=sp.words;s.endp=sp.end;s.pool=scramble(s.words);s.built=[];s.st=null;s.won=[]}}
   if(a==="w"){const k=+d.k;s.pool=s.pool.filter(x=>x!==k);s.built.push(k);s.st=null}
   if(a==="unw"&&s.st!=="rev"){const k=+d.k;s.built=s.built.filter(x=>x!==k);s.pool.push(k);s.st=null}
   if(a==="clear"){s.pool=s.pool.concat(s.built);s.built=[];s.st=null}
   if(a==="check"){const ok=s.built.map(k=>s.words[k]).join(" ")===s.words.join(" ");s.st=ok?"ok":"no";fxR(ok,"Correct!","Not yet","Change the order and try again")}
   if(a==="reveal"){s.built=s.words.map((_,i)=>i);s.pool=[];s.st="rev"}
   if(a==="right"){const i=+d.i;if(!s.won.includes(i)){s.won.push(i);award([[i,1]])}}
   if(a==="again"){s.seed=newSeed();s.phase="intro"}
   save();render()},
 stage(){const s=S.gs;
   if(s.done) return `<div class="banner"><span class="disp">Set complete!</span><span>${s.items.length} sentences built.</span></div><div class="actions"><span class="spacer"></span><button class="btn play" data-g="again">New set ›</button></div>`;
   const it=s.items[s.i],c=CEL[it.c];
   return `<div class="hud"><span class="tag">${esc(GT[it.t].name)}</span><span class="tag">${s.i+1} / ${s.items.length}</span>${s.st==="ok"?`<span class="tag" style="color:var(--mint)">Correct!</span>`:s.st==="no"?`<span class="tag" style="color:var(--t-debate)">Not yet. Try again.</span>`:""}</div>
   <section class="panel picbox"><div class="picphoto">${photoBox(c.id,"big")}<b class="disp">${esc(c.n)}</b>${creditOf(c.id)}</div>
     <div class="field" style="min-width:0"><span class="eyebrow">Build the sentence</span>
       <div class="build ${s.st||""}">${s.built.map(k=>`<button type="button" class="chip-w" data-g="unw" data-k="${k}">${esc(s.words[k])}</button>`).join("")}${s.built.length?`<span class="endp">${esc(s.endp)}</span>`:`<span class="hint">Tap the words below in order</span>`}</div>
       <div class="pool">${s.pool.map(k=>`<button type="button" class="chip-w" data-g="w" data-k="${k}">${esc(s.words[k])}</button>`).join("")}</div>
       <div class="actions"><button class="btn" data-g="clear">Clear</button><button class="btn" data-g="reveal">Reveal</button><span class="spacer"></span><button class="btn gold" data-g="check" ${s.pool.length?"disabled":""}>Check</button></div>
       ${s.st==="ok"||s.st==="rev"?`<div class="banner"><span class="disp">Your turn</span><span>Make a new sentence about ${esc(c.n)} with the ${esc(GT[it.t].name.toLowerCase())}.</span></div>`:""}</div></section>
   <section class="panel">${picker("right","Who said it correctly first? (+1)",{done:s.won})}</section>
   <div class="actions"><span class="spacer"></span><button class="btn play" data-g="next">Next picture ›</button></div>`}}
];
// grammar index: activities and related games per topic
const REL={sp:["wheel","jam","mystery"],there:["backboard","story"],prep:["fixit","quiz"],pc:["wheel","backboard"],past:["story","cases","wheel"],comp:["thisthat","debate"],sup:["thisthat","quiz"],
 qty:["potato","quiz"],fut:["wheel","jam"],modal:["debate","thisthat"],pastc:["story","cases"],pp:["wheel","mystery"],cond:["thisthat","debate"],pass:["quiz","fixit"]};
function topicPage(t){const T0=GT[t],R0=RULES[t],seed=S.tseed||(S.tseed=newSeed()),pics=PIC_TOPICS().includes(t);
  return `
  <section class="panel rulebox"><div><span class="eyebrow">Form</span><ul>${R0.form.map(l=>`<li>${esc(l)}</li>`).join("")}</ul></div><div><span class="eyebrow">When to use it</span><ul>${R0.use.map(l=>`<li>${esc(l)}</li>`).join("")}</ul></div></section>
  <div class="grade"><button type="button" class="tl" data-topicgo="slides">${quadro("cards")}<b>Lesson slides</b></button><button type="button" class="tl" data-topicgo="lab">${quadro("grammar")}<b>Fill the gap</b></button>${pics?`<button type="button" class="tl" data-topicgo="pics">${quadro("pics")}<b>Picture Builder</b></button>`:""}${(REL[t]||[]).map(id=>`<button type="button" class="tl" data-open="${id}">${quadro(id)}<b>${GM[id].name}</b></button>`).join("")}</div>
  ${qrPanel(`gram-${t}-${seed}`,"Homework or online class","Students do the same 10 sentences on their own phone or computer, with instant checking.")}`}

/* student views for flashcards, Who Am I? and Picture Builder */
const V6_KINDS=["deck","who","build"];
const whoOrder=arg=>{const [seed,m]=String(arg).split("-");return sshuffle(PHOTO_CELEBS(m||"all").map(c=>c.id),rng(seed+"who"))};
function studentV6(){const k=STUDENT.kind,arg=STUDENT.arg,bad=`<section class="panel"><p>This link is not valid. Ask your teacher for a new one.</p></section>`;
  if(k==="deck"){const dk=getDeck(arg);if(!dk)return bad;const st=SS.dk&&SS.dk.id===arg?SS.dk:(SS.dk={id:arg,i:0,flip:false,words:false});
    return `<div class="hud"><span class="tag">${esc(dk.name)} · ${dk.lvl}</span><span class="tag">${st.i+1} / ${dk.cards.length}</span></div><div class="slidewrap">${slideHTML(dk.cards[st.i],st.flip,st.words)}</div>
    <div class="actions deckbar"><button class="btn" data-sact="dprev" aria-label="Previous card">‹</button><button class="btn gold" data-sact="dflip">Flip</button><button class="btn" data-sact="dnext" aria-label="Next card">›</button><span class="spacer"></span><button class="btn" data-sact="dwords">${st.words?"Hide words":"Show words"}</button></div>`}
  if(k==="who"){const order=whoOrder(arg),st=SS.who&&SS.who.seed===arg?SS.who:(SS.who={seed:arg,i:0,k:1,res:[],typed:""}),pts=st.res.reduce((a,b)=>a+(b||0),0);
    if(st.i>=order.length) return `<section class="panel sptotal"><span class="eyebrow">Who Am I? · finished</span><b class="disp">${pts}</b><span class="hint">points. Show your teacher!</span><button class="btn play" data-sact="wagain">Play again</button></section>`;
    const c=CEL[order[st.i]],done=st.res[st.i]!==undefined;
    return `<div class="hud"><span class="tag">Person ${st.i+1} / ${order.length}</span><span class="tag">${pts} points</span></div>
    <section class="panel whobox"><div class="whophoto">${photoBox(c.id,"big",done?0:WHO_BLUR[st.k-1])}${done?creditOf(c.id):`<span class="tag">Worth ${WHO_PRIZE[st.k-1]} points now</span>`}</div><div class="whomain">
      ${done?`<div class="banner ${st.res[st.i]?"okb":"nob"}"><span class="disp">${st.res[st.i]?"+"+st.res[st.i]:"Revealed"}</span><span>${esc(c.n)}. ${esc(c.f)}</span></div>`:""}
      <div class="cluelist">${c.c.slice(0,done?5:st.k).map((x,i)=>`<div class="clue"><b>${i+1}</b> ${esc(x)}</div>`).join("")}</div>
      ${done?"":`<label class="eyebrow" for="win">Who is it?</label><input class="sinput" id="win" value="${esc(st.typed)}" autocomplete="off" spellcheck="false">
      <div class="actions"><button class="btn" data-sact="wclue" ${st.k>=5?"disabled":""}>Next clue</button><button class="btn" data-sact="wgive">Give up</button><span class="spacer"></span><button class="btn gold" data-sact="wcheck">Check</button></div>`}
    </div></section>${done?`<div class="actions"><span class="spacer"></span><button class="btn play" data-sact="wnext">Next person ›</button></div>`:""}`}
  if(k==="build"){const [t,seed,fm]=arg.split("-");if(t!=="mix"&&!GT[t]||!seed)return bad;const items=picItems(t,seed,fm||"all"),st=SS.bd&&SS.bd.key===arg?SS.bd:(SS.bd={key:arg,i:0,res:[]}),score=st.res.filter(Boolean).length;
    if(st.i>=items.length) return `<section class="panel sptotal"><span class="eyebrow">Picture Builder · finished</span><b class="disp">${score} / ${items.length}</b><span class="hint">Show your teacher!</span><button class="btn play" data-sact="bagain">Try again</button></section>`;
    const it=items[st.i],c=CEL[it.c],sp=splitSent(it.s);
    if(!st.pool||st.cur!==st.i){st.cur=st.i;st.pool=scramble(sp.words);st.built=[];st.st=null;saveSS()}
    return `<div class="hud"><span class="tag">${esc(GT[it.t].name)}</span><span class="tag">${st.i+1} / ${items.length} · ${score} correct</span></div>
    <section class="panel picbox"><div class="picphoto">${photoBox(c.id,"big")}<b class="disp">${esc(c.n)}</b>${creditOf(c.id)}</div>
      <div class="field" style="min-width:0"><span class="eyebrow">Build the sentence</span>
        <div class="build ${st.st||""}">${st.built.map(x=>`<button type="button" class="chip-w" data-sact="bunw" data-k="${x}">${esc(sp.words[x])}</button>`).join("")}${st.built.length?`<span class="endp">${esc(sp.end)}</span>`:`<span class="hint">Tap the words below in order</span>`}</div>
        <div class="pool">${st.pool.map(x=>`<button type="button" class="chip-w" data-sact="bw" data-k="${x}">${esc(sp.words[x])}</button>`).join("")}</div>
        ${st.st==="ok"||st.st==="rev"?`<div class="banner ${st.st==="ok"?"okb":"nob"}"><span class="disp">${st.st==="ok"?"Correct!":"Answer"}</span><span>Now say a new sentence about ${esc(c.n)}.</span></div>
          <div class="actions"><span class="spacer"></span><button class="btn play" data-sact="bnext">Next ›</button></div>`
        :`<div class="actions"><button class="btn" data-sact="bclear">Clear</button><button class="btn" data-sact="breveal">Reveal</button><span class="spacer"></span><button class="btn gold" data-sact="bcheck" ${st.pool.length?"disabled":""}>Check</button></div>`}
        ${st.st==="no"?`<div class="banner nob"><span class="disp">Not yet</span><span>Change the order and check again.</span></div>`:""}</div></section>`}
  return bad;
}
function studentActV6(a,d){const k=STUDENT.kind;
  if(k==="deck"&&SS.dk){const st=SS.dk,n=getDeck(st.id).cards.length;
    if(a==="dnext"){st.i=(st.i+1)%n;st.flip=false}
    if(a==="dprev"){st.i=(st.i-1+n)%n;st.flip=false}
    if(a==="dflip")st.flip=!st.flip;
    if(a==="dwords")st.words=!st.words}
  if(k==="who"&&SS.who){const st=SS.who,c=CEL[whoOrder(st.seed)[st.i]];
    if(a==="wclue"&&st.k<5)st.k++;
    if(a==="wcheck"&&c){const v=($("#win")||{}).value||"";st.typed=v;
      if(nameOk(c,v)){st.res[st.i]=WHO_PRIZE[st.k-1];fx.win(c.n,"+"+WHO_PRIZE[st.k-1]+" points")}
      else{fx.shake();tone(220,.2,.15,"square");toast(st.k<5?"Not quite. Here's another clue.":"Not quite. Try again or give up.");if(st.k<5)st.k++}}
    if(a==="wgive")st.res[st.i]=0;
    if(a==="wnext"){st.i++;st.k=1;st.typed=""}
    if(a==="wagain")SS.who=null}
  if(k==="build"&&SS.bd){const st=SS.bd,[t,seed,fm]=STUDENT.arg.split("-"),items=picItems(t,seed,fm||"all"),cur=items[st.i],sp=cur?splitSent(cur.s):{words:[]};
    if(a==="bw"){const x=+d.k;st.pool=st.pool.filter(y=>y!==x);st.built.push(x);st.st=null}
    if(a==="bunw"&&st.st!=="rev"&&st.st!=="ok"){const x=+d.k;st.built=st.built.filter(y=>y!==x);st.pool.push(x);st.st=null}
    if(a==="bclear"){st.pool=st.pool.concat(st.built);st.built=[];st.st=null}
    if(a==="bcheck"){const ok=st.built.map(x=>sp.words[x]).join(" ")===sp.words.join(" ");st.st=ok?"ok":"no";if(st.res[st.i]===undefined)st.res[st.i]=ok;fxR(ok,"Correct!","Not yet","Change the order and try again")}
    if(a==="breveal"){st.built=sp.words.map((_,i)=>i);st.pool=[];st.st="rev";if(st.res[st.i]===undefined)st.res[st.i]=false}
    if(a==="bnext")st.i++;
    if(a==="bagain")SS.bd=null}
  saveSS();renderStudent();
}
/* ---------- telas da área nova: escolha dos jogos, topo, turma e a abertura de cada jogo ---------- */
const ic=n=>{const p=((window.NVI||{})[n]||[""])[0];return p?`<svg class="ki" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">${p[0]==="<"?p:`<path d="${p}"/>`}</svg>`:""};
const marca=n=>{const m=(window.NVMARCA||{})[n];return m?`<svg class="ki" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${m[0]==="<"?m:`<path d="${m}"/>`}</svg>`:""};
const NOS=(()=>{try{return parent!==window&&!!parent.document}catch(e){return false}})();
// [ícone, cor de cima, cor de baixo]
const CARA={wheel:["#wheel","#6aa2ff","#2a5df0"],track:["dado","#ff8fc0","#d63a82"],karaoke:["palco","#ffd277","#e08a1e"],scenes:["alfinete","#58d6ff","#1583cf"],rapid:["raio","#ffc45e","#f07a1c"],shadow:["ondas","#7fe3ff","#2492d6"],pron:["microfone","#c79bff","#7a44e0"],upgrade:["subir","#5fe3a8","#119a68"],
 stretch:["trocar","#7fb0ff","#3a5fe6"],whatif:["brilho","#ff9bb4","#e2486c"],stop:["mao","#ff8a7a","#d6362f"],hangman:["#hangman","#b7c6f2","#5a72bf"],cases:["lupa","#ffcf9a","#cf7a34"],grammar:["peca","#ffe08a","#cf9a1c"],cards:["cartas","#6fd8ff","#1f7ad6"],who:["pessoa","#ffb27a","#e0662a"],
 pics:["imagem","#7fe89a","#239a4c"],backboard:["proibido","#7fb0ff","#2a5df0"],jam:["cronometro","#ffd277","#e08a1e"],potato:["fogo","#ff9d6b","#dd4a1f"],fixit:["lapis","#ff93a8","#d63a5c"],thisthat:["escolha","#e6a1ff","#9a3fe0"],story:["livro","#ffc27a","#d97a22"],mystery:["pergunta","#9db4ff","#4a55d6"],
 quiz:["estrela","#ffe08a","#e09a12"],order:["embaralhar","#7fe3d0","#159a86"],debate:["conversa","#ff9bb4","#cc3a72"],hot:["jornal","#ff8a7a","#d6362f"]};
const cara=id=>CARA[id]||["jogos","#6aa2ff","#2a5df0"];
const quadro=(id,c="")=>{const [i,a,b]=cara(id);return `<i class="qd ${c}" style="--c1:${a};--c2:${b}">${i[0]==="#"?`<svg class="ki" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-${i.slice(1)}"/></svg>`:ic(i)}</i>`};
function tileHTML(g){return `<button type="button" class="tl" data-open="${g.id}">${quadro(g.id)}<b>${g.name}</b>${g.phone?`<em aria-label="Students play on their phones">${ic("celular")}</em>`:""}</button>`}

const ABAS=[["class","jogos","Games"],["themes","globo","Areas"],["goals","alvo","Goals"],["online","celular","On phones"],["grammar","peca","Grammar"],["cards","cartas","Flashcards"]];
const abaOn=()=>S.tab||"class";
const naLista=()=>!(abaOn()==="themes"&&S.tview&&TH[S.tview])&&!(abaOn()==="goals"&&S.gview)&&!(abaOn()==="grammar"&&S.topic&&GT[S.topic]);
function topo(){
  const somB=`<button type="button" class="kico" data-act="som" aria-label="${S.mute?"Turn sound on":"Turn sound off"}">${ic(S.mute?"mudo":"som")}</button>`,
    tela=document.fullscreenEnabled?`<button type="button" class="kico so-g" data-act="fs" aria-label="Full screen">${ic("ampliar")}</button>`:"",
    res=S.players.some(p=>p.pts>0)||S.notes.length?`<button type="button" class="kico" data-act="toSummary" aria-label="Results">${ic("trofeu")}</button>`:"";
  let t="Games for class",x="",m=somB;
  if(S.screen==="hub"){m=res+somB+tela;
    if(!naLista())t=S.tab==="themes"?esc(TH[S.tview].n):S.tab==="goals"?esc((GOALS.find(g=>g.id===S.gview)||{}).n||""):esc(GT[S.topic].name)}
  if(S.screen==="game"){const g=GM[S.game];t=g.name;x=`<span class="lvp">${S.level}</span>${THEMED.includes(S.game)?themeChip():""}`;m=res+somB+tela}
  if(S.screen==="summary"){t="Results";m=somB}
  $("#topo").innerHTML=`<button type="button" class="kico" data-act="volta" aria-label="Back">${ic("esq")}</button><h1>${t}</h1>${x}<span class="spacer"></span>${m}`;
}
function topoAluno(){const n={stop:"STOP!",gram:"Grammar Lab",case:"Detective Cases",deck:"Flashcards",who:"Who Am I?",build:"Picture Builder",hot:"Hot Topics"}[STUDENT.kind];
  $("#topo").innerHTML=`<h1>${n}</h1><span class="spacer"></span><button type="button" class="kico" data-sact="som" aria-label="Sound">${ic(S.mute?"mudo":"som")}</button>`}
function sair(){   // dentro da área volta pro modo professor; numa aba solta, volta pra página anterior
  try{if(NOS&&parent.EBG_PROF_JOGOS){parent.EBG_PROF_JOGOS.fecha();return}}catch(e){}
  if(history.length>1)history.back();else location.href="area.html"}
function acoes(a,b){
  if(a==="som"){S.mute=!S.mute;save();if(S.mute){try{speechSynthesis.cancel()}catch(e){}}else toca("toque");topo();return true}
  if(a==="turma"){S.sheet=1;save();render();return true}
  if(a==="fechaturma"){S.sheet=0;save();render();return true}
  if(a==="volta"){
    if(S.screen==="hub"){if(S.sheet)S.sheet=0;else if(!naLista())S.tview=S.gview=S.topic=null;else{sair();return true}}
    else{stopAll();S.screen=S.screen==="summary"&&S.voltaJogo&&S.gs?"game":"hub";S.voltaJogo=0}
    save();render();window.scrollTo(0,0);return true}
  if(a==="toSummary")S.voltaJogo=S.screen==="game"?1:0;
  return false}

function turmaHTML(){const n=S.names.length;
  return `<div id="turma"><section class="folha" role="dialog" aria-label="Class"><header><h2>Class</h2><span class="spacer"></span><button type="button" class="kico" data-act="fechaturma" aria-label="Close">${ic("x")}</button></header>
    <div class="seg"><button type="button" class="${S.soloOn?"":"on"}" data-solo="0">${ic("pessoas")} Group</button><button type="button" class="${S.soloOn?"on":""}" data-solo="1">${ic("pessoa")} One student</button></div>
    ${S.soloOn?`<label class="sololab"><span class="av" style="--pc:${pc(0)}">${esc(ini(S.names[0]||"?"))}</span><input id="soloName" data-name="0" value="${esc(S.names[0])}" maxlength="18" autocomplete="off" aria-label="Student's name"></label>`
      :`<div class="stepper"><button type="button" data-act="minus" aria-label="Remove a player">−</button><output id="count">${n}</output><button type="button" data-act="plus" aria-label="Add a player">+</button></div>
    <div class="names">${S.names.map((nm,i)=>`<label><span class="av" style="--pc:${pc(i)}">${esc(ini(nm||"?"))}</span><input id="name${i}" data-name="${i}" value="${esc(nm)}" maxlength="18" autocomplete="off" aria-label="Player ${i+1}"></label>`).join("")}</div>`}
    <h3>Famous people</h3><div class="seg">${[["all","All"],["general","General"],["gospel","Gospel"]].map(([v,t])=>`<button type="button" class="${(S.fam||"all")===v?"on":""}" data-set="fam" data-val="${v}">${t}</button>`).join("")}</div>
    <div class="actions">${S.players.some(p=>p.pts>0)||S.notes.length?`<button class="btn" data-act="newclass">Reset coins</button>`:""}<span class="spacer"></span><button class="btn play" data-act="fechaturma">Done</button></div></section></div>`}

function renderHub(){
  const tab=abaOn(),lista=naLista();let main="";
  if(tab==="class") main=`<div class="grade">${GAME_LIST.map(tileHTML).join("")}</div>`;
  if(tab==="online") main=`<div class="grade">${GAME_LIST.filter(g=>g.phone).map(tileHTML).join("")}</div>`;
  if(tab==="themes") main=!lista?themePage(S.tview):`<div class="themes">${THEMES.map(t=>`<button type="button" class="thcard${S.theme===t.id?" on":""}" data-themeview="${t.id}" style="--gc:${t.c}"><span class="thart"${coverOf(t.id)?` style="background-image:linear-gradient(180deg,rgba(8,18,56,0),rgba(8,18,56,.35)),url(${coverOf(t.id)})"`:""}>${coverOf(t.id)?"":glyph(t.e,"lg")}</span><b>${esc(t.n)}</b></button>`).join("")}</div>`;
  if(tab==="goals") main=!lista?goalPage(S.gview):`<div class="grade largo">${GOALS.map((g,i)=>`<button type="button" class="tl" data-goalview="${g.id}"><i class="qd" style="--c1:${["#ffc45e","#c79bff","#5fe3a8","#7fb0ff","#ff9bb4"][i]};--c2:${["#f07a1c","#7a44e0","#119a68","#2a5df0","#e2486c"][i]}">${ic(["cronometro","microfone","palavras","peca","brilho"][i])}</i><b>${esc(g.n)}</b></button>`).join("")}</div>`;
  if(tab==="grammar") main=!lista?topicPage(S.topic):`<div class="topics">${Object.keys(GT).sort((a,b)=>LVC.indexOf(GT[a].lvl)-LVC.indexOf(GT[b].lvl)).map(t=>`<button type="button" class="topic${GT[t].lvl===S.level?" on":""}" data-topic2="${t}"><span class="lvp">${GT[t].lvl}</span><b class="disp">${esc(GT[t].name)}</b></button>`).join("")}</div>`;
  if(tab==="cards") main=`<div class="decks">${DECK_IDS().map(id=>{const d=getDeck(id),prev=d.cards[0]&&d.cards[0].photo?d.cards.filter(c=>photoOf(c.photo)).slice(0,3).map(c=>`<img src="${photoOf(c.photo)}" alt="" loading="lazy">`).join(""):d.grammar?`<span class="disp">${esc(GT[d.grammar].lvl)}</span>`:d.cards.slice(0,3).map(c=>glyph(c.img,"sm",c.c)).join("");
      return `<button type="button" class="deck${d.grammar?" gdeck":""}" data-deckopen="${id}"><span class="dprev">${prev}</span><b>${esc(d.name)}</b></button>`}).join("")}</div>`;
  $("#hub").innerHTML=`${lista?`<div class="barra"><div class="seg nv" role="group" aria-label="Level">${Object.keys(LEVELS).map(k=>`<button type="button" class="${S.level===k?"on":""}" data-nv="${k}">${k}</button>`).join("")}</div>
      <button type="button" class="turmab" data-act="turma" aria-label="Class">${S.names.slice(0,S.soloOn?1:4).map((nm,i)=>`<span class="av" style="--pc:${pc(i)}">${esc(ini(nm||"?"))}</span>`).join("")}<b>${S.soloOn?esc(S.names[0]):S.names.length}</b></button></div>
    <nav class="fil" aria-label="Sections">${ABAS.map(([k,i,l])=>`<button type="button" class="${tab===k?"on":""}" data-tab="${k}">${ic(i)}${l}</button>`).join("")}</nav>${TH[S.theme]&&tab!=="cards"&&tab!=="grammar"?`<div>${themeChip()}</div>`:""}`:""}${main}${S.sheet?turmaHTML():""}`;
  renderQRs();
}
function intro(g){return `<section class="abre">${quadro(g.id,"g")}<button class="btn play huge" data-g="start">Start</button>
    <details class="como"><summary>${ic("pergunta")} How to play</summary><ol class="steps">${g.how.map(h=>`<li><span>${h}</span></li>`).join("")}</ol></details></section>${g.options?`<div class="opcs">${g.options()}</div>`:""}`}
function topicGo(kind){const t=S.topic;
  if(kind==="slides"){S.fdeck="g-"+t;openGame("cards",true);GM.cards.act("start")}
  if(kind==="lab"){S.gtopic=t;openGame("grammar",true);GM.grammar.act("start")}
  if(kind==="pics"){S.ptopic=t;openGame("pics",true);GM.pics.act("start")}
}

/* ---------- theme packs (one per area) ----------
   v: [picture, word, Portuguese, example] · tb: [word, forbidden…] · q: [type, question, follow-up]
   jam: one-minute topics · cat: categories · tt: this-or-that · deb: motions · hm: [WORD, clue1, clue2, clue3]
   op: story openings · ppt: absurd presentation titles */
const THEMES=[
{id:"agro",n:"Agronomy & Farming",e:"🚜",c:"#84CC16",
 v:[["🚜","tractor","trator","The tractor works in the field all day."],["🌾","harvest","colheita","The soybean harvest starts in January."],["🌱","seed","semente","Farmers plant the seeds after the first rain."],["🟫","soil","solo","Good soil needs water and nutrients."],["🐄","cattle","gado","Brazil has one of the largest cattle herds in the world."],["💧","irrigation","irrigação","Irrigation helps crops in the dry season."],["🧪","fertilizer","fertilizante","Too much fertilizer can damage the soil."],["🌽","crop","lavoura, cultura","Corn is an important crop in Paraná."],["🐛","pest","praga","Pests can destroy a whole field."],["🏡","farm","fazenda","My grandparents live on a farm."],["🌦️","weather forecast","previsão do tempo","Farmers check the weather forecast every morning."],["☕","coffee beans","grãos de café","Minas Gerais produces a lot of coffee beans."]],
 tb:[["tractor","machine","farm","drive"],["harvest","collect","crop","season"],["cow","milk","animal","farm"],["seed","plant","grow","small"],["rain","water","sky","weather"],["soybean","Brazil","crop","export"]],
 q:[["opinion","Would you like to live on a farm? Why or why not?","What would you miss from the city?"],["opinion","Is technology making farming better or worse?","Give an example of farm technology."],["opinion","Should people buy more food from local farmers?","Where do you buy your fruit and vegetables?"],
  ["story","Tell us about a time you visited a farm or the countryside.","What did you see there?"],["story","Describe a meal you ate that came straight from a farm.","Who cooked it?"],
  ["debate","Agree or disagree: Every school should have a vegetable garden.","Who would take care of it?"],["debate","Agree or disagree: Organic food is worth the higher price.","Do you buy organic food?"],
  ["dilemma","Would you rather grow your own vegetables or raise chickens?","How much time would it take?"],["dilemma","A long drought is coming. Do you sell your cattle now or wait for rain?","What would your family say?"],
  ["roleplay","At the agricultural fair. Asker: you sell tractors. Answerer: you're a farmer with a small budget.","Seller: offer a payment plan."],["roleplay","Asker: you're a journalist. Answerer: you're a farmer explaining how the drought affected your harvest.","Journalist: ask what could help farmers."],
  ["explain","Explain how coffee goes from the farm to your cup.","Which step is the most difficult?"]],
 jam:["Life in the countryside","The perfect farm","Food from Brazil","Rain"],cat:["Things on a farm","Farm animals","Fruits and crops"],
 tt:[["City life","Country life"],["Cows","Chickens"],["Coffee farm","Fruit farm"],["Tractor","Horse"]],
 deb:["Robots will replace most farm workers in 20 years.","Everyone should spend one month working on a farm.","Meat should be more expensive to protect the environment."],
 hm:[["HARVEST","It happens once or twice a year on a farm.","Farmers collect something.","Taking the crops from the field."],["TRACTOR","It's a machine.","It has very big wheels.","Farmers drive it in the field."],["IRRIGATION","It's about water.","It's very useful in the dry season.","A system that gives water to plants."],["FERTILIZER","Farmers put it on the soil.","It helps plants grow.","It can be natural or chemical."]],
 op:["The rain hadn't come for three months, and the old farmer was worried.","One morning, all the cows on Mr. Silva's farm were gone."],
 ppt:["Why cows should have their own social network","How to win a dance competition with a tractor","The secret life of a potato"]},
{id:"music",n:"Music",e:"🎵",c:"#A78BFA",
 v:[["🎸","guitar","violão, guitarra","He plays the guitar in a band."],["🥁","drums","bateria","The drums are very loud."],["🎤","microphone","microfone","The singer holds the microphone."],["📝","lyrics","letra","I love the lyrics of this song."],["🎟️","concert","show","We went to a concert last night."],["🎶","band","banda","My favourite band is from Brazil."],["🎹","piano","piano","She has played the piano since she was six."],["🎧","headphones","fone de ouvido","I listen to music with headphones on the bus."],["📱","playlist","playlist","I made a playlist for the trip."],["🔁","chorus","refrão","Everybody sings the chorus together."],["🎻","violin","violino","The violin sounds beautiful in this song."],["🎭","stage","palco","The band is on stage now."]],
 tb:[["concert","music","show","ticket"],["guitar","play","strings","instrument"],["singer","song","sing","voice"],["playlist","songs","Spotify","list"],["drums","play","loud","band"],["chorus","song","sing","repeat"]],
 q:[["opinion","What song always makes you happy?","When did you first hear it?"],["opinion","Is music today better or worse than music from the 90s?","Give one example."],["opinion","Should children learn a musical instrument at school?","Did you learn one?"],
  ["story","Tell us about the best concert or live show you have been to.","Who were you with?"],["story","Describe a song that reminds you of a special moment.","Why that song?"],
  ["debate","Agree or disagree: Streaming is bad for musicians.","How do artists make money today?"],["debate","Agree or disagree: Talent shows like The Voice help new artists.","Do you watch them?"],
  ["dilemma","Would you rather sing like a star or play any instrument perfectly?","Which instrument?"],["dilemma","Would you rather go to a big festival or a small acoustic show?","Which artist would you see?"],
  ["roleplay","Radio interview. Asker: you're a radio host. Answerer: you're a singer launching a new album.","Host: ask about the inspiration."],["roleplay","Asker: you're a neighbour. Answerer: your band practises at home every night.","Find a solution together."],
  ["explain","Explain why music is important in your life.","What do you listen to when you study or work?"]],
 jam:["My favourite singer","Music and emotions","Learning an instrument","The perfect playlist"],cat:["Musical instruments","Singers or bands","Music styles"],
 tt:[["Rock","Samba"],["Live music","Recorded music"],["Headphones","Speakers"],["Sing","Dance"]],
 deb:["Streaming apps should pay musicians more.","Everyone should learn to read music at school.","Songs with explicit lyrics should not be played on the radio."],
 hm:[["GUITAR","It's an instrument.","It usually has six strings.","Rock and samba musicians play it."],["CHORUS","It's a part of a song.","It repeats many times.","Everybody sings this part together."],["CONCERT","It's an event.","You need a ticket.","You watch musicians play live."],["HEADPHONES","You wear them.","They are on your head or ears.","You listen to music without disturbing others."]],
 op:["The band had ten minutes to go on stage, and the singer had lost her voice.","When Leo opened the old piano, he found a letter inside."],
 ppt:["Why cats are the best DJs","How to write a hit song about your fridge","The history of the triangle (the instrument)"]},
{id:"film",n:"Series & Films",e:"🎬",c:"#F472B6",
 v:[["🎭","actor","ator","He is my favourite actor."],["🎬","director","diretor","The director won an Oscar."],["📖","plot","enredo","The plot is very confusing."],["📺","season","temporada","The new season comes out in March."],["›️","episode","episódio","I watched three episodes last night."],["🎞️","trailer","trailer","The trailer looks amazing."],["💬","subtitles","legendas","I watch series with English subtitles."],["🤐","spoiler","spoiler","Don't tell me the ending. No spoilers!"],["🍿","popcorn","pipoca","We always eat popcorn at the cinema."],["🦸","character","personagem","Who is your favourite character?"],["🎥","scene","cena","The final scene made me cry."],["🛋️","binge-watch","maratonar","We binge-watched the whole series this weekend."]],
 tb:[["popcorn","cinema","eat","corn"],["spoiler","ending","tell","series"],["actor","film","act","Hollywood"],["Netflix","series","watch","stream"],["subtitles","words","screen","read"],["trailer","film","short","video"]],
 q:[["opinion","What series are you watching right now? Would you recommend it?","Who is your favourite character?"],["opinion","Is it better to watch films at home or at the cinema?","When did you last go to the cinema?"],["opinion","Do you prefer films with a happy ending or a sad ending?","Give an example."],
  ["story","Tell us about a film that made you cry or laugh a lot.","Who were you with?"],["story","Describe the worst film you have ever watched.","Why did you finish it?"],
  ["debate","Agree or disagree: Books are always better than their film adaptations.","Give one example."],["debate","Agree or disagree: Watching series in English is the best way to learn.","Do you use subtitles?"],
  ["dilemma","Would you rather be the main actor in a film or its director?","What kind of film?"],["dilemma","Your friend tells you the ending of the series you love. Do you keep watching?","How would you react?"],
  ["roleplay","Movie night. Asker and answerer: you're friends choosing a film. You have very different tastes.","Agree on one film."],["roleplay","Asker: you're a film critic. Answerer: you're the director of a film the critic didn't like.","Director: defend your film."],
  ["explain","Explain the plot of a series you love without saying its name. The group guesses.","Why do you like it?"]],
 jam:["My favourite series","Films I watched as a child","Superheroes","The perfect cinema"],cat:["Films or series","Actors or actresses","Film genres"],
 tt:[["Cinema","Netflix at home"],["Comedy","Horror"],["Dubbed","Subtitled"],["Marvel","DC"]],
 deb:["Series are better than films.","Remakes of old films should stop.","Cinemas will disappear in 20 years."],
 hm:[["POPCORN","It's food.","You often eat it at the cinema.","It's made from corn."],["TRAILER","It's a short video.","You see it before a film comes out.","It shows the best scenes."],["SUBTITLES","They appear on the screen.","You read them.","They translate what the actors say."],["EPISODE","It's part of something bigger.","A series has many of them.","One part of a season."]],
 op:["The film was about to start when the lights went out and somebody screamed.","Clara woke up inside her favourite TV series."],
 ppt:["What superheroes do on Mondays","Why every film needs a talking dog","The science of popcorn noise"]},
{id:"faith",n:"Bible & Life with God",e:"✝️",c:"#FCD34D",
 v:[["🙏","prayer","oração","Prayer is a conversation with God."],["📖","Bible","Bíblia","I read the Bible every morning."],["✨","faith","fé","Faith helps me in difficult times."],["🕊️","grace","graça","Grace is a gift we don't deserve."],["🤝","forgiveness","perdão","Forgiveness can heal a relationship."],["👣","disciple","discípulo","Jesus had twelve disciples."],["🌱","parable","parábola","Jesus taught with parables."],["🎶","psalm","salmo","Psalm 23 begins with 'The Lord is my shepherd'."],["🌤️","blessing","bênção","My family is a blessing."],["✝️","cross","cruz","The cross is a symbol of the Christian faith."],["⚓","hope","esperança","We have hope for the future."],["💛","gratitude","gratidão","Gratitude changes the way we see life."]],
 tb:[["Bible","book","read","God"],["prayer","pray","God","talk"],["Noah","ark","flood","animals"],["David","Goliath","giant","king"],["Christmas","Jesus","birth","December"],["Moses","Egypt","sea","commandments"]],
 q:[["opinion","What does a life with God look like day to day?","What helps you stay close to God?"],["opinion","Which Bible story inspires you the most? Why?","What can we learn from it today?"],["opinion","Why is forgiveness so difficult sometimes?","Can you forgive and still remember?"],
  ["story","Tell us about a time when you saw God's care in your life.","How did you feel?"],["story","Tell the story of David and Goliath in your own words.","What 'giants' do people face today?"],
  ["debate","Agree or disagree: It's easier to have faith when life is difficult.","Why do you think so?"],["debate","Agree or disagree: Young people need more Bible teaching at church.","How should it be taught?"],
  ["dilemma","Would you rather spend a day with Peter or with Paul?","What would you ask him?"],["dilemma","A friend asks you to lie to protect them. What do you do?","Which Bible verse helps you decide?"],
  ["roleplay","Asker: you're a friend going through a hard time. Answerer: encourage your friend with words of hope.","Asker: ask 'Why is this happening to me?'"],["roleplay","Asker: you're a tourist in Jerusalem. Answerer: you're a guide explaining a famous Bible place.","Tourist: ask about the history."],
  ["explain","Explain a parable of Jesus to someone who has never read the Bible.","What is the main lesson?"]],
 jam:["My favourite Bible verse","Gratitude","A hero of the Bible","Prayer"],cat:["Bible characters","Books of the Bible","Places in the Bible"],
 tt:[["Old Testament","New Testament"],["Pray in the morning","Pray at night"],["Psalms","Proverbs"],["Read alone","Read in a group"]],
 deb:["Social media helps people share their faith.","Every Christian should read the whole Bible at least once.","Gratitude is more important than happiness."],
 hm:[["FORGIVENESS","It's a gift you give to others.","Jesus taught us to do it 'seventy times seven'.","Letting go of anger after someone hurts you."],["PARABLE","Jesus told many of them.","The Prodigal Son is one.","A short story with a lesson."],["PSALMS","It's a book of the Bible.","David wrote many of them.","Songs and prayers to God."],["GRATITUDE","It's a feeling.","You show it by saying thank you.","Being thankful for what you have."]],
 op:["The storm was getting stronger, and the disciples were afraid in the boat.","When the young man came home after years away, his father ran to meet him."],
 ppt:["Life inside Noah's ark: a zookeeper's report","Planning lunch for 5,000 people with five loaves and two fish","Jonah's guide to travelling by sea"]},
{id:"travel",n:"Travel",e:"✈️",c:"#38BDF8",
 v:[["🛂","passport","passaporte","Don't forget your passport!"],["🧳","suitcase","mala","My suitcase is too heavy."],["🎫","boarding pass","cartão de embarque","Show your boarding pass at the gate."],["✈️","flight","voo","The flight to Lisbon takes nine hours."],["📅","reservation","reserva","I have a reservation for two nights."],["📸","tourist","turista","The tourists took photos of everything."],["🗺️","map","mapa","We used a map to find the museum."],["💱","currency","moeda","The local currency in the UK is the pound."],["🎁","souvenir","lembrancinha","I bought a souvenir for my mother."],["⏰","delay","atraso","There was a two-hour delay."],["🎒","backpack","mochila","I travel with just a backpack."],["🗽","landmark","ponto turístico","The Statue of Liberty is a famous landmark."]],
 tb:[["passport","travel","document","country"],["suitcase","clothes","bag","trip"],["airport","plane","flight","travel"],["souvenir","gift","buy","trip"],["jet lag","tired","time","flight"],["beach","sea","sand","sun"]],
 q:[["opinion","What makes a trip perfect for you?","Who is your ideal travel partner?"],["opinion","Is it better to plan every detail or be spontaneous when you travel?","What happened the last time you didn't plan?"],["opinion","Which country would you like to visit next? Why?","What would you do there first?"],
  ["story","Tell us about the best trip you have ever taken.","Would you go back?"],["story","Describe a travel problem you had (lost bag, delay, wrong hotel…).","How did you solve it?"],
  ["debate","Agree or disagree: You should always learn a few words of the local language before a trip.","Which words?"],["debate","Agree or disagree: Travelling is the best education.","What did travel teach you?"],
  ["dilemma","Would you rather travel alone for a month or with your family for a week?","Where would you go?"],["dilemma","Your flight is cancelled. Do you wait 24 hours or take a 14-hour bus?","What would you do while waiting?"],
  ["roleplay","Hotel check-in. Asker: you're the receptionist. Answerer: your reservation isn't in the system.","Receptionist: offer a solution."],["roleplay","Asker: you're an immigration officer. Answerer: you're a tourist arriving in the USA.","Officer: ask 'What's the purpose of your visit?'"],
  ["explain","Explain how to travel cheaply.","What's your best tip?"]],
 jam:["My dream destination","Airports","Travelling with family","Things I always pack"],cat:["Countries","Cities","Things in a suitcase"],
 tt:[["Beach","Mountains"],["Hotel","Airbnb"],["Plane","Road trip"],["Plan everything","Go with the flow"]],
 deb:["Tourists should pay a tax to visit popular cities.","Travelling alone is better than travelling with friends.","Everyone should live abroad for at least one year."],
 hm:[["PASSPORT","You need it to travel to other countries.","It has your photo.","An official travel document."],["SUITCASE","You carry it on trips.","It often has wheels.","You put your clothes in it."],["SOUVENIR","You buy it on a trip.","It helps you remember a place.","A small gift from a trip."],["LANDMARK","Tourists take photos of it.","The Eiffel Tower is one.","A famous place or building."]],
 op:["When Paula opened her suitcase at the hotel, it wasn't her suitcase.","The plane landed in the wrong country."],
 ppt:["How to pack for Mars","A tourist guide to your own kitchen","Why pigeons are the best travel agents"]},
{id:"food",n:"Cooking",e:"🍳",c:"#FB923C",
 v:[["📋","recipe","receita","This recipe is from my grandmother."],["🧂","ingredient","ingrediente","We need five ingredients."],["🔥","oven","forno","Put the cake in the oven for 40 minutes."],["🍳","frying pan","frigideira","Heat some oil in a frying pan."],["🍲","boil","ferver","Boil the water for the pasta."],["🔪","chop","picar","Chop the onions very small."],["🍰","bake","assar","I bake bread on Sundays."],["🌶️","spicy","apimentado","Mexican food is often spicy."],["🍮","dessert","sobremesa","What's for dessert?"],["🥡","leftovers","sobras","We had leftovers for lunch."],["🧄","seasoning","tempero","Garlic is my favourite seasoning."],["👅","taste","provar, sabor","Taste the soup before you add salt."]],
 tb:[["oven","bake","hot","kitchen"],["recipe","cook","instructions","book"],["dessert","sweet","after","cake"],["chef","cook","restaurant","kitchen"],["feijoada","beans","Brazil","pork"],["barbecue","meat","grill","churrasco"]],
 q:[["opinion","What is the most special dish in your family?","Who cooks it?"],["opinion","Is cooking a chore or a pleasure for you?","What do you cook best?"],["opinion","Which country has the best food in the world?","What's your favourite dish from there?"],
  ["story","Tell us about a cooking disaster you had.","Did anyone eat it?"],["story","Describe the best meal you have ever eaten.","Where was it?"],
  ["debate","Agree or disagree: Everyone should know how to cook five basic dishes.","Which five?"],["debate","Agree or disagree: Fast food should be more expensive.","Why?"],
  ["dilemma","Would you rather eat only Brazilian food or only Italian food for a year?","What would you miss?"],["dilemma","Would you rather be a great cook or have a personal chef?","What would you ask the chef to cook?"],
  ["roleplay","Cooking show. Asker: you're the TV host. Answerer: you're a chef explaining how to make a famous dish.","Host: ask for a secret tip."],["roleplay","Asker: you're a waiter. Answerer: you're a customer and there's a problem with your food.","Waiter: offer something."],
  ["explain","Explain the recipe for a typical dish from your region, step by step.","What's the secret ingredient?"]],
 jam:["My grandmother's kitchen","Brazilian food","Breakfast around the world","My favourite restaurant"],cat:["Ingredients","Dishes","Things in a kitchen"],
 tt:[["Sweet","Savoury"],["Cook at home","Eat out"],["Pizza","Burger"],["Rice and beans","Pasta"]],
 deb:["Cooking should be a school subject.","Eating meat will be rare in 30 years.","Restaurants should show calories on the menu."],
 hm:[["RECIPE","You follow it in the kitchen.","It has ingredients and steps.","Instructions for cooking a dish."],["DESSERT","You eat it at the end of a meal.","It's usually sweet.","Cake, ice cream or pudding."],["OVEN","It's in the kitchen.","It gets very hot.","You bake cakes and bread in it."],["SEASONING","You add it to food.","Salt and pepper are examples.","It gives food more flavour."]],
 op:["The famous chef tasted the soup and dropped his spoon.","It was Grandma's birthday, the cake was still in the oven, and the oven was making a strange noise."],
 ppt:["Why pineapple belongs on everything","A scientific study of the perfect pão de queijo","How to cook dinner using only a hairdryer"]},
{id:"fitness",n:"Exercise & Fitness",e:"🏋️",c:"#22C55E",
 v:[["🏃","run","correr","I run in the park three times a week."],["🚴","cycling","ciclismo","Cycling is good for your knees."],["🏊","swimming","natação","Swimming works the whole body."],["🧘","yoga","yoga","Yoga helps me relax."],["🏋️","weights","pesos","Lift the weights slowly."],["🤸","stretching","alongamento","Always do some stretching after training."],["💦","sweat","suar, suor","I sweat a lot when it's hot."],["🔥","warm up","aquecer","Warm up for ten minutes before you start."],["🦾","muscle","músculo","This exercise works the leg muscles."],["⏱️","rest","descanso","Rest is as important as training."],["🥤","protein shake","shake de proteína","He drinks a protein shake after the gym."],["👟","sneakers","tênis","I need new sneakers for running."]],
 tb:[["gym","exercise","weights","train"],["running","run","fast","legs"],["yoga","relax","stretch","mat"],["sweat","hot","water","body"],["marathon","run","42","race"],["push-up","arms","floor","exercise"]],
 q:[["opinion","What kind of exercise do you enjoy most?","How often do you do it?"],["opinion","Is it better to exercise in the morning or at night?","Why?"],["opinion","What stops people from exercising regularly?","What helps you stay motivated?"],
  ["story","Tell us about the hardest workout or race you have ever done.","How did you feel the next day?"],["story","Describe how you started (or stopped) a sport.","What happened?"],
  ["debate","Agree or disagree: Walking is enough exercise for most people.","How many steps a day?"],["debate","Agree or disagree: Gyms should be free for everyone.","Who would pay?"],
  ["dilemma","Would you rather run a marathon or climb a mountain?","How would you prepare?"],["dilemma","Would you rather train alone with headphones or in a group class?","Why?"],
  ["roleplay","At the gym. Asker: you're the receptionist. Answerer: you want to join but you have many questions about prices and classes.","Receptionist: offer a free class."],["roleplay","Asker: you're a friend who never exercises. Answerer: convince your friend to start.","Asker: give excuses."],
  ["explain","Explain how to do your favourite exercise correctly.","What's the most common mistake?"]],
 jam:["My weekly exercise","Sports I loved as a child","Healthy habits","The gym"],cat:["Sports","Body parts","Things in a gym"],
 tt:[["Gym","Outdoor exercise"],["Running","Swimming"],["Morning workout","Night workout"],["Yoga","CrossFit"]],
 deb:["Physical education should be every day at school.","Fitness apps are better than personal trainers.","Professional athletes earn too much money."],
 hm:[["TREADMILL","It's a machine at the gym.","You walk or run on it.","You run but you don't go anywhere!"],["MARATHON","It's a race.","It's 42 kilometres long.","Runners train for months for it."],["STRETCHING","You do it before or after exercise.","It helps your muscles.","Yoga has a lot of it."],["MUSCLE","You have hundreds in your body.","They get bigger with training.","Biceps are an example."]],
 op:["On the morning of the marathon, Ana couldn't find her running shoes.","The new gym in town had one very strange rule."],
 ppt:["Training your cat for the Olympics","Why the sofa is the best gym machine","Ten exercises you can do while waiting for the bus"]},
{id:"barber",n:"Barbershop",e:"💈",c:"#F87171",
 v:[["✂️","haircut","corte de cabelo","I need a haircut before the wedding."],["🧔","beard","barba","He's growing a beard."],["👨","moustache","bigode","My grandfather has a big moustache."],["🪒","shave","barbear","The barber gave me a clean shave."],["📶","fade","degradê","I'd like a low fade on the sides."],["💈","barbershop","barbearia","The barbershop is full on Saturdays."],["🧴","hair gel","gel de cabelo","I use a little hair gel every day."],["📅","appointment","horário marcado","I have an appointment at 3 p.m."],["🪞","mirror","espelho","Look in the mirror. Do you like it?"],["💵","tip","gorjeta","I always leave a tip for my barber."],["♨️","hot towel","toalha quente","The hot towel softens the beard before the shave."],["📏","trim","aparar","Just a trim, please. Not too short."]],
 tb:[["haircut","hair","cut","scissors"],["beard","face","hair","grow"],["barber","hair","cut","shop"],["razor","shave","sharp","blade"],["mirror","look","glass","reflection"],["bald","hair","head","no"]],
 q:[["opinion","What makes a barbershop great: the haircut, the conversation or the atmosphere?","What's your favourite barbershop like?"],["opinion","Do men care more about their appearance today than 20 years ago?","Why?"],["opinion","Beard or no beard: which looks more professional?","Does it depend on the job?"],
  ["story","Tell us about the worst haircut you ever had.","What did people say?"],["story","Describe a funny conversation you had (or heard) at a barbershop or salon.","Who was talking?"],
  ["debate","Agree or disagree: A barber is also a kind of therapist.","What do people talk about?"],["debate","Agree or disagree: Haircuts should be cheaper.","How much is a fair price?"],
  ["dilemma","Would you rather never cut your hair again or shave your head every week?","What would people say?"],["dilemma","Your barber made a mistake on your haircut. Do you tell him or say it's fine?","How would you say it politely?"],
  ["roleplay","Asker: you're the barber. Answerer: you're a client who wants a modern style but can't explain it.","Barber: show options and ask questions."],["roleplay","Asker: you're a new client calling the barbershop. Answerer: you're the receptionist booking appointments.","Receptionist: the only free time is at 8 a.m."],
  ["explain","Explain how to take care of a beard.","Which products do you need?"]],
 jam:["The perfect haircut","My barber","Hairstyles through the decades","Taking care of yourself"],cat:["Hairstyles","Things in a barbershop","Products for hair or skin"],
 tt:[["Short hair","Long hair"],["Beard","Clean shave"],["Barbershop","Haircut at home"],["Gel","Natural"]],
 deb:["Barbershops should open on Sundays.","Appearance is important in a job interview.","Kids should choose their own haircut."],
 hm:[["BARBER","It's a job.","This person works with scissors.","He cuts hair and shaves beards."],["MOUSTACHE","It's hair.","It grows on a man's face.","It's above the mouth."],["RAZOR","It's very sharp.","Barbers use it.","You shave with it."],["APPOINTMENT","You book it.","It has a day and a time.","A meeting with the barber, doctor or dentist."]],
 op:["The barber was halfway through the haircut when the power went out.","A famous footballer walked into Joe's small barbershop and asked for 'something different'."],
 ppt:["The history of the moustache in five minutes","How to cut your hair using only a fork","Why every superhero needs a good barber"]},
{id:"trainer",n:"Personal Trainer",e:"⏱️",c:"#10B981",
 v:[["🎯","goal","meta","My goal is to run 10 km."],["🤝","client","cliente","The trainer has ten clients."],["🔁","set","série","Do three sets of ten."],["🔢","rep","repetição","Two more reps! You can do it!"],["🧍","posture","postura","Good posture protects your back."],["🩹","injury","lesão","He has a knee injury."],["🥗","diet","dieta, alimentação","A balanced diet gives you energy."],["📈","progress","progresso","Take photos to see your progress."],["🔥","motivation","motivação","Music helps my motivation."],["📋","assessment","avaliação física","The first session is a physical assessment."],["😴","rest day","dia de descanso","Sunday is my rest day."],["🧱","core","abdômen, core","Planks make your core stronger."]],
 tb:[["goal","target","want","achieve"],["diet","food","eat","weight"],["injury","hurt","pain","doctor"],["motivation","energy","want","inspire"],["squat","legs","exercise","down"],["plank","core","floor","hold"]],
 q:[["opinion","What is the most important quality in a personal trainer?","Have you ever had one?"],["opinion","Is it more important to train hard or to eat well?","Why?"],["opinion","How do you stay motivated when results are slow?","What's your advice?"],
  ["story","Tell us about a goal you achieved with hard work.","How long did it take?"],["story","Describe a time you got injured or tired of training. What did you do?","What did you learn?"],
  ["debate","Agree or disagree: Everyone can get fit. No excuses.","What are the real obstacles?"],["debate","Agree or disagree: Social media gives people unrealistic body goals.","How can we avoid that?"],
  ["dilemma","Would you rather lose 5 kilos or run 5 kilometres without stopping?","Why that goal?"],["dilemma","Your client wants fast results with an extreme diet. Do you accept or refuse?","How do you explain your decision?"],
  ["roleplay","First session. Asker: you're a personal trainer. Answerer: you're a new client. Talk about goals, habits and health.","Trainer: ask about injuries."],["roleplay","Asker: you're a client who wants to quit. Answerer: you're the trainer. Keep your client motivated.","Client: say you have no time."],
  ["explain","Explain a simple 20-minute workout someone can do at home.","Which exercise is the hardest?"]],
 jam:["My fitness goals","Healthy eating","How to stay motivated","Rest and sleep"],cat:["Exercises","Healthy foods","Words about the body"],
 tt:[["Cardio","Weights"],["Diet","Exercise"],["Personal trainer","Fitness app"],["Short intense workout","Long easy workout"]],
 deb:["Personal trainers should also study nutrition.","Twenty minutes every day is better than two hours twice a week.","Fitness influencers do more good than harm."],
 hm:[["SQUAT","It's an exercise.","It works your legs.","You bend your knees and go down."],["PROGRESS","Every client wants it.","You can see it in a chart.","Getting better over time."],["POSTURE","It's how you hold your body.","Bad posture can cause back pain.","Sit up straight to have good …"],["NUTRITION","It's about food.","Good … gives you energy.","The science of eating well."]],
 op:["On the first day of training, the new client said: 'I have a secret.'","The trainer's phone rang in the middle of the workout. It was a famous actor."],
 ppt:["How to train a sloth for a marathon","Why burpees were invented by villains","The perfect workout for people who hate workouts"]},
{id:"football",n:"Football",e:"⚽",c:"#16A34A",
 v:[["🥅","goal","gol","What a goal!"],["🧑‍⚖️","referee","árbitro","The referee gave a red card."],["⚽","penalty","pênalti","He missed the penalty."],["🚩","offside","impedimento","The goal was offside."],["🎯","striker","atacante","The striker scored twice."],["🧤","goalkeeper","goleiro","The goalkeeper saved the penalty."],["📋","coach","técnico","The coach changed the team at half-time."],["📣","fans","torcida","The fans sang the whole game."],["🏟️","stadium","estádio","The stadium holds 70,000 people."],["🤝","draw","empate","The match ended in a draw."],["🏆","championship","campeonato","Our team won the championship."],["🟨","yellow card","cartão amarelo","He got a yellow card for a foul."]],
 tb:[["goal","score","ball","net"],["referee","whistle","card","rules"],["penalty","kick","spot","goalkeeper"],["World Cup","FIFA","countries","trophy"],["offside","rule","flag","position"],["stadium","fans","match","seats"]],
 q:[["opinion","Who is the best footballer of all time? Why?","Who is the best right now?"],["opinion","What is your team, and why do you support it?","Who taught you to support it?"],["opinion","Should VAR be used in every match?","Has VAR ever made your team angry?"],
  ["story","Tell us about the most exciting match you have ever watched.","Where did you watch it?"],["story","Describe a time you played football with friends or at school.","Were you good?"],
  ["debate","Agree or disagree: Footballers earn too much money.","What would be fair?"],["debate","Agree or disagree: Women's football deserves the same attention as men's.","Do you watch it?"],
  ["dilemma","Would you rather win the World Cup with Brazil or the Champions League with your favourite club?","Why?"],["dilemma","Your team is losing 1–0 with ten minutes left. Attack or defend?","Who comes on?"],
  ["roleplay","Post-match interview. Asker: you're a sports journalist. Answerer: you're the coach whose team just lost 4–0.","Journalist: ask about the future."],["roleplay","Asker: you're a club director. Answerer: you're a young player negotiating your first contract.","Director: offer less money."],
  ["explain","Explain the offside rule to someone who has never watched football.","Why does the rule exist?"]],
 jam:["My favourite team","The World Cup","Football in Brazil","My best football memory"],cat:["Football clubs","Football players","Countries in the World Cup"],
 tt:[["Watch at the stadium","Watch at home"],["Attack","Defence"],["Brazilian league","European league"],["Play","Watch"]],
 deb:["VAR has made football worse.","Football clubs should be owned by their fans.","Footballers should be role models."],
 hm:[["GOALKEEPER","He or she can use their hands.","Wears gloves.","The player who protects the goal."],["REFEREE","Has a whistle.","Shows yellow and red cards.","The person who controls the match."],["PENALTY","It's a kick.","It happens after a foul in the area.","Just the kicker and the goalkeeper."],["CHAMPIONSHIP","Teams play many matches in it.","The winner gets a trophy.","A competition to find the best team."]],
 op:["It was the last minute of the final, and the referee pointed to the penalty spot.","The young player's phone rang. It was the national team coach."],
 ppt:["Why the ball is always round: a conspiracy","How to celebrate a goal like a ballet dancer","Football tactics explained with pizza"]},
{id:"politics",n:"Politics & Citizenship",e:"🏛️",c:"#94A3B8",
 v:[["🗳️","vote","votar","Most adults in Brazil have to vote."],["📅","election","eleição","The next election is in October."],["🙋","candidate","candidato","Each candidate presented their ideas."],["🏛️","government","governo","The government announced a new plan."],["📜","law","lei","A new law protects animals."],["💰","tax","imposto","We pay tax when we buy things."],["🧑‍🤝‍🧑","citizen","cidadão","Every citizen has rights and duties."],["🎙️","debate","debate","The candidates met for a TV debate."],["🏙️","mayor","prefeito(a)","The mayor visited the new hospital."],["👔","president","presidente","The president gave a speech."],["📊","opinion poll","pesquisa de opinião","The latest opinion poll shows a close race."],["📣","protest","protesto","Thousands of people joined the protest."]],
 tb:[["vote","election","choose","ballot"],["president","country","leader","government"],["law","rule","congress","legal"],["tax","pay","money","government"],["mayor","city","leader","election"],["citizen","person","country","rights"]],
 q:[["opinion","What makes a good leader for a city or a country?","Which quality is most important?"],["opinion","Should politics be taught at school? How?","At what age?"],["opinion","What is one problem in your city that should be solved first?","How would you solve it?"],
  ["story","Tell us about the first time you voted, or how you feel about voting.","How did you choose?"],["story","Describe a time your community worked together to solve a local problem.","What was the result?"],
  ["debate","Agree or disagree: Voting should be optional.","What would change?"],["debate","Agree or disagree: Politicians should have a maximum age.","What age?"],
  ["dilemma","Your city has money for one project only: a new hospital or a new school. Which one?","Why?"],["dilemma","Would you rather be the mayor of your city for one year or a teacher for ten years?","What would you change first?"],
  ["roleplay","City council meeting. Asker: you're the mayor. Answerer: you're a citizen complaining about a problem in your street.","Mayor: promise a solution with a date."],["roleplay","TV debate. Asker: you're the presenter. Answerer: you're a candidate explaining one invented idea for the city.","Presenter: ask how you will pay for it."],
  ["explain","Explain how elections work in Brazil to a foreign friend.","What surprises foreigners?"]],
 jam:["My ideal city","Rights and duties","How to make a good decision","Young people and politics"],cat:["Words about elections","Capital cities","Public services"],
 tt:[["Online voting","Paper voting"],["Public transport","Private cars"],["Local news","International news"],["Speak in public","Write a letter"]],
 deb:["People should be able to vote on their phones.","Politicians should use public hospitals and schools.","Social media should not show political ads."],
 hm:[["ELECTION","It happens every few years.","People choose their leaders.","A day when citizens vote."],["CANDIDATE","This person wants to win.","Their photo appears on posters.","A person who wants to be elected."],["DEMOCRACY","It's a system of government.","It started in ancient Greece.","Power belongs to the people."],["CITIZEN","You are one.","You have rights and duties.","A member of a country."]],
 op:["The day before the election, all the posters in the city disappeared.","The new mayor's first decision surprised everybody."],
 ppt:["Why cats should be allowed to vote","My campaign to become president of my kitchen","A new law: every Monday is a holiday"]},
{id:"holidays",n:"Holidays & Celebrations",e:"🎉",c:"#F59E0B",
 v:[["🎄","Christmas","Natal","We have dinner with the whole family at Christmas."],["🎆","New Year's Eve","Réveillon","On New Year's Eve, many Brazilians wear white."],["🐣","Easter","Páscoa","Children look for chocolate eggs at Easter."],["🎭","Carnival","Carnaval","Carnival is the biggest party in Brazil."],["🎂","birthday","aniversário","My birthday is in June."],["🎇","fireworks","fogos de artifício","The fireworks start at midnight."],["🎺","parade","desfile","The samba schools have a parade in Rio."],["🦸","costume","fantasia","What costume are you wearing to the party?"],["🎁","gift","presente","I bought a gift for my sister."],["🎈","decorations","decoração","We put up the decorations in December."],["🗓️","long weekend","feriadão","We're going to the beach on the long weekend."],["🌽","June Festival","Festa Junina","At the June Festival, people eat corn and dance quadrilha."]],
 tb:[["Christmas","December","Santa","gifts"],["Carnival","party","February","samba"],["Easter","eggs","chocolate","rabbit"],["birthday","cake","age","party"],["fireworks","sky","New Year","noise"],["Halloween","October","costume","scary"]],
 q:[["opinion","What is your favourite holiday of the year? Why?","How do you celebrate it?"],["opinion","Do you prefer big parties or quiet celebrations?","Why?"],["opinion","Which holiday from another country would you like to celebrate?","What do people do?"],
  ["story","Tell us about your best New Year's Eve.","Where were you?"],["story","Describe a family tradition you have during a holiday.","Who started it?"],
  ["debate","Agree or disagree: Christmas has become too commercial.","How can we change that?"],["debate","Agree or disagree: Brazil has too many public holidays.","Which one would you keep?"],
  ["dilemma","Would you rather spend Carnival in Salvador or at a quiet beach?","Who would you go with?"],["dilemma","Would you rather get one big gift or many small gifts?","What's the best gift you ever got?"],
  ["roleplay","Asker: you're planning a surprise party. Answerer: you're the friend helping. Decide the date, food, music and guests.","Asker: the budget is very small."],["roleplay","Asker: you're a foreign friend. Answerer: explain how Brazilians celebrate the June Festival.","Foreign friend: ask about the food."],
  ["explain","Explain how your family celebrates Christmas, step by step.","What's the best part?"]],
 jam:["My favourite holiday","Carnival","Gifts","Family traditions"],cat:["Holidays and celebrations","Party food","Things you give as gifts"],
 tt:[["Christmas","New Year's Eve"],["Carnival","June Festival"],["Travel on holidays","Stay at home"],["Give gifts","Receive gifts"]],
 deb:["Christmas gifts should only be for children.","Fireworks should be silent to protect animals.","Every country should have one day a year with no phones."],
 hm:[["FIREWORKS","You see them in the sky.","They are very loud.","People watch them on New Year's Eve."],["COSTUME","You wear it to a party.","People wear them at Carnival and Halloween.","Special clothes to look like someone else."],["CARNIVAL","It's a big festival.","It happens before Lent.","Samba, parades and costumes."],["DECORATION","You put it up for a party.","Balloons and lights are examples.","Something that makes a place look beautiful."]],
 op:["On Christmas Eve, a mysterious box with no name appeared under the tree.","The samba school's main float broke down five minutes before the parade."],
 ppt:["Why Santa should move to Brazil","The secret meeting of the Easter Bunnies","A new holiday: International Pizza Day"]},
{id:"leadership",n:"Leadership",e:"🧭",c:"#C9A45C",
 v:[["🧭","leader","líder","A good leader listens first."],["👥","team","equipe","Our team works well together."],["🔭","vision","visão","The company has a clear vision for 2030."],["💬","feedback","feedback","Can you give me some feedback on my presentation?"],["📤","delegate","delegar","Good managers delegate tasks."],["⚖️","decision","decisão","It was a difficult decision."],["🎯","goal","meta","Our goal is to grow 10% this year."],["🤝","mentor","mentor","My mentor helped me a lot in my career."],["📌","responsibility","responsabilidade","Taking responsibility for mistakes builds respect."],["⚡","conflict","conflito","They solved the conflict with a conversation."],["🔒","trust","confiança","Trust takes years to build."],["✨","inspire","inspirar","She inspires everyone around her."]],
 tb:[["leader","boss","team","lead"],["team","group","together","work"],["feedback","opinion","comment","improve"],["decision","choose","decide","option"],["meeting","talk","office","people"],["goal","target","achieve","objective"]],
 q:[["opinion","What makes someone a great leader?","Who is a leader you admire?"],["opinion","Are leaders born or made?","Can you give an example?"],["opinion","Is it better for a leader to be loved or respected?","Why?"],
  ["story","Tell us about a time you had to lead a group.","What was difficult?"],["story","Describe the best boss or leader you have ever had.","What did you learn from them?"],
  ["debate","Agree or disagree: A leader should always be the first to arrive and the last to leave.","Is that healthy?"],["debate","Agree or disagree: The best leaders are quiet people.","Give an example."],
  ["dilemma","Your best friend on the team is making many mistakes. Do you give honest feedback or protect them?","How would you say it?"],["dilemma","Would you rather lead a big team with a small salary or work alone with a big salary?","Why?"],
  ["roleplay","Asker: you're a team member who is always late. Answerer: you're the leader having a difficult conversation.","Team member: explain your problem."],["roleplay","Asker: you're the CEO. Answerer: present your idea to improve the company in two minutes.","CEO: ask about the cost."],
  ["explain","Explain how to give good feedback.","What should you avoid?"]],
 jam:["A leader I admire","Teamwork","Making difficult decisions","Leading by example"],cat:["Qualities of a good leader","Famous leaders","Things a manager does"],
 tt:[["Lead","Follow"],["Big team","Small team"],["Strict leader","Friendly leader"],["Plan","Improvise"]],
 deb:["Leadership can be learned in a classroom.","Employees should choose their own managers.","A leader should never show weakness."],
 hm:[["LEADER","This person guides a group.","A team captain is one.","The person in charge."],["FEEDBACK","You give it and receive it.","It can be positive or negative.","Comments that help someone improve."],["DELEGATE","Good managers do it.","It means giving tasks to others.","You can't do everything alone, so you …"],["TEAMWORK","It needs more than one person.","It's important in sports and companies.","Working together to reach a goal."]],
 op:["On her first day as manager, Julia discovered that the whole team had resigned.","The captain was injured, and someone had to lead the team in the final."],
 ppt:["Leadership lessons from a flock of ducks","How to run a meeting with your pets","Why every team needs a person who brings snacks"]},
{id:"work",n:"Workplace",e:"💼",c:"#0EA5E9",
 v:[["📅","meeting","reunião","We have a meeting at 10 a.m."],["⏳","deadline","prazo","The deadline is on Friday."],["🤝","colleague","colega de trabalho","My colleagues are very friendly."],["📧","email","e-mail","I'll send you an email."],["💰","salary","salário","She got a better salary at her new job."],["📈","promotion","promoção","He got a promotion last year."],["🏖️","day off","folga","I'm taking a day off on Monday."],["🌙","overtime","hora extra","I worked overtime all week."],["🗣️","job interview","entrevista de emprego","I have a job interview tomorrow."],["📄","resume","currículo","Send your resume to this address."],["👔","boss","chefe","My boss is on holiday."],["🏠","remote work","trabalho remoto","I do remote work three days a week."]],
 tb:[["meeting","talk","office","boss"],["deadline","date","finish","late"],["boss","manager","work","chief"],["salary","money","month","pay"],["coffee break","pause","coffee","rest"],["email","send","message","inbox"]],
 q:[["opinion","What makes a workplace pleasant?","What would you change in yours?"],["opinion","Is it better to work from home or at the office?","What do you miss?"],["opinion","What is more important in a job: salary or purpose?","Why?"],
  ["story","Tell us about your first job.","What did you learn?"],["story","Describe a funny or embarrassing moment at work.","What did your colleagues say?"],
  ["debate","Agree or disagree: A four-day work week would make people more productive.","What would you do with the extra day?"],["debate","Agree or disagree: Most meetings waste time.","How long should a meeting be?"],
  ["dilemma","Would you rather have a boring job with great colleagues or an exciting job with difficult colleagues?","Why?"],["dilemma","A colleague takes credit for your idea in a meeting. What do you do?","Would you talk to your boss?"],
  ["roleplay","Job interview. Asker: you're the interviewer. Answerer: you're a candidate for your dream job.","Interviewer: ask 'Where do you see yourself in five years?'"],["roleplay","Asker: you're a colleague who needs help with a deadline. Answerer: you're very busy too.","Find a compromise."],
  ["explain","Explain what a normal day at your work (or school) is like.","What's the best part of the day?"]],
 jam:["My dream job","Working from home","My colleagues","The perfect office"],cat:["Jobs","Things in an office","Verbs about work"],
 tt:[["Office","Home office"],["Big company","Small business"],["Email","Phone call"],["Start early","Finish late"]],
 deb:["Everyone should be able to work from home.","Salaries should be public inside a company.","Uniforms at work are a good idea."],
 hm:[["DEADLINE","Everybody at work worries about it.","Miss it and your boss gets angry.","The last date to finish something."],["COLLEAGUE","You work with this person.","You see them every day at work.","Someone who works in the same place."],["PROMOTION","Everyone wants one.","You get a better position.","A higher job with more responsibility."],["RESUME","You send it when you look for a job.","It lists your experience.","Also called a CV."]],
 op:["On Monday morning, the office was empty except for a note on the boss's desk.","The new intern accidentally sent an email to the whole company."],
 ppt:["How to look busy when your boss walks by","The office printer: friend or enemy?","Why every meeting should happen on a trampoline"]},
{id:"church",n:"Church Life",e:"⛪",c:"#E879F9",
 v:[["🙌","worship","louvor, adoração","Worship starts at 7 p.m."],["🎙️","sermon","pregação","The sermon today was about hope."],["⛪","congregation","congregação","The congregation sang together."],["🤲","offering","oferta","We give an offering every Sunday."],["🎸","worship team","ministério de louvor","She plays the keyboard in the worship team."],["🧒","Sunday school","escola dominical","My kids love Sunday school."],["💒","wedding","casamento","There's a wedding at church on Saturday."],["🙋","volunteer","voluntário","We need volunteers for the event."],["🙏","prayer meeting","culto de oração","The prayer meeting is on Wednesday."],["🏕️","retreat","retiro","The youth retreat is in July."],["🍲","fellowship","comunhão","After the service, we have fellowship and food."],["🌍","mission trip","viagem missionária","They went on a mission trip to Mozambique."]],
 tb:[["pastor","church","preach","leader"],["worship","sing","music","God"],["offering","money","give","church"],["choir","sing","group","voices"],["baptism","water","faith","church"],["retreat","camp","weekend","youth"]],
 q:[["opinion","What do you like most about your church community?","How did you find it?"],["opinion","What makes a sermon interesting?","What's a sermon you still remember?"],["opinion","How can a church help its neighbourhood?","What does your church do?"],
  ["story","Tell us about a special moment at church or at a church event.","Who was with you?"],["story","Describe how you started serving or volunteering in a ministry.","What do you do?"],
  ["debate","Agree or disagree: Churches should use social media more.","What should they post?"],["debate","Agree or disagree: Every church member should serve in a ministry.","Why?"],
  ["dilemma","Would you rather sing in the worship team or teach children at Sunday school?","What would be hardest?"],["dilemma","The youth want a modern event; the older members want a traditional one. How do you decide?","Can you combine both?"],
  ["roleplay","Asker: you're visiting the church for the first time. Answerer: welcome the visitor and explain how things work.","Visitor: ask what time the service ends."],["roleplay","Asker: you're the event organiser. Answerer: you're a volunteer. Plan a charity event together.","Organiser: there's no budget."],
  ["explain","Explain how your church service works, from beginning to end.","What's your favourite part?"]],
 jam:["My church","Serving others","Worship music","A youth retreat"],cat:["Things in a church","Ministries and groups","Christian songs"],
 tt:[["Morning service","Evening service"],["Big church","Small church"],["Hymns","Contemporary worship"],["Retreat","Mission trip"]],
 deb:["Church services should be shorter.","Online services are as good as being there in person.","Every church should have a project for its community."],
 hm:[["WORSHIP","It's part of the service.","Musicians and singers lead it.","Praising God with songs."],["BAPTISM","It's a public step of faith.","It uses water.","Jesus was … in the Jordan River."],["VOLUNTEER","This person helps for free.","Churches need many of them.","Someone who offers their time."],["RETREAT","It happens away from the city.","Usually for a weekend.","A time to rest, pray and learn together."]],
 op:["Five minutes before the service, the sound system stopped working.","The youth group's bus broke down on the way to the retreat."],
 ppt:["How to organise a church lunch for 500 people","The secret life of church microphones","Why the church cat never misses a service"]},
{id:"art",n:"Art",e:"🎨",c:"#F43F5E",
 v:[["🖼️","painting","pintura","The Mona Lisa is a famous painting."],["🖌️","brush","pincel","I need a smaller brush for the details."],["🗿","sculpture","escultura","Michelangelo made the sculpture of David."],["🏛️","museum","museu","The museum is free on Tuesdays."],["🎟️","exhibition","exposição","Have you seen the new exhibition?"],["👤","portrait","retrato","Frida Kahlo painted many self-portraits."],["⬜","canvas","tela","She paints on canvas."],["✏️","sketch","esboço","He drew a quick sketch of the street."],["👩‍🎨","artist","artista","Every child is an artist."],["🌈","colour","cor","Blue is my favourite colour."],["🏆","masterpiece","obra-prima","This painting is a masterpiece."],["🎨","graffiti","grafite","São Paulo has amazing graffiti."]],
 tb:[["museum","art","paintings","visit"],["painting","picture","paint","wall"],["artist","art","create","paint"],["graffiti","wall","street","spray"],["Mona Lisa","Leonardo","smile","Louvre"],["sculpture","statue","stone","art"]],
 q:[["opinion","What kind of art do you like most?","Who is your favourite artist?"],["opinion","Is graffiti art or vandalism?","Where have you seen good graffiti?"],["opinion","Should museums be free for everyone?","When did you last visit one?"],
  ["story","Tell us about a museum or exhibition you visited.","What do you remember most?"],["story","Describe something you created with your hands.","Do you still have it?"],
  ["debate","Agree or disagree: Art made by AI is real art.","Would you buy it?"],["debate","Agree or disagree: Art should be a main subject at school.","What would you teach?"],
  ["dilemma","Would you rather own one famous original painting or travel to see all the great museums?","Which painting?"],["dilemma","A friend shows you a painting they made. You don't like it. What do you say?","How honest should you be?"],
  ["roleplay","At an art gallery. Asker: you're a buyer. Answerer: you're the artist selling a very strange painting.","Buyer: ask what it means."],["roleplay","Asker: you're a tourist who knows nothing about art. Answerer: you're a museum guide.","Guide: explain a famous painting."],
  ["explain","Choose a famous painting and describe it so the group can imagine it.","What do you feel when you see it?"]],
 jam:["My favourite artist","Art in my city","Colours","If I were a painter"],cat:["Colours","Famous artists","Things in a museum"],
 tt:[["Painting","Photography"],["Museum","Street art"],["Classic art","Modern art"],["Draw","Paint"]],
 deb:["Graffiti should be legal in special areas.","Famous paintings are too expensive.","Everyone is an artist."],
 hm:[["MASTERPIECE","It's a work of art.","It's the best work of an artist.","The Mona Lisa is one."],["SCULPTURE","It's art you can walk around.","It can be made of stone or metal.","A 3D work of art."],["EXHIBITION","It happens in a museum or gallery.","You can visit it for a few weeks.","A public show of art."],["PORTRAIT","It's a painting or a photo.","It shows a person.","Frida Kahlo painted many of herself."]],
 op:["At midnight, the painting in the museum started to move.","Under the old painting, the restorer found another painting."],
 ppt:["Why the Mona Lisa is smiling: a new theory","How to become a famous artist with only a banana","The history of art in three doodles"]},
{id:"fashion",n:"Fashion",e:"👗",c:"#EC4899",
 v:[["👗","outfit","look, roupa","I love your outfit today!"],["📈","trend","tendência","Wide jeans are a big trend this year."],["🏷️","brand","marca","This brand is very expensive."],["✏️","designer","estilista","She wants to be a fashion designer."],["👟","sneakers","tênis","White sneakers go with everything."],["👜","accessories","acessórios","Accessories can change a simple outfit."],["🧵","fabric","tecido","Cotton is a comfortable fabric."],["🚪","fitting room","provador","Where is the fitting room?"],["♻️","second-hand","de segunda mão","I buy a lot of second-hand clothes."],["💃","runway","passarela","The models walked down the runway."],["📏","size","tamanho","Do you have this in a medium size?"],["😎","style","estilo","He has a very original style."]],
 tb:[["jeans","blue","trousers","denim"],["sneakers","shoes","sport","feet"],["brand","logo","name","Nike"],["dress","woman","wear","party"],["trend","fashion","popular","now"],["fitting room","try","clothes","store"]],
 q:[["opinion","How would you describe your personal style?","Has it changed over the years?"],["opinion","Do clothes say something about who we are?","What do your clothes say about you?"],["opinion","Is it worth paying more for famous brands?","What brand do you like?"],
  ["story","Tell us about an outfit you wore for a special occasion.","Who chose it?"],["story","Describe a fashion mistake you made in the past.","Do you have photos?"],
  ["debate","Agree or disagree: Fast fashion should be banned.","Where do you buy clothes?"],["debate","Agree or disagree: Schools should have uniforms.","Did you wear one?"],
  ["dilemma","Would you rather wear only black for a year or only bright colours?","Which colours?"],["dilemma","Would you rather buy one expensive jacket or ten cheap T-shirts?","Why?"],
  ["roleplay","In a clothes shop. Asker: you're a shop assistant. Answerer: you need an outfit for a job interview tomorrow.","Assistant: suggest something bold."],["roleplay","Asker: you're a fashion journalist. Answerer: you're a designer presenting your new collection.","Journalist: ask about the inspiration."],
  ["explain","Explain how to choose clothes for a job interview.","What should people avoid?"]],
 jam:["My style","Clothes I'll never wear","Fashion in the 80s and 90s","Shopping for clothes"],cat:["Clothes","Colours","Fashion brands"],
 tt:[["Comfortable","Elegant"],["Shopping online","Shopping in a store"],["Sneakers","Formal shoes"],["Vintage","New"]],
 deb:["People should buy fewer clothes.","Every workplace should have a uniform.","Fashion influencers are a bad influence."],
 hm:[["SNEAKERS","You wear them on your feet.","They're comfortable.","Sports shoes."],["WARDROBE","It's furniture.","It's in the bedroom.","You keep your clothes in it."],["DESIGNER","It's a job.","This person creates clothes.","Coco Chanel was a famous one."],["ACCESSORY","It's not exactly clothing.","Bags, belts and watches are examples.","A small item that completes an outfit."]],
 op:["The model fell on the runway, and the audience gasped.","Lucas found a jacket in a second-hand shop with a strange letter in the pocket."],
 ppt:["Why socks with sandals will save the planet","The fashion trends of the year 3000","How to dress for a meeting with aliens"]},
{id:"tech",n:"Technology",e:"💻",c:"#06B6D4",
 v:[["📱","app","aplicativo","Download the app to buy tickets."],["🔑","password","senha","Never share your password."],["⬇️","download","baixar","The download will take five minutes."],["🔄","update","atualização","My phone needs an update."],["🔋","battery","bateria","My battery is at 5%!"],["📶","Wi-Fi","Wi-Fi","What's the Wi-Fi password?"],["🖥️","screen","tela","The screen is broken."],["🤖","artificial intelligence","inteligência artificial","Artificial intelligence can write texts and create images."],["☁️","the cloud","a nuvem","I keep my photos in the cloud."],["🕵️","hacker","hacker","A hacker stole the company's data."],["💬","social media","redes sociais","I spend too much time on social media."],["🔌","charger","carregador","Can I borrow your charger?"]],
 tb:[["password","secret","login","account"],["Wi-Fi","internet","connection","signal"],["battery","phone","charge","energy"],["robot","machine","AI","metal"],["selfie","photo","phone","yourself"],["app","phone","download","program"]],
 q:[["opinion","Which app could you not live without?","What do you use it for?"],["opinion","Is artificial intelligence more exciting or scary?","Do you use AI tools?"],["opinion","How much screen time is too much?","How many hours do you spend on your phone?"],
  ["story","Tell us about a time technology saved your day.","What happened?"],["story","Describe your first phone or computer.","How old were you?"],
  ["debate","Agree or disagree: Children under 12 shouldn't have smartphones.","What's the right age?"],["debate","Agree or disagree: AI will create more jobs than it destroys.","Which jobs will change?"],
  ["dilemma","Would you rather lose your phone or your wallet?","What would you do first?"],["dilemma","Would you rather live without the internet for a month or without music for a year?","How would you survive?"],
  ["roleplay","Tech support. Asker: you're a call-centre agent. Answerer: your internet stopped working before an important online meeting.","Agent: ask three diagnostic questions."],["roleplay","Asker: you're an investor. Answerer: pitch an app idea in two minutes.","Investor: ask how it makes money."],
  ["explain","Explain how to protect your accounts from hackers.","What's a good password?"]],
 jam:["My phone","Artificial intelligence","Social media","Technology in 2050"],cat:["Apps and websites","Things with a screen","Tech brands"],
 tt:[["iPhone","Android"],["Laptop","Tablet"],["Video call","Phone call"],["Smart home","Simple home"]],
 deb:["Social media does more harm than good.","Companies that use robots should pay more tax.","Phones should be banned in classrooms."],
 hm:[["PASSWORD","You should never share it.","You use it to log in.","A secret word for your account."],["CHARGER","You plug it into the wall.","Your phone needs it every day.","It gives energy to the battery."],["ALGORITHM","Social media uses it.","It decides what you see.","A set of instructions for a computer."],["DOWNLOAD","You do it with apps and files.","It can be slow with bad Wi-Fi.","Copying something from the internet to your device."]],
 op:["One morning, every phone in the city showed the same strange message.","Maria's new smart speaker started giving her advice she never asked for."],
 ppt:["Why my toaster needs Wi-Fi","A user manual for the human brain","How robots spend their weekends"]}
];
/* ---------- ten more areas ---------- */
const THEMES2=[
{id:"health",n:"Health & Medicine",e:"🩺",c:"#FF453A",
 v:[["🩺","check-up","exame de rotina","I have a check-up once a year."],["💊","medicine","remédio","Take this medicine twice a day."],["🏥","hospital","hospital","The hospital is open 24 hours."],["🤒","fever","febre","She has a high fever."],["🤕","pain","dor","Where is the pain?"],["🧑‍⚕️","nurse","enfermeiro(a)","The nurse checked my blood pressure."],["🩹","bandage","curativo","Put a bandage on the cut."],["❤️","heart rate","batimentos","Exercise raises your heart rate."],["🧪","test results","resultado de exames","My test results are normal."],["😴","sleep","sono","Adults need seven to nine hours of sleep."],["🥗","diet","alimentação","A healthy diet includes vegetables."],["📋","appointment","consulta","I have a doctor's appointment at 3 p.m."]],
 tb:[["doctor","hospital","sick","medicine"],["nurse","hospital","help","doctor"],["fever","hot","temperature","sick"],["pharmacy","medicine","buy","drugstore"],["ambulance","emergency","hospital","siren"],["vaccine","injection","arm","protect"]],
 q:[["opinion","What is the most important habit for a healthy life?","Do you have this habit?"],["opinion","Should healthcare be free for everyone?","Who should pay for it?"],["opinion","Do people go to the doctor too often or not enough?","When did you last have a check-up?"],
  ["story","Tell us about a time you were sick and how you got better.","Who took care of you?"],["story","Describe a visit to a doctor or hospital you remember.","How did you feel?"],
  ["debate","Agree or disagree: Health apps can replace some visits to the doctor.","Which apps do you use?"],["debate","Agree or disagree: Companies should give employees time to exercise.","How much time?"],
  ["dilemma","Would you rather give up sugar or give up coffee for a year?","Which would be harder?"],["dilemma","Your friend feels sick but refuses to see a doctor. What do you do?","How do you convince them?"],
  ["roleplay","At the doctor's. Asker: you're the doctor. Answerer: describe your symptoms.","Doctor: ask how long you've felt this way."],["roleplay","At the pharmacy. Asker: you're the pharmacist. Answerer: you need something for a cold.","Pharmacist: explain how to take the medicine."],
  ["explain","Explain how to stay healthy when you work long hours.","What's your best tip?"]],
 jam:["Healthy habits","Sleep","Stress","My ideal routine"],cat:["Parts of the body","Symptoms","Healthy foods"],
 tt:[["Doctor","Nurse"],["Gym","Walking"],["Early bird","Night owl"],["Natural remedies","Medicine"]],
 deb:["Junk food advertising should be banned.","Everyone should learn first aid at school.","Working from home is better for your health."],
 hm:[["SYMPTOM","Doctors ask about it.","A fever is one.","A sign that you are sick."],["PHARMACY","It's a shop.","You buy medicine there.","Also called a drugstore."],["VACCINE","It protects you.","You get it with an injection.","It helps your body fight a disease."],["CHECKUP","You do it once a year.","The doctor examines you.","A routine visit to the doctor."]],
 op:["The doctor looked at the X-ray and said, 'This is very strange.'","On the first day of her new job, the nurse found a mysterious note in her pocket."],
 ppt:["Why laughing is the best medicine","How to sleep eight hours in four","The secret health benefits of chocolate"]},
{id:"sales",n:"Sales & Customer Service",e:"🛒",c:"#FF9F0A",
 v:[["🤝","deal","negócio fechado","We closed the deal today."],["🛒","customer","cliente","The customer wants a refund."],["💰","price","preço","What's the final price?"],["🏷️","discount","desconto","We can offer a 10% discount."],["📈","target","meta","We hit our sales target."],["📋","contract","contrato","Please sign the contract here."],["📱","call","ligar","I'll call the client tomorrow."],["📄","invoice","fatura","I'll send the invoice today."],["🔄","exchange","troca","Can I exchange this shirt?"],["💬","feedback","avaliação","Customer feedback helps us improve."],["🎯","lead","potencial cliente","We got 50 new leads this week."],["🛍️","purchase","compra","Thank you for your purchase!"]],
 tb:[["customer","client","buy","shop"],["discount","price","cheaper","sale"],["refund","money","back","return"],["receipt","paper","purchase","proof"],["salesperson","sell","shop","job"],["complaint","problem","angry","customer"]],
 q:[["opinion","What makes a great salesperson?","Do you know one?"],["opinion","Do you prefer shopping online or in a store? Why?","What did you buy last?"],["opinion","Is the customer always right?","Give an example."],
  ["story","Tell us about the best customer service you ever received.","What did they do?"],["story","Describe a time you had a problem with a purchase.","How was it solved?"],
  ["debate","Agree or disagree: Salespeople should earn only commission.","Is that fair?"],["debate","Agree or disagree: Chatbots are better than humans for customer service.","Why?"],
  ["dilemma","A customer is rude, but they're your biggest client. What do you do?","Where's the limit?"],["dilemma","Would you rather sell a product you don't believe in for a high salary, or one you love for less money?","Why?"],
  ["roleplay","Asker: you're a customer who wants a refund without a receipt. Answerer: you're the store manager.","Manager: offer an alternative."],["roleplay","Asker: you're a client. Answerer: sell this pen to the client in one minute.","Client: say it's too expensive."],
  ["explain","Explain how to deal with an angry customer.","What should you never say?"]],
 jam:["The art of selling","My favourite store","Online shopping","Good customer service"],cat:["Things you can buy","Shops and stores","Words about money"],
 tt:[["Online store","Physical store"],["Cash","Card"],["Big discount","Free gift"],["Phone call","Email"]],
 deb:["Stores should be closed on Sundays.","Customers should be able to return anything within 30 days.","Advertising to children should be banned."],
 hm:[["DISCOUNT","Customers love it.","It makes the price lower.","10% off is one."],["CUSTOMER","A store needs them.","This person buys things.","Also called a client."],["RECEIPT","You get it after paying.","It's a small piece of paper.","Proof that you bought something."],["REFUND","You ask for it when you return something.","You get your money back.","Money returned to a customer."]],
 op:["The customer walked in five minutes before closing with a very strange request.","The salesperson had one hour to sell the last car in the shop."],
 ppt:["How to sell ice to a penguin","The perfect customer: a scientific study","Why every shop needs a talking parrot"]},
{id:"business",n:"Entrepreneurship",e:"🚀",c:"#5E5CE6",
 v:[["🚀","startup","startup","She started a tech startup."],["💡","idea","ideia","I have a business idea."],["📊","business plan","plano de negócios","Investors want to see your business plan."],["💰","investor","investidor","An investor put money in our company."],["👥","partner","sócio(a)","My partner handles the finances."],["📈","profit","lucro","We made a profit this year."],["📉","loss","prejuízo","The company had a loss last quarter."],["🎯","goal","meta","Our goal is to open three stores."],["🏢","company","empresa","I run a small company."],["🤝","networking","networking","Networking helps you find clients."],["⚖️","risk","risco","Every business has risks."],["🏆","success","sucesso","Success takes time."]],
 tb:[["boss","work","company","manager"],["startup","company","new","business"],["profit","money","earn","company"],["investor","money","invest","company"],["idea","think","new","brain"],["risk","danger","chance","lose"]],
 q:[["opinion","Would you like to have your own business? What kind?","What's stopping you?"],["opinion","What's more important for an entrepreneur: talent or hard work?","Why?"],["opinion","Is it better to start a business young or with experience?","When would you start?"],
  ["story","Tell us about someone you know who started a business.","Was it successful?"],["story","Describe a time you had a great idea.","What happened to it?"],
  ["debate","Agree or disagree: Failure is necessary for success.","What did you learn from a failure?"],["debate","Agree or disagree: Everyone should learn about business at school.","What should they learn?"],
  ["dilemma","Would you rather own a small business you love or be a director at a big company?","Why?"],["dilemma","Your best friend wants to be your business partner. Do you accept?","What could go wrong?"],
  ["roleplay","Asker: you're an investor. Answerer: pitch your business idea in one minute.","Investor: ask about competitors."],["roleplay","Asker: you're a bank manager. Answerer: you need a loan to open a café.","Manager: ask about your plan."],
  ["explain","Explain the first three steps to start a small business.","Which step is hardest?"]],
 jam:["My dream business","Famous entrepreneurs","Taking risks","Working for yourself"],cat:["Types of business","Famous companies","Words about money"],
 tt:[["Own business","Stable job"],["Online business","Physical store"],["Fast growth","Slow and safe"],["Work alone","With partners"]],
 deb:["Entrepreneurs are born, not made.","Working for yourself is better than having a boss.","Social media is the most important tool for small businesses."],
 hm:[["STARTUP","It's a young company.","Many are in technology.","A new business that wants to grow fast."],["INVESTOR","This person has money.","They put money in companies.","The 'sharks' on Shark Tank."],["PROFIT","Every business wants it.","It's money you keep.","Income minus costs."],["PARTNER","You share a business with them.","You make decisions together.","A co-owner of a company."]],
 op:["Ana had only 500 reais and one brilliant idea.","The night before the big launch, the website crashed."],
 ppt:["A business plan for a dog-walking robot","How to become a millionaire selling air","Why every startup needs a nap room"]},
{id:"marketing",n:"Marketing & Social Media",e:"📣",c:"#FF375F",
 v:[["📱","social media","redes sociais","We post on social media every day."],["📣","campaign","campanha","The new campaign starts on Monday."],["👥","followers","seguidores","She has 100,000 followers."],["🎯","target audience","público-alvo","Our target audience is young adults."],["🏷️","brand","marca","A strong brand builds trust."],["📷","content","conteúdo","Good content gets more engagement."],["💬","comment","comentário","Reply to every comment."],["📈","engagement","engajamento","Videos get more engagement than photos."],["🎥","video","vídeo","Short videos are very popular."],["🤩","influencer","influenciador(a)","The brand hired an influencer."],["📊","analytics","métricas","Check the analytics every week."],["💡","slogan","slogan","Nike's slogan is 'Just Do It'."]],
 tb:[["Instagram","photos","app","social media"],["followers","people","Instagram","follow"],["brand","logo","company","name"],["advertisement","TV","sell","commercial"],["influencer","Instagram","famous","followers"],["viral","video","share","internet"]],
 q:[["opinion","Which social media do you use most? Why?","How many hours a day?"],["opinion","What makes an advertisement memorable?","Which ad do you remember?"],["opinion","Are influencers trustworthy?","Have you bought something because of one?"],
  ["story","Tell us about a video or post that went viral.","Why do you think it went viral?"],["story","Describe a brand you love and why.","When did you first use it?"],
  ["debate","Agree or disagree: Every business needs to be on Instagram.","Which businesses don't?"],["debate","Agree or disagree: Social media makes people less happy.","How does it affect you?"],
  ["dilemma","Would you rather have 1 million followers or 1,000 loyal customers?","Why?"],["dilemma","A big brand offers you money to promote a product you don't like. Do you accept?","What would your followers think?"],
  ["roleplay","Asker: you're a café owner. Answerer: you're a marketing expert. Give ideas to get more customers.","Owner: say you have no budget."],["roleplay","Asker: you're a journalist. Answerer: you're an influencer explaining your work.","Journalist: ask how you make money."],
  ["explain","Explain how to create a good Instagram post.","What should you avoid?"]],
 jam:["My favourite app","A brand I love","Viral videos","Life before social media"],cat:["Apps and websites","Famous brands","Words about the internet"],
 tt:[["Instagram","TikTok"],["Photos","Videos"],["Many followers","Few close followers"],["Funny ads","Emotional ads"]],
 deb:["Influencers should always say when a post is paid.","Children under 13 shouldn't use social media.","Traditional TV advertising is dead."],
 hm:[["HASHTAG","You use it on social media.","It starts with #.","A word that groups posts by topic."],["FOLLOWERS","Influencers want many.","They see your posts.","People who follow you online."],["SLOGAN","Brands have one.","It's short and easy to remember.","'Just Do It' is one."],["CAMPAIGN","Marketing teams plan it.","It has a start and an end.","A series of ads with one goal."]],
 op:["The company's new ad went viral, but for the wrong reason.","Overnight, Lucas went from 200 followers to 2 million."],
 ppt:["How to go viral with a potato","The marketing secrets of grandmothers","Why my cat needs a personal brand"]},
{id:"finance",n:"Finance & Money",e:"📈",c:"#30D158",
 v:[["💰","savings","poupança","I put 10% of my salary into savings."],["📈","investment","investimento","Real estate is a good investment."],["🏦","bank account","conta bancária","I opened a bank account."],["👛","budget","orçamento","We made a monthly budget."],["📉","debt","dívida","He paid off all his debt."],["💵","income","renda","My income increased this year."],["📄","bill","conta a pagar","I need to pay the electricity bill."],["📊","stock market","bolsa de valores","The stock market went up today."],["🐷","piggy bank","cofrinho","My son keeps coins in a piggy bank."],["💸","expenses","despesas","Our expenses are too high."],["🔒","emergency fund","reserva de emergência","Everyone needs an emergency fund."],["📅","retirement","aposentadoria","Start saving for retirement early."]],
 tb:[["bank","money","account","save"],["debt","owe","money","pay"],["salary","money","job","month"],["investment","money","grow","stocks"],["budget","plan","money","spend"],["credit card","pay","plastic","bank"]],
 q:[["opinion","Is it better to save money or enjoy it now?","What do you save for?"],["opinion","Should children receive pocket money?","Did you get pocket money?"],["opinion","What is the best investment a young person can make?","Why?"],
  ["story","Tell us about your first salary and what you did with it.","Would you do the same today?"],["story","Describe a time you saved for something special.","Was it worth it?"],
  ["debate","Agree or disagree: Money can buy happiness.","What can't money buy?"],["debate","Agree or disagree: Credit cards do more harm than good.","How do you use yours?"],
  ["dilemma","Would you rather receive R$1,000 today or R$1,500 in one year?","What would you do with it?"],["dilemma","A friend asks to borrow a lot of money. Do you lend it?","What are the risks?"],
  ["roleplay","Asker: you're a bank manager. Answerer: you want to open an account and learn about investments.","Manager: recommend something."],["roleplay","Asker: you're a teenager who wants an expensive phone. Answerer: you're the parent. Talk about money.","Teen: offer to work for it."],
  ["explain","Explain how to make a monthly budget.","What's the biggest expense for most people?"]],
 jam:["Saving money","My first salary","Money and happiness","Smart shopping"],cat:["Things that cost a lot","Words about money","Jobs that pay well"],
 tt:[["Save","Spend"],["Cash","Card"],["House","Travel"],["Stocks","Real estate"]],
 deb:["Financial education should be a school subject.","Cash will disappear in 10 years.","Lotteries should be banned."],
 hm:[["BUDGET","It's a plan.","It's about money.","A plan for what you will spend."],["SAVINGS","Money you don't spend.","You keep it for the future.","Money in a savings account."],["INTEREST","Banks pay it or charge it.","It's a percentage.","Extra money you pay on a loan."],["RETIREMENT","It happens at the end of your career.","You stop working.","Older people enjoy it."]],
 op:["One morning, Carlos checked his bank account and saw an extra million reais.","Grandma's old piggy bank had a secret inside."],
 ppt:["How to get rich by saving one cent a day","Why my cat is a better investor than me","The economics of a children's lemonade stand"]},
{id:"teaching",n:"Education & Teaching",e:"🧑‍🏫",c:"#64D2FF",
 v:[["🧑‍🏫","teacher","professor(a)","My teacher explains things clearly."],["📚","lesson","aula","Today's lesson is about verbs."],["📝","homework","lição de casa","Did you do your homework?"],["📋","test","prova","We have a test on Friday."],["🏫","classroom","sala de aula","The classroom is on the second floor."],["🏆","graduation","formatura","My graduation is in December."],["✏️","notebook","caderno","Write it in your notebook."],["🧠","learn","aprender","We learn by practising."],["💬","feedback","retorno","Good feedback helps students."],["⏰","schedule","horário","The class schedule changed."],["🎯","goal","objetivo","What's the goal of this lesson?"],["👥","group work","trabalho em grupo","Students love group work."]],
 tb:[["teacher","school","class","student"],["homework","school","house","exercise"],["exam","test","grade","study"],["student","learn","school","class"],["library","books","read","quiet"],["graduation","university","finish","ceremony"]],
 q:[["opinion","What makes a great teacher?","Who was your best teacher?"],["opinion","Is online learning as good as learning in a classroom?","Which do you prefer?"],["opinion","What subject should every school teach?","Why?"],
  ["story","Tell us about your favourite teacher.","What did you learn from them?"],["story","Describe a time you learned something difficult.","How did you do it?"],
  ["debate","Agree or disagree: Homework should be banned.","What would you do instead?"],["debate","Agree or disagree: Teachers should be paid as much as doctors.","Why?"],
  ["dilemma","Would you rather learn from a strict, brilliant teacher or a kind, average one?","Why?"],["dilemma","A student is clearly copying in a test. What do you do?","Would you talk to the parents?"],
  ["roleplay","Parent–teacher meeting. Asker: you're the teacher. Answerer: you're a parent worried about grades.","Teacher: suggest a plan."],["roleplay","Asker: you're a new student. Answerer: you're the teacher. Welcome the student and explain the rules.","Student: ask about homework."],
  ["explain","Explain the best way to learn English.","What doesn't work?"]],
 jam:["My school days","The perfect teacher","Learning online","Lifelong learning"],cat:["School subjects","Things in a classroom","Jobs in education"],
 tt:[["Online class","Classroom"],["Exams","Projects"],["Morning class","Evening class"],["Study alone","Study in a group"]],
 deb:["School uniforms should be compulsory.","Phones should be allowed in class.","Grades should be replaced with feedback."],
 hm:[["HOMEWORK","Students do it at home.","Teachers give it.","Exercises to do after class."],["CLASSROOM","It's a room.","Students and a teacher are there.","Where lessons happen."],["GRADUATION","It's a ceremony.","Students wear a special hat.","When you finish school or university."],["NOTEBOOK","Students write in it.","It has many pages.","A book with empty pages for notes."]],
 op:["On the first day of class, the teacher walked in and said nothing for five minutes.","The whole class got 100% on the test. Nobody knew how."],
 ppt:["Why homework should be done by robots","How to teach a cat algebra","The school of the year 2100"]},
{id:"family",n:"Family & Parenting",e:"👪",c:"#FF6482",
 v:[["👪","parents","pais","My parents live nearby."],["👶","baby","bebê","The baby is sleeping."],["🧒","child","criança","Every child needs love."],["🍽️","family dinner","jantar em família","We have family dinner every Sunday."],["🏠","home","lar","Home is where my family is."],["🎂","birthday party","festa de aniversário","The kids love birthday parties."],["📚","bedtime story","história para dormir","I read a bedtime story to my daughter."],["🎮","screen time","tempo de tela","We limit screen time to one hour."],["❤️","love","amor","Children need love and limits."],["📏","rules","regras","Every house has rules."],["🧹","chores","tarefas de casa","The kids help with the chores."],["👴","grandparents","avós","My grandparents tell great stories."]],
 tb:[["mother","mum","woman","children"],["baby","small","cry","born"],["grandmother","old","mother","family"],["brother","sister","family","boy"],["birthday","cake","party","age"],["chores","housework","clean","help"]],
 q:[["opinion","What is the most important thing parents can teach their children?","What did your parents teach you?"],["opinion","How much screen time is OK for children?","What are the rules in your house?"],["opinion","Is it better to have a big family or a small one?","How big is yours?"],
  ["story","Tell us about a family tradition you love.","Who started it?"],["story","Describe your best childhood memory with your family.","How old were you?"],
  ["debate","Agree or disagree: Children should do chores at home.","Which chores?"],["debate","Agree or disagree: Grandparents are the best babysitters.","Why?"],
  ["dilemma","Would you rather have twins or one child?","Why?"],["dilemma","Your child wants a phone at age 8. What do you decide?","What rules would you set?"],
  ["roleplay","Asker: you're a teenager who wants to go to a party. Answerer: you're the parent.","Teen: promise to come home early."],["roleplay","Asker: you're a babysitter. Answerer: you're the parent explaining the house rules.","Babysitter: ask about bedtime."],
  ["explain","Explain how your family spends a typical Sunday.","What's your favourite part?"]],
 jam:["My family","Childhood memories","Being a parent","Family meals"],cat:["Family members","Things in a house","Activities with children"],
 tt:[["Big family","Small family"],["City","Countryside"],["Strict parents","Relaxed parents"],["Board games","Video games"]],
 deb:["Children should not have phones before 12.","Both parents should get the same time off after a baby is born.","Parents should help with homework every day."],
 hm:[["PARENTS","You have two.","Mother and father.","The people who raise you."],["CHILDHOOD","Everyone had one.","It's a time of life.","When you were a child."],["BABYSITTER","Parents call this person.","They take care of children.","Someone who watches kids for a few hours."],["TRADITION","Families repeat it every year.","It passes from parents to children.","A custom, like Christmas dinner."]],
 op:["The kids decided to cook dinner for their parents' anniversary.","Grandpa found an old box of family photos with one picture nobody recognised."],
 ppt:["How to survive a family trip with five kids","Why dads tell bad jokes: a scientific study","The family meeting of the future"]},
{id:"marriage",n:"Relationships & Marriage",e:"💍",c:"#FF2D55",
 v:[["💍","engagement","noivado","They announced their engagement."],["💒","wedding","casamento","The wedding is in June."],["❤️","love","amor","Love is patient and kind."],["🤝","trust","confiança","Trust is the base of a relationship."],["💬","communication","comunicação","Good communication avoids problems."],["🌷","date","encontro","We go on a date every Friday."],["🎁","anniversary","aniversário de casamento","Our anniversary is in May."],["😤","argument","discussão","Every couple has arguments."],["🙏","forgiveness","perdão","Forgiveness keeps love alive."],["🏠","home","lar","We bought our first home together."],["👫","couple","casal","They're a lovely couple."],["🧑‍🤝‍🧑","best friend","melhor amigo(a)","My wife is my best friend."]],
 tb:[["wedding","marry","bride","ring"],["love","heart","feel","romance"],["date","dinner","romantic","couple"],["husband","wife","man","married"],["anniversary","year","celebrate","wedding"],["honeymoon","trip","wedding","after"]],
 q:[["opinion","What makes a relationship last?","Which is most important?"],["opinion","Is it important to have similar interests with your partner?","Why?"],["opinion","What is the perfect first date?","Where would you go?"],
  ["story","Tell us how a couple you admire met.","What makes them special?"],["story","Describe the most beautiful wedding you have been to.","What made it special?"],
  ["debate","Agree or disagree: Couples should never go to bed angry.","Is that realistic?"],["debate","Agree or disagree: Big weddings are a waste of money.","What would you prefer?"],
  ["dilemma","Would you rather have a small wedding and a big honeymoon, or a big wedding and no honeymoon?","Why?"],["dilemma","Your partner wants to move to another country for work. What do you do?","What would you need to agree?"],
  ["roleplay","Asker: you're planning an anniversary surprise. Answerer: you're the friend helping.","Asker: the budget is small."],["roleplay","Asker: you're a wedding planner. Answerer: you're getting married and have very specific wishes.","Planner: say one wish is impossible."],
  ["explain","Explain how to resolve an argument in a healthy way.","What should you never do?"]],
 jam:["Love","A great couple I know","Weddings","Communication"],cat:["Romantic places","Wedding words","Gifts for someone you love"],
 tt:[["Big wedding","Small wedding"],["Beach honeymoon","City honeymoon"],["Dinner date","Picnic date"],["Talk now","Talk later"]],
 deb:["Couples should share all their passwords.","Online dating is a good way to meet someone.","Every couple should do pre-marriage counselling."],
 hm:[["HONEYMOON","It happens after the wedding.","It's a trip.","A holiday for newlyweds."],["ANNIVERSARY","Couples celebrate it every year.","It marks the wedding date.","Silver is for 25 years."],["ENGAGEMENT","It comes before the wedding.","There's usually a ring.","When two people promise to marry."],["COMMUNICATION","Every relationship needs it.","It's about talking and listening.","Sharing thoughts clearly."]],
 op:["On their tenth anniversary, he found the love letter she wrote him at school.","The wedding cake arrived, but it was for a different couple."],
 ppt:["How to plan a wedding in 24 hours","Love advice from penguins","The perfect date: a scientific formula"]},
{id:"environment",n:"Nature & Environment",e:"🌳",c:"#34C759",
 v:[["🌳","forest","floresta","The Amazon is the largest rainforest."],["♻️","recycling","reciclagem","We separate plastic for recycling."],["🌍","planet","planeta","We only have one planet."],["💧","water","água","Save water when you shower."],["☀️","solar energy","energia solar","Our house uses solar energy."],["🌡️","climate change","mudança climática","Climate change affects everyone."],["🌱","plant a tree","plantar uma árvore","We planted a tree at school."],["🐢","wildlife","vida selvagem","Plastic hurts wildlife."],["🌬️","pollution","poluição","Air pollution is a problem in big cities."],["🚲","bike lane","ciclovia","My city has new bike lanes."],["🚗","electric car","carro elétrico","Electric cars are getting cheaper."],["💦","ocean","oceano","The ocean is full of plastic."]],
 tb:[["recycle","plastic","bin","reuse"],["forest","trees","Amazon","green"],["pollution","dirty","air","smoke"],["ocean","sea","water","beach"],["climate","weather","hot","change"],["energy","electricity","power","solar"]],
 q:[["opinion","What is the biggest environmental problem in your city?","Who should solve it?"],["opinion","Do you recycle? Why or why not?","What's difficult about it?"],["opinion","Can one person really help the planet?","How?"],
  ["story","Tell us about the most beautiful natural place you've visited.","Would you go back?"],["story","Describe a change you made to help the environment.","Was it hard?"],
  ["debate","Agree or disagree: Plastic bags should be banned everywhere.","What should replace them?"],["debate","Agree or disagree: Eating less meat helps the planet.","Would you try?"],
  ["dilemma","Would you rather give up your car or give up flying?","Which is harder?"],["dilemma","A factory brings jobs to your town but pollutes the river. Do you support it?","Is there a middle way?"],
  ["roleplay","Asker: you're the mayor. Answerer: you're a citizen with an idea to make the city greener.","Mayor: ask about the cost."],["roleplay","Asker: you're a tourist. Answerer: you're a park guide explaining the rules of a nature reserve.","Tourist: ask why you can't feed the animals."],
  ["explain","Explain three easy ways to reduce waste at home.","Which one do you do?"]],
 jam:["Nature","Recycling","The Amazon","The future of our planet"],cat:["Animals","Things you can recycle","Natural places"],
 tt:[["Beach","Forest"],["Electric car","Bicycle"],["Summer","Winter"],["Camping","Hotel"]],
 deb:["Governments should ban single-use plastic.","Zoos should be closed.","Every school should have a garden."],
 hm:[["RECYCLING","It helps the planet.","You separate plastic and paper.","Using materials again."],["RAINFOREST","The Amazon is one.","It rains a lot there.","A tropical forest."],["POLLUTION","It makes air and water dirty.","Cars cause it.","Harmful things in the environment."],["WILDLIFE","It lives in nature.","Animals and plants.","Wild animals in their habitat."]],
 op:["The river in the small town suddenly turned green.","During a hike, Lia found a baby animal alone in the forest."],
 ppt:["Why trees should have social media","A day in the life of a plastic bottle","How penguins would solve climate change"]},
{id:"realestate",n:"Real Estate & Home",e:"🏠",c:"#AC8E68",
 v:[["🏠","house","casa","They bought a house with a garden."],["🏢","apartment","apartamento","We live in a small apartment."],["🔑","keys","chaves","Here are the keys to your new home."],["📋","lease","contrato de aluguel","The lease is for one year."],["💰","rent","aluguel","The rent is due on the 5th."],["🏦","mortgage","financiamento","We have a 30-year mortgage."],["🛋️","furnished","mobiliado","Is the apartment furnished?"],["👥","neighbours","vizinhos","Our neighbours are friendly."],["🔨","renovation","reforma","The kitchen needs a renovation."],["📏","square metres","metros quadrados","The house has 120 square metres."],["🏷️","for sale","à venda","That house is for sale."],["🌳","backyard","quintal","The kids play in the backyard."]],
 tb:[["rent","pay","month","apartment"],["neighbour","next door","live","house"],["kitchen","cook","room","house"],["mortgage","bank","house","loan"],["garden","plants","house","outside"],["elevator","building","floors","up"]],
 q:[["opinion","What makes a house a home?","What's your favourite room?"],["opinion","Is it better to rent or to buy a house?","Why?"],["opinion","Would you prefer a house or an apartment?","Why?"],
  ["story","Tell us about the house you grew up in.","What do you miss about it?"],["story","Describe a time you moved house.","What was the hardest part?"],
  ["debate","Agree or disagree: Young people today can't afford to buy a home.","What could change that?"],["debate","Agree or disagree: Living in the city centre is better than living in the suburbs.","Where do you live?"],
  ["dilemma","Would you rather have a big house far from everything or a small apartment in the centre?","Why?"],["dilemma","You find your dream house, but it's 20% above your budget. What do you do?","Would you negotiate?"],
  ["roleplay","Asker: you're a real estate agent. Answerer: you're looking for an apartment for your family.","Agent: ask about your budget."],["roleplay","Asker: you're a tenant with a broken shower. Answerer: you're the landlord.","Landlord: promise a date."],
  ["explain","Explain what you need to check before renting an apartment.","What's the most important thing?"]],
 jam:["My dream house","My neighbourhood","Moving house","Living alone"],cat:["Rooms in a house","Furniture","Places in a neighbourhood"],
 tt:[["House","Apartment"],["City centre","Countryside"],["Rent","Buy"],["Modern","Classic"]],
 deb:["Everyone should own a home.","Short-term rentals like Airbnb are bad for cities.","Pets should be allowed in all apartments."],
 hm:[["APARTMENT","Many people live in one building.","It has a number on the door.","A home on one floor of a building."],["LANDLORD","You pay rent to this person.","They own the property.","The owner of a rented home."],["NEIGHBOUR","This person lives near you.","You see them in the street.","Someone who lives next door."],["FURNITURE","Sofas and tables.","You put it in a house.","Chairs, beds and wardrobes."]],
 op:["The house was cheap, perfect and had one very strange rule.","The real estate agent opened the door and froze."],
 ppt:["How to sell a house with a dragon in the basement","The apartment of the year 2200","Why every home needs a slide"]}
];

THEMES.push(...THEMES2);
const TH=Object.fromEntries(THEMES.map(t=>[t.id,t]));
THEMES.forEach(t=>{t.sw=t.v.map(x=>x[1]);t.mq=t.v.map(x=>[x[1],t.n]);t.hm=t.hm.map(([w,...c])=>[w,t.n,...c]);
  t.q.forEach(([k,q,f])=>BANK.push({id:BANK.length,t:"th-"+t.id,k,l:0,q,f}))});
const themeName=t=>t&&TH[t]?TH[t].n:"";
// draw from the active theme when it has content for this game, else from the general lists
function drawT(key,src,tk){const th=TH[S.theme];if(th&&th[tk]&&th[tk].length)return draw(key+"_"+th.id,{A:th[tk],B:th[tk]});return draw(key,src)}
const THEMED=["wheel","track","cards","backboard","jam","potato","stop","thisthat","story","mystery","hangman","debate","karaoke","scenes","shadow"];

/* ---------- Slide Roulette (presentation karaoke) ---------- */
const PPT=["The secret life of office plants","Why penguins should run the stock market","How to survive a zombie apocalypse with a spoon","The sandwich of the year 2050","Why Mondays should be banned","My life as a traffic cone","A business plan for selling ice to penguins","How to teach your goldfish English","The benefits of walking backwards","Why socks disappear in the washing machine","Ten reasons why naps should be compulsory","The economy of the tooth fairy","How to become famous on the Moon","Why cats secretly rule the internet","A guide to talking to your plants","Why umbrellas are the greatest invention","How I would redesign the alphabet","Flying cars in São Paulo: a realistic plan","The dangers of too much chocolate (not really)","Why ducks would make great teachers"];
const GEN_EMO=["🐧","🚀","🍕","🦄","🧦","🌵","🐙","🎩","🍌","🛸","🐢","☕","🧀","🦖","🎈","🧲","🪐","🦆","🥑","🏰"];
const GEN_WORDS=["penguins","pizza","socks","coffee","rockets","bananas","cheese","dinosaurs","balloons","ducks","clouds","unicorns"];
const K_HEADS={emoji:["The big problem","The solution","The secret ingredient","What could go wrong?","Lessons learned"],photo:["What the experts say","A success story","Meet our founder","Customer reviews"],
  chart:["Our research","The numbers don't lie","Market analysis"],number:["A surprising fact","The key number","Did you know?"],beforeafter:["Before and after","The transformation"],timeline:["How it all started","Our plan for 2030"]};
const K_NUM=["73%","1,000,000","42","3 out of 4","R$ 9.99","24/7","0.5 seconds","99%","12 kg","1987"];
const K_LANG={A:["This slide shows…","As you can see,…","Here we have…","Next,…","To sum up,…"],B:["Moving on to…","This chart clearly shows…","What's interesting here is…","Let me draw your attention to…","To wrap up,…"]};
const K_MARKS=[{k:"conf",label:"Confident delivery"},{k:"link",label:"Connected the slides"},{k:"lang",label:"Presentation language"},{k:"fun",label:"Made us laugh"}];
function makeKaraoke(){const th=TH[S.theme],emo=th?th.v.map(x=>x[0]):GEN_EMO,words=th?th.sw:GEN_WORDS,used={};
  const head=k=>{const l=K_HEADS[k].filter(h=>!used[h]);const h=rand(l.length?l:K_HEADS[k]);used[h]=1;return h};
  const photos=PHOTO_CELEBS().filter(c=>CREDITS[c.id]);
  const kinds=shuffle(["emoji","chart","number","beforeafter","timeline",photos.length?"photo":"emoji","chart"]).slice(0,5);
  const yr=2000+Math.floor(Math.random()*15);
  return [{k:"title",t:th?rand(th.ppt):rand(PPT),e:shuffle(emo).slice(0,3)},
    ...kinds.map(k=>({k,h:head(k),e:shuffle(emo).slice(0,3),w:shuffle(words).slice(0,4),v:Array.from({length:4},()=>10+Math.floor(Math.random()*86)),n:rand(K_NUM),y:[yr,yr+7+Math.floor(Math.random()*5),2030],c:photos.length?rand(photos).id:null})),
    {k:"end"}];
}
function kChart(sl){const cols=["#FF5FA2","#4F9DFF","#FFC93C","#2ED3A0"];
  return `<svg class="kchart" viewBox="0 0 420 250" role="img" aria-label="Bar chart">${[0,1,2,3].map(i=>`<line x1="20" x2="400" y1="${200-i*50}" y2="${200-i*50}" stroke="rgba(255,255,255,.12)"/>`).join("")}
  ${sl.w.map((w,i)=>{const h=sl.v[i]*1.8,x=40+i*92;return `<rect x="${x}" y="${200-h}" width="60" height="${h}" rx="8" style="fill:${cols[i]}"/><text x="${x+30}" y="${192-h}" text-anchor="middle" class="kv">${sl.v[i]}%</text><text x="${x+30}" y="222" text-anchor="middle" class="kl">${esc(w.length>11?w.slice(0,10)+"…":w)}</text>`}).join("")}</svg>`}
function kSlide(sl,presenter){
  if(sl.k==="title") return `<div class="ks ktitle"><div class="kemo">${sl.e.map((x,i)=>glyph(x,"k",["#0A84FF","#FF375F","#30D158"][i])).join("")}</div><h2 class="disp">${esc(sl.t)}</h2><span class="kby">Presented by ${esc(presenter)}</span></div>`;
  if(sl.k==="end") return `<div class="ks ktitle"><h2 class="disp">Thank you!</h2><span class="kby">Any questions?</span></div>`;
  let body="";
  if(sl.k==="emoji") body=`<div class="kbig">${glyph(sl.e[0],"kb","#5E5CE6")}</div>`;
  if(sl.k==="photo") body=`<div class="kphoto">${photoBox(sl.c,"big")}<p class="kquote">“ … ”</p></div>`;
  if(sl.k==="chart") body=kChart(sl);
  if(sl.k==="number") body=`<div class="knum"><b class="disp">${esc(sl.n)}</b>${glyph(sl.e[0],"k","#FF9F0A")}</div>`;
  if(sl.k==="beforeafter") body=`<div class="kba"><div><span class="eyebrow">Before</span><span class="kmid">${glyph(sl.e[0],"k","#8E8E93")}</span></div><b class="disp">→</b><div><span class="eyebrow">After</span><span class="kmid">${glyph(sl.e[1],"k","#30D158")}</span></div></div>`;
  if(sl.k==="timeline") body=`<div class="ktl">${sl.y.map((y,i)=>`<div><span class="kmid">${glyph(sl.e[i],"k",["#FF9F0A","#0A84FF","#BF5AF2"][i])}</span><b class="disp">${y}</b></div>`).join("<i></i>")}</div>`;
  return `<div class="ks"><h3 class="disp">${esc(sl.h)}</h3>${body}</div>`;
}
function kAdvance(){const s=S.gs;if(!s||S.game!=="karaoke"||s.step!=="talk")return;
  if(s.i<s.deck.length-1){s.i++;save();render();kTimer(true)}else{s.step="qa";stopTimer();save();render()}}
function kTimer(run){const s=S.gs;resetTimer(s.sec,kAdvance);if(run&&s.auto)toggleTimer()}
const KARAOKE={id:"karaoke",name:"Slide Roulette",icon:"present",color:"#FACC15",skills:["Speaking","Fluency"],format:"1 presenter + class",
 desc:"Present a slideshow you have never seen, on a ridiculous topic, with random pictures, charts and numbers. Improvise!",
 how:["The app picks a presenter and builds a surprise slideshow. Choose a theme to make it about your area.","The presenter has never seen the slides. They connect each picture, chart and number to the topic.","Slides change by themselves every few seconds. Keep talking!","At the end, the class asks questions. Give coins for confidence, creativity and presentation language."],
 init(){S.gs.who=-1;S.gs.sec=S.ksec||25;S.gs.auto=true},
 options(){const s=S.gs;return `<section class="panel field"><h2>Seconds per slide</h2>${[15,25,35,45].map(v=>`<button type="button" class="pill" data-g="sec" data-v="${v}" aria-pressed="${s.sec===v}">${v} s</button>`).join(" ")}<span class="hint">7 slides: title, 5 surprise slides and "Questions?". Shorter times make it harder.</span></section>`},
 act(a,d){const s=S.gs;
   if(a==="sec"){s.sec=+d.v;S.ksec=s.sec}
   if(a==="start"||a==="new"){s.phase="play";s.who=nextP(s.who);s.deck=makeKaraoke();s.i=0;s.step="ready";s.marks={};s.qs=[];stopTimer()}
   if(a==="go"&&s.step==="ready"){s.step="talk";save();render();kTimer(true);return}
   if(a==="next"&&s.step==="talk"){kAdvance();return}
   if(a==="prev"&&s.step==="talk"&&s.i>0){s.i--;save();render();kTimer(true);return}
   if(a==="auto"){s.auto=!s.auto;if(!s.auto)stopTimer();else if(s.step==="talk"&&!T.running)toggleTimer()}
   if(a==="mark")s.marks[d.k]=!s.marks[d.k];
   if(a==="ask"){const i=+d.i;if(!s.qs.includes(i)){s.qs.push(i);award([[i,1]])}}
   if(a==="coins"&&s.step==="qa"){award([[s.who,K_MARKS.filter(m=>s.marks[m.k]).length]]);s.step="done";fx.win("Great presentation!",S.players[s.who].name)}
   save();render()},
 stage(){const s=S.gs,P=S.players,name=P[s.who].name,sl=s.deck[s.i];
   const phr=`<section class="panel"><span class="eyebrow">Presentation phrases</span><div class="lang" style="--tc:#FACC15">${daFaixa(K_LANG).map(l=>`<span>${esc(l)}</span>`).join("")}</div></section>`;
   if(s.step==="ready") return `${spot(s.who,"Presenter","You have never seen these slides. Ready?")}
     <div class="kwrap">${kSlide(s.deck[0],name)}</div>${phr}
     <div class="actions"><button class="btn" data-g="new">New topic</button><span class="spacer"></span><button class="btn play" data-g="go">Start presenting</button></div>`;
   if(s.step==="talk") return `<div class="hud"><span class="tag">Slide ${s.i+1} / ${s.deck.length}</span><span class="tag">${esc(name)} is presenting</span></div>
     <div class="kwrap">${kSlide(sl,name)}</div>
     <div class="controls">${ringHTML()}${phr}</div>
     <div class="actions"><button class="btn" data-g="prev" ${s.i?"":"disabled"}>‹ Back</button><button class="btn" data-g="auto" aria-pressed="${s.auto}">${s.auto?"Auto-advance on":"Auto-advance off"}</button><span class="spacer"></span><button class="btn play" data-g="next">Next slide ›</button></div>`;
   return `<div class="kwrap small">${kSlide(s.deck[s.deck.length-1],name)}</div>
     <section class="panel">${picker("ask","Who asked a good question? (+1 each)",{exclude:[s.who],done:s.qs})}</section>
     <section class="panel scoring"><span class="eyebrow">Coins for ${esc(name)} · tap to give 1</span><div class="marks">${K_MARKS.map(m=>`<button type="button" class="mark" data-g="mark" data-k="${m.k}" aria-pressed="${!!s.marks[m.k]}" ${s.step==="done"?"disabled":""}><span class="coin c"></span><span><b>${m.label}</b></span></button>`).join("")}</div></section>
     <div class="actions"><span class="spacer"></span>${s.step==="qa"?`<button class="btn gold" data-g="coins">Give coins</button>`:`<button class="btn play" data-g="new">Next presenter ›</button>`}</div>`},
 active(){return S.gs.phase==="play"?[S.gs.who]:[]}, space(){const s=S.gs;if(s.step==="ready")KARAOKE.act("go");else if(s.step==="talk")KARAOKE.act("next")}};

/* ---------- theme pages ---------- */
function themeChip(){const th=TH[S.theme];return th?`<span class="tag thtag" style="--gc:${th.c}">${glyph(th.e,"xs",th.c)} ${esc(th.n)} <button type="button" data-act="cleartheme" aria-label="Turn off the theme">×</button></span>`:""}
function themePage(id){const th=TH[id],on=S.theme===id;
  const games=THEMED.map(g=>GM[g]).filter(Boolean);
  return `<div class="ghead"><span class="spacer"></span>
    ${on?`<button class="btn" data-act="cleartheme">Turn theme off</button>`:`<button class="btn gold" data-themeon="${id}">Use in all games</button>`}</div>
  ${coverOf(id)?`<div class="coverban" style="background-image:url(${coverOf(id)})">${coverCredit(id)}</div>`:""}
  <section class="panel field"><span class="eyebrow">Key vocabulary</span><div class="vocchips">${th.v.map(x=>`<span>${glyph(x[0],"xs",th.c)}${esc(x[1])}</span>`).join("")}</div></section>
  <section class="panel field"><span class="eyebrow">Sample questions</span><ul class="sampleq">${th.q.filter((_,i)=>i%4===0).map(x=>`<li>${esc(x[1])}</li>`).join("")}</ul></section>
  <section class="panel field"><span class="eyebrow">Real-life scenes</span><div class="scenechips">${(SCENES[id]||[]).map(x=>`<span>${esc(x[0])}</span>`).join("")}</div></section>
  <div class="grade">${games.map(g=>`<button type="button" class="tl" data-themego="${g.id}">${quadro(g.id)}<b>${g.name}</b></button>`).join("")}</div>`}
function themeUse(gid,th){return {wheel:`${th.q.length} conversation cards`,track:"Board game with theme questions",cards:`${th.v.length} picture flashcards`,backboard:`${th.tb.length} words with forbidden words`,jam:`${th.jam.length} one-minute topics`,
  potato:`${th.cat.length} word categories`,stop:"3 theme categories each round",thisthat:`${th.tt.length} this-or-that choices`,story:"Theme openings and words",mystery:`${th.v.length} secret words`,hangman:`${th.hm.length} words with clues`,debate:`${th.deb.length} debate motions`,karaoke:"Absurd presentations about the theme",scenes:`${(SCENES[th.id]||[]).length} real-life scenes`,shadow:"Shadowing sentences from the area"}[gid]||""}
function themeGo(gid){S.theme=S.tview;if(gid==="cards"){S.fdeck="th-"+S.tview;openGame("cards",true);GM.cards.act("start");return}openGame(gid,true)}

/* Icons below: Lucide (https://lucide.dev), ISC licence. */
const ICONS={"alarm-clock":"<circle cx=\"12\" cy=\"13\" r=\"8\"/><path d=\"M12 9v4l2 2\"/><path d=\"M5 3 2 6\"/><path d=\"m22 6-3-3\"/><path d=\"M6.38 18.7 4 21\"/><path d=\"M17.64 18.67 20 21\"/>","amphora":"<path d=\"M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8\"/><path d=\"M10 5H8a2 2 0 0 0 0 4h.68\"/><path d=\"M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8\"/><path d=\"M14 5h2a2 2 0 0 1 0 4h-.68\"/><path d=\"M18 22H6\"/><path d=\"M9 2h6\"/>","anchor":"<path d=\"M12 22V8\"/><path d=\"M5 12H2a10 10 0 0 0 20 0h-3\"/><circle cx=\"12\" cy=\"5\" r=\"3\"/>","angry":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M16 16s-1.5-2-4-2-4 2-4 2\"/><path d=\"M7.5 8 10 9\"/><path d=\"m14 9 2.5-1\"/><path d=\"M9 10h.01\"/><path d=\"M15 10h.01\"/>","annoyed":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M8 15h8\"/><path d=\"M8 9h2\"/><path d=\"M14 9h2\"/>","app-window":"<rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><path d=\"M10 4v4\"/><path d=\"M2 8h20\"/><path d=\"M6 4v4\"/>","apple":"<path d=\"M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z\"/><path d=\"M10 2c1 .5 2 2 2 5\"/>","armchair":"<path d=\"M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3\"/><path d=\"M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\"/><path d=\"M5 18v2\"/><path d=\"M19 18v2\"/>","audio-lines":"<path d=\"M2 10v3\"/><path d=\"M6 6v11\"/><path d=\"M10 3v18\"/><path d=\"M14 8v7\"/><path d=\"M18 5v13\"/><path d=\"M22 10v3\"/>","baby":"<path d=\"M9 12h.01\"/><path d=\"M15 12h.01\"/><path d=\"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5\"/><path d=\"M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1\"/>","backpack":"<path d=\"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"/><path d=\"M8 10h8\"/><path d=\"M8 18h8\"/><path d=\"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6\"/><path d=\"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2\"/>","ban":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m4.9 4.9 14.2 14.2\"/>","banana":"<path d=\"M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5\"/><path d=\"M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11Z\"/>","bandage":"<path d=\"M10 10.01h.01\"/><path d=\"M10 14.01h.01\"/><path d=\"M14 10.01h.01\"/><path d=\"M14 14.01h.01\"/><path d=\"M18 6v11.5\"/><path d=\"M6 6v12\"/><rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\"/>","banknote":"<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M6 12h.01M18 12h.01\"/>","bath":"<path d=\"M10 4 8 6\"/><path d=\"M17 19v2\"/><path d=\"M2 12h20\"/><path d=\"M7 19v2\"/><path d=\"M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5\"/>","battery-full":"<rect width=\"16\" height=\"10\" x=\"2\" y=\"7\" rx=\"2\" ry=\"2\"/><line x1=\"22\" x2=\"22\" y1=\"11\" y2=\"13\"/><line x1=\"6\" x2=\"6\" y1=\"11\" y2=\"13\"/><line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"13\"/><line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"13\"/>","battery-low":"<rect width=\"16\" height=\"10\" x=\"2\" y=\"7\" rx=\"2\" ry=\"2\"/><line x1=\"22\" x2=\"22\" y1=\"11\" y2=\"13\"/><line x1=\"6\" x2=\"6\" y1=\"11\" y2=\"13\"/>","bean":"<path d=\"M10.165 6.598C9.954 7.478 9.64 8.36 9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402Z\"/><path d=\"M5.341 10.62a4 4 0 1 0 5.279-5.28\"/>","bed":"<path d=\"M2 4v16\"/><path d=\"M2 8h18a2 2 0 0 1 2 2v10\"/><path d=\"M2 17h20\"/><path d=\"M6 8v9\"/>","bed-double":"<path d=\"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8\"/><path d=\"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4\"/><path d=\"M12 4v6\"/><path d=\"M2 18h20\"/>","beef":"<circle cx=\"12.5\" cy=\"8.5\" r=\"2.5\"/><path d=\"M12.5 2a6.5 6.5 0 0 0-6.22 4.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3A6.5 6.5 0 0 0 12.5 2Z\"/><path d=\"m18.5 6 2.19 4.5a6.48 6.48 0 0 1 .31 2 6.49 6.49 0 0 1-2.6 5.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5\"/>","biceps-flexed":"<path d=\"M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7-4.077 0-8.153-.82-10.371-2.462-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1\"/><path d=\"M15 14a5 5 0 0 0-7.584 2\"/><path d=\"M9.964 6.825C8.019 7.977 9.5 13 8 15\"/>","bike":"<circle cx=\"18.5\" cy=\"17.5\" r=\"3.5\"/><circle cx=\"5.5\" cy=\"17.5\" r=\"3.5\"/><circle cx=\"15\" cy=\"5\" r=\"1\"/><path d=\"M12 17.5V14l-3-3 4-3 2 3h2\"/>","bird":"<path d=\"M16 7h.01\"/><path d=\"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20\"/><path d=\"m20 7 2 .5-2 .5\"/><path d=\"M10 18v3\"/><path d=\"M14 17.75V21\"/><path d=\"M7 18a6 6 0 0 0 3.84-10.61\"/>","bone":"<path d=\"M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z\"/>","book-open":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>","bot":"<path d=\"M12 8V4H8\"/><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"/><path d=\"M2 14h2\"/><path d=\"M20 14h2\"/><path d=\"M15 13v2\"/><path d=\"M9 13v2\"/>","brain":"<path d=\"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z\"/><path d=\"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z\"/><path d=\"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4\"/><path d=\"M17.599 6.5a3 3 0 0 0 .399-1.375\"/><path d=\"M6.003 5.125A3 3 0 0 0 6.401 6.5\"/><path d=\"M3.477 10.896a4 4 0 0 1 .585-.396\"/><path d=\"M19.938 10.5a4 4 0 0 1 .585.396\"/><path d=\"M6 18a4 4 0 0 1-1.967-.516\"/><path d=\"M19.967 17.484A4 4 0 0 1 18 18\"/>","brick-wall":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M12 9v6\"/><path d=\"M16 15v6\"/><path d=\"M16 3v6\"/><path d=\"M3 15h18\"/><path d=\"M3 9h18\"/><path d=\"M8 15v6\"/><path d=\"M8 3v6\"/>","briefcase":"<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>","briefcase-business":"<path d=\"M12 12h.01\"/><path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\"/><path d=\"M22 13a18.15 18.15 0 0 1-20 0\"/><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\"/>","brush":"<path d=\"m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08\"/><path d=\"M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z\"/>","bug":"<path d=\"m8 2 1.88 1.88\"/><path d=\"M14.12 3.88 16 2\"/><path d=\"M9 7.13v-1a3.003 3.003 0 1 1 6 0v1\"/><path d=\"M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6\"/><path d=\"M12 20v-9\"/><path d=\"M6.53 9C4.6 8.8 3 7.1 3 5\"/><path d=\"M6 13H2\"/><path d=\"M3 21c0-2.1 1.7-3.9 3.8-4\"/><path d=\"M20.97 5c0 2.1-1.6 3.8-3.5 4\"/><path d=\"M22 13h-4\"/><path d=\"M17.2 17c2.1.1 3.8 1.9 3.8 4\"/>","building":"<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\" ry=\"2\"/><path d=\"M9 22v-4h6v4\"/><path d=\"M8 6h.01\"/><path d=\"M16 6h.01\"/><path d=\"M12 6h.01\"/><path d=\"M12 10h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 10h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 10h.01\"/><path d=\"M8 14h.01\"/>","bus":"<path d=\"M8 6v6\"/><path d=\"M15 6v6\"/><path d=\"M2 12h19.6\"/><path d=\"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3\"/><circle cx=\"7\" cy=\"18\" r=\"2\"/><path d=\"M9 18h5\"/><circle cx=\"16\" cy=\"18\" r=\"2\"/>","cake":"<path d=\"M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8\"/><path d=\"M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1\"/><path d=\"M2 21h20\"/><path d=\"M7 8v3\"/><path d=\"M12 8v3\"/><path d=\"M17 8v3\"/><path d=\"M7 4h.01\"/><path d=\"M12 4h.01\"/><path d=\"M17 4h.01\"/>","cake-slice":"<circle cx=\"9\" cy=\"7\" r=\"2\"/><path d=\"M7.2 7.9 3 11v9c0 .6.4 1 1 1h16c.6 0 1-.4 1-1v-9c0-2-3-6-7-8l-3.6 2.6\"/><path d=\"M16 13H3\"/><path d=\"M16 17H3\"/>","calendar":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/>","calendar-days":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>","camera":"<path d=\"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z\"/><circle cx=\"12\" cy=\"13\" r=\"3\"/>","car":"<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\"/><circle cx=\"7\" cy=\"17\" r=\"2\"/><path d=\"M9 17h6\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/>","car-front":"<path d=\"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8\"/><path d=\"M7 14h.01\"/><path d=\"M17 14h.01\"/><rect width=\"18\" height=\"8\" x=\"3\" y=\"10\" rx=\"2\"/><path d=\"M5 18v2\"/><path d=\"M19 18v2\"/>","car-taxi-front":"<path d=\"M10 2h4\"/><path d=\"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8\"/><path d=\"M7 14h.01\"/><path d=\"M17 14h.01\"/><rect width=\"18\" height=\"8\" x=\"3\" y=\"10\" rx=\"2\"/><path d=\"M5 18v2\"/><path d=\"M19 18v2\"/>","carrot":"<path d=\"M2.27 21.7s9.87-3.5 12.73-6.36a4.5 4.5 0 0 0-6.36-6.37C5.77 11.84 2.27 21.7 2.27 21.7zM8.64 14l-2.05-2.04M15.34 15l-2.46-2.46\"/><path d=\"M22 9s-1.33-2-3.5-2C16.86 7 15 9 15 9s1.33 2 3.5 2S22 9 22 9z\"/><path d=\"M15 2s-2 1.33-2 3.5S15 9 15 9s2-1.84 2-3.5C17 3.33 15 2 15 2z\"/>","castle":"<path d=\"M22 20v-9H2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2Z\"/><path d=\"M18 11V4H6v7\"/><path d=\"M15 22v-4a3 3 0 0 0-3-3a3 3 0 0 0-3 3v4\"/><path d=\"M22 11V9\"/><path d=\"M2 11V9\"/><path d=\"M6 4V2\"/><path d=\"M18 4V2\"/><path d=\"M10 4V2\"/><path d=\"M14 4V2\"/>","cat":"<path d=\"M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z\"/><path d=\"M8 14v.5\"/><path d=\"M16 14v.5\"/><path d=\"M11.25 16.25h1.5L12 17l-.75-.75Z\"/>","chart-bar":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M7 16h8\"/><path d=\"M7 11h12\"/><path d=\"M7 6h3\"/>","chart-column-decreasing":"<path d=\"M13 17V9\"/><path d=\"M18 17v-3\"/><path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M8 17V5\"/>","chart-line":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"m19 9-5 5-4-4-3 3\"/>","chef-hat":"<path d=\"M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z\"/><path d=\"M6 17h12\"/>","cherry":"<path d=\"M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z\"/><path d=\"M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z\"/><path d=\"M7 14c3.22-2.91 4.29-8.75 5-12 1.66 2.38 4.94 9 5 12\"/><path d=\"M22 9c-4.29 0-7.14-2.33-10-7 5.71 0 10 4.67 10 7Z\"/>","church":"<path d=\"M10 9h4\"/><path d=\"M12 7v5\"/><path d=\"M14 22v-4a2 2 0 0 0-4 0v4\"/><path d=\"M18 22V5.618a1 1 0 0 0-.553-.894l-4.553-2.277a2 2 0 0 0-1.788 0L6.553 4.724A1 1 0 0 0 6 5.618V22\"/><path d=\"m18 7 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.618a1 1 0 0 1 .553-.894L6 7\"/>","circle-check-big":"<path d=\"M21.801 10A10 10 0 1 1 17 3.335\"/><path d=\"m9 11 3 3L22 4\"/>","circle-dot":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>","circle-play":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><polygon points=\"10 8 16 12 10 16 10 8\"/>","circle-x":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m15 9-6 6\"/><path d=\"m9 9 6 6\"/>","citrus":"<path d=\"M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z\"/><path d=\"M19.65 15.66A8 8 0 0 1 8.35 4.34\"/><path d=\"m14 10-5.5 5.5\"/><path d=\"M14 17.85V10H6.15\"/>","clapperboard":"<path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z\"/><path d=\"m6.2 5.3 3.1 3.9\"/><path d=\"m12.4 3.4 3.1 4\"/><path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z\"/>","clipboard-list":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"M12 11h4\"/><path d=\"M12 16h4\"/><path d=\"M8 11h.01\"/><path d=\"M8 16h.01\"/>","cloud":"<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"/>","cloud-fog":"<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/><path d=\"M16 17H7\"/><path d=\"M17 21H9\"/>","cloud-lightning":"<path d=\"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973\"/><path d=\"m13 12-3 5h4l-3 5\"/>","cloud-rain":"<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/><path d=\"M16 14v6\"/><path d=\"M8 14v6\"/><path d=\"M12 16v6\"/>","cloud-sun":"<path d=\"M12 2v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"M20 12h2\"/><path d=\"m19.07 4.93-1.41 1.41\"/><path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\"/><path d=\"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z\"/>","cloud-sun-rain":"<path d=\"M12 2v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"M20 12h2\"/><path d=\"m19.07 4.93-1.41 1.41\"/><path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\"/><path d=\"M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24\"/><path d=\"M11 20v2\"/><path d=\"M7 19v2\"/>","cloudy":"<path d=\"M17.5 21H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"/><path d=\"M22 10a3 3 0 0 0-3-3h-2.207a5.502 5.502 0 0 0-10.702.5\"/>","coffee":"<path d=\"M10 2v2\"/><path d=\"M14 2v2\"/><path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/><path d=\"M6 2v2\"/>","coins":"<circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M18.09 10.37A6 6 0 1 1 10.34 18\"/><path d=\"M7 6h1v4\"/><path d=\"m16.71 13.88.7.71-2.82 2.82\"/>","compass":"<path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"/><circle cx=\"12\" cy=\"12\" r=\"10\"/>","cooking-pot":"<path d=\"M2 12h20\"/><path d=\"M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\"/><path d=\"m4 8 16-4\"/><path d=\"m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8\"/>","croissant":"<path d=\"m4.6 13.11 5.79-3.21c1.89-1.05 4.79 1.78 3.71 3.71l-3.22 5.81C8.8 23.16.79 15.23 4.6 13.11Z\"/><path d=\"m10.5 9.5-1-2.29C9.2 6.48 8.8 6 8 6H4.5C2.79 6 2 6.5 2 8.5a7.71 7.71 0 0 0 2 4.83\"/><path d=\"M8 6c0-1.55.24-4-2-4-2 0-2.5 2.17-2.5 4\"/><path d=\"m14.5 13.5 2.29 1c.73.3 1.21.7 1.21 1.5v3.5c0 1.71-.5 2.5-2.5 2.5a7.71 7.71 0 0 1-4.83-2\"/><path d=\"M18 16c1.55 0 4-.24 4 2 0 2-2.17 2.5-4 2.5\"/>","cross":"<path d=\"M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z\"/>","crown":"<path d=\"M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z\"/><path d=\"M5 21h14\"/>","cup-soda":"<path d=\"m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8\"/><path d=\"M5 8h14\"/><path d=\"M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0\"/><path d=\"m12 8 1-6h2\"/>","dessert":"<circle cx=\"12\" cy=\"4\" r=\"2\"/><path d=\"M10.2 3.2C5.5 4 2 8.1 2 13a2 2 0 0 0 4 0v-1a2 2 0 0 1 4 0v4a2 2 0 0 0 4 0v-4a2 2 0 0 1 4 0v1a2 2 0 0 0 4 0c0-4.9-3.5-9-8.2-9.8\"/><path d=\"M3.2 14.8a9 9 0 0 0 17.6 0\"/>","dices":"<rect width=\"12\" height=\"12\" x=\"2\" y=\"10\" rx=\"2\" ry=\"2\"/><path d=\"m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6\"/><path d=\"M6 18h.01\"/><path d=\"M10 14h.01\"/><path d=\"M15 6h.01\"/><path d=\"M18 9h.01\"/>","dog":"<path d=\"M11.25 16.25h1.5L12 17z\"/><path d=\"M16 14v.5\"/><path d=\"M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309\"/><path d=\"M8 14v.5\"/><path d=\"M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5\"/>","door-open":"<path d=\"M13 4h3a2 2 0 0 1 2 2v14\"/><path d=\"M2 20h3\"/><path d=\"M13 20h9\"/><path d=\"M10 12v.01\"/><path d=\"M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z\"/>","download":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\"/>","drama":"<path d=\"M10 11h.01\"/><path d=\"M14 6h.01\"/><path d=\"M18 6h.01\"/><path d=\"M6.5 13.1h.01\"/><path d=\"M22 5c0 9-4 12-6 12s-6-3-6-12c0-2 2-3 6-3s6 1 6 3\"/><path d=\"M17.4 9.9c-.8.8-2 .8-2.8 0\"/><path d=\"M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7\"/><path d=\"M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4\"/>","droplet":"<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\"/>","droplets":"<path d=\"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z\"/><path d=\"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97\"/>","drum":"<path d=\"m2 2 8 8\"/><path d=\"m22 2-8 8\"/><ellipse cx=\"12\" cy=\"9\" rx=\"10\" ry=\"5\"/><path d=\"M7 13.4v7.9\"/><path d=\"M12 14v8\"/><path d=\"M17 13.4v7.9\"/><path d=\"M2 9v8a10 5 0 0 0 20 0V9\"/>","drumstick":"<path d=\"M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23\"/><path d=\"m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59\"/>","dumbbell":"<path d=\"M14.4 14.4 9.6 9.6\"/><path d=\"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z\"/><path d=\"m21.5 21.5-1.4-1.4\"/><path d=\"M3.9 3.9 2.5 2.5\"/><path d=\"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z\"/>","ear":"<path d=\"M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0\"/><path d=\"M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4\"/>","earth":"<path d=\"M21.54 15H17a2 2 0 0 0-2 2v4.54\"/><path d=\"M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17\"/><path d=\"M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05\"/><circle cx=\"12\" cy=\"12\" r=\"10\"/>","egg":"<path d=\"M12 22c6.23-.05 7.87-5.57 7.5-10-.36-4.34-3.95-9.96-7.5-10-3.55.04-7.14 5.66-7.5 10-.37 4.43 1.27 9.95 7.5 10z\"/>","egg-fried":"<circle cx=\"11.5\" cy=\"12.5\" r=\"3.5\"/><path d=\"M3 8c0-3.5 2.5-6 6.5-6 5 0 4.83 3 7.5 5s5 2 5 6c0 4.5-2.5 6.5-7 6.5-2.5 0-2.5 2.5-6 2.5s-7-2-7-5.5c0-3 1.5-3 1.5-5C3.5 10 3 9 3 8Z\"/>","eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","factory":"<path d=\"M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\"/><path d=\"M17 18h1\"/><path d=\"M12 18h1\"/><path d=\"M7 18h1\"/>","feather":"<path d=\"M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z\"/><path d=\"M16 8 2 22\"/><path d=\"M17.5 15H9\"/>","file-text":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","film":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M7 3v18\"/><path d=\"M3 7.5h4\"/><path d=\"M3 12h18\"/><path d=\"M3 16.5h4\"/><path d=\"M17 3v18\"/><path d=\"M17 7.5h4\"/><path d=\"M17 16.5h4\"/>","fire-extinguisher":"<path d=\"M15 6.5V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.5\"/><path d=\"M9 18h8\"/><path d=\"M18 3h-3\"/><path d=\"M11 3a6 6 0 0 0-6 6v11\"/><path d=\"M5 13h4\"/><path d=\"M17 10a4 4 0 0 0-8 0v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2Z\"/>","fish":"<path d=\"M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z\"/><path d=\"M18 12v.5\"/><path d=\"M16 17.93a9.77 9.77 0 0 1 0-11.86\"/><path d=\"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33\"/><path d=\"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4\"/><path d=\"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98\"/>","fish-symbol":"<path d=\"M2 16s9-15 20-4C11 23 2 8 2 8\"/>","flag":"<path d=\"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z\"/><line x1=\"4\" x2=\"4\" y1=\"22\" y2=\"15\"/>","flame":"<path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z\"/>","flame-kindling":"<path d=\"M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C8 4.5 11 2 12 2Z\"/><path d=\"m5 22 14-4\"/><path d=\"m5 18 14 4\"/>","flashlight":"<path d=\"M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z\"/><line x1=\"6\" x2=\"18\" y1=\"6\" y2=\"6\"/><line x1=\"12\" x2=\"12\" y1=\"12\" y2=\"12\"/>","flask-conical":"<path d=\"M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2\"/><path d=\"M8.5 2h7\"/><path d=\"M7 16h10\"/>","flower":"<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5\"/><path d=\"M12 7.5V9\"/><path d=\"M7.5 12H9\"/><path d=\"M16.5 12H15\"/><path d=\"M12 16.5V15\"/><path d=\"m8 8 1.88 1.88\"/><path d=\"M14.12 9.88 16 8\"/><path d=\"m8 16 1.88-1.88\"/><path d=\"M14.12 14.12 16 16\"/>","footprints":"<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/>","frame":"<line x1=\"22\" x2=\"2\" y1=\"6\" y2=\"6\"/><line x1=\"22\" x2=\"2\" y1=\"18\" y2=\"18\"/><line x1=\"6\" x2=\"6\" y1=\"2\" y2=\"22\"/><line x1=\"18\" x2=\"18\" y1=\"2\" y2=\"22\"/>","frown":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M16 16s-1.5-2-4-2-4 2-4 2\"/><line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\"/><line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\"/>","fuel":"<line x1=\"3\" x2=\"15\" y1=\"22\" y2=\"22\"/><line x1=\"4\" x2=\"14\" y1=\"9\" y2=\"9\"/><path d=\"M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18\"/><path d=\"M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5\"/>","gamepad":"<line x1=\"6\" x2=\"10\" y1=\"12\" y2=\"12\"/><line x1=\"8\" x2=\"8\" y1=\"10\" y2=\"14\"/><line x1=\"15\" x2=\"15.01\" y1=\"13\" y2=\"13\"/><line x1=\"18\" x2=\"18.01\" y1=\"11\" y2=\"11\"/><rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\"/>","gavel":"<path d=\"m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8\"/><path d=\"m16 16 6-6\"/><path d=\"m8 8 6-6\"/><path d=\"m9 7 8 8\"/><path d=\"m21 11-8-8\"/>","gem":"<path d=\"M6 3h12l4 6-10 13L2 9Z\"/><path d=\"M11 3 8 9l4 13 4-13-3-6\"/><path d=\"M2 9h20\"/>","ghost":"<path d=\"M9 10h.01\"/><path d=\"M15 10h.01\"/><path d=\"M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z\"/>","gift":"<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\"/><path d=\"M12 8v13\"/><path d=\"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7\"/><path d=\"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5\"/>","glasses":"<circle cx=\"6\" cy=\"15\" r=\"4\"/><circle cx=\"18\" cy=\"15\" r=\"4\"/><path d=\"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2\"/><path d=\"M2.5 13 5 7c.7-1.3 1.4-2 3-2\"/><path d=\"M21.5 13 19 7c-.7-1.3-1.5-2-3-2\"/>","goal":"<path d=\"M12 13V2l8 4-8 4\"/><path d=\"M20.561 10.222a9 9 0 1 1-12.55-5.29\"/><path d=\"M8.002 9.997a5 5 0 1 0 8.9 2.02\"/>","guitar":"<path d=\"m11.9 12.1 4.514-4.514\"/><path d=\"M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z\"/><path d=\"m6 16 2 2\"/><path d=\"M8.2 9.9C8.7 8.8 9.8 8 11 8c2.8 0 5 2.2 5 5 0 1.2-.8 2.3-1.9 2.8l-.9.4A2 2 0 0 0 12 18a4 4 0 0 1-4 4c-3.3 0-6-2.7-6-6a4 4 0 0 1 4-4 2 2 0 0 0 1.8-1.2z\"/><circle cx=\"11.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/>","hammer":"<path d=\"m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9\"/><path d=\"m18 15 4-4\"/><path d=\"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5\"/>","hand":"<path d=\"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2\"/><path d=\"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2\"/><path d=\"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8\"/><path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\"/>","hand-coins":"<path d=\"M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17\"/><path d=\"m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\"/><path d=\"m2 16 6 6\"/><circle cx=\"16\" cy=\"9\" r=\"2.9\"/><circle cx=\"6\" cy=\"5\" r=\"3\"/>","hand-heart":"<path d=\"M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16\"/><path d=\"m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9\"/><path d=\"m2 15 6 6\"/><path d=\"M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z\"/>","handshake":"<path d=\"m11 17 2 2a1 1 0 1 0 3-3\"/><path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\"/><path d=\"m21 3 1 11h-2\"/><path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\"/><path d=\"M3 4h8\"/>","hard-hat":"<path d=\"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5\"/><path d=\"M14 6a6 6 0 0 1 6 6v3\"/><path d=\"M4 15v-3a6 6 0 0 1 6-6\"/><rect x=\"2\" y=\"15\" width=\"20\" height=\"4\" rx=\"1\"/>","hash":"<line x1=\"4\" x2=\"20\" y1=\"9\" y2=\"9\"/><line x1=\"4\" x2=\"20\" y1=\"15\" y2=\"15\"/><line x1=\"10\" x2=\"8\" y1=\"3\" y2=\"21\"/><line x1=\"16\" x2=\"14\" y1=\"3\" y2=\"21\"/>","headphones":"<path d=\"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3\"/>","heart":"<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/>","heart-pulse":"<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/><path d=\"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\"/>","hospital":"<path d=\"M12 6v4\"/><path d=\"M14 14h-4\"/><path d=\"M14 18h-4\"/><path d=\"M14 8h-4\"/><path d=\"M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2\"/><path d=\"M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18\"/>","hotel":"<path d=\"M10 22v-6.57\"/><path d=\"M12 11h.01\"/><path d=\"M12 7h.01\"/><path d=\"M14 15.43V22\"/><path d=\"M15 16a5 5 0 0 0-6 0\"/><path d=\"M16 11h.01\"/><path d=\"M16 7h.01\"/><path d=\"M8 11h.01\"/><path d=\"M8 7h.01\"/><rect x=\"4\" y=\"2\" width=\"16\" height=\"20\" rx=\"2\"/>","hourglass":"<path d=\"M5 22h14\"/><path d=\"M5 2h14\"/><path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\"/><path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\"/>","house":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","id-card":"<path d=\"M16 10h2\"/><path d=\"M16 14h2\"/><path d=\"M6.17 15a3 3 0 0 1 5.66 0\"/><circle cx=\"9\" cy=\"11\" r=\"2\"/><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"/>","image":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"/>","key":"<path d=\"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4\"/><path d=\"m21 2-9.6 9.6\"/><circle cx=\"7.5\" cy=\"15.5\" r=\"5.5\"/>","key-round":"<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","landmark":"<line x1=\"3\" x2=\"21\" y1=\"22\" y2=\"22\"/><line x1=\"6\" x2=\"6\" y1=\"18\" y2=\"11\"/><line x1=\"10\" x2=\"10\" y1=\"18\" y2=\"11\"/><line x1=\"14\" x2=\"14\" y1=\"18\" y2=\"11\"/><line x1=\"18\" x2=\"18\" y1=\"18\" y2=\"11\"/><polygon points=\"12 2 20 7 4 7\"/>","laptop":"<path d=\"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16\"/>","leaf":"<path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\"/><path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\"/>","library":"<path d=\"m16 6 4 14\"/><path d=\"M12 6v14\"/><path d=\"M8 8v12\"/><path d=\"M4 4v16\"/>","lightbulb":"<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"/><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/>","lock":"<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>","lock-keyhole":"<circle cx=\"12\" cy=\"16\" r=\"1\"/><rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10V7a5 5 0 0 1 10 0v3\"/>","luggage":"<path d=\"M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2\"/><path d=\"M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14\"/><path d=\"M10 20h4\"/><circle cx=\"16\" cy=\"20\" r=\"2\"/><circle cx=\"8\" cy=\"20\" r=\"2\"/>","magnet":"<path d=\"m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15\"/><path d=\"m5 8 4 4\"/><path d=\"m12 15 4 4\"/>","mail":"<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/>","map":"<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\"/><path d=\"M15 5.764v15\"/><path d=\"M9 3.236v15\"/>","megaphone":"<path d=\"m3 11 18-5v12L3 14v-3z\"/><path d=\"M11.6 16.8a3 3 0 1 1-5.8-1.6\"/>","meh":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"8\" x2=\"16\" y1=\"15\" y2=\"15\"/><line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\"/><line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\"/>","message-square-text":"<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/><path d=\"M13 8H7\"/><path d=\"M17 12H7\"/>","mic":"<path d=\"M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z\"/><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"/><line x1=\"12\" x2=\"12\" y1=\"19\" y2=\"22\"/>","mic-vocal":"<path d=\"m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12\"/><path d=\"M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5\"/><circle cx=\"16\" cy=\"7\" r=\"5\"/>","microscope":"<path d=\"M6 18h8\"/><path d=\"M3 22h18\"/><path d=\"M14 22a7 7 0 1 0 0-14h-1\"/><path d=\"M9 14h2\"/><path d=\"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z\"/><path d=\"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3\"/>","milk":"<path d=\"M8 2h8\"/><path d=\"M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2\"/><path d=\"M7 15a6.472 6.472 0 0 1 5 0 6.47 6.47 0 0 0 5 0\"/>","monitor":"<rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\"/><line x1=\"8\" x2=\"16\" y1=\"21\" y2=\"21\"/><line x1=\"12\" x2=\"12\" y1=\"17\" y2=\"21\"/>","moon":"<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"/>","moon-star":"<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9\"/><path d=\"M20 3v4\"/><path d=\"M22 5h-4\"/>","mountain":"<path d=\"m8 3 4 8 5-5 5 15H2L8 3z\"/>","mountain-snow":"<path d=\"m8 3 4 8 5-5 5 15H2L8 3z\"/><path d=\"M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19\"/>","music":"<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>","notepad-text":"<path d=\"M8 2v4\"/><path d=\"M12 2v4\"/><path d=\"M16 2v4\"/><rect width=\"16\" height=\"18\" x=\"4\" y=\"4\" rx=\"2\"/><path d=\"M8 10h6\"/><path d=\"M8 14h8\"/><path d=\"M8 18h5\"/>","orbit":"<circle cx=\"12\" cy=\"12\" r=\"3\"/><circle cx=\"19\" cy=\"5\" r=\"2\"/><circle cx=\"5\" cy=\"19\" r=\"2\"/><path d=\"M10.4 21.9a10 10 0 0 0 9.941-15.416\"/><path d=\"M13.5 2.1a10 10 0 0 0-9.841 15.416\"/>","package":"<path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\"/><path d=\"M12 22V12\"/><path d=\"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7\"/><path d=\"m7.5 4.27 9 5.15\"/>","palette":"<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"/><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\"/>","party-popper":"<path d=\"M5.8 11.3 2 22l10.7-3.79\"/><path d=\"M4 3h.01\"/><path d=\"M22 8h.01\"/><path d=\"M15 2h.01\"/><path d=\"M22 20h.01\"/><path d=\"m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10\"/><path d=\"m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17\"/><path d=\"m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7\"/><path d=\"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z\"/>","paw-print":"<circle cx=\"11\" cy=\"4\" r=\"2\"/><circle cx=\"18\" cy=\"8\" r=\"2\"/><circle cx=\"20\" cy=\"16\" r=\"2\"/><path d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z\"/>","pen-line":"<path d=\"M12 20h9\"/><path d=\"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z\"/>","pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>","person-standing":"<circle cx=\"12\" cy=\"5\" r=\"1\"/><path d=\"m9 20 3-6 3 6\"/><path d=\"m6 8 6 2 6-2\"/><path d=\"M12 10v4\"/>","piano":"<path d=\"M18.5 8c-1.4 0-2.6-.8-3.2-2A6.87 6.87 0 0 0 2 9v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8.5C22 9.6 20.4 8 18.5 8\"/><path d=\"M2 14h20\"/><path d=\"M6 14v4\"/><path d=\"M10 14v4\"/><path d=\"M14 14v4\"/><path d=\"M18 14v4\"/>","piggy-bank":"<path d=\"M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z\"/><path d=\"M2 9v1c0 1.1.9 2 2 2h1\"/><path d=\"M16 11h.01\"/>","pill":"<path d=\"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z\"/><path d=\"m8.5 8.5 7 7\"/>","pill-bottle":"<path d=\"M18 11h-4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h4\"/><path d=\"M6 7v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7\"/><rect width=\"16\" height=\"5\" x=\"4\" y=\"2\" rx=\"1\"/>","pin":"<path d=\"M12 17v5\"/><path d=\"M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z\"/>","pizza":"<path d=\"m12 14-1 1\"/><path d=\"m13.75 18.25-1.25 1.42\"/><path d=\"M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12\"/><path d=\"M18.8 9.3a1 1 0 0 0 2.1 7.7\"/><path d=\"M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z\"/>","plane":"<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\"/>","plane-takeoff":"<path d=\"M2 22h20\"/><path d=\"M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z\"/>","plug":"<path d=\"M12 22v-5\"/><path d=\"M9 8V2\"/><path d=\"M15 8V2\"/><path d=\"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z\"/>","popcorn":"<path d=\"M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0 0 4\"/><path d=\"M10 22 9 8\"/><path d=\"m14 22 1-14\"/><path d=\"M20 8c.5 0 .9.4.8 1l-2.6 12c-.1.5-.7 1-1.2 1H7c-.6 0-1.1-.4-1.2-1L3.2 9c-.1-.6.3-1 .8-1Z\"/>","power":"<path d=\"M12 2v10\"/><path d=\"M18.4 6.6a9 9 0 1 1-12.77.04\"/>","presentation":"<path d=\"M2 3h20\"/><path d=\"M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3\"/><path d=\"m7 21 5-5 5 5\"/>","puzzle":"<path d=\"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z\"/>","rabbit":"<path d=\"M13 16a3 3 0 0 1 2.24 5\"/><path d=\"M18 12h.01\"/><path d=\"M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3\"/><path d=\"M20 8.54V4a2 2 0 1 0-4 0v3\"/><path d=\"M7.612 12.524a3 3 0 1 0-1.6 4.3\"/>","rainbow":"<path d=\"M22 17a10 10 0 0 0-20 0\"/><path d=\"M6 17a6 6 0 0 1 12 0\"/><path d=\"M10 17a2 2 0 0 1 4 0\"/>","recycle":"<path d=\"M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5\"/><path d=\"M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12\"/><path d=\"m14 16-3 3 3 3\"/><path d=\"M8.293 13.596 7.196 9.5 3.1 10.598\"/><path d=\"m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843\"/><path d=\"m13.378 9.633 4.096 1.098 1.097-4.096\"/>","refresh-cw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>","refrigerator":"<path d=\"M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6Z\"/><path d=\"M5 10h14\"/><path d=\"M15 7v6\"/>","repeat":"<path d=\"m17 2 4 4-4 4\"/><path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"/><path d=\"m7 22-4-4 4-4\"/><path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>","ribbon":"<path d=\"M12 11.22C11 9.997 10 9 10 8a2 2 0 0 1 4 0c0 1-.998 2.002-2.01 3.22\"/><path d=\"m12 18 2.57-3.5\"/><path d=\"M6.243 9.016a7 7 0 0 1 11.507-.009\"/><path d=\"M9.35 14.53 12 11.22\"/><path d=\"M9.35 14.53C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.22-1.778 5.235-3.43 7.5l3.557 4.527a1 1 0 0 1-.203 1.43l-1.894 1.36a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.39.213l-1.865-1.353a1 1 0 0 1-.203-1.422z\"/>","rocket":"<path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z\"/><path d=\"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z\"/><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0\"/><path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\"/>","route":"<circle cx=\"6\" cy=\"19\" r=\"3\"/><path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/>","ruler":"<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\"/><path d=\"m14.5 12.5 2-2\"/><path d=\"m11.5 9.5 2-2\"/><path d=\"m8.5 6.5 2-2\"/><path d=\"m17.5 15.5 2-2\"/>","salad":"<path d=\"M7 21h10\"/><path d=\"M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z\"/><path d=\"M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1\"/><path d=\"m13 12 4-4\"/><path d=\"M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2\"/>","sandwich":"<path d=\"m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777\"/><path d=\"M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25\"/><path d=\"M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9\"/><path d=\"m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2\"/><rect width=\"20\" height=\"4\" x=\"2\" y=\"11\" rx=\"1\"/>","scale":"<path d=\"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\"/><path d=\"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\"/><path d=\"M7 21h10\"/><path d=\"M12 3v18\"/><path d=\"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2\"/>","scan-face":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><path d=\"M8 14s1.5 2 4 2 4-2 4-2\"/><path d=\"M9 9h.01\"/><path d=\"M15 9h.01\"/>","school":"<path d=\"M14 22v-4a2 2 0 1 0-4 0v4\"/><path d=\"m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10\"/><path d=\"M18 5v17\"/><path d=\"m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6\"/><path d=\"M6 5v17\"/><circle cx=\"12\" cy=\"9\" r=\"2\"/>","scissors":"<circle cx=\"6\" cy=\"6\" r=\"3\"/><path d=\"M8.12 8.12 12 12\"/><path d=\"M20 4 8.12 15.88\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><path d=\"M14.8 14.8 20 20\"/>","scissors-line-dashed":"<path d=\"M5.42 9.42 8 12\"/><circle cx=\"4\" cy=\"8\" r=\"2\"/><path d=\"m14 6-8.58 8.58\"/><circle cx=\"4\" cy=\"16\" r=\"2\"/><path d=\"M10.8 14.8 14 18\"/><path d=\"M16 12h-2\"/><path d=\"M22 12h-2\"/>","scroll-text":"<path d=\"M15 12h-5\"/><path d=\"M15 8h-5\"/><path d=\"M19 17V5a2 2 0 0 0-2-2H4\"/><path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\"/>","search":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>","send":"<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\"/><path d=\"m21.854 2.147-10.94 10.939\"/>","shell":"<path d=\"M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44\"/>","shield":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/>","ship":"<path d=\"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\"/><path d=\"M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76\"/><path d=\"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6\"/><path d=\"M12 10v4\"/><path d=\"M12 2v3\"/>","shirt":"<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z\"/>","shopping-bag":"<path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\"/><path d=\"M3 6h18\"/><path d=\"M16 10a4 4 0 0 1-8 0\"/>","shopping-basket":"<path d=\"m15 11-1 9\"/><path d=\"m19 11-4-7\"/><path d=\"M2 11h20\"/><path d=\"m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4\"/><path d=\"M4.5 15.5h15\"/><path d=\"m5 11 4-7\"/><path d=\"m9 11 1 9\"/>","shopping-cart":"<circle cx=\"8\" cy=\"21\" r=\"1\"/><circle cx=\"19\" cy=\"21\" r=\"1\"/><path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\"/>","shovel":"<path d=\"M2 22v-5l5-5 5 5-5 5z\"/><path d=\"M9.5 14.5 16 8\"/><path d=\"m17 2 5 5-.5.5a3.53 3.53 0 0 1-5 0s0 0 0 0a3.53 3.53 0 0 1 0-5L17 2\"/>","shower-head":"<path d=\"m4 4 2.5 2.5\"/><path d=\"M13.5 6.5a4.95 4.95 0 0 0-7 7\"/><path d=\"M15 5 5 15\"/><path d=\"M14 17v.01\"/><path d=\"M10 16v.01\"/><path d=\"M13 13v.01\"/><path d=\"M16 10v.01\"/><path d=\"M11 20v.01\"/><path d=\"M17 14v.01\"/><path d=\"M20 11v.01\"/>","signal":"<path d=\"M2 20h.01\"/><path d=\"M7 20v-4\"/><path d=\"M12 20v-8\"/><path d=\"M17 20V8\"/><path d=\"M22 4v16\"/>","slice":"<path d=\"M11 16.586V19a1 1 0 0 1-1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14\"/>","smartphone":"<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"/><path d=\"M12 18h.01\"/>","smile":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M8 14s1.5 2 4 2 4-2 4-2\"/><line x1=\"9\" x2=\"9.01\" y1=\"9\" y2=\"9\"/><line x1=\"15\" x2=\"15.01\" y1=\"9\" y2=\"9\"/>","snowflake":"<line x1=\"2\" x2=\"22\" y1=\"12\" y2=\"12\"/><line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"22\"/><path d=\"m20 16-4-4 4-4\"/><path d=\"m4 8 4 4-4 4\"/><path d=\"m16 4-4 4-4-4\"/><path d=\"m8 20 4-4 4 4\"/>","sofa":"<path d=\"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3\"/><path d=\"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z\"/><path d=\"M4 18v2\"/><path d=\"M20 18v2\"/><path d=\"M12 4v9\"/>","soup":"<path d=\"M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z\"/><path d=\"M7 21h10\"/><path d=\"M19.5 12 22 6\"/><path d=\"M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62\"/><path d=\"M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62\"/><path d=\"M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62\"/>","sparkle":"<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"/>","sparkles":"<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"/><path d=\"M20 3v4\"/><path d=\"M22 5h-4\"/><path d=\"M4 17v2\"/><path d=\"M5 18H3\"/>","speech":"<path d=\"M8.8 20v-4.1l1.9.2a2.3 2.3 0 0 0 2.164-2.1V8.3A5.37 5.37 0 0 0 2 8.25c0 2.8.656 3.054 1 4.55a5.77 5.77 0 0 1 .029 2.758L2 20\"/><path d=\"M19.8 17.8a7.5 7.5 0 0 0 .003-10.603\"/><path d=\"M17 15a3.5 3.5 0 0 0-.025-4.975\"/>","sprout":"<path d=\"M7 20h10\"/><path d=\"M10 20c5.5-2.5.8-6.4 3-10\"/><path d=\"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z\"/><path d=\"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z\"/>","star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\"/>","step-forward":"<line x1=\"6\" x2=\"6\" y1=\"4\" y2=\"20\"/><polygon points=\"10,4 20,12 10,20\"/>","stethoscope":"<path d=\"M11 2v2\"/><path d=\"M5 2v2\"/><path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\"/><path d=\"M8 15a6 6 0 0 0 12 0v-3\"/><circle cx=\"20\" cy=\"10\" r=\"2\"/>","sticky-note":"<path d=\"M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z\"/><path d=\"M15 3v4a2 2 0 0 0 2 2h4\"/>","store":"<path d=\"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7\"/><path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\"/><path d=\"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4\"/><path d=\"M2 7h20\"/><path d=\"M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","sun-medium":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 3v1\"/><path d=\"M12 20v1\"/><path d=\"M3 12h1\"/><path d=\"M20 12h1\"/><path d=\"m18.364 5.636-.707.707\"/><path d=\"m6.343 17.657-.707.707\"/><path d=\"m5.636 5.636.707.707\"/><path d=\"m17.657 17.657.707.707\"/>","sunrise":"<path d=\"M12 2v8\"/><path d=\"m4.93 10.93 1.41 1.41\"/><path d=\"M2 18h2\"/><path d=\"M20 18h2\"/><path d=\"m19.07 10.93-1.41 1.41\"/><path d=\"M22 22H2\"/><path d=\"m8 6 4-4 4 4\"/><path d=\"M16 18a4 4 0 0 0-8 0\"/>","tag":"<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","target":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>","telescope":"<path d=\"m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44\"/><path d=\"m13.56 11.747 4.332-.924\"/><path d=\"m16 21-3.105-6.21\"/><path d=\"M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z\"/><path d=\"m6.158 8.633 1.114 4.456\"/><path d=\"m8 21 3.105-6.21\"/><circle cx=\"12\" cy=\"13\" r=\"2\"/>","tent":"<path d=\"M3.5 21 14 3\"/><path d=\"M20.5 21 10 3\"/><path d=\"M15.5 21 12 15l-3.5 6\"/><path d=\"M2 21h20\"/>","thermometer":"<path d=\"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z\"/>","thermometer-snowflake":"<path d=\"M2 12h10\"/><path d=\"M9 4v16\"/><path d=\"m3 9 3 3-3 3\"/><path d=\"M12 6 9 9 6 6\"/><path d=\"m6 18 3-3 1.5 1.5\"/><path d=\"M20 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z\"/>","thermometer-sun":"<path d=\"M12 9a4 4 0 0 0-2 7.5\"/><path d=\"M12 3v2\"/><path d=\"m6.6 18.4-1.4 1.4\"/><path d=\"M20 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z\"/><path d=\"M4 13H2\"/><path d=\"M6.34 7.34 4.93 5.93\"/>","ticket":"<path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\"/><path d=\"M13 5v2\"/><path d=\"M13 17v2\"/><path d=\"M13 11v2\"/>","tickets":"<path d=\"m4.5 8 10.58-5.06a1 1 0 0 1 1.342.488L18.5 8\"/><path d=\"M6 10V8\"/><path d=\"M6 14v1\"/><path d=\"M6 19v2\"/><rect x=\"2\" y=\"8\" width=\"20\" height=\"13\" rx=\"2\"/>","tickets-plane":"<path d=\"M10.5 17h1.227a2 2 0 0 0 1.345-.52L18 12\"/><path d=\"m12 13.5 3.75.5\"/><path d=\"m4.5 8 10.58-5.06a1 1 0 0 1 1.342.488L18.5 8\"/><path d=\"M6 10V8\"/><path d=\"M6 14v1\"/><path d=\"M6 19v2\"/><rect x=\"2\" y=\"8\" width=\"20\" height=\"13\" rx=\"2\"/>","timer":"<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\"/><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\"/><circle cx=\"12\" cy=\"14\" r=\"8\"/>","tractor":"<path d=\"m10 11 11 .9a1 1 0 0 1 .8 1.1l-.665 4.158a1 1 0 0 1-.988.842H20\"/><path d=\"M16 18h-5\"/><path d=\"M18 5a1 1 0 0 0-1 1v5.573\"/><path d=\"M3 4h8.129a1 1 0 0 1 .99.863L13 11.246\"/><path d=\"M4 11V4\"/><path d=\"M7 15h.01\"/><path d=\"M8 10.1V4\"/><circle cx=\"18\" cy=\"18\" r=\"2\"/><circle cx=\"7\" cy=\"15\" r=\"5\"/>","train-front":"<path d=\"M8 3.1V7a4 4 0 0 0 8 0V3.1\"/><path d=\"m9 15-1-1\"/><path d=\"m15 15 1-1\"/><path d=\"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z\"/><path d=\"m8 19-2 3\"/><path d=\"m16 19 2 3\"/>","train-front-tunnel":"<path d=\"M2 22V12a10 10 0 1 1 20 0v10\"/><path d=\"M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8\"/><path d=\"M10 15h.01\"/><path d=\"M14 15h.01\"/><path d=\"M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z\"/><path d=\"m9 19-2 3\"/><path d=\"m15 19 2 3\"/>","train-track":"<path d=\"M2 17 17 2\"/><path d=\"m2 14 8 8\"/><path d=\"m5 11 8 8\"/><path d=\"m8 8 8 8\"/><path d=\"m11 5 8 8\"/><path d=\"m14 2 8 8\"/><path d=\"M7 22 22 7\"/>","tree-deciduous":"<path d=\"M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z\"/><path d=\"M12 19v3\"/>","tree-palm":"<path d=\"M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4\"/><path d=\"M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3\"/><path d=\"M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35\"/><path d=\"M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14\"/>","tree-pine":"<path d=\"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z\"/><path d=\"M12 22v-3\"/>","triangle":"<path d=\"M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z\"/>","trophy":"<path d=\"M6 9H4.5a2.5 2.5 0 0 1 0-5H6\"/><path d=\"M18 9h1.5a2.5 2.5 0 0 0 0-5H18\"/><path d=\"M4 22h16\"/><path d=\"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22\"/><path d=\"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22\"/><path d=\"M18 2H6v7a6 6 0 0 0 12 0V2Z\"/>","turtle":"<path d=\"m12 10 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a8 8 0 1 0-16 0v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3l2-4h4Z\"/><path d=\"M4.82 7.9 8 10\"/><path d=\"M15.18 7.9 12 10\"/><path d=\"M16.93 10H20a2 2 0 0 1 0 4H2\"/>","tv":"<rect width=\"20\" height=\"15\" x=\"2\" y=\"7\" rx=\"2\" ry=\"2\"/><polyline points=\"17 2 12 7 7 2\"/>","user":"<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"/><circle cx=\"12\" cy=\"7\" r=\"4\"/>","user-round":"<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>","users-round":"<path d=\"M18 21a8 8 0 0 0-16 0\"/><circle cx=\"10\" cy=\"8\" r=\"5\"/><path d=\"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3\"/>","utensils":"<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/><path d=\"M7 2v20\"/><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"/>","utensils-crossed":"<path d=\"m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8\"/><path d=\"M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7\"/><path d=\"m2.1 21.8 6.4-6.3\"/><path d=\"m19 5-7 7\"/>","vegan":"<path d=\"M16 8q6 0 6-6-6 0-6 6\"/><path d=\"M17.41 3.59a10 10 0 1 0 3 3\"/><path d=\"M2 2a26.6 26.6 0 0 1 10 20c.9-6.82 1.5-9.5 4-14\"/>","venetian-mask":"<path d=\"M2 12a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V7h-5a8 8 0 0 0-5 2 8 8 0 0 0-5-2H2Z\"/><path d=\"M6 11c1.5 0 3 .5 3 2-2 0-3 0-3-2Z\"/><path d=\"M18 11c-1.5 0-3 .5-3 2 2 0 3 0 3-2Z\"/>","video":"<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\"/><rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\"/>","volume":"<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\"/>","vote":"<path d=\"m9 12 2 2 4-4\"/><path d=\"M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z\"/><path d=\"M22 19H2\"/>","wallet":"<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"/><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"/>","wand-sparkles":"<path d=\"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72\"/><path d=\"m14 7 3 3\"/><path d=\"M5 6v4\"/><path d=\"M19 14v4\"/><path d=\"M10 2v2\"/><path d=\"M7 8H3\"/><path d=\"M21 16h-4\"/><path d=\"M11 3H9\"/>","watch":"<circle cx=\"12\" cy=\"12\" r=\"6\"/><polyline points=\"12 10 12 12 13 13\"/><path d=\"m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05\"/><path d=\"m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05\"/>","waves":"<path d=\"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\"/><path d=\"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\"/><path d=\"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\"/>","wheat":"<path d=\"M2 22 16 8\"/><path d=\"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\"/><path d=\"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\"/><path d=\"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z\"/><path d=\"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z\"/><path d=\"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\"/><path d=\"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\"/><path d=\"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z\"/>","wind":"<path d=\"M12.8 19.6A2 2 0 1 0 14 16H2\"/><path d=\"M17.5 8a2.5 2.5 0 1 1 2 4H2\"/><path d=\"M9.8 4.4A2 2 0 1 1 11 8H2\"/>","worm":"<path d=\"m19 12-1.5 3\"/><path d=\"M19.63 18.81 22 20\"/><path d=\"M6.47 8.23a1.68 1.68 0 0 1 2.44 1.93l-.64 2.08a6.76 6.76 0 0 0 10.16 7.67l.42-.27a1 1 0 1 0-2.73-4.21l-.42.27a1.76 1.76 0 0 1-2.63-1.99l.64-2.08A6.66 6.66 0 0 0 3.94 3.9l-.7.4a1 1 0 1 0 2.55 4.34z\"/>","wrench":"<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"/>","x":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","zap":"<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"/>"};
const EMO={"⌚":"watch","⏰":"alarm-clock","⏱️":"timer","⏳":"hourglass","›️":"circle-play","☀️":"sun","☁️":"cloud","☕":"coffee","♨️":"flame","♻️":"recycle","⚓":"anchor","⚖️":"scale","⚡":"zap","⚽":"goal","⛈️":"cloud-lightning","⛪":"church","⛽":"fuel","✂️":"scissors","✅":"circle-check-big","✈️":"plane","✉️":"mail","✋":"hand","✍️":"pen-line","✏️":"pencil","✝️":"cross","✨":"sparkles","❄️":"snowflake","❤️":"heart","➡️":"step-forward","⬇️":"download","⬜":"frame","🆕":"sparkle","🌅":"sunrise","🌈":"rainbow","🌍":"earth","🌕":"moon","🌙":"moon-star","🌞":"sun-medium","🌡️":"thermometer-sun","🌤️":"cloud-sun","🌥️":"cloudy","🌦️":"cloud-sun-rain","🌧️":"cloud-rain","🌫️":"cloud-fog","🌬️":"wind","🌱":"sprout","🌳":"tree-deciduous","🌵":"tree-palm","🌶️":"flame-kindling","🌷":"flower","🌸":"flower","🌽":"wheat","🌾":"wheat","🍂":"leaf","🍅":"cherry","🍊":"citrus","🍌":"banana","🍎":"apple","🍕":"pizza","🍗":"drumstick","🍚":"cooking-pot","🍝":"utensils","🍞":"sandwich","🍮":"dessert","🍰":"cake-slice","🍲":"soup","🍳":"egg-fried","🍽️":"utensils-crossed","🍿":"popcorn","🎁":"gift","🎂":"cake","🎄":"tree-pine","🎆":"party-popper","🎇":"sparkles","🎈":"party-popper","🎉":"party-popper","🎒":"backpack","🎙️":"mic-vocal","🎞️":"film","🎟️":"ticket","🎣":"fish-symbol","🎤":"mic","🎥":"video","🎧":"headphones","🎨":"palette","🎩":"crown","🎫":"tickets-plane","🎬":"clapperboard","🎭":"drama","🎮":"gamepad","🎯":"target","🎲":"dices","🎵":"music","🎶":"audio-lines","🎸":"guitar","🎹":"piano","🎺":"megaphone","🎻":"music","🎾":"circle-dot","🏁":"flag","🏃":"footprints","🏊":"waves","🏋️":"dumbbell","🏍️":"bike","🏕️":"tent","🏖️":"tree-palm","🏙️":"building","🏛️":"landmark","🏟️":"tickets","🏠":"house","🏡":"house","🏢":"building","🏥":"hospital","🏦":"landmark","🏨":"hotel","🏫":"school","🏬":"store","🏭":"factory","🏰":"castle","🏳️":"flag","🏷️":"tag","🐄":"beef","🐇":"rabbit","🐍":"worm","🐑":"paw-print","🐒":"paw-print","🐔":"egg","🐕":"dog","🐘":"paw-print","🐙":"shell","🐛":"bug","🐜":"bug","🐟":"fish","🐢":"turtle","🐣":"egg","🐦":"bird","🐧":"bird","🐬":"fish-symbol","🐱":"cat","🐴":"paw-print","🐶":"dog","🐷":"piggy-bank","👀":"eye","👁️":"eye","👂":"ear","👃":"scan-face","👄":"smile","👅":"utensils","👔":"shirt","👕":"shirt","👖":"shirt","👗":"shirt","👙":"shirt","👛":"wallet","👜":"shopping-bag","👟":"footprints","👠":"footprints","👣":"footprints","👤":"user","👥":"users","👦":"user-round","👧":"user-round","👨":"user","👩":"user-round","👩‍🎨":"palette","👩‍🦰":"user-round","👪":"users","👫":"users-round","👮":"shield","👴":"user","👵":"user-round","👶":"baby","👷":"hard-hat","👼":"sparkles","💃":"music","💇":"scissors","💈":"scissors-line-dashed","💊":"pill","💍":"gem","💒":"church","💛":"heart","💡":"lightbulb","💤":"moon","💦":"droplets","💧":"droplet","💪":"biceps-flexed","💬":"message-square-text","💰":"coins","💱":"banknote","💵":"banknote","💸":"wallet","💻":"laptop","💼":"briefcase","📄":"file-text","📅":"calendar","📈":"chart-line","📉":"chart-column-decreasing","📊":"chart-bar","📋":"clipboard-list","📌":"pin","📏":"ruler","📖":"book-open","📚":"library","📜":"scroll-text","📝":"notepad-text","📣":"megaphone","📤":"send","📧":"mail","📱":"smartphone","📴":"power","📶":"signal","📷":"camera","📸":"camera","📺":"tv","🔁":"repeat","🔄":"refresh-cw","🔊":"volume","🔋":"battery-full","🔌":"plug","🔍":"search","🔎":"search","🔑":"key-round","🔒":"lock","🔢":"hash","🔥":"flame","🔦":"flashlight","🔨":"hammer","🔪":"slice","🔭":"telescope","🕊️":"feather","🕵️":"venetian-mask","🕶️":"glasses","🖌️":"brush","🖥️":"monitor","🖼️":"image","🗓️":"calendar-days","🗝️":"key","🗣️":"speech","🗳️":"vote","🗺️":"map","🗽":"landmark","🗿":"amphora","😀":"smile","😊":"smile","😌":"smile","😎":"glasses","😔":"frown","😕":"meh","😟":"frown","😠":"angry","😢":"frown","😤":"annoyed","😨":"ghost","😮":"scan-face","😰":"heart-pulse","😳":"meh","😴":"bed","🙂":"smile","🙅":"ban","🙋":"hand","🙌":"music","🙏":"hand-heart","🚀":"rocket","🚁":"plane","🚆":"train-front","🚇":"train-front-tunnel","🚉":"train-track","🚌":"bus","🚕":"car-taxi-front","🚗":"car","🚘":"car-front","🚜":"tractor","🚢":"ship","🚩":"flag","🚪":"door-open","🚲":"bike","🚴":"bike","🚶":"footprints","🚿":"shower-head","🛁":"bath","🛂":"id-card","🛋️":"sofa","🛍️":"shopping-bag","🛏️":"bed-double","🛒":"shopping-cart","🛠️":"wrench","🛤️":"route","🛴":"bike","🛸":"orbit","🟨":"sticky-note","🟫":"shovel","🤐":"lock-keyhole","🤒":"thermometer","🤔":"brain","🤕":"bandage","🤖":"bot","🤝":"handshake","🤧":"thermometer-snowflake","🤩":"star","🤲":"hand-coins","🤸":"person-standing","🥁":"drum","🥅":"goal","🥑":"leaf","🥔":"vegan","🥕":"carrot","🥖":"croissant","🥗":"salad","🥚":"egg","🥛":"milk","🥡":"package","🥤":"cup-soda","🥩":"beef","🥰":"heart","🥱":"moon","🥶":"thermometer-snowflake","🥾":"mountain","🦁":"cat","🦄":"wand-sparkles","🦆":"bird","🦋":"sparkle","🦖":"bone","🦵":"footprints","🦶":"footprints","🦷":"smile","🦸":"shield","🦾":"biceps-flexed","🧀":"triangle","🧁":"cake-slice","🧂":"cooking-pot","🧄":"leaf","🧅":"vegan","🧊":"refrigerator","🧍":"person-standing","🧑‍⚕️":"stethoscope","🧑‍⚖️":"gavel","🧑‍✈️":"plane-takeoff","🧑‍🌾":"tractor","🧑‍🍳":"chef-hat","🧑‍🎨":"palette","🧑‍🏫":"presentation","🧑‍💻":"laptop","🧑‍💼":"briefcase-business","🧑‍🔧":"wrench","🧑‍🔬":"microscope","🧑‍🚒":"fire-extinguisher","🧑‍🤝‍🧑":"users","🧒":"baby","🧔":"user","🧗":"mountain-snow","🧘":"flower","🧠":"brain","🧢":"hard-hat","🧣":"ribbon","🧤":"hand","🧥":"shirt","🧦":"footprints","🧩":"puzzle","🧪":"flask-conical","🧭":"compass","🧱":"brick-wall","🧲":"magnet","🧳":"luggage","🧴":"pill-bottle","🧵":"ribbon","🧶":"ribbon","🧹":"brush","🧺":"shopping-basket","🧼":"droplets","🧽":"droplets","🩳":"shirt","🩹":"bandage","🩺":"stethoscope","🪐":"orbit","🪑":"armchair","🪒":"scissors-line-dashed","🪞":"scan-face","🪟":"app-window","🪥":"smile","🪫":"battery-low","🪴":"sprout","🫘":"bean"};
/* ---------- illustrations (Lucide icons, ISC licence) instead of emoji ---------- */
EMO["🏆"]="trophy";
const DECK_COL={jobs:"#0A84FF",food:"#FF9F0A",feelings:"#FF375F",routine:"#5E5CE6",places:"#30D158",irregular:"#64D2FF",phrasal:"#BF5AF2",idioms:"#FFB340",
  animals:"#34C759",family:"#FF6482",house:"#AC8E68",clothes:"#FF2D55",weather:"#5AC8FA",body:"#FF453A",transport:"#0A84FF",opposites:"#8E8E93",hobbies:"#FF9F0A",christian:"#E9C46A"};
const svgIcon=(n,sw=1.7)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||ICONS.sparkles}</svg>`;
// an emoji key from the content becomes a drawn icon on a coloured squircle
const glyph=(e,cls="",color)=>`<span class="gly ${cls}"${color?` style="--gc:${color}"`:""}>${svgIcon(EMO[e]||(ICONS[e]?e:"sparkles"))}</span>`;

/* ---------- feedback and motion ---------- */
let lastPt={x:innerWidth/2,y:innerHeight/2};
document.addEventListener("pointerdown",e=>{lastPt={x:e.clientX,y:e.clientY}},true);
const fx={
  show(kind,title,sub,ms){
    if(document.hidden) return;
    const o=document.createElement("div");o.className="fx fx-"+kind;
    const mark=kind==="win"?`<svg class="fxm" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><path d="M30 52l13 13 27-29"/></svg>`
      :kind==="lose"?`<svg class="fxm" viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><path d="M35 35l30 30M65 35L35 65"/></svg>`:"";
    o.innerHTML=`<div class="fxbox">${mark}<b>${esc(title||"")}</b>${sub?`<span>${esc(sub)}</span>`:""}</div>`;
    document.body.appendChild(o);
    if(kind==="win"){this.confetti();toca("certo")}
    if(kind==="lose")toca("errado");if(kind==="flash")toca("ja")
    setTimeout(()=>{o.classList.add("out");setTimeout(()=>o.remove(),350)},ms||(kind==="flash"?650:1150));
  },
  win(t,s,ms){this.show("win",t,s,ms)},
  lose(t,s,ms){this.show("lose",t,s,ms);this.shake()},
  flash(t){this.show("flash",t,null,650)},
  shake(){const st=document.querySelector("#game:not([hidden]) .stage")||document.querySelector("#student:not([hidden])");
    if(st&&!reduced())st.animate([{transform:"translateX(0)"},{transform:"translateX(-10px)"},{transform:"translateX(9px)"},{transform:"translateX(-6px)"},{transform:"translateX(3px)"},{transform:"translateX(0)"}],{duration:420,easing:"ease-out"})},
  confetti(){if(reduced())return;const c=document.createElement("canvas");c.className="fxconf";c.width=innerWidth;c.height=innerHeight;document.body.appendChild(c);
    const g=c.getContext("2d"),cols=["#ffd277","#ffffff","#6aa2ff","#6fecc2","#ff93a8","#7fd4ff"],P=Array.from({length:90},()=>({x:innerWidth/2,y:innerHeight*.42,vx:(Math.random()-.5)*16,vy:-Math.random()*15-4,r:Math.random()*6+3,a:Math.random()*6,va:(Math.random()-.5)*.4,c:rand(cols)}));
    let t0=performance.now();(function f(t){const k=(t-t0)/1400;g.clearRect(0,0,c.width,c.height);
      P.forEach(p=>{p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;g.save();g.globalAlpha=Math.max(0,1-k);g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-p.r,-p.r/2,p.r*2,p.r);g.restore()});
      if(k<1)requestAnimationFrame(f);else c.remove()})(t0)},
  // coins fly from the last tap to the player's row on the leaderboard
  coins(list){if(reduced())return;setTimeout(()=>list.forEach(([i,n])=>{if(i<0||!n)return;
    const row=document.querySelector(`#${S.screen==="hub"?"hub":"game"} .row[data-pid="${i}"] .pt`);if(!row)return;const r=row.getBoundingClientRect();
    for(let k=0;k<Math.min(n,5);k++){const d=document.createElement("span");d.className="coin flycoin";document.body.appendChild(d);
      const dx=r.left+r.width/2-lastPt.x,dy=r.top+r.height/2-lastPt.y;
      d.style.left=lastPt.x+"px";d.style.top=lastPt.y+"px";
      d.animate([{transform:"translate(-50%,-50%) scale(.6)",opacity:0},{transform:`translate(calc(-50% + ${dx*.4}px),calc(-50% + ${dy*.4-80}px)) scale(1.3)`,opacity:1,offset:.45},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.7)`,opacity:.9}],
        {duration:720,delay:k*90,easing:"cubic-bezier(.3,.7,.3,1)",fill:"forwards"}).onfinish=()=>{d.remove();row.classList.remove("bump");void row.offsetWidth;row.classList.add("bump");tone(1320,.06,.08,"triangle")}}
  }),60)}
};
const fxR=(ok,a,b,sub)=>ok?fx.win(a,sub):fx.lose(b,sub);

// entrance animation when the view changes: cards rise in, headline words fade up
let lastSig="",prevRects={},prevPts={};
function wordify(el){if(el.dataset.w)return;el.dataset.w="1";let n=0;
  [...el.childNodes].forEach(node=>{if(node.nodeType===3){const f=document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}
        const sp=document.createElement("span");sp.className="w";sp.style.setProperty("--wi",n++);sp.textContent=t;f.appendChild(sp)});node.replaceWith(f)}
    else if(node.nodeType===1){node.classList.add("w");node.style.setProperty("--wi",n++)}})}
function beforePaint(){prevRects={};document.querySelectorAll(".row[data-pid]").forEach(r=>{if(r.offsetParent)prevRects[r.dataset.pid]=r.getBoundingClientRect().top});
  prevPts=Object.fromEntries(S.players.map((p,i)=>[i,p.pts]))}
function afterPaint(){const root=document.querySelector("main:not([hidden])");if(!root)return;
  // leaderboard rows glide to their new places
  if(!reduced())root.querySelectorAll(".row[data-pid]").forEach(r=>{const old=prevRects[r.dataset.pid];if(old==null)return;const dy=old-r.getBoundingClientRect().top;
    if(Math.abs(dy)>2)r.animate([{transform:`translateY(${dy}px)`},{transform:"none"}],{duration:480,easing:"cubic-bezier(.2,.8,.2,1)"})});
  const sig=[S.screen,S.game,S.tab,S.topic,S.tview,location.hash].join("|")+"|"+[...root.querySelectorAll(".hud,.question,.word,.ks,.slide .face,.versus,.spot .nm,.intro-copy h2,.hero h1,.whoname,.slots")].slice(0,7).map(e=>e.textContent).join("|");
  if(sig===lastSig||reduced()){lastSig=sig;return}
  lastSig=sig;root.classList.remove("enter");void root.offsetWidth;root.classList.add("enter");
  root.querySelectorAll(".question,.word,.whoname,.hero h1,.intro-copy h2,.ks h2,.ks h3").forEach(wordify);
  root.querySelectorAll(".stage>*,.tiles>*,.rail>*,.acts>*,.themes>*,.decks>*,.topics>*,.opts>*,.cats>*,.suspects>*,.cluelist>*,.pool>*,.marks>*,.pick-row>*,.hub-grid .col>*,.sform>*,.names>*,.rows>*").forEach(el=>el.style.setProperty("--i",[...el.parentNode.children].indexOf(el)));
}

/* ---------- real-life scenes: four contexts per area. [title, situation, q1, q2, q3] ---------- */
const SCENES={
agro:[["At the farm","You're visiting a family farm for the weekend.","What would you like to see or do there?","Could you live on a farm? Why?","What food would you love to eat fresh from the farm?"],["Harvest time","It's harvest season and the forecast says heavy rain.","How do farmers prepare for bad weather?","What happens if the harvest is lost?","Who suffers most when food prices go up?"],["Agribusiness fair","You're at a big agricultural fair full of new machines.","Which technology would help farmers most?","Are drones and robots good for farming?","Would you invest in farming? Why?"],["Farm to table","A restaurant only uses food from local farms.","Would you pay more to eat there?","Why is local food important?","What food from your region do you love?"]],
music:[["Backstage","You're backstage before a big concert.","How do you calm your nerves?","What would you say to the band?","What's the best part of playing live?"],["Worship team rehearsal","The worship team has one hour to rehearse new songs.","How do you choose songs for a service?","What makes a team work well together?","What's your favourite worship song?"],["Music lesson","You start learning an instrument as an adult.","Which instrument would you choose?","Is it harder to learn as an adult?","How much would you practise every day?"],["Making a hit","You're in a studio writing a song with friends.","What's your song about?","Which matters more: lyrics or melody?","How would you promote it?"]],
film:[["Movie night","Friends are choosing a film, but everybody likes different genres.","What genre do you suggest?","How do you decide fairly?","What's a film everyone would like?"],["The red carpet","You're a reporter at a film premiere.","Which actor would you interview?","What question would you ask?","Would you like to be famous?"],["Series marathon","You have a free weekend to binge-watch a series.","Which series would you choose?","Is binge-watching good or bad?","What snacks are essential?"],["Behind the camera","You're directing your first short film.","What's the story about?","Who would you cast?","Where would you film it?"]],
faith:[["Small group","Your small group meets on Wednesday to study the Bible.","What makes a small group meaningful?","Which book of the Bible would you study?","How do you encourage people to share?"],["Encouraging a friend","A friend is going through a hard moment and asks you to pray.","What would you say?","Which verse would you share?","How else could you help?"],["Daily devotional","You want to start a daily time with God.","What time of day is best for you?","What would you read?","How do you stay consistent?"],["Sharing your story","Someone asks you how faith changed your life.","What would you tell them?","When did faith become real for you?","How do you share without pressure?"]],
travel:[["At the airport","Your flight is delayed by four hours.","What do you do while you wait?","Who do you talk to?","How do you stay calm?"],["Lost in a new city","You're lost in London and your phone battery is dead.","How do you ask for directions?","What would you do first?","Has this ever happened to you?"],["Hotel check-in","You arrive at the hotel and your room isn't ready.","What do you say at reception?","What would you ask for?","What makes a hotel great?"],["Planning a trip","You and a friend have R$5,000 for a one-week trip.","Where would you go?","How would you divide the money?","What would you do every day?"]],
food:[["In the kitchen","You're cooking for ten people tonight.","What would you cook?","Who would help you?","What could go wrong?"],["At a restaurant","The food arrives, but it's not what you ordered.","How do you tell the waiter?","Would you still eat it?","What makes good service?"],["Cooking show","You're a contestant on a TV cooking show.","What dish would you make?","What's your secret ingredient?","How do you handle pressure?"],["Food from home","A foreign friend wants to try real Brazilian food.","What would you recommend?","Where would you take them?","What do foreigners find strange about Brazilian food?"]],
fitness:[["First day at the gym","You're at the gym for the first time and don't know the machines.","Who do you ask for help?","What would you try first?","How do you feel?"],["Race day","You're about to run your first 5K race.","How did you train?","What do you eat before?","How do you keep going when you're tired?"],["Healthy routine","You want to exercise more, but you work long hours.","When could you exercise?","What's the easiest activity to start?","What stops you?"],["Sports with friends","Friends invite you to play a sport you've never tried.","Would you go?","Which sport would you like to try?","Is it better to play for fun or to win?"]],
barber:[["New look","A client wants a new style for a job interview.","What style would you suggest?","What questions would you ask?","How important is appearance at an interview?"],["Busy Saturday","The shop is full and a client without an appointment arrives.","What do you say?","How do you organise a busy day?","How do you keep clients happy?"],["Barbershop talk","A regular client loves talking about football and family.","What do clients usually talk about?","Is conversation important in a barbershop?","Which topics should you avoid?"],["Opening a barbershop","You're opening your own barbershop.","What would make it special?","Where would you open it?","How would you get your first clients?"]],
trainer:[["First assessment","A new client wants to lose weight before a wedding in three months.","What questions would you ask?","Is three months enough?","What plan would you suggest?"],["Motivation problem","Your client hasn't come to the gym for two weeks.","How do you contact them?","What would you say?","How do you keep clients motivated?"],["Online coaching","You're training a client by video call.","What are the challenges?","Which exercises work at home?","Is online training as good?"],["Nutrition questions","Your client asks if they can eat pizza on weekends.","What would you answer?","How important is diet for results?","What's a healthy balance?"]],
football:[["Match day","You're at the stadium for a big final.","Who are you with?","How do you feel before kick-off?","What's the atmosphere like?"],["Half-time talk","Your team is losing 2–0 at half-time.","What does the coach say?","What changes would you make?","How do you motivate the players?"],["Dream team","You can sign any three players for your team.","Who would you choose?","Why those players?","How would your team play?"],["Kids' football","You coach a team of 10-year-olds.","What's most important to teach?","How do you deal with parents?","Should kids play to win or to have fun?"]],
politics:[["City council","Your neighbourhood needs a new park, but there's no budget.","How would you get money for it?","Who would you talk to?","How can citizens participate?"],["Election day","It's election day and your friend doesn't want to vote.","What would you say?","Why is voting important?","How do you choose a candidate?"],["Community project","You want to organise a cleaning day in your street.","How would you invite people?","What would you need?","What problems could happen?"],["Respectful debate","Two friends disagree strongly about a topic at dinner.","How do you keep it respectful?","When should you change the subject?","Can people disagree and stay friends?"]],
holidays:[["Christmas dinner","You're hosting Christmas dinner for the whole family.","What would you cook?","Who would sit next to whom?","What traditions would you keep?"],["Carnival plans","Your friends want a big Carnival party; you want to rest.","How do you decide?","What's the best way to spend Carnival?","What's your best Carnival memory?"],["Birthday surprise","You're organising a surprise party for a friend.","How do you keep it a secret?","What would the party be like?","What's the best gift?"],["A holiday abroad","You're spending Thanksgiving with an American family.","What would you ask about the tradition?","What would you bring?","Which Brazilian tradition would you share?"]],
leadership:[["New manager","You're the new manager of a team that liked the old manager.","How do you earn their trust?","What would you change first?","What would you keep?"],["Difficult feedback","A good employee made a serious mistake.","How do you talk to them?","What do you say first?","How do you help them improve?"],["Team conflict","Two team members are not speaking to each other.","How do you solve the conflict?","Together or separately?","How do you prevent it in the future?"],["Leading volunteers","You lead a group of volunteers who aren't paid.","How do you motivate them?","How do you thank them?","What's different from leading employees?"]],
work:[["Job interview","You're interviewing for your dream job at an international company.","How do you introduce yourself?","What's your biggest strength?","What would you ask the interviewer?"],["Monday meeting","Your boss asks you to present the week's results in English.","How do you prepare?","How do you start?","What if you don't understand a question?"],["Office problem","The printer is broken and you need a document in 10 minutes.","What do you do?","Who do you ask for help?","How do you stay calm?"],["Remote day","You're working from home and your internet stops.","What do you tell your team?","What's your plan B?","What do you like about working from home?"]],
church:[["Welcome team","A visitor arrives at church for the first time and looks lost.","How do you welcome them?","What would you show them?","How do you invite them to come back?"],["Event planning","Your church is planning a youth conference.","What activities would you include?","How would you invite people?","What would you need?"],["Mission trip","Your church group is going on a mission trip abroad.","Where would you go?","How would you prepare?","What would you take?"],["Serving the community","Your church wants to help families in the neighbourhood.","What projects could you start?","How do you find volunteers?","How do you know what people need?"]],
art:[["Museum visit","You're at a famous museum with only one hour.","Which works would you see?","Do you prefer guided tours?","What makes art interesting to you?"],["Street art","An artist wants to paint a mural on your building.","Would you allow it?","What should the mural show?","Is street art important for a city?"],["Your exhibition","You're showing your first art exhibition.","What kind of art would you show?","How would you describe your style?","What would you say at the opening?"],["Art class","You join a painting class for beginners.","What would you like to paint?","Is talent necessary?","How does art make you feel?"]],
fashion:[["Outfit for an event","You need an outfit for a wedding this weekend.","What would you wear?","Where would you buy it?","How much would you spend?"],["Personal stylist","A friend asks you to change their style.","What questions would you ask?","What would you change?","What should never change?"],["Fashion show","You're presenting your clothing collection.","What's the inspiration?","Who is it for?","How would you describe it?"],["Vintage market","You're at a vintage market with R$100.","What would you look for?","Do you like second-hand clothes?","Is vintage fashion good for the planet?"]],
tech:[["Tech support","Your grandmother can't open her video calls.","How do you explain it step by step?","How do you stay patient?","What tech do older people find hardest?"],["New gadget","You're buying a new phone.","What features matter most?","Which brand would you choose?","How often do you change your phone?"],["Digital detox","You spend a weekend without your phone.","What would you do instead?","What would be hardest?","Would you do it again?"],["AI at work","Your company starts using artificial intelligence.","How could it help you?","What are the risks?","What should humans always do?"]],
health:[["At the clinic","You've had headaches for a week and you're at the doctor.","How do you describe the problem?","What would the doctor ask?","What would you ask the doctor?"],["Emergency","Someone feels sick in a restaurant.","What do you do first?","Who do you call?","How do you stay calm?"],["Healthy week","You want to improve your health in seven days.","What would you change?","What would be hardest?","How would you measure progress?"],["Hospital visit","You're visiting a friend in hospital.","What would you bring?","What would you talk about?","How do you cheer someone up?"]],
sales:[["The big sale","You have five minutes to convince a client to buy your product.","How do you start?","What benefits do you mention?","How do you close the deal?"],["Angry customer","A customer is shouting because their order is late.","What do you say first?","How do you solve it?","What do you offer?"],["Black Friday","Your store is preparing for Black Friday.","How do you attract customers?","What discounts would you give?","How do you prepare the team?"],["Payment call","You're calling a client who hasn't paid an invoice.","How do you start the call?","How do you stay polite?","What solution do you offer?"]],
business:[["Shark Tank","You're pitching your idea to investors on TV.","What's your idea?","How much money do you need?","Why should they invest?"],["First employee","Your business is growing and you need your first employee.","What qualities do you look for?","What would you ask?","How much would you pay?"],["Crisis","Sales dropped 50% this month.","What are the possible reasons?","What would you do first?","Who would you ask for advice?"],["Going international","You want to sell your product in the USA.","What would you need to change?","How important is English?","What are the risks?"]],
marketing:[["Launch campaign","You're launching a new product next week.","Which social media would you use?","What would the first post be?","How would you measure success?"],["Influencer deal","A brand wants to work with an influencer you love.","How would you contact them?","What would you offer?","How do you know if it worked?"],["Bad review","Your business gets a terrible review online.","How do you respond?","Should you delete it?","How can a bad review help you?"],["Content plan","You need 30 days of posts for a small café.","What content would you create?","How often would you post?","What would make people share it?"]],
finance:[["First salary","You just got your first salary and want to organise it.","How would you divide it?","What would you save for?","What expenses would you cut?"],["First investment","You have R$10,000 to invest.","Where would you put it?","How much risk would you take?","Who would you ask for advice?"],["Money talk","A couple disagrees about spending money.","How should they talk about it?","Should couples share bank accounts?","What's a fair solution?"],["Saving goal","You want to save for a trip in one year.","How much would you save each month?","What would you give up?","How do you stay motivated?"]],
teaching:[["First class","You're teaching new students for the first time.","How do you start the lesson?","How do you learn their names?","What rules do you set?"],["Difficult student","One student talks all the time and disturbs the class.","What do you do?","Would you talk to the parents?","How do you keep the class interested?"],["Cameras off","Your online students all have their cameras off.","How do you get them to participate?","What activities work online?","What are the advantages of online classes?"],["Parents' meeting","You're meeting the parents of a student who is struggling.","What do you say first?","What plan do you suggest?","How do you keep it positive?"]],
family:[["Sunday lunch","The whole family is coming for Sunday lunch.","Who cooks?","What do you talk about?","What's the best part of family lunches?"],["Screen time rules","Your kids spend too much time on their phones.","What rules would you set?","How would you explain them?","What could replace screens?"],["Family trip","You're planning a trip with grandparents and kids.","Where would you go?","How do you keep everyone happy?","What could go wrong?"],["Family meeting","Your family needs to decide who does which chores.","How do you divide them?","What's fair for kids?","How do you avoid arguments?"]],
marriage:[["Anniversary surprise","Your 10th wedding anniversary is next week.","How would you surprise your partner?","Where would you go?","What gift would you give?"],["Planning the wedding","You and your partner disagree about the size of the wedding.","How do you decide?","What matters most on the day?","How much should a wedding cost?"],["Date night","You have one free evening without the kids.","What would you do?","Why is date night important?","What's the perfect date?"],["Healthy argument","A couple keeps arguing about the same problem.","What advice would you give?","How should they talk?","When should they ask for help?"]],
environment:[["Clean-up day","Your group organises a beach clean-up.","What would you need?","How would you invite people?","What would you do with the rubbish?"],["Green home","You want to make your home more eco-friendly.","What would you change first?","How much would it cost?","What would your family say?"],["Amazon trip","You're hiking in the Amazon with a guide.","What would you ask the guide?","What would you want to see?","How would you protect the forest?"],["Green city","You're the mayor and want a greener city.","What would you do first?","How would you convince people?","What would change in 10 years?"]],
realestate:[["House hunting","You're visiting an apartment to rent.","What do you check first?","What do you ask the agent?","What would make you say no?"],["Moving day","It's moving day and it starts to rain.","What do you do?","Who helps you?","What's the most stressful part of moving?"],["Noisy neighbour","Your neighbour has parties every night.","How do you talk to them?","What if they don't change?","What makes a good neighbour?"],["Dream renovation","You have money to renovate one room.","Which room would you choose?","What would it look like?","Who would you hire?"]]
};
const SCENE_LANG={A:["I think…","I would…","Maybe we can…","In my opinion,…"],B:["If I were in that situation, I'd…","The first thing I'd do is…","It depends on…","I'd suggest that we…"]};

/* ---------- content for goal-based games ---------- */
const RAPID={A:["What's your name?","Where are you from?","What's your favourite colour?","How old are you?","What's your favourite food?","Do you have a pet?","What time do you wake up?","What's your favourite day of the week?","What do you drink in the morning?","Who is your best friend?","What's the weather like today?","What's your favourite sport?","How many people are in your family?","What did you eat for breakfast?","What's your favourite song?","Where do you live?","What's your job?","Do you like coffee?","What's your favourite season?","What colour is your phone?","Can you swim?","Do you like rain?","What's in your bag?","Name three animals.","Name three fruits.","Count from 10 to 1.","Spell your name.","Say three colours.","What's your favourite film?","Where did you go yesterday?"],
B:["What did you do last weekend?","What's the best advice you've ever received?","If you could live anywhere, where would it be?","What's something you can't live without?","Describe your perfect day in one sentence.","What's a skill you want to learn?","What was the last thing that made you laugh?","What's your biggest goal this year?","Name three things that make a good leader.","What would you do with a free day tomorrow?","What's your favourite memory from childhood?","What's the most useful app on your phone?","Which country would you love to visit?","What's a habit you want to change?","Who is someone you admire?","What's the best gift you've ever given?","Describe your job in five words.","What's something you're proud of?","What's the hardest thing about learning English?","What would you never do for money?","What's your favourite way to relax?","What's a film everyone should watch?","What did you learn this week?","Name three things you're grateful for.","What's the first thing you do in the morning?","What's your dream job?","What makes you nervous?","What's a rule you would change?","What's your favourite word in English?","Describe your city in three words."]};
const SHADOW={A:["Hello, my name is Ana and I'm from Brazil.","I usually drink coffee in the morning.","Can I have a glass of water, please?","What time does the class start?","I live in a small apartment near the beach.","My favourite food is pizza.","I'm sorry, can you repeat that, please?","We went to the park on Sunday.","How much is this T-shirt?","I'm learning English because I love to travel.","Nice to meet you. How are you?","I don't understand. Can you speak more slowly?"],
B:["I've been working here for about three years.","If I had more time, I'd travel around the world.","Could you tell me where the nearest station is?","I'm really looking forward to the weekend.","To be honest, I think it's a great idea.","I'd rather stay at home tonight, if you don't mind.","She said she would call me back later.","What I like most about my job is the people.","It's not about the money; it's about the experience.","By the time we arrived, the meeting had already started.","I didn't expect it to be so difficult.","Let me think about it and get back to you."]};
// minimal pairs for Brazilian learners: [word A, word B, sound focus]
const PAIRS=[["ship","sheep","/ɪ/ vs /iː/"],["live","leave","/ɪ/ vs /iː/"],["sit","seat","/ɪ/ vs /iː/"],["full","fool","/ʊ/ vs /uː/"],["cup","cap","/ʌ/ vs /æ/"],["bad","bed","/æ/ vs /e/"],["man","men","/æ/ vs /e/"],["hat","hot","/æ/ vs /ɒ/"],["walk","work","/ɔː/ vs /ɜː/"],["three","tree","/θ/ vs /t/"],["think","sink","/θ/ vs /s/"],["thank","tank","/θ/ vs /t/"],["then","den","/ð/ vs /d/"],["very","berry","/v/ vs /b/"],["light","right","/l/ vs /r/"],["long","wrong","/l/ vs /r/"],["play","pray","/l/ vs /r/"],["hair","air","/h/ vs no /h/"],["heat","eat","/h/ vs no /h/"],["hold","old","/h/ vs no /h/"],["rice","rise","/s/ vs /z/"],["bag","back","/g/ vs /k/"],["coat","coast","final /t/ vs /st/"],["want","won't","/ɒ/ vs /əʊ/"]];
// -ed endings: [verb, past, sound]
const EDS=[["work","worked","t"],["play","played","d"],["want","wanted","ɪd"],["watch","watched","t"],["live","lived","d"],["need","needed","ɪd"],["help","helped","t"],["call","called","d"],["start","started","ɪd"],["stop","stopped","t"],["clean","cleaned","d"],["decide","decided","ɪd"],["laugh","laughed","t"],["travel","travelled","d"],["visit","visited","ɪd"],["cook","cooked","t"],["open","opened","d"],["end","ended","ɪd"]];
const TWISTERS={A:["Red lorry, yellow lorry.","She sells seashells by the seashore.","A big black bug bit a big black bear.","Three free throws.","Fresh French fried fish.","Unique New York, unique New York."],
B:["Peter Piper picked a peck of pickled peppers.","How much wood would a woodchuck chuck if a woodchuck could chuck wood?","I thought a thought, but the thought I thought wasn't the thought I thought I thought.","Six slippery snails slid slowly seaward.","The thirty-three thieves thought that they thrilled the throne throughout Thursday.","Betty bought a bit of butter, but the butter Betty bought was bitter."]};
// [sentence, basic word, better words]
const UPGRADE={A:[["The film was very good.","very good",["great","excellent","amazing"]],["I'm very tired after work.","very tired",["exhausted","worn out"]],["Their house is very big.","very big",["huge","enormous"]],["It's very cold today.","very cold",["freezing","icy"]],["The food was very bad.","very bad",["terrible","awful","disgusting"]],["She is very pretty.","very pretty",["beautiful","gorgeous","stunning"]],["I'm very happy with my results.","very happy",["delighted","thrilled"]],["The test was very hard.","very hard",["difficult","tough","challenging"]],["He is very smart.","very smart",["brilliant","clever","intelligent"]],["Our room is very small.","very small",["tiny","cramped"]],["I'm very hungry!","very hungry",["starving","famished"]],["The joke was very funny.","very funny",["hilarious"]],["The beach was very nice.","very nice",["lovely","wonderful","beautiful"]],["I was very scared.","very scared",["terrified","frightened"]],["The class was very interesting.","very interesting",["fascinating"]],["The weather is very hot.","very hot",["boiling","scorching"]]],
B:[["I think it's a good idea.","good",["brilliant","excellent","promising"]],["I got a new job last month.","got",["landed","started","found"]],["Can you help me with this?","help me",["give me a hand","lend me a hand"]],["It's important to save money.","important",["essential","crucial","vital"]],["We need to fix this problem.","fix",["solve","address","deal with"]],["I don't like horror films.","don't like",["can't stand","am not a big fan of"]],["He looked at me for a long time.","looked at",["stared at","gazed at"]],["Prices went up a lot this year.","went up a lot",["rose sharply","soared","increased significantly"]],["I was very surprised by the news.","very surprised",["astonished","amazed","stunned"]],["A lot of people came to the event.","a lot of people",["a large number of people","a crowd of people","plenty of people"]],["She is very good at her job.","very good at",["excellent at","brilliant at","highly skilled at"]],["I want to say that I'm sorry.","want to say",["would like to say","must admit"]],["The project was a big success.","big",["huge","major","tremendous"]],["We talked about the plan.","talked about",["discussed","went over"]],["It was a bad experience.","bad",["unpleasant","awful","disappointing"]],["I think that's not true.","I think that's not true",["I'm not sure that's accurate","I see it differently"]]]};
// [base sentence, prompts to stretch it]
const STRETCH={A:[["I eat.",["What do you eat?","Where?","When?","With who?"]],["She runs.",["Where?","When?","Why?","How?"]],["We study.",["What do you study?","Where?","When?","Why?"]],["They play.",["What do they play?","Where?","With who?","When?"]],["He works.",["Where?","What does he do?","When?","How does he feel about it?"]],["I sleep.",["When?","Where?","How long?","Why?"]],["My friend cooks.",["What?","For who?","When?","How?"]],["I travel.",["Where to?","With who?","How?","Why?"]]],
B:[["She travelled.",["Where to?","With who?","Why?","Add 'but…'","Add 'because of that…'"]],["We decided.",["What did you decide?","When?","Why?","Add 'although…'","Add 'so…'"]],["He apologised.",["To who?","What for?","How?","Add 'even though…'","What happened next?"]],["They built it.",["What did they build?","Where?","How long did it take?","Why?","Add 'which…'"]],["I learned.",["What did you learn?","From who?","How?","Add 'which helped me…'","Add 'if…'"]],["She changed.",["What changed?","When?","Why?","Add 'as a result…'","Add 'not only… but also…'"]],["The team won.",["What did they win?","How?","Against who?","Add 'despite…'","Add 'so…'"]],["I moved.",["Where to?","When?","Why?","Add 'although…'","What do you miss?"]]]};
const WHATIF={A:["What if you could fly?","What if animals could talk?","What if you were the teacher for one day?","What if you had one million reais?","What if there was no internet for a week?","What if you lived on the Moon?","What if you could be any animal?","What if it was summer all year?","What if you met your favourite singer?","What if you could speak every language?","What if school started at 11 a.m.?","What if you found a magic lamp?"],
B:["What if humans lived to 200?","What if money didn't exist?","What if you could talk to your 10-year-old self?","What if you woke up as the president?","What if every job paid the same?","What if you could only tell the truth for a day?","What if you found a door to the past?","What if robots did all the work?","What if your phone could read your thoughts?","What if there were no countries?","What if you had to live without music?","What if you could design a new holiday?"]};
const INVENT=["Invent a product that solves a problem you have every day. Give it a name and sell it in 30 seconds.","Create a new sport. Explain the rules.","Invent a new holiday. When is it and how do people celebrate?","Design the perfect school. What's different?","Invent an app nobody has created yet.","Create a superhero for your city. What's their power?","Design a restaurant with a crazy theme.","Invent a new job that will exist in 2050."];
const CREATIVE_LANG={A:["If I could…, I would…","I think I'd…","Maybe…","Imagine…"],B:["If that happened, I'd probably…","The first thing I'd do is…","Imagine a world where…","On the other hand,…"]};

/* ---------- area cover photos ---------- */
const COVER=/*COVERS*/{"faith":{"credit":"NYC Wanderer (Kevin Eng)","lic":"CC BY-SA 2.0","file":"https://commons.wikimedia.org/wiki/File:Gutenberg_Bible%2C_Lenox_Copy%2C_New_York_Public_Library%2C_2009._Pic_01.jpg"},"food":{"credit":"Rosino","lic":"CC BY-SA 2.0","file":"https://commons.wikimedia.org/wiki/File:Agdz-rosino-05.jpg"},"trainer":{"credit":"www.localfitness.com.au","lic":"Attribution","file":"https://commons.wikimedia.org/wiki/File:Two_people_in_a_gym_using_BOSU_balls.jpg"},"football":{"credit":"Rick Dikeman","lic":"GFDL","file":"https://commons.wikimedia.org/wiki/File:Football_in_Bloomington%2C_Indiana%2C_1995.jpg"},"holidays":{"credit":"Rob Chandler","lic":"CC BY-SA 2.0","file":"https://commons.wikimedia.org/wiki/File:New_Year%27s_Eve_on_Sydney_Harbour.jpg"},"church":{"credit":"Runner1928","lic":"CC BY-SA 4.0","file":"https://commons.wikimedia.org/wiki/File:Worship_at_St._Paul_Lutheran_Church.jpg"},"fashion":{"credit":"CHRISTOPHER MACSURAK","lic":"CC BY 2.0","file":"https://commons.wikimedia.org/wiki/File:Diane_von_F%C3%BCrstenberg_Spring-Summer_2014_06.jpg"},"health":{"credit":".mw-parser-output…","lic":"Public domain","file":"https://commons.wikimedia.org/wiki/File:The_Doctor_Luke_Fildes_crop.jpg"},"marketing":{"credit":"Giorgio Montersino from Milan, Italy","lic":"CC BY-SA 2.0","file":"https://commons.wikimedia.org/wiki/File:Chiara_Ferragni_-_Giorgio_Armani_Show_-_Milan_Fashion_Week_-_23_Sept._2013.jpg"},"teaching":{"credit":"Liz","lic":"CC BY 2.0","file":"https://commons.wikimedia.org/wiki/File:Elementary_classroom_in_Alaska.jpg"},"marriage":{"credit":"Will","lic":"CC BY-SA 2.0","file":"https://commons.wikimedia.org/wiki/File:Hindu_wedding_rituals_b_%28cropped%29.jpg"},"environment":{"credit":"lubasi","lic":"CC BY-SA 2.0","file":"https://commons.wikimedia.org/wiki/File:Aerial_view_of_the_Amazon_Rainforest.jpg"}}/*ENDC*/;
const coverOf=t=>COVER[t]?`nova/prof-jogos/img/th_${t}.jpg`:null;
const coverCredit=t=>{const c=COVER[t];return c?`<a class="credit" href="${esc(c.file)}" target="_blank" rel="noopener">Photo: ${esc(c.credit)} · ${esc(c.lic)}</a>`:""};

/* ---------- native voice (browser speech) ---------- */
const ttsOK=()=>"speechSynthesis" in window;
function speak(text,rate=1){if(!ttsOK()){toast("Audio isn't available in this browser");return}
  try{const u=new SpeechSynthesisUtterance(text),lang=S.accent==="uk"?"en-GB":"en-US",vs=speechSynthesis.getVoices();
    u.voice=vs.find(v=>v.lang===lang)||vs.find(v=>v.lang&&v.lang.startsWith("en"))||null;u.lang=lang;u.rate=rate;speechSynthesis.cancel();if(!S.mute)speechSynthesis.speak(u);else toast("Sound is off")}catch(e){toast("Audio isn't available in this browser")}}
function karaokeWords(rate){const ws=[...document.querySelectorAll(".shw")];ws.forEach(w=>w.classList.remove("on"));
  const step=420/rate;ws.forEach((w,i)=>setTimeout(()=>w.classList.add("on"),i*step+150))}
const accentPills=()=>`<section class="panel field"><h2>Voice</h2>${pills("accent",[{v:"us",t:"American"},{v:"uk",t:"British"}],S.accent||"us")}<span class="hint">${ttsOK()?"Uses your device's English voice. Turn the volume up for the class.":"This browser has no speech voice. Read the words aloud yourself."}</span></section>`;
const studentOf=()=>S.soloOn?0:null;

/* ---------- learning goals ---------- */
const GOALS=[
 {id:"speed",n:"Speaking speed",pt:"Velocidade da fala",e:"⏱️",c:"#FF9F0A",d:"Think and answer faster, with less hesitation and less translating in your head.",games:["hot","rapid","shadow","jam","potato","backboard","karaoke"]},
 {id:"pron",n:"Pronunciation",pt:"Pronúncia",e:"🎤",c:"#BF5AF2",d:"Hear the difference between similar sounds and say them clearly, with a native model.",games:["pron","shadow","hangman"]},
 {id:"vocab",n:"Vocabulary",pt:"Vocabulário",e:"📚",c:"#30D158",d:"Learn new words and replace basic ones with richer, more natural vocabulary.",games:["upgrade","cards","backboard","stop","potato","mystery","hangman"]},
 {id:"sentences",n:"Sentence building",pt:"Formação de frases",e:"🧩",c:"#0A84FF",d:"Build correct sentences, then make them longer, richer and better connected.",games:["stretch","order","fixit","grammar","pics","quiz"]},
 {id:"creative",n:"Creativity",pt:"Criatividade",e:"💡",c:"#FF375F",d:"Imagine, invent and tell stories in English, without fear of mistakes.",games:["whatif","hot","story","karaoke","scenes","debate","wheel"]}];
function goalPage(id){const g=GOALS.find(x=>x.id===id);return `<div class="grade">${g.games.map(x=>GM[x]).filter(Boolean).map(tileHTML).join("")}</div>`}

const GOAL_GAMES=[
{id:"scenes",name:"Real-life Scenes",icon:"scenes",color:"#0A84FF",skills:["Speaking"],format:"Any size",
 desc:"Real situations from every area: a flight delay, a job interview, a worship rehearsal. Imagine you are there and talk it through.",
 how:["Choose an area, or mix them all.","Read the situation. The student imagines they are really there.","Reveal the three questions one by one and talk about each.","Give coins for detailed, natural answers."],
 init(){S.gs.turn=-1;S.gs.area=TH[S.theme]&&SCENES[S.theme]?S.theme:"mix"},
 options(){const s=S.gs;return `<section class="panel field"><h2>Area</h2><div class="pills"><button type="button" class="pill" data-g="area" data-t="mix" aria-pressed="${s.area==="mix"}">Mixed</button>${THEMES.filter(t=>SCENES[t.id]).map(t=>`<button type="button" class="pill" data-g="area" data-t="${t.id}" aria-pressed="${s.area===t.id}">${esc(t.n)}</button>`).join("")}</div><span class="hint">${Object.values(SCENES).reduce((a,b)=>a+b.length,0)} scenes in ${Object.keys(SCENES).length} areas.</span></section>`},
 act(a,d){const s=S.gs;
   if(a==="area"){s.area=d.t;save();render();return}
   if(a==="start"||a==="next"){s.phase="play";const pool=s.area==="mix"?Object.keys(SCENES).flatMap(t=>SCENES[t].map((_,i)=>t+"."+i)):SCENES[s.area].map((_,i)=>s.area+"."+i);
     const k=draw("sc_"+s.area,{A:pool,B:pool}).split(".");s.sc=[k[0],+k[1]];s.k=1;s.turn=nextP(s.turn);s.won=[]}
   if(a==="q"&&s.k<3)s.k++;
   if(a==="good"){const i=+d.i;if(!s.won.includes(i)){s.won.push(i);award([[i,1]])}}
   save();render()},
 stage(){const s=S.gs,[tid,ix]=s.sc,sc=SCENES[tid][ix],th=TH[tid],cv=coverOf(tid);
   return `<section class="scenehero" style="--gc:${th.c}${cv?`;background-image:linear-gradient(180deg,rgba(5,7,13,.1),rgba(5,7,13,.85)),url(${cv})`:""}">${cv?"":glyph(th.e,"md",th.c)}
     <div class="sceneinfo"><span class="eyebrow">${esc(th.n)}</span><h2 class="disp scenet">${esc(sc[0])}</h2></div>${cv?coverCredit(tid):""}</section>
   ${spot(s.turn,"Your turn","Imagine you're really there")}
   <article class="qcard" style="--tc:${th.c}"><div class="qbody"><span class="eyebrow">The situation</span><p class="question">${esc(sc[1])}</p>
     <div class="cluelist">${sc.slice(2,2+s.k).map((q,i)=>`<div class="clue"><b>${i+1}</b> ${esc(q)}</div>`).join("")}</div>
     ${s.k<3?`<div><button class="btn gold" data-g="q">Next question</button></div>`:""}
     <div class="lang" style="--tc:${th.c}">${daFaixa(SCENE_LANG).map(l=>`<span>${esc(l)}</span>`).join("")}</div></div></article>
   <section class="panel">${picker("good","Detailed, natural answer (+1)",{done:s.won})}</section>
   <div class="actions"><span class="spacer"></span><button class="btn play" data-g="next">Next scene ›</button></div>`},
 active(){return [S.gs.turn]}},
{id:"rapid",name:"Rapid Fire",icon:"rapid",color:"#FF9F0A",skills:["Fluency"],format:"Any size",
 desc:"Ten quick questions. Answer before the bar runs out, with no time to translate in your head.",
 how:["One student takes the hot seat.","A question appears with a short timer. Answer straight away, in a full sentence.","Tap Answered if they made it in time, Too slow if they froze.","Ten questions per round. Every answer in time is a coin."],
 init(){S.gs.who=-1;S.gs.sec=band()==="A"?8:6},
 options(){const s=S.gs;return `<section class="panel field"><h2>Seconds per question</h2><div class="pills">${[4,6,8,10].map(v=>`<button type="button" class="pill" data-g="sec" data-v="${v}" aria-pressed="${s.sec===v}">${v} s</button>`).join("")}</div><span class="hint">Start slower with beginners, then speed up as they gain confidence.</span></section>`},
 act(a,d){const s=S.gs,P=S.players;
   const go=()=>{resetTimer(s.sec,()=>{if(s.res[s.i]===undefined){s.res[s.i]=0;tone(200,.2,.12,"square");fx.shake();setTimeout(()=>{nxt();save();render()},250)}});toggleTimer()};
   const nxt=()=>{if(s.i<s.qs.length-1){s.i++;go()}else{stopTimer();s.done=true;const ok=s.res.filter(Boolean).length;if(ok)award([[s.who,ok]]);fx.win(`${ok} / ${s.qs.length}`,P[s.who].name+(ok>=8?" is on fire!":""))}};
   if(a==="sec"){s.sec=+d.v}
   if(a==="start"||a==="next"){s.phase="play";s.who=nextP(s.who);s.qs=shuffle(daFaixa(RAPID)).slice(0,10);s.i=0;s.res=[];s.done=false;save();render();go();return}
   if(a==="yes"&&!s.done&&s.res[s.i]===undefined){s.res[s.i]=1;stopTimer();tone(880,.12,.12);nxt()}
   if(a==="no"&&!s.done&&s.res[s.i]===undefined){s.res[s.i]=0;stopTimer();fx.shake();nxt()}
   save();render()},
 stage(){const s=S.gs,P=S.players;
   return `${spot(s.who,"Hot seat","Answer fast, in a full sentence")}
   <div class="dots">${s.qs.map((_,i)=>`<i class="${s.res[i]===1?"ok":s.res[i]===0?"no":i===s.i&&!s.done?"cur":""}"></i>`).join("")}</div>
   ${s.done?`<div class="banner"><span class="disp">${s.res.filter(Boolean).length} / ${s.qs.length}</span><span>${esc(P[s.who].name)} answered ${s.res.filter(Boolean).length} questions in time.</span></div>
     <div class="actions"><span class="spacer"></span><button class="btn play" data-g="next">Next student ›</button></div>`
   :`<article class="qcard bigword" style="--tc:#FF9F0A"><div class="qbody"><span class="eyebrow">Question ${s.i+1} of ${s.qs.length}</span><p class="question rapidq">${esc(s.qs[s.i])}</p></div></article>
     <div class="controls">${ringHTML()}<section class="panel scoring"><div class="bigbtns"><button class="btn good" data-g="yes">Answered</button><button class="btn bad" data-g="no">Too slow</button></div><span class="hint">Space bar = Answered.</span></section></div>`}`},
 active(){return [S.gs.who]}, space(){GM.rapid.act("yes")}},
{id:"shadow",name:"Shadowing",icon:"shadow",color:"#64D2FF",skills:["Fluency","Pronunciation"],format:"Any size",
 desc:"Listen to a sentence and repeat it at the same time, like a shadow. Then speed it up. Builds rhythm, speed and natural pronunciation.",
 how:["Tap Slow, Normal or Fast to hear the sentence. The words light up as they are spoken.","The student repeats at the same time as the voice, copying rhythm and stress.","Move to Fast when Normal sounds smooth.","Give a coin for a smooth, clear repeat."],
 init(){S.gs.who=-1},
 options(){return accentPills()+(TH[S.theme]?`<section class="panel field"><h2>Sentences</h2><p class="hint">Area on: ${esc(TH[S.theme].n)}. Sentences come from this area's vocabulary.</p></section>`:"")},
 act(a,d){const s=S.gs;
   if(a==="start"||a==="next"){s.phase="play";s.who=nextP(s.who);const th=TH[S.theme];s.sent=th?draw("shT_"+th.id,{A:th.v.map(x=>x[3]),B:th.v.map(x=>x[3])}):draw("sh",SHADOW);s.won=false}
   if(a==="play"){const r=+d.r;speak(s.sent,r);karaokeWords(r);return}
   if(a==="good"&&!s.won){s.won=true;award([[s.who,1]]);fx.win("Smooth!",S.players[s.who].name)}
   save();render()},
 stage(){const s=S.gs;
   return `${spot(s.who,"Your turn","Listen, then speak with the voice")}
   <article class="qcard bigword" style="--tc:#64D2FF"><div class="qbody"><span class="eyebrow">Shadow this sentence</span>
     <p class="question shadowq">${s.sent.split(" ").map(w=>`<span class="shw">${esc(w)}</span>`).join(" ")}</p>
     <div class="bigbtns center">${[["Slow",.7],["Normal",1],["Fast",1.25]].map(([l,r])=>`<button class="btn ${r===1?"gold":""}" data-g="play" data-r="${r}">${svgIcon("volume",2)} ${l}</button>`).join("")}</div></div></article>
   <div class="actions"><button class="btn good" data-g="good" ${s.won?"disabled":""}>Smooth repeat (+1)</button><span class="spacer"></span><button class="btn play" data-g="next">Next sentence ›</button></div>`},
 active(){return [S.gs.who]}},
{id:"pron",name:"Pronunciation Lab",icon:"pron",color:"#BF5AF2",skills:["Pronunciation"],format:"Any size",
 desc:"Hear the difference between similar sounds, master -ed endings and beat tongue twisters, with a native voice as the model.",
 how:["Choose a mode: minimal pairs, -ed endings or tongue twisters.","Minimal pairs: the voice says one word. Which one was it? Then the student says both.","-ed endings: decide if it sounds like /t/, /d/ or /ɪd/.","Tongue twisters: listen slowly, then say it three times fast."],
 init(){S.gs.who=-1;S.gs.mode=S.pmode||"pairs"},
 options(){const s=S.gs;return `<section class="panel field"><h2>Mode</h2>${[["pairs","Minimal pairs","ship · sheep"],["ed","-ED endings","worked · played · wanted"],["tw","Tongue twisters","She sells seashells…"]].map(([v,t,sub])=>`<button type="button" class="pill" data-g="mode" data-v="${v}" aria-pressed="${s.mode===v}">${t}<small>${sub}</small></button>`).join(" ")}</section>`+accentPills()},
 act(a,d){const s=S.gs;
   if(a==="mode"){s.mode=d.v;S.pmode=d.v}
   if(a==="start"||a==="next"){s.phase="play";s.who=nextP(s.who);s.st=null;s.won=false;
     if(s.mode==="pairs"){s.p=draw("pp",{A:PAIRS,B:PAIRS});s.ans=Math.random()<.5?0:1;setTimeout(()=>speak(s.p[s.ans],.85),400)}
     if(s.mode==="ed"){s.e=draw("ed",{A:EDS,B:EDS});setTimeout(()=>speak(s.e[1],.85),400)}
     if(s.mode==="tw"){s.tw=draw("tw",TWISTERS)}}
   if(a==="hear"){if(s.mode==="pairs")speak(s.p[s.ans],.85);if(s.mode==="ed")speak(s.e[1],.85);if(s.mode==="tw"){speak(s.tw,+d.r);karaokeWords(+d.r)};if(s.mode==="pairs"&&d.w!==undefined)speak(s.p[+d.w],.85);return}
   if(a==="say"){speak(s.p[+d.w],.85);return}
   if(a==="pick"&&s.st===null){
     if(s.mode==="pairs"){const ok=+d.k===s.ans;s.st=ok?"ok":"no";fxR(ok,"Correct!","Not quite",`It was “${s.p[s.ans]}”`);if(ok)award([[s.who,1]])}
     if(s.mode==="ed"){const ok=d.k===s.e[2];s.st=ok?"ok":"no";fxR(ok,"Correct!","Not quite",`“${s.e[1]}” ends in /${s.e[2]}/`);if(ok)award([[s.who,1]])}}
   if(a==="good"&&!s.won){s.won=true;award([[s.who,1]]);fx.win("Nailed it!",S.players[s.who].name)}
   save();render()},
 stage(){const s=S.gs;let body="";
   if(s.mode==="pairs") body=`<article class="qcard" style="--tc:#BF5AF2"><div class="qbody center"><span class="eyebrow">Which word did you hear? · ${esc(s.p[2])}</span>
       <button class="btn gold bigplay" data-g="hear">${svgIcon("volume",2)} Listen again</button>
       <div class="pairs">${[0,1].map(k=>`<button class="pairbtn${s.st&&k===s.ans?" ok":s.st&&k!==s.ans?" dim":""}" data-g="pick" data-k="${k}"><b class="disp">${esc(s.p[k])}</b></button>`).join("")}</div>
       ${s.st?`<p class="hint">Now say both words. Hear them: <button class="btn" data-g="say" data-w="0">${esc(s.p[0])}</button> <button class="btn" data-g="say" data-w="1">${esc(s.p[1])}</button></p>`:""}</div></article>`;
   if(s.mode==="ed") body=`<article class="qcard" style="--tc:#BF5AF2"><div class="qbody center"><span class="eyebrow">How does the ending sound?</span><p class="word">${esc(s.e[1])}</p>
       <button class="btn gold bigplay" data-g="hear">${svgIcon("volume",2)} Listen</button>
       <div class="pairs three">${[["t","/t/","worked"],["d","/d/","played"],["ɪd","/ɪd/","wanted"]].map(([k,l,ex])=>`<button class="pairbtn${s.st&&k===s.e[2]?" ok":s.st&&k!==s.e[2]?" dim":""}" data-g="pick" data-k="${k}"><b class="disp">${l}</b><small>like “${ex}”</small></button>`).join("")}</div></div></article>`;
   if(s.mode==="tw") body=`<article class="qcard" style="--tc:#BF5AF2"><div class="qbody"><span class="eyebrow">Tongue twister</span><p class="question shadowq">${s.tw.split(" ").map(w=>`<span class="shw">${esc(w)}</span>`).join(" ")}</p>
       <div class="bigbtns center"><button class="btn" data-g="hear" data-r=".7">${svgIcon("volume",2)} Slow</button><button class="btn gold" data-g="hear" data-r="1">${svgIcon("volume",2)} Normal</button><button class="btn" data-g="hear" data-r="1.3">${svgIcon("volume",2)} Fast</button></div></div></article>
     <div class="controls">${ringHTML()}<section class="panel scoring"><button class="btn good" data-g="good" ${s.won?"disabled":""}>Said it 3 times fast (+1)</button><span class="hint">Use the timer: how fast can they say it three times?</span></section></div>`;
   return `${spot(s.who,"Your turn")}${body}<div class="actions"><span class="spacer"></span><button class="btn play" data-g="next">Next ›</button></div>`},
 active(){return [S.gs.who]}},
{id:"upgrade",name:"Word Upgrade",icon:"upgrade",color:"#30D158",skills:["Vocabulary"],format:"Any size",
 desc:"Turn basic words into better ones: “very good” becomes “excellent”. Sound more natural and more advanced.",
 how:["Read the sentence. The basic word is highlighted.","Students say the sentence again with a better word.","Reveal the upgrades and repeat the best one.","Give a coin to everyone who found a good upgrade."],
 act(a,d){const s=S.gs;
   if(a==="start"||a==="next"){s.phase="play";s.it=draw("up",UPGRADE);s.rev=false;s.won=[];s.n=(s.n||0)+1}
   if(a==="reveal"&&!s.rev){s.rev=true;tone(660,.1,.1);tone(990,.15,.1,"sine",.08)}
   if(a==="good"){const i=+d.i;if(!s.won.includes(i)){s.won.push(i);award([[i,1]])}}
   save();render()},
 stage(){const s=S.gs,[sent,basic,better]=s.it,parts=sent.split(basic);
   return `<div class="hud"><span class="tag">Sentence ${s.n}</span></div>
   <article class="qcard" style="--tc:#30D158"><div class="qbody"><span class="eyebrow">Say it better</span>
     <p class="question">${esc(parts[0])}<span class="basicw">${esc(basic)}</span>${esc(parts.slice(1).join(basic))}</p>
     ${s.rev?`<div class="upchips">${better.map((w,i)=>`<span style="--i:${i}">${esc(w)}</span>`).join("")}</div><p class="tip">Try it: “${esc(parts[0]+better[0]+parts.slice(1).join(basic))}”</p>`
       :`<div><button class="btn gold" data-g="reveal">Reveal upgrades</button></div>`}</div></article>
   <section class="panel">${picker("good","Who found a good upgrade? (+1 each)",{done:s.won})}</section>
   <div class="actions"><span class="spacer"></span><button class="btn play" data-g="next">Next sentence ›</button></div>`}},
{id:"stretch",name:"Sentence Stretch",icon:"stretch",color:"#0A84FF",skills:["Grammar"],format:"Any size",
 desc:"Start with a tiny sentence and make it longer and better, one question at a time: what, where, when, why, how.",
 how:["Read the tiny sentence.","A prompt appears: Where? When? Why? The student says the whole sentence again, adding that information.","Tap Added for each successful stretch: 1 coin each.","At the end, the student says the full sentence in one go."],
 init(){S.gs.who=-1},
 act(a,d){const s=S.gs;
   if(a==="start"||a==="next"){s.phase="play";s.it=draw("st",STRETCH);s.k=0;s.who=nextP(s.who);s.done=false;s.got=0}
   if((a==="ok"||a==="skip")&&!s.done){if(a==="ok"){s.got++;award([[s.who,1]]);tone(520+s.k*120,.12,.12)}s.k++;
     if(s.k>=s.it[1].length){s.done=true;fx.win("What a sentence!",`${s.got} additions`)}}
   save();render()},
 stage(){const s=S.gs,[base,steps]=s.it;
   return `${spot(s.who,"Your sentence")}
   <article class="qcard bigword" style="--tc:#0A84FF"><div class="qbody"><span class="eyebrow">Start with</span><p class="word">${esc(base)}</p>
     <div class="stretchbar"><i style="width:${Math.round(s.k/steps.length*100)}%"></i></div>
     ${s.done?`<p class="question" style="font-size:clamp(20px,2.4vw,28px)">Now say the whole sentence in one go!</p>`:`<span class="eyebrow">Add this</span><p class="question stretchq">${esc(steps[s.k])}</p>`}
     <div class="stepper2">${steps.map((x,i)=>`<span class="${i<s.k?"done":i===s.k&&!s.done?"on":""}">${i<s.k?"":""}${esc(x)}</span>`).join("")}</div></div></article>
   <div class="actions">${s.done?"":`<button class="btn" data-g="skip">Skip</button><button class="btn good" data-g="ok">Added (+1)</button>`}<span class="spacer"></span><button class="btn play" data-g="next">New sentence ›</button></div>`},
 active(){return [S.gs.who]}, space(){GM.stretch.act("ok")}},
{id:"whatif",name:"What If?",icon:"whatif",color:"#FF375F",skills:["Speaking","Creativity"],format:"Any size",
 desc:"Imaginary situations and inventions. Use your imagination, and the conditional, to answer.",
 how:["Choose What if… questions or Invent it challenges.","The student has one minute to answer with as much imagination as possible.","The class asks one follow-up question.","Give coins for creative, detailed answers."],
 init(){S.gs.who=-1;S.gs.mode="wi"},
 options(){const s=S.gs;return `<section class="panel field"><h2>Type</h2>${[["wi","What if…?","What if you could fly?"],["inv","Invent it","Create a new sport"]].map(([v,t,sub])=>`<button type="button" class="pill" data-g="mode" data-v="${v}" aria-pressed="${s.mode===v}">${t}<small>${sub}</small></button>`).join(" ")}</section>`},
 act(a,d){const s=S.gs;
   if(a==="mode")s.mode=d.v;
   if(a==="start"||a==="next"){s.phase="play";s.who=nextP(s.who);s.p=s.mode==="inv"?draw("inv",{A:INVENT,B:INVENT}):draw("wi",WHATIF);s.won=[];resetTimer(60)}
   if(a==="good"){const i=+d.i;if(!s.won.includes(i)){s.won.push(i);award([[i,1]]);if(s.won.length===1)fx.win("So creative!",S.players[i].name,900)}}
   save();render()},
 stage(){const s=S.gs;
   return `${spot(s.who,"Imagine it")}
   <article class="qcard bigword ideacard" style="--tc:#FF375F"><div class="qbody">${glyph("💡","md","#FF375F")}<p class="question">${esc(s.p)}</p>
     <div class="lang" style="--tc:#FF375F">${daFaixa(CREATIVE_LANG).map(l=>`<span>${esc(l)}</span>`).join("")}</div></div></article>
   <div class="controls">${ringHTML()}<section class="panel">${picker("good","Creative, detailed answer (+1)",{done:s.won})}</section></div>
   <div class="actions"><span class="spacer"></span><button class="btn play" data-g="next">Next ${s.mode==="inv"?"challenge":"question"} ›</button></div>`},
 active(){return [S.gs.who]}, space(){toggleTimer()}}
];

const GAME_LIST=[
{id:"wheel",name:"Spin the Wheel",icon:"wheel",color:"#5b8cff",skills:["Speaking"],format:"Pairs",
 desc:"Spin to reveal a conversation task. One student asks, another answers.",
 how:["The app picks who asks and who answers, keeping turns fair.","Spin the wheel to reveal the task: opinion, story, debate, dilemma, role-play or explain.","Talk until the timer ends. Give coins for good answers and follow-ups."],
 open(){S.mode="cards"}, options:ofOptions, act:ofAct, stage:ofStage, after:ofAfter, active:ofActive, space:ofSpace},
{id:"track",name:"The Track",icon:"track",color:"#FF5FA2",skills:["Speaking"],format:"Board game",
 desc:"Roll the die and race along the winding track. Each stop sets the task.",
 how:["Students take turns rolling the die. The pawn hops along the track.","The stop sets the task. Hot Seat stops mean everyone asks a question.","The first to reach the finish wins 3 coins."],
 open(){S.mode="board"}, options:ofOptions, act:ofAct, stage:ofStage, after:ofAfter, active:ofActive, space:ofSpace},
{id:"backboard",name:"Back to the Board",icon:"eyeoff",color:"#4F9DFF",skills:["Vocabulary","Speaking"],format:"Whole class",
 desc:"One student sits with their back to the screen. The class describes the word without the forbidden ones.",
 how:["The guesser sits with their back to the screen.","Everyone else describes the word on the card without saying the forbidden words.","Tap Got it for each correct guess: 1 coin per word.","When time ends, the next student becomes the guesser."],
 init(){S.gs.guesser=-1},
 act(a){const s=S.gs;
   if(a==="start"||a==="nextround"){s.phase="play";s.guesser=nextP(s.guesser);s.got=0;s.over=false;s.card=drawT("bb",BB,"tb");resetTimer(band()==="A"?90:60,()=>{s.over=true;save();render()})}
   if(a==="got"&&!s.over){s.got++;award([[s.guesser,1]]);fx.win("Got it!",null,700);s.card=drawT("bb",BB,"tb")}
   if(a==="taboo"&&!s.over)fx.lose("Forbidden word!",null,800);
   if((a==="taboo"||a==="pass")&&!s.over) s.card=drawT("bb",BB,"tb");
   save();render()},
 stage(){const s=S.gs,[w,...ban]=s.card;
   return `${spot(s.guesser,"Guesser","Sit with your back to the screen")}
   <article class="qcard bigword" style="--tc:var(--t-opinion)"><div class="qbody"><span class="eyebrow">Describe this word</span><p class="word">${esc(w)}</p>
     <div class="ban"><span class="eyebrow">Don't say</span><div class="banlist">${ban.map(x=>`<span>${esc(x)}</span>`).join("")}</div></div></div></article>
   ${s.over?`<div class="banner"><span class="disp">Time!</span><span>${esc(S.players[s.guesser].name)} guessed ${s.got} word${s.got===1?"":"s"}.</span></div>`:""}
   <div class="controls">${ringHTML()}<section class="panel scoring"><span class="eyebrow">Words this round: ${s.got}</span>
     <div class="bigbtns"><button class="btn good" data-g="got" ${s.over?"disabled":""}>Got it</button><button class="btn bad" data-g="taboo" ${s.over?"disabled":""}>Said a forbidden word</button><button class="btn" data-g="pass" ${s.over?"disabled":""}>Skip word</button></div></section></div>
   <div class="actions"><span class="spacer"></span><button class="btn play" data-g="nextround">Next guesser ›</button></div>`},
 active(){return [S.gs.guesser]}, space(){toggleTimer()}},
{id:"jam",name:"Just a Minute",icon:"stopwatch",color:"#FFC93C",skills:["Fluency"],format:"Individual",
 desc:"Talk about the topic until time runs out. No hesitation, no repetition. Others can steal the topic.",
 how:["The speaker talks about the topic without stopping.","Anyone can challenge for hesitation (umm…), repetition or going off topic.","A fair challenge wins 1 coin and the challenger takes over the topic.","Whoever is speaking when time ends wins 2 coins."],
 init(){S.gs.speaker=-1},
 act(a,d){const s=S.gs;
   if(a==="start"||a==="nexttopic"){s.phase="play";s.speaker=nextP(s.speaker);s.topic=drawT("jam",JAM,"jam");s.over=false;s.ch=null;
     resetTimer(band()==="A"?40:60,()=>{s.over=true;award([[s.speaker,2]]);save();render()})}
   if(a==="ch"&&!s.over){s.ch=d.r;stopTimer()}
   if(a==="chpick"){award([[+d.i,1]]);s.speaker=+d.i;s.ch=null;save();render();toggleTimer();return}
   if(a==="chno"){award([[s.speaker,1]]);s.ch=null;save();render();toggleTimer();return}
   save();render()},
 stage(){const s=S.gs,P=S.players;
   return `${spot(s.speaker,"Speaking now")}
   <article class="qcard bigword" style="--tc:var(--t-dilemma)"><div class="qbody"><span class="eyebrow">Topic</span><p class="word">${esc(s.topic)}</p>
     <div class="rules3"><span>No hesitation</span><span>No repetition</span><span>Stay on topic</span></div></div></article>
   ${s.over?`<div class="banner"><span class="disp">Time!</span><span>${esc(P[s.speaker].name)} finished the minute: +2 coins.</span></div>`:""}
   <div class="controls">${ringHTML()}<section class="panel scoring">
     ${s.ch?picker("chpick",`${esc(s.ch)}! Who challenged? (+1, takes over)`,{exclude:[s.speaker]})+`<div><button class="btn" data-g="chno">Challenge rejected (+1 ${esc(P[s.speaker].name)})</button></div>`
     :`<span class="eyebrow">Challenge</span><div class="bigbtns">${["Hesitation","Repetition","Off topic"].map(r=>`<button class="btn bad" data-g="ch" data-r="${r}" ${s.over?"disabled":""}>${r}</button>`).join("")}</div>`}</section></div>
   <div class="actions"><span class="spacer"></span><button class="btn play" data-g="nexttopic">Next speaker ›</button></div>`},
 active(){return [S.gs.speaker]}, space(){if(!S.gs.ch&&!S.gs.over)toggleTimer()}},
{id:"potato",name:"Hot Potato",icon:"bomb",color:"#FF7A2F",skills:["Vocabulary","Fluency"],format:"Whole class",
 desc:"Say a word from the category and pass the bomb. Nobody knows when it explodes.",
 how:["The student holding the bomb says one word from the category.","Tap Pass (or press the space bar) to give the bomb to the next student.","No repeats and no long pauses. The class decides if a word counts.","When it explodes, everyone except the holder wins 1 coin."],
 init(){S.gs.holder=0;S.gs.state="ready";S.gs.loser=-1},
 act(a){const s=S.gs;
   if(a==="start"||a==="newcat"){s.phase="play";s.cat=drawT("hp",HP,"cat");s.state="ready";if(s.loser>=0)s.holder=s.loser;s.loser=-1}
   if(a==="light"&&s.state==="ready"){s.state="lit";lightFuse()}
   if(a==="pass"&&s.state==="lit"){s.holder=(s.holder+1)%S.players.length;tone(520,.06,.15,"triangle")}
   save();render()},
 stage(){const s=S.gs,P=S.players;
   return `<section class="panel potato ${s.state}">
     <div><span class="eyebrow">Say a word from this category</span><p class="word">${esc(s.cat)}</p></div>
     <div class="bombwrap"><svg class="bomb" viewBox="0 0 200 200" aria-hidden="true"><path class="burst" d="M100 8l18 60 62-18-45 50 55 40-65-5-15 60-20-60-70 25 45-55-55-45 70 12z"/>
       <g class="bombg"><circle cx="95" cy="118" r="64" fill="#FF7A2F"/><circle cx="95" cy="118" r="58" fill="#14265e"/><circle cx="74" cy="96" r="17" fill="#fff" opacity=".2"/>
       <rect x="120" y="44" width="30" height="26" rx="6" transform="rotate(35 135 57)" fill="#2a4aa8"/><path d="M144 46c10-14 22-18 34-12" fill="none" stroke="#E9D9A6" stroke-width="5" stroke-linecap="round"/>
       <g class="spark"><circle cx="178" cy="34" r="10" fill="#FFC93C"/><circle cx="178" cy="34" r="4" fill="#fff"/></g></g></svg>
       ${s.state==="boom"?`<span class="boomtxt disp">Boom!</span>`:""}</div>
     <div class="holder">${av(s.holder,"lg")}<div class="who"><span class="role">${s.state==="boom"?"Caught holding the bomb":"Holding the bomb"}</span><span class="nm">${esc(P[s.holder].name)}</span></div></div>
     <div class="order">${P.map((p,i)=>`<span class="${i===s.holder?"on":""}">${av(i)}</span>`).join("")}</div>
     <div class="actions center">${s.state==="ready"?`<button class="btn play" data-g="light">Light the fuse</button>`:s.state==="lit"?`<button class="btn play huge" data-g="pass">Pass ›</button>`:`<button class="btn play" data-g="newcat">New category ›</button>`}</div>
   </section>`},
 active(){return [S.gs.holder]}, space(){const s=S.gs;GM.potato.act(s.state==="ready"?"light":s.state==="lit"?"pass":"newcat")}},
{id:"fixit",name:"Fix It!",icon:"pencil",color:"#FF5A5F",skills:["Grammar"],format:"Whole class",
 desc:"Each sentence has one mistake. The first student to say the correct sentence wins.",
 how:["Read the sentence on the screen. It has one mistake.","Students raise their hand and say the correct sentence aloud.","Tap the student who fixed it first: 1 coin.","Reveal the answer and the quick tip, then go to the next one."],
 act(a,d){const s=S.gs;
   if(a==="start"||a==="next"){s.phase="play";s.item=draw("fix",FIX);s.rev=false;s.n=(s.n||0)+1}
   if(a==="pick"&&!s.rev){award([[+d.i,1]]);s.rev=true;fx.win("Correct!",S.players[+d.i].name)}
   if(a==="reveal") s.rev=true;
   save();render()},
 stage(){const s=S.gs,[w,r,tip]=s.item;
   return `<div class="hud"><span class="tag">Sentence ${s.n}</span></div>
   <article class="qcard" style="--tc:var(--t-debate)"><div class="qhead"><span class="tbadge">${icon("pencil")}Find the mistake</span></div><div class="qbody">
     <p class="question">${esc(w)}</p>
     ${s.rev?`<div class="fix"><span class="eyebrow">Correct</span><p class="question right">${esc(r)}</p><p class="tip">Tip: ${esc(tip)}</p></div>`:""}</div></article>
   ${s.rev?"":`<section class="panel">${picker("pick","Who fixed it first? (+1 coin)")}</section>`}
   <div class="actions">${s.rev?"":`<button class="btn" data-g="reveal">Reveal answer</button>`}<span class="spacer"></span><button class="btn play" data-g="next">Next sentence ›</button></div>`}},
{id:"thisthat",name:"This or That",icon:"split",color:"#E879F9",skills:["Speaking"],format:"Whole class",
 desc:"Everyone picks a side. The smaller side has one minute to change minds.",
 how:["Tap each student's avatar to put them on a side.","Lock the votes. The smaller side explains their choice. On a tie, both sides talk.","Re-vote: move the students who changed their mind.","If your side gains votes, everyone who started on it wins 2 coins."],
 act(a,d){const s=S.gs;
   if(a==="start"||a==="next"){s.phase="play";s.pair=drawT("tt",TT,"tt");s.v={};s.o=null;s.step="vote";s.win=null;stopTimer()}
   if(a==="tap"&&(s.step==="vote"||s.step==="revote")){const i=d.i,c=s.v[i];s.v[i]=s.step==="vote"?(c==="a"?"b":c==="b"?null:"a"):(c==="a"?"b":"a");if(!s.v[i])delete s.v[i]}
   if(a==="lock"){s.o=Object.assign({},s.v);s.step="defend";resetTimer(band()==="A"?60:90)}
   if(a==="revote"){stopTimer();s.step="revote"}
   if(a==="finish"){const c=(m,k)=>Object.values(m).filter(x=>x===k).length,ga=c(s.v,"a")-c(s.o,"a"),gb=c(s.v,"b")-c(s.o,"b");
     s.win=ga>0&&ga>gb?"a":gb>0&&gb>ga?"b":null;s.step="done";
     if(s.win)fx.win("Minds changed!");
     if(s.win) award(Object.keys(s.o).filter(i=>s.o[i]===s.win).map(i=>[+i,2]))}
   save();render()},
 stage(){const s=S.gs,P=S.players,[A,B]=s.pair,tap=s.step==="vote"||s.step==="revote",side=k=>idx().filter(i=>s.v[i]===k);
   const half=(k,label)=>`<div class="half ${k}"><span class="eyebrow">${k==="a"?"This":"That"}</span><p class="word">${esc(label)}</p><span class="count disp">${side(k).length}</span>
     <div class="voters">${side(k).map(i=>`<button type="button" class="vt" data-g="tap" data-i="${i}" ${tap?"":"disabled"} aria-label="${esc(P[i].name)}">${av(i)}</button>`).join("")}</div></div>`;
   const und=idx().filter(i=>!s.v[i]), ca=side("a").length, cb=side("b").length;
   let panel="";
   if(s.step==="vote") panel=`<section class="panel"><span class="eyebrow">Tap a student to vote. Tap again to switch.</span><div class="undec">${und.length?und.map(i=>`<button type="button" class="pk" data-g="tap" data-i="${i}">${av(i)}<span>${esc(P[i].name)}</span></button>`).join(""):`<span class="hint">Everyone has voted.</span>`}</div></section>
     <div class="actions"><span class="spacer"></span><button class="btn play" data-g="lock" ${ca+cb<2?"disabled":""}>Lock votes ›</button></div>`;
   if(s.step==="defend"){const oa=Object.values(s.o).filter(x=>x==="a").length,ob=Object.values(s.o).filter(x=>x==="b").length,m=oa<ob?A:ob<oa?B:null;
     panel=`<div class="banner"><span class="disp">${m?esc(m):"Tie!"}</span><span>${m?`This side has fewer votes. Convince the others!`:`Both sides get the floor. Convince the others!`}</span></div>
     <div class="controls">${ringHTML()}<section class="panel"><span class="eyebrow">Power phrases</span><div class="lang" style="--tc:var(--t-debate)">${tx("debate").lang.map(l=>`<span>${esc(l)}</span>`).join("")}</div></section></div>
     <div class="actions"><span class="spacer"></span><button class="btn play" data-g="revote">Re-vote ›</button></div>`}
   if(s.step==="revote") panel=`<section class="panel"><span class="eyebrow">Tap the students who changed their mind to move them.</span></section>
     <div class="actions"><span class="spacer"></span><button class="btn play" data-g="finish">See result ›</button></div>`;
   if(s.step==="done") panel=`<div class="banner"><span class="disp">${s.win?esc(s.win==="a"?A:B):"No change"}</span><span>${s.win?"This side gained votes: +2 coins for everyone who started on it.":"Nobody changed sides. Strong opinions!"}</span></div>
     <div class="actions"><span class="spacer"></span><button class="btn play" data-g="next">Next question ›</button></div>`;
   return `<div class="tt">${half("a",A)}${half("b",B)}</div>${panel}`},
 active(){return []}, space(){toggleTimer()}},
{id:"story",name:"Story Chain",icon:"chain",color:"#FDA4AF",skills:["Speaking","Vocabulary"],format:"Whole class",
 desc:"Build a story together. Each student adds one sentence with a given word and connector.",
 how:["Read the opening line aloud.","On your turn, add one sentence that uses your word and your connector.","A sentence that fits the story: 1 coin.","The last student ends the story with “In the end,…”."],
 init(){S.gs.turn=-1},
 act(a){const s=S.gs;
   const deal=()=>{s.word=drawT("sw",SW,"sw");s.conn=s.lines>=s.total-1?"In the end,":rand(daFaixa(CONN))};
   if(a==="start"||a==="newstory"){s.phase="play";s.open=drawT("op",OPEN,"op");s.lines=0;s.total=Math.max(6,Math.min(12,S.players.length*2));s.turn=nextP(s.turn);s.done=false;deal()}
   if(a==="ok"&&!s.done){award([[s.turn,1]]);s.lines++;if(s.lines>=s.total)s.done=true;else{s.turn=nextP(s.turn);deal()}}
   if(a==="skip"&&!s.done){s.turn=nextP(s.turn);deal()}
   if(a==="redeal"&&!s.done) deal();
   save();render()},
 stage(){const s=S.gs;
   return `<article class="qcard" style="--tc:var(--t-story)"><div class="qhead"><span class="tbadge">${icon("story")}Once upon a time</span><span class="topic">Sentence ${Math.min(s.lines+1,s.total)} of ${s.total}</span></div>
     <div class="qbody"><p class="question">“${esc(s.open)}”</p><div class="prog">${Array.from({length:s.total},(_,i)=>`<i class="${i<s.lines?"on":""}"></i>`).join("")}</div></div></article>
   ${s.done?`<div class="banner"><span class="disp">The end!</span><span>${s.total} sentences. Who remembers the whole story? Try retelling it together.</span></div>
     <div class="actions"><span class="spacer"></span><button class="btn play" data-g="newstory">New story ›</button></div>`
   :`${spot(s.turn,s.conn==="In the end,"?"Finish the story":"Your sentence","Use both cards in one sentence")}
     <div class="dealt"><div class="dcard" style="--tc:var(--t-story)"><span class="eyebrow">Word</span><p class="word">${esc(s.word)}</p></div><div class="dcard" style="--tc:var(--t-explain)"><span class="eyebrow">Connector</span><p class="word">${esc(s.conn)}</p></div></div>
     <div class="actions"><button class="btn" data-g="redeal">New word</button><button class="btn" data-g="skip">Skip turn</button><span class="spacer"></span><button class="btn good" data-g="ok">Great sentence (+1)</button></div>`}`},
 active(){return S.gs.done?[]:[S.gs.turn]}},
{id:"mystery",name:"Mystery Guess",icon:"question",color:"#2ED3A0",skills:["Questions"],format:"Whole class",
 desc:"Ask up to 20 yes/no questions to discover the secret. Only the answerer sees it.",
 how:["The answerer holds the Peek button to see the secret. Nobody else looks.","The class asks yes/no questions. The answerer can only say yes, no or maybe.","Tap the student after each question to count it.","Guessed in 10 questions or fewer: 3 coins. In 20 or fewer: 2 coins. The answerer gets 1 coin."],
 init(){S.gs.ans=-1},
 act(a,d){const s=S.gs;
   if(a==="start"||a==="next"){s.phase="play";s.sec=drawT("mq",MQ,"mq");s.ans=nextP(s.ans);s.q=0;s.end=null}
   if(a==="ask"&&!s.end){s.q++;S.players[+d.i].asked++;if(s.q>=20)s.end="out"}
   if(a==="solved"&&!s.end) s.end="pick";
   if(a==="solver"&&s.end==="pick"){award([[+d.i,s.q<=10?3:2],[s.ans,1]]);s.end="won";s.by=+d.i;fx.win("Solved!",s.sec[0])}
   if(a==="giveup") s.end="out";
   save();render()},
 stage(){const s=S.gs,P=S.players,[sec,cat]=s.sec,shown=s.end==="out"||s.end==="won";
   return `${spot(s.ans,"Answerer","Only you look at the secret. Answer yes, no or maybe.")}
   <article class="qcard" style="--tc:var(--t-roleplay)"><div class="qhead"><span class="tbadge">${icon("question")}Category</span><span class="topic" style="font-size:18px;color:var(--ink)">${esc(cat)}</span><span class="lvl">${s.q} / 20</span></div>
     <div class="qbody">${shown?`<p class="word" style="text-align:center">${esc(sec)}</p>`:`<button type="button" class="peek" data-peek><span class="cover">Hold to peek (answerer only)</span><span class="secret word">${esc(sec)}</span></button>`}
     <div class="meter">${Array.from({length:20},(_,i)=>`<i class="${i<s.q?"on":""}${i>=10?" late":""}"></i>`).join("")}</div>
     <div><span class="eyebrow">Question starters</span><div class="lang">${daFaixa(MQ_HELP).map(h=>`<span>${esc(h)}</span>`).join("")}</div></div></div></article>
   ${s.end==="won"?`<div class="banner"><span class="disp">Solved!</span><span>${esc(P[s.by].name)} guessed it in ${s.q} questions.</span></div>`:""}
   ${s.end==="out"?`<div class="banner"><span class="disp">Revealed</span><span>Nobody guessed it this time.</span></div>`:""}
   ${s.end==="pick"?`<section class="panel">${picker("solver","Who guessed it?",{exclude:[s.ans]})}</section>`:""}
   ${!s.end?`<section class="panel">${picker("ask","Tap the student after each question",{exclude:[s.ans]})}</section>`:""}
   <div class="actions">${!s.end?`<button class="btn" data-g="giveup">Give up and reveal</button><button class="btn good" data-g="solved">Solved!</button>`:""}<span class="spacer"></span><button class="btn play" data-g="next">Next secret ›</button></div>`},
 active(){return [S.gs.ans]}},
{id:"quiz",name:"Quiz Show",icon:"star",color:"#3FD5F0",skills:["Vocabulary","Grammar"],format:"Whole class",
 desc:"Idioms, phrasal verbs and everyday English. The fastest right answer wins.",
 how:["Read the question and the four options aloud.","Students raise their hand to answer.","Tap the option they chose to check if it's right.","Tap everyone who got it right: 1 coin each."],
 act(a,d){const s=S.gs;
   if(a==="start"||a==="next"){s.phase="play";s.item=draw("qz",QZ);s.ord=shuffle([0,1,2,3]);s.ch=-1;s.n=(s.n||0)+1;s.won=[]}
   if(a==="opt"&&s.ch<0){s.ch=+d.k;fxR(+d.k===0,"Correct!","Not quite",+d.k===0?"":"Answer: "+s.item[1][0])}
   if(a==="right"){const i=+d.i;if(!s.won.includes(i)){s.won.push(i);award([[i,1]])}}
   save();render()},
 stage(){const s=S.gs,[q,opts]=s.item,shapes=["A","B","C","D"],cols=["#7fb0ff","#4fdcb8","#ffc968","#bda9ff"];
   return `<div class="hud"><span class="tag">Question ${s.n}</span></div>
   <article class="qcard" style="--tc:var(--t-explain)"><div class="qbody"><p class="question">${esc(q)}</p></div></article>
   <div class="opts">${s.ord.map((k,j)=>{const st=s.ch<0?"":k===0?" ok":k===s.ch?" no":" dim";
     return `<button type="button" class="opt${st}" style="--oc:${cols[j]}" data-g="opt" data-k="${k}"><span class="shape">${shapes[j]}</span><span>${esc(opts[k])}</span>${s.ch>=0&&k===0?"<b>✓</b>":""}</button>`}).join("")}</div>
   ${s.ch>=0?`<section class="panel">${picker("right","Who got it right? (+1 each)",{done:s.won})}</section>`:""}
   <div class="actions"><span class="spacer"></span><button class="btn play" data-g="next">Next question ›</button></div>`}},
{id:"order",name:"Word Order",icon:"shuffle",color:"#A3E635",skills:["Grammar"],format:"Whole class",
 desc:"The words are mixed up. Put the sentence back in the right order.",
 how:["Students read the mixed words and say the sentence aloud.","Tap the words in order to build the sentence on the screen.","Check it, then tap the student who said it first: 1 coin.","Stuck? Reveal the answer and read it together."],
 act(a,d){const s=S.gs;
   if(a==="start"||a==="next"){s.phase="play";const m=draw("wo",WO).match(/^(.*?)([.?!])?$/);s.endp=m[2]||"";s.words=m[1].split(" ");
     let o;do{o=shuffle(s.words.map((_,i)=>i))}while(s.words.length>2&&o.every((x,i)=>s.words[x]===s.words[i]));s.pool=o;s.built=[];s.st=null;s.won=[]}
   if(a==="w"){const k=+d.k;s.pool=s.pool.filter(x=>x!==k);s.built.push(k);s.st=null}
   if(a==="unw"&&s.st!=="rev"){const k=+d.k;s.built=s.built.filter(x=>x!==k);s.pool.push(k);s.st=null}
   if(a==="clear"){s.pool=s.pool.concat(s.built);s.built=[];s.st=null}
   if(a==="check"){const ok=s.built.map(k=>s.words[k]).join(" ")===s.words.join(" ");s.st=ok?"ok":"no";fxR(ok,"Correct!","Not yet","Change the order and try again")}
   if(a==="reveal"){s.built=s.words.map((_,i)=>i);s.pool=[];s.st="rev"}
   if(a==="right"){const i=+d.i;if(!s.won.includes(i)){s.won.push(i);award([[i,1]])}}
   save();render()},
 stage(){const s=S.gs;
   return `<div class="hud"><span class="tag">${s.words.length} words</span>${s.st==="ok"?`<span class="tag" style="color:var(--mint)">Correct!</span>`:s.st==="no"?`<span class="tag" style="color:var(--t-debate)">Not yet. Try again.</span>`:""}</div>
   <section class="panel field"><span class="eyebrow">Build the sentence</span>
     <div class="build ${s.st||""}">${s.built.map(k=>`<button type="button" class="chip-w" data-g="unw" data-k="${k}">${esc(s.words[k])}</button>`).join("")}${s.built.length?`<span class="endp">${esc(s.endp)}</span>`:`<span class="hint">Tap the words below in order</span>`}</div>
     <div class="pool">${s.pool.map(k=>`<button type="button" class="chip-w" data-g="w" data-k="${k}">${esc(s.words[k])}</button>`).join("")}</div>
     <div class="actions"><button class="btn" data-g="clear">Clear</button><button class="btn" data-g="reveal">Reveal</button><span class="spacer"></span><button class="btn gold" data-g="check" ${s.pool.length?"disabled":""}>Check</button></div></section>
   <section class="panel">${picker("right","Who said it correctly first? (+1)",{done:s.won})}</section>
   <div class="actions"><span class="spacer"></span><button class="btn play" data-g="next">Next sentence ›</button></div>`}},
{id:"debate",name:"Debate Duel",icon:"mic",color:"#94A3FF",skills:["Speaking","Fluency"],format:"2 speakers + class",
 desc:"Two students, one motion, timed rounds. The class asks questions and votes for the winner.",
 how:["The app picks two speakers and gives each one a side.","Opening statements, questions from the class, then rebuttals.","Each step has its own timer. Tap Next step to move on.","The class votes. Winner: 3 coins. The other speaker: 1 coin."],
 init(){S.gs.deb={}},
 act(a,d){const s=S.gs,stepTimer=()=>{const st=DEB_STEPS()[s.step];if(st.t)resetTimer(st.t);else stopTimer()};
   if(a==="start"||a==="newdeb"){s.phase="play";const c=i=>s.deb[i]||0,ord=shuffle(idx()).sort((x,y)=>c(x)-c(y)),two=shuffle(ord.slice(0,2));
     s.pf=two[0];s.pa=two[1];s.deb[s.pf]=c(s.pf)+1;s.deb[s.pa]=c(s.pa)+1;s.motion=drawT("dm",DM,"deb");s.step=0;s.win=null;stepTimer()}
   if(a==="step"&&s.step<5){s.step++;stepTimer()}
   if(a==="win"&&!s.win){s.win=d.w;fx.win("We have a winner!",S.players[d.w==="for"?s.pf:s.pa].name);award([[d.w==="for"?s.pf:s.pa,3],[d.w==="for"?s.pa:s.pf,1]])}
   save();render()},
 stage(){const s=S.gs,P=S.players,steps=DEB_STEPS(),st=steps[s.step],on=w=>st.w===w||st.w==="all";
   const pod=(w,i,lab)=>`<div class="pod2 ${w}${on(w)||s.win===w?" on":""}">${av(i,"lg")}<div class="who"><span class="side-lab disp">${lab}</span><span class="nm">${esc(P[i].name)}</span></div></div>`;
   return `<article class="qcard" style="--tc:var(--t-debate)"><div class="qhead"><span class="tbadge">${icon("mic")}Motion</span></div><div class="qbody"><p class="question">${band()==="A"?"":"This house believes: "}${esc(s.motion)}</p></div></article>
   <div class="pods">${pod("for",s.pf,"For")}${pod("ag",s.pa,"Against")}</div>
   <div class="stepper2">${steps.map((x,i)=>`<span class="${i===s.step?"on":i<s.step?"done":""}">${i+1}. ${x.l}</span>`).join("")}</div>
   ${st.w==="vote"?`<section class="panel field"><span class="eyebrow">Hands up! Who convinced you?</span><div class="bigbtns"><button class="btn good" data-g="win" data-w="for" ${s.win?"disabled":""}>For wins</button><button class="btn bad" data-g="win" data-w="ag" ${s.win?"disabled":""}>Against wins</button></div></section>
     ${s.win?`<div class="banner"><span class="disp">${esc(P[s.win==="for"?s.pf:s.pa].name)} wins!</span><span>+3 coins to the winner, +1 to the other speaker.</span></div>`:""}`
   :`<div class="controls">${ringHTML()}<section class="panel"><span class="eyebrow">${esc(st.l)}</span><div class="lang" style="--tc:var(--t-debate)">${tx("debate").lang.map(l=>`<span>${esc(l)}</span>`).join("")}</div></section></div>`}
   <div class="actions"><span class="spacer"></span>${s.step<5?`<button class="btn play" data-g="step">Next step ›</button>`:`<button class="btn play" data-g="newdeb">New debate ›</button>`}</div>`},
 active(){const s=S.gs;return [s.pf,s.pa]}, space(){toggleTimer()}}
];
/* ---------- Hot Topics: trending subjects, read 5 min, speak 1 min non-stop (news checked 11 Nov 2026) ---------- */
const HOT_DATE="11 Nov 2026";
const HOT=[
{id:"election",w:"Election",cat:"Politics",e:"🗳️",c:"#0A84FF",title:"A country split in two",
 brief:["On 25 October 2026, Luiz Inácio Lula da Silva won Brazil's presidential run-off against Senator Flávio Bolsonaro. He was elected for a fourth term, which will last until 2030. He received around 52% of the valid votes.",
  "It was a historic comeback. For the first time since Brazil started using a second round in 1989, a candidate who finished second in the first round went on to win. The voting map showed a divided country: Lula was strongest in the Northeast, while Flávio Bolsonaro led in the South and the Centre-West.",
  "Many families and friends stopped talking to each other during the campaign. Social media was full of anger, memes and fake news. Now that the election is over, a big question remains: can people who voted differently still work, pray and have Sunday lunch together?"],
 vocab:[["run-off","segundo turno"],["term","mandato"],["comeback","virada"],["divided","dividido"],["to vote for","votar em"]],
 qs:["Why do you think politics makes people so angry today?","Have you ever lost a friend, or almost lost one, because of politics?","What can ordinary people do to reduce polarization?"],
 mot:"Friends and family should never talk about politics at the table."},
{id:"week",w:"6x1 Week",cat:"Work",e:"💼",c:"#FF9F0A",title:"The end of the 6x1 week?",
 brief:["Millions of Brazilians work on a '6x1' schedule: six days of work for only one day off. This is common in shops, supermarkets, restaurants and call centres. Over the last two years, a movement to end this schedule became one of the hottest debates in the country.",
  "Proposals in Congress would reduce the working week to 40 hours, and some people defend a 4x3 model, with three days off. Supporters say workers need time to rest, study, see their children and take care of their health. They also say rested workers are more productive.",
  "Many business owners disagree. They say small companies cannot pay for more staff, that prices could go up and that some jobs could disappear. Even people who support the change argue about how fast it should happen. Should it start next year, or slowly, over many years?"],
 vocab:[["day off","folga"],["working week","jornada semanal"],["staff","funcionários"],["productive","produtivo"],["business owner","empresário"]],
 qs:["Have you, or someone you know, ever worked six days a week? How was it?","Would a shorter week make people happier or just poorer?","If you had one more day off, how would you use it?"],
 mot:"Brazil should end the 6x1 schedule as soon as possible."},
{id:"aijobs",w:"AI & Jobs",cat:"Tech",e:"🤖",c:"#5E5CE6",title:"Will AI take my job?",
 brief:["Artificial intelligence is now part of daily life. People use AI to write emails, create images, plan trips, study for exams and even write computer code. Companies all over the world are using AI tools to do tasks that used to take hours.",
  "This brings a big fear: will AI replace workers? Some jobs, like customer service, translation and simple office tasks, are already changing fast. Many young people wonder which careers will still exist in ten years.",
  "Other people are more optimistic. They say AI is a tool, like the computer or the internet, and that it will create new jobs we cannot imagine yet. For them, the people at risk are not the ones who lose to AI, but the ones who refuse to learn how to use it. Teachers, doctors, pastors and artists also ask: what can a human do that a machine never can?"],
 vocab:[["to replace","substituir"],["task","tarefa"],["tool","ferramenta"],["career","carreira"],["at risk","em risco"]],
 qs:["How do you use AI in your life or work today?","Which jobs do you think AI can never do? Why?","Should schools teach children how to use AI, or protect them from it?"],
 mot:"AI will create more jobs than it destroys."},
{id:"worldcup",w:"World Cup",cat:"Sport",e:"⚽",c:"#30D158",title:"Brazil's World Cup crash",
 brief:["The 2026 World Cup in the United States, Canada and Mexico ended with Spain as champions. In the final, on 19 July, Spain beat Argentina 1-0 in extra time.",
  "For Brazil, it was a painful tournament. With the Italian coach Carlo Ancelotti, the team arrived with big hopes, but lost 2-1 to Norway in the round of 16. Erling Haaland scored twice. It was Brazil's earliest exit in 36 years, and many fans said the team had no identity on the pitch.",
  "Now the debate is everywhere, from TV shows to barbershops. Should Brazil keep a foreign coach? Are Brazilian players leaving for Europe too young? Has Brazilian football lost the joy and creativity that made it famous? Some people say it is time to rebuild from zero, with young players and a new style."],
 vocab:[["extra time","prorrogação"],["round of 16","oitavas de final"],["exit","eliminação"],["coach","técnico"],["to rebuild","reconstruir"]],
 qs:["What went wrong for Brazil in this World Cup, in your opinion?","Should the national team have a Brazilian or a foreign coach?","Is football still as important to Brazilians as it was 20 years ago?"],
 mot:"Brazil's national team should only have Brazilian coaches."},
{id:"cop31",w:"COP31",cat:"Planet",e:"🌍",c:"#34C759",title:"Climate talks: oil or forests?",
 brief:["In November 2026, world leaders met in Turkey for COP31, the United Nations climate conference. One year after Brazil hosted COP30 in Belém, in the Amazon, the country presented a road map to transition away from fossil fuels like oil, coal and gas.",
  "Brazil wants to be seen as a green leader. It has huge forests, clean energy from water, wind and sun, and a powerful agribusiness sector that says it can produce food and protect nature at the same time.",
  "But critics point to a contradiction. Brazil is also exploring for new oil near the mouth of the Amazon River, and deforestation is still a problem. The government says oil money can pay for the energy transition. Environmental groups say the world cannot keep looking for new oil. Can a country protect the planet and grow its economy at the same time?"],
 vocab:[["fossil fuels","combustíveis fósseis"],["road map","plano, roteiro"],["deforestation","desmatamento"],["contradiction","contradição"],["energy transition","transição energética"]],
 qs:["Do you think climate conferences really change anything?","Should Brazil explore new oil to grow its economy?","What small changes have you made in your life for the environment?"],
 mot:"Brazil should stop looking for new oil, even if it costs jobs."},
{id:"selic",w:"Selic",cat:"Money",e:"📈",c:"#FFD60A",title:"Expensive money",
 brief:["Brazil has one of the highest interest rates in the world. The Central Bank recently kept the basic rate, the Selic, at 13.75% a year and paused its cycle of cuts.",
  "High interest rates help to control inflation, but they also have a cost. Loans, credit cards and financing for cars and houses become very expensive. Many families are in debt, and small businesses find it hard to borrow money to grow.",
  "On the other hand, people who have savings earn more with investments. Economists disagree about the best path. Some say rates must stay high until prices are under control. Others say high rates are slowing down the economy and hurting the poorest people. For most Brazilians, the question is simpler: why is everything so expensive, and when will it get better?"],
 vocab:[["interest rate","taxa de juros"],["inflation","inflação"],["loan","empréstimo"],["in debt","endividado"],["savings","poupança, economias"]],
 qs:["What has become more expensive in your life this year?","Is it better to save money or to enjoy it now?","Have you ever had problems with credit card debt, or do you know someone who has?"],
 mot:"Schools should teach personal finance as a main subject."},
{id:"bets",w:"Bets",cat:"Society",e:"🎲",c:"#FF453A",title:"The betting boom",
 brief:["Online betting, known in Brazil as 'bets', exploded in the last few years. Since 2025, betting companies need a licence from the government to work legally in the country. You can see their logos on football shirts, in stadiums and in ads with famous influencers.",
  "For many people, betting is just fun, like watching a match with something extra at stake. But studies and news reports have raised serious concerns. Some people, including low-income families, spend money they need for food and bills. Psychologists talk about a new wave of gambling addiction, especially among young men.",
  "The debate is intense. Some want stricter rules, limits on advertising and a ban on influencers promoting bets. Others say adults should be free to decide what to do with their money, and that the government earns taxes from the industry. Where is the line between entertainment and danger?"],
 vocab:[["to bet","apostar"],["licence","licença"],["at stake","em jogo"],["addiction","vício"],["advertising","publicidade"]],
 qs:["Why do you think betting apps became so popular in Brazil?","Should famous people be allowed to advertise betting apps?","Is betting a personal choice or a public health problem?"],
 mot:"Betting ads should be banned, like cigarette ads."},
{id:"phones",w:"No Phones",cat:"Education",e:"📱",c:"#64D2FF",title:"Phones out of school",
 brief:["Since 2025, a Brazilian law has restricted the use of mobile phones in schools, both public and private. Students cannot use their phones in class or during breaks, except for learning activities or special needs.",
  "Many teachers say the change was positive. Students pay more attention, talk more to each other at break time and play outside again. Some schools report less bullying and fewer fights that start on social media.",
  "Not everyone agrees. Some parents want to contact their children at any moment, especially in emergencies. Some students say phones are useful for research and that schools should teach responsible use instead of banning it. And there is another question: if adults are on their phones all the time, at home, at work and even at church, can we really ask children to stop?"],
 vocab:[["to restrict","restringir"],["break","intervalo, recreio"],["to pay attention","prestar atenção"],["bullying","bullying"],["to ban","proibir"]],
 qs:["Was the phone ban a good idea? Why?","How many hours a day do you spend on your phone?","Should there be phone-free times at home or at church too?"],
 mot:"Phones should be banned in all schools, even in high school."},
{id:"kids",w:"Kids Online",cat:"Society",e:"👶",c:"#BF5AF2",title:"Kids and social media",
 brief:["How young is too young for social media? In December 2025, Australia became the first country to ban social media accounts for children under 16. Platforms that break the rule can pay huge fines. Other countries are watching closely.",
  "Brazil chose a different path. A law approved in 2025, known as the 'ECA Digital', created new rules to protect children online. Platforms must check users' ages, offer parental controls and remove harmful content faster.",
  "Doctors and psychologists link heavy social media use to anxiety, poor sleep and low self-esteem in teenagers. But some experts say a total ban does not work, because children find ways around it. They believe education and parents' example matter more than laws. Who should be responsible: the government, the platforms or the family?"],
 vocab:[["to ban","proibir"],["fine","multa"],["parental controls","controle dos pais"],["harmful","prejudicial"],["self-esteem","autoestima"]],
 qs:["At what age should a child have their first smartphone?","Who is more responsible for protecting children online: parents or platforms?","How did social media affect your own teenage years, or your children's?"],
 mot:"Brazil should copy Australia and ban social media for under-16s."},
{id:"fakes",w:"Deepfakes",cat:"Tech",e:"🕵️",c:"#AC8E68",title:"Can you believe your eyes?",
 brief:["A video shows a famous politician saying something terrible. Thousands of people share it in minutes. Then experts discover it was a deepfake: a fake video made with artificial intelligence. This is no longer science fiction.",
  "During the 2026 election campaign, Brazilian authorities fought against AI-generated videos, fake audios and false news spread on social media and messaging apps. Electoral rules already prohibit deepfakes in campaign material, but controlling everything people share is almost impossible.",
  "The problem is not only politics. Criminals use fake voices to call families and ask for money. Fake videos of celebrities sell miracle products. Today, the technology is so good that even experts sometimes cannot tell what is real. This raises a frightening question: if we cannot trust what we see and hear, what can we trust?"],
 vocab:[["deepfake","vídeo falso feito com IA"],["to spread","espalhar"],["messaging app","app de mensagens"],["miracle","milagre"],["to trust","confiar"]],
 qs:["Have you ever believed a fake video or piece of news? What happened?","How do you check if something is true before you share it?","Should sharing a deepfake be a crime?"],
 mot:"Social media companies should be punished for every fake video they don't remove."},
{id:"peace",w:"Peace Talks",cat:"World",e:"🕊️",c:"#98989D",title:"Can a war end at a table?",
 brief:["This week, Russia and Ukraine held their first peace talks in nine months, in Abu Dhabi, with the United States as mediator. After two days, both sides agreed to a large exchange of prisoners of war and decided to keep talking.",
  "The war started in February 2022 and has caused hundreds of thousands of deaths and injuries. Millions of Ukrainians left their homes. The conflict also affected the whole world, pushing up the prices of energy, food and fertilizer, something Brazilian farmers felt directly.",
  "Peace talks are difficult because both sides want very different things, especially about territory and security. Some people say any peace is better than more deaths. Others say a peace that rewards invasion only invites the next war. Can enemies really trust each other? And what role should countries like Brazil play?"],
 vocab:[["peace talks","negociações de paz"],["mediator","mediador"],["prisoner of war","prisioneiro de guerra"],["territory","território"],["invasion","invasão"]],
 qs:["Do you think this war will end soon? Why or why not?","Should Brazil take sides in international conflicts or stay neutral?","Is it possible to forgive an enemy after a war?"],
 mot:"Any peace agreement is better than continuing a war."},
{id:"pope",w:"The Pope",cat:"Faith",e:"⛪",c:"#E9C46A",title:"A pope from the Americas",
 brief:["Pope Leo XIV, born in Chicago and elected in May 2025, is the first pope from the United States. He also spent many years as a missionary and bishop in Peru, and he speaks Spanish fluently. This month he is visiting South America: in Córdoba, Argentina, around 650,000 people attended his Mass, and his next stop is Peru.",
  "His visit brings attention to the role of faith in Latin America, where millions of people are Catholic and evangelical churches have grown very fast, especially in Brazil.",
  "Many young people say they believe in God but do not go to church. Others are finding faith through podcasts, worship music and social media. Church leaders, Catholic and Protestant, are asking the same questions: how do we speak to a new generation? Should the church change its style, or stay the same in a world that changes every day?"],
 vocab:[["missionary","missionário"],["to attend","comparecer, assistir"],["faith","fé"],["worship","louvor, adoração"],["generation","geração"]],
 qs:["Why do you think many young people believe in God but don't go to church?","What role does faith play in your life?","Should churches use social media and modern music to reach young people?"],
 mot:"Churches must change their style to reach the new generation."},
{id:"aifriends",w:"AI Friends",cat:"Tech",e:"❤️",c:"#FF375F",title:"My best friend is a chatbot",
 brief:["Millions of people around the world now talk every day with AI chatbots, and not only for work. Some apps offer AI 'friends' or even 'partners' that remember your day, send you messages and are always available to listen.",
  "For lonely people, this can feel like a gift. An elderly person who lives alone, a shy teenager or someone who moved to a new city may find comfort in a conversation at 3 a.m. Some people say talking to an AI helps them practise social skills or even a new language.",
  "But psychologists are worried. A machine always agrees, never gets tired and never needs anything from you. Real relationships are harder, but they make us grow. Some experts fear that people will choose easy digital friendships instead of real ones. Is AI a cure for loneliness, or a new way of making it worse?"],
 vocab:[["chatbot","chatbot, robô de conversa"],["lonely","solitário"],["comfort","conforto"],["shy","tímido"],["loneliness","solidão"]],
 qs:["Would you ever talk to an AI about your feelings? Why or why not?","What can a real friend give you that a machine cannot?","Is loneliness a bigger problem today than in the past?"],
 mot:"AI friends are dangerous and should be regulated."},
{id:"influencers",w:"Influencers",cat:"Society",e:"📸",c:"#FF9F0A",title:"Influencer: dream job or trap?",
 brief:["Ask a group of Brazilian children what they want to be, and many will say: influencer or YouTuber. Brazil is one of the countries that uses social media the most, and digital creators can earn more than doctors or engineers.",
  "The job looks perfect from the outside: travel, free products, fame and freedom. But the reality can be very different. Creators must post every day, follow the algorithm and deal with hate comments. Many say they feel anxious, tired and afraid of losing followers. Several famous creators have spoken publicly about burnout and depression.",
  "There is also the question of responsibility. Influencers sell products, ideas and even betting apps to millions of young followers. Some people think they should follow the same rules as journalists or advertisers. Others say it is simply a new profession, and that every job has its dark side. Would you like to live your life in front of a camera?"],
 vocab:[["creator","criador de conteúdo"],["followers","seguidores"],["hate comments","comentários de ódio"],["burnout","esgotamento"],["advertiser","anunciante"]],
 qs:["Would you like to be an influencer? Why or why not?","Who do you follow online, and what do you learn from them?","Should influencers have the same rules as advertisers?"],
 mot:"Being an influencer is a real profession, like any other."},
{id:"weather",w:"Wild Weather",cat:"Planet",e:"⛈️",c:"#0A84FF",title:"Is our city ready for the storm?",
 brief:["Brazil is experiencing more extreme weather. In 2024, historic floods destroyed cities in Rio Grande do Sul and forced hundreds of thousands of people to leave their homes. In other years, the country has faced record heat waves, long droughts in the Amazon and smoke from wildfires covering big cities.",
  "This November, weather services are again warning about heavy rain and strong storms in several regions. For many families, a storm is not just bad weather: it can mean losing a house, a car or a small business in one night.",
  "Scientists say climate change makes these events stronger and more frequent. But many experts say the biggest problem is preparation: cities built on rivers and hills, poor drainage, and few warning systems. Who should pay to make cities safer? And should people be allowed to build in areas at risk?"],
 vocab:[["flood","enchente"],["heat wave","onda de calor"],["drought","seca"],["warning","alerta, aviso"],["drainage","drenagem"]],
 qs:["Have you or your family ever been affected by extreme weather?","Is your city prepared for floods or heat waves? Why or why not?","Who is more responsible for preventing disasters: the government or citizens?"],
 mot:"People should not be allowed to live in areas at risk of floods or landslides."},
{id:"pix",w:"Pix",cat:"Money",e:"💸",c:"#30D158",title:"Is cash dead?",
 brief:["Since it was launched by the Central Bank in 2020, Pix has changed how Brazilians use money. It is free for individuals, instant and works 24 hours a day. Today you can pay the street vendor, the barber, the church offering and your rent with a QR code. Brazil has become an example for other countries.",
  "For many people, especially those who never had a bank account, Pix brought freedom and access. Small businesses save money on card fees, and friends split the bill in seconds.",
  "But there is a dark side. Scams and fake Pix receipts are common, and criminals have kidnapped people to force them to make transfers. Some older people feel excluded from a world without cash. And every payment leaves a digital record. Is a cashless society safer and more modern, or are we giving up our privacy and freedom?"],
 vocab:[["instant","instantâneo"],["fee","taxa"],["to split the bill","dividir a conta"],["scam","golpe"],["cashless","sem dinheiro em espécie"]],
 qs:["When was the last time you paid with cash?","Have you or someone you know ever fallen for a Pix scam?","Would you like to live in a country with no cash at all?"],
 mot:"Brazil should stop printing cash in the next ten years."}
];
const HOT_LANG={start:["In my opinion…","I strongly believe that…","The way I see it…","Personally, I think…"],
 link:["On the one hand… on the other hand…","For example…","That's why…","Another point is…","To sum up…"],
 fill:["Let me think…","What I mean is…","Well, the thing is…","How can I put it…"]};
const HOT_CATS=[...new Set(HOT.map(t=>t.cat))];

function hotWheelSVG(){const s=S.gs,n=HOT.length,R=100,step=360/n,p=(a,r)=>`${(r*Math.sin(a*Math.PI/180)).toFixed(2)} ${(-r*Math.cos(a*Math.PI/180)).toFixed(2)}`;
  const segs=HOT.map((t,i)=>{const a=i*step,b=a+step,m=a+step/2,used=(s.used||[]).includes(t.id),left=m>180;
    return `<g opacity="${used?.3:1}"><path d="M0 0L${p(a,R)}A${R} ${R} 0 0 1 ${p(b,R)}Z" fill="${t.c}" stroke="#0B0F1A" stroke-width="1.6"/>
      <path d="M0 0L${p(a,R)}A${R} ${R} 0 0 1 ${p(b,R)}Z" fill="url(#hotShade)"/>
      <g transform="rotate(${left?m+90:m-90})"><text x="${left?-93:93}" y="3.2" text-anchor="${left?"start":"end"}" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif" font-weight="700" font-size="8.6" fill="#0B0F1A">${esc(t.w.toUpperCase())}</text></g></g>`}).join("");
  const dots=Array.from({length:32},(_,i)=>`<circle cx="${(111*Math.sin(i*11.25*Math.PI/180)).toFixed(2)}" cy="${(-111*Math.cos(i*11.25*Math.PI/180)).toFixed(2)}" r="2.6" fill="#F7F2E8" opacity="${i%2?.4:.95}"/>`).join("");
  return `<svg viewBox="-125 -132 250 257" role="img" aria-label="Hot topics wheel"><defs><radialGradient id="hotShade" cx="0" cy="0" r="100" gradientUnits="userSpaceOnUse"><stop offset=".15" stop-color="#fff" stop-opacity=".55"/><stop offset=".55" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></radialGradient>
    <linearGradient id="hotRim" x1="0" y1="-1" x2="0" y2="1"><stop offset="0" stop-color="#E9C46A"/><stop offset="1" stop-color="#2a5df0"/></linearGradient></defs>
    <circle r="120" fill="url(#hotRim)"/><circle r="104" fill="#0B0F1A"/>${dots}
    <g id="hotRot" style="transform:rotate(${s.rot||0}deg)">${segs}</g>
    <circle r="22" fill="#0B0F1A" stroke="#E9C46A" stroke-width="3"/><g style="color:#E9C46A">${svgIconRaw("flame",-11,-11,22)}</g>
    <path d="M-13 -128H13L0 -104Z" fill="#F7F2E8" stroke="#6aa2ff" stroke-width="3" stroke-linejoin="round"/></svg>`}
function svgIconRaw(n,x,y,w){return `<g transform="translate(${x} ${y}) scale(${w/24})" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]||ICONS.sparkles}</g>`}
const hotOf=id=>HOT.find(t=>t.id===id);
function hotResult(pauses){return pauses===0?[3,"Non-stop!","One full minute without stopping"]:pauses<=2?[2,"Almost there!",`${pauses} pause${pauses>1?"s":""}`]:[1,"Keep going!",`${pauses} pauses. Try again with the filler phrases`]}

const HOT_GAME={id:"hot",name:"Hot Topics",icon:"hot",color:"#FF453A",skills:["Fluency","Opinion"],format:"Any size",
 desc:`Spin the wheel of what the world is talking about. Read about it for 5 minutes, then give your opinion for 1 minute without stopping. Updated ${HOT_DATE}.`,
 how:["Spin the wheel. It lands on a topic in the news that Brazilians are talking about: politics, work, money, tech, sport, faith and more.","Read the short text for 5 minutes. Learn the key words and think about the questions. Tap Listen to hear it read aloud.","The text disappears. Speak for 1 minute, in English, giving your opinion. No stopping, no Portuguese.","The teacher taps Paused each time the speaker stops for more than 3 seconds or switches to Portuguese. Zero pauses = 3 coins."],
 init(){Object.assign(S.gs,{who:-1,read:300,talk:60,used:[],rot:0,tid:null,pauses:0,res:null})},
 options(){const s=S.gs;return `<section class="panel field"><h2>Reading time</h2><div class="pills">${[[180,"3 min"],[300,"5 min"],[420,"7 min"]].map(([v,l])=>`<button type="button" class="pill" data-g="rtime" data-v="${v}" aria-pressed="${s.read===v}">${l}</button>`).join("")}</div></section>
   <section class="panel field"><h2>Speaking time, non-stop</h2><div class="pills">${[[60,"1 min"],[90,"1 min 30"],[120,"2 min"],[180,"3 min"]].map(([v,l])=>`<button type="button" class="pill" data-g="ttime" data-v="${v}" aria-pressed="${s.talk===v}">${l}</button>`).join("")}</div><span class="hint">${HOT.length} topics checked in the news on ${HOT_DATE}. Texts are B1 level, with Portuguese help for the key words.</span></section>`},
 act(a,d){const s=S.gs,P=S.players;
   if(a==="rtime")s.read=+d.v;
   if(a==="ttime")s.talk=+d.v;
   if(a==="start"||a==="next"){stopTimer();s.phase="spin";s.who=nextP(s.who);s.tid=null;s.pauses=0;s.res=null}
   if(a==="spin"){if(s.phase!=="spin"||GM.hot.busy)return;GM.hot.busy=true;
     if((s.used||[]).length>=HOT.length)s.used=[];
     const free=HOT.filter(t=>!s.used.includes(t.id)),t=rand(free),i=HOT.indexOf(t),c=i*(360/HOT.length)+180/HOT.length;
     const cur=s.rot||0,extra=((-c-cur)%360+360)%360;s.rot=cur+360*5+extra;
     const g=$("#hotRot"),b=$("#hotSpin");if(b){b.disabled=true;b.textContent="Spinning…"}
     if(g)g.style.transform=`rotate(${s.rot}deg)`;tone(520,.08,.08);
     setTimeout(()=>{GM.hot.busy=false;if(S.gs!==s||S.game!=="hot")return;s.tid=t.id;s.used.push(t.id);s.phase="topic";tone(880,.12,.12);fx.flash(t.w);save();render()},reduced()?150:3900);
     save();return}
   if(a==="pick"){s.tid=d.v;if(!s.used.includes(d.v))s.used.push(d.v);s.phase="topic"}
   if(a==="read"){s.phase="read";resetTimer(s.read,()=>{toast("Time's up! Get ready to speak");s.phase="ready";save();render()});save();render();toggleTimer();return}
   if(a==="listen"){const t=hotOf(s.tid);speak(t.title+". "+t.brief.join(" "),.95);return}
   if(a==="ready"){stopTimer();try{speechSynthesis.cancel()}catch(e){}s.phase="ready"}
   if(a==="speak"){s.phase="speak";s.pauses=0;resetTimer(s.talk,()=>GM.hot.act("finish"));save();render();toggleTimer();return}
   if(a==="pause"&&s.phase==="speak"){s.pauses++;tone(220,.15,.1,"square");fx.shake()}
   if(a==="unpause"&&s.pauses>0)s.pauses--;
   if(a==="finish"&&s.phase==="speak"){stopTimer();const [n,t1,t2]=hotResult(s.pauses);s.res={n,t1,t2};s.phase="done";award([[s.who,n]]);(n===3?fx.win:fx.lose).call(fx,t1,P[s.who].name+" · "+t2)}
   if(a==="giveup"&&s.phase==="speak"){stopTimer();s.res={n:0,t1:"Stopped early",t2:"Read the questions again and try one more time"};s.phase="done";fx.lose("Stopped early",P[s.who].name)}
   if(a==="retry"){s.phase="ready";s.res=null}
   save();render()},
 stage(){const s=S.gs,t=hotOf(s.tid),bas=band()==="A";
   const card=(extra="")=>`<article class="qcard hotcard" style="--tc:${t.c}"><div class="qbody"><div class="hothead">${glyph(t.e,"md",t.c)}<div><span class="eyebrow">${esc(t.cat)} · in the news</span><p class="question">${esc(t.title)}</p></div></div>${extra}</div></article>`;
   const qlist=`<ol class="hotqs">${t?t.qs.map(q=>`<li>${esc(q)}</li>`).join(""):""}</ol>`;
   if(s.phase==="spin")return `${spot(s.who,"Next speaker","Spin to find your topic")}
     <div class="hotwheel"><div class="wheelwrap">${hotWheelSVG()}</div><button class="btn play big" id="hotSpin" data-g="spin">Spin the topic ›</button></div>
     <section class="panel"><span class="eyebrow">Or choose a topic</span><div class="hotchips">${HOT.map(x=>`<button type="button" class="pill${s.used.includes(x.id)?" usedchip":""}" data-g="pick" data-v="${x.id}">${glyph(x.e,"xs",x.c)} ${esc(x.w)}</button>`).join("")}</div></section>`;
   if(s.phase==="topic")return `${spot(s.who,"Your topic")}
     ${card(`<p class="hotlead">${esc(t.brief[0])}</p><div class="hotmot"><b>Agree or disagree?</b> ${esc(t.mot)}</div>`)}
     <div class="actions"><button class="btn" data-g="next">Spin again</button><span class="spacer"></span><button class="btn play" data-g="read">Start reading · ${fmt(s.read)} ›</button></div>`;
   if(s.phase==="read")return `${spot(s.who,"Reading time","Read, learn the words, plan your opinion")}
     <div class="actions"><span class="hint">When the clock ends, the text disappears.</span><span class="spacer"></span><button class="btn play" data-g="ready">I'm ready to speak ›</button></div>
     <div class="hotread">${card(`<div class="hotbrief">${t.brief.map(p=>`<p>${esc(p)}</p>`).join("")}</div>
       <div class="bigbtns"><button class="btn" data-g="listen">${svgIcon("volume",2)} Listen</button></div>`)}
       <div class="col" style="gap:14px">${ringHTML()}
         <section class="panel"><span class="eyebrow">Key words</span><div class="hotvocab">${t.vocab.map(([w,pt])=>`<span><b>${esc(w)}</b><small>${esc(pt)}</small></span>`).join("")}</div></section>
         <section class="panel"><span class="eyebrow">Think about</span>${qlist}<div class="hotmot"><b>Agree or disagree?</b> ${esc(t.mot)}</div></section>
         ${qrPanel("hot-"+t.id,"Read on your phone","Scan to read this text on your own phone.")}</div></div>`;
   if(s.phase==="ready")return `${spot(s.who,"Get ready","The text is gone. Now it's all you")}
     ${card(`<div class="hotmot"><b>Agree or disagree?</b> ${esc(t.mot)}</div>${qlist}`)}
     <section class="panel"><span class="eyebrow">Rules</span><p>Speak for <b>${fmt(s.talk)}</b> without stopping. Give your opinion, reasons and an example. If you get stuck, use a filler phrase. Don't switch to Portuguese.</p></section>
     <div class="actions"><button class="btn" data-g="read">← Read again</button><span class="spacer"></span><button class="btn play big" data-g="speak">Go! Speak ${fmt(s.talk)} ›</button></div>`;
   if(s.phase==="speak")return `${spot(s.who,"Speak without stopping",esc(t.title))}
     ${card(qlist)}
     <div class="controls">${ringHTML()}<section class="panel scoring"><div class="hotpauses"><span class="disp">${s.pauses}</span><span>pause${s.pauses===1?"":"s"}</span></div>
       <div class="bigbtns"><button class="btn bad" data-g="pause">Paused / Portuguese</button><button class="btn" data-g="unpause" ${s.pauses?"":"disabled"}>Undo</button><button class="btn" data-g="giveup">Stop</button></div>
       <span class="hint">Tap when the speaker stops for more than 3 seconds or uses Portuguese. Space bar = pause the clock.</span></section></div>
     <section class="panel"><div class="hotlang">${[["Start",HOT_LANG.start],["Connect",HOT_LANG.link],["If you get stuck",HOT_LANG.fill]].map(([h,l])=>`<div><span class="eyebrow">${h}</span><div class="lang" style="--tc:${t.c}">${l.map(x=>`<span>${esc(x)}</span>`).join("")}</div></div>`).join("")}</div></section>`;
   if(s.phase==="done")return `${spot(s.who,"Result",esc(t.title))}
     <div class="banner"><span class="disp">${s.res.n?"+"+s.res.n:"0"}</span><span><b>${esc(s.res.t1)}</b> · ${esc(s.res.t2)}</span></div>
     <section class="panel"><span class="eyebrow">Follow-up questions for the class</span>${qlist}<span class="hint">Ask one, and let the speaker answer freely. Note good expressions and errors in Language to review.</span></section>
     <div class="actions"><button class="btn" data-g="retry">Try again</button><span class="spacer"></span><button class="btn play" data-g="next">${S.soloOn?"New topic":"Next speaker"} ›</button></div>`;
   return ""},
 active(){return [S.gs.who]},
 space(){const s=S.gs;if(s.phase==="spin")GM.hot.act("spin");else if(s.phase==="read"||s.phase==="speak")toggleTimer()}};
function studentHot(id){const t=hotOf(id);if(!t)return `<section class="panel"><p>This link is not valid. Ask your teacher for a new one.</p></section>`;
  return `<div class="hud"><span class="tag">Hot Topics · ${esc(t.cat)}</span><span class="tag">Read, then speak</span></div>
  <article class="qcard hotcard" style="--tc:${t.c}"><div class="qbody"><div class="hothead">${glyph(t.e,"md",t.c)}<p class="question">${esc(t.title)}</p></div><div class="hotbrief">${t.brief.map(p=>`<p>${esc(p)}</p>`).join("")}</div></div></article>
  <section class="panel"><span class="eyebrow">Key words</span><div class="hotvocab">${t.vocab.map(([w,pt])=>`<span><b>${esc(w)}</b><small>${esc(pt)}</small></span>`).join("")}</div></section>
  <section class="panel"><span class="eyebrow">Think about</span><ol class="hotqs">${t.qs.map(q=>`<li>${esc(q)}</li>`).join("")}</ol><div class="hotmot"><b>Agree or disagree?</b> ${esc(t.mot)}</div></section>`}

GAME_LIST.splice(2,0,KARAOKE,...GOAL_GAMES,...NEW_GAMES,...V6_GAMES);
GAME_LIST.unshift(HOT_GAME);
const GM=Object.fromEntries(GAME_LIST.map(g=>[g.id,g]));

/* conversation games: hooks */
function ofAct(a){if(a==="start"){if(!S.topics.length){toast("Choose at least one topic");return}startSession()}}
function ofAfter(){if(S.mode==="board")paintDie(S.board.lastRoll||5)}
function ofActive(){const t=S.turn;return t?[t.answerer,t.asker]:[]}
function ofSpace(){const t=S.turn;if(!t)return;if(t.phase==="talk")toggleTimer();else if(t.phase==="spin")spin();else if(t.phase==="roll")roll()}
function ofOptions(){
  return `${TH[S.theme]?`<div class="banner">${glyph(TH[S.theme].e,"md",TH[S.theme].c)}<span>Area on: ${esc(TH[S.theme].n)}. The cards come from this area, in clear B1-level English. The topics below are not used.</span></div>`:""}<section class="panel field"><h2>Who asks whom</h2>
    <div class="modes">${modeTile("inter","pairs",S.inter,miniPair,"Face-off","One asks, one answers. Pairs rotate fairly.")}${modeTile("inter","hot",S.inter,miniHot,"Hot seat","One answers, everyone asks a follow-up.")}</div></section>
  <section class="panel field" style="gap:16px">
    <div class="field"><h2>Time per turn</h2>${pills("timer",[{v:60,t:"1:00"},{v:90,t:"1:30"},{v:120,t:"2:00"},{v:180,t:"3:00"},{v:0,t:"No limit"}],S.timer)}</div>
    <div class="field"><h2>Topics</h2><div class="pills">${Object.keys(TOPICS).map(k=>`<button type="button" class="pill" data-topic="${k}" aria-pressed="${S.topics.includes(k)}">${TOPICS[k]}</button>`).join("")}</div></div>
  </section>`;
}

/* ---------- render ---------- */
function render(){beforePaint();renderCore();afterPaint()}
function renderCore(){
  if(STUDENT){renderStudent();return}
  ensurePlayers();
  ["hub","game","summary"].forEach(id=>$("#"+id).hidden=S.screen!==id);
  topo();
  if(S.screen==="hub") renderHub();
  if(S.screen==="game") renderGame();
  if(S.screen==="summary") renderSummary();
}

function pills(name,opts,val){return `<div class="pills" role="group">`+opts.map(o=>`<button type="button" class="pill" data-set="${name}" data-val="${o.v}" aria-pressed="${String(o.v)===String(val)}">${o.t}${o.s?`<small>${o.s}</small>`:""}</button>`).join("")+`</div>`}
function modeTile(name,v,val,ill,title,sub){return `<button type="button" class="mode" data-set="${name}" data-val="${v}" aria-pressed="${v===val}"><span class="ill">${ill}</span><b>${title}</b><small>${sub}</small></button>`}
const miniPair=`<span style="display:flex;align-items:center;gap:6px"><span class="av" style="--pc:#FF5FA2">A</span><span class="vs" style="width:30px;height:30px;font-size:11px">VS</span><span class="av" style="--pc:#4F9DFF">B</span></span>`;
const miniHot=`<span style="position:relative;width:86px;height:64px;display:block"><span class="av" style="--pc:#FF7A2F;position:absolute;left:28px;top:16px">C</span><span class="av" style="--pc:#4F9DFF;position:absolute;left:0;top:0;width:24px;height:24px;font-size:11px">A</span><span class="av" style="--pc:#2ED3A0;position:absolute;right:0;top:0;width:24px;height:24px;font-size:11px">B</span><span class="av" style="--pc:#FFC93C;position:absolute;left:4px;bottom:0;width:24px;height:24px;font-size:11px">D</span><span class="av" style="--pc:#E4CB91;position:absolute;right:4px;bottom:0;width:24px;height:24px;font-size:11px">E</span></span>`;

function leaderRows(active=[]){const P=S.players,rank=idx().sort((a,b)=>P[b].pts-P[a].pts||P[a].name.localeCompare(P[b].name));
  return `<div class="rows">${rank.map((i,r)=>`<div class="row${active.includes(i)?" on":""}" data-pid="${i}"><span class="rk">${r+1}</span>${av(i)}<span class="pn"><b>${esc(P[i].name)}</b><small>${P[i].answered} answered · ${P[i].asked} asked · ${fmt(P[i].talk)}</small></span><span class="pt"><span class="coin"></span>${P[i].pts}</span></div>`).join("")}</div>`}

function openGame(id,force){
  stopAll(); ensurePlayers();
  const g=GM[id];
  if(force||!(S.gs&&S.gs.id===id&&S.game===id&&S.gs.np===S.players.length)){S.gs={id,np:S.players.length,phase:"intro"};if(g.init)g.init()}
  S.game=id; S.screen="game"; if(g.open) g.open();
  save(); render(); window.scrollTo(0,0);
}
function renderGame(){
  const g=GM[S.game], s=S.gs;
  const stage=s.phase==="intro"?intro(g):g.stage();
  const P=S.players, active=s.phase==="intro"?[]:(g.active?g.active():[]);
  const rail=`<section class="panel"><h3>Leaderboard <small>COINS</small></h3>${leaderRows(active)}</section>
    <section class="panel"><h3>Language to review <small>${S.notes.length} NOTES</small></h3>
      <form class="noteform" id="noteForm" autocomplete="off">
        <select id="noteWho" aria-label="Student">${P.map((p,i)=>`<option value="${i}" ${i===active[0]?"selected":""}>${esc(p.name)}</option>`).join("")}<option value="-1">Whole group</option></select>
        <div class="line"><input id="noteText" placeholder="I am agree → I agree" aria-label="Note"><button class="btn" type="submit">Add</button></div>
      </form>
      <div class="notes">${S.notes.length?S.notes.slice().reverse().map(nt=>`<div class="note"><span><b>${nt.p>=0&&P[nt.p]?esc(P[nt.p].name):"Group"}</b> · ${esc(nt.text)}</span><button type="button" data-delnote="${nt.id}" aria-label="Delete note">×</button></div>`).join(""):`<p class="empty">Note errors and good expressions while they talk. Review together at the end, without breaking the flow.</p>`}</div>
    </section>`;
  $("#game").innerHTML=`<div class="play-grid${s.phase==="intro"?" so":""}"><div class="stage">${stage}</div><aside class="rail">${rail}</aside></div>`;
  if(s.phase!=="intro"&&g.after) g.after();
  paintClock(); renderQRs();
}

function wheelSVG(){
  const R=100, p=(a,r)=>`${(r*Math.sin(a*Math.PI/180)).toFixed(2)} ${(-r*Math.cos(a*Math.PI/180)).toFixed(2)}`;
  const segs=WHEEL.map((k,i)=>{const s=i*60,e=s+60,m=s+30;
    return `<path d="M0 0L${p(s,R)}A${R} ${R} 0 0 1 ${p(e,R)}Z" fill="url(#g-${k})" stroke="#0a1536" stroke-width="2"/>
      <g transform="rotate(${m}) translate(0 -66)"><g style="color:#0a1536"><use href="#i-${k}" x="-11" y="-11" width="22" height="22"/></g>
      <text y="22" text-anchor="middle" font-family="Albert Sans, sans-serif" font-weight="650" font-size="10" fill="#0a1536">${TYPES[k].label.toUpperCase()}</text></g>`}).join("");
  const grads=WHEEL.map(k=>`<radialGradient id="g-${k}" cx="0" cy="0" r="100" gradientUnits="userSpaceOnUse"><stop offset=".25" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" style="stop-color:var(--t-${k})"/><stop offset="1" style="stop-color:var(--t-${k})"/></radialGradient>`).join("");
  const dots=Array.from({length:24},(_,i)=>`<circle cx="${(112*Math.sin(i*15*Math.PI/180)).toFixed(2)}" cy="${(-112*Math.cos(i*15*Math.PI/180)).toFixed(2)}" r="3" fill="#F7F2E8" opacity="${i%2?.45:.95}"/>`).join("");
  return `<svg viewBox="-125 -132 250 257" role="img" aria-label="Task wheel"><defs>${grads}<linearGradient id="rim" x1="0" y1="-1" x2="0" y2="1"><stop offset="0" stop-color="#a8c6ff"/><stop offset="1" stop-color="#2a5df0"/></linearGradient></defs>
    <circle r="120" fill="url(#rim)"/><circle r="104" fill="#0a1536"/>${dots}
    <g id="wheelRot" style="transform:rotate(${S.wheelRot||0}deg)">${segs}</g>
    <path d="M-13 -128H13L0 -104Z" fill="#F7F2E8" stroke="#6aa2ff" stroke-width="3" stroke-linejoin="round"/></svg>`;
}
function trackSVG(){
  const t=S.turn;
  const nodes=BOARD.map((k,i)=>{const n=NODES[i], big=k==="start"||k==="finish", r=big?40:32, ic=big?34:26, here=t&&t.square===i&&t.phase==="talk";
    return `<g><circle cx="${n.x}" cy="${n.y}" r="${r+6}" fill="#0a1536"/><circle class="${here?"node-here":""}" cx="${n.x}" cy="${n.y}" r="${r}" style="fill:var(--t-${k})" stroke="${here?"#fff":"rgba(255,255,255,.35)"}" stroke-width="${here?5:2}"/>
      <circle cx="${n.x-r*.3}" cy="${n.y-r*.35}" r="${r*.35}" fill="#fff" opacity=".22"/>
      <g style="color:#0a1536"><use href="#i-${k}" x="${n.x-ic/2}" y="${n.y-ic/2}" width="${ic}" height="${ic}"/></g>
      <text class="nlab" x="${n.x}" y="${n.y+r+24}" text-anchor="middle">${k==="start"?"START":k==="finish"?"FINISH":TYPES[k].label}</text></g>`}).join("");
  const groups={}; S.board.pos.forEach((p,i)=>(groups[p]=groups[p]||[]).push(i));
  const pawns=S.players.map((pl,i)=>{const p=S.board.pos[i]||0,g=groups[p]||[i],k=g.indexOf(i),m=g.length,n=NODES[p];
    const ang=m>1?(k/m)*Math.PI*2-Math.PI/2:0, rr=m>1?30:0, x=n.x+rr*Math.cos(ang), y=n.y-6+rr*Math.sin(ang)-(m>1?0:30);
    const cur=i===S.board.cur;
    return {cur,h:`<g class="pawn" id="pawn${i}" style="transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px)"><ellipse cx="0" cy="22" rx="14" ry="4" fill="#000" opacity=".35"/><circle r="${cur?19:16}" fill="${pc(i)}" stroke="${cur?"#fff":"#0a1536"}" stroke-width="${cur?4:3}"/><circle cx="-5" cy="-6" r="5" fill="#fff" opacity=".45"/><text y="5" text-anchor="middle">${esc(ini(pl.name))}</text></g>`}});
  pawns.sort((a,b)=>a.cur-b.cur);
  return `<svg class="track" viewBox="0 30 1000 625" role="img" aria-label="Game track">
    <path d="${TRACK}" fill="none" stroke="#050F24" stroke-width="66" stroke-linecap="round"/>
    <path d="${TRACK}" fill="none" stroke="#dbe6ff" stroke-width="48" stroke-dasharray="30 7" opacity=".92"/>
    ${nodes}${pawns.map(p=>p.h).join("")}</svg>`;
}
function ofStage(){
  const t=S.turn, P=S.players, board=S.mode==="board";
  if(!t) return "";
  let stage=`<div class="hud"><span class="tag">Turn ${S.round+1}</span><span class="tag">${S.timer?fmt(S.timer)+" per turn":"No time limit"}${S.inter==="hot"?" · Hot seat":""}</span></div>`;
  const versus=()=>`<section class="panel versus">
      <div class="side">${t.asker>=0?av(t.asker,"lg"):`<span class="av lg" style="--pc:var(--t-hot)">${icon("hot",28)}</span>`}<div class="who"><span class="role">Asks</span><span class="nm">${t.asker>=0?esc(P[t.asker].name):"Everyone"}</span></div></div>
      <span class="vs">VS</span>
      <div class="side r">${av(t.answerer,"lg")}<div class="who"><span class="role">Answers</span><span class="nm">${esc(P[t.answerer].name)}</span></div></div></section>`;
  if(board){
    const cur=P[S.board.cur];
    stage+=`<section class="panel trackbox">${trackSVG()}
      <div class="dicebar"><div class="die" id="die" aria-hidden="true">${"<i></i>".repeat(9)}</div>
      ${t.phase==="roll"?`<div class="rollmsg">${esc(cur.name)}, <span class="grad">roll the die</span></div><button class="btn play" id="rollBtn" data-act="roll">Roll</button>`
        :`<div class="rollmsg" style="font-size:22px">${esc(P[t.answerer].name)} rolled ${S.board.lastRoll} · stop ${t.square}</div>`}</div></section>`;
    if(S.board.justWon) stage+=`<div class="banner"><span class="disp">Finish!</span><span>${esc(P[S.board.winner].name)} wins the race (+3 coins). Answer this last card, then the results open.</span></div>`;
  }
  if(t.phase==="spin"){
    stage+=versus()+`<section class="panel spinbox">
      <div class="spin-copy"><span class="eyebrow">${esc(P[t.answerer].name)}'s turn</span><h2 class="disp"><span class="grad">Spin</span> to reveal the task</h2>
        <p>The wheel picks the type of conversation. The card appears right after.</p>
        <div class="legend">${WHEEL.filter(k=>S.inter!=="hot"||k!=="roleplay").map(k=>`<span style="--tc:var(--t-${k})"><i></i>${TYPES[k].label}</span>`).join("")}</div></div>
      <div class="wheelwrap">${wheelSVG()}<button class="hub" id="spinBtn" data-act="spin">Spin</button></div></section>`;
  }
  if(t.phase==="talk"){
    const c=BANK[t.card], ty=tx(t.type), hx=tx("hot"), k=t.hot?"hot":t.type, how=t.hot?hx.how:ty.how;
    const askerName=t.asker>=0?esc(P[t.asker].name):"the group";
    stage+=versus()+`
    <article class="qcard" style="--tc:var(--t-${k})">
      <svg class="deco" aria-hidden="true"><use href="#i-${k}"/></svg>
      <div class="qhead"><span class="tbadge">${icon(k)}${t.hot?"Hot seat · ":""}${ty.label}</span><span class="topic">${TOPICS[c.t]||themeName(c.t.slice(3))}</span>${c.pt?`<button type="button" class="ptbtn" data-act="pt" aria-pressed="${!!S.showPT}">PT</button>`:""}<span class="lvl">${LVC[c.l]||"Theme"}</span></div>
      <div class="qbody">
        <p class="question">${esc(c.q)}</p>${c.pt&&S.showPT?`<p class="ptline">${esc(c.pt)}</p>`:""}
        <p class="how">${how}</p>
        <div class="qcols">
          <div><span class="eyebrow">Follow-ups for ${askerName}</span><ul><li>${esc(c.f)}</li>${ty.fu.slice(0,2).map(f=>`<li>${esc(f)}</li>`).join("")}</ul></div>
          <div><span class="eyebrow">Power phrases</span><div class="lang">${(t.hot?hx.lang.slice(0,2).concat(ty.lang.slice(0,2)):ty.lang).map(l=>`<span>${esc(l)}</span>`).join("")}</div></div>
        </div>
      </div>
    </article>
    <div class="controls">${ringHTML()}
      <section class="panel scoring"><span class="eyebrow">Award coins · tap to give 1</span>
        <div class="marks">${MARKS.filter(m=>m.who==="a"||t.asker>=0).map(m=>`<button type="button" class="mark" data-mark="${m.k}" aria-pressed="${!!t.marks[m.k]}"><span class="coin c"></span><span><b>${m.label}</b><small>${m.who==="q"?esc(P[t.asker].name):m.sub}</small></span></button>`).join("")}</div></section>
    </div>
    <div class="actions">${board?"":`<button class="btn" data-act="skip">Different card</button>`}<span class="spacer"></span><button class="btn play" data-act="next">${board&&S.board.justWon?"See results":"Next turn"} ›</button></div>`;
  }
  return stage;
}

function summaryText(){
  const P=S.players, rank=idx().sort((a,b)=>P[b].pts-P[a].pts);
  let s=`CLASS REVIEW (level ${S.level})\n\nRESULTS\n`;
  rank.forEach((i,r)=>s+=`${r+1}. ${P[i].name} – ${P[i].pts} coins · answered ${P[i].answered} · asked ${P[i].asked} · speaking ${fmt(P[i].talk)}\n`);
  s+=`\nLANGUAGE TO REVIEW\n`;
  if(!S.notes.length) s+="(none)\n";
  [-1,...idx()].forEach(i=>{const ns=S.notes.filter(n=>n.p===i); if(ns.length){s+=`\n${i<0?"Group":P[i].name}\n`;ns.forEach(n=>s+=`- ${n.text}\n`)}});
  return s;
}
function renderSummary(){
  const P=S.players, rank=idx().sort((a,b)=>P[b].pts-P[a].pts||P[b].talk-P[a].talk);
  const maxTalk=Math.max(1,...P.map(p=>p.talk)), total=P.reduce((a,p)=>a+p.pts,0);
  const groups=[-1,...idx()].map(i=>({i,ns:S.notes.filter(n=>n.p===i)})).filter(g=>g.ns.length);
  const podOrder=[1,0,2].filter(k=>k<rank.length);
  const canResume=S.game&&S.gs&&S.gs.phase!=="intro";
  $("#summary").innerHTML=`
  <div class="sum-head"><div><h1 class="disp">${total?`<span class="grad">${esc(P[rank[0]].name)}</span> leads the class`:"No coins yet"}</h1></div>
    <div class="top-actions"><button class="btn" data-act="copy">Copy review</button>${S.game==="track"&&S.board.winner>=0?`<button class="btn" data-act="keepCards">Keep talking: wheel</button>`:canResume?`<button class="btn" data-act="resume">Back to ${esc(GM[S.game].name)}</button>`:""}</div></div>
  <section class="panel"><div class="podium">${podOrder.map(k=>{const i=rank[k];return `<div class="pod p${k+1}">${av(i,"lg")}<span class="nm">${esc(P[i].name)}</span><span class="pt"><span class="coin"></span>${P[i].pts}</span><div class="blk">${k+1}</div></div>`}).join("")}</div></section>
  <div class="sum-grid">
    <section class="panel"><h3 class="disp" style="font-size:26px">Full table</h3>
      <div class="tablewrap"><table><thead><tr><th>#</th><th>Player</th><th class="num">Coins</th><th class="num">Answered</th><th class="num">Asked</th><th>Speaking time</th></tr></thead>
      <tbody>${rank.map((i,r)=>`<tr><td>${r+1}</td><td><span style="display:inline-flex;align-items:center;gap:8px">${av(i)}${esc(P[i].name)}</span></td><td class="num"><b>${P[i].pts}</b></td><td class="num">${P[i].answered}</td><td class="num">${P[i].asked}</td><td><div style="display:flex;gap:8px;align-items:center"><span style="min-width:3.5ch;font-variant-numeric:tabular-nums">${fmt(P[i].talk)}</span><div class="bar"><i style="width:${Math.round(P[i].talk/maxTalk*100)}%"></i></div></div></td></tr>`).join("")}</tbody></table></div>
      <p class="hint">Answered, asked and speaking time come from Spin the Wheel, The Track and Mystery Guess. Coins come from every game.</p>
    </section>
    <section class="panel review"><h3 class="disp" style="font-size:26px">Language to review</h3>
      ${groups.length?groups.map(g=>`<div><h4>${g.i<0?"Whole group":esc(P[g.i].name)}</h4><ul>${g.ns.map(n=>`<li>${esc(n.text)}</li>`).join("")}</ul></div>`).join(""):`<p class="empty">No notes taken yet.</p>`}
    </section>
  </div>`;
}

/* ---------- events ---------- */
let confirmReset=0;
document.addEventListener("click",e=>{
  if(e.target.id==="turma"){S.sheet=0;save();render();return}
  const fl=e.target.closest("[data-flip]");
  if(fl&&!e.target.closest("a")){if(STUDENT)studentAct("dflip",{});else if(S.game==="cards")GM.cards.act("flip");return}
  const b=e.target.closest("button"); if(!b) return;
  if(b.dataset.copy){copyText(b.dataset.copy);return}
  if(STUDENT){if(b.dataset.sact)studentAct(b.dataset.sact,b.dataset);return}
  if(b.dataset.peek!==undefined&&e.detail===0){b.classList.toggle("show");return}
  if(b.dataset.open){openGame(b.dataset.open);return}
  if(b.dataset.tab){S.tab=b.dataset.tab;S.sheet=0;S.topic=null;S.tview=null;S.gview=null;save();render();return}
  if(b.dataset.goalview){S.gview=b.dataset.goalview;save();render();window.scrollTo(0,0);return}
  if(b.dataset.solo!==undefined){const on=b.dataset.solo==="1";
    if(on&&!S.soloOn){S.groupNames=S.names.slice();S.names=[S.names[0]||"Student","Teacher"]}
    if(!on&&S.soloOn){S.names=S.groupNames&&S.groupNames.length>1?S.groupNames:[S.names[0],"Bruno","Carla","Diego"]}
    S.soloOn=on;stopAll();S.gs=null;save();render();toast(on?"One-to-one: you play as Teacher":"Group class");return}
  if(b.dataset.themeview){S.tview=b.dataset.themeview;save();render();window.scrollTo(0,0);return}
  if(b.dataset.themego){themeGo(b.dataset.themego);return}
  if(b.dataset.themeon){S.theme=b.dataset.themeon;save();render();toast(`Area on: ${esc(TH[S.theme].n)}`);return}
  if(b.dataset.topic2){S.topic=b.dataset.topic2;save();render();window.scrollTo(0,0);return}
  if(b.dataset.topicgo){topicGo(b.dataset.topicgo);return}
  if(b.dataset.deckopen){S.fdeck=b.dataset.deckopen;openGame("cards",true);GM.cards.act("start");return}
  if(b.dataset.filter){S.filter=b.dataset.filter;save();render();return}
  if(b.dataset.g){const g=GM[S.game];if(g&&g.act)g.act(b.dataset.g,b.dataset,b);return}
  if(b.dataset.set){let v=b.dataset.val; if(b.dataset.set==="timer") v=+v; S[b.dataset.set]=v; save(); render(); return}
  if(b.dataset.topic){const k=b.dataset.topic; S.topics=S.topics.includes(k)?S.topics.filter(x=>x!==k):S.topics.concat(k); save(); render(); return}
  if(b.dataset.mark){const k=b.dataset.mark; S.turn.marks[k]=!S.turn.marks[k]; b.setAttribute("aria-pressed",S.turn.marks[k]); save(); return}
  if(b.dataset.delnote){S.notes=S.notes.filter(n=>String(n.id)!==b.dataset.delnote); save(); render(); return}
  if(b.dataset.nv){S.level=b.dataset.nv;save();render();return}
  const a=b.dataset.act; if(!a) return;
  if(acoes(a,b))return;
  if(a==="plus"&&S.names.length<16){S.names.push(DEFAULT_NAMES[S.names.length]||("Player "+(S.names.length+1)));save();render();$("#name"+(S.names.length-1)).focus()}
  if(a==="minus"&&S.names.length>2){S.names.pop();save();render()}
  if(a==="next") commitTurn();
  if(a==="skip") skipCard();
  if(a==="spin") spin();
  if(a==="roll") roll();
  if(a==="pt"){S.showPT=!S.showPT;save();render()}
  if(a==="timer") toggleTimer();
  if(a==="treset") resetTimer(T.limit,T.onEnd);
  if(a==="goalback"){S.gview=null;save();render();return}
  if(a==="themeback"){S.tview=null;save();render();return}
  if(a==="cleartheme"){S.theme="";save();render();toast("Area off: general topics");return}
  if(a==="topicback"){S.topic=null;save();render();return}
  if(a==="hub"){stopAll();S.screen="hub";save();render();window.scrollTo(0,0)}
  if(a==="toSummary"){stopAll();S.screen="summary";save();render();window.scrollTo(0,0)}
  if(a==="resume"){S.screen="game";save();render()}
  if(a==="keepCards"){S.mode="cards";S.board.justWon=false;S.game="wheel";S.gs={id:"wheel",np:S.players.length,phase:"play"};S.screen="game";newCardsTurn();save();render()}
  if(a==="newclass"){
    if(Date.now()-confirmReset>3000){confirmReset=Date.now();b.textContent="Tap again to reset";return}
    stopAll(); S=fresh(S); save(); render();
  }
  if(a==="copy"){const txt=summaryText();
    try{navigator.clipboard.writeText(txt).then(()=>toast("Review copied"),()=>fallbackCopy(txt))}catch(err){fallbackCopy(txt)}}
  if(a==="fs"){try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>toast("Full screen isn't available here"))}catch(err){toast("Full screen isn't available here")}}
});
function fallbackCopy(txt){const ta=document.createElement("textarea");ta.value=txt;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand("copy")}catch(e){}ta.remove();toast(ok?"Review copied":"Copy blocked. Select the text manually.")}
document.addEventListener("input",e=>{
  if(STUDENT){const t=e.target;if(t.dataset.sin!==undefined){const st=stopState();st.rounds[st.n].ans[+t.dataset.sin]=t.value;saveSS()}
    if(t.id==="snote"){SS.notes=SS.notes||{};SS.notes[STUDENT.arg]=t.value;saveSS()}return}
const i=e.target.dataset&&e.target.dataset.name; if(i!==undefined){S.names[+i]=e.target.value;const avEl=e.target.previousElementSibling;if(avEl)avEl.textContent=ini(e.target.value||"?");save()}});
document.addEventListener("submit",e=>{
  if(e.target.id!=="noteForm") return; e.preventDefault();
  const txt=$("#noteText").value.trim(); if(!txt) return;
  S.notes.push({id:Date.now(),p:+$("#noteWho").value,text:txt}); save(); render(); $("#noteText").focus();
});
document.addEventListener("pointerdown",e=>{const p=e.target.closest("[data-peek]");if(p)p.classList.add("show")});
["pointerup","pointercancel"].forEach(t=>document.addEventListener(t,()=>document.querySelectorAll(".peek.show").forEach(p=>p.classList.remove("show"))));
document.addEventListener("contextmenu",e=>{if(e.target.closest("[data-peek]"))e.preventDefault()});
document.addEventListener("keydown",e=>{
  const fl=e.target.closest&&e.target.closest("[data-flip]");
  if(fl&&(e.key==="Enter"||e.key===" ")){e.preventDefault();if(STUDENT)studentAct("dflip",{});else GM.cards.act("flip");return}
  if(STUDENT){if(e.key==="Enter"&&e.target.id==="gin"){e.preventDefault();studentAct("gcheck",{})}
    if(e.key==="Enter"&&e.target.id==="win"){e.preventDefault();studentAct("wcheck",{})}
    if(STUDENT.kind==="deck"&&!e.target.matches("input,textarea")){if(e.key==="ArrowRight")studentAct("dnext",{});if(e.key==="ArrowLeft")studentAct("dprev",{})}
    return}
  if(S.screen==="game"&&S.game==="cards"&&S.gs.phase==="play"&&!e.target.matches("input,select,textarea")){if(e.key==="ArrowRight"){GM.cards.act("next");return}if(e.key==="ArrowLeft"){GM.cards.act("prev");return}}
  if(S.screen==="game"&&S.game==="hangman"&&S.gs.phase==="play"&&!S.gs.end&&/^[a-z]$/i.test(e.key)&&!e.ctrlKey&&!e.metaKey&&!e.target.matches("input,select,textarea")){GM.hangman.act("key",{k:e.key.toUpperCase()});return}
  if(S.screen!=="game"||e.target.matches("input,select,textarea")) return;
  const g=GM[S.game];
  if(e.code==="Space"&&!e.target.closest("button")&&S.gs&&S.gs.phase!=="intro"&&g.space){e.preventDefault();g.space()}
});

(function(P){if(!P)return;const alvo={BB,JAM,HP,FIX,TT,OPEN,SW,CONN,MQ,MQ_HELP,QZ,WO,DM,HM,CASES,CASE_LANG,SCENE_LANG,RAPID,SHADOW,TWISTERS,UPGRADE,STRETCH,WHATIF,CREATIVE_LANG,K_LANG};
  Object.keys(alvo).forEach(k=>{if(P[k])alvo[k].C=P[k]});STOP_CATS.c=P.HP_CATS;
  P.RAW.forEach(([t,k,q,f])=>BANK.push({id:BANK.length,t,k,l:6,q,f}));Object.assign(GT,P.GT);Object.assign(RULES,P.RULES);
  Object.assign(REL,{inv:["story","debate"],mixc:["whatif","story"],subj:["debate","thisthat"],spec:["cases","mystery"],cleft:["debate","jam"],part:["story","stretch"]})})(window.EBG_PC);
if(S.screen==="game"&&!(S.game&&GM[S.game]))S.screen="hub";
window.addEventListener("hashchange",()=>location.reload());
render();

