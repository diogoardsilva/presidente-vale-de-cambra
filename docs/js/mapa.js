/* Mapa do concelho: limites reais (CAOP), relevo e rio aproximados, desenho em pixel art */
(function(V){
"use strict";
const G = window.GEO, B = G.B, KM = 0.1, TS = 3;
const NX = Math.ceil((B[2]-B[0])/KM), NY = Math.ceil((B[3]-B[1])/KM);
const WW = NX*TS, WH = NY*TS;
const M = V.MAP = { NX, NY, TS, WW, WH, mode:0 };
const k2w = (x,y) => [(x-B[0])/KM*TS, (y-B[1])/KM*TS];
const w2k = (x,y) => [x/TS*KM+B[0], y/TS*KM+B[1]];
M.k2w = k2w; M.w2k = w2k;
function inPoly(x,y,P){ let c=false; for(let i=0,j=P.length-1;i<P.length;j=i++){ const xi=P[i][0],yi=P[i][1],xj=P[j][0],yj=P[j][1]; if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi)) c=!c; } return c; }
const fr = new Int8Array(NX*NY).fill(-1), nb = new Int8Array(NX*NY).fill(-1), el = new Float32Array(NX*NY), wa = new Uint8Array(NX*NY), rd = new Uint8Array(NX*NY), oc = new Uint8Array(NX*NY);
M.fr = fr; M.oc = oc; M.wa = wa; M.el = el;
const NBN = Object.keys(G.NB);
const FK = V.FREG.map(f=>f.id);
/* noise */
function vnoise(seed,cell){ const r=V.mul(seed),g=[],MX=Math.ceil(NX/cell)+2,MY=Math.ceil(NY/cell)+2; for(let i=0;i<MX*MY;i++) g.push(r()); return (x,y)=>{ const gx=x/cell,gy=y/cell,x0=Math.floor(gx),y0=Math.floor(gy),fx=gx-x0,fy=gy-y0,s=t=>t*t*(3-2*t),a=g[y0*MX+x0],b=g[y0*MX+x0+1],c=g[(y0+1)*MX+x0],d=g[(y0+1)*MX+x0+1]; return a+(b-a)*s(fx)+(c-a)*s(fy)+(a-b-c+d)*s(fx)*s(fy); }; }
const nA=vnoise(7,14), nB=vnoise(19,5), nC=vnoise(33,8), nD=vnoise(51,3);
/* âncoras de relevo (aproximadas): vale a oeste, serras a nordeste (Freita) e a leste */
const ANCH = [[-9,-2,.12],[-5.05,-1.66,.2],[-5.2,1.7,.24],[-5.4,-4.1,.26],[-2.5,-3.7,.34],[-0.5,-2.4,.42],[0.65,-1,.6],[0.4,3.1,.52],[4.8,3.3,.74],[4,-7.5,1],[1,-8,.75],[9.5,2.5,.9],[8,8,.58],[-3,8,.42],[-9,6,.3],[-9,-7,.25],[7,-4,.85]];
for(let ty=0;ty<NY;ty++) for(let tx=0;tx<NX;tx++){
 const i=ty*NX+tx, [x,y]=w2k((tx+.5)*TS,(ty+.5)*TS);
 for(let k=0;k<FK.length;k++){ if(inPoly(x,y,G.F[FK[k]].poly)){ fr[i]=k; break; } }
 if(fr[i]<0){ for(let k=0;k<NBN.length&&nb[i]<0;k++){ for(const p of G.NB[NBN[k]]){ if(inPoly(x,y,p)){ nb[i]=k; break; } } } }
 let sw=0,sv=0; for(const a of ANCH){ const d=(x-a[0])**2+(y-a[1])**2+0.6; const w=1/(d*d); sw+=w; sv+=w*a[2]; }
 el[i]=sv/sw + (nA(tx,ty)-.5)*.22 + (nB(tx,ty)-.5)*.08;
}
/* rio Caima: traçado aproximado; no troço entre Roge e Cepelos segue a fronteira oficial */
const rc = G.rcep.slice();
const RIVER = [[5.6,-6.2],[4.4,-4.9],[3.4,-3.9],[2.9,-2.6]].concat(rc).concat([[-3.4,0.55],[-4.1,0.1],[-4.8,-0.6],[-5.5,-1.15],[-6.6,-1.05],[-8,-0.8],[-10.6,-0.7]]);
M.RIVER = RIVER;
function stamp(arr,cx,cy,r,v){ for(let j=-Math.ceil(r);j<=Math.ceil(r);j++) for(let k=-Math.ceil(r);k<=Math.ceil(r);k++){ if(k*k+j*j<=r*r){ const X=Math.round(cx+k),Y=Math.round(cy+j); if(X>=0&&Y>=0&&X<NX&&Y<NY) arr[Y*NX+X]=v||1; } } }
function polyline(arr,pts,r,v,wob){ for(let k=0;k<pts.length-1;k++){ const a=k2w(pts[k][0],pts[k][1]),b=k2w(pts[k+1][0],pts[k+1][1]); const ax=a[0]/TS,ay=a[1]/TS,bx=b[0]/TS,by=b[1]/TS; const L=Math.hypot(bx-ax,by-ay)*2; for(let s=0;s<=L;s++){ const t=s/L; const w=wob?(nC(ax+(bx-ax)*t,ay+(by-ay)*t)-.5)*wob:0; stamp(arr,ax+(bx-ax)*t+w,ay+(by-ay)*t-w,r,v); } } }
polyline(wa,RIVER,0.9,1,3);
/* albufeira/praia fluvial de Burgães (posição aproximada) */
{ const c=k2w(-4.1,0.1); for(let j=-3;j<=3;j++) for(let k=-5;k<=5;k++) if((k/5)**2+(j/3)**2<1){ const X=Math.round(c[0]/TS+k),Y=Math.round(c[1]/TS+j); wa[Y*NX+X]=1; } }
/* estradas principais (traçados aproximados) */
const CITY = [-5.05,-1.66]; M.CITY = CITY;
const ROADS = [
 {n:"EN 224",p:[[-9.27,-2.99],[-7.6,-2.5],CITY,[-4.4,-3.1],[-3.2,-5.2],[-2.2,-7.8],[-1.5,-9.5]]},
 {n:"",p:[CITY,[-5.2,0.2],[-5.2,1.7],[-5.9,4.4],[-6.8,7.6],[-7.2,9.5]]},
 {n:"",p:[CITY,[-3.4,-2.3],[-2.5,-3.7],[-0.5,-2.4],[1.6,-3.2],[3.2,-5.6],[4.4,-8]]},
 {n:"",p:[CITY,[-3.2,-0.4],[-1.2,0.3],[0.6,-0.9],[1.8,-1.6]]},
 {n:"",p:[[-1.2,0.3],[-0.4,1.8],[0.4,3.1],[2.6,3.4],[4.8,3.3],[7,3.2],[9.9,3.6]]},
 {n:"",p:[CITY,[-5.4,-4.1],[-5.8,-6.2],[-6.6,-8.5]]},
 {n:"",p:[[-5.2,1.7],[-2.6,2.2],[-0.4,1.8]]},
 {n:"",p:[[4.8,3.3],[5.4,5.6],[5.8,7.6]]},
];
ROADS.forEach(r=>polyline(rd,r.p,0.5,1,1.5));
M.ROADS = ROADS;
/* sedes de freguesia: ponto interior mais afastado das margens (aproximação) */
M.seat = {};
FK.forEach((id,k)=>{ let best=null,bd=-1; const cent=V.FREG[k]; for(let ty=2;ty<NY-2;ty+=2) for(let tx=2;tx<NX-2;tx+=2){ const i=ty*NX+tx; if(fr[i]!==k||wa[i]) continue; let d=99; for(let r=1;r<40&&d===99;r++){ for(let a=0;a<8;a++){ const X=tx+Math.round(Math.cos(a*0.785)*r),Y=ty+Math.round(Math.sin(a*0.785)*r); if(X<0||Y<0||X>=NX||Y>=NY||fr[Y*NX+X]!==k){ d=r; break; } } } const sc=d-el[i]*4; if(sc>bd){ bd=sc; best=[tx,ty]; } } M.seat[id]=best; });
{ const c=k2w(CITY[0],CITY[1]); M.city=[Math.round(c[0]/TS),Math.round(c[1]/TS)]; }
M.seat.vc=[M.city[0]-2,M.city[1]-10]; // o centro histórico fica em Vila Chã (Gandra)
/* casas */
const R2=V.mul(1234), HOUSES=[]; M.HOUSES=HOUSES;
function addH(x,y,big){ x=Math.round(x); y=Math.round(y); for(let j=0;j<3;j++) for(let i=0;i<3;i++){ const k=(y+j)*NX+x+i; if(x+i<0||y+j<0||x+i>=NX||y+j>=NY||wa[k]||oc[k]||rd[k]) return false; } for(let j=0;j<3;j++) for(let i=0;i<3;i++) oc[(y+j)*NX+x+i]=1; HOUSES.push([x,y,Math.floor(R2()*4),big?1:0]); return true; }
function cluster(cx,cy,n,rad,big){ for(let k=0;k<n*5&&n>0;k++){ const a=R2()*6.283,d=Math.pow(R2(),0.7)*rad; if(addH(cx+Math.cos(a)*d,cy+Math.sin(a)*d,big&&d<rad*0.45)) n--; } }
/* reserva de lugares para empresas e equipamentos */
M.reserve = function(x,y,w,h){ for(let j=-1;j<=h;j++) for(let i=-1;i<=w;i++){ const k=(y+j)*NX+x+i; if(k>=0&&k<NX*NY) oc[k]=1; } };
M.freeSpot = function(fid,near,w,h,rnd){ rnd=rnd||Math.random; w=w||4; h=h||3; const k=V.FI[fid]; const c=near||M.seat[fid]; for(let t=0;t<400;t++){ const rad=4+t/8; const x=Math.round(c[0]+(rnd()*2-1)*rad), y=Math.round(c[1]+(rnd()*2-1)*rad); if(x<2||y<2||x>NX-w-2||y>NY-h-2) continue; let ok=true; for(let j=0;j<h&&ok;j++) for(let i=0;i<w&&ok;i++){ const q=(y+j)*NX+x+i; if(fr[q]!==k||wa[q]||oc[q]||rd[q]) ok=false; } if(ok){ M.reserve(x,y,w,h); return [x,y]; } } return [c[0],c[1]]; };
M.buildSettlements = function(){
 HOUSES.length=0;
 cluster(M.city[0],M.city[1],120,11,true);
 V.FREG.forEach(f=>{ const s=M.seat[f.id]; const n=Math.round(f.pop/(V.URB.includes(f.id)?160:70)); cluster(s[0],s[1],Math.min(40,n),f.id==="aroes"?9:7); });
 /* lugares dispersos */
 for(let q=0;q<190;q++){ const x=Math.floor(R2()*NX),y=Math.floor(R2()*NY),i=y*NX+x; if(fr[i]<0||el[i]>0.82) continue; cluster(x,y,2+Math.floor(R2()*4),3); }
 for(let q=0;q<120;q++){ const x=Math.floor(R2()*NX),y=Math.floor(R2()*NY),i=y*NX+x; if(fr[i]>=0||nb[i]<0||el[i]>0.8) continue; cluster(x,y,2+Math.floor(R2()*3),3); }
};
/* ---------- desenho do terreno ---------- */
const terr=document.createElement("canvas"); terr.width=WW; terr.height=WH; const tx=terr.getContext("2d");
M.terr=terr;
function hex(h){ return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]; }
const C = {agua:hex("#3d73c6"),aguaC:hex("#5f93dc"),rocha:hex("#b2b0a6"),rochaE:hex("#8c8a80"),charneca:hex("#8a8456"),urze:hex("#7d6a5a"),pinhal:hex("#3a6328"),euca:hex("#55783a"),mato:hex("#6f8f3e"),prado:hex("#6ea444"),campo:hex("#c9c27a"),campo2:hex("#a7b85a"),milho:hex("#d9cc6e"),estrada:hex("#b48c5c")};
M.forest = new Uint8Array(NX*NY);
function tileColor(i,x,y){ const e=el[i];
 if(wa[i]) return (x+y)%5===0?C.aguaC:C.agua;
 if(e>0.9) return nD(x,y)>0.5?C.rocha:C.rochaE;
 if(e>0.76) return nD(x,y)>0.55?C.urze:C.charneca;
 if(e>0.46){ const f=nC(x*1.3,y*1.3); if(f>0.42){ M.forest[i]=f>0.6?2:1; return f>0.6?C.pinhal:C.euca; } return C.mato; }
 const f=nB(x*1.6,y*1.6); if(f>0.66) return C.milho; if(f>0.5) return C.campo; if(f>0.36) return C.campo2; if(nC(x,y)>0.62){ M.forest[i]=1; return C.euca; } return C.prado; }
M.drawTerrain = function(){
 const img=tx.createImageData(WW,WH), d=img.data, rr=V.mul(99);
 for(let y=0;y<NY;y++) for(let x=0;x<NX;x++){ const i=y*NX+x; let c=tileColor(i,x,y); const j=(rr()-.5)*12;
  const up=y>0?el[i-NX]:el[i], lf=x>0?el[i-1]:el[i]; let sh=((el[i]-up)+(el[i]-lf))*160; sh=V.cl(sh,-26,26);
  let r=c[0]+j+sh,g=c[1]+j+sh,b=c[2]+j+sh;
  if(rd[i]&&!wa[i]){ r=C.estrada[0]+j*.5; g=C.estrada[1]+j*.5; b=C.estrada[2]+j*.5; }
  if(fr[i]<0){ const m=(r+g+b)/3; r=(r*.5+m*.5)*.7; g=(g*.5+m*.5)*.74; b=(b*.5+m*.5)*.72; }
  for(let py=0;py<TS;py++) for(let px=0;px<TS;px++){ const o=((y*TS+py)*WW+x*TS+px)*4; let k=0; if(wa[i]&&(px+py*2+x)%6===0) k=26; else if(!wa[i]&&(px===0&&py===0)) k=-6; d[o]=r+k; d[o+1]=g+k; d[o+2]=b+k; d[o+3]=255; } }
 tx.putImageData(img,0,0);
 /* árvores */
 const rt=V.mul(77);
 for(let y=1;y<NY-2;y++) for(let x=1;x<NX-1;x++){ const i=y*NX+x; if(!M.forest[i]||oc[i]||rd[i]||wa[i]) continue; if(rt()>0.42) continue; const X=x*TS+Math.floor(rt()*2),Y=y*TS; const dim=fr[i]<0?0.6:1; tx.globalAlpha=dim;
  if(M.forest[i]===2){ tx.fillStyle="#1e3a17"; tx.fillRect(X+1,Y-2,2,1); tx.fillRect(X,Y-1,4,2); tx.fillStyle="#2f5a22"; tx.fillRect(X+1,Y-1,2,1); tx.fillStyle="#4a3020"; tx.fillRect(X+1,Y+1,1,2); }
  else { tx.fillStyle="#34572a"; tx.fillRect(X,Y-2,3,3); tx.fillStyle="#557f3a"; tx.fillRect(X,Y-2,2,1); tx.fillStyle="#5b4030"; tx.fillRect(X+1,Y+1,1,2); }
  tx.globalAlpha=1; }
 /* limites de freguesia (pontilhado) e do concelho */
 for(let y=1;y<NY;y++) for(let x=1;x<NX;x++){ const i=y*NX+x; if(fr[i]<0) continue;
  if(fr[i-1]>=0&&fr[i]!==fr[i-1]&&y%2===0){ tx.fillStyle="rgba(255,250,220,.55)"; tx.fillRect(x*TS-1,y*TS,1,TS); }
  if(fr[i-NX]>=0&&fr[i]!==fr[i-NX]&&x%2===0){ tx.fillStyle="rgba(255,250,220,.55)"; tx.fillRect(x*TS,y*TS-1,TS,1); } }
 for(let y=1;y<NY-1;y++) for(let x=1;x<NX-1;x++){ const i=y*NX+x; if(fr[i]>=0&&(fr[i-1]<0||fr[i+1]<0||fr[i-NX]<0||fr[i+NX]<0)){ tx.fillStyle="#17160e"; tx.fillRect(x*TS-1,y*TS-1,TS+2,TS+2); } }
 for(let y=1;y<NY-1;y++) for(let x=1;x<NX-1;x++){ const i=y*NX+x; if(fr[i]>=0&&(fr[i-1]<0||fr[i+1]<0||fr[i-NX]<0||fr[i+NX]<0)){ tx.fillStyle="#f2d14b"; tx.fillRect(x*TS+1,y*TS+1,1,1); } }
 /* limites dos concelhos vizinhos */
 for(let y=1;y<NY;y++) for(let x=1;x<NX;x++){ const i=y*NX+x; if(fr[i]>=0) continue; if((nb[i]!==nb[i-1]&&fr[i-1]<0)||(nb[i]!==nb[i-NX]&&fr[i-NX]<0)){ if((x+y)%3) { tx.fillStyle="rgba(230,225,200,.35)"; tx.fillRect(x*TS,y*TS,2,2);} } }
 HOUSES.forEach(h=>M.drawHouse(tx,h[0]*TS,h[1]*TS,h[2],fr[h[1]*NX+h[0]]>=0,h[3]));
};
const ROOF=["#b5482f","#c4652e","#9c3d2a","#a85a3a"];
M.drawHouse=function(c,x,y,v,inside,big){ c.globalAlpha=inside?1:.55; c.fillStyle="rgba(0,0,0,.28)"; c.fillRect(x+2,y+7,8,2);
 if(big&&v%2){ c.fillStyle="#e8e2cc"; c.fillRect(x,y,8,8); c.fillStyle="#c9c2a8"; c.fillRect(x,y,8,1); c.fillStyle="#5d7fa8"; c.fillRect(x+1,y+2,2,2); c.fillRect(x+5,y+2,2,2); c.fillRect(x+1,y+5,2,2); c.fillRect(x+5,y+5,2,2); }
 else { c.fillStyle="#efe8d2"; c.fillRect(x+1,y+3,7,5); c.fillStyle=ROOF[v]; c.fillRect(x,y+1,9,3); c.fillRect(x+1,y,7,1); c.fillStyle="rgba(0,0,0,.25)"; c.fillRect(x,y+3,9,1); c.fillStyle="#4b3a2a"; c.fillRect(x+3,y+5,2,3); c.fillStyle="#7fa6d0"; c.fillRect(x+6,y+5,1,1); }
 c.globalAlpha=1; };
/* sprites de edifícios */
M.drawFactory=function(c,x,y,big,t){ const w=big?18:13,h=big?11:9; c.fillStyle="rgba(0,0,0,.3)"; c.fillRect(x+2,y+h,w,2); c.fillStyle="#8f918c"; c.fillRect(x,y+3,w,h-3); c.fillStyle="#6b7d99"; for(let i=0;i<w;i+=4){ c.fillRect(x+i,y+1,4,2); c.fillStyle="#8aa0bf"; c.fillRect(x+i,y,2,1); c.fillStyle="#6b7d99"; } c.fillStyle="#57554c"; c.fillRect(x+w-3,y-6,2,9); c.fillStyle="#c8443a"; c.fillRect(x+w-3,y-6,2,1); c.fillStyle="#2c2b25"; c.fillRect(x+2,y+h-4,3,4); c.fillStyle="#d8d4b6"; for(let i=7;i<w-2;i+=3) c.fillRect(x+i,y+5,2,2); };
M.drawShop=function(c,x,y,col){ c.fillStyle="rgba(0,0,0,.28)"; c.fillRect(x+2,y+8,9,2); c.fillStyle="#f0ead2"; c.fillRect(x,y+2,10,7); c.fillStyle=col; c.fillRect(x-1,y+1,12,2); c.fillStyle="#f4efd8"; for(let i=0;i<12;i+=2) c.fillRect(x-1+i,y+1,1,2); c.fillStyle="#5d8fd0"; c.fillRect(x+1,y+4,4,3); c.fillStyle="#4b3a2a"; c.fillRect(x+6,y+5,2,4); };
M.drawBarn=function(c,x,y){ c.fillStyle="rgba(0,0,0,.28)"; c.fillRect(x+2,y+8,11,2); c.fillStyle="#9a4b2c"; c.fillRect(x,y+3,12,6); c.fillStyle="#6d3420"; c.fillRect(x-1,y+1,14,2); c.fillRect(x+1,y,10,1); c.fillStyle="#e8dcc0"; c.fillRect(x+4,y+5,4,4); c.fillStyle="#9a4b2c"; c.fillRect(x+5,y+5,2,4); };
M.drawStone=function(c,x,y){ c.fillStyle="#bcbab0"; c.fillRect(x,y+3,6,5); c.fillRect(x+6,y+1,6,7); c.fillStyle="#8a887f"; c.fillRect(x+1,y+7,11,2); c.fillStyle="#e3e1d7"; c.fillRect(x+7,y+2,2,1); c.fillRect(x+1,y+4,2,1); };
M.drawTurbine=function(c,x,y,t){ c.fillStyle="#ecece4"; c.fillRect(x+4,y+2,1,10); c.save(); c.translate(x+4.5,y+2.5); c.rotate(t); for(let k=0;k<3;k++){ c.fillRect(-0.5,-6,1,6); c.rotate(2.094); } c.restore(); };
M.drawSolar=function(c,x,y){ c.fillStyle="#24345e"; for(let j=0;j<2;j++) for(let i=0;i<4;i++) c.fillRect(x+i*4,y+j*4,3,3); c.fillStyle="#7f9fe0"; for(let j=0;j<2;j++) for(let i=0;i<4;i++) c.fillRect(x+i*4,y+j*4,1,1); };
M.drawCivic=function(c,x,y,k){ c.fillStyle="rgba(0,0,0,.3)"; c.fillRect(x+2,y+11,15,2);
 if(k==="camara"){ c.fillStyle="#f4efd8"; c.fillRect(x,y+3,16,8); c.fillStyle="#b5482f"; c.fillRect(x-1,y+1,18,2); c.fillStyle="#4a7fd0"; for(let i=1;i<15;i+=3) c.fillRect(x+i,y+5,2,2); c.fillStyle="#4b3a2a"; c.fillRect(x+7,y+8,2,3); c.fillStyle="#57554c"; c.fillRect(x+8,y-6,1,7); c.fillStyle="#2e7d32"; c.fillRect(x+9,y-6,2,3); c.fillStyle="#c8443a"; c.fillRect(x+11,y-6,2,3); return; }
 if(k==="etar"){ c.fillStyle="#7d7f78"; c.fillRect(x,y+2,16,9); c.fillStyle="#5aa0b8"; c.beginPath(); c.arc(x+4.5,y+6.5,3,0,7); c.arc(x+11.5,y+6.5,3,0,7); c.fill(); return; }
 if(k==="escola"){ c.fillStyle="#e8c45a"; c.fillRect(x,y+3,15,8); c.fillStyle="#7a4a2a"; c.fillRect(x-1,y+1,17,2); c.fillStyle="#2c4f8f"; for(let i=1;i<14;i+=3) c.fillRect(x+i,y+5,2,2); return; }
 if(k==="saude"){ c.fillStyle="#f4f4ee"; c.fillRect(x,y+3,13,8); c.fillStyle="#3a3a30"; c.fillRect(x-1,y+1,15,2); c.fillStyle="#c8443a"; c.fillRect(x+5,y+4,3,6); c.fillRect(x+3,y+6,7,2); return; }
 if(k==="bombeiros"){ c.fillStyle="#c8443a"; c.fillRect(x,y+3,15,8); c.fillStyle="#7a2a20"; c.fillRect(x-1,y+1,17,2); c.fillStyle="#2a2a24"; c.fillRect(x+2,y+6,4,5); c.fillRect(x+8,y+6,4,5); return; }
 if(k==="parque"){ for(let i=0;i<5;i++){ c.fillStyle="#2f6a2a"; c.fillRect(x+i*3,y+3+(i%2)*3,3,3); } c.fillStyle="#c9b27a"; c.fillRect(x,y+9,15,1); return; }
 if(k==="praia"){ c.fillStyle="#e8d9a0"; c.fillRect(x,y+5,14,4); c.fillStyle="#c8443a"; c.fillRect(x+3,y,1,6); c.fillRect(x+1,y,5,2); return; }
 if(k==="aldeia"){ c.fillStyle="#8d8a80"; c.fillRect(x,y+4,6,6); c.fillRect(x+7,y+3,6,7); c.fillStyle="#5d4a3a"; c.fillRect(x-1,y+3,8,1); c.fillRect(x+6,y+2,8,1); return; }
 if(k==="mercado"){ c.fillStyle="#efe3c8"; c.fillRect(x,y+3,15,8); c.fillStyle="#2f7a5a"; c.fillRect(x-1,y+1,17,3); c.fillStyle="#f4efd8"; for(let i=0;i<17;i+=3) c.fillRect(x-1+i,y+1,1,3); return; }
 if(k==="no"){ c.fillStyle="#d0d0c8"; c.beginPath(); c.arc(x+6,y+6,5,0,7); c.fill(); c.fillStyle="#4e4e46"; c.beginPath(); c.arc(x+6,y+6,3,0,7); c.fill(); return; }
 c.fillStyle="#d8cfb2"; c.fillRect(x,y+3,15,8); c.fillStyle="#7a6a56"; c.fillRect(x-1,y+1,17,2); c.fillStyle="#57554c"; c.fillRect(x+12,y-4,2,6); c.fillStyle="#3a3a30"; for(let i=1;i<12;i+=3) c.fillRect(x+i,y+5,2,3); };
M.drawObra=function(c,x,y,k){ c.fillStyle="rgba(0,0,0,.3)"; c.fillRect(x+2,y+10,13,2); const col={edu:"#e8c45a",sau:"#f4f4ee",hab:"#e9b18c",cul:"#c9a0d8",amb:"#6aa84f",mob:"#b08a5a",san:"#5aa0b8",seg:"#c8443a"}[k]||"#d8d2b0"; c.fillStyle=col; c.fillRect(x,y+3,13,7); c.fillStyle="#3a3a30"; c.fillRect(x-1,y+1,15,2); c.fillStyle="#2c4f8f"; c.fillRect(x+2,y+5,2,2); c.fillRect(x+9,y+5,2,2); c.fillStyle="#4b3a2a"; c.fillRect(x+5,y+6,3,4); };
M.drawCrane=function(c,x,y,t){ c.fillStyle="#c9a14a"; c.fillRect(x,y+4,11,6); c.fillStyle="#f2c84b"; c.fillRect(x+9,y-7,1,15); c.fillRect(x+2,y-7,10,1); c.fillStyle="#1b1a12"; c.fillRect(x+3,y-6,1,3+Math.round(Math.sin(t/400)*1.5)); c.fillStyle="#e07a2a"; c.fillRect(x+1,y+5,2,2); };
/* ---------- câmara (vista) ---------- */
const cam = M.cam = {x:WW/2,y:WH/2,z:1}; let CW=0,CH=0,DPR=1,fitZ=1,cv=null,cx=null;
M.attach=function(canvas){ cv=canvas; cx=cv.getContext("2d"); M.ctx=cx; resize(); if(typeof ResizeObserver!=="undefined") new ResizeObserver(resize).observe(cv.parentNode); window.addEventListener("resize",resize); window.addEventListener("orientationchange",()=>setTimeout(resize,250)); input(); };
function bbox(){ let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9; for(const k of FK) for(const p of G.F[k].poly){ x0=Math.min(x0,p[0]); y0=Math.min(y0,p[1]); x1=Math.max(x1,p[0]); y1=Math.max(y1,p[1]); } const a=k2w(x0-0.4,y0-0.4),b=k2w(x1+0.4,y1+0.4); return {x:a[0],y:a[1],w:b[0]-a[0],h:b[1]-a[1]}; }
const BB=bbox();
function resize(){ if(!cv) return; const r=cv.parentNode.getBoundingClientRect(); DPR=Math.min(2,window.devicePixelRatio||1); CW=Math.max(50,r.width); CH=Math.max(50,r.height); cv.width=Math.round(CW*DPR); cv.height=Math.round(CH*DPR); cv.style.width=CW+"px"; cv.style.height=CH+"px"; fitZ=Math.min(Math.min(CW/BB.w,CH/BB.h)*1.3,Math.max(CW/BB.w,CH/BB.h)); if(!cam.user){ M.fit(); cam.init=1; } clampCam(); }
M.fit=function(){ cam.z=fitZ; cam.x=BB.x+BB.w/2; cam.y=BB.y+BB.h/2; };
function clampCam(){ cam.z=V.cl(cam.z,fitZ*0.8,fitZ*16); cam.x=V.cl(cam.x,0,WW); cam.y=V.cl(cam.y,0,WH); }
M.zoom=f=>{ cam.user=1; cam.z*=f; clampCam(); };
M.w2s=(x,y)=>[(x-cam.x)*cam.z+CW/2,(y-cam.y)*cam.z+CH/2];
M.s2w=(x,y)=>[(x-CW/2)/cam.z+cam.x,(y-CH/2)/cam.z+cam.y];
M.focus=function(wx,wy,z){ cam.user=1; cam.x=wx; cam.y=wy; if(z) cam.z=Math.max(cam.z,fitZ*z); clampCam(); };
M.focusTile=(t,z)=>M.focus(t[0]*TS+6,t[1]*TS+5,z||2.6);
M.zoomRel=()=>cam.z/fitZ;
function input(){ const ptr=new Map(); let drag=null,pinch=null,moved=0;
 cv.addEventListener("pointerdown",e=>{ try{cv.setPointerCapture(e.pointerId);}catch(_){} ptr.set(e.pointerId,[e.clientX,e.clientY]); if(ptr.size===1){ moved=0; drag={x:e.clientX,y:e.clientY,cx:cam.x,cy:cam.y}; } if(ptr.size===2){ const [a,b]=[...ptr.values()]; pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1])||1,z:cam.z}; drag=null; moved=99; } });
 cv.addEventListener("pointermove",e=>{ if(!ptr.has(e.pointerId)) return; ptr.set(e.pointerId,[e.clientX,e.clientY]); if(pinch&&ptr.size===2){ const [a,b]=[...ptr.values()]; cam.z=pinch.z*Math.hypot(a[0]-b[0],a[1]-b[1])/pinch.d; clampCam(); } else if(drag){ const dx=e.clientX-drag.x,dy=e.clientY-drag.y; moved=Math.max(moved,Math.abs(dx)+Math.abs(dy)); cam.x=drag.cx-dx/cam.z; cam.y=drag.cy-dy/cam.z; if(moved>8) cam.user=1; clampCam(); } });
 const up=e=>{ const had=ptr.has(e.pointerId); ptr.delete(e.pointerId); if(ptr.size<2) pinch=null; if(had&&ptr.size===0&&moved<9&&e.type==="pointerup"){ const r=cv.getBoundingClientRect(); const w=M.s2w(e.clientX-r.left,e.clientY-r.top); if(M.onTap) M.onTap(w[0],w[1]); } if(ptr.size===0) drag=null; };
 cv.addEventListener("pointerup",up); cv.addEventListener("pointercancel",up); cv.addEventListener("lostpointercapture",e=>{ ptr.delete(e.pointerId); });
 cv.addEventListener("wheel",e=>{ e.preventDefault(); M.zoom(e.deltaY<0?1.15:1/1.15); },{passive:false});
 window.addEventListener("keydown",e=>{ if(e.target&&/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; const s=40/cam.z; if(e.key==="ArrowLeft") cam.x-=s; else if(e.key==="ArrowRight") cam.x+=s; else if(e.key==="ArrowUp") cam.y-=s; else if(e.key==="ArrowDown") cam.y+=s; else if(e.key==="+"||e.key==="=") M.zoom(1.25); else if(e.key==="-") M.zoom(0.8); else return; clampCam(); });
}
M.tileAt=(wx,wy)=>{ const x=Math.floor(wx/TS),y=Math.floor(wy/TS); if(x<0||y<0||x>=NX||y>=NY) return -1; return y*NX+x; };
/* posições das etiquetas */
M.labelPos={};
FK.forEach((id,k)=>{ const s=M.seat[id]; M.labelPos[id]=[s[0]*TS+5,s[1]*TS+22]; });
M.NBL = [];
function tc(n){ return n.toLowerCase().split(" ").map((w,i)=>(i>0&&["de","do","da","dos","das"].includes(w))?w:w.split("-").map((q,j)=>(j>0&&q==="a")?q:q.charAt(0).toUpperCase()+q.slice(1)).join("-")).join(" "); }
NBN.forEach((n,k)=>{ let sx=0,sy=0,c=0; for(let i=0;i<NX*NY;i++) if(nb[i]===k){ sx+=i%NX; sy+=Math.floor(i/NX); c++; } if(c>300){ M.NBL.push([tc(n), sx/c*TS, sy/c*TS]); } });
/* sobreposições por modo */
const ovc=document.createElement("canvas"); ovc.width=NX; ovc.height=NY; const oc2=ovc.getContext("2d"); M.ovDirty=true;
M.buildOverlay=function(fn){ oc2.clearRect(0,0,NX,NY); if(!fn) return; const im=oc2.createImageData(NX,NY), d=im.data; for(let i=0;i<NX*NY;i++){ if(fr[i]<0) continue; const c=fn(fr[i]); if(!c) continue; d[i*4]=c[0]; d[i*4+1]=c[1]; d[i*4+2]=c[2]; d[i*4+3]=c[3]||120; } oc2.putImageData(im,0,0); };
M.ovc=ovc; M.hex=hex;
M.getView=()=>({CW,CH,DPR,fitZ});
})(window.V);
/* grandes construções, desenhadas com o tamanho real que ocupam no mapa */
(function(V){ const M=V.MAP;
function tree(c,x,y){ c.fillStyle="#2c5a24"; c.fillRect(x,y,3,3); c.fillStyle="#4a8a3a"; c.fillRect(x,y,2,1); }
M.drawBig=function(c,x,y,w,h,k,t){ const W=w*M.TS,H=h*M.TS; c.fillStyle="rgba(0,0,0,.28)"; c.fillRect(x+2,y+H,W,2);
 switch(k){
 case "parque": c.fillStyle="#5d9a3c"; c.fillRect(x,y,W,H); c.fillStyle="#d8c690"; c.fillRect(x,y+H/2-1,W,2); c.fillRect(x+W/2-1,y,2,H); c.fillStyle="#4a86d0"; c.fillRect(x+W*0.65,y+H*0.2,W*0.2,H*0.22); for(let i=0;i<10;i++) tree(c,x+((i*37)%(W-3)),y+((i*53)%(H-3))); break;
 case "bairro": c.fillStyle="#c9c2a8"; c.fillRect(x,y,W,H); for(let j=0;j<H-6;j+=7) for(let i=0;i<W-6;i+=8) M.drawHouse(c,x+i,y+j,(i+j)%4,1,(i/8)%2); break;
 case "estadio": c.fillStyle="#9c8e7a"; c.fillRect(x,y,W,H); c.fillStyle="#c0503a"; c.fillRect(x+3,y+3,W-6,H-6); c.fillStyle="#3f8f3a"; c.fillRect(x+6,y+6,W-12,H-12); c.fillStyle="#e8f0e0"; c.fillRect(x+W/2,y+6,1,H-12); c.strokeStyle="#e8f0e0"; c.lineWidth=1; c.strokeRect(x+6.5,y+6.5,W-13,H-13); break;
 case "piscina": c.fillStyle="#e8e4d8"; c.fillRect(x,y,W,H); c.fillStyle="#4aa6e0"; c.fillRect(x+3,y+3,W-6,H-6); c.fillStyle="#9fd8f8"; for(let i=x+5;i<x+W-5;i+=4) c.fillRect(i,y+4,1,H-8); break;
 case "pemp": for(let j=0;j<h-2;j+=4) for(let i=0;i<w-3;i+=5) M.drawFactory(c,x+i*M.TS,y+j*M.TS+4,false,t); break;
 case "shop": c.fillStyle="#9aa0a6"; c.fillRect(x,y+H*0.45,W,H*0.55); c.fillStyle="#e8e2d4"; c.fillRect(x,y,W,H*0.45); c.fillStyle="#c8443a"; c.fillRect(x,y,W,3); c.fillStyle="#f4efd8"; for(let i=x+2;i<x+W;i+=5) c.fillRect(i,y+H*0.6,3,1); break;
 case "solar": for(let j=0;j<H;j+=4) for(let i=0;i<W;i+=4){ c.fillStyle="#24345e"; c.fillRect(x+i,y+j,3,3); c.fillStyle="#7f9fe0"; c.fillRect(x+i,y+j,1,1); } break;
 case "terminal": c.fillStyle="#d8d4c8"; c.fillRect(x,y,W,H); c.fillStyle="#2f6a9a"; c.fillRect(x,y,W,3); c.fillStyle="#f2c84b"; for(let i=x+3;i<x+W-6;i+=8){ c.fillRect(i,y+H-6,6,3); } break;
 case "bombeiros": M.drawCivic(c,x,y,"bombeiros"); break;
 case "cultura": c.fillStyle="#e8d8c0"; c.fillRect(x,y+2,W,H-2); c.fillStyle="#8a4a8a"; c.fillRect(x-1,y,W+2,3); c.fillStyle="#f4efd8"; for(let i=x+2;i<x+W-2;i+=4) c.fillRect(i,y+4,2,H-6); break;
 case "heli": c.fillStyle="#6a6a66"; c.fillRect(x,y,W,H); c.fillStyle="#f4efd8"; c.fillRect(x+2,y+2,1,H-4); c.fillRect(x+W-3,y+2,1,H-4); c.fillRect(x+2,y+H/2,W-4,1); break;
 case "lar": M.drawCivic(c,x,y,"saude"); break;
 case "escola": M.drawCivic(c,x,y,"escola"); break;
 case "camp": c.fillStyle="#6aa84f"; c.fillRect(x,y,W,H); for(let i=0;i<6;i++){ c.fillStyle=["#e0604f","#f2d14b","#4a7fd0"][i%3]; const tx=x+3+(i*7)%(W-6), ty=y+3+(i*5)%(H-6); c.beginPath(); c.moveTo(tx,ty+4); c.lineTo(tx+3,ty); c.lineTo(tx+6,ty+4); c.fill(); } break;
 case "mercado": M.drawCivic(c,x,y,"mercado"); break;
 case "rot": c.fillStyle="#4e4e48"; c.beginPath(); c.arc(x+W/2,y+H/2,W/2,0,7); c.fill(); c.fillStyle="#5d9a3c"; c.beginPath(); c.arc(x+W/2,y+H/2,W/4,0,7); c.fill(); break;
 case "mira": c.fillStyle="#9c8e7a"; c.fillRect(x,y+H/2,W,H/2); c.fillStyle="#5d4a3a"; c.fillRect(x+1,y,1,H/2); c.fillRect(x+W-2,y,1,H/2); break;
 case "eolico": M.drawTurbine(c,x,y,t/300); M.drawTurbine(c,x+W/2,y+2,t/300+1); break;
 case "aero": c.fillStyle="#5c8a3a"; c.fillRect(x,y,W,H); c.fillStyle="#4a4a4e"; c.fillRect(x,y+H/2-3,W,6); c.fillStyle="#f4efd8"; for(let i=x+3;i<x+W-4;i+=6) c.fillRect(i,y+H/2,3,1); c.fillStyle="#d8d4c8"; c.fillRect(x+W*0.4,y,W*0.2,H/2-4); c.fillStyle="#2f6a9a"; c.fillRect(x+W*0.4,y,W*0.2,2);
  { const px=x+((t/40)%(W+20))-10; c.fillStyle="#f4efd8"; c.fillRect(px,y+H/2-1,7,2); c.fillRect(px+2,y+H/2-3,2,6); } break;
 case "hosp": c.fillStyle="#f4f4ee"; c.fillRect(x,y,W,H); c.fillStyle="#3a3a30"; c.fillRect(x,y,W,2); c.fillStyle="#c8443a"; c.fillRect(x+W/2-2,y+4,4,H-8); c.fillRect(x+W/2-6,y+H/2-2,12,4); break;
 case "univ": c.fillStyle="#b56a4a"; c.fillRect(x,y,W,H); c.fillStyle="#f0e4d0"; for(let i=x+2;i<x+W-2;i+=4) c.fillRect(i,y+3,2,H-5); c.fillStyle="#7a3a2a"; c.fillRect(x,y,W,2); break;
 case "tele": c.strokeStyle="#2a2a24"; c.lineWidth=1; c.beginPath(); c.moveTo(x,y+H); c.lineTo(x+W,y); c.stroke(); { const p=(t/3000)%1; c.fillStyle="#c8443a"; c.fillRect(x+W*p-2,y+H*(1-p),4,3); } break;
 default: M.drawObra(c,x,y,k); }
};
})(window.V);
