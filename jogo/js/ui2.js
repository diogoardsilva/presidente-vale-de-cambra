/* Painéis novos (ruas, construir, transportes, comunicação), colocação no mapa, estações, noite e chuva */
(function(V){
"use strict";
const {FREG,FI,fm,pc,esc,$,$$,cl} = V; const M=V.MAP; const P=V.PANELS, tab=V.tab; const S_=()=>V.getS();
const sg=(v,s)=>(v>0?"+":"")+v+(s||"");
/* ---------- ruas ---------- */
const LOCS=(()=>{ const m={}; window.RUAS.forEach((r,i)=>{ (m[r[2]]=m[r[2]]||[]).push(i); }); return Object.keys(m).sort((a,b)=>m[b].length-m[a].length).map(k=>[k,m[k].sort((a,b)=>window.RUAS[a][0].localeCompare(window.RUAS[b][0],"pt"))]); })();
const TB={av:"Av.",rua:"Rua",trav:"Trav.",largo:"Largo",estr:"Estr.",cam:"Cam.",ind:"Ind."};
function ruaItem(i){ const S=S_(), r=window.RUAS[i], st=V.rua(i), w=S.rw.find(x=>x.i===i); const tp=V.ruaTipo(r[0]); const sel=tab.rsel; const on=sel&&V.RSEL.has(i);
 return `<button class="ritem ${on?"sel":""}" ${sel?`data-rpick="${i}"`:`data-rua="${i}"`}>${sel?`<span class="ck ${on?"on":""}"></span>`:""}<span class="rtb t-${tp}">${TB[tp]}</span><span class="rn"><b>${esc(r[0])}</b><small>${esc(r[1]||r[2])} · ${r[3]}</small></span><span class="rst">${w?'<em class="ob">em obras</em>':`<i class="pv" style="--v:${st.pav}%"></i>${st.cic?'<em class="g">ciclovia</em>':""}${!st.san?'<em class="r">sem esgoto</em>':""}`}</span></button>`; }
function rfilt(i){ const f=tab.rf||"todas", st=V.rua(i); if(f==="mau") return st.pav<50; if(f==="passeio") return st.pas===0&&V.ruaTipo(window.RUAS[i][0])!=="cam"; if(f==="esgoto") return !st.san; if(f==="obras") return S_().rw.some(w=>w.i===i); if(f==="luz") return st.luz<2; if(f==="mudadas") return !!S_().ruas[i]; return true; }
V.RSEL=new Set();
const SORTS={nome:["Nome (A a Z)",(a,b)=>window.RUAS[a][0].localeCompare(window.RUAS[b][0],"pt")],pav:["Pior pavimento primeiro",(a,b)=>V.rua(a).pav-V.rua(b).pav],loc:["Localidade",(a,b)=>window.RUAS[a][2].localeCompare(window.RUAS[b][2],"pt")||window.RUAS[a][0].localeCompare(window.RUAS[b][0],"pt")],cp:["Código postal",(a,b)=>window.RUAS[a][3].localeCompare(window.RUAS[b][3])],tam:["Maiores primeiro",(a,b)=>V.rua(b).tam-V.rua(a).tam],san:["Sem esgoto primeiro",(a,b)=>(V.rua(a).san?1:0)-(V.rua(b).san?1:0)]};
function selBar(){ const S=S_(); const n=V.RSEL.size; const k=tab.rbk||"pav"; const a=V.RUA_ACOES.find(x=>x.k===k); let c=0,ok=0; V.RSEL.forEach(i=>{ const st=V.rua(i); if(bulkOk(i,a)){ ok++; c+=a.base*st.tam*(k==="pav"&&st.pav<40?1.3:1); } });
 return `<div class="selbar"><div><b>${n} ${n===1?"rua escolhida":"ruas escolhidas"}</b><select id="rbk">${V.RUA_ACOES.map(x=>`<option value="${x.k}" ${x.k===k?"selected":""}>${x.nome}</option>`).join("")}</select><span>${ok} podem levar esta obra · ${fm(c)} · ${a.dur} ${a.dur>1?"meses":"mês"}${c>S.cash?' · <em class="r">não há dinheiro para todas</em>':""}</span></div><div class="btns"><button class="btn go" data-rbulk="1" ${ok?"":"disabled"}>Fazer a obra</button><button class="btn sm" data-rsall="1">Escolher as visíveis</button><button class="btn sm" data-rsnone="1">Limpar</button></div></div>`; }
function bulkOk(i,a){ const S=S_(), st=V.rua(i), tp=V.ruaTipo(window.RUAS[i][0]); if(S.rw.some(w=>w.i===i)) return false; if(a.cid&&!V.ruaUrbana(i)) return false; if(a.k==="cic"&&(tp==="trav"||tp==="cam")) return false; if(a.k==="ped"&&(tp==="estr"||tp==="ind")) return false; const has=a.k==="pav"?st.pav>90:a.k==="pas"?st.pas===2:a.k==="luz"?st.luz===2:!!st[a.k]; return !has; }
V.bulkRua=function(){ const S=S_(); const k=tab.rbk||"pav", a=V.RUA_ACOES.find(x=>x.k===k); let n=0,c=0,falta=0; [...V.RSEL].sort((x,y)=>V.rua(x).pav-V.rua(y).pav).forEach(i=>{ if(!bulkOk(i,a)) return; const st=V.rua(i); const custo=a.base*st.tam*(k==="pav"&&st.pav<40?1.3:1); if(S.cash<custo){ falta++; return; } S.cash-=custo; S.acc.obras=(S.acc.obras||0); S.rw.push({i,k,custo,dur:a.dur,end:S.t+a.dur}); S.acc.ruas++; n++; c+=custo; });
 if(n){ V.sfx("build"); V.news(`${a.nome} em ${n} ruas`,`Investimento de ${fm(c)}. Fica pronto em ${a.dur} ${a.dur>1?"meses":"mês"}.${falta?` Ficaram ${falta} ruas por fazer: não há dinheiro.`:""}`,"good"); V.RSEL.clear(); tab.rsel=false; V.save(); V.render(); }
 else V.alert({lvl:"mau",ti:"Nenhuma rua avançou",tx:falta?"O cofre não chega.":"Nenhuma das ruas escolhidas pode levar esta obra.",snd:"no"}); };
function visibleList(){ const q=(tab.rq||"").trim().toLowerCase(); const res=[]; window.RUAS.forEach((r,i)=>{ if((!q||(r[0]+" "+r[1]+" "+r[2]+" "+r[3]).toLowerCase().includes(q))&&rfilt(i)) res.push(i); }); return res.sort(SORTS[tab.rs||"nome"][1]); }
P.ruas=function(){ const q=(tab.rq||"").trim(); const S=S_(); const vista=q?"lista":(tab.rv||"loc");
 const chips=[["todas","Todas"],["mau","Pavimento mau"],["passeio","Sem passeio"],["esgoto","Sem esgoto"],["luz","Luz antiga"],["obras","Em obras"],["mudadas","Já mudadas"]].map(([k,l])=>`<button class="fchip ${((tab.rf||"todas")===k)?"on":""}" data-rf="${k}">${l}</button>`).join("");
 let h=`<div class="rhead"><input type="search" id="rq" placeholder="Procurar rua, lugar ou código postal" value="${esc(tab.rq||"")}" aria-label="Procurar rua"><div class="fchips">${chips}</div>
 <div class="rtools"><div class="seg2"><button class="${vista==="loc"?"on":""}" data-rv="loc">Por localidade</button><button class="${vista==="lista"?"on":""}" data-rv="lista">Lista</button></div><select id="rsort" aria-label="Ordenar">${Object.entries(SORTS).map(([k,v])=>`<option value="${k}" ${k===(tab.rs||"nome")?"selected":""}>${v[0]}</option>`).join("")}</select><button class="btn sm ${tab.rsel?"y":""}" data-rselm="1">${tab.rsel?"Acabar escolha":"Escolher várias"}</button></div>
 ${tab.rsel?selBar():""}<div class="sub">${window.RUAS.length} ruas em ${LOCS.length} localidades · ${Object.keys(S.ruas).length} já mudadas por ti · ${S.rw.length} em obras</div></div>`;
 if(vista==="lista"){ const res=visibleList(); const lim=tab.rlim||120; return h+`<div class="rlist">${res.slice(0,lim).map(ruaItem).join("")||"<p>Nenhuma rua encontrada.</p>"}</div>${res.length>lim?`<div class="btns"><button class="btn" data-rmore="1">Mostrar mais (${res.length-lim})</button></div>`:""}`; }
 return h+LOCS.map(([loc,list])=>{ const l2=list.filter(rfilt).sort(SORTS[tab.rs||"nome"][1]); if(!l2.length) return ""; const open=tab.rloc===loc; const bad=l2.filter(i=>V.rua(i).pav<50).length;
  return `<div class="lgroup ${open?"open":""}"><button class="lhead" data-loc="${esc(loc)}"><b>${esc(loc)}</b><span>${l2.length} ruas${bad?` · <em class="r">${bad} com pavimento mau</em>`:""}</span><i></i></button>${open?`<div class="rlist">${tab.rsel?`<button class="btn sm" data-rsloc="${esc(loc)}">Escolher todas de ${esc(loc)}</button>`:""}${l2.map(ruaItem).join("")}</div>`:""}</div>`; }).join(""); };
P.rua=function(i){ const arg2=i; const r=window.RUAS[i], st=V.rua(i), S=S_(); const w=S.rw.find(x=>x.i===i); const tp=V.ruaTipo(r[0]); const urb=V.ruaUrbana(i);
 const fr=r[4]&&r[4]!=="cid"?FREG[FI[r[4]]].nome:"";
 const est=[["Tipo",V.ruaTipoNome[tp]],["Pavimento",st.pav+"/100",st.pav<45?"neg":st.pav>75?"pos":""],["Passeios",["sem passeio","estreitos","largos"][st.pas]],["Iluminação",["sem","antiga","LED"][st.luz]],["Árvores",st.arv?"sim":"não"],["Ciclovia",st.cic?"sim":"não"],["Zona 30",st.z30?"sim":"não"],["Esgoto",st.san?"ligado":"não tem",st.san?"":"neg"],["Estacionamento",st.est?"organizado":"não marcado"],["Passadeiras",st.pass?"elevadas":"normais"],["Rua pedonal",st.ped?"sim":"não"]];
 const ok=a=>{ if(a.cid&&!urb) return false; if(a.k==="cic"&&(tp==="trav"||tp==="cam")) return false; if(a.k==="ped"&&(tp==="estr"||tp==="ind")) return false; return true; };
 return `<div class="rcard"><div class="street"><canvas id="stv" width="960" height="540" aria-label="Vista da rua"></canvas></div><h3>${esc(r[0])}</h3><div class="sub">${esc(V.ruaContextoNome[V.ruaContexto(arg2)])} · ${esc(r[1]||"")}${r[1]?" · ":""}${esc(r[2])} · ${r[3]}${fr?" · "+esc(fr):""}</div></div>
 ${w?`<div class="card warn">Em obras: ${esc(V.RUA_ACOES.find(a=>a.k===w.k).nome)} até ${V.dstr(w.end)}.</div>`:""}
 <div class="btns"><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(r[0]+', '+(r[1]||r[2])+', '+r[3]+' Vale de Cambra')}">Ver a rua verdadeira no Google Maps</a></div><div class="card">${V.facts(est)}</div><h3>Mudar a rua</h3><div class="agrid">${V.RUA_ACOES.filter(ok).map(a=>{ const has=a.k==="pav"?st.pav>90:a.k==="pas"?st.pas===2:a.k==="luz"?st.luz===2:!!st[a.k]; const c=a.base*st.tam; return `<button class="acard" data-ruaobra="${a.k}" data-i="${i}" ${has||w?"disabled":""}><b>${a.nome}</b><span>${a.desc}</span><i>${has?"já tem":fm(c)+" · "+a.dur+(a.dur>1?" meses":" mês")}</i></button>`; }).join("")}</div>`; };
V.afterPanel=function(k,arg){ if(k==="rua"){ const c=$("#stv"); if(c){ V.drawStreet(c,arg,V.rua(arg),S_().rw.some(w=>w.i===arg)); setTimeout(()=>{ const c2=$("#stv"); if(c2) V.drawStreet(c2,arg,V.rua(arg),S_().rw.some(w=>w.i===arg)); },400); } } };
/* ---------- construir ---------- */
P.construir=function(){ const S=S_(); const t=tab.cons||"equip";
 let h=`<div class="tabs"><button data-tab="cons:equip" class="${t==="equip"?"on":""}">Equipamentos</button><button data-tab="cons:proj" class="${t==="proj"?"on":""}">Grandes projetos</button></div><p class="sub">Escolhe a obra e depois toca no mapa no sítio exato. O terreno tem de estar livre, dentro do concelho e com a inclinação certa.</p>`;
 if(t==="equip") h+=V.BUILD.map(o=>{ const done=S.done.filter(d=>d.id===o.id).length+S.obras.filter(d=>d.id===o.id).length; const ef=Object.entries(o.ef||{}).map(([k,v])=>[V.SVCN[k],sg(v),"pos"]); if(o.pop) ef.push(["Habitantes","+"+o.pop,"pos"]); if(o.j) ef.push(["Empregos","+"+o.j,"pos"]); if(o.renda) ef.push(["Receita por ano",fm(o.renda),"pos"]);
  return `<div class="card bcard"><div class="bic k-${o.k}"></div><div><h3>${esc(o.nome)}</h3><p>${esc(o.desc)}</p>${V.facts([["Custo",fm(o.custo)],["A Câmara paga",fm(o.custo*(1-(o.prr||0))),"neg"],["Duração",o.dur+" meses"],["Terreno",(o.w||5)*100+" × "+(o.h||4)*100+" m"],...ef])}${done?`<div class="sub">Já tens ${done}.</div>`:""}<div class="btns"><button class="btn y" data-build="${o.id}">Escolher o local no mapa</button></div></div></div>`; }).join("");
 else h+=Object.keys(V.PROJ).map(id=>projCard(id)).join(""); return h; };
function projCard(id){ const S=S_(), P2=V.PROJ[id], st=S.proj[id]||{fase:0}; const F=P2.fases[st.fase]; const prog=st.on?cl((S.t-(st.fim-st.dur))/st.dur,0,1):0;
 return `<div class="card"><h3>${esc(P2.nome)}</h3><p>${esc(P2.desc)}</p><ol class="fases">${P2.fases.map((f,k)=>`<li class="${k<st.fase?"ok":k===st.fase?"now":""}"><b>${esc(f.n)}</b> · ${fm(f.c)} · ${f.d} meses${f.ch?` · probabilidade de sucesso ${Math.round(f.ch*100)}%`:""}${f.prr?` · fundos europeus ${Math.round(f.prr*100)}%`:""}</li>`).join("")}</ol>
 ${st.done?'<span class="tag ok">concluído</span>':st.on?`<div class="sub">A decorrer: ${esc(F.n)} até ${V.dstr(st.fim)}</div><div class="bar2"><i style="width:${prog*100}%;background:var(--y)"></i></div>`:`<div class="btns"><button class="btn y" data-proj="${id}">${P2.w&&!st.pos?"Escolher o local e começar":"Começar: "+esc(F.n)}</button></div>`}</div>`; }
/* ---------- transportes ---------- */
V.NL=null;
const LCOL=["#e0485a","#2fa7a0","#f2a93b","#8a5cc8","#3c8dde","#5cb85c","#d06090"];
P.transportes=function(){ const S=S_(); const st=S.proj.metro;
 let h=`<div class="btns"><button class="btn y" data-novalinha="1">Criar nova linha de autocarro</button></div>`;
 h+=S.linhas.length?S.linhas.map(L=>{ const c=V.lineCalc(L); return `<div class="card"><h3><i class="ldot" style="background:${L.cor}"></i>${esc(L.nome)}</h3><div class="stops">${L.stops.map(f=>`<span>${f==="cid"?"Centro":FREG[FI[f]].curto}</span>`).join("<i></i>")}</div>${V.facts([["Extensão",c.km.toFixed(1).replace(".",",")+" km"],["Autocarros",c.veics+" ("+(L.veic==="eletrico"?"elétricos":"gasóleo")+")"],["Passageiros por mês",V.num(c.pass)],["Custo por mês",fm(c.custo),"neg"],["Bilhetes por mês",fm(c.receita),"pos"]])}
 <label>Frequência</label><select data-lf="${L.id}">${V.TR.FREQ.map((f,k)=>`<option value="${k}" ${k===L.freq?"selected":""}>${f}</option>`).join("")}</select><label>Preço</label><select data-lp="${L.id}">${V.TR.PRECO.map((f,k)=>`<option value="${k}" ${k===L.preco?"selected":""}>${f}</option>`).join("")}</select><div class="btns"><button class="btn no sm" data-lclose="${L.id}">Extinguir linha</button></div></div>`; }).join(""):`<div class="card"><p>Ainda não tens linhas municipais. Cria uma: escolhes as paragens, a frequência, o preço e os autocarros.</p></div>`;
 h+=`<h3>Metro de superfície</h3>`+projCard("metro"); return h; };
P.novalinha=function(){ const S=S_(); const L=V.NL||(V.NL={nome:"Linha "+(S.linhas.length+1),cor:LCOL[S.linhas.length%LCOL.length],stops:[],freq:2,preco:1,veic:"gasoleo"}); const c=L.stops.length>1?V.lineCalc(L):null;
 return `<label>Nome da linha</label><input type="text" id="nlnome" maxlength="30" value="${esc(L.nome)}"><label>Cor</label><div class="cols">${LCOL.map(c2=>`<button class="colb ${c2===L.cor?"on":""}" data-nlcor="${c2}" style="background:${c2}" aria-label="Cor"></button>`).join("")}</div>
 <label>Paragens, por ordem (toca para acrescentar)</label><div class="btns">${[["cid","Centro da cidade"]].concat(FREG.map(f=>[f.id,f.curto])).map(([id,n])=>`<button class="btn sm" data-nlstop="${id}">${n}</button>`).join("")}</div>
 <div class="stops big">${L.stops.length?L.stops.map(f=>`<span>${f==="cid"?"Centro":FREG[FI[f]].curto}</span>`).join("<i></i>"):'<span class="sub">Sem paragens</span>'}</div>${L.stops.length?`<button class="btn sm" data-nlundo="1">Tirar a última</button>`:""}
 <label>Frequência</label><select id="nlfreq">${V.TR.FREQ.map((f,k)=>`<option value="${k}" ${k===L.freq?"selected":""}>${f}</option>`).join("")}</select>
 <label>Preço</label><select id="nlpreco">${V.TR.PRECO.map((f,k)=>`<option value="${k}" ${k===L.preco?"selected":""}>${f}</option>`).join("")}</select>
 <label>Autocarros</label><select id="nlveic"><option value="gasoleo" ${L.veic==="gasoleo"?"selected":""}>Gasóleo (240 mil € cada)</option><option value="eletrico" ${L.veic==="eletrico"?"selected":""}>Elétricos (420 mil € cada, mais baratos a andar)</option></select>
 ${c?`<div class="card">${V.facts([["Extensão",c.km.toFixed(1).replace(".",",")+" km"],["Autocarros precisos",c.veics],["Compra dos autocarros",fm(c.compra),"neg"],["Custo por mês",fm(c.custo),"neg"],["Passageiros por mês",V.num(c.pass)],["Bilhetes por mês",fm(c.receita),"pos"]])}</div>`:""}
 <div class="btns"><button class="btn go" data-nlcriar="1" ${L.stops.length<2?"disabled":""}>Criar a linha</button><button class="btn" data-nlvoltar="1">Voltar</button></div>`; };
/* ---------- comunicação ---------- */
P.comunicacao=function(){ const S=S_(); return `<h3>Serviços permanentes</h3>`+V.COM.map(c=>`<div class="card"><h3>${esc(c.nome)}</h3><p>${esc(c.desc)}</p>${V.facts([[c.mens>0?"Custa por mês":"Rende por mês",fm(Math.abs(c.mens)),c.mens>0?"neg":"pos"]])}<div class="btns"><button class="btn ${S.com[c.id]?"y":""}" data-com="${c.id}">${S.com[c.id]?"Ativo: desligar":"Ligar"}</button></div></div>`).join("")+
 `<h3>Campanhas</h3>`+V.CAMPCOM.map(c=>`<div class="card"><h3>${esc(c.nome)}</h3>${V.facts([["Custo",fm(c.custo),"neg"]])}<div class="btns"><button class="btn y" data-camp="${c.id}">Fazer</button></div></div>`).join(""); };
/* ---------- cliques ---------- */
V.extraClick=function(t,d){ const S=S_();
 if(d.loc!=null&&t.classList.contains("lhead")){ tab.rloc=tab.rloc===d.loc?null:d.loc; V.sfx("page"); V.openPanel("ruas",true); return true; }
 if(d.rf){ tab.rf=d.rf; V.sfx("click"); V.openPanel("ruas",true); return true; }
 if(d.rv){ tab.rv=d.rv; V.sfx("click"); V.openPanel("ruas",true); return true; }
 if(d.rselm){ tab.rsel=!tab.rsel; if(!tab.rsel) V.RSEL.clear(); V.sfx("click"); V.openPanel("ruas",true); return true; }
 if(d.rpick!=null){ const i=+d.rpick; V.RSEL.has(i)?V.RSEL.delete(i):V.RSEL.add(i); V.sfx("select"); V.openPanel("ruas",true); return true; }
 if(d.rsall){ (tab.rv==="lista"||(tab.rq||"").trim()?visibleList().slice(0,tab.rlim||120):(LOCS.find(l=>l[0]===tab.rloc)||[0,[]])[1].filter(rfilt)).forEach(i=>V.RSEL.add(i)); V.sfx("click"); V.openPanel("ruas",true); return true; }
 if(d.rsloc){ (LOCS.find(l=>l[0]===d.rsloc)||[0,[]])[1].filter(rfilt).forEach(i=>V.RSEL.add(i)); V.sfx("click"); V.openPanel("ruas",true); return true; }
 if(d.rsnone){ V.RSEL.clear(); V.openPanel("ruas",true); return true; }
 if(d.rbulk){ V.bulkRua(); V.openPanel("ruas",true); return true; }
 if(d.rmore){ tab.rlim=(tab.rlim||120)+150; V.openPanel("ruas",true); return true; }
 if(d.build){ const o=V.BUILD.find(x=>x.id===d.build); V.startPlace(o); return true; }
 if(d.proj){ const id=d.proj, P2=V.PROJ[id], st=S.proj[id]; if(P2.w&&!(st&&st.pos)){ V.startPlace({nome:P2.nome,w:P2.w,h:P2.h,flat:P2.flat,custo:P2.fases[0].c,cb:(fi,pos)=>{ V.projAvanca(id,pos); }}); } else V.projAvanca(id); V.openPanel(V.curPanelName()||"construir",true); return true; }
 if(d.novalinha){ V.NL=null; V.sfx("open"); V.openPanel("novalinha",false); return true; }
 if(d.nlcor){ V.NL.cor=d.nlcor; V.sfx("click"); V.openPanel("novalinha",true); return true; }
 if(d.nlstop){ const L=V.NL; if(L.stops[L.stops.length-1]!==d.nlstop){ L.stops.push(d.nlstop); V.sfx("click"); } V.openPanel("novalinha",true); return true; }
 if(d.nlundo){ V.NL.stops.pop(); V.openPanel("novalinha",true); return true; }
 if(d.nlvoltar){ V.openPanel("transportes",false); return true; }
 if(d.nlcriar){ V.sfx("bus"); const L=V.NL; L.nome=($("#nlnome").value||L.nome).trim().slice(0,30); if(V.criarLinha(Object.assign({},L))){ V.NL=null; V.openPanel("transportes",false); } return true; }
 if(d.lclose){ V.fecharLinha(+d.lclose); return true; }
 if(d.com){ S.com[d.com]=!S.com[d.com]; if(d.com==="boletim") S.flags.boletim=S.t; V.sfx("click"); V.save(); V.render(); return true; }
 if(d.camp){ const c=V.CAMPCOM.find(x=>x.id===d.camp); if(S.cash<c.custo){ V.alert({lvl:"mau",ti:"Sem dinheiro",tx:"O cofre não chega.",snd:"no"}); return true; } S.cash-=c.custo; if(c.mood) S.mood+=c.mood; if(c.cred) S.cred=cl(S.cred+c.cred,0,100); if(c.cul) S.svc.cul=cl(S.svc.cul+c.cul,0,100); if(c.reqBoost) S.nextReq=0; V.news("Campanha de comunicação: "+c.nome,fm(c.custo),""); V.sfx("coin"); V.save(); V.render(); return true; }
 return false; };
V.extraInput=function(e){ const tg=e.target, S=S_();
 if(tg.id==="nlfreq"){ V.NL.freq=+tg.value; V.openPanel("novalinha",true); return true; } if(tg.id==="nlpreco"){ V.NL.preco=+tg.value; V.openPanel("novalinha",true); return true; } if(tg.id==="nlveic"){ V.NL.veic=tg.value; V.openPanel("novalinha",true); return true; } if(tg.id==="nlnome"){ V.NL.nome=tg.value; return true; }
 if(tg.dataset.lf){ const L=S.linhas.find(x=>x.id===+tg.dataset.lf); L.freq=+tg.value; V.save(); V.render(); return true; }
 if(tg.dataset.lp){ const L=S.linhas.find(x=>x.id===+tg.dataset.lp); L.preco=+tg.value; V.save(); V.render(); return true; }
 return false; };
$("#sb").addEventListener("input",e=>{ if(e.target.id==="vol"){ V.AU.vol=e.target.value/100; if(V.AU.master) V.AU.master.gain.value=V.AU.vol; try{ localStorage.setItem("vdc-vol",V.AU.vol); }catch(_){} } });
$("#sb").addEventListener("change",e=>{ if(e.target.id==="rsort"){ tab.rs=e.target.value; V.sfx("click"); V.openPanel("ruas",true); return; } if(e.target.id==="rbk"){ tab.rbk=e.target.value; V.openPanel("ruas",true); return; } if(["nlfreq","nlpreco","nlveic"].includes(e.target.id)||e.target.dataset.lf||e.target.dataset.lp) V.extraInput(e); });
/* ---------- barra de colocação ---------- */
V.placeBar=function(){ const b=$("#placebar"), P2=V.PLACE; if(!P2){ b.classList.remove("open"); return; } b.classList.add("open");
 b.innerHTML=`<div><b>${esc(P2.o.nome)}</b><span class="${P2.pos?(P2.ok?"pos":"neg"):""}">${esc(P2.why)}</span></div><button class="btn go" id="plok" ${P2.ok?"":"disabled"}>Construir aqui</button><button class="btn" id="plno">Cancelar</button>`;
 $("#plok").onclick=()=>V.placeConfirm(); $("#plno").onclick=()=>V.placeCancel(); };
/* ---------- desenho extra no mapa ---------- */
function seatW(f){ const s=f==="cid"?M.city:M.seat[f]; return [s[0]*M.TS+4,s[1]*M.TS+4]; }
function lineDraw(cx,stops,col,w,dash){ cx.strokeStyle="rgba(0,0,0,.6)"; cx.lineWidth=w+2; cx.setLineDash(dash||[]); cx.beginPath(); stops.forEach((f,k)=>{ const p=seatW(f); k?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]); }); cx.stroke(); cx.strokeStyle=col; cx.lineWidth=w; cx.beginPath(); stops.forEach((f,k)=>{ const p=seatW(f); k?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]); }); cx.stroke(); cx.setLineDash([]); }
function along(stops,u){ const pts=stops.map(seatW); let L=0; const seg=[]; for(let k=1;k<pts.length;k++){ const d=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]); seg.push(d); L+=d; } let x=u*L; for(let k=0;k<seg.length;k++){ if(x<=seg[k]){ const t=x/seg[k]; return [pts[k][0]+(pts[k+1][0]-pts[k][0])*t,pts[k][1]+(pts[k+1][1]-pts[k][1])*t]; } x-=seg[k]; } return pts[pts.length-1]; }
const METRO1=()=>{ const a=M.k2w(-9.27,-2.99); return [[a[0],a[1]],seatW("cid")]; };
V.drawWorldExtra=function(cx,T0,dt,S){
 /* trânsito nas estradas principais */
 if(!V._rd){ V._rd=M.ROADS.map(r=>{ const pts=r.p.map(q=>M.k2w(q[0],q[1])); let L=0; const seg=[]; for(let k=1;k<pts.length;k++){ const d=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]); seg.push(d); L+=d; } return {pts,seg,L}; }); }
 const CC=["#e8e8e0","#c8443a","#3c6fb5","#2a2a2a","#9a9a96","#f2c84b"];
 V._rd.forEach((rd,n)=>{ const nc=n===0?6:3; for(let k=0;k<nc;k++){ const dir=k%2?1:-1; let u=((T0*(0.012+0.004*(k%3))+k*rd.L/nc+n*97)%rd.L); if(dir<0) u=rd.L-u; let acc=0,px=rd.pts[0][0],py=rd.pts[0][1];
   for(let j=0;j<rd.seg.length;j++){ if(acc+rd.seg[j]>=u){ const t=(u-acc)/rd.seg[j]; const a=rd.pts[j],b=rd.pts[j+1]; const nx=-(b[1]-a[1])/rd.seg[j], ny=(b[0]-a[0])/rd.seg[j]; px=a[0]+(b[0]-a[0])*t+nx*dir*0.8; py=a[1]+(b[1]-a[1])*t+ny*dir*0.8; break; } acc+=rd.seg[j]; }
   cx.fillStyle="rgba(0,0,0,.35)"; cx.fillRect(px-1,py,3,1.6); cx.fillStyle=CC[(k+n)%CC.length]; cx.fillRect(px-1.5,py-1,3,2); if(V.dayNight>0.2){ cx.fillStyle="rgba(255,236,170,.9)"; cx.fillRect(px+(dir>0?1.5:-2),py-0.8,0.8,0.8); } } });
 /* bando de pássaros */
 { const u=(T0/90000)%1; const bx=-100+u*(M.WW+200), by=M.WH*0.3+Math.sin(T0/9000)*60; cx.strokeStyle="rgba(30,30,30,.6)"; cx.lineWidth=0.8; for(let k=0;k<7;k++){ const ox=bx-(k%4)*7-(k>3?3:0), oy=by+(k%4)*4*(k>3?-1:1)+Math.sin(T0/200+k)*1.2; const f=Math.sin(T0/120+k)*1.5; cx.beginPath(); cx.moveTo(ox-3,oy-f); cx.lineTo(ox,oy); cx.lineTo(ox+3,oy-f); cx.stroke(); } }
 /* linhas de autocarro */
 (S.linhas||[]).forEach((L,n)=>{ lineDraw(cx,L.stops,L.cor,1.6,[4,2]); L.stops.forEach(f=>{ const p=seatW(f); cx.fillStyle="#fff"; cx.fillRect(p[0]-2,p[1]-2,4,4); cx.fillStyle=L.cor; cx.fillRect(p[0]-1,p[1]-1,2,2); });
  const per=[90000,45000,24000,12000][L.freq]; for(let b=0;b<Math.min(3,L.freq+1);b++){ let u=((T0+b*per/3+n*7000)%per)/per; u=u<.5?u*2:2-u*2; const p=along(L.stops,u); cx.fillStyle="#1b1a12"; cx.fillRect(p[0]-4,p[1]-3,8,5); cx.fillStyle=L.veic==="eletrico"?"#5cb85c":L.cor; cx.fillRect(p[0]-3,p[1]-2,6,3); cx.fillStyle="#cfe8ff"; cx.fillRect(p[0]-2,p[1]-2,4,1); } });
 /* metro */
 const mt=S.proj&&S.proj.metro; if(mt&&mt.fase>=3){ const a=METRO1(); const built=mt.fase>=4; cx.strokeStyle="#7a3aa0"; cx.lineWidth=2.4; cx.setLineDash(built?[]:[3,3]); cx.beginPath(); cx.moveTo(a[0][0],a[0][1]); cx.lineTo(a[1][0],a[1][1]); if(mt.fase>=4){ const r=seatW("roge"),c=seatW("cep"); cx.lineTo(r[0],r[1]); if(mt.fase>=5) cx.lineTo(c[0],c[1]); } cx.stroke(); cx.setLineDash([]);
  if(built){ const pts=[a[0],a[1]].concat(mt.fase>=5?[seatW("roge"),seatW("cep")]:[]); const u=(T0%30000)/30000, uu=u<.5?u*2:2-u*2; let p; { let L=0; const sg2=[]; for(let k=1;k<pts.length;k++){ const d=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]); sg2.push(d); L+=d; } let x=uu*L; p=pts[pts.length-1]; for(let k=0;k<sg2.length;k++){ if(x<=sg2[k]){ const t=x/sg2[k]; p=[pts[k][0]+(pts[k+1][0]-pts[k][0])*t,pts[k][1]+(pts[k+1][1]-pts[k][1])*t]; break; } x-=sg2[k]; } } cx.fillStyle="#1b1a12"; cx.fillRect(p[0]-6,p[1]-3,12,6); cx.fillStyle="#b07ad0"; cx.fillRect(p[0]-5,p[1]-2,10,4); cx.fillStyle="#f4efd8"; cx.fillRect(p[0]-4,p[1]-2,8,1); } }
 /* grandes projetos */
 Object.keys(S.proj||{}).forEach(id=>{ const st=S.proj[id], P2=V.PROJ[id]; if(!st.pos||!P2.w) return; const x=st.pos[0]*M.TS,y=st.pos[1]*M.TS; if(st.done) M.drawBig(cx,x,y,P2.w,P2.h,P2.k,T0); else { cx.strokeStyle="#f2c84b"; cx.setLineDash([2,2]); cx.strokeRect(x,y,P2.w*M.TS,P2.h*M.TS); cx.setLineDash([]); if(st.on) M.drawCrane(cx,x+2,y+2,T0); } });
 /* obras grandes em curso */
 S.obras.forEach(o=>{ if(!o.big) return; const x=o.pos[0]*M.TS,y=o.pos[1]*M.TS; cx.fillStyle="rgba(201,161,74,.35)"; cx.fillRect(x,y,o.big.w*M.TS,o.big.h*M.TS); cx.strokeStyle="#f2c84b"; cx.setLineDash([2,2]); cx.strokeRect(x,y,o.big.w*M.TS,o.big.h*M.TS); cx.setLineDash([]); });
};
/* estações do ano, noite e colocação */
const autumn=document.createElement("canvas"), frost=document.createElement("canvas"), lights=[];
function buildSeason(){ autumn.width=frost.width=M.NX; autumn.height=frost.height=M.NY; const a=autumn.getContext("2d"), f=frost.getContext("2d"); const ia=a.createImageData(M.NX,M.NY), iff=f.createImageData(M.NX,M.NY);
 for(let i=0;i<M.NX*M.NY;i++){ if(M.forest[i]===1&&(i*7)%5<3){ ia.data[i*4]=214; ia.data[i*4+1]=128; ia.data[i*4+2]=40; ia.data[i*4+3]=150; } if(M.el[i]>0.74&&!M.wa[i]){ const v=Math.min(1,(M.el[i]-0.74)*5); iff.data[i*4]=245; iff.data[i*4+1]=248; iff.data[i*4+2]=255; iff.data[i*4+3]=Math.round(60+v*150); } }
 a.putImageData(ia,0,0); f.putImageData(iff,0,0); M.HOUSES.forEach((h,k)=>{ if(k%2===0) lights.push([h[0]*M.TS+6,h[1]*M.TS+5]); }); }
setTimeout(buildSeason,50);
V.dayNight=0;
V.drawWorldTop=function(cx,T0,dt,S){ if(!S){ return; } const m=V.ym(S.t).m; if(m>=8&&m<=10){ cx.globalAlpha=m===9?0.9:0.55; cx.drawImage(autumn,0,0,M.WW,M.WH); cx.globalAlpha=1; } if(m===11||m<=1){ cx.globalAlpha=m===0?1:0.7; cx.drawImage(frost,0,0,M.WW,M.WH); cx.globalAlpha=1; }
 const night=V.opts&&V.opts.noite===false?0:Math.max(0,Math.sin(T0/26000))*0.5; V.dayNight=night;
 if(night>0.03){ cx.fillStyle=`rgba(10,16,40,${night})`; cx.fillRect(-50,-50,M.WW+100,M.WH+100); if(night>0.15){ cx.fillStyle=`rgba(255,214,110,${Math.min(1,night*2)})`; lights.forEach((l,k)=>{ if((k*13+Math.floor(T0/4000))%7) cx.fillRect(l[0],l[1],1,1); }); } }
 const P2=V.PLACE; if(P2&&P2.pos){ const w=(P2.o.w||5)*M.TS,h=(P2.o.h||4)*M.TS, x=P2.pos[0]*M.TS,y=P2.pos[1]*M.TS; cx.fillStyle=P2.ok?"rgba(90,220,90,.45)":"rgba(240,70,60,.45)"; cx.fillRect(x,y,w,h); cx.strokeStyle=P2.ok?"#7cff7c":"#ff6050"; cx.lineWidth=1; cx.strokeRect(x+.5,y+.5,w-1,h-1); }
};
let drops=[];
V.drawScreenExtra=function(cx,T0,dt,S){ if(!S) return; const vw=M.getView(); const m=V.ym(S.t).m; const rainy=(m>=9||m<=3)&&(Math.sin(T0/17000+S.t)>0.35);
 if(V.ambiente) V.ambiente({chuva:rainy,noite:V.dayNight>0.25}); if((V._mt=(V._mt||0)+1)%45===0&&V.musicaTema){ const ovt=document.querySelector('#ov.open h1'); const deb=ovt&&/[Dd]ebate|[Nn]oite eleitoral|votação|[Aa]ssembleia/.test(ovt.textContent); V.musicaTema(deb?'tensao':(S.camp||(V.MP&&V.MP.G))?'campanha':'calmo'); }
 if(rainy){ while(drops.length<120) drops.push([Math.random()*vw.CW,Math.random()*vw.CH,4+Math.random()*4]); cx.strokeStyle="rgba(180,200,240,.45)"; cx.lineWidth=1; cx.beginPath(); drops.forEach(d=>{ d[1]+=d[2]*dt/16; d[0]-=d[2]*dt/64; if(d[1]>vw.CH){ d[1]=-10; d[0]=Math.random()*vw.CW; } cx.moveTo(d[0],d[1]); cx.lineTo(d[0]-2,d[1]+7); }); cx.stroke(); } else drops=[];
 if(V.PLACE){ cx.fillStyle="rgba(0,0,0,.0)"; } };
})(window.V);
