/* Aba Hub → "Otimizar capas": as capas da pasta 'capas/hub' do Supabase Storage têm até
   1600px e cache de 1 hora, mas aparecem no Hub em ~230x300. Isso pesa no egress do Supabase
   a cada visita. Esta ferramenta: 1) lista o que tem; 2) reprocessa (600px, webp ~80,
   cache de 1 ano) e sobe com um nome novo, sem mexer no original; 3) troca os links no Hub
   (site_config); só depois disso ela deixa apagar as antigas.
   Roda inteiramente no navegador (autenticado como admin), igual ao upload de capa do editor. */
(() => {
  const A = window.EBG_ADMIN;
  if (!A) return;
  const { sb, aviso } = A;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const kb = n => (n / 1024).toFixed(0) + ' KB';
  const mb = n => (n / 1024 / 1024).toFixed(2) + ' MB';
  const PREFIXO = '/storage/v1/object/public/capas/hub/';

  let fisicos = [], usadas = new Map(), orfaos = [], mapaNovo = new Map(), H = null, migrado = false, rodando = false;

  // acha, em qualquer lugar dentro do JSON do Hub, toda URL que aponte pra uma capa da pasta 'hub'
  function acharUrls(obj, set) {
    if (typeof obj === 'string') { if (obj.includes(PREFIXO)) set.add(obj); return; }
    if (Array.isArray(obj)) return obj.forEach(x => acharUrls(x, set));
    if (obj && typeof obj === 'object') return Object.values(obj).forEach(x => acharUrls(x, set));
  }
  // troca, em qualquer lugar do JSON, uma URL antiga pela nova (sem mexer no resto)
  function trocarUrls(obj, mapa) {
    if (typeof obj === 'string') return mapa.has(obj) ? mapa.get(obj) : obj;
    if (Array.isArray(obj)) return obj.map(x => trocarUrls(x, mapa));
    if (obj && typeof obj === 'object') { const r = {}; Object.keys(obj).forEach(k => { r[k] = trocarUrls(obj[k], mapa); }); return r; }
    return obj;
  }
  // mesma técnica do editor: reduz no canvas (preserva transparência) e reencoda em webp ~80
  function reduzirCapa(blob) {
    return new Promise((ok, falha) => {
      const img = new Image();
      img.onload = () => {
        const escala = Math.min(1, 600 / Math.max(img.width, img.height));
        const cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(img.width * escala)); cv.height = Math.max(1, Math.round(img.height * escala));
        cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
        cv.toBlob(b => (b ? ok(b) : falha(new Error('imagem'))), 'image/webp', 0.8);
        URL.revokeObjectURL(img.src);
      };
      img.onerror = () => falha(new Error('não abriu a imagem baixada'));
      img.src = URL.createObjectURL(blob);
    });
  }

  function cabecalho() {
    return `<div class="cartao" id="capasBox">
      <div class="cabeca"><h3>Otimizar capas do Hub</h3><button class="botao cheio" type="button" id="capasListar">1. Ver o que tem na pasta "hub"</button></div>
      <p class="sub">As capas de <code>capas/hub</code> no Supabase ficam até 1600px e com cache de 1 hora: cada visita ao Hub baixa todas de novo. Esta ferramenta reprocessa pra 600px/webp ~80 e cache de 1 ano, sem mudar nada no visual — e só apaga as antigas depois que você conferir que o Hub abre certinho.</p>
      <div id="capasResumo"></div>
    </div>`;
  }
  function montar() { const box = $('#capasBox'); if (!box) $('#hubEditor').insertAdjacentHTML('beforebegin', cabecalho()); }

  async function listar() {
    const r = $('#capasResumo'); r.innerHTML = '<p class="sub">Listando…</p>';
    const [{ data: lst, error: e1 }, { data: sc, error: e2 }] = await Promise.all([
      sb.storage.from('capas').list('hub', { limit: 1000, sortBy: { column: 'name', order: 'asc' } }),
      sb.from('site_config').select('dados').eq('id', 'hub').maybeSingle()
    ]);
    if (e1) { r.innerHTML = `<p class="erro">Não consegui listar o Storage: ${esc(e1.message)}</p>`; return; }
    if (e2 || !sc) { r.innerHTML = '<p class="erro">Não consegui ler os dados do Hub.</p>'; return; }
    fisicos = lst || []; H = sc.dados;
    const set = new Set(); acharUrls(H, set);
    usadas = new Map([...set].map(u => [u, u.split('/').pop()]));
    const nomesUsados = new Set(usadas.values());
    const usadosFisicos = fisicos.filter(f => nomesUsados.has(f.name));
    orfaos = fisicos.filter(f => !nomesUsados.has(f.name));
    const tamUsados = usadosFisicos.reduce((a, f) => a + (f.metadata && f.metadata.size || 0), 0);
    const tamOrfaos = orfaos.reduce((a, f) => a + (f.metadata && f.metadata.size || 0), 0);
    r.innerHTML = `<ul class="ultimos">
        <li><b>${usadas.size}</b> capas em uso no Hub agora · ${kb(tamUsados)} (${mb(tamUsados)}) por visita</li>
        <li><b>${orfaos.length}</b> arquivos órfãos (não aparecem em nenhum lugar do Hub) · ${kb(tamOrfaos)}${orfaos.length ? ` <button class="link perigo" type="button" id="capasApagarOrfaos">apagar esses agora</button>` : ''}</li>
      </ul>
      <button class="botao cheio" type="button" id="capasProcessar">2. Reprocessar e subir as ${usadas.size} capas (não apaga nada ainda)</button>
      <div id="capasProgresso"></div>
      <div id="capasResultado"></div>`;
  }

  async function processarTudo() {
    if (rodando) return; rodando = true;
    const lista = [...usadas.entries()];
    const prog = $('#capasProgresso'), res = $('#capasResultado');
    let antes = 0, depois = 0, ok = 0; const erros = [];
    for (let i = 0; i < lista.length; i++) {
      const [urlAntiga, nome] = lista[i];
      prog.innerHTML = `<p class="sub">Processando ${i + 1} de ${lista.length}: ${esc(nome)}…</p>`;
      try {
        const resp = await fetch(urlAntiga); if (!resp.ok) throw new Error('download ' + resp.status);
        const original = await resp.blob(); antes += original.size;
        const novo = await reduzirCapa(original); depois += novo.size;
        const caminhoNovo = `hub/600/${nome}`;
        const up = await sb.storage.from('capas').upload(caminhoNovo, novo, { contentType: 'image/webp', upsert: true, cacheControl: '31536000' });
        if (up.error) throw up.error;
        mapaNovo.set(urlAntiga, sb.storage.from('capas').getPublicUrl(caminhoNovo).data.publicUrl);
        ok++;
      } catch (e) { erros.push(`${nome}: ${e.message}`); }
    }
    prog.innerHTML = '';
    if (!mapaNovo.size) { res.innerHTML = '<p class="erro">Nenhuma capa foi processada. ' + esc(erros.join(' · ')) + '</p>'; rodando = false; return; }
    const H2 = trocarUrls(H, mapaNovo);
    const { error } = await sb.from('site_config').upsert({ id: 'hub', dados: H2, updated_at: new Date().toISOString() });
    if (error) { res.innerHTML = `<p class="erro">Processei ${ok} capas mas não consegui salvar os links novos: ${esc(error.message)}</p>`; rodando = false; return; }
    H = H2; migrado = true;
    const nomesAntigos = [...mapaNovo.keys()].map(u => u.split('/').pop());
    res.innerHTML = `<p class="sub">✅ ${ok} de ${lista.length} capas reprocessadas e os links do Hub já apontam pras novas.
        Antes: ${mb(antes)} · Depois: ${mb(depois)} (economia de ${Math.round((1 - depois / antes) * 100)}%).
        ${erros.length ? `<br>Não deu em ${erros.length}: ${esc(erros.join(' · '))}` : ''}</p>
      <div class="filtros">
        <a class="botao" href="../?x=${Date.now()}" target="_blank" rel="noopener">3. Abrir o Hub numa aba nova pra conferir</a>
        <button class="botao cheio perigo" type="button" id="capasApagarAntigas">4. Conferi, abriu certo — apagar as ${nomesAntigos.length} capas antigas</button>
      </div>`;
    res.dataset.antigos = JSON.stringify(nomesAntigos);
    rodando = false;
  }

  async function apagar(nomesRelativos, rotulo) {
    if (!nomesRelativos.length) return;
    if (!confirm(`Apagar ${nomesRelativos.length} ${rotulo} do Storage? Isso não tem como desfazer.`)) return;
    const caminhos = nomesRelativos.map(n => `hub/${n}`);
    const { error } = await sb.storage.from('capas').remove(caminhos);
    if (error) { aviso('Não consegui apagar: ' + error.message); return; }
    aviso(`${caminhos.length} ${rotulo} apagados.`);
    listar();
  }

  document.addEventListener('click', e => {
    if (e.target.closest('#capasListar')) listar();
    if (e.target.closest('#capasProcessar')) processarTudo();
    if (e.target.closest('#capasApagarOrfaos')) apagar(orfaos.map(f => f.name), 'arquivos órfãos');
    if (e.target.closest('#capasApagarAntigas')) { if (!migrado) return; apagar(JSON.parse($('#capasResultado').dataset.antigos || '[]'), 'capas antigas'); }
  });

  // a aba Hub monta o editor via EBG_KIWIFY-like; aqui só garantimos que o cartão existe quando a aba abrir
  const obs = new MutationObserver(() => { if (!$('#aba-hub').hidden) montar(); });
  obs.observe(document.getElementById('aba-hub'), { attributes: true, attributeFilter: ['hidden'] });
  if (!document.getElementById('aba-hub').hidden) montar();
})();
