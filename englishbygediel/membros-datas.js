/* Datas e dias da semana no idioma da plataforma (🇧🇷 português · 🇺🇸 inglês).
   Em inglês: "December 9th", "Wed, Dec 1st". Em português: "9 de dezembro", "qua., 1 de dez.".
   Todo código que pede data em 'en-US' recebe o idioma escolhido; o idioma é lido uma vez, ao carregar (a troca recarrega a página). */
(function () {
  var en = false; try { en = localStorage.getItem('mi_lang') === 'en'; } catch (e) {}
  var LOC = en ? 'en-US' : 'pt-BR';
  window.EBG_L = {
    en: en, loc: LOC,
    D3: en ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] : ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'],
    M3: en ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] : ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
    DL: en ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] : ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado']
  };
  var oD = Date.prototype.toLocaleDateString, oT = Date.prototype.toLocaleTimeString, oS = Date.prototype.toLocaleString;
  function ord(n) { var r = n % 100; if (r >= 11 && r <= 13) return n + 'th'; return n + (['th', 'st', 'nd', 'rd'][n % 10] || 'th'); }
  var mapa = function (l) { return (l == null || /^(en|pt)/i.test(String(l))) ? LOC : l; };
  Date.prototype.toLocaleDateString = function (loc, o) {
    var a = [].slice.call(arguments); a[0] = mapa(loc); var s = oD.apply(this, a);
    try {
      if (en && o && o.day && (o.month === 'long' || o.month === 'short') && !o.year) { var d = +oD.call(this, 'en-US', { day: 'numeric' }); return s.replace(new RegExp('\\b0?' + d + '\\b'), ord(d)); }
    } catch (e) {}
    return s;
  };
  Date.prototype.toLocaleTimeString = function (loc) { var a = [].slice.call(arguments); a[0] = mapa(loc); return oT.apply(this, a); };
  Date.prototype.toLocaleString = function (loc) { var a = [].slice.call(arguments); a[0] = mapa(loc); return oS.apply(this, a); };
})();
