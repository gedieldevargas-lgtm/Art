"""Slides das aulas do Tracker, na ordem (M2A1, M2A2, M3A1...). Visual da aula-piloto (slides_lib).
Uso: python3 tracker.py            -> gera todas as aulas definidas em AULAS
     python3 tracker.py M2A1 M3A1  -> só essas"""
import os, sys
import slides_lib as L
from slides_lib import X0, LARG, BRANCO, CINZA, CLARO, AZUL, ROXO, VERDE, VERM, BORDA, PP_ALIGN, Pt, cor, CORPO

OUT = os.path.join(L.AQ, 'pptx'); os.makedirs(OUT, exist_ok=True)
BGS = ['bg-glow', 'bg-glow2']
_n = [0]
def bg(): _n[0] += 1; return BGS[_n[0] % 2]

# ---------------- componentes
def capa(rot, t1, t2, em):
    s = L.novo('bg-azul')
    L.txt(s, X0, 1.0, LARG, 0.5, rot, 20, CLARO, True)
    L.txt(s, X0, 1.6, LARG, 2.8, t1, 66 if t1.count('\n') < 2 else 46, BRANCO, fonte=L.TIT)
    L.txt(s, X0, 4.5 if t1.count('\n') < 2 else 5.0, LARG, 1.0, t2, 30, BRANCO)
    L.img(s, em, X0 + 6.6, 0.55, 1.3, False)
    L.txt(s, X0, 6.5, LARG, 0.5, 'englishbygediel', 18, CINZA)

def secao(rot, t, texto, em, fundo='bg-azul'):
    s = L.novo(fundo)
    L.txt(s, X0, 1.5, LARG, 0.5, rot, 20, CLARO, True)
    L.txt(s, X0, 2.1, LARG, 2.4, t, 58, BRANCO, fonte=L.TIT)
    L.txt(s, X0, 4.6, LARG, 1.6, texto, 26, BRANCO, anim=True)
    L.img(s, em, X0 + 6.6, 0.7, 1.3, False)

def lista(t, sub, em, linhas, dica=None):
    """linhas: (inglês com **destaque**, tradução)"""
    s = L.novo(bg()); L.titulo(s, t, sub, em)
    alt = min(1.02, 4.4 / len(linhas))
    for k, (en, pt) in enumerate(linhas):
        b = L.cartao(s, X0, 2.4 + k * alt, LARG, alt - 0.16, '', 20, al=PP_ALIGN.LEFT)
        p = b.text_frame.paragraphs[0]; L.runs(p, '   ' + en, 28, BRANCO, neg=True)
        r = p.add_run(); r.text = '     ' + pt; r.font.size = Pt(18); r.font.name = CORPO; r.font.color.rgb = cor(CINZA)
    if dica: L.txt(s, X0, 2.4 + len(linhas) * alt + 0.05, LARG, 0.9, dica, 20, CINZA, anim=True)

def cartoes(t, sub, em, itens, cols=2, tam=22):
    """itens: (cabeça, corpo) -> cartões de 2 linhas"""
    s = L.novo(bg()); L.titulo(s, t, sub, em)
    lin = (len(itens) + cols - 1) // cols; h = min(1.5, 4.6 / lin - 0.15); w = (LARG - (cols - 1) * 0.2) / cols
    for k, (a, b) in enumerate(itens):
        L.cartao(s, X0 + (k % cols) * (w + 0.2), 2.35 + (k // cols) * (h + 0.15), w, h, '**' + a + '**\n' + b, tam)

def contraste(t, sub, em, errado, certo, explic=None):
    s = L.novo(bg()); L.titulo(s, t, sub, em)
    L.cartao(s, X0, 2.4, LARG, 1.2, '❌  ' + errado, 26, VERM, 22, VERM)
    if explic: L.txt(s, X0, 3.75, LARG, 0.8, explic, 22, CINZA, anim=True, al=PP_ALIGN.CENTER)
    L.cartao(s, X0, 4.6, LARG, 1.2, '✅  ' + certo, 26, VERDE, 22, VERDE)

def som(t, ipa, como, palavras, em):
    s = L.novo(bg()); L.titulo(s, t, como, em)
    L.cartao(s, X0, 2.4, 2.6, 2.0, ipa, 60 if len(ipa) <= 4 else 38, AZUL, 90, None)
    for k, (w, pt) in enumerate(palavras):
        b = L.cartao(s, X0 + 2.9, 2.4 + k * 0.95, LARG - 2.9, 0.8, '', 20, al=PP_ALIGN.LEFT)
        p = b.text_frame.paragraphs[0]; L.runs(p, '   **' + w + '**', 30, BRANCO, neg=True)
        r = p.add_run(); r.text = '    ' + pt; r.font.size = Pt(18); r.font.name = CORPO; r.font.color.rgb = cor(CINZA)

def quiz(t, pergunta, ops, c, em='🤔'):
    s = L.novo(bg()); L.titulo(s, t, 'Pense e responda antes de eu revelar', em)
    L.txt(s, X0, 2.3, LARG, 1.0, pergunta, 28, BRANCO, neg=True)
    for k, o in enumerate(ops):
        L.cartao(s, X0, 3.5 + k * 1.0, LARG, 0.82, o, 24, anim=False)
    L.cartao(s, X0, 3.5 + c * 1.0, LARG, 0.82, '✅  ' + ops[c], 24, '0E3B2E', 100, VERDE)

def frases(t, sub, em, lst):
    s = L.novo(bg()); L.titulo(s, t, sub, em)
    for k, f in enumerate(lst):
        L.txt(s, X0, 2.3 + k * 0.75, LARG, 0.7, f, 30, BRANCO, anim=True)

def suavez(sub, linhas, cta, em='⏸️'):
    s = L.novo('bg-azul'); L.titulo(s, 'Sua vez!', sub, em)
    alt = min(0.7, 3.9 / len(linhas))
    for k, t in enumerate(linhas):
        L.cartao(s, X0, 2.25 + k * alt, LARG, alt - 0.1, '   ' + t, 24, al=PP_ALIGN.LEFT, anim=False)
    L.cartao(s, X0, 6.3, LARG, 0.75, cta, 22, AZUL, 35, AZUL)

def video(t, sub, em, nome, legenda):
    s = L.novo(bg()); L.titulo(s, t, sub, em); L.video(s, nome, X0, 2.4, LARG, legenda, 4.0)

MURAL = '🎥  Grave e publique no **mural** (link na descrição)'

# ---------------- aulas, na ordem do Tracker
def M2A1():
    capa('MÓDULO 2 · AULA 1', 'Você aprende\ndiferente', '— e isso é um **dom**', '💎')
    secao('A PERGUNTA', 'Por que um\ntrava e outro não?', 'Dois alunos estudam igual. Um avança, o outro trava.\nNão é preguiça: cada cérebro tem um **caminho preferido**.', '🧠')
    cartoes('As inteligências', 'Howard Gardner (Harvard): não existe uma inteligência só', '🔺', [
        ('🎵 Musical', 'ritmo e som'), ('📖 Linguística', 'palavras'), ('🧮 Lógica', 'padrões e regras'),
        ('🏃 Corporal', 'movimento'), ('🎨 Visual', 'imagens e cores'), ('🤝 Interpessoal', 'pessoas'),
        ('🧘 Intrapessoal', 'olhar pra dentro'), ('🌿 Naturalista', 'categorias'), ('🙏 Existencial', 'propósito')], cols=3, tam=20)
    cartoes('Cada perfil, um caminho', 'Parte 1', '🎧', [
        ('🎵 Musical', 'Uma música por semana, com letra.\nShadowing: repita no mesmo ritmo.'),
        ('📖 Linguística', '3 frases por dia no diário.\nLeia textos curtos em voz alta.'),
        ('🧮 Lógica', 'Tabela de verbos e tempos.\nQuizzes até gabaritar.'),
        ('🏃 Corporal', 'Encene diálogos em voz alta.\nShadowing andando.')], cols=1, tam=20)
    cartoes('Cada perfil, um caminho', 'Parte 2', '🎧', [
        ('🎨 Visual', 'Flashcards com imagem.\nSéries com legenda em inglês.'),
        ('🤝 Interpessoal', 'Entre nas lives e fale.\nEstude em dupla.'),
        ('🧘 Intrapessoal', 'Diário de metas em inglês.\nAutoavaliação toda semana.'),
        ('🌿 Naturalista  ·  🙏 Existencial', 'Vocabulário por categorias.\nTextos e músicas sobre propósito.')], cols=1, tam=20)
    contraste('Na prática', 'O mesmo conteúdo, caminhos diferentes', '💡',
              'Todo mundo estuda do mesmo jeito.', 'Musical? Use **músicas**. Corporal? **Escreva enquanto fala**.',
              'O conteúdo é o mesmo — o caminho muda.')
    secao('IMPORTANTE', 'Não é rótulo', 'Todo mundo tem um pouco de cada inteligência.\nSuas **2 mais fortes** viram a sua estratégia de estudo.', '🙌', 'bg-verde')
    lista('Como dizer isso em inglês', 'Frases da aula', '💬', [
        ('I learn **with music**.', 'Aprendo com música.'), ('I learn **by talking**.', 'Aprendo conversando.'),
        ('I learn **with images**.', 'Aprendo com imagens.'), ('I learn **by moving**.', 'Aprendo me movimentando.'),
        ('I like **rules and patterns**.', 'Gosto de regras e padrões.')])
    quiz('Quiz rápido', 'Quem é musical aprende melhor com…', ['tabelas', 'silêncio total', 'shadowing e música'], 2)
    quiz('Quiz rápido', 'Quem é interpessoal destrava…', ['decorando', 'conversando', 'sozinho'], 1)
    suavez('Faça o quiz do Prisma, pause o vídeo e diga em voz alta', [
        'My strongest intelligence is ________.', 'I learn with ________.', 'I learn by ________.', 'These are my two strengths: ____ and ____.'],
        MURAL)

def M2A2():
    capa('MÓDULO 2 · AULA 2', 'Seu plano,\nsua velocidade', 'Uma rotina que cabe na **sua** vida', '⏱️')
    contraste('O segredo', 'Constância vence intensidade', '🔁', '3 horas num domingo — e nada na semana.', '**20 minutos**, 3 vezes por semana.',
              'O cérebro aprende com repetição espaçada, não com maratona.')
    cartoes('As 4 peças do seu plano', 'Monte nessa ordem', '🧩', [
        ('📅 Frequência', 'Quantas vezes por semana\n(mínimo 3)'), ('🎯 Micro-meta', 'Uma coisa pequena\npor dia'),
        ('🔺 Seu perfil', 'O caminho que funciona\npra você (Prisma)'), ('🔁 Ciclo', '3 módulos de foco\nno primeiro ciclo')], cols=2)
    cartoes('Exemplo de semana', '3x por semana, 20 minutos', '🗓️', [
        ('Segunda', '🗣️ Vocabulário'), ('Quarta', '📐 Gramática'), ('Sexta', '🔁 Revisão')], cols=3, tam=24)
    cartoes('4 planos por perfil', 'Escolha o que parece com você', '🔺', [
        ('🎵 Musical', 'Músicas com letra + shadowing\nno carro ou com fone'), ('🎨 Visual', 'Flashcards com imagem +\nséries com legenda'),
        ('🤝 Interpessoal', 'Lives da comunidade +\nestudo em dupla'), ('🧮 Lógico', 'Tabelas de gramática +\nquizzes da área de membros')], cols=2, tam=20)
    cartoes('Micro-metas', 'Pequenas, diárias, possíveis', '✅', [
        ('5 palavras', 'novas por dia'), ('1 áudio', 'gravado falando'), ('1 música', 'por semana'), ('1 aula', 'assistida até o fim')], cols=2, tam=24)
    lista('Fale do seu plano em inglês', 'Frases da aula', '💬', [
        ('This is **my study plan**.', 'Este é meu plano de estudo.'), ('My focus **is** conversation.', 'Meu foco é conversação.'),
        ('I start **with** pronunciation.', 'Começo com pronúncia.'), ('I follow **my own order**.', 'Sigo minha própria ordem.'),
        ('My profile **is** musical.', 'Meu perfil é musical.')])
    suavez('Pause, preencha o checklist e diga seu plano em voz alta', [
        'This is my study plan.', 'My profile is ________.', 'My focus is ________.', 'I start with ________.', 'Dias: ____   Tempo: ____ min'], MURAL)

def M3A1():
    capa('MÓDULO 3 · AULA 1', 'Sons que sua\nboca nunca fez', 'Os sons do inglês que **não existem** em português', '👄')
    secao('POR QUE É DIFÍCIL', '44 sons\ncontra 33', 'O inglês tem cerca de **44 sons**; o português, cerca de **33**.\nOs que faltam, sua boca nunca treinou.', '🔊')
    som('TH surdo', '/θ/', 'Língua entre os dentes e sopre — sem voz', [('think', 'pensar'), ('three', 'três'), ('thank you', 'obrigado')], '😛')
    som('TH sonoro', '/ð/', 'Mesma posição — agora com voz (a garganta vibra)', [('this', 'isto'), ('the', 'o / a'), ('that', 'aquilo')], '🗣️')
    contraste('Cuidado!', 'O erro que muda a palavra', '⚠️', '**sink** (pia)  quando quer dizer pensar', '**think** (pensar) — língua entre os dentes',
              'Sem a língua pra fora, think vira sink.')
    som('O "é" bem aberto', '/æ/', 'Abra a boca como se fosse rir', [('cat', 'gato'), ('bad', 'ruim'), ('apple', 'maçã')], '😮')
    som('I curto x I longo', '/ɪ/ /iː/', 'Curto e relaxado  x  longo e sorrindo', [('sit  x  seat', 'sentar  x  assento'), ('ship  x  sheep', 'navio  x  ovelha')], '🐑')
    secao('DICA DE OURO', 'Use um\nespelho', 'No TH, a pontinha da língua **aparece** entre os dentes.\nSe não aparece, não é TH.', '🪞', 'bg-verde')
    frases('Repita comigo', 'Devagar primeiro, depois no ritmo normal', '🔁', [
        '**Th**ink about **th**is.', '**Th**ree **th**in **th**ings.', 'A sh**i**p, not a sh**ee**p.', '**Th**at is **th**e answer.', 'I **th**ink so.'])
    suavez('Pause, olhe no espelho e fale em voz alta', [
        'Think about this.', 'Three thin things.', 'A ship, not a sheep.', 'That is the answer.'], MURAL, '🪞')

def M3A2():
    capa('MÓDULO 3 · AULA 2', 'Os 3 sons que\nmais envergonham', 'H, R e L — os vilões do brasileiro', '😳')
    cartoes('Os três vilões', 'Hoje você vence os três', '🦹', [('H', 'aspirado — não é mudo'), ('R', 'americano — enrolado'), ('L', 'final — não vira U')], cols=3, tam=28)
    som('H aspirado', '/h/', 'Solte o ar, como quem embaça um vidro', [('he', 'ele'), ('hello', 'olá'), ('house', 'casa')], '🌬️')
    contraste('He ≠ E', 'Sem o H, a palavra some', '⚠️', '"**E** is my friend."', '"**He** is my friend." — com ar', 'O H do inglês se ouve.')
    som('R americano', '/r/', 'A língua não encosta em nada — enrola pra trás', [('red', 'vermelho'), ('car', 'carro'), ('world', 'mundo')], '🚗')
    contraste('Right ≠ Light', 'R e L mudam o sentido', '⚠️', '**light** (luz) — quando quer dizer certo', '**right** (certo) — língua solta, sem encostar')
    som('L final', '/ɫ/', 'A língua encosta atrás dos dentes — não vira U', [('feel', 'sentir'), ('ball', 'bola'), ('call', 'ligar')], '⚽')
    contraste('Feel ≠ "fiu"', 'O erro mais comum', '⚠️', '"I **fiu** good."', '"I **feel** good." — língua sobe no final')
    frases('Repita comigo', 'Os três vilões juntos', '🔁', [
        '**Th**ree f**r**ee t**r**ees.', '**Th**e **r**ed ca**r**.', 'I fee**l** the wor**ld**.', '**R**ight or **l**ight?', '**H**e is **h**appy.'])
    suavez('Pause e fale em voz alta — capriche no H, no R e no L', [
        'He is happy.', 'The red car.', 'I feel the world.', 'Right or light?'], MURAL)


def M3A3():
    capa('MÓDULO 3 · AULA 3', 'A, E, I —\nnão do jeito\nque você pensa', 'Vogais curtas, longas e o som **mais comum** do inglês', '🅰️')
    secao('O SEGREDO', 'Curta ou longa\nmuda a palavra', 'Em português a vogal tem um tamanho só.\nEm inglês, **esticar ou encurtar** muda o sentido.', '📏')
    som('I longo x I curto', '/iː/ /ɪ/', 'Longo: sorria e estique  ·  Curto: relaxe a boca', [('beat  x  bit', 'bater  x  pedaço'), ('sheep  x  ship', 'ovelha  x  navio'), ('leave  x  live', 'sair  x  viver')], '😁')
    som('U longo x U curto', '/uː/ /ʊ/', 'Longo: biquinho e estique  ·  Curto: rápido e solto', [('food', 'comida (longo)'), ('book', 'livro (curto)'), ('pool  x  pull', 'piscina  x  puxar')], '📖')
    contraste('Cuidado!', 'Esse par já envergonhou muita gente', '⚠️', 'I want to **live** now. (quando quer dizer ir embora)', 'I want to **leave** now. — I longo, esticado',
              'leave = sair  ·  live = viver')
    som('O schwa', '/ə/', 'O "ã" fraquinho e rápido — o som mais comum do inglês', [('about', 'sobre'), ('the', 'o / a'), ('a banana', 'uma banana')], '🔈')
    secao('ATENÇÃO', 'O schwa não\nse escreve', 'Ele aparece nas sílabas **fracas**, com qualquer letra.\nVocê precisa **ouvir**, não ler.', '👂', 'bg-verde')
    quiz('Qual é o som?', 'Em "book", o OO é…', ['longo, como em food', 'curto, como em put', 'mudo'], 1, '🎧')
    quiz('Qual é o som?', 'Qual palavra tem o I LONGO?', ['ship', 'bit', 'sheep'], 2, '🎧')
    frases('Repita comigo', 'Exagere o tamanho das vogais', '🔁', [
        'A sh**i**p, not a sh**ee**p.', 'I **l**ea**ve** at nine. I **li**ve here.', 'G**oo**d f**oo**d.', "Wh**a**t's it **a**bout?", '**A** banan**a**, pl**ea**se.'])
    suavez('Pause e fale em voz alta — estique e encurte', ['beat — bit', 'sheep — ship', 'food — book', 'about — the — a banana'], MURAL)

def M3A4():
    capa('MÓDULO 3 · AULA 4', 'Errou a sílaba?\nA frase virou outra', 'Word stress: a sílaba **forte** muda tudo', '🔊')
    secao('O QUE É', 'Toda palavra\ntem uma sílaba forte', 'Igual em português: **ca**sa, ca**fé**.\nSe você puxar a sílaba errada, o nativo não entende.', '💪')
    cartoes('Ouça a diferença', 'Maiúscula = sílaba forte', '🎯', [('BAnana ❌', 'baNAna ✅'), ('hoTEL ✅', 'HOtel ❌'), ('comPUter ✅', 'COMputer ❌'), ('PHOto ✅', 'phoTO ❌')], cols=2, tam=26)
    cartoes('Mesma palavra, outro sentido', 'Substantivo: forte no começo  ·  Verbo: forte no fim', '🔀', [
        ('REcord', 'um disco / recorde'), ('reCORD', 'gravar'), ('PREsent', 'um presente'), ('preSENT', 'apresentar'), ('OBject', 'um objeto'), ('obJECT', 'discordar')], cols=2, tam=24)
    contraste('Na frase', 'O stress decide o sentido', '⚠️', 'I want to **RE**cord a song. (= um disco)', 'I want to re**CORD** a song. — gravar',
              'Verbo: força no final.')
    cartoes('Regra que ajuda', 'Vale na maioria das palavras', '🧭', [
        ('2 sílabas, substantivo', 'forte na 1ª: TAble, WAter'), ('2 sílabas, verbo', 'forte na 2ª: reLAX, beGIN'), ('Terminou em -tion', 'forte antes: inforMAtion'), ('Terminou em -ic', 'forte antes: faNTAStic')], cols=1, tam=20)
    quiz('Onde está a força?', '"Present" como VERBO (apresentar):', ['PREsent', 'preSENT', 'tanto faz'], 1)
    frases('Repita comigo', 'Bata na mesa na sílaba forte', '🥁', [
        "It's a **PRE**sent for you.", "Let me pre**SENT** my idea.", "I love this **PHO**to.", "Can I re**CORD** this?", "The ho**TEL** is fan**TAS**tic."])
    suavez('Pause e fale — marque a sílaba forte batendo na mesa', ['PREsent — preSENT', 'REcord — reCORD', 'hoTEL — comPUter', 'inforMAtion'], MURAL, '🥁')

def M3A5():
    capa('MÓDULO 3 · AULA 5', 'Fale com ritmo,\nnão com palavras', 'O inglês tem uma **batida** — e você vai pegar ela hoje', '🥁')
    contraste('A grande diferença', 'Português x inglês', '🎵', 'Português: todas as sílabas com o mesmo peso.', 'Inglês: **batidas fortes** + o resto bem rápido.',
              'O inglês é "stress-timed": o tempo é medido pelas batidas, não pelas sílabas.')
    cartoes('Quem ganha força?', 'Palavras de conteúdo x palavras de função', '⚖️', [
        ('💪 FORTES (conteúdo)', 'substantivos, verbos,\nadjetivos, advérbios, not'), ('🪶 FRACAS (função)', 'a, the, to, of, and,\nam, is, can, for')], cols=2, tam=22)
    frases('Ouça a batida', 'MAIÚSCULA = forte  ·  minúscula = rápido e fraco', '👂', [
        'I WANT to GO.', 'I NEED a COF fee.', "She's GOT a NEW CAR.", 'WHAT do you WANT?', "I CAN'T COME to NIGHT."])
    contraste('Na fala rápida', 'As fracas quase somem', '⚡', 'I — want — to — go. (sílaba por sílaba)', 'I **WANNA** go. — natural, no ritmo',
              'want to → wanna  ·  going to → gonna')
    secao('O TRUQUE', 'Bata palmas\nnas fortes', 'Uma palma por palavra forte.\nO resto cabe **entre** as palmas, bem rápido.', '👏', 'bg-verde')
    frases('Repita comigo', 'Mesmo número de palmas, frases maiores', '👏', [
        '**CATS** **EAT** **FISH**.', 'The **CATS** will **EAT** the **FISH**.', 'The **CATS** have been **EAT**ing the **FISH**.'])
    suavez('Pause e fale batendo palmas nas palavras fortes', ['I WANT to GO.', 'I NEED a COFfee.', 'WHAT do you WANT?', "I'm LEARning ENGlish."], MURAL, '👏')

def M3A6():
    capa('MÓDULO 3 · AULA 6', 'O nativo não come\npalavras — ele conecta', 'Connected speech: por que você não entende o filme', '🔗')
    secao('A VERDADE', 'Eles não falam\nerrado', 'Eles **juntam** as palavras.\nQuando você aprende as ligações, o áudio "abre".', '🎧')
    cartoes('1. Consoante + vogal = cola', 'Linking', '🔗', [('an apple', '→ "a-NA-pple"'), ('turn it off', '→ "tur-ni-toff"'), ('pick it up', '→ "pi-ki-tup"'), ('an hour', '→ "a-NAUR"')], cols=2, tam=26)
    cartoes('2. Sons que somem', 'Elision — o T e o D no meio caem', '🫥', [('next day', '→ "nex day"'), ('last night', '→ "las night"'), ('I don\'t know', '→ "I dunno"'), ('handbag', '→ "hambag"')], cols=2, tam=26)
    cartoes('3. Formas reduzidas', 'Você vai ouvir isso o tempo todo', '⚡', [
        ('going to', '→ gonna'), ('want to', '→ wanna'), ('have to', '→ hafta'), ('kind of', '→ kinda'), ('got to', '→ gotta'), ('let me', '→ lemme')], cols=2, tam=26)
    contraste('Cuidado!', 'Formas reduzidas são da FALA', '⚠️', 'Email pro chefe: "I **wanna** discuss the report."', 'Email: "I **want to** discuss the report."',
              'Fale gonna e wanna — mas escreva going to e want to.')
    frases('Repita comigo', 'Junte tudo, sem pausas', '🔁', [
        "I'm **gonna** pick it up.", "I **wanna** turn it off.", "I **hafta** go — **lemme** see.", "It's **kinda** an awesome idea."])
    suavez('Pause e fale ligando as palavras', ["I'm gonna pick it up.", 'Turn it off.', 'I wanna go — I hafta go.', "I dunno."], MURAL)

def M3A7():
    capa('MÓDULO 3 · AULA 7', 'Mesma frase,\ntom diferente', 'Entonação: o tom muda o **significado**', '🎭')
    secao('O PODER DO TOM', 'Really?\nReally.', 'Mesma palavra, sentidos opostos.\nO que muda é só a **melodia** da sua voz.', '🎶')
    cartoes('Tom que SOBE ↗', 'Rising', '📈', [('Perguntas de sim/não', 'Are you ready? ↗'), ('Listas (no meio)', 'red ↗, blue ↗ and green ↘'), ('Surpresa', 'Really? ↗')], cols=1, tam=22)
    cartoes('Tom que DESCE ↘', 'Falling', '📉', [('Afirmações', "I'm ready. ↘"), ('Perguntas com WH', 'Where do you live? ↘'), ('Certeza ou ironia', 'Really. ↘')], cols=1, tam=22)
    contraste('O erro comum', 'Subir o tom numa pergunta com WH', '⚠️', 'Where do you live? ↗ (parece que você não ouviu)', 'Where do you **live**? ↘ — desce no final')
    cartoes('Uma frase, 3 emoções', '"It\'s Monday."', '😶', [('😊 Alegre', 'tom alto e animado'), ('😩 Cansado', 'tom baixo e arrastado'), ('😲 Surpreso', 'tom sobe: It\'s Monday? ↗')], cols=3, tam=22)
    quiz('Sobe ou desce?', '"What\'s your name?" termina…', ['subindo ↗', 'descendo ↘', 'reto'], 1, '🎶')
    suavez('Pause e fale cada frase com a emoção indicada', ['Really? ↗  (surpresa)', 'Really. ↘  (ironia)', 'Are you ready? ↗', 'Where do you live? ↘'], MURAL, '🎭')

def M3A8():
    capa('MÓDULO 3 · AULA 8', 'Imite até virar:\no método do espelho', 'Shadowing — a técnica que os poliglotas usam', '🪞')
    secao('O QUE É', 'Shadowing', 'Você vira a **sombra** do nativo:\nrepete junto, no mesmo ritmo e na mesma melodia.', '👥')
    cartoes('Os 4 passos', 'Sempre nessa ordem', '🪜', [('1. Ouça', 'uma vez, só prestando atenção'), ('2. Repita junto', 'em tempo real, sem pausar'), ('3. Grave', 'a sua versão'), ('4. Compare', 'ouça as duas e ajuste')], cols=2, tam=22)
    cartoes('Como escolher o áudio', 'Por nível', '🎚️', [('A1–A2', 'frases curtas e lentas\n(diálogos da aula)'), ('B1', 'vídeos curtos com legenda\n(YouGlish, séries)'), ('B2+', 'podcasts e entrevistas\n(BBC Learning English)')], cols=3, tam=20)
    cartoes('Rotina de 10 minutos', 'Todo dia, no mesmo horário', '⏱️', [('2 min', 'ouvir'), ('5 min', 'repetir junto'), ('3 min', 'gravar e comparar')], cols=3, tam=26)
    cartoes('Apps que ajudam', 'Escolha um', '📱', [('Elsa Speak', 'corrige sua pronúncia'), ('YouGlish', 'nativos falando qualquer frase'), ('BBC Learning English', 'áudios com transcrição')], cols=1, tam=22)
    contraste('O erro comum', 'Ler em vez de imitar', '⚠️', 'Repetir lendo o texto, palavra por palavra.', 'Imitar o **som**: ritmo, ligações e melodia.')
    frases('Vamos praticar agora', 'Repita junto comigo, no mesmo ritmo', '🔁', [
        "Hi! How's it going?", "I'm gonna grab a coffee.", "Nice to meet you!", "What do you wanna do?"])
    suavez('Pause, faça o shadowing e grave', ["Hi! How's it going?", "I'm gonna grab a coffee.", 'Nice to meet you!', 'Grave e compare com o original'], MURAL, '🪞')


def M4A1():
    capa('MÓDULO 4 · AULA 1', '100 palavras que\nresolvem metade', 'Vocabulário por **frequência**: aprenda o que mais se usa', '💯')
    secao('A LÓGICA', 'Poucas palavras,\nmuitas conversas', 'Umas **100 palavras** aparecem em quase metade de tudo que se fala.\nComece por elas, não pela lista do livro.', '📊')
    cartoes('Os 10 verbos campeões', 'Você vai usar esses todos os dias', '🏆', [
        ('get', 'pegar / conseguir'), ('make', 'fazer (criar)'), ('go', 'ir'), ('come', 'vir'), ('know', 'saber / conhecer'),
        ('think', 'pensar / achar'), ('take', 'levar / pegar'), ('give', 'dar'), ('want', 'querer'), ('need', 'precisar')], cols=2, tam=22)
    lista('Em frases do dia a dia', 'Um verbo, uma frase pronta', '💬', [
        ('I **need** help.', 'Preciso de ajuda.'), ('I **want** a coffee.', 'Quero um café.'), ('I **think** so.', 'Acho que sim.'),
        ("I don't **know**.", 'Não sei.'), ("Let's **go**!", 'Vamos!')])
    cartoes('O curinga: GET', 'Uma palavra, vários sentidos', '🃏', [
        ('get a job', 'conseguir um emprego'), ('get home', 'chegar em casa'), ('get it', 'entender'), ('get tired', 'ficar cansado')], cols=2, tam=24)
    contraste('Make x Do', 'O par que confunde todo mundo', '⚠️', 'I **do** a cake.', 'I **make** a cake. — make = criar algo',
              'do = tarefas: do homework, do the dishes')
    secao('ESTRATÉGIA', 'Frase,\nnão palavra solta', 'Aprenda **"I need help"**, não só "need".\nA frase pronta sai na hora certa; a palavra solta trava.', '🧠', 'bg-verde')
    quiz('Qual é o verbo?', '"Eu ___ um bolo" (criar):', ['do', 'make', 'get'], 1)
    suavez('Pause e fale uma frase com cada verbo', ['I need ________.', 'I want ________.', 'I think ________.', "I don't know ________."], MURAL)

def M4A2():
    capa('MÓDULO 4 · AULA 2', 'Olá, nice to meet\nyou — sem travar', 'Cumprimentos, apresentações e **small talk**', '🤝')
    cartoes('Formal ou informal?', 'Escolha pelo lugar e pela pessoa', '👔', [
        ('👔 Formal', 'Good morning.\nHow do you do?\nNice to meet you.'), ('😎 Informal', "Hi! / Hey!\nWhat's up?\nHow's it going?")], cols=2, tam=24)
    video('Na vida real', 'Cumprimento rápido', '🎬', 'hi-hello', 'Hi! — Hello!')
    video('Na vida real', 'Do jeito informal', '🎬', 'whats-up-hey', "What's up? — Hey!")
    video('Na vida real', 'Perguntando como está', '🎬', 'how-are-you-doing-terrific', 'How are you doing? — **Terrific!**')
    lista('Apresente-se', 'Nome, origem e profissão', '🙋', [
        ("Hi, **I'm** Ana.", 'Oi, sou a Ana.'), ("**I'm from** Brazil.", 'Sou do Brasil.'), ('What do you do?', 'O que você faz?'),
        ('**I work in** marketing.', 'Trabalho com marketing.'), ('Nice to meet you, **too**!', 'Prazer também!')])
    cartoes('Small talk', 'Pra puxar assunto sem medo', '☕', [
        ('Como foi?', 'How was your weekend?'), ('O tempo', 'Nice weather today, right?'), ('O lugar', 'Is this your first time here?'), ('A rotina', 'Busy day?')], cols=2, tam=22)
    lista('Como encerrar', 'Saia da conversa com elegância', '👋', [
        ('It was **nice talking** to you.', 'Foi bom conversar.'), ('**See you** later!', 'Até mais!'), ('**Have a good** one!', 'Tenha um bom dia!')])
    suavez('Pause e se apresente em voz alta', ["Hi! I'm ________.", "I'm from ________.", 'I work in ________.', 'Nice to meet you!'], MURAL)

def M4A3():
    capa('MÓDULO 4 · AULA 3', 'Quanto custa?\nQue horas são?', 'Números, preços, horas e datas **sem hesitar**', '🕒')
    cartoes('Números que confundem', 'Ouça a sílaba forte', '🔢', [('thirTEEN (13)', 'THIRty (30)'), ('fifTEEN (15)', 'FIFty (50)'), ('a hundred', '100'), ('a thousand', '1.000'), ('a million', '1.000.000'), ('two point five', '2.5 (ponto, não vírgula)')], cols=2, tam=22)
    lista('Preços', 'Na loja e no restaurante', '💵', [
        ('How much **is** it?', 'Quanto custa?'), ("It's **$9.99**.", 'nine ninety-nine'), ("It's **20% off**.", 'twenty percent off'), ("That's **too expensive**.", 'Muito caro.')])
    cartoes('Que horas são?', "What time is it? — It's…", '🕰️', [
        ('3:00', "three o'clock"), ('3:15', 'quarter past three'), ('3:30', 'half past three'), ('4:45', 'quarter to five'), ('3:20', 'three twenty'), ('12:00', 'noon / midnight')], cols=2, tam=22)
    video('Na vida real', 'Perguntando a hora', '🎬', 'what-time-nurse', 'What time…?')
    cartoes('Dias e meses', 'Sempre com letra MAIÚSCULA', '📅', [('Dias', 'Monday, Tuesday, Wednesday,\nThursday, Friday, Saturday, Sunday'), ('Meses', 'January, February, March… December')], cols=1, tam=20)
    contraste('Datas: EUA x Inglaterra', 'A mesma data, ordem diferente', '⚠️', '06/05 = **5 de junho** (EUA: mês primeiro)', '06/05 = **6 de maio** (Inglaterra: dia primeiro)',
              'EUA: June 5th  ·  Inglaterra: 5th June')
    quiz('Que horas são?', '"Quarter to five" é…', ['5:15', '4:45', '5:45'], 1, '🕰️')
    suavez('Pause e diga em voz alta', ["It's ________ o'clock.", 'My birthday is ________.', 'How much is it?', "It's ________ dollars."], MURAL)

def M4A4():
    capa('MÓDULO 4 · AULA 4', 'My family, my home,\nmy day', 'O inglês **de dentro de casa**', '🏠')
    cartoes('A família', 'Além de mother e father', '👨‍👩‍👧', [
        ('spouse', 'cônjuge'), ('sibling', 'irmão ou irmã'), ('nephew / niece', 'sobrinho / sobrinha'), ('cousin', 'primo(a)'),
        ('in-laws', 'sogros / família do cônjuge'), ('brother-in-law', 'cunhado')], cols=2, tam=22)
    contraste('O jeito natural', 'Família em uma frase', '💬', 'The brother of my wife lives near me.', 'My **brother-in-law** lives next door to us.')
    cartoes('A casa', 'Cômodos', '🛋️', [('🛏️ bedroom', 'quarto'), ('🛁 bathroom', 'banheiro'), ('🍳 kitchen', 'cozinha'), ('📺 living room', 'sala')], cols=2, tam=24)
    lista('Minha rotina', 'Verbos do dia a dia', '⏰', [
        ('I **wake up** at 6.', 'Acordo às 6.'), ('I **have breakfast**.', 'Tomo café da manhã.'), ('I **commute** to work.', 'Vou para o trabalho.'),
        ('I **have lunch** at noon.', 'Almoço ao meio-dia.'), ('I **go to bed** at 11.', 'Vou dormir às 11.')])
    video('Na vida real', 'Falando da rotina', '🎬', 'usually-at-this-time', 'Usually at this time…')
    contraste('Cuidado!', 'Tomar café não é "take"', '⚠️', 'I **take** breakfast.', 'I **have** breakfast. — have para refeições')
    suavez('Pause e conte sobre sua família e seu dia', ['I have ____ siblings.', 'I live with ________.', 'I wake up at ________.', 'I have breakfast at ________.'], MURAL)

def M4A5():
    capa('MÓDULO 4 · AULA 5', 'Can I have\nthe menu?', 'Peça, escolha e pague **sem passar vergonha**', '🍽️')
    lista('Chegando', 'Do começo ao fim do pedido', '🚪', [
        ('A table **for two**, please.', 'Uma mesa para dois.'), ('**Can I have** the menu?', 'Pode me trazer o cardápio?'),
        ("**I'd like** the chicken.", 'Eu queria o frango.'), ("**I'll have** a water.", 'Vou querer uma água.')])
    cartoes('No cardápio', 'Modos de preparo', '📜', [('grilled', 'grelhado'), ('fried', 'frito'), ('baked', 'assado'), ('steamed', 'no vapor'), ('rare / well-done', 'mal passado / bem passado'), ('spicy', 'apimentado')], cols=2, tam=24)
    lista('Perguntas e cuidados', 'Ingredientes e alergias', '🥜', [
        ('What **comes with** it?', 'O que acompanha?'), ('Does it **have** nuts?', 'Tem castanha?'), ("I'm **allergic to** shrimp.", 'Tenho alergia a camarão.')])
    contraste('Vegetariano x não como carne', 'Diga o que você realmente precisa', '⚠️', "I'm vegetarian. (mas você come peixe)", "I **don't eat** red meat. — mais exato",
              'Para alergia, sempre diga: I\'m allergic to…')
    lista('A conta', 'Pagando', '💳', [
        ('**Can I have** the check, please?', 'A conta, por favor.'), ('**Can I pay** by card?', 'Posso pagar no cartão?'), ('**Keep** the change.', 'Pode ficar com o troco.')])
    contraste('Cuidado!', 'O pedido educado', '⚠️', 'I **want** a coke.', "**I'd like** a coke, please. — mais educado")
    suavez('Pause e faça seu pedido em voz alta', ['A table for ____, please.', "I'd like ________.", 'Does it have ________?', 'Can I have the check, please?'], MURAL)

def M4A6():
    capa('MÓDULO 4 · AULA 6', 'Where is it?', 'Como chegar em **qualquer lugar**', '🗺️')
    lista('Pedindo direção', 'Comece sempre com Excuse me', '🙋', [
        ('Excuse me, **where is** the station?', 'Com licença, onde fica a estação?'), ('**How do I get to** the hotel?', 'Como chego ao hotel?'), ('**Is it far?**', 'É longe?')])
    cartoes('Dando direção', 'As 4 que resolvem tudo', '🧭', [('⬆️ go straight', 'siga em frente'), ('⬅️ turn left', 'vire à esquerda'), ('➡️ turn right', 'vire à direita'), ('🔄 go past', 'passe por')], cols=2, tam=24)
    video('Na vida real', 'Ouça a direção', '🎬', 'elevator-turn-left', 'Turn **left**.')
    video('Na vida real', 'Passando do ponto', '🎬', 'go-past-the-first-station', 'Go **past** the first station.')
    cartoes('Onde fica?', 'Preposições de lugar', '📍', [('next to', 'ao lado de'), ('across from', 'em frente a'), ('behind', 'atrás de'), ('on the corner of', 'na esquina de'), ('between', 'entre'), ('near', 'perto de')], cols=2, tam=24)
    video('Na vida real', 'Na esquina', '🎬', 'on-the-corner', "It's **on the corner**.")
    cartoes('Como você vai?', 'Transporte', '🚌', [('by bus', 'de ônibus'), ('by subway', 'de metrô'), ('by car', 'de carro'), ('on foot', 'a pé')], cols=2, tam=24)
    frases('Juntando tudo', 'Leia comigo', '🔁', ['Go **straight** for two blocks,', 'then **turn left** at the traffic light.', "It's **across from** the bank."])
    suavez('Pause e explique como chegar na sua casa', ['Go straight for ____ blocks.', 'Turn ____ at ________.', "It's next to ________.", 'I go to work by ________.'], MURAL)

def M4A7():
    capa('MÓDULO 4 · AULA 7', 'What do you do?', 'O inglês que **paga as contas**', '💼')
    contraste('A pergunta', '"What do you do?" não é "o que você está fazendo"', '⚠️', 'What do you do? — I\'m eating.', "What do you do? — **I'm a** nurse. (profissão)")
    lista('Sua profissão', 'Lembra do a / an?', '🧑‍💼', [
        ("**I'm a** teacher.", 'Sou professor(a).'), ("**I'm an** agronomist.", 'Sou agrônomo(a).'), ('**I work in** sales.', 'Trabalho com vendas.'), ('**I work at** a bank.', 'Trabalho num banco.')])
    lista('O que você faz no trabalho', 'Responsabilidades', '📋', [
        ("**I'm responsible for** the team.", 'Sou responsável pela equipe.'), ('**I manage** projects.', 'Gerencio projetos.'), ('**I work with** clients.', 'Trabalho com clientes.')])
    lista('No que você é bom', 'Habilidades', '⭐', [
        ("**I'm good at** sales.", 'Sou bom em vendas.'), ('**I specialize in** marketing.', 'Sou especialista em marketing.'), ("**I'm studying** business.", 'Estou estudando administração.')])
    video('Na vida real', 'Falando de estudo', '🎬', 'studying-business', 'Studying **business**.')
    frases('Exemplo completo', 'Leia comigo', '🔁', ["I'm an **agronomist**.", 'I **work with** crop protection products.', "I'm **responsible for** the south region.", "I'm **good at** talking to farmers."])
    suavez('Pause e apresente o seu trabalho', ["I'm a / an ________.", 'I work in / at ________.', "I'm responsible for ________.", "I'm good at ________."], MURAL)

def M4A8():
    capa('MÓDULO 4 · AULA 8', 'How do you feel?', 'Sentimentos **sem rodeio**', '💭')
    cartoes('Além de happy e sad', 'Emoções do dia a dia', '🎭', [
        ('🤩 excited', 'animado'), ('😬 nervous', 'nervoso'), ('😵 overwhelmed', 'sobrecarregado'), ('🙏 grateful', 'grato'), ('😤 frustrated', 'frustrado'), ('😌 relieved', 'aliviado')], cols=2, tam=24)
    lista('Use com to be', 'Você já sabe: I am…', '💬', [
        ("**I'm** excited about the trip.", 'Estou animado com a viagem.'), ("**I'm** nervous about the interview.", 'Estou nervoso com a entrevista.'),
        ("**I'm a bit** overwhelmed with work.", 'Estou meio sobrecarregado.'), ("**I'm** so grateful.", 'Sou muito grato.')])
    cartoes('O corpo', 'Estados físicos', '🥱', [('exhausted', 'exausto'), ('sleepy', 'com sono'), ('under the weather', 'meio indisposto'), ('sick', 'doente')], cols=2, tam=24)
    lista('Saúde', 'Use HAVE para dor', '🤒', [
        ('I **have a** headache.', 'Estou com dor de cabeça.'), ('I **have a** cold.', 'Estou resfriado.'), ("**I'm coming down with** something.", 'Acho que vou ficar doente.')])
    contraste('Cuidado!', 'Dor de cabeça não é "I am"', '⚠️', 'I **am** headache.', 'I **have a** headache.', 'Sentimento: I am  ·  Dor e doença: I have')
    contraste('Excited x exciting', 'O "-ed" é como você se sente', '⚠️', "I'm **exciting**. (= eu sou empolgante)", "I'm **excited**. — eu estou animado")
    suavez('Pause e conte como você está hoje', ["Today I'm ________.", "I'm excited about ________.", "I'm a bit ________.", 'I have a ________.'], MURAL)

AULAS = {'M2A1': ('M2A1 - Voce Aprende Diferente', M2A1), 'M2A2': ('M2A2 - Seu Plano Sua Velocidade', M2A2),
         'M3A1': ('M3A1 - Sons Que Sua Boca Nunca Fez', M3A1), 'M3A2': ('M3A2 - Os Tres Sons Que Mais Envergonham', M3A2),
         'M3A3': ('M3A3 - A E I Nao Do Jeito Que Voce Pensa', M3A3), 'M3A4': ('M3A4 - Errou a Silaba', M3A4),
         'M3A5': ('M3A5 - Fala Com Ritmo', M3A5), 'M3A6': ('M3A6 - O Nativo Conecta', M3A6),
         'M3A7': ('M3A7 - Mesma Frase Tom Diferente', M3A7), 'M3A8': ('M3A8 - Metodo do Espelho', M3A8),
         'M4A1': ('M4A1 - 100 Palavras', M4A1),
         'M4A2': ('M4A2 - Nice to Meet You', M4A2),
         'M4A3': ('M4A3 - Quanto Custa Que Horas Sao', M4A3),
         'M4A4': ('M4A4 - My Family My Home My Day', M4A4),
         'M4A5': ('M4A5 - Can I Have the Menu', M4A5),
         'M4A6': ('M4A6 - Where Is It', M4A6),
         'M4A7': ('M4A7 - What Do You Do', M4A7),
         'M4A8': ('M4A8 - How Do You Feel', M4A8)}

for k in (sys.argv[1:] or AULAS):
    nome, f = AULAS[k]; L.nova(); f()
    for s in L.P.slides: L.finalizar(s)
    out = os.path.join(OUT, nome + '.pptx'); L.P.save(out); print(out, len(L.P.slides), 'slides')
