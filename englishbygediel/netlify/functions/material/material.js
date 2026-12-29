// Material das aulas, só pra quem pode. Quem monta os dados é scripts/material-fechado.mjs, na publicação.
//   GET /material/lista              → { aulas: { <id da aula>: { b: material, ok: 1|0 (o plano abre), sai: dia em que a aula libera, ou 1 se ainda não foi gravada, pdf } } }
//   GET /material/aulas/<id>.js      → texto da aula (Get By)
//   GET /material/ouvir/<id>.js      → conversa da aula de Listening
//   GET /material/varios?ids=a,b,c   → { textos: { a: '...' } } (livro completo e PDF do livro)
// Precisa do login (Authorization: Bearer) e usa a MESMA regra da área: nova/regras.js (podeAula) e membros-acesso.js (compras, prazos e Maratona).
// Quem lê o banco é o próprio login da pessoa, com as regras de lá: aqui não entra chave de administrador.
let D = null; try { D = require('./dados.json'); } catch (e) {}
const NAO = { 'Cache-Control': 'no-store' };
const resp = (c, corpo, tipo) => ({ statusCode: c, headers: Object.assign({ 'Content-Type': tipo || 'application/json; charset=utf-8', 'X-Robots-Tag': 'noindex', 'X-Content-Type-Options': 'nosniff', Vary: 'Authorization' }, c === 200 ? { 'Cache-Control': 'private, no-cache' } : NAO), body: typeof corpo === 'string' ? corpo : JSON.stringify(corpo) });

/* ── qual é o material da aula: igual ao livroDaAula() da membros.html ── */
const LIVRO = /(^|\n)[ \t]*(?:📘)?[ \t]*livro[ \t]*:[ \t]*([\w-]+)[ \t]*(?=\n|$)/i;
const temVideo = u => /(?:youtu\.be\/|v=|\/shorts\/|\/embed\/|\/live\/)[\w-]{11}/.test(String(u || ''));
const slug = t => String(t || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70).replace(/-+$/, '') || null;
function livroDaAula(l) { const m = (l.description || '').match(LIVRO); if (m) return m[2]; const u = (l.title || '').match(/\b(?:unit|unidade)\s*0*(\d{1,2})\b/i); return u ? 'unit-' + ('0' + u[1]).slice(-2) : slug(l.title); }

/* ── tem o Programa? igual ao carregar() e ao aplicarValidade() de membros-acesso.js ── */
function temPrograma(u, cfg, compras, maratona, agora) {
  const min = x => String(x || '').toLowerCase(), meses = (d, n) => { const f = new Date(d); f.setMonth(f.getMonth() + n); return f.getTime(); }, V = Object.assign({ programaMeses: 6, maratonaMeses: 10, maratonaTrechos: [] }, cfg.validade || {}), md = u.user_metadata || {};
  let meta = md.produto || ''; if (md.pedido && !compras.some(c => String(c.pedido) === String(md.pedido))) meta = '';
  const prog = (cfg.programa || []).concat(['Plano Inteligente', 'Plano Gênio']).map(min), mara = (V.maratonaTrechos || []).map(min), casa = (c, l) => l.some(t => t && min(c.produto).includes(t));
  const mis = (V.missionPlanos || [{ trecho: 'Plano Mission 6 meses', meses: 6 }, { trecho: 'Plano Mission Anual', meses: 12 }]).map(x => ({ t: min(x.trecho), m: +x.meses || 0 })).filter(x => x.t && x.m);
  let venceu = false; const valem = compras.filter(c => {
    if (String(c.pedido || '').indexOf('manual-') === 0) return true;
    const mi = mis.find(x => min(c.produto).includes(x.t)), m = mi ? mi.m : casa(c, mara) ? V.maratonaMeses : casa(c, prog) ? V.programaMeses : 0;
    if (!m || !c.created_at || agora <= meses(c.created_at, m)) return true; venceu = true; return false;
  });
  if (venceu && !valem.some(c => casa(c, prog) || casa(c, mara))) meta = ''; if (mis.some(x => min(meta).includes(x.t))) meta = '';
  const tem = tr => min(tr).split(',').map(x => x.trim()).filter(Boolean).some(t => valem.some(c => min(c.produto).includes(t)) || min(meta).includes(t));
  if ((cfg.programa || []).concat(['Plano Inteligente'], (cfg.planos && cfg.planos.tudo) || ['Plano Gênio', 'Plano Instituição']).some(tem)) return true;
  return maratona.some(m => agora <= meses(m.created_at || agora, V.maratonaMeses || 10));
}

/* ── o que esta pessoa pode ler ── */
const quem = new Map();   // resposta guardada por 1 minuto, pra abrir o livro inteiro sem perguntar ao banco 199 vezes
async function acesso(tok) {
  const agora = Date.now(), g = quem.get(tok); if (g && g.ate > agora) return g.p; if (quem.size > 300) quem.clear();
  const p = (async () => {
    const B = process.env.MEMBROS_URL || D.url, H = { apikey: D.anon, Authorization: 'Bearer ' + tok, 'Content-Type': 'application/json' };
    const pede = async (c, o) => { const r = await fetch(B + c, Object.assign({ headers: H, signal: AbortSignal.timeout(8000) }, o)); if (r.status === 401 || (r.status === 403 && c === '/auth/v1/user')) throw { c: 401 }; if (!r.ok) throw { c: 503, m: c.split('?')[0] + ' ' + r.status }; return r.json(); };
    const u = await pede('/auth/v1/user'); if (!u || !u.id || !u.email) throw { c: 401 }; const em = String(u.email).toLowerCase(), ci = encodeURIComponent(em.replace(/[\\%_*]/g, '\\$&'));
    const [adm, cfg, com, mar, mods, les] = await Promise.all([pede('/rest/v1/rpc/sou_admin', { method: 'POST', body: '{}' }), pede('/rest/v1/acesso?select=dados&id=eq.cfg'), pede('/rest/v1/compras?select=produto,pedido,email,created_at&email=ilike.' + ci),
      pede('/rest/v1/maratona_membros?select=email,created_at&email=ilike.' + ci).catch(e => { if (e.c === 401) throw e; return []; }), pede('/rest/v1/mi_modules?select=id,name,trilha,ord&order=ord'), pede('/rest/v1/mi_lessons?select=id,module_id,title,description,ord,created_at,published,release_at,youtube_url&order=ord,created_at')]);
    const admin = adm === true, seu = x => String(x.email || '').toLowerCase() === em, tudo = admin || temPrograma(u, (cfg[0] || {}).dados || {}, com.filter(seu), mar.filter(seu), agora);
    const aulas = {}, le = {}, M = {}, n = {}; mods.forEach(m => { M[m.id] = m; });
    les.forEach(l => {
      const m = M[l.module_id]; if (!m) return; const i = n[m.id] = (n[m.id] || 0) + 1, b = livroDaAula(l); if (!b || !Object.prototype.hasOwnProperty.call(D.aulas, b)) return;
      const futura = !!l.release_at && +new Date(l.release_at) > agora, pub = l.published || l.release_at; if (!admin && !pub) return;   // sem publicar e sem data: o aluno não vê
      const fecha = !admin && (futura || !(temVideo(l.youtube_url) || D.ouvir[b]));   // igual ao isOpen() da área: com dia marcado ou ainda sem gravação, aparece na lista mas não abre
      const ok = tudo || (m.trilha || 'programa') !== 'programa' || i <= (D.livres[String(m.name).trim()] || 0);
      aulas[l.id] = { b: b, ok: ok ? 1 : 0 }; if (fecha) aulas[l.id].sai = futura ? l.release_at : 1; else if (ok) { le[b] = 1; if (D.pdfs[b]) aulas[l.id].pdf = D.pdfs[b]; }
    });
    return { admin: admin, aulas: aulas, pode: b => Object.prototype.hasOwnProperty.call(D.aulas, b) && (admin || le[b] === 1) };
  })();
  quem.set(tok, { ate: agora + 60000, p: p }); p.catch(() => quem.delete(tok)); return p;
}

exports.handler = async (event) => {
  if (!D) return resp(404, { erro: 'sem dados' }); if (event.httpMethod !== 'GET') return resp(405, { erro: 'só leitura' });
  const h = event.headers || {}, tok = ((h.authorization || h.Authorization || '').match(/^Bearer\s+([\w.-]+)$/i) || [])[1]; if (!tok) return resp(401, { erro: 'entre na plataforma' });
  const c = String(event.path || '').replace(/^.*?\/material(?:\/|$)/, ''), m = c.match(/^(aulas|ouvir)\/([\w-]+)\.js$/);
  if (!m && c !== 'lista' && c !== 'varios') return resp(404, { erro: 'não achei' });
  let a; try { a = await acesso(tok); } catch (e) { if (e && e.c === 401) return resp(401, { erro: 'entre de novo' }); console.log('material:', (e && (e.m || e.message)) || e); return resp(503, { erro: 'tente de novo' }); }
  if (c === 'lista') return resp(200, { admin: a.admin, aulas: a.aulas });
  if (c === 'varios') { const o = {}; String((event.queryStringParameters || {}).ids || '').split(',').slice(0, 80).forEach(b => { if (a.pode(b)) o[b] = D.aulas[b]; }); return resp(200, { textos: o }); }
  if (!Object.prototype.hasOwnProperty.call(D.aulas, m[2])) return resp(404, { erro: 'não achei' });
  if (!a.pode(m[2])) return resp(403, { erro: 'fora do plano' });
  const t = (m[1] === 'aulas' ? D.aulas : D.ouvir)[m[2]]; return t ? resp(200, t, 'text/javascript; charset=utf-8') : resp(404, { erro: 'não achei' });
};
exports._teste = { temPrograma, livroDaAula };
