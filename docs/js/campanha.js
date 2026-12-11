/* Campanha eleitoral, debates e noite eleitoral (usado no modo de um jogador e no multijogador) */
(function(V){
"use strict";
const {FREG,FI,ri,rf,pick,cl,fm,pc,esc} = V;
const SEGS=["ref","ope","agr","com","jov","fam"], SEGN={ref:"Reformados",ope:"Operários",agr:"Agricultores",com:"Comerciantes",jov:"Jovens",fam:"Famílias"};
V.SEGS=SEGS; V.SEGN=SEGN;
/* peso de cada grupo de eleitores por freguesia (idosos: INE 2021; restantes aproximados) */
const W={}; FREG.forEach(f=>{ const urb=V.URB.includes(f.id), id=V.IDOSOS[f.id]/100; const w={ref:id*1.1,agr:urb?0.05:0.22,ope:urb?0.28:0.2,com:urb?0.14:0.05,jov:urb?0.13:0.08,fam:urb?0.22:0.16}; const s=Object.values(w).reduce((a,b)=>a+b,0); Object.keys(w).forEach(k=>w[k]/=s); W[f.id]=w; }); V.SEGW=W;
/* promessas de campanha */
V.PROMS=[
 {id:"esg",txt:"Esgoto em todas as aldeias com mais de 50 casas",seg:"agr+3 ref+2",chk:S=>V.sanMed()>=S.start.san+8},
 {id:"creche",txt:"Creche municipal gratuita",seg:"fam+3 jov+1",chk:S=>S.done.some(d=>d.id==="creche")},
 {id:"imi",txt:"Baixar o IMI para o mínimo legal",seg:"fam+2 ref+2 com+1",chk:S=>S.tax.imi<=.30},
 {id:"medico",txt:"Médico de família para todos",seg:"ref+3 fam+1",chk:S=>S.done.some(d=>d.id==="usf")},
 {id:"ciclo",txt:"Ciclovia até às escolas",seg:"jov+3 fam+1",chk:S=>Object.values(S.ruas).some(r=>r.cic)},
 {id:"casas",txt:"Casas a preço acessível para jovens",seg:"jov+3 fam+2",chk:S=>S.done.some(d=>d.id==="hab")},
 {id:"transp",txt:"Transporte a pedido nas aldeias",seg:"ref+2 agr+2",chk:S=>S.done.some(d=>d.id==="transp")},
 {id:"zi",txt:"Ampliar a zona industrial",seg:"ope+3 com+1",chk:S=>S.done.some(d=>d.id==="zi")},
 {id:"divida",txt:"Não aumentar a dívida",seg:"ref+2 com+2",chk:S=>S.debt<=(S.debtAtElec||S.start.debt)},
 {id:"museu",txt:"Abrir o Museu dos Laticínios",seg:"jov+1 ref+1 com+1",chk:S=>S.done.some(d=>d.id==="museu")},
 {id:"variante",txt:"Tirar os camiões do centro",seg:"com+2 fam+2",chk:S=>S.done.some(d=>d.id==="variante")},
 {id:"bombeiros",txt:"Reforçar os bombeiros e a proteção da serra",seg:"agr+2 ref+2",chk:S=>S.done.some(d=>d.id==="bombeiros")},
];
/* acontecimentos de campanha */
V.CEV=[
 ["Pergunta difícil num café","Um senhor pergunta-te, à frente de todos, porque devia confiar em ti.",[["Responder com calma e números","Ganhas respeito.","ref+1 cred+1"],["Responder com uma piada","Uns riem-se, outros não.","jov+1 ref-1"]]],
 ["Vídeo teu a ajudar num acidente","Paraste para ajudar um motociclista caído. Alguém filmou.",[["Não comentar","O vídeo espalha-se sozinho.","mom+2"],["Partilhar o vídeo","Parece aproveitamento.","mom+0 cred-1"]]],
 ["Associação de comerciantes quer compromisso","Querem estacionamento gratuito no centro.",[["Prometer 1 hora grátis","Comerciantes contentes.","com+3"],["Dizer que vais estudar","Neutro.",""]]],
 ["Erro de português num cartaz","Um cartaz teu tem um erro e virou piada nas redes.",[["Corrigir e rir de ti próprio","Simpatia.","mom+1 jov+1"],["Apagar e não falar nisso","Continua a circular.","mom-1"]]],
 ["Convite para um programa de rádio de humor","Querem que vás a um programa de humor.",[["Ir","Os jovens gostam, os mais velhos nem tanto.","jov+2 ref-1"],["Não ir","Nada muda.",""]]],
 ["Antigo autarca apoia-te","Um antigo presidente de junta muito respeitado declara apoio.",[["Aparecer com ele em público","Reforça nas aldeias.","agr+2 ref+2"],["Agradecer em privado","Discreto.","ref+1"]]],
 ["Cães atacam ovelhas durante a campanha","Os pastores de uma aldeia pedem que os candidatos digam o que fazem.",[["Ir lá e propor solução","Pastores contentes.","agr+3"],["Mandar uma nota","Fraco.","agr-1"]]],
 ["Fake news sobre impostos","Circula que vais subir o IMI. É mentira.",[["Desmentir com um vídeo claro","Resolve.","mom+1"],["Ignorar","Alguns acreditam.","fam-2 ref-1"]]],
 ["Debate improvisado na feira","Outro candidato desafia-te para discutir ali na feira.",[["Aceitar","Corre bem se estiveres preparado.","mom+1 com+1"],["Recusar educadamente","Parece fuga.","mom-1"]]],
 ["Empresa local oferece carrinhas","Uma empresa oferece carrinhas para a campanha.",[["Aceitar e declarar","Mais alcance.","all+1"],["Recusar","Evitas suspeitas.","cred+2"]]],
 ["Pedido de ajuda de uma família","Uma família pede ajuda urgente por causa de uma casa a cair.",[["Ajudar sem câmaras","Sabe-se depois e cai bem.","ref+2 fam+1"],["Prometer tratar quando ganhares","Parece eleitoralismo.","fam-1"]]],
 ["Chuva no dia do comício","O comício no centro está ameaçado pela chuva.",[["Mudar para um pavilhão","Custa dinheiro, salva o comício.","fund-2000 mom+1"],["Fazer à chuva","Épico ou desastre.","mom+0"]]],
 ["Jornal nacional faz reportagem","Um jornal nacional vem ver as eleições no interior.",[["Mostrar as aldeias e os problemas","Boa imagem.","mom+2 agr+1"],["Falar só de política nacional","Os locais não gostam.","agr-1 ref-1"]]],
 ["Sindicato pede reunião","O sindicato dos trabalhadores municipais quer saber o que propões.",[["Reunir e ouvir","Trabalhadores contentes.","ope+2"],["Não ir","Ficam desconfiados.","ope-2"]]],
 ["Jovens pedem debate online","Um grupo de jovens organiza um debate em direto.",[["Participar","Os jovens gostam.","jov+3"],["Não participar","Perdes a oportunidade.","jov-1"]]],

 ["Gafe num vídeo","Um vídeo teu a confundir o nome de uma freguesia circula nas redes.",[["Rir de ti próprio e pedir desculpa","Ganhas simpatia.","mom+1"],["Dizer que o vídeo foi cortado","Ninguém acredita.","mom-3 cred-2"]]],
 ["Apoio de uma figura local","Um antigo presidente de uma IPSS quer aparecer contigo num comício.",[["Aceitar","Os reformados gostam.","ref+2 mom+1"],["Recusar educadamente","Neutro.",""]]],
 ["Chuva estraga a arruada","Choveu a cântaros. Quase ninguém veio.",[["Fazer porta a porta de guarda-chuva","Quem te vê respeita.","agr+1 ref+1"],["Cancelar","Poupas energia.",""]]],
 ["Cartazes vandalizados","Os teus cartazes foram rasgados em várias freguesias.",[["Queixa à GNR e repor","Custa dinheiro.","fund-3000 mom+1"],["Publicar fotografias e pedir civismo","Ganhas simpatia.","mom+1"]]],
 ["Pedido de entrevista num jornal","Um jornal regional quer uma entrevista longa.",[["Aceitar e falar de propostas","Boa imagem.","mom+1 fam+1"],["Aceitar e atacar adversários","Divide opiniões.","mom+0 cred-1"]]],
 ["Empresário oferece donativo","Um empresário oferece 10 mil euros à campanha.",[["Aceitar dentro da lei e declarar","Dinheiro útil.","fund+10000"],["Recusar para evitar suspeitas","Ganha credibilidade.","cred+2"]]],
 ["Sondagem dá-te em queda","Uma sondagem põe-te 4 pontos abaixo do previsto.",[["Mudar a estratégia para as freguesias rurais","Foco.","agr+2 ref+1"],["Ignorar sondagens","Segues o plano.",""]]],
 ["Festa popular cheia","A festa de uma freguesia junta milhares de pessoas.",[["Ir e falar com toda a gente","Muitos apertos de mão.","ref+1 agr+1 com+1"],["Mandar um candidato da lista","Menos impacto.","ref+0"]]],
 ["Notícia sobre a tua vida pessoal","Um blogue anónimo publica rumores sobre ti.",[["Ignorar","O rumor morre sozinho.","mom-1"],["Responder com firmeza","Ganhas simpatia, mas dás palco.","mom+0 cred+1"]]],
 ["Debate sobre esgotos numa aldeia","Moradores de uma aldeia sem esgoto convidam os candidatos.",[["Ir e apresentar calendário","Saíste bem.","agr+2 ref+1"],["Faltar","A cadeira vazia fica na fotografia.","agr-2 mom-1"]]],
 ["Jovens organizam concerto","Uma associação juvenil convida-te para um concerto.",[["Ir e ficar até ao fim","Os jovens gostam.","jov+3"],["Ir só cumprimentar","Simpático.","jov+1"]]],
 ["Visita de um líder nacional","O líder nacional do partido mais próximo de ti oferece-se para vir.",[["Aceitar","Atrai televisão.","mom+2 jov-1"],["Recusar: a campanha é local","Os eleitores gostam da independência.","cred+2"]]],
 ["Erro num folheto","O teu folheto tem um número errado sobre a dívida.",[["Corrigir em público","Honesto.","cred+1 mom-1"],["Não dizer nada","Um adversário aponta o erro.","cred-3 mom-2"]]],
 ["Mercado de sábado","É dia de mercado no centro.",[["Passar a manhã no mercado","Comerciantes e reformados contentes.","com+2 ref+2"],["Ficar a preparar o debate","Ganhas preparação.","deb+2"]]],
 ["Trabalhadores à porta da fábrica","Turno da manhã a entrar na fábrica às 6h.",[["Ir distribuir café e conversar","Operários gostam.","ope+3"],["Dormir","Nada.",""]]],
 ["Associação de pais faz perguntas","A associação de pais quer respostas sobre escolas.",[["Responder com propostas concretas","Famílias contentes.","fam+3"],["Respostas vagas","Ninguém fica convencido.","fam-1"]]],
 ["Incêndio pequeno durante a campanha","Um fogo numa freguesia rural.",[["Suspender a campanha nesse dia e ir apoiar","Respeito.","agr+2 ref+1 mom+1"],["Continuar a campanha","Parece insensível.","agr-2 mom-1"]]],
 ["Grupo de agricultores pede compromisso","Pedem apoio para o gasóleo agrícola.",[["Prometer apoio","Agricultores contentes.","agr+3"],["Dizer que não há dinheiro","Honesto.","agr-1 cred+1"]]],
 ["Página falsa com o teu nome","Alguém criou uma página falsa a fazer promessas em teu nome.",[["Denunciar e avisar","Resolve.","mom+0"],["Ignorar","Algumas pessoas acreditam.","mom-2"]]],
 ["Convite para caminhada na Serra da Freita","Uma associação de montanha convida os candidatos.",[["Ir","Imagem saudável.","jov+1 fam+1"],["Não ir","Nada.",""]]],
];
/* ---------- motor de corrida ---------- */
V.Race={
 create(parties,opts){ opts=opts||{}; const race={sem:1,total:12,debW:[4,8,12],parties:[],used:[],log:[],solo:!!opts.solo,coal:false};
  parties.forEach(p=>{ const P={id:p.id,nome:p.nome,sigla:p.sigla,cor:p.cor,ideo:p.ideo,human:!!p.human,ai:!p.human,base:{},esf:{},seg:{},mom:0,fundos:p.fundos||20000,deb:[],prom:[],real:p.real||null,actsDone:0};
   FREG.forEach(f=>{ P.esf[f.id]=0; P.base[f.id]=p.base?p.base[f.id]:15; }); SEGS.forEach(s=>P.seg[s]=0); race.parties.push(P); });
  return race; },
 /* base de partidos reais: média dos resultados de 2025 na câmara e na junta de cada freguesia */
 realBase(p,scale){ const b={}; FREG.forEach(f=>{ const j=V.R2025.juntas[f.id][p]||0.5, c=V.R2025.camara[p]||0.5; b[f.id]=(j*0.5+c*0.5)*scale; }); return b; },
 newBase(ideo){ const b={}; FREG.forEach(f=>{ const rural=V.RUR.includes(f.id); b[f.id]=13+(rural?(ideo-2.8)*1.2:(2.8-ideo)*0.6); }); return b; },
 score(race,P,fid){ let s=P.base[fid]+P.esf[fid]*0.55+P.mom; const w=W[fid]; SEGS.forEach(k=>s+=P.seg[k]*w[k]*4.2);
  if(race.solo&&P.id==="us"){ const S=V.getS(), i=FI[fid]; s=(race.estreia?P.base[fid]:S.fa[i]*0.5)+P.esf[fid]*0.55+P.mom+(S.cred-50)*0.12; SEGS.forEach(k=>s+=P.seg[k]*w[k]*4.2); }
  return Math.max(0.5,s); },
 shares(race,fid){ const sc=race.parties.map(P=>V.Race.score(race,P,fid)); const t=sc.reduce((a,b)=>a+b,0); return sc.map(x=>x/t); },
 poll(race){ const tot=race.parties.map(()=>0); let pop=0; FREG.forEach(f=>{ const sh=V.Race.shares(race,f.id), p=f.pop; sh.forEach((x,i)=>tot[i]+=x*p); pop+=p; }); return tot.map(x=>x/pop); },
 ACTS:[
  {k:"arruada",nome:"Arruada",desc:"Desfile com música numa freguesia.",custo:3000,fr:1,ef:"esf+5"},
  {k:"porta",nome:"Porta a porta",desc:"Bater às portas de uma freguesia.",custo:800,fr:1,ef:"esf+3.5"},
  {k:"comicio",nome:"Comício no centro",desc:"Palco, discursos e música.",custo:12000,ef:"all+1.5 mom+1.5"},
  {k:"cartazes",nome:"Cartazes",desc:"Cartazes em todo o concelho.",custo:7000,ef:"all+1"},
  {k:"redes",nome:"Redes sociais",desc:"Vídeos curtos e publicidade online.",custo:2500,ef:"jov+2.5 fam+1"},
  {k:"fabrica",nome:"Porta da fábrica",desc:"Falar com operários à entrada do turno.",custo:500,ef:"ope+3"},
  {k:"feira",nome:"Feiras e mercados",desc:"Manhã no mercado.",custo:1000,ef:"com+2 ref+2 agr+1"},
  {k:"lar",nome:"Visita a lares e centros de dia",desc:"Conversar com idosos e cuidadores.",custo:300,ef:"ref+3 fam+1"},
  {k:"agricultores",nome:"Reunião com agricultores",desc:"Numa cooperativa ou adega.",custo:500,ef:"agr+3"},
  {k:"escolas",nome:"Encontro com pais",desc:"Associações de pais e escolas.",custo:500,ef:"fam+3 jov+1"},
  {k:"promessa",nome:"Fazer uma promessa",desc:"Ganha votos, mas fica registada.",custo:0,pr:1,ef:""},
  {k:"ataque",nome:"Atacar um adversário",desc:"Pode resultar ou virar-se contra ti.",custo:0,at:1,ef:""},
  {k:"fundos",nome:"Angariar fundos",desc:"Jantar de apoiantes.",custo:0,ef:"fund+12000"},
  {k:"preparar",nome:"Preparar o próximo debate",desc:"Estudar números e respostas.",custo:0,ef:"deb+3"},
  {k:"caravana",nome:"Caravana automóvel",desc:"Carros com bandeiras a percorrer uma freguesia.",custo:2500,fr:1,ef:"esf+4 jov+1"},
  {k:"jantar",nome:"Jantar-comício",desc:"Jantar num restaurante da freguesia, com discurso.",custo:6000,fr:1,ef:"esf+3 ref+1 mom+1"},
  {k:"aldeias",nome:"Volta às aldeias",desc:"Um dia inteiro de carro, lugar a lugar.",custo:1200,fr:1,ef:"esf+3 agr+2"},
  {k:"missa",nome:"Adro da igreja ao domingo",desc:"Cumprimentar as pessoas à saída da missa.",custo:0,fr:1,ef:"esf+2 ref+2"},
  {k:"clube",nome:"Jogo do clube da terra",desc:"Ver o jogo na bancada com os adeptos.",custo:300,fr:1,ef:"esf+2 jov+1 ope+1"},
  {k:"radio",nome:"Entrevista na rádio local",desc:"Meia hora em direto: corre bem ou mal.",custo:0,ef:"ref+1.5 agr+1 mom+0.5"},
  {k:"videos",nome:"Vídeos nas aldeias",desc:"Vídeos curtos com moradores de cada lugar.",custo:1500,ef:"jov+3 fam+0.5"},
  {k:"outdoor",nome:"Outdoor gigante",desc:"Na entrada da cidade, junto à estrada nacional.",custo:9000,ef:"all+1 mom+1"},
  {k:"brindes",nome:"Bonés, sacos e canetas",desc:"Brindes com o logótipo do partido.",custo:3000,ef:"all+0.6"},
  {k:"empresarios",nome:"Almoço com empresários",desc:"Ouvir quem dá emprego no concelho.",custo:1000,ef:"com+3 ope+0.5"},
  {k:"bombeiros",nome:"Visita aos bombeiros",desc:"Conhecer o quartel e as viaturas.",custo:0,ef:"ref+1 agr+1 mom+0.5"},
  {k:"secundaria",nome:"Debate na escola secundária",desc:"Perguntas dos alunos de 17 e 18 anos.",custo:0,ef:"jov+2.5 fam+1"},
  {k:"sondagem",nome:"Encomendar uma sondagem",desc:"Saber onde estás forte e fraco.",custo:4000,ef:"deb+1 mom+0.5"},
  {k:"voluntarios",nome:"Recrutar voluntários",desc:"Mais gente para distribuir folhetos.",custo:0,ef:"all+0.5 mom+0.5"},
  {k:"feiras_gado",nome:"Feira de gado e produtos da terra",desc:"Falar de leite, javalis e caminhos.",custo:400,ef:"agr+3 ref+1"},
  {k:"ginasio",nome:"Manhã num ginásio e numa corrida",desc:"Imagem de energia.",custo:200,ef:"jov+1.5 fam+0.5"},
 ],
 applyTokens(race,P,str,fid){ if(!str) return; str.split(/\s+/).forEach(t=>{ const m=t.match(/^([a-z]+)([+-][\d.]+)$/); if(!m) return; const k=m[1],v=parseFloat(m[2]);
  if(SEGS.includes(k)) P.seg[k]+=v; else if(k==="mom") P.mom+=v; else if(k==="esf"&&fid) P.esf[fid]+=v*(V.RUR.includes(fid)?1.15:1); else if(k==="all") FREG.forEach(f=>P.esf[f.id]+=v); else if(k==="fund") P.fundos+=v; else if(k==="deb") P.prep=(P.prep||0)+v; else if(k==="cred"&&race.solo&&P.id==="us"){ const S=V.getS(); S.cred=cl(S.cred+v,0,100); } }); },
 act(race,pi,a,arg){ const P=race.parties[pi]; const A=V.Race.ACTS.find(x=>x.k===a); if(!A) return ""; if(P.fundos<A.custo) return "Sem fundos.";
  P.fundos-=A.custo; P.actsDone++;
  if(A.pr){ const pr=V.PROMS.find(x=>x.id===arg); if(!pr||P.prom.includes(arg)) return ""; P.prom.push(arg); let eff=pr.seg; if(race.solo&&P.id==="us"&&V.getS().cred<40) eff=eff.replace(/\+(\d)/g,(m,d)=>"+"+(d/2)); V.Race.applyTokens(race,P,eff); return `${P.sigla} promete: ${pr.txt}.`; }
  if(A.at){ const T=race.parties[arg]; if(!T||T===P) return ""; if(V.R()<0.32){ P.mom-=2; return `${P.sigla} ataca o ${T.sigla}, mas o ataque vira-se contra si.`; } T.mom-=2; P.mom+=0.5; return `${P.sigla} ataca o ${T.sigla}. O ataque pega.`; }
  V.Race.applyTokens(race,P,A.ef,arg); return `${P.sigla}: ${A.nome.toLowerCase()}${arg&&FI[arg]!=null?" em "+FREG[FI[arg]].curto:""}.`; },
 aiTurn(race,pi){ const P=race.parties[pi]; const big=FREG.reduce((a,f)=>a+P.base[f.id],0)/7>20; for(let n=0;n<(big?3:2);n++){ const opts=V.Race.ACTS.filter(a=>a.custo<=P.fundos&&!a.pr&&!a.at&&a.k!=="preparar"); let A=pick(opts); if(P.fundos<5000&&V.R()<.6) A=V.Race.ACTS.find(a=>a.k==="fundos");
   let arg=null; if(A.fr){ const fs=FREG.slice().sort((a,b)=>(P.base[b.id]-P.base[a.id])+rf(-8,8)); arg=fs[0].id; } V.Race.act(race,pi,A.k,arg); } P.mom+=rf(-0.6,0.6); },
 weekEnd(race){ race.parties.forEach(P=>{ P.mom*=0.92; FREG.forEach(f=>P.esf[f.id]*=0.97); P.fundos+=race.solo&&P.id==="us"?1500+Math.max(0,V.appr()-45)*150:1800; }); race.sem++; },
 debateQs(race,n){ const pool=window.DEB.filter(q=>!race.used.includes(q[0])&&q[0]!=="d_ultima"&&!(window.DEB_ATAQUE_GOVERNO||[]).includes(q[0])&&!((race.estreia||!race.solo)&&q[0]==="d_promessas")); const out=[]; while(out.length<n&&pool.length){ const q=pool.splice(ri(0,pool.length-1),1)[0]; out.push(q); race.used.push(q[0]); } return out; },
 checkClaim(c){ if(!c) return null; const S=V.getS(); if(!S||S.mode!=="solo") return false; if(S.estreia) return null;
  const m={div:()=>S.debt<S.start.debt*0.97,emp:()=>S.unemp<S.start.unemp-0.2,obra:()=>S.done.length>=3,esg:()=>V.sanMed()>S.start.san+2,imp:()=>S.tax.imi<S.start.imi||S.tax.irs<S.start.irs||S.tax.derr<S.start.derr,sau:()=>S.svc.sau>S.start.svc.sau+2,seg:()=>S.svc.seg>S.start.svc.seg+2,cul:()=>S.svc.cul>55,pro:()=>{ const p=S.promessas.filter(x=>x.mand===S.mand-1); return p.length===0?S.mand>1:p.filter(x=>x.ok).length>=p.length*0.6; }};
  return m[c]?m[c]():false; },
 answerScore(race,P,ans){ let sc=0; const tot={}; FREG.forEach(f=>{ const w=W[f.id]; ans[1].split(/\s+/).forEach(t=>{ const m=t.match(/^([a-z]+)([+-][\d.]+)$/); if(m&&w[m[1]]!=null) sc+=parseFloat(m[2])*w[m[1]]*f.pop/21269; }); }); return sc*3+(P.prep?Math.min(3,P.prep)*0.3:0); },
 results(race){ const per={}; const tot=race.parties.map(()=>0); let votT=0,ins=0;
  FREG.forEach(f=>{ const pop=V.getS()&&V.getS().pop?V.getS().pop[FI[f.id]]:f.pop; const insc=Math.round(pop*0.95); const mob=race.parties.reduce((a,P)=>a+P.esf[f.id],0); const turn=cl(0.6+mob/400+rf(-0.03,0.03),0.5,0.78);
   const v=Math.round(insc*turn), bn=Math.round(v*0.034); const val=v-bn; const sh=V.Race.shares(race,f.id).map(x=>x*rf(0.96,1.04)); const st=sh.reduce((a,b)=>a+b,0);
   const votes=sh.map(x=>Math.round(val*x/st)); per[f.id]={insc,v,bn,votes,win:votes.indexOf(Math.max(...votes))}; votes.forEach((x,i)=>tot[i]+=x); votT+=v; ins+=insc; });
  const valT=tot.reduce((a,b)=>a+b,0); const cam=V.dhondt(tot,7), am=V.dhondt(tot,21); const jun=race.parties.map(()=>0); FREG.forEach(f=>jun[per[f.id].win]++);
  const win=tot.indexOf(Math.max(...tot)); return {per,tot,valT,cam,am,jun,win,ins,votT}; }
};

/* ---------- campanha no modo de um jogador ---------- */
const C=V.Camp={race:null,picks:[]};
C.start=function(){ const S=V.getS(); const est=!!S.estreia; const y=est?2025:V.ym(S.t).y; S.debtAtElec=S.debtAtElec||S.start.debt;
 const coal=!est&&V.R()<[0.1,0.3,0.5][S.dif];
 const parts=[{id:"us",nome:S.par.nome,sigla:S.par.sigla,cor:S.par.cor,ideo:S.par.ideo,human:true,fundos:S.fundos+15000}];
 if(est){ const nb=V.Race.newBase(S.par.ideo); parts[0].base={}; FREG.forEach(f=>parts[0].base[f.id]=nb[f.id]+[10,5.5,4][S.dif]); parts[0].fundos=30000; }
 const scale=est?0.74+[-0.08,0,0.05][S.dif]:0.78+Math.min(0.12,(S.mand-1)*0.04)+[-0.08,0,0.06][S.dif];
 if(coal){ const b={}; const a=V.Race.realBase("psd",scale),c=V.Race.realBase("cds",scale); FREG.forEach(f=>b[f.id]=(a[f.id]+c[f.id])*0.85); parts.push({id:"ad",nome:"Coligação PSD/CDS-PP",sigla:"PSD/CDS",cor:"#f28a2b",ideo:3.8,base:b,fundos:40000,real:"ad"}); }
 else { parts.push({id:"cds",nome:"CDS-PP",sigla:"CDS-PP",cor:V.PART.cds.cor,ideo:4,base:V.Race.realBase("cds",scale),fundos:25000,real:"cds"}); parts.push({id:"psd",nome:"PSD",sigla:"PSD",cor:V.PART.psd.cor,ideo:3.5,base:V.Race.realBase("psd",scale),fundos:25000,real:"psd"}); }
 parts.push({id:"ps",nome:"PS",sigla:"PS",cor:V.PART.ps.cor,ideo:2,base:V.Race.realBase("ps",scale),fundos:12000,real:"ps"});
 parts.push({id:"ch",nome:"Chega",sigla:"Chega",cor:V.PART.ch.cor,ideo:5,base:V.Race.realBase("ch",scale*1.15),fundos:10000,real:"ch"});
 parts.push({id:"cdu",nome:"CDU",sigla:"CDU",cor:V.PART.cdu.cor,ideo:0.5,base:V.Race.realBase("cdu",scale),fundos:4000,real:"cdu"});
 C.race=V.Race.create(parts,{solo:true}); C.race.coal=coal; C.race.estreia=est; S.camp={y,on:1};
 V.sfx("alert"); V.vibrar([80,60,80]);
 V.ov(`<h1>Campanha eleitoral ${y}</h1>${est?`<p>Julho de 2025. O ${esc(S.par.nome)} é um partido novo e ninguém te conhece. As eleições autárquicas são a 12 de outubro. O CDS-PP governa Vale de Cambra há anos e o PSD quer a Câmara. Para chegares a presidente tens de ser o mais votado. Tens <b>12 semanas</b> de campanha e <b>3 debates</b>.</p>`:`<p>Chegou julho. As eleições autárquicas são no início de outubro. Tens <b>12 semanas</b> de campanha e <b>3 debates</b>.</p>`}
 ${coal?`<div class="card warn"><h3>PSD e CDS-PP juntam-se</h3><p>Os dois maiores partidos da oposição anunciam uma coligação contra ti. Vai ser muito difícil.</p></div>`:""}
 <p>Cada semana escolhes 2 ações. O dinheiro da campanha é do partido, não da Câmara.</p>
 ${coal?"":`<h2>Coligação pré-eleitoral</h2><p class="sub">Podes concorrer sozinho ou juntar-te a um partido com quem te dês bem.</p><div class="btns col" id="coalb"><button class="btn y" data-coal="">Concorrer sozinho</button>${["cds","psd","ps","ch","cdu"].filter(p=>S.rel[p]>=50).map(p=>`<button class="btn" data-coal="${p}">Coligação com o ${V.PART[p].nome} (relação ${Math.round(S.rel[p])})</button>`).join("")}</div>`}
 <div class="card">${V.facts(est?[["Fundos do partido",fm(C.race.parties[0].fundos)],["Quem governa","CDS-PP"],["Notoriedade do teu partido","baixa"]]:[["Fundos do partido",fm(C.race.parties[0].fundos)],["Aprovação do executivo",Math.round(V.appr())+"%"],["Credibilidade",Math.round(S.cred)+"/100"],["Mandatos",S.mand]])}</div>
 <div class="btns"><button class="btn y" id="cgo">Começar a campanha</button></div>`);
 V.$$("[data-coal]").forEach(b=>b.onclick=()=>{ V.$$("[data-coal]").forEach(x=>x.classList.remove("y")); b.classList.add("y"); C.coalP=b.dataset.coal; V.sfx("click"); }); C.coalP="";
 V.$("#cgo").onclick=()=>{ V.sfx("click"); if(C.coalP){ const p=C.coalP; const i=C.race.parties.findIndex(Q=>Q.id===p); if(i>0){ const Q=C.race.parties[i]; const me=C.race.parties[0]; FREG.forEach(f=>{ me.esf[f.id]+=Q.base[f.id]*0.75; }); me.sigla=S.par.sigla+"/"+V.PART[p].nome; me.coal=p; C.race.parties.splice(i,1); S.rel[p]=cl(S.rel[p]+10,0,100); V.news("Coligação pré-eleitoral",`${S.par.sigla} e ${V.PART[p].nome} concorrem juntos.`,"good"); } } C.week(); }; };
C.week=function(){ const race=C.race, P=race.parties[0]; C.picks=[]; const S=V.getS();
 const poll=V.Race.poll(race); const showPoll=race.sem===1||race.sem%3===0;
 const acts=V.Race.ACTS.map(a=>{ const dis=P.fundos<a.custo||(a.pr&&P.prom.length>=5); return `<button class="acard" data-a="${a.k}" ${dis?"disabled":""}><b>${a.nome}</b><span>${a.desc}</span><i>${a.custo?fm(a.custo):"grátis"}</i></button>`; }).join("");
 V.ov(`<h1>Campanha: semana ${race.sem} de 12</h1>
 <div class="row2"><div class="card">${V.facts([["Fundos",fm(P.fundos)],["Próximo debate","semana "+(race.debW.find(w=>w>=race.sem)||"-")],["Promessas feitas",P.prom.length+" de 5"]])}</div>
 <div class="card"><h3>${showPoll?"Sondagem desta semana":"Última sondagem"}</h3>${(showPoll?(C.lastPoll=poll):C.lastPoll||poll).map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]).map(([v,i])=>{ const Q=race.parties[i]; return `<div class="pbar"><span>${esc(Q.sigla)}</span><span class="bar2"><i style="width:${v*100}%;background:${Q.cor}"></i></span><b>${pc(v*100)}</b></div>`; }).join("")}<div class="note">Margem de erro ±4 pontos.</div></div></div>
 <h2>Escolhe 2 ações (<span id="npk">0</span>/2)</h2><div class="agrid">${acts}</div>
 <div id="aopt"></div><div id="alist" class="note"></div>
 <div class="btns"><button class="btn y" id="cnext" disabled>Avançar semana</button></div>`);
 V.$$(".acard").forEach(b=>b.onclick=()=>C.pickAct(b.dataset.a));
 V.$("#cnext").onclick=()=>C.endWeek(); };
C.pickAct=function(k){ if(C.picks.length>=2) return; V.sfx("click"); const A=V.Race.ACTS.find(a=>a.k===k); const box=V.$("#aopt"); const race=C.race;
 const done=arg=>{ C.picks.push([k,arg]); const msg=V.Race.act(race,0,k,arg); V.$("#npk").textContent=C.picks.length; V.$("#alist").innerHTML+=esc(msg)+"<br>"; box.innerHTML=""; if(C.picks.length>=2){ V.$$(".acard").forEach(b=>b.disabled=true); V.$("#cnext").disabled=false; } else { const P=race.parties[0]; V.$$(".acard").forEach(b=>{ const a=V.Race.ACTS.find(x=>x.k===b.dataset.a); b.disabled=P.fundos<a.custo||(a.pr&&P.prom.length>=5); }); } V.sfx("coin"); };
 if(A.fr){ box.innerHTML=`<div class="card"><h3>${A.nome}: em que freguesia?</h3><div class="btns">${FREG.map(f=>`<button class="btn" data-f="${f.id}">${f.curto}</button>`).join("")}</div></div>`; box.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>done(b.dataset.f)); return; }
 if(A.pr){ const P=race.parties[0]; box.innerHTML=`<div class="card"><h3>Que promessa?</h3><p class="note">Fica registada. Daqui a 4 anos vão perguntar se cumpriste.</p>${V.PROMS.filter(p=>!P.prom.includes(p.id)).map(p=>`<button class="btn wide" data-p="${p.id}">${esc(p.txt)}</button>`).join("")}</div>`; box.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>done(b.dataset.p)); return; }
 if(A.at){ box.innerHTML=`<div class="card"><h3>Atacar quem?</h3><div class="btns">${race.parties.slice(1).map((Q,i)=>`<button class="btn" data-t="${i+1}">${esc(Q.sigla)}</button>`).join("")}</div></div>`; box.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>done(+b.dataset.t)); return; }
 done(null); };
C.endWeek=function(){ const race=C.race; V.sfx("page"); for(let i=1;i<race.parties.length;i++) V.Race.aiTurn(race,i);
 const S=V.getS(); C.picks.forEach(p=>{ if(p[0]==="promessa") S.promessas.push({id:p[1],mand:S.mand,ok:false,txt:V.PROMS.find(x=>x.id===p[1]).txt}); });
 const isDeb=race.debW.includes(race.sem);
 const ev=V.R()<0.75?pick(V.CEV):null;
 const after=()=>{ V.Race.weekEnd(race); if(race.sem>race.total) C.night(); else C.week(); };
 const next=()=>{ if(isDeb) C.debate(race.debW.indexOf(race.sem)+1,after); else after(); };
 if(ev){ V.ov(`<h1>${esc(ev[0])}</h1><p>${esc(ev[1])}</p><div class="btns col">${ev[2].map((o,i)=>`<button class="btn" data-o="${i}">${esc(o[0])}</button>`).join("")}</div>`);
  V.$$("[data-o]").forEach(b=>b.onclick=()=>{ const o=ev[2][+b.dataset.o]; V.Race.applyTokens(race,race.parties[0],o[2]); V.sfx("click"); V.ov(`<h1>${esc(ev[0])}</h1><p>${esc(o[1])}</p><div class="btns"><button class="btn y" id="evok">Continuar</button></div>`); V.$("#evok").onclick=next; }); }
 else next(); };
/* debate (um jogador) */
C.debate=function(n,done){ const race=C.race, P=race.parties[0]; let qs=V.Race.debateQs(race,n===3?4:5); if(n===3) qs.push(window.DEB.find(q=>q[0]==="d_ultima"));
 const S=V.getS(); if(race.estreia&&window.DEB_DESAFIANTE) qs=qs.map(window.DEB_DESAFIANTE); const att=[]; if(!race.estreia&&S.debt>S.start.debt*1.05) att.push("d_oposicao_divida"); if(!race.estreia&&S.done.length<3) att.push("d_oposicao_obra"); const atq=att.length?window.DEB.find(q=>q[0]===pick(att)):null; if(atq&&!race.used.includes(atq[0])){ qs.splice(2,0,atq); race.used.push(atq[0]); }
 let qi=0,score=0; const fmt=["Rádio local","Televisão regional","Debate final na televisão"][n-1]||"Debate";
 V.sfx("crowd");
 const show=()=>{ if(qi>=qs.length) return end(); const q=qs[qi]; const ord=[0,1,2,3].sort(()=>V.R()-.5); const opp=race.parties.slice(1).filter(Q=>Q.real&&window.DEBOPP[Q.real==="ad"?"psd":Q.real]).slice(0,3);
  V.ov(`<div class="deb"><div class="dtop"><img src="${V.IC.debate}" alt=""><span>${fmt} · pergunta ${qi+1} de ${qs.length}</span></div><div class="tema">${esc(q[1])}</div><h1>${esc(q[2])}</h1>
  <div class="opps">${opp.map(Q=>`<div class="oline"><b style="background:${Q.cor}">${esc(Q.sigla)}</b><span>«${esc(pick(window.DEBOPP[Q.real==="ad"?"psd":Q.real]))}»</span></div>`).join("")}</div>
  <h2>A tua resposta</h2><div class="btns col">${ord.map(i=>`<button class="btn ans" data-i="${i}">${esc(q[3][i][0])}</button>`).join("")}</div></div>`);
  V.$$(".ans").forEach(b=>b.onclick=()=>{ const a=q[3][+b.dataset.i]; V.Race.applyTokens(race,P,a[1]); let sc=V.Race.answerScore(race,P,a); let fc="";
   if(a[2]){ const ok=V.Race.checkClaim(a[2]); if(ok){ sc+=2; fc=`<div class="card ok"><h3>Verificação de factos: verdade</h3><p>Os números confirmam o que disseste.</p></div>`; S.cred=cl(S.cred+1,0,100); } else { sc-=5; P.mom-=2; S.cred=cl(S.cred-4,0,100); fc=`<div class="card warn"><h3>Verificação de factos: falso</h3><p>Os números não confirmam o que disseste. Um adversário aproveita.</p></div>`; V.sfx("boo"); } }
   score+=sc; V.sfx(sc>0?"crowd":"boo");
   V.ov(`<div class="deb"><div class="dtop"><img src="${V.IC.debate}" alt=""><span>${fmt}</span></div><h1>${sc>1.5?"O público gostou":sc>0?"Resposta razoável":"O público não gostou"}</h1>${fc}${V.segChips(a[1])}<div class="btns"><button class="btn y" id="dnx">${qi+1<qs.length?"Próxima pergunta":"Ver resultado do debate"}</button></div></div>`);
   V.$("#dnx").onclick=()=>{ qi++; show(); }; }); };
 const end=()=>{ const others=race.parties.slice(1).map(Q=>{ let s=0; for(let k=0;k<qs.length;k++) s+=rf(-0.5,3.4); return {Q,s:s+(Q.prep||0)*0.3}; }); const me={Q:P,s:score+(P.prep||0)*0.5}; const all=others.concat([me]).sort((a,b)=>b.s-a.s); const rank=all.indexOf(me);
  const mom=[3,1.5,0,-1,-2,-3][rank]||-3; P.mom+=mom; P.deb.push(score); P.prep=0; const tot=all.reduce((a,x)=>a+Math.max(0.5,x.s+6),0); /* barras proporcionais */
  V.sfx(rank===0?"win":rank<2?"good":"bad");
  V.ov(`<h1>${rank===0?"Ganhaste o debate":rank===1?"Ficaste em segundo no debate":"Perdeste o debate"}</h1><p>Sondagem rápida: quem ganhou o debate?</p>${all.map(x=>`<div class="pbar"><span>${esc(x.Q.sigla)}</span><span class="bar2"><i style="width:${Math.max(0.5,x.s+6)/tot*100}%;background:${x.Q.cor}"></i></span><b>${pc(Math.max(0.5,x.s+6)/tot*100)}</b></div>`).join("")}<div class="btns"><button class="btn y" id="dend">Continuar a campanha</button></div>`);
  V.$("#dend").onclick=()=>{ V.sfx("click"); done(); }; };
 V.ov(`<h1>Debate ${n} de 3</h1><p>${fmt}. Vais responder a ${qs.length} perguntas. Cuidado: afirmações sobre números são verificadas.</p><div class="btns"><button class="btn y" id="dst">Entrar no estúdio</button></div>`); V.$("#dst").onclick=()=>{ V.sfx("click"); show(); }; };
V.segChips=function(s){ return `<div class="chips">${s.split(/\s+/).map(t=>{ const m=t.match(/^([a-z]+)([+-][\d.]+)$/); if(!m||!SEGN[m[1]]) return ""; const v=parseFloat(m[2]); return `<span class="chip2 ${v>0?"pos":"neg"}">${SEGN[m[1]]} ${v>0?"+":""}${v}</span>`; }).join("")}</div>`; };
/* noite eleitoral */
V.electionNight=function(race,res,opts,onDone){ const ord=race.parties.map((P,i)=>i).sort((a,b)=>res.tot[b]-res.tot[a]);
 V.sfx("crowd");
 V.ov(`<h1>Noite eleitoral ${opts.y}</h1><p class="sub">Contagem dos votos para a Câmara Municipal</p><div id="nmap" class="nmap"></div>
 <div id="nbars">${ord.map(i=>{ const P=race.parties[i]; return `<div class="pbar big"><span>${esc(P.sigla)}</span><span class="bar2"><i class="grow" style="width:0;background:${P.cor}" data-w="${res.tot[i]/res.valT*100}"></i></span><b>${pc(res.tot[i]/res.valT*100,1)}</b><em>${res.cam[i]} ver.</em></div>`; }).join("")}</div>
 <details class="card"><summary>Resultados por freguesia</summary><table class="stack"><thead><tr><th>Freguesia</th><th>Vencedor</th><th class="n">Votantes</th></tr></thead><tbody>${FREG.map(f=>{ const r=res.per[f.id]; const P=race.parties[r.win]; return `<tr><td>${f.curto}</td><td><b style="color:${P.cor}">${esc(P.sigla)}</b> ${pc(r.votes[r.win]/(r.v-r.bn)*100)}</td><td class="n">${V.num(r.v)}</td></tr>`; }).join("")}</tbody></table></details>
 <div class="card">${V.facts([["Inscritos (estimativa)",V.num(res.ins)],["Votantes",V.num(res.votT)+" ("+pc(res.votT/res.ins*100)+")"],["Assembleia Municipal (21 eleitos)",ord.map(i=>race.parties[i].sigla+" "+res.am[i]).join(" · ")],["Juntas de freguesia ganhas",ord.filter(i=>res.jun[i]).map(i=>race.parties[i].sigla+" "+res.jun[i]).join(" · ")]])}</div>
 <div class="btns"><button class="btn y" id="nok">${esc(opts.btn||"Continuar")}</button></div>`);
 V.miniMap(V.$("#nmap"),fid=>race.parties[res.per[fid].win].cor);
 setTimeout(()=>V.$$(".grow").forEach(e=>{ e.style.transition="width 1.6s ease"; e.style.width=e.dataset.w+"%"; }),80);
 setTimeout(()=>V.sfx(opts.won?"win":"lose"),1700);
 V.$("#nok").onclick=onDone; };
C.night=function(){ const race=C.race, S=V.getS(), y=S.camp.y; const res=V.Race.results(race); const won=res.win===0;
 if(!race.estreia) S.t+=3; /* julho -> outubro */
 V.electionNight(race,res,{y,won,btn:won?"Tomar posse":"Ver o fim"},()=>{ won?C.win(res):C.lose(res); }); };
function applyResult(res,race){ const S=V.getS(); S.cam={}; S.am={}; S.juntas={}; race.parties.forEach((P,i)=>{ const id=P.id==="ad"?"psd":P.id; S.cam[id]=(S.cam[id]||0)+res.cam[i]; S.am[id]=(S.am[id]||0)+res.am[i]; });
 if(race.coal){ const c=S.cam.psd||0, a=S.am.psd||0; S.cam.psd=Math.ceil(c/2); S.cam.cds=Math.floor(c/2); S.am.psd=Math.ceil(a/2); S.am.cds=Math.floor(a/2); }
 FREG.forEach(f=>{ const P=race.parties[res.per[f.id].win]; let id=P.id==="ad"?(V.R()<.5?"psd":"cds"):P.id; S.juntas[f.id]=id; S.am[id]=(S.am[id]||0)+1; }); }
C.win=function(res){ const race=C.race, S=V.getS(); const y=S.camp.y; if(race.estreia){ S.estreia=false; S.elec=[]; }
 S.promessas.filter(p=>p.mand===S.mand-1||p.mand<S.mand).forEach(p=>{ const pr=V.PROMS.find(x=>x.id===p.id); if(pr&&!p.checked){ p.ok=pr.chk(S); p.checked=true; S.cred=cl(S.cred+(p.ok?3:-4),0,100); } });
 S.elec.push({y,sh:res.tot.map(x=>x/res.valT),won:true,cam:res.cam[0]}); applyResult(res,race);
 S.mand++; S.mandStart=S.t; S.mood=0; S.loc=S.loc.map(v=>v*.5); S.camp=null; S.fundos=Math.max(5000,race.parties[0].fundos); S.debtAtElec=S.debt; S.acordo=null;
 V.OPP.forEach(p=>S.rel[p]=cl(S.rel[p]-5,10,90));
 V.news(`${S.par.sigla} vence as eleições de ${y}`,`${pc(res.tot[0]/res.valT*100,1)} dos votos e ${res.cam[0]} vereadores.`,"good");
 V.ovClose(); V.save(); V.render(); V.alert({lvl:"bom",ti:`Começa o ${S.mand}º mandato`,tx:V.maioria()?"Tens maioria na vereação.":"Não tens maioria: vais precisar de acordos.",snd:"good"}); };
C.lose=function(res){ const S=V.getS(), race=C.race; if(V.Palco&&V.Palco.perdeuSolo&&!S.mp) return V.Palco.perdeuSolo(S,race,res); S.over=true; S.camp=null; const wP=race.parties[res.win]; V.save();
 if(race.estreia){ V.ov(`<h1>Não chegaste à Câmara</h1><p>O ${esc(wP.nome)} ganha as eleições de 2025 em Vale de Cambra. O ${esc(S.par.sigla)} teve ${pc(res.tot[0]/res.valT*100,1)} dos votos e ${res.cam[0]} vereadores.</p><p>Tenta outra vez: muda a estratégia, os debates e as promessas.</p><div class="btns"><button class="btn y" id="ovnew">Tentar de novo</button></div>`); V.$("#ovnew").onclick=()=>{ V.wipe(); location.reload(); }; return; }
 const jobs=S.biz.filter(b=>b.novo).reduce((a,b)=>a+b.emp,0);
 V.ov(`<h1>Perdeste as eleições</h1><p>O ${esc(wP.nome)} ganha a Câmara de Vale de Cambra. Fim do jogo.</p><div class="card"><h3>O teu legado</h3>${V.facts([["Anos no poder",(S.t/12).toFixed(1).replace(".",",")],["Eleições ganhas",S.mand],["Obras inauguradas",S.done.length],["Obras em ruas",Object.keys(S.ruas).length],["Empresas novas",S.biz.filter(b=>b.novo).length],["Empregos novos",jobs],["Leis em vigor",Object.values(S.leis).filter(v=>v==="ok").length],["Decisões tomadas",S.news.length],["Melhor aprovação",Math.round(S.best)+"%"],["Dívida final",fm(S.debt)]])}</div><div class="btns"><button class="btn y" id="ovnew">Novo jogo</button></div>`);
 V.$("#ovnew").onclick=()=>{ V.wipe(); location.reload(); }; };
})(window.V);
