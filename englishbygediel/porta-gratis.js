/* Porta do cadastro grátis: tudo que é gratuito e mora na área de membros (jogos, prompts, Bússola, Prisma, lives,
   materiais) só abre pra quem já tem conta. Sem conta, a pessoa cria o acesso grátis (cadastro.html?u=gratis) e cai
   direto no que pediu (membros.html?ir=...). Assim cada pessoa vira um contato com nome, e-mail e WhatsApp.
   · No Hub: EBG_PORTA.link('jogos') devolve o endereço certo (com ou sem conta).
   · Nas páginas avulsas: <script src="porta-gratis.js" data-ir="jogos"></script> no <head> manda pro cadastro quem não tem conta. */
(function () {
  function temConta() {
    try {
      var tem = function (st) { return Object.keys(st).some(function (k) { return /^sb-.*-auth-token/.test(k) && st.getItem(k); }); };
      return tem(localStorage) || tem(sessionStorage);
    } catch (e) { return false; }
  }
  var limpo = function (v) { return String(v || '').replace(/[^\w-]/g, '').slice(0, 30); };
  // u: universo do cadastro (gratis, eom, culture) · ir: área da plataforma · depois: material que abre depois do cadastro
  function link(ir, opc) {
    opc = opc || {};
    var u = /^(gratis|eom|culture)$/.test(opc.u || '') ? opc.u : 'gratis';
    var depois = /^https:\/\//i.test(opc.depois || '') || /^[\w-]+\.html([?#].*)?$/.test(opc.depois || '') ? opc.depois : '';
    if (temConta()) return depois || ('membros.html' + (ir ? '?ir=' + limpo(ir) : ''));
    var q = 'u=' + u + (ir ? '&ir=' + limpo(ir) : '') + (depois ? '&depois=' + encodeURIComponent(depois) : '');
    try { var de = new URLSearchParams(location.search).get('de'); if (de) q += '&de=' + limpo(de); } catch (e) {}
    return 'cadastro.html?' + q;
  }
  window.EBG_PORTA = { temConta: temConta, link: link };

  // página avulsa com data-ir: sem conta, vai pro cadastro grátis antes de mostrar qualquer coisa
  var eu = document.currentScript, ir = eu && eu.getAttribute('data-ir');
  if (ir && !temConta()) {
    try { document.documentElement.style.visibility = 'hidden'; } catch (e) {}
    var q = ''; try { q = new URLSearchParams(location.search).get('de') || ''; } catch (e) {}
    location.replace('cadastro.html?u=gratis&ir=' + limpo(ir) + (q ? '&de=' + limpo(q) : ''));
  }
})();
