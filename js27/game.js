import {AYAR,ETKI,IT,B,ZONES,CROPS,QUESTS,TUT,NAMES,kenar,xpNeed,UPG,HAIR,HATS,SKIN,HAIRC,SHIRT,PANT} from './data.js';
export let S;const KEY='gambafarm1';
const L={};export const on=(e,f)=>(L[e]??=[]).push(f);export const emit=(e,...a)=>(L[e]||[]).forEach(f=>f(...a));
export const now=()=>Date.now(),rnd=a=>a[Math.random()*a.length|0],M=6e4;
const fresh=()=>({v:1,harita:2,name:'',farm:'',look:{hair:'uzun',hat:'hasir',sk:SKIN[1],hc:HAIRC[1],sh:SHIRT[0],pa:PANT[0]},coins:50,beads:20,xp:0,lvl:1,cap:100,inv:{yem:6},zones:['base'],cut:[],orders:[],truck:0,shop:Array(6).fill(0),vis:[],nv:0,q:{i:0,b:0,said:-1},st:{},kutu:[],ks:0,kb:0,gifts:[],boost:0,osb:0,theme:'e',snd:1,mus:1,muz:1,nid:7,daily:{d:'',n:0},free:{},
 objs:[0,1,2,3,4,5].map(i=>({id:i+1,t:'tarla',x:(i%3)*2+2,z:2+(i/3|0)*2,c:'bugday',s:1,e:2}))});
// ---- kayıt: ana oyun, iki güvenlik kopyası, 6 kayıt yeri. Hepsi ayrıca IndexedDB'ye aynalanır.
export const valid=o=>!!o&&o.v===1&&Array.isArray(o.objs)&&o.objs.every(q=>q&&B[q.t])&&Number.isFinite(o.coins)&&Number.isFinite(o.lvl);
const rd=k=>{try{const o=JSON.parse(localStorage.getItem(k));return valid(o)?o:null}catch{return null}};
let db;const idb=()=>db??=new Promise((y,n)=>{const r=indexedDB.open('gambafarm',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>y(r.result);r.onerror=()=>n(r.error)});
const iset=(k,v)=>idb().then(d=>new Promise(y=>{const t=d.transaction('k','readwrite');v==null?t.objectStore('k').delete(k):t.objectStore('k').put(v,k);t.oncomplete=t.onerror=t.onabort=()=>y()})).catch(()=>{});
const iget=k=>idb().then(d=>new Promise(y=>{const r=d.transaction('k').objectStore('k').get(k);r.onsuccess=()=>y(r.result);r.onerror=()=>y(null)})).catch(()=>null);
let bozuk=0,son=Promise.resolve();const wr=(k,o)=>{const s=typeof o=='string'?o:JSON.stringify(o);son=Promise.all([son,iset(k,s)]);try{localStorage.setItem(k,s);return true}catch{return false}};
export const SLOT=6,skey=i=>KEY+'.s'+i;
export async function recover(){ // ana kayıt yoksa ya da bozuksa kopyalardan döner
 try{navigator.storage?.persist?.()}catch{}
 for(let i=0;i<SLOT;i++)if(!localStorage.getItem(skey(i))){const s=await Promise.race([iget(skey(i)),new Promise(r=>setTimeout(r,1500,null))]);if(s)try{localStorage.setItem(skey(i),s)}catch{}}
 if(rd(KEY))return'';for(const k of[KEY,KEY+'.b1',KEY+'.b2']){let o=k==KEY?null:rd(k);if(!o){const s=await Promise.race([iget(k),new Promise(r=>setTimeout(r,1500,null))]);try{o=JSON.parse(s);if(!valid(o))o=null}catch{o=null}}if(o){wr(KEY,o);return'geri'}}return''}
export function load(){let r=rd(KEY);if(!r)try{const h=window.claude?.hot?.data?.S;if(valid(h))r=h}catch{}S=Object.assign(fresh(),r||{});if(S.harita!=3){S.harita=3;S.cut=[]}if(!S.depo2){S.depo2=1;if(S.cap<100)S.cap=100;for(const o of S.objs)if(o.a)for(const a of o.a)if(a.e&&a.s&&a.e-a.s>B[o.t].at*M)a.e=a.s+B[o.t].at*M}yerler();olcekle();for(const o of S.objs)if(o.c&&o.s>9&&IT[o.c]&&o.e-o.s>IT[o.c].t*M)o.e=o.s+IT[o.c].t*M;return S}
let oyunda=0;export const basla=()=>{oyunda=1};let dirty=0,no=0,lb=0;export let lastSave=0;export const touch=()=>{dirty=1};
export function save(f){if(no||(!dirty&&!f)||!S)return;dirty=0;let ok=0;if(oyunda)S.zaman=now();if(now()-lb>18e4){lb=now();const p=rd(KEY);if(p){const q=rd(KEY+'.b1');if(q)wr(KEY+'.b2',q);wr(KEY+'.b1',p)}}if(wr(KEY,S)){lastSave=now();bozuk=0;ok=1}else if(!bozuk++)emit('kayitsiz');return ok}
export const slots=()=>Array.from({length:SLOT},(_,i)=>rd(skey(i))),copies=()=>[rd(KEY+'.b1'),rd(KEY+'.b2'),rd(KEY+'.eski')];
export const slotSave=i=>{if(oyunda)S.zaman=now();const ok=wr(skey(i),S);save(1);return ok};
const go=o=>{save(1);wr(KEY+'.eski',S);wr(KEY,o);no=1;const git=()=>location.reload();Promise.race([son,new Promise(r=>setTimeout(r,1500))]).then(git,git)};
export const slotLoad=i=>{const o=rd(skey(i));if(o)go(o)},copyLoad=i=>{const o=copies()[i];if(o)go(o)};
export const reset=()=>go(fresh());
export const exportCode=()=>{const b=new TextEncoder().encode(JSON.stringify(S));let s='';b.forEach(c=>s+=String.fromCharCode(c));return'GAMBA1.'+btoa(s)};
export function importCode(c){try{c=c.trim();if(!c.startsWith('GAMBA1.'))return false;const o=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(c.slice(7)),x=>x.charCodeAt(0))));if(!valid(o))return false;go(Object.assign(fresh(),o));return true}catch{return false}}

// ---- depo
export const has=id=>S.inv[id]||0,used=()=>Object.values(S.inv).reduce((a,b)=>a+b,0),room=()=>S.cap-used();
export const add=(id,n)=>{S.inv[id]=has(id)+n;if(S.inv[id]<=0)delete S.inv[id];touch();emit('hud')};
export const can=o=>Object.entries(o).every(([k,n])=>has(k)>=n);const take=o=>{for(const k in o)add(k,-o[k])};
export const coins=n=>{S.coins+=n;touch();emit('hud')},beads=n=>{S.beads+=n;touch();emit('hud')};
export function xp(n){S.xp+=n;while(S.xp>=xpNeed(S.lvl)){S.xp-=xpNeed(S.lvl);S.lvl++;const c=S.lvl*20,b=2;S.coins+=c;S.beads+=b;if(tut())emit('sev',S.lvl);else S.gifts.push({l:S.lvl,c,b,o:AYAR.hediye.acik?gift3():[]})}touch();emit('hud')}
export const unlockedAt=l=>[...Object.values(IT).filter(i=>i.lv==l&&i.k!='mat'&&l>1),...Object.values(B).filter(b=>b.lv==l&&l>1),...ZONES.filter(z=>z.lv==l).map(z=>({id:'agac',n:z.n,zone:1}))];
export const tut=()=>S.q.i<TUT;const dur=(t,h=0)=>tut()?8000:t*M*(1-h)*(now()<S.boost?.5:1);
function stat(k,n=1){S.st[k]=(S.st[k]||0)+n;const q=QUESTS[S.q.i];touch();if(q&&q.k==k)checkQ()}
export const qp=()=>{const q=QUESTS[S.q.i];return q?Math.min(q.n,(S.st[q.k]||0)-S.q.b):0};
export function checkQ(){const q=QUESTS[S.q.i];if(!q)return;if(q.k.startsWith('b:')&&q.n==1&&S.objs.some(o=>o.t==q.k.slice(2))&&qp()<1)S.q.b=(S.st[q.k]||0)-1;
 if(q.k=='z'&&S.zones.length>1&&qp()<1)S.q.b=(S.st.z||0)-1;
 if(qp()>=q.n){S.q.i++;const nx=QUESTS[S.q.i];S.q.b=nx?S.st[nx.k]||0:0;if(q.c)S.coins+=q.c;if(q.b)S.beads+=q.b;emit('quest',q);xp(q.xp);
  if(S.q.i==TUT)S.nv=now()+25000;
  if(nx)checkQ()}emit('hud')}

// ---- komşuluk: yakındaki yapılar birbirini etkiler
export function near(o,x=o.x,z=o.z){if(!AYAR.etki.acik)return[];const a=footprint(o.t,x,z),m=AYAR.etki.menzil;return S.objs.filter(q=>{if(q.id==o.id)return 0;const b=footprint(q.t,q.x,q.z);return Math.max(b.x0-a.x1,a.x0-b.x1)<m&&Math.max(b.z0-a.z1,a.z0-b.z1)<m})}
const isT=(q,k)=>q.t==k||B[q.t].k==k;
export const gets=o=>{const n=near(o).map(q=>q.t);return{kuyu:n.includes('kuyu'),cesme:n.includes('cesme'),fener:n.includes('fener'),kovan:n.includes('kovan'),cicek:n.includes('cicek'),agac:n.includes('elma_agaci')||n.includes('incir_agaci')}};
export const effectText=(t,x,z,id)=>{if(!AYAR.etki.acik)return'';const o={t,x,z,id:id??-1},l=near(o),r=[];const e=ETKI[t];if(e){const n=l.filter(q=>isT(q,e[0])).length;r.push(n?`Yakında ${n} ${e[2]}: ${e[1]}`:`Yakınında ${e[2]} yok`)}for(const k in ETKI)if(ETKI[k][0]==t||ETKI[k][0]==B[t].k)if(l.some(q=>q.t==k))r.push(B[k].n+' yakında: '+ETKI[k][1]);return r.slice(0,2).join('. ')};
// ---- kombo
export const K={n:0,t:0,c:''};
function komb(id){if(!AYAR.kombo.acik||tut())return;K.n++;K.t=now()+AYAR.kombo.sure;K.c=id;emit('kombo',K.n)}
function kombEnd(){const n=K.n,a=AYAR.kombo,b=Math.min(a.enCok,n/a.adim|0,Math.max(0,room()));K.n=0;if(b&&K.c){add(K.c,b);xp(b*2)}emit('kombo',0,n,b,K.c)}
// ---- sürpriz sandık
function sandik(){const a=AYAR.sandik;if(!a.acik||tut())return;S.ks++;if(S.kutu.filter(k=>!k.h).length>=a.yerde)return;if(Math.random()<a.sans||S.ks>=a.garanti){S.ks=0;const k={id:S.nid++,x:-3.6+Math.random()*2,z:3.4+Math.random()*2.6};S.kutu.push(k);touch();emit('kutu',k)}}
export function openKutu(id){const k=S.kutu.find(q=>q.id==id);if(!k)return null;S.kutu=S.kutu.filter(q=>q!=k);if(k.h){const z=ZONES.find(q=>q.id==k.h),r={big:1,hz:1,coins:Math.round((120+z.c*.3)/10)*10,beads:3+(z.lv/4|0),mat:2};S.coins+=r.coins;S.beads+=r.beads;mats.forEach(m=>S.inv[m]=has(m)+r.mat);touch();emit('hud');emit('kutu',k,'del');return r}S.kb++;const a=AYAR.sandik;let r;if(Math.random()<a.buyuk||S.kb>=a.buyukGaranti){S.kb=0;r={big:1,coins:150+S.lvl*60,beads:8}}else{const u=Math.random();r=u<.5?{coins:15+S.lvl*12}:u<.75?{mat:2}:u<.92?{beads:2}:{boost:5}}if(r.coins)S.coins+=r.coins;if(r.beads)S.beads+=r.beads;if(r.mat)mats.forEach(m=>S.inv[m]=has(m)+r.mat);if(r.boost)S.boost=Math.max(now(),S.boost)+r.boost*M;touch();emit('hud');emit('kutu',k,'del');return r}
// ---- seviye hediyesi: üçünden biri
function gift3(){const c=rnd(CROPS.filter(c=>IT[c].lv<=S.lvl)),h=[['altin',S.lvl*45],['boncuk',4],['mat',2],['tohum',10,c]];if(!tut())h.push(['bereket',AYAR.hediye.bereketDk],['siparis',AYAR.hediye.siparis]);return h.sort(()=>Math.random()-.5).slice(0,3)}
export function takeGift(i){const g=S.gifts.shift();if(!g)return;const h=g.o[i];if(h){const [k,n,c]=h;if(k=='altin')S.coins+=n;if(k=='boncuk')S.beads+=n;if(k=='mat')mats.forEach(m=>S.inv[m]=has(m)+n);if(k=='tohum')S.inv[c]=has(c)+n;if(k=='bereket')S.boost=Math.max(now(),S.boost)+n*M;if(k=='siparis')S.osb+=n}touch();emit('hud')}

// ---- arazi
export const C=1.2,footprint=(t,x,z)=>{const b=B[t];if(b.k=='sabit'){const f=FIX0[SI[t.slice(2)]];return{x0:f.x0+x*C,x1:f.x1+x*C,z0:f.z0+z*C,z1:f.z1+z*C}}return{x0:x*C,z0:z*C,x1:(x+b.w)*C,z1:(z+b.h)*C}};
export const center=o=>{const b=B[o.t];if(b.k=='sabit'){const f=footprint(o.t,o.x,o.z);return[(f.x0+f.x1)/2,(f.z0+f.z1)/2]}return[(o.x+b.w/2)*C,(o.z+b.h/2)*C]};
// ilk dördü (ev, depo, pano, tezgâh) taşınabilir; S.yer kaydırmayı kare olarak tutar
const SB=['ev','depo','pano','tezgah','paytak','komsu'],SI={ev:0,depo:1,pano:2,tezgah:3,paytak:8,komsu:9};export const sabit=k=>({id:k,t:'y_'+k,x:S.yer[k]?.[0]||0,z:S.yer[k]?.[1]||0});
export const yerler=()=>{S.yer??={};for(const k of SB){const o=sabit(k);FIX[SI[k]]=footprint(o.t,o.x,o.z)}
 // Paytak'ın evi ilk kez geliyor: yeri doluysa en yakın boşluğa kurulur
 if(!S.yer.paytak){let b=null,bd=1e9;for(let i=-14;i<26;i++)for(let j=-14;j<6;j++){const d=i*i+j*j;if(d<bd&&fits('y_paytak',i,j)){bd=d;b=[i,j]}}if(b){S.yer.paytak=b;const o=sabit('paytak');FIX[8]=footprint(o.t,...b)}}if(!S.yer.komsu){let b=null,bd=1e9;for(let i=-14;i<26;i++)for(let j=-14;j<6;j++){const d=i*i+j*j;if(d<bd&&fits('y_komsu',i,j)){bd=d;b=[i,j]}}if(b){S.yer.komsu=b;const o=sabit('paytak');FIX[9]=footprint(o.t,...b)}}};
// boyutlar değişti: eski çiftlikte üst üste gelen varsa bir kez en yakın boşluğa kaydırılır
export function olcekle(){if(S.olcek)return;S.olcek=1;const yak=(t,x,z,id)=>{let b=null,bd=1e9;for(let i=-14;i<15;i++)for(let j=-14;j<15;j++){const d=i*i+j*j;if(d<bd&&fits(t,x+i,z+j,id)){bd=d;b=[x+i,z+j]}}return b},it=l=>l.forEach(o=>{if(fits(o.t,o.x,o.z,o.id))return;const b=yak(o.t,o.x,o.z,o.id);if(b)[o.x,o.z]=b});it(S.objs.filter(o=>B[o.t].k=='deco'));for(const k of SB){const o=sabit(k);if(fits(o.t,o.x,o.z))continue;const b=yak(o.t,o.x,o.z);if(b){S.yer={...S.yer,[k]:b};yerler()}}it(S.objs)}
const FIX0=[{x0:-3.9,z0:-5.3,x1:1.4,z1:.2},{x0:3.1,z0:-4.72,x1:8,z1:.2},{x0:-6,z0:6.9,x1:-3.7,z1:8},{x0:-1.6,z0:7.8,x1:1.7,z1:9.5},{x0:-10.2,z0:-6.7,x1:-4.8,z1:-4},{x0:-13.5,z0:-30,x1:-8.5,z1:-25.3},{x0:13,z0:-28.5,x1:18,z1:-23.5},{x0:-2.8,z0:-43.6,x1:2.8,z1:-38.4},{x0:-9.5,z0:2.35,x1:-6.1,z1:4.45},{x0:12.5,z0:-4.35,x1:16.65,z1:-.15}];
// yapıların altına denk gelen ağaçlar gizlenir (harita değişince eski çiftlikler bozulmasın)
export const FIX=FIX0.map(f=>({...f}));
export const fitTrees=()=>[...S.objs,...SB.map(sabit)].forEach(o=>{const f=footprint(o.t,o.x,o.z);TREES.forEach((q,i)=>{if(q[0]>f.x0-.5&&q[0]<f.x1+.5&&q[1]>f.z0-.5&&q[1]<f.z1+.5&&!S.cut.includes(i)){S.cut.push(i);emit('cut',i,1)}})});
export let TREES=[];export const setTrees=t=>TREES=t;
// yeni arazi ile çiftliğin arası da açılır
export const kopru=z=>{const dx=-z.x,dz=-3.5-z.z,L=Math.hypot(dx,dz),t=Math.max(0,(L-14)/L);return[z.x+dx*t,z.z+dz*t]};
export const koprude=(z,x,y,m=0)=>{const [a,b]=kopru(z),dx=a-z.x,dy=b-z.z,t=Math.max(0,Math.min(1,((x-z.x)*dx+(y-z.z)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(z.x+dx*t-x,z.z+dy*t-y)<z.r*.9+m};
// açılan her arazide bir kez çıkan hazine
export function hazine(z,yeni){S.hz??={};if(S.hz[z.id])return;S.hz[z.id]=1;let p=[z.x,z.z];const dolu=(x,y)=>S.objs.some(o=>{const f=footprint(o.t,o.x,o.z);return x>f.x0-.9&&x<f.x1+.9&&y>f.z0-.9&&y<f.z1+.9})||FIX.some(f=>x>f.x0-1&&x<f.x1+1&&y>f.z0-1&&y<f.z1+1);for(let r=0;r<z.r;r+=.8){let ok=0;for(let a=0;a<10&&!ok;a++){const q=a*.628+1.57,x=z.x+Math.cos(q)*r,y=z.z+Math.sin(q)*r;if(!dolu(x,y)&&y<10){p=[x,y];ok=1}}if(ok)break}
 TREES.forEach((q,i)=>{if(Math.hypot(q[0]-p[0],q[1]-p[1])<2.2&&!S.cut.includes(i)){S.cut.push(i);emit('cut',i,1)}});const k={id:S.nid++,x:p[0],z:p[1],h:z.id};S.kutu.push(k);touch();emit('kutu',k);if(yeni)emit('hazine',k)}
export const inside=(x,z,m=.1)=>z<10.9&&ZONES.some(c=>c.id!='base'&&S.zones.includes(c.id)&&koprude(c,x,z,-m))||ZONES.some(c=>S.zones.includes(c.id)&&Math.hypot(x-c.x,z-c.z)<kenar(c,Math.atan2(z-c.z,x-c.x))-m)&&z<10.9;
// kamyon yolunun üstüne bina kurulmaz
let YOL=[];export const setYol=y=>YOL=y;export const yolda=(t,x,z)=>{const f=footprint(t,x,z),m=1.6;return YOL.some(p=>p[0]>f.x0-m&&p[0]<f.x1+m&&p[1]>f.z0-m&&p[1]<f.z1+m)};
export function fits(t,x,z,ign){const f=footprint(t,x,z);if(yolda(t,x,z))return false;for(const [a,b] of[[f.x0,f.z0],[f.x1,f.z0],[f.x0,f.z1],[f.x1,f.z1],[(f.x0+f.x1)/2,(f.z0+f.z1)/2]])if(!inside(a,b))return false;
 const hit=g=>f.x0<g.x1-.02&&f.x1>g.x0+.02&&f.z0<g.z1-.02&&f.z1>g.z0+.02;if(FIX.some((g,i)=>t!='y_'+SB.find(k=>SI[k]==i)&&hit(g)))return false;if(S.objs.some(o=>o.id!=ign&&hit(footprint(o.t,o.x,o.z))))return false;return true}
export const count=t=>S.objs.filter(o=>o.t==t).length;
export const cost=t=>{const q=QUESTS[S.q.i];if(q&&q.free==t&&!count(t))return 0;const b=B[t];return b.k=='plot'?b.c+Math.max(0,count(t)-6)*10:b.k=='deco'||b.k=='tree'?b.c:b.c};
export function canBuild(t){const b=B[t];if(S.lvl<b.lv)return'Seviye '+b.lv;if(b.max&&count(t)>=b.max(S.lvl))return'Sınır doldu';return''}
export function build(t,x,z){const b=B[t],c=cost(t);if(canBuild(t)||!fits(t,x,z))return null;if(b.b){if(S.beads<b.b)return null;beads(-b.b)}else{if(S.coins<c)return null;coins(-c)}
 const o={id:S.nid++,t,x,z};if(b.k=='pen')o.a=Array.from({length:t=='kumes'?3:1},()=>({e:0}));if(b.k=='mach'){o.n=2;o.q=[];o.d=[]}if(b.k=='tree'){o.s=now();o.e=now()+b.t*M;if(!b.inf)o.l=b.life}
 S.objs.push(o);fitTrees();emit('obj',o,'new');xp(b.k=='deco'?1:b.k=='plot'?2:6);stat('b:'+t);return o}
export const move=(o,x,z)=>{if(!fits(o.t,x,z,o.id))return false;if(B[o.t].k=='sabit'){S.yer={...S.yer,[o.id]:[x,z]};yerler();fitTrees();touch();emit('yer',o.id);return true}o.x=x;o.z=z;fitTrees();touch();emit('obj',o,'move');return true};
export const remove=o=>{S.objs=S.objs.filter(q=>q!=o);touch();emit('obj',o,'del')};
export function buyZone(z){if(S.lvl<z.lv||S.coins<z.c||S.zones.includes(z.id))return false;coins(-z.c);S.zones.push(z.id);emit('zone',z);xp(10+z.lv*3);stat('z');hazine(z,1);return true}
export const cutCost=8;export function cutTree(i){if(S.coins<cutCost||S.cut.includes(i)||room()<1)return false;coins(-cutCost);S.cut.push(i);if(Math.random()<.45){add('tahta',1);emit('drop','tahta')}emit('cut',i);xp(1);return true}

// ---- tarla, hayvan, ağaç
const mats=['tahta','civi','ip'];const luck=p=>{if(!tut()&&Math.random()<p&&room()>0){const m=rnd(mats);add(m,1);emit('drop',m);return m}};
export const stage=o=>{const T=now();if(!o.c)return-1;if(T>=o.e)return 3;const f=(T-o.s)/(o.e-o.s);return f<.2?0:f<.6?1:2};
export const seedCost=c=>has(c)?0:c=='bugday'&&S.coins<3?0:Math.ceil(IT[c].p*.8);
export function plant(o,c){if(o.c||S.lvl<IT[c].lv)return'';const k=seedCost(c);if(has(c))add(c,-1);else if(S.coins>=k)coins(-k);else return'para';o.c=c;o.s=now();o.e=now()+dur(IT[c].t,gets(o).kuyu?AYAR.etki.kuyu:0);emit('obj',o,'up');stat('p:'+c);return'ok'}
export function harvest(o){if(stage(o)!=3)return'';if(room()<2)return'dolu';const c=o.c,ek=gets(o).kovan&&!tut()&&room()>2&&Math.random()<AYAR.etki.tozlasma?1:0;o.c=null;add(c,2+ek);emit('obj',o,'up');emit('got',c,2+ek,o);komb(c);sandik();xp(IT[c].xp);stat('h:'+c);luck(.07);return'ok'}
export const aState=a=>!a.e?'ac':now()>=a.e?'hazir':'bekle';
export function feed(o,a){const b=B[o.t];if(a.e)return'';if(!has(b.feed))return'yem';add(b.feed,-1);a.s=now();a.e=now()+dur(b.at,gets(o).cesme?AYAR.etki.cesme:0);stat('f:'+b.an);emit('obj',o,'up');return'ok'}
export function collect(o,a){const b=B[o.t];if(aState(a)!='hazir')return'';if(room()<1)return'dolu';a.e=0;add(b.prod,1);emit('got',b.prod,1,o);komb(b.prod);sandik();xp(IT[b.prod].xp);stat('c:'+b.prod);luck(.09);emit('obj',o,'up');return'ok'}
export function buyAnimal(o){const b=B[o.t];if(o.a.length>=b.cap||S.coins<b.ac)return false;coins(-b.ac);o.a.push({e:0});xp(3);emit('obj',o,'up');return true}
export function pickTree(o){const b=B[o.t];if(now()<o.e||o.l<=0)return'';if(room()<3)return'dolu';const g=gets(o),n=b.inf?1+(g.cicek?1:0)+(g.agac?1:0):3+(g.kovan?1:0);add(b.prod,n);emit('got',b.prod,n,o);komb(b.prod);sandik();xp(IT[b.prod].xp*2);stat('h:'+b.prod);if(!b.inf)o.l--;o.s=now();o.e=now()+b.t*M;emit('obj',o,'up');return'ok'}
// ---- üretim
export const recipes=t=>Object.values(IT).filter(i=>i.m==t);
export function cook(o,r){const i=IT[r];if(S.lvl<i.lv||i.m!=o.t)return'';if(o.q.length>=o.n)return'sira';if(!can(i.in))return'malzeme';take(i.in);const s=Math.max(now(),o.q.length?o.q[o.q.length-1].e:0);o.q.push({r,s,e:s+dur(i.t,gets(o).fener?AYAR.etki.fener:0)});touch();emit('obj',o,'up');return'ok'}
export function takeDone(o){let n=0;while(o.d.length){const r=o.d[0],k=IT[r].out||1;if(room()<k){if(!n)return'dolu';break}o.d.shift();add(r,k);emit('got',r,k,o);xp(IT[r].xp);stat('m:'+r);luck(.08);n++}emit('obj',o,'up');return n?'ok':''}
export const slotCost=o=>3+(o.n-2)*4;export const addSlot=o=>{const c=slotCost(o);if(S.beads<c||o.n>=6)return false;beads(-c);o.n++;touch();return true};
export const rush=e=>Math.max(1,Math.ceil((e-now())/(5*M)));
export function speed(o){const T=now();let e;if(o.q){const j=o.q[0];if(!j)return false;const c=rush(j.e);if(S.beads<c)return false;beads(-c);const d=j.e-T;o.q.forEach(q=>{q.s-=d;q.e-=d})}else if(o.a){const w=o.a.filter(a=>a.e>T);if(!w.length)return false;const c=rush(Math.max(...w.map(a=>a.e)));if(S.beads<c)return false;beads(-c);w.forEach(a=>a.e=T)}else{if(!(o.e>T))return false;const c=rush(o.e);if(S.beads<c)return false;beads(-c);o.e=T}tick();emit('obj',o,'up');return true}
export function upgrade(){const u=UPG(S.cap);if(!can({tahta:u.need,civi:u.need,ip:u.need}))return false;take({tahta:u.need,civi:u.need,ip:u.need});S.cap=u.cap;stat('u');emit('hud');return true}
export const matCost=()=>mats.reduce((a,m)=>a+Math.max(0,UPG(S.cap).need-has(m)),0)*2;
export function fillMats(){const c=matCost(),u=UPG(S.cap).need;if(!c||S.beads<c)return false;beads(-c);mats.forEach(m=>{if(has(m)<u)S.inv[m]=u});return upgrade()}

// ---- sipariş
const makeable=()=>Object.values(IT).filter(i=>S.lvl>=i.lv&&(!(i.t>48&&i.k=='crop')||has(i.id)>3)&&i.k!='mat'&&i.k!='feed'&&(i.k=='crop'||(i.m?count(i.m):S.objs.some(o=>B[o.t].prod==i.id))));
export function newOrder(){const l=makeable(),o={who:rnd(NAMES),in:{}};const n=Math.min(l.length,1+(Math.random()*Math.min(3,1+S.lvl/3)|0));while(Object.keys(o.in).length<n){const top=Math.random()<.65?l.slice().sort((a,b)=>b.lv-a.lv).slice(0,7):l,i=rnd(top);o.in[i.id]??=i.k=='crop'?2+(Math.random()*(3+S.lvl/3)|0):1+(Math.random()*Math.min(3,1+S.lvl/5)|0)}
 let v=0;for(const k in o.in)v+=IT[k].p*o.in[k];o.c=Math.round(v*(1.2+Math.random()*.35))+3;o.x=Math.max(2,Math.round(v*.17)+1);return o}
export function fillOrders(){const n=Math.min(6,2+(S.lvl/2|0));if(!S.orders.length&&S.lvl<3&&!S.st.o)S.orders=[{who:'Ayşe Teyze',in:{ekmek:1,bugday:2},c:45,x:8}];if(tut())return;while(S.orders.length<n)S.orders.push(newOrder());S.orders.forEach((o,i)=>{if(o.w&&now()>=o.w)S.orders[i]=newOrder()})}
export function send(i){const o=S.orders[i];if(!o||o.w||now()<S.truck||!can(o.in))return false;take(o.in);S.truck=now()+(tut()?6000:14000);S.orders[i]={w:now()+2500};if(tut())S.orders=[];emit('truck',o);if(S.osb>0){S.osb--;o.c=Math.round(o.c*(1+AYAR.hediye.siparisBonus))}coins(o.c);xp(o.x);stat('o');if(Math.random()<.12){beads(1);emit('drop','boncuk')}else luck(.25);return true}
export const trash=i=>{if(tut())return;S.orders[i]={w:now()+90000};touch()};
export const orderReady=()=>S.orders.some(o=>!o.w&&can(o.in));
// ---- tezgâh
export const SHOPLV=3;
export function shopPut(i,id,n,p){if(S.shop[i]||has(id)<n||n<1)return false;add(id,-n);const r=p/IT[id].p,m=(.35+n*.05)*(S.lvl<8?1:S.lvl<11?2:3)*r**3.2;S.shop[i]={id,n,p,t:now()+m*(.5+Math.random())*M};touch();return true}
export const sold=s=>s&&now()>=s.t;export function shopTake(i){const s=S.shop[i];if(!sold(s))return 0;S.shop[i]=0;const c=s.n*s.p;coins(c);stat('s');xp(Math.max(1,Math.round(c/14)));return c}
export const shopBack=i=>{const s=S.shop[i];if(!s||sold(s)||room()<s.n)return false;add(s.id,s.n);S.shop[i]=0;return true};
// ---- ziyaretçi
export function visitor(){if(tut()||S.lvl<2||S.vis.length>=2)return;const l=makeable(),i=rnd(l),n=i.k=='crop'?2+(Math.random()*4|0):1+(Math.random()*2|0);const v={id:S.nid++,who:rnd(NAMES),i:i.id,n,c:Math.round(IT[i.id].p*n*(1.35+Math.random()*.4))+2,look:{hair:rnd(HAIR),hat:rnd(HATS),sk:rnd(SKIN),hc:rnd(HAIRC),sh:rnd(SHIRT),pa:rnd(PANT)}};S.vis.push(v);touch();emit('vis',v,'in')}
export function serve(v,ok){if(ok){if(has(v.i)<v.n)return false;add(v.i,-v.n);coins(v.c);xp(Math.max(1,Math.round(v.c/9)));stat('v')}S.vis=S.vis.filter(q=>q!=v);S.nv=now()+(S.lvl<8?.6+Math.random():2+Math.random()*3)*M;touch();emit('vis',v,'out');return true}
// ---- günlük hediye
export const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
export const DAILY=[{c:50},{b:2},{c:100},{m:2},{c:180},{b:4},{b:10}];export const dailyReady=()=>!tut()&&S.daily.d!=today();
export function takeDaily(){if(!dailyReady())return null;const g=DAILY[S.daily.n%7];S.daily.n++;S.daily.d=today();if(g.c)S.coins+=g.c*Math.max(1,S.lvl/3|0);if(g.b)S.beads+=g.b;if(g.m)mats.forEach(m=>S.inv[m]=has(m)+1);touch();emit('hud');return g}

// ---- sonra gel: oyuncu yokken neler oldu
export function gelis(){const z=S.zaman||0,T=now(),yok=T-z;if(tut()||!z||yok<5*M){oyunda=1;return null}tick();const l={};const p=(id,n=1)=>l[id]=(l[id]||0)+n;let para=0,sira=null;const ne=(id,e)=>{if(e>T&&(!sira||e<sira.e))sira={id,e}};
 for(const o of S.objs){const b=B[o.t];if(o.c){if(o.e<=T)p(o.c,2);else ne(o.c,o.e)}if(o.a)o.a.forEach(a=>{if(a.e){if(a.e<=T)p(b.prod);else ne(b.prod,a.e)}});if(b.k=='tree'&&(b.inf||o.l>0)){if(o.e<=T)p(b.prod,b.inf?1:3);else ne(b.prod,o.e)}if(o.d){o.d.forEach(r=>p(r,IT[r].out||1));if(o.q[0])ne(o.q[0].r,o.q[0].e)}}
 S.shop.forEach(s=>{if(s&&s.t<=T)para+=s.n*s.p});oyunda=1;const hed=yok>4*60*M?20+S.lvl*15:0;if(hed)S.coins+=hed;S.zaman=T;touch();emit('hud');return{yok,l,para,sira,hed}}
export const hazir=()=>{const T=now();let n=0;for(const o of S.objs){const b=B[o.t];if(o.c&&o.e<=T)n++;if(o.a)n+=o.a.filter(a=>a.e&&a.e<=T).length;if(b.k=='tree'&&(b.inf||o.l>0)&&o.e<=T)n++;if(o.d)n+=o.d.length+o.q.filter(q=>q.e<=T).length}return n+S.shop.filter(sold).length};
export function tick(){const T=now();if(K.n&&T>K.t)kombEnd();for(const o of S.objs)if(o.q)while(o.q.length&&T>=o.q[0].e){o.d.push(o.q.shift().r);touch();emit('obj',o,'done')}
 fillOrders();if(!tut()){if(!S.nv)S.nv=T+M;if(T>=S.nv){S.nv=T+(S.lvl<8?.8+Math.random():2.5+Math.random()*3)*M;visitor()}}}

// ---- yan komşu: sadece eksiğin olanı satar, sadece kendi ihtiyacını alır.
// Denge: 1,5 katına satar, 1,05 katına alır; aldığını ona geri satamazsın; kısa sürede en çok 3 alışveriş.
export const KOMSU={ad:'Nermin Teyze',hak:3,yenile:90,al:1.5,sat:1.05};
const km=()=>S.km??={n:KOMSU.hak,t:now(),c:{},g:{},ist:[]};
export function komsuHak(){const k=km(),T=now(),d=KOMSU.yenile*1000;if(k.n>=KOMSU.hak)k.t=T;while(k.n<KOMSU.hak&&T-k.t>=d){k.n++;k.t+=d}return{n:k.n,e:k.t+d}}
// şu an gerçekten eksik olanlar: siparişler, ziyaretçiler, aç hayvanlar, sıradaki üretim görevi
export function eksik(){const L=new Map(),e=(k,n)=>{const q=n-has(k);if(q>0&&IT[k].k!='mat')L.set(k,Math.max(L.get(k)||0,q))};
 for(const o of S.objs)if(o.a){const n=o.a.filter(a=>!a.e).length;if(n)e(B[o.t].feed,n)}
 for(const o of S.orders)if(!o.w)for(const k in o.in)e(k,o.in[k]);for(const v of S.vis)e(v.i,v.n);
 const q=QUESTS[S.q.i];if(q?.k.startsWith('m:')&&qp()<q.n){const r=IT[q.k.slice(2)];for(const k in r.in)e(k,r.in[k])}
 return[...L].map(([id,n])=>({id,n}))}
const enc=k=>IT[k].k=='crop'?5:IT[k].k=='prod'?2:3;
export function komsuSatar(){const k=km(),T=now();return eksik().filter(o=>!(k.c[o.id]>T)).slice(0,3).map(({id,n})=>{n=Math.min(n,enc(id));return{id,n,c:Math.ceil(IT[id].p*n*KOMSU.al)}})}
export function komsudanAl(id){const o=komsuSatar().find(o=>o.id==id),k=km();if(!o)return'yok';if(komsuHak().n<1)return'hak';if(S.coins<o.c)return'para';if(room()<o.n)return'dolu';coins(-o.c);add(id,o.n);k.n--;k.c[id]=now()+(IT[id].k=='prod'?6:3)*M;k.g[id]=now()+30*M;stat('k');return'ok'}
export function komsuIster(){const k=km(),T=now(),ek=new Set(eksik().map(q=>q.id));for(let i=0;i<3;i++){const o=k.ist[i];if(o&&(o.w?T<o.w:T<o.t&&!ek.has(o.i)))continue;const l=makeable().filter(q=>!ek.has(q.id)&&!(k.g[q.id]>T)&&!k.ist.some((p,j)=>j!=i&&p&&p.i==q.id));if(!l.length){k.ist[i]={w:T+M};continue}const q=rnd(l),n=q.k=='crop'?2+(Math.random()*4|0):1+(Math.random()*2|0);k.ist[i]={i:q.id,n,c:Math.max(1,Math.round(q.p*n*KOMSU.sat)),t:T+12*M};touch()}return k.ist}
// siparişine lazım olanı satmadan önce uyarmak için
export const lazim=(id,n)=>S.orders.some(o=>!o.w&&o.in[id]&&has(id)-n<o.in[id]&&has(id)>=o.in[id]);
export function komsuyaSat(i){const k=km(),o=k.ist[i];if(!o||o.w||has(o.i)<o.n)return 0;add(o.i,-o.n);coins(o.c);xp(Math.max(1,Math.round(o.c/12)));k.ist[i]={w:now()+(100+Math.random()*100)*1000};stat('ks');return o.c}
export const komsuBekler=()=>!tut()&&komsuIster().find(o=>!o.w&&has(o.i)>=o.n&&!lazim(o.i,o.n));

// ---- düzenleme modu: oyuncunun döşediği ve sildiği taşlı yol
export const YK=.6;const yKod=(x,z)=>(Math.round(x/YK)+100)*1000+Math.round(z/YK)+100;export const yYer=k=>[(Math.floor(k/1000)-100)*YK,(k%1000-100)*YK];
export const yolum=()=>S.yol??={a:[],s:[]};
const asfaltta=(x,z)=>YOL.some(p=>Math.hypot(p[0]-x,p[1]-z)<2);
export function yolDose(x,z){if(!inside(x,z,.5)||z>10.3)return'disari';if(asfaltta(x,z))return'asfalt';const q=yolum(),k=yKod(x,z),[a,b]=yYer(k);const n=q.s.length;q.s=q.s.filter(c=>{const [u,v]=yYer(c);return Math.hypot(u-a,v-b)>1});if(q.a.includes(k))return n!=q.s.length?[a,b]:'';if(q.a.length>=1800)return'cok';q.a.push(k);touch();return[a,b]}
export function yolSil(x,z,var1){if(!inside(x,z,.2))return'disari';const q=yolum(),k=yKod(x,z),[a,b]=yYer(k),n=q.a.length;q.a=q.a.filter(c=>{const [u,v]=yYer(c);return Math.hypot(u-a,v-b)>1});if(var1&&!q.s.includes(k))q.s.push(k);else if(n==q.a.length)return'';touch();return[a,b]}
export const yolGeri=o=>{S.yol=o;touch()};
