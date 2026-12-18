/* eslint-disable */
// @ts-nocheck
// Interactive behaviour of the Pallet Buffer Management page, ported from the standalone page scripts.
// It drives the server-rendered markup inside `root` and returns a cleanup that stops every
// animation loop, timer, observer and listener it started.
export function initPalletBuffer(root) {
  let disposed = false;
  const cleanups = [];
  const on = (target, type, fn, opts) => {
    target.addEventListener(type, fn, opts);
    cleanups.push(() => target.removeEventListener(type, fn, opts));
  };
  const intervals = new Set();
  const timeouts = new Set();
  const setInterval = (fn, ms) => { const id = window.setInterval(fn, ms); intervals.add(id); return id; };
  const clearInterval = (id) => { window.clearInterval(id); intervals.delete(id); };
  const setTimeout = (fn, ms) => { const id = window.setTimeout(() => { timeouts.delete(id); fn(); }, ms); timeouts.add(id); return id; };
  const clearTimeout = (id) => { window.clearTimeout(id); timeouts.delete(id); };
  const requestAnimationFrame = (fn) => window.requestAnimationFrame((t) => { if (!disposed && root.isConnected) fn(t); });
  const dispose = () => {
    disposed = true;
    intervals.forEach((id) => window.clearInterval(id));
    timeouts.forEach((id) => window.clearTimeout(id));
    cleanups.forEach((fn) => fn());
  };

// Scroll reveal and mobile CTA (was the page's first inline script)
root.classList.remove('no-js');
(function(){
  var els=root.querySelectorAll('.rv');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});}
  else{
    var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(e){io.observe(e)});
    cleanups.push(function(){io.disconnect()});
  }
  var m=document.getElementById('mcta'),hero=document.getElementById('top'),fin=document.getElementById('contact');
  function onScroll(){var y=window.scrollY,h=hero.offsetHeight*.8,f=fin.getBoundingClientRect().top<window.innerHeight;m.classList.toggle('show',y>h&&!f);}
  on(window,'scroll',onScroll,{passive:true});onScroll();
})();


/* Pallet buffer simulation, v2.
   Robots drive a one-way traffic loop with rounded corners, accelerate and brake, keep a safe following distance,
   stop at a junction, turn on the spot and reverse fork-first into slots, conveyors, docks and chargers.
   Two fixed cameras verify every slot. Units: metres and plant seconds. */
var cv=document.getElementById('bfloor'); if(!cv) return dispose;
var FONT=getComputedStyle(root).getPropertyValue('--body').trim()||'sans-serif';
var ctx=cv.getContext('2d'),wrap=document.getElementById('bWrap'),tip=document.getElementById('btip');
var W=60,H=34,SPEED=8,COMMIT=3,HI=14,LO=3,ACC=0.5,DEC=0.9,FORK=1.7;
var PI=Math.PI;
var C={floor:'#0A1A2E',grid:'rgba(143,179,217,.045)',line:'#1F3653',text:'#D3DBE3',muted:'#8FA0B2',ink:'#F2F6FA',lane:'rgba(143,179,217,.10)',laneEdge:'rgba(143,179,217,.22)',
  zone:'#E5B634',robot:'#1F6FE0',robotD:'#123F80',fork:'#AEB9C6',pallet:'#B98A57',palletD:'#7A5631',box:'#D7B184',boxE:'#9C7A50',
  EMPTY:'#93A3B3',OCCUPIED:'#3DBE76',RESERVED:'#E5B634',MISPLACED:'#F08A45',BLOCKED:'#EF6A5B',UNKNOWN:'#A98BEA',TRANSIT:'#3CC0F0'};
var LABEL={EMPTY:'Empty',OCCUPIED:'Occupied',RESERVED:'Reserved',MISPLACED:'Misplaced',BLOCKED:'Blocked',UNKNOWN:'Unknown',TRANSIT:'In transition'};
var S,running=true,visible=true,last=0,scale=1,dpr=1,compact=false;

function pad(n){return (n<10?'0':'')+n}
function clock(t){var s=Math.floor(t)+6*3600;return pad(Math.floor(s/3600)%24)+':'+pad(Math.floor(s/60)%60)+':'+pad(s%60)}
function RN(r){return 'AMR-'+pad(r.n)}
function angDiff(a,b){var d=(b-a)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return d}

/* ---------- traffic loop: aisle eastbound, east lane south, south lane west, west lane north ---------- */
var LP=[],LC=[],LZ=[],LEN=0,X0=9,X1=50,Y0=15,Y1=28,RAD=2.6;
(function(){var p=[],z=[];
  function line(a,b,c,d){var n=Math.max(2,Math.ceil(Math.hypot(c-a,d-b)/.5));for(var k=0;k<n;k++){p.push([a+(c-a)*k/n,b+(d-b)*k/n]);z.push(0);}}
  function arc(cx,cy,a0,a1){for(var k=0;k<16;k++){var a=a0+(a1-a0)*k/16;p.push([cx+RAD*Math.cos(a),cy+RAD*Math.sin(a)]);z.push(1);}}
  line(X0+RAD,Y0,X1-RAD,Y0);arc(X1-RAD,Y0+RAD,-PI/2,0);line(X1,Y0+RAD,X1,Y1-RAD);arc(X1-RAD,Y1-RAD,0,PI/2);
  line(X1-RAD,Y1,X0+RAD,Y1);arc(X0+RAD,Y1-RAD,PI/2,PI);line(X0,Y1-RAD,X0,Y0+RAD);arc(X0+RAD,Y0+RAD,PI,1.5*PI);
  p.push(p[0].slice());z.push(0);LP=p;LZ=z;LC=[0];for(var k=1;k<p.length;k++)LC.push(LC[k-1]+Math.hypot(p[k][0]-p[k-1][0],p[k][1]-p[k-1][1]));LEN=LC[LC.length-1];})();
function seg(s){s=((s%LEN)+LEN)%LEN;var lo=0,hi=LC.length-1;while(hi-lo>1){var m=(lo+hi)>>1;if(LC[m]<=s)lo=m;else hi=m;}return [lo,s]}
function at(s){var q=seg(s),k=q[0],A=LP[k],B=LP[k+1],f=(q[1]-LC[k])/((LC[k+1]-LC[k])||1e-6);return [A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,Math.atan2(B[1]-A[1],B[0]-A[0])]}
function proj(x,y){var best=0,bd=1e9;for(var k=0;k<LP.length-1;k++){var A=LP[k],B=LP[k+1],dx=B[0]-A[0],dy=B[1]-A[1],L2=dx*dx+dy*dy||1e-6,f=Math.max(0,Math.min(1,((x-A[0])*dx+(y-A[1])*dy)/L2)),px=A[0]+dx*f,py=A[1]+dy*f,d=Math.hypot(px-x,py-y);if(d<bd){bd=d;best=LC[k]+Math.sqrt(L2)*f;}}return best}
function fwd(a,b){return ((b-a)%LEN+LEN)%LEN}
function vlim(s,laden){var q=seg(s),k=q[0];var p=at(s),v;
  if(LZ[k])v=.7;else if(Math.abs(p[1]-Y0)<.2&&p[0]>12&&p[0]<48)v=1.0;else v=1.6;return laden?v*.85:v}
function vLook(s,laden){var v=9;for(var d=0;d<=7;d+=.5){var w=Math.sqrt(Math.pow(vlim(s+d,laden),2)+2*DEC*d);if(w<v)v=w;}return v}

/* ---------- world ---------- */
function sp(kind,name,jx,jy,ex,ey,face,ref){var o={kind:kind,name:name,jx:jx,jy:jy,ex:ex,ey:ey,face:face,ref:ref,owner:null};o.js=proj(jx,jy);o.lh=at(o.js)[2];return o}
function reset(){
  S={t:0,pn:0,moves:[],slots:[],robots:[],ex:[],feed:[],flip:false,wm:'Normal',
    cams:[{x0:14,x1:30,ok:true,until:0},{x0:30,x1:46,ok:true,until:0}]};
  S.st=[{name:'Inbound 1',y:19.5,q:1,items:[4.6],timer:20,claim:0},{name:'Inbound 2',y:24.5,q:0,items:[],timer:45,claim:0}];
  S.dk=[{name:'Dock 1',y:18.6,n:3,cap:10,away:0,req:0,inflight:0,timer:25},{name:'Dock 2',y:24.4,n:6,cap:10,away:0,req:0,inflight:0,timer:50}];
  S.st.forEach(function(st){st.sp=sp('station',st.name,X0,st.y,4.6+FORK,st.y,0,st);});
  S.dk.forEach(function(d){d.sp=sp('dock',d.name,X1,d.y,55.3-FORK,d.y,PI,d);});
  S.parks=[];for(var p=0;p<8;p++){var px=15+p*4.2;S.parks.push(sp('park','Charger '+(p+1),px,Y1,px,Y1+2.8,-PI/2,null));}
  for(var i=0;i<16;i++){var row=i<8?0:1,col=i%8,x=16+col*4,y=row?21.5:8.5;
    var s={i:i,id:'D06-'+pad(i+1),x:x,y:y,col:col,phys:'none',com:'EMPTY',pend:0,res:null,busy:false,wms:null,arr:0};
    s.sp=sp('slot',s.id,x,Y0,x,row?y-FORK:y+FORK,row?-PI/2:PI/2,s);S.slots.push(s);}
  [0,1,2,8,9,10,4,12].forEach(function(k,j){var s=S.slots[k];s.phys='pallet';s.com='OCCUPIED';s.wms=pid();s.arr=-900+j*70});
  for(var r=0;r<4;r++)addRobot(true);
  log('Fleet manager online. Cameras 1 and 2 streaming zone D06.','info');
  renderTiles(true);
}
function pid(){S.pn++;return 'P-'+(1000+S.pn)}
function addRobot(quiet){var n=S.robots.length;if(n>=8)return;var pk=S.parks[n];
  var r={n:n+1,x:pk.ex,y:pk.ey,h:pk.face,mode:'parked',park:pk,s:0,v:0,goal:null,steps:[],task:null,stage:0,carry:null,lift:0,
    soc:62+Math.round(Math.random()*33),occ:false,occS:0,msg:'Charging',hold:0,holdLogged:false,claimed:false,skip:0,low:false};
  r.cur=pk;pk.owner=r;S.robots.push(r);if(!quiet)log(RN(r)+' joined the fleet.','info');
  var b=document.getElementById('bBots');if(b)b.textContent=S.robots.length;}
var feedDirty=true;
function log(m,k){S.feed.unshift({t:S.t,m:m,k:k||'info'});if(S.feed.length>40)S.feed.pop();feedDirty=true}

/* ---------- slot logic ---------- */
function camOk(s){return (s.col<4?S.cams[0]:S.cams[1]).ok}
function exOn(s){return S.ex.some(function(e){return e.slot===s})}
function shown(s){if(!camOk(s))return 'UNKNOWN';if(s.busy||s.pend>.25)return 'TRANSIT';if(s.res&&(s.com==='EMPTY'||s.com==='OCCUPIED'))return 'RESERVED';return s.com}
function occCount(){return S.slots.filter(function(s){return (s.com!=='EMPTY'&&s.com!=='BLOCKED')||s.res==='drop'}).length}
function pickable(s){return camOk(s)&&s.com==='OCCUPIED'&&s.phys==='pallet'&&s.wms&&!s.res&&!s.busy&&!exOn(s)}
function droppable(s){return camOk(s)&&s.com==='EMPTY'&&s.phys==='none'&&!s.res&&!s.busy&&!s.wms&&!exOn(s)}

/* ---------- dispatch ---------- */
function freeRobots(){return S.robots.filter(function(r){return !r.task&&!r.low&&r.soc>=30&&(r.mode==='parked'||r.mode==='loop')})}
function costTo(r,js){return r.mode==='parked'?fwd(r.park.js,js)+12:fwd(r.s,js)}
function nearest(js){var best=null,bc=1e9;freeRobots().forEach(function(r){var c=costTo(r,js);if(c<bc){bc=c;best=r}});return best}
function assign(r,task){r.task=task;r.stage=1;
  if(r.mode==='parked'){r.mode='man';r.cur=r.park;r.msg='Leaving charger';r.steps=[{k:'out'},{k:'rot',a:r.park.lh},{k:'join'}];}
  else if(r.goal&&r.goal.kind==='park'){r.goal.owner=null;}
  r.goal=task.a;r.claimed=task.a.kind==='slot';}
function dispOut(){S.dk.forEach(function(d){if(!d.req)return;
  var c=S.slots.filter(pickable).sort(function(a,b){return a.arr-b.arr})[0];if(!c)return;
  var r=nearest(c.sp.js);if(!r)return;d.req--;d.inflight++;c.res='pick';c.sp.owner=r;
  assign(r,{type:'out',a:c.sp,b:d.sp,slot:c,dock:d});
  log(c.id+' reserved for pick (oldest pallet, FIFO). '+RN(r)+' assigned for '+d.name+'.','info');});}
function dispIn(){var order=S.st.slice().sort(function(a,b){return (b.q-b.claim)-(a.q-a.claim)||(a.lastAt||0)-(b.lastAt||0)});order.forEach(function(st){if(st.q<=st.claim)return;if(S.robots.some(function(q){return q.task&&q.task.type==='in'&&q.stage===1&&q.task.st===st}))return;if(occCount()>=HI)return;
  var c=S.slots.filter(droppable).sort(function(a,b){return fwd(st.sp.js,a.sp.js)-fwd(st.sp.js,b.sp.js)})[0];if(!c)return;
  var r=nearest(st.sp.js);if(!r)return;st.claim++;st.lastAt=S.t;c.res='drop';c.sp.owner=r;
  assign(r,{type:'in',a:st.sp,b:c.sp,slot:c,st:st});
  log(c.id+' reserved for drop (nearest free slot). '+RN(r)+' sent to '+st.name+'.','info');});}
function dispatch(){S.flip=!S.flip;var inFirst=S.wm==='Low'||(S.wm==='Normal'&&S.flip);if(inFirst){dispIn();dispOut();}else{dispOut();dispIn();}}
function sendHome(r){var best=null,bd=1e9;S.parks.forEach(function(p){if(p.owner)return;var d=fwd(r.s,p.js);if(d<bd){bd=d;best=p}});
  if(best){best.owner=r;r.goal=best;r.claimed=true;r.msg=r.low?'Low battery, driving to charger':'Returning to charger';}else{r.goal=null;r.msg='Circulating';}}

/* ---------- motion ---------- */
function spurOpen(o){if(o.kind==='dock'&&o.ref.away>0)return false;return !o.owner||o.owner===null}
function loopStep(r,dt){
  var g=r.goal,dT=g&&!r.skip?fwd(r.s,g.js):1e9;
  var gap=1e9,lead=null;
  S.robots.forEach(function(o){if(o===r)return;var os=null;if(o.mode==='loop')os=o.s;else if(o.occ)os=o.occS;if(os===null)return;
    var ds=fwd(r.s,os);if(ds>.01&&ds<gap){gap=ds;lead=o}});
  var waiting=false;
  if(g&&!r.claimed&&!r.skip&&dT<12&&gap>dT){ if(spurOpen(g)){g.owner=r;r.claimed=true;}
    else if(dT>=8.5){waiting=true;dT=dT-8.6;if(!r.waitLogged){r.waitLogged=true;log(RN(r)+' waiting before '+g.name+(g.kind==='dock'&&g.ref.away>0?': trailer being changed.':': '+(g.owner?RN(g.owner)+' is in the bay.':'bay busy.')),'info');}}
    else{r.skip=7;dT=1e9;}}
  var va=vLook(r.s,!!r.carry),vg=Math.sqrt(2*DEC*Math.max(0,gap-3.4)),vt=Math.sqrt(2*DEC*Math.max(0,dT));
  var vA=Math.min(va,vg,vt);
  var dv=vA-r.v;r.v+=dv>0?Math.min(dv,ACC*dt):Math.max(dv,-1.8*dt);if(r.v<0)r.v=0;
  var step=Math.min(r.v*dt,dT,Math.max(0,gap-3.0));
  r.s=(r.s+step)%LEN;var p=at(r.s);r.x=p[0];r.y=p[1];r.h=p[2];
  if(r.skip){r.skip-=step;if(r.skip<=0)r.skip=0;}
  r.field=vg<va&&vg<vt?(r.v<.05?'stop':'slow'):'go';
  if(r.field==='stop'&&lead){r.hold+=dt;r.msg='Holding for '+RN(lead);
    if(r.hold>6&&!r.holdLogged){r.holdLogged=true;log(RN(r)+' holding: '+RN(lead)+(lead.mode==='man'?' is manoeuvring at '+(lead.goal?lead.goal.name:'a junction'):' ahead')+'.','info');}}
  else if(waiting){r.msg='Waiting for '+g.name+' to clear';r.field='stop';}
  else{r.hold=0;r.holdLogged=false;if(g&&!r.skip)r.msg=(r.carry?'Carrying '+r.carry+' to ':'Driving to ')+g.name;}
  if(g&&!r.skip&&r.claimed&&dT-step<.03&&r.v<.3){r.s=g.js;r.v=0;r.waitLogged=false;startMan(r);}
}
function startMan(r){var g=r.goal;r.cur=g;if(g.kind==='park')r.park=g;r.mode='man';r.occ=true;r.occS=g.js;r.field='go';
  var steps=[{k:'rot',a:g.face},{k:'rev'}];
  if(g.kind==='park')steps.push({k:'park'});else steps.push({k:'act'},{k:'out'},{k:'rot',a:g.lh},{k:'join'});
  r.steps=steps;}
function manStep(r,dt){var st=r.steps[0],g=r.goal;if(!st)return;
  if(st.k==='rot'){var d=angDiff(r.h,st.a),w=1.1*dt;r.msg='Turning';if(Math.abs(d)<=w){r.h=st.a;r.steps.shift();}else r.h+=Math.sign(d)*w;return;}
  if(st.k==='rev'){var tx=g.ex,ty=g.ey,dx=tx-r.x,dy=ty-r.y,d=Math.hypot(dx,dy);
    if(!st.init){st.init=1;st.v=0;if(g.kind==='slot')g.ref.busy=true;}
    r.msg='Reversing into '+g.name;var vt=Math.min(.45,Math.sqrt(2*.6*d));st.v+=Math.max(-1*dt,Math.min(ACC*dt,vt-st.v));var m=Math.min(d,st.v*dt);
    if(d>1e-4){r.x+=dx/d*m;r.y+=dy/d*m;}
    if(Math.hypot(r.x-g.jx,r.y-g.jy)>2.2)r.occ=false;
    if(d-m<.01){r.x=tx;r.y=ty;r.steps.shift();}return;}
  if(st.k==='act'){if(!st.init){if(!r.carry&&g.kind==='station'&&!(g.ref.items[0]>=4.5)){r.msg='Waiting for pallet on conveyor';return;}st.init=1;st.t=0;st.pick=!r.carry;actStart(r,st.pick);}
    st.t+=dt;r.lift=st.pick?Math.min(1,st.t/3.5):Math.max(0,1-st.t/3.5);r.msg=st.pick?'Lifting pallet':'Lowering pallet';
    if(st.t>=3.5){actEnd(r,st.pick);r.steps.shift();}return;}
  if(st.k==='park'){r.mode='parked';r.occ=false;r.goal=null;r.steps=[];r.v=0;r.msg='Charging';return;}
  if(st.k==='out'){var J=r.cur;
    if(!st.go){var clear=S.robots.every(function(q){if(q===r)return true;
        if(q.mode==='loop'){if(fwd(q.s,J.js)<8||fwd(J.js,q.s)<3.4)return false;}
        if(q.occ&&Math.min(fwd(q.occS,J.js),fwd(J.js,q.occS))<3.4)return false;return true;});
      if(!clear){r.msg='Waiting to merge into traffic';return;}st.go=1;st.v=0;r.occ=true;r.occS=J.js;}
    var dx=J.jx-r.x,dy=J.jy-r.y,d=Math.hypot(dx,dy);r.msg='Pulling out';var vt=Math.min(.7,Math.sqrt(2*.6*d));st.v+=Math.max(-1*dt,Math.min(ACC*dt,vt-st.v));var m=Math.min(d,st.v*dt);
    if(d>1e-4){r.x+=dx/d*m;r.y+=dy/d*m;}
    if(d-m<.01){r.x=J.jx;r.y=J.jy;r.steps.shift();if(J.kind==='slot')J.ref.busy=false;if(J.owner===r)J.owner=null;}return;}
  if(st.k==='join'){r.mode='loop';r.s=r.cur.js;r.v=0;r.occ=false;r.steps=[];r.skip=0;if(r.cur.kind==='park'){r.claimed=r.goal&&r.goal.kind==='slot';return;}r.claimed=false;afterJoin(r);return;}
}
function actStart(r,pick){var g=r.goal,t=r.task;
  if(!pick)return;
  if(g.kind==='station'){var st=g.ref;st.q--;st.claim--;st.items.shift();r.carry=pid();}
  else if(g.kind==='slot'){var s=g.ref;s.phys='none';r.carry=s.wms;}}
function actEnd(r,pick){var g=r.goal;
  if(pick){return;}
  if(g.kind==='slot'){var s=g.ref;s.phys='pallet';s.wms=r.carry;s.arr=S.t;}
  else if(g.kind==='dock'){var d=g.ref;d.n++;d.inflight--;S.moves.push(S.t);log(r.carry+' loaded into the trailer at '+d.name+' by '+RN(r)+' ('+d.n+'/'+d.cap+').','ok');
    if(d.n>=d.cap){d.away=70;log('Trailer at '+d.name+' full ('+d.cap+' pallets). Departing, next trailer due shortly.','info');}}
  r.carry=null;}
function afterJoin(r){var t=r.task;
  if(t&&r.stage===1){r.stage=2;
    if(t.type==='out'){var best=t.dock,bs=1e9;S.dk.forEach(function(d){if(d.away>0)return;var load=S.robots.filter(function(q){return q!==r&&q.task&&q.task.type==='out'&&q.stage===2&&q.task.dock===d}).length+(d.sp.owner?1:0);
        var sc=load*100+fwd(r.s,d.sp.js)*.1;if(sc<bs){bs=sc;best=d}});
      if(best!==t.dock){t.dock.inflight--;best.inflight++;log(RN(r)+' re-routed to '+best.name+' ('+(t.dock.away>0?'trailer change at '+t.dock.name:t.dock.name+' busy')+').','info');t.dock=best;t.b=best.sp;}}
    r.goal=t.b;r.claimed=t.b.kind==='slot';return;}
  r.task=null;r.stage=0;
  if(r.soc<25&&!r.low){r.low=true;log(RN(r)+' battery at '+Math.round(r.soc)+'%. Going to charge, out of service until 60%.','warn');}
  sendHome(r);}

/* ---------- vision and exceptions ---------- */
function vision(dt){S.slots.forEach(function(s){if(!camOk(s)||s.busy){s.pend=0;return;}
  var d={none:'EMPTY',pallet:'OCCUPIED',phantom:'OCCUPIED',skew:'MISPLACED',object:'BLOCKED'}[s.phys];
  if(d!==s.com){s.pend+=dt;if(s.pend>=COMMIT){var f=s.com;s.com=d;s.pend=0;commit(s,f);}}else s.pend=0;});}
function raise(s,kind,sev,msg,res,after,fix){S.ex.push({slot:s,kind:kind,sev:sev,act:msg,until:S.t+after,res:res,fix:fix});log(kind+' at '+s.id+': '+msg,sev)}
function commit(s){
  if(s.com==='OCCUPIED'&&s.res==='drop'){s.res=null;S.moves.push(S.t);log(s.id+' OCCUPIED, verified by camera. Move closed.','ok');}
  else if(s.com==='OCCUPIED'&&!s.wms&&s.phys==='phantom')raise(s,'Phantom pallet','warn','pallet seen with no WMS move. Held, no pick dispatched.','Identity resolved by operations.',170,function(){s.phys='pallet';s.wms=pid();s.arr=S.t;});
  else if(s.com==='EMPTY'&&s.res==='pick'){s.res=null;s.wms=null;log(s.id+' reads EMPTY after pick. Slot free.','ok');}
  else if(s.com==='EMPTY'&&s.wms&&!s.res)raise(s,'Missing pallet','bad','WMS expected '+s.wms+', camera reads EMPTY. Tasks suspended, re-scan triggered.','Inventory reconciled, record cleared.',150,function(){s.wms=null;});
  else if(s.com==='MISPLACED')raise(s,'Misplaced','warn','outside tolerance. AMR pick blocked, correction task raised.','Pallet repositioned.',170,function(){s.phys='pallet';});
  else if(s.com==='BLOCKED')raise(s,'Obstructed','bad','non-pallet object. Slot removed from allocation.','Object cleared.',150,function(){s.phys='none';});
}
function pickRand(f){var a=S.slots.filter(f);return a.length?a[Math.floor(Math.random()*a.length)]:null}
var ACT={
  skew:function(){var s=pickRand(pickable);if(s)s.phys='skew';else log('No idle pallet to disturb right now.','info');},
  object:function(){var s=pickRand(droppable);if(s)s.phys='object';else log('No free slot right now.','info');},
  remove:function(){var s=pickRand(pickable);if(s)s.phys='none';else log('No idle pallet to remove right now.','info');},
  phantom:function(){var s=pickRand(droppable);if(s)s.phys='phantom';else log('No free slot right now.','info');},
  cam:function(){var c=S.cams[1];if(!c.ok)return;c.ok=false;c.until=S.t+190;
    S.ex.push({slot:{id:'Camera 2'},kind:'Sensor fault',sev:'bad',act:'Slots 05–08 and 13–16 not allocatable. Maintenance alerted.',until:S.t+190,res:'Maintenance done.',fix:function(){}});
    log('Sensor fault: Camera 2 offline. Slots 05–08 and 13–16 UNKNOWN, not allocatable. Maintenance alerted.','bad');}
};

/* ---------- tick ---------- */
function tick(dt){S.t+=dt;var low=S.wm==='Low';
  S.st.forEach(function(st){st.timer-=dt*(low?1.5:1);if(st.timer<=0){st.timer=58+Math.random()*16;if(st.q<3){st.q++;st.items.push(-1.2);}}
    st.items.forEach(function(x,k){var tx=4.6-k*1.6;st.items[k]=Math.min(tx,x+.6*dt);});});
  var swing=1-.5*Math.sin(S.t/420);
  S.dk.forEach(function(d){
    if(d.away>0){d.away-=dt;if(d.away<=0){d.away=0;d.n=0;log('New trailer docked at '+d.name+'.','info');}return;}
    d.timer-=dt*swing;if(d.timer<=0){d.timer=58+Math.random()*16;if(d.req<2&&d.n+d.inflight+d.req<d.cap)d.req++;}});
  S.cams.forEach(function(c,i){if(!c.ok&&S.t>=c.until){c.ok=true;log('Camera '+(i+1)+' back online. Slots re-verified.','ok');}});
  S.ex=S.ex.filter(function(e){if(S.t>=e.until){e.fix();log(e.kind+' at '+e.slot.id+' resolved. '+e.res,'ok');return false;}return true;});
  vision(dt);dispatch();
  S.robots.forEach(function(r){
    if(r.mode==='loop')loopStep(r,dt);else if(r.mode==='man')manStep(r,dt);
    var moving=(r.mode==='loop'&&r.v>.05)||(r.mode==='man'&&r.steps[0]&&r.steps[0].k!=='out');
    if(r.mode==='parked'){r.soc=Math.min(100,r.soc+.12*dt);if(r.low&&r.soc>=60){r.low=false;log(RN(r)+' charged to 60%. Back in service.','ok');}r.msg=r.soc>=99.5?'Parked, fully charged':'Charging';}
    else r.soc=Math.max(3,r.soc-(moving?(r.carry?.028:.022):.005)*dt);
  });
  var occ=occCount(),avail=S.slots.filter(pickable).length,wm=occ>=HI?'High':(avail<=LO?'Low':'Normal');
  if(wm!==S.wm){if(wm==='High')log('High watermark ('+occ+'/16). Upstream conveyors held.','warn');else if(wm==='Low')log('Low watermark. Replenishment requested from upstream.','warn');else log('Buffer back in its normal band.','info');S.wm=wm;}
}

/* ---------- drawing ---------- */
function resize(){var w=wrap.clientWidth;compact=w<560;dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(w*dpr);cv.height=Math.round(w*H/W*dpr);cv.style.height=(w*H/W)+'px';scale=cv.width/W}
function P(x,y){return [x*scale,y*scale]}
function R(x,y,w,h){ctx.fillRect(x*scale,y*scale,w*scale,h*scale)}
function SR(x,y,w,h){ctx.strokeRect(x*scale,y*scale,w*scale,h*scale)}
function T(t,x,y,sz,col,al,wt){ctx.font=(wt||600)+' '+Math.max(9*dpr,sz*scale)+'px '+FONT;ctx.fillStyle=col;ctx.textAlign=al||'left';ctx.textBaseline='middle';ctx.fillText(t,x*scale,y*scale)}
function pallet(x,y,h,lift,skewed){ctx.save();ctx.translate(x*scale,y*scale);ctx.rotate(h);var L=1.45*scale,Wd=1.25*scale;
  if(lift>0){ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(-L/2+lift*.12*scale,-Wd/2+lift*.16*scale,L,Wd);}
  ctx.fillStyle=C.pallet;ctx.fillRect(-L/2,-Wd/2,L,Wd);
  var bw=L*.46,bh=Wd*.45;ctx.fillStyle=C.box;ctx.strokeStyle=C.boxE;ctx.lineWidth=Math.max(1,scale*.05);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(o){var bx=o[0]*L*.24-bw/2,by=o[1]*Wd*.24-bh/2;ctx.fillRect(bx,by,bw,bh);ctx.strokeRect(bx,by,bw,bh);});
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=Math.max(1,scale*.04);ctx.beginPath();ctx.moveTo(-L/2,0);ctx.lineTo(L/2,0);ctx.stroke();
  ctx.restore();}
function robot(r){var x=r.x*scale,y=r.y*scale;ctx.save();ctx.translate(x,y);ctx.rotate(r.h);var s=scale;
  // safety field
  var rev=r.mode==='man'&&r.steps[0]&&r.steps[0].k==='rev',mov=(r.mode==='loop'&&r.v>.05)||rev||(r.mode==='man'&&r.steps[0]&&r.steps[0].k==='out'&&r.steps[0].go);
  if(mov||r.field==='stop'){var fl=(rev?.6:1.1+r.v*1.4)*s,fc=r.field==='stop'?'rgba(239,106,91,.22)':r.field==='slow'?'rgba(229,182,52,.20)':'rgba(61,190,118,.13)';
    ctx.fillStyle=fc;ctx.beginPath();if(rev){ctx.moveTo(-2.45*s,-.6*s);ctx.lineTo(-2.45*s-fl,-.75*s);ctx.lineTo(-2.45*s-fl,.75*s);ctx.lineTo(-2.45*s,.6*s);}
    else{ctx.moveTo(.95*s,-.55*s);ctx.lineTo(.95*s+fl,-.8*s);ctx.lineTo(.95*s+fl,.8*s);ctx.lineTo(.95*s,.55*s);}ctx.closePath();ctx.fill();}
  // forks
  ctx.fillStyle=r.lift>0?'#D2DAE3':C.fork;ctx.fillRect(-2.45*s,-.42*s,1.55*s,.16*s);ctx.fillRect(-2.45*s,.26*s,1.55*s,.16*s);
  ctx.restore();
  if(r.carry)pallet(r.x-Math.cos(r.h)*FORK,r.y-Math.sin(r.h)*FORK,r.h,r.lift);
  ctx.save();ctx.translate(x,y);ctx.rotate(r.h);
  // mast and body
  ctx.fillStyle='#2A3542';ctx.fillRect(-1.05*s,-.55*s,.22*s,1.1*s);
  ctx.fillStyle=C.robot;ctx.beginPath();var bx=-.85*s,by=-.55*s,bw=1.8*s,bh=1.1*s,rr=.18*s;ctx.moveTo(bx+rr,by);ctx.lineTo(bx+bw-rr,by);ctx.quadraticCurveTo(bx+bw,by,bx+bw,by+rr);ctx.lineTo(bx+bw,by+bh-rr);ctx.quadraticCurveTo(bx+bw,by+bh,bx+bw-rr,by+bh);ctx.lineTo(bx+rr,by+bh);ctx.quadraticCurveTo(bx,by+bh,bx,by+bh-rr);ctx.lineTo(bx,by+rr);ctx.quadraticCurveTo(bx,by,bx+rr,by);ctx.fill();
  ctx.fillStyle=C.robotD;ctx.fillRect(-.85*s,-.55*s,.55*s,1.1*s);
  ctx.fillStyle='#0B1220';ctx.beginPath();ctx.arc(.55*s,0,.2*s,0,7);ctx.fill();
  var bc=r.mode==='parked'?(r.soc<99.5?'#3DBE76':'#7DB8FF'):(r.field==='stop'||(r.steps[0]&&r.steps[0].k==='out'&&!r.steps[0].go)?'#F3B23A':'#7DB8FF');
  ctx.fillStyle=bc;ctx.beginPath();ctx.arc(-.05*s,-.32*s,.12*s,0,7);ctx.fill();
  ctx.restore();
  T(String(r.n),r.x+Math.cos(r.h)*.15,r.y+Math.sin(r.h)*.15+.12,.62,'#fff','center',800);
}
function draw(){
  ctx.fillStyle=C.floor;ctx.fillRect(0,0,cv.width,cv.height);
  ctx.fillStyle=C.grid;for(var gx=0;gx<W;gx+=2)R(gx,0,.05,H);for(var gy=0;gy<H;gy+=2)R(0,gy,W,.05);
  // traffic loop
  ctx.strokeStyle=C.lane;ctx.lineWidth=2.0*scale;ctx.lineJoin='round';ctx.beginPath();LP.forEach(function(p,k){var q=P(p[0],p[1]);if(k)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1]);});ctx.stroke();
  ctx.strokeStyle=C.laneEdge;ctx.lineWidth=Math.max(1,.06*scale);ctx.setLineDash([.5*scale,.7*scale]);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='rgba(143,179,217,.35)';for(var s=6;s<LEN;s+=9){var a=at(s),q=P(a[0],a[1]);ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(a[2]);ctx.beginPath();ctx.moveTo(.45*scale,0);ctx.lineTo(-.3*scale,-.35*scale);ctx.lineTo(-.3*scale,.35*scale);ctx.closePath();ctx.fill();ctx.restore();}
  // camera coverage
  S.cams.forEach(function(c,i){ctx.fillStyle=c.ok?'rgba(60,192,240,.06)':'rgba(239,106,91,.10)';R(c.x0,5,c.x1-c.x0,20);
    var mx=(c.x0+c.x1)/2;ctx.fillStyle=c.ok?C.TRANSIT:C.BLOCKED;R(mx-.5,2.8,1,.7);
    T((compact?'Cam ':'Camera ')+(i+1)+(c.ok?'':(compact?' OFF':' · OFFLINE')),mx+.9,3.15,.78,c.ok?C.TRANSIT:C.BLOCKED,'left',700);});
  ctx.strokeStyle=C.zone;ctx.lineWidth=scale*.12;SR(14,5,32,20);
  if(!compact)T('ZONE D06 · PALLET BUFFER',14.1,4.3,.72,C.zone,'left',700);
  // slots
  S.slots.forEach(function(s){var st=shown(s),col=C[st],x=s.x-1.0,y=s.y-1.2;
    ctx.fillStyle=col+'1F';R(x,y,2.0,2.4);ctx.strokeStyle=col;ctx.lineWidth=scale*(st==='RESERVED'||st==='TRANSIT'?.14:.1);
    if(st==='TRANSIT')ctx.setLineDash([scale*.35,scale*.25]);SR(x,y,2.0,2.4);ctx.setLineDash([]);
    if(s.phys==='pallet'||s.phys==='phantom')pallet(s.x,s.y,PI/2,0);
    if(s.phys==='skew')pallet(s.x+.45,s.y-.35,PI/2+.42,0);
    if(s.phys==='object'){ctx.fillStyle='#9AA7B4';ctx.beginPath();var o=[[-.7,.4],[-.1,-.6],[.8,-.15],[.35,.7]];o.forEach(function(q,k){var z=P(s.x+q[0],s.y+q[1]);if(k)ctx.lineTo(z[0],z[1]);else ctx.moveTo(z[0],z[1]);});ctx.closePath();ctx.fill();}
    if(s.phys==='phantom'&&!s.wms){ctx.fillStyle=C.RESERVED;ctx.beginPath();ctx.arc((s.x+.85)*scale,(s.y-1.05)*scale,.45*scale,0,7);ctx.fill();T('?',s.x+.85,s.y-1.03,.65,'#1a1a1a','center',800);}
    if(!compact)T(s.id.slice(4),s.x,s.y+(s.y<15?-1.8:1.8),.62,C.muted,'center',600);});
  // inbound conveyors
  S.st.forEach(function(st){ctx.fillStyle='#16304E';R(0,st.y-.9,5.5,1.8);ctx.fillStyle='rgba(143,179,217,.28)';for(var k=0;k<12;k++)R(k*.46,st.y-.9,.06,1.8);
    st.items.forEach(function(x){pallet(x,st.y,0,0)});
    T(compact?st.name.replace('Inbound ','In '):st.name,.2,st.y-1.55,.7,C.text,'left',700);
    if(S.wm==='High'&&st.q)T('HELD',.2,st.y+1.55,.62,C.RESERVED,'left',700);});
  // docks and trailers
  S.dk.forEach(function(d){ctx.fillStyle='#5E6B78';R(55.6,d.y-1.7,.15,3.4);
    if(d.away<=0){ctx.fillStyle='#16304E';R(55.9,d.y-1.5,4.1,3);ctx.strokeStyle=C.line;ctx.lineWidth=scale*.08;SR(55.9,d.y-1.5,4.1,3);
      for(var k=0;k<d.cap;k++){var col=Math.floor(k/2),row=k%2;ctx.fillStyle=k<d.n?C.box:'rgba(143,179,217,.10)';R(56.1+col*.76,d.y-1.3+row*1.35,.66,1.2);}
      if(!compact)T(d.name+' · '+d.n+'/'+d.cap,59.9,d.y-2.2,.66,C.text,'right',700);else T(d.name,59.9,d.y-2.2,.66,C.text,'right',700);}
    else{T(d.name,59.9,d.y-2.2,.66,C.text,'right',700);if(!compact)T('Trailer away',59.9,d.y,.6,C.muted,'right',600);}});
  // chargers
  S.parks.forEach(function(p){ctx.strokeStyle='rgba(143,179,217,.22)';ctx.lineWidth=scale*.05;SR(p.ex-.75,Y1+1.4,1.5,3.7);ctx.fillStyle='#16304E';R(p.ex-.45,Y1+5.15,.9,.5);
    var r=p.owner,ch=r&&r.mode==='parked'&&r.soc<99.5;ctx.fillStyle=ch?'#3DBE76':'rgba(143,179,217,.35)';R(p.ex-.12,Y1+5.23,.24,.34);});
  if(!compact)T('Chargers / parking',X1+1.3,Y1+3.4,.62,C.muted,'left',600);
  S.robots.forEach(robot);
}

/* ---------- HUD ---------- */
var hudT=0,tilesEl=document.getElementById('bTiles'),feedEl=document.getElementById('bFeed');
function renderTiles(build){if(build)tilesEl.innerHTML=S.slots.map(function(s){return '<div class="btile"><b>'+s.id+'</b><span></span></div>'}).join('');
  [].forEach.call(tilesEl.children,function(el,i){var s=S.slots[i],st=shown(s);el.style.setProperty('--c',C[st]);el.lastChild.textContent=LABEL[st]+(s.phys==='phantom'&&!s.wms?' ?':'');});}
function hud(){var occ=S.slots.filter(function(s){return s.com==='OCCUPIED'||s.com==='MISPLACED'}).length;
  document.getElementById('bOcc').textContent=occ+'/16';
  var since=S.moves.filter(function(t){return t>S.t-3600}).length,rate=S.t<150?null:Math.round(since*3600/Math.min(3600,S.t));
  document.getElementById('bRate').textContent=rate==null?'–':rate;
  var eb=document.getElementById('bEx');eb.textContent=S.ex.length;eb.className='tnum'+(S.ex.length?' bad':'');
  var wm=document.getElementById('bWm');wm.textContent=S.wm;wm.className=S.wm==='Normal'?'':'warn';
  document.getElementById('bClock').textContent=clock(S.t);renderTiles(false);
  var al=document.getElementById('bAlerts');al.hidden=!S.ex.length;
  al.innerHTML=S.ex.map(function(e){return '<li class="'+e.sev+'"><b>'+e.kind+'</b><span class="where">'+e.slot.id+'</span><span class="act">'+e.act+'</span><span class="eta tnum">resolves in '+Math.ceil((e.until-S.t)/60)+' min</span></li>'}).join('');
  if(feedDirty){feedEl.innerHTML=S.feed.slice(0,6).map(function(e){return '<li class="'+e.k+'"><time>'+clock(e.t)+'</time>'+e.m+'</li>'}).join('');feedDirty=false;}}
function frame(ts){var dt=Math.min(.1,(ts-(last||ts))/1000);last=ts;
  if(running&&visible){var sim=dt*SPEED,n=Math.ceil(sim/.08);for(var k=0;k<n;k++)tick(sim/n);}
  if(visible){draw();hudT+=dt;if(hudT>.2){hud();hudT=0;}}
  requestAnimationFrame(frame);}

/* ---------- tooltips and controls ---------- */
function showTip(ev){var b=cv.getBoundingClientRect(),x=(ev.clientX-b.left)/b.width*W,y=(ev.clientY-b.top)/b.height*H,html=null;
  S.robots.forEach(function(r){if(Math.hypot(r.x-x,r.y-y)<1.4){var t=r.task;
    html='<b>'+RN(r)+'</b>'+r.msg+(t?'<span>Job: '+(t.type==='in'?t.st.name+' → '+t.slot.id:t.slot.id+' → '+t.dock.name)+'</span>':'')+(r.carry?'<span>Carrying '+r.carry+'</span>':'')+
      '<span>Battery '+Math.round(r.soc)+'%</span><span class="bat"><i style="width:'+Math.round(r.soc)+'%;background:'+(r.soc<30?'#EF6A5B':'#3DBE76')+'"></i></span>';}});
  if(!html)S.slots.forEach(function(s){if(Math.abs(s.x-x)<1.3&&Math.abs(s.y-y)<1.7){var st=shown(s);
    html='<b>'+s.id+' · '+LABEL[st]+'</b>'+(s.wms?'Pallet '+s.wms+'<span>In buffer '+Math.max(0,Math.round((S.t-s.arr)/60))+' min</span>':(s.phys==='phantom'?'Unidentified pallet':'No pallet'))+(s.res?'<span>Reserved for '+s.res+'</span>':'');}});
  if(!html){tip.hidden=true;return;}
  tip.innerHTML=html;tip.hidden=false;var px=ev.clientX-b.left,py=ev.clientY-b.top,tx=Math.min(px+14,b.width-tip.offsetWidth-6),ty=py+14;if(ty+tip.offsetHeight>b.height)ty=py-tip.offsetHeight-10;
  tip.style.left=Math.max(4,tx)+'px';tip.style.top=Math.max(4,ty)+'px';}
on(cv,'pointermove',showTip);on(cv,'pointerdown',showTip);on(cv,'pointerleave',function(){tip.hidden=true});
var pb=document.getElementById('bPause');
on(pb,'click',function(){running=!running;pb.textContent=running?'Pause':'Resume';pb.setAttribute('aria-pressed',String(!running));document.getElementById('bState').textContent=running?'Running':'Paused';document.getElementById('bConsole').classList.toggle('paused',!running);});
on(document.getElementById('bAdd'),'click',function(){addRobot(false);});
on(document.getElementById('bReset'),'click',function(){reset();document.getElementById('bBots').textContent=S.robots.length;feedDirty=true;});
[].forEach.call(root.querySelectorAll('[data-ex]'),function(b){on(b,'click',function(){ACT[b.getAttribute('data-ex')]();var h=document.getElementById('bhint');if(h)h.hidden=true;});});
if('IntersectionObserver' in window){var vio=new IntersectionObserver(function(e){visible=e[0].isIntersecting;last=0;});vio.observe(cv);cleanups.push(function(){vio.disconnect()});}
on(window,'resize',resize);
reset();resize();hud();requestAnimationFrame(frame);
setTimeout(function(){var h=document.getElementById('bhint');if(h)h.hidden=false;},7000);


  return dispose;
}
