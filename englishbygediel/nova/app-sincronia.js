  /* Vai pra dentro do nova/app.js (scripts/nova-area.mjs troca o trecho de mesmo nome da área atual). Não é carregado sozinho.
     ───── A MESMA CONTA EM VÁRIAS TELAS: a tabela mi_estado é a fonte da verdade.
     Antes de gravar, lê o que as outras telas fizeram e junta: uma tela parada nunca apaga o que foi feito em outra. ───── */
  var SYNC={ok:false,falhas:0,t:null,visto:null,vez:0,mexeu:Date.now()},LIDO=null,GRAVANDO=false,DENOVO=false,gravT=null;
  function snap(){return {dias:ST.dias,vistas:ST.vistas,prog:ST.prog||{},ultima:ST.ultima,bv:ST.bv,tour:ST.tour,nivel:ST.nivel,prisma:ST.prisma,prismaRes:ST.prismaRes,onb:ST.onb,idioma:ST.idioma,plano:ST.plano||null,checks:ST.checks||null,meta:ST.meta||null,vm:ST.vm||{}};}
  function emOrdem(x){if(Array.isArray(x))return x.map(emOrdem);if(x&&typeof x==='object'){var o={};Object.keys(x).sort().forEach(function(k){if(x[k]!==undefined)o[k]=emOrdem(x[k]);});return o;}return x===undefined?null:x;}
  function txt(x){return JSON.stringify(emOrdem(x));}
  function copia(x){return x==null?null:JSON.parse(JSON.stringify(x));}
  /* tarefas do dia: cada marca leva a hora em que foi feita (m), e vale sempre a mais nova. Assim marcar e desmarcar funcionam em qualquer tela */
  function carimbaChecks(){
    var v=copia(window._ctxChecked||{}),a=(ST.checks&&ST.checks.d===dia())?ST.checks:{v:{}},m=Object.assign({},a.m||{}),t=Date.now();
    Object.keys(v).forEach(function(k){if(!Array.isArray(v[k]))return;var b=(a.v||{})[k]||[];for(var i=0;i<Math.max(v[k].length,b.length);i++)if(!!v[k][i]!==!!b[i])m[k+'|'+i]=t;});
    return {d:dia(),v:v,m:m};
  }
  function juntaChecks(sc){
    if(!sc||sc.d!==dia())return;
    var c=(ST.checks&&ST.checks.d===dia())?ST.checks:{v:{}},aqui=c.v||{},ml=c.m||{},ms=sc.m||{},sv=sc.v||{},o={},m=Object.assign({},ml);
    Object.keys(Object.assign({},aqui,sv)).forEach(function(k){
      var l=aqui[k],s=sv[k];
      if(!Array.isArray(l||s||[])){o[k]=l||s;return;}
      l=l||[];s=s||[];var a=[];
      for(var i=0;i<Math.max(l.length,s.length);i++){var q=k+'|'+i,x=ml[q]||0,y=ms[q]||0;a[i]=x===y?!!(l[i]||s[i]):x>y?!!l[i]:!!s[i];if(y>x)m[q]=y;}
      o[k]=a;
    });
    ST.checks={d:dia(),v:o,m:m};
  }
  /* aula marcada ou desmarcada à mão: vm guarda a hora (positiva = vista, negativa = tirou a marca) e vale a mais nova */
  function mudouVista(id){ST.vm=ST.vm||{};ST.vm[id]=(ST.vistas.indexOf(id)>=0?1:-1)*Date.now();}
  function juntaVistas(l,vs){
    var m=Object.assign({},vs||{});Object.keys(ST.vm||{}).forEach(function(k){if(Math.abs(ST.vm[k])>=Math.abs(m[k]||0))m[k]=ST.vm[k];});ST.vm=m;
    return l.filter(function(id){return !(m[id]<0);});
  }
  function mesclarServidor(sv){
    if(!sv)return false;var antes=txt(snap());
    var uni=function(a,b){var o={};(a||[]).concat(b||[]).forEach(function(x){o[x]=1;});return Object.keys(o).sort();};
    ST.dias=uni(ST.dias,sv.dias);ST.vistas=juntaVistas(uni(ST.vistas,sv.vistas),sv.vm);ST.tour=uni(ST.tour,sv.tour);
    var pg=Object.assign({},sv.prog||{});Object.keys(ST.prog||{}).forEach(function(k){pg[k]=Math.max(pg[k]||0,ST.prog[k]||0);});ST.prog=pg;
    var a=ST.ultima,b=sv.ultima;ST.ultima=(a&&b)?((a.ts||0)>=(b.ts||0)?a:b):(a||b||null);
    ST.bv=!!(ST.bv||sv.bv);ST.idioma=!!(ST.idioma||sv.idioma);
    ['nivel','prisma','prismaRes','onb'].forEach(function(k){   // refez o teste em outra tela: vale o novo
      if(sv[k]==null)return;if(ST[k]==null||!LIDO||txt(ST[k])===txt(LIDO[k]))ST[k]=sv[k];
    });
    try{if(ST.nivel)localStorage.setItem('userLevel',ST.nivel);}catch(e){}
    ST.plano=(ST.plano&&sv.plano)?((ST.plano.upd||0)>=(sv.plano.upd||0)?ST.plano:sv.plano):(ST.plano||sv.plano||null);
    ST.meta=(ST.meta&&sv.meta)?((ST.meta.ts||0)>=(sv.meta.ts||0)?ST.meta:sv.meta):(ST.meta||sv.meta||null);
    juntaChecks(sv.checks);
    return txt(snap())!==antes;
  }
  function repintar(){
    try{
      if(ST.checks&&ST.checks.d===dia()){Object.keys(ST.checks.v).forEach(function(k){window._ctxChecked[k]=copia(ST.checks.v[k]);});LS.set(chkKey(),window._ctxChecked);}
      pintarRail();pintarPerfil();
      if(window.currentPage==='home')renderHome();
      else if(window.currentPage==='maratona'&&window.renderMarTasks){var c=document.querySelector('.ctx-chip.active');window.renderMarTasks((c&&c.dataset.k)||(LS.get('mi_ctx',{})||{}).k||'Em Casa');}
    }catch(e){}
  }
  async function lerEstado(){var r=await window._sb.from('mi_estado').select('dados,atualizado').eq('user_id',U.id).maybeSingle();if(r.error)throw r.error;SYNC.visto=r.data?r.data.atualizado:null;SYNC.vez=Date.now();return r.data?r.data.dados:null;}
  async function lerJuntarGravar(sempre){
    if(GRAVANDO){DENOVO=true;return;}GRAVANDO=true;
    try{
      var sv=await lerEstado(),novo=sv&&mesclarServidor(sv),d=copia(snap()),hoje=dia();
      if(novo)repintar();
      LS.set(chave(),ST);pubJogos();
      if(sempre||!sv||txt(d)!==txt(sv)){
        var q=new Date().toISOString(),r=await window._sb.from('mi_estado').upsert({user_id:U.id,dados:d,atualizado:q});
        if(r&&r.error)throw r.error;SYNC.visto=q;setTimeout(olharOutras,4100+Math.random()*1500);
        if(LS.get('mi_hist_'+U.id,'')!==hoje){LS.set('mi_hist_'+U.id,hoje);window._sb.from('mi_estado_hist').upsert({user_id:U.id,dia:hoje,dados:d}).then(function(){},function(){});}   // cópia diária de segurança
      }
      LIDO=d;
    }finally{GRAVANDO=false;if(DENOVO){DENOVO=false;gravarServidor();}}
  }
  async function sincronizar(){
    if(!U||!window._sb)return;
    try{
      if(!SYNC.ok&&Object.keys(window._ctxChecked||{}).length)ST.checks={d:dia(),v:copia(window._ctxChecked),m:(ST.checks&&ST.checks.d===dia()&&ST.checks.m)||{}};
      await lerJuntarGravar(!SYNC.ok);
      SYNC.ok=true;SYNC.falhas=0;aviso(false);
    }catch(e){
      SYNC.falhas++;if(SYNC.falhas>=2)aviso(true);
      clearTimeout(SYNC.t);SYNC.t=setTimeout(sincronizar,Math.min(60000,8000*SYNC.falhas));
    }
  }
  function sujo(){return !LIDO||txt(snap())!==txt(LIDO);}
  function gravarServidor(agora){
    if(!SYNC.ok||!U||!window._sb)return;
    clearTimeout(gravT);
    var fazer=function(){if(sujo())sincronizar();};
    if(agora)fazer();else gravT=setTimeout(fazer,1200);
  }
  /* olha de leve se outra tela mudou alguma coisa (só a hora da última gravação) */
  async function olharOutras(){
    if(!U||!SYNC.ok||GRAVANDO||document.hidden||Date.now()-SYNC.vez<4000||Date.now()-SYNC.mexeu>18e5)return;SYNC.vez=Date.now();
    try{var r=await window._sb.from('mi_estado').select('atualizado').eq('user_id',U.id).maybeSingle();
      if(r.data&&Date.parse(r.data.atualizado)!==Date.parse(SYNC.visto||0)){SYNC.mexeu=Date.now();sincronizar();}}catch(e){}
  }
  setInterval(olharOutras,10000);
  ['pointerdown','keydown'].forEach(function(n){window.addEventListener(n,function(){var parado=Date.now()-SYNC.mexeu>18e5;SYNC.mexeu=Date.now();if(parado)olharOutras();},{passive:true,capture:true});});
  window.addEventListener('storage',function(e){if(U&&e.key===chave())setTimeout(olharOutras,2500);});   // outra aba do mesmo navegador
  function aviso(on){
    var b=document.getElementById('sync-aviso');
    if(on&&!b){b=document.createElement('div');b.id='sync-aviso';b.setAttribute('data-notr','1');b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:9700;background:#92400e;color:#fff;border-radius:14px;padding:9px 14px;font-size:12.5px;font-weight:700;max-width:92vw;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,.35)';b.textContent='Não consegui sincronizar seu progresso. Ele está salvo aqui e eu tento de novo.';document.body.appendChild(b);}
    else if(!on&&b)b.remove();
  }
  document.addEventListener('visibilitychange',function(){if(document.hidden){gravarServidor(true);}else if(U){SYNC.mexeu=Date.now();if(!SYNC.ok)sincronizar();else olharOutras();}});
  window.addEventListener('pagehide',function(){gravarServidor(true);});
  window.addEventListener('online',function(){if(U&&!SYNC.ok)sincronizar();});

