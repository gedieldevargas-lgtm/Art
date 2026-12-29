/* Material das aulas fechado (29/12: "Arruma os dois"). Roda só na publicação do Netlify, depois do nova-area.mjs.
   Tira do endereço aberto o texto das aulas (livro/aulas), as conversas de Listening e os PDFs, e entrega tudo pra função netlify/functions/material, que confere login e plano antes de mandar.
   · texto das aulas e conversas: viram um arquivo da função (não têm endereço).
   · PDFs: mudam pra m/<código>/, um endereço que não dá pra adivinhar e que só a função informa, pra quem pode.
   Aula nova continua igual: põe o arquivo em livro/aulas e o PDF em livro/pdf. Nada disto muda os arquivos do projeto: acontece na cópia da publicação.
   Se algo sair errado, a publicação para e o site que está no ar continua como estava.
   Testar numa cópia da pasta: node scripts/material-fechado.mjs --aqui */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
if (!process.env.NETLIFY && !process.argv.includes('--aqui')) { console.log('material: só na publicação'); process.exit(0); }
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), le = f => fs.readFileSync(path.join(R, f), 'utf8'), lista = (d, re) => fs.readdirSync(path.join(R, d)).filter(f => re.test(f)).sort();
const pega = (t, re, o) => { const m = t.match(re); if (!m) throw new Error('material: não achei ' + o); return m; };

/* a mesma chave em toda publicação, pra um link já aberto no aparelho continuar valendo. Sem a chave do Netlify (cópia de teste), sorteia uma. Pra trocar todos os links: mude o v1. */
const chave = process.env.MEMBROS_SERVICE_KEY || crypto.randomBytes(32).toString('hex');
const pasta = f => 'm/' + crypto.createHmac('sha256', chave).update('material:v1:' + f).digest('base64url').replace(/[^\w]/g, 'x').slice(0, 26);

const pdf = {};
for (const d of ['livro/pdf', 'nova/pdf']) for (const f of lista(d, /\.pdf$/)) { const o = d + '/' + f, p = pasta(o); fs.mkdirSync(path.join(R, p), { recursive: true }); fs.renameSync(path.join(R, o), path.join(R, p, f)); pdf[o] = p + '/' + f; }
const troca = t => t.replace(/(?:livro|nova)\/pdf\/[\w.-]+\.pdf/g, x => { if (!pdf[x]) throw new Error('material: PDF citado que não existe: ' + x); return pdf[x]; });

const aulas = {}, ouvir = {}, pdfs = {};
for (const f of lista('livro/aulas', /\.js$/)) aulas[f.slice(0, -3)] = troca(le('livro/aulas/' + f));
for (const f of lista('nova/listening', /^elllo-.*\.js$/)) ouvir[f.slice(0, -3)] = troca(le('nova/listening/' + f));
for (const id in aulas) { const m = (ouvir[id] || '').match(/m\/\w+\/[\w.-]+\.pdf/) || aulas[id].match(/m\/\w+\/[\w.-]+\.pdf/); if (m) pdfs[id] = m[0]; }   // Listening com conversa nossa usa o e-book dela

const pag = le('membros.html'), [, url, anon] = pega(pag, /createClient\(\s*'(https:\/\/[a-z]+\.supabase\.co)',\s*'(eyJ[\w.-]+)'/, 'o endereço do banco em membros.html');
const livres = Function('return ' + pega(le('nova/regras.js'), /var ABERTAS = (\{[^}]*\});/, 'ABERTAS em nova/regras.js')[1])();   // as aulas abertas no grátis: a regra continua morando em nova/regras.js
if (!Object.keys(aulas).length || !Object.keys(livres).length) throw new Error('material: lista vazia');
fs.writeFileSync(path.join(R, 'netlify/functions/material/dados.json'), JSON.stringify({ url, anon, livres, aulas, ouvir, pdfs }));

for (const f of lista('livro/aulas', /\.js$/)) fs.rmSync(path.join(R, 'livro/aulas', f));
for (const f of lista('nova/listening', /^elllo-.*\.js$/)) fs.rmSync(path.join(R, 'nova/listening', f));
for (const d of ['livro/pdf', 'nova/pdf', 'livro/slides', 'livro/gerar', 'nova/conteudo']) fs.rmSync(path.join(R, d), { recursive: true, force: true });   // o que sobra aqui é só pra montar o site: nenhuma página usa
console.log('material fechado: ' + Object.keys(aulas).length + ' aulas, ' + Object.keys(ouvir).length + ' conversas, ' + Object.keys(pdf).length + ' PDFs');
