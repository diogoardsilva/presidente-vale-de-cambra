/* Jogos guardados: cada jogo tem a sua própria gravação (no aparelho e na conta).
   Nada é apagado nem substituído por outro jogo; um jogo novo não apaga o anterior. */
(function(V){
"use strict";
const MAIN="vdc-presidente-v3", MPK="vdc-presidente-mp", IDX="vdc-jogos-idx", BK=g=>"vdc-jogo-"+g, PRE=g=>"vdc-pre-"+g;
let db=null, uid=null, ready=false, timer=null, pend={}, busy=false;
V.nuvem={estado:"a ligar"};
const ls={ get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set(k,v){ try{ localStorage.setItem(k,v); return true; }catch(e){ return false; } }, del(k){ try{ localStorage.removeItem(k); }catch(e){} } };
function idx(){ try{ return JSON.parse(ls.get(IDX)||"[]"); }catch(e){ return []; } }
function setIdx(a){ a.sort((x,y)=>(y.at||0)-(x.at||0)); ls.set(IDX,JSON.stringify(a.slice(0,40))); }
function meta(S,src){ const m={gid:S.gid,nome:S.nome,sigla:S.par&&S.par.sigla,cor:S.par&&S.par.cor,t:S.t,over:!!S.over,mand:S.mand,at:S.savedAt||Date.now(),src:src||"aparelho"}; if(S.mp){ m.mp=S.mp.mode; m.code=S.mp.code||""; m.eu=V.MP&&V.MP.me?V.MP.me.pid:(S.mp.eu||""); m.jog=S.mp.players.map(p=>p.sigla).join(", "); } return m; }
function gidOf(S){ if(!S.gid) S.gid="g"+(S.seed||Date.now()).toString(36)+(S.nome||"").length; return S.gid; }
/* guardar um jogo no seu espaço próprio; se o aparelho ficar sem espaço, apaga-se a cópia mais antiga que já esteja na conta */
function guardarLocal(S,src){ const g=gidOf(S); const txt=JSON.stringify(S); let okk=ls.set(BK(g),txt);
 if(!okk){ const a=idx().filter(m=>m.gid!==g&&m.naConta).sort((x,y)=>(x.at||0)-(y.at||0)); while(!okk&&a.length){ const v=a.shift(); ls.del(BK(v.gid)); okk=ls.set(BK(g),txt); } }
 const a=idx().filter(m=>m.gid!==g); const m=meta(S,src); const old=idx().find(x=>x.gid===g); if(old&&old.naConta) m.naConta=1; a.push(m); setIdx(a); return okk; }
/* migrar a gravação antiga para o novo sistema, sem perder nada */
(function migrar(){ const j=ls.get(MAIN); if(!j) return; try{ const S=JSON.parse(j); const g=gidOf(S); if(!ls.get(BK(g))){ S.savedAt=S.savedAt||Date.now()-60000; guardarLocal(S); } }catch(e){} })();
V.jogosGuardados=()=>idx().filter(m=>ls.get(BK(m.gid))||m.naConta);
V.abrirJogo=async function(g){ let j=ls.get(BK(g)); if(!j&&ready){ j=await baixar(g); } if(!j) return null; try{ const S=JSON.parse(j); ls.set(MAIN,j); return S; }catch(e){ return null; } };
V.antesEleicoes=g=>{ const j=ls.get(PRE(g)); try{ return j?JSON.parse(j):null; }catch(e){ return null; } };
/* ---------- conta ---------- */
async function gz(str){ if(!window.CompressionStream) return null; try{ const cs=new Blob([str]).stream().pipeThrough(new CompressionStream("gzip")); const buf=new Uint8Array(await new Response(cs).arrayBuffer()); let b=""; for(let i=0;i<buf.length;i+=8192) b+=String.fromCharCode.apply(null,buf.subarray(i,i+8192)); return btoa(b); }catch(e){ return null; } }
async function ungz(b64){ const bin=atob(b64), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); const ds=new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip")); return await new Response(ds).text(); }
const col=()=>db.collection("data/users/"+uid);
async function baixar(g){ try{ const snap=await col().doc("g-"+g).get(); if(!snap.exists) return null; const d=snap.data(); return d.z?await ungz(d.s):d.s; }catch(e){ return null; } }
function slim(S){ const o=Object.assign({},S); if(o.news) o.news=o.news.slice(0,80); if(o.hist) o.hist=o.hist.slice(-150); if(o.votos) o.votos=o.votos.slice(0,30); if(o.conv) o.conv=o.conv.filter(c=>c.t>=S.t-3); return o; }
async function ligar(){ try{ const w=new Promise(r=>setTimeout(()=>r(null),15000)); const user=await Promise.race([window.claude.use("user"),w]); db=await Promise.race([window.claude.use("db"),w]); if(!user||!db){ V.nuvem.estado="sem conta"; return; } uid=await user.id(); if(!uid){ V.nuvem.estado="sem conta"; return; } ready=true; V.nuvem.estado="ligado";
 /* índice dos jogos na conta: juntar ao índice do aparelho, sem substituir nada */
 let mudou=false;
 try{ const s=await col().doc("indice").get(); if(s.exists){ const lst=(s.data().jogos)||[]; const a=idx(); lst.forEach(m=>{ const l=a.find(x=>x.gid===m.gid); if(!l){ a.push(Object.assign({},m,{naConta:1,src:"conta"})); mudou=true; } else { l.naConta=1; if((m.at||0)>(l.at||0)){ l.contaMaisRecente=m.at; mudou=true; } } }); setIdx(a); } }catch(e){}
 /* gravação antiga (versão anterior) guardada como um jogo à parte */
 try{ const s=await col().doc("jogo").get(); if(s.exists){ const d=s.data(); const txt=d.z?await ungz(d.s):d.s; const S=JSON.parse(txt); const g=gidOf(S); if(!idx().some(m=>m.gid===g)){ S.savedAt=d.at; guardarLocal(S,"conta"); mudou=true; } } }catch(e){}
 try{ const s=await col().doc("jogo-mp").get(); if(s.exists&&!ls.get(MPK)){ const d=s.data(); ls.set(MPK,d.z?await ungz(d.s):d.s); mudou=true; } }catch(e){}
 /* enviar para a conta os jogos que só existem neste aparelho */
 idx().filter(m=>!m.naConta&&ls.get(BK(m.gid))).forEach(m=>{ try{ pend[m.gid]=JSON.parse(ls.get(BK(m.gid))); }catch(e){} }); if(Object.keys(pend).length){ clearTimeout(timer); timer=setTimeout(enviar,3000); }
 if(mudou&&document.querySelector("#ov.open .menu")&&!V.getS()) V.intro(); }catch(e){ V.nuvem.estado="sem conta"; } }
async function enviar(){ if(!ready||busy) return; busy=true; try{ for(const k of Object.keys(pend)){ const S=pend[k]; delete pend[k]; let s=JSON.stringify(slim(S)), z=0; const c=await gz(s); if(c){ s=c; z=1; } if(s.length>240000) continue;
   if(k==="mp"){ await col().doc("jogo-mp").set({at:S.savedAt||Date.now(),s,z}); continue; }
   const g=gidOf(S); await col().doc("g-"+g).set({at:S.savedAt||Date.now(),s,z});
   const a=idx(); const m=a.find(x=>x.gid===g); if(m){ m.naConta=1; setIdx(a); }
   await col().doc("indice").set({jogos:idx().filter(x=>x.naConta).map(x=>({gid:x.gid,nome:x.nome,sigla:x.sigla,cor:x.cor,t:x.t,over:x.over,mand:x.mand,at:x.at}))});
   V.nuvem.ultima=Date.now(); V.nuvem.estado="gravado"; } }catch(e){ V.nuvem.estado="erro"; } busy=false; }
function agendar(k,S){ pend[k]=S; clearTimeout(timer); timer=setTimeout(enviar,12000); }
/* ---------- gravar ---------- */
const osave=V.save; V.save=function(){ const S=V.getS(); if(S){ S.savedAt=Date.now(); gidOf(S); } osave(); if(!S) return; if(S.mp){ if(V.MP&&V.MP.me) S.mp.eu=V.MP.me.pid; guardarLocal(S); agendar(S.gid,S); if(S.mp.mode==="local") agendar("mp",S); return; } if(S.mode==="solo"){ guardarLocal(S); agendar(S.gid,S); } };
/* um jogo novo recebe o seu próprio espaço: não apaga o anterior */
const ng=V.newGame; V.newGame=function(o){ const S=ng(o); S.gid="g"+Date.now().toString(36)+Math.floor(Math.random()*1e4).toString(36); return S; };
/* cópia antes das eleições, para poder repetir se perderes */
const cs=V.Camp.start; V.Camp.start=function(){ const S=V.getS(); if(S&&S.mode==="solo"&&!S.mp&&!S.estreia){ try{ ls.set(PRE(gidOf(S)),JSON.stringify(S)); }catch(e){} } return cs.apply(V.Camp,arguments); };
document.addEventListener("visibilitychange",()=>{ if(document.hidden){ const S=V.getS(); if(S&&!S.mp&&S.mode==="solo") V.save(); clearTimeout(timer); enviar(); } });
window.addEventListener("pagehide",()=>{ clearTimeout(timer); enviar(); });
setTimeout(ligar,300);
setInterval(()=>{ const S=V.getS(); if(S&&!S.over) V.save(); },30000);
/* ---------- ecrã «Jogos guardados» ---------- */
V.ecraJogos=function(){ const L=V.jogosGuardados(); const esc=V.esc;
 V.ov(`<h1>Jogos guardados</h1><p class="sub">Cada jogo fica guardado à parte. Começar um jogo novo não apaga os outros.</p>${L.length?L.map(m=>`<div class="card"><h3 style="color:${esc(m.cor||"#fff")}">${esc(m.sigla||"")} · ${esc(m.nome||"")}</h3><div class="sub">${V.dstrS(m.t||0)} · ${m.mand?m.mand+"º mandato":"campanha"} · gravado ${new Date(m.at||0).toLocaleString("pt-PT",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}${m.naConta?" · também na conta":""}</div>${m.over?'<p class="sub">Este jogo acabou: perdeste umas eleições.</p>':""}<div class="btns">${m.mp?`<p class="sub">${m.mp==="online"?"🌐 Multijogador online · sala "+esc(m.code||"?"):"👥 Multijogador no mesmo aparelho"} · ${esc(m.jog||"")}</p>`:""}${m.over?"":`<button class="btn y" data-jg="${esc(m.gid)}">${m.mp==="online"?"Voltar à sala":"Continuar este jogo"}</button>`}<button class="btn" data-jexp="${esc(m.gid)}">Exportar</button>${V.antesEleicoes(m.gid)?`<button class="btn" data-jpre="${esc(m.gid)}">Voltar a antes das eleições</button>`:""}</div></div>`).join(""):"<p>Ainda não há jogos guardados neste aparelho.</p>"}<div class="btns"><button class="btn y" id="jimp">Importar um jogo</button><button class="btn" id="jvolta">Voltar</button></div><input type="file" id="jfile" accept=".json,application/json" style="display:none">`);
 V.$("#jimp").onclick=()=>V.$("#jfile").click();
 V.$("#jfile").onchange=async e=>{ const f=e.target.files[0]; if(!f) return; try{ const S=JSON.parse(await f.text()); if(!S||S.v!==3||!S.par) throw 0; gidOf(S); S.savedAt=Date.now(); guardarLocal(S,"importado"); V.toast("Jogo importado.","good"); V.ecraJogos(); }catch(err){ V.toast("Este ficheiro não é um jogo guardado.","bad"); } };
 V.$$("[data-jexp]").forEach(b=>b.onclick=()=>{ const j=ls.get(BK(b.dataset.jexp)); if(!j){ V.toast("Este jogo só está na conta. Abre-o primeiro para o exportar.","bad"); return; } const m=idx().find(x=>x.gid===b.dataset.jexp)||{}; const a=document.createElement("a"); a.href="data:application/json;charset=utf-8,"+encodeURIComponent(j); a.download=`presidente-${(m.sigla||"jogo").replace(/[^A-Za-z0-9]/g,"")}-${V.dstrS(m.t||0).replace(" ","-")}.json`; document.body.appendChild(a); a.click(); a.remove(); V.toast("Ficheiro do jogo descarregado.","good"); });
 V.$("#jvolta").onclick=()=>V.intro();
 V.$$("[data-jg]").forEach(b=>b.onclick=async()=>{ V.audioUnlock(); const S=await V.abrirJogo(b.dataset.jg); if(!S){ V.toast("Não foi possível abrir este jogo.","bad"); return; } if(S.mp){ const m=idx().find(x=>x.gid===b.dataset.jg)||{}; if(V.continuarMP) V.continuarMP(S,m); if(V.startMusic) V.startMusic(); return; } V.setS(S); V.ovClose(); V.render(); V.toast("Bem-vindo de volta. Carrega em Jogar.",""); if(V.startMusic) V.startMusic(); });
 V.$$("[data-jpre]").forEach(b=>b.onclick=()=>{ V.audioUnlock(); const S=V.antesEleicoes(b.dataset.jpre); if(!S) return; S.over=false; V.setS(S); V.save(); V.ovClose(); V.render(); V.Camp.start(); if(V.startMusic) V.startMusic(); }); };
})(window.V);
