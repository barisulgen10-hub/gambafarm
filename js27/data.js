// GAMBA FARM: bütün oyun verileri. Süreler dakika cinsindendir. Denge ayarı için burası yeterli.
export const IT={
 bugday:{n:'Buğday',k:'crop',lv:1,t:.75,p:4,xp:1}, misir:{n:'Mısır',k:'crop',lv:2,t:2,p:7,xp:1},
 havuc:{n:'Havuç',k:'crop',lv:4,t:4,p:10,xp:2}, domates:{n:'Domates',k:'crop',lv:5,t:6,p:13,xp:2},
 pancar:{n:'Pancar',k:'crop',lv:6,t:8,p:15,xp:3}, zeytin:{n:'Zeytin',k:'crop',lv:7,t:12,p:19,xp:3},
 cilek:{n:'Çilek',k:'crop',lv:9,t:18,p:24,xp:4}, pamuk:{n:'Pamuk',k:'crop',lv:11,t:45,p:28,xp:5}, biber:{n:'Biber',k:'crop',lv:12,t:90,p:36,xp:6},
 lavanta:{n:'Lavanta',k:'crop',lv:3,t:180,p:85,xp:14}, karpuz:{n:'Karpuz',k:'crop',lv:5,t:60,p:55,xp:9},
 elma:{n:'Elma',k:'fruit',lv:6,p:22,xp:4}, incir:{n:'İncir',k:'fruit',lv:10,p:34,xp:6},
 bal:{n:'Bal',k:'fruit',lv:4,p:42,xp:6},
 yumurta:{n:'Yumurta',k:'anim',lv:1,p:18,xp:3}, sut:{n:'Süt',k:'anim',lv:5,p:34,xp:5}, yun:{n:'Yün',k:'anim',lv:10,p:62,xp:8}, kecisutu:{n:'Keçi sütü',k:'anim',lv:12,p:70,xp:9},
 yem:{n:'Tavuk yemi',k:'feed',m:'degirmen',lv:3,t:.75,out:3,in:{bugday:2,misir:1}}, un:{n:'Un',k:'prod',m:'degirmen',lv:3,t:1.5,in:{bugday:2}},
 yemi:{n:'İnek yemi',k:'feed',m:'degirmen',lv:5,t:3,out:3,in:{misir:2,havuc:1}}, yemk:{n:'Koyun yemi',k:'feed',m:'degirmen',lv:10,t:6,out:3,in:{bugday:3,pancar:1}},
 ekmek:{n:'Ekmek',k:'prod',m:'firin',lv:1,t:1.5,in:{bugday:3}}, simit:{n:'Simit',k:'prod',m:'firin',lv:4,t:3,in:{un:2,yumurta:1}},
 pogaca:{n:'Poğaça',k:'prod',m:'firin',lv:6,t:6,in:{un:2,peynir:1}}, borek:{n:'Börek',k:'prod',m:'firin',lv:8,t:12,in:{un:2,peynir:1,yumurta:1}}, kurabiye:{n:'Kurabiye',k:'prod',m:'firin',lv:9,t:24,in:{un:1,tereyag:1,elma:1}},
 ayran:{n:'Ayran',k:'prod',m:'mandira',lv:5,t:2,in:{sut:1}}, peynir:{n:'Peynir',k:'prod',m:'mandira',lv:5,t:4,in:{sut:2}}, tereyag:{n:'Tereyağı',k:'prod',m:'mandira',lv:7,t:16,in:{sut:2}},
 balkaymak:{n:'Bal kaymak',k:'prod',m:'mandira',lv:6,t:8,in:{bal:1,sut:1}},
 menemen:{n:'Menemen',k:'prod',m:'mutfak',lv:7,t:5,in:{domates:2,yumurta:2}}, zeytinyagi:{n:'Zeytinyağı',k:'prod',m:'mutfak',lv:7,t:10,in:{zeytin:3}},
 salata:{n:'Salata',k:'prod',m:'mutfak',lv:8,t:20,in:{domates:2,zeytin:1,peynir:1}}, gozleme:{n:'Gözleme',k:'prod',m:'mutfak',lv:9,t:40,in:{un:2,peynir:1,tereyag:1}},
 seker:{n:'Şeker',k:'prod',m:'tatlici',lv:9,t:15,in:{pancar:2}}, recel:{n:'Çilek reçeli',k:'prod',m:'tatlici',lv:9,t:30,in:{cilek:3,seker:1}},
 baklava:{n:'Baklava',k:'prod',m:'tatlici',lv:11,t:60,in:{un:3,tereyag:1,seker:2}}, dondurma:{n:'Dondurma',k:'prod',m:'tatlici',lv:12,t:120,in:{kecisutu:2,seker:1,cilek:1}},
 yumak:{n:'Yumak',k:'prod',m:'dokuma',lv:11,t:45,in:{yun:2}}, kilim:{n:'Kilim',k:'prod',m:'dokuma',lv:11,t:90,in:{yumak:2,pamuk:2}}, kazak:{n:'Kazak',k:'prod',m:'dokuma',lv:13,t:180,in:{yumak:3,pamuk:1}},
 tahta:{n:'Tahta',k:'mat',lv:1,p:20}, civi:{n:'Çivi',k:'mat',lv:1,p:20}, ip:{n:'İp',k:'mat',lv:1,p:20}
};
const price=id=>{const i=IT[id];if(i.p)return i.p;let s=0;for(const k in i.in)s+=price(k)*i.in[k];i.p=Math.max(1,Math.round((s*1.12+1.6*i.t**.8+2)/(i.out||1)));i.xp=Math.max(1,Math.round(i.p/7));return i.p};
for(const k in IT){IT[k].id=k;price(k)}
// Mekanikler: acik:0 yazınca o mekanik tamamen kapanır.
export const AYAR={
 kombo:{acik:1,sure:2600,esik:4,adim:4,enCok:4},           // sure ms; esik: sayaç kaçta görünür; her adim ürün 1 bonus
 sandik:{acik:1,sans:.035,garanti:35,yerde:3,buyuk:.08,buyukGaranti:12},
 hediye:{acik:1,bereketDk:10,siparis:5,siparisBonus:.25},
 etki:{acik:1,menzil:2.5,kuyu:.2,cesme:.15,fener:.12,tozlasma:.25}  // menzil: iki yapı arasındaki boşluk
};
// Komşuluk kuralları: [veren, alan türü, kısa anlatım]
export const ETKI={kuyu:['tarla','%20 hızlı büyür','tarla'],cicek:['kovan','+1 bal','kovan'],elma_agaci:['kovan','+1 bal','kovan'],incir_agaci:['kovan','+1 bal','kovan'],kovan:['tarla','hasatta bazen +1','tarla'],cesme:['pen','%15 hızlı ürün verir','hayvan'],fener:['mach','%12 hızlı üretir','üretim binası']};
export const CROPS=Object.keys(IT).filter(k=>IT[k].k=='crop');

// w,h: 1.2 birimlik kare sayısı
export const B={
 tarla:{n:'Tarla',k:'plot',w:2,h:2,lv:1,c:15,max:l=>6+(l-1)*2,d:'Ekin ek'},
 kumes:{n:'Kümes',k:'pen',w:4,h:4,lv:1,c:100,an:'tavuk',feed:'yem',prod:'yumurta',cap:6,ac:25,at:2,max:l=>l>=7?2:1,d:'6 tavuk alır'},
 ahir:{n:'Ahır',k:'pen',w:4,h:4,lv:5,c:450,an:'inek',feed:'yemi',prod:'sut',cap:4,ac:120,at:8,max:l=>l>=10?2:1,d:'4 inek alır'},
 agil:{n:'Ağıl',k:'pen',w:4,h:4,lv:10,c:1600,an:'koyun',feed:'yemk',prod:'yun',cap:4,ac:320,at:32,max:()=>1,d:'4 koyun alır'},
 kecilik:{n:'Keçi ağılı',k:'pen',w:4,h:4,lv:12,c:2400,an:'keci',feed:'yemk',prod:'kecisutu',cap:4,ac:450,at:128,max:()=>1,d:'4 keçi alır'},
 firin:{n:'Fırın',k:'mach',w:3,h:3,lv:1,c:120,max:()=>1,d:'Ekmek, simit'},
 degirmen:{n:'Değirmen',k:'mach',w:3,h:3,lv:3,c:180,max:()=>1,d:'Un ve yem'},
 mandira:{n:'Mandıra',k:'mach',w:3,h:3,lv:5,c:600,max:()=>1,d:'Peynir, ayran'},
 mutfak:{n:'Köy mutfağı',k:'mach',w:3,h:3,lv:7,c:1100,max:()=>1,d:'Menemen, gözleme'},
 tatlici:{n:'Tatlıcı',k:'mach',w:3,h:3,lv:9,c:2000,max:()=>1,d:'Reçel, baklava'},
 dokuma:{n:'Dokuma',k:'mach',w:3,h:2,lv:11,c:3200,max:()=>1,d:'Kilim, kazak'},
 elma_agaci:{n:'Elma ağacı',k:'tree',w:2,h:2,lv:6,c:180,prod:'elma',t:30,life:5,max:l=>l>=10?6:3,d:'5 kez meyve verir'},
 incir_agaci:{n:'İncir ağacı',k:'tree',w:2,h:2,lv:10,c:320,prod:'incir',t:120,life:5,max:()=>4,d:'5 kez meyve verir'},
 kovan:{n:'Arı kovanı',k:'tree',w:2,h:2,lv:4,c:220,prod:'bal',t:10,inf:1,max:l=>l>=9?3:l>=6?2:1,d:'Bal verir, çiçek sever'},
 cicek:{n:'Çiçeklik',k:'deco',w:1,h:1,lv:1,c:40,d:'Kovana +1 bal'}, cit:{n:'Çit',k:'deco',w:1,h:1,lv:2,c:15,d:'Süs'}, testi:{n:'Testiler',k:'deco',w:1,h:1,lv:2,c:60,d:'Süs'},
 bank:{n:'Bank',k:'deco',w:1,h:1,lv:3,c:80,d:'Süs'}, servi:{n:'Servi',k:'deco',w:1,h:1,lv:3,c:70,d:'Süs'}, ztree:{n:'Zeytin ağacı',k:'deco',w:2,h:2,lv:4,c:120,d:'Süs'},
 fener:{n:'Fener',k:'deco',w:1,h:1,lv:5,c:150,d:'Binalar %12 hızlı'}, kuyu:{n:'Kuyu',k:'deco',w:2,h:2,lv:3,c:260,d:'Tarlalar %20 hızlı'}, semsiye:{n:'Şemsiye',k:'deco',w:2,h:2,lv:7,c:350,d:'Süs'},
 cesme:{n:'Çeşme',k:'deco',w:3,h:3,lv:9,c:1500,d:'Hayvanlar %15 hızlı'}, heykel:{n:'Kaz heykeli',k:'deco',w:1,h:1,lv:8,b:15,d:'Paytak şerefine'}
};
// yeri değiştirilebilen ama satın alınmayan yapılar
Object.assign(B,{y_ev:{n:'Çiftlik evi',k:'sabit',i:'ev',w:4.42,h:4.6},y_depo:{n:'Depo',k:'sabit',i:'ambar',w:4.1,h:4.1},y_pano:{n:'Sipariş panosu',k:'sabit',i:'siparis',w:1.9,h:.95},y_tezgah:{n:'Tezgâh',k:'sabit',i:'dukkan',w:2.75,h:1.42},y_paytak:{n:'Paytak\'ın evi',k:'sabit',i:'kazbuyuk',w:2.8,h:1.75},y_komsu:{n:'Komşu evi',k:'sabit',i:'ev',w:3.46,h:3.5}});
for(const k in B)B[k].id=k;
export const TABS=[['Bina',['firin','degirmen','mandira','mutfak','tatlici','dokuma']],['Hayvan',['kumes','ahir','agil','kecilik']],['Tarla',['tarla','kovan','elma_agaci','incir_agaci']],['Süs',['cicek','cit','testi','bank','servi','ztree','fener','kuyu','semsiye','heykel','cesme']]];

export const ZONES=[
 {id:'base',x:0,z:-3.5,r:19.5},
 {id:'dogu',n:'Doğu çayırı',x:33,z:-3,r:10,lv:3,c:200},
 {id:'sutun',n:'Antik sütunlar',x:15,z:-25,r:9,lv:5,c:600},
 {id:'bati',n:'Batı zeytinliği',x:-33,z:-3,r:10,lv:7,c:1300},
 {id:'tepe',n:'Değirmen tepesi',x:-11,z:-27,r:9,lv:8,c:2000},
 {id:'koy',n:'Kuzey köyü',x:2,z:-39.5,r:9,lv:11,c:4500},
 {id:'deniz',n:'Koy ve iskele',x:0,z:23,r:8,soon:1}
];
// Arazi sınırı: simetrik olmayan, bulutsu çizgi. Hem çizimde hem yerleştirme kuralında aynısı kullanılır.
export const kenar=(z,a)=>{const s=z.x*.37+z.z*.61+z.r;return z.r*(z.id=='base'?1+.32*Math.cos(a)**2+.07*Math.max(0,-Math.sin(a)):1)*(1.02+.075*Math.sin(a*2+s)+.055*Math.sin(a*3-s*1.7)+.035*Math.sin(a*5+s*2.3)+.02*Math.sin(a*8-s))};
// Seviyeye ulaşmak için toplam puan; 10. seviyeden sonra her seviye bir öncekinin 1,8 katı
const TOP=[0, 7, 18, 40, 75, 130, 210, 340, 680, 1250];
export const xpNeed=l=>l<TOP.length?TOP[l]-TOP[l-1]:Math.round(610*1.8**(l-TOP.length+1)/10)*10;
export const UPG=n=>({cap:n+25,need:Math.min(12,1+Math.round((n-75)/25))});

// Görevler. İlk 8'i öğretici: bu sırada süreler kısalır.
export const QUESTS=[
 {t:'Olgun buğdayları biç',d:'Alttan orağı tut, tarlalarda gezdir',k:'h:bugday',n:6,i:'orak',pt:'tarla',xp:1,say:['Hoş geldin {ad}! Ben Paytak. Bu bostan bana emanetti, artık senin.','Buğdaylar olmuş! Tarlaya dokun. Alttan orağı tut, tarlaların üstünde gezdir.']},
 {t:'Buğday ek',d:'Alttan buğdayı tut, tarlalara sürükle',k:'p:bugday',n:6,i:'bugday',pt:'tarla',xp:1,say:['Ellerine sağlık! Bir tane ekersin, iki tane biçersin. Hadi tarlaları yeniden ekelim.']},
 {t:'Kümes kur',d:'Dükkânı aç, Hayvan bölümü',k:'b:kumes',n:1,i:'kumes',pt:'#n-kur',xp:1,free:'kumes',tab:1,say:['Bu çiftlik fazla sessiz. Kuzenlerim tavuklar gelsin! İlk kümes benden. Dükkândan tut, istediğin yere sürükle.']},
 {t:'Tavukları besle',d:'Kümese dokun, yemi sürükle',k:'f:tavuk',n:3,i:'yem',pt:'kumes',xp:1,say:['Karınları aç bunların. Kümese dokun, yemi tavuklara ver.']},
 {t:'3 yumurta topla',d:'Hazır olunca sepeti sürükle',k:'c:yumurta',n:3,i:'yumurta',pt:'kumes',xp:1,say:['Biraz bekle, yumurtalar geliyor. Hazır olunca sepetle topla.']},
 {t:'Fırın kur',d:'Dükkânı aç, Bina bölümü',k:'b:firin',n:1,i:'firin',pt:'#n-kur',xp:1,free:'firin',tab:0,say:['Bu buğdaydan mis gibi ekmek olur. Fırın da benden, alış bakalım.']},
 {t:'Ekmek pişir',d:'Fırına dokun, ekmeği seç',k:'m:ekmek',n:1,i:'ekmek',pt:'firin',xp:1,say:['Fırına dokun, ekmeği seçip Pişir de. Çıkınca fırının üstünden topla.']},
 {t:'İlk siparişi gönder',d:'Sipariş düğmesine bas',k:'o',n:1,i:'kamyonb',pt:'#n-sip',c:60,xp:1,say:['Kamyon hazır! Siparişi gönder, altını kap. Bundan sonra patron sensin.']},
 {t:'4 mısır topla',d:'Mısır ek, olunca biç',k:'h:misir',n:4,i:'misir',c:40,xp:10,say:['Artık süreler gerçek. Sen yokken de ekinler büyür, hiçbir şey bozulmaz.']},
 {t:'2 yeni tarla aç',d:'Dükkânı aç, Tarla bölümü',k:'b:tarla',n:2,i:'tarla',c:50,xp:12},
 {t:'Değirmen kur',d:'Dükkânı aç, Bina bölümü',k:'b:degirmen',n:1,i:'degirmen',c:60,xp:15,say:['Değirmenle un ve tavuk yemi yaparsın. Yemsiz tavuk küser, benden söylemesi.']},
 {t:'2 kez tavuk yemi yap',d:'Değirmene dokun',k:'m:yem',n:2,i:'yem',c:50,xp:14},
 {t:'Tezgâhta 2 ürün sat',d:'Tezgâh düğmesine bas',k:'s',n:2,i:'dukkan',c:60,xp:15,say:['Tezgâhımız açıldı! Fazla ürünü oraya koy, köylüler alsın.']},
 {t:'Yeni arazi aç',d:'Kilit etiketine dokun',k:'z',n:1,i:'agac',b:3,xp:20,say:['Sisin ardında ne var merak etmiyor musun? Kilide dokun, araziyi aç.']},
 {t:'3 simit yap',d:'Fırın, simit',k:'m:simit',n:3,i:'simit',c:120,xp:22}, {t:'5 sipariş gönder',d:'Kamyonu yolla',k:'o',n:5,i:'kamyonb',c:150,xp:30},
 {t:'Depoyu büyüt',d:'Depo düğmesine bas',k:'u',n:1,i:'ambar',b:2,xp:25}, {t:'Ahır kur',d:'Dükkânı aç, Hayvan bölümü',k:'b:ahir',n:1,i:'ahir',c:200,xp:30},
 {t:'Arı kovanı kur',d:'Dükkânı aç, Tarla bölümü',k:'b:kovan',n:1,i:'kovan',c:120,xp:25,say:['Arılar çiçeği sever. Kovanın yakınına çiçeklik koy, daha çok bal versinler. Kuyu da yakınındaki tarlayı hızlandırır.']},
 {t:'6 süt topla',d:'İnekleri besle',k:'c:sut',n:6,i:'sut',c:150,xp:35}, {t:'Mandıra kur',d:'Dükkânı aç, Bina bölümü',k:'b:mandira',n:1,i:'mandira',c:200,xp:35},
 {t:'3 peynir yap',d:'Mandıraya dokun',k:'m:peynir',n:3,i:'peynir',c:250,xp:40}, {t:'Elma ağacı dik',d:'Dükkânı aç, Tarla bölümü',k:'b:elma_agaci',n:1,i:'elma_agaci',c:120,xp:30},
 {t:'Köy mutfağı kur',d:'Dükkânı aç, Bina bölümü',k:'b:mutfak',n:1,i:'mutfak',c:300,xp:50}, {t:'3 menemen yap',d:'Köy mutfağı',k:'m:menemen',n:3,i:'menemen',c:300,xp:55},
 {t:'15 sipariş gönder',d:'Kamyonu yolla',k:'o',n:15,i:'kamyonb',b:5,xp:80}, {t:'Tatlıcı kur',d:'Dükkânı aç, Bina bölümü',k:'b:tatlici',n:1,i:'tatlici',c:500,xp:70},
 {t:'2 baklava yap',d:'Tatlıcıya dokun',k:'m:baklava',n:2,i:'baklava',c:600,xp:100}, {t:'Dokuma kur',d:'Dükkânı aç, Bina bölümü',k:'b:dokuma',n:1,i:'dokuma',c:700,xp:100}, {t:'2 kilim doku',d:'Dokumaya dokun',k:'m:kilim',n:2,i:'kilim',b:10,xp:150}
];
export const TUT=8;
export const HAIR=['uzun','kisa','topuz','kivircik'],HATS=['yok','hasir','kasket','yazma'],SKIN=['#fbd3ae','#f0b98d','#d69a6a','#a86a42','#6f4429'],HAIRC=['#2a1a14','#5a3422','#a8622c','#e0b04a','#c23a2a','#9aa3ad'],SHIRT=['#ffffff','#e2408f','#ffc72e','#e8392c','#4fae3a','#35c9dc'],PANT=['#1f63b5','#3a8a10','#33405e','#8a4a2a','#7a4fb0'];
export const NAMES=['Ayşe Teyze','Hasan Amca','Elif','Mehmet','Zeynep','Balıkçı Rıza','Öğretmen Nur','Muhtar Ali','Fatma Nine','Kerem','Defne','Çoban Yusuf'];
