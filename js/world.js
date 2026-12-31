import * as X from './models.js';
import * as Gm from './game.js';
import {B,ZONES,IT,ETKI,AYAR} from './data.js';
const {T,TH,G,at,box,cyl,sph,ico,mat,M}=X;const V=(x,y,z)=>new T.Vector3(x,y,z);
let rr,scene,cam,sun,hemi,ground,fog,fogC,fogT,sea,seaT,W=innerWidth,H=innerHeight;
export const view={x:0,z:1,d:128,tx:0,tz:2,td:128,vx:0,vz:0};const EL=.95;
const vm=new T.MeshLambertMaterial({vertexColors:true}),vmG=new T.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.75});
const THEMES={e:{t:TH.e,h:'b'},a:{t:TH.a,h:'a'},c:{t:TH.c,h:'c'}};let th=THEMES.e;
const cache={};export const geo=(k,f,q=X.MD)=>{k=th.h+k;if(!cache[k]){X.reseed(11);X.setQ(q);cache[k]=X.bake(f());cache[k].computeBoundingSphere()}return cache[k]};
const mesh=(k,f,q)=>{const m=new T.Mesh(geo(k,f,q),vm);m.castShadow=m.receiveShadow=true;return m};
const put=(m,x,z,ry=0,s=1,y=0)=>{m.position.set(x,y,z);m.rotation.y=ry;m.scale.setScalar(s);return m};
const objs=new Map(),fixed=[],vis=new Map(),anim=[];export let hero,goose,truck;
let R0=1;const R=()=>(R0=(R0*16807)%2147483647)/2147483647;
const ROADS=[[[-48,-14],[-20,-8],[-7,-5],[-1.2,-1.2]],[[48,-16],[20,-9],[7,-5],[-1.2,-1.2]],[[-1.2,0],[-2.4,5],[-2.6,9.8]],[[7,-5],[9,-20],[4,-48]]];
const segD=(x,z)=>{let m=99;for(const r of ROADS)for(let i=1;i<r.length;i++){const p=r[i],q=r[i-1],dx=p[0]-q[0],dz=p[1]-q[1],u=Math.max(0,Math.min(1,((x-q[0])*dx+(z-q[1])*dz)/(dx*dx+dz*dz)));m=Math.min(m,Math.hypot(q[0]+u*dx-x,q[1]+u*dz-z))}return m};
const LAND=[[-6.5,-21,4],[11.5,-16.5,3.4],[8,-33,4.4],[-9,-38,4],[17,-29,4]];

function soft(x,N,n,col,al,r0,r1){for(let i=0;i<n;i++){const r=r0+R()*(r1-r0),a=R()*N,b=R()*N,c=col(i),g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,`rgba(${c},${al(i)})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)}}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join();
function groundTex(){R0=77;const N=2048,U=N/100,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),t=th.t,P=(a,b)=>[(a+50)*U,(b+50)*U];
 x.fillStyle=t.grass[0];x.fillRect(0,0,N,N);soft(x,N,420,i=>rgb(t.grass[1+i%2]),()=>.75,26,84);
 const wave=(z,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(0,N);for(let a=-50;a<=50;a+=.5)x.lineTo(...P(a,z+Math.sin(a*.5)*.5+Math.sin(a*1.3)*.2));x.lineTo(N,N);x.fill()};
 wave(11.1,'#f3dfa8');wave(12.5,'#e6f7f7');wave(12.75,th.h=='c'?'#5fb9b5':'#35b3d6');wave(15.5,t.water);
 x.lineCap=x.lineJoin='round';for(const [w,col] of[[1.3,'rgba(120,80,30,.35)'],[1.05,t.road]])for(const r of ROADS){x.strokeStyle=col;x.lineWidth=w*U;x.beginPath();r.forEach((p,i)=>x[i?'lineTo':'moveTo'](...P(...p)));x.stroke()}
 for(const [a,b,r] of[[-1.2,-1.5,3.1],[5.4,-1.2,2.3],[.05,8.8,1.5],[-6.5,-20,2.6],[8,-31.5,3]]){x.fillStyle=t.road;x.beginPath();for(let i=0;i<14;i++){const q=i/14*6.283,k=r*(.9+R()*.18);x.lineTo(...P(a+Math.cos(q)*k,b+Math.sin(q)*k*.8))}x.fill()}
 const q=new T.CanvasTexture(c);q.colorSpace=T.SRGBColorSpace;q.anisotropy=8;return q}
const jag=(z,g=1)=>{R0=(z.x*31+z.z*17+999)|0;const n=Math.round(z.r*7.4)&~1,o=[];for(let i=0;i<n;i++){const a=i/n*6.2832,k=(z.r+(i%2?-.32:.2)+R()*.3+Math.sin(a*3+z.x)*.18)*g;o.push([z.x+Math.cos(a)*k,z.z+Math.sin(a)*k])}return o};
let grow=null;
export function drawFog(){const N=1536,U=N/100;if(!fogC){fogC=document.createElement('canvas');fogC.width=fogC.height=N;fogC.b=document.createElement('canvas');fogC.b.width=fogC.b.height=N;R0=5;const x=fogC.b.getContext('2d');x.fillStyle='rgba(247,232,205,.54)';x.fillRect(0,0,N,N);soft(x,N,240,i=>i%3?'255,248,232':'236,214,176',i=>i%3?.36:.2,38,120);fogT=new T.CanvasTexture(fogC);fogT.colorSpace=T.SRGBColorSpace;fogT.anisotropy=8}
 const x=fogC.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(fogC.b,0,0);x.globalCompositeOperation='source-over';x.lineJoin='round';
 const Z=ZONES.filter(z=>Gm.S.zones.includes(z.id)).map(z=>{const pts=jag(z,grow&&grow.id==z.id?grow.k:1);const p=new Path2D();pts.forEach((q,i)=>p[i?'lineTo':'moveTo']((q[0]+50)*U,(q[1]+50)*U));p.closePath();return p});
 for(const [w,a] of[[58,.1],[34,.14],[16,.22],[7,.95]]){x.strokeStyle=`rgba(255,251,238,${a})`;x.lineWidth=w;Z.forEach(p=>x.stroke(p))}
 x.globalCompositeOperation='destination-out';x.fillStyle='#000';Z.forEach(p=>x.fill(p));x.globalCompositeOperation='source-over';fogT.needsUpdate=true}
export function openZone(z){grow={id:z.id,k:.05};focus(z.x,z.z,120)}

let trees=[],treeI=[];
function genTrees(){R0=4242;const cs=[];for(let i=0;i<46;i++)cs.push([(R()-.5)*62,-46+R()*56]);const keep=[...LAND],o=[];const plots=[-.6,1.8,7.8,8];
 for(let i=0;i<14000&&o.length<290;i++){const c=cs[R()*cs.length|0],x=c[0]+(R()-.5)*9,z=c[1]+(R()-.5)*7;if(z>10||segD(x,z)<1.4)continue;const b=Math.hypot(x,z);
  if(b<12.9&&b>12.1)continue;if(b<12.2&&((x>-1.2&&x<11.6&&z>-.6&&z<9)||(x>-10.6&&x<-2.8&&z>-.9&&z<8.6)||(z<1&&x>-9.8&&x<8.2&&z>-6.9)))continue;
  let bad=0;for(const w of ZONES){if(w.id=='base'||w.soon)continue;const q=Math.hypot(x-w.x,z-w.z);if(Math.abs(q-w.r)<.55||(q<w.r-1&&R()<.8))bad=1}if(bad)continue;
  if(keep.some(p=>Math.hypot(p[0]-x,p[1]-z)<p[2]))continue;keep.push([x,z,1.15]);const h=R();o.push([x,z,h<.5?0:h<.82?1:2,.62+R()*.32,R()*6])}
 return o}
const D=new T.Object3D();
function buildTrees(){treeI.forEach(m=>scene.remove(m));treeI=[];const t=th.t,F=[()=>th.h=='c'?X.tree(TH.c,1,'c'):th.h=='a'?X.tree(TH.a,1,'a'):X.green(),()=>th.h=='b'?X.olive():X.tree(t,0,th.h),()=>th.h=='b'?X.cypress():X.tree(t,th.h=='c'?1:0,th.h)];
 F.forEach((f,k)=>{const ix=trees.map((q,i)=>i).filter(i=>trees[i][2]==k);const m=new T.InstancedMesh(geo('tr'+k,f,X.LO),vm,ix.length);m.castShadow=m.receiveShadow=true;m.ix=ix;m.frustumCulled=false;ix.forEach((i,j)=>setTree(m,j,i));scene.add(m);treeI.push(m)})}
function setTree(m,j,i){const q=trees[i],c=Gm.S.cut.includes(i);D.position.set(q[0],0,q[1]);D.rotation.set(0,q[4],0);D.scale.setScalar(c?0.0001:q[3]);D.updateMatrix();m.setMatrixAt(j,D.matrix);m.instanceMatrix.needsUpdate=true}
Gm.on('cut',i=>{for(const m of treeI){const j=m.ix.indexOf(i);if(j>=0)setTree(m,j,i)}puff(trees[i][0],trees[i][1],'#7cc242')});

let decor=[];
function buildFixed(){fixed.splice(0).forEach(m=>scene.remove(m));decor.forEach(m=>scene.remove(m));decor=[];anim.length=0;const t=th.t,h=th.h,F=(k,f,x,z,ry,s,tag)=>{const m=put(mesh(k,f,X.MD),x,z,ry,s);scene.add(m);m.userData.f=tag;fixed.push(m);return m};
 F('ev',()=>X.house(t,h),-1.2,-2.4,0,1,'ev');F('ambar',()=>X.barn(t,h),5.4,-1.7,-.1,.88,'depo');F('pano',()=>X.board(t),-4.85,7.4,.2,.95,'pano');
 stand=F('tezgah',()=>X.tezgahM(),.05,8.8,-.1,.92,'tezgah');truck=F('kamyon',()=>X.truck(t),-7.5,-5.35,Math.PI-.2,.85,'pano');truck.home=1;
 F('ev2',()=>X.house(t,h),8,-33,-.2,1.05);F('barn2',()=>X.barn(t,h),-9,-38,.2,1);F('barn3',()=>X.barn(t,h),17,-29,-.3,.8);
 F('sutun',()=>G(cyl('#e8dfc8',2.2,2.4,.5,0,.2,0,0,0,0,24),...[2.2,1.3,2.4,.8,1.9].map((q,i)=>cyl('#fffaf0',.24,.28,q,Math.cos(i*1.25)*1.7,.4+q/2,Math.sin(i*1.25)*1.7))),11.5,-16.5,0,1.05);
 const ml=X.mill(t),bl=new T.Group();[...ml.children].slice(3).forEach(c=>{c.position.y-=3.1;bl.add(c)});F('mb',()=>ml,-6.5,-21,.1,1.5);const b=F('mbl',()=>bl,-6.5,-21,.1,1.5);b.position.y=4.65;anim.push(T=>{b.rotation.z=-T*.6});b.rotation.order='YXZ';
 for(const [x,z,s,r] of[[-6,20.5,1.4,.4],[7,28,1.5,-.4]]){const q=F('boat',()=>X.boat(),x,z,r,s);anim.push(T=>{q.rotation.z=Math.sin(T*1.1+x)*.06;q.position.y=Math.sin(T*1.4+x)*.08;q.position.x=x+Math.sin(T*.2+z)*1.2})}
 R0=99;const inst=(k,f,n,s0)=>{const m=new T.InstancedMesh(geo(k,f,X.LO),vm,n);m.receiveShadow=true;m.frustumCulled=false;for(let i=0;i<n;i++){let x,z,c=0;do{x=(R()-.5)*62;z=-44+R()*54}while(c++<20&&(segD(x,z)<1||(Math.hypot(x,z)<12&&x>-9&&x<11&&z>-6)));D.position.set(x,0,z);D.rotation.set(0,R()*6,0);D.scale.setScalar(s0*(.7+R()*.6));D.updateMatrix();m.setMatrixAt(i,D.matrix)}scene.add(m);decor.push(m)};
 for(const [k,c] of[['f1','#e0408f'],['f2','#ffffff'],['f3','#ffd84a']])inst(k,()=>G(...[0,1,2].map(q=>sph(c,.1,Math.cos(q*2)*.17,.13,Math.sin(q*2)*.17)),sph('#5a9440',.12,0,.05,0)),46,1);inst('tas',()=>ico('#d5cfc0',.32,0,.12,0,0),36,1)}
let stand;

// ---- karakterler
export function person(L){X.setQ(X.MD);X.reseed(3);const p=X.kisiP(L),g=new T.Group(),mk=(o,x,y)=>{const m=new T.Mesh(X.bake(o),vm);m.castShadow=true;m.position.set(x,y,0);g.add(m);return m};
 const b=mk(p.b,0,0);g.p={b,l1:mk(p.leg(),-.17,.62),l2:mk(p.leg(),.17,.62),a1:mk(p.arm(),-.36,1.14),a2:mk(p.arm(),.36,1.14)};g.scale.setScalar(1.08);g.walk=[];g.work=0;g.dir=0;return g}
const freeP=g=>g.traverse(m=>m.isMesh&&m.geometry.dispose());
export function setHero(){const o=hero;hero=person(Gm.S.look);if(o){hero.position.copy(o.position);hero.rotation.copy(o.rotation);scene.remove(o);freeP(o)}else hero.position.set(-1.8,0,2.7);hero.userData.f='hero';scene.add(hero)}
function pose(g,T,dt,sp){const mv=g.walk.length>0;if(mv){const t=g.walk[0],dx=t[0]-g.position.x,dz=t[1]-g.position.z,d=Math.hypot(dx,dz),s=sp*dt;g.dir=Math.atan2(dx,dz);if(d<=s){g.position.x=t[0];g.position.z=t[1];g.walk.shift();if(!g.walk.length&&g.cb){const c=g.cb;g.cb=null;c()}}else{g.position.x+=dx/d*s;g.position.z+=dz/d*s}}
 let da=g.dir-g.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));g.rotation.y+=da*Math.min(1,dt*12);const p=g.p,w=mv?Math.sin(T*13)*.75:0;p.l1.rotation.x=w;p.l2.rotation.x=-w;
 if(g.work>0&&!mv){g.work-=dt;const k=Math.sin(T*16);p.a1.rotation.x=-1.2+k*.6;p.a2.rotation.x=-1.2-k*.6;p.b.rotation.x=.16}else{p.a1.rotation.x=-w*.9;p.a2.rotation.x=w*.9;p.b.rotation.x=0;p.a1.rotation.z=-.42;p.a2.rotation.z=.42}
 p.b.position.y=mv?Math.abs(Math.sin(T*13))*.07:Math.sin(T*2.2)*.015}
function path(ax,az,bx,bz){const C=1.2,k=(x,z)=>x+','+z,bl=new Set();for(const o of Gm.S.objs){const b=B[o.t];if(b.k=='plot')continue;for(let i=0;i<b.w;i++)for(let j=0;j<b.h;j++)bl.add(k(o.x+i,o.z+j))}
 const solid=(x,z)=>{if(bl.has(k(x,z)))return 1;const u=(x+.5)*C,v=(z+.5)*C;return Gm.FIX.slice(0,4).some(f=>u>f.x0&&u<f.x1&&v>f.z0&&v<f.z1)};const s=[Math.floor(ax/C),Math.floor(az/C)],e=[Math.floor(bx/C),Math.floor(bz/C)];const q=[s],pr=new Map([[k(...s),null]]);let best=s,bd=1e9;
 for(let h=0;h<q.length&&h<3500;h++){const c=q[h],d=Math.hypot(c[0]-e[0],c[1]-e[1]);if(d<bd){bd=d;best=c}if(d<.5)break;for(const [i,j] of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const n=[c[0]+i,c[1]+j],K=k(...n);if(pr.has(K)||Math.abs(n[0])>40||n[1]<-40||n[1]>9||solid(...n))continue;if(i&&j&&(solid(c[0]+i,c[1])||solid(c[0],c[1]+j)))continue;pr.set(K,c);q.push(n)}}
 const o=[];let c=best;while(c){o.push([(c[0]+.5)*C,(c[1]+.5)*C]);c=pr.get(k(...c))}o.reverse().shift();return o}
export function heroTo(x,z,work=.9){hero.walk=path(hero.position.x,hero.position.z,x,z);const f=()=>{hero.work=work;hero.dir=Math.atan2(x-hero.position.x,z-hero.position.z)};if(hero.walk.length)hero.cb=f;else f()}
Gm.on('vis',(v,m)=>{if(m=='in')addVis(v);else{const g=vis.get(v.id);if(g){g.bub&&(g.bub.visible=false);g.walk=[[-5,-5],[-20,-8.2],[-34,-11]];g.cb=()=>{scene.remove(g);freeP(g);vis.delete(v.id)}}}});
function addVis(v,here){const g=person(v.look);g.userData.v=v;const slot=[...vis.values()].some(q=>q.slot==0)?1:0;g.slot=slot;const tx=1.9+slot*1.1,tz=1.1;if(here){g.position.set(tx,0,tz);g.dir=0}else{g.position.set(-24,0,-9);g.walk=[[-7,-5.3],[-4.4,-3.6],[-4.3,1],[tx,tz]];g.cb=()=>{g.dir=0}}g.bub=bubble(v.i);g.bub.position.y=3.4;g.add(g.bub);scene.add(g);vis.set(v.id,g)}

// ---- baloncuk
const kutu=new Map();function addKutu(k,d){const g=new T.Group();g.add(mesh('sandik',ICN.sandik));g.position.set(k.x,0,k.z);g.scale.setScalar(.85);g.y0=d?9:0;setBub(g,'sandik','#fff27a',1.9);scene.add(g);kutu.set(k.id,g);g.k=k}
Gm.on('kutu',(k,e)=>{if(e=='del'){const g=kutu.get(k.id);if(g){puff(k.x,k.z,'#ffd21f',18,1);scene.remove(g);kutu.delete(k.id)}}else addKutu(k,1)});
const bt={};function bubTex(i,c){c=c||'#ffffff';const k=i+c;if(bt[k])return bt[k];const a=document.createElement('canvas');a.width=128;a.height=144;const x=a.getContext('2d'),t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;const im=new Image();const dr=()=>{x.clearRect(0,0,128,144);x.fillStyle=c;x.strokeStyle='#2a1206';x.lineWidth=7;x.lineJoin='round';x.beginPath();x.arc(64,62,54,2.0,1.14+6.2832);x.lineTo(64,138);x.closePath();x.stroke();x.fill();if(im.width)x.drawImage(im,20,18,88,88);t.needsUpdate=true};im.onload=dr;im.src='assets/i/'+i+'.png';dr();return bt[k]=t}
function bubble(i,c){const s=new T.Sprite(new T.SpriteMaterial({map:bubTex(i,c),depthTest:false,depthWrite:false,transparent:true}));s.scale.set(1.75,1.97,1);s.center.set(.5,0);s.renderOrder=120;s.key=i+(c||'');return s}
function setBub(g,i,c,y){const k=i?i+(c||''):'';if((g.bk||'')==k)return;g.bk=k;if(g.bub){g.remove(g.bub);g.bub.material.dispose();g.bub=null}if(i){g.bub=bubble(i,c);g.bub.by=y;g.add(g.bub)}}

// ---- nesneler
const SC={firin:1.18,mandira:1.08,mutfak:1.05,tatlici:1.06,dokuma:1.1,degirmen:.92},ICN=X.icons;
export function objMesh(t){const b=B[t],g=new T.Group();
 if(b.k=='plot')g.add(mesh('soil',()=>X.plot(th.t,null)));
 else if(t=='degirmen'){const m=X.mill(th.t),bl=new T.Group();[...m.children].slice(3).forEach(c=>{c.position.y-=3.1;bl.add(c)});const a=mesh('dg',()=>m),c=mesh('dgb',()=>bl);c.position.y=3.1;g.add(a,c);g.blades=c;g.scale.setScalar(.92)}
 else if(b.k=='mach'){g.add(mesh(t,ICN[t]));g.scale.setScalar(SC[t])}
 else if(b.k=='pen'){g.add(mesh('pen'+t,()=>{const f=at(X.fence(th.t,4,4),0,0,1.16),h=t=='kumes'?at(X.kumes(),-1.05,-1.15,.86):at(ICN[t](),-.7,-1.25,.78);if(t=='kumes'){h.remove(...h.children.slice(-2))}return G(M(new T.CylinderGeometry(2.5,2.5,.04,24),mat(t=='kumes'?'#d9c07f':'#a9b95e'),0,.02,0),f,h,box('#8b5a34',1.3,.28,.45,1.2,.14,-1.7),box('#f2c23a',1.15,.12,.3,1.2,.27,-1.7))}));g.an=[]}
 else if(b.k=='tree'){}
 else g.add(mesh(t,ICN[t]));
 return g}
const PL=(c,st)=>()=>{const g=new T.Group();for(let i=0;i<3;i++)for(let j=0;j<3;j++)g.add(at(st==0?X.sprout():X.plants[c](st==3?1:0),(i-1)*.66,(j-1)*.68,st==0?.9:st==1?.55:st==2?.82:1,X.R()*6,.22));return g};
const AM={tavuk:[X.hen,.95],inek:[X.cow,.95],koyun:[X.koyun,.85],keci:[X.keci,.85]};
function sync(o,ev){let g=objs.get(o.id);if(ev=='del'){if(g){scene.remove(g);objs.delete(o.id)}return}
 if(!g){g=objMesh(o.t);g.userData.o=o;objs.set(o.id,g);scene.add(g);g.pop=ev=='new'?1:0}
 const b=B[o.t],[x,z]=Gm.center(o);g.position.set(x,0,z);
 if(b.k=='plot'){const st=Gm.stage(o),k=o.c?o.c+st:'';if(g.ck!=k){g.ck=k;if(g.crop)g.remove(g.crop);g.crop=null;if(o.c){g.crop=mesh('c'+(st?o.c:'')+st,PL(o.c,st),X.LO);g.crop.gr=st==3?0:.3;g.add(g.crop)}}}
 if(b.k=='tree'){const r=Gm.now()>=o.e,k=b.inf?'i':o.l<=0?'x':(Gm.now()-o.s)/(o.e-o.s)<.35&&o.l==b.life?'f':r?'r':'g';if(g.ck!=k){g.ck=k;while(g.children.length)g.remove(g.children[0]);g.bub=null;g.bk='';const m=k=='i'?mesh(o.t,ICN[o.t]):k=='f'?mesh('fidan',X.fidan):k=='x'?mesh('kuru',()=>G(cyl('#8b5a34',.16,.26,.9,0,.4,0))):mesh(o.t+k,X.ft(k=='r'?(b.prod=='elma'?'#e8392c':'#6b3f7d'):null));g.add(m)}setBub(g,o.l<=0?'balta':r?b.prod:'',null,2.7)}
 if(b.k=='pen'){while(g.an.length<o.a.length){const [f,s]=AM[b.an],m=mesh('an'+b.an,f);m.scale.setScalar(s);const i=g.an.length;m.position.set((i%3-1)*1.1+.2,0,.3+(i/3|0)*.9);m.tx=m.position.x;m.tz=m.position.z;m.w=Math.random()*3;g.add(m);g.an.push(m)}const r=o.a.some(a=>Gm.aState(a)=='hazir'),h=o.a.some(a=>!a.e);setBub(g,r?b.prod:h?b.feed:'',r?'#fff27a':null,2.9)}
 if(b.k=='mach')setBub(g,o.d.length?o.d[0]:'','#fff27a',o.t=='degirmen'?4.8:3.1)}
Gm.on('obj',(o,e)=>{if(e=='up'||e=='done'){const g=objs.get(o.id);if(g)g.sq=1}sync(o,e)});
export const info=()=>rr.info.render;export const objG=o=>objs.get(o.id);
export function rebuild(){for(const [,g] of objs)scene.remove(g);objs.clear();Gm.S.objs.forEach(o=>sync(o))}

// ---- parçacık
const parts=[];const pg=new T.IcosahedronGeometry(.13,0);
export function puff(x,z,c='#ffffff',n=9,y=.6){for(let i=0;i<n;i++){const m=new T.Mesh(pg,new T.MeshBasicMaterial({color:c,transparent:true}));const a=Math.random()*6.28,s=1+Math.random()*2;m.position.set(x,y,z);m.v=V(Math.cos(a)*s,2+Math.random()*2.5,Math.sin(a)*s);m.life=.7;m.renderOrder=110;scene.add(m);parts.push(m)}}
Gm.on('got',(id,n,o)=>{const [x,z]=Gm.center(o);puff(x,z,'#ffe27a',5)});
let smokeT=0;

export function setTheme(k){th=THEMES[k]||THEMES.e;const t=th.t;if(ground.material.map)ground.material.map.dispose();ground.material.map=groundTex();ground.material.needsUpdate=true;hemi.groundColor.set(t.gr);buildFixed();buildTrees();rebuild()}
export function init(cv){rr=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});rr.setPixelRatio(Math.min(devicePixelRatio||1,2));rr.shadowMap.enabled=true;rr.shadowMap.type=T.PCFShadowMap;rr.shadowMap.autoUpdate=false;
 scene=new T.Scene();scene.background=new T.Color('#f3e6cc');cam=new T.PerspectiveCamera(28,1,5,400);hemi=new T.HemisphereLight('#f2f8ff','#9db36a',2.15);scene.add(hemi);sun=new T.DirectionalLight('#fff1d2',2.7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.05;sun.shadow.bias=-.0006;scene.add(sun,sun.target);
 ground=new T.Mesh(new T.PlaneGeometry(100,100),new T.MeshLambertMaterial());ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 {const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=5;x.lineCap='round';for(let i=0;i<9;i++){const a=(i*83)%256,b=(i*57)%256;for(const [ox,oy] of[[0,0],[-256,0],[0,-256]]){x.beginPath();x.moveTo(a+ox,b+oy);x.quadraticCurveTo(a+17+ox,b-9+oy,a+34+ox,b+oy);x.quadraticCurveTo(a+51+ox,b-9+oy,a+68+ox,b+oy);x.stroke()}}seaT=new T.CanvasTexture(c);seaT.wrapS=seaT.wrapT=T.RepeatWrapping;seaT.repeat.set(14,5);sea=new T.Mesh(new T.PlaneGeometry(100,36),new T.MeshBasicMaterial({map:seaT,transparent:true,opacity:.35,depthWrite:false}));sea.rotation.x=-Math.PI/2;sea.position.set(0,.03,31.6);scene.add(sea)}
 drawFog();fog=new T.Mesh(new T.PlaneGeometry(100,100),new T.MeshBasicMaterial({map:fogT,transparent:true,depthTest:false,depthWrite:false}));fog.rotation.x=-Math.PI/2;fog.renderOrder=99;scene.add(fog);
 trees=genTrees();Gm.setTrees(trees);setTheme(Gm.S.theme);setHero();
 {X.setQ(X.MD);goose=new T.Mesh(X.bake(X.kaz()),vm);goose.castShadow=true;goose.scale.setScalar(.62);goose.position.set(-3,0,3.8);goose.userData.f='kaz';goose.t=[-3,3.8];goose.w=3;scene.add(goose)}
 Gm.S.vis.forEach(v=>addVis(v,1));Gm.S.kutu.forEach(k=>addKutu(k));resize();addEventListener('resize',resize);input(cv)}
function resize(){W=innerWidth;H=innerHeight;rr.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();view.td=Math.min(view.td,maxD())}

// ---- kamera ve dokunma
const ray=new T.Raycaster(),pl=new T.Plane(V(0,1,0),0),v2=new T.Vector2(),tmp=V();
export function toGround(x,y){v2.set(x/W*2-1,1-y/H*2);ray.setFromCamera(v2,cam);const p=ray.ray.intersectPlane(pl,tmp);return p?[p.x,p.z]:[0,0]}
export function toScreen(x,y,z){tmp.set(x,y,z).project(cam);return[(tmp.x+1)/2*W,(1-tmp.y)/2*H,tmp.z<1]}
export function focus(x,z,d,up=0){view.tx=x;view.tz=z+(up||0)*(d||view.td)*.075;if(d)view.td=d;clampV();view.go=1}
export const maxD=()=>Math.min(168,160/(W/H));const clampV=()=>{view.td=Math.max(40,Math.min(maxD(),view.td));const ex=Math.max(0,49-view.td*.249*W/H),e0=view.td*.33,e1=view.td*.29;view.tx=Math.max(-ex,Math.min(ex,view.tx));view.tz=e0+e1>96?1:Math.max(-49+e0,Math.min(49-e1,view.tz))};export const zoom=()=>{view.td=view.td>105?80:maxD();clampV();view.go=1};
function setCam(){cam.position.set(view.x,Math.sin(EL)*view.d,view.z+Math.cos(EL)*view.d);cam.lookAt(view.x,0,view.z);cam.updateMatrixWorld()}
function pick(x,y){v2.set(x/W*2-1,1-y/H*2);ray.setFromCamera(v2,cam);let best=null,d=1e9;const t=(o,u)=>{const h=ray.intersectObject(o,true);for(const q of h)if(q.distance<d){d=q.distance;best={...u,ins:q.instanceId}}};
 for(const [,g] of vis)t(g,{v:g.userData.v});for(const [id,g] of kutu)t(g,{kutu:id});t(hero,{f:'hero'});t(goose,{f:'kaz'});for(const m of fixed)if(m.userData.f&&(m.userData.f!='tezgah'||m.visible))t(m,{f:m.userData.f});for(const [,g] of objs)t(g,{o:g.userData.o});for(const m of treeI){const h=ray.intersectObject(m,false);if(h.length&&h[0].distance<d){d=h[0].distance;best={tree:m.ix[h[0].instanceId]}}}
 const [gx,gz]=toGround(x,y);if(!best||best.tree!=null){const o=objAt(gx,gz);if(o)best={o}}return{...best,x:gx,z:gz}}
export const objAt=(x,z,m=0)=>Gm.S.objs.find(o=>{const f=Gm.footprint(o.t,o.x,o.z);return x>f.x0-m&&x<f.x1+m&&z>f.z0-m&&z<f.z1+m});
export let place=null;
function input(cv){const P=new Map();let moved=0,sx,sy,grab,pd,lp,mode;
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);Gm.emit('touch');view.go=0;view.vx=view.vz=0;if(P.size==1){moved=0;sx=e.clientX;sy=e.clientY;grab=toGround(sx,sy);mode='pan';
   if(place){const f=place.f;if(grab[0]>f.x0-.8&&grab[0]<f.x1+.8&&grab[1]>f.z0-1.5&&grab[1]<f.z1+.8){mode='place';place.ox=grab[0]-place.x*1.2;place.oz=grab[1]-place.z*1.2}}
   else{clearTimeout(lp);lp=setTimeout(()=>{if(moved||P.size!=1||Gm.tut())return;const k=pick(sx,sy);if(k.o){mode='place';Gm.emit('lift',k.o);if(place){place.ox=grab[0]-place.x*1.2;place.oz=grab[1]-place.z*1.2;moved=1}}},480)}}
  else if(P.size==2){clearTimeout(lp);const [a,b]=[...P.values()];pd=[Math.hypot(a[0]-b[0],a[1]-b[1]),view.d];moved=1;mode='pinch';grab=toGround((a[0]+b[0])/2,(a[1]+b[1])/2)}});
 cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,[e.clientX,e.clientY]);
  if(mode=='pinch'&&P.size==2){const [a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);view.td=view.d=Math.max(40,Math.min(maxD(),pd[1]*pd[0]/Math.max(20,d)));setCam();const g=toGround((a[0]+b[0])/2,(a[1]+b[1])/2);view.tx=view.x+=grab[0]-g[0];view.tz=view.z+=grab[1]-g[1];clampV();view.x=view.tx;view.z=view.tz;setCam();return}
  if(P.size!=1)return;if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)>9){moved=1;clearTimeout(lp)}if(!moved)return;const g=toGround(e.clientX,e.clientY);
  if(mode=='place'&&place)return movePlace(Math.round((g[0]-place.ox)/1.2),Math.round((g[1]-place.oz)/1.2));
  if(mode=='pan'){const dx=grab[0]-g[0],dz=grab[1]-g[1];view.vx=dx*30;view.vz=dz*30;view.tx+=dx;view.tz+=dz;clampV();view.x=view.tx;view.z=view.tz;setCam()}});
 const up=e=>{clearTimeout(lp);if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(P.size==0&&!moved&&e.type=='pointerup'&&!place)Gm.emit('tap',pick(sx,sy));if(P.size==1){const a=[...P.values()][0];grab=toGround(...a);mode='pan'}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('wheel',e=>{e.preventDefault();view.td*=1+Math.sign(e.deltaY)*.08;clampV()},{passive:false})}
const gm=new T.MeshBasicMaterial({color:'#5cc41f',transparent:true,opacity:.55,depthTest:false});
export function startPlace(t,o){endPlace();const b=B[t];let x,z;if(o){x=o.x;z=o.z;const g=objs.get(o.id);if(g)g.visible=false}else{const pref={kumes:[-8,0],firin:[6,1]}[t],cx=Math.round(view.x/1.2-b.w/2),cz=Math.round(view.z/1.2-b.h/2);let bd=1e9;if(pref&&Gm.fits(t,...pref))[x,z]=pref;else for(let i=-34;i<34;i++)for(let j=-34;j<9;j++){const d=(i-cx)**2+(j-cz)**2;if(d<bd&&Gm.fits(t,i,j)){bd=d;x=i;z=j}}if(x==null){x=cx;z=cz}}
 const g=new T.Group(),m=objMesh(t);if(b.k=='tree')m.add(b.inf?mesh(t,ICN[t]):mesh('fidan',X.fidan));if(ETKI[t]&&AYAR.etki.acik){const e=AYAR.etki.menzil*2,r=new T.Mesh(new T.PlaneGeometry(b.w*1.2+e,b.h*1.2+e),new T.MeshBasicMaterial({color:'#ffe27a',transparent:true,opacity:.34,depthTest:false}));r.rotation.x=-Math.PI/2;r.position.y=.04;r.renderOrder=97;g.add(r)}const q=new T.Mesh(new T.PlaneGeometry(b.w*1.2,b.h*1.2),gm);q.rotation.x=-Math.PI/2;q.position.y=.05;q.renderOrder=98;g.add(q,m);m.position.y=.35;g.m=m;scene.add(g);place={t,o,g,x,z};movePlace(x,z);const [a,c]=Gm.center({t,x,z});focus(a,c,Math.min(view.td,104),1);return place}
function movePlace(x,z){place.x=x;place.z=z;place.f=Gm.footprint(place.t,x,z);const [a,b]=Gm.center({t:place.t,x,z});place.g.position.set(a,0,b);place.ok=Gm.fits(place.t,x,z,place.o?.id);gm.color.set(place.ok?'#5cc41f':'#ee3b3b');Gm.emit('place',place)}
export function endPlace(){if(!place)return;scene.remove(place.g);if(place.o){const g=objs.get(place.o.id);if(g)g.visible=true}place=null}
let ptr;export function pointAt(o){if(!ptr){ptr=mesh('ok',()=>X.arrow());ptr.rotation.x=-.5;ptr.scale.setScalar(1.15);ptr.castShadow=false;scene.add(ptr)}ptr.o=o;ptr.visible=!!o}

Gm.on('truck',()=>{truck.go=0});
let last=0,fr=0,slow=0;export let edge=null;export const setEdge=e=>edge=e;
export function frame(ms){const T0=ms/1000,dt=Math.min(.05,T0-last||.016);last=T0;fr++;const S=Gm.S;
 if(edge){const [x,y]=edge,m=46;if(x<m)view.tx-=dt*13;if(x>W-m)view.tx+=dt*13;if(y<m+60)view.tz-=dt*13;clampV()}
 if(!view.go&&(Math.abs(view.vx)>.05||Math.abs(view.vz)>.05)){view.tx+=view.vx*dt*.35;view.tz+=view.vz*dt*.35;view.vx*=.9;view.vz*=.9;clampV()}
 const k=1-Math.exp(-dt*7);view.x+=(view.tx-view.x)*k;view.z+=(view.tz-view.z)*k;view.d+=(view.td-view.d)*k;setCam();
 const sz=Math.min(58,view.d*.36);sun.position.set(view.x-13,30,view.z+12);sun.target.position.set(view.x,0,view.z-2);const c=sun.shadow.camera;if(c.right!=sz){c.left=c.bottom=-sz;c.right=c.top=sz;c.near=1;c.far=95;c.updateProjectionMatrix()}
 for(const f of anim)f(T0);seaT.offset.set(T0*.012,Math.sin(T0*.35)*.04);
 if(grow){grow.k=Math.min(1,grow.k+dt*.75);drawFog();if(grow.k>=1)grow=null}
 pose(hero,T0,dt,4.6);for(const [,g] of vis){pose(g,T0,dt,3.4);if(g.bub)g.bub.position.y=2.9+Math.sin(T0*3)*.1}
 for(const [,g] of kutu){if(g.y0>0){g.y0-=dt*14;if(g.y0<=0){g.y0=0;puff(g.k.x,g.k.z,'#ffe27a',10,.3)}}g.position.y=Math.max(0,g.y0);g.rotation.z=g.y0?0:Math.max(0,Math.sin(T0*2.2)-.8)*Math.sin(T0*40)*.4;if(g.bub)g.bub.position.y=1.9+Math.sin(T0*3)*.12}
 // kaz
 {const g=goose;g.w-=dt;const dx=g.t[0]-g.position.x,dz=g.t[1]-g.position.z,d=Math.hypot(dx,dz);if(d>.1){g.position.x+=dx/d*dt*1.1;g.position.z+=dz/d*dt*1.1;let a=Math.atan2(dx,dz)-g.rotation.y;g.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*dt*6;g.rotation.z=Math.sin(T0*11)*.09}else{g.rotation.z*=.9;if(g.w<0){g.w=2+Math.random()*5;g.t=[-3.5+Math.random()*3,1.2+Math.random()*5]}}}
 // kamyon
 if(truck.go!=null){truck.go+=dt;const t=truck.go,P=[[-7.5,-5.35],[-20,-8.1],[-44,-13.2]];const at2=u=>{const L=12.8,q=u<L?u/L:1+(u-L)/24.5,i=Math.min(1,q|0),f=Math.min(1,q-i),a=P[i],b=P[i+1];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]};const wait=(S.truck-Gm.now())/1000;let u=t<3.6?t*t*2.6:36,bk=0;if(wait<3.6&&t>3.6){u=Math.max(0,wait)**2*2.6;bk=1}const [x,z]=at2(Math.min(36,u));truck.position.set(x,Math.abs(Math.sin(T0*18))*.05,z);truck.rotation.y=bk?.2:Math.PI-.2;if(bk&&wait<=0){truck.go=null;truck.position.y=0;truck.rotation.y=Math.PI-.2;Gm.emit('truckback')}}
 stand.visible=true;
 for(const [,g] of objs){const o=g.userData.o,b=B[o.t];if(g.pop>0){g.pop-=dt*2.2;const s=1+Math.sin(g.pop*9)*.18*g.pop;g.children[0]&&g.children[0].scale.set(s,2-s,s)}if(g.bub)g.bub.position.y=g.bub.by+Math.sin(T0*3+o.id)*.12;
  if(g.crop){g.crop.rotation.z=Math.sin(T0*1.7+g.position.x*.6+g.position.z*.4)*.035;if(g.crop.gr<1){g.crop.gr=Math.min(1,g.crop.gr+dt*3.5);g.crop.scale.setScalar(.6+.4*g.crop.gr)}}
  if(g.blades)g.blades.rotation.z=-T0*(o.q.length?1.8:.35);
  if(b.k=='mach'&&g.children[0]){const s=o.q.length?1+Math.sin(T0*7)*.018:1;if(!(g.pop>0))g.children[0].scale.set(2-s,s,2-s)}
  if(g.an)g.an.forEach((m,i)=>{const a=o.a[i];if(!a)return;m.w-=dt;const dx=m.tx-m.position.x,dz=m.tz-m.position.z,d=Math.hypot(dx,dz);if(d>.08){m.position.x+=dx/d*dt*.7;m.position.z+=dz/d*dt*.7;const q=Math.atan2(-dz,dx)-m.rotation.y;m.rotation.y+=Math.atan2(Math.sin(q),Math.cos(q))*dt*6;m.position.y=Math.abs(Math.sin(T0*9+i))*.07}else{m.position.y=0;m.rotation.z=a.e>Gm.now()?Math.min(0,Math.sin(T0*2+i*2))*.25:0;if(m.w<0){m.w=2+Math.random()*5;m.tx=-1.7+Math.random()*3.5;m.tz=.2+Math.random()*1.6}}});
  if(fr%30==o.id%30)sync(o)}
 smokeT-=dt;if(smokeT<0){smokeT=.55;for(const [,g] of objs)if(g.userData.o.t=='firin'&&g.userData.o.q.length){const m=new T.Mesh(pg,new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.7}));m.position.set(g.position.x+.53,3,g.position.z-.4);m.v=V(.15,1,-.1);m.sm=1;m.life=1.8;scene.add(m);parts.push(m)}}
 for(let i=parts.length;i--;){const p=parts[i];p.life-=dt;if(!p.sm)p.v.y-=dt*8;else p.scale.multiplyScalar(1+dt);p.position.addScaledVector(p.v,dt);p.material.opacity=Math.max(0,Math.min(.9,p.life*1.4));if(p.life<=0){scene.remove(p);p.material.dispose();parts.splice(i,1)}}
 if(ptr?.visible&&ptr.o){const g=objs.get(ptr.o.id);if(g)ptr.position.set(g.position.x,(B[ptr.o.t].k=='plot'?1.6:3.6)+Math.abs(Math.sin(T0*4))*.6,g.position.z);else ptr.visible=false}
 setBub(stand,S.shop.some(s=>Gm.sold(s))?'altin':'','#fff27a',2.3);if(stand.bub)stand.bub.position.y=2.3+Math.sin(T0*3)*.1;
 if(fr%2==0)rr.shadowMap.needsUpdate=true;rr.render(scene,cam)}
// ---- karakter önizleme
let pv;export function preview(cv,look){if(!cv){if(pv){cancelAnimationFrame(pv.id);pv.r.dispose();pv.r.forceContextLoss();pv=null}return}
 if(!pv){const r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(cv.clientWidth,cv.clientHeight,false);const s=new T.Scene();s.add(new T.HemisphereLight('#fff','#d8c3a4',2.5));const l=new T.DirectionalLight('#fff4dc',2.6);l.position.set(-3,6,5);s.add(l);const c=new T.PerspectiveCamera(26,cv.clientWidth/cv.clientHeight,.1,50);c.position.set(0,1.75,6.4);c.lookAt(0,1.22,0);pv={r,s,c};const f=t=>{if(!pv)return;pv.id=requestAnimationFrame(f);t/=1000;const g=pv.g;g.rotation.y=Math.sin(t*.7)*.45;g.p.a2.rotation.z=2.5+Math.sin(t*7)*.25*(Math.sin(t*.9)>0?1:.1);g.p.a1.rotation.z=-.42;g.p.b.position.y=Math.sin(t*2.4)*.015;r.render(s,c)};pv.f=f}
 if(pv.g){pv.s.remove(pv.g);freeP(pv.g)}pv.g=person(look);pv.s.add(pv.g);if(!pv.id)pv.f(0)}
