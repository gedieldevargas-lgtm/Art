// Só no build de PRÉVIA do Netlify (CONTEXT=deploy-preview): põe na landing o botão do Gediel pra passar pelos dados sem preencher,
// e impede que o cadastro de teste crie conta de verdade. Na publicação não faz nada: o botão não existe.
import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const raiz = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), '..');
if (process.env.CONTEXT !== 'deploy-preview') { console.log('previa: fora da prévia, nada a fazer'); process.exit(0); }
const troca = async (f, de, por) => { const t = await readFile(join(raiz, f), 'utf8'); if (!t.includes(de)) throw new Error(f + ': não achei ' + de); await writeFile(join(raiz, f), t.replace(de, () => por)); };
await troca('modo.html', '<!--PREVIA-->', '<button type="button" class="vidro" style="background:#fff;color:#0a1426" onclick="window.EBG_PULOU=1;EBG_PASSA()">Pular (só na prévia)</button>');
await troca('cadastro.html', "  var api=function(b){", "  var api=function(b){return Promise.resolve({erro:'Prévia: aqui a conta seria criada. Nada foi gravado.'});};var _api=function(b){");
console.log('previa: botão de pular os dados ligado');
