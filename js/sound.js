// Sesler assets/sesler.json içinde (hepsi CC0). Aynı ses art arda çalmaz, tonu her seferinde az değişir.
import * as Gm from './game.js';
const N={"tavuk":4,"inek":1,"koyun":3,"kaz":3,"kus":5,"marti":3,"dalga":3,"horoz":1,"tap":4,"cut":5,"plant":5,"pop":4,"coin":3,"build":4,"truck":1,"quest":2,"level":1,"no":1};
let A,out,amb,buf={},last={},when={};
let J;const get=f=>buf[f]??=(J??=fetch('assets/sesler.json').then(r=>r.json())).then(j=>new Promise((y,n)=>A.decodeAudioData(Uint8Array.from(atob(j[f]),c=>c.charCodeAt(0)).buffer,y,n))).catch(()=>null);
export function unlock(){if(!A){try{A=new(window.AudioContext||window.webkitAudioContext)()}catch{return}out=A.createGain();out.connect(A.destination);amb=A.createGain();amb.connect(A.destination);load();nature()}if(A.state!='running')A.resume();upd()}
const load=()=>{for(const k in N)for(let i=1;i<=N[k];i++)get(`${k}-${i}`)};
export const upd=()=>{if(A){out.gain.setTargetAtTime(Gm.S.snd?.9:0,A.currentTime,.05);amb.gain.setTargetAtTime(Gm.S.mus?.7:0,A.currentTime,.4)}};
async function play(k,to,gap=45,hz=1){if(!A||A.state!='running')return;const t=performance.now();if(t-(when[k]||0)<gap)return;when[k]=t;const n=N[k];if(!n)return;let i=1+(Math.random()*n|0);if(n>1&&i==last[k])i=i%n+1;last[k]=i;const b=await get(`${k}-${i}`);if(!b)return;const s=A.createBufferSource();s.buffer=b;s.playbackRate.value=k=='level'||k=='quest'?1:hz*(.95+Math.random()*.1);s.connect(to||out);s.start()}
export const sfx={};for(const k of['tap','no','cut','plant','pop','coin','build','level','quest','truck','kaz','tavuk','inek','koyun'])sfx[k]=(hz=1)=>{if(Gm.S.snd)play(k,out,{tap:70,cut:80,plant:80,tavuk:900,inek:2500,koyun:1800,kaz:900}[k],hz>.4&&hz<3?hz:1)};
// doğa sesi: seyrek kuş, martı ve dalga. Müzik yok.
function nature(){const go=()=>{setTimeout(go,5000+Math.random()*9000);if(Gm.S.mus&&!document.hidden){const r=Math.random();play(r<.55?'kus':r<.85?'dalga':'marti',amb,3000)}};setTimeout(go,2500);if(Gm.S.mus)setTimeout(()=>play('horoz',amb),900)}
