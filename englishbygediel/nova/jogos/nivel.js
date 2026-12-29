/* ÁREA NOVA · jogos: o nível exato da pessoa (A1 a C2) pra todos os jogos. Vem da plataforma; se ela escolher outro nos jogos, vale o escolhido. */
(function () {
  'use strict';
  var NV = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'], F = { A1: 1, A2: 1, B1: 2, B2: 2, C1: 3, C2: 3 };
  function le(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function plat() { var c = String(le('jogos:ctx').nivel || '').toUpperCase().slice(0, 2); return F[c] ? c : ''; }
  var esc = le('jogos:v1').nv; if (!F[esc]) esc = '';
  window.EBG_NV = function () { return esc || plat() || 'A1'; };
  window.EBG_NVS = { lista: NV, faixa: F, plat: plat, escolhe: function (n) { esc = n === plat() ? '' : n; return esc; } };
  /* palavra do nível exato; no C2, junto com as do C1. As antigas, sem nível exato, valem pela faixa */
  window.nvOK = function (w) { var n = window.EBG_NV(); return w.nv ? w.nv === n || (n === 'C2' && w.nv === 'C1') : w.lv === F[n]; };
})();
