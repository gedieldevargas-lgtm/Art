/* Botão da Bíblia Linear (EOM): só a imagem, com luz dourada pulsando atrás */
(function(){
  var LINK='https://claude.ai/artifact/GfuWjsev8fY2PWcj8MXMAk';
  var st=document.createElement('style');
  st.textContent='#eom-bib{display:flex;justify-content:center;padding:14px 0 6px}'
  +'#eom-bib a{position:relative;display:block;width:132px;height:132px;border-radius:30px;-webkit-tap-highlight-color:transparent;transition:transform .25s}'
  +'#eom-bib a:hover{transform:scale(1.06)}'
  +'#eom-bib a::before{content:"";position:absolute;inset:-34px;border-radius:50%;background:radial-gradient(circle,rgba(255,200,70,.75) 0%,rgba(255,170,40,.38) 38%,rgba(255,170,40,0) 70%);animation:bibluz 3.6s ease-in-out infinite;z-index:0;pointer-events:none}'
  +'#eom-bib img{position:relative;z-index:1;width:100%;height:100%;display:block;filter:drop-shadow(0 6px 18px rgba(255,190,60,.55))}'
  +'@keyframes bibluz{0%,100%{opacity:.55;transform:scale(.92)}50%{opacity:1;transform:scale(1.05)}}'
  +'@media(prefers-reduced-motion:reduce){#eom-bib a::before{animation:none;opacity:.8}}';
  document.head.appendChild(st);
  setInterval(function(){
    var m=document.querySelector('#pane-eom .eom-main');
    if(!m||document.getElementById('eom-bib'))return;
    var d=document.createElement('div');d.id='eom-bib';d.setAttribute('data-notr','1');
    d.innerHTML='<a href="'+LINK+'" target="_blank" rel="noopener" aria-label="Bíblia Linear"><img src="img/biblia-linear.png" alt=""></a>';
    m.insertBefore(d,m.firstChild);
  },800);
})();
