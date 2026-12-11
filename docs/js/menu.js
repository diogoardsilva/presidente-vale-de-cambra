/* Menu durante o jogo, novidades de cada versão e voltar a um multijogador guardado */
(function(V){
"use strict";
const {esc,$,$$}=V;
const NOV=window.NOVIDADES||[]; const VER=NOV.length?NOV[0].v:"";
const ls={ get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} } };

/* ---------- novidades ---------- */
V.novidades=function(volta){ V.ov(`<h1>Novidades</h1><p class="sub">O que mudou em cada atualização.</p>${NOV.map((n,k)=>`<div class="card nov${k===0?" nova":""}"><div class="sub">Versão ${esc(n.v)} · ${esc(n.d.split("-").reverse().join("/"))}</div><h3>${esc(n.t)}</h3><ul>${n.itens.map(i=>`<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}<div class="btns"><button class="btn y" id="novok">Voltar</button></div>`);
 ls.set("vdc-novidades-visto",VER); V.sfx("page"); $("#novok").onclick=()=>{ V.sfx("click"); (volta||V.intro)(); }; };
const intro0=V.intro; V.intro=function(){ intro0.apply(V,arguments); const menu=$(".menu"); if(!menu) return;
 const nova=VER&&ls.get("vdc-novidades-visto")!==VER;
 menu.insertAdjacentHTML("beforeend",`<button class="mbtn" id="mnov">${V.MODO_IMG("relatorios")}<span><b>Novidades${nova?' <i class="novo">nova</i>':""}</b><em>Versão ${esc(VER)}: ${esc(NOV[0]?NOV[0].t:"")}</em></span></button>`);
 if(nova) menu.insertAdjacentHTML("beforebegin",`<div class="card novb"><b>✨ Versão ${esc(VER)}: ${esc(NOV[0].t)}</b><p>${esc(NOV[0].itens.slice(0,3).join(" "))}</p><div class="btns"><button class="btn sm y" id="novver">Ver tudo o que mudou</button><button class="btn sm" id="novx">Fechar</button></div></div>`);
 $("#mnov").onclick=()=>{ V.audioUnlock(); V.novidades(); };
 const vv=$("#novver"); if(vv) vv.onclick=()=>{ V.audioUnlock(); V.novidades(); };
 const vx=$("#novx"); if(vx) vx.onclick=()=>{ ls.set("vdc-novidades-visto",VER); const c=$(".novb"); if(c){ c.classList.add("sai"); setTimeout(()=>c.remove(),300); } }; };

/* ---------- menu do jogo ---------- */
function sairParaMenu(){ const S=V.getS(); try{ if(S) V.save(); }catch(e){} V.setPlay(false,true); if(V.closePanel&&document.body.classList.contains("panel")) V.closePanel();
 const mp=V.MP; try{ if(mp.rm&&mp.rm.leave) mp.rm.leave(); }catch(e){} mp.rm=null; mp.G=null; mp.reign=false; mp.local=false; mp.isHost=false; mp.inputs={}; mp.campOn=false;
 document.body.classList.remove("mpr"); const bb=$("#bancbtn"); if(bb) bb.remove(); V.setS(null); V.render&&V.render(); V.intro(); }
V.menuJogo=function(){ const S=V.getS(); if(!S) return; const pb=$("#play"); if(!$("#ov").classList.contains("open")) V._aJogar=!!(pb&&!pb.classList.contains("off")); V.setPlay(false,true);
 const online=S.mp&&S.mp.mode==="online";
 V.ov(`<div class="menuj"><h1>Menu</h1><p class="sub">${esc(S.nome)} · ${esc(S.par.sigla)} · ${V.dstrS?V.dstrS(S.t):""}${S.mp?(online?" · multijogador online, sala "+esc(S.mp.code):" · multijogador no mesmo aparelho"):""}</p>
 <div class="menu"><button class="mbtn y" id="mjc">${V.MODO_IMG("play")}<span><b>Continuar</b><em>Voltar ao jogo</em></span></button>
 <button class="mbtn" id="mjg">${V.MODO_IMG("relatorios")}<span><b>Guardar agora</b><em>${S.mp?"Fica em Jogos guardados, para continuar mais tarde":"No aparelho e na conta"}</em></span></button>
 <button class="mbtn" id="mjn">${V.MODO_IMG("relatorios")}<span><b>Novidades</b><em>Versão ${esc(VER)}</em></span></button>
 ${S.mp&&!online&&!S.mp.solo?`<button class="mbtn" id="mjj">${V.MODO_IMG("grupo")}<span><b>Jogadores</b><em>Pôr alguém a jogar por um partido do computador</em></span></button>`:""}
 <button class="mbtn" id="mjh">${V.MODO_IMG("ajuda")}<span><b>Como se joga</b><em>Regras e dicas</em></span></button>
 <button class="mbtn sair" id="mjs">${V.MODO_IMG("vereacao")}<span><b>Voltar ao menu principal</b><em>${S.mp?(online?"Sais da sala. Podes voltar com o mesmo código em Jogos guardados.":"A partida fica guardada para continuar depois."):"O jogo fica guardado."}</em></span></button></div></div>`);
 V.sfx("open");
 $("#mjc").onclick=()=>{ V.sfx("click"); V.ovClose(); if(V._aJogar) V.setPlay(true); };
 $("#mjg").onclick=()=>{ V.save(); V.toast("Jogo guardado.","good"); V.sfx("ok"); };
 $("#mjn").onclick=()=>V.novidades(V.menuJogo); const jj=$("#mjj"); if(jj) jj.onclick=()=>{ V.sfx("click"); V.jogadoresLocal(); };
 $("#mjh").onclick=()=>{ V.sfx("click"); V.ov(`<h1>Como se joga</h1>${V.helpTxt?V.helpTxt():""}<div class="btns"><button class="btn y" id="hb2">Voltar</button></div>`); $("#hb2").onclick=()=>V.menuJogo(); };
 $("#mjs").onclick=()=>{ V.sfx("click"); V.ov(`<h1>Voltar ao menu principal?</h1><p>${S.mp&&online?"Sais da sala online. Os outros continuam; quando voltares, entras outra vez com o mesmo código.":"O jogo fica guardado e podes continuar em Jogos guardados."}</p><div class="btns"><button class="btn y" id="mjs2">Sim, voltar ao menu</button><button class="btn" id="mjs3">Ficar no jogo</button></div>`); $("#mjs2").onclick=()=>{ V.sfx("ok"); sairParaMenu(); }; $("#mjs3").onclick=()=>V.menuJogo(); }; };
function ligarBotao(){ const b=$("#menub"); if(b) b.onclick=e=>{ e.stopPropagation(); V.audioUnlock&&V.audioUnlock(); V.menuJogo(); }; }
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",ligarBotao); else ligarBotao();
document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&V.getS()&&!$("#ov").classList.contains("open")) V.menuJogo(); });

/* ---------- um jogo guardado a meio da campanha: a campanha recomeça ---------- */
V.retomaCampanha=function(S){ if(!S||!S.camp||S.mp) return; S.camp=null; V.ovClose(); V.toast("O jogo foi guardado a meio da campanha. A campanha recomeça do início.",""); setTimeout(()=>V.Camp.start(),300); };
const setS1=V.setS; V.setS=function(S){ const r=setS1.apply(V,arguments); if(S&&S.camp&&!S.mp&&!(V.Camp&&V.Camp.race&&V.Camp.race._S===S)) setTimeout(()=>{ if(V.getS()===S&&S.camp&&!document.querySelector("#ov.open")) V.retomaCampanha(S); },500); return r; };
/* ---------- continuar um multijogador guardado ---------- */
V.continuarMP=async function(S,m){ const mp=V.MP; V.audioUnlock&&V.audioUnlock();
 if(S.mp.mode==="local"){ V.setS(S); mp.local=true; mp.reign=true; mp.isHost=true; mp.G=null; V.Reino.registerParts(S); V.ovClose(); V.render(); const g=V.Reino.govP(S); V.toast("Partida retomada.","good"); if(g.bot) V.setPlay(true); else V.Reino.passTo(g.pid,"governar"); return; }
 /* online: voltar à mesma sala com o mesmo jogador */
 const eu=S.mp.players.find(p=>p.pid===(m.eu||S.mp.eu)); if(!eu){ V.toast("Não sei qual destes jogadores és neste aparelho.","bad"); return; }
 V.ov(`<h1>A voltar à sala ${esc(S.mp.code)}</h1><p>A ligar…</p>`);
 let room=null; try{ room=await Promise.race([window.claude.use("room"),new Promise(r=>setTimeout(()=>r(null),15000))]); }catch(e){}
 if(!room){ V.ov(`<h1>Sem ligação</h1><p>Não foi possível ligar ao servidor das salas. Verifica a internet e a conta.</p><div class="btns"><button class="btn y" id="cmv">Voltar</button></div>`); $("#cmv").onclick=()=>V.intro(); return; }
 mp.room=room; mp.local=false; mp.isHost=false; mp.code=S.mp.code; mp.me={pid:eu.pid,nome:(m&&m.toma)||eu.nome,sigla:eu.sigla,cor:eu.cor,ideo:eu.ideo,real:eu.real,party:eu.party||eu.sigla,toma:!!(m&&m.toma)||!!eu.temp}; mp.inputs={}; mp.G=null; mp.reign=true;
 try{ mp.rm=await room.join("vdc-"+S.mp.code.toLowerCase()); }catch(e){ V.toast("Não foi possível entrar na sala.","bad"); V.intro(); return; }
 try{ const ref=await V.Reino.docRef(); if(ref){ const sn=await ref.get(); if(sn.exists){ const d=sn.data(); const S2=JSON.parse(d.s); if(S2&&S2.mp&&(S2.mp.seq||0)>=(S.mp.seq||0)) S=S2; } } }catch(e){}
 V.setS(S); V.Reino.registerParts(S); mp.rm.onPeers(mp._onPeers,e=>V.toast("Ligação perdida: "+e.code,"bad"));
 V.ovClose(); V.render(); V.Reino.publish(); V.Reino.listen();
 if(S.mp.auth===eu.pid){ V.Reino.sync(true); V.toast("Voltaste. És tu quem faz andar o jogo.","good"); if(S.camp&&S.camp.mp&&!mp.G) setTimeout(()=>{ S.camp=null; V.toast("A partida tinha parado a meio da campanha. A campanha recomeça.",""); V.Reino.election(); },1500); } else V.toast("Voltaste à sala. A carregar o estado mais recente…","good"); };

/* ---------- procurar multijogadores online guardados na conta ---------- */
V.salasGuardadas=async function(volta){ volta=volta||V.intro; const L=window.VDC_SALAS;
 if(!L){ V.ov(`<h1>Jogos online guardados</h1><p>Esta procura só funciona no site e nas apps, com a conta iniciada.</p><div class="btns"><button class="btn y" id="sgv">Voltar</button></div>`); $("#sgv").onclick=()=>volta(); return; }
 V.ov(`<h1>Jogos online guardados</h1><p>A procurar…</p>`);
 let lista=null; try{ lista=await L.listar(); }catch(e){ lista=[]; }
 if(lista===null){ V.ov(`<h1>Jogos online guardados</h1><p>Inicia sessão na tua conta para veres os jogos online guardados.</p><div class="btns"><button class="btn y" id="sgc">Entrar na conta</button><button class="btn" id="sgv">Voltar</button></div>`); $("#sgc").onclick=()=>V.ecraConta?V.ecraConta():volta(); $("#sgv").onclick=()=>volta(); return; }
 const jogos=[]; lista.forEach(r=>{ try{ const S=JSON.parse(r.dados.s); if(!S||!S.mp) return; S.mp.code=S.mp.code||r.code; jogos.push({r,S}); }catch(e){} });
 const dt=iso=>{ const d=new Date(iso); return d.toLocaleDateString("pt-PT",{day:"numeric",month:"short"})+" às "+d.toLocaleTimeString("pt-PT",{hour:"2-digit",minute:"2-digit"}); };
 V.ov(`<h1>Jogos online guardados</h1><p class="sub">Escolhe a partida e depois quem és. Para jogarem os dois ao mesmo tempo, o outro jogador faz o mesmo no aparelho dele.</p>
 ${jogos.length?jogos.map((j,i)=>{ const S=j.S; const g=S.mp.players.find(p=>p.pid===S.mp.gov)||{}; return `<div class="card"><div class="sub">Sala ${esc(S.mp.code)} · última jogada ${esc(dt(j.r.at))}</div><h3>${esc(S.mp.players.map(p=>p.nome+" ("+p.sigla+")"+(p.bot?" 🤖":"")).join(" · "))}</h3><p>${esc(V.dstrS?V.dstrS(S.t):"")}${g.sigla?" · governa "+esc(g.sigla):""}${S.over?" · jogo terminado":""}</p><div class="btns">${S.mp.players.filter(p=>!p.bot).map(p=>`<button class="btn sm y" data-sg="${i}" data-pid="${esc(p.pid)}">Sou ${esc(p.nome)}</button>`).join("")}</div>${S.mp.players.some(p=>p.bot&&p.pid!==S.mp.gov)?`<p class="note">Mais alguém quer jogar? Entra no lugar de um partido do computador, enquanto estiveres na sala:</p><div class="btns">${S.mp.players.filter(p=>p.bot&&p.pid!==S.mp.gov).map(p=>`<button class="btn sm" data-sg="${i}" data-pid="${esc(p.pid)}" data-toma="1">🤖 Jogar pelo ${esc(p.sigla)}</button>`).join("")}</div>`:""}</div>`; }).join(""):`<div class="card"><p>Não há jogos online guardados na tua conta.</p><p class="note">Uma partida online só fica guardada se quem faz andar o jogo tiver a conta iniciada.</p></div>`}
 <div class="btns"><button class="btn" id="sgv">Voltar</button></div>`);
 $("#sgv").onclick=()=>{ V.sfx("click"); volta(); };
 $$("[data-sg]").forEach(b=>b.onclick=()=>{ V.sfx("ok"); const j=jogos[+b.dataset.sg]; const S=j.S; const pid=b.dataset.pid;
  if(!b.dataset.toma){ S.mp.eu=pid; V.continuarMP(S,{eu:pid}); return; }
  const p=S.mp.players.find(x=>x.pid===pid); V.ov(`<h1>Jogar pelo ${esc(p.sigla)}</h1><p>Ficas com o lugar do computador neste partido. Quando saíres da sala, o computador volta a jogar por ele.</p><label>O teu nome</label><input id="tomn" maxlength="24" placeholder="Nome"><div class="btns"><button class="btn y" id="tomok">Entrar</button><button class="btn" id="tomv">Voltar</button></div>`);
  $("#tomv").onclick=()=>V.salasGuardadas(volta); $("#tomok").onclick=()=>{ const n=$("#tomn").value.trim(); if(!n){ V.toast("Escreve o teu nome.","bad"); return; } S.mp.eu=pid; V.continuarMP(S,{eu:pid,toma:n}); }; }); };
const intro2=V.intro; V.intro=function(){ intro2.apply(V,arguments); const menu=$(".menu"); if(!menu||!window.VDC_SALAS) return; const mp=$("#mmp")||$("#monl");
 const html=`<button class="mbtn" id="msalas">${V.MODO_IMG("vereacao")}<span><b>Continuar multijogador online</b><em>Volta a uma partida online guardada, com os mesmos jogadores</em></span></button>`;
 if(mp) mp.insertAdjacentHTML("afterend",html); else { const nov=$("#mnov"); if(nov) nov.insertAdjacentHTML("beforebegin",html); else menu.insertAdjacentHTML("beforeend",html); }
 $("#msalas").onclick=()=>{ V.audioUnlock&&V.audioUnlock(); V.salasGuardadas(); }; };
/* quem governa saiu da sala: a oposição pode continuar com o computador a governar */
setInterval(()=>{ const S=V.getS(); const R=V.Reino; if(!S||!S.mp||S.mp.mode!=="online"||!R.presentes) return; const auth=S.mp.auth; const aqui=R.presentes.includes(auth);
 const me=V.MP.me&&V.MP.me.pid; if(!me||auth===me) return; R.semAutor=aqui?0:(R.semAutor||0)+1;
 if(R.semAutor===8&&!$("#ov").classList.contains("open")){ V.ov(`<h1>Quem governa saiu</h1><p>O jogo de ${esc((S.mp.players.find(p=>p.pid===auth)||{}).nome||"quem governa")} não está na sala há algum tempo.</p><p>Podes continuar neste aparelho: o computador governa por essa pessoa até ela voltar, e tu continuas na oposição.</p><div class="btns"><button class="btn y" id="assume">Continuar o jogo aqui</button><button class="btn" id="espera">Esperar</button></div>`);
  $("#assume").onclick=()=>{ S.mp.auth=me; S.mp.govAus=S.mp.gov; V.ovClose(); V.Reino.sync(true); V.toast("O jogo continua neste aparelho.","good"); };
  $("#espera").onclick=()=>{ R.semAutor=0; V.ovClose(); }; } },4000);
/* quem entrou no lugar do computador e saiu da sala: o computador volta a jogar */
const ausTemp={}; setInterval(()=>{ const S=V.getS(); const R=V.Reino; if(!S||!S.mp||S.mp.mode!=="online"||!R.presentes||S.mp.auth!==(V.MP.me&&V.MP.me.pid)) return;
 S.mp.players.filter(p=>p.temp&&!p.bot).forEach(p=>{ if(R.presentes.includes(p.pid)){ ausTemp[p.pid]=0; return; } ausTemp[p.pid]=(ausTemp[p.pid]||0)+1;
  if(ausTemp[p.pid]>=8){ p.bot=true; const nm=p.nome; p.nome=p.nomeBot||("Computador ("+p.sigla+")"); delete p.temp; S.mp.seq=(S.mp.seq||0)+1; V.news(`${nm} saiu`,`O computador volta a jogar pelo ${p.sigla}.`,""); V.toast(`${nm} saiu. O computador volta a jogar pelo ${p.sigla}.`,""); V.render(); R.sync(); } }); },4000);
/* no mesmo aparelho: pôr uma pessoa no lugar de um partido do computador, ou devolvê-lo */
V.jogadoresLocal=function(){ const S=V.getS(); if(!S||!S.mp) return; const gov=S.mp.gov;
 V.ov(`<h1>Jogadores</h1><p class="sub">Alguém chegou? Põe essa pessoa a jogar por um partido do computador. Quando se for embora, devolve o partido ao computador.</p>
 ${S.mp.players.map(p=>`<div class="card"><div class="oline"><b style="background:${esc(p.cor)}">${esc(p.sigla)}</b><span>${esc(p.nome)}${p.pid===gov?" · governa":""}${p.bot?" · 🤖 computador":p.temp?" · entrou a meio":""}</span></div>${p.pid===gov?"":p.bot?`<div class="btns"><input class="tomn" data-pid="${esc(p.pid)}" maxlength="24" placeholder="Nome de quem vai jogar"><button class="btn sm y" data-tom="${esc(p.pid)}">Passa a ser jogado por esta pessoa</button></div>`:p.temp?`<div class="btns"><button class="btn sm" data-dev="${esc(p.pid)}">Devolver ao computador</button></div>`:""}</div>`).join("")}
 <div class="btns"><button class="btn y" id="jlv">Voltar</button></div>`);
 $("#jlv").onclick=()=>V.menuJogo();
 $$("[data-tom]").forEach(b=>b.onclick=()=>{ const p=S.mp.players.find(x=>x.pid===b.dataset.tom); const n=($(`.tomn[data-pid="${p.pid}"]`).value||"").trim(); if(!n){ V.toast("Escreve o nome de quem vai jogar.","bad"); return; } p.bot=false; p.temp=1; p.nomeBot=p.nome; p.nome=n; V.news(`${n} entra no jogo`,`Passa a jogar pelo ${p.sigla}.`,"good"); V.save(); V.sfx("ok"); V.jogadoresLocal(); });
 $$("[data-dev]").forEach(b=>b.onclick=()=>{ const p=S.mp.players.find(x=>x.pid===b.dataset.dev); p.bot=true; p.nome=p.nomeBot||("Computador ("+p.sigla+")"); delete p.temp; V.save(); V.sfx("click"); V.jogadoresLocal(); }); };
/* quem governa voltou: devolve-lhe o jogo */
const pub0=V.Reino.onPeers; V.Reino.onPeers=function(list){ const S=V.getS(); const r=pub0.apply(V.Reino,arguments); if(S&&S.mp&&S.mp.govAus&&S.mp.auth===(V.MP.me&&V.MP.me.pid)&&list.some(v=>v.pid===S.mp.govAus)){ S.mp.auth=S.mp.govAus; S.mp.govAus=null; V.Reino._forcar=true; V.Reino.sync(true); V.Reino._forcar=false; V.toast("Quem governa voltou e retomou o jogo.","good"); } return r; };
})(window.V);
/* segurança: se a vez da oposição ficou presa sem nada no ecrã, o tempo volta a poder andar */
(function(V){ let n=0; setInterval(()=>{ const R=V.Reino; const ov=document.querySelector("#ov.open"); if(R&&R.pending&&!R.busy&&!ov){ n++; if(n>=3){ R.pending=false; n=0; } } else n=0; },2000); })(window.V);
/* botão grande de jogar no meio do ecrã quando o tempo está parado */
(function(V){ const $=V.$; let el=null;
 function joga(e){ if(e){ e.preventDefault(); e.stopPropagation(); } try{ V.audioUnlock&&V.audioUnlock(); }catch(_){} const S=V.getS(); if(!S) return; if(S.camp&&!S.mp&&V.retomaCampanha){ V.retomaCampanha(S); return; } if(document.body.classList.contains("panel")&&V.closePanel) V.closePanel(); V.setPlay(true); try{ V.sfx("ok"); }catch(_){} atualiza(); }
 function atualiza(){ const S=V.getS(); const pb=$("#play"); const parado=!!(S&&!S.over&&S.mode==="solo"&&pb&&pb.classList.contains("off")&&!document.querySelector("#ov.open")&&!document.body.classList.contains("panel")&&!V.PLACE&&!(V.Reino&&V.Reino.isViewer&&V.Reino.isViewer()));
  if(!el){ el=document.createElement("button"); el.id="bigplay"; el.type="button"; el.innerHTML='<span class="tri"></span><b>Jogar</b>'; el.addEventListener("click",joga); document.body.appendChild(el); }
  el.classList.toggle("on",parado); }
 setInterval(atualiza,400);
 /* o botão do canto também responde ao toque, mesmo que o clique se perca */
 const liga=()=>{ const pb=$("#play"); if(!pb||pb._toque) return; pb._toque=1; let t0=0; pb.addEventListener("touchend",e=>{ t0=Date.now(); setTimeout(()=>{ if(pb._ultimoClique<t0){ pb.click(); } },350); },{passive:true}); pb.addEventListener("click",()=>{ pb._ultimoClique=Date.now(); },true); pb._ultimoClique=0; };
 if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",liga); else liga();
})(window.V);
