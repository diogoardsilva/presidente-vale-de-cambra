/* Sistemas extra: baralho de acontecimentos, problemas em cadeia, transportes, metro, grandes projetos,
   construção no mapa, comunicação, leis extra */
(function(V){
"use strict";
const {FREG,FI,ri,rf,pick,cl,fm,esc} = V;
const S_=()=>V.getS();

/* ---------- baralho: nada se repete até sair tudo, ordem diferente em cada jogo ---------- */
function variantsOf(c){ const f=c[3]; if(f==="*") return FREG.map(x=>x.id); if(f==="u") return V.URB.slice(); if(f==="r") return V.RUR.slice(); if(f&&FI[f]!=null) return [f]; return [""]; }
V.deckSize=function(){ return window.CEN.filter(c=>c[2]>0).reduce((a,c)=>a+variantsOf(c).length,0); };
V.buildDeck=function(S){ const rng=V.mul((S.seed||1)+(S.deckCycle||0)*7919); const d=[]; window.CEN.forEach(c=>{ if(c[2]<=0) return; variantsOf(c).forEach(f=>d.push(c[0]+"|"+f)); });
 for(let i=d.length-1;i>0;i--){ const j=Math.floor(rng()*(i+1)); const t=d[i]; d[i]=d[j]; d[j]=t; } S.deck=d; S.deckPos=0; S.deckCycle=(S.deckCycle||0)+1; };
V.drawFromDeck=function(S,okFn){ if(!S.deck||S.deckPos>=S.deck.length) V.buildDeck(S);
 for(let k=S.deckPos;k<S.deck.length;k++){ const key=S.deck[k]; const [sid,f]=key.split("|"); if(okFn(sid,f)){ const t=S.deck[S.deckPos]; S.deck[S.deckPos]=S.deck[k]; S.deck[k]=t; S.deckPos++; return {sid,f:f||null}; } }
 return null; };

/* ---------- problemas em cadeia ---------- */
const ESC=[
 null,
 {t:["Queixas voltam: {O}","Problema por resolver: {O}","Ainda sem solução: {O}"],x:["Os moradores voltam a queixar-se. O problema está pior.","Passaram semanas e nada mudou. Cresce o descontentamento.","A situação agravou-se desde a última vez."]},
 {t:["Abaixo-assinado: {O}","Petição na Assembleia Municipal: {O}","Moradores organizam-se: {O}"],x:["Entregam um abaixo-assinado com centenas de assinaturas.","Criaram um grupo e marcaram reunião com a Junta.","Levam o caso à Assembleia Municipal."]},
 {t:["Protesto à porta da Câmara: {O}","Manifestação no centro: {O}","Vigília de moradores: {O}"],x:["Dezenas de pessoas com cartazes à porta dos Paços do Concelho.","Uma manifestação percorre a avenida com apitos e faixas.","Os moradores passam a noite em frente à Câmara."]},
 {t:["Televisão nacional: {O}","Reportagem em horário nobre: {O}","Caso chega aos jornais nacionais: {O}"],x:["Uma reportagem nacional mostra o problema e a falta de resposta.","O caso é tema de debate na televisão.","Jornais nacionais falam de um concelho que não responde."]},
 {t:["Estrada cortada em protesto: {O}","Greve e bloqueio: {O}","Ocupação de edifício público: {O}"],x:["Moradores cortam a estrada principal durante a manhã.","Trabalhadores e moradores param em protesto.","Um grupo ocupa o átrio da Câmara."]},
 {t:["Queixa ao Ministério Público: {O}","Moção de censura na Assembleia: {O}","Pedido de inspeção ao Governo: {O}"],x:["A oposição e os moradores fazem queixa formal.","A oposição apresenta moção de censura ao executivo.","É pedida uma inspeção da IGF à Câmara."]},
];
V.escMax=ESC.length-1;
V.makeEsc=function(d){ const L=d.lvl, E=ESC[Math.min(L,ESC.length-1)]; const fix=Math.round(15*Math.pow(L,1.6))*1000, patch=Math.round(4*L)*1000;
 const t=pick(E.t).replace("{O}",d.orig), x=pick(E.x)+(d.par&&L>=3?" O "+V.pname(d.par)+" junta-se aos protestos.":"");
 return [ "__esc","escalada",0,d.f||"",t,x,[
  ["Resolver a sério, com obra e calendário",`O problema fica resolvido de vez. Custa ${fm(fix)}.`,`c-${fix/1000}k l+${2+L} k+${L>3?2:1} m+${L>=3?1:0}`],
  ["Remendo rápido e promessa","Acalma por agora, mas pode voltar.",`c-${patch/1000}k l+1 k-1 esc:0.55`],
  ["Negociar com os representantes","Reunião longa. Metade fica satisfeita.",`c-${Math.round(fix/3000)}k l+${L>2?1:0} m+0 esc:0.35`],
  ["Ignorar","O problema continua a crescer.",`l-${1+L} m-${(L*0.7).toFixed(1)} k-${L>3?3:1} r{P}-2 esc:0.85`]]]; };

/* ---------- transportes municipais ---------- */
const FREQ=["Só horas de ponta","De 2 em 2 horas","De hora a hora","De 30 em 30 minutos"], FRUNS=[4,8,15,30];
const PRECO=["Grátis","1 € por viagem","2 € por viagem"];
V.TR={FREQ,PRECO};
function seatKm(fid){ const s=fid==="cid"?V.MAP.city:V.MAP.seat[fid]; return [s[0]*0.1,s[1]*0.1]; }
V.lineKm=function(stops){ let k=0; for(let i=1;i<stops.length;i++){ const a=seatKm(stops[i-1]),b=seatKm(stops[i]); k+=Math.hypot(a[0]-b[0],a[1]-b[1])*1.35; } return k; };
V.lineCalc=function(L){ const km=V.lineKm(L.stops), runs=FRUNS[L.freq]; const kmMes=km*runs*2*22; const custoKm=L.veic==="eletrico"?1.9:2.6; const veics=Math.max(1,Math.ceil(km*runs/90));
 const serv=new Set(L.stops); let pop=0; serv.forEach(f=>{ if(f!=="cid") pop+=V.getS().pop[FI[f]]; });
 const atr=[0.02,0.04,0.065,0.09][L.freq]*[1.6,1,0.7][L.preco]; const pass=Math.round(pop*atr*22*2);
 const receita=pass*[0,1,2][L.preco]; const custo=kmMes*custoKm; return {km,veics,kmMes,custo,receita,pass,compra:veics*(L.veic==="eletrico"?420000:240000)}; };
V.criarLinha=function(L){ const S=S_(); const c=V.lineCalc(L); if(S.cash<c.compra){ V.alert({lvl:"mau",ti:"Sem dinheiro",tx:"Não há dinheiro para comprar os autocarros.",snd:"no"}); return false; }
 if(c.compra>=1e6&&!V.maioria()){ const v=V.votar("cam",["social","obra"],"Criar a "+L.nome); V.showVote(v); if(!v.ok){ V.news("Vereação chumba nova linha de autocarro",L.nome,"bad"); return false; } }
 S.cash-=c.compra; L.id=S.uid++; L.desde=S.t; S.linhas.push(L); delete S.flags.pedido_linha;
 V.news(`Nova linha municipal: ${L.nome}`,`${L.stops.map(f=>f==="cid"?"Centro":FREG[FI[f]].curto).join(" - ")}. ${FREQ[L.freq]}. ${PRECO[L.preco]}.`,"good"); V.sfx("done"); V.save(); V.render(); return true; };
V.fecharLinha=function(id){ const S=S_(); const L=S.linhas.find(x=>x.id===id); if(!L) return; S.linhas=S.linhas.filter(x=>x!==L); L.stops.forEach(f=>{ if(f!=="cid") S.loc[FI[f]]-=3; }); S.mood-=1; V.news(`Linha extinta: ${L.nome}`,"Os utentes protestam.","bad"); V.save(); V.render(); };

/* ---------- grandes projetos por fases ---------- */
V.PROJ={
 metro:{nome:"Metro de superfície",desc:"Ligação de metro ligeiro entre a cidade e Oliveira de Azeméis, com estações nas freguesias.",fases:[
  {n:"Estudo de viabilidade",c:2.5e5,d:10},{n:"Candidatura a fundos europeus",c:5e4,d:6,ch:.5,fail:"A candidatura foi recusada. Podes tentar de novo."},{n:"Projeto de execução e avaliação ambiental",c:2.5e6,d:14,voto:["obra","divida"]},
  {n:"Construção do 1.º troço: cidade até à A32",c:4.5e7,d:36,prr:.7,voto:["obra","divida"],am:1},{n:"Construção do 2.º troço: até Roge e Cepelos",c:3e7,d:30,prr:.6,voto:["obra","divida"],am:1}],
  ef:[null,null,null,{mob:14,amb:4,pop:250,j:60,glob:4,mens:-120000},{mob:8,amb:2,pop:150,j:30,glob:2,mens:-80000}],k:"metro"},
 aerodromo:{nome:"Aeródromo municipal",desc:"Pista de 800 metros para aviação ligeira, emergência e combate a incêndios.",w:9,h:3,flat:.1,fases:[
  {n:"Estudo e licença da ANAC",c:1.5e5,d:8,ch:.7,fail:"A ANAC pede outro local ou mais estudos."},{n:"Construção da pista e hangar",c:4e6,d:18,voto:["obra"]}],ef:[null,{mob:3,cul:2,seg:4,j:15,glob:1}],k:"aero"},
 aeroporto:{nome:"Aeroporto regional",desc:"Pista de 2 km com terminal de passageiros. Precisa do aeródromo, de aprovação nacional e de muito terreno plano.",w:20,h:4,flat:.14,pre:"aerodromo",fases:[
  {n:"Estudo de procura e impacte ambiental",c:1.2e6,d:14},{n:"Aprovação do Governo e da ANAC",c:2e5,d:12,ch:.3,fail:"O Governo recusa: não há procura suficiente. Podes insistir."},{n:"Expropriações",c:8e6,d:12,voto:["obra","divida"],am:1},{n:"Construção da pista e do terminal",c:6e7,d:48,prr:.5,voto:["obra","divida"],am:1}],
  ef:[null,null,{loc:-6},{mob:12,j:450,pop:400,amb:-10,glob:3,cul:4,mens:-90000,renda:2.4e6}],k:"aero"},
 hospital:{nome:"Hospital de proximidade",desc:"Urgência básica, consultas e internamento. O Estado tem de aceitar ficar com ele.",w:8,h:6,flat:.25,fases:[
  {n:"Negociação com o Ministério da Saúde",c:1e5,d:10,ch:.4,fail:"O Ministério não aceita. Podes voltar a tentar."},{n:"Projeto",c:1.5e6,d:12},{n:"Construção",c:3.2e7,d:36,prr:.7,voto:["obra","social"],am:1}],ef:[null,null,{sau:25,j:180,glob:4}],k:"hosp"},
 universidade:{nome:"Polo universitário",desc:"Polo de engenharia e tecnologia em parceria com uma universidade.",w:8,h:5,flat:.3,fases:[
  {n:"Protocolo com a universidade",c:1e5,d:8,ch:.5,fail:"A universidade prefere outro concelho. Podes melhorar a proposta."},{n:"Construção",c:1.2e7,d:30,prr:.5,voto:["obra","cultura"]}],ef:[null,{edu:15,pop:200,j:60,cul:4,glob:2}],k:"univ"},
 teleferico:{nome:"Teleférico para a serra",desc:"Liga a cidade à serra para turistas.",w:3,h:3,flat:1,fases:[{n:"Estudo",c:3e5,d:8},{n:"Construção",c:1.5e7,d:24,voto:["obra","divida"],am:1}],ef:[null,{cul:10,j:40,amb:-2,glob:1,renda:4e5}],k:"tele"},
};
V.projAvanca=function(id,pos){ const S=S_(); const P=V.PROJ[id]; let st=S.proj[id]||{fase:0,fim:-1};
 if(P.pre&&!(S.proj[P.pre]&&S.proj[P.pre].done)){ V.alert({lvl:"mau",ti:"Ainda não é possível",tx:`Primeiro tens de construir: ${V.PROJ[P.pre].nome}.`,snd:"no"}); return; }
 if(st.fim>S.t){ return; } const F=P.fases[st.fase]; if(!F) return; const pay=F.c*(1-(F.prr||0));
 if(S.cash<pay*0.2){ V.alert({lvl:"mau",ti:"Sem dinheiro",tx:`Precisas de pelo menos ${fm(pay*0.2)} no cofre para começar.`,snd:"no"}); return; }
 if(F.voto&&!V.maioria()){ const v=V.votar("cam",F.voto,P.nome+": "+F.n); V.showVote(v); if(!v.ok){ V.news(`Vereação chumba: ${P.nome}`,F.n,"bad"); return; } }
 if(F.am&&!V.maioriaAM()){ const v=V.votar("am",F.voto||["obra"],P.nome+": "+F.n+" (empréstimo)"); setTimeout(()=>V.showVote(v),50); if(!v.ok){ V.news(`Assembleia chumba: ${P.nome}`,F.n,"bad"); return; } }
 if(pos) st.pos=pos; st.fim=S.t+F.d; st.pay=pay; st.dur=F.d; st.on=true; S.proj[id]=st; if(pay>2e6) S.debt+=pay*0.6;
 V.news(`${P.nome}: começa «${F.n}»`,`${fm(F.c)}${F.prr?" (fundos europeus pagam "+Math.round(F.prr*100)+"%)":""}. Dura ${F.d} meses.`,""); V.sfx("build"); V.save(); V.render(); };
function projTick(S){ Object.keys(S.proj).forEach(id=>{ const st=S.proj[id], P=V.PROJ[id]; if(!st.on||st.fim>S.t) return; st.on=false; const F=P.fases[st.fase];
  if(F.ch&&V.R()>F.ch){ V.alert({lvl:"mau",ti:`${P.nome}: ${F.n} falhou`,tx:F.fail||"Não correu bem.",snd:"bad"}); return; }
  const ef=P.ef[st.fase]; if(ef){ Object.keys(ef).forEach(k=>{ const v=ef[k]; if(S.svc[k]!=null) S.svc[k]=cl(S.svc[k]+v,0,100); else if(k==="pop") S.pop[V.FI.vc]+=v; else if(k==="j"){ S.jobs+=v; S.acc.jobs+=v; } else if(k==="glob") S.mood+=v; else if(k==="loc"&&st.pos){ const i=V.MAP.fr[st.pos[1]*V.MAP.NX+st.pos[0]]; if(i>=0) S.loc[i]+=v; } else if(k==="mens") S.projMens=(S.projMens||0)+v; else if(k==="renda") S.rendas=(S.rendas||0)+v; }); }
  st.fase++; if(st.fase>=P.fases.length){ st.done=true; V.alert({lvl:"bom",ti:`Inaugurado: ${P.nome}`,tx:"Um momento histórico para o concelho.",pos:st.pos,snd:"done"}); S.acc.obras++; }
  else V.alert({lvl:"bom",ti:`${P.nome}: concluída a fase «${F.n}»`,tx:`Próxima fase: ${P.fases[st.fase].n}.`,pos:st.pos,snd:"good"}); }); }

/* ---------- construção livre no mapa ---------- */
V.BUILD=[
 {id:"parque_urb",nome:"Parque urbano",desc:"Relvados, árvores, parque infantil e lago.",w:7,h:6,flat:.4,custo:1.2e6,dur:10,ef:{amb:5,cul:3},loc:5,glob:.8,k:"parque"},
 {id:"bairro",nome:"Bairro novo de habitação acessível",desc:"80 casas com renda acessível.",w:8,h:6,flat:.35,custo:9e6,dur:30,prr:.6,ef:{hab:12},pop:300,loc:3,glob:1.5,k:"bairro",voto:1},
 {id:"estadio",nome:"Estádio municipal",desc:"Relvado, pista de atletismo e bancadas para 3 000 pessoas.",w:10,h:7,flat:.2,custo:8e6,dur:24,ef:{cul:10},loc:4,glob:1,k:"estadio",voto:1},
 {id:"piscina_ol",nome:"Piscina olímpica",desc:"Piscina coberta de 50 metros.",w:6,h:4,flat:.3,custo:7e6,dur:20,ef:{cul:6,sau:3},loc:3,glob:.8,k:"piscina",voto:1},
 {id:"parque_emp",nome:"Parque empresarial",desc:"Lotes para 20 empresas, com acessos.",w:12,h:8,flat:.18,custo:6e6,dur:20,ef:{},flag:"zi",loc:-1,glob:1,j:0,k:"pemp",voto:1},
 {id:"centro_com",nome:"Licenciar centro comercial",desc:"Um grupo privado constrói. A Câmara escolhe o local.",w:9,h:6,flat:.2,custo:2e5,dur:24,ef:{},j:250,loc:2,glob:.5,hitCom:1,k:"shop"},
 {id:"solar_mun",nome:"Parque solar municipal",desc:"Energia para os edifícios da Câmara.",w:7,h:4,flat:.5,custo:3e6,dur:10,ef:{amb:4},renda:2.6e5,loc:-1,glob:.4,k:"solar"},
 {id:"terminal",nome:"Terminal rodoviário",desc:"Central de autocarros com sala de espera.",w:6,h:4,flat:.3,custo:2e6,dur:14,ef:{mob:6},loc:2,glob:.6,k:"terminal"},
 {id:"quartel",nome:"Novo quartel de bombeiros",desc:"Quartel moderno com mais viaturas.",w:6,h:4,flat:.3,custo:2.5e6,dur:16,ef:{seg:8},loc:3,glob:.8,k:"bombeiros"},
 {id:"biblioteca2",nome:"Biblioteca e centro cultural",desc:"Auditório, biblioteca e salas de ensaio.",w:6,h:5,flat:.3,custo:3e6,dur:18,ef:{cul:8,edu:3},loc:3,glob:.8,k:"cultura"},
 {id:"heliporto",nome:"Heliporto de emergência",desc:"Para o INEM e o combate a incêndios.",w:3,h:3,flat:.2,custo:3e5,dur:4,ef:{sau:3,seg:3},loc:1,glob:.4,k:"heli"},
 {id:"lar_res",nome:"Lar residencial municipal",desc:"60 camas para idosos.",w:6,h:4,flat:.35,custo:4e6,dur:20,prr:.4,ef:{sau:6,hab:2},loc:4,glob:1,k:"lar"},
 {id:"escola_nova",nome:"Escola nova",desc:"Escola básica com pavilhão e cantina.",w:7,h:5,flat:.3,custo:5e6,dur:24,prr:.5,ef:{edu:12},loc:5,glob:1,k:"escola"},
 {id:"camping",nome:"Parque de campismo",desc:"Junto ao rio ou na serra.",w:7,h:5,flat:.5,custo:9e5,dur:8,ef:{cul:4},j:8,loc:1,glob:.3,k:"camp"},
 {id:"mercado_novo",nome:"Mercado novo",desc:"Mercado coberto com bancas e restaurantes.",w:6,h:4,flat:.3,custo:3e6,dur:16,ef:{cul:3},loc:3,glob:.8,k:"mercado"},
 {id:"rotunda",nome:"Rotunda",desc:"Para um cruzamento perigoso.",w:2,h:2,flat:1,custo:4.5e5,dur:5,ef:{mob:2,seg:2},loc:2,glob:.2,k:"rot"},
 {id:"miradouro",nome:"Miradouro",desc:"Num ponto alto, com vista sobre o vale.",w:2,h:2,flat:1,custo:1.2e5,dur:3,ef:{cul:2},loc:1,glob:.3,k:"mira"},
 {id:"eolico_mun",nome:"Torres eólicas municipais",desc:"Em zona alta e com vento.",w:4,h:3,flat:1,minEl:.65,custo:6e6,dur:14,ef:{amb:3},renda:5e5,loc:-4,glob:.3,k:"eolico",voto:1},
];
V.PLACE=null;
V.startPlace=function(o){ const S=S_(); V.PLACE={o,pos:null,ok:false,why:"Toca no mapa onde queres construir."}; V.closePanel&&V.closePanel(); V.placeBar(); V.sfx("open"); };
V.placeCheck=function(o,x,y){ const M=V.MAP, w=o.w||5, h=o.h||4; let mn=9,mx=-9,f0=-1; if(x<1||y<1||x+w>=M.NX||y+h>=M.NY) return {ok:false,why:"Fora do mapa."};
 for(let j=0;j<h;j++) for(let i=0;i<w;i++){ const q=(y+j)*M.NX+x+i; const fr=M.fr[q]; if(fr<0) return {ok:false,why:"Fora do concelho."}; if(M.wa[q]) return {ok:false,why:"Não se pode construir em cima do rio."}; if(M.oc[q]) return {ok:false,why:"O terreno está ocupado por casas ou equipamentos."}; if(f0<0) f0=fr; const e=M.el[q]; mn=Math.min(mn,e); mx=Math.max(mx,e); }
 const allow=o.allow; if(allow&&!allow.includes(FREG[f0].id)) return {ok:false,why:"Esta obra só pode ser em: "+allow.map(a=>FREG[FI[a]].curto).join(", ")+"."};
 const slope=mx-mn; if(o.flat!=null&&slope>o.flat) return {ok:false,why:"Terreno demasiado inclinado para esta obra."};
 if(o.minEl&&mn<o.minEl) return {ok:false,why:"Precisa de uma zona mais alta, com vento."};
 const terr=Math.round(slope*(o.custo||1e6)*0.4); return {ok:true,fi:FREG[f0].id,terr,why:`Em ${FREG[f0].nome}.${terr>1000?" Terraplanagem: "+fm(terr)+".":" Terreno bom."}`}; };
V.placeTap=function(wx,wy){ const P=V.PLACE; if(!P) return; const o=P.o; const x=Math.floor(wx/V.MAP.TS-(o.w||5)/2), y=Math.floor(wy/V.MAP.TS-(o.h||4)/2); P.pos=[x,y]; const r=V.placeCheck(o,x,y); P.ok=r.ok; P.why=r.why; P.fi=r.fi; P.terr=r.terr||0; V.sfx(r.ok?"click":"no"); V.placeBar(); };
V.placeConfirm=function(){ const P=V.PLACE; if(!P||!P.ok) return; const o=P.o, pos=P.pos; V.PLACE=null; V.placeBar();
 V.MAP.reserve(pos[0],pos[1],o.w||5,o.h||4); if(o.cb) return o.cb(P.fi,pos,P.terr);
 const S=S_(); const pay=o.custo*(1-(o.prr||0))+P.terr; if(S.cash<pay*0.15){ V.alert({lvl:"mau",ti:"Sem dinheiro",tx:"O cofre não chega para começar esta obra.",snd:"no"}); return; }
 if((o.voto||o.custo>=1e6)&&!V.maioria()){ const v=V.votar("cam",["obra"],o.nome); V.showVote(v); if(!v.ok){ V.news(`Vereação chumba: ${o.nome}`,"","bad"); return; } }
 S.cash-=P.terr; S.obras.push({id:o.id,fi:P.fi,nome:o.nome,custo:o.custo,dur:o.dur,prr:o.prr||0,start:S.t,end:S.t+o.dur,pos,k:o.k,big:{w:o.w,h:o.h}});
 V.news(`Obra lançada: ${o.nome}`,`${FREG[FI[P.fi]].curto} · ${fm(o.custo)} · ${o.dur} meses.`,""); V.sfx("build"); V.save(); V.render(); };
V.placeCancel=function(){ V.PLACE=null; V.placeBar(); V.sfx("close"); };

/* ---------- comunicação ---------- */
V.COM=[
 {id:"boletim",nome:"Boletim municipal mensal",desc:"Jornal da Câmara em todas as casas.",mens:8000,cred:.06,mood:.1},
 {id:"redes",nome:"Gestor de redes sociais",desc:"Vídeos e respostas rápidas nas redes.",mens:2500,mood:.08},
 {id:"radio",nome:"Espaço semanal na rádio local",desc:"O presidente responde a perguntas dos ouvintes.",mens:1500,cred:.04},
 {id:"abrigos",nome:"Vender publicidade nos abrigos",desc:"Painéis publicitários nas paragens.",mens:-3300,mood:-.02},
 {id:"app",nome:"Aplicação de ocorrências",desc:"Munícipes reportam buracos e lixo com fotografia.",mens:1800,cred:.05},
];
V.CAMPCOM=[
 {id:"outdoors",nome:"Outdoors das obras feitas",custo:20000,mood:1.2,cred:-0.5},
 {id:"video",nome:"Vídeo promocional do concelho",custo:12000,mood:.6,cul:1},
 {id:"turismo",nome:"Campanha de turismo no Porto",custo:35000,cul:3},
 {id:"investe",nome:"Campanha para atrair empresas",custo:30000,reqBoost:2},
];
V.comTick=function(S){ let m=0; V.COM.forEach(c=>{ if(S.com[c.id]){ m+=c.mens; if(c.cred) S.cred=cl(S.cred+c.cred,0,100); if(c.mood) S.mood+=c.mood; } }); return m; };

/* ---------- leis extra ---------- */
V.LEIS.push(
 {id:"passe",nome:"Passe gratuito para jovens e idosos",txt:"Viagens grátis nas linhas municipais até aos 23 e a partir dos 65 anos.",cm:12000,glob:1.4,dr:{mob:.06},tags:["social"]},
 {id:"zer",nome:"Zona de emissões reduzidas no centro",txt:"Carros mais poluentes não entram no centro.",glob:-.6,dr:{amb:.1},locm:{vc:-1},tags:["ambiente","urbano"]},
 {id:"arvores",nome:"Regulamento das árvores urbanas",txt:"Proíbe podas radicais e obriga a replantar.",dr:{amb:.05},glob:.2,tags:["ambiente"]},
 {id:"foguetes",nome:"Proibição de foguetes em dias de risco",txt:"Sem foguetes nas festas quando o risco de incêndio é alto.",fogo:.85,glob:-.3,locm:{aroes:-1,roge:-1},tags:["seguranca"]},
 {id:"caes",nome:"Regulamento de cães perigosos",txt:"Registo, seguro e açaime obrigatórios.",dr:{seg:.05},glob:.2,tags:["seguranca"]},
 {id:"arrjovem",nome:"Apoio ao arrendamento jovem",txt:"Paga 30% da renda a jovens até aos 35 anos.",cm:18000,glob:1.3,dr:{hab:.08},popm:2,tags:["social"]},
 {id:"imicentro",nome:"Isenção de IMI para casas recuperadas no centro",txt:"5 anos sem IMI para quem recupera prédios antigos.",imi:.98,dr:{hab:.06},glob:.4,tags:["imp-","urbano"]},
 {id:"etica",nome:"Código de ética e conflitos de interesse",txt:"Regras para vereadores e funcionários.",cred:.06,glob:.4,tags:["divida"]},
 {id:"publicidade",nome:"Regulamento de publicidade exterior",txt:"Limita cartazes e painéis luminosos.",rm:1500,dr:{amb:.03},glob:0,tags:["imp+"]},
 {id:"protcivil",nome:"Taxa municipal de proteção civil",txt:"Taxa anual para financiar bombeiros e prevenção.",rm:15000,dr:{seg:.08},glob:-.8,tags:["imp+","seguranca"]},
 {id:"horario",nome:"Horários alargados do comércio",txt:"Lojas podem abrir até às 23h.",glob:.3,locm:{vc:.5},tags:["empresa"]},
 {id:"bancoterras",nome:"Banco municipal de terras",txt:"Terras abandonadas cedidas a quem as quer cultivar.",cm:2000,dr:{amb:.04},locm:{aroes:1,junq:1,roge:1,cep:1},tags:["rural","ambiente"]}
);

/* ---------- hooks chamados pelo motor ---------- */
V.extraFin=function(S,rec,des){ let tc=0,tr=0; (S.linhas||[]).forEach(L=>{ const c=V.lineCalc(L); tc+=c.custo; tr+=c.receita; });
 if(tc) des["Linhas de autocarro municipais"]=tc; if(tr) rec["Bilhetes dos autocarros"]=tr;
 const cm=V.comTick(S); if(cm>0) des["Comunicação"]=cm; else if(cm<0) rec["Publicidade"]=-cm;
 if(S.projMens){ if(S.projMens<0) des["Funcionamento de grandes equipamentos"]=-S.projMens; }
 const pr=Object.keys(S.proj||{}).reduce((a,id)=>{ const st=S.proj[id]; return a+(st.on?st.pay/st.dur:0); },0); if(pr) des["Grandes projetos"]=pr; };
V.extraTarget=function(S,i){ let e=0; const fid=FREG[i].id; (S.linhas||[]).forEach(L=>{ if(L.stops.includes(fid)) e+=[1.2,2,3,3.6][L.freq]*[1.2,1,.8][L.preco]; }); return Math.min(6,e); };
V.extraTick=function(S){ projTick(S); (S.linhas||[]).forEach(L=>{ if(L.veic==="eletrico") S.svc.amb=cl(S.svc.amb+0.02,0,100); S.svc.mob=cl(S.svc.mob+0.03*[1,1.5,2,2.5][L.freq],0,100); }); };
})(window.V);
