/* Datas em inglês americano com número ordinal: "December 9th", "Wed, Dec 1st", "Jan 22nd".
   Só mexe quando o formato tem mês por extenso/abreviado + dia; datas numéricas (12/09/2026) ficam iguais. */
(function () {
  var orig = Date.prototype.toLocaleDateString;
  function ord(n) { var r = n % 100; if (r >= 11 && r <= 13) return n + 'th'; return n + (['th', 'st', 'nd', 'rd'][n % 10] || 'th'); }
  Date.prototype.toLocaleDateString = function (loc, o) {
    var s = orig.apply(this, arguments);
    try {
      if (/^en/i.test(String(loc || '')) && o && o.day && (o.month === 'long' || o.month === 'short') && !o.year) {
        var d = +orig.call(this, 'en-US', { day: 'numeric' });
        return s.replace(new RegExp('\\b0?' + d + '\\b'), ord(d));
      }
    } catch (e) {}
    return s;
  };
})();
