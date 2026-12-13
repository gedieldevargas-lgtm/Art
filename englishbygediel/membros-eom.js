/* English on Mission · layout compacto "rede social": ícones pequenos, lista de lives e mural em coluna lateral.
   Chamado por membros-app.js depois de desenhar o universo EOM. */
(function(){
  var E=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
  var IC=function(n){return '<img src="img/icons/'+n+'.'+('home maratona lives modulos jogos materiais prompts agendar eom culture youtube instagram'.split(' ').indexOf(n)>=0?'webp':'svg')+'" alt="" draggable="false">';};
  var css=document.createElement('style');
  css.textContent=''
  +'#pane-eom .th-hero{padding:16px 18px 14px!important;margin-bottom:12px!important;border-radius:18px}#pane-eom .th-hero .th-marca{font-size:120px!important;top:-14px!important}'
  +'#pane-eom .th-hero .th-k{margin-bottom:4px}#pane-eom .th-hero h1{font-size:clamp(20px,3vw,26px)!important;margin:0 0 8px!important}#pane-eom .th-hero p,#pane-eom .th-hero .th-ver,#pane-eom .th-hero .th-nav{display:none!important}'
  +'#pane-eom .th-hero .th-b1,#pane-eom .th-hero .th-b2{padding:8px 14px;font-size:12.5px;border-radius:12px}'
  +'.eom-q{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 0 14px;padding:2px}.eom-q::-webkit-scrollbar{display:none}'
  +'.eom-q button{flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;width:72px;background:none;border:0;color:#f3e2a8;font:inherit;font-size:11px;font-weight:700;cursor:pointer;padding:0}'
  +'.eom-q button img{width:44px;height:44px;border-radius:12px;object-fit:contain;transition:transform .15s,box-shadow .15s}.eom-q button:hover img{transform:scale(1.08);box-shadow:0 8px 18px rgba(0,0,0,.4)}'
  +'.eom-grid{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:16px;align-items:start}.eom-side{position:sticky;top:8px;min-width:0}'
  +'@media(max-width:980px){.eom-grid{grid-template-columns:1fr}.eom-side{position:static}}'
  +'.eom-lv{background:linear-gradient(180deg,#143a2b,#0f2c21);border:1px solid rgba(212,178,92,.22);border-radius:18px;padding:12px 14px;margin-bottom:14px}'
  +'.eom-lv h3{font-family:"Cormorant Garamond",Georgia,serif;font-size:20px;color:#f3e2a8;margin:0 0 8px}'
  +'.eom-lr{display:grid;grid-template-columns:34px minmax(0,1fr) auto;align-items:center;gap:10px;padding:9px 0;border-top:1px solid rgba(212,178,92,.14)}.eom-lr:first-of-type{border-top:0}'
  +'.eom-lr .ic{width:34px;height:34px;border-radius:10px;background:rgba(212,178,92,.14);display:flex;align-items:center;justify-content:center;font-size:18px}'
  +'.eom-lr b{display:block;font-size:13.5px;color:#fbf5e4;line-height:1.25}.eom-lr small{display:block;font-size:11.5px;color:rgba(245,239,224,.65);margin-top:1px}'
  +'#pane-eom .eom-lr .lv-cd{display:flex!important;flex-wrap:wrap;gap:3px 8px!important;margin-top:3px;padding:0!important;background:none!important;border:0!important}#pane-eom .eom-lr .lv-cd span{display:inline!important;background:none!important;border:0!important;padding:0!important;min-width:0!important;width:auto!important;height:auto!important;font-size:11px!important;color:rgba(245,239,224,.65)!important;text-transform:none!important;letter-spacing:0!important}#pane-eom .eom-lr .lv-cd span:nth-child(4){display:none!important}#pane-eom .eom-lr .lv-cd b{display:inline!important;font-size:12.5px!important;color:#f3e2a8!important;margin-right:2px}'
  +'.eom-lr.first{background:rgba(212,178,92,.08);margin:0 -8px;padding:10px 8px;border-radius:12px;border-top:0}'
  +'.eom-bt{border:0;border-radius:10px;padding:8px 12px;font:inherit;font-size:12px;font-weight:800;cursor:pointer;text-decoration:none;white-space:nowrap;display:inline-flex;align-items:center;gap:6px}'
  +'.eom-bt.on{background:#e11d2e;color:#fff}.eom-bt.on i{width:8px;height:8px;border-radius:50%;background:#fff}.eom-bt.ag{background:rgba(212,178,92,.16);color:#f3e2a8}.eom-bt.lk{background:rgba(255,255,255,.08);color:rgba(245,239,224,.8)}'
  +'#pane-eom .uni-sec{font-size:19px!important;margin:16px 0 8px!important}#pane-eom .uni-grid.uni-std{grid-template-columns:repeat(auto-fill,minmax(250px,1fr))!important;gap:8px!important}'
  +'#pane-eom .uni-std .uni-card{display:grid;grid-template-columns:62px minmax(0,1fr);align-items:center;gap:10px;padding:8px;border-radius:14px}'
  +'#pane-eom .uni-std .uni-card .th{aspect-ratio:1/1!important;width:62px;border-radius:10px;font-size:26px}#pane-eom .uni-std .uni-card .th .tg,#pane-eom .uni-std .uni-card .th .selo{display:none}'
  +'#pane-eom .uni-std .uni-card .bd{padding:0!important;min-width:0}#pane-eom .uni-std .uni-card .tt{font-size:13.5px;line-height:1.25}#pane-eom .uni-std .uni-card .ss{display:none}#pane-eom .uni-std .uni-card .ac{padding-top:2px;font-size:11.5px}'
  +'#pane-eom .uni-hero{padding:14px 16px!important;border-radius:16px}#pane-eom .uni-hero .ht{font-size:16px}#pane-eom .uni-hero .hs{font-size:12.5px}';
  css.textContent+=''
  +'body.theme-eom{--bg:#08160f;--sidebar:#0d261b;--surface:#143a2b;--surface2:#1a4634;--border:rgba(212,178,92,.22);--fg:#fbf5e4;--fg2:rgba(245,239,224,.78);--fg3:rgba(245,239,224,.5);--accent:#d4b25c;--accent2:#f3e2a8;--shadow:0 6px 18px rgba(0,0,0,.35);--shadow-md:0 8px 28px rgba(0,0,0,.45);color-scheme:dark}'
  +'body.theme-eom,body.theme-eom .main,body.theme-eom .content{background:#08160f!important}body.theme-eom .topbar,body.theme-eom .sidebar{background:#0d261b!important;border-color:rgba(212,178,92,.2)!important}'
  +'body.theme-eom #pane-eom{background:transparent!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:4px 0 30px!important}'
  +'body.theme-eom .back-btn,body.theme-eom .topbar .back-btn{background:#d4b25c!important;color:#14261c!important;border-color:#d4b25c!important}'
  +'.eom-sem{display:grid;grid-template-columns:minmax(150px,230px) minmax(0,1fr);gap:14px;align-items:center;background:linear-gradient(180deg,#143a2b,#0f2c21);border:1px solid rgba(212,178,92,.28);border-radius:18px;padding:12px;margin-bottom:14px;cursor:pointer;text-align:left;color:inherit;font:inherit;width:100%}'
  +'.eom-sem:hover{border-color:#d4b25c;box-shadow:0 12px 28px -12px rgba(0,0,0,.6)}'
  +'.eom-sem .vt{position:relative;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#0b2018}.eom-sem .vt img{width:100%;height:100%;object-fit:cover;display:block}'
  +'.eom-sem .pl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}.eom-sem .pl i{width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,.6);border:2px solid #f3e2a8;display:flex;align-items:center;justify-content:center}.eom-sem .pl svg{width:18px;height:18px;margin-left:3px}'
  +'.eom-sem small{font-size:10.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#d4b25c}.eom-sem b{display:block;font-family:"Cormorant Garamond",Georgia,serif;font-size:21px;color:#fbf5e4;line-height:1.2;margin:4px 0 6px}.eom-sem span{font-size:12.5px;color:rgba(245,239,224,.7)}'
  +'.th-vid .th{position:relative}.th-vid .th .pl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.22)}.th-vid .th .pl i{width:30px;height:30px;border-radius:50%;background:rgba(0,0,0,.6);border:2px solid #f3e2a8;display:flex;align-items:center;justify-content:center}.th-vid .th .pl svg{width:12px;height:12px;margin-left:2px}'
  +'@media(max-width:620px){.eom-sem{grid-template-columns:1fr}}.eom-side .eom-sem{grid-template-columns:1fr;gap:10px;margin-bottom:12px}.eom-side .eom-sem b{font-size:18px}body:not(.mi-edit) .eom-oculto{display:none!important}';
  css.textContent+='.eom-cv{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,300px));gap:10px;margin:2px 0 12px}.eom-cv button{all:unset;box-sizing:border-box;cursor:pointer;display:block;border-radius:14px;overflow:hidden;background:rgba(0,0,0,.25);border:1px solid rgba(243,226,168,.18);transition:transform .15s,box-shadow .15s}.eom-cv button:hover{transform:translateY(-2px);box-shadow:0 10px 24px rgba(0,0,0,.35)}'
  +'.eom-cv .cp{position:relative;aspect-ratio:16/9;background:linear-gradient(135deg,#1d4a36,#0e271d);display:flex;align-items:center;justify-content:center;font-size:38px}.eom-cv .cp img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}'
  +'.eom-cv .cp i{position:absolute;left:8px;top:8px;font-style:normal;font-size:10.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;background:rgba(0,0,0,.6);color:#f3e2a8;padding:4px 8px;border-radius:99px}'
  +'.eom-cv .tx{padding:9px 11px}.eom-cv .tx b{display:block;font-size:13px;color:#fff;line-height:1.25}.eom-cv .tx small{font-size:11.5px;color:#f3e2a8;opacity:.8}.eom-cv .cp{max-height:170px}@media(max-width:520px){.eom-cv{grid-template-columns:1fr}}';
  css.textContent+='#pane-eom .eom-lr.first{grid-template-columns:84px minmax(0,1fr);gap:8px 14px;padding:14px 12px}#pane-eom .eom-lr.first .ic{width:84px;height:84px;border-radius:22px}#pane-eom .eom-lr.first .ic img{width:70px!important;height:70px!important}#pane-eom .eom-lr.first .eom-bt{grid-column:1/-1;justify-content:center}#pane-eom .eom-lr.first b{font-size:18px}#pane-eom .eom-lr.first small{font-size:13px}'
  +'#pane-eom .eom-lr.first .lv-cd{gap:4px 12px!important}#pane-eom .eom-lr.first .lv-cd span{font-size:15px!important;color:#fbf5e4!important}#pane-eom .eom-lr.first .lv-cd b,#pane-eom .eom-lr.first .lv-cd strong{font-size:30px!important;line-height:1;color:#f3e2a8}#pane-eom .eom-lr.first .lv-cd b,#pane-eom .eom-lr.first .lv-cd strong{font-size:26px!important}'
  +'#pane-eom .eom-lr.first .eom-bt{padding:12px 16px;font-size:14px}'
  +'.eom-lr.glow .ic,.eom-tv.glow img{box-shadow:0 0 0 2px rgba(243,226,168,.55),0 0 34px 6px rgba(243,226,168,.45);animation:eomBrilho 4s ease-in-out infinite}@keyframes eomBrilho{50%{box-shadow:0 0 0 2px rgba(243,226,168,.8),0 0 50px 12px rgba(243,226,168,.6)}}'
  +'#pane-eom .th-hero{position:relative;overflow:visible!important;min-height:118px!important}.eom-tv{position:absolute;right:112px;top:-14px;width:120px;height:120px;z-index:3;border:0;background:none;padding:0;cursor:pointer;transition:transform .15s}.eom-tv:hover{transform:scale(1.06)}.eom-tv img{width:120px;height:120px;object-fit:contain;border-radius:30px;display:block}'
  +'@media(max-width:620px){.eom-tv{width:84px;height:84px;right:84px}.eom-tv img{width:84px;height:84px}#pane-eom .eom-lr.first{grid-template-columns:72px minmax(0,1fr)}#pane-eom .eom-lr.first .ic{width:72px;height:72px}#pane-eom .eom-lr.first .ic img{width:60px!important;height:60px!important}#pane-eom .eom-lr.first .eom-bt{grid-column:1/-1;justify-content:center}}';
  css.textContent+='#pane-eom .th-hero{display:block!important;min-height:0!important;padding:14px 150px 14px 16px!important}#pane-eom .th-hero .th-marca{font-size:128px!important;top:50%!important;transform:translateY(-50%) rotate(0)!important;right:14px!important}'
  +'.eom-hl .eom-lv{background:none;border:0;padding:0;margin:0}.eom-hl .eom-lv>h3{display:none}.eom-hl .eom-cv{display:none}'
  +'#pane-eom .eom-hl .eom-lr.first{grid-template-columns:128px minmax(0,1fr);gap:4px 18px;background:none;margin:0;padding:0;align-items:center}#pane-eom .eom-hl .eom-lr.first .ic{width:128px;height:128px;grid-row:1/3;background:none;border-radius:30px}#pane-eom .eom-hl .eom-lr.first .ic img{width:128px!important;height:128px!important;object-fit:contain;border-radius:30px}'
  +'#pane-eom .eom-hl .eom-lr.first .eom-bt{grid-column:2;justify-self:start}#pane-eom .eom-hl .eom-lr:not(.first){margin-top:6px}'
  +'@media(max-width:620px){#pane-eom .th-hero{padding:12px 96px 12px 12px!important}#pane-eom .th-hero .th-marca{font-size:84px!important;right:8px!important}#pane-eom .eom-hl .eom-lr.first{grid-template-columns:84px minmax(0,1fr)}#pane-eom .eom-hl .eom-lr.first .ic,#pane-eom .eom-hl .eom-lr.first .ic img{width:84px!important;height:84px!important}}';
  css.textContent+='#pane-eom .eom-side{position:static}#pane-eom .eom-side .uni-grid.uni-std{grid-template-columns:1fr!important}#pane-eom .eom-grid{grid-template-columns:minmax(0,1fr) 320px}@media(max-width:980px){#pane-eom .eom-grid{grid-template-columns:1fr}}'
  +'#eom-mural{background:linear-gradient(180deg,#17402f,#0f2c21);border:1px solid rgba(212,178,92,.5);border-radius:22px;padding:18px;box-shadow:0 0 0 1px rgba(212,178,92,.1),0 22px 48px -20px rgba(0,0,0,.75)}#eom-mural .mu-h{font-size:34px!important;line-height:1.1}'
  +'.eom-fis-bt{display:flex;align-items:center;gap:10px;width:100%;margin-top:8px;border:1px dashed rgba(212,178,92,.5);background:rgba(212,178,92,.08);color:#f3e2a8;font:inherit;font-size:14px;border-radius:14px;padding:12px 14px;cursor:pointer;text-align:left}.eom-fis-bt b{flex:1}.eom-fis-bt:hover{background:rgba(212,178,92,.16);box-shadow:0 8px 20px rgba(0,0,0,.35)}'
  +'#eom-fis-md{position:fixed;inset:0;z-index:9700;display:none;align-items:center;justify-content:center;padding:18px;background:rgba(4,10,7,.7);backdrop-filter:blur(6px)}#eom-fis-md.on{display:flex}#eom-fis-md .c{background:#0f2c21;color:#fbf5e4;border:1px solid rgba(212,178,92,.3);border-radius:22px;max-width:420px;width:100%;max-height:86vh;overflow:auto;padding:16px}'
  +'#eom-fis-md h3{font-size:20px;margin:10px 0}#eom-fis-md .ls{display:grid;gap:8px}#eom-fis-md p{font-size:12px;color:rgba(245,239,224,.6);margin:12px 0 0}#eom-fis-md .vl{border:0;border-radius:99px;background:#d4b25c;color:#14261c;font:inherit;font-weight:800;font-size:13px;padding:8px 14px;cursor:pointer}'
  +'#eom-fis-md .uni-card{display:grid;grid-template-columns:62px minmax(0,1fr);align-items:center;gap:10px;padding:8px;border-radius:14px;background:#143a2b;border:1px solid rgba(212,178,92,.2);cursor:pointer}#eom-fis-md .uni-card .th{width:62px;aspect-ratio:1/1;border-radius:10px;overflow:hidden}#eom-fis-md .uni-card .th img{width:100%;height:100%;object-fit:cover}#eom-fis-md .uni-card .ss{display:none}#eom-fis-md .uni-card .tt{font-weight:800;font-size:14px}#eom-fis-md .uni-card .ac{color:#f3e2a8;font-size:12px}';
  document.head.appendChild(css);

  function lista(){
    var L=(window.LIVES||[]).filter(function(lv){return lv.type==='youtube'||lv.id==='devocional';}).map(function(lv){return {lv:lv,nx:window.nextOccurrence(lv)};});   // aqui só as lives do YouTube (as de interação ficam no menu Lives)
    // devocional primeiro; as outras por data
    L.sort(function(a,b){var ad=a.lv.id==='devocional'?0:1,bd=b.lv.id==='devocional'?0:1;return ad-bd||a.nx-b.nx;});
    return L;
  }

  /* capas: live anterior (último devocional gravado) e próxima live */
  var PREV=null;
  function capas(){
    var L=lista().slice().sort(function(a,b){return a.nx-b.nx;})[0],h='';
    if(PREV)h+='<button type="button" data-cv="prev"><div class="cp"><img alt="" src="https://i.ytimg.com/vi/'+PREV.id+'/hqdefault.jpg"><i>Último devocional</i></div><div class="tx"><b>'+E(PREV.titulo||'Devocional')+'</b><small>Assistir a gravação</small></div></button>';
    if(L&&(L.nx-Date.now()<=20*60000||window.isLiveNow(L.lv))){var lv=L.lv,y=ytid(lv.link),img=lv.capa||'';
      var hh=String(lv.startH).padStart(2,'0')+'h'+(lv.startM?String(lv.startM).padStart(2,'0'):'');
      h+='<button type="button" data-cv="next"><div class="cp">'+(img?'<img alt="" src="'+E(img)+'" onerror="this.remove()">':E(lv.icon||'📺'))+'<i>Próxima live</i></div><div class="tx"><b>'+E(lv.title)+'</b><small>'+E(window.dayLabel(L.nx))+' às '+hh+'</small></div></button>';}
    return h?'<div class="eom-cv">'+h+'</div>':'';
  }
  async function carregarPrev(){
    var c=cards().filter(function(x){return x.universo==='eom'&&/devocion/i.test(x.titulo||'')&&lid(x.valor);})[0];if(!c)return;
    try{var v=await videos(lid(c.valor));if(v&&v[0]){PREV={id:v[0].id,titulo:v[0].titulo,card:c};if(window.EBG_EOM)EBG_EOM.refresh();}}catch(e){}
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('.eom-cv [data-cv]');if(!b)return;
    if(b.dataset.cv==='next'){if(window.go2)go2('lives');return;}
    if(PREV&&window.EBG_PLAYLIST){window._plVid=PREV.id;var el=document.querySelector('#pane-eom [data-unicard="'+PREV.card.id+'"]');if(el)el.click();else{window._plVid=null;EBG_PLAYLIST.abrir(PREV.card,PREV.id);}}
  });
  function lives(){
    var livre=window.EBG_LIVRE||function(){return true;};
    var lk=function(lv){return lv.id==='devocional'&&window.EBG_DV?EBG_DV.link():lv.link;},linkOk=!!(window.EBG_DV&&EBG_DV.link());
    return '<div class="eom-lv" id="eom-lv"><h3 data-tx="eom-lives">Lives</h3>'+capas()+lista().map(function(o,i){
      var lv=o.lv,agora=window.isLiveNow(lv),hh=String(lv.startH).padStart(2,'0')+'h'+(lv.startM?String(lv.startM).padStart(2,'0'):'');
      var bt=!livre(lv)?'<button class="eom-bt lk" data-eq="planos">Nos planos</button>'
        :((agora||(o.nx-Date.now()<=20*60000&&o.nx-Date.now()>-1))&&lk(lv))?'<a class="eom-bt on" target="_blank" rel="noopener" href="'+E(lk(lv))+'"><i></i>'+(agora?'Acontecendo agora':'Entrar na live')+'</a>'
        :'<button class="eom-bt ag" data-eq="lives">Ver Lives</button>';
      return '<div class="eom-lr'+(i===0?' first'+(linkOk?' glow':''):'')+'" data-lid="'+E(lv.id)+'"><span class="ic"><img src="img/icons/lives.webp?v=2" alt="" style="width:26px;height:26px"></span><div style="min-width:0"><b>'+E(lv.title)+'</b>'
        +'<small>'+(agora?'Rolando agora':E(window.dayLabel(o.nx))+' às '+hh)+'</small>'+(agora?'':'<div class="lv-cd" data-at="'+o.nx.getTime()+'"></div>')+'</div>'+bt+'</div>';
    }).join('')+'</div>';
  }
  /* produtos físicos (links de afiliado) saem da lista e ficam num botão extra */
  var FIS=/b[ií]blia bil[ií]ngue|five minute journal/i;
  function fisicos(p){
    var side=p.querySelector('.eom-side');if(!side)return;
    var cs=[].filter.call(side.querySelectorAll('.uni-card'),function(c){var t=c.querySelector('.tt');return t&&FIS.test(t.textContent);});
    var box=document.getElementById('eom-fis-box');
    if(!box){box=document.createElement('div');box.id='eom-fis-box';box.hidden=true;side.appendChild(box);}
    cs.forEach(function(c){box.appendChild(c);});
    if(!box.children.length)return;
    if(!document.getElementById('eom-fis-bt')){
      var b=document.createElement('button');b.type='button';b.id='eom-fis-bt';b.className='eom-fis-bt';
      b.innerHTML='<span>🛍️</span><b>Produtos físicos</b><i>›</i>';
      var g=side.querySelector('.uni-grid');if(g)g.insertAdjacentElement('afterend',b);else side.insertBefore(b,box);
    }
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('#eom-fis-bt');
    if(b){var box=document.getElementById('eom-fis-box');if(!box)return;
      var md=document.getElementById('eom-fis-md');if(!md){md=document.createElement('div');md.id='eom-fis-md';document.body.appendChild(md);}
      md.innerHTML='<div class="c"><button type="button" class="vl" data-fis="x">← Voltar</button><h3>Produtos físicos</h3><div class="ls">'+box.innerHTML+'</div><p>Indicação = link de afiliado. Você paga o mesmo preço e eu posso receber uma comissão.</p></div>';
      md.classList.add('on');return;}
    var md2=document.getElementById('eom-fis-md');if(!md2)return;
    if(e.target===md2||e.target.closest('[data-fis="x"]'))md2.classList.remove('on');
  });
  function compor(p){
    if(!p||!window.LIVES)return;
    var hero=p.querySelector('.th-hero');
    var q=document.createElement('div');q.className='eom-q';q.style.display='none';
    [].forEach.call(p.querySelectorAll('.uni-hero'),function(h){if(/devocional|ao vivo/i.test(h.textContent))h.remove();});
    var grid=document.createElement('div');grid.className='eom-grid';
    var main=document.createElement('div');main.className='eom-main';var side=document.createElement('div');side.className='eom-side';
    var resto=[].filter.call(p.children,function(c){return c!==hero&&c.id!=='eom-mural';});
    if(hero){var hl=document.createElement('div');hl.className='eom-hl';hl.innerHTML=lives();hero.appendChild(hl);}else main.innerHTML=lives();resto.forEach(function(c){side.appendChild(c);});
    grid.appendChild(main);grid.appendChild(side);
    if(hero){hero.insertAdjacentElement('afterend',q);q.insertAdjacentElement('afterend',grid);}else{p.insertBefore(q,p.firstChild);p.appendChild(grid);}
    if(window.EBG_MURAL)window.EBG_MURAL.montar(main);
    pregacao(p,side);capaVideo(p);carregarPrev();ocultarSpotify(p);fisicos(p);
    if(window.tickCd)window.tickCd();
    clearInterval(compor._t);compor._t=setInterval(function(){var el=document.getElementById('eom-lv');if(!el){clearInterval(compor._t);return;}
      var n=document.createElement('div');n.innerHTML=lives();el.replaceWith(n.firstChild);if(window.tickCd)window.tickCd();},30000);
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('.eom-q [data-eq],.eom-lv [data-eq]');if(!b)return;var a=b.dataset.eq;
    if(a==='mural'){var m=document.getElementById('eom-mural');if(m)m.scrollIntoView({behavior:'smooth',block:'start'});}
    else if(a==='grupo'&&window.miGrupoEom)miGrupoEom();
    else if(a==='cristaos'){if(window.EBG_FILMES_UI)EBG_FILMES_UI.setTab('CR');if(window.go2)go2('filmes');}
    else if(a==='spotify')spotify();
    else if(window.go2)go2(a);
  });
  var PLAY='<svg viewBox="0 0 24 24" fill="#f3e2a8"><path d="M7 4.5v15l13-7.5z"/></svg>';
  var cards=function(){return window._CARDS||[];};
  var lid=function(v){return window.EBG_PLAYLIST_ID?EBG_PLAYLIST_ID(v):'';};
  var ytid=function(u){var m=String(u||'').match(/(?:youtu\.be\/|v=|embed\/|live\/)([\w-]{11})/);return m?m[1]:'';};
  function spotify(){
    var c=cards().filter(function(x){return x.universo==='eom'&&/spotify/i.test((x.titulo||'')+' '+(x.valor||''))&&/^https?:/.test(x.valor||'');})[0];
    var el=c&&document.querySelector('#pane-eom [data-unicard="'+c.id+'"]');
    if(el)el.click();else if(c)window.open(c.valor,'_blank','noopener');else if(window.toast)toast('O link da playlist do Spotify ainda não foi cadastrado.');
  }
  async function videos(id){
    var k='eom_pl_'+id;try{var c=JSON.parse(sessionStorage.getItem(k)||'null');if(c&&Date.now()-c.t<6e5)return c.v;}catch(e){}
    var r=await fetch('/.netlify/functions/playlist-videos?list='+encodeURIComponent(id)),j=await r.json();if(!r.ok)throw new Error(j.erro||'erro');
    try{sessionStorage.setItem(k,JSON.stringify({t:Date.now(),v:j.videos}));}catch(e){}return j.videos;
  }
  /* pregação da semana: uma da playlist de pregações, troca sozinha toda semana */
  async function pregacao(main,side){
    var c=cards().filter(function(x){return x.universo==='eom'&&/prega/i.test(x.titulo||'')&&lid(x.valor);})[0];if(!c)return;
    try{
      var v=await videos(lid(c.valor));if(!v||!v.length)return;
      var it=v[Math.floor(Math.random()*v.length)];
      var b=document.createElement('button');b.className='eom-sem';b.type='button';
      b.innerHTML='<div class="vt"><img alt="" src="https://i.ytimg.com/vi/'+it.id+'/hqdefault.jpg"><div class="pl"><i>'+PLAY+'</i></div></div><div><small>Pregação pra você</small><b>'+E(it.titulo)+'</b><span>Assistir agora'+(it.dur?' · '+E(it.dur):'')+'</span></div>';
      var ce=main.querySelector('[data-unicard="'+c.id+'"]'),trv=ce&&ce.classList.contains('lock');
      if(trv)b.querySelector('span').textContent='Exclusivo para assinantes · toque pra assinar';
      b.onclick=function(){var el=main.querySelector('[data-unicard="'+c.id+'"]');window._plVid=it.id;if(el)el.click();else if(window.EBG_PLAYLIST){window._plVid=null;EBG_PLAYLIST.abrir(c,it.id);}};
      var velha=document.querySelector('#pane-eom .eom-sem');if(velha)velha.remove();
      if(side)side.insertBefore(b,side.firstChild);else main.insertBefore(b,main.firstChild);
    }catch(e){}
  }
  /* "Inglês bíblico na prática": a capa vira o primeiro vídeo, com botão de play */
  async function capaVideo(main){
    var c=cards().filter(function(x){return x.universo==='eom'&&/ingl[eê]s b[ií]blico na pr[aá]tica/i.test(x.titulo||'');})[0];if(!c)return;
    try{
      var id='';
      if(c.acao==='curso'&&c.valor){var r=await window._sb.from('mi_lessons').select('youtube_url,ord').eq('module_id',c.valor).order('ord').limit(1);id=ytid(((r.data||[])[0]||{}).youtube_url);}
      else if(lid(c.valor)){var v=await videos(lid(c.valor));id=v&&v[0]?v[0].id:'';}
      else id=ytid(c.valor);
      if(!id)return;
      var el=main.querySelector('[data-unicard="'+c.id+'"]');if(!el)return;var th=el.querySelector('.th');if(!th)return;
      el.classList.add('th-vid');th.innerHTML='<img alt="" src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg"><div class="pl"><i>'+PLAY+'</i></div>';
    }catch(e){}
  }
  /* o botão do Spotify já está na fileira de cima: o card repetido some da grade (continua existindo pro botão usar) */
  function ocultarSpotify(main){
    cards().filter(function(x){return x.universo==='eom'&&/spotify/i.test((x.titulo||'')+' '+(x.valor||''));}).forEach(function(c){
      var el=main.querySelector('[data-unicard="'+c.id+'"]');if(el)el.classList.add('eom-oculto');});
  }
  setInterval(function(){var m=document.querySelector('#pane-eom');if(m){ocultarSpotify(m);fisicos(m);var tv=m.querySelector('.eom-tv');if(tv)tv.classList.toggle('glow',!!(window.EBG_DV&&EBG_DV.link()));}},1000);
  var g0=window.goTo;
  if(g0)window.goTo=function(p,el){var r=g0.call(this,p,el);document.body.classList.toggle('theme-eom',p==='eom');return r;};
  window.EBG_EOM={compor:compor,refresh:function(){var el=document.getElementById('eom-lv');if(!el)return;var n=document.createElement('div');n.innerHTML=lives();el.replaceWith(n.firstChild);if(window.tickCd)window.tickCd();}};

  /* botões discretos: playlist do Spotify (com balão que aparece uma vez) + grupo do WhatsApp */
  (function(){
    var st=document.createElement('style');
    st.textContent='#eom-fab{position:fixed;left:max(14px,env(safe-area-inset-left,0px));bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:60;display:none;align-items:center;gap:8px}#eom-fab.on{display:flex}#eom-fab button{width:38px;height:38px;border-radius:50%;border:1px solid rgba(243,226,168,.3);background:rgba(15,28,21,.85);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;opacity:.75;transition:opacity .2s,transform .2s}#eom-fab button:hover{opacity:1;transform:scale(1.08)}#eom-fab img{width:22px;height:22px}#eom-fab .tip{background:rgba(15,28,21,.92);color:#f3e2a8;border:1px solid rgba(243,226,168,.3);border-radius:99px;padding:7px 12px;font-size:12px;font-weight:700;white-space:nowrap;animation:eomtip 6s ease both;pointer-events:none}@keyframes eomtip{0%{opacity:0;transform:translateX(-8px)}10%,80%{opacity:1;transform:none}100%{opacity:0;transform:translateX(-8px)}}@media(min-width:900px){#eom-fab{bottom:20px}}';
    document.head.appendChild(st);
    var feito=false;
    setInterval(function(){
      var pn=document.getElementById('pane-eom'),ativo=!!(pn&&pn.classList.contains('active')),f=document.getElementById('eom-fab');
      if(!f&&ativo&&window.IC){f=document.createElement('div');f.id='eom-fab';f.setAttribute('data-notr','1');
        f.innerHTML='<button type="button" data-fab="sp" aria-label="Spotify" title="Ouça nossa playlist">'+IC('sp-real')+'</button><button type="button" data-fab="wa" aria-label="WhatsApp" title="Grupo no WhatsApp">'+IC('wa-real')+'</button>';
        f.addEventListener('click',function(e){var b=e.target.closest('[data-fab]');if(!b)return;if(b.dataset.fab==='sp')spotify();else if(window.miGrupoEom)miGrupoEom();});
        document.body.appendChild(f);}
      if(f){f.classList.toggle('on',ativo);
        if(ativo&&!feito){feito=true;try{if(sessionStorage.getItem('eom_tip'))return;sessionStorage.setItem('eom_tip','1');}catch(e){}
          var t=document.createElement('span');t.className='tip';t.textContent='🎧 Ouça nossa playlist';f.insertBefore(t,f.firstChild);setTimeout(function(){t.remove();},6200);}}
    },700);
  })();
})();
