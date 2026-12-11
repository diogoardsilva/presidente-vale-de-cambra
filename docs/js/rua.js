/* Vista de rua em 3D simples (perspetiva verdadeira em metros): o que se vê depende do tipo de rua,
   do sítio (cidade, vila, aldeia, zona industrial, estrada) e do estado da rua no jogo. */
(function(V){
"use strict";
V.ruaTipo=function(nome){ const n=nome.toLowerCase(); if(/zona industrial|parque industrial|parque empresarial/.test(n)) return "ind";
 const w=n.split(" ")[0]; const m={avenida:"av",alameda:"av",rua:"rua",travessa:"trav",largo:"largo",praça:"largo",praceta:"largo",estrada:"estr",caminho:"cam",beco:"trav",viela:"trav",calçada:"trav",rotunda:"largo",urbanização:"rua",bairro:"rua",quinta:"cam",lugar:"cam",avenidas:"av"}; return m[w]||"rua"; };
V.ruaTipoNome={av:"Avenida",rua:"Rua",trav:"Travessa",largo:"Largo ou praça",estr:"Estrada",cam:"Caminho",ind:"Zona industrial"};
V.ruaUrbana=function(i){ const r=window.RUAS[i]; return r[4]==="cid"||r[4]==="vc"||r[4]==="mac"||r[2]==="Vale de Cambra"; };
V.ruaContexto=function(i){ const r=window.RUAS[i], tp=V.ruaTipo(r[0]); if(tp==="ind") return "ind"; if(tp==="estr") return "estr";
 if(r[4]==="cid"||r[2]==="Vale de Cambra") return "cidade"; if(r[4]==="vc"||r[4]==="mac") return "vila"; return "aldeia"; };
V.ruaContextoNome={cidade:"Centro da cidade",vila:"Vila",aldeia:"Aldeia",ind:"Zona industrial",estr:"Estrada"};
/* cores */
const RGB={}; function rgb(h){ if(RGB[h]) return RGB[h]; const n=parseInt(h.slice(1),16); return RGB[h]=[n>>16&255,n>>8&255,n&255]; }
const FOG=[206,224,234];
function fogc(h,z,extra){ const c=rgb(h); const f=Math.max(0,Math.min(0.7,(z-12)/170))+(extra||0); return `rgb(${Math.round(c[0]+(FOG[0]-c[0])*f)},${Math.round(c[1]+(FOG[1]-c[1])*f)},${Math.round(c[2]+(FOG[2]-c[2])*f)})`; }
function shade(h,k){ const c=rgb(h); return "#"+c.map(v=>Math.max(0,Math.min(255,Math.round(v*k))).toString(16).padStart(2,"0")).join(""); }
const LOJAS=["Café","Farmácia","Padaria","Talho","Mercearia","Cabeleireiro","Florista","Ótica","Papelaria","Pastelaria","Sapataria","Restaurante","Seguros","Imobiliária","Loja","Barbearia","Frutaria","Retrosaria"];
V.drawStreet=function(c,i,st,obras){ const x=c.getContext("2d"); const W=c.width,H=c.height, K=W/480; const r=window.RUAS[i]; const h0=V.hash(r[0]+r[1]+r[3]);
 const rnd=V.mul(h0); const R=()=>rnd(); const RI=(a,b)=>a+Math.floor(R()*(b-a+1)); const PK=a=>a[Math.floor(R()*a.length)];
 x.save(); x.imageSmoothingEnabled=true; x.lineJoin="round";
 const tipo=V.ruaTipo(r[0]); let ctx=V.ruaContexto(i); const largo=tipo==="largo";
 const narrow=tipo==="trav"||tipo==="cam";
 /* medidas em metros */
 const RW={av:15,ind:8,estr:7,cidade:6.6,vila:6,aldeia:4.8}; let rw=tipo==="av"?15:narrow?(tipo==="cam"?3.2:3.9):(RW[ctx]||6);
 const swW=st.ped?0:[0,1.5,2.9][st.pas]||0; const med=tipo==="av"?3:0;
 const cobble=(narrow&&ctx==="aldeia")||(tipo==="cam"&&st.pav<55);
 /* câmara */
 const camX=narrow?0:rw*0.2, camH=1.65, HZ=Math.round(H*0.44), F=W*0.86, ZN=0.9;
 const p=(X,Y,Z)=>{ Z=Math.max(ZN,Z); return [W/2+(X-camX)*F/Z, HZ+(camH-Y)*F/Z]; };
 const sc=z=>F/Math.max(ZN,z);
 function poly(pts,col){ x.fillStyle=col; x.beginPath(); pts.forEach((q,k)=>k?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])); x.closePath(); x.fill(); }
 function quadG(x1,z1,x2,z2,y,col){ poly([p(x1,y,z1),p(x2,y,z1),p(x2,y,z2),p(x1,y,z2)],col); } /* retângulo no chão */
 function wallZ(X,z1,z2,y1,y2,col){ poly([p(X,y1,z1),p(X,y1,z2),p(X,y2,z2),p(X,y2,z1)],col); } /* parede paralela à rua */
 function wallX(x1,x2,z,y1,y2,col){ poly([p(x1,y1,z),p(x2,y1,z),p(x2,y2,z),p(x1,y2,z)],col); } /* parede virada para nós */
 function line(a,b,col,w){ x.strokeStyle=col; x.lineWidth=w; x.beginPath(); x.moveTo(a[0],a[1]); x.lineTo(b[0],b[1]); x.stroke(); }
 /* ---------- céu, nuvens, serra ---------- */
 const sky=x.createLinearGradient(0,0,0,HZ); sky.addColorStop(0,"#5b9bd5"); sky.addColorStop(.7,"#a9cde6"); sky.addColorStop(1,"#dcebf3"); x.fillStyle=sky; x.fillRect(0,0,W,HZ+2);
 for(let k=0;k<4;k++){ const cx=R()*W, cy=HZ*(0.12+R()*0.4), w=(40+R()*60)*K; x.fillStyle="rgba(255,255,255,.85)"; for(let j=0;j<4;j++){ x.beginPath(); x.ellipse(cx+(j-1.5)*w*0.35,cy+Math.sin(j*2)*3*K,w*0.32,w*0.14,0,0,7); x.fill(); } }
 const ridge=(col,amp,base,fr,ph)=>{ x.fillStyle=col; x.beginPath(); x.moveTo(0,HZ+2); for(let px=0;px<=W;px+=4*K){ const u=px/W; x.lineTo(px,HZ-base*K-amp*K*(0.55+0.45*Math.sin(u*fr+ph))*(0.7+0.3*Math.sin(u*fr*3.1+ph*2))); } x.lineTo(W,HZ+2); x.fill(); };
 ridge("#9fb4b8",26,10,5,h0%7); ridge("#7f9c8a",16,4,7,h0%5+1);
 /* eucaliptal na encosta */
 x.fillStyle="rgba(70,100,70,.55)"; for(let k=0;k<90;k++){ const px=R()*W, py=HZ-R()*10*K; x.fillRect(px,py-3*K,1.2*K,3*K+R()*2*K); }
 /* ---------- chão ---------- */
 const grass=ctx==="aldeia"||ctx==="estr"; const gnd=grass?"#7da24f":ctx==="ind"?"#a3a59c":"#b8b2a4";
 const g2=x.createLinearGradient(0,HZ,0,H); g2.addColorStop(0,fogc(gnd,150)); g2.addColorStop(1,gnd); x.fillStyle=g2; x.fillRect(0,HZ,W,H-HZ);
 if(grass){ /* campos de milho e erva */ for(let k=0;k<6;k++){ const side=R()<.5?-1:1, z1=12+R()*80, z2=z1+10+R()*30, x1=side*(rw/2+3+R()*4), x2=side*(rw/2+30+R()*40); quadG(x1,z1,x2,z2,0,fogc(PK(["#8db356","#a7b95a","#6f9a45","#b9b06a"]),z1)); } }
 const ZF=160;
 /* ---------- estrada ---------- */
 const asf=Math.round(64+(100-st.pav)*0.5); const asfC=`rgb(${asf},${asf},${asf+5})`;
 if(st.ped){ quadG(-rw/2-swW,ZN,rw/2+swW,ZF,0,"#e7dfcd"); }
 else if(cobble){ quadG(-rw/2,ZN,rw/2,ZF,0,"#8d877b"); x.strokeStyle="rgba(50,48,44,.45)"; x.lineWidth=1; for(let z=ZN;z<40;z+=0.45){ line(p(-rw/2,0,z),p(rw/2,0,z),"rgba(50,48,44,.35)",Math.max(.5,sc(z)*0.02)); } for(let u=-rw/2;u<=rw/2;u+=0.6) line(p(u,0,ZN),p(u,0,40),"rgba(50,48,44,.25)",0.7*K); }
 else { quadG(-rw/2,ZN,rw/2,ZF,0,asfC);
  /* remendos e buracos */ if(st.pav<70){ const n=Math.round((75-st.pav)/5); for(let k=0;k<n;k++){ const z=3+R()*40, u=(R()-.5)*rw*0.8, s=0.4+R()*1.2; poly([p(u-s,0,z),p(u+s,0,z),p(u+s*0.8,0,z+s*1.5),p(u-s*0.7,0,z+s*1.4)],st.pav<45&&k%2?"#2e2d2f":"rgba(40,40,44,.45)"); } }
  if(st.pav<50){ for(let k=0;k<10;k++){ const z=2+R()*25, u=(R()-.5)*rw; line(p(u,0,z),p(u+0.3,0,z+1.5),"rgba(25,25,25,.6)",1*K); } }
  /* marcações */
  if(!narrow&&!(ctx==="aldeia"&&rw<5.5)){ const dash=(X)=>{ for(let z=2;z<ZF;z+=6){ quadG(X-0.07,z,X+0.07,z+3,0.01,fogc("#f4f0e0",z)); } };
   if(tipo==="av"){ dash(-rw/4-med/4); dash(rw/4+med/4); } else dash(0);
   if(ctx==="estr"||ctx==="ind"){ quadG(-rw/2+0.15,ZN,-rw/2+0.27,ZF,0.01,"#f4f0e0"); quadG(rw/2-0.27,ZN,rw/2-0.15,ZF,0.01,"#f4f0e0"); } }
  if(med){ quadG(-med/2,ZN,med/2,ZF,0.15,"#6f9a4a"); wallZ(-med/2,ZN,ZF,0,0.15,"#b9b4a6"); }
  if(st.cic){ const a=rw/2-(st.est?2.3:0)-1.6, b=a+1.4; quadG(a,ZN,b,ZF,0.012,"#3a8f55"); for(let z=4;z<60;z+=12){ quadG(a+0.4,z,b-0.4,z+0.9,0.015,"#e8f2ea"); } }
  if(st.est){ for(let z=4;z<70;z+=5.5) quadG(rw/2-2.2,z,rw/2-2.1,z+0.12,0.012,"#f4f0e0"); quadG(rw/2-2.2,ZN,rw/2-2.1,ZF,0.012,"#f4f0e0"); }
  /* passadeira */ if(st.pass||(ctx==="cidade"||ctx==="vila"||tipo==="av")&&tipo!=="cam"&&tipo!=="trav"){ const z0=st.pass?7:9; if(st.pass) quadG(-rw/2,z0-0.6,rw/2,z0+3.6,0.05,"#8a5a4a"); for(let u=-rw/2+0.3;u<rw/2-0.3;u+=1){ quadG(u,z0,u+0.5,z0+3,st.pass?0.07:0.012,"#f5f1e4"); } }
  if(st.san){ for(let z=5;z<60;z+=14){ quadG(rw/2-0.45,z,rw/2-0.05,z+0.6,0.012,"#3b3b38"); } const mz=14; poly([p(0.9,0.01,mz),p(1.6,0.01,mz),p(1.6,0.01,mz+0.7),p(0.9,0.01,mz+0.7)],"#4a4a46"); }
 }
 /* passeios em calçada portuguesa e lancis de granito */
 if(swW&&!st.ped){ [-1,1].forEach(s=>{ const a=s*rw/2, b=s*(rw/2+swW); quadG(Math.min(a,b),ZN,Math.max(a,b),ZF,0.15,"#ebe5d6"); wallZ(a,ZN,ZF,0,0.15,"#b5b0a3");
   x.strokeStyle="rgba(35,35,35,.5)"; for(let z=1.5;z<45;z+=1.1){ const pts=[]; for(let k=0;k<=8;k++){ const u=k/8; const q=p(a+(b-a)*u,0.151,z+Math.sin(u*6.28+z)*0.35); pts.push(q); } x.lineWidth=Math.max(.6,sc(z)*0.05); x.beginPath(); pts.forEach((q,k)=>k?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])); x.stroke(); } }); }
 else if(!st.ped&&ctx!=="ind"){ [-1,1].forEach(s=>{ quadG(Math.min(s*rw/2,s*(rw/2+0.8)),ZN,Math.max(s*rw/2,s*(rw/2+0.8)),ZF,0.01,grass?"#a08f6a":"#a7a196"); }); }
 /* ---------- objetos verticais (desenhados do fundo para a frente) ---------- */
 const items=[]; const add=(z,f)=>items.push([z,f]);
 const edge=s=>s*(rw/2+swW+(swW?0:0.8));
 /* edifício genérico: face lateral + topo frontal + telhado */
 function building(s,z1,z2,o){ const xs=edge(s)+s*(o.set||0), dep=o.dep||10, xe=xs+s*dep, h=o.h, wall=o.wall;
  add(z1,()=>{ const zz=z1;
   /* face virada para nós (empena) */ wallX(xs,xe,z1,0,h,fogc(shade(wall,0.82),zz));
   if(o.roof==="telha"){ const xr=xs+s*dep/2, rh=o.rh||2.4; poly([p(xs,h,z1),p(xe,h,z1),p(xr,h+rh,z1)],fogc(shade(wall,0.82),zz)); poly([p(xs-s*0.4,h-0.2,z1-0.3),p(xs-s*0.4,h-0.2,z2),p(xr,h+rh,z2),p(xr,h+rh,z1-0.3)],fogc(o.tc||"#b4502f",zz));
    x.strokeStyle=fogc("#7e3520",zz); x.lineWidth=Math.max(.5,sc(z1)*0.03); for(let z=z1;z<z2;z+=0.5){ line(p(xs-s*0.4,h-0.2,z),p(xr,h+rh,z),x.strokeStyle,x.lineWidth); } }
   else if(o.roof==="plano"){ wallZ(xs,z1,z2,h,h+0.9,fogc(shade(wall,0.92),zz)); wallX(xs,xe,z1,h,h+0.9,fogc(shade(wall,0.75),zz)); }
   else if(o.roof==="chapa"){ poly([p(xs,h,z1),p(xs,h,z2),p(xe,h+1.5,z2),p(xe,h+1.5,z1)],fogc("#8d97a3",zz)); }
   /* fachada para a rua */
   wallZ(xs,z1,z2,0,h,fogc(wall,zz));
   if(o.pedra){ x.strokeStyle=fogc("#6e685d",zz); for(let y=0.45;y<h;y+=0.45) line(p(xs,y,z1),p(xs,y,z2),x.strokeStyle,Math.max(.5,sc(z1)*0.02)); for(let z=z1;z<z2;z+=0.9) for(let y=0;y<h;y+=0.9) line(p(xs,y,z+((y*2)%0.9)),p(xs,y+0.45,z+((y*2)%0.9)),x.strokeStyle,Math.max(.4,sc(z)*0.015)); }
   if(o.azul){ x.fillStyle=fogc("#3b6fb5",zz,0.1); for(let z=z1+0.2;z<z2-0.2;z+=0.3) for(let y=0.3;y<h-0.3;y+=0.3){ const q=p(xs,y,z), d=Math.max(1,sc(z)*0.1); x.fillRect(q[0]-d/2,q[1]-d/2,d,d); } }
   if(o.metal){ x.strokeStyle=fogc("#8a939b",zz); for(let z=z1;z<z2;z+=0.6) line(p(xs,0,z),p(xs,h,z),x.strokeStyle,Math.max(.5,sc(z)*0.04)); }
   /* andares e janelas */
   const fl=o.fl||1, fh=h/fl, bays=Math.max(1,Math.round((z2-z1)/(o.bay||3)));
   for(let f=0;f<fl;f++) for(let b=0;b<bays;b++){ const za=z1+(z2-z1)*(b+0.25)/bays, zb=z1+(z2-z1)*(b+0.75)/bays; if(sc(za)*(zb-za)<1.2) continue;
    if(f===0&&o.loja&&b%2===0){ /* loja: montra, toldo e letreiro */ wallZ(xs,za-0.3,zb+0.3,0.2,2.6,fogc("#2c4f6f",za)); wallZ(xs,za-0.1,zb+0.1,0.3,2.5,fogc("#7fb0d8",za,0.05)); const tc=o.toldo||PK(["#c8443a","#2f7a5a","#2c4f8f","#d98b2b"]);
     poly([p(xs,2.9,za-0.3),p(xs,2.9,zb+0.3),p(xs-s*1.1,2.5,zb+0.3),p(xs-s*1.1,2.5,za-0.3)],fogc(tc,za));
     const nm=o.nomes&&o.nomes[b%o.nomes.length]; if(nm&&sc(za)>14){ const q1=p(xs,3.3,za), q2=p(xs,3.3,zb); wallZ(xs,za-0.3,zb+0.3,3.0,3.6,fogc("#f4efe2",za)); x.fillStyle=fogc("#1b1a12",za); x.font=`700 ${Math.max(7,Math.min(18,sc(zb)*0.42))}px "Inter Jogo",sans-serif`; x.textAlign="center"; x.fillText(nm,(q1[0]+q2[0])/2,(q1[1]+q2[1])/2+3); }
     continue; }
    if(f===0&&b===Math.floor(bays/2)&&!o.metal){ wallZ(xs,za,zb-0.2,0,2.3,fogc(o.porta||"#6b4a2a",za)); continue; }
    if(o.metal){ if(f===0&&b%3===1) wallZ(xs,za-0.8,zb+0.8,0,4.5,fogc("#5d6a78",za)); continue; }
    const y1=f*fh+fh*0.3, y2=f*fh+fh*0.78; wallZ(xs,za-0.08,zb+0.08,y1-0.08,y2+0.08,fogc("#d6cfbd",za)); wallZ(xs,za,zb,y1,y2,fogc(o.vidro||"#4d6f96",za,0.05));
    if(o.portadas){ const w=(zb-za)*0.45; wallZ(xs,za-w,za,y1,y2,fogc(o.portadas,za)); wallZ(xs,zb,zb+w,y1,y2,fogc(o.portadas,za)); }
    if(f>0&&o.varanda&&R()<0.6){ poly([p(xs,y1-0.3,za-0.3),p(xs,y1-0.3,zb+0.3),p(xs-s*0.9,y1-0.3,zb+0.3),p(xs-s*0.9,y1-0.3,za-0.3)],fogc("#c9c2b2",za)); x.strokeStyle=fogc("#2a2a2a",za); line(p(xs-s*0.9,y1+0.6,za-0.3),p(xs-s*0.9,y1+0.6,zb+0.3),x.strokeStyle,Math.max(.6,sc(za)*0.05)); }
    if(f>0&&o.roupa&&R()<0.25){ const q=p(xs-s*0.6,y1-0.2,(za+zb)/2); x.fillStyle=PK(["#e05f50","#4a7fd0","#f2d14b","#ffffff"]); x.fillRect(q[0]-3*K,q[1],2.5*K,4*K); x.fillRect(q[0]+1*K,q[1],2.5*K,3*K); } }
   if(o.placa&&sc(z1)>6){ const q1=p(xs,o.h*0.75,z1+2), q2=p(xs,o.h*0.75,Math.min(z2,z1+14)); wallZ(xs,z1+2,Math.min(z2,z1+14),o.h*0.62,o.h*0.9,fogc("#1f4f8f",z1)); x.fillStyle="#fff"; x.font=`700 ${Math.max(7,Math.min(20,sc(z1+8)*0.9))}px "Inter Jogo",sans-serif`; x.textAlign="center"; x.fillText(o.placa,(q1[0]+q2[0])/2,(q1[1]+q2[1])/2+4); }
  }); }
 function muro(s,z1,z2,h,col,pedra){ const X=edge(s)+s*0.1; add(z1+0.01,()=>{ wallZ(X,z1,z2,0,h,fogc(col,z1)); wallX(X,X+s*0.4,z1,0,h,fogc(shade(col,0.8),z1)); wallZ(X,z1,z2,h,h+0.12,fogc(shade(col,1.1),z1)); if(pedra){ x.strokeStyle=fogc("#5d584f",z1); for(let y=0.35;y<h;y+=0.35) line(p(X,y,z1),p(X,y,z2),x.strokeStyle,Math.max(.4,sc(z1)*0.02)); } }); }
 function arvore(X,z,k){ add(z,()=>{ const s=sc(z); const [bx,by]=p(X,0,z); if(by<HZ-2) return;
  if(k==="euca"){ x.fillStyle=fogc("#d9d0bd",z); x.fillRect(bx-0.15*s,by-14*s,0.3*s,14*s); x.fillStyle=fogc("#6d8f6a",z); for(let j=0;j<5;j++){ x.beginPath(); x.ellipse(bx+(j-2)*0.6*s,by-(11+j%3*2)*s,1.3*s,2.2*s,0,0,7); x.fill(); } }
  else if(k==="pinho"){ x.fillStyle=fogc("#6b4a33",z); x.fillRect(bx-0.18*s,by-9*s,0.36*s,9*s); x.fillStyle=fogc("#2f5a2c",z); x.beginPath(); x.ellipse(bx,by-9.5*s,3.2*s,1.6*s,0,0,7); x.fill(); x.fillStyle=fogc("#3e6d37",z); x.beginPath(); x.ellipse(bx-0.6*s,by-10*s,2*s,0.9*s,0,0,7); x.fill(); }
  else { x.fillStyle=fogc("#5b4030",z); x.fillRect(bx-0.14*s,by-3.2*s,0.28*s,3.2*s); x.fillStyle=fogc("#3f7a35",z); x.beginPath(); x.arc(bx,by-4.6*s,1.9*s,0,7); x.fill(); x.fillStyle=fogc("#5a9a45",z); x.beginPath(); x.arc(bx-0.6*s,by-5.1*s,0.9*s,0,7); x.fill(); if(swW){ poly([p(X-0.5,0.16,z-0.5),p(X+0.5,0.16,z-0.5),p(X+0.5,0.16,z+0.5),p(X-0.5,0.16,z+0.5)],fogc("#7a6a52",z)); } } }); }
 function candeeiro(s,z,tipoL){ const X=s*(rw/2+Math.max(0.4,swW*0.25)); add(z,()=>{ const s2=sc(z); const [bx,by]=p(X,0,z);
  if(tipoL==="led"){ x.fillStyle=fogc("#7d848a",z); x.fillRect(bx-0.07*s2,by-7*s2,0.14*s2,7*s2); const a=p(X-s*1.4,7,z); line([bx,by-7*s2],a,fogc("#7d848a",z),Math.max(1,0.1*s2)); x.fillStyle="#f1f6ff"; x.fillRect(a[0]-0.35*s2,a[1]-0.08*s2,0.7*s2,0.18*s2); }
  else if(tipoL==="poste"){ x.fillStyle=fogc("#9a958a",z); x.fillRect(bx-0.12*s2,by-8*s2,0.24*s2,8*s2); const a=p(X-s*0.9,6.5,z); line([bx,by-6.5*s2],a,fogc("#4a4a46",z),Math.max(1,0.07*s2)); x.fillStyle="#f2c84b"; x.fillRect(a[0]-0.2*s2,a[1],0.4*s2,0.2*s2); }
  else { x.fillStyle=fogc("#2e4a33",z); x.fillRect(bx-0.07*s2,by-4.2*s2,0.14*s2,4.2*s2); x.fillStyle=fogc("#2e4a33",z); x.fillRect(bx-0.22*s2,by-4.9*s2,0.44*s2,0.7*s2); x.fillStyle="#f2d68b"; x.fillRect(bx-0.15*s2,by-4.8*s2,0.3*s2,0.45*s2); } }); }
 function carro(X,z,col,parado){ add(z,()=>{ const w=1.75,l=4.2; const x1=X-w/2,x2=X+w/2; wallX(x1,x2,z,0.3,1.05,fogc(col,z)); poly([p(x1+0.2,1.05,z+0.6),p(x2-0.2,1.05,z+0.6),p(x2-0.3,1.5,z+1.2),p(x1+0.3,1.5,z+1.2)],fogc("#8fb5cf",z)); wallX(x1+0.3,x2-0.3,z+1.2,1.5,1.55,fogc(shade(col,0.8),z));
   const side=X>camX?x1:x2; wallZ(side,z,z+l,0.3,1.05,fogc(shade(col,0.85),z)); const s2=sc(z); [p(x1+0.25,0,z),p(x2-0.25,0,z)].forEach(q=>{ x.fillStyle="#1b1a1a"; x.fillRect(q[0]-0.2*s2,q[1]-0.45*s2,0.4*s2,0.45*s2); }); x.fillStyle=parado?"#b53a2f":"#ff5a3a"; [p(x1+0.25,0.85,z),p(x2-0.25,0.85,z)].forEach(q=>x.fillRect(q[0]-0.12*s2,q[1]-0.06*s2,0.24*s2,0.14*s2)); }); }
 function pessoa(X,z,col){ add(z,()=>{ const s2=sc(z); const [bx,by]=p(X,0.15,z); x.fillStyle=fogc("#2a2a2a",z); x.fillRect(bx-0.18*s2,by-0.85*s2,0.14*s2,0.85*s2); x.fillRect(bx+0.04*s2,by-0.85*s2,0.14*s2,0.85*s2); x.fillStyle=fogc(col,z); x.fillRect(bx-0.25*s2,by-1.5*s2,0.5*s2,0.7*s2); x.fillStyle=fogc("#e0b38e",z); x.beginPath(); x.arc(bx,by-1.68*s2,0.15*s2,0,7); x.fill(); }); }
 /* ---------- recheio de cada lado, por contexto ---------- */
 const WALLS=["#f4efe2","#efe3c8","#f2dcc6","#e9eef0","#f4e9b8","#e7d6c9","#f3f0ea"];
 const fabs=V.BIZ0.filter(b=>b[6]==="fab"&&b[3]===V.ruaFreg(i)).map(b=>b[1]); const fabsAll=V.BIZ0.filter(b=>b[6]==="fab").map(b=>b[1]);
 [-1,1].forEach(s=>{ let z=2+R()*3;
  if(largo&&z<4) z=4;
  while(z<(largo?28:ZF)){ let L;
   if(ctx==="cidade"||tipo==="av"){ L=RI(8,15); const fl=tipo==="av"?RI(5,7):RI(2,5); const old=fl<=2&&R()<.6;
    building(s,z,z+L,{h:fl*3+(old?0:0.5),fl,wall:PK(WALLS),roof:old?"telha":"plano",azul:R()<.18,loja:tipo!=="trav"&&R()<.75,nomes:[PK(LOJAS),PK(LOJAS)],varanda:!old,portadas:old?PK(["#3f6a3a","#6b4a2a","#7a2a2a"]):null,roupa:old,set:tipo==="av"?2:0,dep:12,bay:3});
    z+=L+(R()<.12?RI(2,4):0); }
   else if(ctx==="vila"){ L=RI(9,13); if(R()<.8){ const set=RI(3,6); muro(s,z,z+L+0.01,1.2,PK(["#e9e2d0","#d8d0bd","#9a9488"]),R()<.3); building(s,z+1.5,z+L-1.5,{h:6,fl:2,wall:PK(WALLS),roof:"telha",tc:PK(["#b4502f","#c4652e","#a8452c"]),set,dep:10,bay:3,portadas:PK(["#3f6a3a","#6b4a2a","#ffffff","#7a2a2a"]),varanda:R()<.4}); if(R()<.5) arvore(edge(s)+s*(set*0.5+0.5),z+L*0.7,PK(["copa","pinho"])); }
    else building(s,z,z+L,{h:6.5,fl:2,wall:PK(WALLS),roof:"telha",loja:true,nomes:[PK(LOJAS)],dep:10,bay:3});
    z+=L+RI(1,6); }
   else if(ctx==="aldeia"){ const k=R(); if(k<.42){ L=RI(7,11); building(s,z,z+L,{h:R()<.5?3.2:5.8,fl:R()<.5?1:2,wall:"#9c968a",pedra:true,roof:"telha",tc:PK(["#a8452c","#9a4a30","#b4502f"]),dep:8,bay:3.2,portadas:PK(["#6b4a2a","#3f6a3a"]),porta:"#5a3a22",set:R()<.4?RI(1,3):0,roupa:R()<.4}); z+=L+RI(0,4); }
    else if(k<.75){ L=RI(10,25); muro(s,z,z+L,1.3,"#8f897c",true); if(R()<.5){ /* ramada de videira sobre o muro */ add(z+0.02,()=>{ const X=edge(s)+s*0.1; for(let zz=z;zz<z+L;zz+=3){ wallZ(X,zz,zz+0.15,0,2.4,fogc("#8a8478",zz)); } poly([p(X,2.4,z),p(X,2.4,z+L),p(X+s*3,2.6,z+L),p(X+s*3,2.6,z)],fogc("#4f8a3a",z)); x.fillStyle=fogc("#3d6e2e",z); for(let zz=z;zz<z+L;zz+=0.8){ const q=p(X+s*0.2,2.2,zz); x.fillRect(q[0]-1*K,q[1],2*K,3*K+sc(zz)*0.3); } }); }
     else for(let t=0;t<3;t++) arvore(edge(s)+s*RI(5,12),z+R()*L,PK(["euca","euca","pinho"])); z+=L+RI(0,3); }
    else if(k<.85){ L=6; /* espigueiro de granito */ add(z+3,()=>{ const X=edge(s)+s*4; for(let q=0;q<2;q++){ wallX(X+s*q*1.6,X+s*(q*1.6+0.35),z+3,0,1.1,fogc("#7f796c",z)); wallX(X+s*q*1.6+s*-0.1,X+s*(q*1.6+0.45),z+3,1.1,1.25,fogc("#9a9488",z)); } wallX(X-s*0.2,X+s*2.2,z+3,1.25,3.2,fogc("#a59f90",z)); poly([p(X-s*0.4,3.2,z+3),p(X+s*2.4,3.2,z+3),p(X+s,4.1,z+3)],fogc("#a8452c",z)); const t=p(X+s,4.1,z+3); line(t,[t[0],t[1]-sc(z+3)*0.6],fogc("#7f796c",z),Math.max(1,sc(z+3)*0.08)); }); z+=L+RI(2,6); }
    else { L=RI(8,20); for(let t=0;t<4;t++) arvore(edge(s)+s*RI(2,14),z+R()*L,PK(["euca","pinho","copa"])); z+=L; } }
   else if(ctx==="ind"){ L=RI(30,55); const set=6; add(z,()=>{ const X=edge(s)+s*0.2; for(let zz=z;zz<z+L;zz+=2.5) wallZ(X,zz,zz+0.08,0,2,fogc("#5e6a5e",zz)); x.strokeStyle=fogc("#6f7a70",z); line(p(X,1.95,z),p(X,1.95,z+L),x.strokeStyle,Math.max(.5,sc(z)*0.04)); });
    const nome=(fabs.length?fabs:fabsAll)[RI(0,(fabs.length?fabs:fabsAll).length-1)]; building(s,z+2,z+L-2,{h:RI(8,11),fl:1,wall:PK(["#c9ced2","#b6c2cc","#d8d6cc"]),roof:"chapa",metal:true,set,dep:30,placa:nome}); if(R()<.6) add(z+5,()=>{ const X=edge(s)+s*3; wallX(X-1.2,X+1.2,z+5,0.5,3.6,fogc("#e8e8e0",z)); wallX(X-1.2,X+1.2,z+5,0.3,0.5,fogc("#2a2a2a",z)); }); z+=L+RI(2,8); }
   else { /* estrada: eucaliptal e pinhal */ L=RI(6,14); for(let t=0;t<3;t++) arvore(edge(s)+s*RI(2,16),z+R()*L,PK(["euca","euca","pinho"])); if(R()<.08) building(s,z,z+9,{h:5.8,fl:2,wall:PK(WALLS),roof:"telha",set:RI(4,8),dep:9,bay:3}); z+=L; } } });
 /* largo: praça aberta, igreja e cruzeiro */
 if(largo){ quadG(-25,28,25,72,0.02,"#e5ddc9"); x.strokeStyle="rgba(40,40,40,.4)"; for(let zz=30;zz<70;zz+=2.2){ line(p(-25,0.03,zz),p(25,0.03,zz),x.strokeStyle,Math.max(.5,sc(zz)*0.04)); }
  [-1,1].forEach(s=>{ for(let zz=30;zz<70;zz+=11) building(s,zz,zz+10,{h:RI(6,9),fl:RI(2,3),wall:PK(WALLS),roof:"telha",set:14,dep:10,bay:3,portadas:"#3f6a3a"}); });
  add(72,()=>{ const zz=72; wallX(-6,6,zz,0,11,fogc("#f4f1e8",zz)); wallX(-6,-5.2,zz,0,11,fogc("#9a9488",zz)); wallX(5.2,6,zz,0,11,fogc("#9a9488",zz)); poly([p(-6.4,11,zz),p(6.4,11,zz),p(0,15.5,zz)],fogc("#f4f1e8",zz)); line(p(-6.4,11,zz),p(0,15.5,zz),fogc("#9a9488",zz),2*K); line(p(6.4,11,zz),p(0,15.5,zz),fogc("#9a9488",zz),2*K);
   wallX(-1.4,1.4,zz,0,4.2,fogc("#5a3a22",zz)); wallX(-0.9,0.9,zz,7,9,fogc("#4d6f96",zz)); const t=p(0,15.5,zz); line(t,[t[0],t[1]-1.8*sc(zz)],fogc("#7f796c",zz),2*K); line([t[0]-0.6*sc(zz),t[1]-1.2*sc(zz)],[t[0]+0.6*sc(zz),t[1]-1.2*sc(zz)],fogc("#7f796c",zz),2*K);
   wallX(6,10,zz+1,0,17,fogc("#f4f1e8",zz)); wallX(6.8,9.2,zz+1,12.5,15,fogc("#2a2a2a",zz)); poly([p(5.8,17,zz+1),p(10.2,17,zz+1),p(8,19.5,zz+1)],fogc("#9a9488",zz)); });
  add(48,()=>{ const zz=48; wallX(-1.2,1.2,zz,0,0.6,fogc("#9a9488",zz)); wallX(-0.2,0.2,zz,0.6,4.2,fogc("#a59f90",zz)); wallX(-0.9,0.9,zz,3.2,3.6,fogc("#a59f90",zz)); });
  [[-8,40],[8,44],[-9,58],[9,60]].forEach(([X,zz])=>arvore(X,zz,"copa")); }
 /* fecho ao fundo nas ruas de cidade e travessas */
 if((ctx==="cidade"&&tipo!=="av"&&!largo&&R()<.6)||tipo==="trav"&&ctx!=="aldeia"){ const zz=RI(70,110); add(zz,()=>{ wallX(-rw/2-swW-3,rw/2+swW+3,zz,0,RI(7,13),fogc(PK(WALLS),zz)); for(let u=-rw/2;u<rw/2;u+=2.4) for(let y=1;y<10;y+=3) wallX(u,u+1,zz,y,y+1.4,fogc("#4d6f96",zz)); }); }
 /* mobiliário urbano */
 const lampT=st.luz===2?"led":(ctx==="aldeia"||ctx==="estr"||ctx==="vila"&&st.luz===0)?"poste":"antigo";
 if(st.luz||ctx==="aldeia"||ctx==="estr"){ for(let z=6;z<ZF;z+=(lampT==="poste"?32:24)){ candeeiro(1,z,lampT); if(tipo==="av"||st.luz===2&&rw>7) candeeiro(-1,z+12,lampT); }
  if(lampT==="poste"){ add(ZF,()=>{ for(let k=0;k<3;k++){ x.strokeStyle="rgba(30,30,30,.55)"; x.lineWidth=0.8*K; x.beginPath(); for(let z=6;z<ZF;z+=32){ const q=p(rw/2+0.4,7.8-k*0.35,z); z===6?x.moveTo(q[0],q[1]):x.lineTo(q[0],q[1]); } x.stroke(); } }); } }
 if(st.arv||tipo==="av"){ for(let z=5;z<ZF;z+=9){ arvore(-(rw/2+Math.max(0.8,swW*0.55)),z,"copa"); arvore(rw/2+Math.max(0.8,swW*0.55),z+4.5,"copa"); if(med) arvore(0,z+2,"copa"); } }
 if(!st.ped&&ctx!=="estr"&&(st.est||ctx==="cidade"||ctx==="vila")){ const n=st.est?7:RI(1,4); for(let k=0;k<n;k++){ carro(rw/2-1.1,8+k*(st.est?5.5:RI(8,20)),PK(["#c8443a","#4a7fd0","#e8e8e0","#2a2a2a","#9a9a96","#f2f2ee","#6b7d99"]),true); } }
 if(!st.ped&&R()<.7&&ctx!=="aldeia") carro(-rw/4,RI(25,60),PK(["#e8e8e0","#2a2a2a","#9a9a96","#c8443a"]),false);
 if(ctx==="ind") add(18,()=>{ /* camião */ const X=-rw/4, zz=30; wallX(X-1.25,X+1.25,zz,0.6,3.8,fogc("#e9e7df",zz)); wallX(X-1.25,X+1.25,zz,0.4,0.6,fogc("#222",zz)); });
 const npes=ctx==="cidade"?RI(3,6):ctx==="vila"?RI(1,3):RI(0,2); for(let k=0;k<npes;k++){ const s=R()<.5?-1:1; pessoa(s*(rw/2+Math.max(0.6,swW*0.5)),RI(6,40),PK(["#c8443a","#2f7a5a","#3c6fb5","#d98b2b","#6b4a8a","#4a4a4a"])); }
 if(st.ped){ for(let z=8;z<50;z+=10){ add(z,()=>{ const zz=z; [-1.6,1.6].forEach(u=>{ const X=u; wallX(X-0.4,X+0.4,zz,0.7,0.75,fogc("#f4efe2",zz)); wallX(X-0.05,X+0.05,zz,0,0.7,fogc("#555",zz)); poly([p(X-1.2,2.2,zz),p(X+1.2,2.2,zz),p(X,2.8,zz)],fogc(PK(["#e05f50","#f4efe2","#2f7a5a"]),zz)); wallX(X-0.03,X+0.03,zz,0.75,2.2,fogc("#555",zz)); }); }); } }
 if(st.z30&&ctx!=="estr") add(5,()=>{ const X=rw/2+Math.max(0.5,swW*0.6), zz=5, s2=sc(zz); const [bx,by]=p(X,0,zz); x.fillStyle="#555"; x.fillRect(bx-0.05*s2,by-2.4*s2,0.1*s2,2.4*s2); x.fillStyle="#f4efd8"; x.beginPath(); x.arc(bx,by-2.6*s2,0.34*s2,0,7); x.fill(); x.strokeStyle="#c8443a"; x.lineWidth=0.09*s2; x.stroke(); x.fillStyle="#1b1a12"; x.font=`700 ${Math.round(0.3*s2)}px "Inter Jogo",sans-serif`; x.textAlign="center"; x.fillText("30",bx,by-2.5*s2); });
 if(ctx==="estr") add(4,()=>{ /* rails de proteção */ [-1,1].forEach(s=>{ const X=s*(rw/2+0.5); wallZ(X,ZN+1,60,0.5,0.8,fogc("#b9bfc4",20)); for(let z=2;z<60;z+=4){ const a=p(X,0,z),b=p(X,0.8,z); line(a,b,fogc("#7d848a",z),Math.max(1,sc(z)*0.08)); } }); });
 if(obras){ for(let k=0;k<6;k++){ const zz=4+k*2.5, X=(k%2?0.4:-0.4)*rw/2; add(zz,()=>{ const s2=sc(zz), [bx,by]=p(X,0,zz); x.fillStyle="#f28a2b"; x.beginPath(); x.moveTo(bx,by-0.75*s2); x.lineTo(bx+0.22*s2,by); x.lineTo(bx-0.22*s2,by); x.fill(); x.fillStyle="#f4efd8"; x.fillRect(bx-0.12*s2,by-0.45*s2,0.24*s2,0.1*s2); }); }
  add(10,()=>{ const zz=10; wallX(-rw/2+0.3,0.5,zz,0.6,1.0,fogc("#f4efe2",zz)); for(let u=-rw/2+0.3;u<0.5;u+=0.6) wallX(u,u+0.3,zz,0.6,1.0,"#c8443a"); }); }
 items.sort((a,b)=>b[0]-a[0]).forEach(it=>it[1]());
 /* placa toponímica em azulejo, como nas esquinas */
 { const name=r[0], s=K; x.font=`700 ${13*s}px "Inter Jogo",sans-serif`; const tw=Math.min(W*0.62,x.measureText(name).width+24*s); const ph=40*s, px=10*s, py=10*s;
  x.fillStyle="rgba(0,0,0,.35)"; x.fillRect(px+3*s,py+3*s,tw,ph); x.fillStyle="#f7f5ee"; x.fillRect(px,py,tw,ph); x.strokeStyle="#1f4fa0"; x.lineWidth=3*s; x.strokeRect(px+3*s,py+3*s,tw-6*s,ph-6*s);
  x.fillStyle="#1f4fa0"; x.textAlign="center"; x.fillText(name,px+tw/2,py+19*s,tw-14*s); x.font=`500 ${10*s}px "Inter Jogo",sans-serif`; x.fillText((r[1]||r[2])+" · "+r[3],px+tw/2,py+32*s,tw-14*s); }
 if(obras){ x.fillStyle="#f2c84b"; x.fillRect(W/2-70*K,H-34*K,140*K,24*K); x.strokeStyle="#1b1a12"; x.lineWidth=2*K; x.strokeRect(W/2-70*K,H-34*K,140*K,24*K); x.fillStyle="#1b1a12"; x.font=`700 ${13*K}px "Inter Jogo",sans-serif`; x.textAlign="center"; x.fillText("RUA EM OBRAS",W/2,H-17*K); }
 x.restore(); };
})(window.V);
