/* eslint-disable */
// @ts-nocheck
// Interactive behaviour of the ANSCER Material Orchestration System page, ported from the standalone page script.
// It drives the server-rendered markup inside `root` and returns a cleanup that stops every
// animation loop, timer, observer and listener it started.
export function initAcs(root) {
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


const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const css=n=>getComputedStyle(root).getPropertyValue(n).trim();
let C={};
function readColors(){['--ink','--muted','--line','--blue','--blue-mid','--blue-soft','--good','--bad','--warn','--rack','--floor','--surface','--sky','--text','--drop','--chg'].forEach(k=>C[k]=css(k));}
readColors();
const ICON={
 order:'<rect x="7" y="5" width="18" height="24" rx="2"/><path d="M11 11h10M11 16h10M11 21h6"/><circle cx="25" cy="25" r="5"/><path d="M25 22v3l2 1"/>',
 material:'<path d="M5 11l11-6 11 6v12l-11 6-11-6z"/><path d="M5 11l11 6 11-6M16 17v12"/>',
 workflow:'<rect x="3" y="6" width="9" height="7" rx="1.5"/><rect x="20" y="6" width="9" height="7" rx="1.5"/><rect x="11" y="20" width="10" height="7" rx="1.5"/><path d="M12 9.5h8M24.5 13v3.5H16V20"/>',
 equipment:'<rect x="3" y="18" width="26" height="6" rx="3"/><circle cx="8" cy="21" r="1.5"/><circle cx="16" cy="21" r="1.5"/><circle cx="24" cy="21" r="1.5"/><rect x="10" y="9" width="12" height="9"/>',
 zone:'<rect x="4" y="4" width="11" height="11" rx="1.5"/><rect x="17" y="4" width="11" height="11" rx="1.5" stroke-dasharray="3 2"/><rect x="4" y="17" width="11" height="11" rx="1.5" stroke-dasharray="3 2"/><rect x="17" y="17" width="11" height="11" rx="1.5"/>',
 exception:'<path d="M16 4l13 23H3z"/><path d="M16 13v6M16 23v.5"/>',
 host:'<rect x="4" y="4" width="24" height="8" rx="2"/><rect x="4" y="20" width="24" height="8" rx="2"/><path d="M10 12v8M22 12v8"/><circle cx="9" cy="8" r="1"/><circle cx="9" cy="24" r="1"/>',
 pio:'<path d="M4 10h10M4 16h10M4 22h10"/><path d="M18 10h10M18 16h10M18 22h10"/><path d="M14 10l4 0M14 16l4 0M14 22l4 0" stroke-dasharray="1 2"/><path d="M22 4l3 3 4-5"/>',
 dash:'<rect x="3" y="5" width="26" height="18" rx="2"/><path d="M8 18l5-5 4 3 6-7"/><path d="M12 28h8M16 23v5"/>',
 analytics:'<ellipse cx="16" cy="7" rx="10" ry="3.5"/><path d="M6 7v18c0 2 4.5 3.5 10 3.5s10-1.5 10-3.5V7"/><path d="M6 16c0 2 4.5 3.5 10 3.5S26 18 26 16"/>',
 fms:'<rect x="4" y="12" width="16" height="10" rx="2"/><circle cx="8" cy="24" r="2"/><circle cx="16" cy="24" r="2"/><path d="M22 17h6M25 14l3 3-3 3"/><path d="M8 8h8"/>',
 request:'<path d="M6 5h20v16H14l-6 6v-6H6z"/><path d="M11 11h10M11 15h6"/>',
 robot:'<rect x="5" y="12" width="22" height="10" rx="2"/><circle cx="10" cy="25" r="2.5"/><circle cx="22" cy="25" r="2.5"/><rect x="9" y="7" width="14" height="5" rx="1"/>',
 route:'<circle cx="7" cy="25" r="3"/><circle cx="25" cy="7" r="3"/><path d="M10 25h8a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h8" stroke-dasharray="3 2"/>',
 check:'<circle cx="16" cy="16" r="12"/><path d="M10 16l4 4 8-9"/>',
 handover:'<rect x="3" y="14" width="12" height="8" rx="1.5"/><rect x="17" y="18" width="12" height="6" rx="1.5"/><path d="M9 10l8 4" /><path d="M14 9l3 5-5 1"/>'
};
const onVis=(el,cb,margin)=>{if(!('IntersectionObserver' in window)){cb(true);return;}const io=new IntersectionObserver(es=>es.forEach(e=>cb(e.isIntersecting)),{rootMargin:margin||'100px 0px'});io.observe(el);cleanups.push(()=>io.disconnect());};
let pageHidden=document.hidden;on(document,'visibilitychange',()=>{pageHidden=document.hidden;});
root.querySelectorAll('section,header').forEach(sec=>onVis(sec,v=>sec.classList.toggle('offscreen',!v),'0px'));
const svgI=(k,col)=>`<svg viewBox="0 0 32 32" fill="none" stroke="${col||'var(--blue)'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;

/* ---------- End-to-end flow ---------- */
const E2E=[
 {k:'request',t:'Request',s:'Host or line',d:'A material request arrives from MES, WMS, ERP or MCS, or from a line-side call button.',m:['Host Integration']},
 {k:'order',t:'Transport order',s:'Demand checked',d:'ANSCER MOS checks material availability, production demand, destination readiness and priority, then creates a transport order.',m:['Transport Order Manager','Material & Load Manager','Zone Orchestration']},
 {k:'robot',t:'Robot assigned',s:'Best capable robot',d:'The fleet core picks the best robot for the job, weighing capability, distance, battery and current workload.',m:['Fleet Management System']},
 {k:'route',t:'Route & traffic',s:'No congestion',d:'The robot gets a route. Junctions are reserved ahead of it, and deadlocks are resolved before they form.',m:['Fleet Management System','Workflow Engine']},
 {k:'equipment',t:'Equipment',s:'Doors, lifts, shuttles',d:'Doors open, lifts are called and shuttles are positioned as the robot approaches, so it never waits at a closed door.',m:['Equipment Manager']},
 {k:'handover',t:'Handover',s:'Transfer verified',d:'At the conveyor or machine, PIO Monitoring confirms the handover signals on both sides before the load counts as transferred.',m:['PIO Monitoring','Exception Management']},
 {k:'check',t:'Confirmed',s:'Host updated, logged',d:'Completion goes back to the host system, and every step is stored for traceability and performance analytics.',m:['Host Integration','Analytics & Database','Operator Dashboard']}
];
const tr=document.getElementById('e2eTrack'), prog=document.getElementById('e2eProg'), det=document.getElementById('e2eDetail');
let e2eI=0, e2eTimer=null;
E2E.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.className='e2e-step';b.setAttribute('role','tab');b.innerHTML=`<span class="dot">${svgI(s.k)}</span><b>${s.t}</b><small>${s.s}</small>`;b.onclick=()=>{setE2E(i);restartE2E();};tr.appendChild(b);});
function setE2E(i){e2eI=i;const steps=[...tr.querySelectorAll('.e2e-step')];steps.forEach((b,k)=>{b.classList.toggle('on',k===i);b.classList.toggle('past',k<i);b.setAttribute('aria-selected',k===i);});
 const narrow=matchMedia('(max-width:900px)').matches;const pct=i/(E2E.length-1);
 if(narrow){prog.style.height=`calc((100% - 40px) * ${pct})`;prog.style.width='';}else{prog.style.width=`calc(92% * ${pct})`;prog.style.height='';}
 const s=E2E[i];det.innerHTML=`<span class="n">${String(i+1).padStart(2,'0')}</span><div><h3>${s.t}</h3><p>${s.d}</p></div><div class="mods">${s.m.map(x=>`<span class="mod-chip">${x}</span>`).join('')}</div>`;}
let e2eVis=false;
function restartE2E(){clearInterval(e2eTimer);if(!reduce&&e2eVis)e2eTimer=setInterval(()=>{if(!pageHidden)setE2E((e2eI+1)%E2E.length);},3200);}
setE2E(0);onVis(tr,v=>{e2eVis=v;restartE2E();});

/* ---------- Module explorer ---------- */
const MODS=[
 {id:'tom',n:'Transport Order Manager',t:'Transportation demand',k:'order',p:['Turns material requests, production demand and host orders into transport orders','Prioritizes orders and holds them until material and destination are ready','Tracks every order from creation to confirmed completion'],w:['mlm','wf','host','fms']},
 {id:'mlm',n:'Material & Load Manager',t:'Material intelligence',k:'material',p:['Knows which material and load type is where, including storage buffers','Matches loads to robots and top modules that can carry them','Builds the traceability record for each load'],w:['tom','zone','an']},
 {id:'wf',n:'Workflow Engine',t:'Process execution',k:'workflow',p:['Runs customer-specific transport workflows and material handling rules','Configured, not coded, which keeps custom development low','Coordinates robots, equipment and operators within one process'],w:['tom','eq','exc']},
 {id:'eq',n:'Equipment Manager',t:'Equipment coordination',k:'equipment',p:['Connects production machines, conveyors, lifts, shuttles and automatic doors','Opens doors and calls lifts as robots approach','Checks that equipment is ready before a robot is sent'],w:['pio','wf','zone']},
 {id:'zone',n:'Zone Orchestration',t:'Production area rules',k:'zone',p:['Applies rules per production area: access, capacity, speed, priority','Manages buffers and staging zones between processes','Keeps areas from overfilling or starving'],w:['tom','mlm','fms']},
 {id:'exc',n:'Exception Management',t:'Process recovery',k:'exception',p:['Detects failed transfers, blocked routes and destinations that are not ready','Recovers automatically where it can, escalates to operators where it can’t','Raises and manages alarms'],w:['dash','pio','wf']},
 {id:'host',n:'Host Integration',t:'Enterprise connectivity',k:'host',p:['Connects to MES, WMS, ERP and MCS through supported interfaces','Receives requests and reports status and completion back','Keeps the fleet in step with production plans'],w:['tom','an']},
 {id:'pio',n:'PIO Monitoring',t:'Transfer verification',k:'pio',p:['Monitors the I/O handshake at every load transfer point','Marks a transfer complete only when robot and equipment both confirm','Flags timeouts and mismatches to Exception Management'],w:['eq','exc']},
 {id:'dash',n:'Operator Dashboard',t:'Operational visibility',k:'dash',p:['One live view of orders, robots, equipment and alarms','Operators act on exceptions from any browser','Floor maps with robot positions and routes'],w:['exc','an','fms']},
 {id:'an',n:'Analytics & Database',t:'Performance intelligence',k:'analytics',p:['Stores historical records for every order, load and event','Utilization, throughput and success-rate reports','Heatmaps of congestion, errors and stoppages'],w:['dash','host','mlm']}
];
const FMS={id:'fms',n:'ANSCER Fleet Management System',t:'Foundation layer',k:'fms',p:['Optimized robot allocation and route planning','Traffic coordination and deadlock resolution','Energy management with opportunistic charging','Heterogeneous fleets: AMRs, AGVs and third-party robots'],w:['tom','zone','dash']};
const byId=Object.fromEntries(MODS.concat([FMS]).map(m=>[m.id,m]));
const mg=document.getElementById('modgrid'), detail=document.getElementById('detail'), fmsBtn=document.getElementById('fmsBtn');
MODS.forEach(m=>{const b=document.createElement('button');b.type='button';b.className='mod';b.dataset.id=m.id;b.setAttribute('aria-pressed','false');b.innerHTML=`${svgI(m.k)}<span><b>${m.n}</b><small>${m.t}</small></span>`;b.onclick=()=>selMod(m.id);mg.appendChild(b);});
fmsBtn.onclick=()=>selMod('fms');
function selMod(id){const m=byId[id];
 mg.querySelectorAll('.mod').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.id===id);b.classList.toggle('rel',m.w.includes(b.dataset.id));});
 fmsBtn.setAttribute('aria-pressed',id==='fms');
 detail.innerHTML=`<div class="glyph">${svgI(m.k)}</div><div class="tagline">${m.t}</div><h3>${m.n}</h3><ul>${m.p.map(x=>`<li>${x}</li>`).join('')}</ul><div class="with-l">Works closely with</div><div class="with">${m.w.map(w=>`<span class="mod-chip">${byId[w].n}</span>`).join('')}</div>`;}
selMod('tom');

/* ---------- Hero floor simulation: integrated factory with curved routing ----------
   Plant 66 x 39.5 m. AS-RS high-bay store with stacker crane, production line (depalletiser, process, assembly,
   inspection) on carton conveyors, robotic palletiser with stretch wrapper, fleet service area.
   Robots run a one-way main loop with rounded corners, two curved bypasses and S-curve spurs into stations, wait for
   fast doors, hold before occupied stations, opportunity-charge below 75 % and park when idle.
   Closed material loop: raw pallet AS-RS -> production, empty pallet production -> palletiser, finished pallet -> AS-RS.
   Raw-material orders are pulled by production demand; the other orders are raised by the equipment. */
const XS=[0,3,6,9,12,15],YS=[0,3,6,9],W=15,H=9; // grid used by the heatmap section below
const cv=document.getElementById('floor'),hostEl=document.getElementById('heroConsole'),HC={};
function readHC(){const cs=getComputedStyle(hostEl);['--ink','--muted','--line','--blue','--blue-mid','--blue-soft','--good','--bad','--rack','--floor','--surface','--drop','--chg','--mono'].forEach(k=>HC[k]=cs.getPropertyValue(k).trim());}readHC();let cx=cv.getContext('2d');
const FW=73,FH=39.5,SPEED=12,DT=.25,K3=1.66;
/* ---- routing graph with curved geometry ---- */
const ND=[['kTL1',2,22],['kTL2',5,25],['tP01',7.5,25],['tP04',22.5,25],['tBe',32,25],['tD03',34.5,25],['tSI',38.5,25],['tAs',46,25],['tC1',49.5,25],['tC2',53.5,25],['tPK',57.5,25],['kTR1',61,25],['kTR2',64,22],['kK1',64,21],['kK2',64,16.8],['kBR1',64,13],['kBR2',61,10],
 ['bP03',53.5,10],['bAe',46,10],['bE01',43.5,10],['bSO',39.5,10],['bBs',32,10],['bD01',17.5,10],['bP02',9.5,10],['kBL1',5,10],['kBL2',2,13],
 ['dP01',11,27.2,'door','Door 1'],['dD03',38,27.2,'door','Door 2'],['dD01',14,8,'door','Door 3'],['dP02',6,8,'door','Door 4'],['dP04',26,27.2,'door','Door 5'],
 ['sP01',11,29,'st','AS-RS raw out',12,'P01'],['sD03',38,29,'st','AS-RS finished goods in',12,'D03'],['sD01',14,6.4,'st','Production raw in',15,'D01'],['sP02',6,6.4,'st','Production empty out',12,'P02'],['sE01',40,6.4,'st','Palletiser empty in',12,'E01'],['sP03',50,6.4,'st','Palletiser pallet out',12,'P03'],
 ['sP04',26,29,'st','AS-RS outbound',12,'P04'],['sSI',42,21.6,'st','Staging lane in',10,'S01'],['sSO',36,13.4,'st','Staging lane out',10,'S02'],['sK1',67.6,18,'st','Dock 1',15,'DK1'],['sK2',67.6,13.8,'st','Dock 2',15,'DK2'],
 ['sC1',53,28.4,'ch','Charger 1'],['sC2',57,28.4,'ch','Charger 2'],['sPK',61,29.4,'pk','Parking']];
const NI={},NS=ND.map((a,i)=>{NI[a[0]]=i;return{id:a[0],x:a[1],y:a[2],kind:a[3]||'way',name:a[4]||'',hand:a[5]||0,code:a[6]||'',occ:null};});
const EDEF=[],E=(a,b,t,c)=>EDEF.push([a,b,t,c]);
E('kTL1','kTL2','one',[2,22+K3,5-K3,25]);['kTL2','tP01','tP04','tBe','tD03','tSI','tAs','tC1','tC2','tPK','kTR1'].forEach((n,k,a)=>{if(k)E(a[k-1],n,'one');});
E('kTR1','kTR2','one',[61+K3,25,64,22+K3]);E('kTR2','kK1','one');E('kK1','kK2','one');E('kK2','kBR1','one');E('kBR1','kBR2','one',[64,13-K3,61+K3,10]);
['kBR2','bP03','bAe','bE01','bSO','bBs','bD01','bP02','kBL1'].forEach((n,k,a)=>{if(k)E(a[k-1],n,'one');});
E('kBL1','kBL2','one',[5-K3,10,2,13-K3]);E('kBL2','kTL1','one');
E('tAs','bAe','one',[54,25,54,10]);E('bBs','tBe','one',[24,10,24,25]);
E('tP01','dP01','single',[9.3,25,11,26.1]);E('dP01','sP01','single');E('tD03','dD03','single',[36.3,25,38,26.1]);E('dD03','sD03','single');
E('bD01','dD01','single',[15.8,10,14,9]);E('dD01','sD01','single');E('bP02','dP02','single',[7.8,10,6,9]);E('dP02','sP02','single');
E('bE01','sE01','single',[41.8,10,40,8]);E('bP03','sP03','single',[51.8,10,50,8]);
E('tP04','dP04','single',[24.3,25,26,26.1]);E('dP04','sP04','single');E('tSI','sSI','single',[40.3,25,42,23.2]);E('bSO','sSO','single',[37.8,10,36,11.8]);
E('kK1','sK1','single',[64,19.3,65.8,18]);E('kK2','sK2','single',[64,15.1,65.8,13.8]);
E('tC1','sC1','single',[51.3,25,53,26.8]);E('tC2','sC2','single',[55.3,25,57,26.8]);E('tPK','sPK','single',[59.3,25,61,27.4]);
function cub(p0,c1,c2,p3,n){const o=[];for(let k=0;k<=n;k++){const t=k/n,u=1-t;o.push([u*u*u*p0[0]+3*u*u*t*c1[0]+3*u*t*t*c2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*c1[1]+3*u*t*t*c2[1]+t*t*t*p3[1]]);}return o;}
function mkGeo(pts){const cum=[0];for(let k=1;k<pts.length;k++)cum.push(cum[k-1]+Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]));return{pts,cum,L:cum[cum.length-1]};}
function gAt(g,d){const c=g.cum,p=g.pts;let k=1;while(k<c.length-1&&c[k]<d)k++;const sg=c[k]-c[k-1]||1e-6,f=Math.max(0,Math.min(1,(d-c[k-1])/sg)),A=p[k-1],B=p[k];return[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f,Math.atan2(B[1]-A[1],B[0]-A[0])];}
const NN=NS.length,ADJ=NS.map(()=>[]),GEO={},EG=[];
EDEF.forEach(([a,b,t,c])=>{const A=NS[NI[a]],B=NS[NI[b]],pts=c?cub([A.x,A.y],[c[0],c[1]],[c[2],c[3]],[B.x,B.y],24):[[A.x,A.y],[B.x,B.y]],g=mkGeo(pts);
 GEO[NI[a]+'-'+NI[b]]=g;if(t!=='one')GEO[NI[b]+'-'+NI[a]]=mkGeo(pts.slice().reverse());EG.push([NI[a],NI[b],t,g.L]);});
const G=(a,b)=>GEO[a+'-'+b],startAng=(a,b)=>gAt(G(a,b),0)[2];
const AISLE=[NI.tAs,NI.bAe];let aisleBlocked=false;const isAisle=e=>(e[0]===AISLE[0]&&e[1]===AISLE[1]);
const DIST=[],PREV=[];
function buildG(){ADJ.forEach(a=>a.length=0);EG.forEach(e=>{if(aisleBlocked&&isAisle(e))return;ADJ[e[0]].push([e[1],e[3]]);if(e[2]!=='one')ADJ[e[1]].push([e[0],e[3]]);});DIST.length=PREV.length=0;
 for(let s0=0;s0<NN;s0++){const d=Array(NN).fill(Infinity),p=Array(NN).fill(-1),fx=Array(NN).fill(false);d[s0]=0;
  for(;;){let u=-1;for(let k=0;k<NN;k++)if(!fx[k]&&d[k]<Infinity&&(u<0||d[k]<d[u]))u=k;if(u<0)break;fx[u]=true;for(const[v,l]of ADJ[u])if(d[u]+l<d[v]){d[v]=d[u]+l;p[v]=u;}}
  DIST.push(d);PREV.push(p);}}
buildG();
const routeTo=(a,b)=>{const out=[];let c=b;while(c!==a&&c>=0){out.unshift(c);c=PREV[a][c];}return c===a?out:[];};
// station junctions (claim point) and spur nodes (released when the robot is back on the lane)
const SPURS={sP01:['tP01','dP01'],sD03:['tD03','dD03'],sD01:['bD01','dD01'],sP02:['bP02','dP02'],sE01:['bE01'],sP03:['bP03'],sP04:['tP04','dP04'],sSI:['tSI'],sSO:['bSO'],sK1:['kK1'],sK2:['kK2'],sC1:['tC1'],sC2:['tC2'],sPK:['tPK']};
for(const k in SPURS){const S=NS[NI[k]],a=SPURS[k].map(n=>NI[n]);S.j=a[0];S.spur=new Set(a.slice(1).concat([NI[k]]));}
const RT={plr:{len:1.8,wid:.85,vL:1,vE:1.4,rot:30,dock:12,run:8,chg:2}};
let seed=7;const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
const FL1={a:NI.sP01,b:NI.sD01,t:'plr',ld:'raw',nm:'Raw material'},FL2={a:NI.sP02,b:NI.sE01,t:'plr',ld:'empty',nm:'Empty pallet'},FL3={a:NI.sP03,b:NI.sD03,t:'plr',ld:'fg',nm:'Finished pallet'};
const FL4={a:NI.sP04,b:NI.sSI,t:'plr',ld:'fg',nm:'Outbound pallet'},FL5a={a:NI.sSO,b:NI.sK1,t:'plr',ld:'fg',nm:'Shipment'},FL5b={a:NI.sSO,b:NI.sK2,t:'plr',ld:'fg',nm:'Shipment'};
const FLOWS=[FL1,FL2,FL3,FL4,FL5a,FL5b],ROLE={};FLOWS.forEach(f=>{ROLE[f.a]='pick';ROLE[f.b]='drop';});
/* ---- equipment ---- */
function mkConv(pts,v,gap){const g=mkGeo(pts);return{pts,cum:g.cum,len:g.L,v,gap,stop:0,items:[]};}
function convStep(c,dt,onEnd){for(let k=0;k<c.items.length;k++){const it=c.items[k],lim=k===0?c.len-c.stop:c.items[k-1].d-c.gap;if(it.d<lim)it.d=Math.min(lim,it.d+c.v*dt);}
 if(onEnd&&c.items.length&&c.items[0].d>=c.len)onEnd(c.items[0]);}
const canPush=c=>!c.items.length||c.items[c.items.length-1].d>=c.gap;
const atEnd=c=>c.items.length&&c.items[0].d>=c.len-.001;
const cAt=(c,d)=>gAt(c,d);
const RAWOUT=mkConv([[11,34.4],[11,29.6]],.3,1.35),FGIN=mkConv([[38,29.6],[38,34.4]],.3,1.35);
const RAWC=mkConv([[14,6],[14,2.8]],.3,1.35),EMPC=mkConv([[14,2.8],[6,2.8],[6,6]],.35,1.35);
const CV0=mkConv([[15.2,2.8],[17.5,2.8]],.45,.55),CV1=mkConv([[20.5,2.8],[22.5,2.8]],.45,.55),CV2=mkConv([[25.5,2.8],[27.5,2.8]],.45,.55),CV3=mkConv([[30.5,2.8],[37.3,2.8]],.45,.55);
const EIN=mkConv([[40.2,6],[40.2,2.8]],.3,1.35),OUT1=mkConv([[40.2,2.8],[46.2,2.8]],.35,1.35),OUT2=mkConv([[48.4,2.8],[50,2.8],[50,6]],.35,1.35);
const FGOUT=mkConv([[26,34.4],[26,29.6]],.3,1.35),SLANE=mkConv([[42,21],[42,17.5],[36,17.5],[36,14]],.3,1.35);
const TRK={[NI.sK1]:{name:'Dock 1',st:NI.sK1,y:18,n:0,cap:8,away:0,door:0,sent:0},[NI.sK2]:{name:'Dock 2',st:NI.sK2,y:13.8,n:0,cap:8,away:0,door:0,sent:0}};let shipped=0;
const CONVS=[FGOUT,SLANE,RAWOUT,FGIN,RAWC,EMPC,CV0,CV1,CV2,CV3,EIN,OUT1,OUT2];
const MACH=[{name:'Process',x0:17.5,x1:20.5,ct:13,inC:CV0,outC:CV1},{name:'Assembly',x0:22.5,x1:25.5,ct:15,inC:CV1,outC:CV2},{name:'Inspection',x0:27.5,x1:30.5,ct:11,inC:CV2,outC:CV3,insp:true}];
const DP={has:false,n:0,t:0,done:0};
const PL={name:'Palletiser',base:{x:38.7,y:4.3},pick:{x:37.3,y:2.8},build:{x:40.2,y:2.8},n:0,has:true,ph:'wait',pt:0,done:0,blocked:false,starved:false,blkT:0,starvT:0};
const WR={item:false,t:0,done:0};
const CR={x:24,task:null,load:null,t:0};const RBX=k=>4.8+3.6*k,FGB=[4.8,8.4,15.6,19.2,22.8,30,33.6];
const rawStock=Array(10).fill(1),fgStock=Array(7).fill(0);let asrsIn=0,asrsOut=0,rejects=0;
const STCONV={[NI.sP01]:RAWOUT,[NI.sP02]:EMPC,[NI.sP03]:OUT2,[NI.sP04]:FGOUT,[NI.sSO]:SLANE},DROPC={[NI.sD01]:RAWC,[NI.sE01]:EIN,[NI.sD03]:FGIN,[NI.sSI]:SLANE};
const DOORS=NS.map((n,i)=>n.kind==='door'?{n:i,name:n.name,o:0,idle:9,cnt:0}:null).filter(Boolean);
const DOORAT={};DOORS.forEach(d=>DOORAT[d.n]=d);
const PH={pick:.9,swing:2,place:.6,back:1.4};
function machStep(m,dt){
 if(!m.item){if(atEnd(m.inC)){m.inC.items.shift();m.item=true;m.t=0;m.chk=0;}else{m.state='Starved';return;}}
 if(m.t<m.ct){m.t+=dt;m.state='Running';m.runT+=dt;return;}
 if(m.insp&&!m.chk){m.chk=1;if(rnd()<.035){m.item=false;m.rej++;rejects++;ev('exc','Inspection rejected a carton, quality hold logged');return;}}
 if(canPush(m.outC)){m.outC.items.push({d:0});m.item=false;m.done++;m.state='Running';}else{m.state='Blocked';m.blkT+=dt;}}
function lineStep(dt){
 RAWC.stop=DP.has?1.35:0;convStep(RAWC,dt);
 if(!DP.has){if(atEnd(RAWC)&&canPush(EMPC)){RAWC.items.shift();DP.has=true;DP.n=12;DP.t=0;}}
 else{DP.t-=dt;if(DP.n>0&&DP.t<=0&&canPush(CV0)){CV0.items.push({d:0});DP.n--;DP.t=3.5;}
  if(DP.n===0&&canPush(EMPC)){EMPC.items.push({d:0});DP.has=false;DP.done++;}}
 convStep(EMPC,dt,it=>{if(!it.req){it.req=true;reqs.push({f:FL2,t:simT});}});
 [CV0,CV1,CV2].forEach(c=>convStep(c,dt));MACH.forEach(m=>machStep(m,dt));}
function palStep(dt){const p=PL;EIN.stop=p.has?1.35:0;convStep(EIN,dt);convStep(CV3,dt);
 if(!p.has){if(atEnd(EIN)&&canPush(OUT1)){EIN.items.shift();p.has=true;p.n=0;p.starved=false;}
  else if(!EIN.items.length){p.starvT+=dt;if(!p.starved){p.starved=true;ev('exc','Palletiser waiting for an empty pallet');}}}
 if(p.ph==='wait'){if(p.has&&p.n<12&&atEnd(CV3)){p.ph='pick';p.pt=0;}}
 else{p.pt+=dt;if(p.pt>=PH[p.ph]){p.pt=0;if(p.ph==='pick'){CV3.items.shift();p.ph='swing';}else if(p.ph==='swing')p.ph='place';else if(p.ph==='place'){p.n++;p.ph='back';}else p.ph='wait';}}
 if(p.has&&p.n>=12&&p.ph==='wait'){if(canPush(OUT1)){OUT1.items.push({d:0});p.has=false;p.done++;p.blocked=false;ev('eq','Palletiser finished a pallet of 12 cartons');}
  else{p.blkT+=dt;if(!p.blocked){p.blocked=true;ev('exc','Palletiser outfeed full, waiting for a robot');}}}
 convStep(OUT1,dt);if(!WR.item&&atEnd(OUT1)){OUT1.items.shift();WR.item=true;WR.t=0;}
 if(WR.item){WR.t+=dt;if(WR.t>=9&&canPush(OUT2)){OUT2.items.push({d:0});WR.item=false;WR.done++;}}
 convStep(OUT2,dt,it=>{if(!it.req){it.req=true;reqs.push({f:FL3,t:simT});}});}
function crMove(tx,dt){const d=tx-CR.x,st=2.5*dt;if(Math.abs(d)<=st){CR.x=tx;return true;}CR.x+=Math.sign(d)*st;return false;}
function craneStep(dt){convStep(RAWOUT,dt);convStep(FGIN,dt);convStep(FGOUT,dt);
 if(!CR.task){if(atEnd(FGIN))CR.task={k:'sto',st:0};else if(RAWOUT.items.length<2)CR.task={k:'ret',st:0};else if(outWant()&&canPush(FGOUT))CR.task={k:'out',st:0};else return;}
 const T=CR.task;
 if(T.st===0){if(T.k==='sto')T.sx=38;else if(T.k==='out'){let b=-1,bd=1e9;fgStock.forEach((v,k)=>{if(v&&Math.abs(FGB[k]-CR.x)<bd){bd=Math.abs(FGB[k]-CR.x);b=k;}});if(b<0){CR.task=null;return;}T.b=b;T.sx=FGB[b];}else{let b=-1,bd=1e9;rawStock.forEach((v,k)=>{if(v&&Math.abs(RBX(k)-CR.x)<bd){bd=Math.abs(RBX(k)-CR.x);b=k;}});
   if(b<0){rawStock.fill(1);ev('mlm','Raw material replenished into the AS-RS');return;}T.b=b;T.sx=RBX(b);}T.st=1;}
 if(T.st===1){if(crMove(T.sx,dt)){T.st=2;CR.t=2;}return;}
 if(T.st===2){CR.t-=dt;if(CR.t>0)return;
  if(T.k==='sto'){FGIN.items.shift();CR.load='fg';let b=fgStock.indexOf(0);if(b<0){let n=0;fgStock.forEach((v,k)=>{if(k%3){fgStock[k]=0;n++;}});ev('mlm','Finished goods dispatched from the AS-RS: '+n+' pallets');b=fgStock.indexOf(0);}T.b=b;T.dx=FGB[b];}
  else if(T.k==='out'){fgStock[T.b]=0;CR.load='fg';T.dx=26;}
  else{rawStock[T.b]=0;CR.load='raw';T.dx=11;}T.st=3;return;}
 if(T.st===3){if(crMove(T.dx,dt)){T.st=4;CR.t=2;}return;}
 if(T.st===4){CR.t-=dt;if(CR.t>0)return;
  if(T.k==='sto'){fgStock[T.b]=1;asrsIn++;CR.load=null;CR.task=null;ev('eq','AS-RS crane stored a finished pallet');}
  else if(T.k==='out'){if(!canPush(FGOUT)){CR.t=1;return;}FGOUT.items.push({d:0});asrsOut++;CR.load=null;CR.task=null;ev('eq','AS-RS crane released an outbound pallet to P04');reqs.push({f:FL4,t:simT});}
  else{if(!canPush(RAWOUT)){CR.t=1;return;}RAWOUT.items.push({d:0});asrsOut++;CR.load=null;CR.task=null;}}}
function outWant(){if(!fgStock.some(v=>v))return false;const n=FGOUT.items.length+SLANE.items.length+reqs.filter(j=>j.f===FL4).length+bots.filter(r=>r.job&&r.job.f===FL4).length;return n<6;}
function dockLoad(st){return TRK[st].n+reqs.filter(j=>j.f.b===st).length+bots.filter(r=>r.job&&r.job.f.b===st).length;}
function shipStep(dt){convStep(SLANE,dt);
 const pend=reqs.filter(j=>j.f===FL5a||j.f===FL5b).length+bots.filter(r=>r.job&&(r.job.f===FL5a||r.job.f===FL5b)&&!r.loaded).length;
 if(SLANE.items.length>pend&&atEnd(SLANE)){let best=null,bl=1e9;[NI.sK1,NI.sK2].forEach(st=>{const T=TRK[st],l=dockLoad(st);if(!T.away&&l<T.cap&&l<bl){bl=l;best=st;}});
  if(best!==null)reqs.push({f:best===NI.sK1?FL5a:FL5b,t:simT});}
 for(const k in TRK){const T=TRK[k],busy=NS[T.st].occ!==null||bots.some(r=>Math.hypot(r.x-NS[T.st].x,r.y-NS[T.st].y)<2.6);T.door=busy?Math.min(1,T.door+dt/2):Math.max(0,T.door-dt/2);
  if(T.away>0){T.away-=dt;if(T.away<=0){T.away=0;T.n=0;ev('mlm','New trailer docked at '+T.name+', ready for loading');}}}}
function demand(){const pipe=RAWC.items.length+(DP.has?1:0)+reqs.filter(j=>j.f===FL1).length+bots.filter(r=>r.job&&r.job.f===FL1).length;
 if(pipe<3){reqs.push({f:FL1,t:simT});ev('tom','Production line requested raw material from the AS-RS');}}
function doorStep(dt){for(const D of DOORS){const N=NS[D.n];let want=false;
  for(const r of bots){if(r.st==='PARKED')continue;if(Math.hypot(r.x-N.x,r.y-N.y)<2.4){want=true;break;}
   const pa=r.path;if(pa[r.i+1]===D.n&&G(pa[r.i],pa[r.i+1]).L-r.d<5){want=true;break;}}
  if(want){if(D.o===0)D.cnt++;D.idle=0;D.o=Math.min(1,D.o+dt/2.5);}else{D.idle+=dt;if(D.idle>1.2)D.o=Math.max(0,D.o-dt/2.5);}}}
/* ---- robots ---- */
const bots=[],reqs=[],doneT=[],EV=[],QW=[],CY=[],DK={},EVC={};let simT=0,done=0,acc=0,paused=false,warm=true,evN=0;const MODT={};
const RN=r=>'R'+(r.id+1);
function ev(m,t){EV.push({t:simT,m,x:t});if(EV.length>80)EV.shift();EVC[m]=(EVC[m]||0)+1;evN++;if(!warm)MODT[m]=performance.now();}
const mkBot=(k,t,n,soc)=>({hl:0,dl:0,wl:0,flash:0,id:k,t,st:'IDLE',soc,path:[n],i:0,d:0,h:0,rev:false,rot:0,rotD:1,rotA:0,rotB:0,wait:0,job:null,loaded:false,load:null,blk:0,ghost:0,hold:false,occ:null,chgT:null,mv:0,dist:0,tS:{loaded:0,empty:0,wait:0,chg:0,idle:0},x:NS[n].x,y:NS[n].y});
function initSim(){seed=7;bots.length=0;reqs.length=0;doneT.length=0;EV.length=0;QW.length=CY.length=0;for(const k in DK)delete DK[k];for(const k in EVC)delete EVC[k];simT=0;done=0;acc=0;warm=true;NS.forEach(n=>n.occ=null);
 CONVS.forEach(c=>{c.items.length=0;c.stop=0;});
 RAWOUT.items.push({d:RAWOUT.len},{d:RAWOUT.len-1.5});RAWC.items.push({d:RAWC.len-1.35});EMPC.items.push({d:4});CV0.items.push({d:1.4});CV1.items.push({d:1.6});CV2.items.push({d:2},{d:1.3});CV3.items.push({d:6.8},{d:6},{d:3.5});
 EIN.items.push({d:EIN.len-1.35});OUT1.items.push({d:3});
 Object.assign(DP,{has:true,n:7,t:0,done:0});MACH.forEach((m,k)=>Object.assign(m,{item:true,t:k*4,chk:0,state:'Running',runT:0,blkT:0,done:0,rej:0}));
 Object.assign(PL,{n:5,has:true,ph:'wait',pt:0,done:0,blocked:false,starved:false,blkT:0,starvT:0});Object.assign(WR,{item:false,t:0,done:0});
 Object.assign(CR,{x:24,task:null,load:null,t:0});rawStock.fill(1);rawStock[2]=rawStock[6]=0;fgStock.fill(1);fgStock[2]=0;asrsIn=asrsOut=rejects=shipped=0;
 SLANE.items.push({d:SLANE.len},{d:SLANE.len-1.4});FGOUT.items.push({d:FGOUT.len});for(const k in TRK)Object.assign(TRK[k],{n:k==NI.sK1?3:6,away:0,door:0,sent:0});
 DOORS.forEach(d=>{d.o=0;d.idle=9;d.cnt=0;});
 ['tD03','tC1','kTR2','bP03','bBs','kBL2','tP01','tSI','kK2'].forEach((s0,k)=>bots.push(mkBot(k,'plr',NI[s0],40+rnd()*52)));}
const adiff=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
function face(r,a2){const sp=RT[r.t];let df=adiff(r.h,a2);r.rev=false;
 if(Math.abs(df)>2.36){r.rev=true;df=adiff(r.h,a2+Math.PI);}
 const deg=Math.abs(df)*57.3;if(deg>20){r.rotA=r.h;r.rotB=r.h+df;r.rotD=r.rot=deg/sp.rot;}else r.h+=df;}
function nodeAt(r){const pa=r.path;return pa[Math.min(r.i,pa.length-1)];}
function go(r,target,st){
 if(r.chgT!==null&&target!==r.chgT){if(NS[r.chgT].occ===r.id&&r.occ!==r.chgT)NS[r.chgT].occ=null;r.chgT=null;}
 r.st=st;const pa=r.path;
 if(r.i<pa.length-1&&r.d>0){const a=pa[r.i],b=pa[r.i+1];r.path=[a,b].concat(routeTo(b,target));r.i=0;}
 else{const n=nodeAt(r);r.path=[n].concat(routeTo(n,target));r.i=0;r.d=0;if(r.path.length>1)face(r,startAng(n,r.path[1]));}}
function pose(r){const pa=r.path;if(r.st==='PARKED')return;
 if(r.i>=pa.length-1){const n=NS[pa[pa.length-1]];r.x=n.x;r.y=n.y;return;}
 const[x,y,a]=gAt(G(pa[r.i],pa[r.i+1]),r.d);r.x=x;r.y=y;r.h=a+(r.rev?Math.PI:0);}
function arrive(r){const n=r.path[r.path.length-1],S=NS[n],sp=RT[r.t];
 if(r.st==='TO_PICK'||r.st==='TO_DROP'){r.st=r.st==='TO_PICK'?'PICKING':'DROPPING';r.occ=n;S.occ=r.id;r.wait=S.hand+sp.dock;}
 else if(r.st==='TO_CHARGE'){r.st='CHARGING';r.occ=n;S.occ=r.id;r.chgT=null;}
 else if(r.st==='TO_PARK'){r.st='PARKED';r.h=Math.PI/2;}}
function finish(r){const f=r.job&&r.job.f;
 if(r.st==='DROPPING'&&TRK[f.b]){const T=TRK[f.b];if(T.away>0){r.wait=2;if(!r.wl){r.wl=1;ev('traffic',RN(r)+' waiting at '+T.name+' for the next trailer');}return;}T.n++;shipped++;if(T.n>=T.cap){T.away=40;T.sent++;ev('mlm','Trailer at '+T.name+' loaded with '+T.cap+' pallets and dispatched');}}
 if(r.st==='PICKING'){const c=STCONV[f.a];if(c){if(!atEnd(c)){r.wait=2;if(!r.wl){r.wl=1;ev('traffic',RN(r)+' waiting at '+NS[f.a].code+' for a pallet');}return;}c.items.shift();}
  r.wl=0;r.loaded=true;r.load=f.ld;QW.push(simT-r.job.t);if(QW.length>3000)QW.shift();ev('pio',RN(r)+' PIO handshake at '+NS[f.a].code+' '+NS[f.a].name+', '+f.nm.toLowerCase()+' loaded');go(r,f.b,'TO_DROP');}
 else if(r.st==='DROPPING'){const c=DROPC[f.b];if(c){if(!canPush(c)){r.wait=1;if(!r.wl){r.wl=1;ev('traffic',RN(r)+' waiting at '+NS[f.b].code+': infeed conveyor full');}return;}c.items.push({d:0});}
  r.wl=0;ev(f===FL1?'mlm':'pio',RN(r)+' delivered '+f.nm.toLowerCase()+' at '+NS[f.b].code+' '+NS[f.b].name);
  r.loaded=false;r.load=null;done++;r.mv++;DK[f.b]=(DK[f.b]||0)+1;CY.push(simT-r.job.t);if(CY.length>3000)CY.shift();doneT.push(simT);if(doneT.length>4000)doneT.shift();r.job=null;r.st='IDLE';}}
function stepBot(r,dt){const sp=RT[r.t];r.tS[r.st==='CHARGING'||r.st==='TO_CHARGE'?'chg':(r.hold||r.blk>0||r.wl)?'wait':(r.st==='TO_DROP'||r.st==='DROPPING')?'loaded':(r.st==='TO_PICK'||r.st==='PICKING')?'empty':'idle']+=dt;r.hold=false;
 if(r.st!=='CHARGING')r.soc=Math.max(0,r.soc-100/(sp.run*3600)*dt);
 if(r.rot>0){r.rot-=dt;const f=1-Math.max(0,r.rot)/r.rotD;r.h=r.rotA+(r.rotB-r.rotA)*f;return;}
 if(r.wait>0){r.wait-=dt;if(r.wait<=0)finish(r);return;}
 if(r.st==='CHARGING'){r.soc+=100/(sp.chg*3600)*dt;if(r.soc>=90){r.soc=90;r.st='IDLE';ev('energy',RN(r)+' charged to 90%, back in service');}return;}
 const pa=r.path;if(r.i>=pa.length-1){arrive(r);return;}
 const g=G(pa[r.i],pa[r.i+1]),L=g.L,F=NS[pa[pa.length-1]];
 if((F.kind==='st'||F.kind==='ch')&&F.occ!==r.id&&F.j!==undefined){const ji=pa.lastIndexOf(F.j);
  if(ji>0&&((r.i===ji-1&&r.d>=L-2.6)||(r.i>=ji&&r.d===0))){if(F.occ===null)F.occ=r.id;else{r.hold=true;if(!r.hl&&F.kind==='st'){r.hl=1;ev('traffic',RN(r)+' holding: '+F.code+' '+F.name+' is occupied');}return;}}}
 r.hl=0;
 const Dn=DOORAT[pa[r.i+1]];if(Dn&&Dn.o<.98&&L-r.d<2.3){r.hold=true;if(!r.dl){r.dl=1;ev('eq',Dn.name+' opening for '+RN(r));}return;}
 r.dl=0;
 const ta=gAt(g,r.d)[2],ux=Math.cos(ta),uy=Math.sin(ta);
 if(r.ghost>0)r.ghost-=dt;else{let bl=false;
  for(const o of bots){if(o===r||o.st==='PARKED')continue;const dx=o.x-r.x,dy=o.y-r.y,f=dx*ux+dy*uy;if(f<=0)continue;
   if(f<(sp.len+RT[o.t].len)/2+.6&&Math.abs(dx*uy-dy*ux)<.8){bl=true;break;}}
  if(bl){r.blk+=dt;if(r.blk>5){r.ghost=2.5;r.blk=0;}return;}}
 r.blk=0;const vv=(r.loaded?sp.vL:sp.vE)*dt;r.d+=vv;r.dist+=vv;
 if(r.d>=L){r.d=0;r.i++;const n=pa[r.i];
  if(r.occ!==null&&!NS[r.occ].spur.has(n)&&r.occ!==n){if(NS[r.occ].occ===r.id)NS[r.occ].occ=null;r.occ=null;}
  if(r.i<pa.length-1)face(r,startAng(n,pa[r.i+1]));}
 if(r.rot<=0)pose(r);}
function routeLeft(r){const pa=r.path;let L=0;for(let k=r.i;k<pa.length-1;k++)L+=G(pa[k],pa[k+1]).L;return L-(r.i<pa.length-1?r.d:0);}
function fromNode(r){const pa=r.path;if(r.i<pa.length-1&&r.d>0)return[pa[r.i+1],G(pa[r.i],pa[r.i+1]).L-r.d];return[nodeAt(r),0];}
function dispatch(){demand();
 for(let k=0;k<reqs.length;k++){const j=reqs[k];let best=null,bd=Infinity;
  for(const r of bots){if(r.t!==j.f.t||r.job)continue;
   const free=r.st==='IDLE'||r.st==='PARKED'||r.st==='TO_PARK',chg=(r.st==='CHARGING'||r.st==='TO_CHARGE')&&r.soc>=50;
   if(!(chg||(free&&r.soc>=30)))continue;const[n,ex]=fromNode(r),dd=DIST[n][j.f.a]+ex;if(dd<bd){bd=dd;best=r;}}
  if(best){best.job=j;go(best,j.f.a,'TO_PICK');ev('tom','Order '+j.f.nm.toLowerCase()+' '+NS[j.f.a].code+' → '+NS[j.f.b].code+' assigned to '+RN(best)+' ('+Math.round(bd)+' m away)');reqs.splice(k,1);k--;}}
 const idle=bots.filter(r=>!r.job&&(r.st==='IDLE'||r.st==='PARKED'||r.st==='TO_PARK')).sort((a,b)=>a.soc-b.soc);
 for(const r of idle){
  if(r.soc<75){const[n]=fromNode(r);let c=null,cd=Infinity;[NI.sC1,NI.sC2].forEach(q=>{if(NS[q].occ===null&&DIST[n][q]<cd){cd=DIST[n][q];c=q;}});
   if(c!==null){NS[c].occ=r.id;r.chgT=c;go(r,c,'TO_CHARGE');ev('energy',RN(r)+' to charger at '+Math.round(r.soc)+'% battery');continue;}}
  if(r.st==='IDLE')go(r,NI.sPK,'TO_PARK');}}
function step(dt){acc+=dt;while(acc>=DT){acc-=DT;simT+=DT;if(Math.floor(simT)!==Math.floor(simT-DT))dispatch();
 craneStep(DT);lineStep(DT);palStep(DT);shipStep(DT);doorStep(DT);for(const r of bots)stepBot(r,DT);}}
/* ---- drawing ---- */
let cw=0,ch=0,s=1,ox=0,oy=0,selR=null,selO=null,revealT=0;
function size(){layer0=null;const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);cw=r.width;ch=r.height;s=Math.min((cw-8)/FW,(ch-8)/FH);ox=(cw-FW*s)/2;oy=(ch-FH*s)/2;}
const P=(x,y)=>[ox+x*s,oy+(FH-y)*s];
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
const PAL='#a8783f',PAL_E='#6b4520',BOX='#d9ad6a',BOX_E='#8a6430',RAW='#8FB3D9',RAW_E='#4E7399',DARK='#15171a',ARM='#C9D6E4',CRANE='#D9B45A',MACH_F='#173452';
let layer0=null;
function polyPath(g,pts){pts.forEach(([x,y],k)=>{const[a,b]=P(x,y);k?g.lineTo(a,b):g.moveTo(a,b);});}
function belt(g,c,w){g.lineCap='butt';g.lineJoin='miter';g.strokeStyle=HC['--muted'];g.globalAlpha=.55;g.lineWidth=w*s+2;g.beginPath();polyPath(g,c.pts);g.stroke();
 g.globalAlpha=1;g.strokeStyle=HC['--rack'];g.lineWidth=w*s;g.beginPath();polyPath(g,c.pts);g.stroke();
 g.strokeStyle=HC['--muted'];g.globalAlpha=.32;g.lineWidth=1;g.beginPath();for(let t=.2;t<c.len;t+=.35){const[x,y,a]=gAt(c,t),nx=-Math.sin(a)*w*.42,ny=Math.cos(a)*w*.42,[p1,q1]=P(x+nx,y+ny),[p2,q2]=P(x-nx,y-ny);g.moveTo(p1,q1);g.lineTo(p2,q2);}g.stroke();g.globalAlpha=1;g.lineJoin='round';}
function drawStatic(){layer0=document.createElement('canvas');layer0.width=cv.width;layer0.height=cv.height;const g=layer0.getContext('2d'),d=Math.min(devicePixelRatio||1,2);g.setTransform(d,0,0,d,0,0);
 const R=(x0,y0,x1,y1)=>{const[a,b]=P(x0,y1);return[a,b,(x1-x0)*s,(y1-y0)*s];};
 const box=(q,fill,stroke,al,dash)=>{const[a,b,w,h]=R(...q);if(fill){g.fillStyle=fill;g.fillRect(a,b,w,h);}if(stroke){g.globalAlpha=al||1;g.strokeStyle=stroke;if(dash)g.setLineDash(dash);g.strokeRect(a,b,w,h);g.setLineDash([]);g.globalAlpha=1;}};
 const line=(x0,y0,x1,y1)=>{const[a,b]=P(x0,y0),[c2,d2]=P(x1,y1);g.beginPath();g.moveTo(a,b);g.lineTo(c2,d2);g.stroke();};
 g.lineWidth=1;const M=HC['--muted'];
 // floor grid
 g.strokeStyle=M;g.globalAlpha=.06;g.beginPath();for(let x=0;x<=FW;x+=2){const[a,b]=P(x,.3),[,b2]=P(x,FH-.3);g.moveTo(a,b);g.lineTo(a,b2);}for(let y=0;y<=FH;y+=2){const[a,b]=P(.3,y),[a2]=P(FW-.3,y);g.moveTo(a,b);g.lineTo(a2,b);}g.stroke();g.globalAlpha=1;
 box([.3,.3,68.4,FH-.3],null,M,.8);
 // zones
 box([.6,.6,33.2,7.8],HC['--blue-soft']);box([33.6,.6,52.6,7.6],'rgba(255,154,60,.05)',HC['--chg'],.55,[5,4]);
 box([1.4,30.4,42.4,38.4],HC['--blue-soft'],M,.5);box([43.6,30.4,65,38.4],null,M,.35);
 box([7,14,19,21],null,M,.3,[3,4]);box([34.6,12.6,43.4,22.2],'rgba(141,180,236,.05)',M,.35,[3,4]);
 g.strokeStyle=M;g.globalAlpha=.85;g.lineWidth=Math.max(2,.3*s);let z0=.3;[18,13.8].sort((a,b)=>a-b).forEach(y=>{line(68.4,z0,68.4,y-1.25);z0=y+1.25;});line(68.4,z0,68.4,FH-.3);g.globalAlpha=1;g.lineWidth=1;
 [18,13.8].forEach(y=>{box([68.8,y-1.3,72.7,y+1.3],HC['--rack'],M,.6);box([66.6,y-1.15,68.3,y+1.15],HC['--blue-soft'],M,.5);});
 // walls with door openings
 g.strokeStyle=M;g.globalAlpha=.85;g.lineWidth=Math.max(2,.3*s);
 [[27.2,.6,42.4,[11,26,38]],[8,.6,33.2,[6,14]]].forEach(([y,x0,x1,gaps])=>{let a=x0;gaps.forEach(x=>{line(a,y,x-1.3,y);a=x+1.3;});line(a,y,x1,y);});
 g.globalAlpha=1;g.lineWidth=1;
 // AS-RS racks, crane rail
 for(let k=0;k<10;k++)box([RBX(k)-1.65,35.8,RBX(k)+1.65,38],HC['--rack'],M,.55);
 FGB.forEach(x=>box([x-1.65,31,x+1.65,33.4],HC['--rack'],M,.55));
 box([2.2,34.3,41.6,35.3],'rgba(255,255,255,.03)',M,.5);g.strokeStyle=M;g.globalAlpha=.5;line(2.4,34.8,41.4,34.8);g.globalAlpha=1;
 // service bays, parking
 [45.5,49.5,53.5,57.5,61.5].forEach(x=>box([x-1.6,33,x+1.6,37.3],'rgba(255,255,255,.02)',M,.45));
 box([58.4,27.4,63.6,31.4],null,M,.5);g.globalAlpha=.2;g.strokeStyle=M;g.beginPath();for(let k=0;k<6;k++){const[a1,b1]=P(58.8+k*.9,27.4),[a2,b2]=P(58.4+k*.9,31.4);g.moveTo(a1,b1);g.lineTo(a2,b2);}g.stroke();g.globalAlpha=1;
 [[52.4,27.4],[56.4,27.4]].forEach(([x,y])=>box([x,y,x+1.2,y+1.9],null,HC['--chg'],.8));
 // conveyors and machines
 CONVS.forEach(c=>belt(g,c,c===CV0||c===CV1||c===CV2||c===CV3?.6:1.3));
 box([12.6,1.6,15.4,4],null,HC['--chg'],.7,[3,3]);
 MACH.forEach(m=>{box([m.x0,1.7,m.x1,3.9],MACH_F,'#5F86B0',.9);box([m.x0+.25,1.95,m.x1-.25,2.35],'rgba(255,255,255,.05)');});
 box([46.2,1.5,48.4,4.1],null,'#5F86B0',.8);
 g.setLineDash([4,3]);box([36.6,1.4,42,5.2],null,HC['--chg'],.75);g.setLineDash([]);
 box([34.4,4.6,35.8,6.2],PAL,PAL_E,.8);box([34.6,4.8,35.6,6],null,PAL_E,.6);
 // lanes
 g.lineCap='round';g.lineJoin='round';
 EG.forEach(([a,b,t])=>{const gg=G(a,b);g.strokeStyle=HC['--blue-mid'];g.lineWidth=Math.max((t==='single'?1:1.15)*s,3);g.beginPath();polyPath(g,gg.pts);g.stroke();});
 const lw=Math.max(1,.13*s);
 EG.forEach(([a,b,t])=>{const gg=G(a,b);g.strokeStyle=HC['--blue'];g.fillStyle=HC['--blue'];
  if(t==='single'){g.lineWidth=lw*2;g.beginPath();polyPath(g,gg.pts);g.stroke();g.strokeStyle=HC['--ink'];g.setLineDash([3,3]);g.lineWidth=lw*.9;g.beginPath();polyPath(g,gg.pts);g.stroke();g.setLineDash([]);}
  else{g.lineWidth=lw*1.3;g.beginPath();polyPath(g,gg.pts);g.stroke();const z=Math.max(3,.45*s),step=Math.max(5,6.5);
   for(let dd=step/2;dd<gg.L-1;dd+=step){const[x0,y0,an]=gAt(gg,dd),[x,y]=P(x0,y0),ux=Math.cos(an),uy=-Math.sin(an);g.beginPath();g.moveTo(x+ux*z,y+uy*z);g.lineTo(x-ux*z*.6-uy*z*.8,y-uy*z*.6+ux*z*.8);g.lineTo(x-ux*z*.6+uy*z*.8,y-uy*z*.6-ux*z*.8);g.closePath();g.fill();}}});
 if(aisleBlocked){const gg=G(AISLE[0],AISLE[1]);g.strokeStyle=HC['--bad'];g.lineWidth=Math.max(2,.35*s);g.setLineDash([6,5]);g.beginPath();polyPath(g,gg.pts);g.stroke();g.setLineDash([]);
  const[mx0,my0]=gAt(gg,gg.L/2),[mx,my]=P(mx0,my0),z=Math.max(5,.9*s);g.fillStyle=HC['--floor'];g.beginPath();g.arc(mx,my,z*1.5,0,7);g.fill();g.lineWidth=2.2;g.beginPath();g.moveTo(mx-z,my-z);g.lineTo(mx+z,my+z);g.moveTo(mx+z,my-z);g.lineTo(mx-z,my+z);g.stroke();}
 g.lineCap='butt';
 const fs=Math.max(7.5,Math.min(10.5,s*.95)),showL=s>=4.6;g.font=`600 ${fs}px ${HC['--mono']}`;g.textBaseline='middle';g.lineJoin='round';
 const label=(t,x,y,al,col,f2)=>{if(!showL)return;if(f2)g.font=f2;g.textAlign=al;g.strokeStyle=HC['--floor'];g.lineWidth=3;g.strokeText(t,x,y);g.fillStyle=col||HC['--ink'];g.fillText(t,x,y);if(f2)g.font=`600 ${fs}px ${HC['--mono']}`;};
 let L2=(t,x,y,al,col,f2)=>{const[a,b]=P(x,y);label(t,a,b,al,col,f2);};
 NS.forEach((n,i)=>{const[x,y]=P(n.x,n.y);
  if(n.kind==='st'){const r=Math.max(3.5,.55*s);g.fillStyle=ROLE[i]==='pick'?HC['--good']:HC['--drop'];g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=HC['--surface'];g.lineWidth=1.5;g.stroke();
   const top=n.y>20||['E01','DK1','DK2','S02'].includes(n.code);label(n.code,x+(top?-r-3:r+3),y,top?'right':'left',ROLE[i]==='pick'?HC['--good']:HC['--drop']);}
  else if(n.kind==='ch'){const z=Math.max(7,1*s);g.fillStyle=HC['--chg'];g.fillRect(x-z/2,y-z/2,z,z);g.fillStyle='#fff';g.beginPath();g.moveTo(x+z*.08,y-z*.38);g.lineTo(x-z*.22,y+z*.02);g.lineTo(x+z*.02,y+z*.02);g.lineTo(x-z*.08,y+z*.38);g.lineTo(x+z*.22,y-z*.06);g.lineTo(x-z*.02,y-z*.06);g.closePath();g.fill();}});
 const big=`700 ${Math.max(7.5,fs*.95)}px ${HC['--mono']}`,sm=`500 ${Math.max(7,fs*.8)}px ${HC['--mono']}`;
 const L3=L2;L2=(t,x,y,al,col,f2)=>{if((f2===sm&&s<7.5)||(f2===big&&s<6))return;L3(t,x,y,al,col,f2);};
 L2('01  AS/RS HIGH-BAY STORAGE',1.6,39,'left',HC['--ink'],big);L2('04  FLEET SERVICE & PARKING',43.8,39,'left',HC['--ink'],big);
 L2('02  PRODUCTION LINE',16,7.05,'left',HC['--ink'],big);L2('03  PALLETISING',42.3,6.9,'left',HC['--ink'],big);
 L2('RAW MATERIAL RACK',41.8,38.95,'right',M,sm);L2('FINISHED GOODS RACK',41.8,30.75,'right',M,sm);L2('STACKER CRANE',41.2,34.8,'right',M,sm);
 L2('EASTBOUND · MAIN TRAVEL LANE',14,23.7,'left',M,sm);L2('WESTBOUND · RETURN LANE',33.5,11.3,'left',M,sm);
 L2('BYPASS A',52.8,17.5,'left',M,sm);L2('BYPASS B',25.2,17.5,'right',M,sm);L2('QUALITY HOLD',13,17.5,'center',M,sm);L2('OUTBOUND STAGING',39,19.3,'center',M,sm);L2('05  SHIPPING',72.5,24.4,'right',HC['--ink'],big);L2('DOCKS & TRAILERS',72.5,23.2,'right',M,sm);
 MACH.forEach(m=>L2(m.name.toUpperCase(),(m.x0+m.x1)/2,1.05,'center',HC['--ink'],sm));L2('DEPAL',14,1.05,'center',HC['--chg'],sm);L2('WRAPPER',47.3,1.05,'center',HC['--ink'],sm);L2('ROBOT CELL',39.3,.95,'center',HC['--chg'],sm);
 L2('Chargers',55,26.6,'center',M,sm);L2('Parking',61,32,'center',M,sm);[45.5,49.5,53.5,57.5,61.5].forEach(x=>L2('SERVICE',x,35.1,'center',M,sm));
 DOORS.forEach(D=>{const N=NS[D.n];L2(D.name,N.x+1.5,N.y+(N.y>20?-.6:.6),'left',M,sm);});}
const SCOL=r=>({TO_DROP:HC['--blue'],PICKING:HC['--good'],DROPPING:HC['--good'],CHARGING:HC['--chg'],TO_CHARGE:HC['--chg'],TO_PICK:HC['--surface']}[r.st]||HC['--muted']);
function drawPallet(x,y,ang,n,lw,ww,kind){const L=Math.max(lw||1.2*s,7),Wd=Math.max(ww||1*s,6),bf=kind==='raw'?RAW:BOX,be=kind==='raw'?RAW_E:BOX_E;cx.save();cx.translate(x,y);cx.rotate(-ang);
 cx.fillStyle=PAL;cx.strokeStyle=PAL_E;cx.lineWidth=1;cx.fillRect(-L/2,-Wd/2,L,Wd);cx.strokeRect(-L/2,-Wd/2,L,Wd);
 if(n<=0){cx.strokeStyle=PAL_E;cx.beginPath();cx.moveTo(-L/2,0);cx.lineTo(L/2,0);cx.moveTo(-L/6,-Wd/2);cx.lineTo(-L/6,Wd/2);cx.moveTo(L/6,-Wd/2);cx.lineTo(L/6,Wd/2);cx.stroke();}
 else{const layer=Math.floor((n-1)/4),top=n-layer*4,bw=L*.44,bh=Wd*.42,off=[[-1,-1],[1,-1],[-1,1],[1,1]];
  off.forEach(([a,b],k)=>{if(k>=top&&!layer)return;cx.fillStyle=k<top?bf:'#6f7f90';cx.fillRect(a*L*.24-bw/2,b*Wd*.235-bh/2,bw,bh);cx.strokeStyle=be;cx.strokeRect(a*L*.24-bw/2,b*Wd*.235-bh/2,bw,bh);});
  if(layer&&L>=12){cx.fillStyle=DARK;cx.font=`700 ${Math.max(7,L*.32)}px ${HC['--mono']}`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(layer+1,0,.5);}}
 cx.restore();}
function carton(x,y,kind){const z=Math.max(3,.42*s);cx.fillStyle=kind==='blank'?'#B9C7D6':BOX;cx.strokeStyle=kind==='blank'?'#6C819A':BOX_E;cx.lineWidth=1;cx.fillRect(x-z/2,y-z/2,z,z);cx.strokeRect(x-z/2,y-z/2,z,z);}
function effector(p){const B=p.base,Hm={x:B.x+(p.pick.x-B.x)*.7,y:B.y+(p.pick.y-B.y)*.7},off=[[-.28,-.22],[.28,-.22],[-.28,.22],[.28,.22]][p.n%4],S={x:p.build.x+off[0],y:p.build.y+off[1]};
 const t=Math.min(1,p.pt/(PH[p.ph]||1)),e=t<.5?2*t*t:1-(-2*t+2)**2/2;
 const polar=(a,b,k)=>{const a0=Math.atan2(a.y-B.y,a.x-B.x),a1=Math.atan2(b.y-B.y,b.x-B.x),r0=Math.hypot(a.x-B.x,a.y-B.y),r1=Math.hypot(b.x-B.x,b.y-B.y),an=a0+adiff(a0,a1)*k,rd=r0+(r1-r0)*k;return{x:B.x+Math.cos(an)*rd,y:B.y+Math.sin(an)*rd};};
 if(p.ph==='pick')return{...polar(Hm,p.pick,e),hold:false};if(p.ph==='swing')return{...polar(p.pick,S,e),hold:true};if(p.ph==='place')return{...S,hold:true};if(p.ph==='back')return{...polar(S,Hm,e),hold:false};return{...Hm,hold:false};}
function drawArm(p){const B=p.base,Ef=effector(p),l1=1.2,l2=1.2;const dx=Ef.x-B.x,dy=Ef.y-B.y,dd=Math.max(.2,Math.min(Math.hypot(dx,dy),l1+l2-.01));const ph=Math.atan2(dy,dx),ca=(l1*l1+dd*dd-l2*l2)/(2*l1*dd),sh=ph+Math.acos(Math.max(-1,Math.min(1,ca)));
 const El={x:B.x+Math.cos(sh)*l1,y:B.y+Math.sin(sh)*l1},[bx,by]=P(B.x,B.y),[ex,ey]=P(El.x,El.y),[tx,ty]=P(Ef.x,Ef.y),w=Math.max(3,.3*s);
 cx.fillStyle=DARK;cx.beginPath();cx.arc(bx,by,Math.max(4,.5*s),0,7);cx.fill();cx.strokeStyle=HC['--chg'];cx.lineWidth=1.5;cx.stroke();
 cx.lineCap='round';cx.strokeStyle=ARM;cx.lineWidth=w;cx.beginPath();cx.moveTo(bx,by);cx.lineTo(ex,ey);cx.lineTo(tx,ty);cx.stroke();cx.lineCap='butt';
 cx.fillStyle=HC['--chg'];cx.beginPath();cx.arc(ex,ey,w*.55,0,7);cx.fill();
 if(Ef.hold)carton(tx,ty);else{cx.fillStyle=DARK;cx.fillRect(tx-w*.6,ty-w*.6,w*1.2,w*1.2);}}
function drawDoorH(x,y,o){const[p1,py]=P(x-1.3,y),[p2]=P(x+1.3,y),w=Math.max(2.5,.3*s);
 if(o<1){cx.globalAlpha=1-o*.6;cx.strokeStyle=o>0?HC['--chg']:HC['--bad'];cx.lineWidth=w;const xx=p1+(p2-p1)*o;cx.beginPath();cx.moveTo(xx,py);cx.lineTo(p2,py);cx.stroke();cx.globalAlpha=1;}
 const lc=o>=1?HC['--good']:o>0?HC['--chg']:HC['--bad'],r=Math.max(2,.22*s);[p1,p2].forEach(q=>{cx.fillStyle=lc;cx.beginPath();cx.arc(q,py,r,0,7);cx.fill();});}
const MCOL={Running:'#3DBE76',Starved:'#F2C46B',Blocked:'#EF6A5B'};
function trace(r){const pa=r.path,g=G(pa[r.i],pa[r.i+1]),[a0,b0]=P(r.x,r.y);cx.beginPath();cx.moveTo(a0,b0);let k=1;while(k<g.cum.length&&g.cum[k]<=r.d)k++;
 for(;k<g.pts.length;k++){const[x,y]=P(...g.pts[k]);cx.lineTo(x,y);}for(let i=r.i+1;i<pa.length-1;i++){const h=G(pa[i],pa[i+1]);for(let q=1;q<h.pts.length;q++){const[x,y]=P(...h.pts[q]);cx.lineTo(x,y);}}}
function draw(){if(!layer0)drawStatic();const d=Math.min(devicePixelRatio||1,2);cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);cx.drawImage(layer0,0,0);cx.setTransform(d,0,0,d,0,0);
 const now=performance.now(),ps=.95*s,pw=.85*s;
 // AS-RS stock and crane
 rawStock.forEach((v,k)=>{if(v){const[x,y]=P(RBX(k),36.9);drawPallet(x,y,0,12,ps,pw,'raw');}});
 fgStock.forEach((v,k)=>{if(v){const[x,y]=P(FGB[k],32.2);drawPallet(x,y,0,12,ps,pw);}});
 {const[x,y]=P(CR.x,34.8),cw2=Math.max(9,1.5*s),chh=Math.max(7,1.2*s);cx.fillStyle=CRANE;cx.strokeStyle=PAL_E;cx.lineWidth=1;cx.fillRect(x-cw2/2,y-chh/2,cw2,chh);cx.strokeRect(x-cw2/2,y-chh/2,cw2,chh);
  if(CR.load)drawPallet(x,y,0,12,ps*.85,pw*.85,CR.load);}
 // conveyor loads
 const pal=(c,n,kind)=>c.items.forEach(it=>{const[x0,y0,a]=cAt(c,it.d),[x,y]=P(x0,y0);drawPallet(x,y,a,n,null,null,kind);});
 pal(RAWOUT,12,'raw');pal(FGIN,12);pal(FGOUT,12);pal(SLANE,12);pal(RAWC,12,'raw');pal(EMPC,0);pal(EIN,0);pal(OUT1,12);pal(OUT2,12);
 [CV0,CV1,CV2].forEach(c=>c.items.forEach(it=>{const[x,y]=P(...cAt(c,it.d));carton(x,y,'blank');}));CV3.items.forEach(it=>{const[x,y]=P(...cAt(CV3,it.d));carton(x,y);});
 if(DP.has){const[x,y]=P(14,2.8);drawPallet(x,y,0,DP.n,null,null,'raw');}
 MACH.forEach((m,k)=>{const mx=(m.x0+m.x1)/2,[x,y]=P(mx,2.8);if(m.item)carton(x,y,k===2?'':'blank');
  const[bx0,by0]=P(m.x0+.3,3.55),bw=(m.x1-m.x0-.6)*s;cx.fillStyle='rgba(255,255,255,.1)';cx.fillRect(bx0,by0-1.5,bw,3);cx.fillStyle=MCOL[m.state];cx.fillRect(bx0,by0-1.5,bw*(m.item?Math.min(1,m.t/m.ct):0),3);
  const[lx,ly]=P(m.x1-.35,2.15);cx.fillStyle=MCOL[m.state];cx.beginPath();cx.arc(lx,ly,Math.max(2,.2*s),0,7);cx.fill();
  if(s>=6){cx.font=`600 ${Math.max(7,s*.62)}px ${HC['--mono']}`;cx.textAlign='center';cx.textBaseline='middle';const[tx,ty]=P(mx,4.45);cx.fillStyle=MCOL[m.state];cx.fillText(m.state.toUpperCase(),tx,ty);}});
 if(PL.has){const[x,y]=P(PL.build.x,PL.build.y);drawPallet(x,y,0,PL.n);}
 drawArm(PL);
 if(WR.item){const[x,y]=P(47.3,2.8);drawPallet(x,y,0,12);const an=WR.t*2.2;cx.strokeStyle='rgba(220,235,255,.8)';cx.lineWidth=2;cx.beginPath();cx.arc(x,y,.95*s,an,an+1.6);cx.stroke();cx.fillStyle=ARM;const qx=x+Math.cos(an+1.6)*.95*s,qy=y+Math.sin(an+1.6)*.95*s;cx.beginPath();cx.arc(qx,qy,Math.max(2,.2*s),0,7);cx.fill();}
 if(PL.blocked||PL.starved){const[x,y]=P(42,5.2);cx.fillStyle=PL.blocked?HC['--bad']:'#F2C46B';cx.beginPath();cx.arc(x,y,Math.max(3,.4*s),0,7);cx.fill();}
 DOORS.forEach(D=>{const N=NS[D.n];drawDoorH(N.x,N.y,D.o);});
 for(const k in TRK){const T=TRK[k],[tx0,ty0]=P(68.8,T.y+1.3),tw=3.9*s,th=2.6*s;
  if(T.away>0){cx.globalAlpha=.25;}cx.fillStyle='#24456B';cx.fillRect(tx0,ty0,tw,th);cx.globalAlpha=1;
  if(!T.away){for(let q=0;q<T.cap;q++){const col=q%4,row=q<4?0:1,[px,py]=P(69.3+col*.85,T.y+.62-row*1.24);cx.fillStyle=q<T.n?BOX:'rgba(255,255,255,.07)';cx.strokeStyle=q<T.n?BOX_E:'rgba(255,255,255,.15)';cx.lineWidth=1;cx.fillRect(px,py,.7*s,1*s);cx.strokeRect(px,py,.7*s,1*s);}}
  else if(s>=6){cx.font=`600 ${Math.max(7,s*.6)}px ${HC['--mono']}`;cx.fillStyle=HC['--muted'];cx.textAlign='center';cx.textBaseline='middle';const[a,b]=P(70.75,T.y);cx.fillText('IN TRANSIT',a,b);}
  const[px,p1]=P(68.4,T.y-1.25),[,p2]=P(68.4,T.y+1.25),w=Math.max(2.5,.3*s),o=T.door;
  if(o<1){cx.globalAlpha=1-o*.6;cx.strokeStyle=o>0?HC['--chg']:HC['--bad'];cx.lineWidth=w;cx.beginPath();cx.moveTo(px,p2+(p1-p2)*o);cx.lineTo(px,p1);cx.stroke();cx.globalAlpha=1;}
  const lc=o>=1?HC['--good']:o>0?HC['--chg']:HC['--bad'],rr2=Math.max(2,.22*s);[p1,p2].forEach(q=>{cx.fillStyle=lc;cx.beginPath();cx.arc(px,q,rr2,0,7);cx.fill();});}
 let q=0;for(const r of bots)if(r.st==='PARKED'){const n=NS[NI.sPK];r.x=n.x-1.95+(q%4)*1.3;r.y=n.y+.95-Math.floor(q/4)*1.9;q++;}
 for(const r of bots){if(r.st==='PARKED'||r.i>=r.path.length-1)continue;trace(r);
  cx.strokeStyle=r.loaded?HC['--blue']:HC['--ink'];cx.globalAlpha=r.loaded?.6:.28;cx.lineWidth=r.loaded?2:1.3;cx.setLineDash(r.loaded?[]:[4,4]);cx.stroke();cx.setLineDash([]);cx.globalAlpha=1;}
 if(selR!==null&&bots[selR]){const r=bots[selR];if(r.i<r.path.length-1&&r.st!=='PARKED'){trace(r);cx.strokeStyle='#7DB8FF';cx.lineWidth=3;cx.globalAlpha=.9;cx.stroke();cx.globalAlpha=1;}}
 if(selO){const[x,y]=P(selO.x,selO.y);cx.strokeStyle='#7DB8FF';cx.lineWidth=2;cx.beginPath();cx.arc(x,y,Math.max(9,(selO.r||1.3)*s),0,7);cx.stroke();}
 for(const r of bots){const sp=RT[r.t],[x,y]=P(r.x,r.y),L=Math.max(11,sp.len*s),Wd=Math.max(7,sp.wid*s),bl=r.blk>.75||r.hold;
  const fa=revealT?Math.max(0,Math.min(1,(now-revealT-r.id*110)/350)):1;if(fa<=0)continue;cx.globalAlpha=fa;
  if(r.flash&&now-r.flash<2600){const f=((now-r.flash)%650)/650;cx.strokeStyle=HC['--bad'];cx.lineWidth=2;cx.globalAlpha=fa*(1-f);cx.beginPath();cx.arc(x,y,Math.max(L,Wd)*(.7+f*.9),0,7);cx.stroke();cx.globalAlpha=fa;}
  if(r.id===selR){cx.strokeStyle='#7DB8FF';cx.lineWidth=2;cx.beginPath();cx.arc(x,y,Math.max(L,Wd)*.8,0,7);cx.stroke();}
  cx.save();cx.translate(x,y);cx.rotate(-r.h);
  cx.fillStyle=DARK;const ww=Math.max(2.5,L*.22),wh=Math.max(1.5,Wd*.14);cx.fillRect(-ww/2,-Wd/2-wh*.6,ww,wh);cx.fillRect(-ww/2,Wd/2-wh*.4,ww,wh);
  cx.fillStyle=SCOL(r);cx.strokeStyle=bl?HC['--bad']:HC['--ink'];cx.lineWidth=bl?2:1;rr(cx,-L/2,-Wd/2,L,Wd,Math.min(3,Wd/3));cx.fill();cx.stroke();
  const bw=Math.max(2,L*.12);cx.fillStyle=DARK;cx.fillRect(L/2-bw,-Wd/2+1,bw-1,Wd-2);
  if(!r.loaded){cx.fillStyle=r.st==='TO_PICK'?HC['--ink']:'#fff';cx.globalAlpha=.9*fa;cx.beginPath();cx.moveTo(L*.28,0);cx.lineTo(-L*.05,-Wd*.26);cx.lineTo(-L*.05,Wd*.26);cx.closePath();cx.fill();cx.globalAlpha=fa;}
  cx.restore();
  if(r.loaded)drawPallet(x-Math.cos(r.h)*L*.06,y+Math.sin(r.h)*L*.06,r.h,r.load==='empty'?0:12,Math.min(L*.72,1.2*s),Math.min(Wd*1.05,1.05*s),r.load);
  if(s>=5.5&&r.st!=='PARKED'&&r.st!=='CHARGING'){cx.font=`600 9px ${HC['--mono']}`;cx.textAlign='center';cx.textBaseline='bottom';cx.lineWidth=3;cx.strokeStyle=HC['--floor'];const t=RN(r),ly=y-Math.max(L,Wd)*.62;cx.strokeText(t,x,ly);cx.fillStyle=HC['--muted'];cx.fillText(t,x,ly);}
  cx.globalAlpha=1;}
 const wb={};reqs.forEach(j=>{wb[j.f.a]=(wb[j.f.a]||0)+1;});
 cx.font=`600 10px ${HC['--mono']}`;cx.textAlign='center';cx.textBaseline='middle';
 for(const k in wb){const n=NS[k],[x,y]=P(n.x,n.y),t=String(wb[k]),w=Math.max(16,cx.measureText(t).width+9),bx=x+Math.max(4,.7*s)+w/2+2,by=y-Math.max(9,1.2*s);
  cx.fillStyle=wb[k]>=2?HC['--bad']:HC['--ink'];rr(cx,bx-w/2,by-7,w,14,7);cx.fill();cx.fillStyle=HC['--surface'];cx.fillText(t,bx,by+.5);}}
initSim();size();step(3000);warm=false;draw();
const $h=id=>document.getElementById(id),fBots=$h('fBots'),fRate=$h('fRate'),fAisle=$h('fAisle'),fAisleSub=$h('fAisleSub'),fClock=$h('fClock'),fState=$h('fState'),feed=$h('feed'),tip=$h('ftip'),hint=$h('fhint'),fwrap=$h('floorWrap');
const clk=t=>{t=Math.floor(t);return Math.floor(t/3600)+':'+String(Math.floor(t/60)%60).padStart(2,'0')+':'+String(t%60).padStart(2,'0');};
const MODN={tom:'Orders',eq:'Equipment',pio:'PIO',mlm:'Loads',traffic:'Traffic',energy:'Energy',exc:'Exceptions'};
const chips=[...root.querySelectorAll('.mchip')];
const rateNow=()=>{if(simT<1200)return null;let n=0;for(let k=doneT.length-1;k>=0&&doneT[k]>simT-1200;k--)n++;return n*3;};
let lastStat='',lastEv=-1,counting=false,lastPanel=0,lastLog=-1,repOn=false;
const fleetT=$h('fleetT'),fleetSum=$h('fleetSum'),opLog=$h('opLog'),frep=$h('frep');
const LOADN={raw:'Raw pallet',empty:'Empty pallet',fg:'Finished pallet'};
const FST=r=>{if(r.st==='CHARGING')return['Charging','c'];if(r.wl)return['Station wait','w'];if(r.hold||r.blk>.75)return[r.dl?'Door wait':r.hl?'Station wait':'Traffic wait','w'];
 return({TO_PICK:['To pickup','m'],PICKING:['Loading','g'],TO_DROP:['To drop','m'],DROPPING:['Unloading','g'],TO_CHARGE:['To charger','c'],TO_PARK:['To parking','i'],PARKED:['Parked','i'],IDLE:['Idle','i']})[r.st]||[r.st,'i'];};
const mmss=t=>{t=Math.round(t);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');};
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
function panels(){
 let busy=0;fleetT.innerHTML='<table><tbody>'+bots.map(r=>{const[t,c]=FST(r);if(c==='m'||c==='g')busy++;const soc=Math.round(r.soc);
  return `<tr${r.id===selR?' class="sel"':''}><th>${RN(r).replace(/^R(\d)$/,'R0$1')}</th><td class="fs-${c}">${t}</td><td>${r.loaded?LOADN[r.load]:'No load'}</td><td class="num${soc<30?' lo':''}">${soc}%</td></tr>`;}).join('')+'</tbody></table>';
 const waiting=bots.filter(r=>FST(r)[1]==='w').length;fleetSum.textContent=busy+' working · '+waiting+' waiting';
 if(evN!==lastLog){lastLog=evN;opLog.innerHTML=EV.slice().reverse().map(e=>`<li><time>${clk(e.t)}</time>${e.x}</li>`).join('');}
 if(repOn)report();}
function report(){const hrs=Math.max(simT/3600,.01),T={loaded:0,empty:0,wait:0,chg:0,idle:0};bots.forEach(r=>{for(const k in T)T[k]+=r.tS[k];});
 const tot=Object.values(T).reduce((a,b)=>a+b,0)||1,pct=v=>Math.round(v/tot*100);
 const Q=900,K=Math.floor(simT/Q),k0=Math.max(0,K-7),bk=[];for(let k=k0;k<=K;k++)bk.push(0);doneT.forEach(t=>{const k=Math.floor(t/Q);if(k>=k0)bk[k-k0]++;});
 const mx=Math.max(6,...bk);
 const bars=bk.map((v,k)=>{const part=k===bk.length-1;return `<div class="rb${part?' cur':''}"><em>${v}</em><i style="height:${v/mx*100}%"></i><small>${clk((k0+k+1)*Q).slice(0,-3)}${part?'*':''}</small></div>`;}).join('');
 const tile=(l,v,s2)=>`<div class="rt"><span>${l}</span><b>${v}</b>${s2?`<small>${s2}</small>`:''}</div>`;
 const SEG=[['loaded','Carrying','#3F97E8'],['empty','Empty travel','#8DB4EC'],['wait','Waiting','#EF6A5B'],['chg','Charging','#FF9A3C'],['idle','Idle / parked','#2E4A6B']];
 const bar=o=>{const t=Object.values(o).reduce((a,b)=>a+b,0)||1;return '<span class="sbar">'+SEG.map(([k,,c])=>`<i style="width:${o[k]/t*100}%;background:${c}"></i>`).join('')+'</span>';};
 const mu=m=>Math.round(m.runT/Math.max(1,simT)*100)+'%',mins=t=>t>0?Math.max(1,Math.round(t/60))+' min':'none';
 frep.innerHTML=`<div class="rp-h"><b>Shift report</b><span>Since shift start · ${clk(simT)} plant time · updates live</span></div>
 <div class="rtiles">${tile('Pallet moves',done)}${tile('Shift average',(done/hrs).toFixed(1),'moves per hour')}${tile('Order wait',mmss(avg(QW)),'request to pickup, avg')}${tile('Order cycle',mmss(avg(CY)),'request to delivery, avg')}${tile('Cartons produced',MACH[2].done,rejects+' rejected at inspection')}${tile('Fleet utilisation',pct(T.loaded+T.empty)+'%',pct(T.wait)+'% waiting on traffic, doors or stations')}</div>
 <div class="rgrid"><div><h4>Pallet moves per 15 minutes</h4><div class="rchart">${bars}</div><p class="rnote">* current period, still running</p></div>
 <div><h4>Equipment</h4><table class="rtab"><tbody>
 <tr><th>Production line</th><td>${MACH.map(mu).join(' / ')} busy</td><td>Process / Assembly / Inspection</td></tr>
 <tr><th>Depalletiser</th><td>${DP.done} raw pallets emptied</td><td>${DK[NI.sD01]||0} delivered by robot</td></tr>
 <tr><th>Palletiser</th><td>${PL.done} pallets built</td><td>waited for robot: ${mins(PL.blkT)}</td></tr>
 <tr><th>Stretch wrapper</th><td>${WR.done} pallets wrapped</td><td>starved of pallets: ${mins(PL.starvT)}</td></tr>
 <tr><th>AS-RS</th><td>${asrsIn} stored</td><td>${asrsOut} retrieved</td></tr>
 <tr><th>Outbound staging</th><td>${SLANE.items.length} / 9 slots used</td><td>${DK[NI.sSI]||0} pallets staged</td></tr>
 <tr><th>Shipping docks</th><td>${shipped} pallets loaded</td><td>${TRK[NI.sK1].sent+TRK[NI.sK2].sent} trailers dispatched</td></tr>
 <tr><th>Fast doors</th><td>${DOORS.map(d=>d.cnt).join(' / ')} cycles</td><td>Doors 1 / 2 / 3 / 4 / 5</td></tr>
 <tr><th>Exceptions</th><td>${EVC.exc||0} raised</td><td>${EVC.traffic||0} traffic holds</td></tr></tbody></table></div></div>
 <div><h4>Robots</h4><div class="rlegend">${SEG.map(([,l,c])=>`<span><i style="background:${c}"></i>${l}</span>`).join('')}</div>
 <table class="rtab rbots"><thead><tr><th>Robot</th><th>Moves</th><th>Distance</th><th>Time split</th><th>Battery</th></tr></thead><tbody>${bots.map(r=>`<tr><th>${RN(r)}</th><td>${r.mv}</td><td>${(r.dist/1000).toFixed(1)} km</td><td>${bar(r.tS)}</td><td>${Math.round(r.soc)}%</td></tr>`).join('')}
 <tr class="tot"><th>Fleet</th><td>${done}</td><td>${(bots.reduce((a,r)=>a+r.dist,0)/1000).toFixed(1)} km</td><td>${bar(T)}</td><td>${Math.round(avg(bots.map(r=>r.soc)))}% avg</td></tr></tbody></table></div>`;}
const tFloor=$h('tFloor'),tRep=$h('tRep');
function setTab(rep){repOn=rep;fwrap.classList.toggle('rep',rep);frep.hidden=!rep;tFloor.classList.toggle('on',!rep);tRep.classList.toggle('on',rep);tFloor.setAttribute('aria-selected',!rep);tRep.setAttribute('aria-selected',rep);hint.hidden=true;tip.hidden=true;if(rep){frep.scrollTop=0;report();}}
tFloor.onclick=()=>setTab(false);tRep.onclick=()=>setTab(true);
function stats(){fClock.textContent=clk(simT)+' · '+SPEED+'×';
 if(evN!==lastEv){lastEv=evN;feed.innerHTML=EV.slice(-3).reverse().map((e,k)=>`<li${k===0?' class="new"':''}><time>${clk(e.t)}</time><b class="tg tg-${e.m}">${MODN[e.m]}</b><span>${e.x}</span></li>`).join('');}
 const now=performance.now();chips.forEach(c=>c.classList.toggle('lit',now-(MODT[c.dataset.m]||-1e9)<1400));
 if(tipOn)showTip();
 if(now-lastPanel>500){lastPanel=now;panels();}
 if(counting)return;const rate=rateNow(),k=bots.length+'|'+rate+'|'+aisleBlocked+'|'+paused;if(k===lastStat)return;lastStat=k;
 fBots.textContent=bots.length;fRate.textContent=rate===null?'–':rate;fAisle.textContent=aisleBlocked?'Blocked':'Open';fAisle.classList.toggle('bad',aisleBlocked);fState.textContent=paused?'Paused':'Running';hostEl.classList.toggle('paused',paused);}
const TASK=r=>{const j=r.job,a=j&&(NS[j.f.a].code+' '+NS[j.f.a].name),b=j&&(NS[j.f.b].code+' '+NS[j.f.b].name);return{TO_PICK:'Heading to '+a+' for pickup',PICKING:'Loading at '+a,TO_DROP:'Carrying '+(j?j.f.nm.toLowerCase():'pallet')+' to '+b,DROPPING:'Unloading at '+b,TO_CHARGE:'Driving to charger',CHARGING:'Charging',TO_PARK:'Returning to parking',PARKED:'Parked, ready for orders',IDLE:'Waiting for an order'}[r.st]||r.st;};
let tipOn=false;
function objects(){const o=[];
 MACH.forEach(m=>o.push({k:'mach',m,x:(m.x0+m.x1)/2,y:2.8,r:1.8,box:[m.x0,1.4,m.x1,4.8]}));
 o.push({k:'dep',x:14,y:2.8,r:1.5,box:[12.6,1.4,15.4,4.4]});o.push({k:'pal',x:39.3,y:3.3,r:2.8,box:[36.6,1.2,42,5.4]});o.push({k:'wrap',x:47.3,y:2.8,r:1.3,box:[46.2,1.4,48.4,4.2]});
 DOORS.forEach(D=>o.push({k:'door',D,x:NS[D.n].x,y:NS[D.n].y,r:1.4}));
 o.push({k:'asrs',x:21.9,y:34.4,r:3,box:[1.4,30.4,42.4,38.4]});o.push({k:'stage',x:39,y:17.5,r:3,box:[34.6,12.6,43.4,22.2]});
 for(const k in TRK)o.push({k:'trk',T:TRK[k],x:70.7,y:TRK[k].y,r:2,box:[68.6,TRK[k].y-1.4,72.8,TRK[k].y+1.4]});
 NS.forEach((n,i)=>{if(n.kind==='st'||n.kind==='ch'||n.kind==='pk')o.push({k:'node',i,x:n.x,y:n.y,r:1.2});});return o;}
function showTip(){let h='',x=0,y=0;
 if(selR!==null&&bots[selR]){const r=bots[selR];[x,y]=P(r.x,r.y);const soc=Math.round(r.soc),nx=r.i<r.path.length-1?NS[r.path[r.path.length-1]]:null;
  h=`<b>${RN(r)} · Pallet robot</b><span>${TASK(r)}</span>${r.loaded?`<span>Load: ${LOADN[r.load]}</span>`:''}${r.hold||r.wl?'<span class="w">Holding: waiting for a door, station or pallet</span>':''}${nx&&nx.name?`<span>Destination: ${nx.name}, ${Math.round(routeLeft(r))} m to go</span>`:''}<span class="bat"><i style="width:${soc}%;background:${soc<30?'var(--bad)':soc<60?'var(--chg)':'var(--good)'}"></i></span><span>Battery ${soc}%</span>`;}
 else if(selO){[x,y]=P(selO.x,selO.y);const o=selO;
  if(o.k==='mach'){const m=o.m;h=`<b>${m.name} machine</b><span style="color:${MCOL[m.state]}">${m.state}${m.state==='Running'&&m.item?' · cycle '+Math.round(m.t)+' / '+m.ct+' s':''}</span><span>Cycle time ${m.ct} s per carton</span><span>Busy ${Math.round(m.runT/Math.max(1,simT)*100)}% of the shift · ${m.done} cartons</span>${m.insp?`<span>Rejected: ${m.rej}</span>`:''}`;}
  else if(o.k==='dep')h=`<b>Depalletiser · line infeed</b><span>${DP.has?DP.n+' cartons left on the raw pallet':'Waiting for a raw pallet'}</span><span>Raw pallets queued on conveyor: ${RAWC.items.length}</span><span>Empty pallets go out on the return conveyor to P02</span>`;
  else if(o.k==='pal'){const p=PL;h=`<b>Robotic palletiser</b><span>Stacking: ${p.has?p.n:0} / 12 cartons, 2 × 2 pattern</span><span>Cartons waiting on infeed: ${CV3.items.length}</span><span>Empty pallets queued at E01: ${EIN.items.length}</span><span>Pallets built: ${p.done}</span>${p.blocked?'<span class="w">Outfeed full: waiting for a robot</span>':p.starved?'<span class="w">Waiting for an empty pallet</span>':''}`;}
  else if(o.k==='wrap')h=`<b>Stretch wrapper</b><span>${WR.item?'Wrapping · '+Math.round(WR.t)+' / 9 s':'Waiting for a pallet'}</span><span>Wrapped: ${WR.done}</span><span>Pallets waiting at P03: ${OUT2.items.length}</span>`;
  else if(o.k==='door'){const D=o.D;h=`<b>${D.name} · fast roll-up door</b><span>${D.o>=1?'Open':D.o>0?'Moving':'Closed'}</span><span>Opens as robots approach, closes behind them</span><span>Cycles: ${D.cnt}</span>`;}
  else if(o.k==='stage')h=`<b>Outbound staging lane</b><span>${SLANE.items.length} of 9 pallet slots in use</span><span>Robots drop at S01 and a second robot picks at S02 for the docks</span><span>Pallets waiting at S02: ${atEnd(SLANE)?'yes':'no'}</span>`;
  else if(o.k==='trk'){const T=o.T;h=`<b>${T.name} · trailer</b><span>${T.away>0?'In transit, next trailer in '+Math.ceil(T.away)+' s':'Loading: '+T.n+' / '+T.cap+' pallets'}</span><span>Dock door ${T.door>=1?'open':T.door>0?'moving':'closed'}</span><span>Trailers dispatched: ${T.sent}</span>`;}
  else if(o.k==='asrs')h=`<b>AS-RS · automated high-bay store</b><span>Crane: ${CR.task?(CR.task.k==='sto'?'storing a finished pallet':CR.task.k==='out'?'releasing an outbound pallet':'retrieving raw material'):'ready'}</span><span>Raw material: ${rawStock.reduce((a,b)=>a+b,0)} / 10 bays · finished goods: ${fgStock.reduce((a,b)=>a+b,0)} / 7</span><span>Stored ${asrsIn} · retrieved ${asrsOut}</span>`;
  else{const i=o.i,n=NS[i],who=n.occ!==null?'R'+(n.occ+1):'free',fl=FLOWS.filter(f=>f.a===i||f.b===i);
   if(n.kind==='st'){const q=reqs.filter(j=>j.f.a===i).length;h=`<b>${n.code} · ${n.name}</b>${fl.map(f=>`<span>${f.a===i?f.nm+' pickup → '+NS[f.b].code:f.nm+' drop from '+NS[f.a].code}</span>`).join('')}${ROLE[i]==='pick'?`<span>Orders waiting: ${q}</span>`:''}<span>Docked robot: ${who}</span>`;}
   else if(n.kind==='ch')h=`<b>${n.name}</b><span>${n.occ!==null?'In use by R'+(n.occ+1):'Free'}</span><span>Opportunity charging below 75%</span>`;
   else h=`<b>Parking</b><span>${bots.filter(r=>r.st==='PARKED').length} robots parked, ready for orders</span>`;}}
 if(!h){tip.hidden=true;return;}
 tip.innerHTML=h;tip.hidden=false;const tw=tip.offsetWidth,th=tip.offsetHeight;let lx=Math.max(4,Math.min(cw-tw-4,x-tw/2)),ly=y-th-14;if(ly<4)ly=y+18;tip.style.left=lx+'px';tip.style.top=ly+'px';}
function pick(mx,my){let best=null,bd=14*14;for(const r of bots){const[x,y]=P(r.x,r.y),d=(x-mx)**2+(y-my)**2;if(d<bd){bd=d;best=r.id;}}
 selO=null;if(best!==null){selR=best;return true;}selR=null;
 const wx=(mx-ox)/s,wy=FH-(my-oy)/s;let bo=null,bdist=Infinity;
 for(const o of objects()){const dd=Math.hypot(o.x-wx,o.y-wy);if(o.k==='node'||o.k==='door'){if(dd<Math.max(o.r,12/s)&&dd<bdist){bdist=dd;bo=o;}}}
 if(!bo)for(const o of objects())if(o.box&&wx>=o.box[0]&&wx<=o.box[2]&&wy>=o.box[1]&&wy<=o.box[3]){bo=o;break;}
 selO=bo;return !!bo;}
function setTip(e){if(repOn)return;const rc=cv.getBoundingClientRect();tipOn=pick((e.clientX-rc.left)*cw/rc.width,(e.clientY-rc.top)*ch/rc.height);cv.style.cursor=tipOn?'pointer':'default';showTip();draw();}
on(cv,'pointermove',e=>{if(e.pointerType==='mouse')setTip(e);});
on(cv,'pointerleave',e=>{if(e.pointerType==='mouse'){tipOn=false;selR=null;selO=null;tip.hidden=true;draw();}});
on(cv,'click',e=>setTip(e));
stats();
const bPause=$h('cPause'),bAdd=$h('cAdd'),bBlock=$h('cBlock');
bPause.onclick=()=>{paused=!paused;bPause.textContent=paused?'Play':'Pause';bPause.setAttribute('aria-pressed',paused);stats();};
bAdd.onclick=()=>{if(bots.length>=14)return;const r=mkBot(bots.length,'plr',NI.sPK,92);r.st='PARKED';r.flash=performance.now();bots.push(r);ev('tom',RN(r)+' joined the fleet, ready at parking');if(bots.length>=14)bAdd.disabled=true;draw();stats();};
bBlock.onclick=()=>{aisleBlocked=!aisleBlocked;buildG();let n=0,extra=0;const now=performance.now();
 for(const r of bots){if(r.st.startsWith('TO_')){const tg=r.path[r.path.length-1],before=routeLeft(r);go(r,tg,r.st);const add=routeLeft(r)-before;if(add>1){n++;extra+=add;r.flash=now;}}}
 ev('exc',aisleBlocked?(n?`Bypass A blocked: ${n} robot${n===1?'':'s'} rerouted, +${Math.round(extra/n)} m each`:'Bypass A blocked: new orders now route round the main loop'):'Bypass A reopened, shortest routes restored');
 fAisleSub.textContent=aisleBlocked&&n?'+'+Math.round(extra/n)+' m per rerouted trip':aisleBlocked?'Routes now go round the loop':'';
 bBlock.textContent=aisleBlocked?'Open bypass':'Block bypass';bBlock.setAttribute('aria-pressed',aisleBlocked);bBlock.classList.remove('pulse');hint.hidden=true;layer0=null;draw();stats();};
$h('cReset').onclick=()=>{aisleBlocked=false;buildG();bBlock.textContent='Block bypass';bBlock.setAttribute('aria-pressed','false');fAisleSub.textContent='';bAdd.disabled=false;initSim();step(3000);warm=false;selR=null;selO=null;tip.hidden=true;layer0=null;draw();lastStat='';stats();};
function countUp(el,to,ms){const t0=performance.now();const f=now=>{const k=Math.min(1,(now-t0)/ms),e=1-(1-k)**3;el.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(f);};requestAnimationFrame(f);}
let revealed=false;
function reveal(){if(revealed)return;revealed=true;if(reduce){hint.hidden=false;return;}revealT=performance.now();counting=true;
 countUp(fBots,bots.length,900);const rt=rateNow();if(rt)countUp(fRate,rt,1100);setTimeout(()=>{counting=false;lastStat='';stats();},1200);
 setTimeout(()=>{if(!aisleBlocked&&!repOn){hint.hidden=false;bBlock.classList.add('pulse');}},2600);}
let last=0,lastDraw=0,simOn=false,simRaf=0;
function loop(now){simRaf=0;if(!simOn||pageHidden){last=0;if(simOn)simRaf=requestAnimationFrame(loop);return;}
 if(!last)last=now;const dt=Math.min(.05,(now-last)/1000);last=now;if(!paused)step(dt*SPEED);
 if(now-lastDraw>32){lastDraw=now;if(!repOn)draw();stats();}
 simRaf=requestAnimationFrame(loop);}
onVis(cv,v=>{if(v)reveal();if(reduce)return;simOn=v;if(v&&!simRaf)simRaf=requestAnimationFrame(loop);});


/* ---------- Allocation ---------- */
const robots=[
 {n:'AR 500 #02',m:'Lifting module',loc:[2,1],bat:.82,q:0,mod:'lift'},
 {n:'AR 250 #05',m:'Tugging module',loc:[9,6],bat:.64,q:1,mod:'tug'},
 {n:'PSR 1000R #01',m:'Pallet stacker',loc:[12,3],bat:.31,q:0,mod:'stack'},
 {n:'AR 500 #04',m:'Lifting module',loc:[6,8],bat:.91,q:2,mod:'lift'},
 {n:'AGV 100 #07',m:'QR-guided lifter',loc:[3,6],bat:.55,q:0,mod:'lift'}];
const jobs=[{t:'Reel to Line 3',from:[3,0],need:['lift','stack'],pri:'High'},{t:'Trolley train to staging',from:[10,5],need:['tug'],pri:'Normal'},{t:'Bin to QC bay',from:[6,7],need:['lift'],pri:'Urgent'}];
const jobsEl=document.getElementById('jobs'),rowsEl=document.getElementById('allocRows'),verdict=document.getElementById('verdict');
jobs.forEach((j,i)=>{const b=document.createElement('button');b.className='chip';b.type='button';b.textContent=j.t;b.setAttribute('aria-pressed',i===0);b.onclick=()=>{[...jobsEl.children].forEach(c=>c.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');score(j);};jobsEl.appendChild(b);});
function score(j){const pw=j.pri==='Urgent'?1:j.pri==='High'?.8:.55;
 const res=robots.map(r=>{const fit=j.need.includes(r.mod);const d=Math.abs(r.loc[0]-j.from[0])+Math.abs(r.loc[1]-j.from[1]);const parts=[Math.max(0,30-d*2),r.bat<.35?2:r.bat*25,Math.max(0,20-r.q*9),fit?25*pw:0];return{r,fit,parts,tot:fit?Math.round(parts.reduce((a,b)=>a+b)):0,d,low:r.bat<.35};});
 const best=res.filter(x=>x.fit).sort((a,b)=>b.tot-a.tot)[0];const cols=['var(--blue)','var(--good)','var(--muted)','var(--sky)'];
 rowsEl.innerHTML=res.map(x=>`<div class="alloc-row${x===best?' win':''}${x.fit?'':' na'}"><div class="who"><b>${x.r.n}</b><small>${x.r.m} · ${Math.round(x.r.bat*100)}%</small></div><div class="bar">${x.parts.map((p,i)=>`<span style="width:${x.fit?p:0}%;background:${cols[i]}"></span>`).join('')}</div><div class="sc">${x.fit?x.tot:'n/a'}</div></div>`).join('');
 const low=res.find(x=>x.fit&&x.low);
 verdict.innerHTML=`<b>${best.r.n}</b> takes “${j.t}” (${j.pri} priority): ${best.d} cells from pickup, ${Math.round(best.r.bat*100)}% battery, ${best.r.q===0?'no queued orders':best.r.q+' queued'}.${low&&low!==best?` ${low.r.n} could carry it but is low on battery, so it goes to charge.`:''} Robots without the right top module are skipped.`;}
score(jobs[0]);

/* ---------- Deadlock animation ---------- */
const dl=document.getElementById('deadlock'),dlCap=document.getElementById('dlCaption');
dl.innerHTML=`<rect x="20" y="100" width="520" height="50" rx="4" fill="var(--rack)"/>
<rect x="250" y="40" width="60" height="60" rx="4" fill="var(--surface-2)" stroke="var(--line)" stroke-dasharray="4 3"/>
<text x="280" y="34" text-anchor="middle" font-family="var(--mono)" font-size="11" fill="var(--muted)">side bay</text>
<text x="280" y="180" text-anchor="middle" font-family="var(--mono)" font-size="11" fill="var(--muted)">single-lane aisle</text>
<g id="dlA"><rect x="-22" y="-14" width="44" height="28" rx="5" fill="var(--ink)"/><rect x="16" y="-6" width="4" height="12" fill="var(--blue)"/><text y="4" text-anchor="middle" font-family="var(--mono)" font-size="10" fill="var(--surface)">A</text></g>
<g id="dlB"><rect x="-22" y="-14" width="44" height="28" rx="5" fill="var(--muted)"/><rect x="-20" y="-6" width="4" height="12" fill="var(--blue)"/><text y="4" text-anchor="middle" font-family="var(--mono)" font-size="10" fill="var(--surface)">B</text></g>
<g id="dlWarn" opacity="0"><circle cx="280" cy="125" r="16" fill="none" stroke="var(--warn)" stroke-width="2.5"/><text x="280" y="215" text-anchor="middle" font-family="var(--body)" font-weight="600" font-size="13" fill="var(--warn)">Conflict predicted, MOS re-plans</text></g>`;
const gA=dl.querySelector('#dlA'),gB=dl.querySelector('#dlB'),gW=dl.querySelector('#dlWarn');
const lerp=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t));
const caps=['Two robots are heading into the same single-lane aisle.','ANSCER MOS sees the head-on conflict before it happens.','Robot B steps into the side bay and yields.','Robot A passes through.','Robot B continues. No stop, no manual reset.'];
let dlStart=performance.now(),dlCapI=-1;
function dlFrame(t){let ax,bx,by=125,w=0,ci;
 if(t<2){ax=lerp(60,200,t/2);bx=lerp(500,360,t/2);ci=0;}
 else if(t<3){ax=200;bx=360;w=1;ci=1;}
 else if(t<4.5){ax=200;const u=(t-3)/1.5;bx=u<.5?lerp(360,280,u*2):280;by=u<.5?125:lerp(125,70,(u-.5)*2);ci=2;}
 else if(t<6.5){ax=lerp(200,500,(t-4.5)/2);bx=280;by=70;ci=3;}
 else if(t<8.5){ax=500;const u=(t-6.5)/2;bx=u<.4?280:lerp(280,60,(u-.4)/.6);by=u<.4?lerp(70,125,u/.4):125;ci=4;}
 else{ax=500;bx=60;ci=4;}
 gA.setAttribute('transform',`translate(${ax},125)`);gB.setAttribute('transform',`translate(${bx},${by})`);gW.setAttribute('opacity',w);
 if(ci!==dlCapI){dlCapI=ci;dlCap.textContent=caps[ci];}}
let dlOn=false,dlRaf=0;
function dlLoop(now){dlRaf=0;if(!dlOn||pageHidden)return;const t=(now-dlStart)/1000;dlFrame(t);if(t<9.5)dlRaf=requestAnimationFrame(dlLoop);else setTimeout(()=>{dlStart=performance.now();if(dlOn&&!dlRaf)dlRaf=requestAnimationFrame(dlLoop);},1500);}
dlFrame(0);if(reduce){dlFrame(5.5);}else onVis(dl,v=>{dlOn=v;if(v){dlStart=performance.now();if(!dlRaf)dlRaf=requestAnimationFrame(dlLoop);}});
document.getElementById('dlReplay').onclick=()=>{dlStart=performance.now();if(!reduce&&!dlRaf){dlOn=true;dlRaf=requestAnimationFrame(dlLoop);}if(reduce){let t=0;const iv=setInterval(()=>{dlFrame(t);t+=.5;if(t>9)clearInterval(iv);},250);}};

/* ---------- Charging chart ---------- */
(function(){const svg=document.getElementById('chgChart');const W=400,H=210,m={l:36,r:8,t:10,b:26},iw=W-m.l-m.r,ih=H-m.t-m.b;const X=h=>m.l+h/8*iw,Y=v=>m.t+(1-v/100)*ih;
 const a=[[0,90],[3.1,20],[4.6,92],[7.6,22],[8,22]],b=[[0,90],[1.2,72],[1.45,84],[2.6,66],[2.85,80],[4,62],[4.3,78],[5.4,60],[5.7,76],[6.9,58],[7.2,74],[8,64]];
 const line=p=>p.map((q,i)=>(i?'L':'M')+X(q[0]).toFixed(1)+' '+Y(q[1]).toFixed(1)).join(' ');let g='';
 [0,50,100].forEach(v=>{g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${m.l-6}" y="${Y(v)+4}" text-anchor="end">${v}%</text>`;});
 [0,2,4,6,8].forEach(h=>g+=`<text x="${X(h)}" y="${H-8}" text-anchor="middle">${h}h</text>`);
 g+=`<rect x="${X(3.1)}" y="${m.t}" width="${X(4.6)-X(3.1)}" height="${ih}" fill="var(--bad)" opacity=".1"/><text x="${(X(3.1)+X(4.6))/2}" y="${m.t+12}" text-anchor="middle" style="fill:var(--bad)">off floor</text>`;
 g+=`<path d="${line(a)}" fill="none" stroke="var(--bad)" stroke-width="2"/><path d="${line(b)}" fill="none" stroke="var(--blue)" stroke-width="2.6"/>`;
 b.forEach((p,i)=>{if(i&&p[1]>b[i-1][1])g+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3.2" fill="var(--blue)"/>`;});svg.innerHTML=g;})();

/* ---------- Integration hub ---------- */
(function(){const top=[['MES','Production orders'],['WMS','Stock & locations'],['ERP','Planning'],['MCS','Material control']];
 const bot=[['Machines','Load / unload'],['Conveyors','Handover points'],['Lifts','Floor-to-floor'],['Shuttles','Transfer'],['Auto doors','Open on approach'],['Robots','AMR · AGV']];
 let sp='',nd='';const box=(x,y,t,s,c)=>`<g><rect x="${x-58}" y="${y-22}" width="116" height="44" rx="8" fill="var(--surface)" stroke="${c}" stroke-width="1.3"/><text x="${x}" y="${y-2}" text-anchor="middle" font-family="var(--display)" font-size="13" font-weight="700" fill="var(--ink)">${t}</text><text x="${x}" y="${y+14}" text-anchor="middle" font-family="var(--body)" font-size="10" fill="var(--muted)">${s}</text></g>`;
 top.forEach(([t,s],i)=>{const x=95+i*150,y=62;sp+=`<path class="dash-anim${i%2?' rev':''}" stroke="var(--blue)" d="M${x} ${y+22}Q${x} 150 ${320+(x-320)*.25} 165"/>`;nd+=box(x,y,t,s,'var(--blue)');});
 bot.forEach(([t,s],i)=>{const x=70+i*100,y=i%2?408:372;sp+=`<path class="dash-anim${i%2?'':' rev'}" stroke="var(--sky)" d="M${x} ${y-22}Q${x} 320 ${320+(x-320)*.2} 296"/>`;nd+=box(x,y,t,s,'var(--line)');});
 document.getElementById('spokes').innerHTML=sp;document.getElementById('nodes').innerHTML=nd;})();

/* ---------- PIO sequence ---------- */
(function(){const svg=document.getElementById('pio');const cols=[[70,'Robot'],[220,'MOS · PIO'],[370,'Conveyor']];
 const msgs=[[0,1,'Arrived at port C3'],[1,2,'Load request'],[2,1,'Ready to receive'],[1,0,'Start transfer'],[0,2,'Roller transfer'],[2,1,'Load present (sensor)'],[1,0,'Transfer confirmed · release']];
 let g='';cols.forEach(([x,t])=>{g+=`<rect x="${x-56}" y="8" width="112" height="30" rx="6" fill="var(--blue-soft)" stroke="var(--blue)" stroke-width="1.2"/><text x="${x}" y="28" text-anchor="middle" font-size="12.5" font-weight="700" fill="var(--ink)">${t}</text><line x1="${x}" x2="${x}" y1="38" y2="330" stroke="var(--line)" stroke-dasharray="4 4"/>`;});
 msgs.forEach(([a,b,t],i)=>{const y=70+i*38,x1=cols[a][0],x2=cols[b][0],dir=x2>x1?1:-1;const last=i===msgs.length-1;
  g+=`<g class="pm" data-i="${i}"><line x1="${x1}" x2="${x2-dir*6}" y1="${y}" y2="${y}" stroke="${last?'var(--good)':'var(--blue)'}" stroke-width="2"/><path d="M${x2} ${y}l${-dir*8} -5v10z" fill="${last?'var(--good)':'var(--blue)'}"/><text x="${(x1+x2)/2}" y="${y-7}" text-anchor="middle" font-size="11" fill="${last?'var(--good)':'var(--text)'}" font-weight="${last?700:500}">${t}</text></g>`;});
 svg.innerHTML=g;const pm=[...svg.querySelectorAll('.pm')];
 if(reduce)return;let k=0,pv=false;onVis(svg,v=>pv=v);setInterval(()=>{if(!pv||pageHidden)return;k=(k+1)%(msgs.length+3);pm.forEach((e,i)=>e.style.opacity=i<k?1:.15);},700);pm.forEach(e=>e.style.transition='opacity .3s');})();

/* ---------- Workflow ---------- */
const BL={Move:{c:'var(--blue)',d:['to Buffer B2','to Line 3','to QC bay','to Dock 2']},Pick:{c:'var(--sky)',d:['reel','pallet','bin','trolley']},'Call equipment':{c:'var(--warn)',d:['open Door 2','call Lift 1','position shuttle']},'Wait':{c:'var(--muted)',d:['for line ready','for operator OK','30 s']},'Drop / handover':{c:'var(--good)',d:['to conveyor C3','at station','in buffer']}};
const pal=document.getElementById('palette'),flow=document.getElementById('wfCanvas'),fst=document.getElementById('flowStatus');
const example=[['Move','to Buffer B2'],['Pick','reel'],['Call equipment','open Door 2'],['Move','to Line 3'],['Wait','for line ready'],['Drop / handover','to conveyor C3']];
let steps=example.slice(),cnt={};
Object.keys(BL).forEach(k=>{const b=document.createElement('button');b.type='button';b.className='blk';b.innerHTML=`<i style="background:${BL[k].c}"></i>+ ${k}`;b.onclick=()=>{cnt[k]=(cnt[k]||0)+1;const d=BL[k].d[cnt[k]%BL[k].d.length];steps.push([k,d]);renderFlow();fst.textContent=`Added “${k} ${d}”.`;};pal.appendChild(b);});
function renderFlow(){flow.innerHTML='';if(!steps.length){flow.innerHTML='<span class="note">Empty workflow. Add a step from the palette above.</span>';return;}
 steps.forEach((s,i)=>{if(i){const a=document.createElement('span');a.className='arrow';a.textContent='→';flow.appendChild(a);}const el=document.createElement('button');el.type='button';el.className='step';el.style.setProperty('--c',BL[s[0]].c);el.innerHTML=`<small>STEP ${i+1}</small><b>${s[0]}</b><small>${s[1]}</small>`;el.title='Remove this step';el.onclick=()=>{steps.splice(i,1);renderFlow();fst.textContent=`Removed “${s[0]} ${s[1]}”.`;};flow.appendChild(el);});}
renderFlow();let running=false;
document.getElementById('runFlow').onclick=async()=>{if(running||!steps.length)return;running=true;const els=[...flow.querySelectorAll('.step')];
 for(let i=0;i<els.length;i++){els.forEach((e,k)=>{e.classList.toggle('run',k===i);e.classList.toggle('done',k<i);});fst.textContent=`Step ${i+1} of ${els.length}: ${steps[i][0]} ${steps[i][1]}`;await new Promise(r=>setTimeout(r,reduce?150:750));}
 els.forEach(e=>{e.classList.remove('run');e.classList.add('done');});fst.textContent=`Workflow complete: ${els.length} steps, configured without code.`;running=false;setTimeout(()=>els.forEach(e=>e.classList.remove('done')),1500);};
document.getElementById('resetFlow').onclick=()=>{steps=example.slice();renderFlow();fst.textContent='Example: deliver a reel from the buffer to Line 3 through Door 2.';};

/* ---------- Heatmap ---------- */
const hv=document.getElementById('heat'),hx=hv.getContext('2d');
const layers={'Congestion':[[6,3,1],[9,3,.8],[6,6,.6],[12,6,.5]],'Emergency stops':[[3,3,.7],[9,6,1],[12,0,.4]],'Robot errors':[[12,3,1],[0,6,.5],[6,0,.4]],'Connection drops':[[15,9,1],[15,6,.7],[12,9,.5]],'Transfer timeouts':[[3,0,1],[15,3,.8],[9,0,.4]]};
let layer='Congestion';const hl=document.getElementById('heatLayers');
Object.keys(layers).forEach((k,i)=>{const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=k;b.setAttribute('aria-pressed',i===0);b.onclick=()=>{[...hl.children].forEach(c=>c.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');layer=k;drawHeat();};hl.appendChild(b);});
let hw=0,hh=0;
function sizeHeat(){const r=hv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);hv.width=r.width*d;hv.height=r.height*d;hx.setTransform(d,0,0,d,0,0);hw=r.width;hh=r.height;}
function drawHeat(){if(!hw)return;hx.clearRect(0,0,hw,hh);const s2=Math.min((hw-24)/W,(hh-24)/H),o1=(hw-W*s2)/2,o2=(hh-H*s2)/2;
 hx.fillStyle=C['--rack'];for(let i=0;i<XS.length-1;i++)for(let j=0;j<YS.length-1;j++)hx.fillRect(o1+(XS[i]+.45)*s2,o2+(YS[j]+.45)*s2,(XS[i+1]-XS[i]-.9)*s2,(YS[j+1]-YS[j]-.9)*s2);
 const cell=s2/2;for(let gx=0;gx<=W*2;gx++)for(let gy=0;gy<=H*2;gy++){const x=gx/2,y=gy/2;if(!(XS.some(a=>Math.abs(a-x)<.3)||YS.some(a=>Math.abs(a-y)<.3)))continue;let v=0;layers[layer].forEach(([sx,sy,w])=>{v+=w*Math.exp(-((sx-x)**2+(sy-y)**2)/2.2);});v=Math.min(1,v);if(v<.06)continue;hx.globalAlpha=.25+v*.75;hx.fillStyle=v>.62?C['--bad']:C['--blue'];hx.fillRect(o1+x*s2-cell/2,o2+y*s2-cell/2,cell-1,cell-1);}
 hx.globalAlpha=1;hx.fillStyle=C['--muted'];hx.font=`500 10px ${css('--mono')}`;[['Dock 2',15,9,'right'],['Line 3',0,0,'left']].forEach(([t,x,y,al])=>{hx.textAlign=al;hx.fillText(t,o1+x*s2+(al==='right'?-6:6),o2+y*s2+(y>4?-6:14));});}
onVis(hv,v=>{if(v&&!hw){sizeHeat();drawHeat();}},'300px 0px');
let rzT;on(window,'resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{size();draw();if(hw){sizeHeat();drawHeat();}setE2E(e2eI);},150);});

/* ---------- Footer logo, ROI, mobile CTA ---------- */
(function(){const bar=document.getElementById('mcta');let heroOn=true,endOn=false;const upd=()=>bar.classList.toggle('show',!heroOn&&!endOn);
 onVis(document.getElementById('top'),v=>{heroOn=v;upd();},'0px');onVis(document.getElementById('contact'),v=>{endOn=v;upd();},'0px');})();
/* ---------- KPIs ---------- */
(function(){const u=.78,R=15,c=2*Math.PI*R;
 document.getElementById('utilDonut').innerHTML=`<circle cx="20" cy="20" r="${R}" fill="none" stroke="var(--line)" stroke-width="6"/><circle cx="20" cy="20" r="${R}" fill="none" stroke="var(--blue)" stroke-width="6" stroke-dasharray="${c*u} ${c}" transform="rotate(-90 20 20)" stroke-linecap="round"/><text x="46" y="27" font-family="var(--display)" font-weight="800" font-size="20" fill="var(--ink)">78%</text>`;
 const sv=[96.1,96.8,97.2,96.5,97.9,98.3,98.1];document.getElementById('succ').textContent=sv[6].toFixed(1)+'%';const mn=95.5,mx=98.8,pts=sv.map((v,i)=>[4+i*(112/6),36-(v-mn)/(mx-mn)*30]);
 document.getElementById('succSpark').innerHTML=`<path d="M${pts.map(p=>p.join(' ')).join(' L')} L116 40 L4 40Z" fill="var(--blue-soft)"/><path d="M${pts.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="var(--blue)" stroke-width="2"/><circle cx="${pts[6][0]}" cy="${pts[6][1]}" r="3" fill="var(--blue)"/>`;
 const vol=[12,18,26,31,28,22,30,34,29,20,14,9],bw=300/vol.length,mxv=Math.max(...vol);let g='';vol.forEach((v,i)=>{const h=v/40*52;g+=`<rect x="${i*bw+3}" y="${56-h}" width="${bw-6}" height="${h}" rx="2" fill="${v===mxv?'var(--sky)':'var(--blue)'}"/>`;if(i%2===0)g+=`<text x="${i*bw+bw/2}" y="68" text-anchor="middle" font-family="var(--mono)" font-size="8" fill="var(--muted)">${String(6+i).padStart(2,'0')}:00</text>`;});
 document.getElementById('volBars').innerHTML=g;})();


  return dispose;
}
