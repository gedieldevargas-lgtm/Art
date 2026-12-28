/* ÁREA NOVA · Calendário do modo professor (pedido de 28/12): as aulas fixas e os compromissos, no jeito da agenda da Central.
   A mesma tela serve pra qualquer professor. Só no Modo administrador dá pra abrir o calendário de outro professor e pôr compromisso nele.
   Os compromissos ficam na tabela prof_agenda (supabase/RODAR-24-CALENDARIO.sql). Enquanto ela não existe, ficam no aparelho.
   A agenda da Central aparece aqui só no login do Gediel e só pra leitura. A do Google (a de quem está logado) lê e recebe: só depois que a pessoa conecta e toca em Mandar.
   O ID do cliente do Google é o mesmo da Central (vem junto na leitura) ou cfg.gcalId. O que sai daqui leva a marca ebg, pra nunca repetir evento nem mexer no que é de outro lugar. */
(function () {
  'use strict';
  var W = window, D = document, NV = W.NV; if (!NV) return; var ic = NV.ic;
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var pad = function (n) { return String(n).padStart(2, '0'); }, ymd = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }, dia = function (k) { return new Date(k + 'T12:00:00'); };
  var mais = function (k, n) { var d = dia(k); d.setDate(d.getDate() + n); return ymd(d); }, seg = function (k) { return mais(k, -((dia(k).getDay() + 6) % 7)); };
  var min = function (h) { var p = String(h || '0:0').split(':'); return +p[0] * 60 + +(p[1] || 0); }, hm = function (m) { return pad(Math.floor(m / 60) % 24) + ':' + pad(m % 60); };
  var cap = function (s) { s = s.replace(/\./g, ''); return s.charAt(0).toUpperCase() + s.slice(1); }, sem = function (k) { return cap(dia(k).toLocaleDateString('en-US', { weekday: 'short' })); }, mes = function (k) { return cap(dia(k).toLocaleDateString('en-US', { month: 'short' })); };
  var ld = function (k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, sv = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var aviso = function (t, ok) { if (W.toast) toast(t, ok ? '#10b981' : '#ef4444'); }, cfg = function () { return ((W.EBG_ACESSO || {}).estado || {}).cfg || {}; };
  var HH = function () { return celular() ? 48 : 44; }, celular = function () { return W.matchMedia('(max-width:760px)').matches; };
  var low = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var LEG = [['ind', 'Individual'], ['cas', 'Casal'], ['tur', 'Turma'], ['com', 'Compromisso']];

  /* ───────── compromissos: no banco quando a tabela existir, senão neste aparelho ───────── */
  var TAB = null;
  async function temTabela() { if (TAB !== null) return TAB; var r = await _sb.from('prof_agenda').select('id').limit(1); if (!r.error) return TAB = true; if (/^(PGRST205|42P01)$/.test(r.error.code || '')) return TAB = false; return false; }
  var local = function () { return ld('nv_prof_ag', {}); };
  async function lerComp(dono) {
    if (dono.exemplo || !(await temTabela())) return (local()[dono.id] || dono.comp || []).slice();
    var r = await _sb.from('prof_agenda').select('*').eq('professor_id', dono.id).order('inicio').limit(500); if (r.error) throw r.error;
    return r.data.map(function (x) { return { id: x.id, t: x.titulo, d: x.dia, wd: x.dias || [], s: x.inicio.slice(0, 5), e: x.fim.slice(0, 5), por: x.criado_por !== x.professor_id ? 'Gediel' : '', meu: x.criado_por === dono.eu }; });
  }
  async function gravaComp(dono, c) {
    if (dono.exemplo || !(await temTabela())) { var l = local(), a = (l[dono.id] || dono.comp || []).filter(function (x) { return x.id !== c.id; }); if (!c.del) { c.id = c.id || 'c' + Date.now().toString(36); a.push(c); } l[dono.id] = a; sv('nv_prof_ag', l); return c; }
    var r, b = { titulo: c.t, dia: c.d, dias: c.wd && c.wd.length ? c.wd : null, inicio: c.s, fim: c.e };
    if (c.del) r = await _sb.from('prof_agenda').delete().eq('id', c.id).select('id'); else if (c.id) r = await _sb.from('prof_agenda').update(b).eq('id', c.id).select('id'); else r = await _sb.from('prof_agenda').insert(Object.assign({ professor_id: dono.id }, b)).select('id');
    if (r.error || !(r.data || []).length) throw r.error || new Error('sem acesso'); c.id = r.data[0].id; return c;
  }

  /* ───────── agendas de fora: Central (só o Gediel) e Google Agenda (cada professor a sua). A Central só lê ───────── */
  var GT = null, GID = '', CT = 0, CENTRAL = 'https://' + (/^deploy-preview|^localhost/.test(location.hostname) ? 'deploy-preview-20--' : '') + 'gedielcentral.netlify.app/.netlify/functions/agenda-prof';   /* no endereço de teste usa a cópia de teste da Central */   /* só o login do Gediel consegue ler; nada é gravado lá */
  var FORA = {
    central: { nome: 'Central', liga: function () { return true; }, ok: function () { return CT === 1; },
      ler: async function () {
        var t = (await _sb.auth.getSession()).data.session, r;
        try { r = await fetch(CENTRAL, { headers: { Authorization: 'Bearer ' + (t ? t.access_token : '') }, signal: AbortSignal.timeout(12000) }); if (!r.ok) throw new Error('central'); r = await r.json(); CT = 1; GID = r.gcalId || GID; } catch (e) { CT = -1; throw e; }
        return (r.itens || []).map(function (x) { return { id: 'x' + x.id, t: x.t, d: x.k === 'blk' ? x.d : null, wd: x.k === 'rot' ? x.wd || [] : [], desde: x.from, pula: x.pula, s: x.s, e: x.e }; });
      } },
    google: { nome: 'Google Agenda', liga: function () { return GID || cfg().gcalId; }, ok: function () { return !!(GT && GT.ate > Date.now()); },
      conecta: function () {
        return new Promise(function (ok, no) {
          var vai = function () { google.accounts.oauth2.initTokenClient({ client_id: GID || cfg().gcalId, scope: 'https://www.googleapis.com/auth/calendar.events', callback: function (r) { if (r.error) return no(new Error(r.error)); GT = { t: r.access_token, ate: Date.now() + (+r.expires_in || 3600) * 1000 - 6e4 }; ok(); }, error_callback: no }).requestAccessToken(); };
          if (W.google && google.accounts && google.accounts.oauth2) return vai(); var s = D.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.onload = vai; s.onerror = no; D.head.appendChild(s);
        });
      },
      api: async function (c, op) {
        var r = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events' + c, Object.assign({}, op, { headers: { Authorization: 'Bearer ' + (GT || {}).t, 'Content-Type': 'application/json' } })); if (r.status === 401) GT = null; if (r.status === 404 || r.status === 410) return null; if (!r.ok) throw new Error('google ' + r.status); return r.status === 204 ? {} : r.json();
      },
      todos: async function (c) { var l = [], pg = '', r; do { r = await FORA.google.api(c + (pg ? '&pageToken=' + pg : '')); l = l.concat(r && r.items || []); pg = r && r.nextPageToken; } while (pg && l.length < 2000); return l; },
      cru: async function (a, b) { return (await FORA.google.todos('?singleEvents=true&orderBy=startTime&maxResults=250&timeMin=' + encodeURIComponent(new Date(a + 'T00:00:00').toISOString()) + '&timeMax=' + encodeURIComponent(new Date(b + 'T23:59:59').toISOString()))).filter(function (e) { return e.status !== 'cancelled' && e.start && e.start.dateTime; }).map(function (e) { var i = new Date(e.start.dateTime), f = new Date(e.end.dateTime), p = (e.extendedProperties || {}).private || {}; return { id: 'g' + e.id, t: e.summary || 'Ocupado', d: ymd(i), wd: [], s: hm(i.getHours() * 60 + i.getMinutes()), e: ymd(f) === ymd(i) ? hm(f.getHours() * 60 + f.getMinutes()) : '23:59', ebg: p.ebg, agx: p.agx }; }); },
      /* o que saiu daqui ou da Central já está na tela */
      ler: async function (a, b) { return (await FORA.google.cru(a, b)).filter(function (e) { return !e.ebg && !(e.agx && CT === 1); }); } }
  };

  /* ───────── o que tem em cada dia ───────── */
  var tipo = function (a) { return a.live_id || a.tipo === 'turma' ? 'tur' : a.tipo === 'casal' ? 'cas' : 'ind'; };
  function vale(a, k) { var m = k.slice(0, 7); return a.ativo !== false && a.hora && (a.dias || []).indexOf(dia(k).getDay()) >= 0 && !(a.inicio && m < String(a.inicio).slice(0, 7)) && !(a.fim && m > String(a.fim).slice(0, 7)); }
  function doDia(S, k) {
    var l = [], w = dia(k).getDay();
    S.enc.forEach(function (e) { if (e.status === 'cancelado') return; var i = new Date(e.inicio); if (ymd(i) !== k) return; var a = S.alunos.filter(function (x) { return x.id === e.mentoria_id; })[0]; if (!a) return; var s = i.getHours() * 60 + i.getMinutes(); l.push({ id: 'e' + e.id, k: 'aula', a: a, enc: e, t: a.nome, c: tipo(a), s: s, e: s + 60, st: e.status }); });
    S.alunos.forEach(function (a) { if (!vale(a, k)) return; var s = min(a.hora); if (l.some(function (x) { return x.a === a && Math.abs(x.s - s) < 60; })) return; l.push({ id: 'f' + a.id, k: 'aula', a: a, t: a.nome, c: tipo(a), s: s, e: s + 60, st: 'fixa' }); });
    [[S.comp, 'com'], [S.fora, 'for'], [S.goog || [], 'goo']].forEach(function (g) { g[0].forEach(function (c) { if (!(c.d === k || (c.wd || []).length && c.wd.indexOf(w) >= 0 && (c.pula || []).indexOf(k) < 0 && !(c.d && k < c.d) && !(c.desde && k < c.desde))) return; var s = min(c.s); if (g[1] !== 'com' && l.some(function (x) { return Math.abs(x.s - s) < 30 && (x.k === 'aula' ? low(c.t).split(/[^a-z0-9]+/).indexOf(low(x.t).split(/[^a-z0-9]+/)[0]) >= 0 : low(x.t) === low(c.t)); })) return; l.push({ id: g[1] + c.id, k: g[1], comp: c, t: c.t, c: g[1], s: s, e: Math.max(s + 15, min(c.e)) }); }); });
    return l.sort(function (x, y) { return x.s - y.s || x.e - y.e; });
  }
  /* aulas no mesmo horário ficam lado a lado */
  function faixas(l) { var g = [], fim = -1; l.forEach(function (x) { if (x.s >= fim) { g.push([]); fim = -1; } g[g.length - 1].push(x); fim = Math.max(fim, x.e); }); g.forEach(function (b) { var col = []; b.forEach(function (x) { var c = 0; while (col[c] > x.s) c++; col[c] = x.e; x.f = c; }); b.forEach(function (x) { x.n = col.length; }); }); return l; }

  /* ───────── mandar pro Google: aulas fixas, aulas marcadas e compromissos. Nada é mandado se já existe lá com o mesmo nome e horário ───────── */
  var RR = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'], TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Sao_Paulo', INDO = false;
  function praMandar(S) {
    var l = [], hj = ymd(new Date()), ag = Date.now();
    S.comp.forEach(function (c) { if ((c.wd || []).length ? 1 : c.d >= hj) l.push({ k: 'c:' + c.id, t: c.t, d: c.wd.length && c.d < hj ? prox(hj, function (k) { return c.wd.indexOf(dia(k).getDay()) >= 0; }) : c.d, s: c.s, e: c.e, wd: c.wd || [] }); });
    S.alunos.forEach(function (a) { var d = a.hora && (a.dias || []).length && a.ativo !== false && prox(hj, function (k) { return vale(a, k); }); if (d) l.push({ k: 'f:' + a.id, t: 'Aula · ' + a.nome, n: a.nome, d: d, s: hm(min(a.hora)), e: hm(min(a.hora) + 60), wd: a.dias.slice().sort(), ate: a.fim ? String(a.fim).slice(0, 7) : '' }); });
    S.enc.forEach(function (e) { var i = new Date(e.inicio), a = S.alunos.filter(function (x) { return x.id === e.mentoria_id; })[0], m = i.getHours() * 60 + i.getMinutes(); if (!a || e.status !== 'confirmado' || +i < ag || (vale(a, ymd(i)) && Math.abs(min(a.hora) - m) < 60)) return; l.push({ k: 'e:' + e.id, t: 'Aula · ' + a.nome, n: a.nome, d: ymd(i), s: hm(m), e: hm(m + 60), wd: [] }); });
    l.forEach(function (x) { x.sig = [x.t, x.s, x.e, x.wd.join(''), x.wd.length ? x.ate || '' : x.d].join('|'); }); return l;
  }
  function prox(k, f) { for (var i = 0; i < 70; i++) { var d = mais(k, i); if (f(d)) return d; } return null; }
  function corpo(x) {
    var fim = x.e <= x.s ? mais(x.d, 1) : x.d, b = { summary: x.t, start: { dateTime: x.d + 'T' + x.s + ':00', timeZone: TZ }, end: { dateTime: fim + 'T' + x.e + ':00', timeZone: TZ }, extendedProperties: { private: { ebgt: '1', ebg: x.k, ebgs: x.sig.slice(0, 1000) } } };
    if (x.wd.length) { var u = ''; if (x.ate) { var p = x.ate.split('-'), z = new Date(+p[0], +p[1], 0, 23, 59, 59); u = ';UNTIL=' + z.toISOString().replace(/[-:]|\.\d+/g, ''); } b.recurrence = ['RRULE:FREQ=WEEKLY;BYDAY=' + x.wd.map(function (w) { return RR[w]; }).join(',') + u]; } else b.recurrence = [];
    return b;
  }
  /* compara e devolve só o que falta: { novo, muda, tira } */
  async function plano(S) {
    var g = FORA.google, hj = ymd(new Date()), r = await Promise.all([g.cru(hj, mais(hj, 62)), g.todos('?privateExtendedProperty=ebgt%3D1&maxResults=250')]), meus = {}, p = { novo: [], muda: [], tira: [] }, vivos = {};
    r[1].forEach(function (e) { if (e.status === 'cancelled' || e.recurringEventId) return; var x = e.extendedProperties.private; if (meus[x.ebg]) p.tira.push(e.id); else meus[x.ebg] = { id: e.id, sig: x.ebgs }; });
    praMandar(S).forEach(function (x) {
      vivos[x.k] = 1; var m = meus[x.k]; if (m) { if (m.sig !== x.sig) p.muda.push([m.id, x]); return; }
      var nome = low(x.n || x.t).split(/[^a-z0-9]+/).filter(Boolean), chave = x.n ? nome.slice(0, 1) : nome;
      if (!r[0].some(function (e) { var w = low(e.t).split(/[^a-z0-9]+/); return !e.ebg && e.d === x.d && Math.abs(min(e.s) - min(x.s)) <= 15 && chave.every(function (n) { return w.indexOf(n) >= 0; }); })) p.novo.push(x);
    });
    /* some de lá o que saiu daqui (aula encerrada, compromisso apagado). Aula que já passou fica. Compromisso guardado só no aparelho não apaga nada, porque outro aparelho pode ter outros */
    Object.keys(meus).forEach(function (k) { if (vivos[k] || (k[0] === 'c' && !TAB)) return; var e = r[1].filter(function (y) { return y.id === meus[k].id; })[0]; if (!e.recurrence && new Date(e.start.dateTime) < new Date()) return; p.tira.push(meus[k].id); });
    p.n = p.novo.length + p.muda.length + p.tira.length; return p;
  }
  async function manda(p) {
    if (INDO) return false; INDO = true; var g = FORA.google, i;
    try {
      for (i = 0; i < p.novo.length; i++) await g.api('', { method: 'POST', body: JSON.stringify(corpo(p.novo[i])) });
      for (i = 0; i < p.muda.length; i++) await g.api('/' + encodeURIComponent(p.muda[i][0]), { method: 'PATCH', body: JSON.stringify(corpo(p.muda[i][1])) });
      for (i = 0; i < p.tira.length; i++) await g.api('/' + encodeURIComponent(p.tira[i]), { method: 'DELETE' });
      sv('nv_prof_gs', 1); return true;
    } finally { INDO = false; }
  }

  /* ───────── a tela. K: host, dono {id,nome,eu,exemplo,comp}, fora, alunos(), enc(), av(a), toca(aula), novaAula(id,data), rodape ───────── */
  W.EBG_CAL = function (K) {
    var S = { ref: ymd(new Date()), v: null, alunos: [], enc: [], comp: [], fora: [], goog: [] }, viva = true, F = K.fora && FORA[K.fora], G = K.fora && FORA.google, ligada = function () { return F.ok() && (!G.liga() || G.ok()); };
    var vista = function () { return S.v || (celular() ? 'dia' : 'sem'); };
    function titulo() { if (vista() === 'dia') return S.ref === ymd(new Date()) ? 'Hoje' : sem(S.ref) + ', ' + dia(S.ref).getDate() + ' ' + mes(S.ref); var a = seg(S.ref), b = mais(a, 6); return dia(a).getDate() + (mes(a) === mes(b) ? '' : ' ' + mes(a)) + ' a ' + dia(b).getDate() + ' ' + mes(b); }
    function topo() {
      return '<div class="cal-t"><h2>' + E(titulo()) + '</h2><div class="cal-nv"><button type="button" data-cal="ant" aria-label="Anterior">' + ic('esq') + '</button><button type="button" data-cal="hoje">Hoje</button><button type="button" data-cal="prox" aria-label="Próximo">' + ic('dir') + '</button></div><div class="cal-vs" role="group" aria-label="Ver por">' + [['dia', 'Dia'], ['sem', 'Semana']].map(function (x) { return '<button type="button" data-cal="vista" data-v="' + x[0] + '" aria-pressed="' + (vista() === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>' +
        (F ? '<button type="button" class="cal-lg" data-cal="liga">' + ic('repetir') + '<span>Agendas</span><i class="cal-pt' + (ligada() ? ' lig' : '') + '"></i></button>' : '') + '<button type="button" class="cal-mais" data-cal="novo" aria-label="Novo">' + ic('mais1') + '<span>Novo</span></button></div>';
    }
    function bloco(x, y0, hh) { var alt = Math.max(24, (x.e - x.s) / 60 * hh - 3); return '<button type="button" class="cal-b c-' + x.c + (x.st === 'pedido' ? ' ped' : '') + (x.st === 'feito' ? ' feito' : '') + (alt < 40 ? ' bx' : '') + '" data-cal="item" data-id="' + E(x.id) + '" style="top:' + ((x.s - y0) / 60 * hh).toFixed(1) + 'px;height:' + alt.toFixed(1) + 'px;left:' + (x.f / x.n * 100) + '%;width:calc(' + (100 / x.n) + '% - 3px)"><b>' + E(x.t) + '</b><small>' + hm(x.s) + '</small></button>'; }
    function semana() {
      var a = seg(S.ref), hj = ymd(new Date()), hh = HH(), ds = [0, 1, 2, 3, 4, 5, 6].map(function (i) { var k = mais(a, i); return { k: k, l: faixas(doDia(S, k)) }; }), h0 = 8, h1 = 21; ds.forEach(function (d) { d.l.forEach(function (x) { h0 = Math.min(h0, Math.floor(x.s / 60)); h1 = Math.max(h1, Math.ceil(x.e / 60)); }); }); h1 = Math.min(24, h1); var ag = new Date(), am = ag.getHours() * 60 + ag.getMinutes(), alt = (h1 - h0) * hh, horas = ''; for (var h = h0; h < h1; h++) horas += '<span style="top:' + (h - h0) * hh + 'px">' + pad(h) + '</span>';
      return '<div class="cal-w"><div class="cal-g" style="--hh:' + hh + 'px"><div class="cal-c0"></div>' + ds.map(function (d) { return '<button type="button" class="cal-d' + (d.k === hj ? ' hj' : '') + '" data-cal="dia" data-d="' + d.k + '"><small>' + sem(d.k) + '</small><b>' + dia(d.k).getDate() + '</b></button>'; }).join('') + '<div class="cal-h" style="height:' + alt + 'px">' + horas + '</div>' + ds.map(function (d) { return '<div class="cal-col' + (d.k === hj ? ' hj' : '') + '" data-d="' + d.k + '" data-h0="' + h0 + '" style="height:' + alt + 'px">' + d.l.map(function (x) { return bloco(x, h0 * 60, hh); }).join('') + (d.k === hj && am >= h0 * 60 && am < h1 * 60 ? '<i class="cal-ag" style="top:' + (am - h0 * 60) / 60 * hh + 'px"></i>' : '') + '</div>'; }).join('') + '</div></div>';
    }
    function umDia() {
      var a = seg(S.ref), hj = ymd(new Date()), l = doDia(S, S.ref), am = S.ref === hj ? new Date().getHours() * 60 + new Date().getMinutes() : -1, pos = false, linha = function () { pos = true; return '<div class="cal-now"><span>' + hm(am) + '</span><i></i></div>'; };
      return '<div class="cal-s">' + [0, 1, 2, 3, 4, 5, 6].map(function (i) { var k = mais(a, i); return '<button type="button" class="' + (k === S.ref ? 'on' : '') + (k === hj ? ' hj' : '') + '" data-cal="dia" data-d="' + k + '" aria-pressed="' + (k === S.ref) + '"><small>' + sem(k) + '</small><b>' + dia(k).getDate() + '</b><i' + (doDia(S, k).length ? '' : ' hidden') + '></i></button>'; }).join('') + '</div>' +
        (l.length ? '<div class="cal-l">' + l.map(function (x) { return (am >= 0 && !pos && x.s > am ? linha() : '') + '<button type="button" class="cal-i c-' + x.c + (am >= 0 && x.e <= am ? ' pas' : '') + '" data-cal="item" data-id="' + E(x.id) + '"><span class="h"><b>' + hm(x.s) + '</b><small>' + hm(x.e) + '</small></span>' + (x.a ? K.av(x.a) : '<span class="prp-ic">' + ic(x.k === 'com' ? 'alfinete' : 'calendario') + '</span>') + '<span class="tx"><b>' + E(x.t) + '</b><small>' + rot(x) + '</small></span>' + (x.st === 'pedido' ? '<em>Pedido</em>' : '') + '</button>'; }).join('') + (am >= 0 && !pos ? linha() : '') + '</div>' : '<div class="prp-0">' + ic('calendario') + '<b>Nada neste dia</b></div>');
    }
    var rot = function (x) { return x.k === 'com' ? (x.comp.por ? 'Marcado por ' + E(x.comp.por) : 'Compromisso') : x.k === 'for' ? 'Central' : x.k === 'goo' ? 'Google Agenda' : LEG.filter(function (g) { return g[0] === x.c; })[0][1] + (x.st === 'fixa' ? ', toda semana' : x.st === 'feito' ? ', feita' : ''); };
    function pinta() {
      if (!viva || !K.host.isConnected) return; var w = K.host.querySelector('.cal-w'), sl = w && w.scrollLeft;
      K.host.innerHTML = '<div class="cal">' + (K.dono.exemplo ? '<p class="prp-av2">' + ic('raio') + 'Professor de exemplo. Nada aqui é de verdade.</p>' : '') + topo() + (vista() === 'sem' ? semana() : umDia()) + '<p class="cal-lb">' + LEG.concat(S.fora.length ? [['for', 'Central']] : [], S.goog.length ? [['goo', 'Google']] : []).map(function (x) { return '<span class="c-' + x[0] + '">' + x[1] + '</span>'; }).join('') + '</p></div>';
      w = K.host.querySelector('.cal-w'); if (w) { if (sl == null) { var c = w.querySelector('.cal-col.hj'); sl = c ? c.getBoundingClientRect().left - w.getBoundingClientRect().left - w.querySelector('.cal-h').offsetWidth - 1 : 0; } w.scrollLeft = sl; }
    }
    async function busca() {
      S.alunos = K.alunos(); S.enc = K.enc(); pinta();
      try { S.comp = await lerComp(K.dono); } catch (e) { aviso('Não consegui abrir os compromissos'); }
      pinta(); await busFora(); pinta();
    }
    var ult = 0;
    async function busFora() {
      ult = Date.now(); if (!F) return; var a = mais(seg(S.ref), -7), b = mais(seg(S.ref), 13);
      if (F !== G) try { S.fora = await F.ler(a, b); } catch (e) { S.fora = []; } if (G.ok()) try { S.goog = await G.ler(a, b); } catch (e) { S.goog = []; }
    }
    /* depois da primeira vez, o que muda aqui vai sozinho enquanto o Google estiver conectado */
    async function sozinho() { if (!G || !G.ok() || !ld('nv_prof_gs', 0)) return; try { var p = await plano(S); if (p.n) { await manda(p); aviso('No Google também', 1); } } catch (e) { aviso('Salvou aqui, mas o Google não respondeu'); } }
    /* pôr ou mudar */
    function editar(c, k, h) {
      var novo = !c, aula = novo && K.novaAula && !K.dono.exemplo; c = c || { t: '', d: k || S.ref, wd: [], s: h || '09:00', e: h ? hm(Math.min(min(h) + 60, 1439)) : '10:00' };
      NV.folha('<h2>' + (novo ? 'Novo' : 'Compromisso') + '</h2>' + (aula ? '<div class="prp-pl i cal-tp"><button type="button" class="on" data-cal="tipo" data-v="com">Compromisso</button><button type="button" data-cal="tipo" data-v="aula">Aula</button></div>' : '') +
        '<form id="cal-f" class="prp-fm" data-t="com"><label class="so-com"><span>O que é</span><input name="t" maxlength="80" autocomplete="off" value="' + E(c.t) + '" required></label>' + (aula ? '<label class="so-aula" hidden><span>Aluno</span><select name="a">' + S.alunos.filter(function (a) { return !a.live_id && a.ativo !== false; }).map(function (a) { return '<option value="' + E(a.id) + '">' + E(a.nome) + '</option>'; }).join('') + '</select></label>' : '') +
        '<label><span>Dia</span><input name="d" type="date" value="' + E(c.d || S.ref) + '" required></label><div class="cal-2"><label><span>Começa</span><input name="s" type="time" value="' + E(c.s) + '" required></label><label class="so-com"><span>Termina</span><input name="e" type="time" value="' + E(c.e) + '" required></label></div>' +
        '<label class="cal-ck so-com"><input name="w" type="checkbox"' + ((c.wd || []).length ? ' checked' : '') + '><span>Repete toda semana</span></label><button type="submit" class="nv-btn">Salvar</button>' + (novo ? '' : '<button type="button" class="prp-b2 r" data-cal="apaga">' + ic('lixo') + '<span>Apagar</span></button>') + '</form>' + (novo && !TAB && !K.dono.exemplo ? '<p class="cal-ob so-com">Por enquanto o compromisso fica só neste aparelho.</p>' : ''), 'fo-prp fo-cal', novo ? 'Novo' : 'Compromisso');
      var f = D.getElementById('cal-f'), raiz = f.closest('.fol');
      raiz.addEventListener('click', async function (e) {
        var b = e.target.closest('[data-cal]'); if (!b) return; e.stopPropagation();
        if (b.dataset.cal === 'tipo') { var au = b.dataset.v === 'aula'; f.dataset.t = b.dataset.v; [].forEach.call(b.parentNode.children, function (x) { x.classList.toggle('on', x === b); }); [].forEach.call(raiz.querySelectorAll('.so-com'), function (x) { x.hidden = au; }); [].forEach.call(raiz.querySelectorAll('.so-aula'), function (x) { x.hidden = !au; }); f.elements.t.required = f.elements.e.required = !au; }
        if (b.dataset.cal === 'apaga') { if (!b.dataset.ok) { b.dataset.ok = 1; b.querySelector('span').textContent = 'Apagar mesmo'; return; } await salva(Object.assign({}, c, { del: 1 })); }
      });
      f.addEventListener('submit', async function (e) {
        e.preventDefault(); e.stopPropagation(); var v = f.elements, b = f.querySelector('.nv-btn'); b.disabled = true;
        if (f.dataset.t === 'aula') { if (await K.novaAula(v.a.value, new Date(v.d.value + 'T' + v.s.value))) { NV.fechaFolha(); S.ref = v.d.value; S.enc = K.enc(); pinta(); sozinho(); } else b.disabled = false; return; }
        if (min(v.e.value) <= min(v.s.value)) { b.disabled = false; return aviso('O fim precisa ser depois do começo'); }
        await salva(Object.assign({}, c, { t: v.t.value.trim(), d: v.d.value, wd: v.w.checked ? [dia(v.d.value).getDay()] : [], s: v.s.value, e: v.e.value })); b.disabled = false;
      });
    }
    async function salva(c) {
      try { await gravaComp(K.dono, c); } catch (e) { return aviso('Não salvou. Tenta de novo.'); }
      NV.fechaFolha(); if (!c.del) S.ref = c.d; S.comp = await lerComp(K.dono).catch(function () { return S.comp; }); pinta(); aviso(c.del ? 'Apagado' : 'Salvo', 1); sozinho();
    }
    function ligacao() {
      var ce = F !== G, lin = function (n, on, txt) { return '<div class="cal-es ' + (on ? 'ok' : '') + '">' + ic(on ? 'okc' : 'relogio') + '<span><b>' + n + '</b><small>' + txt + '</small></span></div>'; }, on = G.ok(), pode = !!G.liga();
      NV.folha('<h2>Agendas</h2>' + (ce ? lin('Central', F.ok(), F.ok() ? 'Seus compromissos de lá aparecem aqui' : CT < 0 ? 'Não respondeu agora' : 'Abrindo') : '') + lin('Google Agenda', on, on ? 'O que está lá aparece aqui' : pode ? 'Falta conectar' : 'Ainda não ligada') +
        (pode ? '<button type="button" class="nv-btn" id="cal-cg">' + (on ? 'Conferir o que falta mandar' : 'Conectar o Google') + '</button><p class="cal-ob" id="cal-go"></p>' : '') + (ce ? '<a class="prp-b2" target="_blank" rel="noopener" href="https://gedielcentral.netlify.app/#agd">Abrir a Central</a>' : ''), 'fo-prp fo-cal', 'Agendas');
      var b = D.getElementById('cal-cg'), o = D.getElementById('cal-go'), p = null; if (!b) return;
      async function confere() {
        b.disabled = true; b.textContent = 'Conferindo…'; S.alunos = K.alunos(); S.enc = K.enc(); p = await plano(S); b.disabled = !p.n; b.textContent = p.n ? 'Mandar pro Google' : 'Tudo em dia';
        o.textContent = p.n ? [[p.novo.length, 'novo', 'novos'], [p.muda.length, 'que mudou', 'que mudaram'], [p.tira.length, 'que saiu daqui', 'que saíram daqui']].filter(function (x) { return x[0]; }).map(function (x) { return x[0] + ' ' + x[x[0] === 1 ? 1 : 2]; }).join(', ') + '. O que já está lá não repete.' : 'Nada pra mandar.';
      }
      b.onclick = async function () {
        try { if (!G.ok()) { b.disabled = true; await G.conecta(); var es = b.parentNode.querySelectorAll('.cal-es'), u = es[es.length - 1]; if (u) u.outerHTML = lin('Google Agenda', true, 'O que está lá aparece aqui'); await busFora(); pinta(); return await confere(); } if (!p) return await confere(); b.disabled = true; b.textContent = 'Mandando…'; if (await manda(p)) { b.textContent = 'Tudo em dia'; o.textContent = 'Agora o que você marcar aqui vai junto.'; aviso('Está no Google Agenda', 1); await busFora(); pinta(); } }
        catch (e) { p = null; b.disabled = false; b.textContent = G.ok() ? 'Tentar de novo' : 'Conectar o Google'; aviso('O Google não respondeu'); }
      };
    }
    function ver(x) {
      if (x.k === 'com') { if (x.comp.meu === false && !K.manda) return NV.folha('<div class="cal-v c-com"><h2>' + E(x.t) + '</h2><p>' + quando(x) + '<br>Marcado por ' + E(x.comp.por || 'outra pessoa') + '</p></div>', 'fo-prp fo-cal', x.t); return editar(x.comp); }
      if (x.k === 'for' || x.k === 'goo') return NV.folha('<div class="cal-v c-' + x.k + '"><h2>' + E(x.t) + '</h2><p>' + quando(x) + '<br>' + rot(x) + '</p></div>', 'fo-prp fo-cal', x.t);
      if (K.toca) return K.toca(x, quando(x), rot(x)); NV.folha('<div class="cal-v c-' + x.c + '"><h2>' + E(x.t) + '</h2><p>' + quando(x) + '<br>' + rot(x) + '</p></div>', 'fo-prp fo-cal', x.t);
    }
    var quando = function (x) { return E(sem(S.dt) + ', ' + dia(S.dt).getDate() + ' ' + mes(S.dt) + ' · ' + hm(x.s) + ' a ' + hm(x.e)); };
    K.host.addEventListener('click', clique);
    function clique(e) {
      if (!viva || !e.target.closest('.cal')) return; var b = e.target.closest('[data-cal]'), col;
      if (!b) { col = e.target.closest('.cal-col'); if (!col) return; var m = Math.floor(((e.clientY - col.getBoundingClientRect().top) / HH() * 60 + +col.dataset.h0 * 60) / 30) * 30; return editar(null, col.dataset.d, hm(m)); }
      var k = b.dataset.cal, n = vista() === 'dia' ? 1 : 7;
      if (k === 'ant' || k === 'prox' || k === 'hoje') { S.ref = k === 'hoje' ? ymd(new Date()) : mais(S.ref, k === 'ant' ? -n : n); pinta(); return busFora().then(function () { if (S.fora.length || S.goog.length) pinta(); }); }
      if (k === 'vista') { S.v = b.dataset.v; return pinta(); } if (k === 'dia') { S.ref = b.dataset.d; S.v = 'dia'; return pinta(); }
      if (k === 'novo') return editar(); if (k === 'liga') return ligacao();
      if (k === 'item') { S.dt = b.closest('.cal-col') ? b.closest('.cal-col').dataset.d : S.ref; var x = doDia(S, S.dt).filter(function (y) { return y.id === b.dataset.id; })[0]; if (x) ver(x); }
    }
    busca();
    return { pinta: function () { S.alunos = K.alunos(); S.enc = K.enc(); pinta(); if (Date.now() - ult > 12e4) busFora().then(pinta); }, sai: function () { viva = false; K.host.removeEventListener('click', clique); }, estado: S };
  };
  W.EBG_CAL.tabela = temTabela;
})();
