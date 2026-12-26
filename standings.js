(()=>{
const ID='1zGqk9tCIiaXiRxI7oiVOWzjfZNIHkXP5n1AvbDe1S94',W=globalThis,DAY='2026-12-27';
const DV=['Youth','Middle School','HS East','HS West'],LB={'HS East':'High School East','HS West':'High School West'};
const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const N=v=>v===null||v===undefined||v===''||!/^\d+$/.test(String(v).trim())?null:+v;
const M=t=>{const m=/^\s*(\d+):(\d\d)\s*([ap])/i.exec(t||'');return m?(m[1]%12+(/p/i.test(m[3])?12:0))*60+ +m[2]:9999};
const done=g=>g.x!=null&&g.y!=null;
// rows: arrays from the Sheet. tb: {team: penalty rank}
function parse(rows){return rows.filter(r=>r&&r[2]&&r[0]).map(r=>({t:String(r[0]).trim(),m:M(r[0]),f:String(r[1]??'').trim(),d:String(r[2]).trim(),F:/final/i.test(r[3]||''),a:String(r[4]??'').trim(),x:N(r[5]),y:N(r[6]),b:String(r[7]??'').trim(),p:N(r[8]),q:N(r[9])}))}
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
   if(done(fn)&&!/place$/i.test(fn.a+fn.b)){const u=fn.x-fn.y||(fn.p??0)-(fn.q??0);ch=u>0?fn.a:u<0?fn.b:null}}
  else if(all&&!pk)ch=T[0].n;
  D[d]={T,gs:a,all,pk,ch,fn}});
 const fields=['1','2'].map(f=>{const L=G.filter(g=>g.f===f).sort((a,b)=>a.m-b.m),o=L.filter(g=>!done(g));
  const live=o.filter(g=>g.m<=now&&now<g.m+30).pop()||null,next=o.find(g=>g.m>now&&g!==live)||null;return{f,live,next}});
 G.forEach(g=>{g.s=done(g)?'F':fields.some(z=>z.live===g)?'L':g.m+30<=now||fields.some(z=>z.live&&z.live.f===g.f&&z.live.m>g.m)?'W':''});
 return{G,D,fields}}
if(typeof module!=='undefined'&&module.exports){module.exports={build,table,parse};return}

const CSS=`#pxb{--g:#7ed957;--k:#0b0d0c;--c:#161a18;--l:#2a302c;--m:#a9b3ad;background:var(--k);color:#fff;font:400 16px/1.4 Inter,system-ui,sans-serif;font-variant-numeric:tabular-nums}
#pxb *{box-sizing:border-box;margin:0;padding:0}#pxb h1,#pxb h2,#pxb .n,#pxb th,#pxb .tm{font-family:'Barlow Condensed',Inter,sans-serif}
#pxb h1{font-size:40px;line-height:1;font-weight:800}#pxb h2{font-size:26px;line-height:1.1;font-weight:700;margin-bottom:12px}
#pxb .w{max-width:1040px;margin:auto;padding:36px 16px 56px}#pxb .s{color:var(--m);font-size:14px;margin-top:8px}
#pxb .now{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;margin:22px 0 28px}
#pxb .card{background:var(--c);border:1px solid var(--l);border-radius:12px;padding:16px}#pxb .card.on{border-color:var(--g)}
#pxb .k{display:flex;justify-content:space-between;color:var(--m);font-size:14px;font-weight:600}#pxb .on .k b{color:var(--g)}
#pxb .tm{font-size:27px;font-weight:700;line-height:1.12;margin-top:8px}#pxb .tm i{font:400 15px Inter,sans-serif;color:var(--m);padding:0 3px}
#pxb .nx{border-top:1px solid var(--l);margin-top:12px;padding-top:10px;color:var(--m);font-size:14px}#pxb .nx b{color:#fff;font-weight:600}
#pxb .tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:22px}
#pxb button{min-height:46px;border:1px solid var(--l);border-radius:10px;background:var(--c);color:#fff;font:600 14px/1.15 Inter,sans-serif;cursor:pointer}#pxb button[aria-pressed=true]{background:var(--g);border-color:var(--g);color:#000}#pxb button:focus-visible,#pxb a:focus-visible{outline:3px solid #fff;outline-offset:2px}
#pxb table{width:100%;border-collapse:collapse;margin-bottom:8px}#pxb th{color:var(--m);font-size:15px;font-weight:600;text-align:center;padding:6px 2px}#pxb td{border-top:1px solid var(--l);padding:11px 2px;text-align:center}
#pxb th.n,#pxb td.n{text-align:left}#pxb td.n{font-size:20px;font-weight:600;line-height:1.1}#pxb td.p{font-weight:800;color:var(--g)}#pxb td.r{width:26px;color:var(--m)}#pxb tr.q td.r{color:var(--g);font-weight:800}
#pxb .msg{background:var(--g);color:#000;border-radius:10px;padding:12px 14px;font-weight:700;margin-bottom:14px}#pxb .msg.y{background:#ffd45c}
#pxb .gm{display:grid;grid-template-columns:78px 1fr 70px;gap:10px;align-items:center;border-top:1px solid var(--l);padding:11px 0}#pxb .gm .n{font-size:20px;font-weight:600;line-height:1.2}#pxb .tt{white-space:nowrap}#pxb .gm small{display:block;color:var(--m);font-size:13px}#pxb .gm .lo{color:var(--m)}#pxb .gm .sc{text-align:right;font-size:20px;font-weight:700;line-height:1.2}#pxb .gm .st{text-align:right;font-size:13px;color:var(--m)}#pxb .gm.L .st{color:var(--g);font-weight:700}
#pxb .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,430px),1fr));gap:32px}
#pxb .inf{margin-top:36px;border-top:1px solid var(--l);padding-top:24px}#pxb .inf p{color:#d5dbd7;margin-bottom:10px;max-width:68ch}#pxb .inf b{color:#fff}#pxb .inf a{display:inline-block;background:var(--g);color:#000;font-weight:700;border-radius:99px;padding:13px 22px;margin-top:6px;text-decoration:none}
#pxb.tv{position:fixed;inset:0;z-index:2147483647;overflow:hidden;display:grid;grid-template-rows:auto auto 1fr;gap:2vh;padding:2.4vh 2vw;font-size:2vh}
#pxb.tv .hd{display:flex;align-items:center;gap:1.6vw}#pxb.tv .hd img{height:8vh;width:auto}#pxb.tv h1{font-size:5.4vh;flex:1}#pxb.tv .clk{text-align:right;font-size:4.4vh;font-weight:700;line-height:1}#pxb.tv .clk small{display:block;font-size:2vh;color:var(--m);font-weight:500;margin-top:.8vh}
#pxb.tv .now{margin:0;grid-template-columns:1fr 1fr;gap:1.4vw}#pxb.tv .card{padding:1.8vh 1.4vw;border-width:.25vh}#pxb.tv .k{font-size:2.3vh}#pxb.tv .tm{font-size:4.7vh;margin-top:.6vh;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pxb.tv .tm i{font-size:2.6vh}#pxb.tv .nx{font-size:2.3vh;margin-top:1vh;padding-top:1vh}
#pxb.tv .cols{grid-template-columns:1.15fr 1fr;gap:2.4vw;min-height:0}#pxb.tv h2{font-size:4.2vh;margin-bottom:1vh}#pxb.tv th{font-size:2.5vh;padding:.4vh}#pxb.tv td{font-size:3vh;padding:1.25vh .4vw}#pxb.tv td.n{font-size:3.7vh}#pxb.tv td.r{width:2.4vw}
#pxb.tv .msg{font-size:2.8vh;padding:1.2vh 1vw;margin-bottom:1vh}#pxb.tv .s{font-size:1.9vh;margin-top:.8vh}
#pxb.tv .gm{grid-template-columns:9vw 1fr 6.5vw;padding:.62vh 0;gap:1vw}#pxb.tv .gm .n{font-size:2.75vh;line-height:1.08}#pxb.tv .gm .one{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#pxb.tv .gm .tt{font-size:2.3vh}#pxb.tv .gm small{font-size:1.8vh}#pxb.tv .gm .sc{font-size:2.9vh}#pxb.tv .gm .st{font-size:2vh}`;
let raw=null,tb={},at=0,bad=0,pick=null,slide=0,el=null,last='';
const TV=()=>W.__PXTV??/[?&]tv\b/.test(location.search);
const clock=()=>{if(W.__PXNOW!=null)return{day:DAY,m:W.__PXNOW};const p={};new Intl.DateTimeFormat('en-US',{timeZone:'America/Chicago',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date).forEach(x=>p[x.type]=x.value);return{day:p.year+'-'+p.month+'-'+p.day,m:p.hour*60+ +p.minute}};
const HM=m=>(Math.floor(m/60)%12||12)+':'+String(m%60).padStart(2,'0')+' '+(m<720?'AM':'PM');
const nm=d=>LB[d]||d;
const ini=(g,s)=>g.F?`${E(nm(g.d))} Championship`:E(nm(g.d));
const nowCard=z=>{const g=z.live||z.next;if(!g)return`<div class="card"><div class="k"><b>Field ${z.f}</b></div><div class="tm">All games finished</div></div>`;
 const nx=z.live&&z.next;return`<div class="card${z.live?' on':''}"><div class="k"><b>Field ${z.f}: ${z.live?'playing now':'up next, '+E(g.t)}</b><span>${ini(g)}</span></div><div class="tm">${E(g.a)} <i>vs</i> ${E(g.b)}</div>${nx?`<div class="nx">Up next, ${E(nx.t)}${nx.F?`, ${E(nm(nx.d))} final`:''}: <b>${E(nx.a)} vs ${E(nx.b)}</b></div>`:''}</div>`};
const stand=(d,o,h)=>{const c=o.fn?2:1,any=o.T.some(s=>s.g);
 return(o.ch?`<div class="msg">Champion: ${E(o.ch)}</div>`:o.pk?`<div class="msg y">Level after all tie-breaks. Penalty kicks decide: ${E(o.pk.join(', '))}</div>`:'')
 +`<table><thead><tr><th></th><th class="n">Team</th>${['GP','W','T','L','GF','GA','GD'].map(x=>`<th>${x}</th>`).join('')}<th>PTS</th></tr></thead><tbody>`
 +o.T.map(s=>`<tr class="${any&&s.r<=c?'q':''}"><td class="r">${any?s.r:''}</td><td class="n">${E(s.n)}</td><td>${s.g}</td><td>${s.w}</td><td>${s.t}</td><td>${s.l}</td><td>${s.f}</td><td>${s.a}</td><td>${s.d>0?'+':''}${s.d}</td><td class="p">${s.p}</td></tr>`).join('')
 +`</tbody></table><p class="s">${o.fn?'Top two play for the championship.':'Best record wins the division.'} GD counts up to 5 goals per game.</p>`};
const games=(o,tv)=>o.gs.map(g=>{const f=done(g),u=f?(g.x-g.y||(g.p??0)-(g.q??0)):0,pk=f&&g.p!=null&&g.q!=null,S=g.s==='L'?'Now':g.s==='W'?'Score soon':'';
 const lab=`<small>Field ${E(g.f)}${g.F?', Final':''}</small>`;
 return tv&&o.gs.length>7?`<div class="gm ${g.s}"><div class="tt">${E(g.t)}</div><div class="n one"><span class="${u<0?'lo':''}">${E(g.a)}</span> <small style="display:inline">vs</small> <span class="${u>0?'lo':''}">${E(g.b)}</span></div>${f?`<div class="sc">${g.x}-${g.y}</div>`:`<div class="st">${S||'Field '+E(g.f)}</div>`}</div>`
 :`<div class="gm ${g.s}"><div class="tt">${E(g.t)}${lab}</div><div class="n"><div class="${u<0?'lo':''}">${E(g.a)}</div><div class="${u>0?'lo':''}">${E(g.b)}</div></div>${f?`<div class="sc"><div>${g.x}${pk?` (${g.p})`:''}</div><div>${g.y}${pk?` (${g.q})`:''}</div></div>`:`<div class="st">${S}</div>`}</div>`}).join('');
const upd=()=>(at?'Updated '+HM(at):'')+(bad>2?'. Reconnecting…':'');
const INFO=`<div class="inf"><h2>Good to know</h2><p><b>Where:</b> Praxis Player Development Center, 5959 NW 37th St, Oklahoma City.</p><p><b>Arrive</b> 15 minutes before your first game.</p><p><b>Games</b> are two 10-minute halves with a 1-minute halftime.</p><p><b>Standings:</b> 3 points for a win, 1 for a tie. If teams are level: head-to-head, goal difference (up to 5 per game), goals scored, fewest goals conceded, then penalty kicks. A tied championship goes straight to penalty kicks.</p><p><b>Every player</b> needs a signed waiver before playing.</p><a href="/waiver">Sign the Player Waiver</a></div>`;
function draw(){if(!el)return;const tv=TV(),c=clock(),now=c.day<DAY?-1:c.day>DAY?9998:c.m;el.className=tv?'tv':'';
 if(!raw){el.innerHTML=`<div class="w"><h1>3v3 Tournament</h1><p class="s">${bad?'The schedule could not load. Trying again…':'Loading the schedule…'}</p></div>`;last='';return}
 const B=build(raw,tb,now),cur=B.fields.map(z=>z.live||z.next).find(Boolean),d=tv?DV[slide%4]:pick||(cur?cur.d:'HS East'),o=B.D[d];
 const head=tv?`<div class="hd"><img alt="Praxis Soccer Training" src="${E(W.__PXLOGO||document.querySelector('header img')?.src||'')}"><h1>Boys’ 3v3 Tournament</h1><div class="clk">${HM(c.m)}<small>praxissoccer.com/standings</small></div></div>`:'';
 const nw=`<div class="now">${B.fields.map(nowCard).join('')}</div>`;
 const body=`<div class="cols"><section><h2>${E(nm(d))} standings</h2>${stand(d,o)}</section><section><h2>${tv?'Games':'Schedule and scores'}</h2>${games(o,tv)}</section></div>`;
 const h=tv?head+nw+body:`<div class="w"><h1>Boys’ 3v3 Tournament</h1><p class="s">Sunday, December 27, 2026. ${upd()}</p>${nw}<div class="tabs">${DV.map(x=>`<button type="button" data-d="${x}" aria-pressed="${x===d}">${E(x)}</button>`).join('')}</div>${body}${INFO}</div>`;
 if(h!==last){const f=document.activeElement?.dataset?.d;el.innerHTML=last=h;if(f)el.querySelector(`[data-d="${f}"]`)?.focus()}}
async function tab(s){const c=new AbortController,k=setTimeout(()=>c.abort(),12e3);try{const r=await fetch(`https://docs.google.com/spreadsheets/d/${ID}/gviz/tq?tqx=out:json&headers=1&sheet=${s}&_=${Date.now()}`,{cache:'no-store',credentials:'omit',signal:c.signal}),t=await r.text(),j=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1));if(!j.table)throw 0;return j.table.rows.map(r=>r.c.map(x=>x?x.v:null))}finally{clearTimeout(k)}}
async function load(){if(W.__PXDATA){raw=W.__PXDATA.g;tb=W.__PXDATA.tb||{};at=clock().m;return draw()}
 try{const[g,t]=await Promise.all([tab('Scores'),tab('Penalties').catch(()=>null)]);if(!parse(g).length)throw 0;raw=g;if(t)tb=Object.fromEntries(t.filter(r=>r[0]).map(r=>[String(r[0]).trim(),r[1]]));at=clock().m;bad=0;try{localStorage.pxb=JSON.stringify([raw,tb])}catch{}}
 catch{bad++;if(!raw)try{[raw,tb]=JSON.parse(localStorage.pxb)}catch{}}draw()}
const here=()=>W.__PXDATA||/^\/standings\/?$/.test(location.pathname);
let busy=0;const poll=async()=>{if(here()&&!document.hidden&&!busy){busy=1;try{await load()}finally{busy=0}}};
function mount(){if(!here()){if(el){el.remove();el=null;last=''}return}
 if(el&&el.isConnected)return;if(!document.getElementById('pxbs')){const s=document.createElement('style');s.id='pxbs';s.textContent=CSS;document.head.append(s)}
 el=document.createElement('div');el.id='pxb';last='';el.onclick=e=>{const b=e.target.closest('[data-d]');if(b){pick=b.dataset.d;draw()}};
 const m=document.querySelector('main');TV()||!m?document.body.append(el):m.prepend(el);draw();poll()}
mount();setInterval(mount,1e3);setInterval(poll,15e3);setInterval(draw,5e3);setInterval(()=>{if(TV()){slide++;draw()}},14e3);
document.addEventListener('visibilitychange',poll);
})();
