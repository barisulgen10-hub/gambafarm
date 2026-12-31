import * as Gm from './game.js';import * as W from './world.js';import * as U from './ui.js';import {unlock,sfx} from './sound.js';import {B,ZONES} from './data.js';
const $=s=>document.querySelector(s);
const geri=await Gm.recover();Gm.load();U.build();
await W.yukle();try{W.init($('#cv'))}catch(e){$('#load').textContent='3D açılamadı. Tarayıcını güncelleyip yeniden dene.';throw e}
const z0=Gm.S.zaman;Gm.tick();U.hud();U.menu();U.initDrag();let playing=0,ls=0;
Gm.on('tap',k=>{if(!playing)return;dokun(k);U.hedefSon()});
function dokun(k){const S=Gm.S;if(U.duzen()){const o=k.o||(k.y?Gm.sabit(k.y):null);if(U.duzen()=='tasi'&&o){sfx.pop();U.startPlace(o.t,o)}return}if(U.busy()){const t=U.trayOpen();U.close();if(!t||!(k.o||k.f||k.v))return}
 U.hedef(Gm.tut()||k.kutu||k.v?null:k.o||(k.y?Gm.sabit(k.y):null));
 if(k.kutu)return U.openBox(k.kutu);if(k.v){sfx.tap();return U.openVis(k.v)}if(k.f=='hero'){sfx.pop();return U.openChar(0)}if(k.f=='kaz'||k.f=='paytak'){sfx.kaz();return U.openPaytak(TIPS)}
 if(k.f=='komsu'){if(Gm.tut())return U.toast('Önce Paytak ile işleri bitir','kazbuyuk');sfx.tap();return U.openKomsu()}if(k.f=='depo'){sfx.tap();return U.openDepot()}if(k.f=='pano'){sfx.tap();return U.openOrders()}if(k.f=='tezgah'){sfx.tap();return U.openStand()}if(k.f=='ev'){sfx.tap();return U.toast(S.farm||'Çiftlik evi','ev')}
 if(k.o){const b=B[k.o.t];return b.k=='plot'?U.openPlot(k.o):b.k=='pen'?U.openPen(k.o):b.k=='mach'?(sfx.tap(),U.openMach(k.o)):b.k=='tree'?U.openTree(k.o):U.tapDeco(k.o)}
 if(k.tree!=null&&!Gm.tut()){const t=Gm.TREES[k.tree];if(Gm.inside(t[0],t[1],-.2)){sfx.tap();return U.openCut(k.tree)}}
 if(!Gm.inside(k.x,k.z,0)){const z=ZONES.find(z=>!S.zones.includes(z.id)&&Math.hypot(z.x-k.x,z.z-k.z)<z.r);if(z&&!Gm.tut()){sfx.tap();U.openZone(z)}return}W.heroTo(k.x,k.z,0)}
const TIPS=['Tohumun biterse altınla ekebilirsin. Buğday her zaman en ucuzu.','Fırın, depo, tezgâh, ev, hepsi taşınır. Dokun, Taşı tuşuna bas, yeni yerini seç.','Tahta, çivi ve ip hasattan çıkar. Onlarla depoyu büyüt.','Uyumadan önce uzun süren ekinleri ek, sabaha hazır olur.','Vıak! Pardon, bazen kendimi tutamıyorum.','Kuyunun yanındaki tarla daha hızlı büyür.','Kovanın yakınına çiçek koy, bal artsın.','Orağı durmadan gezdir, kombo yap, fazladan ürün kap.','Beğenmediğin siparişi sil, yenisi gelir.'];
U.act.play=()=>{unlock();sfx.quest();document.body.classList.remove('menude');U.close();$('#title').classList.add('go');setTimeout(()=>$('#title').remove(),600);$('#hud').hidden=$('#nav').hidden=false;playing=1;U.hud();if(!Gm.S.name){Gm.basla();U.askName()}else setTimeout(don,900);W.view.d=150;W.focus(.2,.6,Gm.tut()?84:100);if(geri)U.toast('Kaydın güvenlik kopyasından geri geldi','kazbuyuk')};
const don=()=>{const g=Gm.gelis();if(g){if(U.busy())U.close();U.hosgeldin(g)}};
document.querySelector('#quest').onclick=()=>{sfx.tap();const S=Gm.S;if(Gm.tut())return;U.toast(document.querySelector('#quest small').textContent,'yildiz')};$('#b-set').onclick=()=>{sfx.tap();U.openSet()};$('#b-kay').onclick=()=>U.act.kaydet();$('#b-zoom').onclick=()=>{sfx.pop();W.zoom()};$('#gift').onclick=()=>U.openDaily();$('#star').onclick=()=>{sfx.tap();U.toast('Sonraki seviyeye '+document.querySelector('.xp small').textContent,'yildiz')};
$('#load').hidden=true;$('#title .play').hidden=false;
let bad=0;function loop(t){requestAnimationFrame(loop);try{W.frame(t);U.follow();if(playing){U.drawLocks();if(t-ls>500){ls=t;Gm.tick();U.second();if(!document.querySelector('#mk'))U.pump()}}}catch(e){if(bad++<3)console.error(e)}}requestAnimationFrame(loop);
setInterval(()=>Gm.save(),3000);addEventListener('pagehide',()=>Gm.save(1));document.addEventListener('visibilitychange',()=>{if(document.hidden)Gm.save(1);else{unlockLater();if(playing&&!document.querySelector('#mk'))don()}});const unlockLater=()=>{if(playing)addEventListener('pointerdown',()=>unlock(),{once:true})};
for(const e of['gesturestart','dblclick','contextmenu'])document.addEventListener(e,v=>{if(v.target.tagName!='INPUT'&&v.target.tagName!='TEXTAREA')v.preventDefault()});
try{window.claude?.hot?.snapshot(()=>({S:Gm.S}))}catch{}
if(location.hostname.endsWith('github.io')&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
if(['localhost','127.0.0.1'].includes(location.hostname))window.__={Gm,W,U};
