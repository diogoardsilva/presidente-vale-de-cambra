/* Pequenas animações: confetes nas vitórias, efeitos a flutuar depois de decidir, números do topo a saltar */
(function(V){
"use strict";
const {$}=V;
V.confetes=function(cores){ if(matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches) return; let c=$("#confetes"); if(c) c.remove(); c=document.createElement("canvas"); c.id="confetes"; document.body.appendChild(c);
 const W=c.width=innerWidth*devicePixelRatio, H=c.height=innerHeight*devicePixelRatio; const x=c.getContext("2d"); const C=cores||["#f5c542","#3b7be0","#7cd56a","#ff6b5b","#ffffff","#b98cff"];
 const P=Array.from({length:160},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*W*.022,vy:-Math.random()*H*.025-H*.006,r:(4+Math.random()*6)*devicePixelRatio,a:Math.random()*6,va:(Math.random()-.5)*.3,c:C[Math.floor(Math.random()*C.length)]}));
 const t0=performance.now(); const f=t=>{ const dt=Math.min(32,16); x.clearRect(0,0,W,H); P.forEach(p=>{ p.vy+=H*.0006; p.vx*=.99; p.x+=p.vx; p.y+=p.vy; p.a+=p.va; x.save(); x.translate(p.x,p.y); x.rotate(p.a); x.fillStyle=p.c; x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2); x.restore(); }); if(t-t0<3200) requestAnimationFrame(f); else c.remove(); }; requestAnimationFrame(f); };
/* depois de uma decisão, os efeitos sobem do centro do ecrã */
V.flutua=function(h){ (h||[]).slice(0,4).forEach((x,i)=>setTimeout(()=>{ const e=document.createElement("div"); e.className="flut "+(x[1]||""); e.textContent=x[0]; e.style.top=(38+i*6)+"%"; document.body.appendChild(e); setTimeout(()=>e.remove(),1900); },i*180)); };
const dec0=V.decide; V.decide=function(uid,oi){ const S=V.getS(); const d=S&&S.dec.find(x=>x.uid===uid); const c=d&&V.scen(d); const r=dec0.apply(V,arguments); try{ const ev=window.event; if(c&&ev&&ev.type==='click'&&!document.hidden) V.flutua(V.effHint(c[6][oi][2])); }catch(e){} return r; };
/* confetes quando se ganha uma eleição */
const noite0=V.electionNight; if(noite0) V.electionNight=function(race,res,opts,cb){ const r=noite0.apply(V,arguments); if(opts&&opts.won) setTimeout(()=>V.confetes(),2600); return r; };
/* números do topo saltam quando mudam */
function vigia(){ ["cCash","cAppr","cDate","cVer"].forEach(id=>{ const el=document.getElementById(id); if(!el) return; let ant=el.textContent; new MutationObserver(()=>{ const t=el.textContent; if(t!==ant){ ant=t; el.classList.remove("bump"); void el.offsetWidth; el.classList.add("bump"); } }).observe(el,{childList:true,subtree:true,characterData:true}); }); }
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",vigia); else vigia();
})(window.V);
