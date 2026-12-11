/* Mapa detalhado do concelho (OpenStreetMap): estradas, edifícios, matas, rios, lugares e empresas.
   Ao aproximar, a imagem detalhada aparece por cima do mapa desenhado; as obras e as ruas mudadas desenham-se por cima. */
(function(V){
"use strict";
const O=window.OSM; if(!O) return;
const M=V.MAP, {FREG,FI,cl,esc}=V;
const img=new Image(); let ok=false; img.onload=()=>{ ok=true; }; img.src="data/mapa.png";
const WPK=10*M.TS; /* píxeis do mundo por km */
const kw=(x,y)=>M.k2w(x,y);
/* ---------- desenhar a camada ---------- */
V.drawOSM=function(cx){ if(!ok) return; const z=M.zoomRel(); const a=cl(0.5+(z-1)*0.55,0.5,1); const sm=cx.imageSmoothingEnabled; cx.imageSmoothingEnabled=z<2.4; cx.globalAlpha=a; cx.drawImage(img,0,0,img.width/O.ppk*WPK,img.height/O.ppk*WPK); cx.globalAlpha=1; cx.imageSmoothingEnabled=sm; };
/* ---------- terreno à volta do mapa, para não haver bordas pretas ao afastar ---------- */
let fora=null, foraPat=null;
function criarFora(){ fora=document.createElement("canvas"); fora.width=fora.height=96; const x=fora.getContext("2d"); const C=["#33502b","#3c5a31","#456637","#4f6f3b","#2d4626","#5a7343","#6c7d4b"]; let s=12345; const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let j=0;j<96;j+=3) for(let i=0;i<96;i+=3){ const n=Math.sin(i*0.09)+Math.cos(j*0.07)+Math.sin((i+j)*0.05); x.fillStyle=C[Math.max(0,Math.min(C.length-1,Math.floor((n+3)/6*C.length+r()*1.6-0.8)))]; x.fillRect(i,j,3,3); }
 for(let k=0;k<40;k++){ x.fillStyle=r()<.5?"#25391f":"#6f8a4f"; x.fillRect(Math.floor(r()*32)*3,Math.floor(r()*32)*3,3,3); }
 x.fillStyle="rgba(10,18,28,.28)"; x.fillRect(0,0,96,96); }
V.drawFora=function(cx){ if(!fora) criarFora(); if(!foraPat) foraPat=cx.createPattern(fora,"repeat"); cx.fillStyle=foraPat; cx.fillRect(-M.WW*3,-M.WH*3,M.WW*7,M.WH*7);
 /* o terreno continua para lá das bordas como um espelho, sem costuras */
 const W=M.WW,H=M.WH; for(let i=-1;i<=1;i++) for(let j=-1;j<=1;j++){ if(!i&&!j) continue; cx.save(); cx.translate(i===0?0:(i<0?0:2*W),j===0?0:(j<0?0:2*H)); cx.scale(i?-1:1,j?-1:1); cx.drawImage(M.terr,0,0); if(V.drawOSM) V.drawOSM(cx); cx.restore(); }
 cx.fillStyle="rgba(8,14,22,.32)"; cx.fillRect(-W,-H,W,3*H); cx.fillRect(W,-H,W,3*H); cx.fillRect(0,-H,W,H); cx.fillRect(0,H,W,H); };
V.drawForaBorda=function(cx){ return; const W=M.WW,H=M.WH,b=40; const g=(x0,y0,x1,y1)=>{ const gr=cx.createLinearGradient(x0,y0,x1,y1); gr.addColorStop(0,"rgba(30,45,30,.85)"); gr.addColorStop(1,"rgba(30,45,30,0)"); return gr; };
 cx.fillStyle=g(0,0,b,0); cx.fillRect(0,0,b,H); cx.fillStyle=g(W,0,W-b,0); cx.fillRect(W-b,0,b,H); cx.fillStyle=g(0,0,0,b); cx.fillRect(0,0,W,b); cx.fillStyle=g(0,H,0,H-b); cx.fillRect(0,H-b,W,b); };
/* ---------- trânsito pelas estradas verdadeiras ---------- */
V._rd=O.roads.slice(0,28).map(r=>{ const pts=r.p.map(q=>kw(q[0],q[1])); let L=0; const seg=[]; for(let k=1;k<pts.length;k++){ const d=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]); seg.push(d); L+=d; } return {pts,seg,L}; });
/* ---------- empresas ---------- */
const tile=(x,y)=>{ const w=kw(x,y); return [Math.floor(w[0]/M.TS),Math.floor(w[1]/M.TS)]; };
const low=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
function addOSMBiz(S){ if(S.osmv===2) return; const names=S.biz.map(b=>low(b.nome.split(" –")[0]));
 O.biz.forEach((b,k)=>{ const n=low(b[0]); const hit=S.biz.find((x,j)=>!x.osm&&(names[j].length>3&&(n.startsWith(names[j])||names[j].startsWith(n))));
  const t=tile(b[4],b[5]);
  if(hit){ hit.x=t[0]; hit.y=t[1]; return; }
  if(S.biz.some(x=>x.id==="o"+k)) return;
  S.biz.push({id:"o"+k,nome:b[0],setor:b[2],fi:b[3],emp:b[6],lucro:b[6]*(b[1]==="fab"?9000:4500),tipo:b[1]==="serv"?"loja":b[1],x:t[0],y:t[1],osm:1,real:1}); });
 S.osmv=2; }
const ng=V.newGame; V.newGame=function(o){ const S=ng(o); addOSMBiz(S); return S; };
const ss=V.setS; V.setS=function(S){ if(S&&S.biz&&S.osmv!==2) addOSMBiz(S); return ss(S); };
V.osmVisivel=b=>{ const z=M.zoomRel(); return b.tipo==="fab"?z>1.5:z>2.6; };
const COR={loja:"#e0604f",serv:"#3c8dde",fab:"#8d97a3"};
V.drawOSMBiz=function(cx,b){ const x=b.x*M.TS,y=b.y*M.TS; cx.fillStyle="#1b1a12"; cx.fillRect(x-0.15,y-0.15,1.6,1.6); cx.fillStyle=COR[b.tipo]||"#e0604f"; cx.fillRect(x,y,1.3,1.3); cx.fillStyle="#f4efd8"; cx.fillRect(x,y,1.3,0.35); };
/* ---------- ruas mudadas pelo jogador, desenhadas no traçado verdadeiro ---------- */
function linha(cx,pts,col,w,dash){ cx.strokeStyle=col; cx.lineWidth=w; cx.setLineDash(dash||[]); cx.beginPath(); pts.forEach((p,k)=>{ const q=kw(p[0],p[1]); k?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1]); }); cx.stroke(); cx.setLineDash([]); }
function pontos(cx,pts,col,passo,off){ cx.fillStyle=col; for(let k=1;k<pts.length;k++){ const a=kw(pts[k-1][0],pts[k-1][1]), b=kw(pts[k][0],pts[k][1]); const L=Math.hypot(b[0]-a[0],b[1]-a[1]); for(let u=0;u<L;u+=passo){ const t=u/L; cx.fillRect(a[0]+(b[0]-a[0])*t+(off||0)-0.4,a[1]+(b[1]-a[1])*t-0.4,0.8,0.8); } } }
V.drawRuasMapa=function(cx,T0,S){ if(M.zoomRel()<1.3) return; const ids=new Set(Object.keys(S.ruas||{}).map(Number)); (S.rw||[]).forEach(w=>ids.add(w.i)); const sel=V.curPanelName&&V.curPanelName()==="rua"?V.ruaSel:null; if(sel!=null) ids.add(sel);
 ids.forEach(i=>{ const G=O.ruas[i]; if(!G) return; const st=V.rua(i); const obra=(S.rw||[]).some(w=>w.i===i);
  G.forEach(pts=>{ if(i===sel){ linha(cx,pts,"rgba(242,209,75,"+(0.55+0.35*Math.sin(T0/250))+")",2.6); }
   if(obra){ linha(cx,pts,"#f28a2b",1.4,[1.5,1]); return; }
   if(st.ped) linha(cx,pts,"#e7dfcd",1.6); else if(st.pav>85) linha(cx,pts,"#3d3d42",1.1);
   if(st.cic) linha(cx,pts,"#3a9f55",0.45);
   if(st.arv) pontos(cx,pts,"#2f7a2a",2.2,0.9);
   if(st.luz===2&&V.dayNight>0.15) pontos(cx,pts,"#fff6c8",1.8,-0.8); }); }); };
const pw=V.drawWorldExtra; V.drawWorldExtra=function(cx,T0,dt,S){ V.drawRuasMapa(cx,T0,S); if(pw) pw(cx,T0,dt,S); };
/* ---------- nomes dos lugares ---------- */
const PL=O.places.map(p=>({n:p[0],k:p[1],w:kw(p[2],p[3])}));
const NIV={city:1,town:1,village:1.4,hamlet:2.8,locality:3.4,isolated_dwelling:5};
V.extraLabels=function(label,fs){ const z=M.zoomRel(); if(z<1.4) return; const cx=M.ctx;
 PL.forEach(p=>{ const lv=NIV[p.k]||3; if(z<lv) return; const big=lv<2; cx.font=`${big?700:600} ${big?fs+1:fs-1}px "Inter Jogo",sans-serif`; const [sx,sy]=M.w2s(p.w[0],p.w[1]); label(p.n,sx,sy,big?"#fff3c8":"#e9e4d2"); }); };
/* ---------- abrir uma rua centra o mapa nela ---------- */
const ap=V.afterPanel; V.afterPanel=function(k,arg){ if(ap) ap(k,arg); if(k==="rua"){ V.ruaSel=arg; const G=O.ruas[arg]; if(G){ let sx=0,sy=0,n=0; G.forEach(w=>w.forEach(p=>{ sx+=p[0]; sy+=p[1]; n++; })); const c=kw(sx/n,sy/n); M.focus(c[0],c[1],4); } } };
V.ruaTemMapa=i=>!!O.ruas[i];
})(window.V);
