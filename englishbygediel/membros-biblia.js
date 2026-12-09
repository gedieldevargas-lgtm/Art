/* Ícone da Bíblia Linear (EOM): só a imagem, flutuando no canto direito com luz branca pulsando */
(function(){
  var st=document.createElement('style');
  st.textContent='#eom-bib{position:fixed;right:max(14px,env(safe-area-inset-right,0px));bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:60;display:none;width:64px;height:64px;border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .25s}'
  +'#eom-bib.on{display:block}#eom-bib:hover{transform:scale(1.1)}'
  +'#eom-bib::before{content:"";position:absolute;inset:-22px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.8) 0%,rgba(255,255,255,.35) 40%,rgba(255,255,255,0) 70%);animation:bibluz 3.6s ease-in-out infinite;pointer-events:none}'
  +'#eom-bib img{position:relative;width:100%;height:100%;display:block;filter:drop-shadow(0 4px 12px rgba(255,255,255,.55))}'
  +'@keyframes bibluz{0%,100%{opacity:.5;transform:scale(.9)}50%{opacity:1;transform:scale(1.06)}}'
  +'@media(prefers-reduced-motion:reduce){#eom-bib::before{animation:none;opacity:.7}}';
  document.head.appendChild(st);
  setInterval(function(){
    var pn=document.getElementById('pane-eom'),ativo=!!(pn&&pn.classList.contains('active')),b=document.getElementById('eom-bib');
    var old=document.getElementById('eom-bib');if(old&&old.tagName==='DIV')old.remove(),b=null;
    if(!b){b=document.createElement('button');b.id='eom-bib';b.type='button';b.setAttribute('data-notr','1');b.setAttribute('aria-label','Linear Bible');
      b.innerHTML='<img src="img/biblia-linear.png" alt="">';
      b.onclick=function(){if(window.EBG_PORTA&&EBG_PORTA.biblia)EBG_PORTA.biblia();else location.href='https://claude.ai/artifact/GfuWjsev8fY2PWcj8MXMAk';};
      document.body.appendChild(b);}
    b.classList.toggle('on',ativo);
  },700);
})();
