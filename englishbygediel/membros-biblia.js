/* Ícone da Bíblia Linear (EOM): só a imagem, no canto direito do card de boas-vindas, com luz branca pulsando */
(function(){
  var st=document.createElement('style');
  st.textContent='#pane-eom{position:relative}'
  +'#eom-bib{position:absolute;right:34px;top:0;z-index:30;width:104px;height:104px;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .25s}'
  +'#eom-bib:hover{transform:scale(1.08)}'
  +'#eom-bib::before{content:"";position:absolute;inset:-28px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.9) 0%,rgba(255,255,255,.4) 40%,rgba(255,255,255,0) 70%);animation:bibluz 3.6s ease-in-out infinite;pointer-events:none}'
  +'#eom-bib img{position:relative;width:100%;height:100%;display:block;filter:drop-shadow(0 0 14px rgba(255,255,255,.7))}'
  +'@keyframes bibluz{0%,100%{opacity:.5;transform:scale(.9)}50%{opacity:1;transform:scale(1.06)}}'
  +'@media(max-width:600px){#eom-bib{width:72px;height:72px;right:12px}}'
  +'@media(prefers-reduced-motion:reduce){#eom-bib::before{animation:none;opacity:.7}}';
  document.head.appendChild(st);
  setInterval(function(){
    var pn=document.getElementById('pane-eom'),h=pn&&pn.querySelector('.th-hero'),b=document.getElementById('eom-bib');
    if(!h){if(b)b.remove();return;}
    if(!b||b.parentNode!==pn){
      if(b)b.remove();
      b=document.createElement('button');b.id='eom-bib';b.type='button';b.setAttribute('data-notr','1');b.setAttribute('aria-label','Linear Bible');
      b.innerHTML='<img src="img/biblia-linear.png" alt="">';
      b.onclick=function(){if(window.EBG_PORTA&&EBG_PORTA.biblia)EBG_PORTA.biblia();else location.href='https://claude.ai/artifact/GfuWjsev8fY2PWcj8MXMAk';};
      pn.appendChild(b);}
    /* centraliza na altura do card de boas-vindas, por cima dele */
    b.style.top=(h.offsetTop+h.offsetHeight/2-b.offsetHeight/2)+'px';
  },500);
})();
