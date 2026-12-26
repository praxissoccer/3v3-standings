var PXL=(function(){
const DV=['Youth','Middle School','HS East','HS West'],LB={'HS East':'High School East','HS West':'High School West'};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const N=v=>v===null||v===undefined||v===''||!/^\d+$/.test(String(v).trim())?null:+v;
const M=t=>{const m=/^\s*(\d+):(\d\d)\s*([ap])/i.exec(t||'');return m?(m[1]%12+(/p/i.test(m[3])?12:0))*60+ +m[2]:9999};
const done=g=>g.x!=null&&g.y!=null;
// rows: arrays from the Sheet. tb: {team: penalty rank}
function parse(rows){return rows.filter(r=>r&&r[2]&&r[0]).map(r=>({t:String(r[0]).trim(),m:M(r[0]),f:String(r[1]==null?'':r[1]).trim(),d:String(r[2]).trim(),F:/final/i.test(r[3]||''),a:String(r[4]==null?'':r[4]).trim(),x:N(r[5]),y:N(r[6]),b:String(r[7]==null?'':r[7]).trim(),p:N(r[8]),q:N(r[9])}))}
function table(gs,tb){
 const T={};const t=n=>T[n]||(T[n]={n,g:0,w:0,t:0,l:0,f:0,a:0,d:0,p:0,k:N(tb&&tb[n])});
 gs.forEach(g=>{const A=t(g.a),B=t(g.b);if(!done(g))return;
  [[A,g.x,g.y],[B,g.y,g.x]].forEach(([s,u,v])=>{s.g++;s.f+=u;s.a+=v;s.d+=Math.max(-5,Math.min(5,u-v));u>v?(s.w++,s.p+=3):u<v?s.l++:(s.t++,s.p++)})});
 const split=(L,key)=>{const m=new Map;L.forEach(s=>{const k=key(s);m.has(k)?m.get(k).push(s):m.set(k,[s])});return[...m].sort((a,b)=>b[0]-a[0]).map(e=>e[1])};
 const h2h=L=>{const n=L.map(s=>s.n),q=gs.filter(g=>n.includes(g.a)&&n.includes(g.b)&&done(g));if(q.length<n.length*(n.length-1)/2)return null;
  const p={};n.forEach(z=>p[z]=0);q.forEach(g=>{g.x>g.y?p[g.a]+=3:g.x<g.y?p[g.b]+=3:(p[g.a]++,p[g.b]++)});return s=>p[s.n]};
 // each step only separates teams still level after the steps before it
 const steps=[()=>s=>s.p,h2h,()=>s=>s.d,()=>s=>s.f,()=>s=>-s.a,L=>L.every(s=>s.k!=null)?s=>-s.k:null];
 const run=(L,i)=>{if(L.length<2)return[L];if(i>=steps.length)return[L];const k=steps[i](L);return k?split(L,k).flatMap(z=>run(z,i+1)):run(L,i+1)};
 const G=run(Object.values(T),0);let r=1;return G.flatMap(L=>{const o=L.map(s=>({...s,r,lv:L.length>1}));r+=L.length;return o})}
function build(rows,tb,now){
 const G=parse(rows),D={};
 DV.forEach(d=>{const a=G.filter(g=>g.d===d),gs=a.filter(g=>!g.F),fn=a.find(g=>g.F),T=table(gs,tb),all=gs.length>0&&gs.every(done);
  let pk=null,ch=null;
  const cut=fn?2:1,s=T[cut-1],n=T[cut];
  if(all&&s&&n&&s.r===n.r)pk=T.filter(z=>z.r===s.r).map(z=>z.n);
  if(fn){if(all&&!pk){if(/^(1st|2nd) place$|^$/i.test(fn.a))fn.a=T[0].n;if(/^(1st|2nd) place$|^$/i.test(fn.b))fn.b=T[1].n;}
   else{fn.a=fn.a||'1st place';fn.b=fn.b||'2nd place'}
   if(done(fn)&&!/place$/i.test(fn.a+fn.b)){const u=fn.x-fn.y||(fn.p||0)-(fn.q||0);ch=u>0?fn.a:u<0?fn.b:null}}
  else if(all&&!pk)ch=T[0].n;
  D[d]={T,gs:a,all,pk,ch,fn}});
 const fields=['1','2'].map(f=>{const L=G.filter(g=>g.f===f).sort((a,b)=>a.m-b.m),o=L.filter(g=>!done(g));
  const live=o.filter(g=>g.m<=now&&now<g.m+30).pop()||null,next=o.find(g=>g.m>now&&g!==live)||null;return{f,live,next}});
 G.forEach(g=>{g.s=done(g)?'F':fields.some(z=>z.live===g)?'L':g.m+30<=now||fields.some(z=>z.live&&z.live.f===g.f&&z.live.m>g.m)?'W':''});
 return{G,D,fields}}

return{build:build}})();
var HALF=600000,BREAK=60000,HOLD=60000;
var SB=(function(){
var W=window,ID='1zGqk9tCIiaXiRxI7oiVOWzjfZNIHkXP5n1AvbDe1S94',C=W.PXCFG||{},off=0,best=1e9;try{off=+localStorage.sboff||0}catch(e){}
function E(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function req(method,url,body,cb){var x=new XMLHttpRequest(),t0=Date.now(),over=0;function end(e,v){if(!over){over=1;cb(e,v,t0)}}
 x.open(method,url);x.timeout=15000;x.onload=function(){if(x.status===200)end(null,x.responseText);else end('http')};x.onerror=x.ontimeout=x.onabort=function(){end('net')};
 if(body)x.setRequestHeader('Content-Type','text/plain;charset=utf-8');x.send(body||null)}
function json(t){try{return JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1))}catch(e){return null}}
function sheet(name,cb){req('GET',(C.gviz||'https://docs.google.com/spreadsheets/d/'+ID+'/gviz/tq')+'?tqx=out:json&headers=1&sheet='+name+'&_='+Date.now(),null,function(e,t){var j=!e&&json(t);if(!j||!j.table)return cb('bad');
 cb(null,j.table.rows.map(function(r){return r.c.map(function(c){return c?c.v:null})}))})}
function sync(j,t0){var r=Date.now()-t0;if(j&&j.now&&r<best+200){best=Math.min(best,r);off=j.now+r/2-Date.now();try{localStorage.sboff=off}catch(e){}}}
function now(){return Date.now()+off}
function server(body,cb){req(body?'POST':'GET',C.exec+(body?'':'?_='+Date.now()),body&&JSON.stringify(body),function(e,t,t0){var j=!e&&json(t);if(!j)return cb('net');sync(j,t0);cb(null,j)})}
function live(f,cb){sheet('Live',function(e,rows){var o=null;if(!e)rows.forEach(function(r){if(String(r[0])===f&&r[1])o=json(String(r[1]))});cb(e,o)})}
function games(rows,tb,f){return PXL.build(rows,tb||{},-1).G.filter(function(g){return g.f===f}).sort(function(a,b){return a.m-b.m})}
function undone(L,after){return L.filter(function(g){return g.m>after&&(g.x==null||g.y==null)})[0]||null}
// what the board shows right now, from the last saved tap
function view(s,L,n){var g=null,v;if(s&&s.g)g=L.filter(function(z){return z.t===s.g})[0];
 function pre(x){return x?{ph:'pre',g:x,a:0,b:0,p:0,q:0,left:HALF,run:false,next:undone(L,x.m)}:{ph:'end',g:null}}
 if(!g)return pre(undone(L,-1));
 if(s.ph==='fin'&&n-s.at>=HOLD)return pre(undone(L,g.m));
 var left=s.run?s.t-Math.max(0,n-s.at):s.t,ph=s.ph,run=!!s.run;
 if(ph==='h1'&&run&&left<=0){ph='ht';left+=BREAK}
 if(left<=0){left=0;run=false}
 return{ph:ph,g:g,a:s.a,b:s.b,p:s.p,q:s.q,left:left,run:run,next:undone(L,g.m)}}
function mmss(ms){var s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
function div(d){return{'HS East':'High School East','HS West':'High School West'}[d]||d}
function awake(){var l=null;function go(){try{if(navigator.wakeLock&&!document.hidden&&(!l||l.released))navigator.wakeLock.request('screen').then(function(x){l=x},function(){})}catch(e){}}go();document.addEventListener('visibilitychange',go);document.addEventListener('click',go)}
return{E:E,sheet:sheet,live:live,server:server,now:now,games:games,view:view,mmss:mmss,div:div,awake:awake}})();
