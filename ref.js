(function(){
var H={};location.hash.slice(1).split('&').forEach(function(p){var a=p.split('=');H[a[0]]=decodeURIComponent(a[1]||'')});
var F=H.f==='2'?'2':'1',K=H.k||'',LS='ref'+F,rows=null,tb={},S=null,base=null,ids=[],dirty=false,sending=false,cur=null,msg='',bad=false,arm=0,seq=0,html='';
function $(i){return document.getElementById(i)}
try{var c=JSON.parse(localStorage[LS]);if(c.k===K){S=c.S;base=c.base;ids=c.ids;dirty=c.dirty;rows=c.rows;tb=c.tb||{}}}catch(e){}
function keep(){try{localStorage[LS]=JSON.stringify({k:K,S:S,base:base,ids:ids.slice(-20),dirty:dirty,rows:rows,tb:tb})}catch(e){}}
function L(){return SB.games(rows,tb,F)}
function V(){return SB.view(S,L(),SB.now())}
function act(fn){var v=V();if(base==null||v.ph==='end'&&!fn.any)return;
 var n=v.g?{g:v.g.t,ph:v.ph,run:v.run,t:v.left,at:SB.now(),a:v.a,b:v.b,p:v.p,q:v.q}:{};
 if(v.ph==='fin')n.at=S.at;fn(n,v);S=n;S.rev=base;seq++;cur=null;dirty=true;arm=0;msg='';keep();draw();push()}
function push(){if(!dirty||sending||bad||base==null)return;sending=true;var at=seq;if(!cur){cur=F+Date.now().toString(36)+Math.random().toString(36).slice(2,8);ids.push(cur);keep()}
 SB.server({f:F,k:K,base:base,id:cur,s:S},function(e,j){sending=false;
  if(e||j.err==='busy'){msg='Not saved yet. Trying again.';draw();return setTimeout(push,2000)}
  if(j.ok){base=j.s.rev;msg='';if(at===seq){dirty=false;S=j.s}cur=null;keep();draw();if(j.s.ph==='fin')loadGames();return push()}
  if(j.err==='conflict'){base=j.s.rev;cur=null;if(ids.indexOf(j.s.id)>=0){keep();return push()}
   S=j.s.g?j.s:null;dirty=false;msg='Another phone changed the score. This is the latest.';keep();return draw()}
  if(j.err==='key')bad=true;else{dirty=false;msg='That did not save. Check the score.'}keep();draw()})}
function check(){SB.server({f:F,k:K,check:1},function(e,j){if(e){msg='No connection. Trying again.';draw();return setTimeout(check,3000)}
 if(!j.ok){bad=true;return draw()}
 if(!dirty){base=j.s.rev;S=j.s.g?j.s:null}else if(base==null)base=j.s.rev;if(msg.indexOf('No conn')===0)msg='';keep();draw();push()})}
function poll(){if(document.hidden||dirty||sending||base==null)return;var q=seq;SB.live(F,function(e,s){if(!e&&s&&!dirty&&!sending&&q===seq&&s.rev>base){base=s.rev;S=s;keep();draw()}})}
function loadGames(){SB.sheet('Scores',function(e,r){if(!e&&r.length){rows=r;keep();draw()}});SB.sheet('Penalties',function(e,r){if(!e){tb={};r.forEach(function(x){if(x[0])tb[String(x[0]).trim()]=x[1]})}})}
function any(f){f.any=1;return f}
function pick(t){return any(function(n){n.g=t;n.ph='pre';n.run=false;n.t=HALF;n.at=SB.now();n.a=n.b=n.p=n.q=0})}
var A={
 a1:function(n){n.a++},a0:function(n){n.a=Math.max(0,n.a-1)},b1:function(n){n.b++},b0:function(n){n.b=Math.max(0,n.b-1)},
 p1:function(n){n.p++},p0:function(n){n.p=Math.max(0,n.p-1)},q1:function(n){n.q++},q0:function(n){n.q=Math.max(0,n.q-1)},
 go:function(n){if(n.ph==='pre'){n.ph='h1';n.t=HALF}n.run=true},stop:function(n){n.run=false},
 h2:function(n){n.ph='h2';n.t=HALF;n.run=true},
 add60:function(n){n.t+=60000},sub60:function(n){n.t=Math.max(0,n.t-60000)},add10:function(n){n.t+=10000},sub10:function(n){n.t=Math.max(0,n.t-10000)},
 end:function(n,v){if(v.g.F&&n.a===n.b&&!(n.ph==='pk'&&n.p!==n.q)){n.ph='pk';n.run=false;n.t=0;return}n.ph='fin';n.run=false;n.t=0;n.at=SB.now()},
 open:function(n){n.ph=n.a===n.b&&n.p!==n.q?'pk':'h2';n.run=false;n.t=0},
 back1:function(n){n.ph='h1';n.run=false;n.t=HALF},backh:function(n){n.ph='ht';n.run=true;n.t=BREAK},back2:function(n){n.ph='h2';n.run=false;n.t=HALF},
 next:any(function(n,v){pick(v.next.t)(n)})};
function b(id,t,c,x){return'<button type="button" data-a="'+id+'" class="'+(c||'')+'"'+(x||'')+'>'+t+'</button>'}
function team(n,s,up,dn,lab,lock){return'<div class="team"><h2>'+SB.E(n)+'</h2><div class="sc">'+s+'</div>'+(lock?'':b(up,'+ '+lab,'plus',' aria-label="Add '+lab+' for '+SB.E(n)+'"')+b(dn,'− Remove','minus',' aria-label="Remove '+lab+' for '+SB.E(n)+'"'))+'</div>'}
function draw(){var h='',v;
 if(bad)h='<div class="big">This link does not work.<p>Ask Bruno for the Field '+F+' referee link.</p></div>';
 else if(!rows||base==null)h='<div class="big">Connecting<p>'+(msg||'One moment.')+'</p></div>';
 else{v=V();var g=v.g;
 if(v.ph==='end')h='<div class="big">All games on Field '+F+' are done.<p>Great work today!</p></div>';
 else{var pk=v.ph==='pk',fin=v.ph==='fin',clk=v.ph==='h1'||v.ph==='h2'||v.ph==='ht';
 h='<div class="info">'+SB.E(g.t)+', '+SB.E(SB.div(g.d))+(g.F?' Championship':'')+'</div><div class="clock '+(v.run?'on':'')+'"><span>'+{pre:'Ready to start',h1:'1st half',ht:'Halftime',h2:v.left?'2nd half':'Full time',pk:'Penalty kicks',fin:'Final'}[v.ph]+'</span><b>'+(pk?'PK':fin?'Saved':SB.mmss(v.left))+'</b></div>';
 h+=v.ph==='pre'?b('go','Start game','main'):v.ph==='ht'?b('h2','Start 2nd half','main'):v.ph==='h1'||v.ph==='h2'&&v.left?(v.run?b('stop','Pause clock','main stop'):b('go','Start clock','main')):'';
 if(pk)h+='<p class="note">Final score '+v.a+'-'+v.b+'. Count the penalties scored.</p>';
 h+='<div class="teams">'+(pk?team(g.a,v.p,'p1','p0','Penalty')+team(g.b,v.q,'q1','q0','Penalty'):team(g.a,v.a+(fin&&v.a===v.b&&v.p!==v.q?' ('+v.p+')':''),'a1','a0','Goal',fin||v.ph==='pre')+team(g.b,v.b+(fin&&v.a===v.b&&v.p!==v.q?' ('+v.q+')':''),'b1','b0','Goal',fin||v.ph==='pre'))+'</div>';
 if(clk)h+='<div class="row">'+b('sub60','−1 min')+b('sub10','−10 s')+b('add10','+10 s')+b('add60','+1 min')+'</div>';
 if(fin){h+=(dirty?'<p class="note">Saving the score…</p>':'<p class="note">Score saved. The next game shows in a moment.</p>')+(v.next?b('next','Next game now','main'):'')+b('open','Reopen this game','wide')}
 else if(v.ph!=='pre'){var need=pk&&v.p===v.q;h+=b('end',need?'Penalties are level':arm?'Tap again to end':g.F&&v.a===v.b&&!pk?'End game, go to penalties':'End game','wide end'+(arm?' arm':''),need?' disabled':'')}
 }
 h+='<details'+(document.querySelector('details[open]')?' open':'')+'><summary>Fix the period or change game</summary><div class="row">'+(v.ph!=='end'?b('back1','1st half')+b('backh','Halftime')+b('back2','2nd half'):'')+'</div>'+L().map(function(z){return'<button type="button" class="wide pick" data-g="'+SB.E(z.t)+'">'+SB.E(z.t)+'  '+SB.E(z.a)+' vs '+SB.E(z.b)+(z.x!=null&&z.y!=null?'  ('+z.x+'-'+z.y+')':'')+'</button>'}).join('')+'</details>'}
 h='<header><img src="logo.jpg" alt="Praxis"><strong>Field '+F+' referee</strong><em class="'+(dirty||msg?'wait':'')+'">'+(bad?'':dirty?'Saving':'Saved')+'</em></header>'+(msg&&!bad?'<p class="msg" role="status">'+SB.E(msg)+'</p>':'')+h;
 if(h!==html){html=h;var y=window.pageYOffset;$('app').innerHTML=h;window.scrollTo(0,y)}}
var held=false;document.addEventListener('pointerdown',function(){held=true});['pointerup','pointercancel'].forEach(function(e){document.addEventListener(e,function(){setTimeout(function(){held=false},60)})});
$('app').addEventListener('click',function(e){var t=e.target;while(t&&t.tagName!=='BUTTON')t=t.parentNode&&t.parentNode.tagName?t.parentNode:null;if(!t||t.disabled)return;
 var g=t.getAttribute('data-g'),a=t.getAttribute('data-a');
 if(g){var v=V(),z=L().filter(function(q){return q.t===g})[0];if(v.g&&v.g.t===g&&v.ph==='pre')return;
  if(confirm('Switch to '+z.t+', '+z.a+' vs '+z.b+'? It starts at 0-0.')){var d=document.querySelector('details');if(d)d.open=false;act(pick(g))}return}
 if(/^back/.test(a)&&!confirm('Reset the clock to this period? The score stays.'))return;
 if(a==='end'&&!arm){arm=1;draw();clearTimeout(A.k);A.k=setTimeout(function(){arm=0;draw()},4000);return}
 if(navigator.vibrate)navigator.vibrate(25);act(A[a])});
window.addEventListener('online',push);document.addEventListener('visibilitychange',function(){if(!document.hidden){poll();push()}});
SB.awake();loadGames();check();setInterval(function(){if(!rows)loadGames()},3000);setInterval(loadGames,30000);setInterval(poll,4000);setInterval(function(){if(!held)draw()},250);draw();
})();
