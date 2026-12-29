/* Monta nova/listening/*.js a partir dos textos de nova/conteudo/*.txt e dos tempos de cada fala (nova/conteudo/tempos.json, que sai junto com a gravação).
   Uso: node scripts/conteudo.mjs */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), le = f => fs.readFileSync(path.join(R, f), 'utf8'), tem = f => fs.existsSync(path.join(R, f));
const T = JSON.parse(le('nova/conteudo/tempos.json')); const VZ = '?v=2';   // a voz fica guardada 30 dias no aparelho: subir este número quando os áudios forem regravados
const ADIANTA = .08;   // a voz marca o som um pouco depois de ele começar (medido com um segundo alinhador: 0,09 s)
let n = 0, falta = [], NO_AR = ['historia', 'debate', 'ditado', 'profissao'];   // práticas já liberadas na área nova
const CENA = {}; if (tem('nova/conteudo/cenas.txt')) le('nova/conteudo/cenas.txt').split('\n').forEach(l => { const m = l.match(/^([abc][12]-\d) (.+)/); if (m) CENA['historia-' + m[1]] = m[2].trim().split(' ').map(x => x.split(':').map(Number)); });
export function ler(txt) {
  const L = []; let c;
  txt.split('\n').forEach(l => {
    if (l[0] === '@') { const p = l.slice(1).split('|'); c = { id: p[0], h: p, f: [], q: [], r: [] }; L.push(c); }
    else if (/^[FMNW]: /.test(l)) { const x = l.slice(3), i = x.indexOf(' = '); c.f.push([l[0], i < 0 ? x : x.slice(0, i), i < 0 ? '' : x.slice(i + 3)]); }
    else if (/^[12]> /.test(l)) { const x = l.slice(3), i = x.indexOf(' = '); c.r.push([i < 0 ? x : x.slice(0, i), i < 0 ? '' : x.slice(i + 3)]); }
    else if (l[0] === '?') c.q.push(l.slice(1).trim().split('|').map(s => s.trim()));
  }); return L;
}
function grava(id, d) {
  const t = T[id]; if (!t || t.t.length !== d.f.length || !tem(d.mp3)) { falta.push(id); return; }
  if (CENA[id]) { const c = CENA[id].filter(x => tem('nova/img/historia/' + x[1] + '.webp')); if (c.length) d.c = c.map((x, i) => [i ? t.t[x[0]][0] : 0, x[1]]); else d.c = [[0, /-6$/.test(id) ? 21 : 43]]; if (c.length !== CENA[id].length) falta.push('cenas ' + id); }
  d.mp3 += VZ; d.s = Math.round(t.d); d.f = d.f.map((x, i) => [...x, t.t[i][0], ...(t.w && t.w[i].length === x[1].split(/\s+/).length ? [t.w[i].map(s => +Math.max(t.t[i][0], s - ADIANTA).toFixed(2))] : [])]); fs.writeFileSync(path.join(R, 'nova/listening', id + '.js'), '/* GERADO por scripts/conteudo.mjs. Não editar aqui: mexa em nova/conteudo/. */\n(window.EBG_OV=window.EBG_OV||{})[' + JSON.stringify(id) + ']=' + JSON.stringify(d) + ';\n'); n++;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
fs.mkdirSync(path.join(R, 'nova/listening'), { recursive: true });
const tit = {}; fs.readdirSync(path.join(R, 'livro/aulas')).filter(f => /^elllo-/.test(f)).forEach(f => { const s = le('livro/aulas/' + f); tit[f.slice(0, -3)] = JSON.parse(s.match(/"titulo": ("(?:[^"\\]|\\.)*")/)[1]); });
ler(le('nova/conteudo/listening.txt')).forEach(c => grava(c.id, { mp3: 'nova/voz/listening/' + c.id + '.mp3', t: tit[c.id], n: { F: c.h[3], M: c.h[4] }, f: c.f, q: c.q, ...(tem('nova/pdf/' + c.id + '.pdf') ? { pdf: 'nova/pdf/' + c.id + '.pdf' } : {}) }));
if (tem('nova/conteudo/podcasts.txt')) ler(le('nova/conteudo/podcasts.txt')).forEach(c => grava(c.id, { mp3: 'nova/voz/conversa/' + c.id + '.mp3', t: c.h[1], n: { F: c.h[4], M: c.h[5] }, f: c.f }));
if (tem('nova/conteudo/historia.txt')) ler(le('nova/conteudo/historia.txt')).forEach(c => { const v = c.id.toLowerCase(); grava('historia-' + v + '-' + c.h[1], { mp3: `nova/voz/historia/${v}-${c.h[1]}.mp3`, t: c.h[2], n: { N: '', M: 'Leo', F: 'Maya', W: 'Mr. Webb' }, f: c.f, q: c.q }); });
if (tem('nova/conteudo/debates.txt')) { const LS = {}; ler(le('nova/conteudo/debates.txt')).forEach(c => { const v = c.id.toLowerCase(), k = `nova/voz/debate/${v}-${c.h[1]}`; (LS[c.id] = LS[c.id] || []).push([c.h[2], c.h[5] || '']); if (![1, 2].every(n => tem(`${k}-${n}.mp3`))) return falta.push('debate-' + v + '-' + c.h[1]); grava('debate-' + v + '-' + c.h[1], { mp3: k + '.mp3', t: c.h[2], n: { F: c.h[3], M: c.h[4] }, f: c.f, r: c.r.map((x, i) => [...x, `${k}-${i + 1}.mp3`]) }); });
  fs.writeFileSync(path.join(R, 'nova/conversas.js'), '/* GERADO por scripts/conteudo.mjs. Não editar aqui. EBG_OVL: aulas de Listening com conversa nossa. EBG_DEBATES: perguntas de nova/conteudo/debates.txt. */\nwindow.EBG_OVL=' + JSON.stringify(ler(le('nova/conteudo/listening.txt')).map(c => c.id).filter(i => T[i])) + ';\nwindow.EBG_PRONTO=' + JSON.stringify([['historia', 36], ['debate', 30]].filter(x => Object.keys(T).filter(i => i.startsWith(x[0] + '-') && tem(`nova/listening/${i}.js`)).length === x[1]).map(x => x[0]).concat(['ditado', 'profissao'].filter(x => tem('nova/' + x + '.js'))).filter(x => NO_AR.includes(x))) + ';\nwindow.EBG_DEBATES=' + JSON.stringify(LS) + ';\n'); }
if (tem('nova/conteudo/profissao.txt')) { const O = {}; let a; le('nova/conteudo/profissao.txt').split('\n').forEach(l => { if (l[0] === '@') { const p = l.slice(1).split('|'); O[p[0]] = a = { n: p[1], i: p[2] }; } else if (/^S: /.test(l)) a.s = l.slice(3).split(' | '); else if (/^[ABC][12]: /.test(l)) a[l.slice(0, 2)] = l.slice(4).split(' ## '); });
  fs.writeFileSync(path.join(R, 'nova/profissao-frases.js'), '/* GERADO por scripts/conteudo.mjs a partir de nova/conteudo/profissao.txt. Não editar aqui. */\nwindow.EBG_PF=' + JSON.stringify(O) + ';\n'); }
console.log('conversas montadas: ' + n + (falta.length ? ' · falta gravar: ' + falta.join(', ') : ''));
}
