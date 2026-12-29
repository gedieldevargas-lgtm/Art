/* Monta a area.html (área de membros nova) a partir da membros.html (a atual).
   A membros.html nunca é alterada. A nova é a mesma página, com o mesmo login, banco e funções, mais a pasta nova/ por cima.
   Consertou algo na atual? Rode este arquivo (a Netlify roda sozinha no build) e a nova recebe junto.
   Se algo der errado aqui, só avisa: nunca derruba a publicação do site. */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
try {
  await import('../nova/tamanho.js');   // NVT.tok: cada px vira conta com as variáveis de tamanho
  const v = f => f + '?v=' + crypto.createHash('md5').update(fs.readFileSync(path.join(raiz, f))).digest('hex').slice(0, 8);
  const js = f => `<script src="${v(f)}"></script>`;
  let h = fs.readFileSync(path.join(raiz, 'membros.html'), 'utf8');
  // material das aulas (Get By): cópia do livro/livro.js que limpa o texto antes de falar (o original não muda)
  const le = f => fs.readFileSync(path.join(raiz, f), 'utf8'), GER = '/* GERADO por scripts/nova-area.mjs. Não editar aqui: mexa no arquivo de origem, em px normal. */\n', medidas = () => le('nova/medidas.css') + '\n';
  const livro = fs.readFileSync(path.join(raiz, 'livro/livro.js'), 'utf8').replace(/return s \? s\.replace\([^\n]*;/, "return 'livro/';")
    .replace(/function falar\(txt, devagar\) \{/, m => m + ' if (window.EBG_FALA) txt = EBG_FALA(txt); if (window.EBG_GRAVADA && EBG_GRAVADA.toca(txt, devagar, function () { vozNavegador(txt, devagar); })) return;')
    .replace("    if (MP) {\n      var temVideoNaPagina", "    if (MP && MP._ov) h += '<div class=\"lv-escuta\">' + EBG_OUVIR.html(MP._ov) + '</div>'; else if (MP) {\n      var temVideoNaPagina")
    .replace("s.onload = function () { cb(AULAS[id] || null); };", "s.onload = function () { if (window.EBG_OUVIR) EBG_OUVIR.junta(id, AULAS[id] || null, cb); else cb(AULAS[id] || null); };");
  if (!livro.includes('EBG_OUVIR.html') || !livro.includes('EBG_OUVIR.junta')) throw new Error('livro/livro.js mudou de forma (conversa)');
  if (!livro.includes("return 'livro/';") || !livro.includes('EBG_FALA(txt)')) throw new Error('livro/livro.js mudou de forma');
  fs.writeFileSync(path.join(raiz, 'nova/livro.js'), '/* GERADO por scripts/nova-area.mjs a partir de livro/livro.js. Não editar aqui. */\n' + livro);
  // desenho do relatório da mentoria (a pessoa vê o mesmo que o professor): sai do membros-mentoria-dash.js
  const dash = fs.readFileSync(path.join(raiz, 'membros-mentoria-dash.js'), 'utf8'), corte = dash.slice(dash.indexOf("'.rp{max-width"), dash.indexOf("'#md-sair{position"));
  if (corte.length < 2000) throw new Error('membros-mentoria-dash.js mudou de forma');
  const cssRel = Function('return ' + corte.replace(/\+\s*$/, ''))(), av = (dash.match(/'(\.md-av\{[^']*)'/) || [])[1] || '';
  fs.writeFileSync(path.join(raiz, 'nova/relatorio.css'), GER + NVT.tok(av + '\n' + cssRel + '\n@media print{body>*:not(#nv-relv){display:none!important}#nv-relv{position:static!important;background:#fff!important;padding:0!important}.rp{box-shadow:none;border-radius:0;max-width:none}.rp-bar{display:none!important}}\n'));
  // os estilos da pasta nova/, juntos e já com as medidas; os dos jogos vão num arquivo à parte
  fs.writeFileSync(path.join(raiz, 'nova/estilo.css'), GER + medidas() + ['nova.css', 'aluno.css', 'admin.css', 'professor.css', 'nivel.css', 'tamanho.css', 'leve.css', 'largura.css', 'celular.css'].map(f => NVT.tok(le('nova/' + f))).join('\n'));
  fs.writeFileSync(path.join(raiz, 'nova/jogos-estilo.css'), GER + medidas() + NVT.tok(le('nova/jogos.css')));
  const troca = (re, por, oque) => { if (!re.test(h)) throw new Error('não achei ' + oque + ' na membros.html'); h = h.replace(re, () => por); };
  troca(/<\/style>\s*<!-- LOGIN SCREEN -->/, `</style>\n<link rel="stylesheet" href="${v('nova/estilo.css')}">\n${js('nova/tamanho.js')}\n<script>document.documentElement.classList.add('nova')</script>\n\n<!-- LOGIN SCREEN -->`, 'o fim do estilo');
  troca(/<script src="membros-modo\.js[^>]*><\/script>/, [js('nova/regras.js'), ...(fs.existsSync(path.join(raiz, 'nova/voz-aulas.js')) ? [js('nova/voz-aulas.js')] : []), js('nova/voz-nivel.js'), js('nova/voz-praticas.js'), js('nova/voz.js')].join('\n'), 'membros-modo.js');
  troca(/<script src="membros-gratis\.js[^>]*><\/script>\n?/, '', 'membros-gratis.js');
  troca(/<script src="membros-topo\.js[^>]*><\/script>\n?/, '', 'membros-topo.js');
  troca(/(?=<script src="membros-idioma\.js)/, js('nova/ingles.js') + '\n', 'membros-idioma.js');
  if (!h.includes('membros-meu-perfil.js')) troca(/(?=<script src="membros-idioma\.js)/, js('membros-meu-perfil.js') + '\n', 'membros-idioma.js');   // perfil do aluno (na área atual ele entra por outro ramo)
  troca(/livro\/livro\.js\?v=\d+/, v('nova/livro.js'), 'o material das aulas');
  // aula de Listening com conversa nossa abre sem vídeo ; só uma data marcada pra depois segura
  troca(/&&ytId\(l\.youtube_url\)&&!relFuture\(l\)\);\}/, '&&(ytId(l.youtube_url)||(window.EBG_OUVIR&&EBG_OUVIR.abre(l)))&&!relFuture(l));}', 'isOpen');
  troca(/'<div class="player-wrap" style="display:grid[\s\S]*?Aula de listening[\s\S]*?<\/div><\/div><\/div>';/, `'<div class="player-wrap ov-cp"><img src="'+esc(lessonCover(l)||'img/capas/base-azul.webp')+'" alt=""></div>';`, 'a aula sem vídeo');
  troca(/<\/body>/, [js('nova/icones.js'), js('nova/marcas.js'), js('nova/capas.js'), js('nova/capas-aulas.js'), js('nova/aulas.js'), js('nova/nova.js'), js('nova/paginas.js'), js('nova/nivel-frases.js'), js('nova/nivel-midia.js'), js('nova/nivel.js'), js('nova/conversas.js'), js('nova/ouvir.js'), js('nova/jogos/som.js'), js('nova/fala.js'), js('nova/pratica.js'), js('nova/ditado.js'), js('nova/profissao-frases.js'), js('nova/profissao.js'), js('nova/aluno.js'), js('nova/prompts.js'), js('nova/telas.js'), js('nova/mundos.js'), js('nova/gente.js'), js('nova/atalhos.js'), js('nova/ajustes.js'), js('nova/admin.js'), js('nova/flutua.js'), js('nova/ofertas.js'), js('nova/calendario.js'), js('nova/curriculo.js'), js('nova/professor.js'), js('nova/setas.js'), js('nova/largura.js'), js('nova/curto.js')].join('\n') + '\n</body>', 'o fim da página');
  /* leveza (nova/leve.css e nova/leve.js) */
  // cópia do membros-app.js em que os ícones 3D antigos só baixam se aparecerem na tela (a área nova troca quase todos pelos de linha)
  const app = fs.readFileSync(path.join(raiz, 'membros-app.js'), 'utf8'), app2 = app.replace("return '<img class=\"ic3d'", "return '<img loading=\"lazy\" class=\"ic3d'").replace("<img class=\"bgi\" src", "<img loading=\"lazy\" class=\"bgi\" src").replace("<img class=\"fg a-'", "<img loading=\"lazy\" class=\"fg a-'");
  if (app2.length - app.length !== 45) throw new Error('membros-app.js mudou de forma');
  // professor: todas as aulas contam como vistas e o nível é C2, só no aparelho dele. ST (o que vai pro banco, pro perfil e pras maratonas) continua só com o que ele abriu de verdade
  let app3 = app2; const trocaA = (de, por, n = 1) => { if (app3.split(de).length - 1 !== n) throw new Error('membros-app.js mudou de forma: ' + de); app3 = app3.split(de).join(por); };
  trocaA("  var FLAT=null,hmIdx=-1,TODAS_AULAS=null;", `  var FLAT=null,hmIdx=-1,TODAS_AULAS=null;
  function profNao(){return LS.get('nv_prof_nao',{});}
  function jaViu(id){return souAdmin()?!profNao()[id]:(ST.vistas||[]).indexOf(id)>=0;}
  function nAulas(){return souAdmin()&&FLAT?FLAT.filter(function(x){return (!window.isOpen||isOpen(x.l))&&jaViu(x.l.id);}).length:(ST.vistas||[]).length;}
  function meuNivel(){return souAdmin()?LS.get('nv_prof_nivel','C2'):ST.nivel;}`);
  trocaA("TODAS_AULAS.forEach(function(l){if(ST.vistas.indexOf(l.id)>=0)", "TODAS_AULAS.forEach(function(l){if(jaViu(l.id))");
  trocaA("nivel:ST.nivel||null,aulas:ids", "nivel:meuNivel()||null,aulas:ids"); trocaA("window._isAdmin].join();if(g!==_sig){_sig=g;", "window._isAdmin,LS.get('nv_prof_nivel','')].join();if(g!==_sig){_sig=g;pubJogos();");
  trocaA("function aulasVistas(){return (ST.vistas||[]).length;}", "function aulasVistas(){return nAulas();}"); trocaA("if(!FLAT)return null;var v=ST.vistas||[];", "if(!FLAT)return null;"); trocaA("isOpen(it.l))&&v.indexOf(it.l.id)<0;", "isOpen(it.l))&&!jaViu(it.l.id);");
  trocaA("    if(ST.nivel)return /^A1/i.test(ST.nivel);", "    if(meuNivel())return /^A1/i.test(meuNivel());");
  trocaA("eu:function(){return {nivel:ST.nivel,prisma:ST.prisma,", "eu:function(){return {nivel:meuNivel(),prisma:ST.prisma,prismaTop:(ST.prismaRes||{}).top||[],"); trocaA("seq:sequencia(),aulas:(ST.vistas||[]).length,", "seq:sequencia(),aulas:nAulas(),");
  trocaA("vista:function(id){return (ST.vistas||[]).indexOf(id)>=0;}", "vista:function(id){return jaViu(id);}");
  trocaA("alternarVista:function(id){", "alternarVista:function(id){if(souAdmin()){var pn=profNao();if(pn[id])delete pn[id];else pn[id]=1;LS.set('nv_prof_nao',pn);pubJogos();return !pn[id];}");
  // o checklist diário começa no Inteligente e não faz parte do Grátis: vale só na hora de mostrar, venha a lista do padrão ou do banco (a edição dos planos não muda)
  const reCk = '/^\\s*checklist di[aá]rio\\s*$/i';
  trocaA("  var FLAT=null,hmIdx=-1,TODAS_AULAS=null;", `  window.NV_BENEF=function(x){var l=(x.beneficios||[]).slice(),tem=function(b){return ${reCk}.test(b);};if(x.k==='gratis')return l.filter(function(b){return !tem(b);});if(x.k==='inteligente'&&!l.some(tem)){var i=l.findIndex(function(b){return /aulas do programa/i.test(b);});l.splice(i<0?l.length:i+1,0,'Checklist diário');}return l;};
  var FLAT=null,hmIdx=-1,TODAS_AULAS=null;`);
  trocaA("'<ul>'+(x.beneficios||[]).map(", "'<ul>'+NV_BENEF(x).map(");
  trocaA("itens:p.beneficios||[],", "itens:NV_BENEF(p),");
  // a mesma conta em várias telas: antes de gravar o progresso, lê e junta o que as outras telas fizeram (nova/app-sincronia.js)
  trocaA("ST.checks={d:dia(),v:JSON.parse(JSON.stringify(window._ctxChecked||{}))};", "ST.checks=carimbaChecks();");
  trocaA("if(ST.vistas.indexOf(l.id)<0)ST.vistas.push(l.id);marcarDia();}", "if(ST.vistas.indexOf(l.id)<0){ST.vistas.push(l.id);mudouVista(l.id);}marcarDia();}");
  trocaA("else{ST.vistas.push(id);marcarDia();}salvar();return i<0;}", "else{ST.vistas.push(id);marcarDia();}mudouVista(id);salvar();return i<0;}");
  trocaA("ST.vistas=uni(m.vistas,l.vistas);", "ST.vm=l.vm||{};ST.vistas=uni(m.vistas,l.vistas).filter(function(x){return !(ST.vm[x]<0);});");
  // textos curtos no checklist (28/12: "abrevie")
  trocaA('Missão de início: deixe seus aparelhos em inglês', 'Deixe o celular em inglês'); trocaA('Celular, Instagram, YouTube e Netflix. Você vai ler inglês o dia inteiro sem perceber.', 'Leva 1 minuto e você lê inglês o dia inteiro.');
  trocaA("Agora é fase de aprender: aula, jogos de figura e som, música. Nada de escrever ou revisar o que você ainda não viu. Com '+LIB_REVISAR+' aulas, liberam os checklists por lugar.", "Veja '+LIB_REVISAR+' aulas pra abrir as tarefas de cada lugar.");
  trocaA("'Tarefas de hoje · '+(c?c.lb:k)", "'Tarefas'"); trocaA("'Tarefas de hoje · Primeiros passos'", "'Tarefas'"); h = h.replace('>Tarefas de hoje · Em Casa<', '>Tarefas<').replace("'Tarefas de hoje · '+label", "'Tarefas'");   // o lugar já está marcado na bolinha
  trocaA("'Você está '+(-dif)+'% menos comprometido que '+nome+'. Bora recuperar?'", "'5 minutos hoje já mantêm o ritmo.'");   // sem cobrança: a pessoa volta pelo passo pequeno
  { const i = app3.indexOf('  var SYNC={ok:false,'), f = app3.indexOf('  /* limpeza: apaga caches antigos'); if (i < 0 || f < i || f - i > 9000) throw new Error('membros-app.js mudou de forma (sincronia)'); app3 = app3.slice(0, i) + le('nova/app-sincronia.js') + app3.slice(f); }
  fs.writeFileSync(path.join(raiz, 'nova/app.js'), '/* GERADO por scripts/nova-area.mjs a partir de membros-app.js. Não editar aqui. */\n' + app3);
  troca(/membros-app\.js\?v=\d+/, v('nova/app.js'), 'o membros-app.js');
  troca(/<script src="sb-fallback\.js[^>]*><\/script>/, h.match(/<script src="sb-fallback\.js[^>]*><\/script>/)[0] + '\n' + js('nova/leve.js'), 'o sb-fallback.js');
  troca(/<\/body>/, "<script>document.documentElement.classList.add('nv-ok')</script>\n</body>", 'o fim da página');
  // já abre a conexão com o banco enquanto a página monta; letras antigas não seguram mais a primeira tela
  troca(/<link rel="stylesheet" href="(https:\/\/fonts\.googleapis\.com[^"]*)">/, h.match(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^"]*"/)[0] + ' media="print" onload="this.media=\'all\'">', 'as letras antigas');
  troca(/<link rel="manifest"/, '<link rel="preconnect" href="https://jzdxcefnlwjgimymgsux.supabase.co" crossorigin>\n<link rel="preconnect" href="https://cdn.jsdelivr.net">\n<link rel="manifest"', 'o começo da página');
  // jogos: jogos-area.html é a jogos.html (que não muda) com a voz gravada e, por cima, os jogos no visual novo e o conteúdo por nível (nova/jogos/)
  const vozJ = ['nova/voz-aulas.js', 'nova/voz-jogos.js', 'nova/voz-nivel.js', 'nova/voz-praticas.js', 'nova/voz.js'].filter(f => fs.existsSync(path.join(raiz, f)));
  h = h.replace('</head>', () => `<script>window.NV_VOZ=${JSON.stringify(vozJ.map(v))}</script>\n</head>`);
  // só os ícones que os jogos usam (o convidado não baixa os 157 KB da lista inteira)
  const W0 = globalThis.window; globalThis.window = {}; Function(le('nova/icones.js') + '\n' + le('nova/marcas.js'))(); const NVI = window.NVI, MARCA = window.NVMARCA; globalThis.window = W0;
  const usados = [...new Set(['vivo', 'convidado', 'pecas', 'tipos', 'area', 'fontes'].flatMap(f => { const t = le('nova/jogos/' + f + '.js'); return [...t.matchAll(/'([a-z0-9-]+)'/g), ...t.matchAll(/[^\x00-\x7f]([a-z][a-z0-9-]+)(?=[ '])/g)].map(m => m[1]); }).filter(n => NVI[n]))], falta = ['esq', 'som', 'mudo', 'check', 'x', 'fogo'].filter(n => !usados.includes(n));
  if (falta.length) throw new Error('ícones dos jogos: ' + falta);
  fs.writeFileSync(path.join(raiz, 'nova/jogos/icones.js'), GER.replace(', em px normal', '') + 'window.NVI=' + JSON.stringify(Object.fromEntries(usados.map(n => [n, [NVI[n][0]]]))) + ';window.NVMARCA=' + JSON.stringify({ whatsapp: MARCA.whatsapp }) + ';\n');
  fs.writeFileSync(path.join(raiz, 'nova/jogos/ui-estilo.css'), GER + medidas() + NVT.tok(le('nova/jogos/ui.css')));
  fs.writeFileSync(path.join(raiz, 'nova/jogos/pele-estilo.css'), GER + NVT.tok(le('nova/jogos/pele.css')));
  const cssJ = `<link rel="stylesheet" href="${v('nova/jogos/ui-estilo.css')}">`, baseJ = ['icones', 'som', 'pecas', 'sala'].map(f => js('nova/jogos/' + f + '.js'));
  // palavras: motor com o nível C2 e com o nível escolhido nos jogos
  let mot = le('vocab/motor.js'); const trocaM = (a, b) => { if (!mot.includes(a)) throw new Error('vocab/motor.js mudou de forma: ' + a.slice(0, 40)); mot = mot.split(a).join(b); };
  trocaM("ORDEM = ['A1', 'A2', 'B1', 'B2', 'C1']", "ORDEM = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']"); trocaM("if (c === 'C2') c = 'C1';", ''); trocaM('var c = contexto().nivel;', 'var c = window.EBG_NV ? EBG_NV() : contexto().nivel;'); trocaM("/\\b([ABC][12])\\b/", "/\\b([ABC][12])\\b/");
  fs.writeFileSync(path.join(raiz, 'nova/jogos/motor.js'), '/* GERADO por scripts/nova-area.mjs a partir de vocab/motor.js. Não editar aqui. */\n' + mot);
  let jg = le('jogos.html'); const trocaJ = (re, por, oque) => { if (!re.test(jg)) throw new Error('não achei ' + oque + ' na jogos.html'); jg = jg.replace(re, por); };
  const temJ = f => fs.existsSync(path.join(raiz, 'nova/jogos/' + f)), pele = `<link rel="stylesheet" href="${v('nova/jogos/pele-estilo.css')}">`;
  trocaJ(/<script src="voz\.js[^>]*><\/script>/, m => m + '\n' + vozJ.map((f, i) => i ? js(f) : js(f).replace('<script', '<script id="nvz"')).join('\n'), 'a voz');
  trocaJ(/<script src="vocab\/motor\.js[^>]*><\/script>/, () => (fs.existsSync(path.join(raiz, 'vocab/banco-c2.js')) ? js('vocab/banco-c2.js') + '\n' : '') + js('nova/jogos/motor.js'), 'o motor de palavras');
  trocaJ(/const head=\(/, () => 'let head=(', 'o topo dos jogos');
  trocaJ(/const lvPlat=[^\n]*/, () => 'const lvPlat=()=>EBG_NV();', 'o nível da plataforma'); trocaJ(/const faixa=[^\n]*/, () => 'const faixa=()=>0;', 'a faixa'); trocaJ(/&&!ST\.lvlManual/g, () => '', 'o nível à mão');
  trocaJ(/LVN=\{A1:1,A2:1,B1:2,B2:2,C1:3\}/, () => 'LVN={A1:1,A2:1,B1:2,B2:2,C1:3,C2:3}', 'os níveis das palavras'); trocaJ(/w\.lv=LVN\[it\.lv\]\|\|1;/, m => m + 'w.nv=it.lv;', 'o nível de cada palavra');
  trocaJ(/\(?(ST\.lvl|lv)===1\?w\.lv===1:\1===2\?w\.lv<=2:w\.lv>=2\)?/g, m => (m[0] === '(' ? '(' : '') + 'nvOK(w)' + (m.endsWith(')') ? ')' : ''), 'as palavras do nível');
  trocaJ(/<\/style>\s*(?=<\/body>)/, () => '</style>\n' + [...baseJ, js('nova/jogos/qr.js'), ...['banco-quiz', 'banco-conversa', 'banco', 'tipos', 'simula', 'area', 'nivel-jogos', 'fontes', 'vivo'].filter(f => temJ(f + '.js')).map(f => js('nova/jogos/' + f + '.js'))].join('\n') + '\n' + cssJ + pele + '\n', 'o fim da página');
  trocaJ(/<div class="av big">\$\{s\.av\}<\/div>/, () => '${window.EBG_PESSOA?EBG_PESSOA(s,1):""}', 'a pessoa da simulação'); trocaJ(/<div class="av" id="av">\$\{s\.av\}<\/div>/, () => '${window.EBG_PESSOA?EBG_PESSOA(s):""}', 'quem pergunta'); trocaJ(/if\(av\)av\.textContent=good\?'🙂':'🤨';/u, () => 'EBG_REAGE(good);', 'a reação de quem pergunta');
  trocaJ(/🧑‍🏫 Treino \(com dica e resposta modelo\)/u, () => '💡 Treino', 'o modo treino'); trocaJ(/🎯 Real \(sem ajuda\)/u, () => '🎯 Real', 'o modo real'); trocaJ(/<p class="mut sm">Você responde falando[^\n]*?<\/p>/u, () => '', 'a explicação da simulação');
  trocaJ(/fillStyle='#12121b'/g, () => "fillStyle='#0b1a45'", 'a cor da cobrinha');
  trocaJ(/<head>/, () => '<head>\n' + js('nova/jogos/nivel.js'), 'o começo da página');
  fs.writeFileSync(path.join(raiz, 'jogos-area.html'), jg.replace(/<!doctype html>/i, m => m + '\n<!-- GERADA por scripts/nova-area.mjs a partir da jogos.html. Não editar aqui: mexa na pasta nova/jogos/. -->'));
  troca(/data-src="jogos\.html"/, 'data-src="jogos-area.html"', 'a tela dos jogos'); troca(/<a href="jogos\.html" target="_blank"/, '<a href="jogos-area.html" target="_blank"', 'os jogos em tela cheia');
  // página de quem foi convidado pra uma partida: sem cadastro e sem nada do banco
  fs.writeFileSync(path.join(raiz, 'jogar.html'), le('nova/jogos/jogar.modelo.html').replace('<!--CSS-->', () => cssJ).replace('<!--JS-->', () => [...baseJ, js('nova/jogos/tipos.js'), js('nova/jogos/convidado.js')].join('\n')));
  // jogos do professor (28 jogos do Gediel) no modo professor: página própria, com o link que o aluno abre no celular dele
  if (fs.existsSync(path.join(raiz, 'nova/prof-jogos/jogos.js'))) { const pj = 'nova/prof-jogos/', jp = le(pj + 'jogos.js'), usaP = [...new Set([...jp.matchAll(/"([a-z][a-z0-9-]*)"/g)].map(m => m[1]).filter(n => NVI[n]))];
  fs.writeFileSync(path.join(raiz, pj + 'icones.js'), GER.replace(', em px normal', '') + 'window.NVI=' + JSON.stringify(Object.fromEntries(usaP.map(n => [n, [NVI[n][0]]]))) + ';window.NVMARCA=' + JSON.stringify({ whatsapp: MARCA.whatsapp }) + ';\n');
  fs.writeFileSync(path.join(raiz, 'jogos-professor.html'), le(pj + 'modelo.html').replace('<!--CSS-->', () => ['original.css', 'pele.css'].map(f => `<link rel="stylesheet" href="${v(pj + f)}">`).join('\n')).replace('<!--SVG-->', () => le(pj + 'simbolos.svg').trim()).replace('<!--JS-->', () => [js(pj + 'icones.js'), js('nova/jogos/som.js'), js('nova/jogos/qr.js'), js(pj + 'nivel-c.js'), js(pj + 'jogos.js')].join('\n'))); }
  troca(/<div id="login-screen" class="boot">/, '<div id="nv-ab" aria-hidden="true"></div>\n<script>' + le('nova/abertura.js').replace(/^\/\*[\s\S]*?\*\/\s*/, '') + '</script>\n<div id="login-screen" class="boot">', 'a tela de entrada');   // abertura com a logo: dentro da página, sem mais um pedido
  troca(/&enablejsapi=1&origin=/, '&enablejsapi=1&playsinline=1&origin=', 'o vídeo da aula');   // no iPhone o vídeo toca na página, e assim consegue ir pro canto
  h = h.replace('<!doctype html>', '<!doctype html>\n<!-- GERADA por scripts/nova-area.mjs a partir da membros.html. Não editar aqui: mexa na pasta nova/. -->');
  fs.writeFileSync(path.join(raiz, 'area.html'), h);
  // proposta premium: cada arquivo leva a versão no endereço, pra página nunca juntar desenho novo com script antigo guardado no aparelho
  fs.writeFileSync(path.join(raiz, 'proposta.html'), le('proposta.html').replace(/((?:src|href)=")(nova\/[\w-]+\.(?:js|css))(?:\?v=\w+)?"/g, (_, x, f) => x + v(f) + '"'));
  // lista de versões: com ela o sw.js abre do próprio aparelho tudo que não mudou desde a última visita, sem perguntar arquivo por arquivo
  const mapa = {}, anda = d => fs.readdirSync(path.join(raiz, d), { withFileTypes: true }).forEach(f => { const p = d ? d + '/' + f.name : f.name; if (f.isDirectory()) { if (!/^(nova\/voz|livro\/(img|midia|gerar|aulas)|netlify|scripts|supabase|admin|node_modules|\..*)$/.test(p)) anda(p); } else if (/\.(js|css|webp|svg|png|jpe?g|woff2|json)$/.test(p) && !/^(sw\.js|nova\/versoes\.json|package.*)$/.test(p)) (mapa[d] = mapa[d] || {})[f.name] = crypto.createHash('md5').update(fs.readFileSync(path.join(raiz, p))).digest('base64url').replace(/\W/g, '').slice(0, 5); });
  anda(''); fs.writeFileSync(path.join(raiz, 'nova/versoes.json'), JSON.stringify(mapa));
  console.log('area.html montada (' + Math.round(h.length / 1024) + ' KB)');
} catch (e) { console.log('[área nova] não montei a area.html: ' + e.message + '. A área atual não é afetada.'); }
