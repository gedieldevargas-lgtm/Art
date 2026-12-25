// Área nova · Indique e ganhe automático. O link do aluno já leva o cupom dele na campanha (utm_campaign) e a venda da Kiwify já cai na tabela "vendas" do Hub.
// Aqui: acha as vendas pagas com o cupom de quem está logado, conta os amigos e, depois dos 7 dias de garantia da compra, libera o prêmio na conta dele.
// 1 amigo = e-book de viagem · 2 = Plano Gênio + 2 aulas particulares · 5 = +3 meses. Nada muda na Kiwify nem na estrutura do banco.
// No endereço de teste só conta e mostra: não grava nada.
const URL_MEMBROS = process.env.MEMBROS_URL || 'https://jzdxcefnlwjgimymgsux.supabase.co';
const DIAS = 7;
const resp = (s, o) => ({ statusCode: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(o) });
const limpo = x => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const fim = id => String(id).replace(/[^a-z0-9]/gi, '').slice(-4).toUpperCase();
const cupom = u => { const m = u.user_metadata || {}, n = limpo(String(m.full_name || m.name || u.email.split('@')[0]).trim().split(/\s+/)[0]).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8) || 'ALUNO'; return n + fim(u.id); };
const primeiro = n => String(n || 'Amigo').trim().split(/\s+/)[0].slice(0, 40);

// conta pura, sem rede: quem conta, quem já passou da garantia
function contar({ usuario, vendas, manuais, sozinho, agora }) {
  const exato = cupom(usuario), rx = new RegExp('^[A-Z]{1,8}' + fim(usuario.id) + '$'), eu = usuario.email.toLowerCase(), vistos = new Set(), l = [];
  for (const v of vendas) {
    const c = String(v.utm_campaign || '').toUpperCase(), m = String(v.email || '').toLowerCase();
    if (String(v.utm_source).toLowerCase() !== 'indicacao' || !rx.test(c) || (c !== exato && !sozinho) || !m || m === eu || vistos.has(m)) continue;
    if (!/^(paid|approved)$/.test(String(v.status || '').toLowerCase())) continue;
    vistos.add(m); l.push({ pedido: String(v.pedido), nome: primeiro(v.nome), cod: c, em: v.pago_em || v.created_at, certo: new Date(agora) - new Date(v.pago_em || v.created_at) >= DIAS * 864e5 });
  }
  const auto = manuais.filter(x => / #/.test(x.cupom || '')), mao = manuais.filter(x => !/ #/.test(x.cupom || ''));
  const novos = l.filter(x => !auto.some(a => a.cupom.endsWith(' #' + x.pedido)) && !mao.some(a => limpo(primeiro(a.indicado_nome)).toLowerCase() === limpo(x.nome).toLowerCase()));
  const conferidos = l.filter(x => x.certo && !mao.some(a => limpo(primeiro(a.indicado_nome)).toLowerCase() === limpo(x.nome).toLowerCase())).length;
  const caiu = auto.filter(a => !l.some(x => a.cupom.endsWith(' #' + x.pedido)));   // compra devolvida: deixa de contar
  return { n: mao.length + auto.length - caiu.length + novos.length, liberado: mao.length + conferidos, novos, caiu };
}

exports.contar = contar; exports.cupom = cupom;
exports.handler = async event => {
  if (event.httpMethod !== 'POST') return resp(405, { erro: 'use POST' });
  const KM = process.env.MEMBROS_SERVICE_KEY, HU = (process.env.SUPABASE_URL || '').replace(/\/$/, ''), KH = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!KM || !HU || !KH) return resp(500, { erro: 'sem configuração' });
  const token = (event.headers.authorization || '').replace(/^Bearer\s+/i, ''); if (!token) return resp(401, { erro: 'entre primeiro' });
  const M = { apikey: KM, Authorization: `Bearer ${KM}`, 'Content-Type': 'application/json' }, H = { apikey: KH, Authorization: `Bearer ${KH}` };
  const ler = async (u, h) => { const r = await fetch(u, { headers: h }); if (!r.ok) throw new Error('leitura ' + r.status); return r.json(); };
  const teste = /^deploy-preview-|^localhost/.test(event.headers.host || '');
  try {
    const r = await fetch(`${URL_MEMBROS}/auth/v1/user`, { headers: { apikey: KM, Authorization: `Bearer ${token}` } }); if (!r.ok) return resp(401, { erro: 'sessão expirada' });
    let u = await r.json(), p = {}; try { p = JSON.parse(event.body || '{}'); } catch (e) {}
    let todos = null; const lista = async () => { if (todos) return todos; todos = []; for (let i = 1; i < 30; i++) { const j = await ler(`${URL_MEMBROS}/auth/v1/admin/users?page=${i}&per_page=1000`, M), a = j.users || []; todos.push(...a); if (a.length < 1000) break; } return todos; };
    if (p.email) {   // o professor confere outra pessoa
      const ad = await ler(`${URL_MEMBROS}/rest/v1/admins?select=email&email=eq.${encodeURIComponent(u.email.toLowerCase())}`, M); if (!ad.length) return resp(403, { erro: 'só o professor' });
      u = (await lista()).find(x => String(x.email).toLowerCase() === String(p.email).toLowerCase()); if (!u) return resp(404, { erro: 'aluno não encontrado' });
    }
    const em = u.email.toLowerCase(), f = fim(u.id);
    const [vendas, manuais, cfg] = await Promise.all([
      ler(`${HU}/rest/v1/vendas?select=pedido,status,nome,email,utm_source,utm_campaign,pago_em,created_at&utm_source=eq.indicacao&utm_campaign=ilike.*${f}&limit=200`, H),
      ler(`${URL_MEMBROS}/rest/v1/mi_indicacoes?select=id,indicado_nome,cupom&indicador_email=eq.${encodeURIComponent(em)}`, M),
      ler(`${URL_MEMBROS}/rest/v1/acesso?select=dados&id=eq.cfg`, M)]);
    // trocou de nome depois de mandar o link: o cupom antigo ainda vale, se o final dele for só desta pessoa
    let sozinho = false; if (vendas.some(v => String(v.utm_campaign).toUpperCase() !== cupom(u))) sozinho = (await lista()).filter(x => fim(x.id) === f).length === 1;
    const c = contar({ usuario: u, vendas, manuais, sozinho, agora: Date.now() }); let novo = false;
    if (!teste) {
      const grava = (url, corpo, pref) => fetch(url, { method: 'POST', headers: { ...M, Prefer: pref }, body: JSON.stringify(corpo) });
      if (c.novos.length) await grava(`${URL_MEMBROS}/rest/v1/mi_indicacoes`, c.novos.map(x => ({ indicador_email: em, indicado_nome: x.nome, cupom: `${x.cod} #${x.pedido}` })), 'return=minimal');
      for (const x of c.caiu) await fetch(`${URL_MEMBROS}/rest/v1/mi_indicacoes?id=eq.${x.id}`, { method: 'DELETE', headers: M });
      const ebook = (((cfg[0] || {}).dados || {}).indicacao || {}).ebook || 'Passaporte do Inglês', dar = [];
      if (c.liberado >= 1) dar.push(['IND1-', ebook]); if (c.liberado >= 2) dar.push(['IND2-', 'Plano Gênio'], ['IND2A-', 'Prêmio: 2 aulas particulares']); if (c.liberado >= 5) dar.push(['IND5-', 'Prêmio: +3 meses']);
      if (dar.length) { const tem = (await ler(`${URL_MEMBROS}/rest/v1/compras?select=pedido&email=eq.${encodeURIComponent(em)}&pedido=like.IND*`, M)).map(x => x.pedido), falta = dar.filter(d => !tem.includes(d[0] + em)); if (falta.length) { const g = await grava(`${URL_MEMBROS}/rest/v1/compras?on_conflict=pedido`, falta.map(d => ({ pedido: d[0] + em, email: em, produto_id: 'indicacao', produto: d[1] })), 'resolution=ignore-duplicates,return=minimal'); novo = g.ok; } }
    }
    return resp(200, { n: c.n, liberado: c.liberado, novo, teste });
  } catch (e) { return resp(502, { erro: 'não consegui conferir agora' }); }
};
