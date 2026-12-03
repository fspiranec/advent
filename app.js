{
document.getElementById('outer').innerHTML=OUT.map(o=>`<li><b>${o[0]}:</b> ${o[1]}</li>`).join('');

const LO0=15.958,LA0=45.8228,KX=77700,KY=111200,W=(15.999-LO0)*KX,H=(LA0-45.8025)*KY*.62;
const SQ=.62,P=(la,lo)=>[(lo-LO0)*KX,(LA0-la)*KY*SQ];
const pts=a=>a.map(([la,lo])=>P(la,lo).map(v=>v.toFixed(0)).join(',')).join(' ');

// ulice (približne)
const ST=[
 ['Ilica',[[45.8131,15.9772],[45.8126,15.9700],[45.8121,15.9600]],7,[45.8128,15.9680]],
 ['Praška',[[45.8131,15.9775],[45.8114,15.9777]],6],
 ['Jurišićeva',[[45.8131,15.9785],[45.8127,15.9845]],6,[45.8126,15.9825]],
 ['Vlaška',[[45.8136,15.9790],[45.8143,15.9860],[45.8150,15.9935]],6,[45.8145,15.9880]],
 ['Draškovićeva',[[45.8148,15.9846],[45.8040,15.9852]],6,[45.8075,15.9862]],
 ['Petrinjska',[[45.8127,15.9812],[45.8045,15.9818]],4],
 ['Gajeva',[[45.8128,15.9756],[45.8055,15.9756]],4],
 ['Frankopanska',[[45.8123,15.9692],[45.8100,15.9690]],5],
 ['Savska',[[45.8100,15.9690],[45.8030,15.9682]],5],
 ['Masarykova',[[45.8108,15.9700],[45.8106,15.9756]],4],
 ['Teslina',[[45.8116,15.9700],[45.8116,15.9775]],4],
 ['Hebrangova',[[45.8087,15.9690],[45.8086,15.9850]],4],
 ['Mihanovićeva',[[45.8050,15.9690],[45.8046,15.9850]],5,[45.8047,15.9725]],
 ['Branimirova',[[45.8036,15.9680],[45.8032,15.9850]],6,[45.8033,15.9830]],
 ['Tkalčićeva',[[45.8136,15.9771],[45.8160,15.9775],[45.8185,15.9778]],4,[45.8170,15.9768]],
 ['Kaptol',[[45.8140,15.9795],[45.8180,15.9790]],4],
 ['Mesnička',[[45.8127,15.9735],[45.8150,15.9715]],4],
 ['Radićeva',[[45.8134,15.9768],[45.8148,15.9760]],4],
 ['Nova Ves',[[45.8180,15.9790],[45.8210,15.9785]],4],
 ['Prilaz G. Deželića',[[45.8121,15.9700],[45.8114,15.9600]],4,[45.8110,15.9630]]
];
const PARKS=[
 [[45.8114,15.9772],[45.8114,15.9790],[45.8088,15.9790],[45.8088,15.9772]], // Zrinjevac
 [[45.8086,15.9772],[45.8086,15.9792],[45.8070,15.9792],[45.8070,15.9772]], // Strossmayer
 [[45.8066,15.9770],[45.8066,15.9793],[45.8052,15.9793],[45.8052,15.9770]], // Tomislav
 [[45.8066,15.9705],[45.8066,15.9765],[45.8052,15.9765],[45.8052,15.9705]], // Botanički
 [[45.8104,15.9693],[45.8104,15.9710],[45.8090,15.9710],[45.8090,15.9693]], // Trg RH
 [[45.8088,15.9688],[45.8088,15.9702],[45.8072,15.9702],[45.8072,15.9688]], // Mažuranić
 [[45.8070,15.9688],[45.8070,15.9704],[45.8058,15.9704],[45.8058,15.9688]], // Marulić
 [[45.8158,15.9800],[45.8172,15.9805],[45.8175,15.9822],[45.8160,15.9820]]  // Ribnjak
];
const GRADEC=[[45.8143,15.9715],[45.8147,15.9750],[45.8150,15.9765],[45.8165,15.9767],[45.8178,15.9758],[45.8180,15.9735],[45.8170,15.9715],[45.8155,15.9708]];
const KAPTOL=[[45.8140,15.9786],[45.8142,15.9810],[45.8182,15.9800],[45.8180,15.9783]];

const svg=document.getElementById('map');
let g='';
g+=`<defs><radialGradient id="halo"><stop offset="0" stop-color="#ffc65c" stop-opacity=".55"/><stop offset="1" stop-color="#ffc65c" stop-opacity="0"/></radialGradient>
<radialGradient id="warm"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".5"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>
<linearGradient id="ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6f7fb"/><stop offset="1" stop-color="#9fd3e3"/></linearGradient>
<linearGradient id="proj" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff5fa2"/><stop offset=".5" stop-color="#7a6bff"/><stop offset="1" stop-color="#3fd6e0"/></linearGradient>
<linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset=".55" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#ffb35a" stop-opacity=".16"/></linearGradient>
<pattern id="snowdots" width="23" height="17" patternUnits="userSpaceOnUse"><circle cx="3" cy="4" r=".7" fill="#dfeee8"/><circle cx="14" cy="11" r=".5" fill="#dfeee8"/><circle cx="19" cy="2" r=".4" fill="#dfeee8"/></pattern>
<linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d5f6b"/><stop offset="1" stop-color="#1b3138"/></linearGradient></defs>`;
g+=`<rect x="-2000" y="-2000" width="${W+4000}" height="${H+4000}" fill="#0a1d17"/>`;
g+=`<polygon points="${pts(GRADEC)}" fill="#13362c" stroke="#2f5d4f" stroke-width="3"/>`;
g+=`<polygon points="${pts(KAPTOL)}" fill="#13362c" stroke="#2f5d4f" stroke-width="3"/>`;
for(const p of PARKS)g+=`<polygon points="${pts(p)}" fill="var(--park)" stroke="#1f5446" stroke-width="2"/>`;
for(const s of ST){g+=`<polyline class="street" points="${pts(s[1])}" stroke-width="${s[2]*2+5}" stroke="#1a3a31"/>`;}
for(const s of ST){g+=`<polyline class="street" points="${pts(s[1])}" stroke-width="${s[2]*2}"/>`;}
// tračnice božićnog tramvaja: Ilica – Jelačić – Praška – Glavni kolodvor – Draškovićeva – Jurišićeva – Jelačić – Ilica
const TRAM=[[45.8123,15.9650],[45.8126,15.9700],[45.8131,15.9771],[45.8114,15.9771],[45.8039,15.9771],[45.8039,15.9849],[45.8128,15.9847],[45.81315,15.9785],[45.81315,15.9774],[45.8127,15.9700],[45.8124,15.9650]];
g+=`<polyline points="${pts(TRAM)}" fill="none" stroke="#5d7a70" stroke-width="3.4" opacity=".35" stroke-linejoin="round"/><polyline points="${pts(TRAM)}" fill="none" stroke="#14302a" stroke-width="1.6" stroke-linejoin="round"/>`;
g+=`<rect x="-2000" y="-2000" width="${W+4000}" height="${H+4000}" fill="url(#snowdots)" opacity=".22" pointer-events="none"/>`;

// ---------- 3D scena ----------
let seed=7;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const S=[];const add=(y,s)=>S.push([y,s]);
const f=n=>n.toFixed(1);
// kutija: x0..x1, y0 (stražnji rub) .. y1 (prednji rub), visina h
function box(x0,y0,x1,y1,h,top,front,o={}){
  let s=`<polygon points="${f(x0)},${f(y0-h)} ${f(x1)},${f(y0-h)} ${f(x1)},${f(y1-h)} ${f(x0)},${f(y1-h)}" fill="${top}"/>`;
  if(o.snow)s+=`<polygon points="${f(x0+1)},${f(y0-h+1)} ${f(x1-1)},${f(y0-h+1)} ${f(x1-1)},${f(y1-h-1)} ${f(x0+1)},${f(y1-h-1)}" fill="#e9f1ec" opacity="${o.snow}"/>`;
  s+=`<rect x="${f(x0)}" y="${f(y1-h)}" width="${f(x1-x0)}" height="${f(h)}" fill="${front}"/>`;
  if(o.win){for(let yy=y1-h+4;yy<y1-4;yy+=7)for(let xx=x0+3;xx<x1-4;xx+=6){const r=rnd();if(r<o.win)s+=`<rect x="${f(xx)}" y="${f(yy)}" width="2.6" height="3.4" fill="#ffd27a" opacity="${f(.45+r)}"/>`;else if(r<o.win+.3)s+=`<rect x="${f(xx)}" y="${f(yy)}" width="2.6" height="3.4" fill="#0e2620"/>`}}
  return s;
}
const pip=(pt,poly)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const[a,b]=P(...poly[i]),[cc,d]=P(...poly[j]);if(((b>pt[1])!=(d>pt[1]))&&(pt[0]<(cc-a)*(pt[1]-b)/(d-b)+a))c=!c}return c};
// blokovi Donjeg grada
const LON=[15.9625,15.9655,15.9690,15.9722,15.9756,15.9772,15.9792,15.9812,15.9846,15.9880],LAT=[45.8124,45.8116,45.8106,45.8087,45.8070,45.8052,45.8035];
const pb=[...PARKS,[[45.8051,15.9765],[45.8051,15.9805],[45.8038,15.9805],[45.8038,15.9765]]].map(p=>{const q=p.map(a=>P(...a));return[Math.min(...q.map(v=>v[0])),Math.min(...q.map(v=>v[1])),Math.max(...q.map(v=>v[0])),Math.max(...q.map(v=>v[1]))]});
for(let j=0;j<LAT.length-1;j++)for(let i=0;i<LON.length-1;i++){
  const[x0,y0]=P(LAT[j],LON[i]),[x1,y1]=P(LAT[j+1],LON[i+1]);const ix=10,iy=6;
  const bb=[x0+ix,y0+iy,x1-ix,y1-iy];
  if(pb.some(p=>bb[0]<p[2]+4&&bb[2]>p[0]-4&&bb[1]<p[3]+4&&bb[3]>p[1]-4))continue;
  if(bb[2]-bb[0]<20||bb[3]-bb[1]<8)continue;
  const n=Math.max(1,Math.round((bb[2]-bb[0])/60));const w=(bb[2]-bb[0])/n;
  for(let k=0;k<n;k++){const h=14+rnd()*14;add(bb[3],box(bb[0]+k*w+1,bb[1],bb[0]+(k+1)*w-1,bb[3],h,'#1d3a32',k%2?'#132f27':'#15332a',{snow:.08,win:.32}))}
}
// kućice Gornjeg grada i Kaptola (snježni krovovi)
function house(x,y,w,h,wall){const d=7;
  return `<rect x="${f(x-w/2)}" y="${f(y-h)}" width="${f(w)}" height="${f(h)}" fill="${wall}"/>`+
   `<polygon points="${f(x-w/2-1.5)},${f(y-h)} ${f(x+w/2+1.5)},${f(y-h)} ${f(x+w/2-2)},${f(y-h-d)} ${f(x-w/2+2)},${f(y-h-d)}" fill="#e6eee9"/>`+
   `<rect x="${f(x-1.5)}" y="${f(y-h+3)}" width="3" height="3.4" fill="#ffd27a" opacity="${rnd()<.6?.9:.0}"/>`}
const avoid=[[45.8164,15.9737],[45.8144,15.9733],[45.8146,15.9797],[45.8152,15.9762],[45.8148,15.9764],[45.8144,15.9741],[45.8160,15.9717],[45.8178,15.9752],[45.8153,15.9722],[45.8162,15.9752],[45.8152,15.9783],[45.8160,15.9805],[45.8162,15.9793]].map(a=>P(...a));
function scatter(poly,n){const q=poly.map(a=>P(...a));const mx=Math.min(...q.map(v=>v[0])),Mx=Math.max(...q.map(v=>v[0])),my=Math.min(...q.map(v=>v[1])),My=Math.max(...q.map(v=>v[1]));
  let c=0,t=0;while(c<n&&t<2000){t++;const p=[mx+rnd()*(Mx-mx),my+rnd()*(My-my)];if(!pip(p,poly))continue;if(avoid.some(a=>Math.hypot(a[0]-p[0],(a[1]-p[1])*1.6)<26))continue;
   const cols=['#c9b48f','#b9a27c','#d6c4a0','#a88f6d','#cdb28a'];add(p[1],house(p[0],p[1],12+rnd()*8,7+rnd()*4,cols[c%5]));c++}}
scatter(GRADEC,46);scatter(KAPTOL,16);
// ulična rasvjeta
function lamp(x,y){return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="11" ry="4.2" fill="url(#warm)"/><line x1="${f(x)}" y1="${f(y)}" x2="${f(x)}" y2="${f(y-7)}" stroke="#22322d" stroke-width=".9"/><circle cx="${f(x)}" cy="${f(y-7.4)}" r="1.15" fill="#ffe6a8"/>`}
for(const st of ST){const q=st[1].map(a=>P(...a)),off=st[2]+2.5;
  for(let i=0;i<q.length-1;i++){const[ax,ay]=q[i],[bx,by]=q[i+1],L2=Math.hypot(bx-ax,by-ay),nx=-(by-ay)/L2,ny=(bx-ax)/L2;
    for(let t2=24;t2<L2;t2+=64){const x=ax+(bx-ax)*t2/L2,y=ay+(by-ay)*t2/L2;add(y+ny*off,lamp(x+nx*off,y+ny*off));add(y-ny*off,lamp(x-nx*off,y-ny*off))}}}
// stilizirano drvo i bor
function tree(x,y,s=1){return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${6*s}" ry="${2.4*s}" fill="#000" opacity=".25"/><rect x="${f(x-1)}" y="${f(y-6*s)}" width="2" height="${6*s}" fill="#3b2a1e"/>`+
  `<circle cx="${f(x)}" cy="${f(y-10*s)}" r="${6*s}" fill="#1e4a3d"/>`+Array.from({length:7},()=>`<circle cx="${f(x+(rnd()-.5)*10*s)}" cy="${f(y-10*s+(rnd()-.5)*9*s)}" r=".9" fill="#ffe3a0"/>`).join('')}
function xtree(x,y,h){let s=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${h*.28}" ry="${h*.09}" fill="#000" opacity=".3"/><rect x="${f(x-1.5)}" y="${f(y-h*.12)}" width="3" height="${h*.12}" fill="#4a3020"/>`;
  for(let i=0;i<3;i++){const t=y-h*.1-i*h*.26,w=h*(.3-i*.07);s+=`<polygon points="${f(x-w)},${f(t)} ${f(x+w)},${f(t)} ${f(x)},${f(t-h*.42)}" fill="${i%2?'#1f6b4c':'#195c41'}"/>`}
  const c=['#e0465a','#ffc65c','#8fd3ff','#ffffff'];for(let i=0;i<h*.5;i++){const yy=y-h*.12-rnd()*h*.75,wd=(y-yy)/h*.3*h*.8;s+=`<circle cx="${f(x+(rnd()-.5)*wd)}" cy="${f(yy)}" r="${f(h*.03+.6)}" fill="${c[i%4]}"/>`}
  s+=`<polygon points="${f(x)},${f(y-h-4)} ${f(x+2)},${f(y-h+1)} ${f(x-2.6)},${f(y-h-2)} ${f(x+2.6)},${f(y-h-2)} ${f(x-2)},${f(y-h+1)}" fill="#ffd34d"/><circle cx="${f(x)}" cy="${f(y-h-1)}" r="${h*.35}" fill="url(#warm)"/>`;return s}
// adventska kućica
function hut(x,y){const w=11,h=7;let s=`<ellipse cx="${f(x)}" cy="${f(y+.5)}" rx="8" ry="2" fill="#000" opacity=".3"/><rect x="${f(x-w/2)}" y="${f(y-h)}" width="${w}" height="${h}" fill="#7a4a2a"/><rect x="${f(x-w/2+1.5)}" y="${f(y-h+1.6)}" width="${w-3}" height="3.2" fill="#ffcf7a"/>`+
  `<polygon points="${f(x-w/2-2)},${f(y-h)} ${f(x+w/2+2)},${f(y-h)} ${f(x+w/2-1)},${f(y-h-6)} ${f(x-w/2+1)},${f(y-h-6)}" fill="#f1f5f2"/><rect x="${f(x-w/2-2)}" y="${f(y-h)}" width="${w+4}" height="1" fill="#c9d6cf"/>`;
  for(let i=0;i<5;i++)s+=`<circle cx="${f(x-w/2+i*w/4)}" cy="${f(y-h+.6)}" r=".75" fill="${['#ffc65c','#e0465a','#7df0c8'][i%3]}"/>`;return s}
const huts=[];
const rowH=(la,lo0,lo1,n)=>{const[a,y]=P(la,lo0),[b]=P(la,lo1);for(let i=0;i<n;i++)huts.push([a+(b-a)*i/(n-1||1),y])};
const rowV=(lo,la0,la1,n)=>{const[x,a]=P(la0,lo),[,b]=P(la1,lo);for(let i=0;i<n;i++)huts.push([x,a+(b-a)*i/(n-1||1)])};
const ring=(la,lo,rx,ry,n,skip=0)=>{const[x,y]=P(la,lo);for(let i=0;i<n;i++){const t=i/n*6.283+skip;huts.push([x+Math.cos(t)*rx,y+Math.sin(t)*ry])}};
const CL={};const cluster=(id,fn)=>{huts.length=0;fn();CL[id]=huts.slice()};
cluster('zrinjevac',()=>{rowV(15.97745,45.8112,45.8091,7);rowV(15.97875,45.8112,45.8091,7)});
cluster('jelacic',()=>{rowH(45.81275,15.9759,15.9768,4);rowH(45.8135,15.9759,15.9767,3)});
cluster('europski',()=>{rowH(45.8134,15.9797,15.9815,7);rowH(45.81285,15.9797,15.9815,7)});
cluster('fuliranje',()=>ring(45.8078,15.9782,46,20,14,.2));
cluster('tomislav',()=>{rowH(45.8053,15.9772,15.9790,6)});
cluster('strossI',()=>rowH(45.81445,15.9737,15.9752,5));
cluster('strossZ',()=>rowH(45.81405,15.9712,15.9727,5));
cluster('gradec',()=>{rowH(45.8150,15.97595,15.9768,3);rowH(45.8147,15.97595,15.9768,3)});
cluster('kvatric',()=>ring(45.8150,15.9935,40,16,9));
cluster('esplanade',()=>rowH(45.8052,15.9752,15.9767,5));
for(const[id,hs]of Object.entries(CL))for(const[x,y]of hs)add(y,`<g data-id="${id}" class="hut">${hut(x,y)}</g>`);
// drvoredi Zrinjevca s lampicama
for(const lo of [15.97735,15.9781,15.97885]){const[x,a]=P(45.8113,lo),[,b]=P(45.8089,lo);for(let y=a+4;y<b;y+=11)add(y,tree(x+(lo==15.9781?0:(lo<15.978?-5:5)),y,.8))}
for(const lo of [15.9773,15.9790]){const[x,a]=P(45.8085,lo),[,b]=P(45.8071,lo);for(let y=a+4;y<b;y+=12)add(y,tree(x,y,.8))}
{const[x0,y0]=P(45.8065,15.9708),[x1,y1]=P(45.8053,15.9762);for(let i=0;i<26;i++){const x=x0+rnd()*(x1-x0),y=y0+rnd()*(y1-y0);add(y,tree(x,y,.75+rnd()*.4))}}
// bor
for(const[la,lo,h]of[[45.81335,15.9776,44],[45.8131,15.9810,30],[45.8152,15.9938,26],[45.8150,15.97655,20],[45.8118,15.9746,22],[45.8113,15.9781,26],[45.8096,15.9700,20]]){const[x,y]=P(la,lo);add(y,xtree(x,y,h))}
// orašari – stražari uz bor na Jelačiću, ulaz na Zrinjevac, Europski trg i Ledeni park („Orašar na ledu”)
function nutc(x,y,s=1){const k=v=>f(v*s);const X=v=>f(x+v*s),Y=v=>f(y+v*s);
  return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${k(5)}" ry="${k(1.6)}" fill="#000" opacity=".35"/>`+
  `<rect x="${X(-3)}" y="${Y(-8)}" width="${k(2.6)}" height="${k(8)}" fill="#1d3f8a"/><rect x="${X(.4)}" y="${Y(-8)}" width="${k(2.6)}" height="${k(8)}" fill="#1d3f8a"/><rect x="${X(-3.4)}" y="${Y(-1.8)}" width="${k(6.8)}" height="${k(1.8)}" fill="#111"/>`+
  `<rect x="${X(-4)}" y="${Y(-17)}" width="${k(8)}" height="${k(9.5)}" rx="${k(1)}" fill="#c8232e"/><rect x="${X(-4)}" y="${Y(-10.4)}" width="${k(8)}" height="${k(1.3)}" fill="#f2f2f2"/><circle cx="${X(0)}" cy="${Y(-14)}" r="${k(.6)}" fill="#ffc65c"/>`+
  `<rect x="${X(-5.4)}" y="${Y(-16.6)}" width="${k(1.6)}" height="${k(7)}" rx="${k(.8)}" fill="#a81c26"/><rect x="${X(3.8)}" y="${Y(-16.6)}" width="${k(1.6)}" height="${k(7)}" rx="${k(.8)}" fill="#a81c26"/>`+
  `<line x1="${X(4.6)}" y1="${Y(-9)}" x2="${X(4.6)}" y2="${Y(-23)}" stroke="#d9a634" stroke-width="${k(.7)}"/>`+
  `<rect x="${X(-3)}" y="${Y(-23)}" width="${k(6)}" height="${k(6)}" rx="${k(.8)}" fill="#f3d6c0"/><circle cx="${X(-1.2)}" cy="${Y(-21)}" r="${k(.45)}" fill="#111"/><circle cx="${X(1.2)}" cy="${Y(-21)}" r="${k(.45)}" fill="#111"/>`+
  `<path d="M${X(-3)},${Y(-19.6)} q${k(1)},${k(3.6)} ${k(3)},${k(3.6)} q${k(2)},0 ${k(3)},${k(-3.6)}z" fill="#f2f2f2"/>`+
  `<rect x="${X(-3.4)}" y="${Y(-29.5)}" width="${k(6.8)}" height="${k(6.8)}" rx="${k(.8)}" fill="#111"/><rect x="${X(-3.4)}" y="${Y(-24.4)}" width="${k(6.8)}" height="${k(1.2)}" fill="#ffc65c"/><circle cx="${X(0)}" cy="${Y(-27)}" r="${k(.9)}" fill="#ffc65c"/>`}
for(const[la,lo,s]of[[45.81325,15.97705,.85],[45.81325,15.97815,.85],[45.81142,15.97752,.8],[45.81142,15.97868,.8],[45.81315,15.97955,.75],[45.81315,15.9817,.75],[45.8063,15.9772,1],[45.8063,15.9790,1]]){const[x,y]=P(la,lo);add(y,nutc(x,y,s))}
// --- znamenitosti ---
const LM=[];const lm=(la,lo,fn,name,dy=0)=>{const[x,y]=P(la,lo);add(y,fn(x,y));if(name)LM.push([x,y+dy,name])};
// katedrala
lm(45.8146,15.9797,(x,y)=>{let s=`<ellipse cx="${x}" cy="${y+2}" rx="40" ry="8" fill="#000" opacity=".3"/>`+box(x-17,y-36,x+17,y-8,34,'#8d8272','#cbbfa9');
  s+=box(x-22,y-12,x+22,y,28,'#9c907d','#d9ceb8');
  for(const dx of[-14,14]){s+=`<rect x="${x+dx-6}" y="${y-92}" width="12" height="92" fill="${dx<0?'#d2c6af':'#c6b99f'}"/>`;
   s+=`<polygon points="${x+dx-6},${y-92} ${x+dx+6},${y-92} ${x+dx},${y-150}" fill="${dx<0?'#bfb299':'#ad9f85'}"/>`;
   for(let k=0;k<4;k++)s+=`<rect x="${x+dx-1.6}" y="${y-84+k*16}" width="3.2" height="9" rx="1.6" fill="#ffd27a" opacity=".75"/>`;
   s+=`<circle cx="${x+dx}" cy="${y-151}" r="1.6" fill="#ffd34d"/>`}
  s+=`<circle cx="${x}" cy="${y-17}" r="5" fill="#ffcf7a" opacity=".85"/><path d="M${x-4},${y} v-7 a4,4 0 0 1 8,0 v7z" fill="#4a3b2c"/>`;return s},'Katedrala');
// crkva sv. Marka s krovom od pločica
lm(45.8164,15.9737,(x,y)=>{let s=`<ellipse cx="${x}" cy="${y+2}" rx="24" ry="6" fill="#000" opacity=".3"/>`;
  s+=`<rect x="${x+10}" y="${y-44}" width="8" height="30" fill="#eae3d3"/><polygon points="${x+10},${y-44} ${x+18},${y-44} ${x+14},${y-58}" fill="#3e7a5c"/>`;
  s+=`<rect x="${x-20}" y="${y-14}" width="40" height="14" fill="#efe8d8"/><path d="M${x-3},${y} v-6 a3,3 0 0 1 6,0 v6z" fill="#5a4630"/>`;
  const rx0=x-22,ry0=y-14,cs=4;let t='';for(let i=0;i<11;i++)for(let j=0;j<5;j++){const xx=rx0+2+i*cs+j*.0,yy=ry0-4-j*cs*.8;const left=i<5;const c=left?((i+j)%2?'#c8323c':'#f2f2f2'):(j%2?'#2f5fa8':'#f2e8c8');t+=`<rect x="${f(xx)}" y="${f(yy)}" width="${cs}" height="${f(cs*.8)}" fill="${c}"/>`}
  s+=`<polygon points="${x-23},${y-14} ${x+23},${y-14} ${x+20},${y-34} ${x-20},${y-34}" fill="#6a3a2a"/>`+`<g clip-path="none">${t}</g>`;return s},'Sv. Marko');
// Lotrščak
lm(45.8144,15.9733,(x,y)=>{let s=`<ellipse cx="${x}" cy="${y+1}" rx="12" ry="4" fill="#000" opacity=".3"/>`+box(x-8,y-10,x+8,y,46,'#a99d83','#ddd1b6');
  for(let i=0;i<4;i++)s+=`<rect x="${x-8+i*4.6}" y="${y-50}" width="2.6" height="4" fill="#ddd1b6"/>`;s+=`<rect x="${x-2}" y="${y-36}" width="4" height="6" fill="#ffd27a"/>`;return s},'Lotrščak',2);
// Kamenita vrata
lm(45.8152,15.9762,(x,y)=>box(x-10,y-8,x+10,y,16,'#7d7062','#b8a98f')+`<path d="M${x-5},${y} v-8 a5,5 0 0 1 10,0 v8z" fill="#2a1d12"/><circle cx="${x}" cy="${y-4}" r="7" fill="url(#warm)"/>`);
// uspinjača
const FUN=(()=>{const[a,b]=P(45.81375,15.9745),[c,d]=P(45.81435,15.97415);return[a,b,c,d-12]})();
{const[a,b,c,d]=FUN;add(b,`<line x1="${f(a+2)}" y1="${f(b)}" x2="${f(c+2)}" y2="${f(d)}" stroke="#7b6a55" stroke-width="1.2"/><line x1="${f(a-2)}" y1="${f(b)}" x2="${f(c-2)}" y2="${f(d)}" stroke="#7b6a55" stroke-width="1.2"/>`+
  `<rect x="${f(a-6)}" y="${f(b-6)}" width="12" height="7" fill="#d8c8a8"/><rect x="${f(c-6)}" y="${f(d-5)}" width="12" height="6" fill="#d8c8a8"/>`)}
// Jelačić na konju + Manduševac s adventskim vijencem
lm(45.8131,15.9769,(x,y)=>`<ellipse cx="${x}" cy="${y+1}" rx="11" ry="3" fill="#000" opacity=".35"/><rect x="${x-7}" y="${y-8}" width="14" height="8" fill="#b9b2a4"/>`+
  `<path transform="translate(${x},${y-8}) scale(.9)" d="M-12,0 l2,-9 c1,-4 6,-6 10,-5 l6,-6 2,1 -1,4 4,3 -2,2 -3,-1 -1,4 c3,1 4,4 3,7 l-2,0 0,-4 -6,1 -1,4 -2,0 0,-4 -6,0 -1,4z M0,-16 l1,-7 3,-2 2,2 -1,7z" fill="#41564b"/>`,'Ban Jelačić');
{const[x,y]=P(45.81295,15.97775);const sun=ADVENT_SUNDAYS.filter(d=>d<=iso(NOW)).length;
  let s=`<ellipse cx="${x}" cy="${y}" rx="20" ry="7" fill="#2b5a74" opacity=".8"/><ellipse cx="${x}" cy="${y-1}" rx="16" ry="5.5" fill="none" stroke="#1f6b4c" stroke-width="4.5"/>`;
  const pos=[[-12,-1],[-4,-5],[5,-5],[12,-1]];pos.forEach(([dx,dy],i)=>{s+=`<rect x="${f(x+dx-1.6)}" y="${f(y+dy-12)}" width="3.2" height="12" fill="#c8232e"/>`;if(i<sun)s+=`<path d="M${f(x+dx)},${f(y+dy-17)} q2,3 0,4.5 q-2,-1.5 0,-4.5z" fill="#ffd34d"/><circle cx="${f(x+dx)}" cy="${f(y+dy-14)}" r="9" fill="url(#warm)"/>`});
  add(y+3,s);LM.push([x,y+12,`Adventski vijenac (${sun}/4)`])}
// Neboder
lm(45.8134,15.97665,(x,y)=>box(x-8,y-12,x+8,y,78,'#2c4650','url(#glass)',{win:.55}),'');
// glazbeni paviljon Zrinjevac
lm(45.8100,15.9781,(x,y)=>{let s=`<ellipse cx="${x}" cy="${y}" rx="15" ry="5" fill="#cfc7b4"/><ellipse cx="${x}" cy="${y-2}" rx="13" ry="4" fill="#e9e2cf"/>`;
  for(const dx of[-11,-5.5,0,5.5,11])s+=`<rect x="${x+dx-.7}" y="${y-16}" width="1.4" height="14" fill="#efe4c6"/>`;
  s+=`<path d="M${x-15},${y-16} q15,-16 30,0z" fill="#5b8a76"/><rect x="${x-15}" y="${y-17}" width="30" height="2" fill="#d8b45a"/><circle cx="${x}" cy="${y-25}" r="1.6" fill="#d8b45a"/><circle cx="${x}" cy="${y-8}" r="14" fill="url(#warm)"/>`;return s},'Glazbeni paviljon',2);
// HAZU palača
lm(45.8094,15.97665,(x,y)=>box(x-16,y-20,x+16,y,20,'#8d7d63','#d8c49c',{win:.5}),'');
// Umjetnički paviljon
lm(45.8067,15.97815,(x,y)=>{let s=box(x-34,y-18,x+34,y,18,'#b89a4c','#ecc65c');
  for(let i=0;i<6;i++)s+=`<rect x="${x-26+i*10}" y="${y-13}" width="3" height="10" rx="1.5" fill="#ffe3a0"/>`;
  s+=`<path d="M${x-12},${y-18} q12,-20 24,0z" fill="#86a9ae"/><rect x="${x-12}" y="${y-19}" width="24" height="2" fill="#c9a447"/>`;return s},'Umjetnički paviljon',2);
// Ledeni park
{const[x,y]=P(45.8059,15.9781);let s=`<ellipse cx="${x}" cy="${y}" rx="48" ry="17" fill="#cfe9f2" opacity=".2"/><path d="M${x-44},${y} a22,14 0 1,0 44,0 a22,14 0 1,0 -44,0 M${x},${y} a22,14 0 1,0 44,0 a22,14 0 1,0 -44,0" fill="url(#ice)" stroke="#ffffff" stroke-width="1.6" opacity=".92" fill-rule="nonzero"/>`;
  s+=`<ellipse cx="${x}" cy="${y}" rx="6" ry="2.6" fill="#5e8fa0"/><rect x="${x-1}" y="${y-12}" width="2" height="11" fill="#41564b"/><circle cx="${x}" cy="${y-13}" r="2" fill="#41564b"/>`;
  const sk=['#e0465a','#2f5fa8','#ffc65c','#7a4a2a','#b48cff'];for(let i=0;i<18;i++){const t=rnd()*6.283,side=i%2?1:-1,cx2=x+side*22+Math.cos(t)*18,cy2=y+Math.sin(t)*11;s+=`<rect x="${f(cx2-.9)}" y="${f(cy2-4)}" width="1.8" height="4" fill="${sk[i%5]}"/><circle cx="${f(cx2)}" cy="${f(cy2-5)}" r="1" fill="#f3d6c0"/>`}
  add(y+17,`<g data-id="tomislav">${s}</g>`);LM.push([x,y+26,'Klizalište'])}
// Glavni kolodvor
lm(45.80445,15.97845,(x,y)=>{let s=box(x-80,y-16,x+80,y,16,'#a89770','#dccb9c',{win:.45});s+=box(x-16,y-18,x+16,y+2,22,'#b3a27a','#e6d6a8');s+=`<polygon points="${x-16},${y-20} ${x+16},${y-20} ${x},${y-28}" fill="#c4b287"/>`;for(let i=0;i<4;i++)s+=`<rect x="${x-12+i*7}" y="${y-14}" width="2.4" height="14" fill="#f4e8c4"/>`;return s},'Glavni kolodvor',2);
// Hotel Esplanade (secesija, 1925.): krem pročelje, mansardni krov, natpis
lm(45.8044,15.9764,(x,y)=>{let s=`<ellipse cx="${x}" cy="${y+2}" rx="42" ry="7" fill="#000" opacity=".3"/>`;
  s+=box(x-34,y-16,x+34,y,30,'#a8987a','#e6d6b0',{win:.6});
  for(const dx of[-34,22])s+=box(x+dx,y-17,x+dx+12,y+1.5,33,'#b3a382','#efdfb8',{win:.6});
  s+=`<polygon points="${x-35},${y-30} ${x+35},${y-30} ${x+31},${y-39} ${x-31},${y-39}" fill="#5f8072"/><rect x="${x-31}" y="${y-40}" width="62" height="1.4" fill="#e9f1ec"/>`;
  for(let i=0;i<7;i++)s+=`<rect x="${x-26+i*8.3}" y="${y-36.5}" width="3" height="3.4" rx="1.5" fill="#ffd27a" opacity=".85"/>`;
  for(const dx of[-28,28])s+=`<polygon points="${x+dx-6},${y-33} ${x+dx+6},${y-33} ${x+dx},${y-42}" fill="#5f8072"/><path d="M${x+dx-5},${y-38.5} L${x+dx},${y-42} L${x+dx+5},${y-38.5}" fill="none" stroke="#e9f1ec" stroke-width="1"/>`;
  s+=`<rect x="${x-9}" y="${y-8}" width="18" height="8" fill="#ffcf7a"/><path d="M${x-12},${y-8} h24 l-3,-3 h-18z" fill="#6b2a2a"/>`;
  s+=`<text x="${x}" y="${y-24.5}" text-anchor="middle" font-family="Young Serif,serif" font-size="5.2" letter-spacing=".8" fill="#ffd34d">ESPLANADE</text>`;
  s+=`<circle cx="${x}" cy="${y-4}" r="18" fill="url(#warm)"/>`;return s},'Esplanade',2);
// HNK
lm(45.8099,15.9701,(x,y)=>{let s=box(x-26,y-26,x+26,y,22,'#b48a33','#e6b450',{win:.5});s+=box(x-12,y-6,x+12,y+3,24,'#c39a3e','#f0c464');s+=`<polygon points="${x-13},${y-21} ${x+13},${y-21} ${x},${y-29}" fill="#d9ad4c"/>`;
  for(let i=0;i<4;i++)s+=`<rect x="${x-9+i*6}" y="${y-18}" width="2" height="18" fill="#fff1c9"/>`;s+=`<path d="M${x-14},${y-26} q14,-18 28,0z" fill="#6f9a8e"/>`;return s},'HNK',3);
// Hrvatski državni arhiv s projekcijama
lm(45.80665,15.9696,(x,y)=>{let s=box(x-22,y-24,x+22,y,24,'#6d6253','url(#proj)');s+=`<rect x="${x-22}" y="${y-24}" width="44" height="24" fill="#000" opacity=".15"/>`;for(let i=0;i<5;i++)s+=`<rect x="${x-18+i*8}" y="${y-19}" width="3" height="12" rx="1.5" fill="#fff" opacity=".55"/>`;
  s+=`<path d="M${x-10},${y-24} q10,-14 20,0z" fill="#8fd3ff" opacity=".8"/>`;return s},'Državni arhiv',2);
// Kvaternikov trg – kip i bor već postoje
S.sort((a,b)=>a[0]-b[0]);
g+=S.map(a=>a[1]).join('');
// ---------- živi detalji (SMIL animacije; uz smanjeno kretanje sve stoji) ----------
{const MOV=!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const D=a=>'M'+a.map(p=>p.map(f).join(',')).join(' L');
 const len=a=>{const c=[0];for(let i=1;i<a.length;i++)c.push(c[i-1]+Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]));return c};
 const at=(a,c,t)=>{const s=t*c[c.length-1];let i=1;while(i<c.length-1&&c[i]<s)i++;const u=(s-c[i-1])/((c[i]-c[i-1])||1);return[a[i-1][0]+(a[i][0]-a[i-1][0])*u,a[i-1][1]+(a[i][1]-a[i-1][1])*u]};
 const kt=a=>a.map(v=>v.toFixed(4)).join(';');
 let s='<g class="live" pointer-events="none">';
 // nažigač plinskih lampi na Gornjem gradu: obilazi lampe, zastane kod svake i upali je; u zoru se ugase
 {const R=[[45.8152,15.9760],[45.8158,15.9752],[45.8161,15.9742],[45.8166,15.9729],[45.8159,15.9720],[45.8150,15.9726],[45.8147,15.9740]].map(a=>P(...a)),c=len(R),Lt=c[c.length-1];
  const n=7,v=11,stop=1.6,walk=Lt/v,T=Math.ceil(walk+n*stop+16),kp=[0],kT=[0];let t=0,lit=[];
  for(let i=0;i<n;i++){const p=(i+.5)/n;t+=(p-kp[kp.length-1])*walk;kp.push(p);kT.push(t/T);t+=stop;kp.push(p);kT.push(t/T);lit.push((t-stop/2)/T)}
  t+=(1-kp[kp.length-1])*walk;kp.push(1);kT.push(t/T);const tEnd=t/T;kp.push(1);kT.push(1);
  s+=`<path d="${D(R)}" fill="none" stroke="#3d6a5b" stroke-width="2" stroke-dasharray="1 3" stroke-linecap="round" opacity=".7"/>`;
  for(let i=0;i<n;i++){const[x0,y0]=at(R,c,(i+.5)/n),x=x0+4,y=y0-2,tl=lit[i];
   const fade=MOV?`<animate attributeName="opacity" dur="${T}s" repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;${tl.toFixed(4)};${(tl+.006).toFixed(4)};.9;.96;1"/>`:'';
   s+=`<g transform="translate(${f(x)},${f(y)}) scale(1.5)"><line x1="0" y1="0" x2="0" y2="-9" stroke="#55665f" stroke-width="1"/><polygon points="-2.2,-12.6 2.2,-12.6 1.6,-8.8 -1.6,-8.8" fill="#24342f" stroke="#8a9a92" stroke-width=".5"/><polygon points="-2.4,-12.6 2.4,-12.6 0,-14.4" fill="#55665f"/>`+
     `<g opacity="${MOV?0:1}">${fade}<circle cx="0" cy="-10.7" r="10" fill="url(#warm)"/><polygon points="-1.6,-12.2 1.6,-12.2 1.2,-9.2 -1.2,-9.2" fill="#ffe6a8"/></g></g>`}
  const man=`<ellipse cx="0" cy="0" rx="2.6" ry=".9" fill="#000" opacity=".35"/><path d="M-1.7,0 L-1.3,-5.2 L1.3,-5.2 L1.7,0z" fill="#26313a"/><circle cx="0" cy="-6.4" r="1.3" fill="#f0d2b4"/><rect x="-1.6" y="-8.6" width="3.2" height="1.6" fill="#141a1f"/><rect x="-2.3" y="-7.2" width="4.6" height=".5" fill="#141a1f"/><line x1="1.2" y1="-4" x2="4.6" y2="-12" stroke="#7a5a3a" stroke-width=".6"/><circle cx="4.6" cy="-12.3" r=".9" fill="#ffd34d"/>`;
  s+=MOV?`<g><g transform="scale(1.5)">${man}</g><animateMotion dur="${T}s" repeatCount="indefinite" calcMode="linear" keyPoints="${kt(kp)}" keyTimes="${kt(kT)}" path="${D(R)}"/><animate attributeName="opacity" dur="${T}s" repeatCount="indefinite" values="1;1;0;0;1" keyTimes="0;${tEnd.toFixed(4)};${(tEnd+.02).toFixed(4)};.98;1"/></g>`
     :`<g transform="translate(${f(R[6][0])},${f(R[6][1])}) scale(1.5)">${man}</g>`;}
 // uspinjača: čeka dolje, vozi gore, čeka gore, vraća se
 {const[a,b,c2,d]=FUN,cab=`<g transform="rotate(-35)"><rect x="-6" y="-4.5" width="12" height="8" rx="1.2" fill="#d23c3c"/><rect x="-6" y="1.5" width="12" height="1.4" fill="#f2e8c8"/><rect x="-4.4" y="-3.3" width="3.4" height="2.8" fill="#ffd27a"/><rect x="1" y="-3.3" width="3.4" height="2.8" fill="#ffd27a"/></g>`;
  s+=MOV?`<g>${cab}<animateMotion dur="16s" repeatCount="indefinite" calcMode="spline" keyPoints="0;0;1;1;0" keyTimes="0;.18;.5;.68;1" keySplines="0 0 1 1;.45 0 .55 1;0 0 1 1;.45 0 .55 1" path="M${f(a)},${f(b-3)} L${f(c2)},${f(d-3)}"/></g>`
     :`<g transform="translate(${f((a+c2)/2)},${f((b+d)/2-3)})">${cab}</g>`}
 // Grički top: svaki dan u podne – ovdje bljesak i oblačić dima s Lotrščaka svakih 40 s
 {const[x0,y0]=P(45.8144,15.9733),x=x0-10,y=y0-44;
  if(MOV)s+=`<circle cx="${f(x)}" cy="${f(y)}" r="3" fill="#ffd34d" opacity="0"><animate attributeName="opacity" dur="40s" begin="6s" repeatCount="indefinite" values="0;1;0;0" keyTimes="0;.005;.02;1"/></circle>`+
   [0,1,2].map(i=>`<circle cx="${f(x-3-i*3)}" cy="${f(y-i*2)}" r="2" fill="#e8ece9" opacity="0"><animate attributeName="r" dur="40s" begin="${6+i*.15}s" repeatCount="indefinite" values="2;2;${7+i*2};${9+i*2}" keyTimes="0;.004;.08;1"/><animate attributeName="opacity" dur="40s" begin="${6+i*.15}s" repeatCount="indefinite" values="0;.75;0;0" keyTimes="0;.006;.12;1"/><animate attributeName="cy" dur="40s" begin="${6+i*.15}s" repeatCount="indefinite" values="${f(y-i*2)};${f(y-i*2)};${f(y-i*2-10)};${f(y-i*2-10)}" keyTimes="0;.004;.12;1"/></circle>`).join('')}
 // klizači na Ledenom parku
 {const[x,y]=P(45.8059,15.9781),sk=['#e0465a','#2f5fa8','#ffc65c','#b48cff','#7df0c8','#ffffff'];
  for(let i=0;i<6;i++){const side=i%2?1:-1,cx=x+side*22,rx=15-(i>>1)*2.5,ry=8.5-(i>>1)*1.4,dir=i%4<2?1:0;
   const p=`M${f(cx-rx)},${f(y)} a${rx},${ry} 0 1,${dir} ${f(2*rx)},0 a${rx},${ry} 0 1,${dir} ${f(-2*rx)},0`;
   const fig=`<rect x="-.9" y="-4" width="1.8" height="4" fill="${sk[i]}"/><circle cy="-5" r="1" fill="#f3d6c0"/>`;
   s+=MOV?`<g>${fig}<animateMotion dur="${9+i*1.3}s" begin="-${i*1.7}s" repeatCount="indefinite" path="${p}"/></g>`:''}}
 // Veseli božićni tramvaj (ZET) s lampicama
 {const R=TRAM.map(a=>P(...a)),c=len(R),T=Math.round(c[c.length-1]/42),cols=['#e0465a','#ffc65c','#7df0c8','#8fd3ff'];
  let tr=`<ellipse cx="17" cy="0" rx="9" ry="5" fill="url(#warm)"/><rect x="-15" y="-4.2" width="30" height="8.4" rx="3" fill="#000" opacity=".35" transform="translate(1,1.5)"/><rect x="-15" y="-4.2" width="30" height="8.4" rx="3" fill="#2563b8"/><rect x="-13" y="-2.2" width="26" height="4.4" rx="1.5" fill="#e9eef0"/><line x1="0" y1="-4.2" x2="0" y2="4.2" stroke="#173f7a" stroke-width=".8"/>`;
  for(let i=0;i<9;i++)for(const yy of[-4.2,4.2])tr+=`<circle class="tl" style="animation-delay:${((i*.41+(yy>0?.7:0))%2).toFixed(2)}s" cx="${f(-13+i*3.25)}" cy="${yy}" r="1.1" fill="${cols[(i+(yy>0?2:0))%4]}"/>`;
  tr+=`<path d="M-4,0 l3,-1.8 v3.6z M6,0 l-2.4,-1.6 v3.2z" fill="#1f6b4c"/><circle cx="-1" cy="0" r=".7" fill="#ffd34d"/><circle cx="15" cy="-2.4" r=".9" fill="#fff6d8"/><circle cx="15" cy="2.4" r=".9" fill="#fff6d8"/>`;
  s+=MOV?`<g>${tr}<animateMotion dur="${T}s" repeatCount="indefinite" rotate="auto" path="${D(R)}"/></g>`
     :`<g transform="translate(${f(R[3][0])},${f(R[3][1]-20)}) rotate(90)">${tr}</g>`}
 g+=s+'</g>'}
// nazivi
// nazivi ulica: na sredini najduljeg odsječka, položeni uz ulicu (uvijek uspravno čitljivo)
for(const s of ST){const q=s[1].map(a=>P(...a));let bi=0,bl=0;
  for(let i=0;i<q.length-1;i++){const l=Math.hypot(q[i+1][0]-q[i][0],q[i+1][1]-q[i][1]);if(l>bl){bl=l;bi=i}}
  const[ax,ay]=q[bi],[bx,by]=q[bi+1];let ang=Math.atan2(by-ay,bx-ax)*180/Math.PI;if(ang>90)ang-=180;if(ang<-90)ang+=180;
  const t=s[4]??.5,x=ax+(bx-ax)*t,y=ay+(by-ay)*t;
  g+=`<text class="sname" x="${f(x)}" y="${f(y)}" dy=".35em" text-anchor="middle" transform="rotate(${f(ang)} ${f(x)} ${f(y)})">${s[0]}</text>`}
for(const[x,y,n]of LM)if(n)g+=`<text class="lmname" x="${f(x)}" y="${f(y+8)}" text-anchor="middle">${n}</text>`;
const AREA=[['Gornji grad',45.8182,15.9722],['Kaptol',45.8186,15.9806],['Donji grad',45.8098,15.9738],['Zelena potkova',45.8030,15.9712]];
for(const a of AREA){const[x,y]=P(a[1],a[2]);g+=`<text class="area" x="${x}" y="${y}" text-anchor="middle">${a[0]}</text>`}
g+=`<g id="bulbs"></g>`;
svg.innerHTML=g;

// stanje
const on=new Set(Object.keys(CATS));let day=null,day2=null,mode='all',sel=null,q='';
// odabrani dani: day (početak) .. day2 (kraj, ili isti dan)
const addD=(d,n)=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()+n);return iso(x)};
const days=()=>{if(!day)return[];const r=[];for(let d=day;d<=(day2||day);d=addD(d,1))r.push(d);return r};
const rangeTxt=()=>!day?'':!day2||day2==day?fmt(day):day.slice(5,7)==day2.slice(5,7)?`${+day.slice(8)}. – ${fmt(day2)}`:`${fmt(day)} – ${fmt(day2)}`;
const today=iso(NOW),todayIn=today>='2026-11-25'&&today<='2027-01-10'?today:'2026-11-28';
const dIn=document.getElementById('date');
function evOn(l,d){
  const r=l.e.filter(e=>e[1]?(d>=e[0]&&d<=e[1]):e[0]==d);
  if(l.wk&&d>='2026-11-28'&&d<='2027-01-07'){const w=new Date(d).getDay();if(l.wk[w])r.push(['','',l.wk[w][0],l.wk[w][1]]);}
  return r;
}
function visible(){
  return L.filter(l=>on.has(l.c)&&(!day||days().some(d=>evOn(l,d).length))&&(!q||(l.n+' '+l.w+' '+l.e.map(e=>e[3]).join(' ')+' '+(l.g||[]).map(r=>r[0]).join(' ')).toLowerCase().includes(q)));
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tkey=t=>t=='podne'?'12:00':/^\d/.test(t)?t.padStart(5,'0'):'99'+t;
function fmt(d){const[y,m,dd]=d.split('-');return `${+dd}. ${+m}.`}
let lastK=0;
let lastV=[];
function renderMap(v=visible()){
  lastV=v;const ids=new Set(v.map(l=>l.id)),K=vb.w/(svg.clientWidth||800);lastK=K;
  let b='';
  for(const l of L){
    const[x,y]=P(l.la,l.lo),act=ids.has(l.id),s=sel==l.id,col=CATS[l.c].c;
    b+=`<g data-id="${l.id}" style="cursor:pointer;opacity:${act?1:.12};pointer-events:${act?"auto":"none"}" tabindex="${act?0:-1}" role="button" aria-label="${esc(l.n)}"><title>${esc(l.n)}</title>`;
    if(act)b+=`<circle class="glow" cx="${x}" cy="${y}" r="${(s?46:30)*K}" fill="url(#halo)"/>`;
    b+=`<circle class="bulb" cx="${x}" cy="${y}" r="${(s?9:6.5)*K}" fill="${col}" stroke="${s?'#fff':'#0a1d17'}" stroke-width="${2*K}"/>`;
    b+=`<circle cx="${x}" cy="${y}" r="${16*K}" fill="transparent"/></g>`;
  }
  // oznake samo za aktivne, s jednostavnim izbjegavanjem preklapanja
  // nazivi znamenitosti (vidljivi na bližem zumu) su prepreke za oznake lokacija
  const placed=K>1.05?[]:LM.filter(m=>m[2]).map(([lx,ly,n])=>{const w=n.length*6.2*K;return[lx-w/2,ly+8*K-10*K,lx+w/2,ly+8*K+3*K]});
  for(const l of v){const[x,y]=P(l.la,l.lo);const t=l.n.split(' – ')[0];const w=t.length*7*K;
    let ok=null;for(const[dx,dy,a]of[[12*K,5*K,'start'],[-12*K,5*K,'end'],[0,-14*K,'middle'],[0,22*K,'middle']]){
      const x0=a=='start'?x+dx:a=='end'?x+dx-w:x-w/2,y0=y+dy-12*K,box=[x0,y0,x0+w,y0+16*K];
      if(!placed.some(p=>box[0]<p[2]&&box[2]>p[0]&&box[1]<p[3]&&box[3]>p[1])&&!L.some(o=>{const[ox,oy]=P(o.la,o.lo);return ox>box[0]-6*K&&ox<box[2]+6*K&&oy>box[1]-6*K&&oy<box[3]+6*K})){ok=[x+dx,y+dy,a,box];break}}
    if(ok||sel==l.id){if(!ok)ok=[x+12*K,y+5*K,'start',[0,0,0,0]];placed.push(ok[3]);b+=`<text class="lbl" x="${ok[0]}" y="${ok[1]}" text-anchor="${ok[2]}" data-zoomlbl>${esc(t)}</text>`}}
  document.getElementById('bulbs').innerHTML=b;
  scaleLabels();edges();
}
// strelice uz rub karte za aktivne lokacije koje su izvan prikaza (npr. Kvatrić)
function edges(){const box=document.getElementById('edges'),cw=svg.clientWidth,ch=svg.clientHeight;if(!cw)return;
  const cx=vb.x+vb.w/2,cy=vb.y+vb.h/2,pad=8*vb.w/cw,used=[];let h='';
  for(const l of lastV){const[x,y]=P(l.la,l.lo);if(x>vb.x+pad&&x<vb.x+vb.w-pad&&y>vb.y+pad&&y<vb.y+vb.h-pad)continue;
    const dx=x-cx,dy=y-cy,s=Math.min(Math.abs((vb.w/2)/(dx||1e-9)),Math.abs((vb.h/2)/(dy||1e-9)));
    let px=(cx+dx*s-vb.x)/vb.w*cw,py=(cy+dy*s-vb.y)/vb.h*ch;px=Math.max(70,Math.min(cw-70,px));py=Math.max(70,Math.min(ch-26,py));
    if(used.some(u=>Math.abs(u[0]-px)<120&&Math.abs(u[1]-py)<34))continue;used.push([px,py]);
    const ang=Math.atan2(dy,dx)*180/Math.PI,nm=l.n.includes(' – ')?l.n.split(' – ')[1]:l.n;
    h+=`<button class="edge" data-id="${l.id}" style="left:${px}px;top:${py}px" title="${esc(l.n)}"><i style="background:${CATS[l.c].c}"></i>${esc(nm)}<b style="transform:rotate(${ang.toFixed(0)}deg)">➜</b></button>`}
  box.innerHTML=h}
function render(){
  const v=visible();renderMap(v);
  const hint=(day||on.size<Object.keys(CATS).length||q)&&v.length<L.length?`<li class="lhint"><span>Prikazano ${v.length} od ${L.length} lokacija${day?' za '+rangeTxt():''}</span><button id="showall">Prikaži sve</button></li>`:'';
  document.getElementById('list').innerHTML=hint+(v.length?v.map(l=>{
    let ev=l.w;
    if(day&&!day2)ev=evOn(l,day).map(e=>`${e[2]?e[2]+' ':''}${e[3]}`).join(' · ');
    else if(day){const ds=days(),one=ds.flatMap(d=>evOn(l,d).filter(e=>!e[4]&&!(e[0]==='')).map(e=>`${fmt(d)} ${e[2]?e[2]+' ':''}${e[3]}`));
      ev=one.length?one.slice(0,3).join(' · ')+(one.length>3?` · +${one.length-3}`:''):[...new Set(ds.flatMap(d=>evOn(l,d).map(e=>(e[2]&&e[0]===''?e[2]+' ':'')+e[3])))].join(' · ')}
    return `<li><button data-id="${l.id}"><span class="dot" style="background:${CATS[l.c].c}"></span><span><b>${esc(l.n)}</b>${l.g?'<span class="tag">cjenik</span>':''}<small>${esc(ev)}</small></span></button></li>`}).join('')
    :'<li class="mut" style="padding:10px 0">Nema lokacija za odabrane filtre.</li>');
  // Program: neovisno o filtrima karte – svi događaji za odabrane dane
  const out=document.getElementById('dayout');
  if(day){const multi=day2&&day2!=day,pv=L.filter(l=>days().some(d=>evOn(l,d).length));let h='';
    for(const d of days()){const sp=pv.flatMap(l=>evOn(l,d).filter(e=>!e[4]).map(e=>[e[2]||'tijekom dana',e[3],l.n,l.id])).sort((a,b)=>tkey(a[0]).localeCompare(tkey(b[0])));
      if(multi&&sp.length)h+=`<div class="dhead">${['Nedjelja','Ponedjeljak','Utorak','Srijeda','Četvrtak','Petak','Subota'][new Date(d+'T12:00').getDay()]}, ${fmt(d)}${d==today?'<span class="today">danas</span>':''}</div>`;
      h+=sp.map(e=>`<button class="ev" data-id="${e[3]}"><time>${esc(e[0])}</time><span>${esc(e[1])}<small>${esc(e[2])} ›</small></span></button>`).join('')}
    const allday=pv.filter(l=>days().some(d=>evOn(l,d).some(e=>e[4])));
    out.innerHTML=`<p class="psum"><b>${rangeTxt()}</b>${!multi&&day==today?'<span class="today">danas</span>':''} · ${pv.length} aktivnih lokacija</p>`+(h||'<p class="mut">Nema događanja s točnim satom.</p>')+
      (allday.length?`<div class="dhead">Otvoreno cijeli dan</div><div class="allday">${allday.map(l=>`<button data-id="${l.id}"><i style="background:${CATS[l.c].c}"></i>${esc(l.n.split(' – ')[0])}</button>`).join('')}</div>`:'')}
  else out.innerHTML='<p class="mut">Odaberi <b>Danas</b>, <b>Vikend</b>, <b>Tjedan</b> ili datum gore i ovdje se pojavi program po satima.</p>';
  document.getElementById('chips').innerHTML=Object.entries(CATS).map(([k,c])=>`<button class="chip" data-cat="${k}" aria-pressed="${on.has(k)}"><i style="background:${c.c}"></i>${c.n}</button>`).join('');
  for(const b of document.querySelectorAll('.seg [data-mode]'))b.setAttribute('aria-pressed',b.dataset.mode==mode);
}
function menu(g){return `<table class="menu">${g.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>`}
document.getElementById('gastro').innerHTML=L.filter(l=>l.g).map(l=>`<details class="gz"><summary>${esc(l.n)} <span class="mut" style="font:14px Figtree,sans-serif">${l.g.length} stavki</span></summary>${menu(l.g)}</details>`).join('');
function show(id){
  const jump=tab!='karta';if(jump)setTab('karta',{hash:false});
  ensureFit();
  sel=id;const l=L.find(x=>x.id==id),d=document.getElementById('detail');
  const evs=l.e.filter(e=>!e[4]).sort((a,b)=>a[0].localeCompare(b[0]));
  const runs=l.e.filter(e=>e[4]);
  d.hidden=false;
  const maps=`https://www.google.com/maps/dir/?api=1&destination=${l.la},${l.lo}&travelmode=walking`;
  d.innerHTML=`<div class="grab" aria-hidden="true"></div><button class="close" aria-label="Zatvori">×</button><span class="dot" style="display:inline-block;background:${CATS[l.c].c}"></span> <span class="meta">${CATS[l.c].n}</span><h2>${esc(l.n)}</h2><p>${esc(l.w)}</p>`+
   `<div class="acts"><a href="${maps}" target="_blank" rel="noopener">Upute do lokacije ↗</a><button class="share">Podijeli</button></div>`+
   (runs.length?`<p class="meta">${runs.map(e=>`${esc(e[3])}: ${fmt(e[0])} – ${fmt(e[1])}`).join('<br>')}</p>`:'')+
   (l.wk?`<p class="meta">${Object.values(l.wk).map(w=>esc(w[1])+' ('+esc(w[0])+')').join(' · ')}</p>`:'')+
   (evs.length?evs.map(e=>`<div class="ev"><time>${fmt(e[0])}</time><span>${e[2]?'<b>'+esc(e[2])+'</b> ':''}${esc(e[3])}</span></div>`).join(''):'')+
   (l.g?`<h3 style="font-size:19px;margin-top:14px">Cjenik</h3>`+menu(l.g)+`<button class="tocij">Sve cijene ›</button>`:'');
  render();
  const[x,y]=P(l.la,l.lo),mob=matchMedia('(max-width:900px)').matches;
  if(mob){vb.x=x-vb.w/2;vb.y=y-vb.h*.28;setVB();document.getElementById('mapbox').scrollIntoView({behavior:jump?'auto':'smooth',block:'start'})}
  else if(x<vb.x||x>vb.x+vb.w||y<vb.y||y>vb.y+vb.h){vb.x=x-vb.w/2;vb.y=y-vb.h/2;setVB()}
  if(location.hash.slice(1)!==id)history.replaceState(null,'','#'+id);
  if(!mob)d.scrollIntoView({block:'nearest'});
  d.querySelector('.close').focus({preventScroll:true});
}
// tabovi: Karta / Program / Cijene (#program i #cijene u adresi)
const TABS=['karta','program','cijene'];let tab='karta';
// karta skrivena pri učitavanju nema veličinu: namjesti prikaz čim postane vidljiva
function ensureFit(){if(!fit.done&&svg.clientWidth&&svg.clientHeight){fit();fit.done=1;renderMap()}}
function setTab(t,o={}){tab=t;document.body.dataset.tab=t;
  for(const b of document.querySelectorAll('.tabs [data-tab]'))b.setAttribute('aria-selected',b.dataset.tab==t);
  for(const p of document.querySelectorAll('[data-pane]'))p.hidden=!p.dataset.pane.split(' ').includes(t);
  if(t=='karta')ensureFit();
  if(t!='karta'&&sel){sel=null;document.getElementById('detail').hidden=true;renderMap()}
  if(o.hash!==false){const h=t=='karta'?'':'#'+t;if(location.hash!=h)history.replaceState(null,'',location.pathname+location.search+h)}
  if(o.scroll){const tb=document.querySelector('.toolbar'),y=tb.getBoundingClientRect().top+scrollY-8;if(scrollY>y||matchMedia('(max-width:900px)').matches)scrollTo({top:Math.max(0,y),behavior:'smooth'})}}
document.querySelector('.tabs').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)setTab(b.dataset.tab,{scroll:true})});
document.getElementById('dayout').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)show(b.dataset.id)});
function hide(){const d=document.getElementById('detail');if(d.hidden)return;sel=null;d.hidden=true;history.replaceState(null,'',location.pathname+location.search);render()}
// pan/zoom
const vb={x:0,y:0,w:W,h:H};
let rq=0;function setVB(){svg.setAttribute('viewBox',`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);if(!rq)rq=requestAnimationFrame(()=>{rq=0;if(!window.__r)return;if(Math.abs(vb.w/(svg.clientWidth||800)-lastK)>1e-6)renderMap();else edges()})}
function scaleLabels(){const k=vb.w/(svg.clientWidth||800);svg.style.setProperty('--k',k);
  for(const t of svg.querySelectorAll('.lbl,.sname,.area,.lmname'))t.style.fontSize=(t.classList.contains('area')?16:t.classList.contains('sname')?11:t.classList.contains('lmname')?11:13)*k+'px';
  for(const t of svg.querySelectorAll('.lmname')){t.style.strokeWidth=3*k+'px';t.style.display=k>1.05?'none':''}
  for(const t of svg.querySelectorAll('.lbl'))t.style.strokeWidth=4*k+'px';}
function zoom(f,cx=vb.x+vb.w/2,cy=vb.y+vb.h/2){const nw=Math.min(W*1.4,Math.max(160,vb.w*f));const r=nw/vb.w;vb.x=cx-(cx-vb.x)*r;vb.y=cy-(cy-vb.y)*r;vb.w=nw;vb.h*=r;setVB()}
function fit(){if(!svg.clientWidth||!svg.clientHeight)return;const a=svg.clientWidth/svg.clientHeight;
  // centar na jezgru (Gornji grad – Tomislavac)
  const narrow=a<1;
  const[x1,y1]=narrow?P(45.8170,15.9690):P(45.8192,15.9640),[x2,y2]=narrow?P(45.8050,15.9835):P(45.8035,15.9870);let w=x2-x1,h=y2-y1;
  if(w/h<a)w=h*a;else h=w/a;vb.x=(x1+x2-w)/2;vb.y=(y1+y2-h)/2;vb.w=w;vb.h=h;setVB()}
const pt=e=>{const r=svg.getBoundingClientRect();return[vb.x+(e.clientX-r.left)/r.width*vb.w,vb.y+(e.clientY-r.top)/r.height*vb.h]};
svg.addEventListener('wheel',e=>{e.preventDefault();const dy=e.deltaMode?e.deltaY*40:e.deltaY;zoom(Math.exp(Math.max(-1,Math.min(1,dy*.0025))),...pt(e))},{passive:false});
const ptrs=new Map();let last=null,moved=0,pinch=0;
svg.addEventListener('pointerdown',e=>{svg.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);last=[e.clientX,e.clientY];moved=0;svg.classList.add('drag')});
svg.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);const r=svg.getBoundingClientRect();
  if(ptrs.size==2){const[a,b]=[...ptrs.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(pinch/d,...pt({clientX:(a[0]+b[0])/2,clientY:(a[1]+b[1])/2}));pinch=d;moved=99;return}
  const dx=e.clientX-last[0],dy=e.clientY-last[1];moved+=Math.abs(dx)+Math.abs(dy);vb.x-=dx/r.width*vb.w;vb.y-=dy/r.height*vb.h;last=[e.clientX,e.clientY];setVB()});
const up=e=>{ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=0;if(!ptrs.size)svg.classList.remove('drag');
  if(e.type=='pointerup'&&moved<6){const t=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-id]');if(t)show(t.dataset.id)}};
svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
svg.addEventListener('keydown',e=>{const t=e.target.closest('[data-id]');if(t&&(e.key=='Enter'||e.key==' ')){e.preventDefault();show(t.dataset.id)}});
document.getElementById('edges').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)show(b.dataset.id)});
document.getElementById('zin').onclick=()=>zoom(1/1.4);document.getElementById('zout').onclick=()=>zoom(1.4);document.getElementById('zre').onclick=fit;
// kontrole
document.getElementById('chips').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;const k=b.dataset.cat,all=on.size==Object.keys(CATS).length;
  if(all){on.clear();on.add(k)}else if(on.has(k)){on.delete(k);if(!on.size)Object.keys(CATS).forEach(c=>on.add(c))}else on.add(k);render()});
document.getElementById('list').addEventListener('click',e=>{if(e.target.closest('#showall')){day=day2=null;mode='all';dIn.value='';q='';document.getElementById('search').value='';Object.keys(CATS).forEach(c=>on.add(c));render();return}const b=e.target.closest('[data-id]');if(b)show(b.dataset.id)});
// napomena o shematskom prikazu nestaje nakon prvog dodira karte ili 8 s
{const n=document.querySelector('.note'),go=()=>n.classList.add('gone');svg.addEventListener('pointerdown',go,{once:true});svg.addEventListener('wheel',go,{once:true});setTimeout(go,8000)}
document.getElementById('detail').addEventListener('click',async e=>{
  if(e.target.closest('.close'))hide();
  if(e.target.closest('.tocij')){setTab('cijene',{scroll:true});return}
  const sb=e.target.closest('.share');if(sb){const l=L.find(x=>x.id==sel),url=location.href;
    try{if(navigator.share)await navigator.share({title:l.n,text:'Advent u Zagrebu: '+l.n,url});else{await navigator.clipboard.writeText(url);sb.textContent='Poveznica kopirana ✓'}}catch(err){}}
});
addEventListener('keydown',e=>{if(e.key=='Escape')hide()});
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(TABS.includes(id))setTab(id,{hash:false});else if(L.some(l=>l.id==id))show(id);else{setTab('karta',{hash:false});hide()}});
document.getElementById('search').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();render()});
const setDay=d=>{day=d;day2=null;mode=!d?'all':d==todayIn?'today':null;dIn.value=d||'';render()};
dIn.addEventListener('change',()=>setDay(dIn.value||null));
const step=n=>{const d=new Date(day||today);d.setDate(d.getDate()+n);setDay(iso(d))};
document.getElementById('prev').onclick=()=>step(-1);document.getElementById('next').onclick=()=>step(1);
// predefinirani rasponi (računaju se od danas; izvan sezone od 28. 11.)
const clampD=d=>d<'2026-11-25'?'2026-11-25':d>'2027-01-10'?'2027-01-10':d;
function setMode(m){const t=todayIn,wd=new Date(t+'T12:00').getDay();
  if(m=='all'){setDay(null);return}
  if(m=='today'){setDay(t);return}
  let a=t,b=t;
  if(m=='3')b=addD(t,2);
  if(m=='wknd'){if(wd==0){a=b=t}else if(wd==6){b=addD(t,1)}else{a=addD(t,6-wd);b=addD(a,1)}}
  if(m=='week')b=addD(t,wd==0?0:7-wd);
  day=clampD(a);day2=clampD(b);mode=m;dIn.value=day;render()}
document.querySelector('.seg').addEventListener('click',e=>{const b=e.target.closest('[data-mode]');if(b)setMode(b.dataset.mode)});
if(svg.clientWidth&&svg.clientHeight){fit();fit.done=1}
new ResizeObserver(()=>{if(!svg.clientWidth||!svg.clientHeight)return;if(!fit.done){fit();fit.done=1}else{vb.h=vb.w*svg.clientHeight/svg.clientWidth;setVB()}}).observe(svg);
// girlanda
{const gs=document.getElementById('garland');const draw=()=>{const W2=gs.clientWidth,n=Math.max(8,Math.round(W2/56));const cols=['#ffc65c','#e0465a','#7df0c8','#8fd3ff','#ffc65c'];
 let d=`<path d="M0,8 ${Array.from({length:n},(_,i)=>{const x0=i*W2/n,x1=(i+1)*W2/n;return `Q${(x0+x1)/2},34 ${x1},8`}).join(' ')}" fill="none" stroke="#2f5d4f" stroke-width="2"/>`;
 for(let i=0;i<n;i++){const x=(i+.5)*W2/n,y=21,c=cols[i%cols.length];d+=`<rect x="${x-2.5}" y="${y-4}" width="5" height="5" fill="#2f5d4f"/><ellipse class="b" style="animation-delay:${(i*0.37)%2.4}s" cx="${x}" cy="${y+8}" rx="5.5" ry="8" fill="${c}"/><circle cx="${x}" cy="${y+10}" r="14" fill="${c}" opacity=".12"/>`}
 gs.innerHTML=d};const gro=new ResizeObserver(draw);gro.observe(gs)}
// odbrojavanje
{const c=document.getElementById('count'),now=NOW,x=new Date(2026,11,25),n=Math.ceil((x-now)/864e5);
 c.innerHTML=n>1?`još <b>${n}</b> dana do Božića`:n==1?'sutra je <b>Božić</b>':n>-13?'<b>Sretan Božić</b> i Nova godina!':'Vidimo se na <b>Adventu 2027.</b>'}
// snijeg
{const cv=document.getElementById('snow'),cx2=cv.getContext('2d');let fl=[],w2,h2;
 const size=()=>{w2=cv.width=innerWidth;h2=cv.height=innerHeight;fl=Array.from({length:Math.round(w2*h2/14000)},()=>({x:Math.random()*w2,y:Math.random()*h2,r:Math.random()*2.2+.6,s:Math.random()*.6+.25,o:Math.random()*6.28}))};
 size();addEventListener('resize',size);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const tick=t=>{cx2.clearRect(0,0,w2,h2);cx2.fillStyle='rgba(255,255,255,.75)';
  for(const f of fl){f.y+=f.s;f.x+=Math.sin(t/1500+f.o)*.3;if(f.y>h2){f.y=-4;f.x=Math.random()*w2}cx2.beginPath();cx2.arc(f.x,f.y,f.r,0,6.283);cx2.fill()}
  requestAnimationFrame(tick)};requestAnimationFrame(tick)}}
window.__r=1;setDay(today>='2026-11-25'&&today<='2027-01-10'?today:null);
{const id=location.hash.slice(1);if(TABS.includes(id))setTab(id,{hash:false});else if(L.some(l=>l.id==id))requestAnimationFrame(()=>show(id))}
}
