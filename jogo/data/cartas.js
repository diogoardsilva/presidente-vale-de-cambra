/* Conteúdo para quem está na oposição e para quem espera na campanha.
   CARTAS: pedidos de moradores reais (lugares, ruas e lojas do concelho) que chegam a cada partido da oposição.
   Efeitos (só para o partido que responde): F força no concelho, L força na freguesia da carta, $ dinheiro do partido,
   G opinião sobre o executivo (negativo prejudica quem governa), K credibilidade do executivo,
   Q:texto pergunta feita ao presidente na Assembleia, N:id@meses:prob nova carta mais tarde (efeito borboleta).
   PERG: perguntas que a oposição pode fazer ao presidente, preenchidas com os números reais do jogo.
   REDES: comentários nas redes durante a campanha, com 3 respostas possíveis.
   QUIZ: perguntas sobre o concelho para preparar os debates, feitas a partir dos dados reais. */
(function(){
"use strict";
const O=window.OSM, R=window.RUAS; if(!O||!window.GEO) return;
const pip=(p,P)=>{ let c=false; for(let i=0,j=P.length-1;i<P.length;j=i++){ const a=P[i],b=P[j]; if((a[1]>p[1])!==(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0]) c=!c; } return c; };
const fregDe=(x,y)=>{ for(const k in window.GEO.F) if(pip([x,y],window.GEO.F[k].poly)) return k; return ""; };
const LUG=O.places.filter(p=>p[1]==="hamlet"||p[1]==="village").map(p=>({n:p[0],f:fregDe(p[2],p[3])})).filter(l=>l.f);
const BIZ=O.biz.filter(b=>b[3]);
const FIDS=["spc","vc","mac","roge","cep","junq","aroes"];
const RUAS=R.map((r,i)=>({n:r[0],lug:r[2],f:FIDS.includes(r[4])?r[4]:"",i})).filter(r=>r.f);
const pickN=(arr,n,seed)=>{ const a=arr.slice(); let s=seed; for(let i=a.length-1;i>0;i--){ s=(s*16807)%2147483647; const j=s%(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a.slice(0,n); };
const NOMES=["Dona Rosa","Sr. Armando","Dona Fernanda","Sr. Joaquim","Dona Lurdes","Sr. Manuel","Dona Graça","Sr. Albino","Dona Conceição","Sr. Abílio","Dona Aurora","Sr. Delfim","a Inês","o Tiago","a Marta","o Rui","Dona Ermelinda","Sr. Custódio","a Sofia","o André"];
const nm=k=>NOMES[k%NOMES.length];
const C=[]; const add=(id,f,de,ti,tx,ops)=>C.push({id,f,de,ti,tx,ops});

/* 1. Buracos na rua */
pickN(RUAS,40,11).forEach((r,k)=>{ const id="ct_bur_"+k;
 add(id,r.f,nm(k),`Buracos na ${r.n}`,`${nm(k)} escreve-vos: a ${r.n}${r.lug?" ("+r.lug+")":""} está cheia de buracos há meses. Já partiu uma jante e diz que a Câmara nem responde aos emails. Pede que alguém faça barulho.`,[
  ["Ir lá filmar e publicar nas redes","O vídeo corre bem: 4 mil visualizações e a junta liga a pedir calma. O executivo fica mal na fotografia.","L+1.2 G-0.5 N:ct_bur_ok_"+k+"@3:0.5"],
  ["Levar o caso à Assembleia Municipal","Fazes a pergunta formal. Ganhas peso institucional, mas demora.","F+0.4 L+0.6 Q:Quando vai a Câmara reparar a "+r.n+"?"],
  ["Responder com uma carta simpática","Agradeces e prometes acompanhar. Ela fica satisfeita, mas não muda nada.","L+0.3"],
  ["Ignorar","A carta fica sem resposta. Ela conta aos vizinhos que a oposição é igual aos outros.","L-0.6"]]);
 add("ct_bur_ok_"+k,r.f,nm(k),`A ${r.n} foi alcatroada`,`${nm(k)} volta a escrever: depois do vosso vídeo a Câmara mandou alcatroar a ${r.n}. Quer agradecer em público e pergunta se pode pôr um cartaz do vosso partido no muro.`,[
  ["Aceitar o cartaz e fazer uma visita","A rua inteira vê o cartaz. Ganhas a fama de quem resolve.","L+1.6 $-0.3"],
  ["Agradecer, mas sem cartaz","Fica a boa memória, sem parecer aproveitamento.","L+0.8 F+0.2"],
  ["Dizer que o mérito é dos moradores","Gesto humilde. Os moradores gostam.","L+1 F+0.3"]]); });

/* 2. Pequeno comércio */
pickN(BIZ.filter(b=>["Café","Mercearia","Padaria","Talho","Sapataria","Florista","Livraria","Loja de roupa","Ourivesaria","Pastelaria","Drogaria e bricolage","Frutaria"].includes(b[2])),45,23).forEach((b,k)=>{ const id="ct_com_"+k;
 add(id,b[3],"Dono de "+b[0],`${b[0]} queixa-se das taxas`,`O dono de ${b[0]} (${b[2].toLowerCase()}) diz que paga taxa de esplanada, de publicidade e de ocupação de via pública, e que o movimento caiu ${12+(k*7)%20}% este ano. Quer saber o que a vossa lista faria.`,[
  ["Prometer o fim das taxas de publicidade","Agrada aos comerciantes. Mas quando governares vais ter de cumprir.","L+1.1 F+0.3 N:ct_com_cobra_"+k+"@8:0.4"],
  ["Organizar uma reunião com os comerciantes da rua","Aparecem 14 pessoas. Sai uma lista de propostas com o nome do partido.","L+1.4 $-0.4 F+0.2"],
  ["Pedir à Câmara um estudo sobre o comércio local","Fazes a proposta na Assembleia. Pouco visível, mas sério.","F+0.4 Q:Que apoio dá a Câmara ao comércio tradicional?"],
  ["Comprar lá e tirar uma fotografia","Simpático, mas parece campanha.","L+0.3 $-0.05"]]);
 add("ct_com_cobra_"+k,b[3],"Dono de "+b[0],`${b[0]} lembra a promessa`,`O dono de ${b[0]} guardou o folheto onde prometiam acabar com a taxa de publicidade. Pergunta, à frente de clientes, se era a sério.`,[
  ["Reafirmar a promessa por escrito","Ficas comprometido, mas ganhas confiança.","L+0.9 F+0.2"],
  ["Explicar que depende do orçamento","É honesto, mas ele não gosta.","L-0.4 F+0.1"],
  ["Mudar de assunto","Os clientes reparam.","L-1"]]); });

/* 3. Associações e coletividades */
const ASS=["o rancho folclórico","a banda de música","o clube de futebol","o grupo de teatro amador","a associação de pais","o centro social","a associação de caçadores","o grupo de jovens","a comissão de festas","os escuteiros"];
pickN(LUG,60,37).forEach((l,k)=>{ const a=ASS[k%ASS.length]; const id="ct_ass_"+k;
 add(id,l.f,"Direção de "+a,`${a[0].toUpperCase()+a.slice(1)} de ${l.n} pede ajuda`,`A direção de ${a} de ${l.n} diz que o subsídio da Câmara atrasou ${2+k%5} meses e não consegue pagar a luz da sede. Pedem que a oposição fale disso, mas sem os pôr mal com a Câmara.`,[
  ["Fazer uma pergunta discreta na Assembleia","Perguntas pelos atrasos em geral, sem os nomear. Eles agradecem a delicadeza.","L+1 F+0.3 Q:Porque estão atrasados os subsídios às associações?"],
  ["Fazer um jantar de angariação com o partido","Juntam 1 200 € para a associação. Muita gente vê o vosso gesto.","L+1.6 $-1.2 N:ct_ass_jantar_"+k+"@4:0.6"],
  ["Denunciar o atraso na imprensa","O jornal pega no caso. A Câmara paga logo, mas a direção fica desconfortável.","G-0.8 L+0.2 F+0.4"],
  ["Dizer que não é assunto partidário","Ficam desiludidos.","L-0.5"]]);
 add("ct_ass_jantar_"+k,l.f,"Direção de "+a,`Convite para a festa de ${a}`,`Depois do jantar de angariação, ${a} de ${l.n} convida o vosso partido para a festa anual. Vai lá estar também o presidente da Câmara.`,[
  ["Ir e cumprimentar toda a gente","Ficas na fotografia ao lado do presidente. Bom para ti.","L+1.2 F+0.2"],
  ["Ir, mas ficar discreto","Notam a tua presença e gostam da discrição.","L+0.8"],
  ["Não ir para não parecer aproveitamento","Ficam um pouco tristes.","L-0.3"]]); });

/* 4. Transportes das aldeias */
pickN(LUG.filter(l=>["aroes","cep","junq","roge"].includes(l.f)),40,51).forEach((l,k)=>{ const id="ct_bus_"+k;
 add(id,l.f,nm(k+3),`Sem autocarro em ${l.n}`,`${nm(k+3)}, de ${l.n}, tem ${70+k%18} anos e precisa de ir ao centro de saúde duas vezes por mês. O único autocarro passa às 7h10 e volta às 18h. Paga 25 € de táxi de cada vez.`,[
  ["Propor um transporte a pedido para as aldeias","Levas a proposta à Assembleia com números. Fica associada ao vosso partido.","F+0.6 L+1.2 Q:Quando terá "+l.n+" transporte a pedido para os idosos?"],
  ["Organizar boleias de voluntários do partido","Funciona durante uns meses e as pessoas falam muito bem de vocês.","L+1.8 $-0.6 N:ct_bus_vol_"+k+"@5:0.5"],
  ["Pedir à junta que resolva","A junta diz que não tem dinheiro. Ficas a meio caminho.","L+0.2"],
  ["Ignorar","A aldeia já não esperava nada.","L-0.7"]]);
 add("ct_bus_vol_"+k,l.f,"Voluntário do partido",`Os voluntários de ${l.n} estão cansados`,`O voluntário que fazia as boleias para ${l.n} diz que já fez ${30+k%25} viagens e gasta do próprio bolso. Pede ao partido que pague o gasóleo ou que pare.`,[
  ["O partido paga o gasóleo","Continua a funcionar. É caro mas é a vossa marca.","$-0.8 L+1"],
  ["Parar e explicar à aldeia","Percebem, mas fica um vazio.","L-0.4"],
  ["Usar o caso para exigir à Câmara","Bom argumento político.","F+0.5 G-0.4 Q:Vai a Câmara assumir o transporte dos idosos das aldeias?"]]); });

/* 5. Escolas e famílias */
pickN(LUG,40,67).forEach((l,k)=>{ const id="ct_esc_"+k; const t=["o pavilhão não tem aquecimento","a cantina serve comida fria","não há passadeira à porta","o telhado tem infiltrações","falta um auxiliar de ação educativa"][k%5];
 add(id,l.f,"Associação de pais de "+l.n,`Escola de ${l.n}: ${t}`,`A associação de pais da escola de ${l.n} manda fotografias: ${t}. Já falaram com a Câmara em setembro e não tiveram resposta.`,[
  ["Visitar a escola com os pais","Os pais sentem-se ouvidos. Os professores agradecem.","L+1.3 F+0.2"],
  ["Pôr o caso na Assembleia","Fica registado em ata. O executivo tem de responder.","F+0.5 L+0.6 Q:Quando vai ser resolvido o problema da escola de "+l.n+"?"],
  ["Fazer uma petição online","Juntam-se 600 assinaturas. A Câmara sente a pressão.","G-0.7 L+0.8 N:ct_esc_pet_"+k+"@3:0.5"],
  ["Responder que é competência do Ministério","Tecnicamente certo, mas soa a desculpa.","L-0.5"]]);
 add("ct_esc_pet_"+k,l.f,"Associação de pais de "+l.n,`A petição da escola de ${l.n} chegou à Câmara`,`Com as 600 assinaturas, o presidente prometeu obras «no próximo ano». Os pais querem saber se acreditam.`,[
  ["Exigir um prazo por escrito","Pressionas sem gritar.","F+0.4 K-2 Q:Qual é o prazo das obras na escola de "+l.n+"?"],
  ["Dar o benefício da dúvida","Fica a imagem de oposição responsável.","F+0.3 L+0.4"],
  ["Dizer que é promessa eleitoral","Os pais concordam, mas fica azedo.","G-0.4 L+0.3"]]); });

/* 6. Ambiente */
pickN(LUG,40,79).forEach((l,k)=>{ const id="ct_amb_"+k; const t=["há lixo despejado no mato","os contentores não são esvaziados há duas semanas","sai um cheiro forte de uma fossa","alguém está a queimar plásticos","o ribeiro está com espuma"][k%5];
 add(id,l.f,nm(k+7),`${l.n}: ${t}`,`${nm(k+7)} manda uma mensagem com fotografias: em ${l.n} ${t}. Diz que ligou para a Câmara três vezes.`,[
  ["Denunciar ao SEPNA da GNR e publicar","A GNR vai lá. O caso fica público e a Câmara fica mal.","L+1 G-0.6 F+0.2"],
  ["Organizar uma limpeza com voluntários","Vinte pessoas num sábado de manhã. Fotografias bonitas.","L+1.5 $-0.3 F+0.3"],
  ["Perguntar na Assembleia pelo plano de limpeza","Fica registado, mas é lento.","F+0.4 Q:Que plano tem a Câmara para a limpeza em "+l.n+"?"],
  ["Ignorar","Ninguém repara, a não ser quem escreveu.","L-0.5"]]); });

/* 7. Saúde */
pickN(LUG,30,97).forEach((l,k)=>{ const id="ct_sau_"+k;
 add(id,l.f,nm(k+11),`Sem médico de família em ${l.n}`,`${nm(k+11)} escreve: em ${l.n} há ${40+k*13%300} pessoas sem médico de família desde que a doutora se reformou. As consultas são marcadas às 8h por telefone e às 8h05 já não há vagas.`,[
  ["Exigir que a Câmara ofereça casa a médicos","Proposta concreta, que outros concelhos já fazem.","F+0.6 L+0.8 Q:Que incentivos dá a Câmara para fixar médicos de família?"],
  ["Fazer uma sessão pública na junta","A sala enche. As pessoas sentem que alguém se importa.","L+1.4 $-0.2"],
  ["Escrever à ULS e à ministra","Formal e bem visto. Resposta improvável.","F+0.3 L+0.4"]]); });

/* 8. Jovens */
pickN(LUG,30,113).forEach((l,k)=>{ const id="ct_jov_"+k;
 add(id,l.f,"o "+["Rafael","Diogo","Beatriz","Leonor","Tomás","Matilde"][k%6],`Jovens de ${l.n} querem ficar`,`Um grupo de jovens de ${l.n} diz que quer ficar no concelho, mas não há casas para arrendar abaixo de 600 € e o último café da aldeia fechou. Perguntam se a política serve para alguma coisa.`,[
  ["Convidá-los para a lista da junta","Dois aceitam. Gente nova dá energia ao partido.","L+1.3 F+0.4 N:ct_jov_lista_"+k+"@6:0.6"],
  ["Propor uma bolsa municipal de casas","Tens uma proposta forte para a próxima campanha.","F+0.7 Q:Quantas casas a custos controlados vai a Câmara disponibilizar?"],
  ["Organizar um encontro com um torneio de futebol","Divertido e próximo.","L+1 $-0.3"],
  ["Responder com um texto longo sobre ideologia","Não leram até ao fim.","L-0.3"]]);
 add("ct_jov_lista_"+k,l.f,"Jovens do partido em "+l.n,`Os jovens de ${l.n} querem fazer barulho`,`Os jovens que entraram para o partido querem pintar um mural em ${l.n} sobre a falta de casas. Pedem 400 € para tintas.`,[
  ["Pagar as tintas","O mural fica bonito e aparece no jornal.","$-0.4 L+1.4 F+0.3"],
  ["Pedir autorização à junta primeiro","Demora, mas evita problemas.","L+0.5"],
  ["Recusar","Saem dois do partido.","L-0.8 F-0.2"]]); });

/* 9. Indústria e emprego */
pickN(BIZ.filter(b=>b[2]==="Indústria"||b[2]==="Empresa"),36,131).forEach((b,k)=>{ const id="ct_ind_"+k;
 add(id,b[3],"Trabalhador da "+b[0],`Trabalhadores da ${b[0]} preocupados`,`Um trabalhador da ${b[0]} conta que há rumores de despedimentos e que a empresa pediu à Câmara uma isenção de derrama. Ninguém lhes explica nada.`,[
  ["Ir à porta da fábrica na mudança de turno","Falas com dezenas de trabalhadores. Fica-se a saber.","L+1.3 F+0.3"],
  ["Perguntar na Assembleia que contrapartidas a Câmara exige","Mostra seriedade.","F+0.5 Q:Que garantias de emprego exige a Câmara à "+b[0]+"?"],
  ["Pedir uma reunião com a administração","Recebem-vos com cautela. Ficas com informação que mais ninguém tem.","F+0.4 N:ct_ind_info_"+k+"@3:0.5"],
  ["Ficar de fora para não assustar investidores","Os empresários gostam, os trabalhadores não.","L-0.4 $+0.4"]]);
 add("ct_ind_info_"+k,b[3],"Administração da "+b[0],`A ${b[0]} pede discrição`,`A administração da ${b[0]} conta-vos que vai investir numa nova linha, mas só se a Câmara aprovar a ampliação. Pedem que não digam nada ainda.`,[
  ["Guardar segredo","Ganhas a confiança da empresa.","$+0.5 F+0.1"],
  ["Usar a informação para pressionar a Câmara","Funciona, mas a empresa sente-se traída.","G-0.5 F+0.4 L-0.3"],
  ["Contar aos trabalhadores","Ficam aliviados e gratos.","L+1 F+0.2"]]); });

/* 10. Segurança */
pickN(RUAS,30,149).forEach((r,k)=>{ const id="ct_seg_"+k;
 add(id,r.f,nm(k+5),`Carros a alta velocidade na ${r.n}`,`${nm(k+5)} diz que na ${r.n} os carros passam a 80 km/h e que um gato e um cão já foram atropelados este mês. Tem medo pelos netos.`,[
  ["Medir a velocidade com um radar emprestado e publicar","Os números chocam: média de 67 km/h. A Câmara tem de agir.","L+1 G-0.5 F+0.2"],
  ["Propor lombas e passadeiras elevadas","Proposta simples que os moradores percebem.","L+0.9 Q:Quando vai a Câmara pôr lombas na "+r.n+"?"],
  ["Pedir à GNR mais patrulhas","A GNR passa duas vezes e depois esquece.","L+0.3"]]); });

/* 11. Festas e tradições */
pickN(LUG,30,163).forEach((l,k)=>{ const id="ct_fes_"+k;
 add(id,l.f,"Comissão de festas de "+l.n,`Festa de ${l.n} sem apoio`,`A comissão de festas de ${l.n} diz que este ano a Câmara cortou o apoio para o palco e a iluminação. Sem isso, não há arraial.`,[
  ["Pagar uma parte com dinheiro do partido","O arraial faz-se e toda a gente sabe quem ajudou.","$-0.9 L+1.8"],
  ["Criticar o corte publicamente","A aldeia fica do vosso lado.","L+0.9 G-0.4"],
  ["Sugerir que peçam patrocínios às empresas","Ajudas a fazer contactos. Funciona a meio.","L+0.5 F+0.1"]]); });

/* 12. Água e saneamento */
pickN(LUG.filter(l=>["aroes","cep","junq","roge"].includes(l.f)),30,181).forEach((l,k)=>{ const id="ct_agua_"+k;
 add(id,l.f,nm(k+2),`${l.n} continua sem saneamento`,`${nm(k+2)} paga 90 € de cada vez que esvazia a fossa e diz que em ${l.n} o esgoto foi prometido em ${2009+k%12}. Pergunta se vai morrer sem o ver.`,[
  ["Fazer um levantamento casa a casa","Ficas com números que a Câmara não tem.","L+1.2 F+0.3 N:ct_agua_dados_"+k+"@4:0.6"],
  ["Perguntar na Assembleia pelo calendário","Pergunta incómoda para quem governa.","F+0.5 K-1 Q:Quando chega o saneamento a "+l.n+"?"],
  ["Dizer que é uma obra muito cara","É verdade, mas a resposta desilude.","L-0.6"]]);
 add("ct_agua_dados_"+k,l.f,"Moradores de "+l.n,`O levantamento de ${l.n} está pronto`,`Contaram ${20+k*7%60} casas com fossa, ${3+k%6} com problemas de infiltração. Os moradores querem entregar o documento ao presidente em mão.`,[
  ["Acompanhá-los à Câmara","Fotografia forte à porta dos Paços do Concelho.","L+1.4 G-0.6 F+0.3"],
  ["Entregar na Assembleia como documento oficial","Fica em ata e é difícil de ignorar.","F+0.6 K-2"],
  ["Mandar por email","Pouco impacto.","L+0.2"]]); });

/* 13. Animais */
pickN(LUG,20,197).forEach((l,k)=>{ add("ct_ani_"+k,l.f,nm(k+9),`Cães abandonados em ${l.n}`,`${nm(k+9)} alimenta ${3+k%6} cães abandonados em ${l.n}. O canil intermunicipal diz que está cheio. Pede ajuda antes que alguém os envenene.`,[
  ["Organizar uma campanha de adoção","Três cães arranjam casa. Muito partilhado.","L+1.2 F+0.4 $-0.2"],
  ["Exigir um canil municipal","Proposta popular.","F+0.5 Q:Quando terá Vale de Cambra um centro de recolha animal próprio?"],
  ["Dar ração do partido","Ajuda pequena, mas sentida.","L+0.6 $-0.1"]]); });

/* 14. Mensagens dos militantes (dinheiro e organização) */
for(let k=0;k<30;k++){ const f=FIDS[k%7]; const t=[["Quotas em atraso","Metade dos militantes não paga quotas desde o ano passado."],["O núcleo quer uma sede","O núcleo do partido reúne-se num café e quer uma sala própria."],["Um empresário quer doar","Um empresário oferece 3 mil € ao partido, mas pede para ser ouvido sobre uma licença."],["Discussão interna","Dois militantes discutiram nas redes e a imprensa já reparou."],["Pedido de formação","Os autarcas de freguesia pedem formação sobre orçamentos."]][k%5];
 add("ct_mil_"+k,f,"Militantes",t[0],t[1],[
  k%5===2?["Aceitar o donativo sem condições escritas","Entra dinheiro, mas fica um risco.","$+2.5 F-0.3"]:["Resolver com uma reunião geral","O partido fica mais unido.","F+0.4 $-0.2"],
  k%5===2?["Recusar o donativo","Ficas limpo. O empresário fica ofendido.","F+0.3"]:["Lançar uma campanha de angariação","Entra algum dinheiro.","$+1.2"],
  ["Deixar andar","O problema fica.","F-0.2"]]); }

/* abrir as cartas que só existem como continuação */
const CONT=new Set(); C.forEach(c=>c.ops.forEach(o=>{ const m=o[2].match(/N:([\w]+)/); if(m) CONT.add(m[1]); }));
window.CARTAS=C; window.CARTAS_CONT=CONT;

/* ---------- perguntas ao presidente na Assembleia ---------- */
/* [id, tema, texto, condição(S)→bool, [[resposta do presidente, resultado, efeito no executivo (m opinião, k credibilidade), efeito para quem perguntou (F)]]] */
window.PERG=[
 ["divida","Finanças","A dívida da Câmara está em {DIVIDA}. Como explica este valor aos cambrenses?",S=>true,[
  ["Explicar com números o que foi investido","Mostra os quadros e as obras feitas. A sala acalma.","m+0.3 k+1","F-0.2"],
  ["Lembrar a dívida que herdou","Atira a culpa ao passado. Funciona com os seus, irrita os outros.","m-0.3","F+0.3"],
  ["Prometer reduzir até ao fim do mandato","Fica com uma promessa difícil.","k-1 f:promessa_divida","F+0.2"]]],
 ["obras","Obras","Há {OBRAS} obras em curso. Quantas vão acabar dentro do prazo?",S=>S.obras.length>0,[
  ["Dar o calendário obra a obra","Transparente. A oposição fica sem argumentos.","k+2","F-0.3"],
  ["Dizer que as obras atrasam em todo o país","Verdade, mas soa a desculpa.","m-0.4","F+0.4"],
  ["Convidar a oposição a visitar as obras","Gesto aberto. Bem visto pelos jornais.","m+0.4","F+0.1"]]],
 ["freg","Freguesias","{FREG_MAU} sente-se esquecida. O que vai fazer pela freguesia este ano?",S=>true,[
  ["Anunciar um investimento na freguesia","Agrada à freguesia, mas custa.","c-60k l+2 m+0.2","F-0.1"],
  ["Remeter para o orçamento do próximo ano","Ninguém fica contente.","l-1","F+0.4"],
  ["Ir à freguesia na semana seguinte","Bom gesto, que tem de cumprir.","l+1 f:visita_prometida","F+0.1"]]],
 ["desemp","Emprego","O desemprego está nos {DESEMP}. Que empresas trouxe para o concelho?",S=>true,[
  ["Listar os investimentos aprovados","Mostra trabalho feito.","k+1","F-0.2"],
  ["Anunciar uma feira de emprego","Medida rápida e visível.","c-15k m+0.3","F+0.1"],
  ["Dizer que o emprego não depende da Câmara","Parece desinteresse.","m-0.6","F+0.5"]]],
 ["imi","Impostos","Porque não baixa o IMI, se a Câmara tem {CASH} no banco?",S=>true,[
  ["Explicar que o dinheiro está comprometido em obras","Argumento técnico, aceite a meio.","k+0.5","F+0.1"],
  ["Prometer estudar a descida","Ganha tempo, mas fica a pressão.","m+0.2 f:estudar_imi","F+0.2"],
  ["Acusar a oposição de demagogia","A sala aquece. Os jornais falam de tensão.","m-0.3","F+0.4"]]],
 ["transp","Transportes","Quantos lugares do concelho ficam sem autocarro ao fim de semana?",S=>true,[
  ["Anunciar transporte a pedido nas aldeias","Medida popular, com custo mensal.","c-20k L+0.4 m+0.3","F+0.2"],
  ["Remeter para a Área Metropolitana do Porto","Verdade, mas ninguém quer saber.","m-0.3","F+0.3"],
  ["Prometer rever a rede","Fica prometido.","k-0.5","F+0.1"]]],
 ["saude","Saúde","Quantos cambrenses estão sem médico de família e o que fez a Câmara?",S=>true,[
  ["Anunciar casas para médicos","Proposta sólida que custa dinheiro.","c-40k sau+2 m+0.3","F+0.1"],
  ["Dizer que é competência do Ministério","Correto e frio.","m-0.4","F+0.4"],
  ["Pedir uma reunião com a ULS em conjunto com a oposição","Gesto de união.","m+0.4 k+1","F+0.2"]]],
 ["jovens","Habitação","Onde vão viver os jovens de Vale de Cambra com rendas a 600 €?",S=>true,[
  ["Anunciar um programa de renda acessível","Grande compromisso.","c-80k hab+2 m+0.4","F+0.1"],
  ["Falar das casas que já estão em construção","Ajuda se houver obra feita.","k+0.5","F+0"],
  ["Dizer que é o mercado a funcionar","Cai muito mal.","m-0.8","F+0.6"]]],
 ["ambiente","Ambiente","Porque continua o rio Caima a aparecer com espuma?",S=>true,[
  ["Anunciar fiscalização às empresas","Agrada aos ambientalistas, irrita a indústria.","amb+2 m+0.2","F+0"],
  ["Dizer que a APA está a investigar","Passa a bola.","m-0.2","F+0.3"],
  ["Apresentar análises à água","Se forem boas, acaba a discussão.","k+1","F-0.2"]]],
 ["transparencia","Transparência","Pode publicar todos os ajustes diretos dos últimos 12 meses?",S=>true,[
  ["Publicar tudo no site","Transparência total. A oposição fica sem tema.","k+2","F-0.4"],
  ["Dizer que já estão no portal BASE","É verdade. A pergunta perde força.","k+0.5","F+0"],
  ["Recusar e acusar a oposição de suspeitas","Dá ideia de que há algo a esconder.","k-3 m-0.5","F+0.7"]]],
 ["seguranca","Segurança","Houve {ASSALTOS} assaltos este ano. Onde está o policiamento?",S=>true,[
  ["Anunciar videovigilância no centro","Medida visível e polémica.","c-35k seg+2 m+0.2","F+0.1"],
  ["Pedir mais efetivos à GNR","Correto, sem efeito imediato.","k+0.3","F+0.2"],
  ["Dizer que Vale de Cambra é seguro","Os números dizem outra coisa.","m-0.5","F+0.4"]]],
 ["cultura","Cultura","Quanto gasta a Câmara em cultura por habitante?",S=>true,[
  ["Anunciar uma temporada no Centro de Artes","Boa notícia para as associações.","c-25k cul+2 m+0.2","F+0"],
  ["Dar o número e comparar com concelhos vizinhos","Se for bom, ganha.","k+0.5","F+0"],
  ["Dizer que há prioridades mais urgentes","Associações desiludidas.","cul-1 m-0.3","F+0.3"]]],
 ["promessas","Promessas","Das promessas da campanha, quantas cumpriu?",S=>S.promessas&&S.promessas.length>0,[
  ["Apresentar o balanço promessa a promessa","Corajoso. Se estiver bem, ganha muito.","k+2","F-0.3"],
  ["Dizer que o mandato ainda não acabou","Resposta de quem está atrasado.","k-1","F+0.4"],
  ["Mudar de assunto para a oposição","A sala vaia.","m-0.5 k-1","F+0.5"]]],
 ["festas","Festas","Porque cortou o apoio às festas das aldeias?",S=>true,[
  ["Repor o apoio","As aldeias ficam contentes.","c-18k L+0.4","F+0.2"],
  ["Explicar que o dinheiro foi para estradas","Uns percebem, outros não.","m-0.1","F+0.2"],
  ["Negar o corte","Os documentos dizem outra coisa.","k-2","F+0.6"]]],
 ["custom","A pergunta da carta","{TXT}",S=>false,[
  ["Responder com dados e datas","Resposta séria. Fica registado.","k+1","F+0"],
  ["Prometer resolver","Fica uma promessa no ar.","m+0.2 k-0.5","F+0.2"],
  ["Desvalorizar a questão","Os moradores que escreveram não gostam.","m-0.4 l-1","F+0.5"]]]
];

/* ---------- comentários nas redes durante a campanha ---------- */
const T=[["«Vocês só aparecem em época de eleições.»","resposta"],["«Qual é a vossa proposta para as aldeias?»","proposta"],["«O vosso candidato nem é de cá.»","ataque"],["«Gostei do debate, mas faltou falar de saúde.»","elogio"],["«Mais promessas que nunca vão cumprir.»","ataque"],["«Vão baixar os impostos ou não?»","proposta"],["«Onde estiveram nos últimos quatro anos?»","ataque"],["«O meu filho emigrou porque aqui não há trabalho.»","resposta"],["«Boa sorte! Precisamos de gente nova.»","elogio"],["«Vocês são todos iguais.»","ataque"],["«E as estradas de Arões?»","proposta"],["«Partilhei o vosso vídeo, está muito bom.»","elogio"],["«Quem paga as vossas campanhas?»","ataque"],["«Que vão fazer pelos idosos que vivem sozinhos?»","proposta"],["«O centro da cidade está morto à noite.»","resposta"],["«Vi o vosso outdoor, mas não percebi a mensagem.»","resposta"],["«Tenho uma empresa e ninguém me ajuda com licenças.»","proposta"],["«Gosto da vossa cor, mas não da vossa ideia.»","ataque"],["«Os bombeiros precisam de apoio a sério.»","proposta"],["«Votei no outro partido da última vez e arrependi-me.»","elogio"]];
const RESP={resposta:[["Responder com empatia e uma proposta concreta",1.0],["Responder com um link para o programa",0.3],["Responder em tom defensivo",-0.6]],
 proposta:[["Explicar a proposta em três frases simples",1.0],["Convidar a pessoa para um café",0.7],["Copiar e colar o programa inteiro",-0.2]],
 ataque:[["Responder com calma e factos",0.8],["Ignorar",0],["Responder à letra",-0.9]],
 elogio:[["Agradecer e pedir que partilhe",0.9],["Pôr só um gosto",0.2],["Responder com uma frase feita",-0.1]]};
window.REDES=[]; FIDS.forEach((f,i)=>T.forEach((t,j)=>{ const lug=LUG.filter(l=>l.f===f); const l=lug.length?lug[(i*7+j*3)%lug.length].n:""; window.REDES.push({id:"r"+i+"_"+j,quem:NOMES[(i*5+j)%NOMES.length]+(l?", de "+l:""),txt:t[0],tipo:t[1],f,ops:RESP[t[1]]}); }));

/* ---------- perguntas sobre o concelho, para preparar os debates ---------- */
const FN={spc:"São Pedro de Castelões",vc:"Vila Chã, Codal e Vila Cova de Perrinho",mac:"Macieira de Cambra",roge:"Roge",cep:"Cepelos",junq:"Junqueira",aroes:"Arões"};
const Q=[];
pickN(LUG,140,211).forEach((l,k)=>{ const outros=pickN(FIDS.filter(x=>x!==l.f),3,k+5); const ops=[l.f].concat(outros); Q.push({p:`Em que freguesia fica o lugar de ${l.n}?`,ops:ops.map(x=>FN[x]),ok:0,ex:`${l.n} fica em ${FN[l.f]}.`}); });
pickN(RUAS,120,223).forEach((r,k)=>{ const outros=pickN(FIDS.filter(x=>x!==r.f),3,k+9); Q.push({p:`A ${r.n} fica em que freguesia?`,ops:[r.f].concat(outros).map(x=>FN[x]),ok:0,ex:`A ${r.n} é de ${FN[r.f]}${r.lug?", em "+r.lug:""}.`}); });
const SET=[...new Set(BIZ.map(b=>b[2]))];
pickN(BIZ.filter(b=>b[2]!=="Comércio"&&b[2]!=="Loja"&&b[2]!=="Empresa"),100,239).forEach((b,k)=>{ const outros=pickN(SET.filter(x=>x!==b[2]&&x!=="Comércio"&&x!=="Loja"&&x!=="Empresa"),3,k+13); Q.push({p:`O que é «${b[0]}»?`,ops:[b[2]].concat(outros),ok:0,ex:`«${b[0]}» é ${b[2].toLowerCase()}, em ${FN[b[3]]}.`}); });
[["Qual é a freguesia mais populosa do concelho?",["São Pedro de Castelões","Arões","Junqueira","Roge"],"São Pedro de Castelões tem cerca de 6 800 habitantes."],
 ["Qual é a maior freguesia em área?",["Arões","Macieira de Cambra","Roge","São Pedro de Castelões"],"Arões é a freguesia de montanha e a maior do concelho."],
 ["Que rio atravessa o concelho?",["Caima","Vouga","Douro","Antuã"],"O rio Caima passa por Roge, Cepelos e pela cidade."],
 ["Quantas freguesias tem Vale de Cambra?",["7","9","5","11"],"São 7 freguesias, contando as uniões."],
 ["Até 1926, o concelho chamava-se…",["Cambra","Macieira","Caima","Castelões"],"Chamava-se concelho de Cambra, com sede em Macieira de Cambra."],
 ["Em que distrito fica Vale de Cambra?",["Aveiro","Porto","Viseu","Coimbra"],"Pertence ao distrito de Aveiro e à Área Metropolitana do Porto."],
 ["Qual destes concelhos faz fronteira com Vale de Cambra?",["Arouca","Mealhada","Ovar","Espinho"],"Arouca fica a nascente, do lado de Cepelos e Arões."],
 ["Que serra fica a nascente do concelho?",["Serra da Freita","Serra da Estrela","Serra do Marão","Serra do Caramulo"],"A Serra da Freita, partilhada com Arouca e São Pedro do Sul."],
 ["Que aldeia de Roge foi recuperada para turismo?",["Trebilhadouro","Paredes","Cavião","Lordelo"],"A aldeia de Trebilhadouro, em Roge."],
 ["Que produto típico é associado a Arões?",["Cabrito da Gralheira","Ovos moles","Leitão","Pastéis de Tentúgal"],"O cabrito da Gralheira e a carne arouquesa."]].forEach(x=>Q.push({p:x[0],ops:x[1],ok:0,ex:x[2]}));
window.QUIZ=Q;
/* cenários que só aparecem como consequência */
if(window.CEN&&!window.CEN.some(c=>c[0]==="x_pub_volta")) window.CEN.push(
 ["x_pub_volta","assembleia",1,"*","Os moradores voltam à Assembleia","Os moradores a quem prometeste resolver o problema voltaram à sessão. Trazem fotografias: está tudo igual. Os deputados da oposição esfregam as mãos.",[["Mostrar o que já foi feito e dar nova data","Acalma a sala, mas é a última oportunidade.","c-20k l+1 k-1"],["Pedir desculpa e resolver este mês","Custa, mas recuperas a confiança.","c-45k l+2 m+0.5 k+1"],["Dizer que os serviços estão a tratar","A sala vaia. Sai nos jornais.","l-2 m-1 k-3"]],"false"],
 ["x_despejo","habitacao",1,"*","Despejos nos jornais nacionais","Um canal de televisão filma uma idosa a sair de casa com os móveis na rua. O vídeo tem 400 mil visualizações. O Governo pede explicações.",[["Realojar a família imediatamente e pedir desculpa","Atenua o estrago.","c-60k m+1 k+1"],["Dar uma conferência de imprensa a explicar a obra","Metade do país não te ouve.","m-1"],["Não comentar","O caso cresce.","m-3 k-5"]],"false"]);
})();
