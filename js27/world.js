import * as X from './models.js';
import * as Gm from './game.js';
import {B,ZONES,IT,ETKI,AYAR,kenar} from './data.js';
const {T,TH,G,at,box,cyl,sph,ico,mat,M}=X;
// ---- hazır 3D modeller (Blender'dan, gölgesi içine işlenmiş). Yüklenemezse eski çizim kullanılır.
let LIB=null,LB;export async function yukle(){try{const d=await fetch('assets/m/veri-27.json').then(r=>r.json()),t=atob(d.b.join('')),u=new Uint8Array(t.length);for(let i=0;i<u.length;i++)u[i]=t.charCodeAt(i);LB=u.buffer;LIB=d.j}catch(e){LIB=null}}
const AD={ev:{b:'ev'},ev2:{b:'ev'},ambar:{b:'ambar',a:'ahir',c:'depo'},barn2:{b:'depo',a:'ahir',c:'depo'},barn3:{b:'ahir',a:'depo',c:'ambar'},pano:'siparis',tezgah:'dukkan',kamyon:'kamyonb',paytak:'paytakev',mb:'dg',mbl:'dgb',tr0:{b:'tr0'},tr1:{b:'tr1'},tr2:{b:'tr2'},elma_agacir:'elma_agaci',elma_agacig:'elma_agaci0',incir_agacir:'incir_agaci',incir_agacig:'incir_agaci0',antavuk:'tavuk',aninek:'inek',ankoyun:'koyun',ankeci:'keci'};
const BOY={ev:1.12,ambar:1.12,tezgah:1.12,kovan:1.1,kaz:1.12,tr2:1.05,elma_agacir:1.1,elma_agacig:1.1,incir_agacir:1.1,incir_agacig:1.1,cicek:1.15,soil:1};
function hazir(k,f){let n=AD[k]??k;if(typeof n=='object')n=n[th.h];const d=LIB?.[n];if(!d)return null;
 const e=X.bake(f());e.computeBoundingBox();const o=e.boundingBox,a=o.min.toArray(),b=o.max.toArray(),bl=n=='dgb',w=d.hi.map((q,i)=>q-d.lo[i]),W0=b.map((q,i)=>q-a[i]);e.dispose();
 const s=(bl?Math.max(W0[0],W0[1])/Math.max(w[0],w[1])*1.04:n=='soil'?W0[0]/w[0]:Math.cbrt(W0[0]*W0[1]*W0[2]/(w[0]*w[1]*w[2])))*(BOY[k]||1);
 const c=[0,1,2].map(i=>(a[i]+b[i])/2-(d.lo[i]+d.hi[i])/2*s);if(!bl)c[1]=a[1]-d.lo[1]*s;if(bl)c[0]=c[1]=0;
 const u=new DataView(LB,d.o),P=new Float32Array(d.v*3),N=new Float32Array(d.v*3),C=new Float32Array(d.v*3),Q=new Float32Array(d.v);
 for(let i=0,q=0;i<d.v;i++,q+=14){for(let j=0;j<3;j++){P[i*3+j]=(d.lo[j]+u.getUint16(q+j*2,true)/65535*w[j])*s+c[j];const l=u.getUint8(q+6+j)/255;C[i*3+j]=l*l;N[i*3+j]=u.getInt8(q+10+j)/127}Q[i]=u.getUint8(q+9)/255}
 const I=new Uint16Array(LB.slice(d.o+d.v*14,d.o+d.v*14+d.t*6)),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(C,3));g.setAttribute('gl',new T.BufferAttribute(Q,1));g.setIndex(new T.BufferAttribute(I,1));return g}const V=(x,y,z)=>new T.Vector3(x,y,z);
let rr,scene,cam,sun,hemi,ground,fog,fogC,fogT,sea,W=innerWidth,H=innerHeight;
export const view={x:0,z:1,d:155,tx:0,tz:0,td:155,vx:0,vz:0,a:0,ta:0};
// ekrana göre kaydır: sağa u, aşağı v
const ekranla=(u,v)=>{const c=Math.cos(view.a),s=Math.sin(view.a);view.tx+=u*c+v*s;view.tz+=v*c-u*s};
export const dondur=q=>{view.ta=q===0?Math.round(view.ta/(2*Math.PI))*2*Math.PI:Math.round((view.ta+q)/(Math.PI/4))*Math.PI/4;view.go=1};
// oyunun açılıştaki görünümü: ön cephe, çiftlik ortada
export const ilkGorunum=()=>{dondur(0);focus(.2,.6,100)};
export const farkli=()=>Math.abs(view.ta-Math.round(view.ta/(2*Math.PI))*2*Math.PI)>.05||Math.hypot(view.tx-.2,view.tz-.6)>9||view.td<60||view.td>135;
const EL=.95;
// yumuşak ışık: gölge tarafı sertleşmesin diye ışık nesneyi biraz sarar
const zam={value:0};
const soft3=(m,sal=0)=>{m.customProgramCacheKey=()=>'s'+sal;m.onBeforeCompile=s=>{s.uniforms.zam=zam;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float gl;varying float vG;uniform float zam;').replace('#include <begin_vertex>','#include <begin_vertex>\nvG=gl;'+(sal?`{vec3 o=vec3(0.);\n#ifdef USE_INSTANCING\no=instanceMatrix[3].xyz;\n#endif\nfloat k=max(0.,transformed.y)*${sal.toFixed(3)};transformed.x+=(sin(zam*1.5+o.x*.45+o.z*.3)+.5*sin(zam*3.1+o.x*1.7+position.y*2.))*k;transformed.z+=sin(zam*1.2+o.z*.6)*k*.6;}`:''));
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vG;').replace('#include <lights_lambert_pars_fragment>',T.ShaderChunk.lights_lambert_pars_fragment.replace('saturate( dot( geometryNormal, directLight.direction ) )','saturate( ( dot( geometryNormal, directLight.direction ) + .32 ) / 1.32 )')).replace('#include <opaque_fragment>',`{vec3 V=normalize(vViewPosition);float f=pow(1.-saturate(dot(normal,V)),3.);outgoingLight+=diffuseColor.rgb*vec3(.80,.92,1.)*f*.55;
#if NUM_DIR_LIGHTS>0
vec3 H=normalize(directionalLights[0].direction+V);outgoingLight+=vec3(1.,.95,.85)*vG*(pow(saturate(dot(normal,H)),42.)*.55+f*.18);
#endif
}
#include <opaque_fragment>`)};return m};
const vm=soft3(new T.MeshLambertMaterial({vertexColors:true})),vmA=soft3(new T.MeshLambertMaterial({vertexColors:true}),.022),vmO=soft3(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),.22),vmG=new T.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.75});
const THEMES={e:{t:TH.e,h:'b'},a:{t:TH.a,h:'a'},c:{t:TH.c,h:'c'}};let th=THEMES.e;
const cache={};export const geo=(k,f,q=X.MD)=>{k=th.h+k;if(!cache[k]){X.reseed(11);X.setQ(q);cache[k]=hazir(k.slice(1),f)||X.bake(f());cache[k].computeBoundingSphere()}return cache[k]};
const mesh=(k,f,q)=>{const m=new T.Mesh(geo(k,f,q),vm);m.castShadow=m.receiveShadow=true;return m};
const put=(m,x,z,ry=0,s=1,y=0)=>{m.position.set(x,y,z);m.rotation.y=ry;m.scale.setScalar(s);return m};
const objs=new Map(),fixed=[],vis=new Map(),anim=[];export let hero,goose,truck;
let arka,R0=1;const R=()=>(R0=(R0*16807)%2147483647)/2147483647;
const ROTA=(()=>{const P=[[-7.5,-5.4],[-12,-6.1],[-17,-8.6],[-22.5,-12.2],[-29,-14.8],[-35.5,-14.6],[-41.5,-15.6]],o=[],n=14,q=i=>P[Math.max(0,Math.min(P.length-1,i))];for(let i=0;i<P.length-1;i++)for(let k=0;k<n;k++){const t=k/n,[a,b,c,d]=[q(i-1),q(i),q(i+1),q(i+2)];o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3)))}o.push(P.at(-1));return o})();
const BOYU=ROTA.reduce((l,p,i)=>(l.push(i?l[i-1]+Math.hypot(p[0]-ROTA[i-1][0],p[1]-ROTA[i-1][1]):0),l),[]),RL=BOYU.at(-1);
const rota=u=>{u=Math.max(0,Math.min(RL,u));let i=1;while(i<ROTA.length-1&&BOYU[i]<u)i++;const f=(u-BOYU[i-1])/(BOYU[i]-BOYU[i-1]),a=ROTA[i-1],b=ROTA[i];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]};
const yonu=u=>{const a=rota(u-1.1),b=rota(u+1.1);return Math.atan2(-(b[1]-a[1]),b[0]-a[0])};
Gm.setYol(ROTA);const ROADS=[ROTA,[[48,-16],[27,-10.8]],[[9.5,-19],[8,-30],[4,-48]]];
const segD=(x,z)=>{let m=99;for(const r of ROADS)for(let i=1;i<r.length;i++){const p=r[i],q=r[i-1],dx=p[0]-q[0],dz=p[1]-q[1],u=Math.max(0,Math.min(1,((x-q[0])*dx+(z-q[1])*dz)/(dx*dx+dz*dz)));m=Math.min(m,Math.hypot(q[0]+u*dx-x,q[1]+u*dz-z))}return m};
const LAND=[[-43.5,-17.5,5.2],[-11,-27.5,4],[15.5,-26,3.4],[0,-41,4.4],[-14,-43,4],[18,-38,4]];

function soft(x,N,n,col,al,r0,r1){for(let i=0;i<n;i++){const r=r0+R()*(r1-r0),a=R()*N,b=R()*N,c=col(i),g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,`rgba(${c},${al(i)})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(a-r,b-r,2*r,2*r)}}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join();
// taşlı köy yolu: [noktalar, yarı genişlik]
const TASYOL=[[[[-7.5,-5.4],[-6.3,-3.6],[-5.5,-1.2],[-3.6,.9],[-1.2,1.15],[2,1.1],[5.4,1.1],[8.4,.3],[10,-2.6],[10.4,-7],[9.9,-13],[9.5,-19]],.8],[[[9.5,-19],[8.75,-24.5],[8,-30],[6.4,-35],[4,-37.4],[.4,-37.4]],.8],[[[10.4,-7],[14,-8.6],[20,-9.6],[27,-10.8],[37.5,-13.4],[49,-16.2]],.8],[[[-3.3,.9],[-3.1,3],[-2.9,5.4],[-2.7,7.6],[-1.6,9.9]],.7]].map(([p,w])=>[egri(p),w]);
function egri(P){const o=[],n=10,q=i=>P[Math.max(0,Math.min(P.length-1,i))];for(let i=0;i<P.length-1;i++)for(let k=0;k<n;k++){const t=k/n,[a,b,c,d]=[q(i-1),q(i),q(i+1),q(i+2)];o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3)))}o.push(P.at(-1));return o}
const ASF=1.7;// kamyon yolu asfalt, yarı genişlik
const tasD=(x,z)=>{const e=Gm.S?.yol;let m=tasD0(x,z);if(e){if(m<.6&&e.s.length&&e.s.some(k=>{const [a,b]=Gm.yYer(k);return Math.hypot(a-x,b-z)<.95}))m=9;for(const k of e.a){const [a,b]=Gm.yYer(k);m=Math.min(m,Math.hypot(a-x,b-z)-.72)}}return m};
const tasD0=(x,z)=>{let m=99;for(const [r,w] of[...TASYOL,[ROTA,ASF+.15]])for(let i=1;i<r.length;i++){const p=r[i],q=r[i-1],dx=p[0]-q[0],dz=p[1]-q[1],u=Math.max(0,Math.min(1,((x-q[0])*dx+(z-q[1])*dz)/(dx*dx+dz*dz||1)));m=Math.min(m,Math.hypot(q[0]+u*dx-x,q[1]+u*dz-z)-w)}return m};
// yolun nereden geçtiği: ortada 1, kenarda .5, dışarıda 0
let yT=null,yZ=0;const YN=2048,YU=YN/100;
// eklenen kareler komşularına bağlanır, silinenler taş kanalını karartır
function yolCiz(x,l,kume){x.setLineDash([]);x.lineCap=x.lineJoin='round';x.globalCompositeOperation='lighten';for(let i=1;i<=14;i++){const v=i/14;x.strokeStyle=`rgb(${Math.round(v*255)},0,0)`;x.lineWidth=2*.72*(1.5-v)*YU;x.beginPath();for(const k of l){const [a,b]=Gm.yYer(k),X0=(a+50)*YU,Y0=(b+50)*YU;x.moveTo(X0,Y0);x.lineTo(X0+.01,Y0);for(const q of[1000,1,1001,999,-1000,-1,-1001,-999])if(kume.has(k+q)){const [c,d]=Gm.yYer(k+q);x.moveTo(X0,Y0);x.lineTo((c+50)*YU,(d+50)*YU)}}x.stroke()}}
function yolKaz(x,l){x.globalCompositeOperation='darken';for(let i=0;i<=8;i++){const v=1-i/8;x.fillStyle=`rgb(${Math.round(v*255)},255,255)`;x.beginPath();for(const k of l){const [a,b]=Gm.yYer(k),r=(.8+v*.45)*YU,X0=(a+50)*YU,Y0=(b+50)*YU;x.moveTo(X0+r,Y0);x.arc(X0,Y0,r,0,6.2832)}x.fill()}}
export function yolYenile(){if(!yT)return;yolIz(yT.image);yT.needsUpdate=true}
export const tasVar=(x,z)=>tasD(x,z)<.35;
const yolGoster=()=>{const t=performance.now();if(t-yZ>110){yZ=t;yT.needsUpdate=true}};
export function yolIsle(tur,x,z){const s=tur=='sil'?Gm.yolSil(x,z,tasD0(x,z)<.5):Gm.yolDose(x,z);if(Array.isArray(s)){const c=yT.image.getContext('2d'),k=(Math.round(s[0]/Gm.YK)+100)*1000+Math.round(s[1]/Gm.YK)+100;if(tur=='sil')yolKaz(c,[k]);else yolCiz(c,[k],new Set(Gm.S.yol.a));yolGoster()}return s}
// moddan çıkınca çimen ve çiçekler yeni yola göre yeniden serpilir
export const yolBitti=()=>{const k=truck.go,h=truck.h,p=truck.position.clone(),r=truck.rotation.y;buildFixed();truck.go=k;truck.h=h;truck.position.copy(p);truck.rotation.y=r;Gm.fitTrees()};
let mod='';export const setMod=m=>{mod=m||''};
function yolIz(c){const N=YN;if(!c){c=document.createElement('canvas');c.width=c.height=N}const x=c.getContext('2d'),U=YU;x.setLineDash([]);x.globalCompositeOperation='source-over';x.fillStyle='#000';x.fillRect(0,0,N,N);x.lineCap=x.lineJoin='round';x.globalCompositeOperation='lighten';for(const [p,w] of TASYOL)for(let i=1;i<=24;i++){const v=i/24,g=Math.round(v*255);x.strokeStyle=`rgb(${g},0,0)`;x.lineWidth=2*w*(1.5-v)*U;x.beginPath();p.forEach(([a,b],k)=>x[k?'lineTo':'moveTo']((a+50)*U,(b+50)*U));x.stroke()}
 if(Gm.S?.yol){yolKaz(x,Gm.S.yol.s);yolCiz(x,Gm.S.yol.a,new Set(Gm.S.yol.a));x.globalCompositeOperation='lighten'}
 const cz=()=>{x.beginPath();ROTA.forEach(([a,b],k)=>x[k?'lineTo':'moveTo']((a+50)*U,(b+50)*U));x.stroke()};for(let i=1;i<=24;i++){x.strokeStyle=`rgb(0,${Math.round(i/24*255)},0)`;x.lineWidth=2*ASF*(1.5-i/24)*U;cz()}x.lineCap='butt';x.setLineDash([1.15*U,.95*U]);x.lineDashOffset=-1.6*U;for(const [w,g] of[[.30,90],[.24,170],[.17,255]]){x.strokeStyle=`rgb(0,0,${g})`;x.lineWidth=w*U;cz()}if(yT&&yT.image==c)return yT;const t=yT=new T.CanvasTexture(c);t.anisotropy=8;return t}
// 12x12 yuvarlak taş, kenarları birleşir: ilk resim renk, ikincisi taşın ortası ve biçimi
function tasDoku(){const N=512,G0=12,c=N/G0,A=new Uint8Array(N*N*4),B0=new Uint8Array(N*N*4);R0=57;const p=[];for(let i=0;i<G0*G0;i++)p.push([.5+(R()-.5)*.56,.5+(R()-.5)*.56,R(),R()]);
 const K=[[205,196,178],[190,184,172],[216,204,180],[178,170,156],[200,184,160]];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const gx=x/c,gy=y/c,ix=gx|0,iy=gy|0;let a=9,b=9,m,ax,ay;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const q=p[(iy+j+G0)%G0*G0+(ix+i+G0)%G0],dx=ix+i+q[0]-gx,dy=iy+j+q[1]-gy,d=Math.hypot(dx,dy);if(d<a){b=a;a=d;m=q;ax=dx;ay=dy}else if(d<b)b=d}
  const e=b-a,o=(y*N+x)*4,k=K[m[2]*5|0],ku=Math.min(1,e/.42),is=(1-ku)*(ay*.55+ax*.3)*-1,l=.86+m[3]*.2+is*.9+ku*.05+(R()-.5)*.05;for(let q=0;q<3;q++)A[o+q]=Math.max(0,Math.min(255,k[q]*l));A[o+3]=255;
  B0[o]=Math.max(0,Math.min(255,128+ax*100));B0[o+1]=Math.max(0,Math.min(255,128+ay*100));B0[o+2]=Math.min(255,e*400);B0[o+3]=m[3]*255}
 return[A,B0].map((d,i)=>{const t=new T.DataTexture(d,N,N);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;if(!i)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t})}
function groundTex(){R0=77;const N=2048,U=N/100,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),t=th.t,P=(a,b)=>[(a+50)*U,(b+50)*U];
 x.fillStyle=t.grass[0];x.fillRect(0,0,N,N);soft(x,N,300,i=>rgb(t.grass[1+i%2]),()=>.55,60,190);soft(x,N,150,i=>i%3?'196,214,84':'46,120,48',()=>.20,30,120);
 // ot çizgileri ve minik çiçekler
 x.lineCap=x.lineJoin='round';for(let i=0;i<15000;i++){const a=R()*N,b=R()*N,h=3+R()*6;x.strokeStyle=i%2?'rgba(228,244,130,.20)':'rgba(24,82,30,.17)';x.lineWidth=1+R();x.beginPath();x.moveTo(a,b);x.lineTo(a+(R()-.5)*4,b-h);x.stroke()}
 // köy yolu: çimene karışan toz, silik iki teker izi
 const leke=(a,b,r,col,al)=>{const [X0,Y0]=P(a,b),q=r*U,g=x.createRadialGradient(X0,Y0,0,X0,Y0,q);g.addColorStop(0,`rgba(${col},${al})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(X0-q,Y0-q,2*q,2*q)};
 const toz=th.h=='c'?'146,122,78':'204,186,120',iz=th.h=='c'?'96,78,48':'158,134,78';
 for(const rd of ROADS)for(let i=1;i<rd.length;i++){const [ax,az]=rd[i-1],[bx,bz]=rd[i],L=Math.hypot(bx-ax,bz-az),nx=-(bz-az)/L,nz=(bx-ax)/L,ky=rd==ROTA?2.1:1;for(let d=0;d<L;d+=.16){const u=d/L,w=ky>1?0:Math.sin(d*1.1+ax)*.10,qx=ax+(bx-ax)*u+nx*w,qz=az+(bz-az)*u+nz*w;if(R()<.8)leke(qx+(R()-.5)*.6,qz+(R()-.5)*.6,.45+R()*.55,toz,.05*ky);for(const k of[-.34,.34])if(R()<.72)leke(qx+nx*k+(R()-.5)*.08,qz+nz*k+(R()-.5)*.08,.13+R()*.13,iz,.10*ky)}}
 for(const [a,b,r] of[[-11,-26.5,2.6],[0,-39.5,3]])for(let i=0;i<46;i++){const q=R()*6.283,k=Math.sqrt(R())*r;leke(a+Math.cos(q)*k,b+Math.sin(q)*k*.8,.5+R()*.8,toz,.05)}
 // yolun üstüne çıkan otlar
 for(const rd of ROADS)for(let i=1;i<rd.length;i++){const [ax,az]=rd[i-1],[bx,bz]=rd[i],L=Math.hypot(bx-ax,bz-az);for(let d=0;d<L;d+=.05){const u=d/L,[a,b]=P(ax+(bx-ax)*u+(R()-.5)*1.7,az+(bz-az)*u+(R()-.5)*1.3);x.strokeStyle=R()<.5?t.grass[1]:t.grass[2];x.globalAlpha=.5;x.lineWidth=1.3;x.beginPath();x.moveTo(a,b);x.lineTo(a+(R()-.5)*4,b-4-R()*4);x.stroke()}}x.globalAlpha=1;
 const wave=(z,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(0,N);for(let a=-50;a<=50;a+=.5)x.lineTo(...P(a,z+Math.sin(a*.5)*.5+Math.sin(a*1.3)*.2));x.lineTo(N,N);x.fill()};
 wave(10.72,'rgba(160,150,80,.35)');wave(10.86,'rgba(206,186,116,.8)');wave(11.0,'#f6e2ac');for(let i=0;i<2600;i++){const [a,b]=P(-50+R()*100,11.2+R()*2.2);x.fillStyle=i%2?'rgba(196,158,96,.30)':'rgba(255,250,228,.45)';x.fillRect(a,b,2,2)}
 const q=new T.CanvasTexture(c);q.colorSpace=T.SRGBColorSpace;q.anisotropy=8;return q}
// yakından bakınca görünen çim dokusu
function cimDoku(){const N=256,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,N,N);R0=31;for(let i=0;i<1700;i++){const a=R()*N,b=R()*N,h=7+R()*15,e=(R()-.5)*8,v=R();for(const ox of[0,-N])for(const oy of[0,N]){x.strokeStyle=v<.5?`rgba(60,70,50,${.10+v*.3})`:`rgba(215,225,165,${(v-.5)*.62})`;x.lineWidth=1.2+v*1.4;x.beginPath();x.moveTo(a+ox,b+oy);x.quadraticCurveTo(a+ox,b+oy-h*.6,a+ox+e,b+oy-h);x.stroke()}}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
const zeminMat=()=>{const m=new T.MeshLambertMaterial(),d={value:cimDoku()},yI={value:yolIz()},[yR,yB]=tasDoku().map(value=>({value}));m.onBeforeCompile=s=>{s.uniforms.dT=d;s.uniforms.yI=yI;s.uniforms.yR=yR;s.uniforms.yB=yB;s.uniforms.zam=zam;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D dT,yI,yR,yB;uniform float zam;').replace('#include <map_fragment>',`#include <map_fragment>
{vec3 q=diffuseColor.rgb;float ye=smoothstep(.0,.10,q.g-max(q.r*.92,q.b));vec3 dt=texture2D(dT,vMapUv*34.).rgb*2.;vec3 d2=texture2D(dT,vMapUv.yx*13.).rgb*2.;diffuseColor.rgb*=mix(vec3(1.),dt*mix(vec3(1.),d2,.5),ye*.85+.12);
vec2 p=vMapUv*vec2(9.,9.)+vec2(zam*.02,-zam*.008);float n=sin(p.x*2.1+sin(p.y*1.7))*sin(p.y*2.3+sin(p.x*1.3))+.4*sin(p.x*5.1+p.y*3.7);diffuseColor.rgb*=1.-.13*smoothstep(.25,.85,n);}
{float iz=texture2D(yI,vMapUv).r;if(iz>.02){vec2 tu=vec2(vMapUv.x,1.-vMapUv.y)*100./6.6;vec4 b=texture2D(yB,tu);vec2 of=(b.rg*255.-128.)/100./12.*6.6/100.;float mi=texture2D(yI,vMapUv+vec2(of.x,-of.y)).r+(b.a-.5)*.34;
float var=smoothstep(.47,.53,mi),tas=var*smoothstep(.10,.24,b.b);vec3 har=mix(diffuseColor.rgb*.82,vec3(.36,.29,.17),.62);
diffuseColor.rgb=mix(diffuseColor.rgb,har,smoothstep(.34,.62,iz)*.85);diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(yR,tu).rgb,tas);}
vec3 ym=texture2D(yI,vMapUv).rgb;if(ym.g>.02){float gr=texture2D(dT,vMapUv*61.).r-.5,g2=texture2D(dT,vMapUv.yx*23.).r-.5,k=ym.g+gr*.05;
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.34,.22),smoothstep(.36,.50,k+g2*.10)*.8);
vec3 as=vec3(.098,.106,.122)*(1.+gr*.55+g2*.35)*(1.+.16*smoothstep(.62,.80,ym.g)*(1.-smoothstep(.80,.95,ym.g)));
as=mix(as,vec3(.80,.80,.76),smoothstep(.56,.585,ym.g)*(1.-smoothstep(.635,.66,ym.g))*.62);as=mix(as,vec3(.92,.90,.82),smoothstep(.35,.75,ym.b)*.92);
diffuseColor.rgb=mix(diffuseColor.rgb,as,smoothstep(.48,.53,k));}}`)};return m};
let grow=null,clouds;
const inOther=(x,z,id,m=0)=>ZONES.some(c=>c.id!=id&&Gm.S.zones.includes(c.id)&&Math.hypot(x-c.x,z-c.z)<kenar(c,Math.atan2(z-c.z,x-c.x))+m);
export function drawFog(){const N=1536,U=N/110,P=v=>(v+55)*U;if(!fogC){fogC=document.createElement('canvas');fogC.width=fogC.height=N;fogC.b=document.createElement('canvas');fogC.b.width=fogC.b.height=N;R0=5;const x=fogC.b.getContext('2d');x.fillStyle='rgba(226,238,240,.36)';x.fillRect(0,0,N,N);soft(x,N,260,i=>i%3?'250,253,255':'206,226,226',i=>i%3?.26:.14,40,150);x.globalCompositeOperation='destination-out';{const g=x.createLinearGradient(0,P(13),0,P(22));g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.72)');x.fillStyle=g;x.fillRect(0,0,N,N)}x.globalCompositeOperation='source-over';fogT=new T.CanvasTexture(fogC);fogT.colorSpace=T.SRGBColorSpace;fogT.anisotropy=8}
 const x=fogC.getContext('2d');x.globalCompositeOperation='copy';x.drawImage(fogC.b,0,0);const Z=ZONES.filter(z=>Gm.S.zones.includes(z.id)),EK=Z.filter(z=>z.id!='base');
 const blob=(cx,cz,r,c,a,k=.35)=>{const g=x.createRadialGradient(P(cx),P(cz),r*U*k,P(cx),P(cz),r*U);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(P(cx-r),P(cz-r),2*r*U,2*r*U)};
 // önce yumuşak beyaz hale, sonra düzensiz lekelerle açılan alan
 x.globalCompositeOperation='source-over';for(const z of Z){if(z.id!='base')continue;const g=grow?.id==z.id?grow.k:1;R0=(Math.abs(z.x*31+z.z*17)+77)|0;for(let i=0;i<46;i++){const a=R()*6.283,k=kenar(z,a)*g+1.1+R()*1.6;blob(z.x+Math.cos(a)*k,z.z+Math.sin(a)*k,2+R()*2.6,'255,255,252',.42,.1)}}
 x.globalCompositeOperation='destination-out';for(const z of Z){const g=grow?.id==z.id?grow.k:1;x.fillStyle='#000';x.beginPath();for(let i=0;i<=90;i++){const a=i/90*6.2832,k=(kenar(z,a)-1.2)*g;x[i?'lineTo':'moveTo'](P(z.x+Math.cos(a)*k),P(z.z+Math.sin(a)*k))}x.fill();for(let i=0;i<110;i++){const a=i/110*6.283+R()*.05,k=(kenar(z,a)-1.3)*g;blob(z.x+Math.cos(a)*k,z.z+Math.sin(a)*k,1.7+R()*.9,'0,0,0',1,.35)}}
 for(const z of EK){const g=grow?.id==z.id?grow.k:1;blob(z.x,z.z,(z.r*1.15+6.5)*g,'0,0,0',1,.70);const q=Gm.kopru(z);for(let i=0;i<=14;i++){const t=i/14;if(t>g)break;blob(z.x+(q[0]-z.x)*t,z.z+(q[1]-z.z)*t,z.r+3.5,'0,0,0',1,.62)}}x.globalCompositeOperation='source-over';fogT.needsUpdate=true}
// sınırdaki bulutlar: her birinin yeri, boyu ve kümesi farklı
const cm=soft3(new T.MeshLambertMaterial({color:'#ffffff',emissive:'#eaf1f7',emissiveIntensity:.2,transparent:true}));
function buildClouds(){if(clouds){scene.remove(clouds);clouds.geometry.dispose()}const L=[],acikta=(x,z,s)=>ZONES.some(q=>q.id!='base'&&Gm.S.zones.includes(q.id)&&(Math.hypot(x-q.x,z-q.z)<q.r*1.15+6+s||Gm.koprude(q,x,z,3+s)));for(const z of ZONES){if(z.id!='base'||!Gm.S.zones.includes(z.id))continue;R0=(Math.abs(z.x*53+z.z*29)+31)|0;let a=R()*6;const end=a+6.283;while(a<end){const big=R(),k=kenar(z,a)+1.5+R()*1.5,cx=z.x+Math.cos(a)*k,cz=z.z+Math.sin(a)*k;if(R()<.86&&!inOther(cx,cz,z.id,.6)&&!acikta(cx,cz,1.5+big*1.5)){const s=.75+big*big*1.5,n=3+(R()*4|0),t=R()*3;for(let i=0;i<n;i++){const u=(i-(n-1)/2)*s*.85,r=s*(.62+R()*.5)*(1-Math.abs(i-(n-1)/2)/n*.7);L.push([cx+Math.cos(t)*u*.9+(R()-.5)*s*.5,r*.32+R()*.15,cz+Math.sin(t)*u*.45+(R()-.5)*s*.4,r,a])}}a+=(1.6+R()*3.4+big*2)/z.r}}
 clouds=new T.InstancedMesh(new T.SphereGeometry(1,16,11),cm,L.length);clouds.L=L;clouds.renderOrder=100;clouds.frustumCulled=false;clouds.receiveShadow=false;scene.add(clouds);moveClouds(0)}
function moveClouds(t){clouds.L.forEach((c,i)=>{const s=c[3]*(1+Math.sin(t*.7+c[4]*5+i*.3)*.035);D.position.set(c[0]+Math.sin(t*.25+c[4]*3)*.35,c[1],c[2]+Math.cos(t*.2+c[4]*2)*.18);D.rotation.set(0,0,0);D.scale.set(s*1.12,s*.72,s*.95);D.updateMatrix();clouds.setMatrixAt(i,D.matrix)});clouds.instanceMatrix.needsUpdate=true}
export function openZone(z){grow={id:z.id,k:.05};buildClouds();focus(ortaX(),z.z*.4,maxD())}

const PUS='#dcebe4',pusMat=t=>{const m=new T.MeshBasicMaterial({map:t,color:PUS,transparent:true,depthTest:false,depthWrite:false,toneMapped:false});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`{float a=texture2D(map,vMapUv).a;vec2 w=(vMapUv-.5)*vec2(110.,-110.);float kara=1.-smoothstep(9.,12.,w.y);a=max(a,max(smoothstep(36.,50.,-w.y),smoothstep(43.,50.,abs(w.x))*kara));a*=1.-smoothstep(18.,46.,w.y);diffuseColor.a*=a;}`)};return m};
let trees=[],treeI=[];
function genTrees(){R0=4242;const cs=[];for(let i=0;i<46;i++)cs.push([(R()-.5)*62,-46+R()*56]);const keep=[...LAND],o=[];const plots=[-.6,1.8,7.8,8];
 for(let i=0;i<14000&&o.length<290;i++){const c=cs[R()*cs.length|0],x=c[0]+(R()-.5)*9,z=c[1]+(R()-.5)*7;if(z>10||segD(x,z)<1.4)continue;const bz=ZONES[0],b=Math.hypot(x-bz.x,z-bz.z);
  const kb=kenar(bz,Math.atan2(z-bz.z,x-bz.x));if(b<kb-3.2||(b<kb+.6&&b>kb-1.4)||(b<kb&&R()<.6))continue;
  let bad=0;for(const w of ZONES){if(w.id=='base'||w.soon)continue;const q=Math.hypot(x-w.x,z-w.z);if(Math.abs(q-kenar(w,Math.atan2(z-w.z,x-w.x)))<.7||(q<w.r-1&&R()<.8))bad=1}if(bad)continue;
  if(keep.some(p=>Math.hypot(p[0]-x,p[1]-z)<p[2]))continue;keep.push([x,z,1.15]);const h=R();o.push([x,z,h<.5?0:h<.82?1:2,.62+R()*.32,R()*6])}
 return o}
const D=new T.Object3D();
function buildTrees(){treeI.forEach(m=>scene.remove(m));treeI=[];const t=th.t,F=[()=>th.h=='c'?X.tree(TH.c,1,'c'):th.h=='a'?X.tree(TH.a,1,'a'):X.green(),()=>th.h=='b'?X.olive():X.tree(t,0,th.h),()=>th.h=='b'?X.cypress():X.tree(t,th.h=='c'?1:0,th.h)];
 F.forEach((f,k)=>{const ix=trees.map((q,i)=>i).filter(i=>trees[i][2]==k);const m=new T.InstancedMesh(geo('tr'+k,f,X.LO),vmA,ix.length);m.castShadow=m.receiveShadow=true;m.ix=ix;m.frustumCulled=false;ix.forEach((i,j)=>setTree(m,j,i));scene.add(m);treeI.push(m)})}
function setTree(m,j,i){const q=trees[i],c=Gm.S.cut.includes(i);D.position.set(q[0],0,q[1]);D.rotation.set(0,q[4],0);D.scale.setScalar(c?0.0001:q[3]);D.updateMatrix();m.setMatrixAt(j,D.matrix);m.instanceMatrix.needsUpdate=true}
Gm.on('cut',i=>{for(const m of treeI){const j=m.ix.indexOf(i);if(j>=0)setTree(m,j,i)}puff(trees[i][0],trees[i][1],'#7cc242')});

let decor=[];
const YR={ev:'ev',ambar:'depo',pano:'pano',tezgah:'tezgah',paytak:'paytak'};const yerles=()=>{komsuYer();for(const m of fixed)if(m.y0){const o=Gm.sabit(m.userData.y);m.position.x=m.y0[0]+o.x*1.2;m.position.z=m.y0[1]+o.z*1.2}};
Gm.on('yer',k=>{yerles();const m=fixed.find(q=>q.userData.y==k);if(k=='paytak'&&goose){const [a,b]=Gm.center(Gm.sabit('paytak')),[u,v]=bosYer(a-.6,b+1.9);goose.position.set(u,0,v);goose.t=[u,v]}if(m)puff(m.position.x,m.position.z,'#ffffff',12)});
function buildFixed(){fixed.splice(0).forEach(m=>scene.remove(m));decor.forEach(m=>scene.remove(m));decor=[];anim.length=0;const t=th.t,h=th.h,F=(k,f,x,z,ry,s,tag)=>{const m=put(mesh(k,f,X.MD),x,z,ry,s);if(YR[k]){m.y0=[x,z];m.userData.y=YR[k]}scene.add(m);m.userData.f=tag;fixed.push(m);return m};
 F('ev',()=>X.house(t,h),-1.2,-2.62,0,1.08,'ev');F('ambar',()=>X.barn(t,h),5.4,-2.24,-.1,1.14,'depo');F('pano',()=>X.board(t),-4.85,7.4,.2,.95,'pano');
 F('paytak',()=>G(cyl('#4cc3f2',1.05,1.1,.1,.95,.05,.15,0,0,0,20),box('#e8a04a',1.3,.9,1.3,-1.15,.45,-.25),box('#3c86e0',1.6,.5,1.6,-1.15,1.2,-.25)),-7.8,3.4,.12,.98,'paytak');{const m=F('ev2',()=>X.house(t,h),14.6,-2.3,0,.82,'komsu');m.geometry=morCati(m.geometry);m.y0=[14.6,-2.3];m.userData.y='komsu';kEv=m;if(kisi)scene.remove(kisi);kisi=person({hair:'topuz',hat:'yazma',sk:'#f0b98d',hc:'#9aa3ad',sh:'#e2408f',pa:'#7a4fb0'});kisi.dir=.3;scene.add(kisi)}stand=F('tezgah',()=>X.tezgahM(),.05,8.6,-.1,1.22,'tezgah');truck=F('kamyon',()=>X.truck(t),-7.5,-5.35,yonu(0),1.5,'pano');truck.home=1;
 F('ev2',()=>X.house(t,h),0,-41,-.05,1.05);F('barn2',()=>X.barn(t,h),-14,-43,.2,1);F('barn3',()=>X.barn(t,h),18,-38,-.3,.8);F('ev2',()=>X.house(t,h),-44.5,-19,.15,.85);F('barn2',()=>X.barn(t,h),-39.8,-19.4,-.2,.75);F('barn3',()=>X.barn(t,h),-46.6,-13.6,.5,.7);
 F('sutun',()=>G(cyl('#e8dfc8',2.2,2.4,.5,0,.2,0,0,0,0,24),...[2.2,1.3,2.4,.8,1.9].map((q,i)=>cyl('#fffaf0',.24,.28,q,Math.cos(i*1.25)*1.7,.4+q/2,Math.sin(i*1.25)*1.7))),15.5,-26,0,1.05);
 const ml=X.mill(t),bl=new T.Group();[...ml.children].slice(3).forEach(c=>{c.position.y-=3.1;bl.add(c)});F('mb',()=>ml,-11,-27.5,.1,1.5);const b=F('mbl',()=>bl,-11,-27.5,.1,1.5);b.position.y=4.65;anim.push(T=>{b.rotation.z=-T*.6});b.rotation.order='YXZ';
 for(const [x,z,s,r] of[[-6,20.5,1.4,.4],[7,28,1.5,-.4]]){const q=F('boat',()=>X.boat(),x,z,r,s);anim.push(T=>{q.rotation.z=Math.sin(T*1.1+x)*.06;q.position.y=Math.sin(T*1.4+x)*.08;q.position.x=x+Math.sin(T*.2+z)*1.2})}
 yerles();R0=99;const inst=(k,f,n,s0)=>{const m=new T.InstancedMesh(geo(k,f,X.LO),vm,n);m.receiveShadow=true;m.frustumCulled=false;for(let i=0;i<n;i++){let x,z,c=0;do{x=(R()-.5)*62;z=-44+R()*54}while(c++<20&&(segD(x,z)<1||tasD(x,z)<.25||(Math.hypot(x,z)<12&&R()<.75)));D.position.set(x,0,z);D.rotation.set(0,R()*6,0);D.scale.setScalar(s0*(.7+R()*.6));D.updateMatrix();m.setMatrixAt(i,D.matrix)}scene.add(m);decor.push(m)};
 for(const [k,c] of[['f1','#e0408f'],['f2','#ffffff'],['f3','#ffd84a']])inst(k,()=>G(...[0,1,2].map(q=>{const a=q*2.1,x=Math.cos(a)*.2,z=Math.sin(a)*.2,h=.24+q*.07;return G(cyl('#5a9440',.018,.022,h,x,h/2,z),...[0,1,2,3,4].map(e=>sph(c,.055,x+Math.cos(e*1.257)*.075,h,z+Math.sin(e*1.257)*.075,1,.45,1)),sph(k=='f3'?'#e8861c':'#ffd23f',.045,x,h+.02,z,1,.6,1))})),46,1);inst('tas',()=>ico('#d5cfc0',.32,0,.12,0,0),36,1);otlar()}
function otlar(){R0=313;const P=[],N=[],C=[],t=th.t,a=new T.Color(t.grass[2]).multiplyScalar(.62),b=new T.Color(t.grass[1]).lerp(new T.Color('#f2ff9a'),.28);for(let i=0;i<7;i++){const q=i*.9+R(),e=.10+R()*.20,h=.30+R()*.30,w=.045,cx=Math.cos(q),sz=Math.sin(q);const v=[[cx*.05-sz*w,0,sz*.05+cx*w],[cx*.05+sz*w,0,sz*.05-cx*w],[cx*(.05+e*.35)+sz*w*.7,h*.6,sz*(.05+e*.35)-cx*w*.7],[cx*(.05+e*.35)-sz*w*.7,h*.6,sz*(.05+e*.35)+cx*w*.7],[cx*(.05+e),h,sz*(.05+e)]];for(const k of[0,1,2,0,2,3,3,2,4]){P.push(...v[k]);N.push(0,1,0);const c=a.clone().lerp(b,v[k][1]/h);C.push(c.r,c.g,c.b)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));const n=1500,m=new T.InstancedMesh(g,vmO,n);m.receiveShadow=true;m.frustumCulled=false;for(let i=0;i<n;i++){let x,z,c=0;do{const q=i%3?ZONES[0]:null;x=q?(R()-.5)*42:(R()-.5)*66;z=q?-24+R()*34.5:-46+R()*56.5}while(c++<9&&(z>10.6||tasD(x,z)<.12||segD(x,z)<.75));D.position.set(x,0,z);D.rotation.set(0,R()*6.28,0);D.scale.setScalar(.6+R()*.8);D.updateMatrix();m.setMatrixAt(i,D.matrix)}scene.add(m);decor.push(m)}
let stand,kEv,kisi;const komsuYer=()=>{if(!kisi)return;const [a,b]=Gm.center(Gm.sabit('komsu'));kisi.position.set(a+2.35,0,b+2.7)};
// aynı ev, çatısı mor
function morCati(g){const q=g.clone(),c=q.attributes.color.clone();for(let i=0;i<c.count;i++){const r=c.getX(i),y=c.getY(i),b=c.getZ(i);if(r>y*2&&r>b*2.2)c.setXYZ(i,r*.42,r*.24,r*.72)}q.setAttribute('color',c);return q}

// ---- karakterler
export function person(L){X.setQ(X.MD);X.reseed(3);const p=X.kisiP(L),g=new T.Group(),mk=(o,x,y)=>{const m=new T.Mesh(X.bake(o),vm);m.castShadow=true;m.position.set(x,y,0);g.add(m);return m};
 const b=mk(p.b,0,0);g.p={b,l1:mk(p.leg(),-.17,.62),l2:mk(p.leg(),.17,.62),a1:mk(p.arm(),-.36,1.14),a2:mk(p.arm(),.36,1.14)};g.scale.setScalar(.95);g.walk=[];g.work=0;g.dir=0;return g}
const freeP=g=>g.traverse(m=>m.isMesh&&m.geometry.dispose());
export function setHero(){const o=hero;hero=person(Gm.S.look);if(o){hero.position.copy(o.position);hero.rotation.copy(o.rotation);scene.remove(o);freeP(o)}else hero.position.set(-1.8,0,2.7);hero.userData.f='hero';scene.add(hero)}
function pose(g,T,dt,sp){const mv=g.walk.length>0;if(mv){const t=g.walk[0],dx=t[0]-g.position.x,dz=t[1]-g.position.z,d=Math.hypot(dx,dz),s=sp*dt;g.dir=Math.atan2(dx,dz);if(d<=s){g.position.x=t[0];g.position.z=t[1];g.walk.shift();if(!g.walk.length&&g.cb){const c=g.cb;g.cb=null;c()}}else{const nx=g.position.x+dx/d*s,nz=g.position.z+dz/d*s;if(engel(nx,nz,.02)&&!engel(g.position.x,g.position.z,.02)){const e=g.walk.at(-1);g.tk=(g.tk||0)+1;g.walk=g.tk<6?path(g.position.x,g.position.z,...e):[];if(!g.walk.length){g.tk=0;if(g.cb){const c=g.cb;g.cb=null;c()}}}else{g.position.x=nx;g.position.z=nz}}}else g.tk=0;
 let da=g.dir-g.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));g.rotation.y+=da*Math.min(1,dt*12);const p=g.p,w=mv?Math.sin(T*13)*.75:0;p.l1.rotation.x=w;p.l2.rotation.x=-w;
 if(g.work>0&&!mv){g.work-=dt;const k=Math.sin(T*16);p.a1.rotation.x=-1.2+k*.6;p.a2.rotation.x=-1.2-k*.6;p.b.rotation.x=.16}else{p.a1.rotation.x=-w*.9;p.a2.rotation.x=w*.9;p.b.rotation.x=0;p.a1.rotation.z=-.42;p.a2.rotation.z=.42}
 p.b.position.y=mv?Math.abs(Math.sin(T*13))*.07:Math.sin(T*2.2)*.015}
let ENG=null;const engSil=()=>ENG=null;
const kutuB=m=>{m.updateWorldMatrix(true,false);const g=m.geometry;g.boundingBox||g.computeBoundingBox();return new T.Box3().copy(g.boundingBox).applyMatrix4(m.matrixWorld)};
export function engeller(){if(ENG)return ENG;const L=Gm.FIX.map(f=>({...f}));for(const o of Gm.S.objs)if(B[o.t].k!='plot'){const f={...Gm.footprint(o.t,o.x,o.z)};L.push(f);const g=objs.get(o.id);if(g&&!(g.pop>0)&&B[o.t].k!='tree')for(const c of g.children)if(c.isMesh&&!g.an?.includes(c)){const b=kutuB(c);if(c==g.blades)continue;f.x0=Math.min(f.x0,b.min.x+.1);f.x1=Math.max(f.x1,b.max.x-.1);f.z0=Math.min(f.z0,b.min.z+.1);f.z1=Math.max(f.z1,b.max.z-.1)}}
 for(const m of fixed)if(m.userData.f&&m!=truck){const b=kutuB(m);L.push({x0:b.min.x+.12,x1:b.max.x-.12,z0:b.min.z+.12,z1:b.max.z-.12})}return ENG=L}
function engel(x,z,m=.32){for(const f of engeller())if(x>f.x0-m&&x<f.x1+m&&z>f.z0-m&&z<f.z1+m)return true;return false}
for(const e of['obj','yer','zone'])Gm.on(e,engSil);
const acik=(ax,az,bx,bz)=>{const L=Math.hypot(bx-ax,bz-az),n=Math.ceil(L/.3);for(let i=1;i<=n;i++)if(engel(ax+(bx-ax)*i/n,az+(bz-az)*i/n,.26))return false;return true};
const bosYer=(x,z)=>{for(let r=0;r<9;r+=.6)for(let a=0;a<12;a++){const q=a/12*6.283+1.57,u=x+Math.cos(q)*r,v=z+Math.sin(q)*r;if(v<10&&!engel(u,v,.5))return[u,v]}return[x,z]};
// yarım metrelik ızgarada en kısa yol (A*), sonra gereksiz kırıklar düzleştirilir
function path(ax,az,bx,bz){const C=.75,W0=120,k=(i,j)=>(i+60)*W0+j+80,c=v=>Math.round(v/C),s=[c(ax),c(az)],e=[c(bx),c(bz)],H=(i,j)=>Math.hypot(i-e[0],j-e[1]);const so=new Map(),solid=(i,j)=>{const q=k(i,j);let v=so.get(q);if(v===undefined)so.set(q,v=engel(i*C,j*C));return v};
 const ya=new Map(),yakin=(i,j)=>{const q=k(i,j);let v=ya.get(q);if(v===undefined)ya.set(q,v=engel(i*C,j*C,1));return v};const icerde=engel(ax,az),g=new Map([[k(...s),0]]),pr=new Map(),kap=new Set(),hp=[];const it=n=>{let i=hp.push(n)-1;while(i){const p=(i-1)>>1;if(hp[p][0]<=hp[i][0])break;[hp[p],hp[i]]=[hp[i],hp[p]];i=p}},al=()=>{const t=hp[0],l=hp.pop();if(hp.length){hp[0]=l;let i=0;for(;;){let m=i,a=2*i+1,b=a+1;if(a<hp.length&&hp[a][0]<hp[m][0])m=a;if(b<hp.length&&hp[b][0]<hp[m][0])m=b;if(m==i)break;[hp[m],hp[i]]=[hp[i],hp[m]];i=m}}return t};
 it([H(...s),...s]);let best=s,bd=H(...s),n=0;while(hp.length&&n++<9000){const [,i,j]=al(),K=k(i,j);if(kap.has(K))continue;kap.add(K);const d=H(i,j);if(d<bd){bd=d;best=[i,j]}if(d<.5)break;const cik=icerde&&solid(i,j);
  for(const [u,v] of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const I=i+u,J=j+v;if(Math.abs(I)>58||J<-58||J>13)continue;const q=k(I,J);if(kap.has(q))continue;if(!cik&&(solid(I,J)||(u&&v&&(solid(i+u,j)||solid(i,j+v)))))continue;const G2=g.get(K)+(u&&v?1.414:1)+(solid(I,J)?3:yakin(I,J)?.9:0);if(G2<(g.get(q)??1e9)){g.set(q,G2);pr.set(q,[i,j]);it([G2+H(I,J),I,J])}}}
 let o=[],q=best;while(q){o.push([q[0]*C,q[1]*C]);q=pr.get(k(...q))}o.reverse();if(!engel(bx,bz)&&bd<1)o.push([bx,bz]);if(icerde)return o.slice(1);const r2=[];let p=[ax,az],i=0;while(i<o.length){let j=o.length-1;while(j>i&&!acik(p[0],p[1],...o[j]))j--;r2.push(o[j]);p=o[j];i=j+1}return r2}
export function heroTo(x,z,work=.9){hero.walk=path(hero.position.x,hero.position.z,x,z);const f=()=>{hero.work=work;hero.dir=Math.atan2(x-hero.position.x,z-hero.position.z)};if(hero.walk.length)hero.cb=f;else f()}
const yolTazele=()=>{engSil();if(goose)goose.walk=[];for(const g of[hero,...vis.values()]){if(!g)continue;if(engel(g.position.x,g.position.z,.05)&&!g.walk.length){const [x,z]=bosYer(g.position.x,g.position.z);g.walk=[[x,z]]}else if(g.walk.length){const e=g.walk.at(-1),w=path(g.position.x,g.position.z,...e);if(w.length)g.walk=w}}};Gm.on('yer',yolTazele);Gm.on('obj',(o,e)=>{if(e=='new'||e=='move')yolTazele()});
Gm.on('vis',(v,m)=>{if(m=='in')addVis(v);else{const g=vis.get(v.id);if(g){g.bub&&(g.bub.visible=false);g.walk=path(g.position.x,g.position.z,...kapi());g.cb=()=>{scene.remove(g);freeP(g);vis.delete(v.id)}}}});
// komşuların geldiği yer: kamyon yolunun köy tarafı
// Paytak: evinin çevresinde gezer, komşular gibi yapıların etrafından dolaşır
export function kazYuru(dt,T0=0){const g=goose;if(!g)return;g.walk??=[];const x=g.position.x,z=g.position.z;if(engel(x,z,0)){const [a,c]=bosYer(x,z);g.position.x=a;g.position.z=c;g.walk=[];puff(a,c,'#ffffff',6);return}
 if(g.walk.length){const [a,c]=g.walk[0],dx=a-x,dz=c-z,d=Math.hypot(dx,dz),s=1.1*dt;if(d<=s){g.position.x=a;g.position.z=c;g.walk.shift()}else{const nx=x+dx/d*s,nz=z+dz/d*s;if(engel(nx,nz,0)){g.walk=[];g.w=.4}else{g.position.x=nx;g.position.z=nz}}if(d>.01){const q=Math.atan2(dx,dz)-g.rotation.y;g.rotation.y+=Math.atan2(Math.sin(q),Math.cos(q))*Math.min(1,dt*6)}g.rotation.z=Math.sin(T0*11)*.09;return}
 g.rotation.z*=.9;g.w-=dt;if(g.w<0){g.w=2+Math.random()*5;const [gx,gz]=Gm.center(Gm.sabit('paytak'));for(let i=0;i<12;i++){const a=gx-3.6+Math.random()*7.2,c=Math.min(9.8,gz-2+Math.random()*5.4);if(engel(a,c,.4))continue;const w=path(x,z,a,c);if(w.length){g.walk=w;break}}}}
const kapi=()=>bosYer(-39,-12.6);
function addVis(v,here){const g=person(v.look);g.userData.v=v;const slot=[...vis.values()].some(q=>q.slot==0)?1:0;g.slot=slot;const [ex,ez]=Gm.center(Gm.sabit('ev')),[tx,tz]=bosYer(ex+2.7+slot*1.1,ez+3.4);if(here){g.position.set(tx,0,tz);g.dir=0}else{{const [a,b]=kapi();g.position.set(a,0,b);g.walk=path(a,b,tx,tz)}g.cb=()=>{g.dir=0}}g.bub=bubble(v.i);g.bub.position.y=3.4;g.add(g.bub);scene.add(g);vis.set(v.id,g)}

// ---- baloncuk
const kutu=new Map();function addKutu(k,d){const g=new T.Group();g.add(mesh('sandik',ICN.sandik));g.position.set(k.x,0,k.z);g.scale.setScalar(.85);g.y0=d?9:0;setBub(g,'sandik','#fff27a',1.9,'Aç');scene.add(g);kutu.set(k.id,g);g.k=k}
Gm.on('kutu',(k,e)=>{if(e=='del'){const g=kutu.get(k.id);if(g){puff(k.x,k.z,'#ffd21f',18,1);scene.remove(g);kutu.delete(k.id)}}else addKutu(k,1)});
// işaret balonu: krem = bir şey istiyor, yeşil = toplanmaya hazır. Ekranda hep küçük ve aynı boyda durur.
const bt={},bubs=new Set();function bubTex(i,c,y){const k=i+(c||'')+(y||'');if(bt[k])return bt[k];const a=document.createElement('canvas'),x=a.getContext('2d'),ye=!!c,F='800 50px Baloo,sans-serif',yu=(...q)=>x.roundRect?x.roundRect(...q):x.rect(...q);a.height=128;x.font=F;const W0=y?Math.ceil(x.measureText(y).width)+138:120;a.width=W0;const t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.en=W0/128;const im=new Image();
 const dr=()=>{x.clearRect(0,0,W0,128);x.save();x.shadowColor='rgba(40,20,5,.5)';x.shadowBlur=7;x.shadowOffsetY=4;x.fillStyle=ye?'#5fae22':'#fff8e4';x.beginPath();yu(8,8,W0-16,92,40);x.moveTo(W0/2-15,97);x.lineTo(W0/2,120);x.lineTo(W0/2+15,97);x.fill();x.restore();x.strokeStyle=ye?'#e9ffc4':'#b67a35';x.lineWidth=5;x.beginPath();yu(10.5,10.5,W0-21,87,38);x.stroke();if(im.width)x.drawImage(im,y?18:22,y?16:16,76,76);if(y){x.font=F;x.textBaseline='middle';x.fillStyle=ye?'#fff':'#6b4120';x.fillText(y,98,58)}t.needsUpdate=true};
 im.onload=dr;im.src='assets/i/'+i+'.png';dr();document.fonts?.load(F).then(dr).catch(()=>{});return bt[k]=t}
function bubble(i,c,y){const m=bubTex(i,c,y),s=new T.Sprite(new T.SpriteMaterial({map:m,depthTest:false,depthWrite:false,transparent:true}));s.center.set(.5,0);s.renderOrder=120;s.en=m.en;bubs.add(s);bubBoy(s);return s}
function bubBoy(s){const px=view.d<100?33:Math.max(21,33-(view.d-100)*.13),h=px*2*Math.tan(cam.fov*Math.PI/360)*view.d/H,k=s.parent?.scale.x||1;s.scale.set(h*s.en/k,h/k,1)}
function setBub(g,i,c,y,yz){const k=i?i+(c||'')+(yz||''):'';if((g.bk||'')==k)return;g.bk=k;if(g.bub){g.remove(g.bub);g.bub.material.dispose();g.bub=null}if(i){g.bub=bubble(i,c,yz);g.bub.by=y;g.add(g.bub)}}

// ---- nesneler
const SC={firin:1.18,mandira:1.08,mutfak:1.05,tatlici:1.06,dokuma:1.1,degirmen:.92},ICN=X.icons;
export function objMesh(t){const b=B[t],g=new T.Group();
 if(b.k=='sabit'){const f=fixed.find(q=>q.userData.y==t.slice(2)),m=new T.Mesh(f.geometry,vm),[cx,cz]=Gm.center({t,x:0,z:0});m.castShadow=true;m.position.set(f.y0[0]-cx,0,f.y0[1]-cz);m.rotation.copy(f.rotation);m.scale.copy(f.scale);g.add(m);return g}
 if(b.k=='plot'){const m=mesh('soil',()=>X.plot(th.t,null));m.scale.setScalar(TAR);g.add(m)}
 else if(t=='degirmen'){const m=X.mill(th.t),bl=new T.Group();[...m.children].slice(3).forEach(c=>{c.position.y-=3.1;bl.add(c)});const a=mesh('dg',()=>m),c=mesh('dgb',()=>bl);c.position.y=3.1;g.add(a,c);g.blades=c;g.scale.setScalar(.92)}
 else if(b.k=='mach'){g.add(mesh(t,ICN[t]));g.scale.setScalar(SC[t])}
 else if(b.k=='pen'){g.add(mesh('pen'+t,()=>{const f=at(X.fence(th.t,4,4),0,0,1.16),h=t=='kumes'?at(X.kumes(),-1.05,-1.15,.86):at(ICN[t](),-.7,-1.25,.78);if(t=='kumes'){h.remove(...h.children.slice(-2))}return G(LIB?null:h,M(new T.CylinderGeometry(2.5,2.5,.04,24),mat(t=='kumes'?'#d9c07f':'#a9b95e'),0,.02,0),f,box('#8b5a34',1.3,.28,.45,1.2,.14,-1.7),box('#f2c23a',1.15,.12,.3,1.2,.27,-1.7))}));if(LIB){const h=mesh(t,t=='kumes'?()=>X.kumes():ICN[t]);t=='kumes'?put(h,-1.0,-1.2,0,.9):put(h,-.7,-1.2,0,.82);g.add(h)}g.an=[]}
 else if(b.k=='tree'){}
 else g.add(mesh(t,ICN[t]));
 return g}
const PL=(c,st)=>()=>{const g=new T.Group();for(let i=0;i<3;i++)for(let j=0;j<3;j++)g.add(at(st==0?X.sprout():X.plants[c](st==3?1:0),(i-1)*.66,(j-1)*.68,st==0?.9:st==1?.55:st==2?.82:1,X.R()*6,.22));return g};
const TAR=.84;// tarla karesinin görünen boyu, aralarda ince çimen kalır
const AM={tavuk:[X.hen,.95],inek:[X.cow,.95],koyun:[X.koyun,.85],keci:[X.keci,.85]};
function sync(o,ev){let g=objs.get(o.id);if(ev=='del'){if(g){scene.remove(g);objs.delete(o.id)}return}
 if(!g){g=objMesh(o.t);g.userData.o=o;objs.set(o.id,g);scene.add(g);g.pop=ev=='new'?1:0}
 const b=B[o.t],[x,z]=Gm.center(o);g.position.set(x,0,z);
 if(b.k=='plot'){const st=Gm.stage(o),k=o.c?o.c+st:'';if(g.ck!=k){g.ck=k;if(g.crop)g.remove(g.crop);g.crop=null;if(o.c){g.crop=mesh('c'+(st?o.c:'')+st,PL(o.c,st),X.LO);g.crop.gr=st==3?0:.3;g.add(g.crop)}}}
 if(b.k=='tree'){const r=Gm.now()>=o.e,k=b.inf?'i':o.l<=0?'x':(Gm.now()-o.s)/(o.e-o.s)<.35&&o.l==b.life?'f':r?'r':'g';if(g.ck!=k){g.ck=k;while(g.children.length)g.remove(g.children[0]);g.bub=null;g.bk='';const m=k=='i'?mesh(o.t,ICN[o.t]):k=='f'?mesh('fidan',X.fidan):k=='x'?mesh('kuru',()=>G(cyl('#8b5a34',.16,.26,.9,0,.4,0))):mesh(o.t+k,X.ft(k=='r'?(b.prod=='elma'?'#e8392c':'#6b3f7d'):null));g.add(m)}setBub(g,o.l<=0?'balta':r?b.prod:'',o.l>0&&r?1:null,2.7,o.l<=0?'Sök':'Topla')}
 if(b.k=='pen'){while(g.an.length<o.a.length){const [f,s]=AM[b.an],m=mesh('an'+b.an,f);m.scale.setScalar(s);const i=g.an.length;m.position.set((i%3-1)*1.1+.2,0,.3+(i/3|0)*.9);m.tx=m.position.x;m.tz=m.position.z;m.w=Math.random()*3;g.add(m);g.an.push(m)}const r=o.a.some(a=>Gm.aState(a)=='hazir'),h=o.a.some(a=>!a.e);setBub(g,r?b.prod:h?b.feed:'',r?'#fff27a':null,2.9,r?'Topla':'Acıktı')}
 if(b.k=='mach')setBub(g,o.d.length?o.d[0]:'','#fff27a',o.t=='degirmen'?4.8:3.1,'Hazır')}
Gm.on('obj',(o,e)=>{if(e=='up'||e=='done'){const g=objs.get(o.id);if(g)g.sq=1}sync(o,e)});
export const info=()=>rr.info.render,visG=id=>vis.get(id),adim=(dt)=>{for(const g of[hero,...vis.values()])pose(g,0,dt,3.4)};export const objG=o=>objs.get(o.id);
export function rebuild(){for(const [,g] of objs)scene.remove(g);objs.clear();Gm.S.objs.forEach(o=>sync(o))}

// ---- parçacık
const parts=[];const pg=new T.IcosahedronGeometry(.13,0);
export function puff(x,z,c='#ffffff',n=9,y=.6){for(let i=0;i<n;i++){const m=new T.Mesh(pg,new T.MeshBasicMaterial({color:c,transparent:true}));const a=Math.random()*6.28,s=1+Math.random()*2;m.position.set(x,y,z);m.v=V(Math.cos(a)*s,2+Math.random()*2.5,Math.sin(a)*s);m.life=.7;m.renderOrder=110;scene.add(m);parts.push(m)}}
Gm.on('got',(id,n,o)=>{const [x,z]=Gm.center(o);puff(x,z,'#ffe27a',5)});
let smokeT=0;

export function setTheme(k){th=THEMES[k]||THEMES.e;const t=th.t;if(ground.material.map)ground.material.map.dispose();ground.material.map=groundTex();ground.material.needsUpdate=true;scene.background.set(PUS);arka.material.color.copy(scene.background);sea.material.uniforms.derin.value.set(k=='c'?'#2b7f8c':'#1487c9');sea.material.uniforms.sig.value.set(k=='c'?'#6fc4ba':'#4fd3dc');hemi.groundColor.set(t.gr);buildFixed();buildTrees();rebuild()}
export function init(cv){rr=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});rr.setPixelRatio(Math.min(devicePixelRatio||1,2));rr.toneMapping=T.NeutralToneMapping;rr.toneMappingExposure=1.06;rr.shadowMap.enabled=true;rr.shadowMap.type=T.PCFShadowMap;rr.shadowMap.autoUpdate=false;
 scene=new T.Scene();scene.background=new T.Color('#eaeccb');cam=new T.PerspectiveCamera(28,1,8,700);hemi=new T.HemisphereLight('#e6f1ff','#b9c98a',2.0);scene.add(hemi);sun=new T.DirectionalLight('#ffe3b0',2.75);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.05;sun.shadow.bias=-.0006;sun.shadow.radius=5;sun.shadow.intensity=.74;scene.add(sun,sun.target);
 ground=new T.Mesh(new T.PlaneGeometry(100,100),zeminMat());ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 sea=new T.Mesh(new T.PlaneGeometry(900,300),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{zam,derin:{value:new T.Color('#1487c9')},sig:{value:new T.Color('#4fd3dc')},pus:{value:new T.Color(PUS)}},vertexShader:'varying vec2 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:`varying vec2 p;uniform float zam;uniform vec3 derin,sig,pus;
float ag(vec2 q,float t){float s=0.;vec2 i=q;for(int n=1;n<5;n++){float k=t*(1.-3./float(n+3));i=q+vec2(cos(k-i.x)+sin(k+i.y),sin(k-i.y)+cos(k+i.x));s+=1./length(vec2(q.x/(sin(i.x+k)/.012),q.y/(cos(i.y+k)/.012)));}s/=4.;return pow(abs(1.17-pow(s,1.4)),8.);}
void main(){float k=12.25+sin(p.x*.5)*.5+sin(p.x*1.3)*.2,g=sin(zam*.8+p.x*.12)*.32,d=p.y-k-g;float a=smoothstep(-.03,.08,d);vec3 c=mix(sig,derin,smoothstep(.2,8.,p.y-k));c=mix(c,derin*.72,smoothstep(8.,30.,p.y-k));
vec2 q=mod(p*vec2(.9,1.25),6.2831853)-vec2(250.);float w=ag(q,zam*.55+23.);c+=vec3(.75,.95,1.)*min(w,1.)*.26*(1.-.45*smoothstep(4.,24.,p.y-k));
float dl=sin(p.x*1.9+sin(p.y*2.)*1.3+zam*.6)*.10;float f=1.-smoothstep(.0,.26+dl,d);float d2=p.y-k-1.05-sin(zam*.8+p.x*.12-1.1)*.28;f=max(f,(1.-smoothstep(.0,.10,abs(d2+dl*1.4)))*.75*step(.15,sin(p.x*2.3+zam*.3)+.8));float d3=p.y-k-2.3-sin(zam*.7+p.x*.2)*.3;f=max(f,(1.-smoothstep(0.,.07,abs(d3+dl)))*.4*step(.45,sin(p.x*1.7-zam*.25)+.5));
c=mix(c,vec3(1.),f*.95);float islak=(1.-smoothstep(0.,.55,-d))*(1.-a);gl_FragColor=vec4(mix(vec3(.55,.42,.22),c,a),max(a*mix(.80,.97,smoothstep(.0,3.,d)),islak*.32));float u=smoothstep(43.,50.,abs(p.x));gl_FragColor=mix(gl_FragColor,vec4(mix(pus,gl_FragColor.rgb,smoothstep(12.,30.,d)),1.),u*step(-1.,d));
#include <colorspace_fragment>
}`}));sea.rotation.x=-Math.PI/2;sea.position.set(0,.035,160.4);scene.add(sea);
 arka=new T.Mesh(new T.PlaneGeometry(900,600),new T.MeshBasicMaterial({toneMapped:false}));arka.rotation.x=-Math.PI/2;arka.position.set(0,-.06,-289);scene.add(arka);drawFog();fog=new T.Mesh(new T.PlaneGeometry(110,110),pusMat(fogT));fog.rotation.x=-Math.PI/2;fog.renderOrder=99;scene.add(fog);
 buildClouds();trees=genTrees();Gm.setTrees(trees);Gm.fitTrees();for(const z of ZONES)if(z.id!='base'&&Gm.S.zones.includes(z.id))Gm.hazine(z);setTheme(Gm.S.theme);setHero();
 {X.setQ(X.MD);goose=new T.Mesh(geo('kaz',()=>X.kaz()),vm);goose.castShadow=true;goose.scale.setScalar(.35);{const [a,b]=Gm.center(Gm.sabit('paytak'));goose.position.set(a-.6,0,b+1.9);goose.t=[a-.6,b+1.9]}goose.userData.f='kaz';goose.w=3;goose.walk=[];{const [a,b]=bosYer(goose.position.x,goose.position.z);goose.position.set(a,0,b)}scene.add(goose)}
 {const [x,z]=bosYer(hero.position.x,hero.position.z);hero.position.set(x,0,z)}Gm.S.vis.forEach(v=>addVis(v,1));Gm.S.kutu.forEach(k=>addKutu(k));resize();addEventListener('resize',resize);input(cv)}
function resize(){W=innerWidth;H=innerHeight;rr.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();view.td=Math.min(view.td,maxD())}

// ---- kamera ve dokunma
const ray=new T.Raycaster(),pl=new T.Plane(V(0,1,0),0),v2=new T.Vector2(),tmp=V();
export function toGround(x,y){v2.set(x/W*2-1,1-y/H*2);ray.setFromCamera(v2,cam);const p=ray.ray.intersectPlane(pl,tmp);return p?[p.x,p.z]:[0,0]}
export function toScreen(x,y,z){tmp.set(x,y,z).project(cam);return[(tmp.x+1)/2*W,(1-tmp.y)/2*H,tmp.z<1]}
export function focus(x,z,d,up=0){{const u=(up||0)*(d||view.td)*.075;view.tx=x+Math.sin(view.ta)*u;view.tz=z+Math.cos(view.ta)*u}if(d)view.td=d;clampV();view.go=1}
export const maxD=()=>{let a=-22,b=22;for(const z of ZONES)if(z.id!='base'&&Gm.S.zones.includes(z.id)){a=Math.min(a,z.x-z.r*1.1);b=Math.max(b,z.x+z.r*1.1)}const o=W/H,t=Math.min(190,180/o);return Math.max(t,Math.min(360,(b-a+3)/(.498*o)))};export const ortaX=()=>{let a=-22,b=22;for(const z of ZONES)if(z.id!='base'&&Gm.S.zones.includes(z.id)){a=Math.min(a,z.x-z.r*1.1);b=Math.max(b,z.x+z.r*1.1)}return(a+b)/2};const clampV=()=>{view.td=Math.max(40,Math.min(maxD(),view.td));const ex=Math.max(Math.abs(ortaX()),49-view.td*.249*W/H),e0=view.td*.35,e1=view.td*.29;const sp=Math.min(1,Math.abs(Math.sin(view.ta/2))*1.6),kr=(a,b)=>a+(b-a)*sp,uz=Math.max(0,1-view.td/190),ox=ortaX(),x0=kr(-ex,Math.min(-6,ox-46*uz)),x1=kr(ex,Math.max(6,ox+46*uz)),tek=e0+e1>96,m0=1-Math.min(13,Math.max(0,view.td-168)*.16);view.tx=Math.max(x0,Math.min(x1,view.tx));view.tz=Math.max(kr(tek?m0:-49+e0,-8-38*uz),Math.min(kr(tek?m0:49-e1,-4+24*uz),view.tz))};export const zoom=()=>{{const yakin=view.td>105;view.td=yakin?80:maxD();if(!yakin)view.tx=ortaX();}clampV();view.go=1};
function setCam(){cam.position.set(view.x+Math.sin(view.a)*Math.cos(EL)*view.d,Math.sin(EL)*view.d,view.z+Math.cos(view.a)*Math.cos(EL)*view.d);cam.lookAt(view.x,0,view.z);cam.updateMatrixWorld()}
function pick(x,y){v2.set(x/W*2-1,1-y/H*2);ray.setFromCamera(v2,cam);let best=null,d=1e9;const t=(o,u)=>{const h=ray.intersectObject(o,true);for(const q of h)if(q.distance<d){d=q.distance;best={...u,ins:q.instanceId}}};
 for(const [,g] of vis)t(g,{v:g.userData.v});for(const [id,g] of kutu)t(g,{kutu:id});t(hero,{f:'hero'});if(kisi)t(kisi,{f:'komsu'});t(goose,{f:'kaz'});for(const m of fixed)if(m.userData.f&&(m.userData.f!='tezgah'||m.visible))t(m,{f:m.userData.f,y:m.userData.y});for(const [,g] of objs)t(g,{o:g.userData.o});for(const m of treeI){const h=ray.intersectObject(m,false);if(h.length&&h[0].distance<d){d=h[0].distance;best={tree:m.ix[h[0].instanceId]}}}
 const [gx,gz]=toGround(x,y);if(!best||best.tree!=null||best.f=='hero'||best.f=='kaz'){const o=objAt(gx,gz);if(o)best={o}}return{...best,x:gx,z:gz}}
export const objAt=(x,z,m=0)=>Gm.S.objs.find(o=>{const f=Gm.footprint(o.t,o.x,o.z);return x>f.x0-m&&x<f.x1+m&&z>f.z0-m&&z<f.z1+m});
export let place=null;let followP=()=>{};
let held1=0;const hold=g=>{place.ox=g[0]-place.x*1.2;place.oz=g[1]-place.z*1.2;place.drag=1};let grabIn;
// dükkândan sürüklenen binayı parmağa bağlar
export const carry=(id,x,y)=>grabIn(id,x,y);
const bul=k=>{if(!k.o&&!k.y)k.y=['ev','depo','pano','tezgah','paytak','komsu'].find(q=>{const o=Gm.sabit(q),f=Gm.footprint(o.t,o.x,o.z);return k.x>f.x0-.2&&k.x<f.x1+.2&&k.z>f.z0-.3&&k.z<f.z1+.3});if(k.f=='pano'&&k.y!='pano')k.y=k.y||null;return k};
function input(cv){let tutulan=null,boyaSon=null,boyaN=0;const boya=g=>{const [a,b]=boyaSon,d=Math.hypot(g[0]-a,g[1]-b),n=Math.max(1,Math.ceil(d/.4));if(!boyaN++)Gm.emit('boya');for(let i=1;i<=n;i++)Gm.emit('boyandi',yolIsle(mod,a+(g[0]-a)*i/n,b+(g[1]-b)*i/n));boyaSon=g};const P=new Map();grabIn=(id,x,y)=>{try{cv.setPointerCapture(id)}catch{}P.clear();P.set(id,[x,y]);moved=1;mode='place';const b=B[place.t],g=toGround(x,y-50);place.drag=1;place.auto=1;place.ox=b.w*.6;place.oz=b.h*.6;place.fy=50;movePlace(Math.round((g[0]-place.ox)/1.2),Math.round((g[1]-place.oz)/1.2),1)};let moved=0,sx,sy,grab,pd,lp,mode;
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);Gm.emit('touch');view.go=0;view.vx=view.vz=0;if(P.size==1){moved=0;sx=e.clientX;sy=e.clientY;grab=toGround(sx,sy);mode='pan';
   tutulan=null;if(place){mode='place';hold(grab)}else if(mod=='yol'||mod=='sil'){mode='boya';boyaSon=grab;boyaN=0}else if(mod=='tasi'){const k=bul(pick(sx,sy));tutulan=k.o||(k.y?Gm.sabit(k.y):null)}
   else{clearTimeout(lp);lp=setTimeout(()=>{if(moved||P.size!=1)return;const k=pick(sx,sy);if(!k.o&&!k.y){k.y=['ev','depo','pano','tezgah','paytak','komsu'].find(q=>{const o=Gm.sabit(q),f=Gm.footprint(o.t,o.x,o.z);return k.x>f.x0-.2&&k.x<f.x1+.2&&k.z>f.z0-.3&&k.z<f.z1+.3})}if(k.y&&!Gm.tut())k.o=Gm.sabit(k.y);if(k.o){mode='place';Gm.emit('lift',k.o);if(place){hold(grab);place.auto=1;held1=1}}},420)}}
  else if(P.size==2){clearTimeout(lp);tutulan=null;if(mode=='boya'&&boyaN){yolYenile();Gm.emit('boyabitti')}edge=null;if(place)place.drag=0;const [a,b]=[...P.values()];pd=[Math.hypot(a[0]-b[0],a[1]-b[1]),view.d,Math.atan2(b[1]-a[1],b[0]-a[0]),0,0];moved=1;mode='pinch';grab=toGround((a[0]+b[0])/2,(a[1]+b[1])/2)}});
 cv.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;P.set(e.pointerId,[e.clientX,e.clientY]);
  if(mode=='pinch'&&P.size==2){const [a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);view.td=view.d=Math.max(40,Math.min(maxD(),pd[1]*pd[0]/Math.max(20,d)));{const q=Math.atan2(b[1]-a[1],b[0]-a[0]);let f=q-pd[2];f=Math.atan2(Math.sin(f),Math.cos(f));pd[2]=q;pd[3]+=f;if(!pd[4]&&Math.abs(pd[3])>.16)pd[4]=1;if(pd[4]){view.ta=view.a=view.a+f;Gm.emit('dondu')}}setCam();const g=toGround((a[0]+b[0])/2,(a[1]+b[1])/2);view.tx=view.x+=grab[0]-g[0];view.tz=view.z+=grab[1]-g[1];clampV();view.x=view.tx;view.z=view.tz;setCam();return}
  if(P.size!=1)return;if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)>9){moved=1;clearTimeout(lp)}if(!moved)return;const g=toGround(e.clientX,e.clientY);if(mode=='boya')return boya(g);if(tutulan&&!place&&mode=='pan'){const o=tutulan;tutulan=null;Gm.emit('lift',o);if(place){mode='place';hold(grab);place.auto=1}}
  if(mode=='place'&&place){place.last=[e.clientX,e.clientY];edge=place.last;return follow()}
  if(mode=='pan'){const dx=grab[0]-g[0],dz=grab[1]-g[1];view.vx=dx*30;view.vz=dz*30;view.tx+=dx;view.tz+=dz;clampV();view.x=view.tx;view.z=view.tz;setCam()}});
 const follow=()=>{const g=toGround(place.last[0],place.last[1]-(place.fy||0));movePlace(Math.round((g[0]-place.ox)/1.2),Math.round((g[1]-place.oz)/1.2))};followP=()=>{if(place?.drag&&place.last&&mode=='place')follow()};
 const up=e=>{clearTimeout(lp);if(!P.has(e.pointerId))return;P.delete(e.pointerId);tutulan=null;if(mode=='boya'){if(P.size==0){if(!moved&&e.type=='pointerup')boya(boyaSon);mode='pan';if(boyaN){yolYenile();Gm.emit('boyabitti')}}return}if(mode=='place'&&place&&P.size==0){const c=place,mv=moved;edge=null;c.drag=0;c.last=null;c.fy=0;if(!mv&&!held1&&e.type=='pointerup'){const b=B[c.t],g=toGround(e.clientX,e.clientY);{const q=b.k=='sabit'?Gm.center({t:c.t,x:0,z:0}):[b.w*.6,b.h*.6];movePlace(Math.round((g[0]-q[0])/1.2),Math.round((g[1]-q[1])/1.2))}}held1=0;if(mv&&c.auto){c.auto=0;if(c.ok&&e.type=='pointerup')Gm.emit('birak',c);else if(mod)Gm.emit('sigmadi',c)}return}if(P.size==0&&!moved&&e.type=='pointerup'&&!place){const k=pick(sx,sy);if(!k.o&&!k.y&&!k.v&&!k.kutu&&k.f!='hero'){const y=['ev','depo','pano','tezgah','paytak','komsu'].find(q=>{const o=Gm.sabit(q),f=Gm.footprint(o.t,o.x,o.z);return k.x>f.x0-.2&&k.x<f.x1+.2&&k.z>f.z0-.3&&k.z<f.z1+.3});if(y)k.f=k.y=y}Gm.emit('tap',k)};if(P.size==1){const a=[...P.values()][0];grab=toGround(...a);mode=place?'':mod=='yol'||mod=='sil'?'bos':'pan'}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('wheel',e=>{e.preventDefault();view.td*=1+Math.sign(e.deltaY)*.08;clampV()},{passive:false})}
const gm=new T.MeshBasicMaterial({color:'#5cc41f',transparent:true,opacity:.55,depthTest:false});
function ferah(b,t,i,j){if(b.k=='deco')return 0;const f=Gm.footprint(t,i,j);let c=0;for(let u=0;u<=2;u++)for(let v=0;v<=2;v++)if(tasD(f.x0+(f.x1-f.x0)*u/2,f.z0+(f.z1-f.z0)*v/2)<0){c=160;break}if(b.k=='plot')return c;for(const q of Gm.FIX)if(q.z1-q.z0>4&&f.x0<q.x1+.3&&f.x1>q.x0-.3&&f.z1<=q.z0+.5&&q.z0-f.z1<4.5)c+=90;const yk=[...Gm.FIX,...Gm.S.objs.map(o=>Gm.footprint(o.t,o.x,o.z))];for(const q of yk)if(f.x0<q.x1+.9&&f.x1>q.x0-.9&&f.z0<q.z1+1.3&&f.z1>q.z0-1.3)c+=9;return c}
export function startPlace(t,o){endPlace();const b=B[t];let x,z;if(o){x=o.x;z=o.z;const g=objs.get(o.id)||fixed.find(q=>q.userData.y==o.id);if(g)g.visible=false}else{const pref=null,cx=Math.round(view.x/1.2-b.w/2),cz=Math.round(view.z/1.2-b.h/2);let bd=1e9;if(pref&&Gm.fits(t,...pref))[x,z]=pref;else for(let i=-34;i<34;i++)for(let j=-34;j<9;j++){let d=(i-cx)**2+(j-cz)**2;if(d<bd&&Gm.fits(t,i,j)){d+=ferah(b,t,i,j);if(d<bd){bd=d;x=i;z=j}}}if(x==null){x=cx;z=cz}}
 const g=new T.Group(),m=objMesh(t);if(b.k=='tree')m.add(b.inf?mesh(t,ICN[t]):mesh('fidan',X.fidan));if(ETKI[t]&&AYAR.etki.acik){const e=AYAR.etki.menzil*2,r=new T.Mesh(new T.PlaneGeometry(b.w*1.2+e,b.h*1.2+e),new T.MeshBasicMaterial({color:'#ffe27a',transparent:true,opacity:.34,depthTest:false}));r.rotation.x=-Math.PI/2;r.position.y=.04;r.renderOrder=97;g.add(r)}const q=new T.Mesh(new T.PlaneGeometry(b.w*1.2,b.h*1.2),gm);q.rotation.x=-Math.PI/2;q.position.y=.05;q.renderOrder=98;g.add(q,m);m.position.y=.35;g.m=m;scene.add(g);place={t,o,g,x,z};movePlace(x,z);{const [a,c]=Gm.center({t,x,z});g.position.set(a,0,c)}return place}
function movePlace(x,z){if(place.f&&(place.x!=x||place.z!=z))Gm.emit('kay');place.x=x;place.z=z;place.f=Gm.footprint(place.t,x,z);const [a,b]=Gm.center({t:place.t,x,z});place.g.tx=a;place.g.tz=b;place.ok=Gm.fits(place.t,x,z,place.o?.id);gm.color.set(place.ok?'#5cc41f':'#ee3b3b');Gm.emit('place',place)}
export function endPlace(){if(!place)return;scene.remove(place.g);if(place.o){const g=objs.get(place.o.id)||fixed.find(q=>q.userData.y==place.o.id);if(g)g.visible=true}place=null}
let ptr;export function pointAt(o){if(!ptr){ptr=mesh('ok',()=>X.arrow());ptr.rotation.x=-.5;ptr.scale.setScalar(1.15);ptr.castShadow=false;scene.add(ptr)}ptr.o=o;ptr.visible=!!o}

let takip=null;export const izliyor=()=>!!takip;Gm.on('touch',()=>takip=null);Gm.on('truck',()=>{truck.go=0;truck.h=Gm.tut()?15:9;if((Gm.S.kam||0)<4&&!place){Gm.S.kam=(Gm.S.kam||0)+1;truck.h=Gm.tut()?15:7;truck.go=-.8;takip={x:view.tx,z:view.tz,d:view.td,t:0}}});
let last=0,fr=0,ort=.016,kal=0;export let edge=null;export const tasi1=(x,z)=>movePlace(x,z);export const setEdge=e=>edge=e;
export function frame(ms){const T0=ms/1000,dt=Math.min(.05,T0-last||.016);{const h=T0-last;last=T0;fr++;if(h<.25&&!document.hidden){ort+=(h-ort)*.02;if(fr>150&&ort>.030&&kal<3){kal++;fr=1;ort=.02;rr.setPixelRatio(Math.min(devicePixelRatio||1,[2,1.6,1.3,1][kal]));resize()}}}const S=Gm.S;
 if(place){const g=place.g,k=1-Math.exp(-dt*22);g.position.x+=(g.tx-g.position.x)*k;g.position.z+=(g.tz-g.position.z)*k;g.m.position.y=(place.drag?.9:.45)+Math.sin(T0*4)*.12}
 if(edge&&!place){const [x,y]=edge,m=18;if(x<m)ekranla(-dt*5,0);if(x>W-m)ekranla(dt*5,0);if(y<m+60)ekranla(0,-dt*5);clampV()}else if(edge){const [x,y]=edge,m=46;if(place&&y>H-150)ekranla(0,dt*13);if(x<m)ekranla(-dt*13,0);if(x>W-m)ekranla(dt*13,0);if(y<m+60)ekranla(0,-dt*13);clampV();followP()}
 if(!view.go&&(Math.abs(view.vx)>.05||Math.abs(view.vz)>.05)){view.tx+=view.vx*dt*.35;view.tz+=view.vz*dt*.35;view.vx*=.9;view.vz*=.9;clampV()}
 const k=1-Math.exp(-dt*7);view.x+=(view.tx-view.x)*k;view.z+=(view.tz-view.z)*k;view.d+=(view.td-view.d)*k;view.a+=(view.ta-view.a)*k;setCam();
 const sz=Math.min(58,view.d*.36);sun.position.set(view.x-13,30,view.z+12);sun.target.position.set(view.x,0,view.z-2);const c=sun.shadow.camera;if(c.right!=sz){c.left=c.bottom=-sz;c.right=c.top=sz;c.near=1;c.far=95;c.updateProjectionMatrix()}
 for(const f of anim)f(T0);zam.value=T0%3600;
 if(fr%2)moveClouds(T0);
 if(grow){grow.k=Math.min(1,grow.k+dt*.75);drawFog();if(grow.k>=1)grow=null}
 pose(hero,T0,dt,4.6);if(kisi){pose(kisi,T0,dt,3);if(fr%40==0){const q=Gm.komsuBekler();setBub(kEv,q?q.i:'','',5.6,'İstiyor')}}for(const [,g] of vis){pose(g,T0,dt,3.4);if(g.bub)g.bub.position.y=2.9+Math.sin(T0*3)*.1}
 for(const [,g] of kutu){if(g.y0>0){g.y0-=dt*14;if(g.y0<=0){g.y0=0;puff(g.k.x,g.k.z,'#ffe27a',10,.3)}}g.position.y=Math.max(0,g.y0);g.rotation.z=g.y0?0:Math.max(0,Math.sin(T0*2.2)-.8)*Math.sin(T0*40)*.4;if(g.bub)g.bub.position.y=1.9+Math.sin(T0*3)*.12}
 // kaz
 kazYuru(dt,T0);
 // kamyon
 if(truck.go!=null){truck.go+=dt;const v=truck.h,F=q=>v*(q-(1-Math.exp(-1.2*q))/1.2),son=RL/v+.84,t=Math.max(0,truck.go),wait=(S.truck-Gm.now())/1000;let u=t<son?F(t):RL,bk=0;if(wait<son&&t>son){u=F(Math.max(0,wait));bk=1}u=Math.min(RL,u);
  const [x,z]=rota(u),yo=yonu(u)+(bk?Math.PI:0);truck.position.set(x,u>.05&&u<RL?Math.abs(Math.sin(T0*18))*.05:0,z);truck.rotation.y=yo;if(u>.3&&u<RL&&fr%6==0)puff(x-Math.cos(yo)*2.6,z+Math.sin(yo)*2.6,'#d9d5cc',1,.2);
  if(takip){if(bk){const q=takip;takip=null;focus(q.x,q.z,q.d)}else{view.tx=x;view.tz=z+2;view.td=Math.min(takip.d,78);clampV();if(u>=RL-1.5&&(takip.t+=dt)>1.1){const q=takip;takip=null;focus(q.x,q.z,q.d)}}}
  if(bk&&wait<=0){truck.go=null;truck.position.y=0;Gm.emit('truckback')}}
 else{let a=yonu(0)-truck.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)>.01)truck.rotation.y+=Math.sign(a)*Math.min(Math.abs(a),dt*2.6)}
 stand.visible=!(place?.o?.id=='tezgah');
 for(const [,g] of objs){const o=g.userData.o,b=B[o.t];if(g.pop>0){g.pop-=dt*2.2;const s=1+Math.sin(g.pop*9)*.18*g.pop;{const e=B[o.t].k=='plot'?TAR:1;g.children[0]&&g.children[0].scale.set(s*e,(2-s)*e,s*e)}}if(g.bub)g.bub.position.y=g.bub.by+Math.sin(T0*3+o.id)*.12;
  if(g.crop){g.crop.rotation.z=Math.sin(T0*1.7+g.position.x*.6+g.position.z*.4)*.035;if(g.crop.gr<1){g.crop.gr=Math.min(1,g.crop.gr+dt*3.5);g.crop.scale.setScalar((.6+.4*g.crop.gr)*TAR)}}
  if(g.blades)g.blades.rotation.z=-T0*(o.q.length?1.8:.35);
  if(b.k=='mach'&&g.children[0]){const s=o.q.length?1+Math.sin(T0*7)*.018:1;if(!(g.pop>0))g.children[0].scale.set(2-s,s,2-s)}
  if(g.an)g.an.forEach((m,i)=>{const a=o.a[i];if(!a)return;m.w-=dt;const dx=m.tx-m.position.x,dz=m.tz-m.position.z,d=Math.hypot(dx,dz);if(d>.08){m.position.x+=dx/d*dt*.7;m.position.z+=dz/d*dt*.7;const q=Math.atan2(-dz,dx)-m.rotation.y;m.rotation.y+=Math.atan2(Math.sin(q),Math.cos(q))*dt*6;m.position.y=Math.abs(Math.sin(T0*9+i))*.07}else{m.position.y=0;m.rotation.z=a.e>Gm.now()?Math.min(0,Math.sin(T0*2+i*2))*.25:0;if(m.w<0){m.w=2+Math.random()*5;m.tx=-1.7+Math.random()*3.5;m.tz=.2+Math.random()*1.6}}});
  if(fr%30==o.id%30)sync(o)}
 smokeT-=dt;if(smokeT<0){smokeT=.55;for(const [,g] of objs)if(g.userData.o.t=='firin'&&g.userData.o.q.length){const m=new T.Mesh(pg,new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.7}));m.position.set(g.position.x+.53,3,g.position.z-.4);m.v=V(.15,1,-.1);m.sm=1;m.life=1.8;scene.add(m);parts.push(m)}}
 for(let i=parts.length;i--;){const p=parts[i];p.life-=dt;if(!p.sm)p.v.y-=dt*8;else p.scale.multiplyScalar(1+dt);p.position.addScaledVector(p.v,dt);p.material.opacity=Math.max(0,Math.min(.9,p.life*1.4));if(p.life<=0){scene.remove(p);p.material.dispose();parts.splice(i,1)}}
 if(ptr?.visible&&ptr.o){const g=objs.get(ptr.o.id);if(g)ptr.position.set(g.position.x,(B[ptr.o.t].k=='plot'?1.6:3.6)+Math.abs(Math.sin(T0*4))*.6,g.position.z);else ptr.visible=false}
 for(const q of bubs)if(!q.parent?.parent)bubs.delete(q);else bubBoy(q);setBub(stand,S.shop.some(s=>Gm.sold(s))?'altin':'','#fff27a',2.3,'Satıldı');if(stand.bub)stand.bub.position.y=2.3+Math.sin(T0*3)*.1;
 if(fr%(kal?4:2)==0)rr.shadowMap.needsUpdate=true;rr.render(scene,cam)}
// ---- karakter önizleme
let pv;export function preview(cv,look){if(!cv){if(pv){cancelAnimationFrame(pv.id);pv.r.dispose();pv.r.forceContextLoss();pv=null}return}
 if(!pv){const r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.setSize(cv.clientWidth,cv.clientHeight,false);const s=new T.Scene();s.add(new T.HemisphereLight('#fff','#d8c3a4',2.5));const l=new T.DirectionalLight('#fff4dc',2.6);l.position.set(-3,6,5);s.add(l);const c=new T.PerspectiveCamera(26,cv.clientWidth/cv.clientHeight,.1,50);c.position.set(0,1.75,6.4);c.lookAt(0,1.22,0);pv={r,s,c};const f=t=>{if(!pv)return;pv.id=requestAnimationFrame(f);t/=1000;const g=pv.g;g.rotation.y=Math.sin(t*.7)*.45;g.p.a2.rotation.z=2.5+Math.sin(t*7)*.25*(Math.sin(t*.9)>0?1:.1);g.p.a1.rotation.z=-.42;g.p.b.position.y=Math.sin(t*2.4)*.015;r.render(s,c)};pv.f=f}
 if(pv.g){pv.s.remove(pv.g);freeP(pv.g)}pv.g=person(look);pv.s.add(pv.g);if(!pv.id)pv.f(0)}
