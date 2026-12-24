/* Monta a area.html (área de membros nova) a partir da membros.html (a atual).
   A membros.html nunca é alterada. A nova é a mesma página, com o mesmo login, banco e funções, mais a pasta nova/ por cima.
   Consertou algo na atual? Rode este arquivo (a Netlify roda sozinha no build) e a nova recebe junto.
   Se algo der errado aqui, só avisa: nunca derruba a publicação do site. */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
try {
  const v = f => f + '?v=' + crypto.createHash('md5').update(fs.readFileSync(path.join(raiz, f))).digest('hex').slice(0, 8);
  const js = f => `<script src="${v(f)}"></script>`;
  let h = fs.readFileSync(path.join(raiz, 'membros.html'), 'utf8');
  const troca = (re, por, oque) => { if (!re.test(h)) throw new Error('não achei ' + oque + ' na membros.html'); h = h.replace(re, () => por); };
  troca(/<\/style>\s*<!-- LOGIN SCREEN -->/, `</style>\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Albert+Sans:wght@400;500;600;700;800&display=swap">\n<link rel="stylesheet" href="${v('nova/nova.css')}">\n<script>document.documentElement.classList.add('nova')</script>\n\n<!-- LOGIN SCREEN -->`, 'o fim do estilo');
  troca(/<script src="membros-modo\.js[^>]*><\/script>/, js('nova/regras.js'), 'membros-modo.js');
  troca(/<script src="membros-gratis\.js[^>]*><\/script>\n?/, '', 'membros-gratis.js');
  troca(/<script src="membros-topo\.js[^>]*><\/script>\n?/, '', 'membros-topo.js');
  troca(/(?=<script src="membros-idioma\.js)/, js('nova/ingles.js') + '\n', 'membros-idioma.js');
  troca(/<\/body>/, [js('nova/icones.js'), js('nova/capas.js'), js('nova/nova.js')].join('\n') + '\n</body>', 'o fim da página');
  h = h.replace('<!doctype html>', '<!doctype html>\n<!-- GERADA por scripts/nova-area.mjs a partir da membros.html. Não editar aqui: mexa na pasta nova/. -->');
  fs.writeFileSync(path.join(raiz, 'area.html'), h);
  console.log('area.html montada (' + Math.round(h.length / 1024) + ' KB)');
} catch (e) { console.log('[área nova] não montei a area.html: ' + e.message + '. A área atual não é afetada.'); }
