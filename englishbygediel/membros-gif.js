/* Biblioteca de GIFs animados + busca. EBG_GIF.abrir(function(url){...}).
   Fonte 1 (sempre): emojis animados do Google (Noto), ~300, busca em português/inglês.
   Fonte 2 (opcional): GIPHY — basta definir window.EBG_GIPHY_KEY no membros.html. */
(function () {
  'use strict';
  var GIPHY_KEY = ''; /* cole aqui a chave grátis do GIPHY (developers.giphy.com) */
  var KEY = function () { return window.EBG_GIPHY_KEY || GIPHY_KEY; };
  var GCATS = [['🔥', 'Em alta', ''], ['🎬', 'Filmes', 'movie scene reaction'], ['📺', 'Séries', 'tv show reaction'], ['😂', 'Memes', 'funny meme'], ['🎉', 'Parabéns', 'congratulations celebrate'], ['😮', 'Uau', 'wow shocked'], ['😭', 'Chorando', 'crying'], ['🤣', 'Rindo', 'laughing'], ['👏', 'Aplausos', 'applause clap'], ['😴', 'Cansado', 'tired sleepy'], ['💪', 'Treino', 'workout gym'], ['📚', 'Estudando', 'studying'], ['🙏', 'Obrigado', 'thank you'], ['❤️', 'Amor', 'love'], ['🤔', 'Pensando', 'thinking hmm'], ['😎', 'Cool', 'cool deal with it']];
  var modo = 'emoji';
  var CATS = [
    ['🎉', 'Comemorar'], ['❤️', 'Amor'], ['🙏', 'Fé'], ['💪', 'Treino'], ['📚', 'Estudo'], ['😂', 'Humor'], ['😴', 'Cansaço'], ['🔥', 'Garra']
  ];
  /* emoji|categoria|palavras (pt en) */
  var L = ('🎉|0|festa parabens comemorar party celebrate;🥳|0|festa aniversario party;🎊|0|confete celebracao;🏆|0|trofeu vitoria campeao win trophy;🥇|0|ouro primeiro lugar gold;🎯|0|meta alvo objetivo target goal;✅|0|feito pronto concluido done check;🚀|0|foguete decolar rocket launch;⭐|0|estrela star;🌟|0|brilho brilhar shine;✨|0|magia brilho sparkle;🏅|0|medalha medal;👏|0|palmas aplausos clap;🙌|0|uhul maos pra cima celebrate hooray;🎈|0|balao balloon;🍾|0|champanhe brinde;🥂|0|brinde toast;💯|0|cem perfeito hundred perfect;🤩|0|uau deslumbrado wow starstruck;😎|0|legal cool oculos;🕺|0|danca dance;💃|0|danca dance;👑|0|rei rainha coroa king crown;💎|0|diamante diamond;🎁|0|presente gift;' +
    '❤️|1|amor coracao love heart;😍|1|apaixonado love;🥰|1|carinho adoro love;😘|1|beijo kiss;💕|1|coracoes amor hearts;💖|1|coracao brilhante;💗|1|coracao crescendo;💘|1|flechada cupido;💝|1|presente coracao;🤗|1|abraco hug;🫶|1|carinho maos coracao;💑|1|casal couple;💍|1|alianca casamento ring;😊|1|feliz sorriso happy smile;☺️|1|fofo sweet;🌹|1|rosa rose;💐|1|buque flores flowers;🌷|1|tulipa flor;🌻|1|girassol sunflower;🧡|1|coracao laranja;💛|1|coracao amarelo;💚|1|coracao verde;💙|1|coracao azul;💜|1|coracao roxo;🤍|1|coracao branco;' +
    '🙏|2|oracao orar pray thanks gratidao;🕊️|2|pomba paz dove peace;✝️|2|cruz jesus cross;📖|2|biblia palavra bible;🙌|2|louvor adoracao praise worship;😇|2|anjo angel;🌅|2|amanhecer sunrise;🌈|2|arco iris promessa rainbow;🕯️|2|vela candle;⛪|2|igreja church;🎶|2|musica louvor music;🎵|2|nota musical;🎤|2|cantar sing;🎸|2|violao guitarra guitar;🎹|2|teclado piano;🥁|2|bateria drum;🎧|2|fone ouvir headphones listen;🌙|2|lua noite moon;☀️|2|sol sun;🌿|2|folha ramo leaf;🕎|2|luz light;' +
    '💪|3|forca musculo strong muscle;🏃|3|correr corrida run;🏋️|3|academia peso gym lift;🧘|3|yoga meditar calma calm;🚴|3|bicicleta bike;🏊|3|nadar swim;⚽|3|futebol soccer;🏀|3|basquete basketball;🥊|3|luta boxe fight;🥋|3|karate muay thai luta;🏆|3|campeao champion;🔥|3|fogo ofensiva streak fire;⚡|3|energia raio energy;💦|3|suor sweat;🥤|3|agua water hidratar;🍎|3|maca fruta apple healthy;🥗|3|salada saudavel salad;😤|3|determinado determined;🦾|3|forte robo strong;👟|3|tenis sneaker;⏱️|3|cronometro tempo timer;🏁|3|chegada finish line;' +
    '📚|4|livros estudar books study;📝|4|escrever anotar write note;✏️|4|lapis pencil;🎓|4|formatura graduation;🧠|4|cerebro brain mente;💡|4|ideia idea;🤓|4|nerd estudioso;🔤|4|letras abc;🗣️|4|falar speak;👂|4|ouvir listen ear;👀|4|olhar ver look;📱|4|celular phone;💻|4|computador laptop;☕|4|cafe coffee;🕐|4|hora time;📅|4|calendario calendar;🔍|4|procurar search;📈|4|crescimento evolucao growth;🧩|4|quebra cabeca puzzle;🎬|4|filme movie;🌍|4|mundo world;✈️|4|viagem aviao travel plane;🗽|4|estados unidos usa new york;🇺🇸|4|eua usa bandeira;🇬🇧|4|inglaterra uk;🇧🇷|4|brasil brazil;🤝|4|parceria deal handshake;' +
    '😂|5|rindo muito haha lol;🤣|5|gargalhada rofl;😅|5|aliviado suor nervous;😜|5|piscada brincadeira wink;🤪|5|maluco crazy;😏|5|safado smirk;🙃|5|de cabeca pra baixo upside;😬|5|constrangido awkward;🙈|5|vergonha monkey shy;🤭|5|oops risinho;😱|5|susto scream shock;🤯|5|mente explodiu mind blown;🤔|5|pensando thinking;🧐|5|investigando hmm;😳|5|corou blush;😮|5|surpresa surprised;🫠|5|derretendo melting;🥲|5|chorando sorrindo emotion;😭|5|chorando cry;🤡|5|palhaco clown;👻|5|fantasma ghost;🐸|5|sapo frog;🐵|5|macaco monkey;🐶|5|cachorro dog;🐱|5|gato cat;🦄|5|unicornio unicorn;🐼|5|panda;🦁|5|leao lion;' +
    '😴|6|sono dormir sleep;🥱|6|bocejo yawn;😪|6|sonolento sleepy;😩|6|exausto exhausted;😫|6|cansado tired;🥵|6|calor hot;🥶|6|frio cold;🤒|6|doente sick;🤕|6|machucado hurt;😮‍💨|6|suspiro sigh;😵|6|tonto dizzy;🫡|6|continencia salute;🛌|6|cama bed;🌧️|6|chuva rain;🍕|6|pizza;🍔|6|hamburguer burger;🍫|6|chocolate;🍿|6|pipoca popcorn;🍺|6|cerveja beer;🥳|6|descansar relax;' +
    '🔥|7|fogo garra fire;😤|7|nao desisto determinado;💥|7|explosao boom;🦸|7|heroi super hero;🧗|7|escalar subir climb;⛰️|7|montanha mountain;🌋|7|vulcao;🦅|7|aguia eagle;🐺|7|lobo wolf;🦾|7|poder power;🎖️|7|honra honor;🛡️|7|escudo shield;⚔️|7|batalha battle;👊|7|soco punch;✊|7|punho fist;🫵|7|voce you;👍|7|joinha like thumbs;👎|7|nao gostei dislike;👌|7|ok perfeito;✌️|7|paz victory;🤞|7|boa sorte luck;🤙|7|beleza call me;🫰|7|dinheiro;💰|7|dinheiro money;🎰|7|sorte lucky;🍀|7|trevo sorte clover').split(';').map(function (x) { var p = x.split('|'); return { e: p[0], c: +p[1], k: p[2] }; });

  function hex(e) { var a = []; for (var i = 0; i < e.length;) { var c = e.codePointAt(i); i += c > 0xffff ? 2 : 1; if (c !== 0xfe0f) a.push(c.toString(16)); } return a.join('_'); }
  function url(e) { return 'https://fonts.gstatic.com/s/e/notoemoji/latest/' + hex(e) + '/512.gif'; }
  var sem = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  var LS = { g: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, s: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var rec = function () { try { return JSON.parse(LS.g('gif_rec') || '[]'); } catch (e) { return []; } };

  function css() {
    if (document.getElementById('gif-css')) return;
    var s = document.createElement('style'); s.id = 'gif-css';
    s.textContent = '#gif-ov{position:fixed;inset:0;z-index:2100;background:rgba(5,8,20,.55);display:flex;align-items:flex-end;justify-content:center}' +
      '#gif-ov .sh{width:100%;max-width:560px;height:72dvh;background:var(--surface,#fff);color:var(--fg);border-radius:22px 22px 0 0;display:flex;flex-direction:column;padding:10px 12px calc(12px + env(safe-area-inset-bottom));box-shadow:0 -12px 40px rgba(0,0,0,.35)}' +
      '#gif-ov .gr{width:40px;height:4px;border-radius:9px;background:var(--border);margin:0 auto 10px}' +
      '#gif-ov input{width:100%;border:1px solid var(--border);background:var(--surface2);color:var(--fg);border-radius:12px;padding:10px 13px;font:inherit;font-size:15px}' +
      '#gif-ov .ct{display:flex;gap:6px;overflow-x:auto;padding:10px 0;scrollbar-width:none}#gif-ov .ct::-webkit-scrollbar{display:none}' +
      '#gif-ov .ct button{flex:none;border:0;border-radius:99px;padding:6px 12px;font:inherit;font-size:12.5px;font-weight:800;background:var(--surface2);color:var(--fg);cursor:pointer}' +
      '#gif-ov .ct button.on{background:var(--accent);color:#fff}' +
      '#gif-ov .gd{flex:1;overflow-y:auto;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;align-content:start;-webkit-overflow-scrolling:touch}' +
      '#gif-ov .gd button{border:0;background:var(--surface2);border-radius:12px;aspect-ratio:1;padding:6px;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:34px}' +
      '#gif-ov .gd button img{width:100%;height:100%;object-fit:contain}#gif-ov .gd button.w{grid-column:span 2;aspect-ratio:auto;padding:0;overflow:hidden}#gif-ov .gd button.w img{object-fit:cover;height:110px}' +
      '#gif-ov .vz{grid-column:1/-1;text-align:center;color:var(--fg3);font-size:13px;padding:24px 0}' +
      '@media(max-width:380px){#gif-ov .gd{grid-template-columns:repeat(3,1fr)}}';
    document.head.appendChild(s);
  }

  var cat = -1, cb = null, tm = null;
  function lista(q) {
    q = sem(q);
    var r = L.filter(function (x) { return (cat < 0 || x.c === cat) && (!q || sem(x.k).indexOf(q) >= 0); });
    if (!q && cat < 0) { var rc = rec(); r = rc.map(function (e) { return L.filter(function (x) { return x.e === e; })[0]; }).filter(Boolean).concat(r.filter(function (x) { return rec().indexOf(x.e) < 0; })); }
    var seen = {}; return r.filter(function (x) { if (seen[x.e]) return false; seen[x.e] = 1; return true; });
  }
  function btnEmoji(x) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', x.k.split(' ')[0]); b.dataset.e = x.e;
    var i = new Image(); i.alt = x.e; i.loading = 'lazy'; i.src = url(x.e); i.onerror = function () { b.textContent = x.e; }; b.appendChild(i); return b;
  }
  async function giphy(q, gd) {
    var k = KEY(); if (!k) return;
    try {
      var r = await fetch('https://api.giphy.com/v1/gifs/' + (q ? 'search' : 'trending') + '?api_key=' + encodeURIComponent(k) + '&limit=24&rating=g&lang=pt' + (q ? '&q=' + encodeURIComponent(q) : ''));
      var j = await r.json(); (j.data || []).forEach(function (g) {
        var im = g.images && (g.images.fixed_height || g.images.original); if (!im) return;
        var b = document.createElement('button'); b.type = 'button'; b.className = 'w'; b.dataset.u = im.url; b.innerHTML = '<img loading="lazy" alt="' + (g.title || 'GIF').replace(/"/g, '') + '" src="' + (g.images.fixed_height_small || im).url + '">'; gd.appendChild(b);
      });
    } catch (e) {}
  }
  function pintar(ov) {
    var q = ov.querySelector('input').value.trim(), gd = ov.querySelector('.gd'); gd.innerHTML = '';
    if (modo === 'gif') {
      var qq = q || (GCATS[cat < 0 ? 0 : cat] || ['', '', ''])[2]; if (cat >= 0 && !q) qq = GCATS[cat][2];
      gd.style.gridTemplateColumns = 'repeat(2,1fr)'; giphy(qq, gd); return;
    }
    gd.style.gridTemplateColumns = '';
    var r = lista(q); r.forEach(function (x) { gd.appendChild(btnEmoji(x)); });
    if (!r.length) gd.innerHTML = '<div class="vz">Nada com "' + q.replace(/[<>&]/g, '') + '". Tente: festa, amor, treino, cansado, rindo…</div>';
  }
  function chips(ov) {
    var L2 = modo === 'gif' ? GCATS.map(function (c) { return [c[0], c[1]]; }) : CATS;
    ov.querySelector('.ct:not(.tabs)').innerHTML = (modo === 'gif' ? '' : '<button type="button" class="on" data-c="-1">⭐ Todos</button>') + L2.map(function (c, i) { return '<button type="button" data-c="' + i + '"' + (modo === 'gif' && i === 0 ? ' class="on"' : '') + '>' + c[0] + ' ' + c[1] + '</button>'; }).join('');
  }
  function abrir(fn) {
    css(); cb = fn; modo = KEY() ? 'gif' : 'emoji'; cat = modo === 'gif' ? 0 : -1; var ov = document.createElement('div'); ov.id = 'gif-ov';
    ov.innerHTML = '<div class="sh" role="dialog" aria-modal="true"><div class="gr"></div>' + (KEY() ? '<div class="ct tabs" style="padding:0 0 8px"><button type="button" data-m="gif" class="on">🎞️ GIFs</button><button type="button" data-m="emoji">😀 Emojis animados</button></div>' : '') + '<input type="search" placeholder="Buscar: surpresa, parabéns, filme…" aria-label="Buscar GIF" autocomplete="off">' +
      '<div class="ct"></div><div class="gd"></div></div>';
    document.body.appendChild(ov); chips(ov); pintar(ov);
    ov.addEventListener('click', function (e) {
      if (e.target === ov) return ov.remove();
      var mm = e.target.closest('[data-m]'); if (mm) { modo = mm.dataset.m; cat = modo === 'gif' ? 0 : -1; [].forEach.call(ov.querySelectorAll('[data-m]'), function (b) { b.classList.toggle('on', b === mm); }); chips(ov); return pintar(ov); }
      var c = e.target.closest('[data-c]'); if (c) { cat = +c.dataset.c; [].forEach.call(ov.querySelectorAll('[data-c]'), function (b) { b.classList.toggle('on', b === c); }); return pintar(ov); }
      var b = e.target.closest('.gd button'); if (!b) return;
      var u = b.dataset.u || url(b.dataset.e);
      if (b.dataset.e) { var r = rec().filter(function (z) { return z !== b.dataset.e; }); r.unshift(b.dataset.e); LS.s('gif_rec', JSON.stringify(r.slice(0, 12))); }
      ov.remove(); if (cb) cb(u);
    });
    ov.querySelector('input').addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { pintar(ov); }, 280); });
  }
  window.EBG_GIF = { abrir: abrir, total: L.length };
})();
