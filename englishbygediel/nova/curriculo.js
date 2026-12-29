/* ÁREA NOVA · Currículo do aluno na ficha do modo professor (pedido de 28/12): foto, redes e o que a plataforma já sabe dele.
   Tudo automático: só lê o que o aluno respondeu ou fez aqui dentro, sem nada pro professor digitar. Campo vazio não aparece.
   As regras do banco decidem o que cada professor lê; o que é mais pessoal (cidade, aniversário, sonho e travas) só o administrador vê. */
(function () {
  'use strict';
  var W = window, NV = W.NV; if (!NV) return; var ic = NV.ic;
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var q = async function (p) { try { var r = await p; return r.error ? [] : r.data || []; } catch (e) { return []; } }, pad = function (n) { return String(n).padStart(2, '0'); }, ymd = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var INT = { musical: ['musica', 'Musical'], linguistica: ['letras', 'Linguística'], logica: ['cerebro', 'Lógica'], corporal: ['corrida', 'Corporal'], visual: ['olho', 'Visual'], espacial: ['olho', 'Visual'], interpessoal: ['pessoas', 'Interpessoal'], intrapessoal: ['espelho', 'Intrapessoal'], naturalista: ['natureza', 'Naturalista'], existencial: ['existencial', 'Existencial'] };
  var TRAVA = { vergonha: 'Vergonha de falar', tempo: 'Falta de tempo', gramatica: 'Aulas só de gramática', esqueco: 'Aprende e esquece', ouvido: 'Não entende quando falam', para: 'Começa e para' };
  var HORA = { manha: 'De manhã', almoco: 'No almoço', tarde: 'À tarde', noite: 'À noite', varia: 'Varia' };
  var REDES = [['ig', 'Instagram', 'img/icons/ig-real.svg', function (v) { return 'https://www.instagram.com/' + encodeURIComponent(v) + '/'; }, ['instagram', 'ig', 'insta']], ['yt', 'YouTube', 'img/icons/yt-real.svg', function (v) { return 'https://www.youtube.com/' + (/^UC[\w-]{20,}$/.test(v) ? 'channel/' : '@') + encodeURIComponent(v); }, ['youtube', 'yt', 'canal']]];
  /* aceita @nome, nome ou o endereço do perfil; o que não for nome de usuário não vira link */
  var usuario = function (v) { v = String(v || '').trim().replace(/^https?:\/\//i, '').replace(/^(www\.|m\.)?(instagram|youtube)\.com\//i, '').replace(/^channel\//i, '').replace(/^@/, '').split(/[/?#\s]/)[0].replace(/^@/, ''); return /^[\w.\-]{1,60}$/.test(v) ? v : ''; };
  var lista = function (x) { return (Array.isArray(x) ? x : x ? [x] : []).filter(Boolean); }, dia = function (d, o) { return new Date(String(d).slice(0, 10) + 'T12:00:00').toLocaleDateString(W.EBG_L || 'en-US', o).replace(/\./g, ''); };
  function seguidos(ds) { var n = 0, d = new Date(); ds = lista(ds); if (ds.indexOf(ymd(d)) < 0) d.setDate(d.getDate() - 1); while (ds.indexOf(ymd(d)) >= 0) { n++; d.setDate(d.getDate() - 1); } return n; }
  function visto(t) { if (!t) return ''; var h = new Date(), n = Math.round((new Date(ymd(h) + 'T12:00:00') - new Date(ymd(new Date(t)) + 'T12:00:00')) / 864e5); return n <= 0 ? 'Hoje' : n === 1 ? 'Ontem' : n < 60 ? 'Há ' + n + ' dias' : dia(ymd(new Date(t)), { month: 'short', year: 'numeric' }); }
  var tempo = function (s) { var m = Math.round(s / 60); return m < 1 ? '' : m < 60 ? m + ' min' : Math.floor(m / 60) + 'h' + (m % 60 ? pad(m % 60) : ''); };

  async function junta(K) {
    var u = K.contas, em = (K.a.emails || []).map(function (e) { return String(e).toLowerCase(); }), de30 = ymd(new Date(Date.now() - 30 * 864e5));
    var t = function (n, c) { return u.length ? q(c(_sb.from(n))) : Promise.resolve([]); };
    var r = await Promise.all([t('mi_estado', function (x) { return x.select('user_id,dados,atualizado').in('user_id', u); }), t('mi_perfis', function (x) { return x.select('user_id,nome,aluno_desde').in('user_id', u); }), t('mi_perfil_pub', function (x) { return x.select('user_id,nivel,ofensiva,vistas').in('user_id', u); }),
      t('mi_quiz_results', function (x) { return x.select('user_id,score,total').in('user_id', u).limit(1000); }), t('mi_conquistas', function (x) { return x.select('user_id').in('user_id', u); }), t('mi_uso', function (x) { return x.select('user_id,segundos').in('user_id', u).gte('dia', de30).limit(1000); }),
      K.admin && em.length ? q(_sb.from('maratonas_inscricoes').select('email,instagram').in('email', em)) : [], t('mi_aluno_perfil', function (x) { return x.select('user_id,profissao,cidade,uf,gostos,objetivos,horario,aniversario,instagram,youtube').in('user_id', u); })]);
    var ig = r[6].map(function (x) { return usuario(x.instagram); }).filter(Boolean)[0];
    return u.map(function (id) {
      var de = function (i) { return r[i].filter(function (x) { return x.user_id === id; }); }, l = de(0)[0] || {}, s = l.dados || {}, p = de(1)[0] || {}, b = de(2)[0] || {}, z = de(3).filter(function (x) { return x.total > 0; }), o = Object.assign({}, s.onb, s.perfil), m = de(7)[0] || {}, rd = {};
      /* o que o aluno respondeu em Sobre mim vale mais que o primeiro acesso antigo */
      if (m.profissao) o.prof = m.profissao; if (m.cidade) o.cidade = m.cidade + (m.uf && m.uf !== 'EX' ? ', ' + m.uf : ''); if (lista(m.gostos).length) o.gostos = m.gostos; if (lista(m.objetivos).length) o.obj = m.objetivos; if (/^\d\d-\d\d$/.test(m.aniversario || '')) o.nasc = '2000-' + m.aniversario; ['instagram', 'youtube'].forEach(function (k) { if (m[k]) o[k] = m[k]; });
      REDES.forEach(function (x) { x[4].forEach(function (k) { rd[x[0]] = rd[x[0]] || usuario(o[k]); }); }); if (u.length === 1 && !rd.ig) rd.ig = ig;
      return { id: id, nome: p.nome || '', desde: p.aluno_desde, nivel: s.nivel || b.nivel || '', seg: s.dias ? seguidos(s.dias) : +b.ofensiva || 0, vistas: Math.max(lista(s.vistas).length, +b.vistas || 0), quiz: z.length ? Math.round(100 * z.reduce(function (n, x) { return n + x.score / x.total; }, 0) / z.length) + '%' : '', conq: de(4).length, uso: tempo(de(5).reduce(function (n, x) { return n + (+x.segundos || 0); }, 0)), visto: visto(l.atualizado),
        intel: INT[s.prisma], prof: o.prof || o.profissao, cidade: o.cidade, nasc: o.nasc, hora: HORA[m.horario], sonho: o.sonho, obj: lista(o.obj), gostos: lista(o.gostos), travas: lista(o.travas).map(function (k) { return TRAVA[k]; }).filter(Boolean), min: +o.minutos || +(s.meta && s.meta.n) || 0, redes: rd };
    });
  }
  var num = function (i, v, t) { return v ? '<div>' + ic(i) + '<b>' + E(v) + '</b><small>' + t + '</small></div>' : ''; }, um = function (n, a, b) { return +n === 1 ? a : b; };
  var lin = function (i, t, v) { return v ? '<li>' + ic(i) + '<span><small>' + t + '</small><b>' + E(v) + '</b></span></li>' : ''; };
  function pessoa(p, K, so) {
    var a = K.a, d = p.desde || (so && a.inicio) || '', nas = K.admin && /^\d{4}-\d\d-\d\d/.test(p.nasc || '') ? dia(p.nasc, { day: 'numeric', month: 'short' }) : '';
    var n = num('bussola', p.nivel || (so ? a.nivel : ''), 'nível') + num('fogo', p.seg, um(p.seg, 'dia seguido', 'dias seguidos')) + (so ? num('camera', K.feitas && K.feitas + (a.encontros_total ? '/' + a.encontros_total : ''), um(K.feitas, 'mentoria feita', 'mentorias feitas')) : '') + num('lives', p.vistas, um(p.vistas, 'aula vista', 'aulas vistas')) + num('escolha', p.quiz, 'nos quizzes') + num('medalha', p.conq, um(p.conq, 'conquista', 'conquistas')) + num('ampulheta', p.uso, 'em 30 dias');
    var l = (p.intel ? lin(p.intel[0], 'Inteligência', p.intel[1]) : '') + lin('maleta', 'Trabalho', p.prof) + (K.admin ? lin('local', 'Mora em', p.cidade) : '') + lin('coracao', 'Curte', p.gostos.slice(0, 5).join(', ')) + lin('alvo', 'Quer inglês pra', p.obj.join(', ') || (so ? a.objetivo : '')) + (K.admin ? lin('estrela', 'Sonho', p.sonho) + lin('cadeado', 'Trava em', p.travas.join(', ')) + lin('confete', 'Aniversário', nas) : '') + lin('cronometro', 'Meta por dia', p.min ? p.min + ' min' : '') + lin('relogio', 'Melhor horário', p.hora) + lin('olho', 'Entrou aqui', p.visto) + lin('calendario', 'Aluno desde', d ? dia(d, { month: 'short', year: 'numeric' }) : '');
    return (n ? '<div class="cv-n">' + n + '</div>' : '') + (l ? '<ul class="cv-l">' + l + '</ul>' : '');
  }
  var icones = function (p) { return REDES.map(function (x) { var v = p.redes[x[0]]; return v ? '<a href="' + E(x[3](v)) + '" target="_blank" rel="noopener" aria-label="' + x[1] + ' de ' + E(p.nome) + '"><img src="' + x[2] + '" alt=""><span>' + (/^UC[\w-]{20,}$/.test(v) ? 'Canal' : '@' + E(v)) + '</span></a>' : ''; }).join(''); };
  /* host: os dados; redes: embaixo do nome. K: a (mentoria), contas (ids), admin, feitas, bola(p) */
  var cvLink = W.EBG_CV;   // já existe um EBG_CV (links de divulgação): os dois convivem
  W.EBG_CV = async function (host, redes, K) {
    host.innerHTML = '<div class="prp-ld" role="status" aria-label="Carregando"><i></i><i></i></div>'; var ps = await junta(K); if (!host.isConnected) return; var so = ps.length < 2, tem = (K.a.emails || []).length;
    redes.innerHTML = so && ps[0] ? icones(ps[0]) : '';
    host.innerHTML = ps.length ? ps.map(function (p) { return (so ? '' : '<h3 class="cv-h">' + K.bola(p) + '<span>' + E(p.nome) + '</span></h3>' + (icones(p) ? '<div class="cv-r">' + icones(p) + '</div>' : '')) + pessoa(p, K, so); }).join('') :
      pessoa({ gostos: [], obj: [], travas: [], redes: {} }, K, true) + '<div class="cv-s">' + ic('link') + '<span><b>' + (tem ? 'Conta ainda não ligada' : 'Mentoria sem e-mail') + '</b><small>' + (tem ? 'O e-mail da mentoria não achou o login dele' : 'Com o e-mail do login, a foto e os dados aparecem sozinhos') + '</small></span></div>';
  };
  if (cvLink) Object.assign(W.EBG_CV, cvLink);
})();
