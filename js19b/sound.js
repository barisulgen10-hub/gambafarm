// Sesler assets/sesler-19b.json içinde. Hayvan ve doğa kayıtları CC0; dokunma, taşıma, para ve kutlama sesleri bu oyun için üretildi. Aynı ses art arda çalmaz, tonu her seferinde az değişir.
import * as Gm from './game.js';
const N={"tavuk":4,"inek":1,"koyun":3,"kaz":3,"kus":5,"marti":3,"dalga":3,"horoz":1,"tap":4,"cut":5,"plant":5,"pop":4,"kay":5,"coin":3,"build":4,"truck":1,"quest":2,"level":1,"no":1,"nota":1,"plop":4,"cin":3,"hazir":1,"ac":2,"firin":1,"degirmen":1,"mandira":1,"mutfak":1,"tatlici":1,"dokuma":1,"kovan":1,"su":1,"yaprak":1};
const G={tavuk:.6,inek:.6,koyun:.6,kaz:.55,horoz:.45};// kayıtların ses düzeyi
let muz,A,out,amb,buf={},last={},when={};
let J;const get=f=>buf[f]??=(J??=fetch('assets/sesler-19b.json').then(r=>r.json())).then(j=>new Promise((y,n)=>A.decodeAudioData(Uint8Array.from(atob(j[f]),c=>c.charCodeAt(0)).buffer,y,n))).catch(()=>null);
export function unlock(){if(!A){try{A=new(window.AudioContext||window.webkitAudioContext)()}catch{return}out=A.createGain();{const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=7000;f.Q.value=.4;const c=A.createDynamicsCompressor();c.threshold.value=-12;c.ratio.value=3;c.attack.value=.004;c.release.value=.18;out.connect(f);f.connect(c);c.connect(A.destination)}amb=A.createGain();amb.connect(A.destination);muz=A.createGain();muz.gain.value=0;muz.connect(A.destination);load();nature();setTimeout(calMuzik,3500)}if(A.state!='running')A.resume();upd()}
const load=()=>{for(const k in N)for(let i=1;i<=N[k];i++)get(`${k}-${i}`)};
// ayarlardaki seviye: 70 normal, 100 biraz daha gür
const sv=k=>(Gm.S[k]??70)/70;
export const upd=()=>{if(A){out.gain.setTargetAtTime(Gm.S.snd?.55*sv('vs'):0,A.currentTime,.05);amb.gain.setTargetAtTime(Gm.S.mus?.55*sv('vd'):0,A.currentTime,.4);muz.gain.setTargetAtTime(Gm.S.muz?.34*sv('vm'):0,A.currentTime,.6)}};
async function play(k,to,gap=45,hz=1){if(!A||A.state!='running')return;const t=performance.now();if(t-(when[k]||0)<gap)return;when[k]=t;const n=N[k];if(!n)return;let i=1+(Math.random()*n|0);if(n>1&&i==last[k])i=i%n+1;last[k]=i;const b=await get(`${k}-${i}`);if(!b)return;const s=A.createBufferSource();s.buffer=b;s.playbackRate.value=k=='nota'?hz:k=='level'||k=='quest'||k=='hazir'?1:hz*(.95+Math.random()*.1);const g=A.createGain();g.gain.value=G[k]??1;s.connect(g);g.connect(to||out);s.start()}
export const sfx={};for(const k of['tap','no','cut','plant','pop','kay','coin','build','level','quest','truck','kaz','tavuk','inek','koyun','plop','cin','hazir','ac','firin','degirmen','mandira','mutfak','tatlici','dokuma','kovan','su','yaprak'])sfx[k]=(hz=1)=>{if(Gm.S.snd)play(k,out,{tap:70,kay:85,plop:70,cin:80,hazir:4000,ac:250,firin:1200,degirmen:1200,mandira:1200,mutfak:1200,tatlici:1200,dokuma:1200,kovan:1200,su:900,yaprak:500,build:140,coin:120,pop:90,cut:80,plant:80,tavuk:900,inek:2500,koyun:1800,kaz:900}[k],hz>.4&&hz<3?hz:1)};
// doğa sesi: seyrek kuş, martı ve dalga. Müzik yok.
function nature(){const go=()=>{setTimeout(go,5000+Math.random()*9000);if(Gm.S.mus&&!document.hidden){const r=Math.random();play(r<.55?'kus':r<.85?'dalga':'marti',amb,3000)}};setTimeout(go,2500);if(Gm.S.mus)setTimeout(()=>play('horoz',amb),900)}
// hasat ezgisi: orak gezdikçe nota yükselir, ara verince baştan başlar
const EZGI=[-5,0,2,4,7,4,7,9,12,9,12,14,16,14,16,19];let es=0,et=0;
export const nota=()=>{if(!Gm.S.snd)return;const t=performance.now();if(t-et<55)return;es=t-et>1900?0:es+1;et=t;const n=EZGI.length,i=es<n?es:n-4+(es-n)%4;play('nota',out,55,2**(EZGI[i]/12))};
// fon müziği: iki özgün parça, aralarında sessizlik. Sayfa gizlenince her şey susar.
let sira=0,calan=null;const MUZ=['assets/ses/muzik-1.mp3','assets/ses/muzik-2.mp3'];
async function calMuzik(){if(calan)return;if(!Gm.S.muz||A.state!='running')return setTimeout(calMuzik,2500);calan=1;try{const b=await fetch(MUZ[sira++%MUZ.length]).then(q=>q.arrayBuffer()).then(q=>new Promise((y,n)=>A.decodeAudioData(q,y,n)));const s=A.createBufferSource();s.buffer=b;s.connect(muz);s.onended=()=>{calan=null;setTimeout(calMuzik,9000+Math.random()*14000)};calan=s;s.start()}catch{calan=null;setTimeout(calMuzik,30000)}}
export const muzikVar=()=>!!calan&&calan!==1;
document.addEventListener('visibilitychange',()=>{if(A)document.hidden?A.suspend():A.resume()});
// üretim bitince iki notalık haber
Gm.on('obj',(o,e)=>{if(e=='done')sfx.hazir()});
