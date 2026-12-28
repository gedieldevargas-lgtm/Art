// Só no build de PRÉVIA do Netlify (CONTEXT=deploy-preview): cria previa.html, a área de membros por dentro com uma aluna de mentira,
// e põe o botão "Pular e ver por dentro" na tela de criar acesso. Na publicação não faz nada: a página e o botão não existem.
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const raiz = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), '..'), aqui = dirname(fileURLToPath(import.meta.url));
if (process.env.CONTEXT !== 'deploy-preview') { console.log('previa: fora da prévia, nada a fazer'); process.exit(0); }
const dados = (await readFile(join(aqui, 'previa', 'dados.json'), 'utf8')).replace(/</g, '\\u003c'), demo = await readFile(join(aqui, 'previa', 'demo.js'), 'utf8');
await writeFile(join(raiz, 'previa-demo.js'), 'window.__PREVIA=' + dados + ';\n' + demo);
// cada página da prévia abre com o previa-demo.js antes de qualquer outro script; as telas de dentro (jogos e testes) também
const ler = f => readFile(join(raiz, f), 'utf8');
const troca = t => t.replace(/(["'])(jogos|bussola|prisma)\.html/g, '$1previa-$2.html');
const isola = (t, f) => { const k = t.indexOf('<script'); if (k < 0) throw new Error(f + ' sem <script>'); return t.slice(0, k) + '<meta name="robots" content="noindex,nofollow"><script src="previa-demo.js"></script>\n' + t.slice(k); };
await writeFile(join(raiz, 'previa.html'), isola(troca(await ler('membros.html')).replace('src="membros-app.js', 'src="previa-app.js'), 'membros.html'));
await writeFile(join(raiz, 'previa-app.js'), troca(await ler('membros-app.js')));
for (const f of ['jogos', 'bussola', 'prisma']) await writeFile(join(raiz, `previa-${f}.html`), isola(await ler(f + '.html'), f + '.html'));
const c = await readFile(join(raiz, 'cadastro.html'), 'utf8');
const botao = `<a href="previa.html" style="position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9;background:#fff;color:#0a1426;font-weight:800;font-size:15px;padding:15px 22px;border-radius:99px;text-decoration:none;white-space:nowrap;box-shadow:0 12px 30px rgba(0,0,0,.45)">Pular e ver por dentro</a><style>body{padding-bottom:96px!important}</style>`;
await writeFile(join(raiz, 'cadastro.html'), c.replace('</body>', botao + '\n</body>'));
console.log('previa: previa.html criada');
