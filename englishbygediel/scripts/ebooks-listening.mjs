/* E-books das 50 aulas de Listening com a conversa gravada pra plataforma (nova/conteudo/listening.txt). O desenho é o de livro/ebook.html e os originais em livro/pdf não mudam.
   Uso: servidor na pasta englishbygediel e node scripts/ebooks-listening.mjs PORTA [id id] */
import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), { ler } = await import('./conteudo.mjs'), [porta, ...so] = process.argv.slice(2);
const L = ler(fs.readFileSync(path.join(R, 'nova/conteudo/listening.txt'), 'utf8')).filter(c => !so.length || so.includes(c.id)), b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
fs.mkdirSync(path.join(R, 'nova/pdf'), { recursive: true });
const muda = (a, c) => {
  const N = { F: c.h[3], M: c.h[4] }, R = (a.ebook.mapa || {}).ramos || []; a.midiaPrincipal = {};
  R.forEach(r => { if (r.t === 'Ouça') r.itens = ['1ª vez: só ouvindo', '2ª: lendo junto']; if (r.t === 'Quem fala') r.itens = [N.F + ' e ' + N.M]; });
  a.ebook.resumo = a.ebook.resumo.map(x => /quem fala, os sotaques/.test(x) ? 'Entender a conversa entre ' + N.F + ' e ' + N.M + '.' : x);
  if (a.missao && a.missao.tarefa) a.missao.tarefa = a.missao.tarefa.replace('acompanhando a transcrição no elllo.org', 'lendo junto');
  for (let i = 0; i < c.f.length; i += 6) a.revisar.push({ tipo: 'dialogo', titulo: i ? 'A conversa (continua)' : 'A conversa', falas: c.f.slice(i, i + 6).map(f => [N[f[0]], f[1], f[2]]) });
  a.exercicios = a.exercicios.filter(x => x.id !== 'enquanto');
};
await Promise.all([0, 1, 2].map(async w => { for (let i = w; i < L.length; i += 3) {
  const c = L[i], p = await b.newPage(); await p.route(/livro\/aulas\/.*\.js/, async r => { const x = await r.fetch(); r.fulfill({ response: x, body: await x.text() + `\n(${muda})(window.LIVRO_AULAS[${JSON.stringify(c.id)}],${JSON.stringify(c)});` }); });
  await p.goto(`http://localhost:${porta}/livro/ebook.html?u=${c.id}&pdf=1`, { waitUntil: 'networkidle' }); await p.waitForSelector('body[data-pronto]', { timeout: 15000 }); await p.evaluate(() => document.fonts.ready);
  const r = await p.evaluate(() => ({ n: document.querySelectorAll('.pg').length, vaza: [...document.querySelectorAll('.col')].filter(c => c.scrollHeight > c.clientHeight + 2).length, elllo: /elllo/i.test(document.body.innerText), fonte: document.fonts.check('12px "Plus Jakarta Sans"') && document.fonts.size }));
  await p.pdf({ path: path.join(R, 'nova/pdf', c.id + '.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true }); await p.close(); if (r.vaza || r.elllo || so.length) console.log(c.id, JSON.stringify(r));
} })); await b.close(); console.log('e-books: ' + L.length);
