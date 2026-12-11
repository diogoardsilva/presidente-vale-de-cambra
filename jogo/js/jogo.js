/* Simulação: estado, finanças, opinião, decisões, pedidos, obras, ruas, leis, vereação, Assembleia */
(function(V){
"use strict";
const {FREG,FI,ri,rf,pick,cl,fm,pc} = V;
let S=null; V.getS=()=>S; V.setS=s=>{S=s;};
const ym = t => { const a=2025*12+10+t; return {y:Math.floor(a/12), m:a%12}; };
V.ym=ym; V.dstr=t=>{ const d=ym(t); return V.MES[d.m]+" "+d.y; };
V.isElecYear=y=>y>2025&&(y-2025)%4===0;
V.untilElec=()=>{ const d=ym(S.t); let y=d.y; if(d.m>=9) y++; while(!V.isElecYear(y)) y++; return (y*12+9)-(d.y*12+d.m); };
const popT=()=>S.pop.reduce((a,b)=>a+b,0); V.popT=popT;
V.appr=()=>{ let a=0,p=0; S.fa.forEach((v,i)=>{ a+=v*S.pop[i]; p+=S.pop[i]; }); return a/p; };
V.dhondt=(votes,seats)=>{ const s=votes.map(()=>0); for(let k=0;k<seats;k++){ let bi=0,bv=-1; votes.forEach((v,i)=>{ const q=v/(s[i]+1); if(q>bv){ bv=q; bi=i; } }); s[bi]++; } return s; };
V.pname=p=>p==="us"?(S?S.par.sigla:"Nós"):(V.PART[p]?V.PART[p].nome:p);
V.pcor=p=>p==="us"?(S?S.par.cor:"#2fa7a0"):(V.PART[p]?V.PART[p].cor:"#888");

/* ---------- catálogos ---------- */
V.BIZ0=[
 ["vicaima","Vicaima","Portas de interior e madeira","vc",620,7e6,"fab","620 trabalhadores. Investimento de 28 M€ em curso. Sede em Codal."],
 ["colep","Colep","Embalagens metálicas e aerossóis","mac",700,8e6,"fab","Rua Comendador Arlindo Soares de Pinho, Lordelo."],
 ["arsopi","Arsopi","Metalurgia e aço inoxidável","vc",250,3e6,"fab",""],
 ["avibur","Avibur – Empresa Avícola do Caima","Avicultura","roge",50,4e5,"agro","Morada em Burgães."],
 ["uniagri","Uniagri II","Indústria agroalimentar","mac",110,1.2e6,"fab","Morada em Ramilos, Macieira de Cambra."],
 ["norfilme","Norfilme","Indústria gráfica","vc",70,7e5,"fab","Morada na zona industrial de Algeriz."],
 ["icpm","I.C.P.M. Plásticos e Moldes","Plásticos e moldes","mac",35,3e5,"fab","Morada em Santo Aleixo, Macieira de Cambra."],
 ["inaceinox","Inaceinox","Equipamentos em inox","vc",60,6e5,"fab",""],
 ["presdouro","Presdouro","Betão pré-esforçado","spc",45,5e5,"fab","Morada em Sandiães."],
 ["logitron","Logitron","Automação industrial","junq",25,3e5,"loja","Morada em Junqueira de Cima."],
 ["godinho","Godinho & Irmãs","Serração e carpintaria","junq",15,1.2e5,"agro",""],
 ["aroense","Gráfica Aroense","Artes gráficas","aroes",10,8e4,"loja","Morada em Mouta Velha."],
 ["dairas","Dairas – Padaria e Pastelaria","Padaria","spc",30,2e5,"loja","Morada na Rua Vale Caima, São Pedro de Castelões."],
 ["cambrense","Padaria e Pastelaria Cambrense","Padaria","spc",15,1e5,"loja","Morada na Rua Dairas, São Pedro de Castelões."],
 ["mindol","Mindol II","Colchões","spc",40,4e5,"fab","Morada na Rua Cerqueda."],
 ["arougranitos","Arougranitos","Granitos","cep",20,2e5,"pedra","Morada na zona industrial da Farrapa."],
 ["pinameias","Pinameias","Indústria têxtil","cep",45,3e5,"fab",""],
 ["fenicia","Fenícia","Paletes de madeira","junq",15,1e5,"agro",""],
 ["flor","Flor de Cambra","Padaria e pastelaria","vc",12,8e4,"loja",""],
 ["coop","Cooperativa Agrícola dos Lavradores","Cooperativa agrícola","mac",25,1.5e5,"agro",""],
 ["sta","S.T.A. Portuguesa","Máquinas para a indústria alimentar","vc",35,3e5,"fab","Morada na Rua do Guardal."],
 ["tecnocon","Tecnocon","Sistemas de controlo industrial","roge",30,3e5,"loja",""],
 ["castro","Castro & Alves","Máquinas industriais","vc",20,2e5,"fab","Morada na Rua de Santo António."],
 ["cambrasistem","Cambra-Sistem","Engenharia de sistemas","mac",15,1.2e5,"loja","Morada na zona industrial de Lordelo, Rua da Cumieira."],
 ["academia","Academia de Música de Vale de Cambra","Ensino artístico","vc",20,0,"loja",""],
];
V.LAND=[ /* equipamentos reais, posição aproximada (o jogo não tem as coordenadas exatas) */
 ["camara","Paços do Concelho (Av. Camilo Tavares de Matos)","city",0,-1],["biblioteca","Biblioteca Municipal","city",-7,2],["mercado","Mercado Municipal","city",6,3],["parque","Parque da Cidade","city",-5,8],
 ["escola","Escola Secundária do Búzio","city",8,-6],["escola","EB 2/3 das Dairas","spc",3,-6],["escola","Escola Tecnológica","city",-9,-6],["saude","Centro de Saúde de Vale de Cambra","city",3,9],
 ["saude","Extensão de saúde de Arões","aroes",3,3],["saude","Extensão de saúde de Junqueira","junq",3,3],["bombeiros","Bombeiros Voluntários de Vale de Cambra","city",-11,4],
 ["mr","Antiga fábrica Martins & Rebello (futuro Museu dos Laticínios)","city",10,-1],["praia","Praia fluvial de Burgães","burgaes",0,0],["aldeia","Aldeia de Trebilhadouro","roge",6,-6],
 ["etar","Estação de tratamento de águas residuais","etar",0,0],["no","Nó da A32 (EN 224)","a32",0,0]
];
V.OBRAS=[
 {id:"museu",nome:"Museu Nacional dos Laticínios",desc:"Na antiga fábrica Martins & Rebello. A compra (2,3 M€) foi aprovada pela Câmara em 2025.",custo:4.8e6,dur:20,fi:"vc",ef:{cul:16},loc:6,glob:2,prr:.3,k:"cul",tags:["cultura","obra"]},
 {id:"centro",nome:"Requalificar o centro da cidade",desc:"Passeios, árvores, praça e trânsito mais calmo.",custo:1.9e6,dur:10,fi:"vc",ef:{mob:6,cul:3},loc:7,glob:1.5,k:"mob",tags:["obra","urbano"]},
 {id:"escola",nome:"Requalificar escola básica",desc:"Telhados, aquecimento e salas novas.",custo:2.4e6,dur:14,ch:1,ef:{edu:12},loc:6,glob:.6,prr:.5,k:"edu",tags:["obra","social"]},
 {id:"usf",nome:"Unidade de Saúde Familiar",desc:"Edifício novo para médicos de família.",custo:1.7e6,dur:14,ch:1,ef:{sau:14},loc:7,glob:1,prr:.4,k:"sau",tags:["obra","social"]},
 {id:"hab",nome:"Habitação acessível (24 casas)",desc:"Rendas baixas para jovens e famílias.",custo:3.4e6,dur:18,ch:1,ef:{hab:14},loc:4,glob:1.2,prr:.6,pop:70,k:"hab",tags:["obra","social"]},
 {id:"creche",nome:"Creche municipal",desc:"60 lugares, horário alargado.",custo:1.5e6,dur:12,ch:["spc","vc","mac"],ef:{edu:6,hab:2},loc:5,glob:1,prr:.5,pop:20,k:"edu",tags:["obra","social"]},
 {id:"lar",nome:"Centro de dia para idosos",desc:"Refeições, convívio e cuidados de dia.",custo:1.1e6,dur:10,ch:1,ef:{sau:5,hab:3},loc:6,glob:.5,k:"sau",tags:["obra","social"]},
 {id:"transp",nome:"Transporte a pedido nas aldeias",desc:"Carrinhas que se marcam por telefone. Custa 28 mil € por mês.",custo:2.5e5,dur:3,fi:"vc",ef:{mob:12},mens:28000,loc:0,glob:2,k:"mob",tags:["social","rural"]},
 {id:"ecopista",nome:"Ecopista do Caima",desc:"Caminho pedonal e ciclável ao longo do rio.",custo:1.3e6,dur:10,fi:"roge",ef:{amb:5,cul:4},loc:4,glob:1.4,k:"amb",tags:["ambiente","obra"]},
 {id:"zi",nome:"Ampliar zona industrial",desc:"Mais lotes: chegam mais pedidos de empresas.",custo:3.6e6,dur:16,ch:["mac","vc","junq"],ef:{},loc:-1,glob:1,flag:"zi",k:"mob",tags:["empresa","obra"]},
 {id:"piscinas",nome:"Remodelar piscinas municipais",desc:"Cobertura nova e painéis solares.",custo:1.4e6,dur:9,fi:"vc",ef:{cul:7,sau:3},loc:3,glob:.8,k:"cul",tags:["cultura","obra"]},
 {id:"pavilhao",nome:"Pavilhão para o hóquei e desporto",desc:"Para os clubes, incluindo o Hóquei Académico de Cambra.",custo:1.6e6,dur:12,ch:1,ef:{cul:8},loc:5,glob:.8,k:"cul",tags:["cultura","obra"]},
 {id:"bombeiros",nome:"Meios contra incêndios na serra",desc:"Viaturas, pontos de água e vigilância.",custo:6e5,dur:4,fi:"aroes",ef:{amb:2,seg:4},flag:"fogo",loc:4,glob:.6,k:"seg",tags:["seguranca","rural"]},
 {id:"estradas",nome:"Repavimentar estradas municipais",desc:"Pode repetir-se em cada freguesia.",custo:9e5,dur:6,ch:1,rep:1,ef:{mob:5},loc:7,glob:.3,k:"mob",tags:["obra","rural"]},
 {id:"fibra",nome:"Fibra ótica nas aldeias",desc:"Internet rápida longe do centro.",custo:8e5,dur:8,ch:["aroes","junq","roge","cep"],ef:{mob:3,hab:2},loc:7,glob:.3,k:"mob",tags:["rural","obra"]},
 {id:"video",nome:"Videovigilância nas entradas das freguesias",desc:"Câmaras nas estradas de acesso, com autorização da CNPD.",custo:4.5e5,dur:6,fi:"vc",ef:{seg:8},loc:1,glob:.5,k:"seg",tags:["seguranca"]},
 {id:"feira",nome:"Feira dos produtos da serra",desc:"Cabrito, vitela arouquesa, mel e queijo.",custo:1.2e5,dur:2,ch:1,rep:1,ef:{cul:3},loc:3,glob:1,k:"cul",tags:["cultura","rural"]},
 {id:"variante",nome:"Variante para os camiões",desc:"Via de 2,8 km que tira os pesados do centro.",custo:7e6,dur:24,fi:"vc",ef:{mob:9},loc:6,glob:2,prr:.6,k:"mob",tags:["obra","empresa","divida"]},
];
V.REDES=[
 {id:"rede",nome:"Renovar coletores de esgoto",desc:"Troca canos velhos. O estado da rede sobe 35 pontos.",custo:6e5,dur:6,ch:1,rep:1,ef:{},est:35,loc:3,glob:.2,k:"san",tags:["obra"]},
 {id:"alarg",nome:"Levar o saneamento a mais casas",desc:"Mais 20% das casas ligadas ao esgoto. Acaba com fossas.",custo:1.4e6,dur:12,ch:1,rep:1,ef:{amb:2},san:20,loc:6,glob:.4,prr:.4,k:"san",tags:["obra","ambiente","rural"]},
 {id:"agua",nome:"Renovar condutas de água",desc:"Menos roturas e falhas de água. Estado da rede +25.",custo:4.5e5,dur:5,ch:1,rep:1,ef:{},est:25,loc:3,glob:.2,k:"san",tags:["obra"]},
 {id:"etar",nome:"Ampliar a estação de tratamento",desc:"Mais 40% de capacidade para tratar esgotos antes do Caima.",custo:2.8e6,dur:16,fi:"spc",ef:{amb:4},etar:40,loc:1,glob:.8,prr:.5,k:"san",tags:["obra","ambiente"]},
];
V.LEIS=[
 {id:"bebe",nome:"Cheque-bebé de 1 000 €",txt:"Apoio às famílias por cada bebé nascido no concelho.",cm:14000,glob:1.5,popm:2,tags:["social"]},
 {id:"tarifa",nome:"Tarifa social da água",txt:"Água mais barata para famílias com pouco rendimento.",cm:9000,glob:1.2,tags:["social"]},
 {id:"assoc",nome:"Apoio às associações e coletividades",txt:"Subsídios para ranchos, bandas, clubes e IPSS.",cm:15000,glob:1.2,dr:{cul:.12},tags:["cultura","social"]},
 {id:"bolsas",nome:"Bolsas para o ensino superior",txt:"Ajuda a estudantes do concelho na universidade.",cm:8000,glob:.8,dr:{edu:.1},tags:["social"]},
 {id:"imifam",nome:"IMI familiar",txt:"Desconto no IMI para famílias com filhos.",imi:.95,glob:1,tags:["imp-","social"]},
 {id:"transp",nome:"Portal da transparência",txt:"Contratos, contas e reuniões publicados online.",cm:1500,glob:.6,cred:.05,tags:["divida"]},
 {id:"isencao",nome:"Isenção de taxas a empresas novas",txt:"Empresas novas não pagam licenças durante 3 anos.",fee:0,glob:.3,tags:["empresa","imp-"]},
 {id:"turistica",nome:"Taxa turística de 1 € por noite",txt:"Paga por quem dorme em alojamentos do concelho.",rm:3500,glob:-.2,tags:["imp+"]},
 {id:"estac",nome:"Estacionamento pago no centro",txt:"Parquímetros na zona central da cidade.",rm:12000,glob:-.9,locm:{vc:-2},dr:{mob:.05},tags:["imp+","urbano"]},
 {id:"ruido",nome:"Regulamento do ruído",txt:"Bares e esplanadas fecham à 1h no centro.",locm:{vc:1.5},glob:-.3,tags:["urbano"]},
 {id:"eucalipto",nome:"Travar novas plantações de eucalipto",txt:"Protege a serra e reduz o risco de incêndio.",dr:{amb:.08},locm:{roge:-1.5,junq:-1.5,aroes:-2,cep:-1},fogo:.6,tags:["ambiente"]},
 {id:"limpeza",nome:"Limpeza obrigatória de terrenos",txt:"Multas para quem não limpa mato perto de casas.",rm:2500,fogo:.7,locm:{aroes:-1,junq:-1,roge:-1},tags:["seguranca","rural"]},
 {id:"fossas",nome:"Ligação obrigatória ao esgoto",txt:"Casas com rede à porta têm 1 ano para ligar.",dr:{amb:.06},sanm:.08,glob:-.4,tags:["ambiente"]},
 {id:"al",nome:"Regras para o alojamento local",txt:"Limita casas para turistas em prédios de habitação.",dr:{hab:.06},glob:.2,tags:["social"]},
 {id:"orcpart",nome:"Orçamento participativo",txt:"Os cidadãos escolhem como gastar 200 mil € por ano.",cm:16700,glob:1,cred:.05,tags:["social"]},
 {id:"comercio",nome:"Isenção de taxas de esplanada e publicidade",txt:"Ajuda o comércio local do centro.",rm:-2500,glob:.6,locm:{vc:1,mac:.5,spc:.5},tags:["empresa","imp-"]},
];
V.SVCN={edu:"Educação",sau:"Saúde",mob:"Mobilidade",cul:"Cultura e desporto",hab:"Habitação",amb:"Ambiente",seg:"Segurança"};

/* ---------- novo jogo ---------- */
V.newGame=function(o){
 const par={nome:o.nome||"O teu partido",sigla:o.sigla||"NP",cor:o.cor||"#2fa7a0",ideo:o.ideo||2.8,ideoId:o.ideoId||"centro"};
 S={v:3,mode:"solo",dif:o.dif||1,nome:o.cand||"Presidente",par,t:0,seed:Date.now()%1e9,
  cash:6.2e6,debt:4.1e6,tax:{imi:.32,irs:3,derr:1},social:1,
  svc:{edu:52,sau:47,mob:42,cul:50,hab:45,amb:60,seg:55},unemp:6.3,jobs:0,shock:0,mood:0,cred:52,fundos:15000,
  fa:FREG.map(()=>53+V.rf(-2,2)),loc:FREG.map(()=>0),pop:FREG.map(f=>f.pop),san:FREG.map(f=>f.san),est:FREG.map(()=>ri(50,70)),etar:100,
  rel:{},cam:{},am:{},juntas:{},acordo:null,
  biz:[],reqs:[],build:[],obras:[],done:[],inc:[],leis:{},pend:[],ruas:{},rw:[],dec:[],fu:[],used:{},flags:{},linhas:[],proj:{},com:{},
  news:[],hist:[],reports:[],sessions:[],votos:[],elec:[],promessas:[],
  nextReq:1,nextDec:1,uid:1,mand:1,mandStart:0,acc:{},best:55,over:false,camp:null,
  start:{debt:4.1e6,unemp:6.3,imi:.32,irs:3,derr:1,svc:null,san:0}};
 S.start.svc=Object.assign({},S.svc); S.start.san=sanMed();
 V.OPP.forEach(p=>{ S.rel[p]=cl(Math.round(58-Math.abs(V.PART[p].ideo-par.ideo)*9),15,80); });
 resetAcc();
 /* resultado fictício da noite eleitoral de 2025 com o teu partido */
 const sh={us:.304,cds:.289,psd:.278,ps:.07,ch:.046,cdu:.013};
 const ks=Object.keys(sh), cam=V.dhondt(ks.map(k=>sh[k]),7), am=V.dhondt(ks.map(k=>sh[k]),21);
 ks.forEach((k,i)=>{ S.cam[k]=cam[i]; S.am[k]=am[i]; });
 S.juntas={vc:"us",mac:"us",spc:"cds",aroes:"psd",cep:"psd",junq:"psd",roge:"psd"};
 Object.values(S.juntas).forEach(p=>S.am[p]=(S.am[p]||0)+1);
 S.elec.push({y:2025,sh,cam:Object.assign({},S.cam),won:true});
 /* empresas */
 const rnd=V.mul(4242);
 S.biz=V.BIZ0.map(b=>{ const p=V.MAP.freeSpot(b[3],null,5,4,rnd); return {id:b[0],nome:b[1],setor:b[2],fi:b[3],emp:b[4],lucro:b[5]||b[4]*9000,tipo:b[6],fonte:b[7],x:p[0],y:p[1],real:1}; });
V.buildDeck(S);
 return S;
};
function sanMed(){ let a=0,p=0; S.san.forEach((v,i)=>{ a+=v*S.pop[i]; p+=S.pop[i]; }); return a/p; }
V.sanMed=sanMed;
function resetAcc(){ S.acc={rec:0,desp:0,obras:0,ok:0,no:0,leis:0,inc:0,jobs:0,dec:0,ruas:0}; }

/* ---------- auxiliares para condições dos cenários ---------- */
V.H={ m:()=>ym(S.t).m, y:()=>ym(S.t).y, t:()=>S.t, flag:f=>!!S.flags[f], cash:()=>S.cash, debt:()=>S.debt, appr:()=>V.appr(), svc:k=>S.svc[k], obra:id=>S.done.some(d=>d.id===id), law:id=>S.leis[id]==="ok", elecSoon:()=>V.untilElec()<=14, linhas:()=>(S.linhas||[]).length, metro:()=>S.proj&&S.proj.metro?S.proj.metro.fase+(S.proj.metro.on?0:0):0, imi:()=>S.tax.imi };

/* ---------- efeitos ---------- */
function amt(s){ let m=1; if(/k$/.test(s)){ m=1e3; s=s.slice(0,-1);} else if(/M$/.test(s)){ m=1e6; s=s.slice(0,-1);} return parseFloat(s)*m; }
V.applyEff=function(str,ctx){ if(!str) return; ctx=ctx||{}; str=str.replace(/\{P\}/g,ctx.par||"psd"); const fi=ctx.f!=null?FI[ctx.f]:null; const out=[];
 str.split(/\s+/).forEach(tok=>{ if(!tok) return;
  if(tok.startsWith("fu:")){ const m=tok.slice(3).split(/[@:]/); const p=m[2]!=null?parseFloat(m[2]):1; if(V.R()<p) S.fu.push({t:S.t+parseInt(m[1]||"1"),sid:m[0],f:ctx.f,rua:ctx.rua,emp:ctx.emp,par:ctx.par}); return; }
  if(tok.startsWith("esc:")){ ctx._esc=parseFloat(tok.slice(4)); return; }
  if(tok.startsWith("f:")){ S.flags[tok.slice(2)]=S.t; return; }
  if(tok.startsWith("nf:")){ delete S.flags[tok.slice(3)]; return; }
  if(tok.startsWith("x:")){ const x=tok.slice(2); if(x.startsWith("imi")){ S.tax.imi=cl(Math.round((S.tax.imi+parseFloat(x.slice(3)))*100)/100,.3,.45); } else if(x.startsWith("fundos")){ S.fundos+=parseFloat(x.slice(6)); } return; }
  let m=tok.match(/^(r[a-z]+|[a-zA-Z]+)([+-][\d.]+[kM]?)$/); if(!m) return; let k=m[1]; const v=amt(m[2]);
  if(k.startsWith("r")&&k.length>1&&k!=="rel"&&!["ref"].includes(k)){ let p=k.slice(1); if(p==="{P}") p=ctx.par; if(V.PART[p]&&S.rel[p]!=null){ S.rel[p]=cl(S.rel[p]+v,0,100); } return; }
  switch(k){
   case "c": S.cash+=v; if(v<0) S.acc.desp+=-v; else S.acc.rec+=v; out.push(["Cofre",v,"€"]); break;
   case "d": S.debt=Math.max(0,S.debt+v); if(v>0) S.cash+=v*0; break;
   case "m": S.mood+=v; break;
   case "l": if(fi!=null) S.loc[fi]+=v; else S.mood+=v*0.4; break;
   case "L": S.loc=S.loc.map(x=>x+v); break;
   case "u": S.shock+=v; break;
   case "j": S.jobs+=v; S.acc.jobs+=v; break;
   case "s": if(fi!=null) S.san[fi]=cl(S.san[fi]+v,0,100); break;
   case "e": if(fi!=null) S.est[fi]=cl(S.est[fi]+v,0,100); else S.est=S.est.map(x=>cl(x+v/2,0,100)); break;
   case "pop": if(fi!=null) S.pop[fi]+=v; else S.pop[0]+=v; break;
   case "k": S.cred=cl(S.cred+v,0,100); break;
   case "p": S.fundos+=v; break;
   default: if(S.svc[k]!=null) S.svc[k]=cl(S.svc[k]+v,0,100);
  } });
 return out; };
/* texto do efeito em linguagem simples, para mostrar nas opções */
V.effHint=function(str){ if(!str) return []; const h=[]; str=str.replace(/r\{P\}[+-][\d.]+/g,""); str.split(/\s+/).forEach(tok=>{ const m=tok.match(/^([a-zA-Z{}]+)([+-][\d.]+[kM]?)$/); if(!m) return; const k=m[1], v=amt(m[2]); const sg=v>0?"pos":"neg";
  if(k==="c") h.push([fm(v),v>0?"pos":"neg"]); else if(k==="d") h.push(["Dívida "+(v>0?"+":"")+fm(v),v>0?"neg":"pos"]); else if(k==="l") h.push(["Freguesia "+(v>0?"+":"")+v,sg]); else if(k==="L") h.push(["Todas as freguesias "+(v>0?"+":"")+v,sg]); else if(k==="m") h.push(["Opinião "+(v>0?"+":"")+v,sg]); else if(k==="j") h.push([(v>0?"+":"")+v+" empregos",sg]); else if(k==="u") h.push(["Desemprego "+(v>0?"+":"")+v,v>0?"neg":"pos"]); else if(k==="k") h.push(["Credibilidade "+(v>0?"+":"")+v,sg]); else if(V.SVCN[k]) h.push([V.SVCN[k]+" "+(v>0?"+":"")+v,sg]); else if(k==="s") h.push(["Esgoto "+(v>0?"+":"")+v+"%",sg]); else if(k==="e") h.push(["Redes "+(v>0?"+":"")+v,sg]); else if(k==="pop") h.push([(v>0?"+":"")+v+" habitantes",sg]); else if(k==="p") h.push(["Partido "+(v>0?"+":"")+fm(v),sg]); });
 return h; };

/* ---------- finanças ---------- */
V.lawOn=id=>S.leis[id]==="ok";
function lawsSum(k){ let s=0; V.LEIS.forEach(l=>{ if(V.lawOn(l.id)&&l[k]) s+=l[k]; }); return s; }
V.finance=function(apply){ const P=popT()/21269, rec={}, des={}; let imiM=1; V.LEIS.forEach(l=>{ if(V.lawOn(l.id)&&l.imi) imiM*=l.imi; });
 rec["Transferências do Estado (FEF)"]=1.05e6;
 rec["IMI"]=S.tax.imi/.35*4.2e6/12*P*(1+(S.svc.hab-45)/300)*imiM;
 rec["IRS (participação variável)"]=S.tax.irs/5*1.7e6/12*P;
 rec["Derrama"]=S.tax.derr/100*S.biz.reduce((a,b)=>a+(b.isento>S.t?0:b.lucro),0)/12;
 rec["Água e saneamento"]=3.3e5*P*(V.lawOn("tarifa")?.97:1);
 rec["Taxas e licenças"]=6e4+(S._fees||0)+lawsSum("rm");
 if(S.rendas) rec["Rendas (energia)"]=S.rendas/12;
 if(S._fund) rec["Fundos europeus"]=S._fund;
 des["Pessoal"]=9.8e5+(S.extraStaff||0);
 des["Funcionamento e manutenção"]=5.5e5+S.done.length*4000;
 des["Juntas de freguesia"]=7e4+(S.juntaExtra||0);
 des["Apoios sociais"]=[5e4,1.1e5,2e5][S.social];
 const lm=lawsSum("cm"); if(lm) des["Leis municipais (apoios)"]=lm;
 if(S.done.some(d=>d.id==="transp")) des["Transporte a pedido"]=28000;
 des["Juros da dívida"]=S.debt*.035/12;
 des["Amortização da dívida"]=S.debt*.08/12;
 const ob=S.obras.reduce((a,o)=>a+o.custo*(1-(o.prr||0))/o.dur,0); if(ob) des["Obras em curso"]=ob;
 const rw=S.rw.reduce((a,w)=>a+w.custo/w.dur,0); if(rw) des["Obras em ruas"]=rw;
 if(S._extra) des["Imprevistos"]=S._extra;
 if(V.extraFin) V.extraFin(S,rec,des);
 const tr=Object.values(rec).reduce((a,b)=>a+b,0), td=Object.values(des).reduce((a,b)=>a+b,0);
 if(apply){ S.cash+=tr-td; S.debt=Math.max(0,S.debt-des["Amortização da dívida"]); S.acc.rec+=tr; S.acc.desp+=td; S._fees=0; S._fund=0; S._extra=0; S.lastFin={rec,des,tr,td}; }
 return {rec,des,tr,td}; };

/* ---------- opinião ---------- */
V.target=function(i){ const t=S.tax,v=S.svc;
 const taxE=(.45-t.imi)/.15*6+(5-t.irs)/5*5+(1.5-t.derr)/1.5*1.5-6.5;
 const jobE=(7-S.unemp)*1.6;
 const sv=(v.edu+v.sau+v.mob+v.cul+v.hab+v.seg)/6, svE=(sv-50)*.45, envE=(v.amb-55)*.25;
 const finE=(S.cash<0?-6:0)-(S.debt>12e6?(S.debt-12e6)/1e6*1.2:0);
 const socE=[-3,0,2.5][S.social];
 const yrs=S.t/12, honey=S.t-S.mandStart<12?4:0, fat=-(S.mand-1)*2.5;
 const sanE=(S.san[i]-70)*.08+(S.est[i]-60)*.06-S.inc.filter(x=>x.fi===FREG[i].id).length*2.5-S.dec.filter(d=>d.f===FREG[i].id).length*0.8;
 let lm=0; V.LEIS.forEach(l=>{ if(V.lawOn(l.id)){ lm+=l.glob||0; if(l.locm&&l.locm[FREG[i].id]) lm+=l.locm[FREG[i].id]; } });
 const credE=(S.cred-50)*.12; const dif=[3,0,-3][S.dif];
 return (V.extraTarget?V.extraTarget(S,i):0)+49.5-yrs*.8+taxE+jobE+svE+envE+finE+socE+honey+fat+sanE+lm+credE+dif+S.loc[i]+S.mood; };

/* ---------- votações na vereação e na Assembleia ---------- */
function partyYes(p,tags,acordo){ const hp=S.mp&&S.mp.post&&S.mp.post[p]; if(hp==='bloq') return 0.06; if(hp==='apoio') return 0.94; const st=V.STANCE[p]||{}; let fit=0,n=0; (tags||[]).forEach(t=>{ if(st[t]!=null){ fit+=st[t]; n++; } }); fit=n?fit/n:0;
 let pr=0.18+S.rel[p]/100*0.5+fit*0.3; if(acordo) pr+=0.55; return cl(pr,0.03,0.97); }
V.votar=function(orgao,tags,titulo){ const seats=orgao==="cam"?S.cam:S.am, tot=orgao==="cam"?7:28; const det=[]; let yes=0,no=0,ab=0;
 Object.keys(seats).forEach(p=>{ const n=seats[p]; if(!n) return; if(p==="us"){ yes+=n; det.push({p,n,v:"sim"}); return; }
  const ac=S.acordo&&S.acordo.p===p&&!S.acordo.roto; const pr=partyYes(p,tags,ac); const r=V.R(); let v; if(r<pr) v="sim"; else if(r<pr+(1-pr)*0.35) v="abs"; else v="nao";
  if(v==="sim") yes+=n; else if(v==="nao") no+=n; else ab+=n; det.push({p,n,v}); });
 const ok=yes>no; const res={orgao,titulo,yes,no,ab,ok,det,t:S.t}; S.votos.unshift(res); if(S.votos.length>60) S.votos.pop(); return res; };
V.maioria=()=>{ const ac=S.acordo&&!S.acordo.roto?(S.cam[S.acordo.p]||0):0; return (S.cam.us||0)+ac>=4; };
V.maioriaAM=()=>{ const ac=S.acordo&&!S.acordo.roto?(S.am[S.acordo.p]||0):0; return (S.am.us||0)+ac>=15; };
/* acordos com partidos da oposição */
V.DEMANDS={
 cds:[{id:"estr",txt:"Repavimentar estradas em pelo menos 2 freguesias rurais",ok:()=>S.done.filter(d=>d.id==="estradas"&&V.RUR.includes(d.fi)).length>=2},{id:"imi30",txt:"IMI na taxa mínima (0,30%)",ok:()=>S.tax.imi<=.30},{id:"limp",txt:"Lei da limpeza obrigatória de terrenos",ok:()=>V.lawOn("limpeza")}],
 psd:[{id:"zi",txt:"Ampliar uma zona industrial",ok:()=>S.done.some(d=>d.id==="zi")},{id:"derr",txt:"Derrama abaixo de 0,8%",ok:()=>S.tax.derr<0.8},{id:"centro",txt:"Requalificar o centro da cidade",ok:()=>S.done.some(d=>d.id==="centro")}],
 ps:[{id:"hab",txt:"Construir habitação acessível",ok:()=>S.done.some(d=>d.id==="hab")},{id:"tar",txt:"Tarifa social da água",ok:()=>V.lawOn("tarifa")},{id:"usf",txt:"Nova Unidade de Saúde Familiar",ok:()=>S.done.some(d=>d.id==="usf")}],
 ch:[{id:"tr",txt:"Portal da transparência",ok:()=>V.lawOn("transp")},{id:"vid",txt:"Videovigilância nas entradas das freguesias",ok:()=>S.done.some(d=>d.id==="video")},{id:"imi",txt:"IMI na taxa mínima (0,30%)",ok:()=>S.tax.imi<=.30}],
 cdu:[{id:"tp",txt:"Transporte a pedido nas aldeias",ok:()=>S.done.some(d=>d.id==="transp")},{id:"tar",txt:"Tarifa social da água",ok:()=>V.lawOn("tarifa")},{id:"soc",txt:"Apoios sociais no nível alto",ok:()=>S.social===2}],
};
V.proporAcordo=function(p,demId){ const d=V.DEMANDS[p].find(x=>x.id===demId); const ideoGap=Math.abs(V.PART[p].ideo-S.par.ideo); const pr=cl(S.rel[p]/100+0.15-ideoGap*0.08+(S.cam.us>=3?0.05:0),0.05,0.9);
 if(V.R()<pr){ S.acordo={p,dem:demId,txt:d.txt,desde:S.t,prazo:S.t+12,cumprido:false,roto:false}; S.rel[p]=cl(S.rel[p]+8,0,100); V.news(`Acordo com o ${V.pname(p)}`,`O ${V.pname(p)} passa a apoiar o executivo. Em troca: ${d.txt.toLowerCase()} em 12 meses.`,"good"); return true; }
 S.rel[p]=cl(S.rel[p]-4,0,100); V.news(`${V.pname(p)} recusa acordo`,"A concelhia diz que não há condições para entendimentos.","bad"); return false; };
function checkAcordo(){ const a=S.acordo; if(!a||a.roto) return; const d=V.DEMANDS[a.p].find(x=>x.id===a.dem);
 if(!a.cumprido&&d&&d.ok()){ a.cumprido=true; S.rel[a.p]=cl(S.rel[a.p]+10,0,100); V.news(`Exigência do ${V.pname(a.p)} cumprida`,"O acordo fica mais sólido até às próximas eleições.","good"); }
 if(!a.cumprido&&S.t>a.prazo){ a.roto=true; S.rel[a.p]=cl(S.rel[a.p]-22,0,100); S.mood-=2; V.alert({lvl:"mau",ti:`${V.pname(a.p)} rompe o acordo`,tx:"A exigência não foi cumprida no prazo. Voltas a governar sem maioria.",snd:"bad"}); }
 if(!a.roto&&S.rel[a.p]<25){ a.roto=true; V.alert({lvl:"mau",ti:`${V.pname(a.p)} rompe o acordo`,tx:"A relação degradou-se demasiado.",snd:"bad"}); } }

/* ---------- pedidos de empresas e particulares ---------- */
const NOMES={pedreira:["Granitos da Arada","Pedreiras do Caima","Granitos Serra Alta","Penedo Novo"],aviario:["Aviário Vale Verde","Aves do Caima","Quinta da Pena Avícola"],hiper:["Hipermercado de uma cadeia nacional"],tur:["Casas de Pedra da Freita","Glamping da Gralheira","Refúgio da Serra"],cafe:["Café Central","Tasca do Zé","Snack-bar O Caima","Pastelaria Nova","Restaurante O Lavrador"],startup:["Bitcambra Software","Caima Labs","Freita Digital"],solar:["Solar Vouga Energia","Luz do Vale Solar"],bar:["Bar O Moinho","Taberna Noturna"],lote:["Loteamento Quinta Nova","Urbanização do Outeiro"],queijo:["Queijaria da Serra","Lacticínios do Vale"],recicl:["Recimetal Norte","Metais do Vouga"],lar:["Lar Nossa Senhora","Residência Sénior do Vale"],eolico:["Parque Eólico da Serra"],oficina:["Oficina Auto Cambra","Pneus do Vale"],ginasio:["Ginásio Fit Cambra","Box do Caima"]};
const nm=k=>pick(NOMES[k])+(["hiper","eolico"].includes(k)?"":pick([", Lda",", Lda",", S.A.",""]));
const big=()=>S.biz.filter(b=>b.emp>=45&&b.real);
const REQT=[
 {k:"exp",w:3,g(){const b=pick(big());return{titulo:`${b.nome} quer ampliar a fábrica`,quem:b.nome,real:1,fi:b.fi,setor:b.setor,emp:ri(15,70),inv:ri(2,15)*1e6,env:-ri(1,3),loc:ri(1,3),glob:1,obra:ri(4,8),exp:b.id,tipo:b.tipo,tags:["empresa"],ops:[["Sindicato","Mais turnos e mais emprego."],["Vizinhos","Mais camiões na nossa rua."],["Associação comercial","Mais salários a circular no concelho."]]}}},
 {k:"infra",w:2.2,g(){const b=pick(big());const o=pick([["uma rotunda e acesso novo para camiões",9e5],["a ligação ao saneamento industrial",7e5],["o alargamento da estrada até à fábrica",1.2e6],["um parque de estacionamento para os turnos",4e5]]);return{titulo:`${b.nome} pede ${o[0]}`,quem:b.nome,real:1,fi:b.fi,setor:b.setor,emp:ri(25,90),inv:ri(5,20)*1e6,custo:o[1],env:-1,loc:2,glob:.8,obra:ri(6,10),exp:b.id,infra:1,tipo:b.tipo,tags:["empresa","obra","privado"],ops:[["Administração","A Câmara paga a obra e nós investimos. Se não, o investimento vai para outro lado."],["Oposição","Dinheiro público para uma empresa privada?"],["Trabalhadores","Queremos que a fábrica cresça cá."]],threat:.45}}},
 {k:"pedreira",w:1.2,g(){return{titulo:"Nova pedreira de granito",quem:nm("pedreira"),fi:pick(["aroes","junq"]),setor:"Extração de granito",emp:ri(8,16),inv:1.2e6,env:-9,loc:-10,glob:.4,polem:1,obra:5,tipo:"pedra",tags:["empresa","ambiente"],ops:[["Ambientalistas","Uma cicatriz na serra para sempre."],["Junta de freguesia","Emprego cá em cima sim, mas longe das casas."],["Empresa","Granito daqui, exportado para a Europa."]]}}},
 {k:"aviario",w:1.2,g(){return{titulo:"Aviário intensivo",quem:nm("aviario"),fi:pick(["roge","cep","junq"]),setor:"Aviário",emp:ri(6,10),inv:9e5,env:-5,loc:-7,glob:.2,polem:1,obra:5,tipo:"agro",tags:["empresa","rural","ambiente"],ops:[["Moradores","O cheiro vai chegar às casas no verão."],["Agricultores","Dá trabalho e escoamento para o milho."],["Ambientalistas","Atenção às descargas no Caima."]]}}},
 {k:"hiper",w:.8,g(){return{titulo:"Hipermercado à entrada da cidade",quem:nm("hiper"),fi:pick(["vc","mac","spc"]),setor:"Grande distribuição",emp:ri(40,60),inv:6e6,env:-2,loc:3,glob:.6,polem:1,obra:8,tipo:"loja",hit:1,tags:["empresa","privado"],ops:[["Comércio local","Vão fechar mercearias e lojas do centro."],["Famílias","Preços mais baixos e tudo num sítio."],["Jovens","Mais um sítio para trabalhar."]]}}},
 {k:"tur",w:1.2,g(){return{titulo:"Turismo rural na serra",quem:nm("tur"),fi:pick(["aroes","roge","cep"]),setor:"Turismo rural",emp:ri(4,8),inv:8e5,env:-1,loc:4,glob:1,obra:6,tipo:"loja",svc:{cul:2},tags:["empresa","rural"],ops:[["Junta de freguesia","Traz gente e vida às aldeias."],["Ambientalistas","Desde que respeite a paisagem."],["Restaurantes","Mais clientes ao fim de semana."]]}}},
 {k:"eolico",w:.5,g(){return{titulo:"Parque eólico na serra",quem:nm("eolico"),fi:"aroes",setor:"Energia eólica",emp:3,inv:3e7,env:2,loc:-8,glob:.5,polem:1,obra:12,tipo:"eolico",renda:1.4e5,tags:["ambiente","empresa"],ops:[["Empresa","Paga à Câmara 140 mil € por ano de renda."],["Moradores de Arões","As torres vão estragar a vista da serra."],["Ambientalistas","Energia limpa, mas cuidado com as aves."]]}}},
 {k:"cafe",w:2.5,g(){return{titulo:"Novo café-restaurante",quem:nm("cafe"),fi:pick(FREG).id,setor:"Restauração",emp:ri(3,6),inv:ri(8,25)*1e4,env:0,loc:2,glob:.3,obra:2,tipo:"loja",tags:["empresa"],ops:[["Vizinhos","Faz falta um sítio para tomar café."],["Outros cafés","Já somos muitos nesta rua."]]}}},
 {k:"oficina",w:1.2,g(){return{titulo:"Oficina de automóveis",quem:nm("oficina"),fi:pick(FREG).id,setor:"Reparação automóvel",emp:ri(3,8),inv:ri(10,40)*1e4,env:-1,loc:1,glob:.2,obra:3,tipo:"loja",tags:["empresa"],ops:[["Vizinhos","Barulho de compressores todo o dia."],["Clientes","Fazia falta uma oficina perto."]]}}},
 {k:"ginasio",w:.9,g(){return{titulo:"Ginásio novo",quem:nm("ginasio"),fi:pick(["vc","mac","spc"]),setor:"Desporto",emp:ri(4,9),inv:3e5,env:0,loc:2,glob:.5,obra:3,tipo:"loja",svc:{sau:1},tags:["empresa"],ops:[["Jovens","Finalmente um ginásio a sério."],["Clube local","Vai roubar-nos sócios."]]}}},
 {k:"startup",w:1,g(){return{titulo:"Empresa de software pede pavilhão",quem:nm("startup"),fi:pick(["vc","mac"]),setor:"Tecnologia",emp:ri(15,30),inv:5e5,custo:1.5e5,env:0,loc:2,glob:1.5,obra:3,tipo:"loja",svc:{edu:2},tags:["empresa","privado"],ops:[["Empresa","Pedimos 150 mil € de apoio para o pavilhão."],["Jovens","Finalmente trabalho qualificado cá."],["Oposição","A Câmara não é um banco."]]}}},
 {k:"solar",w:.9,g(){return{titulo:"Central solar em terreno agrícola",quem:nm("solar"),fi:pick(["cep","junq","roge"]),setor:"Energia solar",emp:2,inv:8e6,env:2,loc:-4,glob:.3,polem:1,obra:6,tipo:"solar",renda:6e4,tags:["ambiente","empresa"],ops:[["Empresa","Renda de 60 mil € por ano para a Câmara."],["Agricultores","Terra boa coberta de painéis."],["Ambientalistas","Energia limpa é bem-vinda."]]}}},
 {k:"bar",w:1,g(){return{titulo:"Bar com música ao fim de semana",quem:nm("bar"),fi:"vc",setor:"Bar",emp:5,inv:1e5,env:0,loc:-2,glob:1,obra:2,tipo:"loja",tags:["empresa","urbano"],ops:[["Jovens","Não há nada para fazer à noite."],["Moradores do centro","Barulho até às 4 da manhã? Não."]]}}},
 {k:"lote",w:1.2,g(){return{titulo:"Loteamento de 30 moradias",quem:nm("lote"),fi:pick(["spc","mac","vc","cep","roge"]),setor:"Construção",emp:0,inv:7e6,env:-3,loc:1,glob:.6,obra:10,tipo:"casas",pop:80,svc:{hab:4},tags:["obra","privado"],ops:[["Construtor","Casas novas para casais jovens."],["Ambientalistas","Mais betão e menos campo."],["Finanças da Câmara","Mais IMI no futuro."]]}}},
 {k:"queijo",w:1,g(){return{titulo:"Queijaria artesanal",quem:nm("queijo"),fi:pick(["roge","aroes","junq","cep"]),setor:"Lacticínios",emp:ri(6,12),inv:6e5,env:-1,loc:4,glob:1,obra:5,tipo:"agro",tags:["empresa","rural"],ops:[["Produtores de leite","Leite vendido cá, a melhor preço."],["Turismo","Combina com o futuro Museu dos Laticínios."]]}}},
 {k:"recicl",w:.8,g(){return{titulo:"Reciclagem de metais",quem:nm("recicl"),fi:pick(["mac","junq"]),setor:"Reciclagem",emp:ri(20,35),inv:3e6,env:-4,loc:-5,glob:.4,polem:1,obra:7,tipo:"fab",tags:["empresa","ambiente"],ops:[["Moradores","Pó, ruído e camiões."],["Indústria do inox","Útil para as metalúrgicas do concelho."]]}}},
 {k:"lar",w:.9,g(){return{titulo:"Lar de idosos privado",quem:nm("lar"),fi:pick(FREG).id,setor:"Apoio sénior",emp:25,inv:2.5e6,env:-1,loc:3,glob:.8,obra:10,tipo:"loja",svc:{sau:3},tags:["social","privado"],ops:[["Famílias","Há lista de espera nos lares."],["IPSS locais","Preços que poucos podem pagar."]]}}},
 {k:"ult",w:.6,g(){const b=pick(big());return{titulo:`${b.nome} pede isenção de derrama`,quem:b.nome,real:1,fi:b.fi,setor:b.setor,emp:0,inv:0,env:0,loc:0,glob:-1,obra:0,ult:b.id,tipo:b.tipo,tags:["empresa","imp-","privado"],pos:[b.x+2,b.y-3],ops:[["Administração","3 anos sem derrama ou levamos uma linha de produção para fora."],["Oposição","Ceder a chantagem abre um precedente."],["Trabalhadores","Não arrisquem os nossos empregos."]]}}},
];
function scripted(t){
 if(t===1) return {k:"exp",titulo:"Vicaima 4.0: licença para ampliar a fábrica de Codal",quem:"Vicaima",real:1,fi:"vc",setor:"Portas de interior e madeira",emp:32,inv:2.8e7,env:-2,loc:3,glob:1.5,obra:10,exp:"vicaima",tipo:"fab",tags:["empresa"],nota:"Investimento de 28 M€ com 32 empregos novos.",ops:[["Administração","Mais 30% de capacidade, robotização e poupança de energia."],["Sindicato","32 postos de trabalho, 11 qualificados."],["Vizinhos de Codal","Mais camiões no Armental."]]};
 return null; }
V.genReq=function(){ let r=scripted(S.t); if(!r){ const tot=REQT.reduce((a,b)=>a+b.w,0); let x=V.R()*tot,T=REQT[0]; for(const q of REQT){ x-=q.w; if(x<=0){ T=q; break; } } r=T.g(); r.k=T.k; }
 if(!r.pos){ const b=r.exp?S.biz.find(x=>x.id===r.exp):null; r.pos=b?[b.x+ri(-3,4),b.y+ri(4,6)]:V.MAP.freeSpot(r.fi,null,5,4); }
 r.id=S.uid++; r.prazo=S.t+3; r.fee=V.lawOn("isencao")&&!r.exp?0:Math.round((r.inv||0)*.012); r.lucro=Math.round((r.emp||0)*11000);
 S.reqs.push(r); V.alert({lvl:"info",ti:"Novo pedido de licença",tx:r.titulo,pos:r.pos,act:["req",r.id],snd:"news"}); };
V.decideReq=function(id,yes){ const r=S.reqs.find(q=>q.id===id); if(!r) return; const i=FI[r.fi];
 if(yes){ if(r.custo&&S.cash<r.custo){ V.alert({lvl:"mau",ti:"Sem dinheiro",tx:"O cofre não chega para este apoio.",snd:"no"}); return; }
  const precisa=r.polem||r.custo>=4e5||r.inv>=1e7||r.ult;
  if(precisa&&!V.maioria()){ const v=V.votar("cam",r.tags,r.titulo); V.showVote(v); if(!v.ok){ S.reqs=S.reqs.filter(q=>q.id!==id); S.acc.no++; S.mood-=1; V.news(`Vereação chumba: ${r.titulo}`,`${v.yes} a favor, ${v.no} contra.`,"bad"); V.save(); V.render(); return; } }
  S.reqs=S.reqs.filter(q=>q.id!==id);
  if(r.ult){ const b=S.biz.find(b=>b.id===r.ult); if(b) b.isento=S.t+36; S.mood-=1.5; S.cred-=1; V.news(`${r.quem} fica com isenção de derrama`,"A empresa fica 3 anos sem pagar derrama.",""); S.acc.ok++; V.sfx("ok"); V.save(); V.render(); return; }
  S.cash-=r.custo||0; S._fees=(S._fees||0)+r.fee; S.mood+=(r.glob||0)*.5; S.build.push(Object.assign({},r,{done:S.t+Math.max(1,r.obra)})); S.acc.ok++;
  V.news(`Aprovado: ${r.titulo}`,`${r.quem} · ${FREG[i].curto}. ${r.emp?r.emp+" empregos previstos. ":""}Licença: ${fm(r.fee)}.`,"good"); V.sfx("ok"); }
 else { S.reqs=S.reqs.filter(q=>q.id!==id); S.acc.no++; if(r.loc>0) S.loc[i]-=r.loc*.4; else S.loc[i]+=Math.abs(r.loc)*.4; if(r.emp>20) S.mood-=1;
  if(r.ult||r.threat){ const b=S.biz.find(b=>b.id===(r.ult||r.exp)); if(b&&V.R()<(r.threat||.5)){ const lost=Math.round(b.emp*rf(.08,.18)); b.emp-=lost; S.jobs-=lost; S.shock+=lost/100; V.alert({lvl:"mau",ti:`${b.nome} corta ${lost} postos de trabalho`,tx:"A empresa leva parte do investimento para fora do concelho.",snd:"bad"}); S.mood-=2; } else V.news(`${r.quem} aceita a recusa`,"A empresa fica, para já, sem mudanças.",""); }
  else V.news(`Rejeitado: ${r.titulo}`,`${r.quem} · ${FREG[i].curto}.`,""); V.sfx("no"); }
 V.save(); V.render(); };

/* ---------- obras ---------- */
V.allObras=()=>V.OBRAS.concat(V.REDES,V.BUILD||[]);
V.doneHas=(id,fi)=>S.done.some(d=>d.id===id&&(!fi||d.fi===fi))||S.obras.some(d=>d.id===id&&(!fi||d.fi===fi));
V.startObra=function(o,fi){ if(S.duod>S.t){ V.alert({lvl:"mau",ti:"Orçamento chumbado",tx:"Não podes lançar obras novas até haver orçamento aprovado.",snd:"no"}); return; }
 V.startPlace(Object.assign({},o,{w:5,h:4,flat:0.5,allow:[fi],cb:(f2,pos)=>V.startObraAt(o,f2,pos)})); };
V.startObraAt=function(o,fi,pos){ if(S.duod>S.t){ V.alert({lvl:"mau",ti:"Orçamento chumbado",tx:"Não podes lançar obras novas até haver orçamento aprovado.",snd:"no"}); return; }
 if(o.custo>=1e6&&!V.maioria()){ const v=V.votar("cam",o.tags,o.nome); V.showVote(v); if(!v.ok){ V.news(`Vereação chumba a obra: ${o.nome}`,`${v.yes} a favor, ${v.no} contra.`,"bad"); S.mood-=0.5; V.save(); V.render(); return; } }
 S.obras.push({id:o.id,fi,nome:o.nome,custo:o.custo,dur:o.dur,prr:o.prr||0,start:S.t,end:S.t+o.dur,pos,k:o.k});
 V.news(`Obra lançada: ${o.nome}`,`${FREG[FI[fi]].curto} · ${fm(o.custo)}${o.prr?" (fundos europeus pagam "+Math.round(o.prr*100)+"%)":""} · ${o.dur} meses.`,""); S.mood+=.5; V.sfx("build"); V.save(); V.render(); };
function finishObra(ob){ const o=V.allObras().find(x=>x.id===ob.id), i=FI[ob.fi];
 Object.entries(o.ef||{}).forEach(([k,v])=>S.svc[k]=cl(S.svc[k]+v,0,100));
 S.loc[i]+=o.loc||0; S.mood+=o.glob||0; if(o.pop) S.pop[i]+=o.pop; if(o.flag) S.flags[o.flag]=S.t;
 if(o.j){ S.jobs+=o.j; S.acc.jobs+=o.j; } if(o.renda) S.rendas=(S.rendas||0)+o.renda; if(o.hitCom){ S.loc[i]-=2; S.mood-=0.5; }
 if(o.est) S.est[i]=cl(S.est[i]+o.est,0,100); if(o.san) S.san[i]=cl(S.san[i]+o.san,0,100); if(o.etar) S.etar+=o.etar;
 S.done.push({id:ob.id,fi:ob.fi,pos:ob.pos,k:ob.k,t:S.t,nome:ob.nome,big:ob.big||null}); S.acc.obras++;
 V.alert({lvl:"bom",ti:`Inaugurada: ${ob.nome}`,tx:`${FREG[i].nome}. A população aprova.`,pos:ob.pos,snd:"done"}); }

/* ---------- ruas ---------- */
V.RUA_ACOES=[
 {k:"pav",nome:"Repavimentar",desc:"Alcatrão novo e marcações.",base:25000,dur:1,ef:{mob:.25},loc:1.5,fala:["Moradores","Finalmente, sem buracos!"]},
 {k:"pas",nome:"Passeios largos",desc:"Passeios de 2 metros dos dois lados.",base:32000,dur:2,ef:{seg:.25,mob:.15},loc:1.2,fala:["Mães com carrinhos","Já se anda em segurança."]},
 {k:"cic",nome:"Ciclovia",desc:"Faixa para bicicletas separada dos carros.",base:40000,dur:2,ef:{amb:.35,mob:.25},loc:.4,fala:["Comerciantes","Tiraram lugares de estacionamento."],jov:1},
 {k:"luz",nome:"Iluminação LED",desc:"Candeeiros novos, mais luz e menos gasto.",base:9000,dur:1,ef:{seg:.3,amb:.15},loc:.8,fala:["Moradores","À noite já não dá medo."]},
 {k:"arv",nome:"Plantar árvores",desc:"Árvores de sombra de espécies adequadas.",base:6000,dur:1,ef:{amb:.35},loc:.6,fala:["Vizinhos","As folhas vão entupir as caleiras."]},
 {k:"z30",nome:"Zona 30 e lombas",desc:"Velocidade máxima de 30 km/h.",base:5000,dur:1,ef:{seg:.35},loc:.8,fala:["Condutores","Agora demora-se mais a passar."]},
 {k:"ped",nome:"Rua pedonal",desc:"Só peões, com esplanadas.",base:65000,dur:3,ef:{cul:.4,mob:-.2},loc:.5,fala:["Lojistas","Ou ganhamos muito, ou perdemos tudo."],cid:1},
 {k:"san",nome:"Esgoto e águas pluviais",desc:"Coletor de esgoto e sarjetas novas.",base:36000,dur:2,ef:{amb:.2},loc:1.5,fala:["Moradores","Acabou o cheiro e as inundações."],san:1},
 {k:"est",nome:"Estacionamento organizado",desc:"Lugares marcados e cargas e descargas.",base:12000,dur:1,ef:{mob:.15},loc:.6,fala:["Comerciantes","Os clientes já conseguem parar."]},
 {k:"pass",nome:"Passadeiras elevadas",desc:"Passadeiras sobrelevadas e bem iluminadas.",base:6000,dur:1,ef:{seg:.3},loc:.7,fala:["Pais","Os carros abrandam à porta da escola."]},
];
V.ruaGrupo=function(i){ const r=window.RUAS[i]; return r[4]; };
V.ruaFreg=function(i){ const g=window.RUAS[i][4]; if(g&&g!=="cid") return g; const h=V.hash("f"+i); return g==="cid"?V.URB[h%3]:FREG[h%7].id; };
V.ruaBase=function(i){ const h=V.hash(window.RUAS[i][0]+i), g=window.RUAS[i][4]; const urb=g==="cid"||g==="vc"||g==="mac";
 return {pav:30+h%60, pas:urb?(h>>3)%3:((h>>3)%4===0?1:0), luz:(h>>5)%3===2?2:((h>>5)%3===0&&!urb?0:1), arv:(h>>7)%4===0?1:0, cic:0, z30:0, ped:0, san:urb?((h>>9)%6?1:0):((h>>9)%2), est:urb?(h>>11)%2:0, pass:(h>>13)%3===0?1:0, tam:1+(h>>15)%3}; };
V.rua=function(i){ return Object.assign(V.ruaBase(i),S.ruas[i]||{}); };
V.ruaObra=function(i,k){ const a=V.RUA_ACOES.find(x=>x.k===k), r=V.rua(i), custo=a.base*r.tam*(k==="pav"&&r.pav<40?1.3:1);
 if(S.cash<custo){ V.alert({lvl:"mau",ti:"Sem dinheiro",tx:"O cofre não chega para esta obra.",snd:"no"}); return false; }
 if(S.rw.some(w=>w.i===i)){ V.alert({lvl:"info",ti:"Rua em obras",tx:"Espera que acabe a obra que está a decorrer.",snd:"no"}); return false; }
 S.rw.push({i,k,custo,dur:a.dur,end:S.t+a.dur}); S.acc.ruas++; V.sfx("build");
 V.news(`Obra na ${window.RUAS[i][0]}`,`${a.nome}. ${fm(custo)}. Fica pronta em ${a.dur} ${a.dur>1?"meses":"mês"}.`,""); V.save(); V.render(); return true; };
function finishRua(w){ const a=V.RUA_ACOES.find(x=>x.k===w.k); const cur=S.ruas[w.i]||(S.ruas[w.i]={});
 if(w.k==="pav") cur.pav=96; else if(w.k==="pas") cur.pas=2; else if(w.k==="luz") cur.luz=2; else cur[w.k]=1;
 if(w.k==="cic"&&V.rua(w.i).est) { cur.est=0; }
 if(w.k==="est") cur.cic=0;
 const fi=FI[V.ruaFreg(w.i)]; Object.entries(a.ef).forEach(([k,v])=>S.svc[k]=cl(S.svc[k]+v,0,100)); S.loc[fi]+=a.loc; if(a.san) S.san[fi]=cl(S.san[fi]+0.6,0,100);
 V.news(`Concluída: ${a.nome.toLowerCase()} na ${window.RUAS[w.i][0]}`,`${a.fala[0]}: «${a.fala[1]}»`,"good"); }

/* ---------- leis ---------- */
V.proporLei=function(id){ const l=V.LEIS.find(x=>x.id===id); if(!V.maioria()){ const v=V.votar("cam",l.tags,l.nome); V.showVote(v); if(!v.ok){ V.news(`Vereação chumba a proposta: ${l.nome}`,`${v.yes} a favor, ${v.no} contra. Não segue para a Assembleia.`,"bad"); V.save(); V.render(); return; } }
 S.pend.push(id); V.news("Proposta aprovada em reunião de Câmara",`${l.nome} segue para a próxima sessão da Assembleia Municipal.`,""); V.sfx("ok"); V.save(); V.render(); };

/* ---------- esgotos: avarias ---------- */
V.etarLoad=()=>S.pop.reduce((a,p,i)=>a+p*S.san[i]/100,0)/17500*100*.82/(S.etar/100);
function incidents(){ FREG.forEach((f,i)=>{ if(S.inc.some(x=>x.fi===f.id)) return; const p=(100-S.est[i])/100*.045+(100-S.san[i])/100*.02;
  if(V.R()<p){ const tp=S.san[i]<60&&V.R()<.5?["Fossas a transbordar",`Em ${f.curto} há casas sem esgoto e as fossas transbordam.`,ri(3,6)*1e4]:pick([["Rotura num coletor de esgoto",`Esgoto a céu aberto numa rua de ${f.curto}.`,ri(4,9)*1e4],["Rotura na conduta de água",`${f.curto} ficou sem água em várias ruas.`,ri(2,6)*1e4],["Esgoto a correr para uma ribeira",`Descarga de esgoto numa ribeira que vai dar ao Caima, em ${f.curto}.`,ri(5,10)*1e4]]);
   const s=V.MAP.seat[f.id]; const pos=[s[0]+ri(-8,8),s[1]+ri(-8,8)]; S.inc.push({id:S.uid++,fi:f.id,nome:tp[0],txt:tp[1],custo:tp[2],since:S.t,pos}); S.acc.inc++; S.loc[i]-=1.5;
   V.alert({lvl:"urg",ti:tp[0],tx:tp[1],pos,act:["inc",S.uid-1],snd:"water"}); } });
 S.inc.forEach(x=>{ if(S.t-x.since>2) S.svc.amb-=.05; });
 const L=V.etarLoad(); if(L>100){ S.svc.amb-=(L-100)*.03; if(V.R()<.1) V.alert({lvl:"mau",ti:"Estação de tratamento no limite",tx:"Não consegue tratar todo o esgoto. Há descargas no Caima.",snd:"bad"}); } }
V.fixInc=function(id){ const x=S.inc.find(q=>q.id===id); if(!x) return; if(S.cash<x.custo){ V.alert({lvl:"mau",ti:"Sem dinheiro",tx:"O cofre não chega.",snd:"no"}); return; } S.cash-=x.custo; S.inc=S.inc.filter(q=>q.id!==id); const i=FI[x.fi]; S.loc[i]+=1; S.est[i]=cl(S.est[i]+4,0,100); V.news(`Reparado: ${x.nome}`,`${FREG[i].curto} · ${fm(x.custo)}.`,"good"); V.sfx("ok"); V.save(); V.render(); };

/* ---------- decisões (cenários) ---------- */
const CEN=window.CEN, CENI={}; CEN.forEach(c=>CENI[c[0]]=c);
const condFn={}; function condOk(c){ if(!c[7]) return true; try{ if(!condFn[c[0]]) condFn[c[0]]=new Function("H","return ("+c[7]+");"); return !!condFn[c[0]](V.H); }catch(e){ return false; } }
function resolveF(f){ if(f==="*") return pick(FREG).id; if(f==="u") return pick(V.URB); if(f==="r") return pick(V.RUR); if(f&&FI[f]!=null) return f; return null; }
function ruaPara(f){ if(!f) return null; const cand=[]; window.RUAS.forEach((r,i)=>{ if(r[4]===f) cand.push(i); }); return cand.length?pick(cand):null; }
V.fillTxt=function(s,d){ const fN=d.f?FREG[FI[d.f]].nome:"o concelho"; const rN=d.rua!=null?window.RUAS[d.rua][0]:(d.f?"uma rua de "+FREG[FI[d.f]].curto:"uma rua do concelho"); const e=d.emp?((S.biz.find(b=>b.id===d.emp)||{}).nome||"uma empresa"):"uma empresa"; const pN=d.par?V.pname(d.par):"PSD";
 return s.replace(/\{F\}/g,fN).replace(/\{R\}/g,rN).replace(/\{E\}/g,e).replace(/\{P\}/g,pN).replace(/\{N\}/g,String(d.n||ri(20,140))); };
V.scen=d=>d.dyn||CENI[d.sid];
V.genDec=function(sid,ctx){ let c; ctx=ctx||{}; let dyn=null;
 if(sid==="__esc"){ dyn=V.makeEsc(ctx); c=dyn; }
 else if(sid){ c=CENI[sid]; if(!c) return; }
 else { const pick2=V.drawFromDeck(S,(id,f)=>{ const cc=CENI[id]; return cc&&condOk(cc)&&(!V.mesOK||V.mesOK(cc,ym(S.t).m))&&!S.dec.some(d=>d.sid===id); }); if(!pick2) return; c=CENI[pick2.sid]; if(ctx.f===undefined) ctx.f=pick2.f; }
 const f=ctx.f!==undefined&&ctx.f!==null?ctx.f:(c[3]&&!["*","u","r"].includes(c[3])&&FI[c[3]]!=null?c[3]:(ctx.f===null?null:resolveF(c[3]))); const rua=ctx.rua!==undefined?ctx.rua:ruaPara(f); const emp=ctx.emp||(pick(big())||{}).id; const par=ctx.par||pick(V.OPP.filter(p=>(S.cam[p]||0)+(S.am[p]||0)>0).concat(["psd"]));
 const s=f?V.MAP.seat[f]:V.MAP.city; const pos=[s[0]+ri(-9,9),s[1]+ri(-9,9)];
 const d={uid:S.uid++,sid:c[0],f,rua,emp,par,n:ri(20,140),prazo:S.t+2,pos,cat:c[1]}; if(dyn){ d.dyn=dyn; d.lvl=ctx.lvl; d.orig=ctx.orig; } S.dec.push(d); S.used[c[0]]=S.t;
 const lvl=["fogo","esgotos"].includes(c[1])?"urg":"info";
 V.alert({lvl,ti:V.fillTxt(c[4],d),tx:"Decisão para tomar. Toca para ver as opções.",pos,act:["dec",d.uid],snd:c[1]==="fogo"?"fire":(lvl==="urg"?"alert":"news")}); };
V.decide=function(uid,oi){ const d=S.dec.find(x=>x.uid===uid); if(!d) return; const c=V.scen(d); const o=c[6][oi]; S.dec=S.dec.filter(x=>x!==d);
 d._esc=null; V.applyEff(o[2],d); S.acc.dec++; const ti=V.fillTxt(c[4],d), res=V.fillTxt(o[1],d);
 const L=d.lvl||0; let pe=d._esc; if(pe==null&&!d.dyn&&oi===c[6].length-1&&c[6].length>2) pe=0.6;
 if(pe&&L<V.escMax&&V.R()<pe){ S.fu.push({t:S.t+ri(1,3),sid:"__esc",f:d.f,rua:d.rua,emp:d.emp,par:d.par,lvl:L+1,orig:d.orig||ti}); }
 if(d.dyn&&L>=V.escMax&&oi===c[6].length-1){ S.mood-=4; S.cred=cl(S.cred-6,0,100); V.alert({lvl:"urg",ti:"Crise política",tx:"O caso deixou marcas profundas na confiança no executivo.",snd:"bad"}); }
 V.news(ti,`Decisão: ${V.fillTxt(o[0],d)}. ${res}`,/(-[\d])/.test(o[2].replace(/c-[\d.]+k?/g,""))&&!/\+/.test(o[2].replace(/c-[\d.]+k?/g,""))?"bad":"");
 V.sfx(oi===c[6].length-1?"page":"ok"); V.save(); V.render(); return res; };

/* ---------- eventos automáticos ---------- */
function autoEvents(){ if(V.R()>.12) return; const E=[
 ()=>{ const b=pick(big()); if(!b) return; const l=ri(20,60); b.emp-=l; S.jobs-=l; S.shock+=l/120; S.mood-=2; V.alert({lvl:"mau",ti:`${b.nome} anuncia lay-off`,tx:`Quebra de encomendas: ${l} pessoas afetadas.`,snd:"bad"}); },
 ()=>{ const v=ri(4,9)*1e5; S._fund=(S._fund||0)+v; V.alert({lvl:"bom",ti:"Fundos europeus aprovados",tx:`Uma candidatura da Câmara rende ${fm(v)}.`,snd:"coin"}); },
 ()=>{ const b=pick(big()); if(!b) return; const n=ri(15,40); b.emp+=n; S.jobs+=n; V.news(`${b.nome} contrata ${n} pessoas`,"Novas encomendas do estrangeiro.","good"); },
 ()=>{ if(!S.obras.length) return; const o=pick(S.obras); o.end+=3; S.mood-=1.5; V.alert({lvl:"mau",ti:`Obra atrasada: ${o.nome}`,tx:"O empreiteiro pede mais 3 meses.",snd:"bad"}); },
 ()=>{ if(S.debt>11e6){ S.mood-=4; V.alert({lvl:"mau",ti:"Tribunal de Contas aperta",tx:"Alerta sobre o nível de endividamento do município.",snd:"bad"}); } },
]; pick(E)(); }

/* ---------- Assembleia Municipal ---------- */
V.AM_MESES=[1,3,5,8,10];
V.session=function(){ const d=ym(S.t), it=[];
 if(d.m===3) it.push({k:"contas",nome:`Relatório e contas de ${d.y-1}`,tags:["divida"],base:S.cash>0?.15:-.2});
 if(d.m===10) it.push({k:"orc",nome:`Orçamento e Grandes Opções do Plano ${d.y+1}`,tags:["obra","divida"],base:(S.cash>2e6?.05:0)-(S.debt>12e6?.2:0)});
 S.pend.forEach(id=>{ const l=V.LEIS.find(x=>x.id===id); it.push({k:"lei",id,nome:l.nome,tags:l.tags,base:0}); });
 const res=[];
 it.forEach(x=>{ const v=V.votar("am",x.tags,x.nome); if(x.base&&!V.maioriaAM()){ /* ajuste fino pelo estado das contas */ if(x.base<0&&v.ok&&V.R()<-x.base){ v.ok=false; } }
  res.push(Object.assign({},x,{v}));
  if(x.k==="lei"){ S.leis[x.id]=v.ok?"ok":"chumb"; if(v.ok){ S.acc.leis++; S.mood+=.5; } else S.mood-=.8; }
  if(x.k==="orc"&&!v.ok){ S.duod=S.t+4; S.mood-=3; }
  if(x.k==="contas"&&!v.ok) S.mood-=2; });
 S.pend=[];
 const q=[]; const inc=S.inc[0]; if(inc) q.push(`Um deputado municipal pergunta quando vai ser resolvido: «${inc.nome}» em ${FREG[FI[inc.fi]].curto}.`);
 const low=FREG.map((f,i)=>[f,S.san[i]]).sort((a,b)=>a[1]-b[1])[0]; if(low[1]<60) q.push(`Deputados de ${low[0].curto} lembram que só ${Math.round(low[1])}% das casas têm esgoto.`);
 if(S.debt>10e6) q.push(`A bancada do ${pick(["CDS-PP","PSD","PS"])} critica a dívida de ${fm(S.debt)}.`);
 if(S.unemp>7.5) q.push(`Pergunta sobre o desemprego, que está em ${pc(S.unemp,1)}.`);
 if(S.acordo&&!S.acordo.roto&&!S.acordo.cumprido) q.push(`O ${V.pname(S.acordo.p)} lembra o acordo: ${S.acordo.txt.toLowerCase()}.`);
 if(!q.length) q.push("O período antes da ordem do dia decorre sem grandes polémicas.");
 const rep={t:S.t,res,q}; S.sessions.unshift(rep); if(S.sessions.length>40) S.sessions.pop();
 res.forEach(r=>V.news(`Assembleia Municipal: ${r.nome} ${r.v.ok?"aprovado":"chumbado"}`,`${r.v.yes} a favor, ${r.v.no} contra, ${r.v.ab} abstenções.`,r.v.ok?"good":"bad"));
 return rep; };

/* ---------- relatório anual ---------- */
function yearReport(y){ const r={y,...S.acc,cash:S.cash,debt:S.debt,appr:V.appr(),unemp:S.unemp,pop:popT(),biz:S.biz.length,svc:Object.assign({},S.svc),san:sanMed(),cred:S.cred,cam:Object.assign({},S.cam)}; S.reports.unshift(r); resetAcc(); V.news(`Relatório de gestão ${y} publicado`,"Está em Relatórios.",""); }

/* ---------- ciclo mensal ---------- */
V.tick=function(){ if(S.over||S.camp) return; S.t++; const d=ym(S.t);
 S.reqs.filter(r=>r.prazo<S.t).forEach(r=>{ S.reqs=S.reqs.filter(q=>q!==r); S.mood-=1; S.acc.no++; V.news(`Pedido caducou: ${r.titulo}`,"A Câmara não respondeu a tempo. Má imagem.","bad"); });
 S.dec.filter(x=>x.prazo<S.t).forEach(x=>{ const c=V.scen(x); const res=V.decide(x.uid,c[6].length-1); S.mood-=1; V.news("Sem resposta da Câmara",`${V.fillTxt(c[4],x)}: ficou a pior opção. ${res||""}`,"bad"); });
 S.build.filter(b=>b.done<=S.t).forEach(b=>{ S.build=S.build.filter(q=>q!==b); const i=FI[b.fi];
  if(b.exp){ const e=S.biz.find(x=>x.id===b.exp); if(e){ e.emp+=b.emp; e.lucro+=b.lucro; } } else { const p=V.MAP.freeSpot(b.fi,b.pos,5,4); S.biz.push({id:"n"+b.id,nome:b.quem,setor:b.setor,x:p[0],y:p[1],emp:b.emp,lucro:b.lucro,tipo:b.tipo,real:0,novo:1,fi:b.fi,t:S.t}); }
  S.jobs+=b.emp||0; S.acc.jobs+=b.emp||0; S.svc.amb=cl(S.svc.amb+(b.env||0),0,100); S.loc[i]+=b.loc||0; S.mood+=(b.glob||0)*.5; if(b.pop) S.pop[i]+=b.pop; if(b.renda) S.rendas=(S.rendas||0)+b.renda;
  Object.entries(b.svc||{}).forEach(([k,v])=>S.svc[k]=cl(S.svc[k]+v,0,100));
  if(b.hit){ const sm=S.biz.filter(x=>x.tipo==="loja"&&x.emp<20&&!x.real); for(let k=0;k<2&&sm.length;k++){ const v=sm.splice(ri(0,sm.length-1),1)[0]; S.biz=S.biz.filter(x=>x!==v); S.jobs-=v.emp; V.news(`Fecha: ${v.nome}`,"Não aguentou a concorrência do hipermercado.","bad"); } S.loc[i]-=1.5; }
  if(b.infra) S.est[i]=cl(S.est[i]+10,0,100);
  V.news(`Já funciona: ${b.quem}`,`${FREG[i].curto}${b.emp?" · "+b.emp+" empregos":""}.`,"good"); });
 V.finance(true);
 if(S.cash<0){ const L=Math.ceil(-S.cash/5e5)*5e5+3e5; S.debt+=L; S.cash+=L; S.mood-=5; S.cred-=3; V.alert({lvl:"urg",ti:"Cofre vazio: empréstimo de emergência",tx:`A Câmara pediu ${fm(L)} à banca para pagar salários e fornecedores.`,snd:"alert"}); }
 S.obras.filter(o=>o.end<=S.t).forEach(o=>{ S.obras=S.obras.filter(q=>q!==o); finishObra(o); });
 S.rw.filter(w=>w.end<=S.t).forEach(w=>{ S.rw=S.rw.filter(q=>q!==w); finishRua(w); });
 const lab=popT()*.47; S.shock*=.93; S.unemp=cl(S.unemp+((6.4+S.shock-35*S.jobs/lab)-S.unemp)*.15,2.8,20);
 Object.keys(S.svc).forEach(k=>S.svc[k]=cl(k==="amb"?S.svc.amb+(58-S.svc.amb)*.025:S.svc[k]-.08+((k==="sau"||k==="hab")?(S.social-1)*.05:0),0,100));
 V.LEIS.forEach(l=>{ if(!V.lawOn(l.id)) return; Object.entries(l.dr||{}).forEach(([k,v])=>S.svc[k]=cl(S.svc[k]+v,0,100)); if(l.popm) S.pop[1]+=l.popm; if(l.sanm) S.san=S.san.map(v=>cl(v+l.sanm,0,100)); if(l.cred) S.cred=cl(S.cred+l.cred,0,100); });
 S.est=S.est.map(v=>cl(v-.22,0,100));
 incidents(); autoEvents();
 S.fu.filter(f=>f.t<=S.t).forEach(f=>{ if(f.sid==="__esc"&&f.orig&&V.textoOK&&!V.textoOK(f.orig,ym(S.t).m)){ S.fu=S.fu.filter(q=>q!==f); return; } const cc=CENI[f.sid]; if(cc&&V.mesOK&&!V.mesOK(cc,ym(S.t).m)&&(f.adi=(f.adi||0)+1)<12){ f.t=S.t+1; return; } S.fu=S.fu.filter(q=>q!==f); if(f.sid==="__esc"||CENI[f.sid]) V.genDec(f.sid,f); });
 if(V.extraTick) V.extraTick(S);
 if(--S.nextDec<=0&&S.dec.length<3){ V.genDec(); S.nextDec=ri(1,2); }
 if(--S.nextReq<=0&&S.reqs.length<4){ V.genReq(); S.nextReq=ri(1,3)-(S.flags.zi!=null&&V.R()<.5?1:0)-(S.tax.derr<.5&&V.R()<.3?1:0); }
 S.mood*=.9; S.loc=S.loc.map(v=>v*.985); S.cred=cl(S.cred+(50-S.cred)*.01,0,100);
 S.fa=S.fa.map((v,i)=>cl(v+(V.target(i)-v)*.1+rf(-.5,.5),3,97));
 checkAcordo();
 const A=V.appr(); S.best=Math.max(S.best,A);
 S.hist.push({t:S.t,a:A,c:S.cash,u:S.unemp}); if(S.hist.length>240) S.hist.shift();
 if(d.m===0) yearReport(d.y-1);
 V.sfx("tick"); V.save(); V.render();
 if(d.m===6&&V.isElecYear(d.y)){ V.setPlay(false); V.Camp.start(); return; }
 if(V.AM_MESES.includes(d.m)){ const rep=V.session(); V.save(); V.render(); if(rep.res.length||(rep.pub&&rep.pub.length)||rep.mp||rep.debSP){ V.showSession(rep); } else V.alert({lvl:"info",ti:"Sessão da Assembleia Municipal",tx:"Sem votações. Vê em Vereação.",snd:"page"}); }
};

/* ---------- notícias ---------- */
V.news=function(ti,tx,c){ if(!S) return; S.news.unshift({t:S.t,ti,tx,c}); if(S.news.length>200) S.news.pop(); if(V.toast) V.toast(ti,c); };
/* ---------- gravação ---------- */
const KEY="vdc-presidente-v3";
V.save=function(){ if(!S||S.mode!=="solo") return; try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} };
V.load=function(){ try{ const j=localStorage.getItem(KEY); return j?JSON.parse(j):null; }catch(e){ return null; } };
V.wipe=function(){ try{ localStorage.removeItem(KEY); }catch(e){} };
})(window.V);
