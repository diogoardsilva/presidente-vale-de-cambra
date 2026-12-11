/* Mais de 500 situações ligadas a sítios, ruas e empresas verdadeiras do concelho.
   Cada situação tem consequências: algumas escolhas trazem novos problemas meses depois (efeito borboleta),
   e o que decides fica marcado para situações futuras. O 9.º campo, quando existe, diz em que meses pode acontecer (0 = janeiro). */
(function(){
"use strict";
const O=window.OSM, R=window.RUAS; if(!O||!window.CEN) return;
const OUT=[];
const VERAO=[5,6,7,8], OUTONO_INV=[9,10,11,0,1,2], FESTAS=[4,5,6,7,8], CACA=[8,9,10,11,0];
/* fontes reais */
const negocios=(setores,n)=>O.biz.filter(b=>setores.includes(b[2])).slice(0,n);
const lugares=O.places.filter(p=>p[1]==="hamlet"||p[1]==="village");
const pip=(p,P)=>{ let c=false; for(let i=0,j=P.length-1;i<P.length;j=i++){ const a=P[i],b=P[j]; if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0]) c=!c; } return c; };
const fregDe=(x,y)=>{ for(const k in window.GEO.F) if(pip([x,y],window.GEO.F[k].poly)) return k; return ""; };
const LUG=lugares.map(p=>({n:p[0],f:fregDe(p[2],p[3])})).filter(l=>l.f);
const pickN=(arr,n,seed)=>{ const a=arr.slice(); let s=seed; for(let i=a.length-1;i>0;i--){ s=(s*16807)%2147483647; const j=s%(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a.slice(0,n); };
const ruasCom=(re,n,seed)=>pickN(R.map((r,i)=>({n:r[0],l:r[1]||r[2],i})).filter(r=>re.test(r.n)),n,seed);
const ruaF=i=>{ const g=R[i][4]; return g&&g!=="cid"?g:"vc"; };
const slug=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"_").slice(0,24);
const add=(id,cat,w,f,ti,tx,opts,cond,meses)=>OUT.push([id,cat,w,f,ti,tx,opts,cond||"",meses||null]);
const num=(s,a,b)=>a+((s*7919)%(b-a+1));

/* 1. Comércio tradicional a fechar */
negocios(["Mercearia","Sapataria","Loja de roupa","Florista","Livraria","Talho","Padaria","Ourivesaria","Pastelaria","Tecidos","Drogaria e bricolage"],40).forEach((b,k)=>{ const id="b_loja_"+k;
 add(id,"comercio",1,b[3],`${b[0]} pode fechar`,`O dono de ${b[0]} (${b[2].toLowerCase()}) diz que a renda subiu e as vendas caíram desde que abriu um centro comercial na Feira. Se fechar, a rua perde movimento.`,[
  ["Apoiar a renda durante um ano","Pagas 6 mil €. A loja fica e os vizinhos ficam contentes. Outras lojas vão pedir o mesmo.","c-6k l+1.5 f:apoio_renda fu:b_loja_pede_"+k+"@5:0.5"],
  ["Criar o programa Comércio Vivo para todo o concelho","Custa 45 mil € por ano: montras, vales de compras e animação de rua. Demora a dar efeito, mas ajuda todas as lojas.","c-45k L+0.3 cul+1 f:comercio_vivo"],
  ["Não é papel da Câmara","A loja fecha. A rua fica com mais uma montra vazia.","l-1.5 m-0.4 fu:b_rua_vazia_"+k+"@4:0.6"]]);
 add("b_loja_pede_"+k,"comercio",0,b[3],"Outras lojas querem o mesmo apoio",`Depois do apoio a ${b[0]}, mais cinco lojas da zona pedem ajuda para pagar a renda.`,[
  ["Apoiar todas, com regras iguais","Mais 25 mil €. Justo, mas caro.","c-25k l+2 k+1"],
  ["Só a primeira foi exceção","Os outros comerciantes acusam-te de favoritismo.","l-1 k-2 rcds-2"]]);
 add("b_rua_vazia_"+k,"comercio",0,b[3],"A rua ficou vazia",`Depois de ${b[0]} fechar, fecharam mais duas lojas. À noite a rua está escura e há queixas de assaltos.`,[
  ["Ceder lojas vazias a jovens artistas e startups","Custa 15 mil € em obras. A rua volta a ter vida.","c-15k cul+2 l+2 j+6"],
  ["Mais iluminação e patrulha","Custa 8 mil €. Menos medo, mas a rua continua vazia.","c-8k seg+2"],
  ["Nada","Os assaltos aumentam.","seg-3 l-2 fu:b_assaltos_"+k+"@3:0.5"]]);
 add("b_assaltos_"+k,"seguranca",0,b[3],"Assaltos em série",`Na rua onde estava ${b[0]} houve quatro assaltos num mês. Os moradores fazem um abaixo-assinado.`,[
  ["Videovigilância (precisa de autorização)","Custa 30 mil €. Os assaltos descem.","c-30k seg+4 l+1"],
  ["Pedir mais GNR ao Governo","Demora meses.","seg+1 m-1"]]);
});
/* 2. Fábricas que querem crescer */
negocios(["Indústria"],40).forEach((b,k)=>{ const id="b_fab_"+k; const n=num(k+3,15,90);
 add(id,"industria",1,b[3],`${b[0]} quer crescer`,`A ${b[0]} quer construir um pavilhão novo e criar ${n} empregos. Pede licença rápida e um terreno ao lado, que hoje é mato.`,[
  ["Licença em 30 dias e o terreno a preço baixo","Ganhas ${n} empregos já. Os vizinhos não foram ouvidos.".replace("${n}",n),`j+${n} c+40k amb-2 rpsd+2 f:fab_rapida_${k} fu:b_fab_ruido_${k}@6:0.55`],
  ["Licença normal e o terreno com contrapartidas","Demora 6 meses. A empresa paga um parque infantil e plantas árvores.",`j+${Math.round(n*0.8)} c+20k amb+1 L+0.2`],
  ["Recusar: a zona é residencial","A empresa ameaça mudar-se para Oliveira de Azeméis.",`u+${(n/40).toFixed(1)} rpsd-3 fu:b_fab_sai_${k}@4:0.4`]]);
 add("b_fab_ruido_"+k,"industria",0,b[3],`Barulho na nova ala da ${b[0]}`,`Os moradores dizem que as máquinas trabalham de noite e não conseguem dormir. Lembram que a licença foi dada em 30 dias.`,[
  ["Obrigar a pôr isolamento acústico","A empresa paga, mas fica zangada.","l+2 k+1"],
  ["Multar a empresa","Recebes 20 mil €. A relação estraga-se.","c+20k l+1 j-5"],
  ["Ignorar","Vai ao jornal.","l-3 k-2 esc:0.6"]]);
 add("b_fab_sai_"+k,"industria",0,b[3],`${b[0]} vai mesmo sair`,`A ${b[0]} comprou terreno no concelho vizinho. Leva os trabalhadores e a derrama.`,[
  ["Oferecer isenção de derrama 5 anos para ficar","Ficam, mas perdes receita.","c-60k j+10"],
  ["Deixar ir","Perdes empregos e receita.","u+1.5 m-1.5"]]);
});
/* 3. Esplanadas */
negocios(["Café","Restaurante","Bar","Pastelaria"],30).forEach((b,k)=>{ const id="b_espl_"+k;
 add(id,"comercio",1,b[3],`Esplanada no passeio: ${b[0]}`,`O ${b[0]} quer pôr mesas no passeio. Fica com metade do espaço e os carrinhos de bebé passam pela estrada.`,[
  ["Aprovar com 1,5 m livres para peões","Paga taxa. Toda a gente fica razoavelmente contente.","c+1.5k l+0.6 com+0"],
  ["Aprovar sem limites","O café fica contente. Os peões não.","c+2k l-0.5 fu:b_espl_queixa_"+k+"@3:0.5"],
  ["Recusar","O dono diz que vai perder clientes.","l-0.4"]],"",[2,3,4,5,6,7,8,9]);
 add("b_espl_queixa_"+k,"comercio",0,b[3],"Atropelamento junto a uma esplanada",`Uma senhora com um carrinho de bebé foi raspada por um carro ao contornar a esplanada do ${b[0]}.`,[
  ["Recuar as mesas e pôr pilaretes","Resolve.","c-3k seg+1 l+1"],
  ["Dizer que foi azar","A família vai à televisão.","seg-2 m-2 k-3"]]);
});
/* 4. Estradas das aldeias */
pickN(LUG,40,11).forEach((l,k)=>{ const id="b_estr_"+k;
 add(id,"obras",1,l.f,`Estrada de ${l.n} cheia de buracos`,`Quem vive em ${l.n} diz que a estrada está tão má que o autocarro da escola já não quer subir. Há fotografias nas redes.`,[
  ["Repavimentar tudo","Custa 120 mil €. Fica nova por 15 anos.","c-120k l+3 mob+1"],
  ["Tapar os buracos","Custa 12 mil €. Dura um inverno.","c-12k l+0.8 fu:b_estr_volta_"+k+"@6:0.7"],
  ["Esperar pelo orçamento do próximo ano","Os moradores dizem que se lembram de ti nas eleições.","l-2 fu:b_estr_acid_"+k+"@4:0.35"]]);
 add("b_estr_volta_"+k,"obras",0,l.f,`Os buracos voltaram em ${l.n}`,`O remendo não aguentou as chuvas. Os moradores dizem que deitaste dinheiro fora.`,[
  ["Agora repavimentar","Custa 130 mil €.","c-130k l+2"],
  ["Novo remendo","Mais 12 mil €. Riem-se de ti.","c-12k l-1 k-1"]]);
 add("b_estr_acid_"+k,"obras",0,l.f,`Acidente na estrada de ${l.n}`,`Um carro caiu numa vala ao desviar-se de um buraco. O condutor foi para o hospital e o advogado já escreveu à Câmara.`,[
  ["Pagar os danos e repavimentar","Custa 160 mil €.","c-160k l+1 k+1"],
  ["Contestar em tribunal","Arrasta-se e cai mal.","c-20k l-3 k-3 m-1"]]);
});
/* 5. Água das fontes e furos */
pickN(LUG,30,23).forEach((l,k)=>{ add("b_agua_"+k,"ambiente",1,l.f,`Água de ${l.n} com bactérias`,`Muitas casas de ${l.n} bebem água de um furo comunitário. As análises deram bactérias. Há crianças com diarreia.`,[
  ["Ligar ${l.n} à rede pública".replace("${l.n}",l.n),"Custa 90 mil €. Resolve de vez e as pessoas começam a pagar água.","c-90k s+6 sau+1 l+2"],
  ["Desinfetar o furo e distribuir garrafões","Custa 6 mil €. Resolve por agora.","c-6k sau+0.5 fu:b_agua_volta_"+k+"@5:0.5"],
  ["Pôr um aviso a dizer para ferver a água","Muitos idosos não leem o aviso.","l-2 sau-1 k-2"]]);
 add("b_agua_volta_"+k,"ambiente",0,l.f,`Bactérias outra vez em ${l.n}`,"O furo voltou a contaminar depois das chuvas.",[
  ["Ligar à rede","Custa 95 mil €.","c-95k s+6 l+1"],["Mais garrafões","Mais 6 mil €.","c-6k l-1"]]); });
/* 6. Idosos sem transporte */
pickN(LUG,25,37).forEach((l,k)=>{ add("b_transp_"+k,"social",1,l.f,`${l.n} sem transporte`,`Em ${l.n} vivem muitos idosos sem carro. O autocarro passa duas vezes por dia e não para no centro de saúde.`,[
  ["Táxi social a 1 € por viagem","Custa 18 mil € por ano. Os idosos adoram.","c-18k ref+0 l+2 sau+1 f:taxi_social"],
  ["Pedir à junta para levar com a carrinha","Custa 4 mil €. Depende de voluntários.","c-4k l+1"],
  ["Nada","Uma idosa falta à consulta e o caso vai ao jornal.","l-2 m-0.5"]]); });
/* 7. Associações */
pickN(LUG,30,41).forEach((l,k)=>{ const a=["Associação Recreativa","Rancho Folclórico","Grupo Desportivo","Associação Cultural","Banda Filarmónica"][k%5]+" de "+l.n;
 add("b_assoc_"+k,"social",1,l.f,`${a} pede ajuda`,`A ${a} precisa de 20 mil € para arranjar o telhado da sede. Sem obras, as atividades param no inverno.`,[
  ["Dar os 20 mil €","A sede fica arranjada. Os sócios fazem uma festa em tua honra.","c-20k cul+1 l+2"],
  ["Dar metade se a associação angariar o resto","Custa 10 mil €. Organizam um jantar e conseguem.","c-10k cul+1 l+1"],
  ["Não há dinheiro","As atividades param no inverno.","cul-1 l-1.5"]]); });
/* 8. Javalis */
pickN(LUG,25,53).forEach((l,k)=>{ add("b_javali_"+k,"agricultura",1,l.f,`Javalis em ${l.n}`,`Uma família de javalis destruiu as hortas e o milho de ${l.n}. Os agricultores perderam a colheita.`,[
  ["Pagar uma batida com os caçadores","Custa 3 mil €. Os ambientalistas criticam.","c-3k agr+0 l+1.5 amb-0.5"],
  ["Apoiar vedações elétricas","Custa 15 mil €. Funciona.","c-15k l+2"],
  ["Pedir ao ICNF","Respondem daqui a meses.","l-1.5"]],"",CACA); });
/* 9. Limpeza de terrenos e incêndios */
pickN(LUG,30,67).forEach((l,k)=>{ add("b_mato_"+k,"ambiente",1,l.f,`Mato à volta das casas de ${l.n}`,`A GNR diz que há terrenos com mato e eucaliptos colados às casas de ${l.n}. Os donos estão emigrados.`,[
  ["A Câmara limpa e manda a conta aos donos","Custa 12 mil € agora. Recuperas metade.","c-6k amb+1 seg+1 l+1"],
  ["Notificar os donos","Metade não responde.","fu:b_fogo_"+k+"@2:0.35"],
  ["Não fazer nada","Se houver fogo, a culpa cai em ti.","fu:b_fogo_"+k+"@2:0.6"]],"",[2,3,4,5]);
 add("b_fogo_"+k,"emergencia",0,l.f,`Incêndio chega a ${l.n}`,`O fogo veio da serra e chegou às casas de ${l.n}. Arderam dois palheiros e um armazém. As pessoas perguntam porque é que os terrenos não foram limpos.`,[
  ["Apoio de emergência às famílias","Custa 50 mil €.","c-50k l+1 m-1"],
  ["Pedir apoio ao Governo","Chega tarde.","l-3 m-2 k-3"]],"",[5,6,7,8,9]); });
/* 10. Ribeiras que transbordam */
pickN(LUG,20,79).forEach((l,k)=>{ add("b_cheia_"+k,"emergencia",1,l.f,`A ribeira transbordou em ${l.n}`,`Choveu muito e a ribeira de ${l.n} entrou em três casas e numa garagem. O aqueduto debaixo da estrada está entupido.`,[
  ["Limpar o leito e alargar o aqueduto","Custa 70 mil €. Resolve de vez.","c-70k amb+1 l+2"],
  ["Limpar só o entupimento","Custa 5 mil €.","c-5k l+0.5 fu:b_cheia_volta_"+k+"@3:0.5"],
  ["Distribuir sacos de areia","Os moradores sentem-se abandonados.","l-2"]],"",OUTONO_INV);
 add("b_cheia_volta_"+k,"emergencia",0,l.f,`Nova cheia em ${l.n}`,"A água voltou a entrar nas mesmas casas. Os moradores dizem que avisaram.",[
  ["Fazer a obra a sério","Custa 80 mil €.","c-80k l+1"],["Pagar os estragos","Custa 25 mil €.","c-25k l-1"]],"",OUTONO_INV); });
/* 11. Festas das aldeias */
pickN(LUG,35,97).forEach((l,k)=>{ add("b_festa_"+k,"cultura",1,l.f,`Festa de ${l.n}`,`A comissão de festas de ${l.n} pede apoio para o palco, a luz e o fogo de artifício. É a maior festa do ano na aldeia.`,[
  ["Apoiar com 5 mil € e ir à procissão","A aldeia fica a gostar de ti.","c-5k cul+1 l+2.5"],
  ["Apoiar o palco, mas sem fogo (risco de incêndio)","Custa 2 mil €. Alguns ficam tristes, outros agradecem a prudência.","c-2k l+1 seg+1"],
  ["Sem apoio este ano","A festa faz-se mais pequena.","l-2"]],"",FESTAS); });
/* 12. Escolas primárias com poucos alunos */
pickN(LUG,18,113).forEach((l,k)=>{ add("b_escola_"+k,"educacao",1,l.f,`Escola de ${l.n} com 9 alunos`,`O Ministério quer fechar a escola primária de ${l.n} e levar as crianças para o centro. Os pais estão contra.`,[
  ["Lutar para manter e pagar um professor de apoio","Custa 30 mil € por ano. A aldeia agradece.","c-30k edu+1 l+3 f:escola_aldeia"],
  ["Aceitar e pagar o transporte das crianças","Custa 12 mil €.","c-12k edu+0 l-1.5 fu:b_escola_vazia_"+k+"@8:0.5"],
  ["Deixar o Ministério decidir","A escola fecha.","l-3 fu:b_escola_vazia_"+k+"@8:0.7"]],"",[3,4,5,6]);
 add("b_escola_vazia_"+k,"social",0,l.f,`${l.n} está a ficar vazia`,`Desde que a escola fechou, três famílias jovens mudaram-se para a cidade. O edifício está abandonado.`,[
  ["Transformar a escola em centro de dia e coworking","Custa 80 mil €. Dá vida à aldeia.","c-80k l+2 pop+15"],
  ["Vender o edifício","Recebes 60 mil €.","c+60k l-1"]]); });
/* 13. Prédios devolutos */
ruasCom(/^(Rua|Travessa|Largo)/,30,131).forEach((r,k)=>{ add("b_ruina_"+k,"urbanismo",1,ruaF(r.i),`Casa a cair na ${r.n}`,`Uma casa abandonada na ${r.n} (${r.l}) tem o telhado no chão e a parede da frente inclinada. Os herdeiros não se entendem.`,[
  ["Obras coercivas e a conta para os herdeiros","Custa 25 mil € já. Recuperas mais tarde (talvez).","c-25k seg+1 l+1 f:obras_coercivas"],
  ["Expropriar e fazer habitação jovem","Custa 120 mil €. Dá duas casas a preço acessível.","c-120k hab+2 l+2 pop+6"],
  ["Pôr uma vedação","Custa 1,5 mil €.","c-1.5k fu:b_ruina_cai_"+k+"@6:0.4"]]);
 add("b_ruina_cai_"+k,"urbanismo",0,ruaF(r.i),`Parede caiu na ${r.n}`,"A parede da casa abandonada caiu para a rua de madrugada. Por sorte ninguém passava.",[
  ["Demolir de urgência","Custa 15 mil €.","c-15k seg+1"],["Culpar os herdeiros","Os jornais culpam a Câmara.","k-3 m-1"]]); });
/* 14. Estacionamento e lombas */
ruasCom(/^(Rua|Avenida)/,30,149).forEach((r,k)=>{ const lomba=k%2===0;
 add("b_trans_"+k,"mobilidade",1,ruaF(r.i),lomba?`Carros a alta velocidade na ${r.n}`:`Sem lugar para estacionar na ${r.n}`,lomba?`Os moradores da ${r.n} dizem que os carros passam a 80 à hora. Há uma escola perto.`:`Quem mora na ${r.n} não consegue estacionar: os carros de quem trabalha no centro ocupam tudo.`,lomba?[
  ["Passadeira elevada e radar","Custa 15 mil €. Os condutores refilam.","c-15k seg+2 l+1"],
  ["Lombas","Custa 4 mil €. Os autocarros queixam-se.","c-4k seg+1 mob-0.5"],
  ["Pedir à GNR uma operação stop","Dura uma semana.","seg+0.5 fu:b_trans_atr_"+k+"@5:0.3"]]:[
  ["Dístico de residente","Custa 3 mil €. Os comerciantes não gostam.","c-3k l+1 com+0"],
  ["Parque gratuito à entrada da cidade","Custa 90 mil €. Tira carros do centro.","c-90k mob+2 l+1"],
  ["Nada","Os moradores fazem um abaixo-assinado.","l-1 esc:0.5"]]);
 if(lomba) add("b_trans_atr_"+k,"seguranca",0,ruaF(r.i),`Atropelamento na ${r.n}`,"Uma criança foi atropelada à saída da escola. Está fora de perigo. Os pais estão furiosos.",[
  ["Passadeira elevada, semáforo e polícia à porta da escola","Custa 30 mil €.","c-30k seg+3"],["Prometer estudar o assunto","Os pais cortam a estrada.","m-2 k-3 esc:0.8"]]); });
/* 15. Pequenas oficinas a poluir */
negocios(["Oficina automóvel","Oficina","Posto de combustível","Lavandaria","Stand de automóveis","Peças auto"],18).forEach((b,k)=>{ add("b_oleo_"+k,"ambiente",1,b[3],`Óleo no ribeiro perto de ${b[0]}`,`Pescadores viram uma mancha de óleo no ribeiro, perto de ${b[0]}. A empresa diz que não foi ela.`,[
  ["Análises e, se for ela, multa","Custa 2 mil €. Se for culpada, pagas a limpeza com a multa.","c-2k amb+2 k+1"],
  ["Ajudar a empresa a pôr um separador de óleos","Custa 8 mil €. Resolve sem conflito.","c-8k amb+2 com+1"],
  ["Deixar para a Agência do Ambiente","O ribeiro fica sujo meses.","amb-3 l-1"]]); });
/* 16. Supermercados novos e comércio */
negocios(["Supermercado"],10).forEach((b,k)=>{ add("b_super_"+k,"comercio",1,b[3],`${b[0]} quer abrir ao domingo à tarde`,`O ${b[0]} quer abrir mais horas. As mercearias da zona dizem que vão fechar.`,[
  ["Aprovar","Mais 6 empregos. As mercearias perdem clientes.","j+6 com-1 fu:b_loja_0@6:0.3"],
  ["Aprovar só no verão","Equilíbrio.","j+2 com+0"],
  ["Recusar","Os clientes queixam-se.","l-0.5 com+1"]]); });
/* 17. Bancos que fecham balcões */
negocios(["Banco","Correios"],10).forEach((b,k)=>{ add("b_banco_"+k,"social",1,b[3],`${b[0]} vai fechar o balcão`,`O ${b[0]} vai fechar o balcão de ${b[3]==="vc"?"Vila Chã":"uma freguesia"}. Os idosos vão ter de ir à cidade para levantar a reforma.`,[
  ["Negociar uma máquina de multibanco e um dia por semana","O banco aceita se a Câmara ceder o espaço.","l+1 ref+0"],
  ["Pôr um balcão do cidadão na junta","Custa 15 mil €.","c-15k l+2 sau+0"],
  ["Protestar nos jornais","Não muda nada.","l-1"]]); });
/* 18. Jovens que querem abrir negócio */
pickN(LUG,25,163).forEach((l,k)=>{ const ideia=["uma queijaria artesanal","um alojamento rural","uma oficina de bicicletas","um café com espaço de trabalho","uma produção de mirtilos","uma loja de produtos locais","um parque de aventura"][k%7];
 add("b_jovem_"+k,"economia",1,l.f,`Jovem quer abrir ${ideia} em ${l.n}`,`Uma jovem que voltou do estrangeiro quer abrir ${ideia} em ${l.n}. Pede ajuda com a licença e um apoio para começar.`,[
  ["Apoio de 10 mil € e licença acompanhada","Abre em 4 meses e contrata 3 pessoas.","c-10k j+3 jov+0 l+2 fu:b_jovem_ok_"+k+"@8:0.6"],
  ["Só ajudar com a papelada","Abre mais tarde, com menos força.","j+1 l+1"],
  ["Nada","Ela volta para a Suíça.","l-1 m-0.3"]]);
 add("b_jovem_ok_"+k,"economia",0,l.f,`O negócio de ${l.n} está a crescer`,`O projeto em ${l.n} correu bem e já aparece em revistas. Quer duplicar o tamanho.`,[
  ["Ajudar com um terreno municipal","Mais 6 empregos e turistas na aldeia.","j+6 l+2 cul+1"],["Deixar crescer sozinho","Cresce mais devagar.","j+2"]]); });
/* 19. Matilhas de cães */
pickN(LUG,15,181).forEach((l,k)=>{ add("b_caes_"+k,"animais",1,l.f,`Cães abandonados em ${l.n}`,`Há uma matilha de cães abandonados em ${l.n}. Mataram galinhas e assustaram crianças a caminho da escola.`,[
  ["Recolher, esterilizar e pôr para adoção","Custa 9 mil €. Os defensores dos animais elogiam.","c-9k seg+1 l+1"],
  ["Recolher para o canil","Custa 3 mil €. O canil fica cheio.","c-3k seg+1 fu:b_canil_"+k+"@4:0.5"],
  ["Nada","Um miúdo é mordido.","seg-2 l-2"]]);
 add("b_canil_"+k,"animais",0,l.f,"O canil está cheio","O canil intermunicipal já não aceita mais cães.",[
  ["Construir um centro de recolha novo","Custa 200 mil €.","c-200k seg+1 L+0.2"],["Campanha de adoção","Custa 2 mil €.","c-2k l+0.5"]]); });
/* 20. Alojamento e turismo */
negocios(["Alojamento"],9).concat(negocios(["Restaurante"],12).slice(6)).forEach((b,k)=>{ add("b_tur_"+k,"turismo",1,b[3],`${b[0]} pede sinalização e promoção`,`${b[0]} diz que os turistas da Serra da Freita não o encontram. Pede placas e que a Câmara o inclua nos roteiros.`,[
  ["Placas e roteiro gastronómico do concelho","Custa 12 mil €. Ajuda todos os restaurantes e alojamentos.","c-12k cul+1 j+2 L+0.2"],
  ["Só as placas","Custa 1,5 mil €.","c-1.5k l+0.5"],
  ["Não","Paciência.","l-0.3"]]); });
/* 21. Greves e salários nas fábricas */
negocios(["Indústria"],40).slice(20,38).forEach((b,k)=>{ add("b_greve_"+k,"greves",1,b[3],`Greve na ${b[0]}`,`Os trabalhadores da ${b[0]} estão em greve: pedem aumento e dizem que os turnos são de 12 horas. A administração diz que não pode pagar mais.`,[
  ["A Câmara faz de mediadora","Demora duas semanas e há acordo.","ope+0 l+1 k+1"],
  ["Apoiar publicamente os trabalhadores","Os operários gostam. A empresa não.","l+1 rcdu+3 rpsd-2"],
  ["Ficar de fora","A greve arrasta-se e vai ao telejornal.","m-1 esc:0.5"]]); });
/* 22. Antenas e rede */
pickN(LUG,15,199).forEach((l,k)=>{ add("b_rede_"+k,"tecnologia",1,l.f,`${l.n} sem rede de telemóvel`,`Em ${l.n} não há rede nem internet rápida. Quem trabalha a partir de casa não consegue. Uma operadora quer pôr uma antena, mas alguns moradores têm medo.`,[
  ["Ceder um terreno municipal para a antena","A rede chega. Alguns protestam.","e+8 j+1 l+1"],
  ["Sessão pública com especialistas antes de decidir","Demora 2 meses, mas a maioria aceita.","e+6 k+1 l+1"],
  ["Recusar","A aldeia continua sem rede.","e-1 l-1"]]); });
/* 23. Capelas e património */
pickN(LUG,20,211).forEach((l,k)=>{ add("b_capela_"+k,"cultura",1,l.f,`Capela de ${l.n} a degradar-se`,`A capela de ${l.n}, com azulejos do século XVIII, tem infiltrações. A comissão fabriqueira pede ajuda.`,[
  ["Pagar o restauro com fundos europeus","Custa 15 mil € à Câmara e 60 mil € à Europa. Fica linda.","c-15k cul+2 l+2"],
  ["Ajudar só no telhado","Custa 8 mil €.","c-8k cul+1 l+1"],
  ["É da paróquia","Os azulejos começam a cair.","cul-1 l-1.5"]]); });
/* 24. Ruas que pedem árvores, bancos ou parque infantil */
ruasCom(/^(Rua|Largo|Praceta|Avenida)/,30,227).forEach((r,k)=>{ const t=["um parque infantil","sombra e árvores","bancos e bebedouro","um parque canino","um ponto de recolha de lixo melhor"][k%5];
 add("b_bairro_"+k,"urbanismo",1,ruaF(r.i),`Moradores da ${r.n} pedem ${t}`,`Os moradores da ${r.n} (${r.l}) juntaram 80 assinaturas a pedir ${t}. Dizem que a rua foi esquecida.`,[
  ["Fazer como pedem","Custa 25 mil €. Os moradores convidam-te para a inauguração.","c-25k l+2 amb+0.5"],
  ["Incluir no orçamento participativo","Os moradores votam no próximo ano.","l+0.5 k+1"],
  ["Não é prioridade","Ficam a lembrar-se.","l-1.5"]]); });
/* 25. Lares e cuidados */
pickN(LUG,15,241).forEach((l,k)=>{ add("b_lar_"+k,"social",1,l.f,`Lista de espera no lar perto de ${l.n}`,`Há 40 idosos à espera de vaga num lar. Uma família de ${l.n} conta que a mãe caiu sozinha em casa.`,[
  ["Apoio domiciliário municipal","Custa 60 mil € por ano. Visitas diárias a 50 idosos.","c-60k sau+2 l+2 ref+0"],
  ["Ajudar uma IPSS a ampliar o lar","Custa 150 mil € em 2 anos.","c-150k sau+3 L+0.3"],
  ["Pedir à Segurança Social","Nada muda depressa.","l-1.5 sau-0.5"]]); });
window.CEN=window.CEN.concat(OUT);
window.CEN_GERADOS=OUT.length;
})();
