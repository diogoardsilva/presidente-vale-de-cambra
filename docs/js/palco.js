/* Palco: tudo o que mantém todos a jogar.
   - Oposição viva no multijogador: cartas dos moradores, reações às decisões do presidente, perguntas na Assembleia,
     votos e intervenções nas sessões, debates durante o mandato, ação todos os meses (online).
   - Assembleia Municipal com o período do público (moradores reais pedem a palavra) e hemiciclo animado.
   - Debate do estado do concelho (junho) e debate do orçamento (novembro), também no modo de um jogador. */
(function(V){
"use strict";
const {FREG,FI,ri,rf,pick,cl,fm,pc,esc,$,$$}=V;
const P=V.Palco={};
const MP=()=>V.MP, Rn=()=>V.Reino;
const me=()=>MP().me?MP().me.pid:null;
const S_=()=>V.getS();
const online=S=>!!(S&&S.mp&&S.mp.mode==="online");
const souAutor=S=>!S.mp||S.mp.mode==="local"||S.mp.auth===me();
const pl=(S,pid)=>S.mp.players.find(p=>p.pid===pid);
const kOf=p=>p.k0;
const hum=S=>S.mp.players.filter(p=>!p.bot);
const oppHum=S=>S.mp.players.filter(p=>!p.bot&&p.pid!==S.mp.gov);
const CARTAS=window.CARTAS||[], CMAP={}; CARTAS.forEach(c=>CMAP[c.id]=c);
const CONT=window.CARTAS_CONT||new Set();
const SOLTAS=CARTAS.filter(c=>!CONT.has(c.id));
const hash=s=>{ let h=2166136261; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return h>>>0; };
const sgn=v=>(v>0?"+":"")+(Math.round(v*10)/10);
const posDe=f=>{ const M=V.MAP; const s=(f&&M.seat[f])||M.city; return [s[0]+ri(-8,8),s[1]+ri(-8,8)]; };
const DEBM={5:"Debate do estado do concelho",10:"Debate do orçamento"};

function init(S){ const m=S.mp; m.feed=m.feed||[]; m.rx=m.rx||{}; m.perg=m.perg||[]; m.cdone=m.cdone||{}; m.cont=m.cont||{}; m.sesLog=m.sesLog||[]; m.cmdIds=m.cmdIds||{}; m.rxn=m.rxn||{}; m.forca=m.forca||{}; m.floc=m.floc||{}; m.fundos=m.fundos||{}; }
const forca=(S,pid,v)=>{ S.mp.forca[pid]=(S.mp.forca[pid]||0)+v; };
const floc=(S,pid,f,v)=>{ S.mp.floc[pid]=S.mp.floc[pid]||{}; S.mp.floc[pid][f]=(S.mp.floc[pid][f]||0)+v; };

/* ---------- efeitos das cartas para quem está na oposição ---------- */
function effOpp(S,pid,eff,f){ const out=[]; (eff||"").split(/\s+/).forEach(t=>{ if(!t) return;
  let m=t.match(/^([FL$GK])([+-][\d.]+)$/);
  if(m){ const v=parseFloat(m[2]); if(m[1]==="F") forca(S,pid,v); else if(m[1]==="L"){ floc(S,pid,f,v); S.loc[FI[f]]-=v*0.15; } else if(m[1]==="$") S.mp.fundos[pid]=Math.max(0,(S.mp.fundos[pid]||0)+v*1000); else if(m[1]==="G") S.mood+=v; else if(m[1]==="K") S.cred=cl(S.cred+v,0,100); return; }
  if(t.startsWith("N:")){ const q=t.slice(2).split(/[@:]/); if(V.R()<(q[2]!=null?parseFloat(q[2]):1)){ (S.mp.cont[pid]=S.mp.cont[pid]||[]).push({id:q[0],t:S.t+parseInt(q[1]||"2")}); } return; } });
 const q=(eff||"").match(/Q:(.+)$/); if(q) addPerg(S,pid,"custom",q[1].trim(),f);
 return out; }
/* o que um efeito quer dizer, em palavras (para mostrar antes de escolher) */
P.effOppTxt=function(eff){ const h=[]; (eff||"").replace(/Q:.+$/,"").split(/\s+/).forEach(t=>{ const m=t.match(/^([FL$GK])([+-][\d.]+)$/); if(!m) { if(t.startsWith("N:")) h.push(["Pode ter seguimento","info"]); return; } const v=parseFloat(m[2]);
  if(m[1]==="F") h.push([(v>0?"Partido mais forte ":"Partido mais fraco ")+sgn(v),v>0?"pos":"neg"]);
  else if(m[1]==="L") h.push([(v>0?"Ganhas força na freguesia ":"Perdes força na freguesia ")+sgn(v),v>0?"pos":"neg"]);
  else if(m[1]==="$") h.push([(v>0?"Entra ":"Custa ao partido ")+fm(Math.abs(v)*1000),v>0?"pos":"neg"]);
  else if(m[1]==="G") h.push([v<0?"O executivo fica pior visto":"O executivo fica melhor visto",v<0?"pos":"neg"]);
  else if(m[1]==="K") h.push([v<0?"Credibilidade do presidente baixa":"Credibilidade do presidente sobe",v<0?"pos":"neg"]); });
 if(/Q:/.test(eff||"")) h.push(["O presidente tem de responder na Assembleia","info"]);
 return h; };
const chips=h=>h.length?`<div class="chips">${h.map(x=>`<span class="chip2 ${x[1]}">${esc(x[0])}</span>`).join("")}</div>`:"";

/* ---------- cartas dos moradores ---------- */
P.cartas=function(S,pid){ init(S); const done=new Set(S.mp.cdone[pid]||[]); const out=[];
 (S.mp.cont[pid]||[]).forEach(x=>{ if(x.t<=S.t&&x.t>S.t-4&&!done.has("N"+x.id+x.t)&&CMAP[x.id]) out.push({key:"N"+x.id+x.t,c:CMAP[x.id],t:x.t,cont:1}); });
 for(let t=Math.max(0,S.t-2);t<=S.t;t++) for(let n=0;n<2;n++){ const key="L"+t+"_"+n; if(done.has(key)||!SOLTAS.length) continue; out.push({key,c:SOLTAS[hash(pid+"|"+t+"|"+n+"|"+(S.mp.code||""))%SOLTAS.length],t}); }
 return out; };
function cartaPorChave(S,pid,key){ return P.cartas(S,pid).find(x=>x.key===key); }

/* ---------- feed de decisões e reações ---------- */
function negDe(eff){ const h=V.effHint(eff||""); const n=h.filter(x=>x[1]==="neg").length, p=h.filter(x=>x[1]==="pos").length; return n>p; }
const decidir0=V.decide; V.decide=function(uid,oi){ const S=S_(); const d=S&&S.dec.find(x=>x.uid===uid); const c=d&&V.scen(d); const r=decidir0(uid,oi); if(!d||!c||!S.mp) return r; init(S);
 const o=c[6][oi]; if(d.perg){ const pg=S.mp.perg.find(x=>x.id===d.perg.id); if(pg){ pg.ans=oi; pg.res=o[1]; pg.op=o[0]; } effOpp(S,d.perg.pid,o[3]||"",d.f||"spc");
  S.mp.feed.unshift({id:"f"+uid,t:S.t,ti:"Resposta ao "+(pl(S,d.perg.pid)||{}).sigla,op:o[0],res:o[1],f:d.f,neg:false,pr:1}); }
 else S.mp.feed.unshift({id:"f"+uid,t:S.t,ti:V.fillTxt(c[4],d),op:V.fillTxt(o[0],d),res:r||"",f:d.f,neg:negDe(o[2])});
 S.mp.feed=S.mp.feed.slice(0,14); return r; };
function reagir(S,pid,id,r){ init(S); const it=S.mp.feed.find(x=>x.id===id); if(!it) return "Já não está disponível.";
 S.mp.rx[id]=S.mp.rx[id]||{}; if(S.mp.rx[id][pid]) return "Já reagiste a esta decisão.";
 const rn=S.mp.rxn[pid]||{t:-1,n:0}; if(rn.t!==S.t){ rn.t=S.t; rn.n=0; } if(rn.n>=4) return "Já reagiste 4 vezes este mês."; rn.n++; S.mp.rxn[pid]=rn; S.mp.rx[id][pid]=r;
 const p=pl(S,pid), sg=p.sigla; let m="";
 if(r==="crit"){ if(it.neg){ forca(S,pid,0.5); S.mood-=0.25; m=`O ${sg} critica: «${it.op}». A crítica cola.`; } else { forca(S,pid,-0.25); m=`O ${sg} critica «${it.op}», mas as pessoas até gostaram da decisão.`; } }
 else if(r==="apl"){ if(!it.neg){ forca(S,pid,0.2); S.rel[kOf(p)]=cl((S.rel[kOf(p)]||50)+2,0,100); m=`O ${sg} reconhece que «${it.op}» foi uma boa decisão.`; } else { forca(S,pid,-0.4); m=`O ${sg} aplaude «${it.op}». Os seus eleitores não percebem.`; } }
 else if(r==="exp"){ addPerg(S,pid,"custom",`Pode explicar porque decidiu «${it.op}»?`,it.f||"spc"); forca(S,pid,0.15); m=`O ${sg} exige explicações sobre «${it.op}».`; }
 V.news("Oposição: "+sg,m,it.neg&&r==="crit"?"bad":""); return m; }

/* ---------- perguntas ao presidente (viram decisões de quem governa) ---------- */
function fillPerg(S,txt){ const piorF=FREG.map((f,i)=>[f,S.fa[i]]).sort((a,b)=>a[1]-b[1])[0][0];
 return txt.replace("{DIVIDA}",fm(S.debt)).replace("{OBRAS}",String(S.obras.length)).replace("{FREG_MAU}",piorF.nome).replace("{DESEMP}",pc(S.unemp,1)).replace("{CASH}",fm(S.cash)).replace("{ASSALTOS}",String(Math.round(30+(60-S.svc.seg)*1.5))); }
function addPerg(S,pid,tid,txt,f){ init(S); const T=(window.PERG||[]).find(x=>x[0]===tid); if(!T) return; const p=pl(S,pid); if(!p) return;
 if(S.mp.perg.filter(x=>x.pid===pid&&x.ans==null).length>=3) return;
 const piorF=FREG.map((ff,i)=>[ff,S.fa[i]]).sort((a,b)=>a[1]-b[1])[0][0].id;
 const id="q"+S.t+"_"+ri(100,999); const t=tid==="custom"?txt:fillPerg(S,T[2]); const fq=f||(tid==="freg"?piorF:pick(FREG).id);
 S.mp.perg.unshift({id,pid,tid,txt:t,f:fq,t:S.t,ans:null}); S.mp.perg=S.mp.perg.slice(0,24);
 const dyn=["perg_"+id,"assembleia",1,fq,`Pergunta do ${p.sigla} na Assembleia`,`${p.nome} (${p.sigla}) pergunta: «${t}» Tens de responder na próxima sessão. Os outros partidos estão a ouvir.`,T[4].map(a=>[a[0],a[1],a[2].replace(/\{P\}/g,""),a[3]]),"false"];
 S.dec.push({uid:S.uid++,sid:dyn[0],dyn,f:fq,pos:posDe(fq),n:ri(20,140),prazo:S.t+2,cat:"assembleia",perg:{id,pid}});
 V.news(`Pergunta do ${p.sigla}`,t,""); }

/* ---------- comandos (o que a oposição faz) ---------- */
P.apply=function(S,pid,c){ init(S); if(!c||!pl(S,pid)) return "";
 if(c.i){ const done=S.mp.cmdIds[pid]=S.mp.cmdIds[pid]||[]; if(done.includes(c.i)) return ""; done.push(c.i); if(done.length>40) done.shift(); }
 let m="";
 if(c.k==="carta"){ const x=cartaPorChave(S,pid,c.key); if(!x) return "Esta carta já não está disponível."; const o=x.c.ops[c.o]; if(!o) return ""; (S.mp.cdone[pid]=S.mp.cdone[pid]||[]).push(c.key); if(S.mp.cdone[pid].length>80) S.mp.cdone[pid].splice(0,20); effOpp(S,pid,o[2],x.c.f); m=o[1]; }
 else if(c.k==="rx") m=reagir(S,pid,c.id,c.r);
 else if(c.k==="perg"){ if(S.mp.perg.filter(x=>x.pid===pid&&x.t===S.t).length) return "Só podes fazer uma pergunta por mês."; addPerg(S,pid,c.q,null,null); m="Pergunta entregue na Assembleia."; }
 else if(c.k==="ses"){ const s=S.mp.ses; if(!s||s.id!==c.sid) return "A sessão já passou."; s.votos[pid]=c.v||{}; s.interv[pid]=c.o; m="Votos e intervenção entregues."; }
 else if(c.k==="deb"){ const s=S.mp.ses; if(!s||s.id!==c.sid||!s.deb) return "O debate já passou."; s.deb.ans[pid]=c.a; m="Respostas entregues."; }
 else if(c.k==="acao"){ m=Rn().oppAct(S,pid,c.a,c.arg,c.post)||""; }
 S.mp.seq=(S.mp.seq||0)+1; return m; };
P.send=function(c,pid0){ const S=S_(); c.i=c.i||("c"+Date.now().toString(36)+ri(10,99)); const pid=pid0||me()||P.vez;
 if(souAutor(S)){ const m=P.apply(S,pid,c); V.save(); V.render(); if(Rn().sync) Rn().sync(); return m; }
 Rn().cq=(Rn().cq||[]).concat([c]).slice(-8); P.pend[c.i]=1; Rn().publish(); return "Enviado. Aparece quando o jogo de quem governa receber."; };
P.pend={};
P.applyInbox=function(S,list){ let mud=false; list.forEach(v=>{ (v.cq||[]).forEach(c=>{ const before=S.mp.seq; P.apply(S,v.pid,c); if(S.mp.seq!==before) mud=true; }); }); return mud; };

/* ---------- Assembleia Municipal: convocatória, votos da oposição, público e debate ---------- */
function itensPrevistos(S,mes){ const y=V.ym(S.t+1).y; const it=[]; if(mes===3) it.push(`Relatório e contas de ${y-1}`); if(mes===10) it.push(`Orçamento e Grandes Opções do Plano ${y+1}`); (S.pend||[]).forEach(id=>{ const l=V.LEIS.find(x=>x.id===id); if(l) it.push(l.nome); }); return it; }
function debQs(gov){ const D=window.DEB||[]; const ex=window.DEB_ATAQUE_GOVERNO||[]; const pool=D.filter(q=>!ex.includes(q[0])&&q[0]!=="d_ultima"&&q[0]!=="d_promessas"); return [pick(pool),pick(pool)].map(q=>q[0]); }
function abreSessao(S){ init(S); const mes=V.ym(S.t+1).m; if(!V.AM_MESES.includes(mes)||S.camp) return;
 S.mp.ses={id:"s"+(S.t+1),t:S.t+1,mes,itens:itensPrevistos(S,mes),votos:{},interv:{},deb:DEBM[mes]?{nome:DEBM[mes],qs:debQs(),ans:{}}:null};
 const nm=V.MESL[mes]; V.news("Convocatória da Assembleia Municipal",`Sessão de ${nm}${DEBM[mes]?" com "+DEBM[mes].toLowerCase():""}. A oposição já pode preparar votos e intervenções.`,"");
 if(S.mp.mode==="local") P.rondaSessao(S); }
P.INTERV=[["Crítica dura ao executivo","Atacas os números do presidente: dívida, obras atrasadas e promessas por cumprir."],["Proposta construtiva","Apresentas uma proposta concreta e ofereces-te para trabalhar com o executivo."],["Falar pela tua freguesia","Levas à Assembleia os problemas da freguesia onde estás mais forte."],["Dar voz aos moradores","Apoias as pessoas que vêm pedir a palavra no período do público."]];
function fregForte(S,pid){ const fl=S.mp.floc[pid]||{}; let b=FREG[0].id,bv=-99; FREG.forEach(f=>{ const v=fl[f.id]||0; if(v>bv){ bv=v; b=f.id; } }); return b; }
function intervTxt(S,pid,o){ const f=FREG[FI[fregForte(S,pid)]];
 return [`«A dívida está em ${fm(S.debt)} e há ${S.obras.filter(x=>x.end<S.t).length||"várias"} obras fora de prazo. Este executivo governa para a fotografia.»`,
  `«Trazemos uma proposta: ${pick(["um gabinete de apoio ao comércio local","transporte a pedido para as aldeias","uma bolsa de casas para jovens","um plano de limpeza das florestas","um orçamento participativo por freguesia"])}. Estamos disponíveis para a aprovar convosco.»`,
  `«Em ${f.nome} as pessoas sentem-se esquecidas. Quero saber quando é que a Câmara lá vai.»`,
  `«Os moradores que aqui vieram hoje merecem uma resposta. Não podem sair desta sala de mãos a abanar.»`][o]; }
function aplicaInterv(S,pid,o,pub){ const A=V.appr(); const p=pl(S,pid); let ef="";
 if(o===0){ if(A<50){ forca(S,pid,1); S.mood-=0.8; ef="A crítica cola: o presidente está fragilizado."; } else { forca(S,pid,-0.3); S.mood-=0.2; ef="A sala acha exagerado: o presidente está bem visto."; } }
 else if(o===1){ forca(S,pid,0.5); S.rel[kOf(p)]=cl((S.rel[kOf(p)]||50)+3,0,100); ef="Bem recebida, até pela maioria."; }
 else if(o===2){ const f=fregForte(S,pid); floc(S,pid,f,1.5); ef=`Ganha força em ${FREG[FI[f]].curto}.`; }
 else if(o===3){ if(pub){ floc(S,pid,pub,1); forca(S,pid,0.3); S.mood-=0.3; ef="Os moradores ficam do teu lado."; } else { forca(S,pid,0.1); ef="Hoje quase não veio público."; } }
 return ef; }
/* quem governa responde aos moradores que pedem a palavra */
function publico(S,n){ const out=[]; for(let k=0;k<n&&SOLTAS.length;k++){ const c=SOLTAS[ri(0,SOLTAS.length-1)]; const f=c.f;
  const quem=c.de.replace(/^(a|o) /,m=>m.toUpperCase());
  const dyn=["pub_"+S.t+"_"+k,"assembleia",1,f,`Assembleia: ${quem} pede a palavra`,`No período do público, ${c.de} fala aos deputados: ${c.tx.replace(/vos|vossa|vosso/g,"").replace(/ {2,}/g," ")} Toda a sala espera pela tua resposta.`,[
   ["Assumir um compromisso com prazo","A sala aplaude. Agora tens de cumprir: os moradores vão voltar.","c-30k l+1.5 k-0.5 f:compromisso_publico fu:x_pub_volta@6:0.5"],
   ["Pedir aos serviços uma avaliação","Resposta prudente. Ninguém sai contente, ninguém sai zangado.","l+0.4"],
   ["Dizer que não é prioridade este ano","Sincero e impopular. Os moradores saem da sala a protestar.","l-1.5 m-0.3"]],"false"];
  S.dec.push({uid:S.uid++,sid:dyn[0],dyn,f,pos:posDe(f),n:ri(20,140),prazo:S.t+1,cat:"assembleia"}); out.push({de:quem,f,ti:c.ti}); }
 return out; }
/* debate: pontuação de uma resposta */
function pontua(S,a,gov){ let sc=V.Race&&V.Race.answerScore?V.Race.answerScore(null,{prep:0},a):0; if(gov&&a[2]&&V.Race.checkClaim){ sc+=V.Race.checkClaim(a[2])?2:-5; } return sc+rf(-0.6,0.6); }
function qDe(id,gov){ const q=(window.DEB||[]).find(x=>x[0]===id); if(!q) return null; return gov?q:(window.DEB_DESAFIANTE?window.DEB_DESAFIANTE(q):q); }
/* a sessão a acontecer (chamada pelo jogo no mês certo) */
const sessao0=V.session; V.session=function(){ const S=S_(); const mp=S.mp; if(mp) init(S); const ses=mp&&mp.ses&&mp.ses.t===S.t?mp.ses:null;
 P._ses=ses; let rep; try{ rep=sessao0(); } finally { P._ses=null; }
 const d=V.ym(S.t); rep.pub=publico(S,ri(1,2));
 if(mp){ const ints=[]; mp.players.filter(p=>p.pid!==mp.gov).forEach(p=>{ let o=ses&&ses.interv[p.pid]; if(o==null){ if(!p.bot&&!ses) return; if(!p.bot) return; o=ri(0,3); } const pubF=rep.pub[0]&&rep.pub[0].f; const ef=aplicaInterv(S,p.pid,o,pubF); ints.push({pid:p.pid,sg:p.sigla,cor:p.cor,nm:p.nome,o,txt:intervTxt(S,p.pid,o),ef}); });
  rep.mp={interv:ints};
  if(ses&&ses.deb){ const res=[]; mp.players.forEach(p=>{ const gov=p.pid===mp.gov; let a=ses.deb.ans[p.pid]; let sc=0; const txt=[];
    ses.deb.qs.forEach((qid,qi)=>{ const q=qDe(qid,gov); if(!q) return; let i=a&&a[qi]!=null?a[qi]:null; if(i==null){ if(!p.bot&&!gov) { sc-=1.5; txt.push("(faltou)"); return; } const s=q[3].map(x=>pontua(S,x,gov)); i=s.indexOf(Math.max(...s)); if(V.R()<.3) i=ri(0,3); } sc+=pontua(S,q[3][i],gov); txt.push(q[3][i][0]); });
    res.push({pid:p.pid,sg:p.sigla,cor:p.cor,nm:p.nome,gov,sc:Math.round(sc*10)/10,txt}); });
   res.sort((a,b)=>b.sc-a.sc); res.forEach((r,k)=>{ if(r.gov){ const dm=[1.5,0.5,-0.5,-1,-1.5,-2][k]||-2; S.mood+=dm; S.cred=cl(S.cred+dm,0,100); } else forca(S,r.pid,[2,1,0.3,-0.3,-0.6,-1][k]||-1); });
   rep.deb={nome:ses.deb.nome,qs:ses.deb.qs,res}; }
  mp.ses=null; mp.sesLog.unshift({id:"s"+S.t,rep:JSON.parse(JSON.stringify(rep))}); mp.sesLog=mp.sesLog.slice(0,3); }
 else if(DEBM[d.m]) rep.debSP=DEBM[d.m];
 return rep; };
/* os partidos da oposição humanos votam como escolheram */
const votar0=V.votar; V.votar=function(org,tags,titulo){ const v=votar0(org,tags,titulo); const ses=P._ses; const S=S_();
 if(ses&&org==="am"&&S&&S.mp){ let mud=false; Object.keys(ses.votos).forEach(pid=>{ const p=pl(S,pid); if(!p) return; const esc2=ses.votos[pid][titulo]; if(!esc2) return; const d=v.det.find(x=>x.p===kOf(p)); if(d){ d.v=esc2; d.hum=1; mud=true; } });
  if(mud){ v.yes=v.det.filter(d=>d.v==="sim").reduce((a,d)=>a+d.n,0); v.no=v.det.filter(d=>d.v==="nao").reduce((a,d)=>a+d.n,0); v.ab=v.det.filter(d=>d.v==="abs").reduce((a,d)=>a+d.n,0); v.ok=v.yes>v.no; } }
 return v; };

/* ---------- hemiciclo ---------- */
function ideoDe(k){ const S=S_(); return k==="us"?(S.par.ideo||2.5):(V.PART[k]?V.PART[k].ideo:2.5); }
P.hemi=function(det,anim){ const seats=[]; det.slice().sort((a,b)=>ideoDe(a.p)-ideoDe(b.p)).forEach(d=>{ for(let i=0;i<d.n;i++) seats.push(d); });
 const N=seats.length||1, rows=N>20?3:N>9?2:1, R0=rows===1?60:46, dr=rows===1?0:(96-R0)/(rows-1);
 const caps=[]; let tot=0; for(let r=0;r<rows;r++){ tot+=R0+r*dr; } let left=N; for(let r=0;r<rows;r++){ const c=r===rows-1?left:Math.round(N*(R0+r*dr)/tot); caps.push(c); left-=c; }
 const pos=[]; caps.forEach((c,r)=>{ const rad=R0+r*dr; for(let i=0;i<c;i++){ const a=Math.PI*(c===1?0.5:i/(c-1)); pos.push([110-Math.cos(a)*rad,104-Math.sin(a)*rad,a]); } });
 pos.sort((a,b)=>a[2]-b[2]);
 return `<svg class="hemi${anim?" anim":""}" viewBox="0 0 220 112" role="img" aria-label="Hemiciclo">${pos.map((p,i)=>{ const d=seats[i]; return `<g style="--d:${(i*0.06).toFixed(2)}s"><circle class="hs" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${N>20?6.4:8}" fill="${V.pcor(d.p)}"/>${d.v?`<circle class="hv ${d.v}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${N>20?8.6:10.5}"/>`:""}</g>`; }).join("")}</svg>`; };
const VL={sim:"a favor",nao:"contra",abs:"abstenção"};
/* sessão animada, ponto a ponto */
P.mostraSessao=function(rep,fim){ const S=S_(); const passos=[];
 passos.push(()=>`<div class="ses-ab"><div class="ses-ico">🏛️</div><h1>Assembleia Municipal</h1><p class="sub">Sessão ordinária de ${V.MESL[V.ym(rep.t).m]} de ${V.ym(rep.t).y} · Paços do Concelho</p>${P.hemi(Object.entries(S.am).filter(([k,n])=>n).map(([p,n])=>({p,n})),true)}<div class="leg">${Object.entries(S.am).filter(([k,n])=>n).map(([k,n])=>`<span><i style="background:${V.pcor(k)}"></i>${esc(V.pname(k))} ${n}</span>`).join("")}</div><p class="note">28 lugares: 21 deputados eleitos e os 7 presidentes de junta.</p></div>`);
 if(rep.mp&&rep.mp.interv.length) passos.push(()=>`<h2>Período antes da ordem do dia</h2>${rep.mp.interv.map((x,i)=>`<div class="fala" style="--c:${esc(x.cor)};animation-delay:${i*0.5}s"><b>${esc(x.sg)} · ${esc(x.nm)}</b><p>${esc(x.txt)}</p><em>${esc(x.ef)}</em></div>`).join("")}`);
 if(rep.pub&&rep.pub.length) passos.push(()=>`<h2>Período do público</h2>${rep.pub.map((x,i)=>`<div class="fala pub" style="animation-delay:${i*0.5}s"><b>${esc(x.de)} · ${esc(FREG[FI[x.f]].curto)}</b><p>${esc(x.ti)}</p><em>Pediu a palavra. A resposta do presidente fica em Decisões.</em></div>`).join("")}`);
 (rep.res||[]).forEach(r=>passos.push(()=>`<h2>Ordem do dia</h2><div class="ponto"><h3>${esc(r.nome)}</h3>${P.hemi(r.v.det,true)}<div class="leg">${r.v.det.map(d=>`<span><i style="background:${V.pcor(d.p)}"></i>${esc(V.pname(d.p))}: ${VL[d.v]}${d.hum?" (jogador)":""}</span>`).join("")}</div><div class="conta"><span class="pos">${r.v.yes}</span> a favor · <span class="neg">${r.v.no}</span> contra · ${r.v.ab} abst.</div><div class="carimbo ${r.v.ok?"ok":"no"}">${r.v.ok?"APROVADO":"CHUMBADO"}</div></div>`));
 if(rep.deb) passos.push(()=>`<h2>${esc(rep.deb.nome)}</h2>${rep.deb.qs.map((qid,qi)=>{ const q=qDe(qid,true); return q?`<div class="card"><div class="tema">${esc(q[1])}</div><h3>${esc(q[2])}</h3>${rep.deb.res.map(r=>`<div class="oline"><b style="background:${esc(r.cor)}">${esc(r.sg)}</b><span>«${esc(r.txt[qi]||"")}»</span></div>`).join("")}</div>`:""; }).join("")}<h3>Quem ganhou, segundo o público</h3>${rep.deb.res.map((r,k)=>`<div class="pbar big"><span>${k+1}. ${esc(r.sg)}${r.gov?" (governa)":""}</span><span class="bar2"><i class="grow" style="width:0;background:${esc(r.cor)}" data-w="${cl((r.sc+6)*6,4,100)}"></i></span><b>${r.sc}</b></div>`).join("")}`);
 let i=0; const go=()=>{ if(i>=passos.length){ V.ovClose(); V.render(); if(fim) fim(); return; } V.ov(`<div class="sessao">${passos[i]()}<div class="passos">${passos.map((_,k)=>`<i class="${k===i?"on":k<i?"ok":""}"></i>`).join("")}</div><div class="btns"><button class="btn y" id="sesn">${i===passos.length-1?"Terminar":"Seguinte"}</button></div></div>`);
  setTimeout(()=>$$(".grow").forEach(x=>{ x.style.transition="width 1.4s cubic-bezier(.2,.8,.2,1)"; x.style.width=x.dataset.w+"%"; }),60);
  const r=rep.res&&passos.length; V.sfx(i===0?"crowd":"page"); if($(".carimbo")) setTimeout(()=>V.sfx($(".carimbo.ok")?"good":"bad"),1500);
  $("#sesn").onclick=()=>{ V.sfx("click"); i++; go(); }; }; go(); };
const showSession0=V.showSession; V.showSession=function(rep){ const S=S_(); const seen=P.marca("s"+rep.t);
 P.mostraSessao(rep,()=>{ if(rep.debSP&&!S.mp) P.debateSP(rep.debSP); }); };
P.marca=function(id){ try{ const k="vdc-visto-ses"; const a=JSON.parse(localStorage.getItem(k)||"[]"); if(a.includes(id)) return true; a.push(id); localStorage.setItem(k,JSON.stringify(a.slice(-30))); }catch(e){} return false; };

/* ---------- debate durante o mandato, modo de um jogador ---------- */
P.debateSP=function(nome){ const S=S_(); const qs=debQs().map(id=>qDe(id,true)).filter(Boolean); const adv=Object.keys(S.am).filter(k=>k!=="us"&&S.am[k]).slice(0,3); let i=0, meu=0; const resp=[];
 const ask=()=>{ if(i>=qs.length) return fim(); const q=qs[i]; const ord=[0,1,2,3].sort(()=>V.R()-.5);
  V.ov(`<div class="deb"><div class="dtop"><img src="${V.IC.debate}" alt=""><span>${esc(nome)} · pergunta ${i+1} de ${qs.length}</span></div><div class="tema">${esc(q[1])}</div><h1>${esc(q[2])}</h1><p class="note">Na sala estão ${adv.map(k=>esc(V.pname(k))).join(", ")}. Cada resposta muda o que pensam de ti nas freguesias.</p><div class="btns col">${ord.map(k=>`<button class="btn ans" data-i="${k}">${esc(q[3][k][0])}</button>`).join("")}</div></div>`);
  $$(".ans").forEach(b=>b.onclick=()=>{ const a=q[3][+b.dataset.i]; const sc=pontua(S,a,true); meu+=sc; resp.push(a[0]); V.sfx(sc>0?"crowd":"boo"); b.classList.add(sc>0?"bom":"mau"); setTimeout(()=>{ i++; ask(); },700); }); };
 const fim=()=>{ const res=[{k:"us",sc:Math.round(meu*10)/10}].concat(adv.map(k=>({k,sc:Math.round((rf(-1,3)*qs.length)*10)/10}))).sort((a,b)=>b.sc-a.sc); const pos=res.findIndex(r=>r.k==="us"); const dm=[1.5,0.5,-0.5,-1.5][pos]||-1.5; S.mood+=dm; S.cred=cl(S.cred+dm,0,100);
  V.news(`${nome}: ${pos===0?"o presidente ganha":"a oposição ganha"}`,`Ficaste em ${pos+1}.º lugar no debate.`,pos===0?"good":"bad");
  V.ov(`<h1>${esc(nome)}</h1><p>Quem ganhou, segundo quem assistiu:</p>${res.map((r,k)=>`<div class="pbar big"><span>${k+1}. ${esc(V.pname(r.k))}</span><span class="bar2"><i class="grow" style="width:0;background:${V.pcor(r.k)}" data-w="${cl((r.sc+6)*6,4,100)}"></i></span><b>${r.sc}</b></div>`).join("")}<div class="card">${V.facts([["Opinião sobre o executivo",sgn(dm),dm>0?"pos":"neg"],["Credibilidade",sgn(dm),dm>0?"pos":"neg"]])}</div><div class="btns"><button class="btn y" id="dfim">Continuar</button></div>`);
  setTimeout(()=>$$(".grow").forEach(x=>{ x.style.transition="width 1.4s ease"; x.style.width=x.dataset.w+"%"; }),60); if(pos===0&&V.confetes) V.confetes(); V.sfx(pos===0?"win":"bad"); $("#dfim").onclick=()=>{ V.sfx("click"); V.ovClose(); V.save(); V.render(); }; };
 ask(); };

/* ---------- a bancada: o ecrã de quem está na oposição ---------- */
const sec=(t,n,h,id)=>`<section class="banc"${id?` id="${id}"`:""}><h2>${t}${n?` <span class="bdg">${n}</span>`:""}</h2>${h}</section>`;
P.contagem=function(S,pid){ if(!S||!S.mp) return 0; init(S); let n=P.cartas(S,pid).length; n+=S.mp.feed.filter(f=>f.t>=S.t-1&&!(S.mp.rx[f.id]||{})[pid]&&!f.pr).length; const s=S.mp.ses; if(s&&s.interv[pid]==null) n++; if(s&&s.deb&&!s.deb.ans[pid]) n++; return n; };
P.bancada=function(S,pid,local){ init(S); const p=pl(S,pid), g=Rn().govP(S); const ses=S.mp.ses; let h="";
 const forc=Math.round((S.mp.forca[pid]||0)*10)/10; const rank=S.mp.players.filter(x=>x.pid!==S.mp.gov).map(x=>[x,S.mp.forca[x.pid]||0]).sort((a,b)=>b[1]-a[1]);
 h+=`<div class="placar" style="--c:${esc(p.cor)}"><div class="pl-t"><b>${esc(p.sigla)}</b><span>${esc(p.nome)} · oposição</span></div>
  <div class="pl-g"><div><em>Aprovação de ${esc(g.sigla)}</em><b class="cnt" data-v="${Math.round(V.appr())}">${Math.round(V.appr())}%</b><span class="bar2"><i style="width:${V.appr()}%;background:${esc(g.cor)}"></i></span></div>
  <div><em>A tua força</em><b>${forc>0?"+":""}${forc}</b><span class="bar2"><i style="width:${cl(50+forc*4,3,100)}%;background:${esc(p.cor)}"></i></span></div>
  <div><em>Dinheiro do partido</em><b>${fm(S.mp.fundos[pid]||0)}</b></div><div><em>Eleições</em><b>daqui a ${V.untilElec()} meses</b></div></div>
  <div class="rank">${rank.map(([x,v],k)=>`<span class="${x.pid===pid?"eu":""}" style="--c:${esc(x.cor)}">${k+1}.º ${esc(x.sigla)} ${v>0?"+":""}${Math.round(v*10)/10}</span>`).join("")}</div></div>`;
 /* sessão */
 if(ses){ const dado=ses.interv[pid]!=null; const vt=ses.votos[pid]||{};
  h+=sec(`Assembleia de ${V.MESL[ses.mes]}`,dado?"":"!",`<p class="note">A sessão é em ${V.dstr(ses.t)}. Decide como o teu partido vota e o que dizes no período antes da ordem do dia.${ses.itens.length?"":" Nesta sessão não há votações previstas."}</p>
  ${ses.itens.map((it,k)=>`<div class="vrow"><span>${esc(it)}</span><div class="seg" data-it="${k}">${["sim","abs","nao"].map(v=>`<button class="${(vt[it]||"")===v?"on":""} ${v}" data-v="${v}">${VL[v]}</button>`).join("")}</div></div>`).join("")}
  <h3>Intervenção</h3><div class="iopts">${P.INTERV.map((x,k)=>`<button class="opt iop ${ses.interv[pid]===k?"on":""}" data-o="${k}"><b>${esc(x[0])}</b><span>${esc(x[1])}</span><span class="fal">${esc(intervTxt(S,pid,k))}</span></button>`).join("")}</div>
  <h3>Pergunta ao presidente nesta sessão</h3>${S.mp.perg.some(x=>x.pid===pid&&x.t===S.t)?`<p class="note">Já fizeste a pergunta deste mês.</p>`:`<select id="sesperg"><option value="">Sem pergunta</option>${(window.PERG||[]).filter(q=>q[0]!=="custom"&&q[3](S)).map(q=>`<option value="${q[0]}">${esc(q[1])}: ${esc(fillPerg(S,q[2]))}</option>`).join("")}</select><p class="note">O presidente responde à frente de todos. Uma pergunta bem escolhida fragiliza-o.</p>`}
  <div class="btns"><button class="btn y" id="sesok">${dado?"Atualizar":"Entregar"}</button></div>`,"b-ses");
  if(ses.deb){ const a=ses.deb.ans[pid]; h+=sec(esc(ses.deb.nome),a?"":"!",a?`<div class="card"><p>Já respondeste. O resultado aparece no dia da sessão.</p></div>`:ses.deb.qs.map((qid,qi)=>{ const q=qDe(qid,false); return q?`<div class="card dq" data-qi="${qi}"><div class="tema">${esc(q[1])}</div><h3>${esc(q[2])}</h3><div class="btns col">${q[3].map((x,k)=>`<button class="btn ans" data-k="${k}">${esc(x[0])}</button>`).join("")}</div></div>`:""; }).join("")+`<div class="btns"><button class="btn y" id="debok" disabled>Entregar respostas</button></div>`,"b-deb"); } }
 /* cartas */
 const cs=P.cartas(S,pid).slice(0,local?3:6);
 h+=sec("Cartas dos moradores",cs.length||"",cs.length?cs.map(x=>`<div class="card carta${x.cont?" cont":""}" data-key="${esc(x.key)}"><div class="sub">✉️ ${esc(x.c.de)} · ${esc(FREG[FI[x.c.f]].curto)} · ${esc(V.dstr(x.t))}${x.cont?" · seguimento":""}</div><h3>${esc(x.c.ti)}</h3><p>${esc(x.c.tx)}</p><div class="opts">${x.c.ops.map((o,k)=>`<button class="opt" data-co="${k}"><b>${esc(o[0])}</b><span class="res">${esc(o[1])}</span>${chips(P.effOppTxt(o[2]))}</button>`).join("")}</div></div>`).join(""):`<p class="note">Sem cartas novas. Chegam duas por mês.</p>`);
 /* feed */
 const fd=S.mp.feed.slice(0,local?5:8); const rn0=S.mp.rxn[pid]||{}; const semRx=rn0.t===S.t&&rn0.n>=4;
 h+=sec("O que o presidente decidiu","",fd.length?fd.map(f=>{ const r=(S.mp.rx[f.id]||{})[pid]; return `<div class="card feed${f.neg?" neg":""}"><div class="sub">${esc(V.dstr(f.t))}${f.f&&FI[f.f]!=null?" · "+esc(FREG[FI[f.f]].curto):""}</div><h3>${esc(f.ti)}</h3><p><b>${esc(f.op)}</b>${f.res?". "+esc(f.res):""}</p>${f.pr?"":semRx&&!r?`<div class="note">Já reagiste 4 vezes este mês.</div>`:r?`<div class="note">Reagiste: ${{crit:"criticaste",apl:"aplaudiste",exp:"pediste explicações"}[r]}.</div>`:`<div class="btns rx"><button class="btn sm" data-rx="crit" data-id="${f.id}">👎 Criticar</button><button class="btn sm" data-rx="apl" data-id="${f.id}">👏 Aplaudir</button><button class="btn sm" data-rx="exp" data-id="${f.id}">❓ Exigir explicações</button></div>`}</div>`; }).join(""):`<p class="note">Ainda sem decisões neste mandato.</p>`);
 /* perguntas */
 const minhas=S.mp.perg.filter(x=>x.pid===pid).slice(0,4); const podes=!S.mp.perg.some(x=>x.pid===pid&&x.t===S.t);
 h+=sec("Perguntar ao presidente","",`${podes?`<p class="note">Uma pergunta por mês. Quem governa tem de responder e todos veem a resposta.</p><select id="pergq">${(window.PERG||[]).filter(q=>q[0]!=="custom"&&q[3](S)).map(q=>`<option value="${q[0]}">${esc(q[1])}: ${esc(fillPerg(S,q[2]))}</option>`).join("")}</select><div class="btns"><button class="btn y" id="pergok">Fazer a pergunta</button></div>`:`<p class="note">Já fizeste a pergunta deste mês.</p>`}
  ${minhas.map(q=>`<div class="card"><div class="sub">${esc(V.dstr(q.t))}</div><p>«${esc(q.txt)}»</p>${q.ans==null?`<div class="note">À espera da resposta do presidente…</div>`:`<p><b>Resposta:</b> ${esc(q.op)}. ${esc(q.res)}</p>`}</div>`).join("")}`);
 /* ação do mês / trimestre */
 h+=sec(online(S)?"Ação do mês":"Ação do trimestre","",`<div id="oppbox">${Rn()._oppHtml(S,pid,true)}</div>`);
 return h; };
P.ligar=function(root,pid,feito){ const S=S_(); const ses=S.mp.ses; const go=c=>{ const m=P.send(c,pid); if(m) V.toast(m,"good"); V.sfx("ok"); setTimeout(feito,250); };
 root.querySelectorAll(".carta").forEach(cd=>cd.querySelectorAll("[data-co]").forEach(b=>b.onclick=()=>{ cd.classList.add("saiu"); go({k:"carta",key:cd.dataset.key,o:+b.dataset.co}); }));
 root.querySelectorAll("[data-rx]").forEach(b=>b.onclick=()=>go({k:"rx",id:b.dataset.id,r:b.dataset.rx}));
 const pq=root.querySelector("#pergok"); if(pq) pq.onclick=()=>go({k:"perg",q:root.querySelector("#pergq").value});
 if(ses){ const vt=Object.assign({},ses.votos[pid]||{}); let io=ses.interv[pid];
  root.querySelectorAll(".seg").forEach(sg=>sg.querySelectorAll("button").forEach(b=>b.onclick=()=>{ sg.querySelectorAll("button").forEach(x=>x.classList.remove("on")); b.classList.add("on"); vt[ses.itens[+sg.dataset.it]]=b.dataset.v; V.sfx("click"); }));
  root.querySelectorAll(".iop").forEach(b=>b.onclick=()=>{ root.querySelectorAll(".iop").forEach(x=>x.classList.remove("on")); b.classList.add("on"); io=+b.dataset.o; V.sfx("click"); });
  const ok=root.querySelector("#sesok"); if(ok) ok.onclick=()=>{ if(io==null){ V.toast("Escolhe a tua intervenção.","bad"); return; } const sp=root.querySelector("#sesperg"); if(sp&&sp.value) P.send({k:"perg",q:sp.value},pid); go({k:"ses",sid:ses.id,v:vt,o:io}); };
  if(ses.deb){ const a=[]; root.querySelectorAll(".dq").forEach(dq=>dq.querySelectorAll(".ans").forEach(b=>b.onclick=()=>{ dq.querySelectorAll(".ans").forEach(x=>x.classList.remove("on")); b.classList.add("on"); a[+dq.dataset.qi]=+b.dataset.k; V.sfx("click"); const dk=root.querySelector("#debok"); if(dk) dk.disabled=a.filter(x=>x!=null).length<ses.deb.qs.length; }));
   const dk=root.querySelector("#debok"); if(dk) dk.onclick=()=>go({k:"deb",sid:ses.id,a}); } }
 const box=root.querySelector("#oppbox"); if(box) Rn()._wireOpp(box,pid,(a,arg,post,soPost)=>{ if(soPost){ const p=pl(S,pid); S.mp.post[kOf(p)]=post; if(!souAutor(S)) go({k:"acao",a:"",arg:"",post}); return; } go({k:"acao",a:a||"",arg,post}); }); };

/* ---------- um jogador: perder as eleições e continuar na oposição ---------- */
P.solo=S=>!!(S&&S.mp&&S.mp.solo);
P.euPid=S=>P.solo(S)?(S.mp.players.find(p=>!p.bot)||{}).pid:me();
P.soloOpos=S=>P.solo(S)&&S.mp.gov!==P.euPid(S);
/* na oposição o tempo corre 3 vezes mais depressa: não és tu quem decide o dia a dia */
V.ritmo=()=>{ const S=S_(); return P.soloOpos(S)?0.34:1; };
P.perdeuSolo=function(S,race,res){ const wP=race.parties[res.win]; const eu=race.parties[0];
 const players=race.parties.map((p,i)=>({pid:i===0?"eu":"bot_"+p.id,nome:i===0?S.nome:(V.PART[p.real]&&V.PART[p.real].cand)||("Candidato do "+p.sigla),sigla:p.sigla,cor:p.cor,ideo:p.ideo,real:p.real||null,party:p.nome,bot:i!==0,k0:i===0?"m0":(p.real||p.id)}));
 const G={players};
 S.over=false; S.camp=null;
 S.mp={mode:"local",solo:1,code:"",players,gov:null,auth:null,forca:{},floc:{},post:{},fundos:{},done:{},nextOpp:S.t+3,seq:1};
 players.forEach(p=>S.mp.fundos[p.pid]=p.pid==="eu"?Math.max(8000,(S.fundos||0)):20000);
 const R=Rn(); const anterior=S.par&&S.par.sigla; R._applyElection(S,G,res); S.elec[S.elec.length-1].y=V.ym(S.t).y; S.mp.anterior={sigla:anterior};
 const mp=MP(); mp.local=true; mp.isHost=true; mp.reign=true; mp.G=null; mp.inputs={}; init(S);
 V.save(); V.render();
 V.ov(`<h1>Perdeste as eleições</h1><p>O ${esc(wP.nome)} ganha a Câmara. Tu ficas na oposição com ${res.cam[0]} vereador${res.cam[0]===1?"":"es"} e ${res.am[0]} deputados municipais.</p>
  <div class="card"><h3>O jogo continua</h3><ul class="odet"><li class="info">Agora quem governa é o computador. O tempo corre três vezes mais depressa.</li><li class="info">No botão Bancada tens as cartas dos moradores, as decisões do presidente para criticar ou aplaudir, as perguntas na Assembleia e uma ação por mês.</li><li class="info">Nas sessões da Assembleia votas, intervéns e podes fazer perguntas ao presidente.</li><li class="pos">Ganha força até às próximas eleições e volta à Câmara.</li></ul></div>
  <div class="btns"><button class="btn y" id="opgo">Ir para a oposição</button></div>`);
 V.sfx("bad"); $("#opgo").onclick=()=>{ V.sfx("ok"); V.ovClose(); V.render(); V.setPlay(true); }; };

/* painel da oposição (online) */
V.PANELS.oposicao=function(){ const S=S_(); if(!S.mp) return "<p>Só no multijogador.</p>"; init(S); const id=P.solo(S)?P.euPid(S):(me()||(S.mp.players.find(p=>!p.bot&&p.pid!==S.mp.gov)||{}).pid);
 if(P.soloOpos(S)) return `<div id="bancada">${P.bancada(S,id,false)}</div>`;
 if(id===S.mp.gov) return P.govResumo(S);
 if(S.mp.mode==="local") return `<div class="card"><p>No mesmo aparelho, a oposição joga à vez: cartas, perguntas, votos e ações aparecem quando o aparelho lhes é passado.</p></div>`+P.govResumo(S);
 return `<div id="bancada">${P.bancada(S,id,false)}</div>`; };
P.govResumo=function(S){ init(S); const pend=S.dec.filter(d=>d.perg).length; return `<div class="card"><h3>A oposição</h3>${S.mp.players.filter(p=>p.pid!==S.mp.gov).map(p=>`<div class="pbar"><span style="color:${esc(p.cor)}">${esc(p.sigla)}</span><span>${esc(p.nome)}</span><b>força ${Math.round((S.mp.forca[p.pid]||0)*10)/10}</b></div>`).join("")}</div>
 ${pend?`<div class="card warn"><p>Tens ${pend} pergunta${pend>1?"s":""} da oposição por responder em Decisões.</p></div>`:""}
 <h3>Últimas perguntas</h3>${S.mp.perg.slice(0,5).map(q=>`<div class="card"><div class="sub">${esc((pl(S,q.pid)||{}).sigla||"")} · ${esc(V.dstr(q.t))}</div><p>«${esc(q.txt)}»</p>${q.ans!=null?`<p class="note">Respondeste: ${esc(q.op)}</p>`:""}</div>`).join("")||"<p class='note'>Ainda sem perguntas.</p>"}`; };
const after0=V.afterPanel; V.afterPanel=function(k,arg){ if(k!=="oposicao"){ if(after0) after0(k,arg); return; } const b=$("#bancada"); if(!b) return; P.ligar(b,P.euPid(S_()),()=>V.openPanel("oposicao",true)); P.animar(b); };

/* ---------- no mesmo aparelho: a vez de cada partido da oposição ---------- */
P.vez=null;
P.rondaSessao=function(S){ const R=Rn(); if(P.soloOpos(S)){ V.alert({lvl:"info",ti:"Convocatória da Assembleia Municipal",tx:`Sessão em ${V.dstr(S.mp.ses.t)}. Abre a Bancada para votar, intervir e fazer perguntas.`,snd:"news",act:["oposicao"]}); return; } if(P.solo(S)&&S.mp.ses&&S.mp.ses.deb&&!S.mp.ses.deb.ans[S.mp.gov]){ V.setPlay(false); P.debateGov(S,()=>{ V.save(); V.render(); }); return; } if(P.solo(S)) return; if(R.busy||($("#ov")&&$("#ov").classList.contains("open"))){ setTimeout(()=>P.rondaSessao(S),800); return; } const ses=S.mp.ses; if(!ses) return; R.busy=true; R.pending=true; V.setPlay(false); const q=oppHum(S).filter(p=>ses.interv[p.pid]==null).map(p=>p.pid); const g=R.govP(S);
 const acaba=()=>{ R.busy=false; R.pending=false; V.save(); V.render(); };
 const next=()=>{ if(!q.length){ P.vez=null; if(S.mp.ses&&S.mp.ses.deb&&!g.bot&&!S.mp.ses.deb.ans[g.pid]) return R.passTo(g.pid,"responder ao debate",()=>P.debateGov(S,()=>{ acaba(); R.passTo(g.pid,"governar"); })); acaba(); if(!g.bot) R.passTo(g.pid,"governar"); else { V.ovClose(); V.setPlay(true); } return; }
  const pid=q.shift(); R.passTo(pid,"preparar a Assembleia",()=>{ P.vez=pid; P.ecraVez(S,pid,true,next); }); };
 setTimeout(next,300); };
P.ecraVez=function(S,pid,soSessao,next){ const p=pl(S,pid);
 const draw=()=>{ V.ov(`<div class="who" style="--c:${esc(p.cor)}">${esc(p.nome)} · ${esc(p.sigla)}</div><h1>${soSessao?"Convocatória da Assembleia":"A tua vez na oposição"}</h1><p class="sub">${V.MESL[V.ym(S.t).m]} de ${V.ym(S.t).y}</p><div id="bancada">${P.bancada(S,pid,true)}</div><div class="btns"><button class="btn go" id="vezfim">Terminar a minha vez</button></div>`);
  const b=$("#bancada"); P.ligar(b,pid,draw); P.animar(b); $("#vezfim").onclick=()=>{ V.sfx("click"); next(); }; };
 draw(); };
/* quem governa responde ao debate */
P.debateGov=function(S,cb){ const ses=S.mp.ses; if(!ses||!ses.deb||ses.deb.ans[S.mp.gov]){ cb&&cb(); return; } const qs=ses.deb.qs.map(id=>qDe(id,true)); const a=[]; let i=0;
 const ask=()=>{ if(i>=qs.length){ ses.deb.ans[S.mp.gov]=a; V.ovClose(); V.toast("Respostas entregues. O debate é no dia da sessão.","good"); cb&&cb(); return; } const q=qs[i];
  V.ov(`<div class="deb"><div class="dtop"><img src="${V.IC.debate}" alt=""><span>${esc(ses.deb.nome)} · prepara a resposta ${i+1} de ${qs.length}</span></div><div class="tema">${esc(q[1])}</div><h1>${esc(q[2])}</h1><p class="note">Governas: se usares números, vão ser verificados.</p><div class="btns col">${q[3].map((x,k)=>`<button class="btn ans" data-k="${k}">${esc(x[0])}</button>`).join("")}</div></div>`);
  $$(".ans").forEach(b=>b.onclick=()=>{ a[i]=+b.dataset.k; V.sfx("ok"); i++; ask(); }); }; ask(); };
/* substitui a ronda da oposição do mesmo aparelho por uma mais completa */
Rn().oppRound=function(){ const S=S_(); const R=Rn(); if(!S||!S.mp||S.camp||S.over){ R.pending=false; return; } if(P.solo(S)){ R.pending=false; init(S); S.mp.players.filter(p=>p.bot&&p.pid!==S.mp.gov).forEach(p=>{ if(V.R()<0.5){ const a=pick(["imprensa","terreno","mocao","poupar"]); R.oppAct(S,p.pid,a,a==="terreno"?pick(FREG).id:null,null); } }); if(P.soloOpos(S)){ const n=P.contagem(S,P.euPid(S)); if(n) V.alert({lvl:"info",ti:"Bancada da oposição",tx:`Tens ${n} coisa${n>1?"s":""} à tua espera: cartas, decisões do presidente e perguntas.`,snd:"news",act:["oposicao"]}); } return; } if(R.busy){ setTimeout(R.oppRound,800); return; } if($("#ov").classList.contains("open")){ setTimeout(R.oppRound,700); return; }
 init(S); R.busy=true; V.setPlay(false); const q=oppHum(S).map(p=>p.pid); const g=R.govP(S); const notas=[];
 S.mp.players.filter(p=>p.bot&&p.pid!==S.mp.gov).forEach(p=>{ if(V.R()<0.55){ const a=pick(["imprensa","terreno","mocao","auditoria","poupar"]); const m=R.oppAct(S,p.pid,a,a==="terreno"?pick(FREG).id:null,V.appr()<40?"bloq":null); if(m) notas.push(m); } if(V.R()<0.4){ const T=(window.PERG||[]).filter(x=>x[0]!=="custom"&&x[3](S)); if(T.length) addPerg(S,p.pid,pick(T)[0],null,null); } });
 const next=()=>{ P.vez=null; if(!q.length){ R.busy=false; R.pending=false; V.save(); V.render(); if(notas.length) V.alert({lvl:"mau",ti:"A oposição agiu",tx:notas.join(" "),snd:"alert"}); if(g.bot){ V.ovClose(); V.setPlay(true); } else R.passTo(g.pid,"governar"); return; }
  const pid=q.shift(); R.passTo(pid,"oposição",()=>{ P.vez=pid; P.ecraVez(S,pid,false,next); }); };
 next(); };

/* ---------- a cada mês (no aparelho de quem manda no jogo) ---------- */
const tick0=V.extraTick; V.extraTick=function(S){ if(tick0) tick0(S); if(!S.mp) return; init(S);
 if(!S.mp.ses||S.mp.ses.t<=S.t) abreSessao(S);
 /* perguntas dos partidos do computador */
 S.mp.players.filter(p=>p.bot&&p.pid!==S.mp.gov).forEach(p=>{ if(V.R()<0.12){ const T=(window.PERG||[]).filter(x=>x[0]!=="custom"&&x[3](S)); if(T.length) addPerg(S,p.pid,pick(T)[0],null,null); } });
 /* o computador também prepara o debate quando governa */
 const g=Rn().govP(S); if(g&&g.bot&&S.mp.ses&&S.mp.ses.deb&&!S.mp.ses.deb.ans[g.pid]) S.mp.ses.deb.ans[g.pid]=null;
 if(S.mp.mode==="online"&&g&&!g.bot&&S.mp.ses&&S.mp.ses.deb&&!S.mp.ses.deb.ans[g.pid]&&S.mp.auth===me()) setTimeout(()=>{ if(!$("#ov").classList.contains("open")) P.debateGov(S,()=>{ V.save(); Rn().sync(); }); },900); };

/* ---------- avisos para quem vê de fora (online) ---------- */
P.onRemote=function(S){ if(!S||!S.mp) return; init(S); const l=S.mp.sesLog[0]; if(l&&!P.marca(l.id)&&S.mp.auth!==me()) setTimeout(()=>P.mostraSessao(l.rep),400);
 if(V.curPanelName&&V.curPanelName()==="oposicao") V.openPanel("oposicao",true); P.badge(); };
P.badge=function(){ const S=S_(); let b=$("#bancbtn"); const ver=S&&S.mp&&((online(S)&&S.mp.gov!==me())||P.soloOpos(S)); if(!ver){ if(b) b.remove(); return; }
 if(!b){ b=document.createElement("button"); b.id="bancbtn"; b.innerHTML=`<span class="bi">🗳️</span><span>Bancada</span><i class="bdg"></i>`; b.onclick=()=>{ V.sfx("open"); V.openPanel("oposicao",false); }; document.body.appendChild(b); }
 const n=P.contagem(S,P.euPid(S)); const i=b.querySelector(".bdg"); i.textContent=n; i.style.display=n?"":"none"; b.classList.toggle("pulsa",n>0); };
const render0=V.render; V.render=function(){ render0.apply(V,arguments); try{ P.badge(); }catch(e){} };

/* ---------- pequenas animações do que acabou de aparecer ---------- */
P.animar=function(root){ root.querySelectorAll(".card,.opt,.fala,section.banc").forEach((e,i)=>{ e.style.animationDelay=Math.min(i*0.04,0.6)+"s"; e.classList.add("ent"); }); };

/* ---------- enquanto esperas na campanha online ---------- */
P.espera=function(G,pid,enviar){ const S=S_(); const kind=V.R()<0.5?"redes":"quiz"; const k=hash(pid+G.seq+kind+(P._esp=(P._esp||0)+1));
 if(kind==="redes"){ const L=window.REDES||[]; if(!L.length) return ""; const c=L[k%L.length];
  return `<div class="card espera" data-tipo="r" data-id="${c.id}"><h3>💬 Enquanto esperas: responde nas redes</h3><div class="coment"><b>${esc(c.quem)}</b><p>${esc(c.txt)}</p></div><div class="btns col">${c.ops.map((o,i)=>`<button class="btn" data-e="${i}">${esc(o[0])}</button>`).join("")}</div><div class="eres"></div></div>`; }
 const Q=window.QUIZ||[]; if(!Q.length) return ""; const q=Q[k%Q.length]; const ord=q.ops.map((_,i)=>i).sort((a,b)=>hash(k+"_"+a)-hash(k+"_"+b));
 return `<div class="card espera" data-tipo="q" data-id="${k%Q.length}"><h3>🧠 Enquanto esperas: prepara o debate</h3><p>${esc(q.p)}</p><div class="btns col">${ord.map(i=>`<button class="btn" data-e="${i}">${esc(q.ops[i])}</button>`).join("")}</div><div class="eres"></div></div>`; };
P.ligaEspera=function(root,G,pid,enviar,redesenha){ root.querySelectorAll(".espera").forEach(c=>c.querySelectorAll("[data-e]").forEach(b=>b.onclick=()=>{ const i=+b.dataset.e; const t=c.dataset.tipo; let txt="";
  if(t==="r"){ const r=(window.REDES||[]).find(x=>x.id===c.dataset.id); const v=r.ops[i][1]; txt=v>0.5?"Muitos gostos e partilhas. A tua campanha ganha embalo.":v>0?"Passa quase despercebido.":"A resposta corre mal: há quem faça capturas de ecrã."; b.classList.add(v>0.5?"bom":v<0?"mau":"");
   enviar(["r",c.dataset.id,i]); V.sfx(v>0?"coin":"no"); }
  else { const q=(window.QUIZ||[])[+c.dataset.id]; const ok=i===q.ok; txt=(ok?"Certo! ":"Errado. ")+q.ex+(ok?" Vais mais preparado para o debate.":""); b.classList.add(ok?"bom":"mau"); c.querySelectorAll("[data-e]").forEach(x=>{ if(+x.dataset.e===q.ok) x.classList.add("bom"); x.disabled=true; }); enviar(["q",c.dataset.id,i]); V.sfx(ok?"coin":"no"); }
  c.querySelector(".eres").innerHTML=`<p class="note">${esc(txt)}</p><button class="btn sm y" id="emais">Outra</button>`; c.querySelectorAll("[data-e]").forEach(x=>x.disabled=true);
  c.querySelector("#emais").onclick=()=>{ V.sfx("click"); redesenha(); }; })); };
/* o anfitrião aplica o que cada um fez enquanto esperava */
P.aplicaExtras=function(G,inputs){ G.xd=G.xd||{}; G.players.forEach((p,i)=>{ const x=inputs[p.pid]&&inputs[p.pid].x; if(!x||!x.l) return; const from=G.xd[p.pid]||0; const P2=G.race.parties[i];
  x.l.slice(from).forEach(e=>{ if(e[0]==="r"){ const r=(window.REDES||[]).find(y=>y.id===e[1]); if(r&&r.ops[e[2]]){ P2.mom+=r.ops[e[2]][1]*0.35; const f=r.f; if(P2.esf[f]!=null) P2.esf[f]+=Math.max(0,r.ops[e[2]][1])*0.6; } }
   else if(e[0]==="q"){ const q=(window.QUIZ||[])[+e[1]]; if(q&&e[2]===q.ok) P2.prep=(P2.prep||0)+0.12; } });
  G.xd[p.pid]=x.l.length; }); };

/* ---------- construir em cima de casas: expropriar, com tudo explicado ---------- */
let casaIdx=null;
function idxCasas(){ const M=V.MAP; if(casaIdx&&casaIdx.n===M.HOUSES.length) return casaIdx.a; const a=new Int32Array(M.NX*M.NY); M.HOUSES.forEach((h,k)=>{ if(h[4]) return; for(let j=0;j<3;j++) for(let i=0;i<3;i++){ const q=(h[1]+j)*M.NX+h[0]+i; if(q>=0&&q<a.length) a[q]=k+1; } }); casaIdx={n:M.HOUSES.length,a}; return a; }
P.casasEm=function(x,y,w,h){ const M=V.MAP, a=idxCasas(); const set=new Set(); let out=0; for(let j=0;j<h;j++) for(let i=0;i<w;i++){ const q=(y+j)*M.NX+x+i; if(!M.oc[q]) continue; if(a[q]) set.add(a[q]-1); else out++; } return {casas:[...set].filter(k=>!M.HOUSES[k][4]),outro:out>w*h*0.25,out}; };
const check0=V.placeCheck; V.placeCheck=function(o,x,y){ const r=check0(o,x,y); if(r.ok||!/ocupado/.test(r.why)) return r; const w=o.w||5,h=o.h||4; const c=P.casasEm(x,y,w,h); if(c.outro||!c.casas.length) return Object.assign(r,{why:"Aqui há equipamentos ou empresas. Não se pode demolir."});
 const M=V.MAP; const tmp=c.casas.map(k=>M.HOUSES[k]); c.casas.forEach(k=>M.HOUSES[k][4]=1); casaIdx=null; const save=[]; tmp.forEach(H=>{ for(let j=0;j<3;j++) for(let i=0;i<3;i++){ const q=(H[1]+j)*M.NX+H[0]+i; save.push([q,M.oc[q]]); M.oc[q]=0; } }); for(let j=0;j<h;j++) for(let i=0;i<w;i++){ const q=(y+j)*M.NX+x+i; if(M.oc[q]){ save.push([q,M.oc[q]]); M.oc[q]=0; } }
 const r2=check0(o,x,y); save.forEach(([q,v])=>M.oc[q]=v); c.casas.forEach(k=>M.HOUSES[k][4]=0); casaIdx=null; if(!r2.ok) return r2;
 const S=S_(); const pred=tmp.filter(H=>H[3]).length, mor=tmp.length-pred; const fam=mor*1+pred*6, pess=Math.round(fam*2.6); const custo=mor*115000+pred*6*98000;
 const fN=FREG[FI[r2.fi]]; const benef=(o.loc||0)>0; const contra=Math.min(95,40+fam*6), favor=benef?Math.max(5,55-fam*4):Math.max(5,25-fam*3);
 r2.demol={casas:c.casas,mor,pred,fam,pess,custo,meses:Math.min(10,2+Math.ceil(fam/3))};
 r2.why=`Em ${fN.nome}. Para construir aqui é preciso demolir ${mor?mor+" casa"+(mor>1?"s":""):""}${mor&&pred?" e ":""}${pred?pred+" prédio"+(pred>1?"s":""):""}.`;
 r2.det=[["Famílias desalojadas",`${fam} (cerca de ${pess} pessoas)`,"neg"],["Expropriações e indemnizações",fm(custo),"neg"],["Processo de utilidade pública",`+${r2.demol.meses} meses e votação na Assembleia`,"neg"],["Moradores da zona",`${contra}% contra`,"neg"],["Resto de "+fN.curto,`${favor}% a favor${benef?", gostam da obra":""}`,favor>40?"pos":"neg"],["A oposição","vai falar em despejos","neg"],["Realojamento","vais ter de decidir depois","neg"]];
 r2.terr=(r2.terr||0); return r2; };
const tap0=V.placeTap; V.placeTap=function(wx,wy){ tap0(wx,wy); const Pp=V.PLACE; if(!Pp||!Pp.pos) return; const r=V.placeCheck(Pp.o,Pp.pos[0],Pp.pos[1]); Pp.demol=r.demol||null; Pp.det=r.det||null; V.placeBar(); };
const bar0=V.placeBar; V.placeBar=function(){ bar0(); const Pp=V.PLACE; const b=$("#placebar"); if(!Pp||!b) return; if(Pp.det){ b.classList.add("demol"); b.insertAdjacentHTML("afterbegin",`<div class="pdet"><h3>⚠️ Demolir para construir</h3>${V.facts(Pp.det)}</div>`); const ok=$("#plok"); if(ok) ok.textContent="Expropriar e construir"; } else b.classList.remove("demol"); };
const conf0=V.placeConfirm; V.placeConfirm=function(){ const Pp=V.PLACE; if(!Pp||!Pp.ok) return; const D=Pp.demol; if(!D) return conf0();
 const S=S_(); if(S.cash<D.custo*0.3){ V.alert({lvl:"mau",ti:"Sem dinheiro",tx:`As expropriações custam ${fm(D.custo)}. O cofre não chega.`,snd:"no"}); return; }
 const v=V.votar("am",["obra","social"],`Declaração de utilidade pública: ${Pp.o.nome} em ${FREG[FI[Pp.fi]].curto}`); V.showVote(v);
 if(!v.ok){ V.news(`Assembleia chumba expropriações em ${FREG[FI[Pp.fi]].curto}`,`${D.fam} famílias ficam nas suas casas. A obra não avança ali.`,"bad"); V.PLACE=null; V.placeBar(); return; }
 const M=V.MAP; D.casas.forEach(k=>{ const H=M.HOUSES[k]; H[4]=1; for(let j=0;j<3;j++) for(let i=0;i<3;i++) M.oc[(H[1]+j)*M.NX+H[0]+i]=0; }); casaIdx=null;
 S.demol=(S.demol||[]).concat(D.casas); S.cash-=D.custo; const fi=FI[Pp.fi]; S.loc[fi]-=0.5*D.fam; S.mood-=0.15*D.fam; S.cred=cl(S.cred-D.fam*0.3,0,100);
 const o=Pp.o; const dur0=o.dur; o.dur=dur0+D.meses; conf0(); o.dur=dur0;
 V.news(`Expropriações em ${FREG[FI[Pp.fi]].curto}`,`${D.fam} famílias vão ser realojadas para nascer: ${o.nome}. Custo: ${fm(D.custo)}.`,"bad");
 const dyn=["realoj_"+S.t,"habitacao",1,Pp.fi,`Realojar ${D.fam} famílias de ${FREG[FI[Pp.fi]].curto}`,`As famílias expropriadas para ${o.nome} têm 90 dias para sair. Há ${Math.round(D.fam*0.3)||1} idosos a viver sozinhos e uma família com uma criança com deficiência. A associação de moradores quer saber para onde vão.`,[
  ["Realojar todos em casas municipais na mesma freguesia","Ficam perto de onde sempre viveram. Caro, mas a polémica acalma.",`c-${D.fam*40}k l+${(D.fam*0.4).toFixed(1)} m+0.5 hab-1`],
  ["Pagar mais 20% de indemnização e cada um decide","Alguns saem do concelho. Menos trabalho para a Câmara.",`c-${Math.round(D.custo*0.2/1000)}k pop-${D.pess} l-0.5`],
  ["Cumprir só o que a lei obriga","Os despejos chegam aos jornais nacionais.",`l-${(D.fam*0.6).toFixed(1)} m-2 k-4 fu:x_despejo@2:0.7`]],"false"];
 S.dec.push({uid:S.uid++,sid:dyn[0],dyn,f:Pp.fi,pos:posDe(Pp.fi),n:ri(20,140),prazo:S.t+2,cat:"habitacao"}); V.save(); V.render(); };
/* ao carregar um jogo, as casas demolidas continuam demolidas */
P.repoeDemol=function(S){ if(!S||!S.demol||!V.MAP||!V.MAP.HOUSES) return; const M=V.MAP; S.demol.forEach(k=>{ const H=M.HOUSES[k]; if(!H) return; H[4]=1; for(let j=0;j<3;j++) for(let i=0;i<3;i++) M.oc[(H[1]+j)*M.NX+H[0]+i]=0; }); casaIdx=null; };
const setS0=V.setS; V.setS=function(S){ const r=setS0.apply(V,arguments); try{ P.repoeDemol(S); }catch(e){} return r; };

})(window.V);
