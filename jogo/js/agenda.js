/* Agenda do presidente: calendário com tudo o que vai acontecer, convites para aceitar ou recusar,
   e a burocracia das obras públicas (ajuste direto, consulta prévia, concurso público, Tribunal de Contas). */
(function(V){
"use strict";
const {FREG,FI,fm,esc,$,$$,cl,ri,pick} = V;
const S_=()=>V.getS();
/* ícone */
(function(){ const PAL={k:"#1b1a12",w:"#f4efd8",r:"#c8443a",y:"#f2d14b",s:"#a9a99a"}; const rows=["kkkkkkkkkk","krrrrrrrrk","krkrrrrkrk","kkkkkkkkkk","kwwwwwwwwk","kwkwkwkwwk","kwwwwwwwwk","kwkwykwwwk","kwwwwwwwwk","kkkkkkkkkk"]; const c=document.createElement("canvas"); c.width=10; c.height=10; const x=c.getContext("2d"); rows.forEach((r,j)=>{ for(let i=0;i<10;i++){ const p=PAL[r[i]]; if(p){ x.fillStyle=p; x.fillRect(i,j,1,1); } } }); V.IC.agenda=c.toDataURL(); })();
/* ---------- datas ---------- */
const DIAS=["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"];
function pascoa(y){ const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),da=((h+l-7*m+114)%31)+1; return new Date(y,mo-1,da); }
function nthDow(y,m,dow,n){ const d=new Date(y,m,1); let c=0; for(let k=1;k<=31;k++){ d.setDate(k); if(d.getMonth()!==m) break; if(d.getDay()===dow&&++c===n) return k; } return 1; }
function lastDow(y,m,dow){ let r=1; const d=new Date(y,m,1); for(let k=1;k<=31;k++){ d.setDate(k); if(d.getMonth()!==m) break; if(d.getDay()===dow) r=k; } return r; }
const tOf=(y,m)=>(y*12+m)-(2025*12+10);
/* ---------- convites: geração por combinação ---------- */
function lugares(fid){ const out=[]; window.RUAS.forEach((r,i)=>{ if(r[1]&&V.ruaFreg(i)===fid&&!out.includes(r[1])) out.push(r[1]); }); return out.length?out:[FREG[FI[fid]].curto]; }
const LUG={}; FREG.forEach(f=>LUG[f.id]=lugares(f.id));
const ORGS=f=>[`Associação Desportiva de ${f}`,`Grupo Folclórico de ${f}`,`Banda de Música de ${f}`,`Centro Social e Paroquial de ${f}`,`Junta de Freguesia de ${f}`,`Comissão de Festas de ${f}`,`Associação de Pais de ${f}`,`Clube de Caça e Pesca de ${f}`,`Rancho Infantil de ${f}`,`Grupo de Teatro Amador de ${f}`,`Associação de Moradores de ${f}`,`Clube de BTT de ${f}`,"Bombeiros Voluntários de Vale de Cambra","Agrupamento de Escolas de Vale de Cambra","Santa Casa da Misericórdia","Associação Empresarial de Cambra e Arouca","Universidade Sénior de Vale de Cambra","Corpo Nacional de Escutas","Liga dos Amigos do Centro de Saúde","Cooperativa Agrícola"];
/* [id, título, texto, peso (importância), efeito base, custo de apoio, etiqueta, partidos que gostam] */
const TIPOS=[
 ["festa","Festa em honra do padroeiro em {L}","A {O} convida-te para a procissão e para o arraial.",3,"rural","4k",["cds","psd"]],
 ["procissao","Procissão em {L}","Pedem que o presidente vá à frente com o estandarte do município.",2,"rural","",["cds"]],
 ["sardinhada","Sardinhada popular em {L}","Arraial com caldo verde, sardinhas e música.",2,"popular","2k",["ps","cdu"]],
 ["torneio","Torneio de futebol jovem em {F}","Final do torneio: entregar as taças.",2,"jovem","3k",["psd","ps"]],
 ["aniv_assoc","Aniversário da {O}","Jantar comemorativo com homenagem aos fundadores.",2,"assoc","2,5k",["cds","psd","ps"]],
 ["bombeiros","Jantar anual dos Bombeiros Voluntários","Os bombeiros pedem um carro novo e falam dos incêndios do verão.",3,"seg","15k",["cds","psd","ch"]],
 ["escola","Visita à escola de {L}","Os alunos querem mostrar o projeto de ciências e os pais queixam-se da cantina.",2,"edu","5k",["ps","psd"]],
 ["lar","Visita ao lar de idosos em {F}","Lanche com os utentes. A direção pede apoio para obras.",2,"social","8k",["ps","cdu","cds"]],
 ["fabrica","Visita à fábrica {E}","A administração quer mostrar a nova linha e pedir acesso para camiões.",3,"emp","",["psd","cds","ch"]],
 ["feira","Inauguração de uma feira em {F}","Feira de artesanato e produtos locais: queijo, mel, vitela arouquesa.",2,"emp","3k",["cds","psd"]],
 ["passeio_senior","Passeio sénior a {D}","A Câmara organiza, as juntas enchem os autocarros. Vais com eles?",3,"social","12k",["cds","ps"]],
 ["caminhada","Caminhada pela serra em {F}","Percurso pedestre com subida à Freita. Boa para fotografias.",1,"amb","",["livre","ps"]],
 ["limpeza","Ação de limpeza do rio Caima em {F}","Voluntários a tirar lixo das margens.",2,"amb","1k",["ps","cdu","livre","be"]],
 ["reuniao_moradores","Reunião com moradores de {L}","Querem falar das estradas, do saneamento e da iluminação.",3,"queixas","",["cdu","ch"]],
 ["missa","Missa de ação de graças em {F}","O padre conta com a presença do presidente da Câmara.",1,"rural","",["cds"]],
 ["concerto","Concerto da Banda de Música de {F}","No Centro de Artes e Espetáculos. Casa cheia, se fores.",2,"cultura","4k",["ps","livre"]],
 ["biblioteca","Apresentação de um livro na Biblioteca Municipal","Um autor da terra lança um livro sobre a história de {F}.",1,"cultura","",["ps","livre"]],
 ["empresarios","Almoço com os empresários","A associação empresarial quer menos derrama e mais zona industrial.",3,"emp","",["psd","cds","il"]],
 ["sindicato","Reunião com o sindicato dos trabalhadores municipais","Pedem aumentos e mais pessoal na recolha do lixo.",3,"trab","",["cdu","ps","be"]],
 ["entrevista","Entrevista na rádio local","Perguntas sobre dívida, obras e eleições. Correr bem ou mal depende de ti.",3,"media","",[]],
 ["jornal","Entrevista ao jornal regional","Querem uma fotografia à frente de uma obra.",2,"media","",[]],
 ["tv","Reportagem de uma televisão nacional","Vêm falar de {T}. Pode dar boa ou má imagem.",3,"media","",[]],
 ["autarcas","Encontro de autarcas da Área Metropolitana do Porto","Discute-se transportes intermunicipais e fundos europeus.",3,"politica","",["psd","ps"]],
 ["ministro","Visita de um secretário de Estado","Oportunidade para pedir dinheiro para {T}.",4,"governo","",["ps","psd"]],
 ["ccdr","Reunião na CCDR Norte","Candidaturas a fundos europeus: prazos e papelada.",3,"fundos","",[]],
 ["partido","Reunião da comissão política do teu partido","Os militantes querem saber se vais cumprir as promessas.",2,"partido","",[]],
 ["oposicao","Pedido de reunião do {P}","Querem discutir {T}. Pode abrir caminho a um acordo.",3,"oposicao","",[]],
 ["casamento","Casamento civil nos Paços do Concelho","Um casal da terra pediu que fosses tu a celebrar.",1,"popular","",[]],
 ["funeral","Funeral de um antigo autarca de {F}","Toda a freguesia vai estar presente.",2,"rural","",["cds","psd"]],
 ["aniv_centenario","Cem anos de uma habitante de {L}","A família convida o presidente para o bolo.",1,"social","",[]],
 ["rally","Rally de Vale de Cambra","Partida da prova na cidade. Muito público e muitas queixas do barulho.",3,"desporto","10k",["psd","cds"]],
 ["btt","Prova de BTT na serra em {F}","Ciclistas de todo o país. Os proprietários queixam-se dos trilhos.",2,"desporto","5k",["psd","livre"]],
 ["natal","Iluminação de Natal na cidade","Acender as luzes e abrir o mercadinho de Natal.",2,"popular","",[]],
 ["feira_livro","Feira do Livro de Natal na Biblioteca","Abertura com escolas e autores locais.",1,"cultura","",["ps"]],
 ["dia_municipio","Sessão solene do Dia do Município","13 de junho: discurso, medalhas de mérito e concerto.",4,"politica","",[]],
 ["25abril","Sessão do 25 de Abril na Assembleia Municipal","Discursos de todos os partidos.",3,"politica","",["ps","cdu","be","livre"]],
 ["agricultores","Encontro de agricultores em {F}","Javalis, preço do leite e caminhos agrícolas.",2,"rural","3k",["cds","cdu"]],
 ["cacadores","Abertura da época de caça em {F}","Almoço dos caçadores. Os ambientalistas não gostam.",1,"rural","",["cds","ch"]],
 ["romaria","Romaria ao Santuário de Nossa Senhora da Saúde","Milhares de pessoas em Macieira de Cambra.",3,"rural","5k",["cds","psd"]],
 ["mercado","Visita ao Mercado Municipal","Os vendedores queixam-se das obras e do estacionamento.",2,"emp","",["cds","ch"]],
 ["saude","Visita ao centro de saúde em {F}","Faltam médicos de família. Os utentes esperam meses.",3,"saude","",["ps","cdu"]],
 ["policia","Reunião com a GNR","Furtos em {F} e falta de patrulhas à noite.",2,"seg","",["ch","cds"]],
 ["imigrantes","Encontro com trabalhadores imigrantes das fábricas","Falam de casas caras e de aulas de português.",2,"social","3k",["ps","be","livre"]],
 ["jovens","Assembleia municipal jovem","Os alunos apresentam propostas para a cidade.",2,"jovem","",["livre","be","ps"]],
 ["empresa_nova","Primeira pedra da {E}","Ampliação com novos empregos.",3,"emp","",["psd","cds"]],
 ["inauguracao","Inauguração de {X}","Cortar a fita e discursar.",3,"obra","",[]],
 ["protesto","Os moradores de {L} chamam-te ao protesto","Estão na rua por causa de {T}.",4,"queixas","",["ch","cdu"]],
 ["teatro","Estreia do grupo de teatro de {F}","Peça escrita por alguém da terra.",1,"cultura","1,5k",["ps"]],
 ["ginastica","Festival de ginástica sénior","Juntas de todo o concelho.",1,"social","1k",[]],
 ["gastronomia","Fim de semana gastronómico de {F}","Vitela, cabrito e doces conventuais nos restaurantes da terra.",2,"emp","4k",["cds","psd"]]];
const DEST=["Fátima","Braga","Viana do Castelo","Aveiro","Coimbra","Lamego","Guimarães","Ponte de Lima","Serra da Estrela","Buçaco","Nazaré","Óbidos"];
const TEMAS=["as estradas","os esgotos","a falta de médicos","as obras paradas","a dívida da Câmara","o preço da água","os transportes","a recolha do lixo","as escolas","os incêndios","a zona industrial","a habitação"];
const kv=s=>s?(+s.replace(",",".").replace("k",""))*1000:0;
let idc=1;
function genConvite(S,t,dia){ const r=V.R; const mes=V.ym(t).m; let T=null; for(let tent=0;tent<20;tent++){ const c=TIPOS[Math.floor(r()*TIPOS.length)]; if(["dia_municipio","25abril","natal","feira_livro"].includes(c[0])) continue; if(V.textoOK&&!V.textoOK(c[1]+" "+c[2],mes)) continue; if(c[0]==="rally"&&(mes<3||mes>9)) continue; T=c; break; } if(!T) return null; const f=FREG[Math.floor(r()*FREG.length)]; const L=pick(LUG[f.id]); const orgs=ORGS(f.curto); const O=pick(orgs);
 const E=pick(V.BIZ0.filter(b=>b[6]==="fab"||b[3]===f.id)||V.BIZ0)[1]; const P=V.OPP.length?pick(V.OPP):"psd"; const X=S.done.length?pick(S.done).nome||"uma obra":"uma rua repavimentada";
 const fill=s=>s.replace(/\{F\}/g,f.nome).replace(/\{L\}/g,L).replace(/\{O\}/g,O).replace(/\{E\}/g,E).replace(/\{P\}/g,V.pname(P)).replace(/\{T\}/g,pick(TEMAS)).replace(/\{D\}/g,pick(DEST)).replace(/\{X\}/g,X).replace(/\b(da|a|A|pela) (Clube|Grupo|Corpo|Centro|Agrupamento|Rancho)\b/g,(m0,a,b)=>({da:"do",a:"o",A:"O",pela:"pelo"}[a])+" "+b).replace(/\b(da|a|A|pela) Bombeiros\b/g,(m0,a)=>({da:"dos",a:"os",A:"Os",pela:"pelos"}[a])+" Bombeiros");
 const key=T[0]+"|"+f.id+"|"+L; S.convUsed=S.convUsed||{}; if(S.convUsed[key]&&r()<.85) return null; S.convUsed[key]=1;
 return {id:"c"+(S.t*100+idc++),t,dia,tipo:T[0],f:f.id,ti:fill(T[1]),tx:fill(T[2]),peso:T[3],tag:T[4],apoio:kv(T[5]),gostam:T[6],par:T[0]==="oposicao"?P:null,estado:"pendente"}; }
function convidar(S){ const d=V.ym(S.t); const n=ri(2,4); const used=[]; for(let k=0;k<n;k++){ let dia; do{ dia=ri(1,28); }while(used.includes(dia)); used.push(dia); const c=genConvite(S,S.t,dia); if(c) S.conv.push(c); }
 if(d.m===5) S.conv.push(Object.assign(genConvite(S,S.t,13)||{},{id:"dm"+S.t,t:S.t,dia:13,tipo:"dia_municipio",f:"vc",ti:"Sessão solene do Dia do Município",tx:"13 de junho, feriado municipal: discurso, medalhas de mérito e concerto.",peso:4,tag:"politica",apoio:0,gostam:[],estado:"pendente"}));
 if(d.m===3) S.conv.push({id:"ab"+S.t,t:S.t,dia:25,tipo:"25abril",f:"vc",ti:"Sessão comemorativa do 25 de Abril",tx:"Discursos de todos os partidos na Assembleia Municipal.",peso:3,tag:"politica",apoio:0,gostam:["ps","cdu","be","livre"],estado:"pendente"});
 if(d.m===11) S.conv.push({id:"nt"+S.t,t:S.t,dia:ri(1,8),tipo:"natal",f:"vc",ti:"Acender a iluminação de Natal",tx:"Abertura do mercadinho de Natal na cidade.",peso:2,tag:"popular",apoio:0,gostam:[],estado:"pendente"}); }
const MAXIR=4;
function idosMes(S,t){ return S.conv.filter(c=>c.t===t&&(c.estado==="ir"||c.estado==="apoio")).length; }
V.responderConvite=function(id,acao){ const S=S_(); const c=S.conv.find(x=>x.id===id); if(!c||c.estado!=="pendente") return;
 if((acao==="ir"||acao==="apoio")&&idosMes(S,c.t)>=MAXIR){ V.alert({lvl:"mau",ti:"Agenda cheia",tx:`Já tens ${MAXIR} compromissos este mês. Manda um vereador ou recusa.`,snd:"no"}); return; }
 const i=FI[c.f]; const w=c.peso; let msg="";
 if(acao==="ir"){ S.loc[i]+=0.6*w; S.mood+=0.15*w; c.gostam.forEach(p=>{ if(S.rel[p]!=null) S.rel[p]=cl(S.rel[p]+1.5,0,100); }); if(c.tag==="media"){ const ok=V.R()<0.45+S.cred/200; S.mood+=ok?1.5:-2; S.cred=cl(S.cred+(ok?2:-3),0,100); msg=ok?"A entrevista correu bem.":"Ficaste atrapalhado com uma pergunta sobre a dívida. Caiu mal."; }
  else if(c.tag==="governo"||c.tag==="fundos"){ if(V.R()<.35){ const g=ri(2,8)*1e5; S.cash+=g; msg=`Saíste de lá com uma promessa de ${fm(g)} para a Câmara.`; } else msg="Muitos sorrisos, nenhum dinheiro."; }
  else if(c.tag==="oposicao"&&c.par){ S.rel[c.par]=cl((S.rel[c.par]||50)+6,0,100); msg=`A relação com o ${V.pname(c.par)} melhorou.`; }
  else if(c.tag==="queixas"){ S.loc[i]+=0.5*w; S.cred=cl(S.cred+1,0,100); msg="Ouviste as queixas cara a cara. Agora esperam que resolvas."; }
  else if(c.tag==="partido"){ S.fundos=(S.fundos||0)+ri(2,6)*1000; msg="O partido ficou mais unido e juntou dinheiro para a campanha."; }
  else msg=pick(["Foste muito bem recebido.","Tiraram-te muitas fotografias.","Ficaste até ao fim e as pessoas notaram.","Falaste com dezenas de pessoas."]); V.sfx("good"); }
 else if(acao==="apoio"){ if(S.cash<c.apoio){ V.alert({lvl:"mau",ti:"Sem dinheiro",tx:"O cofre não chega para este apoio.",snd:"no"}); return; } S.cash-=c.apoio; S.loc[i]+=1.1*w; S.mood+=0.2*w; c.gostam.forEach(p=>{ if(S.rel[p]!=null) S.rel[p]=cl(S.rel[p]+2,0,100); }); msg=`Levaste um apoio de ${fm(c.apoio)}. A associação ficou muito agradecida.`; V.sfx("money"); }
 else if(acao==="vereador"){ S.loc[i]+=0.2*w; msg="Mandaste um vereador. Cumpriste, sem entusiasmo."; V.sfx("click"); }
 else { S.loc[i]-=0.35*w; c.gostam.forEach(p=>{ if(S.rel[p]!=null) S.rel[p]=cl(S.rel[p]-1,0,100); }); if(c.tag==="queixas"){ S.loc[i]-=0.6*w; S.mood-=0.5; } msg=pick(["Notaram a tua falta.","Disseram que o presidente só aparece em campanha.","Ninguém comentou muito."]); V.sfx("close"); }
 c.estado=acao; c.res=msg; V.news("Agenda: "+c.ti,msg,acao==="nao"?"bad":""); V.save(); V.render(); };
/* ---------- burocracia das obras ---------- */
const PROC=[ /* limites aproximados do Código dos Contratos Públicos para empreitadas */
 [30000,"Ajuste direto",0], [150000,"Consulta prévia a 3 empresas",1], [Infinity,"Concurso público",2]];
function procFor(o){ const c=o.custo; const fases=[]; const p=PROC.find(x=>c<x[0]); if(p[2]) fases.push({n:p[1],d:p[2]}); if(c>=150000&&V.R()<0.12) fases.push({n:"Impugnação de uma empresa que perdeu o concurso",d:2,imp:1}); if(c>=750000) fases.push({n:"Visto prévio do Tribunal de Contas",d:ri(1,3),tc:1}); return fases; }
function wrapPush(fn){ return function(){ const S=S_(); const n0=S?S.obras.length:0; const r=fn.apply(this,arguments); const S2=S_(); if(S2&&S2.obras.length>n0){ const o=S2.obras[S2.obras.length-1]; const f=procFor(o); if(f.length){ S2.obras.pop(); S2.proc=S2.proc||[]; S2.proc.push({o,fases:f,fi:0,ate:S2.t+f[0].d}); V.news(`${o.nome}: começa a papelada`,`${f.map(x=>x.n).join(", depois ")}. A obra só arranca no fim.`,""); V.save(); V.render(); } } return r; }; }
V.startObraAt=wrapPush(V.startObraAt); V.placeConfirm=wrapPush(V.placeConfirm);
function procTick(S){ (S.proc||[]).slice().forEach(p=>{ if(S.t<p.ate) return; const F=p.fases[p.fi];
  if(F.tc&&V.R()<0.07){ S.proc=S.proc.filter(q=>q!==p); S.mood-=1; V.alert({lvl:"mau",ti:`Tribunal de Contas recusa o visto: ${p.o.nome}`,tx:"O contrato tem falhas. A obra não avança e tens de começar de novo.",snd:"bad"}); return; }
  p.fi++; if(p.fi>=p.fases.length){ S.proc=S.proc.filter(q=>q!==p); const o=p.o, d=o.end-o.start; o.start=S.t; o.end=S.t+d; S.obras.push(o); V.news(`Arranca a obra: ${o.nome}`,`A papelada acabou. Fica pronta em ${V.dstr(o.end)}.`,"good"); V.sfx("build"); }
  else { p.ate=S.t+p.fases[p.fi].d; V.news(`${p.o.nome}: ${p.fases[p.fi].n}`,`Fase seguinte até ${V.dstr(p.ate)}.`,""); } }); }
const obP=V.PANELS.obras; V.PANELS.obras=function(a){ const S=S_(); const pr=(S.proc||[]).map(p=>`<div class="card"><h3>${esc(p.o.nome)}</h3><div class="sub">Em procedimento · ${fm(p.o.custo)}</div><ol class="fases">${p.fases.map((f,k)=>`<li class="${k<p.fi?"ok":k===p.fi?"now":""}"><b>${esc(f.n)}</b> · ${f.d} ${f.d>1?"meses":"mês"}${k===p.fi?" · até "+V.dstr(p.ate):""}</li>`).join("")}<li>Obra: ${p.o.dur} meses</li></ol></div>`).join("");
 return (pr?`<h3>Papelada a decorrer</h3>${pr}`:"")+obP(a); };
/* ---------- burocracia nas decisões: pareceres, consulta pública, delegar, levar à reunião ---------- */
const DPROC=[["parecer","Pedir parecer técnico aos serviços","Custa 3 mil € e adia 2 meses. Ficas a saber o que cada opção faz às contas e ao ambiente.",3000,2],
 ["juridico","Pedir parecer jurídico","Custa 6 mil € e adia 1 mês. Ficas a saber se alguma opção pode dar processo em tribunal.",6000,1],
 ["consulta","Pôr em consulta pública","Adia 1 mês. Os moradores dizem o que preferem. Ganhas credibilidade.",1500,1],
 ["reuniao","Levar à reunião de Câmara","Os vereadores votam a primeira opção. Se passar, a responsabilidade é partilhada.",0,0],
 ["delegar","Delegar no vereador do pelouro","Decide ele. Poupa-te tempo, mas não controlas o resultado.",0,0]];
V.decProcHtml=function(d){ const c=V.scen(d); if(!c) return ""; const n=c[6].length; let info="";
 if(d.parecer) info+=`<div class="dinfo"><b>Parecer técnico:</b> ${c[6].map((o,i)=>`${String.fromCharCode(65+i)}) ${esc(V.fillTxt(o[0],d))}: ${d.parecer[i]}`).join(" · ")}</div>`;
 if(d.juridico) info+=`<div class="dinfo"><b>Parecer jurídico:</b> ${d.juridico}</div>`;
 if(d.consulta) info+=`<div class="dinfo"><b>Consulta pública (${d.consulta.n} participações):</b> ${c[6].map((o,i)=>`${esc(V.fillTxt(o[0],d))} ${d.consulta.p[i]}%`).join(" · ")}</div>`;
 const opts=DPROC.filter(p=>!(d[p[0]]||(p[4]&&(d.adiou||0)>=2)));
 return info+(opts.length?`<div class="dproc"><div class="sub">Outros caminhos</div><div class="btns">${opts.map(p=>`<button class="btn sm" data-dproc="${d.uid}" data-pa="${p[0]}" title="${esc(p[2])}">${p[1]}${p[3]?" · "+fm(p[3]):""}${p[4]?" · +"+p[4]+(p[4]>1?" meses":" mês"):""}</button>`).join("")}</div></div>`:""); };
V.decProc=function(uid,pa){ const S=S_(); const d=S.dec.find(x=>x.uid===uid); if(!d) return; const c=V.scen(d); const P=DPROC.find(x=>x[0]===pa); if(!P) return; if(S.cash<P[3]){ V.alert({lvl:"mau",ti:"Sem dinheiro",tx:"O cofre não chega.",snd:"no"}); return; }
 S.cash-=P[3]; if(P[4]){ d.prazo+=P[4]; d.adiou=(d.adiou||0)+1; }
 const effTxt=e=>{ const h=V.effHint(e||""); return h.length?h.slice(0,3).map(x=>x[0]).join(", "):"pouco efeito"; };
 if(pa==="parecer"){ const n=c[6].length; d.parecer=c[6].map((o,i)=>{ const t=o[2]||""; const x=[]; if(/fu:/.test(t)) x.push("vai ter consequências daqui a uns meses"); if(/esc:|nf:/.test(t)||(i===n-1&&n>2)) x.push("o problema pode crescer"); if(/d\+/.test(t)) x.push("aumenta a dívida"); if(/u\+|j-/.test(t)) x.push("pode custar empregos"); if(/j\+/.test(t)) x.push("cria empregos"); return x.length?x.join(", "):"sem efeitos escondidos"; }); V.news("Parecer técnico pedido",V.fillTxt(c[4],d),""); }
 else if(pa==="juridico"){ const k=Math.floor(V.R()*c[6].length); d.juridico=V.R()<.5?`a opção «${V.fillTxt(c[6][k][0],d)}» tem risco de impugnação em tribunal.`:"nenhuma opção tem problemas legais graves."; if(/impugna/.test(d.juridico)) d.risco=k; }
 else if(pa==="consulta"){ let w=c[6].map(o=>{ const h=(o[2]||"").match(/m([+-]?\d+(\.\d+)?)/); return Math.max(0.2,1+(h?+h[1]:0)*0.4+V.R()*0.8); }); const t=w.reduce((a,b)=>a+b,0); d.consulta={n:ri(12,480),p:w.map(v=>Math.round(v/t*100))}; S.cred=cl(S.cred+1.5,0,100); V.news("Consulta pública aberta",V.fillTxt(c[4],d),""); }
 else if(pa==="reuniao"){ const v=V.votar("cam",["obra"],V.fillTxt(c[4],d)); V.showVote(v); if(v.ok){ S.cred=cl(S.cred+1,0,100); V.decide(uid,0); V.news("A vereação decidiu",V.fillTxt(c[6][0][0],d),"good"); } else { d.chumbo=1; S.mood-=0.5; V.news("A vereação chumbou a proposta","Tens de escolher outro caminho.","bad"); } }
 else if(pa==="delegar"){ const k=Math.floor(V.R()*c[6].length); const r=V.decide(uid,k); V.news("O vereador decidiu: "+V.fillTxt(c[6][k][0],d),r||"","" ); }
 V.sfx("page"); V.save(); V.render(); };
/* risco jurídico: se escolheres a opção com risco, pode haver processo */
const odec=V.decide; V.decide=function(uid,oi){ const S=S_(); const d=S&&S.dec.find(x=>x.uid===uid); const r=odec(uid,oi); if(d&&d.risco===oi&&V.R()<0.5){ S.cash-=ri(20,90)*1000; S.cred=cl(S.cred-4,0,100); V.alert({lvl:"mau",ti:"Processo em tribunal",tx:"Ignoraste o parecer jurídico. A decisão foi impugnada e a Câmara paga custas.",snd:"bad"}); } return r; };
/* ---------- eventos do calendário ---------- */
const FERIADOS=[[0,1,"Ano Novo"],[3,25,"Dia da Liberdade"],[4,1,"Dia do Trabalhador"],[5,10,"Dia de Portugal"],[5,13,"Feriado municipal de Vale de Cambra"],[7,15,"Assunção de Nossa Senhora"],[9,5,"Implantação da República"],[10,1,"Dia de Todos os Santos"],[11,1,"Restauração da Independência"],[11,8,"Imaculada Conceição"],[11,25,"Natal"]];
function eventos(S,y,m){ S.conv=S.conv||[]; const t=tOf(y,m), E=[]; const add=(dia,cls,ti,extra)=>E.push(Object.assign({dia,cls,ti},extra||{}));
 FERIADOS.forEach(([fm_,d,n])=>{ if(fm_===m) add(d,"fer",n); });
 const pa=pascoa(y); [[-2,"Sexta-feira Santa"],[0,"Páscoa"],[60,"Corpo de Deus"]].forEach(([o,n])=>{ const d=new Date(pa); d.setDate(d.getDate()+o); if(d.getMonth()===m) add(d.getDate(),"fer",n); });
 if(V.AM_MESES.includes(m)) add(lastDow(y,m,5),"am",{1:"Assembleia Municipal",3:"Assembleia Municipal: relatório e contas",5:"Assembleia Municipal",8:"Assembleia Municipal",10:"Assembleia Municipal: orçamento"}[m]||"Assembleia Municipal");
 [2,4].forEach(n=>add(nthDow(y,m,4,n),"cam","Reunião de Câmara"));
 if(V.isElecYear(y)){ if(m===6) add(1,"elei","Começa a pré-campanha (12 semanas)"); if(m===9) add(nthDow(y,9,0,2),"elei","Eleições autárquicas"); if(m===8) add(nthDow(y,9,0,2)-12>0?nthDow(y,9,0,2)-12+30:28,"elei","Campanha oficial (12 dias antes)"); }
 if(m===0) add(15,"rel","Relatório de gestão do ano anterior");
 S.dec.filter(d=>d.prazo===t).forEach(d=>{ const c=V.scen(d); add(28,"dec","Prazo: "+(c?V.fillTxt(c[4],d):"decisão"),{dec:d.uid}); });
 S.reqs.filter(r=>r.prazo===t).forEach(r=>add(27,"dec","Prazo do pedido: "+r.titulo,{req:r.id}));
 S.obras.filter(o=>o.end===t).forEach(o=>add(20,"obra","Fica pronta: "+o.nome));
 S.rw.filter(w=>w.end===t).forEach(w=>add(18,"obra","Rua pronta: "+window.RUAS[w.i][0]));
 (S.proc||[]).filter(p=>p.ate===t).forEach(p=>add(10,"obra",p.fases[p.fi].n+": "+p.o.nome));
 Object.keys(S.proj||{}).forEach(id=>{ const st=S.proj[id]; if(st.on&&st.fim===t) add(22,"obra",V.PROJ[id].nome+": fim da fase "+V.PROJ[id].fases[st.fase].n); });
 if(S.acordo&&!S.acordo.roto&&S.acordo.prazo===t) add(25,"dec","Prazo do acordo com o "+V.pname(S.acordo.p));
 if(S.mp&&S.mp.mode==="local"&&S.mp.nextOpp===t) add(1,"am","Vez da oposição");
 S.conv.filter(c=>c.t===t).forEach(c=>add(c.dia,"conv",c.ti,{conv:c.id}));
 return E.sort((a,b)=>a.dia-b.dia); }
V.eventosMes=eventos;
const CLS={fer:"Feriado",am:"Assembleia",cam:"Câmara",elei:"Eleições",rel:"Relatório",dec:"Prazo",obra:"Obras",conv:"Convite"};
/* ---------- painel ---------- */
V.TITLESX=V.TITLESX||{};
const tab=V.tab;
function convCard(c,S){ const i=FI[c.f]; const st=c.estado; const full=idosMes(S,c.t)>=MAXIR;
 return `<div class="card conv ${st}"><div class="sub">${c.dia} de ${V.MESL[V.ym(c.t).m]} · ${esc(FREG[i].nome)}</div><h3>${esc(c.ti)}</h3><p>${esc(c.tx)}</p>
 ${st==="pendente"?(c.t<S.t?'<p class="sub">Passou o dia.</p>':`<div class="btns"><button class="btn go" data-cv="${c.id}" data-ca="ir" ${full?"disabled":""}>Ir</button>${c.apoio?`<button class="btn y" data-cv="${c.id}" data-ca="apoio" ${full?"disabled":""}>Ir e levar apoio de ${fm(c.apoio)}</button>`:""}<button class="btn" data-cv="${c.id}" data-ca="vereador">Mandar um vereador</button><button class="btn no" data-cv="${c.id}" data-ca="nao">Não ir</button></div>${full?'<p class="sub">Agenda cheia este mês: só podes mandar um vereador ou recusar.</p>':""}`)
 :`<p class="res"><b>${{ir:"Foste.",apoio:"Foste e levaste apoio.",vereador:"Foi um vereador.",nao:"Não foste."}[st]}</b> ${esc(c.res||"")}</p>`}</div>`; }
V.PANELS.agenda=function(){ const S=S_(); S.conv=S.conv||[]; const cur=V.ym(S.t); const off=tab.agOff||0; const y=Math.floor((cur.y*12+cur.m+off)/12), m=(cur.y*12+cur.m+off)%12; const t=tOf(y,m);
 const E=eventos(S,y,m); const first=(new Date(y,m,1).getDay()+6)%7, nd=new Date(y,m+1,0).getDate(); const sel=tab.agDia||0;
 let g=`<div class="calhead"><button class="btn sm" data-agm="-1" ${t<=0&&off<=-24?"disabled":""}><i class="chev l"></i>Anterior</button><h3>${V.MESL[m][0].toUpperCase()+V.MESL[m].slice(1)} de ${y}${off===0?' <span class="tag ok">este mês</span>':""}</h3><button class="btn sm" data-agm="1">Seguinte<i class="chev r"></i></button></div>
 <div class="cal">${DIAS.map(d=>`<div class="dow">${d}</div>`).join("")}${Array.from({length:first},()=>'<div class="dc vazio"></div>').join("")}`;
 for(let d=1;d<=nd;d++){ const ev=E.filter(e=>e.dia===d); const dow=(first+d-1)%7; g+=`<button class="dc ${dow>=5?"fds":""} ${ev.some(e=>e.cls==="fer")?"fer":""} ${sel===d?"sel":""}" data-agd="${d}"><b>${d}</b><span>${ev.slice(0,3).map(e=>`<i class="ev e-${e.cls}"></i>`).join("")}</span></button>`; }
 g+=`</div><div class="legend2">${Object.entries(CLS).map(([k,v])=>`<span><i class="ev e-${k}"></i>${v}</span>`).join("")}</div>`;
 const list=sel?E.filter(e=>e.dia===sel):E;
 g+=`<h3>${sel?`Dia ${sel}`:"Tudo neste mês"}${sel?' <button class="btn sm" data-agd="0">Ver o mês todo</button>':""}</h3>`;
 const convs=S.conv.filter(c=>c.t===t&&(!sel||c.dia===sel));
 g+=list.filter(e=>e.cls!=="conv").map(e=>`<div class="evrow"><span class="dn">${e.dia}</span><i class="ev e-${e.cls}"></i><span>${esc(e.ti)}</span>${e.dec?`<button class="btn sm y" data-decopen="${e.dec}">Decidir</button>`:""}</div>`).join("")||(convs.length?"":"<p>Nada marcado.</p>");
 if(convs.length) g+=`<h3>Convites (${idosMes(S,t)} de ${MAXIR} compromissos)</h3>`+convs.map(c=>convCard(c,S)).join("");
 /* próximos marcos */
 const nxt=[]; for(let k=0;k<60&&nxt.length<6;k++){ const yy=Math.floor((cur.y*12+cur.m+k)/12), mm=(cur.y*12+cur.m+k)%12; eventos(S,yy,mm).filter(e=>e.cls==="elei"||e.cls==="am"&&/orçamento|contas/.test(e.ti)).forEach(e=>nxt.push(`${e.dia} ${V.MES[mm]} ${yy}: ${e.ti}`)); }
 if(!sel) g+=`<h3>Próximos marcos</h3><div class="card"><ul class="ops">${nxt.slice(0,6).map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p class="sub">Eleições daqui a ${V.untilElec()} meses.</p></div>`;
 return g; };
/* cliques */
const prevClick=V.extraClick; V.extraClick=function(t,d){ if(d.agm){ tab.agOff=(tab.agOff||0)+(+d.agm); tab.agDia=0; V.sfx("page"); V.openPanel("agenda",true); return true; }
 if(d.agd!=null&&t.closest("#sb")&&(t.classList.contains("dc")||t.classList.contains("btn"))){ tab.agDia=+d.agd===tab.agDia?0:+d.agd; V.sfx("click"); V.openPanel("agenda",true); return true; }
 if(d.decopen){ V.sfx("open"); V.openPanel("dec",false,+d.decopen); return true; }
 if(d.dproc){ V.decProc(+d.dproc,d.pa); V.openPanel(V.curPanelName()||"decisoes",true); return true; }
 if(d.cv){ V.responderConvite(d.cv,d.ca); V.openPanel(V.curPanelName()||"agenda",true); return true; }
 return prevClick?prevClick(t,d):false; };
/* tick */
const prevTick=V.extraTick; V.extraTick=function(S){ if(prevTick) prevTick(S); S.conv=S.conv||[]; procTick(S);
 S.conv.filter(c=>c.t<S.t&&c.estado==="pendente").forEach(c=>{ c.estado="nao"; c.res="Ninguém respondeu ao convite."; S.loc[FI[c.f]]-=0.15*c.peso; });
 if(S.conv.length>160) S.conv=S.conv.filter(c=>c.t>=S.t-6);
 convidar(S); const n=S.conv.filter(c=>c.t===S.t).length; if(n&&!(S.mp&&R_viewer())) V.alert({lvl:"info",ti:`${n} convites para este mês`,tx:"Abre a Agenda para decidir onde vais.",snd:"news",act:["agenda"]}); };
const R_viewer=()=>V.Reino&&V.Reino.isViewer&&V.Reino.isViewer();
const ng=V.newGame; V.newGame=function(o){ const S=ng(o); S.conv=[]; S.proc=[]; convidar(S); return S; };
/* abrir a agenda ao tocar na data */
document.addEventListener("click",e=>{ if(e.target.closest("#cDate")){ V.audioUnlock(); V.sfx("open"); V.openPanel("agenda"); } });
})(window.V);
