// Gera vocab/aulas.js a partir do vocabulário dos livros das aulas (livro/aulas/*.js).
// Rode de dentro de englishbygediel:  node vocab/gerar-aulas.mjs
import fs from 'fs';
const out = {}; let n = 0;
for (const f of fs.readdirSync('livro/aulas').filter(f => f.endsWith('.js')).sort()) {
  globalThis.window = { LIVRO_AULAS: {} };
  try { (0, eval)(fs.readFileSync('livro/aulas/' + f, 'utf8')); } catch (e) { continue; }
  for (const [id, a] of Object.entries(window.LIVRO_AULAS || {})) {
    const w = [], visto = new Set();
    (a.revisar || []).forEach(b => { if (b.tipo !== 'vocab') return; (b.itens || []).forEach(it => {
      const en = String(it[0] || '').trim(), pt = String(it[1] || '').trim();
      if (!en || !pt || /[→\/(|=]/.test(en) || en.split(' ').length > 6 || en.length > 42 || visto.has(en.toLowerCase())) return;
      visto.add(en.toLowerCase()); w.push([en.replace(/[.!]$/, ''), pt.replace(/\.$/, '')]);
    }); });
    if (w.length) { out[id] = { t: a.titulo || id, n: a.nivel || '', w }; n += w.length; }
  }
}
fs.writeFileSync('vocab/aulas.js', '/* Vocabulário de cada aula (gerado por vocab/gerar-aulas.mjs a partir de livro/aulas). Não edite à mão. */\nwindow.EBG_VOCAB_AULAS=' + JSON.stringify(out) + ';\n');
console.log(Object.keys(out).length + ' aulas, ' + n + ' itens');
