/* ÁREA NOVA · em inglês, baixa o dicionário antes do resto. Em português (o normal) não baixa nada. Quem só foi parar no inglês sozinho, no fim do passeio antigo, volta pro português. */
(function () {
  var L; try { L = localStorage; if (L.getItem('mi_lang') === 'en' && !L.getItem('mi_lang_manual')) L.setItem('mi_lang', 'pt'); if (L.getItem('mi_lang') !== 'en') return; } catch (e) { return; }
  var v = (document.currentScript || {}).src || ''; (window.EBG_DICS || []).forEach(function (s) { document.write('<script src="' + s + '"><\/script>'); });
})();
