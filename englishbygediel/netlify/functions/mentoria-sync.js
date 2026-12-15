// Recebe do script do Google (Agenda + Drive do Gediel) os encontros de mentoria e os resumos do Meet,
// e grava na área de membros. Só aceita quem manda a senha MENTORIA_SYNC_SECRET (variável no Netlify).
// A chave do Supabase fica só aqui (MEMBROS_SERVICE_KEY, a mesma do membros-admin).
const URL_MEMBROS = process.env.MEMBROS_URL || 'https://jzdxcefnlwjgimymgsux.supabase.co';
const resp = (status, obj) => ({ statusCode: status, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(obj) });
const norm = (x) => String(x || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const slug = (x) => norm(x).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) || 'aluno';
const crypto = require('crypto');

// "English - João Alberto - 2026/12/15 10:00 GMT-03:00 - Anotações do Gemini" → "João Alberto"
function nomeDoTitulo(t) {
  let s = String(t || '').replace(/\s*-\s*\d{4}\/\d{2}\/\d{2}.*$/, '').replace(/\s*-\s*(Anota[cç][oõ]es do Gemini|Notes by Gemini).*$/i, '');
  s = s.replace(/^(english|ingl[eê]s|mentoria|aula)\s*[-–:|]\s*/i, '').replace(/\s*[-–:|]\s*(english|ingl[eê]s|mentoria|aula)$/i, '');
  return s.trim();
}
// separa as partes que o Gemini escreve: Resumo / Detalhes / Próximas etapas
function partes(texto) {
  const t = String(texto || '').replace(/\r/g, '');
  const pega = (re) => { const m = t.match(re); return m ? m[1].trim() : ''; };
  const resumo = pega(/(?:^|\n)\s*(?:Resumo|Summary)\s*\n([\s\S]*?)(?=\n\s*(?:Detalhes|Details|Pr[oó]ximas etapas|Pr[oó]ximos passos|Suggested next steps|Next steps)\b|$)/i);
  const proximos = pega(/(?:^|\n)\s*(?:Pr[oó]ximas etapas sugeridas|Pr[oó]ximas etapas|Pr[oó]ximos passos|Suggested next steps|Next steps)\s*\n([\s\S]*?)(?=\n\s*(?:Detalhes|Details|Voc[eê] deve revisar|You should review)\b|$)/i);
  return { resumo: resumo.slice(0, 4000) || t.slice(0, 600), proximos: proximos.slice(0, 3000) };
}
// assuntos: os títulos das seções de "Detalhes" (o Gemini escreve "Tema: explicação") + temas conhecidos
const TEMAS = ['Pronúncia', 'Listening', 'Speaking', 'Reading', 'Writing', 'Vocabulário', 'Gramática', 'Past simple', 'Present perfect', 'Present simple', 'Future', 'Phrasal verbs', 'Modal verbs', 'Conditionals', 'Perguntas', 'Preposições', 'Entrevista', 'Viagem', 'Trabalho', 'Reunião', 'Apresentação', 'E-mails', 'Small talk', 'Música', 'Série', 'Visto'];
function assuntos(texto) {
  const t = String(texto || ''), out = [];
  (t.match(/(?:^|\n)\s*[•*\-]?\s*([A-ZÀ-Úa-zà-ú0-9][^:\n]{2,40}):\s/g) || []).forEach((m) => {
    const s = m.replace(/^[\s•*\-]+/, '').replace(/:\s*$/, '').trim();
    if (s.split(/\s+/).length <= 5 && !/^(resumo|detalhes|summary|details|https?)$/i.test(s) && !out.some((x) => norm(x) === norm(s))) out.push(s);
  });
  const nt = norm(t);
  TEMAS.forEach((x) => { if (nt.includes(norm(x)) && !out.some((y) => norm(y) === norm(x))) out.push(x); });
  return out.slice(0, 8);
}

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return resp(405, { erro: 'use POST' });
  const KEY = process.env.MEMBROS_SERVICE_KEY, SEG = process.env.MENTORIA_SYNC_SECRET;
  if (!KEY || !SEG) return resp(500, { erro: 'Faltam as variáveis MEMBROS_SERVICE_KEY e MENTORIA_SYNC_SECRET no Netlify.' });
  const dado = String(event.headers['x-sync-key'] || '');
  if (dado.length !== SEG.length || !crypto.timingSafeEqual(Buffer.from(dado), Buffer.from(SEG))) return resp(401, { erro: 'senha errada' });
  let p; try { p = JSON.parse(event.body || '{}'); } catch (e) { return resp(400, { erro: 'pedido inválido' }); }
  const H = { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' };
  const rest = async (path, opt = {}) => {
    const r = await fetch(`${URL_MEMBROS}/rest/v1/${path}`, Object.assign({ headers: Object.assign({}, H, opt.headers || {}) }, opt));
    const txt = await r.text(); let j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) {}
    if (!r.ok) throw new Error((j && (j.message || j.hint)) || txt || ('erro ' + r.status));
    return j;
  };

  // acha a mentoria: pela série da Agenda, por e-mail de convidado ou pelo nome no título
  async function acharMentoria(serie, convidados, titulo, criar, dia, hora) {
    const todas = await rest('mi_mentorias?select=id,nome,emails,evento_cal,sala,pasta_drive,ativo');
    const em = (convidados || []).map((x) => String(x).toLowerCase()).filter((x) => x && !/gediel|vargasgediel/.test(x));
    let m = serie && todas.find((x) => x.evento_cal === serie);
    if (!m && em.length) m = todas.find((x) => (x.emails || []).some((e) => em.includes(String(e).toLowerCase())));
    const nome = nomeDoTitulo(titulo);
    if (!m && nome) m = todas.find((x) => norm(x.nome) === norm(nome)) || todas.find((x) => norm(nome).length > 3 && (norm(x.nome).startsWith(norm(nome)) || norm(nome).startsWith(norm(x.nome))));
    if (!m && criar && nome) {
      const novo = { nome: nome.slice(0, 120), tipo: em.length > 2 ? 'turma' : em.length === 2 ? 'casal' : 'particular', emails: em, sala: slug(nome) + '-' + crypto.randomBytes(2).toString('hex'), evento_cal: serie || null, ativo: true,
        dias: Number.isInteger(dia) ? [dia] : [], hora: /^\d{2}:\d{2}$/.test(hora || '') ? hora : null };
      m = (await rest('mi_mentorias', { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify(novo) }))[0];
      m._nova = true;
    } else if (m) {
      const upd = {};
      if (serie && !m.evento_cal) upd.evento_cal = serie;
      const faltam = em.filter((e) => !(m.emails || []).map((x) => String(x).toLowerCase()).includes(e));
      if (faltam.length) upd.emails = (m.emails || []).concat(faltam);
      if (Object.keys(upd).length) await rest(`mi_mentorias?id=eq.${m.id}`, { method: 'PATCH', body: JSON.stringify(upd) });
    }
    return m || null;
  }

  try {
    // 1) encontro criado ou mudado na Agenda
    if (p.acao === 'evento') {
      const m = await acharMentoria(p.serie_id, p.convidados, p.titulo, true, p.dia, p.hora);
      if (!m) return resp(200, { ok: false, motivo: 'sem nome no título' });
      const passou = p.fim && new Date(p.fim) < new Date();
      const linha = { mentoria_id: m.id, evento_id: String(p.evento_id).slice(0, 200), inicio: p.inicio, fim: p.fim || null, meet_url: p.meet || null, status: p.cancelado ? 'cancelado' : passou ? 'feito' : 'confirmado', tipo: 'Agenda' };
      await rest('mi_mentoria_encontros?on_conflict=evento_id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' }, body: JSON.stringify(linha) });
      return resp(200, { ok: true, mentoria_id: m.id, nome: m.nome, nova: !!m._nova, pasta: m.pasta_drive || null });
    }
    // 2) resumo do Meet (Anotações do Gemini) que chegou no Drive
    if (p.acao === 'relatorio') {
      let m = null;
      if (p.evento_id) { const e = await rest(`mi_mentoria_encontros?select=mentoria_id&evento_id=eq.${encodeURIComponent(p.evento_id)}`); if (e && e[0]) m = { id: e[0].mentoria_id }; }
      if (!m) m = await acharMentoria(p.serie_id, p.convidados, p.titulo, true);
      if (!m) return resp(200, { ok: false, motivo: 'não achei o aluno' });
      const pt = partes(p.texto);
      const linha = { mentoria_id: m.id, data: p.data, titulo: String(p.titulo || '').slice(0, 300), resumo: pt.resumo, proximos: pt.proximos, texto: String(p.texto || '').slice(0, 60000), assuntos: assuntos(p.texto), doc_url: p.doc_url || null, drive_id: String(p.drive_id).slice(0, 200), evento_id: p.evento_id || null, fonte: 'gemini' };
      await rest('mi_mentoria_relatorios?on_conflict=drive_id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' }, body: JSON.stringify(linha) });
      if (p.evento_id) await rest(`mi_mentoria_encontros?evento_id=eq.${encodeURIComponent(p.evento_id)}`, { method: 'PATCH', body: JSON.stringify({ status: 'feito' }) });
      return resp(200, { ok: true, mentoria_id: m.id });
    }
    // 3) pasta do aluno criada no Drive
    if (p.acao === 'pasta' && p.mentoria_id && p.pasta_url) {
      await rest(`mi_mentorias?id=eq.${encodeURIComponent(p.mentoria_id)}`, { method: 'PATCH', body: JSON.stringify({ pasta_drive: String(p.pasta_url).slice(0, 400) }) });
      return resp(200, { ok: true });
    }
    return resp(400, { erro: 'ação desconhecida' });
  } catch (e) { return resp(500, { erro: String(e.message || e).slice(0, 300) }); }
};
