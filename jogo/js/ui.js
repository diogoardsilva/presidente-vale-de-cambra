/* Interface: HUD, barra de ferramentas, painéis, avisos, mapa animado, vista de rua, ecrã inicial */
(function(V){
"use strict";
const {FREG,FI,ri,rf,pick,cl,fm,pc,esc,$,$$} = V;
const M=V.MAP; const S_=()=>V.getS();
const img=k=>`<img class="pi" src="${V.IC[k]}" alt="">`;
V.facts=a=>`<div class="facts">${a.map(([k,v,c])=>`<div><span>${k}</span><b class="${c||""}">${v}</b></div>`).join("")}</div>`;
const col=v=>v>=55?"#7cc05a":v>=45?"#f2d14b":"#e0604f";
const sg=(v,s)=>(v>0?"+":"")+v+(s||"");

/* ---------- avisos ---------- */
const alerts=[]; let pulses=[];
V.alert=function(a){ a.id=Math.random(); alerts.push(a); if(Array.isArray(a.pos)&&a.pos[0]!=null) pulses.push({pos:a.pos,until:performance.now()+9000,c:a.lvl==="urg"?"#ff5040":a.lvl==="mau"?"#ff8a3a":a.lvl==="bom"?"#7cc05a":"#f2d14b"});
 if(a.snd) V.sfx(a.snd); if(a.lvl==="urg") V.vibrar([120,80,120]);
 const S=S_(); if(S) { S.news.unshift({t:S.t,ti:a.ti,tx:a.tx,c:a.lvl==="bom"?"good":(a.lvl==="mau"||a.lvl==="urg")?"bad":""}); if(S.news.length>200) S.news.pop(); }
 drawAlerts(); if(a.lvl==="urg"){ document.body.classList.add("flash"); setTimeout(()=>document.body.classList.remove("flash"),1200); } };
function drawAlerts(){ const box=$("#alerts"); while(alerts.length>3) alerts.shift(); box.innerHTML=alerts.map(a=>`<div class="al ${a.lvl}" data-id="${a.id}"><img src="${V.IC[{urg:"alerta",mau:"mau",bom:"bom",info:"info"}[a.lvl]||"info"]}" alt=""><div><b>${esc(a.ti)}</b><span>${esc(a.tx||"")}</span></div><div class="alb">${a.act||a.pos?`<button class="btn sm y" data-v="1">Ver</button>`:""}<button class="btn sm" data-x="1">OK</button></div></div>`).join("");
 box.querySelectorAll(".al").forEach(el=>{ const a=alerts.find(x=>String(x.id)===el.dataset.id); if(!a) return;
  if(a.lvl!=="urg") setTimeout(()=>{ const i=alerts.indexOf(a); if(i>=0){ alerts.splice(i,1); drawAlerts(); } },a.lvl==="info"?6500:8000);
  el.querySelector("[data-x]").onclick=()=>{ V.sfx("click"); alerts.splice(alerts.indexOf(a),1); drawAlerts(); };
  const v=el.querySelector("[data-v]"); if(v) v.onclick=()=>{ V.sfx("open"); alerts.splice(alerts.indexOf(a),1); drawAlerts(); if(a.pos) M.focusTile(a.pos,2.4); if(a.act) openPanel(a.act[0],false,a.act[1]); }; }); }
V.toast=function(t,c){ const e=document.createElement("div"); e.className="tst "+(c||""); e.textContent=t; const b=$("#toast"); b.prepend(e); while(b.children.length>(document.body.classList.contains("land")?2:3)) b.lastChild.remove(); setTimeout(()=>e.remove(),5000); };

/* ---------- sobreposição (ecrãs grandes) ---------- */
V.ov=function(html){ $("#ovb").innerHTML=html; $("#ov").classList.add("open"); $("#ovb").scrollTop=0; V.setPlay(want,true); };
V.ovClose=function(){ $("#ov").classList.remove("open"); V.setPlay(want,true); };
V.showVote=function(v){ const S=S_(); const org=v.orgao==="cam"?"Reunião de Câmara":"Assembleia Municipal";
 const seats=[]; v.det.forEach(d=>{ for(let i=0;i<d.n;i++) seats.push(d); });
 V.ov(`<h1>${org}: votação</h1><p>${esc(v.titulo)}</p><div class="seats">${seats.map((d,i)=>`<span class="seat" style="--c:${V.pcor(d.p)};animation-delay:${i*0.12}s"><i class="${d.v}"></i></span>`).join("")}</div>
 <div class="card">${v.det.map(d=>`<div class="pbar"><span>${esc(V.pname(d.p))} (${d.n})</span><b class="${d.v==="sim"?"pos":d.v==="nao"?"neg":""}">${d.v==="sim"?"a favor":d.v==="nao"?"contra":"abstenção"}</b></div>`).join("")}</div>
 <h2 class="${v.ok?"pos":"neg"}">${v.ok?"Aprovado":"Chumbado"}: ${v.yes} a favor, ${v.no} contra, ${v.ab} abstenções</h2><div class="btns"><button class="btn y" id="vok">Continuar</button></div>`);
 v.det.forEach((d,i)=>setTimeout(()=>V.sfx("vote",d.v==="sim"),i*200)); setTimeout(()=>V.sfx(v.ok?"good":"bad"),seats.length*120+300);
 $("#vok").onclick=()=>{ V.sfx("click"); V.ovClose(); V.render(); }; };
V.showSession=function(rep){ V.ov(`<h1>Assembleia Municipal</h1><p class="sub">Sessão de ${V.MESL[V.ym(rep.t).m]} de ${V.ym(rep.t).y} · o teu partido tem ${S_().am.us||0} de 28 lugares${S_().acordo&&!S_().acordo.roto?" (com acordo com o "+V.pname(S_().acordo.p)+")":""}</p>${sessCard(rep)}<div class="btns"><button class="btn y" id="sok">Continuar</button></div>`); V.sfx("crowd"); $("#sok").onclick=()=>{ V.sfx("click"); V.ovClose(); }; };
function sessCard(s){ return `<div class="card"><div class="sub">${V.MESL[V.ym(s.t).m]} de ${V.ym(s.t).y}</div><h3>Ordem do dia</h3>${s.res.map(r=>`<div style="margin:8px 0"><b>${esc(r.nome)}</b> ${r.v.ok?'<span class="tag ok">aprovado</span>':'<span class="tag warn">chumbado</span>'}<div class="vote"><i style="width:${r.v.yes/28*100}%;background:#4f8a34"></i><i style="width:${r.v.ab/28*100}%;background:#8a875e"></i><i style="width:${r.v.no/28*100}%;background:#9a3d31"></i></div><div class="sub">${r.v.yes} a favor · ${r.v.ab} abstenções · ${r.v.no} contra</div></div>`).join("")||"<p>Sem votações.</p>"}<h3>Antes da ordem do dia</h3><ul class="ops">${s.q.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`; }

/* ---------- HUD ---------- */
V.render=function(){ const S=S_(); if(!S||S.mode!=="solo") return; const A=V.appr(), u=V.untilElec();
 $("#cDate").innerHTML=img("cal")+"<span>"+V.dstr(S.t)+"</span>";
 $("#cCash").innerHTML=img("coin")+`<span class="${S.cash<0?"neg":""}">${fm(S.cash)}</span>`;
 $("#cAppr").innerHTML=img("heart")+`<span>${Math.round(A)}%</span><span class="meter"><i style="width:${A}%;background:${col(A)}"></i></span>`;
 $("#cVer").innerHTML=Object.keys(S.cam).flatMap(p=>Array(S.cam[p]||0).fill(p)).map(p=>`<i style="background:${V.pcor(p)}"></i>`).join("");
 $("#cElec").innerHTML=img("urna")+"<span>"+(S.camp?"campanha":u+" m")+"</span>";
 const badge=(k,n)=>{ BADGE[k]=n; const b=$(`.tb[data-k="${k}"] b`); if(b){ b.textContent=n; b.style.display=n?"":"none"; } CATS.forEach(c=>{ const e=$(`.cat[data-cat="${c[0]}"] b`); if(e){ const t=catSum(c); e.textContent=t; e.style.display=t?"":"none"; } }); };
 badge("agenda",(S.conv||[]).filter(c=>c.t===S.t&&c.estado==="pendente").length); badge("decisoes",S.dec.length); badge("pedidos",S.reqs.length); badge("esgotos",S.inc.length); badge("leis",S.pend.length);
 M.ovDirty=true; if(curPanel&&!$("#ov").classList.contains("open")) openPanel(curPanel,true); };

/* ---------- barra de ferramentas ---------- */
const TOOLS=[["agenda","Agenda"],["decisoes","Decisões"],["pedidos","Pedidos"],["construir","Construir"],["obras","Obras"],["ruas","Ruas"],["transportes","Transportes"],["esgotos","Esgotos"],["leis","Leis"],["vereacao","Vereação"],["financas","Contas"],["impostos","Impostos"],["comunicacao","Comunicação"],["empresas","Empresas"],["freguesias","Freguesias"],["sondagem","Sondagem"],["relatorios","Relatórios"],["oposicao","Oposição"],["noticias","Notícias"],["mapa","Vista"],["opcoes","Opções"],["ajuda","Ajuda"]];
const CATS=[["governar","Governar","decisoes",["agenda","decisoes","pedidos","leis","vereacao","oposicao"]],["construir","Construir","construir",["construir","obras","ruas","transportes","esgotos"]],["dinheiro","Dinheiro","financas",["financas","impostos","empresas"]],["pessoas","Pessoas","freguesias",["freguesias","sondagem","comunicacao","noticias","relatorios"]],["mapa","Vista do mapa","mapa",null],["mais","Mais","opcoes",["opcoes","ajuda"]]];
const LBL=Object.fromEntries(TOOLS); const BADGE={}; let openCat=null;
function tbHtml(k){ const n=BADGE[k]||0; return `<button class="tb" data-k="${k}" aria-label="${LBL[k]}"><img class="ic" src="${V.IC[k]}" alt=""><span>${LBL[k]}</span><b style="${n?"":"display:none"}">${n}</b></button>`; }
function catSum(c){ return (c[3]||[]).reduce((a,k)=>a+(BADGE[k]||0),0); }
function buildTools(){ $("#tools").innerHTML=CATS.map(c=>{ const n=catSum(c); return `<button class="tb cat" data-cat="${c[0]}" aria-label="${c[1]}"><img class="ic" src="${V.IC[c[2]]}" alt=""><span>${c[1]}</span><b style="${n?"":"display:none"}">${n}</b></button>`; }).join("");
 $("#tools").onclick=e=>{ const b=e.target.closest(".cat"); if(!b) return; V.audioUnlock(); const c=CATS.find(x=>x[0]===b.dataset.cat); if(!c[3]){ cycleMode(); V.sfx("click"); return; } if(openCat===c[0]){ closeCat(); return; } openCat=c[0]; V.sfx("open");
  const pop=$("#catpop"); pop.innerHTML=`<h3>${c[1]}</h3><div class="cgrid">${c[3].filter(k=>k!=="oposicao"||document.body.classList.contains("mpr")).map(tbHtml).join("")}</div>`; pop.classList.add("open"); $$(".cat").forEach(x=>x.classList.toggle("on",x===b)); };
 $("#catpop").onclick=e=>{ const b=e.target.closest(".tb"); if(!b) return; V.audioUnlock(); const k=b.dataset.k; closeCat(); V.sfx("open"); hist=[]; openPanel(k); };
 document.addEventListener("pointerdown",e=>{ if(openCat&&!e.target.closest("#catpop")&&!e.target.closest(".cat")) closeCat(); });
 $("#al").onclick=()=>scrollTools(-1); $("#ar").onclick=()=>scrollTools(1); }
function closeCat(){ openCat=null; $("#catpop").classList.remove("open"); $$(".cat").forEach(x=>x.classList.remove("on")); }
V.closeCat=closeCat;
function scrollTools(d){ const t=$("#tools"); const land=document.body.classList.contains("land"); land?t.scrollBy({top:d*180,behavior:"smooth"}):t.scrollBy({left:d*220,behavior:"smooth"}); }

/* ---------- painéis ---------- */
let curPanel=null,curArg=null,tab={},wasPlaying=false,hist=[],goingBack=false;
const TITLES={agenda:"Agenda e calendário",oposicao:"Oposição",construir:"Construir",transportes:"Transportes",novalinha:"Nova linha de autocarro",comunicacao:"Comunicação e publicidade",projeto:"Grande projeto",decisoes:"Decisões",pedidos:"Pedidos de licença",obras:"Obras municipais",ruas:"Ruas do concelho",rua:"Rua",esgotos:"Esgotos e água",leis:"Leis municipais",vereacao:"Vereação e Assembleia",financas:"Contas da Câmara",impostos:"Impostos municipais",empresas:"Empresas",freguesias:"Freguesias",freg:"Freguesia",biz:"Empresa",req:"Pedido",inc:"Avaria",dec:"Decisão",sondagem:"Sondagem",relatorios:"Relatórios",noticias:"Notícias",opcoes:"Opções",ajuda:"Como se joga"};
function openPanel(k,refresh,arg){ const S=S_(); if(!S) return; if(!refresh){ if(curPanel&&!goingBack&&(curPanel!==k||curArg!==arg)) hist.push({k:curPanel,arg:curArg,st:$("#sb").scrollTop}); if(!curPanel) hist=[]; curArg=arg; } closeCat(); curPanel=k; const sb=$("#sb"), st=refresh?sb.scrollTop:0;
 $("#sht").textContent=TITLES[k]||""; $("#shi").src=V.IC[k]||V.IC[{rua:"ruas",freg:"freguesias",biz:"empresas",req:"pedidos",inc:"esgotos",dec:"decisoes"}[k]]||V.IC.mapa;
 sb.innerHTML=P[k](curArg); $("#sheet").classList.add("open"); document.body.classList.add("panel"); sb.scrollTop=st;
 $("#sback").style.display=hist.length?"":"none"; if(V.afterPanel) V.afterPanel(k,curArg); }
function panelBack(){ const h=hist.pop(); if(!h){ closePanel(); return; } goingBack=true; openPanel(h.k,false,h.arg); goingBack=false; $("#sb").scrollTop=h.st; V.sfx("page"); }
V.panelBack=panelBack;
V.openPanel=openPanel; V.curPanelName=()=>curPanel;
function closePanel(){ hist=[]; $("#sheet").classList.remove("open"); document.body.classList.remove("panel"); curPanel=null; $$(".tb").forEach(b=>b.classList.remove("on")); V.sfx("close"); setTimeout(()=>V.setPlay(want,true),0); }
V.closePanel=closePanel;
const optHints=(eff,d)=>{ const h=V.effHint(eff).map(x=>d&&d.f&&/^Freguesia /.test(x[0])?[x[0].replace("Freguesia",FREG[FI[d.f]].curto),x[1]]:x); const L=V.optLinhas(eff||"",d,arguments[2]);
 return (h.length?`<div class="chips">${h.map(x=>`<span class="chip2 ${x[1]}">${esc(x[0])}</span>`).join("")}</div>`:"")+(L.length?`<ul class="odet">${L.map(x=>`<li class="${x[1]||""}">${esc(x[0])}</li>`).join("")}</ul>`:""); };
V.optHints=optHints;
/* explicação completa de uma opção: consequências futuras, partidos, registos */
V.optLinhas=function(eff,d,ultima){ const L=[]; const CEN0=window.CEN||[];
 eff.split(/\s+/).forEach(t=>{ let m;
  if(t.startsWith("fu:")){ const q=t.slice(3).split(/[@:]/); const c=CEN0.find(x=>x[0]===q[0]); const pr=q[2]!=null?Math.round(parseFloat(q[2])*100):100; L.push([`Consequência possível daqui a ~${q[1]||1} ${(q[1]||"1")==="1"?"mês":"meses"} (${pr}%): ${c?c[4]:"um novo problema"}`,"warn"]); }
  else if(t.startsWith("esc:")) L.push([`Se não resolver de vez, ${Math.round(parseFloat(t.slice(4))*100)}% de hipótese de o problema voltar pior`,"warn"]);
  else if(t.startsWith("f:")) L.push(["Fica registado: situações futuras vão lembrar-se desta escolha","info"]);
  else if((m=t.match(/^r([a-z]+)([+-][\d.]+)$/))&&V.PART[m[1]]) L.push([`${V.PART[m[1]].nome} ${parseFloat(m[2])>0?"gosta":"não gosta"} desta escolha (${m[2]})`,parseFloat(m[2])>0?"pos":"neg"]);
  else if((m=t.match(/^pop([+-][\d.]+)$/))) L.push([`${parseFloat(m[1])>0?"Chegam":"Saem do concelho"} ${Math.abs(parseFloat(m[1]))} pessoas`,parseFloat(m[1])>0?"pos":"neg"]);
  else if((m=t.match(/^p([+-][\d.]+[kM]?)$/))) L.push([`Dinheiro do teu partido: ${m[1]}`,m[1][0]==="+"?"pos":"neg"]);
  else if((m=t.match(/^L([+-][\d.]+)$/))) {}
 });
 if(ultima&&!/fu:|esc:/.test(eff)) L.push(["Empurrar o problema costuma fazê-lo crescer (60% de hipótese de voltar)","warn"]);
 const cash=(eff.match(/(?:^|\s)c([+-][\d.]+)([kM]?)/)||[]); if(cash[1]){ const v=parseFloat(cash[1])*(cash[2]==="M"?1e6:cash[2]==="k"?1e3:1); const S=S_(); if(v<0&&S&&S.cash+v<0) L.push(["O cofre não chega: vais ter de pedir empréstimo ou cortar noutro lado","neg"]); else if(v<0&&S) L.push([`Fica no cofre: ${fm(S.cash+v)}`,"info"]); }
 return L; };
function decCard(d){ const c=V.scen(d); const fN=d.f?FREG[FI[d.f]].nome:"Concelho";
 return `<div class="card dec"><div class="sub">${esc(fN)} · responder até ${V.dstr(d.prazo)} · ${esc(c[1])}</div><h3>${esc(V.fillTxt(c[4],d))}</h3><p>${esc(V.fillTxt(c[5],d))}</p>
 <div class="opts">${c[6].map((o,i)=>`<button class="opt" data-dec="${d.uid}" data-o="${i}"><b>${esc(V.fillTxt(o[0],d))}</b><span class="res">${esc(V.fillTxt(o[1],d))}</span>${optHints(o[2],d,i===c[6].length-1&&c[6].length>2&&!d.dyn)}</button>`).join("")}</div>
 ${d.rua!=null?`<button class="btn sm" data-rua="${d.rua}">Ver a ${esc(window.RUAS[d.rua][0])}</button>`:""}${V.decProcHtml?V.decProcHtml(d):""}</div>`; }
function reqCard(r){ const f=FREG[FI[r.fi]];
 return `<div class="card"><h3>${esc(r.titulo)}</h3><div class="sub">${esc(r.quem)} · ${f.curto} · responder até ${V.dstr(r.prazo)}</div>
 <div>${r.polem?'<span class="tag warn">polémico: vai a votação</span>':""}${r.infra?'<span class="tag warn">a Câmara paga a obra</span>':""}${r.ult?'<span class="tag warn">ultimato</span>':""}</div>
 ${r.ult?V.facts([["Derrama que perdes por ano",fm(((S_().biz.find(b=>b.id===r.ult)||{}).lucro||0)*S_().tax.derr/100),"neg"],["Se recusares","pode cortar postos de trabalho","neg"]]):V.facts([["Empregos",r.emp?"+"+r.emp:"0",r.emp?"pos":""],["Investimento privado",fm(r.inv||0)],["Licença paga à Câmara",fm(r.fee)],["Custo para a Câmara",fm(r.custo||0),r.custo?"neg":""],["Ambiente",sg(r.env),r.env<0?"neg":r.env>0?"pos":""],["Na freguesia",sg(r.loc),r.loc<0?"neg":"pos"],...(r.renda?[["Renda por ano",fm(r.renda),"pos"]]:[]),["Fica pronto em",(r.obra||0)+" meses"]])}
 ${r.nota?`<div class="note">${esc(r.nota)}</div>`:""}<ul class="ops">${r.ops.map(o=>`<li><i>${esc(o[0])}:</i> ${esc(o[1])}</li>`).join("")}</ul>
 <div class="btns"><button class="btn go" data-a="ok" data-id="${r.id}">${r.ult?"Aceitar":"Aprovar"}</button><button class="btn no" data-a="no" data-id="${r.id}">${r.ult?"Recusar":"Rejeitar"}</button></div></div>`; }
function incCard(x){ return `<div class="card"><h3>${esc(x.nome)}</h3><div class="sub">${FREG[FI[x.fi]].nome} · desde ${V.dstr(x.since)}</div><p>${esc(x.txt)}</p>${V.facts([["Reparação",fm(x.custo),"neg"],["Se esperares","a freguesia fica zangada","neg"]])}<div class="btns"><button class="btn go" data-fix="${x.id}">Reparar já</button></div></div>`; }
function obraCards(list){ const S=S_(); return list.map(o=>{ const opts=o.fi?[o.fi]:o.ch===1?FREG.map(f=>f.id):o.ch; const avail=opts.filter(fi=>o.rep?!S.obras.some(x=>x.id===o.id&&x.fi===fi):!V.doneHas(o.id,o.ch?fi:null)); if(!avail.length) return "";
 const pay=o.custo*(1-(o.prr||0)); const ef=Object.entries(o.ef||{}).map(([k,v])=>[V.SVCN[k],sg(v),"pos"]); if(o.est) ef.push(["Estado da rede","+"+o.est,"pos"]); if(o.san) ef.push(["Casas com esgoto","+"+o.san+"%","pos"]); if(o.etar) ef.push(["Capacidade de tratamento","+"+o.etar+"%","pos"]); if(o.mens) ef.push(["Custo mensal",fm(o.mens),"neg"]);
 return `<div class="card"><h3>${esc(o.nome)}</h3><p>${esc(o.desc)}</p>${V.facts([["Custo",fm(o.custo)],["A Câmara paga",fm(pay),"neg"],["Duração",o.dur+" meses"],...ef])}
 ${o.custo>=1e6&&!V.maioria()?'<div class="note">Mais de 1 M€ e não tens maioria: vai a votação na reunião de Câmara.</div>':""}
 ${avail.length>1?`<select id="sel_${o.id}" aria-label="Freguesia">${avail.map(fi=>`<option value="${fi}">${FREG[FI[fi]].nome}</option>`).join("")}</select>`:`<div class="sub">Em ${FREG[FI[avail[0]]].nome}</div>`}
 <div class="btns"><button class="btn y" data-obra="${o.id}" data-fi="${avail[0]}" ${S.cash<pay*.15||S.duod>S.t?"disabled":""}>Lançar obra</button></div></div>`; }).join(""); }
const P=V.PANELS={
decisoes(){ const S=S_(); return S.dec.length?S.dec.map(decCard).join(""):`<div class="card"><h3>Nada para decidir agora</h3><p>Quando acontece alguma coisa no concelho, aparece aqui e no mapa com um ponto de interrogação. Tens 2 meses para decidir. Se não decidires, fica a pior opção.</p><p class="note">O jogo tem ${window.CEN.length} situações diferentes e ${window.CEN.reduce((a,c)=>a+c[6].length,0)} escolhas possíveis, que mudam conforme a freguesia, a rua e a empresa envolvidas.</p></div>`; },
dec(uid){ const d=S_().dec.find(x=>x.uid===uid); return d?decCard(d):"<p>Já foi decidido.</p>"; },
pedidos(){ const S=S_(); let h=S.reqs.length?S.reqs.map(reqCard).join(""):`<div class="card"><h3>Sem pedidos</h3><p>Pedidos de licença aparecem no mapa com um ponto de exclamação amarelo.</p></div>`;
 if(S.build.length) h+=`<h3>Em construção</h3><table>${S.build.map(b=>`<tr><td>${esc(b.quem)}</td><td>${FREG[FI[b.fi]].curto}</td><td class="n">pronto ${V.dstr(b.done)}</td></tr>`).join("")}</table>`; return h; },
req(id){ const r=S_().reqs.find(q=>q.id===id); return r?reqCard(r):"<p>Este pedido já foi decidido.</p>"; },
obras(){ const S=S_(); const t=tab.obras||"novas"; let h=`<div class="tabs"><button data-tab="obras:novas" class="${t==="novas"?"on":""}">Lançar</button><button data-tab="obras:curso" class="${t==="curso"?"on":""}">Em curso (${S.obras.length})</button><button data-tab="obras:feitas" class="${t==="feitas"?"on":""}">Feitas (${S.done.length})</button></div>`;
 if(S.duod>S.t) h+=`<div class="card warn">Orçamento chumbado: sem obras novas até ${V.dstr(S.duod)}.</div>`;
 if(t==="novas") h+=obraCards(V.OBRAS);
 if(t==="curso") h+=S.obras.length?S.obras.map(o=>{ const p=cl((S.t-o.start)/(o.end-o.start),0,1); return `<div class="card"><h3>${esc(o.nome)}</h3><div class="sub">${FREG[FI[o.fi]].curto} · acaba em ${V.dstr(o.end)}</div><div class="bar2"><i style="width:${p*100}%;background:var(--y)"></i></div>${V.facts([["Custo total",fm(o.custo)],["A Câmara paga por mês",fm(o.custo*(1-o.prr)/o.dur)]])}</div>`; }).join(""):"<p>Nenhuma obra em curso.</p>";
 if(t==="feitas") h+=S.done.length?`<table>${S.done.map(d=>`<tr><td>${esc(d.nome||d.id)}</td><td>${FREG[FI[d.fi]].curto}</td><td class="n">${V.dstr(d.t)}</td></tr>`).join("")}</table>`:"<p>Ainda nenhuma obra inaugurada.</p>"; return h; },
ruasOld(){ const q=(tab.rq||"").toLowerCase(), g=tab.rg||""; const groups=[["","Todas"],["vc","Vila Chã, Codal e V. C. Perrinho"],["mac","Macieira de Cambra"],["junq","Junqueira"],["aroes","Arões"],["cid","Cidade (código postal Vale de Cambra)"],["x","Outras localidades postais"]];
 const S=S_(); const list=[]; window.RUAS.forEach((r,i)=>{ if(g&&(g==="x"?r[4]!=="":r[4]!==g)) return; if(g==="x"&&r[4]) return; if(q&&!(r[0]+" "+r[1]+" "+r[2]).toLowerCase().includes(q)) return; list.push(i); });
 return `<p>${window.RUAS.length} ruas reais do concelho (base de dados dos códigos postais dos CTT). Toca numa rua para a ver e mudar.</p>
 <input type="search" id="rq" placeholder="Procurar rua ou lugar" value="${esc(tab.rq||"")}" aria-label="Procurar rua"><select id="rg" aria-label="Zona">${groups.map(x=>`<option value="${x[0]}" ${g===x[0]?"selected":""}>${x[1]}</option>`).join("")}</select>
 <div class="rlist">${list.slice(0,120).map(i=>{ const r=window.RUAS[i], st=V.rua(i), w=S.rw.find(x=>x.i===i); return `<button class="ritem" data-rua="${i}"><b>${esc(r[0])}</b><span>${esc(r[1]||r[2])} · ${r[3]}</span><em>${w?"em obras":st.pav<45?"pavimento mau":st.cic?"ciclovia":""}</em></button>`; }).join("")}</div>${list.length>120?`<p class="note">Mostrar ${list.length-120} mais: escreve parte do nome para filtrar.</p>`:""}`; },
ruaOld(i){ const r=window.RUAS[i], st=V.rua(i), S=S_(); const w=S.rw.find(x=>x.i===i); const fN=r[4]&&r[4]!=="cid"?FREG[FI[r[4]]].nome:"(a base de dados dos CTT não indica a freguesia)";
 const est=[["Pavimento",st.pav+"/100",st.pav<45?"neg":st.pav>75?"pos":""],["Passeios",["sem passeio","estreitos","largos"][st.pas]],["Iluminação",["sem","antiga","LED"][st.luz]],["Árvores",st.arv?"sim":"não"],["Ciclovia",st.cic?"sim":"não"],["Zona 30",st.z30?"sim":"não"],["Esgoto",st.san?"ligado":"não tem",st.san?"":"neg"],["Estacionamento",st.est?"organizado":"não marcado"],["Passadeiras elevadas",st.pass?"sim":"não"],["Rua pedonal",st.ped?"sim":"não"]];
 return `<div class="card"><h3>${esc(r[0])}</h3><div class="sub">Lugar: ${esc(r[1]||"-")} · Localidade postal: ${esc(r[2])} · ${r[3]}</div><div class="sub">Freguesia: ${esc(fN)}</div></div>
 <div class="street"><canvas id="stv" width="360" height="170" aria-label="Vista da rua"></canvas></div>
 ${w?`<div class="card warn">Em obras: ${esc(V.RUA_ACOES.find(a=>a.k===w.k).nome)} até ${V.dstr(w.end)}.</div>`:""}
 <div class="card">${V.facts(est)}<div class="note">O estado inicial de cada rua é gerado pelo jogo: não temos dados reais do pavimento.</div></div>
 <h3>Mudar a rua</h3><div class="agrid">${V.RUA_ACOES.filter(a=>!(a.cid&&!(r[4]==="cid"||r[4]==="vc"||r[4]==="mac"))).map(a=>{ const has=a.k==="pav"?st.pav>90:a.k==="pas"?st.pas===2:a.k==="luz"?st.luz===2:!!st[a.k]; const c=a.base*st.tam; return `<button class="acard" data-ruaobra="${a.k}" data-i="${i}" ${has||w?"disabled":""}><b>${a.nome}</b><span>${a.desc}</span><i>${has?"já tem":fm(c)+" · "+a.dur+" m"}</i></button>`; }).join("")}</div>`; },
esgotos(){ const S=S_(), L=V.etarLoad(); let h=`<div class="card"><h3>Tratamento de águas residuais</h3><div class="sub">Carga da estação</div><div class="bar2"><i style="width:${Math.min(100,L)}%;background:${L>100?"var(--r)":L>85?"var(--y)":"var(--g)"}"></i></div><b>${pc(L)}</b> da capacidade${L>100?' · <span class="neg">há esgoto a ir para o Caima sem tratamento</span>':""}</div>`;
 if(S.inc.length) h+=`<h3>Avarias por resolver</h3>`+S.inc.map(incCard).join("");
 h+=`<div class="card"><h3>Redes por freguesia</h3><table class="stack"><thead><tr><th>Freguesia</th><th class="n">Casas com esgoto</th><th class="n">Estado da rede</th></tr></thead><tbody>${FREG.map((f,i)=>`<tr><td>${f.curto}</td><td class="n" style="color:${col(S.san[i]-15)}">${Math.round(S.san[i])}%</td><td class="n" style="color:${col(S.est[i]-10)}">${Math.round(S.est[i])}/100</td></tr>`).join("")}</tbody></table><div class="note">Redes velhas avariam mais.</div></div>`;
 return h+`<h3>Obras de redes</h3>`+obraCards(V.REDES); },
inc(id){ const x=S_().inc.find(q=>q.id===id); return x?incCard(x):"<p>Já resolvido.</p>"; },
leis(){ const S=S_(); return `<p>Uma lei passa primeiro na reunião de Câmara e depois na Assembleia Municipal (sessões em fevereiro, abril, junho, setembro e novembro).</p>`+V.LEIS.map(l=>{ const st=S.leis[l.id], pend=S.pend.includes(l.id); const ef=[]; if(l.cm) ef.push(["Custa por mês",fm(l.cm),"neg"]); if(l.rm) ef.push([l.rm>0?"Receita por mês":"Perda de receita por mês",fm(Math.abs(l.rm)),l.rm>0?"pos":"neg"]); if(l.glob) ef.push(["Popularidade",sg(l.glob),l.glob>0?"pos":"neg"]);
  const sup=V.OPP.filter(p=>(S.am[p]||0)>0).map(p=>{ const s=V.STANCE[p]; let f=0,n=0; l.tags.forEach(t=>{ if(s[t]!=null){ f+=s[t]; n++; } }); f=n?f/n:0; return `<span class="chip2 ${f>0.2?"pos":f<-0.2?"neg":""}">${V.pname(p)} ${f>0.2?"a favor":f<-0.2?"contra":"dividido"}</span>`; }).join("");
  return `<div class="card"><h3>${esc(l.nome)}</h3><p>${esc(l.txt)}</p>${st==="ok"?'<span class="tag ok">em vigor</span>':st==="chumb"?'<span class="tag warn">chumbada (podes propor de novo)</span>':""}${pend?'<span class="tag">à espera da Assembleia</span>':""}${V.facts(ef)}<div class="chips">${sup}</div>
  <div class="btns">${st==="ok"?`<button class="btn" data-lei-rev="${l.id}">Revogar</button>`:pend?`<button class="btn" data-lei-x="${l.id}">Retirar proposta</button>`:`<button class="btn y" data-lei="${l.id}">Propor</button>`}</div></div>`; }).join(""); },
vereacao(){ const S=S_(); const seats=Object.keys(S.cam).flatMap(p=>Array(S.cam[p]||0).fill(p)); const amS=Object.keys(S.am).flatMap(p=>Array(S.am[p]||0).fill(p));
 let h=`<div class="card"><h3>Vereação (7 lugares, com o presidente)</h3><div class="seats">${seats.map(p=>`<span class="seat" style="--c:${V.pcor(p)}"></span>`).join("")}</div><div class="chips">${Object.keys(S.cam).filter(p=>S.cam[p]).map(p=>`<span class="chip2" style="border-color:${V.pcor(p)}">${esc(V.pname(p))}: ${S.cam[p]}</span>`).join("")}</div>${V.maioria()?'<span class="tag ok">tens maioria</span>':'<span class="tag warn">sem maioria: obras de mais de 1 M€, pedidos polémicos e leis vão a votação</span>'}</div>
 <div class="card"><h3>Assembleia Municipal (21 eleitos + 7 presidentes de junta)</h3><div class="seats sm">${amS.map(p=>`<span class="seat" style="--c:${V.pcor(p)}"></span>`).join("")}</div><div class="chips">${Object.keys(S.am).filter(p=>S.am[p]).map(p=>`<span class="chip2" style="border-color:${V.pcor(p)}">${esc(V.pname(p))}: ${S.am[p]}</span>`).join("")}</div>
 <div class="sub">Juntas: ${FREG.map(f=>f.curto+" ("+V.pname(S.juntas[f.id])+")").join(", ")}</div></div>`;
 const a=S.acordo; h+=`<div class="card"><h3>Acordos com a oposição</h3>${a&&!a.roto?`<p>Acordo com o <b>${esc(V.pname(a.p))}</b>. Exigência: ${esc(a.txt)} ${a.cumprido?'<span class="tag ok">cumprida</span>':`<span class="tag warn">até ${V.dstr(a.prazo)}</span>`}</p>`:`<p>Sem acordo. Escolhe um partido e uma exigência para propor:</p>`}
 ${(!a||a.roto)?V.OPP.filter(p=>(S.cam[p]||0)>0).map(p=>`<div class="pbar"><span>${esc(V.pname(p))} · ${S.cam[p]} vereador${S.cam[p]>1?"es":""}</span><span class="bar2"><i style="width:${S.rel[p]}%;background:${col(S.rel[p])}"></i></span><b>${Math.round(S.rel[p])}</b></div><div class="btns">${V.DEMANDS[p].map(d=>`<button class="btn sm" data-acordo="${p}" data-dem="${d.id}">${esc(d.txt)}</button>`).join("")}</div>`).join(""):""}
 <div class="note">A barra mostra a relação com cada partido (0 a 100). Se não cumprires a exigência em 12 meses, o acordo cai.</div></div>`;
 h+=`<h3>Últimas votações</h3>`+(S.votos.length?S.votos.slice(0,10).map(v=>`<div class="card"><div class="sub">${v.orgao==="cam"?"Reunião de Câmara":"Assembleia Municipal"} · ${V.dstr(v.t)}</div><b>${esc(v.titulo)}</b> ${v.ok?'<span class="tag ok">aprovado</span>':'<span class="tag warn">chumbado</span>'}<div class="sub">${v.det.map(d=>V.pname(d.p)+": "+(d.v==="sim"?"a favor":d.v==="nao"?"contra":"abstenção")).join(" · ")}</div></div>`).join(""):"<p>Ainda sem votações.</p>");
 h+=`<h3>Sessões da Assembleia</h3>`+(S.sessions.length?S.sessions.slice(0,6).map(sessCard).join(""):"<p>Ainda sem sessões.</p>"); return h; },
financas(){ const S=S_(); const f=S.lastFin||V.finance(false); const row=o=>Object.entries(o).map(([k,v])=>`<tr><td>${k}</td><td class="n">${fm(v)}</td></tr>`).join(""); const hs=S.hist.slice(-24), mx=Math.max(1,...hs.map(x=>Math.abs(x.c)));
 return `<div class="card">${V.facts([["Cofre",fm(S.cash),S.cash<0?"neg":""],["Dívida",fm(S.debt),S.debt>12e6?"neg":""],["Receitas do mês",fm(f.tr),"pos"],["Despesas do mês",fm(f.td),"neg"],["Saldo do mês",fm(f.tr-f.td),f.tr>=f.td?"pos":"neg"],["Desemprego",pc(S.unemp,1)],["Credibilidade",Math.round(S.cred)+"/100"],["Fundos do partido",fm(S.fundos)]])}<div class="sub">Cofre nos últimos ${hs.length} meses</div><div class="spark">${hs.map(x=>`<i style="height:${Math.abs(x.c)/mx*100}%;background:${x.c<0?"var(--r)":"var(--y)"}"></i>`).join("")}</div></div>
 <div class="card"><h3>Receitas</h3><table>${row(f.rec)}</table></div><div class="card"><h3>Despesas</h3><table>${row(f.des)}</table></div>
 <div class="card"><h3>Banco</h3><p>Limite de dívida no jogo: 15 M€. Juros de 3,5% ao ano. Sem maioria, o empréstimo vai a votação.</p><div class="btns"><button class="btn" data-loan="1">Pedir 1 M€</button><button class="btn" data-loan="3">Pedir 3 M€</button><button class="btn" data-pay="1">Pagar 1 M€</button></div></div>
 <div class="card"><h3>Apoios sociais</h3><div class="btns">${["Baixo","Médio","Alto"].map((n,i)=>`<button class="btn ${S.social===i?"y":""}" data-soc="${i}">${n}</button>`).join("")}</div><div class="note">Baixo: 50 mil €/mês. Médio: 110 mil €. Alto: 200 mil €.</div></div>
 `; },
impostos(){ const S=S_(), t=S.tax, fr=V.finance(false).rec;
 const sl=(k,l,mi,ma,st,txt,val)=>`<div class="card"><h3>${l}: <span id="v_${k}">${String(t[k]).replace(".",",")}%</span></h3><input type="range" min="${mi}" max="${ma}" step="${st}" value="${t[k]}" data-tax="${k}" aria-label="${l}"><div class="sub">${txt}</div><b>Rende cerca de ${fm(val*12)} por ano</b></div>`;
 return sl("imi","IMI",.3,.45,.01,"Imposto sobre as casas. A lei permite entre 0,30% e 0,45%.",fr["IMI"])+sl("irs","Participação no IRS",0,5,.5,"A Câmara pode ficar com até 5% do IRS dos munícipes ou devolver-lhes.",fr["IRS (participação variável)"])+sl("derr","Derrama",0,1.5,.1,"Imposto sobre o lucro das empresas, até 1,5%.",fr["Derrama"]); },
empresas(){ const S=S_(); const by={}; S.biz.forEach(b=>(by[b.fi]=by[b.fi]||[]).push(b)); const tot=S.biz.reduce((a,b)=>a+b.emp,0);
 return `<p>${S.biz.length} empresas no mapa · cerca de ${V.num(tot)} postos de trabalho.</p>`+FREG.map(f=>by[f.id]?`<details ${f.id==="vc"?"open":""}><summary>${f.curto} (${by[f.id].length})</summary><table class="stack"><thead><tr><th>Empresa</th><th>Setor</th><th class="n">Trab.</th></tr></thead><tbody>${by[f.id].sort((a,b)=>b.emp-a.emp).map(b=>`<tr data-biz="${b.id}" class="click"><td>${esc(b.nome)} ${b.novo?'<span class="tag fic">nova</span>':""}</td><td>${esc(b.setor)}</td><td class="n">${b.emp}</td></tr>`).join("")}</tbody></table></details>`:"").join(""); },
biz(id){ const S=S_(); const b=S.biz.find(x=>x.id===id); if(!b) return "<p>Esta empresa já não existe.</p>"; const der=b.isento>S.t?0:b.lucro*S.tax.derr/100;
 return `<div class="card"><h3>${esc(b.nome)}</h3><div class="sub">${esc(b.setor)} · ${FREG[FI[b.fi]].nome}</div>${b.novo?'<span class="tag ok">aprovada por ti</span>':""}${b.isento>S.t?'<span class="tag warn">isenta de derrama</span>':""}${V.facts([["Trabalhadores",b.emp],["Lucro anual (estim.)",fm(b.lucro)],["Derrama por ano",fm(der)],["Licença",b.t!=null?V.dstr(b.t):"antes de 2025"]])}<div class="note">${esc(b.fonte||"")}</div></div>`; },
freguesias(){ const S=S_(); return FREG.map((f,i)=>`<div class="card click" data-fg="${i}"><h3>${f.nome}</h3><div class="bar2"><i style="width:${S.fa[i]}%;background:${col(S.fa[i])}"></i></div>${V.facts([["Aprovação",Math.round(S.fa[i])+"%"],["População (2021)",V.num(S.pop[i])],["Área",(window.GEO.F[f.id].ha/100).toFixed(2).replace(".",",")+" km²"],["Junta",V.pname(S.juntas[f.id])]])}</div>`).join(""); },
freg(i){ const S=S_(); const f=FREG[i]; const bz=S.biz.filter(b=>b.fi===f.id); const ob=S.done.filter(d=>d.fi===f.id); const j=V.R2025.juntas[f.id];
 return `<div class="card"><h3>${f.nome}</h3><p>${f.desc}</p><div class="bar2"><i style="width:${S.fa[i]}%;background:${col(S.fa[i])}"></i></div>${V.facts([["Aprovação",Math.round(S.fa[i])+"%"],["População (2021)",V.num(S.pop[i])],["Área",(window.GEO.F[f.id].ha/100).toFixed(2).replace(".",",")+" km²"],["Densidade",Math.round(S.pop[i]/(window.GEO.F[f.id].ha/100))+" hab/km²"],["Pessoas com 65+ anos",V.IDOSOS[f.id]+"%"],["Casas com esgoto",Math.round(S.san[i])+"%"],["Estado da rede",Math.round(S.est[i])+"/100"],["Junta",V.pname(S.juntas[f.id])],["Empresas",bz.length],["Obras feitas",ob.length]])}
 <div class="sub">Junta de freguesia, eleições de 2025: ${Object.entries(j).sort((a,b)=>b[1]-a[1]).map(([p,v])=>V.PART[p].nome+" "+pc(v,1)).join(" · ")}</div></div>
 ${bz.length?`<div class="card"><h3>Empresas</h3><table>${bz.map(b=>`<tr data-biz="${b.id}" class="click"><td>${esc(b.nome)}</td><td class="n">${b.emp} trab.</td></tr>`).join("")}</table></div>`:""}`; },
sondagem(){ const S=S_(); const A=V.appr(); const hs=S.hist.slice(-36); const est=Math.max(5,Math.min(70,0.02+A*0.62));
 return `<div class="card"><h3>Intenção de voto estimada</h3><div class="pbar big"><span>${esc(S.par.sigla)}</span><span class="bar2"><i style="width:${est}%;background:${S.par.cor}"></i></span><b>${Math.round(est)}%</b></div><div class="note">A campanha e os debates podem mudar muito. Em 2025, CDS-PP e PSD ficaram separados por 2 pontos.</div><div class="sub">Eleições daqui a ${V.untilElec()} meses</div></div>
 <div class="card"><h3>Aprovação: ${Math.round(A)}%</h3><div class="spark">${hs.map(x=>`<i style="height:${x.a}%;background:${col(x.a)}"></i>`).join("")}</div></div>
 <div class="card"><h3>Por freguesia</h3>${FREG.map((f,i)=>`<div class="pbar"><span>${f.curto}</span><span class="bar2"><i style="width:${S.fa[i]}%;background:${col(S.fa[i])}"></i></span><b>${Math.round(S.fa[i])}%</b></div>`).join("")}</div>
 <div class="card"><h3>O que pesa na opinião</h3>${V.facts([...Object.entries(V.SVCN).map(([k,n])=>[n,Math.round(S.svc[k]),S.svc[k]>=50?"pos":"neg"]),["Desemprego",pc(S.unemp,1),S.unemp<6?"pos":"neg"],["Credibilidade",Math.round(S.cred),S.cred>=50?"pos":"neg"],["Avarias abertas",S.inc.length,S.inc.length?"neg":"pos"],["Decisões por tomar",S.dec.length,S.dec.length?"neg":"pos"],["Mandato",S.mand+"º"]])}</div>`; },
relatorios(){ const S=S_(); let h=S.reports.map(r=>`<details class="card"><summary>Relatório de gestão ${r.y}</summary>${V.facts([["Receitas",fm(r.rec),"pos"],["Despesas",fm(r.desp),"neg"],["Cofre a 31/12",fm(r.cash)],["Dívida",fm(r.debt)],["Aprovação",Math.round(r.appr)+"%"],["Desemprego",pc(r.unemp,1)],["População",V.num(r.pop)],["Empresas",r.biz],["Empregos novos",r.jobs],["Obras inauguradas",r.obras],["Obras em ruas",r.ruas],["Pedidos aprovados",r.ok],["Pedidos recusados",r.no],["Decisões tomadas",r.dec],["Leis aprovadas",r.leis],["Avarias nas redes",r.inc],["Casas com esgoto",Math.round(r.san)+"%"],["Credibilidade",Math.round(r.cred)]])}</details>`).join("");
 const r=V.R2025; const line=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).map(([p,v])=>`${V.PART[p]?V.PART[p].nome:p} ${pc(v,2)}`).join(" · ");
 return (h||"<p>O primeiro relatório de gestão sai em janeiro.</p>")+`<h3>Arquivo</h3>
 <details class="card"><summary>Autárquicas 2021: Câmara Municipal</summary><p>${line(r.camara2021)}</p><p>O CDS-PP elegeu 5 dos 7 vereadores.</p></details>
 <details class="card"><summary>Autárquicas 2025: Câmara Municipal</summary><p>${line(r.camara)}</p><p>O CDS-PP ganhou por cerca de 2 pontos e perdeu a maioria: 3 vereadores CDS-PP, 3 PSD e 1 PS.</p></details>
 <details class="card"><summary>Autárquicas 2025: Assembleia Municipal</summary><p>${line(r.am)}</p><p>Mandatos diretos: PSD 9, CDS-PP 8, PS 2, Chega 2.</p></details>
 <details class="card"><summary>Autárquicas 2025: Juntas de Freguesia</summary>${FREG.map(f=>`<p><b>${f.curto}:</b> ${line(r.juntas[f.id])}</p>`).join("")}</details>
 <details class="card"><summary>Relatório de transição (2025)</summary><ul><li>21 269 habitantes (Censos 2021) em 147 km², 7 freguesias.</li><li>Em 2021 havia 5 994 pessoas com 65 ou mais anos e 2 266 com menos de 15.</li><li>Setembro de 2025: a Câmara aprovou comprar a antiga fábrica Martins &amp; Rebello por 2,3 M€ para o Museu Nacional dos Laticínios.</li><li>A Vicaima investe 28 M€ em Codal, com 32 empregos novos, e tem cerca de 620 trabalhadores.</li><li>O município tem 6,87 M€ de financiamento do PRR em 25 projetos.</li><li>Feriado municipal: 13 de junho.</li></ul></details>`; },
noticias(){ const S=S_(); return S.news.length?S.news.slice(0,80).map(n=>`<div class="card"><div class="sub">${V.dstr(n.t)}</div><h3 class="${n.c==="bad"?"neg":n.c==="good"?"pos":""}">${esc(n.ti)}</h3><div>${esc(n.tx||"")}</div></div>`).join(""):"<p>Sem notícias.</p>"; },
opcoes(){ const S=S_(); const nv=V.nuvem||{}; return `<div class="card"><h3>Gravação</h3><p>${nv.estado==="gravado"||nv.estado==="ligado"?"O jogo grava sozinho neste aparelho e na tua conta. Se abrires noutro telemóvel ou computador com a mesma conta, continuas onde ficaste.":"O jogo grava sozinho neste aparelho. Para gravar também na tua conta e continuar noutro aparelho, abre o jogo com a sessão iniciada no Claude."}${nv.ultima?` Última gravação na conta: ${new Date(nv.ultima).toLocaleTimeString("pt-PT",{hour:"2-digit",minute:"2-digit"})}.`:""}</p></div><div class="card"><h3>Som</h3><div class="btns"><button class="btn ${V.AU.on?"y":""}" data-snd="1">Efeitos: ${V.AU.on?"ligados":"desligados"}</button><button class="btn ${V.AU.mus?"y":""}" data-mus="1">Música: ${V.AU.mus?"ligada":"desligada"}</button><button class="btn" data-nextmus="1">Mudar de música</button><button class="btn ${V.AU.botoes?"y":""}" data-bot="1">Sons dos botões: ${V.AU.botoes?"ligados":"desligados"}</button><button class="btn ${V.AU.amb?"y":""}" data-amb="1">Sons da cidade: ${V.AU.amb?"ligados":"desligados"}</button></div><label>Volume</label><input type="range" id="vol" min="0" max="100" value="${Math.round(V.AU.vol*100)}"></div>
 <div class="card"><h3>Ecrã</h3><div class="btns"><button class="btn" data-fs="1">Ecrã inteiro</button><button class="btn" data-big="1">Letra ${document.body.classList.contains("bigtxt")?"normal":"maior"}</button></div><p class="note">Podes jogar na vertical ou na horizontal. Em telemóveis, roda o aparelho para ter o mapa maior.</p></div>
 <div class="card"><h3>Jogo</h3>${V.facts([["Partido",esc(S.par.nome)+" ("+esc(S.par.sigla)+")"],["Candidato",esc(S.nome)],["Dificuldade",["Fácil","Normal","Difícil"][S.dif]]])}<div class="btns"><button class="btn no" id="reset">Apagar e recomeçar</button></div><p class="note">O jogo é guardado neste aparelho, neste browser.</p></div>`; },
ajuda(){ return `<div class="card"><h3>Objetivo</h3><p>És presidente da Câmara de Vale de Cambra. Há eleições de 4 em 4 anos, em outubro. Em julho começa a campanha: 12 semanas com ações e 3 debates. O jogo acaba quando perdes umas eleições.</p></div>
 <div class="card"><h3>No mapa</h3><ul><li>Ponto de interrogação azul: decisão para tomar.</li><li>Ponto de exclamação amarelo: pedido de licença.</li><li>Gota vermelha: avaria no esgoto ou na água.</li><li>Grua: obra em curso.</li><li>Arrasta com o dedo, aproxima com dois dedos ou com os botões.</li></ul></div>
 <div class="card"><h3>Política</h3><ul><li>Sem maioria na vereação, obras grandes, pedidos polémicos e leis vão a votação.</li><li>Podes fazer um acordo com um partido. Se não cumprires a exigência, o acordo cai.</li><li>Em novembro a Assembleia vota o orçamento. Se chumbar, ficas 4 meses sem obras novas.</li><li>Nos debates, os números que dizes são verificados.</li></ul></div>
 <div class="card"><h3>Nunca se repete</h3><p>O jogo tem ${V.deckSize()} acontecimentos diferentes. Saem por uma ordem nova em cada jogo e nenhum se repete até saírem todos. Problemas mal resolvidos crescem: queixas, abaixo-assinados, protestos, televisão, bloqueios e tribunal.</p></div>`; },
};
$("#sx").onclick=closePanel; $("#sback").onclick=panelBack;
$("#sb").addEventListener("click",e=>{ const t=e.target.closest("button,[data-biz],[data-fg],[data-rua],[data-loc]"); if(!t) return; const d=t.dataset; const S=S_(); V.audioUnlock(); if(V.extraClick&&V.extraClick(t,d)) return;
 if(d.dec){ const dd=S.dec.find(x=>x.uid===+d.dec); const cc=dd?V.scen(dd):null; const tt=cc?V.fillTxt(cc[4],dd):"Decisão tomada"; const oo=cc?V.fillTxt(cc[6][+d.o][0],dd):""; const res=V.decide(+d.dec,+d.o); if(res!=null){ V.ov(`<h1>${esc(tt)}</h1><p class="sub">Decidiste: ${esc(oo)}</p><p>${esc(res)}</p><div class="btns"><button class="btn y" id="dok">Continuar</button></div>`); $("#dok").onclick=()=>{ V.sfx("click"); V.ovClose(); if(curPanel==="dec") closePanel(); else openPanel(curPanel,true); }; } return; }
 if(d.a){ V.decideReq(+d.id,d.a==="ok"); if(curPanel==="req") closePanel(); return; }
 if(d.tab){ const [k,v]=d.tab.split(":"); tab[k]=v; V.sfx("click"); openPanel(curPanel,true); return; }
 if(d.obra){ const o=V.allObras().find(x=>x.id===d.obra); const sel=$("#sel_"+o.id); V.startObra(o,sel?sel.value:d.fi); return; }
 if(d.fix){ V.fixInc(+d.fix); if(curPanel==="inc") closePanel(); return; }
 if(d.lei){ V.proporLei(d.lei); return; }
 if(d.leiX){ S.pend=S.pend.filter(x=>x!==d.leiX); V.save(); V.render(); return; }
 if(d.leiRev){ S.leis[d.leiRev]="rev"; S.mood-=.5; V.news("Lei revogada",V.LEIS.find(l=>l.id===d.leiRev).nome,""); V.save(); V.render(); return; }
 if(d.loan){ const v=+d.loan*1e6; if(S.debt+v>15e6){ V.alert({lvl:"mau",ti:"O banco recusa",tx:"Chegaste ao limite de dívida.",snd:"no"}); return; } if(!V.maioria()){ const vt=V.votar("cam",["divida"],"Empréstimo de "+fm(v)); V.showVote(vt); if(!vt.ok) return; } S.debt+=v; S.cash+=v; V.news(`Empréstimo de ${fm(v)}`,"Aprovado pela banca. Juros de 3,5%.",""); V.sfx("coin"); V.save(); V.render(); return; }
 if(d.pay){ if(S.cash<1e6||S.debt<1e6){ V.alert({lvl:"mau",ti:"Não é possível",tx:"Precisas de 1 M€ no cofre e de dívida por pagar.",snd:"no"}); return; } S.cash-=1e6; S.debt-=1e6; V.sfx("coin"); V.save(); V.render(); return; }
 if(d.soc){ S.social=+d.soc; V.sfx("click"); V.save(); V.render(); return; }
 if(d.acordo){ const ok=V.proporAcordo(d.acordo,d.dem); V.sfx(ok?"good":"bad"); V.save(); V.render(); return; }
 if(d.ruaobra){ if(V.ruaObra(+d.i,d.ruaobra)) openPanel("rua",true,+d.i); return; }
 if(d.rua){ V.sfx("open"); openPanel("rua",false,+d.rua); return; }
 if(d.biz){ V.sfx("open"); const b=S.biz.find(x=>x.id===d.biz); openPanel("biz",false,d.biz); if(b) M.focusTile([b.x,b.y],2.5); return; }
 if(d.fg){ V.sfx("open"); openPanel("freg",false,+d.fg); return; }
 if(d.snd){ V.AU.on=!V.AU.on; try{ localStorage.setItem("vdc-snd",V.AU.on?"1":"0"); }catch(_){} openPanel("opcoes",true); return; }
 if(d.nextmus){ V.musicaSeguinte(); V.toast("Música seguinte",""); return; }
 if(d.bot){ V.AU.botoes=!V.AU.botoes; try{ localStorage.setItem("vdc-bot",V.AU.botoes?"1":"0"); }catch(_){} openPanel("opcoes",true); return; }
 if(d.amb){ V.AU.amb=!V.AU.amb; try{ localStorage.setItem("vdc-amb",V.AU.amb?"1":"0"); }catch(_){} openPanel("opcoes",true); return; }
 if(d.mus){ V.musica(!V.AU.mus); try{ localStorage.setItem("vdc-mus",V.AU.mus?"1":"0"); }catch(_){} openPanel("opcoes",true); return; }
 if(d.fs){ V.fullscreen(); return; }
 if(d.big){ document.body.classList.toggle("bigtxt"); try{ localStorage.setItem("vdc-big",document.body.classList.contains("bigtxt")?"1":"0"); }catch(_){} openPanel("opcoes",true); return; }
 if(t.id==="reset"){ V.ov(`<h1>Apagar o jogo?</h1><p>Perdes o progresso guardado neste aparelho.</p><div class="btns"><button class="btn no" id="rsy">Apagar</button><button class="btn" id="rsn">Cancelar</button></div>`); $("#rsy").onclick=()=>{ V.wipe(); location.reload(); }; $("#rsn").onclick=()=>V.ovClose(); } });
$("#sb").addEventListener("input",e=>{ const S=S_(); if(V.extraInput&&V.extraInput(e)) return; const k=e.target.dataset.tax; if(k){ S.tax[k]=+e.target.value; $("#v_"+k).textContent=String(S.tax[k]).replace(".",",")+"%"; clearTimeout(V._tt); V._tt=setTimeout(()=>{ V.save(); V.render(); },300); return; }
 if(e.target.id==="rq"){ tab.rq=e.target.value; clearTimeout(V._rq); V._rq=setTimeout(()=>{ openPanel("ruas",true); const i=$("#rq"); if(i){ i.focus(); i.setSelectionRange(i.value.length,i.value.length); } },250); } });
$("#sb").addEventListener("change",e=>{ if(e.target.id==="rg"){ tab.rg=e.target.value; openPanel("ruas",true); } });
/* corrigir título do ecrã de decisão tomada */
V.decTitle="Decisão tomada"; V.tab=tab;

/* ---------- vista de rua (corte transversal) ---------- */
function drawStreet(i){ const c=$("#stv"); if(!c) return; const x=c.getContext("2d"); const st=V.rua(i); const h=V.hash(window.RUAS[i][0]); const W=360,H=170; x.imageSmoothingEnabled=false;
 const sky=x.createLinearGradient(0,0,0,90); sky.addColorStop(0,"#7fb3e6"); sky.addColorStop(1,"#cfe4f2"); x.fillStyle=sky; x.fillRect(0,0,W,H);
 x.fillStyle="#8fb06a"; x.fillRect(0,78,W,10);
 const urb=["cid","vc","mac"].includes(window.RUAS[i][4]);
 for(let s=0;s<2;s++){ const bx=s?W-70:0; const n=urb?3:2; for(let k=0;k<n;k++){ const bh=urb?40+((h>>(k*3+s))%4)*14:28+((h>>(k+s))%3)*8; const bw=70/n; const xx=bx+k*bw; x.fillStyle=["#efe8d2","#e6d6b8","#f1e2cf","#dcd4c0"][(h>>(k+s*2))%4]; x.fillRect(xx,100-bh,bw-2,bh); x.fillStyle=["#b5482f","#c4652e","#9c3d2a"][(h>>k)%3]; x.fillRect(xx-1,100-bh-4,bw,5); x.fillStyle="#5d7fa8"; for(let w=0;w<Math.floor(bh/14);w++){ x.fillRect(xx+4,100-bh+6+w*14,6,7); x.fillRect(xx+bw-12,100-bh+6+w*14,6,7); } } }
 const pasW=[6,14,26][st.pas]; const roadX=70+pasW, roadW=W-140-pasW*2;
 x.fillStyle="#bdb6a2"; x.fillRect(70,100,pasW,40); x.fillRect(W-70-pasW,100,pasW,40); x.fillStyle="#8c8576"; x.fillRect(70+pasW-2,100,2,40); x.fillRect(W-70-pasW,100,2,40);
 if(st.ped){ x.fillStyle="#cbbf9c"; x.fillRect(roadX,100,roadW,40); x.fillStyle="#b8ab86"; for(let a=0;a<roadW;a+=8) for(let b=0;b<40;b+=6) x.fillRect(roadX+a+((b/6)%2)*4,100+b,3,2); x.fillStyle="#c8443a"; x.fillRect(roadX+20,108,14,3); x.fillStyle="#f4efd8"; x.fillRect(roadX+22,111,10,8); x.fillStyle="#2f7a5a"; x.fillRect(roadX+roadW-40,108,14,3); x.fillStyle="#f4efd8"; x.fillRect(roadX+roadW-38,111,10,8); }
 else { const g=Math.round(40+(100-st.pav)*0.5); x.fillStyle=`rgb(${g+20},${g+20},${g+24})`; x.fillRect(roadX,100,roadW,40);
  if(st.pav<55){ x.fillStyle="#2a2a2e"; for(let k=0;k<Math.round((60-st.pav)/6);k++){ const px=roadX+((h>>k)%Math.max(1,roadW-14)), py=104+((h>>(k+3))%28); x.fillRect(px,py,8+(k%3)*3,3); } }
  x.fillStyle="#f4efd8"; for(let a=roadX+4;a<roadX+roadW-6;a+=14) x.fillRect(a,119,7,2);
  if(st.cic){ x.fillStyle="#2f9a5a"; x.fillRect(roadX,100,16,40); x.fillStyle="#e8f4ea"; x.fillRect(roadX+3,118,10,2); }
  if(st.est){ x.fillStyle="#c8443a"; x.fillRect(roadX+roadW-22,104,18,10); x.fillStyle="#4a7fd0"; x.fillRect(roadX+roadW-22,126,18,10); x.fillStyle="#9fd0f0"; x.fillRect(roadX+roadW-18,106,6,3); x.fillRect(roadX+roadW-18,128,6,3); }
  if(st.pass){ x.fillStyle="#f4efd8"; for(let b=102;b<138;b+=6) x.fillRect(roadX+roadW/2-8,b,16,3); }
  if(st.z30){ x.fillStyle="#f4efd8"; x.beginPath(); x.arc(70+pasW/2,88,7,0,7); x.fill(); x.strokeStyle="#c8443a"; x.lineWidth=2; x.stroke(); x.fillStyle="#1b1a12"; x.font="bold 8px \"Inter Jogo\",sans-serif"; x.textAlign="center"; x.fillText("30",70+pasW/2,91); }
 }
 if(st.san){ x.fillStyle="#3a3a34"; x.beginPath(); x.arc(roadX+roadW*0.35,130,4,0,7); x.fill(); x.fillStyle="#5a5a52"; x.fillRect(roadX+roadW*0.35-3,129,6,1); }
 if(st.arv){ [[70+pasW/2,0],[W-70-pasW/2,1]].forEach(([tx2])=>{ x.fillStyle="#5b4030"; x.fillRect(tx2-1,78,3,22); x.fillStyle="#2f6a2a"; x.beginPath(); x.arc(tx2,72,11,0,7); x.fill(); x.fillStyle="#4a8a3a"; x.beginPath(); x.arc(tx2-3,69,5,0,7); x.fill(); }); }
 if(st.luz){ [[72,0],[W-74,1]].forEach(([lx])=>{ x.fillStyle="#3a3a34"; x.fillRect(lx,62,2,38); x.fillRect(lx,62,10,2); x.fillStyle=st.luz===2?"#eef6ff":"#f2c84b"; x.fillRect(lx+7,64,5,3); x.fillStyle=st.luz===2?"rgba(220,240,255,.25)":"rgba(242,200,75,.2)"; x.beginPath(); x.moveTo(lx+7,67); x.lineTo(lx-6,100); x.lineTo(lx+24,100); x.closePath(); x.fill(); }); }
 x.fillStyle="#6a6458"; x.fillRect(0,140,W,30); x.fillStyle="#5a5448"; for(let a=0;a<W;a+=10) x.fillRect(a,140,1,30);
 if(S_().rw.some(w=>w.i===i)){ x.fillStyle="#f28a2b"; for(let a=roadX;a<roadX+roadW;a+=22){ x.fillRect(a,116,10,10); x.fillStyle="#f4efd8"; x.fillRect(a+2,119,6,2); x.fillStyle="#f28a2b"; } }
}

/* ---------- mapa: modos e desenho ---------- */
let mode=0; const MODES=["Mapa normal","Vista: aprovação","Vista: esgotos","Vista: juntas de freguesia","Vista: juntas em 2025"];
function cycleMode(){ mode=(mode+1)%MODES.length; $("#mode").textContent=MODES[mode]; M.ovDirty=true; const lg=$("#legend"); lg.style.display=mode?"block":"none";
 lg.innerHTML=mode===1?'<i style="background:#e0503f"></i> zangada <i style="background:#f2d14b"></i> dividida <i style="background:#5fbf45"></i> contente':mode===2?'<i style="background:#e0503f"></i> má <i style="background:#f2d14b"></i> média <i style="background:#5fbf45"></i> boa':Object.keys(V.PART).slice(0,5).map(p=>`<i style="background:${V.PART[p].cor}"></i> ${V.PART[p].nome}`).join(" ")+(mode===3?` <i style="background:${S_().par.cor}"></i> ${esc(S_().par.sigla)}`:""); }
function overlayFn(){ const S=S_(); if(!S||!mode) return null; return k=>{ const f=FREG[k];
 if(mode===1||mode===2){ const v=mode===1?S.fa[k]:S.san[k]*.6+S.est[k]*.4; return M.hex(v>=55?"#5fbf45":v>=45?"#f2d14b":"#e0503f").concat(115); }
 if(mode===3) return M.hex(V.pcor(S.juntas[f.id])).concat(140);
 const j=V.R2025.juntas[f.id]; const w=Object.entries(j).sort((a,b)=>b[1]-a[1])[0][0]; return M.hex(V.PART[w].cor).concat(140); }; }
/* posições dos equipamentos */
let LANDP=[];
function placeLand(){ LANDP=V.LAND.map(l=>{ let p; if(l[2]==="city") p=[M.city[0]+l[3],M.city[1]+l[4]]; else if(l[2]==="burgaes"){ const w=M.k2w(-4.1,0.1); p=[Math.round(w[0]/M.TS)+6,Math.round(w[1]/M.TS)-4]; } else if(l[2]==="etar"){ const w=M.k2w(-6.2,-0.7); p=[Math.round(w[0]/M.TS),Math.round(w[1]/M.TS)-5]; } else if(l[2]==="a32"){ const w=M.k2w(-9.27,-2.99); p=[Math.round(w[0]/M.TS)-2,Math.round(w[1]/M.TS)-2]; } else { const s=M.seat[l[2]]; p=[s[0]+l[3],s[1]+l[4]]; } M.reserve(p[0]-1,p[1]-1,7,6); return {k:l[0],nome:l[1],p}; }); }
const walkers=[], clouds=[], smoke=[];
function initAnim(){ for(let i=0;i<70;i++){ const h=M.HOUSES[Math.floor(Math.random()*M.HOUSES.length)]; if(!h) break; walkers.push({x:h[0]*M.TS+4,y:h[1]*M.TS+9,tx:h[0]*M.TS+4,ty:h[1]*M.TS+9,c:pick(["#e0604f","#4a7fd0","#f2d14b","#f4efd8","#6aa84f","#c9a0d8"]),s:rf(.15,.35)}); }
 for(let i=0;i<6;i++) clouds.push({x:rf(0,M.WW),y:rf(0,M.WH),s:rf(.7,1.5),v:rf(3,8)}); }
let T0=0,last=performance.now(),acc=0,playing=false,speed=0,want=false; const SPD=[15000,7000,3200];
/* «want» é o que o jogador escolheu; o tempo só anda se nada estiver aberto (menu, aviso grande, colocação) e retoma sozinho ao fechar */
function held(){ return $("#ov").classList.contains("open")||!!curPanel||!!V.PLACE; }
V.setPlay=function(on,silent){ const S=S_(); if(!silent||on===false||on===true) want=!!on; playing=want&&!!S&&!S.over&&!S.camp&&S.mode==="solo"; const b=$("#play"); if(!b) return; const h=playing&&held();
 b.classList.toggle("off",!playing); b.classList.toggle("held",h); b.innerHTML=playing?img(h?"pause":"play")+`<span>${h?"Parado":"A jogar"}</span>`:img("pause")+"<span>Pausa</span>";
 const sp=$("#spd"); if(sp){ sp.innerHTML=`<span>${["1×","2×","3×"][speed]}</span>`; sp.classList.toggle("off",!playing); } if(!silent&&on) V.sfx("click"); };
V.wantPlay=()=>want;
V.isPlaying=()=>playing;
function frame(now){ const dt=Math.min(100,now-last); last=now; T0+=dt; const S=S_();
 { const hh=held(); if(hh!==frame.lh){ frame.lh=hh; V.setPlay(want,true); } }
 if(S&&playing&&!S.over&&!S.camp&&!held()){ acc+=dt; const dur=SPD[speed]*(V.ritmo?V.ritmo():1); $("#mbar i").style.width=Math.min(100,acc/dur*100)+"%"; if(acc>=dur){ acc=0; V.tick(); } }
 if(M.ovDirty){ M.buildOverlay(overlayFn()); M.ovDirty=false; }
 const cx=M.ctx; if(!cx){ requestAnimationFrame(frame); return; } const vw=M.getView(), cam=M.cam;
 cx.setTransform(vw.DPR,0,0,vw.DPR,0,0); cx.imageSmoothingEnabled=false; cx.fillStyle="#0f1a26"; cx.fillRect(0,0,vw.CW,vw.CH);
 cx.save(); cx.translate(vw.CW/2,vw.CH/2); cx.scale(cam.z,cam.z); cx.translate(-cam.x,-cam.y);
 if(V.drawFora) V.drawFora(cx); cx.drawImage(M.terr,0,0); if(V.drawForaBorda) V.drawForaBorda(cx); if(V.drawOSM) V.drawOSM(cx); if(mode) cx.drawImage(M.ovc,0,0,M.WW,M.WH);
 /* água a brilhar */
 if(!mode){ cx.fillStyle="rgba(255,255,255,.18)"; const ph=Math.floor(T0/300); for(let k=0;k<M.RIVER.length-1;k+=1){ const a=M.k2w(M.RIVER[k][0],M.RIVER[k][1]); if((k+ph)%4===0) cx.fillRect(Math.round(a[0]),Math.round(a[1]),2,1); } }
 if(M.zoomRel()<3.2||!V.drawOSM) LANDP.forEach(l=>M.drawCivic(cx,l.p[0]*M.TS,l.p[1]*M.TS,l.k));
 if(S&&S.mode==="solo"){ S.done.forEach(d=>{ if(d.big) M.drawBig(cx,d.pos[0]*M.TS,d.pos[1]*M.TS,d.big.w,d.big.h,d.k,T0); else M.drawObra(cx,d.pos[0]*M.TS,d.pos[1]*M.TS,d.k); });
  if(V.drawWorldExtra) V.drawWorldExtra(cx,T0,dt,S);
  const zbig=M.zoomRel()>3.2&&V.drawOSM; S.biz.forEach(b=>{ if(b.osm||zbig){ if(!b.osm||V.osmVisivel(b)) V.drawOSMBiz(cx,b); return; } const x=b.x*M.TS,y=b.y*M.TS; if(b.tipo==="fab"){ M.drawFactory(cx,x,y,b.emp>200,T0); if(Math.random()<dt/(b.emp>200?80:260)) smoke.push({x:x+(b.emp>200?16:11),y:y-6,a:1,r:1.5}); } else if(b.tipo==="agro") M.drawBarn(cx,x,y); else if(b.tipo==="pedra") M.drawStone(cx,x,y); else if(b.tipo==="eolico"){ M.drawTurbine(cx,x,y,T0/300); M.drawTurbine(cx,x+10,y+3,T0/300+1); } else if(b.tipo==="solar") M.drawSolar(cx,x,y); else if(b.tipo==="casas"){ M.drawHouse(cx,x,y,0,1); M.drawHouse(cx,x+10,y+1,1,1); M.drawHouse(cx,x+5,y+8,2,1); } else M.drawShop(cx,x,y,b.novo?"#2fa7a0":"#c8443a"); });
  S.build.map(b=>b.pos).concat(S.obras.map(o=>o.pos)).forEach(p=>M.drawCrane(cx,p[0]*M.TS,p[1]*M.TS,T0)); }
 if(V.drawWorldTop) V.drawWorldTop(cx,T0,dt,S);
 for(let k=smoke.length-1;k>=0;k--){ const p=smoke[k]; p.y-=dt*.006; p.x+=dt*.002; p.a-=dt*.0005; p.r+=dt*.002; if(p.a<=0){ smoke.splice(k,1); continue; } cx.fillStyle=`rgba(225,225,215,${p.a*.7})`; cx.fillRect(Math.round(p.x),Math.round(p.y),Math.ceil(p.r),Math.ceil(p.r)); }
 walkers.forEach(w=>{ const dx=w.tx-w.x,dy=w.ty-w.y,dd=Math.hypot(dx,dy); if(dd<1){ const h=M.HOUSES[Math.floor(Math.random()*M.HOUSES.length)]; if(h&&Math.hypot(h[0]*M.TS-w.x,h[1]*M.TS-w.y)<50){ w.tx=h[0]*M.TS+4; w.ty=h[1]*M.TS+9; } } else { w.x+=dx/dd*w.s*dt*.03; w.y+=dy/dd*w.s*dt*.03; } cx.fillStyle=w.c; cx.fillRect(Math.round(w.x),Math.round(w.y)-1,1,1); cx.fillStyle="#2a2018"; cx.fillRect(Math.round(w.x),Math.round(w.y),1,1); });
 clouds.forEach(c=>{ c.x+=dt*c.v/1000; if(c.x>M.WW+80) c.x=-80; cx.fillStyle="rgba(0,0,0,.07)"; for(let k=0;k<5;k++) cx.fillRect(Math.round(c.x+k*8*c.s+14),Math.round(c.y+Math.sin(k)*4+18),Math.round(24*c.s),Math.round(10*c.s)); cx.fillStyle="rgba(255,255,255,.16)"; for(let k=0;k<5;k++) cx.fillRect(Math.round(c.x+k*8*c.s),Math.round(c.y+Math.sin(k)*4),Math.round(24*c.s),Math.round(10*c.s)); });
 cx.restore();
 /* marcadores no ecrã */
 const bob=Math.sin(T0/250)*3; const now2=performance.now(); pulses=pulses.filter(p=>p.until>now2);
 pulses.forEach(p=>{ const [sx,sy]=M.w2s(p.pos[0]*M.TS+5,p.pos[1]*M.TS+4); const r=((now2/12)%40)+8; cx.strokeStyle=p.c; cx.lineWidth=3; cx.globalAlpha=1-r/48; cx.beginPath(); cx.arc(sx,sy,r,0,7); cx.stroke(); cx.globalAlpha=1; });
 if(S&&S.mode==="solo"){ S.dec.forEach(d=>{ if(!d.pos) return; const [sx,sy]=M.w2s(d.pos[0]*M.TS+5,d.pos[1]*M.TS); mark(sx,sy-16+bob,"#4aa0f0","q"); });
  S.reqs.forEach(r=>{ const [sx,sy]=M.w2s(r.pos[0]*M.TS+5,r.pos[1]*M.TS); mark(sx,sy-16+bob,"#f2d14b","e"); });
  S.inc.forEach(x=>{ const [sx,sy]=M.w2s(x.pos[0]*M.TS+4,x.pos[1]*M.TS); drop(sx,sy-12+bob*.6); }); }
 if(V.drawScreenExtra) V.drawScreenExtra(cx,T0,dt,S);
 cx.textAlign="center"; const fs=Math.round(V.fsz||13); LB.length=0;
 cx.font=`600 ${fs+1}px "Inter Jogo",sans-serif`; FREG.forEach(f=>{ const lp=M.labelPos[f.id]; const [sx,sy]=M.w2s(lp[0],lp[1]); label(f.curto,sx,sy,"#fff8d8"); });
 cx.font=`${fs-1}px "Inter Jogo",sans-serif`; M.NBL.forEach(n=>{ const [sx,sy]=M.w2s(n[1],n[2]); label(n[0],sx,sy,"#bdb9a0"); });
 { const a=M.k2w(3.4,-7.6); const [sx,sy]=M.w2s(a[0],a[1]); label("Serra da Freita",sx,sy,"#efeadc"); }
 { const a=M.k2w(-8.2,-0.2); const [sx,sy]=M.w2s(a[0],a[1]); label("rio Caima",sx,sy,"#a9cbff"); }
 if(M.zoomRel()>1.7){ cx.font=`${fs-1}px "Inter Jogo",sans-serif`; LANDP.forEach(l=>{ const [sx,sy]=M.w2s(l.p[0]*M.TS+7,l.p[1]*M.TS+17); label(l.nome.split(" (")[0],sx,sy,"#d8e8ff"); }); M.ROADS.forEach(r=>{ if(!r.n) return; const a=M.k2w(r.p[1][0],r.p[1][1]); const [sx,sy]=M.w2s(a[0],a[1]); label(r.n,sx,sy-6,"#f2d9a8"); }); }
 if(M.zoomRel()>2.4&&S&&S.mode==="solo"){ cx.font=`${fs-2}px "Inter Jogo",sans-serif`; const zr=M.zoomRel(); S.biz.forEach(b=>{ if(b.osm&&zr<5) return; const [sx,sy]=b.osm?M.w2s(b.x*M.TS+1,b.y*M.TS+5):M.w2s(b.x*M.TS+7,b.y*M.TS+16); label(b.nome.split(" –")[0],sx,sy,"#f4efd8"); }); }
 if(V.extraLabels) V.extraLabels(label,fs);
 requestAnimationFrame(frame); }
const LB=[];
function label(t,x,y,c){ const cx=M.ctx; const w=cx.measureText(t).width+6, h=15; if(x<-w||y<-20||x>innerWidth+w||y>innerHeight+20) return; for(const r of LB){ if(Math.abs(r[0]-x)<(r[2]+w)/2&&Math.abs(r[1]-y)<h) return; } LB.push([x,y,w]); cx.lineWidth=3.5; cx.strokeStyle="rgba(20,19,12,.85)"; cx.strokeText(t,x,y); cx.fillStyle=c; cx.fillText(t,x,y); }
function mark(x,y,c,t){ const cx=M.ctx; cx.fillStyle="#1b1a12"; cx.fillRect(x-11,y-11,22,22); cx.fillStyle=c; cx.fillRect(x-9,y-9,18,18); cx.fillStyle="#1b1a12";
 if(t==="e"){ cx.fillRect(x-1.5,y-6,3,8); cx.fillRect(x-1.5,y+4,3,3); } else { cx.fillRect(x-4,y-6,8,2); cx.fillRect(x+2,y-5,2,4); cx.fillRect(x-1,y-1,3,2); cx.fillRect(x-1,y+1,3,2); cx.fillRect(x-1,y+4,3,3); }
 cx.fillStyle="#1b1a12"; cx.fillRect(x-2,y+11,5,3); cx.fillRect(x-1,y+14,3,2); }
function drop(x,y){ const cx=M.ctx; cx.fillStyle="#1b1a12"; cx.beginPath(); cx.moveTo(x,y-13); cx.lineTo(x+9,y+2); cx.arc(x,y+3,9,0,Math.PI); cx.closePath(); cx.fill(); cx.fillStyle="#e0503f"; cx.beginPath(); cx.moveTo(x,y-9); cx.lineTo(x+6.5,y+2); cx.arc(x,y+3,6.5,0,Math.PI); cx.closePath(); cx.fill(); cx.fillStyle="#ffd0c8"; cx.fillRect(x-3,y+1,2,3); }
M.onTap=function(wx,wy){ const S=S_(); if(V.PLACE){ V.placeTap(wx,wy); return; } if(!S||S.mode!=="solo"||S.over) return; V.audioUnlock(); const z=Math.min(1.6,M.zoomRel()); const near=(p,r)=>Math.hypot(wx-(p[0]*M.TS+5),wy-(p[1]*M.TS+3))<r*1.8/z+4;
 for(const d of S.dec) if(near(d.pos,10)){ V.sfx("open"); openPanel("dec",false,d.uid); return; }
 for(const r of S.reqs) if(near(r.pos,10)){ V.sfx("open"); openPanel("req",false,r.id); return; }
 for(const x of S.inc) if(near(x.pos,10)){ V.sfx("open"); openPanel("inc",false,x.id); return; }
 for(const b of S.biz) if((!b.osm||V.osmVisivel(b))&&near([b.x+1,b.y+1],b.osm?2.2:7)){ V.sfx("open"); openPanel("biz",false,b.id); return; }
 for(const l of LANDP) if(near(l.p,6)){ V.toast(l.nome,""); return; }
 const i=M.tileAt(wx,wy); if(i>=0&&M.fr[i]>=0){ V.sfx("open"); openPanel("freg",false,M.fr[i]); } };
/* mini-mapa para a noite eleitoral */
V.miniMap=function(el,colorFn){ const c=document.createElement("canvas"); c.width=M.NX; c.height=M.NY; const x=c.getContext("2d"); const im=x.createImageData(M.NX,M.NY), d=im.data;
 for(let i=0;i<M.NX*M.NY;i++){ const k=M.fr[i]; let cc; if(k<0) cc=[40,46,34]; else cc=M.hex(colorFn(FREG[k].id)); d[i*4]=cc[0]; d[i*4+1]=cc[1]; d[i*4+2]=cc[2]; d[i*4+3]=255; } x.putImageData(im,0,0); c.className="mini"; el.appendChild(c); };
V.fullscreen=function(){ const d=document.documentElement; const f=d.requestFullscreen||d.webkitRequestFullscreen; if(f){ try{ const p=f.call(d); if(p&&p.then) p.then(()=>{ try{ screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{}); }catch(_){} }).catch(()=>V.toast("O ecrã inteiro não está disponível aqui.","")); }catch(_){ V.toast("O ecrã inteiro não está disponível aqui.",""); } } else V.toast("O ecrã inteiro não está disponível neste aparelho.",""); };

/* ---------- orientação ---------- */
function orient(){ const land=window.innerWidth>window.innerHeight&&window.innerWidth>=560; document.body.classList.toggle("land",land); V.fsz=window.innerWidth<420?12:13; }
window.addEventListener("resize",orient); orient();

/* ---------- arranque ---------- */
V.uiInit=function(){ buildTools(); M.attach($("#map")); M.buildSettlements(); placeLand(); M.drawTerrain(); initAnim(); requestAnimationFrame(frame);
 $("#play").onclick=()=>{ const S=S_(); V.audioUnlock(); if(!S||S.mode!=="solo"||$("#ov").classList.contains("open")) return; if(S.over){ V.toast("Este jogo acabou. Volta ao menu para começar outro.","bad"); return; } if(S.camp&&!S.mp&&V.retomaCampanha){ V.retomaCampanha(S); return; } if(S.camp){ V.toast("Durante a campanha o tempo não anda: segue as semanas da campanha.",""); return; } if(curPanel) closePanel(); V.setPlay(!want); V.sfx(want?"ok":"close"); };
 $("#spd").onclick=()=>{ V.audioUnlock(); speed=(speed+1)%3; acc=Math.min(acc,SPD[speed]); V.setPlay(want,true); V.sfx("click"); V.toast(["Velocidade normal","Velocidade 2×","Velocidade 3×"][speed],""); };
 $("#zin").onclick=()=>{ M.zoom(1.4); V.sfx("click"); }; $("#zout").onclick=()=>{ M.zoom(1/1.4); V.sfx("click"); }; $("#zfit").onclick=()=>{ M.fit(); V.sfx("click"); };
 $("#mute").onclick=()=>{ V.audioUnlock(); V.AU.on=!V.AU.on; $("#mute").innerHTML=img(V.AU.on?"som":"mudo"); try{ localStorage.setItem("vdc-snd",V.AU.on?"1":"0"); }catch(_){} if(V.AU.master) V.AU.master.gain.value=V.AU.on?V.AU.vol:0; if(V.AU.on){ if(!V.AU.mus&&V.startMusic) V.startMusic(); V.sfx("ok"); V.toast("Som ligado. Se não ouvires nada, confirma o volume e o botão de silêncio do telemóvel.",""); } else V.toast("Som desligado",""); };
 try{ if(localStorage.getItem("vdc-snd")==="0") V.AU.on=false; if(localStorage.getItem("vdc-big")==="1") document.body.classList.add("bigtxt"); }catch(_){}
 $("#mute").innerHTML=img(V.AU.on?"som":"mudo");
 document.addEventListener("pointerdown",()=>V.audioUnlock(),{once:true});
 document.addEventListener("keydown",e=>{ if(e.key==="Escape"){ if($("#ov").classList.contains("open")) return; if(curPanel) closePanel(); } if(e.key===" "&&!curPanel&&!$("#ov").classList.contains("open")&&!(e.target&&/INPUT|SELECT|TEXTAREA|BUTTON/.test(e.target.tagName))){ e.preventDefault(); $("#play").click(); } });
};
V.MODO_IMG=img;
})(window.V);
