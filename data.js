// Podaci za kartu Adventa u Zagrebu 2026. – lokacije, događaji, cjenici.
// Učitava se prije app.js; sve ovdje je globalno (CATS, L, OUT, iso).
function iso(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}

// "Sada" – može se zadati u adresi za pregled drugog dana: ?dan=2026-12-25
const NOW=(()=>{const p=new URLSearchParams(location.search).get('dan');return p&&/^\d{4}-\d\d-\d\d$/.test(p)?new Date(p+'T18:00'):new Date()})();
const ADVENT_SUNDAYS=['2026-11-29','2026-12-06','2026-12-13','2026-12-20'];

const CATS={
  gastro:{n:'Gastro i druženje',c:'#ffc65c'},
  svjetlo:{n:'Svjetla i instalacije',c:'#8fd3ff'},
  glazba:{n:'Koncerti i kultura',c:'#e0465a'},
  djeca:{n:'Djeca i obitelj',c:'#b48cff'},
  klizanje:{n:'Klizanje',c:'#7df0c8'}
};
// e: [od, do (ili null), vrijeme, opis]; d:true = svakodnevno u rasponu
const R=(a,b,t,x)=>[a,b,t,x,1];
const many=(ds,t,x)=>ds.map(d=>[d,0,t,x]);
const D=s=>s.split(',').map(x=>{const[d,m]=x.trim().split('.');return (m=='1'?'2027-01-':'2026-'+m.padStart(2,'0')+'-')+d.padStart(2,'0')});
const SIMF='Adventska simfonija grada';
const L=[
 {id:'jelacic',n:'Baš Naš Vremeplov – Trg bana Jelačića',c:'gastro',la:45.8131,lo:15.9772,w:'Nostalgična blagdanska priča uz glazbu i hranu; dekoracija Very Merry Square. Pon–pet 11:30–24, sub–ned 10–24, Badnjak i Božić 10–24, Stara godina 10–02.',e:[R('2026-11-28','2027-01-07','','Baš Naš Vremeplov'),['2026-11-28',0,'16:30','Paljenje prve adventske svijeće (Manduševac)'],['2026-12-24',0,'11:00','Podnevne adventske melodije (Hieronimus)'],['2026-12-31',0,'navečer','Doček Nove godine – središnji gradski koncert']],
  g:[['Kuhano vino','4 €'],['Bao bun s buncekom i drugi adventski klasici','cijene nisu objavljene']]},
 {id:'tram',n:'Veseli božićni tramvaj',c:'djeca',la:45.8124,lo:15.9779,w:'Dva okićena tramvaja s polaskom kod Trga bana Jelačića (ugao Praške). Flash mob vožnje uz glazbu.',e:[R('2026-11-29','2027-01-07','','Vožnje veselog tramvaja'),...many(D('3.12,4.12,9.12,10.12,17.12,18.12,21.12'),'17:20','Flash mob u tramvaju'),...many(D('5.12,12.12,19.12'),'11:00','Flash mob u tramvaju')]},
 {id:'bakovic',n:'Prolaz sestara Baković',c:'glazba',la:45.8127,lo:15.9790,w:'Zagrebačke adventske razglednice – kratki glazbeni prizori u prolazu.',e:many(D('8.12,10.12,16.12,23.12'),'16:00','Zagrebačke adventske razglednice')},
 {id:'zrinjevac',n:'Advent na Zrinjevcu',c:'gastro',la:45.8101,lo:15.9780,w:'„Božić ispisan stihovima”: 25.000 lampica, poezija uz staze, koncerti na paviljonu, 12 ugostiteljskih i 20 trgovačkih kućica. Pon–čet 12–23, pet 12–24, sub 10–24, ned 10–23; Badnjak 10–17, Božić 17–23, Stara godina 10–01, Nova godina 17–23.',e:[R('2026-11-28','2027-01-07','','Kućice i program na paviljonu'),['2026-11-28',0,'19:45','Paljenje 25.000 lampica'],['2026-12-13',0,'16–19','Besplatni plesni program'],['2026-12-31',0,'11:00','Podnevni doček uz DJ Susï'],['2026-12-31',0,'20:00','Doček: Drifters ZG Band i DJ Idris']],wk:{5:['petkom','Adventski plesnjak s Radio Sljemenom'],6:['podne','Klasika u podne']}},
 {id:'palace',n:'Hotel Palace',c:'svjetlo',la:45.8073,lo:15.9792,w:'Ho-Ho-Hoteli: blagdansko uređenje hotela, Strossmayerov trg 10.',e:[R('2026-11-28','2027-01-07','','Blagdanski hotel')]},
 {id:'fuliranje',n:'Fuliranje – Strossmayerov trg',c:'gastro',la:45.8078,lo:15.9781,w:'Kultna gastro-glazbena lokacija s chef kućicama i kasnim izlascima.',e:[R('2026-11-28','2027-01-07','','Fuliranje')],
  g:[['Fritule klasične','6,50 €'],['Fritule specijalne (speculoos, višnja, mango…)','8 €'],['Fritule tiramisu','9 €'],['Dubai fritule','11 €'],['Sendvič sa sarmom','9,50 €'],['Sendvič s pašticadom','12 €'],['Sendvič sa zagrebačkim odreskom','12 €'],['Buncek sendviči','9,50–11 €'],['Hrenovka','7,50 €'],['Kranjska sa sirom / debrecinka / bavarska','7,90 €'],['Burgeri (Pažanin)','9–10 €'],['Peka burger','13,50 €'],['Burger od kozica','12 €'],['Juneći obrazi s pireom','13 €'],['Sendvič s pohanom hobotnicom','13 €'],['Porchetta','11 €'],['Gyoza','8 €'],['Cimet rolice','8 €'],['Kuhano vino 2,5 dl','3,90–4 €'],['Kuhani gin / punč','5 €'],['Bombardino','4 €'],['Pivo 0,5 l','4,60 €'],['Sokovi','3,30 €'],['Voda 0,5 l','3 €']]},
 {id:'tomislav',n:'Ledeni park – Trg kralja Tomislava',c:'klizanje',la:45.8057,lo:15.9781,w:'1.500 m² leda oko fontane ispred Umjetničkog paviljona; termin traje 60 min. 4 € (10–15:30 radnim danom), 5 € kasnije i vikendom; najam klizaljki ili guralice 5 €; djeca do 6 god. besplatno; studenti, umirovljenici i branitelji 3 € u dnevnim terminima; obiteljske ulaznice 12–20 €. Rukavice su obavezne. Proširena Après-Skate terasa ispod Umjetničkog paviljona.',e:[R('2026-11-28','2027-01-07','','Klizanje'),['2026-11-28',0,'18:30','Otvorenje: „Orašar u Kraljevstvu sladoleda”'],['2026-11-29',0,'','„Orašar u Kraljevstvu sladoleda” (repriza)'],['2026-12-06',0,'','Sveti Nikola dijeli darove najmlađima'],['2026-12-23',0,'','„Orašar u Kraljevstvu sladoleda” (repriza)'],['2026-12-31',0,'podne','Dječji doček Nove godine'],['2026-12-31',0,'23:30','Dječji termin klizanja (do 00:30)']]},
 {id:'esplanade',n:'Fooling Around – Esplanade',c:'gastro',la:45.8050,lo:15.9760,w:'Terasa Oleander, Mihanovićeva 1: hrana, glazba, božićni disko. Pon–pet 12–23, sub–ned 11–23; Božić 17–24, Sv. Stjepan 12–24, Stara godina 12–24, Nova godina zatvoreno.',e:[R('2026-11-28','2026-12-31','','Fooling Around')]},
 {id:'europski',n:'EU Advent – Europski trg',c:'gastro',la:45.8131,lo:15.9806,w:'Urbani božićni ritam: 16 kućica, koncerti i DJ setovi uz Ulicu Augusta Cesarca.',e:[R('2026-11-25','2027-01-07','','Kućice, koncerti i DJ setovi'),['2026-11-28',0,'20:00','Službeno otvorenje: Soma Kolektiv']],
  g:[['Kod bake Vilme – fritule','5 / 6 / 7 €'],['Kod bake Vilme – kuhano vino','3,50 €'],['Kod bake Vilme – topla čokolada','4–5 €'],['Miss Winter – germknedla','6,50–8,50 €'],['Miss Winter – sarma mala / velika','6 / 10 €'],['Miss Winter – vafl','4 €'],['Miss Winter – kuhani gin','5 €'],['Crofna – dontule','6–8 €'],['Crofna – germkrafne','6–8 €'],['Crofna – kaiserschmarrn','7–9 €'],['Crofna – buncek u krafni (2 kom)','10 €'],['Eat Me – hot dog','4,50 €'],['Eat Me – debrecinka / kranjska','5 €'],['Eat Me – specijalni hot dog','8 €'],['Ausländer – bratwurst','6 €'],['Ausländer – currywurst, Leberkäse burger','10 €'],['Marčeta – tepa brek','7,50 €'],['Marčeta – burger s kobasicom i tartufima','13 €'],['Šmek – focaccia','8–11 €'],['Šmek – uštipci','6–7 €'],['Omertà – pizza','11–15,50 €'],['Chevap Lab – ćevapi','11–12 €'],['Saura & Co – korejska piletina','7 € (s rižom 11 €)'],['Saura & Co – mac & cheese','8–12 €'],['Lux – tjestenina u kolutu parmezana','15 €'],['Lux – istarski plata za dvoje','25 €'],['Cuban House – topli kokteli','6 €'],['Ice House – vrući rum / teranino','9,50 €']]},
 {id:'capital',n:'Hotel Capital – Amadria Park',c:'svjetlo',la:45.8128,lo:15.9830,w:'Ho-Ho-Hoteli: blagdansko uređenje, Jurišićeva 22.',e:[R('2026-11-28','2027-01-07','','Blagdanski hotel')]},
 {id:'petar',n:'Crkva sv. Petra apostola',c:'glazba',la:45.8146,lo:15.9880,w:'Vlaška 93 – Festival adventskih i božićnih pjesama.',e:[['2026-12-13',0,'19:30','Festivalski koncert']]},
 {id:'kvatric',n:'Jinglingz – Kvaternikov trg',c:'gastro',la:45.8150,lo:15.9935,w:'Festival Božića u kvartu, treća godina: live glazba i DJ-evi, foto kutak sa zagrebačkim motivima, pozornica na novom mjestu. Kućice: Cro Dog, Queen Tea, Wurstmeister, Vaya con Cobaya, Šišnem ti šiš, fritule Kiša slatkiša. Organizatori najavljuju cijene kao lani.',e:[R('2026-11-28','2027-01-07','','Jinglingz')],wk:{6:['11:00','Radionice za djecu'],0:['11:00','Radionice za djecu']}},
 {id:'strossI',n:'Caffe de Matoš – istočni Stross',c:'gastro',la:45.8144,lo:15.9741,w:'Advent na Gornjem gradu: dvije lokacije, jedan doživljaj – slatka šetnica sa šest kućica (fritule, germknedle, palačinke, bubble waffle, cimet rolice), toplim napitcima, radionicama i obiteljskim programom.',e:[R('2026-11-28','2027-01-07','','Caffe de Matoš')],g:[['Kuhano vino','do 3,50 € (najava organizatora)']]},
 {id:'gradec',n:'Plato Gradec',c:'gastro',la:45.8148,lo:15.9764,w:'Druga lokacija Adventa na Gornjem gradu, nakon četiri godine opet otvorena: koncerti, DJ program i pogled na grad.',e:[R('2026-11-28','2027-01-07','','Advent na Gornjem gradu')],g:[['Kuhano vino','do 3,50 € (najava organizatora)']]},
 {id:'strossZ',n:'The Great ZbiGatsby – zapadni Stross',c:'gastro',la:45.8140,lo:15.9718,w:'„Tak imam te rad” u stilu 1920-ih na zapadnom dijelu Strossmayerova šetališta.',e:[R('2026-11-28','2027-01-07','','ZbiGatsby na Strossu')]},
 {id:'lotrscak',n:'Advent pod lanternom – Kula Lotrščak',c:'glazba',la:45.8144,lo:15.9733,w:'Paljenje plinskih svjetiljki Gornjeg grada uz pjesmu, Strossmayerovo šetalište 9.',e:many(D('2.12,3.12,4.12,9.12,10.12,11.12,16.12,17.12,18.12,23.12'),'16:30','Advent pod lanternom')},
 {id:'gric',n:'Zimski nokturno – Park Grič',c:'svjetlo',la:45.8153,lo:15.9722,w:'Svjetlosna dekoracija u parku.',e:[R('2026-11-28','2027-01-07','','Zimski nokturno')]},
 {id:'tomiceva',n:'Tomićeva ulica (uspinjača)',c:'glazba',la:45.8137,lo:15.9744,w:'Adventska simfonija grada uz uspinjaču.',e:[['2026-11-29',0,'19:00',SIMF]]},
 {id:'marko',n:'Crkva sv. Marka',c:'glazba',la:45.8164,lo:15.9737,w:'Trg sv. Marka 5.',e:[['2026-12-13',0,'12:30','Glazba u Sv. Marku'],['2026-12-20',0,'12:30','Glazba u Sv. Marku'],['2026-12-20',0,'19:30','Festivalski koncert'],['2026-12-24',0,'24:00','Polnoćka']]},
 {id:'cirilo',n:'Grkokatolička konkatedrala sv. Ćirila i Metoda',c:'glazba',la:45.8162,lo:15.9752,w:'Ćirilometodska 1 – Festival adventskih i božićnih pjesama.',e:many(D('11.12,18.12,19.12'),'19:30','Festivalski koncert')},
 {id:'kamenita',n:'Kamenita vrata',c:'glazba',la:45.8152,lo:15.9762,w:'Adventska simfonija grada kod svetišta Kamenitih vrata.',e:many(D('4.12,11.12,18.12'),'19:00',SIMF)},
 {id:'cravaticum',n:'Balkon Cravaticuma',c:'glazba',la:45.8156,lo:15.9767,w:'„S božićnih balkona Zagrebu”, Opatička 2 kod Kamenitih vrata.',e:[...many(D('29.11,6.12,13.12'),'17:00','Koncert s balkona'),['2026-12-23',0,'18:00','Koncert s balkona']]},
 {id:'mgz',n:'Muzej grada Zagreba',c:'glazba',la:45.8178,lo:15.9752,w:'Opatička 20: Advent u Muzeju grada i koncerti Zagrebačkih solista.',e:[R('2026-11-26','2027-01-06','','Advent u Muzeju grada'),...many(D('3.12,6.12,10.12,13.12'),'18:00','Zagrebački solisti')]},
 {id:'hpm',n:'Hrvatski prirodoslovni muzej',c:'djeca',la:45.8160,lo:15.9717,w:'Demetrova 1: Čarolija adventa 2026.',e:[R('2026-11-29','2027-01-03','','Čarolija adventa')]},
 {id:'krvavi',n:'Krvavi most',c:'glazba',la:45.8143,lo:15.9773,w:'Adventska simfonija grada između Tkalčićeve i Radićeve.',e:many(D('28.11,4.12,5.12,11.12,18.12,19.12'),'19:50',SIMF)},
 {id:'tkalca',n:'Balkon Tkalčićeva 33',c:'glazba',la:45.8160,lo:15.9773,w:'„S božićnih balkona Zagrebu”.',e:many(D('29.11,6.12,13.12'),'19:00','Koncert s balkona')},
 {id:'opatovina',n:'Žive jaslice – Park Opatovina',c:'djeca',la:45.8152,lo:15.9783,w:'Tradicija duga 24 godine. Izvedbe u 16, 17 i 19 h.',e:[]},
 {id:'franjo',n:'Crkva sv. Franje Asiškoga',c:'glazba',la:45.8162,lo:15.9793,w:'Kaptol 9 – Komorni zbor „Ivan Filipović”.',e:[['2026-12-29',0,'19:30','Koncert komornog zbora']]},
 {id:'bela',n:'Mjesečev vrt – Park Bele IV.',c:'svjetlo',la:45.8160,lo:15.9805,w:'Svjetlosni vrt s pogledom na Zagreb, uz Kaptol.',e:[R('2026-11-28','2027-01-07','','Mjesečev vrt')]},
 {id:'ribnjak',n:'Park Ribnjak',c:'djeca',la:45.8172,lo:15.9814,w:'Najslađa adventska povorka.',e:[['2026-12-05',0,'10:30','Adventska špica jazavčara']]},
 {id:'radiceva',n:'Ulica Pavla Radića',c:'glazba',la:45.8140,lo:15.9764,w:'Božićne melodije na ulici.',e:many(D('28.11,5.12,19.12'),'19:00',SIMF)},
 {id:'oktogon',n:'Zvona u Oktogonu',c:'svjetlo',la:45.8126,lo:15.9757,w:'Prolaz Oktogon, Ilica 5: zvučna instalacija zvona i Zagrebačke adventske razglednice (16:45 / 17:30).',e:[R('2026-12-13','2026-12-21','','Zvona u Oktogonu'),['2026-12-31',0,'12:00','Silvestrovo sa Zagrebačkim solistima']]},
 {id:'jager',n:'Hotel Jägerhorn',c:'svjetlo',la:45.8129,lo:15.9748,w:'Ho-Ho-Hoteli: blagdansko uređenje, Ilica 14.',e:[R('2026-11-28','2027-01-07','','Blagdanski hotel')]},
 {id:'neboder',n:'Prolaz Neboder',c:'glazba',la:45.8134,lo:15.9767,w:'Zagrebačke adventske razglednice s Kvartetom VOX.',e:[...many(D('7.12,15.12,22.12'),'16:00','Zagrebačke adventske razglednice'),['2026-12-18',0,'18:15','Zagrebačke adventske razglednice']]},
 {id:'obrtnici',n:'Prolaz Matice hrvatskih obrtnika',c:'gastro',la:45.8124,lo:15.9714,w:'Ilica 49: Advent u Obrtničkom prolazu – rukotvorine i domaći proizvodi.',e:[R('2026-11-28','2026-12-26','','Advent u Obrtničkom prolazu')]},
 {id:'cvjetni',n:'Let It Glow – Cvjetni trg',c:'svjetlo',la:45.8117,lo:15.9744,w:'Svjetlosno uređenje Trga Petra Preradovića.',e:[R('2026-11-28','2027-01-07','','Let It Glow')]},
 {id:'profesori',n:'Društvo sveučilišnih nastavnika',c:'glazba',la:45.8113,lo:15.9695,w:'Frankopanska 5a – Festival adventskih i božićnih pjesama.',e:[['2026-12-05',0,'19:30','Festivalski koncert']]},
 {id:'hnk',n:'HNK – Layers of Christmas',c:'glazba',la:45.8097,lo:15.9701,w:'Balkon i plato HNK, Trg RH 15: dekoracija, opera s balkona i prijenos Orašara.',e:[R('2026-11-28','2027-01-07','','Layers of Christmas'),['2026-12-05',0,'17:30','Advent s Operom HNK'],['2026-12-07',0,'19:00','Advent s Operom HNK'],['2026-12-19',0,'18:00','Prijenos baleta Orašar ispred HNK'],['2026-12-28',0,'18:30','Koncert s balkona']]},
 {id:'novinarski',n:'Novinarski dom',c:'glazba',la:45.8091,lo:15.9677,w:'Perkovčeva 2 – Zagrebački komorni orkestar.',e:many(D('5.12,13.12,19.12'),'20:00','Zagrebački komorni orkestar')},
 {id:'mazuranic',n:'LumiLicious – Mažuranićev trg',c:'djeca',la:45.8081,lo:15.9694,w:'Blagdanske instalacije i igraonice; Teatrino Klincolino pon–pet u 18, vikendom u 11:30 i 12:30 (24., 25. i 31. 12. u 12:30). Na trgu je i Etnografski muzej (Božićna priča, 26. 11. – 10. 1.).',e:[R('2026-12-06','2027-01-01','','LumiLicious'),R('2026-12-06','2026-12-31','','Teatrino Klincolino'),R('2026-11-26','2027-01-10','','Etnografski muzej: Božićna priča'),...many(D('6.12,12.12,20.12'),'17:00',SIMF)]},
 {id:'marulic',n:'The Magic Within – Marulićev trg',c:'svjetlo',la:45.8064,lo:15.9697,w:'Svjetlosne projekcije i animacije na pročelju Hrvatskog državnog arhiva i susjednih fakulteta.',e:[R('2026-12-18','2027-01-07','','Projekcije na HDA')]},
 {id:'blaz',n:'Crkva sv. Blaža',c:'glazba',la:45.8116,lo:15.9652,w:'Prilaz Gjure Deželića 64 – Festival adventskih i božićnih pjesama.',e:[['2026-12-22',0,'19:30','Festivalski koncert']]},
 {id:'ivan',n:'Crkva sv. Ivana Krstitelja',c:'glazba',la:45.8212,lo:15.9783,w:'Nova Ves 64a – Komorni zbor „Ivan Filipović”.',e:[['2026-11-29',0,'19:00','Koncert komornog zbora']]}
];
for(const r of [['2026-12-19','2026-12-23'],['2026-12-26','2026-12-30'],['2027-01-01','2027-01-01'],['2027-01-06','2027-01-06']])
  for(let d=new Date(r[0]);d<=new Date(r[1]);d.setDate(d.getDate()+1)) L.find(x=>x.id=='opatovina').e.push([iso(d),0,'16 · 17 · 19 h','Žive jaslice']);
const OUT=[
 ['Bazilika sv. Antuna Padovanskog','Sveti Duh 31 – koncert komornog zbora 13. 12. u 20 h'],
 ['Crkva sv. Josipa','Trakošćanska 47 – Zagrebački komorni orkestar 29. 11. u 20 h'],
 ['Okretište Ljubljanica (Remiza)','Glazbena kontrola u tramvaju, 5. 12. u 10 h'],
 ['Hotel Zonar','Trg K. Ćosića 9 – start Zagreb Advent Runa 6. 12. u 12 h'],
 ['Hotel Diplomat','Horvatova 35B – Advent Bachata Congress, 11.–14. 12.'],
 ['Ho-Ho-Hoteli izvan centra','DoubleTree by Hilton (Vukovarska 269a), Canopy by Hilton (Branimirova 29), Hilton Garden Inn (Radnička 21)'],
 ['Grad svetog Nikole','5. i 6. 12. u 14 h'],
 ['Z Centar','Ice Wonderland klizalište i Winter WonderZ, 20. 11. – 10. 1.'],
 ['Zagrebački velesajam','Christmas Bazaar 6. 12. (12–16 h); Van Gogh Alive do 24. 1.'],
 ['Kvartovi','Trešnjevka, Dubrava, Sesvete, Novi Zagreb, Stenjevec, Podsused-Vrapče, Podsljeme, Brezovica']
];
