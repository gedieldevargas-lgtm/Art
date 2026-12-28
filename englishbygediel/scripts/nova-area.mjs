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
    .replace(/function falar\(txt, devagar\) \{/, m => m + ' if (window.EBG_FALA) txt = EBG_FALA(txt); if (window.EBG_GRAVADA && EBG_GRAVADA.toca(txt, devagar, function () { vozNavegador(txt, devagar); })) return;');
  if (!livro.includes("return 'livro/';") || !livro.includes('EBG_FALA(txt)')) throw new Error('livro/livro.js mudou de forma');
  fs.writeFileSync(path.join(raiz, 'nova/livro.js'), '/* GERADO por scripts/nova-area.mjs a partir de livro/livro.js. Não editar aqui. */\n' + livro);
  // desenho do relatório da mentoria (a pessoa vê o mesmo que o professor): sai do membros-mentoria-dash.js
  const dash = fs.readFileSync(path.join(raiz, 'membros-mentoria-dash.js'), 'utf8'), corte = dash.slice(dash.indexOf("'.rp{max-width"), dash.indexOf("'#md-sair{position"));
  if (corte.length < 2000) throw new Error('membros-mentoria-dash.js mudou de forma');
  const cssRel = Function('return ' + corte.replace(/\+\s*$/, ''))(), av = (dash.match(/'(\.md-av\{[^']*)'/) || [])[1] || '';
  fs.writeFileSync(path.join(raiz, 'nova/relatorio.css'), GER + NVT.tok(av + '\n' + cssRel + '\n@media print{body>*:not(#nv-relv){display:none!important}#nv-relv{position:static!important;background:#fff!important;padding:0!important}.rp{box-shadow:none;border-radius:0;max-width:none}.rp-bar{display:none!important}}\n'));
  // os estilos da pasta nova/, juntos e já com as medidas; os dos jogos vão num arquivo à parte
  fs.writeFileSync(path.join(raiz, 'nova/estilo.css'), GER + medidas() + ['nova.css', 'aluno.css', 'admin.css', 'professor.css', 'tamanho.css', 'leve.css'].map(f => NVT.tok(le('nova/' + f))).join('\n'));
  fs.writeFileSync(path.join(raiz, 'nova/jogos-estilo.css'), GER + medidas() + NVT.tok(le('nova/jogos.css')));
  const troca = (re, por, oque) => { if (!re.test(h)) throw new Error('não achei ' + oque + ' na membros.html'); h = h.replace(re, () => por); };
  troca(/<\/style>\s*<!-- LOGIN SCREEN -->/, `</style>\n<link rel="stylesheet" href="${v('nova/estilo.css')}">\n${js('nova/tamanho.js')}\n<script>document.documentElement.classList.add('nova')</script>\n\n<!-- LOGIN SCREEN -->`, 'o fim do estilo');
  troca(/<script src="membros-modo\.js[^>]*><\/script>/, [js('nova/regras.js'), ...(fs.existsSync(path.join(raiz, 'nova/voz-aulas.js')) ? [js('nova/voz-aulas.js')] : []), js('nova/voz.js')].join('\n'), 'membros-modo.js');
  troca(/<script src="membros-gratis\.js[^>]*><\/script>\n?/, '', 'membros-gratis.js');
  troca(/<script src="membros-topo\.js[^>]*><\/script>\n?/, '', 'membros-topo.js');
  troca(/(?=<script src="membros-idioma\.js)/, js('nova/ingles.js') + '\n', 'membros-idioma.js');
  if (!h.includes('membros-meu-perfil.js')) troca(/(?=<script src="membros-idioma\.js)/, js('membros-meu-perfil.js') + '\n', 'membros-idioma.js');   // perfil do aluno (na área atual ele entra por outro ramo)
  troca(/livro\/livro\.js\?v=\d+/, v('nova/livro.js'), 'o material das aulas');
  troca(/<\/body>/, [js('nova/icones.js'), js('nova/marcas.js'), js('nova/capas.js'), js('nova/capas-aulas.js'), js('nova/aulas.js'), js('nova/nova.js'), js('nova/paginas.js'), js('nova/fala.js'), js('nova/aluno.js'), js('nova/prompts.js'), js('nova/telas.js'), js('nova/mundos.js'), js('nova/gente.js'), js('nova/ajustes.js'), js('nova/admin.js'), js('nova/flutua.js'), js('nova/ofertas.js'), js('nova/calendario.js'), js('nova/curriculo.js'), js('nova/professor.js'), js('nova/setas.js')].join('\n') + '\n</body>', 'o fim da página');
  /* leveza (nova/leve.css e nova/leve.js) */
  // cópia do membros-app.js em que os ícones 3D antigos só baixam se aparecerem na tela (a área nova troca quase todos pelos de linha)
  const app = fs.readFileSync(path.join(raiz, 'membros-app.js'), 'utf8'), app2 = app.replace("return '<img class=\"ic3d'", "return '<img loading=\"lazy\" class=\"ic3d'").replace("<img class=\"bgi\" src", "<img loading=\"lazy\" class=\"bgi\" src").replace("<img class=\"fg a-'", "<img loading=\"lazy\" class=\"fg a-'");
  if (app2.length - app.length !== 45) throw new Error('membros-app.js mudou de forma');
  fs.writeFileSync(path.join(raiz, 'nova/app.js'), '/* GERADO por scripts/nova-area.mjs a partir de membros-app.js. Não editar aqui. */\n' + app2);
  troca(/membros-app\.js\?v=\d+/, v('nova/app.js'), 'o membros-app.js');
  troca(/<script src="sb-fallback\.js[^>]*><\/script>/, h.match(/<script src="sb-fallback\.js[^>]*><\/script>/)[0] + '\n' + js('nova/leve.js'), 'o sb-fallback.js');
  troca(/<\/body>/, "<script>document.documentElement.classList.add('nv-ok')</script>\n</body>", 'o fim da página');
  // já abre a conexão com o banco enquanto a página monta; letras antigas não seguram mais a primeira tela
  troca(/<link rel="stylesheet" href="(https:\/\/fonts\.googleapis\.com[^"]*)">/, h.match(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^"]*"/)[0] + ' media="print" onload="this.media=\'all\'">', 'as letras antigas');
  troca(/<link rel="manifest"/, '<link rel="preconnect" href="https://jzdxcefnlwjgimymgsux.supabase.co" crossorigin>\n<link rel="preconnect" href="https://cdn.jsdelivr.net">\n<link rel="manifest"', 'o começo da página');
  // jogos em tela cheia, já com a voz gravada (a jogos.html não muda)
  const vozJ = ['nova/voz-aulas.js', 'nova/voz-jogos.js', 'nova/voz.js'].filter(f => fs.existsSync(path.join(raiz, f)));
  h = h.replace('</head>', () => `<script>window.NV_VOZ=${JSON.stringify(vozJ.map(v))}</script>\n</head>`);
  const jg = fs.readFileSync(path.join(raiz, 'jogos.html'), 'utf8');
  if (/<script src="voz\.js[^>]*><\/script>/.test(jg)) { fs.writeFileSync(path.join(raiz, 'jogos-area.html'), jg.replace(/<script src="voz\.js[^>]*><\/script>/, m => m + '\n' + vozJ.map(js).join('\n'))); h = h.replace('<a href="jogos.html" target="_blank"', '<a href="jogos-area.html" target="_blank"'); }
  troca(/<div id="login-screen" class="boot">/, '<div id="nv-ab" aria-hidden="true"></div>\n<script>' + le('nova/abertura.js').replace(/^\/\*[\s\S]*?\*\/\s*/, '') + '</script>\n<div id="login-screen" class="boot">', 'a tela de entrada');   // abertura com a logo: dentro da página, sem mais um pedido
  troca(/&enablejsapi=1&origin=/, '&enablejsapi=1&playsinline=1&origin=', 'o vídeo da aula');   // no iPhone o vídeo toca na página, e assim consegue ir pro canto
  h = h.replace('<!doctype html>', '<!doctype html>\n<!-- GERADA por scripts/nova-area.mjs a partir da membros.html. Não editar aqui: mexa na pasta nova/. -->');
  fs.writeFileSync(path.join(raiz, 'area.html'), h);
  // lista de versões: com ela o sw.js abre do próprio aparelho tudo que não mudou desde a última visita, sem perguntar arquivo por arquivo
  const mapa = {}, anda = d => fs.readdirSync(path.join(raiz, d), { withFileTypes: true }).forEach(f => { const p = d ? d + '/' + f.name : f.name; if (f.isDirectory()) { if (!/^(nova\/voz|livro\/(img|midia|gerar|aulas)|netlify|scripts|supabase|admin|node_modules|\..*)$/.test(p)) anda(p); } else if (/\.(js|css|webp|svg|png|jpe?g|woff2|json)$/.test(p) && !/^(sw\.js|nova\/versoes\.json|package.*)$/.test(p)) (mapa[d] = mapa[d] || {})[f.name] = crypto.createHash('md5').update(fs.readFileSync(path.join(raiz, p))).digest('base64url').replace(/\W/g, '').slice(0, 5); });
  anda(''); fs.writeFileSync(path.join(raiz, 'nova/versoes.json'), JSON.stringify(mapa));
  console.log('area.html montada (' + Math.round(h.length / 1024) + ' KB)');
} catch (e) { console.log('[área nova] não montei a area.html: ' + e.message + '. A área atual não é afetada.'); }
