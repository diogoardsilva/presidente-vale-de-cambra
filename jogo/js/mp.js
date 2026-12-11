/* Multijogador: campanha com 2 a 6 partidos, no mesmo aparelho ou online (sala da página) */
(function(V){
"use strict";
const {FREG,ri,rf,pick,cl,fm,pc,esc,$,$$} = V;
const MP=V.MP={G:null,me:null,local:false,room:null,rm:null,peers:[],inputs:{},isHost:false};
const COLORS=["#2fa7a0","#8a5cc8","#e0b02f","#d9534f","#3c8dde","#5cb85c","#ff7f50","#c06090"];
const REALS=["cds","psd","ps","ch","cdu","il","be","livre"];
const MPQ=3; /* perguntas por debate */

/* ---------- construir a corrida a partir dos jogadores ---------- */
function partySpec(p,iguais){ const base=p.base?p.base:iguais?V.Race.newBase(p.ideo):(p.real?V.Race.realBase(p.real,0.75):V.Race.newBase(p.ideo)); return {id:p.pid,nome:p.nome,sigla:p.sigla,cor:p.cor,ideo:p.ideo,human:!p.bot,base,fundos:20000,real:p.real||null}; }
function newG(players,iguais){ const race=V.Race.create(players.map(p=>partySpec(p,iguais)),{}); return {v:1,ph:"acoes",sem:1,players,iguais,race,ev:null,deb:null,log:[],res:null,seq:1}; }
/* entradas necessárias na fase atual */
function needed(G){ const hum=G.players.filter(p=>!p.bot).map(p=>p.pid);
 if(G.ph==="acoes") return hum.map(pid=>[pid,"act"]);
 if(G.ph==="evento") return G.ev?[[G.ev.pid,"ev"]]:[];
 if(G.ph==="deb_q") return hum.map(pid=>[pid,"ans"]);
 if(G.ph==="deb_rev") return hum.map(pid=>[pid,"vote"]);
 return []; }
function keyFor(G,kind){ if(kind==="act") return "w"+G.sem; if(kind==="ev") return "e"+G.sem; if(kind==="ans") return "q"+G.deb.n+"_"+G.deb.qi; if(kind==="vote") return "v"+G.deb.n+"_"+G.deb.qi; return ""; }
function hasInput(G,pid,kind){ const x=MP.inputs[pid]; return !!(x&&x[kind]&&x[kind].k===keyFor(G,kind)); }
function pidx(G,pid){ return G.players.findIndex(p=>p.pid===pid); }
/* ---------- avanço da partida (só o anfitrião ou o modo local) ---------- */
function step(){ const G=MP.G; if(G&&V.Palco) V.Palco.aplicaExtras(G,MP.inputs); if(!G||!["acoes","evento","deb_q","deb_rev"].includes(G.ph)) return false; const need=needed(G); if(need.some(([pid,k])=>!hasInput(G,pid,k))) return false;
 const race=G.race;
 if(G.ph==="acoes"){ G.log=[]; G.players.forEach((p,i)=>{ if(p.bot){ V.Race.aiTurn(race,i); G.log.push(p.sigla+" fez campanha."); return; } const a=MP.inputs[p.pid].act.a||[]; a.forEach(([k,arg])=>{ const m=V.Race.act(race,i,k,arg); if(m) G.log.push(m); }); });
  const hum=G.players.filter(p=>!p.bot); if(hum.length&&V.R()<0.7){ const p=pick(hum); G.ev={pid:p.pid,i:ri(0,V.CEV.length-1)}; G.ph="evento"; } else afterWeek(G); }
 else if(G.ph==="evento"){ const o=MP.inputs[G.ev.pid].ev.o; const e=V.CEV[G.ev.i]; const i=pidx(G,G.ev.pid); V.Race.applyTokens(race,race.parties[i],e[2][o][2]); G.log.push(`${G.players[i].sigla}: ${e[0].toLowerCase()}. ${e[2][o][1]}`); G.ev=null; afterWeek(G); }
 else if(G.ph==="deb_q"){ G.deb.ans={}; G.players.forEach((p,i)=>{ let a; if(p.bot){ const q=deb(G); const sc=q[3].map(x=>V.Race.answerScore(race,race.parties[i],x)+rf(-1,1)); a=sc.indexOf(Math.max(...sc)); if(V.R()<.35) a=ri(0,3); } else a=MP.inputs[p.pid].ans.i; G.deb.ans[p.pid]=a; }); G.ph="deb_rev"; }
 else if(G.ph==="deb_rev"){ const q=deb(G); const votes={}; G.players.forEach(p=>{ let t; if(p.bot){ const o=G.players.filter(x=>x.pid!==p.pid); t=pick(o).pid; } else t=MP.inputs[p.pid].vote.t; votes[t]=(votes[t]||0)+1; });
  G.deb.last=[]; G.players.forEach((p,i)=>{ const a=q[3][G.deb.ans[p.pid]]; V.Race.applyTokens(race,race.parties[i],a[1]); const sc=V.Race.answerScore(race,race.parties[i],a)+(votes[p.pid]||0)*1.5; G.deb.sc[p.pid]=(G.deb.sc[p.pid]||0)+sc; G.deb.last.push([p.pid,Math.round(sc*10)/10,votes[p.pid]||0]); });
  G.deb.qi++; if(G.deb.qi>=G.deb.qs.length){ const rk=G.players.map(p=>[p.pid,G.deb.sc[p.pid]||0]).sort((a,b)=>b[1]-a[1]); rk.forEach(([pid],r)=>{ race.parties[pidx(G,pid)].mom+=[3,1.5,0,-1,-2,-3][r]||-3; }); G.deb.rank=rk; G.ph="deb_res"; } else G.ph="deb_q"; }
 G.seq++; return true; }
function deb(G){ const q=window.DEB.find(q=>q[0]===G.deb.qs[G.deb.qi]); const S=V.getS(); return window.DEB_DESAFIANTE?window.DEB_DESAFIANTE(q):q; }
function afterWeek(G){ const race=G.race; const isDeb=race.debW.includes(race.sem); V.Race.weekEnd(race); G.sem=race.sem;
 if(isDeb){ const n=race.debW.indexOf(race.sem-1)+1; const qs=V.Race.debateQs(race,n===3?MPQ-1:MPQ).map(q=>q[0]); if(n===3) qs.push("d_ultima"); G.deb={n,qs,qi:0,sc:{},ans:{},last:null}; G.ph="deb_q"; }
 else if(race.sem>race.total){ G.res=V.Race.results(race); G.ph="noite"; }
 else G.ph="acoes"; }
MP.contDeb=function(){ const G=MP.G; if(G.ph!=="deb_res") return; if(G.race.sem>G.race.total){ G.res=V.Race.results(G.race); G.ph="noite"; } else G.ph="acoes"; G.seq++; };

/* ---------- entrada local ---------- */
function setInput(pid,kind,val){ MP.inputs[pid]=MP.inputs[pid]||{}; MP.inputs[pid][kind]=Object.assign({k:keyFor(MP.G,kind)},val);
 if(MP.local){ while(step()){} renderLocal(); } else publishMine(); }

/* ---------- ecrãs ---------- */
function ovMP(h){ V.ov(`<div class="mpw">${h}</div>`); }
function standings(G){ const poll=V.Race.poll(G.race); return `<div class="card"><h3>Sondagem</h3>${G.players.map((p,i)=>[p,poll[i]]).sort((a,b)=>b[1]-a[1]).map(([p,v])=>`<div class="pbar"><span>${esc(p.sigla)}</span><span class="bar2"><i style="width:${v*100}%;background:${p.cor}"></i></span><b>${pc(v*100)}</b></div>`).join("")}<div class="note">Margem de erro ±4 pontos.</div></div>`; }
function renderFor(pid){ const G=MP.G, race=G.race, me=G.players.find(p=>p.pid===pid), mi=pidx(G,pid); const P=race.parties[mi];
 if(G.ph==="acoes"){ if(hasInput(G,pid,"act")) return waitScreen(G,null,pid);
  const picks=[]; const draw=()=>{ const acts=V.Race.ACTS.map(a=>{ const used=picks.some(p=>p[0]===a.k&&!a.fr); const dis=P.fundos<a.custo+picks.reduce((s,p)=>s+(V.Race.ACTS.find(x=>x.k===p[0]).custo),0)||used||(a.pr&&P.prom.length>=5); return `<button class="acard" data-a="${a.k}" ${dis||picks.length>=2?"disabled":""}><b>${a.nome}</b><span>${a.desc}</span><i>${a.custo?fm(a.custo):"grátis"}</i></button>`; }).join("");
   ovMP(`<div class="who" style="--c:${me.cor}">${esc(me.nome)} · ${esc(me.sigla)}</div><h1>Semana ${G.sem} de 12</h1>${G.log.length?`<div class="card"><h3>Semana passada</h3><div class="note">${G.log.map(esc).join("<br>")}</div></div>`:""}
   <div class="row2"><div class="card">${V.facts([["Fundos",fm(P.fundos)],["Próximo debate","semana "+(race.debW.find(w=>w>=G.sem)||"-")]])}</div>${standings(G)}</div>
   <h2>Escolhe 2 ações (${picks.length}/2)</h2><div class="agrid">${acts}</div><div id="aopt"></div><div class="note">${picks.map(p=>V.Race.ACTS.find(a=>a.k===p[0]).nome+(p[1]!=null&&V.FI[p[1]]!=null?" em "+FREG[V.FI[p[1]]].curto:"")).join(" · ")}</div>
   <div class="btns"><button class="btn y" id="mpok" ${picks.length<2?"disabled":""}>Confirmar</button></div>`);
   $$(".acard").forEach(b=>b.onclick=()=>{ V.sfx("click"); const A=V.Race.ACTS.find(a=>a.k===b.dataset.a); const box=$("#aopt"); const add=arg=>{ picks.push([A.k,arg]); V.sfx("coin"); draw(); };
    if(A.fr){ box.innerHTML=`<div class="card"><h3>Em que freguesia?</h3><div class="btns">${FREG.map(f=>`<button class="btn" data-f="${f.id}">${f.curto}</button>`).join("")}</div></div>`; box.querySelectorAll("[data-f]").forEach(x=>x.onclick=()=>add(x.dataset.f)); }
    else if(A.pr){ box.innerHTML=`<div class="card"><h3>Que promessa?</h3>${V.PROMS.filter(p=>!P.prom.includes(p.id)).map(p=>`<button class="btn wide" data-p="${p.id}">${esc(p.txt)}</button>`).join("")}</div>`; box.querySelectorAll("[data-p]").forEach(x=>x.onclick=()=>add(x.dataset.p)); }
    else if(A.at){ box.innerHTML=`<div class="card"><h3>Atacar quem?</h3><div class="btns">${G.players.map((q,i)=>q.pid===pid?"":`<button class="btn" data-t="${i}">${esc(q.sigla)}</button>`).join("")}</div></div>`; box.querySelectorAll("[data-t]").forEach(x=>x.onclick=()=>add(+x.dataset.t)); }
    else add(null); });
   const ok=$("#mpok"); if(ok) ok.onclick=()=>{ V.sfx("ok"); setInput(pid,"act",{a:picks}); }; }; draw(); return; }
 if(G.ph==="evento"){ if(G.ev.pid!==pid||hasInput(G,pid,"ev")) return waitScreen(G,G.ev.pid!==pid?`${esc(G.players[pidx(G,G.ev.pid)].nome)} está a resolver um acontecimento de campanha.`:null,pid); const e=V.CEV[G.ev.i];
  ovMP(`<div class="who" style="--c:${me.cor}">${esc(me.nome)} · ${esc(me.sigla)}</div><h1>${esc(e[0])}</h1><p>${esc(e[1])}</p><div class="btns col">${e[2].map((o,i)=>`<button class="btn" data-o="${i}">${esc(o[0])}</button>`).join("")}</div>`);
  $$("[data-o]").forEach(b=>b.onclick=()=>{ V.sfx("click"); setInput(pid,"ev",{o:+b.dataset.o}); }); return; }
 if(G.ph==="deb_q"){ if(hasInput(G,pid,"ans")) return waitScreen(G,null,pid); const q=deb(G); const ord=[0,1,2,3].sort(()=>V.R()-.5);
  ovMP(`<div class="who" style="--c:${me.cor}">${esc(me.nome)} · ${esc(me.sigla)}</div><div class="deb"><div class="dtop"><img src="${V.IC.debate}" alt=""><span>Debate ${G.deb.n} de 3 · pergunta ${G.deb.qi+1} de ${G.deb.qs.length}</span></div><div class="tema">${esc(q[1])}</div><h1>${esc(q[2])}</h1><h2>A tua resposta (os outros não veem até todos responderem)</h2><div class="btns col">${ord.map(i=>`<button class="btn ans" data-i="${i}">${esc(q[3][i][0])}</button>`).join("")}</div></div>`);
  $$(".ans").forEach(b=>b.onclick=()=>{ V.sfx("ok"); setInput(pid,"ans",{i:+b.dataset.i}); }); return; }
 if(G.ph==="deb_rev"){ if(hasInput(G,pid,"vote")) return waitScreen(G,null,pid); const q=deb(G);
  ovMP(`<div class="who" style="--c:${me.cor}">${esc(me.nome)} · ${esc(me.sigla)}</div><div class="deb"><div class="tema">${esc(q[1])}</div><h1>${esc(q[2])}</h1><h2>Respostas de todos</h2>${G.players.map(p=>`<div class="oline"><b style="background:${p.cor}">${esc(p.sigla)}</b><span>«${esc(q[3][G.deb.ans[p.pid]][0])}»</span></div>`).join("")}<h2>Qual foi a melhor resposta? (não podes votar em ti)</h2><div class="btns">${G.players.filter(p=>p.pid!==pid).map(p=>`<button class="btn" data-t="${esc(p.pid)}">${esc(p.sigla)}</button>`).join("")}</div></div>`);
  V.sfx("crowd"); $$("[data-t]").forEach(b=>b.onclick=()=>{ V.sfx("click"); setInput(pid,"vote",{t:b.dataset.t}); }); return; }
 if(G.ph==="deb_res"){ const rk=G.deb.rank; ovMP(`<h1>Fim do debate ${G.deb.n}</h1><p>Quem ganhou, segundo o público e os votos dos jogadores:</p>${rk.map(([p,s],r)=>{ const pl=G.players[pidx(G,p)]; return `<div class="pbar big"><span>${r+1}. ${esc(pl.sigla)}</span><span class="bar2"><i style="width:${Math.max(4,Math.min(100,(s+8)*5))}%;background:${pl.cor}"></i></span><b>${Math.round(s*10)/10}</b></div>`; }).join("")}<div class="btns">${MP.isHost||MP.local?`<button class="btn y" id="mpc">Continuar a campanha</button>`:`<p class="note">À espera do anfitrião.</p>`}</div>`); V.sfx("win");
  const c=$("#mpc"); if(c) c.onclick=()=>{ V.sfx("click"); MP.contDeb(); if(MP.local) renderLocal(); else publishMine(true); }; return; }
 if(G.ph==="noite"){ const res=G.res; V.electionNight(G.race,res,{y:"",won:res.win===mi,btn:"Ver o vencedor"},()=>{ const w=G.players[res.win]; ovMP(`<h1>${esc(w.nome)} ganha a Câmara</h1><p>${esc(w.sigla)} com ${pc(res.tot[res.win]/res.valT*100,1)} dos votos e ${res.cam[res.win]} vereadores.</p>${G.players.map((p,i)=>`<div class="pbar"><span>${esc(p.sigla)}</span><span class="bar2"><i style="width:${res.tot[i]/res.valT*100}%;background:${p.cor}"></i></span><b>${pc(res.tot[i]/res.valT*100,1)}</b></div>`).join("")}<div class="btns"><button class="btn y" id="mpend">Continuar: ${esc(w.sigla)} governa a Câmara</button></div>`); V.sfx("win"); $("#mpend").onclick=()=>{ V.sfx("click"); V.Reino.afterNight(G,res); }; }); return; }
}
function waitScreen(G,msg,me0){ const miss=needed(G).filter(([pid,k])=>!hasInput(G,pid,k)).map(([pid])=>G.players[pidx(G,pid)]);
 const wk=G.seq+"|"+G.ph+"|"+me0; const quem=miss.length?miss.map(p=>`<span class="pensa" style="--c:${p.cor}">${esc(p.sigla)} a decidir</span>`).join(""):`<span class="pensa">${esc(msg||"")}</span>`;
 if(MP._wk===wk&&$("#esp")&&$("#ov").classList.contains("open")){ const q=$(".mpw .quem"); if(q) q.innerHTML=quem; return; } MP._wk=wk;
 const extra=!MP.local&&me0&&V.Palco?`<div id="esp">${V.Palco.espera(G,me0)}</div>`:"";
 ovMP(`<h1>À espera<span class="dots"><i></i><i></i><i></i></span></h1><div class="quem">${miss.length?miss.map(p=>`<span class="pensa" style="--c:${p.cor}">${esc(p.sigla)} a decidir</span>`).join(""):`<span class="pensa">${esc(msg||"")}</span>`}</div>${msg&&miss.length?`<p>${esc(msg)}</p>`:""}${extra}${standings(G)}${G.log.length?`<div class="card note">${G.log.map(esc).join("<br>")}</div>`:""}`);
 const box=$("#esp"); if(box){ const redes=()=>{ box.innerHTML=V.Palco.espera(G,me0); liga(); }; const liga=()=>V.Palco.ligaEspera(box,G,me0,e=>{ MP.inputs[me0]=MP.inputs[me0]||{}; const cur=(MP.inputs[me0].x&&MP.inputs[me0].x.l)||[]; if(cur.length>=60) return; MP.inputs[me0].x={k:"x",l:cur.concat([e])}; MP.noRender=true; publishMine(); MP.noRender=false; },redes); liga(); } }

/* ---------- modo local (mesmo aparelho) ---------- */
function renderLocal(){ const G=MP.G; const miss=needed(G).filter(([pid,k])=>!hasInput(G,pid,k)); if(G.ph==="deb_res"||G.ph==="noite") return renderFor(G.players.find(p=>!p.bot).pid);
 if(!miss.length) return; const pid=miss[0][0]; const p=G.players[pidx(G,pid)];
 if(MP.lastPid===pid&&MP.lastPh===G.ph+G.seq) return renderFor(pid);
 MP.lastPid=pid; MP.lastPh=G.ph+G.seq;
 const humans=G.players.filter(x=>!x.bot).length; if(humans<=1) return renderFor(pid);
 ovMP(`<div class="pass" style="--c:${p.cor}"><img src="${V.IC.grupo}" alt=""><h1>Passa o aparelho a ${esc(p.nome)}</h1><p>${esc(p.sigla)}. Os outros não devem ver o ecrã.</p><div class="btns"><button class="btn y" id="pgo">Sou ${esc(p.nome)}</button></div></div>`); V.sfx("page");
 $("#pgo").onclick=()=>{ V.sfx("click"); renderFor(pid); }; }

/* ---------- configuração dos jogadores ---------- */
function partyForm(i,taken,defName){ const col=COLORS[i%COLORS.length]; return `<div class="card pform" data-i="${i}"><h3>Jogador ${i+1}</h3>
 <label>Nome</label><input type="text" class="pn" maxlength="24" value="${esc(defName||("Jogador "+(i+1)))}">
 <label>Partido</label><select class="pr"><option value="">Criar o meu partido</option>${REALS.map(r=>`<option value="${r}" ${taken.includes(r)?"disabled":""}>${V.PART[r].nome}</option>`).join("")}</select>
 <div class="pnew"><label>Nome do partido</label><input type="text" class="pp" maxlength="34" value="Partido ${i+1}"><label>Sigla</label><input type="text" class="ps" maxlength="6" value="P${i+1}"><label>Ideologia</label><select class="pi2">${V.IDEOS.map(x=>`<option value="${x[2]}">${x[1]}</option>`).join("")}</select><label>Cor</label><div class="cols">${COLORS.map((c,k)=>`<button class="colb ${k===i%COLORS.length?"on":""}" data-c="${c}" style="background:${c}" aria-label="Cor ${k+1}"></button>`).join("")}</div></div></div>`; }
function readForm(el,i){ const real=el.querySelector(".pr").value; const nome=el.querySelector(".pn").value.trim()||("Jogador "+(i+1)); if(real) return {pid:"p"+i+"_"+ri(100,999),nome,sigla:V.PART[real].nome,cor:V.PART[real].cor,ideo:V.PART[real].ideo,real,bot:false,party:V.PART[real].nome};
 const cb=el.querySelector(".colb.on"); return {pid:"p"+i+"_"+ri(100,999),nome,sigla:(el.querySelector(".ps").value.trim()||"P"+(i+1)).toUpperCase().slice(0,6),cor:cb?cb.dataset.c:COLORS[i],ideo:+el.querySelector(".pi2").value,real:null,bot:false,party:el.querySelector(".pp").value.trim().slice(0,34)}; }
function wireForms(root){ root.querySelectorAll(".pform").forEach(f=>{ const sel=f.querySelector(".pr"), nw=f.querySelector(".pnew"); sel.onchange=()=>{ nw.style.display=sel.value?"none":""; }; f.querySelectorAll(".colb").forEach(b=>b.onclick=()=>{ f.querySelectorAll(".colb").forEach(x=>x.classList.remove("on")); b.classList.add("on"); V.sfx("click"); }); }); }
function botList(n,used){ const out=[]; const free=REALS.filter(r=>!used.includes(r)); for(let k=0;k<n&&free.length;k++){ const r=free.splice(0,1)[0]; out.push({pid:"bot_"+r,nome:"Computador ("+V.PART[r].nome+")",sigla:V.PART[r].nome,cor:V.PART[r].cor,ideo:V.PART[r].ideo,real:r,bot:true}); } return out; }

MP.localSetup=function(){ let n=2; const draw=()=>{ V.ov(`<h1>Multijogador no mesmo aparelho</h1><p>De 2 a 6 jogadores, cada um com o seu partido. Disputam uma campanha de 12 semanas com 3 debates entre vocês. Passam o aparelho à vez.</p>
 <div class="btns">${[2,3,4,5,6].map(k=>`<button class="btn ${k===n?"y":""}" data-n="${k}">${k} jogadores</button>`).join("")}</div>
 <div id="forms">${Array.from({length:n},(_,i)=>partyForm(i,[])).join("")}</div>
 <label><input type="checkbox" id="igu" checked> Começar todos iguais (sem a força real dos partidos em 2025)</label>
 <label>Partidos do computador a mais</label><select id="nbots"><option value="0">Nenhum</option><option value="1">1</option><option value="2" selected>2</option><option value="3">3</option></select>
 <div class="btns"><button class="btn go" id="lgo">Começar</button><button class="btn" id="lback">Voltar</button></div>`);
 $$("[data-n]").forEach(b=>b.onclick=()=>{ n=+b.dataset.n; V.sfx("click"); draw(); }); wireForms($("#forms"));
 $("#lback").onclick=()=>V.intro();
 $("#lgo").onclick=()=>{ const pl=[]; $$(".pform").forEach((f,i)=>pl.push(readForm(f,i))); const reals=pl.map(p=>p.real).filter(Boolean); if(new Set(reals).size!==reals.length){ V.toast("Dois jogadores escolheram o mesmo partido.","bad"); return; }
  const bots=botList(Math.min(+$("#nbots").value,6-pl.length),reals); MP.local=true; MP.isHost=true; MP.inputs={}; MP.G=newG(pl.concat(bots),$("#igu").checked); V.sfx("ok"); renderLocal(); }; }; draw(); };

/* ---------- modo online (sala da página) ---------- */
function enc(G){ const r=G.race; return {v:1,ph:G.ph,sem:G.sem,seq:G.seq,ig:G.iguais?1:0,pl:G.players.map(p=>[p.pid,p.nome.slice(0,24),p.sigla,p.cor,p.ideo,p.real||"",p.bot?1:0]),
 pr:r.parties.map(P=>[FREG.map(f=>Math.round(P.esf[f.id]*10)/10),V.SEGS.map(s=>Math.round(P.seg[s]*10)/10),Math.round(P.mom*10)/10,Math.round(P.fundos/100),P.prom,Math.round((P.prep||0)*10)/10]),
 used:r.used,ev:G.ev,deb:G.deb,log:(G.log||[]).slice(0,8).map(x=>x.slice(0,110)),res:G.ph==="noite"?G.res:null}; }
function dec(o){ const players=o.pl.map(a=>({pid:a[0],nome:a[1],sigla:a[2],cor:a[3],ideo:a[4],real:a[5]||null,bot:!!a[6]})); const G=newG(players,!!o.ig); G.ph=o.ph; G.sem=o.sem; G.seq=o.seq; G.race.sem=o.sem; G.race.used=o.used||[];
 o.pr.forEach((x,i)=>{ const P=G.race.parties[i]; FREG.forEach((f,k)=>P.esf[f.id]=x[0][k]); V.SEGS.forEach((s,k)=>P.seg[s]=x[1][k]); P.mom=x[2]; P.fundos=x[3]*100; P.prom=x[4]||[]; P.prep=x[5]||0; });
 G.ev=o.ev; G.deb=o.deb; G.log=o.log||[]; G.res=o.res; return G; }
function publishMine(force){ if(!MP.rm) return; if(MP.reign&&!MP.G){ V.Reino.publish(); return; } const mine={vdc:{pid:MP.me.pid,nm:MP.me.nome.slice(0,24),sg:MP.me.sigla,cor:MP.me.cor,ideo:MP.me.ideo,real:MP.me.real||"",party:(MP.me.party||"").slice(0,34),in:MP.inputs[MP.me.pid]||{},host:MP.isHost?1:0}};
 if(MP.isHost&&MP.G){ while(step()){} mine.vdc.G=enc(MP.G); }
 MP.rm.presence(mine).catch(e=>V.toast("Erro de ligação: "+(e&&e.code||""),"bad"));
 if(MP.G&&!MP.noRender) renderFor(MP.me.pid); }
function onPeers(ch){ MP.peers=ch.peers; const list=MP.peers.map(p=>p.presence&&p.presence.vdc).filter(Boolean);
 if(MP.reign&&!(MP.isHost&&MP.G)){ V.Reino.onPeers(list); return; }
 list.forEach(v=>{ if(v.in) MP.inputs[v.pid]=v.in; });
 if(MP.isHost){ if(!MP.G) return lobby(); const before=MP.G.seq; while(step()){} if(MP.G.seq!==before) publishMine(); else renderFor(MP.me.pid); return; }
 const h=list.find(v=>v.host&&v.G); if(h){ const G=dec(h.G); if(!MP.G||G.seq!==MP.G.seq||G.ph!==MP.G.ph){ MP.G=G; renderFor(MP.me.pid); } } else if(!MP.G) lobby(); }
function lobby(){ const list=MP.peers.map(p=>p.presence&&p.presence.vdc).filter(Boolean);
 V.ov(`<h1>Sala ${esc(MP.code)}</h1><p>Diz este código aos outros jogadores. Eles abrem este mesmo jogo, escolhem «Multijogador online» e entram com o código.</p>
 <div class="card"><h3>Jogadores na sala (${list.length} de 6)</h3>${list.map(v=>`<div class="pbar"><span style="color:${esc(v.cor)}">${esc(v.sg)}</span><span>${esc(v.nm)}${v.host?" (anfitrião)":""}</span></div>`).join("")}</div>
 ${MP.isHost?`<label><input type="checkbox" id="igu" checked> Começar todos iguais</label><label>Partidos do computador a mais</label><select id="nbots"><option value="0">Nenhum</option><option value="1" selected>1</option><option value="2">2</option></select><div class="btns"><button class="btn go" id="hgo" ${list.length<2?"disabled":""}>Começar a campanha</button></div>${list.length<2?'<p class="note">São precisos pelo menos 2 jogadores.</p>':""}`:`<p class="note">À espera que o anfitrião comece.</p>`}`);
 const g=$("#hgo"); if(g) g.onclick=()=>{ const pl=list.slice(0,6).map(v=>({pid:v.pid,nome:v.nm,sigla:v.sg,cor:v.cor,ideo:v.ideo,real:v.real||null,bot:false,party:v.party})); const reals=pl.map(p=>p.real).filter(Boolean); const bots=botList(Math.min(+$("#nbots").value,6-pl.length),reals); MP.G=newG(pl.concat(bots),$("#igu").checked); V.sfx("ok"); publishMine(); }; }
MP._onPeers=onPeers; MP._lobby=()=>lobby(); MP._newG=newG; MP._renderLocal=renderLocal; MP._publish=publishMine; MP._enc=enc; MP._dec=dec; MP._renderFor=(pid)=>renderFor(pid);
MP.onlineSetup=async function(){ V.ov(`<h1>Multijogador online</h1><p>A ligar à sala desta página...</p>`);
 let room=null; try{ if(window.claude&&window.claude.use) room=await Promise.race([window.claude.use("room"),new Promise(r=>setTimeout(()=>r(null),15000))]); }catch(e){ room=null; }
 if(!room){ V.ov(`<h1>Online não disponível aqui</h1><p>O modo online usa a sala desta página no Claude e só funciona quando o jogo está aberto em claude.ai, partilhado com os outros jogadores, e com sessão iniciada.</p><p>Não é possível usar o router de casa como servidor: o jogo corre dentro do browser, sem acesso direto à rede.</p><p>Podes jogar no mesmo aparelho.</p><div class="btns"><button class="btn y" id="olocal">Jogar no mesmo aparelho</button><button class="btn" id="oback">Voltar</button></div>`); $("#olocal").onclick=()=>MP.localSetup(); $("#oback").onclick=()=>V.intro(); return; }
 MP.room=room;
 V.ov(`<h1>Multijogador online</h1><p>Até 6 jogadores, cada um no seu aparelho. Todos precisam de ter acesso a esta página.</p><div id="forms">${partyForm(0,[],"")}</div>
 <div class="btns"><button class="btn go" id="ocreate">Criar sala</button></div><label>Ou entrar numa sala com código</label><input type="text" id="ocode" maxlength="6" placeholder="Código" style="text-transform:uppercase"><div class="btns"><button class="btn y" id="ojoin">Entrar</button><button class="btn" id="oback">Voltar</button></div>`);
 wireForms($("#forms")); $("#oback").onclick=()=>V.intro();
 const go=async code=>{ MP.me=readForm($(".pform"),0); MP.code=code; try{ MP.rm=await room.join("vdc-"+code.toLowerCase()); }catch(e){ V.toast("Não foi possível entrar na sala.","bad"); return; } MP.rm.onPeers(onPeers,e=>V.toast("Ligação perdida: "+e.code,"bad")); MP.inputs={}; publishMine(); lobby(); };
 $("#ocreate").onclick=()=>{ MP.isHost=true; const c=Array.from({length:4},()=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[ri(0,31)]).join(""); V.sfx("ok"); go(c); };
 $("#ojoin").onclick=()=>{ const c=$("#ocode").value.trim().toUpperCase(); if(c.length<4){ V.toast("Escreve o código da sala.","bad"); return; } MP.isHost=false; V.sfx("ok"); go(c); }; };
})(window.V);
