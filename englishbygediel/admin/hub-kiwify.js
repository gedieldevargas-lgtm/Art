/* Aba Produtos → "Produtos da Kiwify": todos os produtos que você vende na Kiwify,
   com as vendas de cada um (da tabela vendas), e um botão pra colocar o produto no Hub.
   Usa a função /.netlify/functions/kiwify-api (precisa das chaves da API da Kiwify no Netlify). */
(() => {
  const A = window.EBG_ADMIN;
  if (!A) return;
  const { sb, aviso } = A;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const real = v => Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const norm = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  let produtos = [], vendas = [], noHub = new Set(), linkHub = new Map(), digitados = {};

  async function api(acao, extra = {}) {
    const { data } = await sb.auth.getSession();
    const r = await fetch('/.netlify/functions/kiwify-api', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session ? data.session.access_token : ''}` },
      body: JSON.stringify({ acao, ...extra })
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.erro || ('erro ' + r.status));
    return j;
  }

  async function carregarVendas() {
    const out = [];
    for (let de = 0; de < 20000; de += 1000) {
      const { data, error } = await sb.from('vendas').select('pedido,produto,produto_id,status,valor,created_at').range(de, de + 999);
      if (error) return out;
      out.push(...data); if (data.length < 1000) break;
    }
    // o "pedido" já é único no banco (vendas.sql), mas nunca conta a mesma venda duas vezes aqui também
    const vistas = new Map();
    out.forEach(v => { const k = v.pedido || `${v.produto_id || ''}|${v.produto || ''}|${v.created_at || ''}`; if (!vistas.has(k)) vistas.set(k, v); });
    return [...vistas.values()];
  }
  async function carregarHub() {
    const { data } = await sb.from('site_config').select('dados').eq('id', 'hub').maybeSingle();
    const cards = (data && data.dados && data.dados.cards) || [];
    noHub = new Set(cards.map(c => c.id).concat(cards.map(c => norm(c.titulo))));
    linkHub = new Map(); cards.forEach(c => { linkHub.set(c.id, c.link || ''); linkHub.set(norm(c.titulo), c.link || ''); });
  }

  // a Kiwify às vezes lista o mesmo produto 2x (cadastro antigo + novo, nomes iguais, IDs diferentes):
  // junta num grupo só, por nome normalizado, pra uma venda não ser contada em duas linhas da tabela.
  function agruparProdutos(brutos) {
    const m = new Map();
    brutos.forEach(p => {
      const k = norm(p.nome) || ('id:' + p.id);
      if (!m.has(k)) { m.set(k, { ...p, ids: new Set([p.id].filter(Boolean)) }); return; }
      const g = m.get(k);
      if (p.id) g.ids.add(p.id);
      if (g.preco == null && p.preco != null) g.preco = p.preco;
      if (!g.link && p.link) g.link = p.link;
      if (!g.capa && p.capa) g.capa = p.capa;
    });
    return [...m.values()];
  }

  function desenhar() {
    const box = $('#kiwifyLista');
    // produtos vindos da API; se ainda não buscou, mostra os que já apareceram nas vendas
    let lista = agruparProdutos(produtos);
    if (!lista.length) {
      const m = new Map(); vendas.forEach(v => { const k = v.produto_id || norm(v.produto); if (k && !m.has(k)) m.set(k, { id: v.produto_id || '', nome: v.produto, preco: null, status: 'com vendas', link: '', ids: new Set([v.produto_id].filter(Boolean)) }); });
      lista = [...m.values()];
    }
    if (!lista.length) { box.innerHTML = '<p class="vazio">Toque em "Buscar produtos da Kiwify". Se aparecer erro, falta colocar as chaves da API da Kiwify no Netlify (passo a passo no Claude).</p>'; return; }
    const pagos = v => v.status === 'paid' || v.status === 'approved';
    const linhas = lista.map(p => {
      const dele = vendas.filter(v => (v.produto_id && p.ids.has(v.produto_id)) || norm(v.produto) === norm(p.nome));
      const ok = dele.filter(pagos);
      return { p, qtd: ok.length, receita: ok.reduce((a, v) => a + Number(v.valor || 0), 0), reemb: dele.filter(v => /refund|charge/.test(v.status || '')).length };
    }).sort((a, b) => b.receita - a.receita);
    const total = linhas.reduce((a, l) => a + l.receita, 0);
    box.innerHTML = `<div class="kpis kiwify-kpis"><div class="kpi"><b>${lista.length}</b><span>produtos</span></div><div class="kpi"><b>${linhas.reduce((a, l) => a + l.qtd, 0)}</b><span>vendas pagas</span></div><div class="kpi"><b>${real(total)}</b><span>faturado</span></div></div>
      <div class="tabela-wrap"><table class="tabela"><thead><tr><th>Produto</th><th>Preço</th><th>Status</th><th>Vendas</th><th>Faturado</th><th>Reemb.</th><th>Link de compra</th><th>No Hub</th></tr></thead><tbody>
      ${linhas.map(({ p, qtd, receita, reemb }) => {
        const ja = noHub.has('k-' + p.id) || noHub.has(norm(p.nome));
        return `<tr><td><strong>${esc(p.nome)}</strong>${p.tipo ? `<small>${esc(p.tipo)}</small>` : ''}${p.ids.size > 1 ? `<small>${p.ids.size} cadastros juntados na Kiwify</small>` : ''}</td><td>${p.preco != null ? real(p.preco > 1000 ? p.preco / 100 : p.preco) : '—'}</td>
          <td>${esc(p.status || '')}</td><td>${qtd}</td><td>${real(receita)}</td><td>${reemb || ''}</td>
          <td><input class="link-compra" data-chave="${esc(p.id || p.nome)}" value="${esc(digitados[p.id || p.nome] ?? (linkHub.get('k-' + p.id) || linkHub.get(norm(p.nome)) || p.link || ''))}" placeholder="https://pay.kiwify.com.br/…" style="min-width:210px"></td>
          <td>${ja ? '<span class="selo">já está</span>' : `<button class="botao" type="button" data-por-hub="${esc(p.id || p.nome)}">Colocar no Hub</button>`}</td></tr>`;
      }).join('')}</tbody></table></div>`;
  }

  async function carregar() {
    $('#kiwifyLista').innerHTML = '<p class="sub">Carregando…</p>';
    [vendas] = await Promise.all([carregarVendas(), carregarHub()]);
    desenhar();
  }

  async function buscar() {
    const b = $('#kiwifyBuscar'); b.disabled = true; b.textContent = 'Buscando…';
    try { produtos = (await api('produtos')).produtos || []; aviso(`${produtos.length} produtos da Kiwify.`); }
    catch (e) { aviso('Kiwify: ' + e.message); }
    b.disabled = false; b.textContent = 'Buscar produtos da Kiwify';
    desenhar();
  }

  async function sincronizar() {
    const b = $('#kiwifyVendas'); b.disabled = true; b.textContent = 'Trazendo vendas…';
    try { const r = await api('sincronizar', { dias: 365 }); aviso(`${r.importadas} vendas trazidas da Kiwify.`); vendas = await carregarVendas(); }
    catch (e) { aviso('Kiwify: ' + e.message); }
    b.disabled = false; b.textContent = 'Trazer vendas (último ano)';
    desenhar();
  }

  async function porNoHub(chave) {
    const p = produtos.find(x => x.id === chave) || produtos.find(x => x.nome === chave) || { id: '', nome: chave };
    const { data } = await sb.from('site_config').select('dados').eq('id', 'hub').maybeSingle();
    const base = window.HUB_DADOS.padrao(window.EBG || {}, window.EBG_CONFIG || {});
    const H = window.HUB_DADOS.juntar(base, data && data.dados);
    const preco = p.preco != null ? Number(p.preco > 1000 ? p.preco / 100 : p.preco).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '';
    H.cards.push({ id: 'k-' + (p.id || Date.now().toString(36)), tipo: 'pago', ativo: true, titulo: p.nome, linha: '', nome: '', setor: 'Kiwify',
      img: p.capa || '', preco, link: digitados[p.id || p.nome] || p.link || '', botao: 'Comprar', link2: '', botao2: '', video: '', sinopse: '', meta: '', modos: [] });
    const { error } = await sb.from('site_config').upsert({ id: 'hub', dados: H, updated_at: new Date().toISOString() });
    if (error) { aviso('Não deu pra salvar no Hub.'); return; }
    aviso(`"${p.nome}" entrou no Hub. Abra a aba Hub → Cards pra pôr capa, link e descrição.`);
    await carregarHub(); desenhar();
  }

  // cola o link de checkout: grava no card do Hub (se o produto já estiver lá) ou guarda pro "Colocar no Hub"
  async function salvarLink(chave, valor) {
    valor = String(valor || '').trim();
    if (valor && !/^https:\/\//i.test(valor)) { aviso('O link precisa começar com https://'); return; }
    digitados[chave] = valor;
    const p = produtos.find(x => x.id === chave) || produtos.find(x => x.nome === chave) || { id: '', nome: chave };
    const { data } = await sb.from('site_config').select('dados').eq('id', 'hub').maybeSingle();
    const H = data && data.dados; if (!H || !(H.cards || []).length) { aviso('Link guardado. Ele vai pro card quando você clicar em "Colocar no Hub".'); return; }
    let n = 0; H.cards.forEach(c => { if (c.id === 'k-' + p.id || norm(c.titulo) === norm(p.nome)) { c.link = valor; n++; } });
    if (!n) { aviso('Link guardado. Ele vai pro card quando você clicar em "Colocar no Hub".'); return; }
    const { error } = await sb.from('site_config').upsert({ id: 'hub', dados: H, updated_at: new Date().toISOString() });
    aviso(error ? 'Não deu pra salvar o link.' : `Link salvo em ${n} card${n > 1 ? 's' : ''} do Hub.`);
    await carregarHub();
  }
  document.addEventListener('change', e => { const i = e.target.closest && e.target.closest('.link-compra'); if (i) salvarLink(i.dataset.chave, i.value); });

  document.addEventListener('click', e => {
    if (e.target.closest('#kiwifyBuscar')) buscar();
    if (e.target.closest('#kiwifyVendas')) sincronizar();
    const h = e.target.closest('[data-por-hub]'); if (h) porNoHub(h.dataset.porHub);
  });
  window.EBG_KIWIFY = { abrir: carregar };
})();
