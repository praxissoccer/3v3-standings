(function(){
var F=document.body.getAttribute('data-field'),rows=null,tb={},st=null,okAt=Date.now(),fails=0,prev=null,hist={};
function $(i){return document.getElementById(i)}
function set(i,t){var e=$(i);if(hist[i]!==t){hist[i]=t;e.textContent=t;return true}}
try{var c=JSON.parse(localStorage['sb'+F]);rows=c[0];tb=c[1];st=c[2]}catch(e){}
function keep(){try{localStorage['sb'+F]=JSON.stringify([rows,tb,st])}catch(e){}}
function take(s){if(s&&s.rev&&(!st||s.rev>=st.rev)){var ch=!st||st.g!==s.g||st.ph!==s.ph;st=s;keep();if(ch)grab()}}
function grab(){SB.sheet('Scores',function(e,r){if(!e&&r.length){rows=r;keep()}})}
function pollLive(){SB.live(F,function(e,s){if(!e){okAt=Date.now();fails=0;take(s);return setTimeout(pollLive,2000)}
 if(++fails%3===0)return SB.server(null,function(e,j){if(!e&&j.s){okAt=Date.now();take(j.s[F])}setTimeout(pollLive,2000)});
 setTimeout(pollLive,2000)})}
function pollGames(){SB.sheet('Scores',function(e,r){if(!e&&r.length){rows=r;keep()}SB.sheet('Penalties',function(e,r){if(!e){tb={};r.forEach(function(x){if(x[0])tb[String(x[0]).trim()]=x[1]});keep()}setTimeout(pollGames,rows?12000:3000)})})}
function clockSync(n){SB.server(null,function(e,j){if(!e&&j.s)take(j.s[F]);setTimeout(function(){clockSync(n+1)},n<3?2500:240000)})}
function fit(id){var e=$(id);e.style.fontSize='';var w=e.parentNode.clientWidth,k=e.scrollWidth;if(k>w)e.style.fontSize=Math.floor(parseFloat(getComputedStyle(e).fontSize)*w/k*.98)+'px'}
function flash(id){goalAt=Date.now();var e=$(id);e.classList.remove('goal');void e.offsetWidth;e.classList.add('goal')}
function draw(){
 $('net').style.display=Date.now()-okAt>20000?'block':'none';
 if(!rows){return}
 var L=SB.games(rows,tb,F),v=SB.view(st,L,SB.now()),g=v.g,B=document.body;
 if(v.ph==='end'){B.className='end';set('ph','');return}
 var pk=v.ph==='pk'||(v.ph==='fin'&&v.a===v.b&&v.p!==v.q),u=v.a-v.b||(pk?v.p-v.q:0);
 B.className=v.ph+(v.left===0&&v.ph==='h2'?' zero':'')+(v.ph==='h1'||v.ph==='h2'?(v.run?'':' hold'):'');
 set('dv','Field '+F+'  |  '+SB.div(g.d)+(g.F?' Championship':''));
 if(set('na',g.a)|set('nb',g.b)){fit('na');fit('nb')}
 var k=g.t;if(prev&&prev.k===k){if(v.a>prev.a)flash('sa');if(v.b>prev.b)flash('sb')}prev={k:k,a:v.a,b:v.b};
 set('sa',String(v.a));set('sb',String(v.b));
 set('pa',pk?'Penalties '+v.p:'');set('pb',pk?'Penalties '+v.q:'');
 $('ta').className='team'+(v.ph==='fin'&&u<0?' lo':'');$('tb').className='team'+(v.ph==='fin'&&u>0?' lo':'');
 set('ph',{pre:'Next game',h1:'1st half',ht:'Halftime',h2:v.left?'2nd half':'Full time',pk:'Penalty kicks',fin:g.F?'Champion':'Final'}[v.ph]);
 set('ck',v.ph==='pre'?g.t.replace(/\s*[AP]M/i,''):v.ph==='pk'?'PK':v.ph==='fin'?(g.F&&u?(u>0?g.a:g.b):v.a+'-'+v.b):SB.mmss(v.left));
 if(v.ph==='fin'&&g.F)fit('ck');else $('ck').style.fontSize=$('ck').textContent.length>4?'21vh':'';
 set('sub',v.ph==='pre'?'Kickoff':(v.ph==='h1'||v.ph==='h2')&&!v.run&&v.left?'Clock stopped':'');
 set('nl',v.ph==='pre'?'After this':'Up next');var n=v.next;set('nx',n?n.t+'   '+n.a+' vs '+n.b:'Last game on this field')}
// sponsors: full screen for a few seconds, never over a goal, the end of a half or penalties
var ads=(window.PXCFG||{}).ads||[],ai=0,adEnd=0,adNext=Date.now()+20000,goalAt=0,EVERY=60000,FOR=5000;
ads.forEach(function(a){if(!/\.(mp4|webm)$/i.test(a))(new Image()).src=a});
function adTick(){var t=Date.now(),o=$('ad'),v=rows&&SB.view(st,SB.games(rows,tb,F),SB.now());if(!ads.length||!v)return;
 var no=t-goalAt<7000||v.ph==='pk'||(v.ph==='fin'&&SB.now()-st.at<12000)||((v.ph==='h1'||v.ph==='h2')&&v.left<30000);
 if(adEnd){if(no||t>=adEnd){o.className='';adEnd=0;adNext=t+EVERY;setTimeout(function(){if(!adEnd)o.innerHTML=''},400)}return}
 if(t<adNext||no)return;var a=ads[ai++%ads.length],vid=/\.(mp4|webm)$/i.test(a),m=document.createElement(vid?'video':'img');
 if(vid){m.muted=true;m.autoplay=true;m.setAttribute('playsinline','')}adEnd=t+FOR+3000;
 m[vid?'onplaying':'onload']=function(){if(adEnd){o.className='on';adEnd=Date.now()+FOR}};m.onerror=function(){adEnd=1};o.innerHTML='';o.appendChild(m);m.src=a}
SB.awake();setInterval(adTick,250);pollGames();pollLive();clockSync(0);setInterval(draw,200);draw();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){hist={};draw()});window.addEventListener('resize',function(){hist={}});
})();
