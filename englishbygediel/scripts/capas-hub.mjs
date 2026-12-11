// Roda no build do Netlify: copia as capas do Hub (pasta capas/hub do Supabase) pra dentro do site,
// em img/capas-hub/, e escreve hub-capas-locais.js com a lista do que foi copiado.
// O Hub usa a cópia do Netlify e só cai no Supabase se a capa for nova (subida depois do último deploy).
// Se der qualquer erro, o build segue normalmente (o Hub continua carregando do Supabase).
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const pasta = join(raiz, 'img', 'capas-hub');
const saida = join(raiz, 'hub-capas-locais.js');
const escrever = mapa => writeFile(saida, '// gerado no build por scripts/capas-hub.mjs\nwindow.HUB_CAPAS_LOCAIS = ' + JSON.stringify(mapa) + ';\n');

try {
  const cfg = await readFile(join(raiz, 'config.js'), 'utf8');
  const url = (cfg.match(/supabaseUrl:\s*'([^']+)'/) || [])[1];
  const chave = (cfg.match(/supabaseAnonKey:\s*'([^']+)'/) || [])[1];
  if (!url || !chave) throw new Error('config.js sem supabaseUrl/supabaseAnonKey');
  const base = url.replace(/\/$/, '');
  const r = await fetch(`${base}/rest/v1/site_config?id=eq.hub&select=dados`, { headers: { apikey: chave, Authorization: `Bearer ${chave}` } });
  if (!r.ok) throw new Error('site_config respondeu ' + r.status);
  const texto = JSON.stringify(await r.json());
  const prefixo = `${base}/storage/v1/object/public/capas/`;
  const re = new RegExp(prefixo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([A-Za-z0-9_./-]+\\.(?:webp|png|jpe?g|gif|avif))', 'g');
  const caminhos = [...new Set([...texto.matchAll(re)].map(m => m[1]))].filter(c => !c.includes('..'));
  await mkdir(pasta, { recursive: true });
  const mapa = {};
  for (const c of caminhos) {
    try {
      const resp = await fetch(prefixo + c);
      if (!resp.ok) { console.log('capas-hub: pulei', c, resp.status); continue; }
      const nome = c.replace(/\//g, '__');
      await writeFile(join(pasta, nome), Buffer.from(await resp.arrayBuffer()));
      mapa[c] = 'img/capas-hub/' + nome;
    } catch (e) { console.log('capas-hub: pulei', c, e.message); }
  }
  await escrever(mapa);
  console.log(`capas-hub: ${Object.keys(mapa).length} de ${caminhos.length} capas copiadas pro site`);
} catch (e) {
  console.log('capas-hub: não copiei as capas (' + e.message + '); o Hub segue usando o Supabase');
  await escrever({});
}
