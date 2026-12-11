/* Renovação: avisos 30 e 7 dias antes do fim da mentoria. Professor vê a lista; aluno vê um aviso no Início. */
(function () {
  'use strict';
  var WA = '5555999895429';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var css = document.createElement('style');
  css.textContent = '#rn-aluno{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin:0 0 14px;padding:12px 14px;border-radius:14px;border:1px solid rgba(245,158,11,.5);background:rgba(245,158,11,.12);font-size:13.5px;line-height:1.4}#rn-aluno.u{border-color:rgba(239,68,68,.55);background:rgba(239,68,68,.1)}#rn-aluno b{font-weight:800}#rn-aluno .bt{margin-left:auto;display:flex;gap:6px}#rn-aluno a,#rn-aluno button{border:0;border-radius:10px;padding:8px 12px;font:inherit;font-size:12.5px;font-weight:800;cursor:pointer;text-decoration:none;background:var(--accent);color:#fff}#rn-aluno button{background:var(--surface2);color:var(--fg);border:1px solid var(--border)}' +
    '#mm-renov .li a{margin-left:auto;font-size:12px;font-weight:800;text-decoration:none;background:var(--accent);color:#fff;border-radius:8px;padding:5px 10px}';
  document.head.appendChild(css);
  function dias(fim) { if (!fim) return null; var p = String(fim).slice(0, 7).split('-'), f = new Date(+p[0], +p[1], 0, 23, 59); return Math.ceil((f - new Date()) / 864e5); }   // fim = último dia do mês de fim
  function mesAno(d) { var p = String(d).slice(0, 7).split('-'); return ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'][+p[1] - 1] + '/' + p[0]; }
  function msgAluno(nome, fim) { return 'Oi Gediel! Minha mentoria termina em ' + mesAno(fim) + '. Quero renovar. 🙌'; }
  function msgProf(m, d) { return 'Oi ' + String(m.nome || '').split(' ')[0] + '! Sua mentoria termina em ' + mesAno(m.fim) + ' (' + (d < 0 ? 'já acabou' : 'faltam ' + d + ' dias') + '). Quer renovar e seguir evoluindo?'; }

  /* ── professor ── */
  function blocoProf() {
    var pa = $('mm-painel'); if (!pa || !window.EBG_MENTORIA) return;
    var D = EBG_MENTORIA.dados(), lista = (D.alunos || []).filter(function (m) { return m.fim && m.ativo !== false; }).map(function (m) { return { m: m, d: dias(m.fim) }; }).filter(function (x) { return x.d <= 30; }).sort(function (a, b) { return a.d - b.d; });
    var antigo = $('mm-renov');
    if (!lista.length) { if (antigo) antigo.remove(); return; }
    var h = '<h3>⏳ Mentorias acabando</h3>' + lista.map(function (x) {
      var cor = x.d <= 7 ? '#ef4444' : '#f59e0b', wpp = x.m.whatsapp ? '<a target="_blank" rel="noopener" href="https://wa.me/' + String(x.m.whatsapp).replace(/\D/g, '') + '?text=' + encodeURIComponent(msgProf(x.m, x.d)) + '">💬 Chamar</a>' : '<span class="chip mu">sem WhatsApp</span>';
      return '<div class="li"><span class="tx"><b>' + esc(x.m.nome) + '</b><small>fim ' + esc(mesAno(x.m.fim)) + '</small></span><span class="chip" style="background:' + cor + ';color:#fff">' + (x.d < 0 ? 'acabou' : x.d + ' dias') + '</span>' + wpp + '</div>';
    }).join('');
    if (!antigo) { antigo = document.createElement('div'); antigo.id = 'mm-renov'; antigo.className = 'cx'; pa.insertBefore(antigo, pa.firstChild); }
    if (antigo.dataset.h !== h) { antigo.dataset.h = h; antigo.innerHTML = h; }
  }

  /* ── aluno ── */
  async function avisoAluno() {
    if (window._isAdmin || $('rn-aluno')) return;
    var home = $('pane-home'); if (!home || !window._sb) return;
    var u = (await _sb.auth.getUser()).data.user; if (!u || !u.email) return;
    var r = await _sb.from('mi_mentorias').select('id,nome,emails,fim,ativo').eq('ativo', true).not('fim', 'is', null);
    var em = u.email.toLowerCase(), m = (r.data || []).filter(function (x) { return (x.emails || []).map(function (e) { return String(e).toLowerCase(); }).indexOf(em) >= 0; })[0];
    if (!m) return;
    var d = dias(m.fim); if (d == null || d > 30) return;
    var est = d <= 7 ? 7 : 30, chave = 'rn_' + m.id + '_' + est; try { if (localStorage.getItem(chave)) return; } catch (e) {}
    var b = document.createElement('div'); b.id = 'rn-aluno'; if (d <= 7) b.className = 'u';
    b.innerHTML = '<span style="font-size:22px">⏳</span><span>' + (d < 0 ? 'Sua mentoria terminou em <b>' + esc(mesAno(m.fim)) + '</b>.' : 'Sua mentoria termina em <b>' + esc(mesAno(m.fim)) + '</b> (faltam <b>' + d + ' dias</b>).') + ' Quer continuar evoluindo?</span><span class="bt"><a target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent(msgAluno(m.nome, m.fim)) + '">Renovar</a><button type="button">Depois</button></span>';
    b.querySelector('button').onclick = function () { try { localStorage.setItem(chave, '1'); } catch (e) {} b.remove(); };
    home.insertBefore(b, home.firstChild);
  }

  setInterval(function () { try { blocoProf(); } catch (e) {} }, 2500);
  var tentou = 0, t = setInterval(function () { if (++tentou > 40) return clearInterval(t); if ($('pane-home') && window._sb) { clearInterval(t); setTimeout(avisoAluno, 2500); } }, 500);
})();

/* ── Alunos sumidos: registra o acesso e mostra pro professor quem passou de 7 dias sem entrar ── */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var DIAS = 7, ult = null, ok = null;
  async function registrar() {
    if (!window._sb) return;
    try {
      var u = (await _sb.auth.getUser()).data.user; if (!u) return;
      var k = 'ua_' + new Date().toISOString().slice(0, 10); if (sessionStorage.getItem(k)) return;
      var m = u.user_metadata || {};
      var r = await _sb.from('mi_ultimo_acesso').upsert({ user_id: u.id, email: u.email, nome: m.full_name || m.name || String(u.email || '').split('@')[0], ultimo: new Date().toISOString() }, { onConflict: 'user_id' });
      if (!r.error) sessionStorage.setItem(k, '1');
    } catch (e) {}
  }
  async function carregar() {
    try { var r = await _sb.from('mi_ultimo_acesso').select('user_id,email,nome,ultimo').order('ultimo'); ok = !r.error; ult = r.data || []; } catch (e) { ok = false; ult = []; }
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-sum-tpl]'); if (!b) return; try { localStorage.setItem('mm_sum_tpl', b.dataset.sumTpl); } catch (x) {} var a = document.getElementById('mm-sumidos'); if (a) a.dataset.h = ''; });
  var css = document.createElement('style'); css.textContent = '#mm-sumidos .li a{margin-left:auto;font-size:12px;font-weight:800;text-decoration:none;background:var(--accent);color:#fff;border-radius:8px;padding:5px 10px}'; document.head.appendChild(css);
  async function bloco() {
    var pa = $('mm-painel'); if (!pa || !window._sb) return;
    if (ult === null) await carregar();
    var antigo = $('mm-sumidos'); if (!ok) { if (antigo) antigo.remove(); return; }
    var lim = Date.now() - DIAS * 864e5, l = ult.filter(function (x) { return new Date(x.ultimo).getTime() < lim; }).slice(0, 12);
    if (!l.length) { if (antigo) antigo.remove(); return; }
    if (!window._wppSum) { window._wppSum = {}; try { var pr = await _sb.from('mi_perfis').select('user_id,whatsapp').in('user_id', l.map(function (x) { return x.user_id; })); (pr.data || []).forEach(function (x) { window._wppSum[x.user_id] = x.whatsapp; }); } catch (e) {} }
    var TPL = [
      ['Leve', function (n, d) { return 'Oi ' + n + '! Sumiu por aqui 😊 Tá tudo bem? Bora voltar pro inglês hoje com 5 minutinhos?'; }],
      ['Motivador', function (n, d) { return 'Oi ' + n + '! Faz ' + d + ' dias que você não aparece na plataforma. Seu progresso tá guardado e dá pra retomar de onde parou. Que tal só uma aula hoje?'; }],
      ['Pergunta', function (n, d) { return 'Oi ' + n + ', tudo bem? Notei que você ficou um tempo sem entrar. Teve alguma dificuldade ou algo que eu possa ajustar pra ficar mais fácil pra você?'; }]
    ], ti = +(localStorage.getItem('mm_sum_tpl') || 0); if (!TPL[ti]) ti = 0;
    var h = '<h3>😴 Alunos sumidos (+' + DIAS + ' dias)</h3><div style="margin:0 0 8px;display:flex;gap:6px;align-items:center;flex-wrap:wrap"><small>Mensagem:</small>' + TPL.map(function (t, i) { return '<button type="button" class="mm-b' + (i === ti ? ' p' : '') + '" data-sum-tpl="' + i + '" style="padding:4px 10px;font-size:12px">' + t[0] + '</button>'; }).join('') + '</div>' + l.map(function (x) {
      var d = Math.floor((Date.now() - new Date(x.ultimo).getTime()) / 864e5), msg = TPL[ti][1](String(x.nome || '').split(' ')[0], d);
      return '<div class="li"><span class="tx"><b>' + esc(x.nome || x.email) + '</b><small>' + esc(x.email || '') + '</small></span><span class="chip mu">' + d + ' dias</span><a target="_blank" rel="noopener" href="https://wa.me/' + String(window._wppSum[x.user_id] || '').replace(/\D/g, '') + '?text=' + encodeURIComponent(msg) + '">💬 Chamar</a></div>';
    }).join('');
    if (!antigo) { antigo = document.createElement('div'); antigo.id = 'mm-sumidos'; antigo.className = 'cx'; pa.appendChild(antigo); }
    if (antigo.dataset.h !== h) { antigo.dataset.h = h; antigo.innerHTML = h; }
  }
  var t0 = setInterval(function () { if (window._sb) { clearInterval(t0); setTimeout(registrar, 3000); } }, 800);
  setInterval(function () { if (window._isAdmin) bloco(); }, 3000);
})();
