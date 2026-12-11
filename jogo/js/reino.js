/* Multijogador depois da campanha: quem ganha governa, os outros fazem oposição. Sem fim. */
(function(V){
"use strict";
const {FREG,FI,ri,rf,pick,cl,fm,pc,esc,$,$$} = V;
const R=V.Reino={};
const MP=()=>V.MP;
V.IC.oposicao=V.IC.oposicao||V.IC.grupo||V.IC.vereacao;
const REALIDS=["cds","psd","ps","ch","cdu","il","be","livre"];
const MOC=[
 ["imi","Recomendar a descida do IMI para a taxa mínima",["imp-"]],
 ["tarifa","Exigir tarifa social da água",["social"]],
 ["auditoria","Pedir auditoria externa às contas",["divida"]],
 ["ciclo","Plano de ciclovias em todas as freguesias",["ambiente","obra"]],
 ["rural","Plano de estradas para as aldeias",["rural","obra"]],
 ["seg","Reforço do policiamento noturno",["seguranca"]],
 ["cult","Orçamento próprio para a cultura e o fado",["cultura"]],
 ["empresas","Isenção de derrama para pequenas empresas",["empresa","imp-"]],
 ["habit","Bolsa municipal de casas para jovens",["social","obra"]],
 ["transp","Passe municipal gratuito para estudantes",["social"]]];
const ACTS=[
 ["imprensa","Atacar o executivo na imprensa","Baixa a imagem do presidente e dá-te força. Pode correr mal se a acusação não colar.",3000],
 ["terreno","Fazer campanha numa freguesia","Visitas, cafés e associações. Ganhas força nessa freguesia.",2000],
 ["mocao","Apresentar uma moção na Assembleia","Se passar, o executivo fica mal visto. Se chumbar, perdes um pouco.",1000],
 ["auditoria","Pedir contas e denunciar gastos","Se a dívida estiver alta ou houver obras atrasadas, pode virar escândalo.",1500],
 ["propor","Propor um acordo ao executivo","Apoias o executivo nas votações durante 12 meses. Ganhas influência e o executivo ganha maioria.",0],
 ["censura","Moção de censura","Só com a aprovação do presidente abaixo de 42%. Se passar na Assembleia, há eleições antecipadas.",5000],
 ["poupar","Juntar dinheiro para a campanha","Jantares, quotas e donativos. O partido ganha fundos.",0]];
const key=p=>p.k0;
function me(){ return MP().me?MP().me.pid:null; }
R.isViewer=()=>{ const S=V.getS(); return !!(S&&S.mp&&S.mp.mode==="online"&&S.mp.auth!==me()); };
R.govP=S=>S.mp.players.find(p=>p.pid===S.mp.gov);
function nearest(ideo){ let b="psd",d=9; ["cds","psd","ps","ch","cdu"].forEach(k=>{ const x=Math.abs(V.PART[k].ideo-ideo); if(x<d){ d=x; b=k; } }); return b; }
function blendStance(ideo){ const L=V.STANCE.cdu, C=V.STANCE.ps, Rr=V.STANCE.psd, D=V.STANCE.ch; const o={}; Object.keys(Rr).forEach(t=>{ let v; if(ideo<2) v=L[t]+(C[t]-L[t])*(ideo-0.5)/1.5; else if(ideo<3.5) v=C[t]+(Rr[t]-C[t])*(ideo-2)/1.5; else v=Rr[t]+(D[t]-Rr[t])*Math.min(1,(ideo-3.5)/1.5); o[t]=cl(v,-1,1); }); return o; }
R.registerParts=function(S){ S.mp.players.forEach(p=>{ const k=key(p); if(!V.PART[k]) V.PART[k]={nome:p.sigla,cor:p.cor,ideo:p.ideo}; if(!V.STANCE[k]) V.STANCE[k]=blendStance(p.ideo); if(!V.DEMANDS[k]) V.DEMANDS[k]=V.DEMANDS[nearest(p.ideo)]; });
 V.OPP.length=0; S.mp.players.forEach(p=>{ if(p.pid!==S.mp.gov) V.OPP.push(key(p)); });
 V.OPP.forEach(k=>{ if(S.rel[k]==null) S.rel[k]=cl(Math.round(58-Math.abs(V.PART[k].ideo-S.par.ideo)*9),15,80); });
 Object.keys(S.rel).forEach(k=>{ if(!V.OPP.includes(k)) delete S.rel[k]; });
 document.body.classList.add("mpr"); };
/* ---------- aplicar o resultado de umas eleições ao estado ---------- */
function applyElection(S,G,res){ const w=G.players[res.win]; const wp=S.mp.players.find(p=>p.pid===w.pid); const prev=S.mp.gov; const d=V.ym(S.t);
 S.mp.gov=w.pid; S.par={nome:wp.party||wp.sigla,sigla:wp.sigla,cor:wp.cor,ideo:wp.ideo,ideoId:""}; S.nome=wp.nome;
 if(!wp.bot) S.mp.auth=wp.pid;
 const kOf=i=>{ const p=S.mp.players.find(q=>q.pid===G.players[i].pid); return p.pid===S.mp.gov?"us":key(p); };
 S.cam={}; S.am={}; S.juntas={}; G.players.forEach((p,i)=>{ const k=kOf(i); S.cam[k]=(S.cam[k]||0)+res.cam[i]; S.am[k]=(S.am[k]||0)+res.am[i]; });
 FREG.forEach(f=>{ const k=kOf(res.per[f.id].win); S.juntas[f.id]=k; S.am[k]=(S.am[k]||0)+1; });
 S.elec.push({y:prev?d.y:2025,sh:Object.fromEntries(G.players.map((p,i)=>[kOf(i),res.tot[i]/res.valT])),cam:Object.assign({},S.cam),won:true});
 R.registerParts(S);
 if(prev!==w.pid){ S.mand=1; S.cred=50; S.fa=S.fa.map(()=>52+rf(-2,2)); S.promessas=[]; S.best=55; }
 else S.mand++;
 S.mood=0; S.loc=S.loc.map(v=>v*.5); S.camp=null; S.acordo=null; S.mandStart=S.t; S.debtAtElec=S.debt;
 S.mp.forca={}; S.mp.floc={}; S.mp.post={}; S.mp.nextOpp=S.t+3; S.mp.done={};
 V.news(prev&&prev!==w.pid?`${w.nome} é o novo presidente da Câmara`:`${w.sigla} governa Vale de Cambra`,`${pc(res.tot[res.win]/res.valT*100,1)} dos votos e ${res.cam[res.win]} vereadores.`,"good"); }
R._applyElection=applyElection;
/* ---------- depois da noite eleitoral do multijogador ---------- */
R.afterNight=function(G,res){ const mp=MP(); let S=V.getS();
 const online=!mp.local; const w=G.players[res.win];
 if(!S||!S.mp){ /* primeira vez: cria a cidade */
  if(online){ const authFirst=!w.bot?w.pid:(mp.isHost?me():null); if(authFirst!==me()){ R.waitDoc(); return; } }
  S=V.newGame({nome:w.party||w.sigla,sigla:w.sigla,cor:w.cor,ideo:w.ideo,cand:w.nome,dif:1}); S.elec=[];
  S.mp={mode:online?"online":"local",code:mp.code||"",players:G.players.map((p,i)=>Object.assign({},p,{k0:p.real||("m"+i)})),gov:null,auth:online?me():null,forca:{},floc:{},post:{},fundos:{},done:{},nextOpp:3,seq:1};
  G.players.forEach(p=>S.mp.fundos[p.pid]=20000);
  V.setS(S); applyElection(S,G,res); }
 else { const authNext=!w.bot?w.pid:S.mp.auth; if(online&&authNext!==me()){ R.waitDoc(); return; } applyElection(S,G,res); }
 mp.reign=true; mp.G=null; mp.inputs={}; V.ovClose(); V.save(); V.render(); R.sync(true);
 if(online) R.publish();
 V.alert({lvl:"bom",ti:`${S.nome} governa`,tx:R.govP(S).bot?"O computador governa. Vocês fazem oposição até às próximas eleições.":"Quem governa decide tudo. Os outros fazem oposição no botão Oposição.",snd:"good"});
 if(R.govP(S).bot) setTimeout(()=>V.setPlay(true),600);
 else if(mp.local) R.passTo(S.mp.gov,"governar"); };
R.waitDoc=function(){ R.waitingDoc=true; MP().reign=true; MP().G=null; V.ov(`<h1>A preparar o mandato</h1><p>À espera do aparelho de quem governa.</p>`); R.publish(); R.listen(); };
/* ---------- passar o aparelho ---------- */
R.passTo=function(pid,what,cb){ const S=V.getS(); const p=S.mp.players.find(x=>x.pid===pid); const hum=S.mp.players.filter(x=>!x.bot).length; if(hum<=1){ V.ovClose(); cb&&cb(); return; }
 V.ov(`<div class="pass" style="--c:${esc(p.cor)}"><img src="${V.IC.grupo}" alt=""><h1>Passa o aparelho a ${esc(p.nome)}</h1><p>${esc(p.sigla)} · vez de ${what}.</p><div class="btns"><button class="btn y" id="pgo">Sou ${esc(p.nome)}</button></div></div>`); V.sfx("page");
 $("#pgo").onclick=()=>{ V.sfx("click"); V.ovClose(); cb&&cb(); }; };
/* ---------- ações da oposição ---------- */
function qkey(S){ return S.mp&&S.mp.mode==="online"?"m"+S.t:"q"+Math.floor(S.t/3); }
function forca(S,pid,v){ S.mp.forca[pid]=(S.mp.forca[pid]||0)+v; }
R.oppAct=function(S,pid,a,arg,post){ const p=S.mp.players.find(x=>x.pid===pid); if(!p||pid===S.mp.gov) return "";
 if(post&&["bloq","caso","apoio"].includes(post)) S.mp.post[key(p)]=post;
 if(S.mp.done[pid]===qkey(S)) return ""; const A=ACTS.find(x=>x[0]===a); if(!A) return ""; const fu=S.mp.fundos[pid]||0;
 if(fu<A[3]) return "O partido não tem dinheiro para isso."; S.mp.fundos[pid]=fu-A[3]; S.mp.done[pid]=qkey(S); const sg=p.sigla; let m="";
 if(a==="imprensa"){ if(V.R()<(S.cred>65?0.35:0.15)){ forca(S,pid,-1.5); S.mood+=0.5; m=`A acusação do ${sg} não colou e o executivo sai reforçado.`; } else { const d=rf(1,2.5)*(S.cred>65?0.5:1); S.mood-=d; S.cred=cl(S.cred-1,0,100); forca(S,pid,1); m=`O ${sg} acusa o executivo nos jornais. A imagem do presidente cai.`; } }
 else if(a==="terreno"){ const f=FREG[FI[arg]]||pick(FREG); S.mp.floc[pid]=S.mp.floc[pid]||{}; S.mp.floc[pid][f.id]=(S.mp.floc[pid][f.id]||0)+2.2; S.loc[FI[f.id]]-=0.6; m=`O ${sg} passa o mês em ${f.nome}: cafés, festas e associações.`; }
 else if(a==="mocao"){ const M=MOC.find(x=>x[0]===arg)||MOC[0]; const r=V.votar("am",M[2],"Moção do "+sg+": "+M[1]); if(r.ok){ S.mood-=1.5; forca(S,pid,1.5); m=`A moção do ${sg} passou: «${M[1]}» (${r.yes} a favor, ${r.no} contra). O executivo fica pressionado.`; } else { forca(S,pid,-0.4); m=`A moção do ${sg} chumbou (${r.yes} a favor, ${r.no} contra).`; } }
 else if(a==="auditoria"){ const late=S.obras.filter(o=>o.end<S.t+2).length; const ch=(S.debt>8e6?0.45:0.18)+late*0.05; if(V.R()<ch){ S.cred=cl(S.cred-7,0,100); S.mood-=2.5; forca(S,pid,2); m=`Escândalo: o ${sg} mostra gastos que ninguém explica. O Ministério Público pede documentos à Câmara.`; } else { forca(S,pid,-1); m=`O ${sg} pediu contas, mas não apareceu nada de grave.`; } }
 else if(a==="propor"){ S.mp.post[key(p)]="apoio"; S.acordo={p:key(p),dem:null,txt:"apoio negociado na oposição",desde:S.t,prazo:S.t+12,cumprido:true,roto:false}; forca(S,pid,0.5); S.rel[key(p)]=cl((S.rel[key(p)]||50)+10,0,100); m=`O ${sg} faz acordo com o executivo: apoia as votações durante 12 meses.`; }
 else if(a==="censura"){ if(V.appr()>=42){ S.mp.fundos[pid]+=A[3]; S.mp.done[pid]=null; return "Só podes apresentar uma moção de censura com a aprovação do presidente abaixo de 42%."; }
  let yes=0; Object.keys(S.am).forEach(k=>{ if(k==="us") return; const n=S.am[k]; const hp=S.mp.post[k]; const pr=hp==="bloq"?0.95:hp==="apoio"?0.05:cl(0.8-(S.rel[k]||50)/120,0.1,0.9); if(V.R()<pr) yes+=n; });
  if(yes>=15){ S.flags.antecipadas=S.t; forca(S,pid,2); m=`A moção de censura do ${sg} passa com ${yes} votos. Vai haver eleições antecipadas.`; setTimeout(()=>R.election(true),400); } else { forca(S,pid,-1.5); m=`A moção de censura do ${sg} falha: só ${yes} votos em 28.`; } }
 else if(a==="poupar"){ const g=ri(6,14)*1000; S.mp.fundos[pid]+=g; m=`O ${sg} junta ${fm(g)} para a próxima campanha.`; }
 V.news("Oposição: "+sg,m,"bad"); S.mp.seq=(S.mp.seq||0)+1; return m; };
function oppHtml(S,pid,inPanel){ const p=S.mp.players.find(x=>x.pid===pid); const k=key(p); const post=S.mp.post[k]||"caso"; const done=S.mp.done[pid]===qkey(S); const g=R.govP(S);
 return `<div class="card"><h3 style="color:${esc(p.cor)}">${esc(p.sigla)} · ${esc(p.nome)}</h3>${V.facts([["Quem governa",`${esc(g.sigla)} (${esc(g.nome)})`],["Aprovação do presidente",Math.round(V.appr())+"%"],["Os teus vereadores",(S.cam[k]||0)+" de 7"],["Na Assembleia",(S.am[k]||0)+" de 28"],["Força acumulada",(Math.round((S.mp.forca[pid]||0)*10)/10)+""],["Dinheiro do partido",fm(S.mp.fundos[pid]||0)],["Próximas eleições","daqui a "+V.untilElec()+" meses"]])}</div>
 <label>Como votas na vereação e na Assembleia</label><select id="opost">${[["bloq","Votar contra tudo"],["caso","Votar caso a caso"],["apoio","Apoiar o executivo"]].map(([v,l])=>`<option value="${v}" ${v===post?"selected":""}>${l}</option>`).join("")}</select>
 <h3>${S.mp.mode==="online"?"Ação deste mês":"Ação deste trimestre"}</h3>${done?`<div class="card"><p>Já agiste ${S.mp.mode==="online"?"este mês":"neste trimestre"}. Entretanto responde às cartas e às decisões do presidente.</p></div>`:ACTS.map(a=>`<div class="card"><h3>${a[1]}</h3><p>${a[2]}</p>${a[3]?V.facts([["Custa ao partido",fm(a[3]),"neg"]]):""}
 ${a[0]==="terreno"?`<select class="oarg">${FREG.map(f=>`<option value="${f.id}">${esc(f.nome)}</option>`).join("")}</select>`:a[0]==="mocao"?`<select class="oarg">${MOC.map(m=>`<option value="${m[0]}">${esc(m[1])}</option>`).join("")}</select>`:""}
 <div class="btns">${(S.mp.fundos[pid]||0)<a[3]?`<span class="note">Falta dinheiro ao partido.</span>`:a[0]==="censura"&&V.appr()>=42?`<span class="note">Só com a aprovação do presidente abaixo de 42% (agora ${Math.round(V.appr())}%).</span>`:`<button class="btn y" data-oppa="${a[0]}">Fazer</button>`}</div></div>`).join("")}${inPanel?"":`<div class="btns"><button class="btn" id="oskip">Não fazer nada</button></div>`}`; }
function wireOpp(root,pid,done){ const sel=root.querySelector("#opost");
 root.querySelectorAll("[data-oppa]").forEach(b=>b.onclick=()=>{ const card=b.closest(".card"), ar=card.querySelector(".oarg"); const a=b.dataset.oppa, arg=ar?ar.value:null; V.sfx("click"); done(a,arg,sel.value); });
 const sk=root.querySelector("#oskip"); if(sk) sk.onclick=()=>done(null,null,sel.value);
 if(sel) sel.onchange=()=>done("__post",null,sel.value,true); }
/* painel para o modo online */
V.PANELS.oposicao=function(){ const S=V.getS(); if(!S.mp) return "<p>Só no multijogador.</p>"; const id=me()||(S.mp.players.find(p=>!p.bot&&p.pid!==S.mp.gov)||{}).pid;
 if(id===S.mp.gov) return `<div class="card"><p>És tu quem governa. A oposição age a cada 3 meses: ${S.mp.players.filter(p=>p.pid!==S.mp.gov).map(p=>esc(p.sigla)+" ("+({bloq:"vota contra tudo",apoio:"apoia o executivo"}[S.mp.post[key(p)]]||"vota caso a caso")+")").join(", ")}.</p></div>`;
 if(S.mp.mode==="local") return `<div class="card"><p>A oposição joga à vez de 3 em 3 meses.</p></div>`;
 return `<div id="oppbox">${oppHtml(S,id,true)}</div>`; };
const afterP=V.afterPanel; V.afterPanel=function(k,arg){ if(afterP) afterP(k,arg); if(k!=="oposicao") return; const box=$("#oppbox"); if(!box) return; wireOpp(box,me(),(a,arg2,post,onlyPost)=>{ R.sendCmd(onlyPost?null:a,arg2,post); if(!onlyPost) V.toast("Ação enviada a quem governa.","good"); setTimeout(()=>V.openPanel("oposicao",true),600); }); };
/* ---------- ronda da oposição no mesmo aparelho ---------- */
R.pending=false;
R.oppRound=function(){ const S=V.getS(); if(!S||!S.mp||S.camp||S.over){ R.pending=false; return; } if(R.busy) return; if($("#ov").classList.contains("open")){ setTimeout(R.oppRound,700); return; }
 R.busy=true; V.setPlay(false); const q=S.mp.players.filter(p=>!p.bot&&p.pid!==S.mp.gov).map(p=>p.pid); const res=[];
 /* partidos do computador na oposição */
 S.mp.players.filter(p=>p.bot&&p.pid!==S.mp.gov).forEach(p=>{ if(V.R()<0.55){ const a=pick(["imprensa","terreno","mocao","auditoria","poupar","poupar"]); const m=R.oppAct(S,p.pid,a,a==="terreno"?pick(FREG).id:a==="mocao"?pick(MOC)[0]:null,V.appr()<40?"bloq":null); if(m) res.push(m); } });
 const next=()=>{ if(!q.length){ R.busy=false; R.pending=false; V.save(); V.render(); const g=R.govP(S); if(res.length) V.alert({lvl:"mau",ti:"A oposição agiu",tx:res.join(" "),snd:"alert"}); if(g.bot){ V.ovClose(); V.setPlay(true); } else R.passTo(g.pid,"governar"); return; }
  const pid=q.shift(); R.passTo(pid,"oposição",()=>{ V.ov(`<h1>Oposição</h1><p class="sub">${V.MESL[V.ym(S.t).m]} de ${V.ym(S.t).y}</p>${oppHtml(S,pid,false)}`);
   wireOpp($("#ovb"),pid,(a,arg,post,onlyPost)=>{ if(onlyPost){ S.mp.post[key(S.mp.players.find(p=>p.pid===pid))]=post; return; } const m=a?R.oppAct(S,pid,a,arg,post):(R.oppAct(S,pid,"",null,post),""); if(m) res.push(m);
    V.ov(`<h1>Oposição</h1><div class="card"><p>${esc(m||"Ficas à espera de uma oportunidade melhor.")}</p></div><div class="btns"><button class="btn y" id="onext">Continuar</button></div>`); $("#onext").onclick=()=>{ V.sfx("click"); next(); }; }); }); };
 next(); };
R._oppHtml=(S,pid,p)=>oppHtml(S,pid,p); R._wireOpp=(r,pid,d)=>wireOpp(r,pid,d);
/* ---------- piloto automático quando governa o computador ---------- */
function autopilot(S){ S.dec.slice().forEach(d=>{ const c=V.scen(d); if(!c) return; const n=c[6].length; V.decide(d.uid,V.R()<.7?ri(0,Math.max(0,n-2)):ri(0,n-1)); });
 S.reqs.slice().forEach(r=>V.decideReq(r.id,V.R()<.6)); }
/* ---------- a cada mês ---------- */
const prevTick=V.extraTick; V.extraTick=function(S){ if(prevTick) prevTick(S); if(!S.mp) return; const g=R.govP(S); if(g&&(g.bot||S.mp.govAus)) autopilot(S);
 if(S.mp.mode==="online"){ applyInbox(S); /* partidos do computador */ S.mp.players.filter(p=>p.bot&&p.pid!==S.mp.gov).forEach(p=>{ if(S.t%3===0&&V.R()<0.5){ const a=pick(["imprensa","terreno","mocao","poupar"]); R.oppAct(S,p.pid,a,a==="terreno"?pick(FREG).id:a==="mocao"?pick(MOC)[0]:null,null); } }); }
 else if(S.t>=S.mp.nextOpp&&!R.pending){ S.mp.nextOpp=S.t+3; R.pending=true; V.setPlay(false); setTimeout(R.oppRound,250); } };
R._autopilot=S=>autopilot(S);
const origTick=V.tick; V.tick=function(){ if(R.isViewer()||R.pending) return; origTick(); R.sync(); };
const origPlay=V.setPlay; V.setPlay=function(on,silent){ if(R.isViewer()){ if(on&&!silent){ const S=V.getS(); const g=S&&R.govP(S); V.toast(`O tempo anda no jogo de ${g?g.nome:"quem governa"}. Tu jogas na Bancada da oposição.`,""); if(V.openPanel) setTimeout(()=>V.openPanel("oposicao",false),300); } on=false; } return origPlay(on,silent); };
const origSave=V.save; V.save=function(){ const S=V.getS(); if(S&&S.mp){ if(S.mp.mode==="local"){ try{ localStorage.setItem("vdc-presidente-mp",JSON.stringify(S)); }catch(e){} } return; } origSave(); };
R.hasLocal=()=>{ try{ return !!localStorage.getItem("vdc-presidente-mp"); }catch(e){ return false; } };
R.resumeLocal=function(){ let S=null; try{ S=JSON.parse(localStorage.getItem("vdc-presidente-mp")); }catch(e){} if(!S) return false; V.setS(S); MP().local=true; MP().reign=true; MP().isHost=true; R.registerParts(S); V.ovClose(); V.render(); const g=R.govP(S); if(g.bot) V.setPlay(true); else R.passTo(g.pid,"governar"); return true; };
/* ---------- eleições no multijogador ---------- */
const origStart=V.Camp.start; V.Camp.start=function(){ const S=V.getS(); if(S&&S.mp) return R.election(false); return origStart.apply(V.Camp,arguments); };
R.election=function(early){ const S=V.getS(); if(R.isViewer()) return; const mp=MP(); V.setPlay(false); S.camp={y:V.ym(S.t).y,mp:1};
 if(early){ /* novo mandato de 4 anos a contar daqui */ S.flags.antecipadas=S.t; }
 const pl=S.mp.players.map(p=>{ const base={}; FREG.forEach((f,i)=>{ if(p.pid===S.mp.gov) base[f.id]=S.fa[i]*0.45; else { const b0=p.real?V.Race.realBase(p.real,0.55)[f.id]:V.Race.newBase(p.ideo)[f.id]; base[f.id]=b0+(S.mp.forca[p.pid]||0)*0.8+((S.mp.floc[p.pid]||{})[f.id]||0); } }); return Object.assign({},p,{base}); });
 const G=mp._newG(pl,false); G.players.forEach(p=>{ const P=G.race.parties[G.players.indexOf(p)]; P.fundos=Math.max(8000,S.mp.fundos[p.pid]||8000); });
 mp.G=G; mp.inputs={}; mp.campOn=true; V.save(); V.render();
 V.alert({lvl:"urg",ti:early?"Eleições antecipadas":"Eleições autárquicas",tx:"Começa a campanha: 12 semanas e 3 debates entre todos os partidos.",snd:"alert"});
 if(mp.local) mp._renderLocal(); else { mp.isHost=true; mp._publish(true); } };
/* ---------- sincronização online ---------- */
let db=null, unsub=null, writing=false, dirty=false;
R.docRef=async function(){ if(!db){ try{ db=await Promise.race([window.claude.use("db"),new Promise(r=>setTimeout(()=>r(null),20000))]); }catch(e){ db=null; } } return db?db.doc("salas/"+MP().code.toLowerCase()):null; };
function slim(S){ const o=Object.assign({},S); o.news=S.news.slice(0,60); o.hist=S.hist.slice(-120); o.votos=S.votos.slice(0,25); o.reports=S.reports.slice(-6); o.sessions=(S.sessions||[]).slice(-6); return o; }
R.sync=async function(force){ const S=V.getS(); if(!S||!S.mp||S.mp.mode!=="online"||(S.mp.auth!==me()&&!R._forcar)) return; if(writing){ dirty=true; return; } const ref=await R.docRef(); if(!ref){ if(force) V.toast("Não foi possível guardar a partida online.","bad"); return; }
 writing=true; dirty=false; S.mp.seq=(S.mp.seq||0)+1; try{ await ref.set({seq:S.mp.seq,t:S.t,s:JSON.stringify(slim(S))}); }catch(e){ V.toast("Erro ao gravar a partida: "+(e&&e.code||""),"bad"); } writing=false; R.publish(); if(dirty) R.sync(); };
R.listen=async function(){ if(unsub) return; const ref=await R.docRef(); if(!ref) return; unsub=ref.onSnapshot(snap=>{ if(!snap.exists) return; const d=snap.data(); const cur=V.getS(); let S2; try{ S2=JSON.parse(d.s); }catch(e){ return; }
  if(R.waitingDoc){ if(cur&&cur.mp&&cur.mp.seq>=d.seq&&S2.mp.gov===cur.mp.gov) return; R.waitingDoc=false; }
  else { if(cur&&cur.mp&&cur.mp.auth===me()) return; if(cur&&cur.mp&&cur.mp.seq>=d.seq) return; }
  MP().G=null; MP().campOn=false; MP().isHost=false; V.setS(S2); R.registerParts(S2); MP().reign=true; if(!MP().G) { MP().campOn=false; if($("#ov").classList.contains("open")&&/A preparar o mandato/.test($("#ovb").innerHTML)) V.ovClose(); } V.render(); if(V.MAP) V.MAP.ovDirty=true; if(V.Palco) V.Palco.onRemote(S2); },()=>{}); };
/* presença durante o reinado */
R.publish=function(){ const mp=MP(); if(mp.local||!mp.rm||!mp.me) return; const S=V.getS(); const mine={vdc:{pid:mp.me.pid,nm:mp.me.nome.slice(0,24),sg:mp.me.sigla,cor:mp.me.cor,ideo:mp.me.ideo,real:mp.me.real||"",party:(mp.me.party||"").slice(0,34),in:mp.inputs[mp.me.pid]||{},host:mp.isHost&&mp.G?1:0,rg:1,auth:S&&S.mp&&S.mp.auth===me()?1:0,cmd:R.cmd||null,cq:R.cq||[],tm:mp.me.toma?1:0}};
 if(mp.isHost&&mp.G) mine.vdc.G=mp._enc(mp.G);
 mp.rm.presence(mine).catch(()=>{}); };
R.sendCmd=function(a,arg,post){ const S=V.getS(); R.cmd={k:a?qkey(S):"p"+Date.now()%1e6,a:a||"",arg:arg||"",post:post||""}; R.publish(); };
const inbox={};
function applyInbox(S){ Object.keys(inbox).forEach(pid=>{ const c=inbox[pid]; if(!c||c.used) return; c.used=1; if(c.a&&c.k===qkey(S)) R.oppAct(S,pid,c.a,c.arg,c.post); else if(c.post){ const p=S.mp.players.find(x=>x.pid===pid); if(p) S.mp.post[key(p)]=c.post; } }); }
R.onPeers=function(list){ const mp=MP(); const S=V.getS();
 list.forEach(v=>{ if(v.cmd&&v.pid!==me()){ const old=inbox[v.pid]; if(!old||old.k!==v.cmd.k||old.a!==v.cmd.a||old.post!==v.cmd.post) inbox[v.pid]=Object.assign({},v.cmd); } if(v.in) mp.inputs[v.pid]=v.in; });
 R.presentes=list.map(v=>v.pid);
 if(S&&S.mp&&S.mp.auth===me()){ list.forEach(v=>{ if(!v.tm) return; const p=S.mp.players.find(x=>x.pid===v.pid); if(p&&p.bot&&p.pid!==S.mp.gov){ p.bot=false; p.temp=1; p.nomeBot=p.nome; p.nome=v.nm||p.nome; S.mp.seq=(S.mp.seq||0)+1; V.news(`${p.nome} entra no jogo`,`Passa a jogar pelo ${p.sigla}, no lugar do computador.`,"good"); V.toast(`${p.nome} entrou e joga pelo ${p.sigla}.`,"good"); V.render(); R.sync(); } }); }
 if(S&&S.mp&&S.mp.auth===me()){ const before=S.mp.seq; applyInbox(S); if(V.Palco) V.Palco.applyInbox(S,list.filter(v=>v.pid!==me())); if(S.mp.seq!==before){ V.render(); R.sync(); } }
 /* campanha a decorrer */
 const h=list.find(v=>v.host&&v.G); if(h&&h.pid!==me()&&!(h.G.ph==="noite"&&!mp.G)){ const G=mp._dec(h.G); if(!mp.G||G.seq!==mp.G.seq||G.ph!==mp.G.ph){ mp.G=G; mp.campOn=true; mp.isHost=false; mp._renderFor(me()); } return true; }
 if(mp.isHost&&mp.G){ return false; }
 R.listen(); return true; };
})(window.V);
/* quem não governa (online) só pode ver: bloqueia as ações de governo */
(function(V){ const BLOCK=["loan","a","ruaobra","proj","novalinha","nlcriar","lclose","com","camp","build","tax","soc","pay","obra","o","lei","fix","dem","dec","big","acordo","x","v","lf","lp","fi","fg","id"];
 const guard=e=>{ const S0=V.getS(); const naoGov=V.Reino.isViewer()||!!(S0&&S0.mp&&S0.mp.govAus&&S0.mp.gov!==(V.MP.me&&V.MP.me.pid))||!!(V.Palco&&V.Palco.soloOpos(S0)); if(!naoGov||V.MP.G) return; const el=e.target.closest("button,select,input,.opt,.acard"); if(!el||el.closest("#oppbox")||el.closest("#bancada")||el.closest(".menuj")||el.closest("#bar")||el.closest("#hud")) return;
  if(["rq","sx","sok","vok","dok","pgo"].includes(el.id)) return; const ks=Object.keys(el.dataset||{}); if(!ks.some(k=>BLOCK.includes(k))&&!["rsy","rsn","reset"].includes(el.id)) return;
  e.stopPropagation(); e.preventDefault(); V.toast("Só quem governa pode decidir. Tu fazes oposição.","bad"); V.sfx&&V.sfx("no"); };
 document.addEventListener("click",guard,true); document.addEventListener("change",guard,true); })(window.V);
