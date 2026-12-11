/* Mais cenários (mesmo formato de cenarios.js) */
window.CEN=window.CEN.concat([
/* ---- Água e esgotos (mais) ---- */
["esg_ribeira_espuma","esgotos",2,"*","Espuma branca numa ribeira de {F}","Apareceu espuma e cheiro químico numa ribeira. Pode ser descarga de uma fábrica.",[
 ["Chamar o SEPNA da GNR e a APA","Encontram a origem. Multa para a empresa.","amb+3 k+1"],
 ["Mandar recolher amostras e esperar","Resultados em 3 semanas.","c-3k amb+0 fu:esg_ribeira_res@1:0.8"],
 ["Não fazer nada","Morrem peixes.","amb-4 m-2"]]],
["esg_ribeira_res","esgotos",0,"*","Resultado das análises da ribeira","Era detergente industrial em excesso.",[
 ["Publicar o resultado e notificar","Transparência.","k+2 amb+2"],
 ["Resolver com a empresa em silêncio","Sem barulho.","amb+1 k-1"]]],
["esg_tampa","esgotos",2,"u","Tampa de esgoto solta na {R}","Uma tampa de saneamento solta fez cair um ciclista.",[
 ["Trocar todas as tampas soltas da rua","Rua segura.","c-6k l+1 seg+1"],
 ["Trocar só essa","Barato.","c-500 l+0"],
 ["Pagar a bicicleta do ciclista também","Gesto simpático.","c-1k l+1 m+1"]]],
["esg_tarifa","esgotos",1,"","Tarifa da água sobe por causa do regulador","O regulador obriga a cobrir os custos. A fatura média sobe 4 euros.",[
 ["Aplicar e explicar","Correto, mas impopular.","c+60k m-2"],
 ["Câmara absorve a subida","Popular. Caro.","c-60k m+1"],
 ["Subir só a quem gasta mais","Justo para famílias pequenas.","c+30k m+0"]]],
["esg_piscina_agua","esgotos",1,"r","Piscinas privadas na seca","Em plena seca, há quem encha piscinas com água da rede em {F}.",[
 ["Proibir enchimentos no verão","Poupança de água. Alguns protestam.","l-1 e+2"],
 ["Pedir civismo","Pouco efeito.",""]],"H.m()>=5&&H.m()<=8"],
/* ---- Ruas e mobilidade (mais) ---- */
["rua_nome","ruas",1,"*","Dar nome de pessoa à {R}","Uma associação pede para mudar o nome da {R} para homenagear um antigo professor.",[
 ["Aceitar, ouvindo os moradores","Os moradores concordam. Cerimónia simples.","c-2k l+1 cul+1"],
 ["Recusar mudanças de nome","As moradas ficam iguais. Os correios agradecem.",""],
 ["Pôr o nome numa praça nova","Agrada a todos.","c-4k cul+1"]]],
["rua_trotinetas","ruas",1,"u","Trotinetes elétricas chegam ao centro","Uma empresa quer pôr 50 trotinetes partilhadas no centro.",[
 ["Aceitar com regras de estacionamento","Jovens usam. Passeios mais livres.","c+5k mob+1 amb+1"],
 ["Recusar","Nada muda.",""],
 ["Aceitar sem regras","Trotinetes em todo o lado.","mob+1 l-2"]]],
["rua_ponte","ruas",2,"*","Ponte antiga com fissuras em {F}","Uma ponte pequena sobre uma ribeira tem fissuras. Passa lá o autocarro escolar.",[
 ["Fechar e reforçar já","Desvio de 4 km durante 2 meses.","c-140k l-1 seg+2 fu:ponte_ok@2:1"],
 ["Limitar a 3,5 toneladas","O autocarro escolar tem de dar a volta.","l-2 edu-1"],
 ["Pedir mais estudos","Risco a correr.","fu:ponte_cai@6:0.25"]]],
["ponte_ok","ruas",0,"*","Ponte reaberta em {F}","A ponte foi reforçada e reabriu.",[["Reabrir com a Junta","Alívio.","l+4"]]],
["ponte_cai","ruas",0,"*","Ponte cede em {F}","Parte da ponte cedeu de noite. Ninguém se magoou por sorte.",[
 ["Ponte nova de urgência","Custa o dobro.","c-320k m-3 k-3"],
 ["Ponte metálica provisória","Rápido.","c-90k m-2"]]],
["rua_iluminacao","ruas",2,"r","Aldeia às escuras em {F}","Seis candeeiros avariados há meses numa rua de {F}.",[
 ["Reparar com LED","Rua segura e mais barata.","c-7k l+2 seg+1"],
 ["Pedir à E-Redes","A E-Redes demora.","l-1"]]],
["rua_estacionamento_abuso","ruas",1,"u","Carros em cima do passeio na {R}","Os carros estacionam nos passeios. Carrinhos de bebé vão pela estrada.",[
 ["Pilaretes e fiscalização","Passeio livre.","c-9k l+2 seg+1"],
 ["Só fiscalização","Multas. Algumas queixas.","c+3k l+0"],
 ["Pintar lugares no passeio","Os peões perdem.","l-1"]]],
["rua_alcatrao_eleicoes","ruas",1,"*","Pedido de alcatrão antes das eleições","Moradores de {F} pedem alcatrão na rua. Faltam meses para as eleições.",[
 ["Alcatroar","Os moradores gostam. A oposição diz que é eleitoralismo.","c-70k l+4 k-1"],
 ["Pôr no plano de obras normal","Fica para o ano.","l-1"]],"H.elecSoon()"],
["rua_lombas_ambulancia","ruas",1,"*","Bombeiros queixam-se das lombas","As lombas na {R} atrasam as ambulâncias.",[
 ["Trocar por almofadas que deixam passar ambulâncias","Bom meio-termo.","c-10k seg+1"],
 ["Tirar as lombas","Os carros voltam a correr.","seg-1 l-1"],
 ["Manter","Os bombeiros insistem.",""]]],
/* ---- Empresas (mais) ---- */
["emp_pagamentos","empresas",2,"","Fornecedores queixam-se de atrasos","Pequenas empresas dizem que a Câmara demora 90 dias a pagar.",[
 ["Pagar tudo a 30 dias","Fornecedores contentes. Precisas de liquidez.","c-150k rpsd+1 rcds+1 m+1"],
 ["Pagar aos mais pequenos primeiro","Justo.","c-60k m+1"],
 ["Manter","As empresas deixam de concorrer.","m-1"]]],
["emp_hotel","empresas",1,"","Investidor quer hotel no concelho","Um grupo quer construir um hotel de 60 quartos. Pede isenção de taxas.",[
 ["Isentar taxas","Hotel avança. 25 empregos.","j+25 cul+2 c-40k"],
 ["Cobrar taxas normais","O investidor pensa duas vezes.","fu:hotel_decide@3:0.5"],
 ["Propor terreno municipal em troca de empregos locais","Negócio bom para os dois.","j+30 cul+2 c+50k"]]],
["hotel_decide","empresas",0,"","Investidor do hotel decide","O investidor aceitou pagar as taxas e avança.",[["Ótimo","Receita e empregos.","c+40k j+25 cul+2"]]],
["emp_cooperativa","empresas",1,"","Cooperativa agrícola precisa de armazém","A Cooperativa Agrícola dos Lavradores quer um armazém frigorífico.",[
 ["Apoiar com 50 mil","Os agricultores ganham com isso.","c-50k L+1"],
 ["Ajudar na candidatura a fundos","Mais lento.","c-2k fu:coop_ok@5:0.6"]]],
["coop_ok","empresas",0,"","Armazém da cooperativa aprovado","Os fundos chegaram. O armazém avança.",[["Ótimo","Os agricultores celebram.","L+1 m+1"]]],
["emp_mercado","empresas",2,"u","Mercado Municipal meio vazio","Metade das bancas do Mercado Municipal estão fechadas.",[
 ["Rendas grátis no primeiro ano para novos vendedores","Bancas ocupadas.","c-15k l+2 cul+1"],
 ["Mercado ao sábado com produtores e música","Mais gente.","c-12k cul+2"],
 ["Nada","O mercado morre devagar.","l-1"]]],
["emp_despedimento_coletivo","empresas",1,"","Fábrica de {F} fecha","Uma fábrica pequena de {F} fechou. 35 pessoas sem trabalho.",[
 ["Gabinete de emprego para estas pessoas","Metade arranja trabalho em 3 meses.","c-15k u+0.1 j-15"],
 ["Nada","35 famílias em dificuldade.","u+0.3 j-35 m-2"]]],
["emp_drones","empresas",1,"","Empresa de drones quer testar na serra","Uma empresa quer fazer testes de entrega de medicamentos às aldeias com drones.",[
 ["Aceitar como piloto","Inovação e notícias boas.","sau+1 mob+1 m+1"],
 ["Recusar","Nada.",""]]],
/* ---- Agricultura e floresta (mais) ---- */
["agri_mercado_produtores","agricultura",1,"r","Produtores de {F} querem vender direto","Querem uma banca no centro para vender legumes e queijo.",[
 ["Banca grátis ao sábado","Bom para todos.","l+2 cul+1"],
 ["Cobrar como aos outros","Justo, mas poucos aderem.","l+0"]]],
["agri_baldios","agricultura",1,"r","Conflito nos baldios de {F}","Os compartes discutem o uso das terras comunitárias.",[
 ["Mediação da Câmara","Acordo.","c-2k l+2"],
 ["Não intervir","A briga continua.","l-2"]]],
["agri_floresta_cadastro","agricultura",1,"","Terrenos sem dono conhecido","Muitos terrenos florestais não têm dono identificado.",[
 ["Avançar com o cadastro simplificado","Melhor gestão da floresta.","c-40k amb+2"],
 ["Deixar","Terrenos ao abandono.","amb-1"]]],
["agri_vinho","agricultura",1,"","Produtores querem rota do vinho","Pequenos produtores pedem uma rota turística.",[
 ["Apoiar","Mais turistas.","c-10k cul+1"],
 ["Não","Nada.",""]]],
["agri_espanta","agricultura",1,"r","Canhões de gás contra pássaros em {F}","Um agricultor usa canhões de gás que fazem estrondos de 5 em 5 minutos.",[
 ["Limitar horários","Equilíbrio.","l+1"],
 ["Proibir","Agricultor furioso.","l-1"]]],
/* ---- Saúde e social (mais) ---- */
["saude_farmacia","saude",1,"r","Farmácia de {F} quer fechar","A única farmácia de {F} diz que não tem lucro.",[
 ["Apoio à renda da farmácia","Fica aberta.","c-12k l+3 sau+1"],
 ["Entrega de medicamentos pela Junta","Solução criativa.","c-6k sau+1 l+1"],
 ["Nada","Idosos fazem 10 km por medicamentos.","l-4 sau-1"]]],
["saude_dentista","saude",1,"","Dentista para crianças","Proposta de dentista municipal para alunos do primeiro ciclo.",[
 ["Avançar","Pais muito contentes.","c-40k sau+2 edu+1 m+1"],
 ["Não","Nada.",""]]],
["saude_saude_mental","saude",1,"","Psicólogo nas escolas","Os diretores pedem psicólogos para os alunos.",[
 ["Contratar dois","Grande diferença nas escolas.","c-55k sau+2 edu+2"],
 ["Contratar um","Ajuda.","c-28k sau+1 edu+1"],
 ["Não","Os diretores lamentam.","edu-1"]]],
["social_violencia","social",1,"","Pedido de casa abrigo","A rede social pede uma casa de acolhimento temporária para vítimas.",[
 ["Ceder uma casa municipal","Resposta essencial.","c-20k seg+2 m+1"],
 ["Encaminhar para concelhos vizinhos","As vítimas têm de sair da terra.","seg-1"]]],
["social_cuidadores","social",1,"","Cuidadores informais exaustos","Famílias que cuidam de idosos acamados pedem descanso.",[
 ["Programa de descanso ao fim de semana","Muito agradecido.","c-30k sau+2 m+1"],
 ["Formação para cuidadores","Útil.","c-6k sau+1"]]],
["social_sem_abrigo","social",1,"u","Pessoa sem-abrigo no centro","Um homem dorme na entrada de um prédio na {R}.",[
 ["Equipa social e alojamento","Aceita ajuda.","c-4k m+1"],
 ["Pedir à GNR para o retirar","Muita gente acha desumano.","m-2"]]],
/* ---- Educação e juventude (mais) ---- */
["edu_transporte","educacao",2,"r","Alunos de {F} saem às 7h para a escola","O autocarro escolar faz muitas voltas e os alunos saem de casa muito cedo.",[
 ["Mais um circuito de autocarro","Saem 40 minutos mais tarde.","c-35k edu+2 l+2"],
 ["Táxis escolares para os mais longe","Mais flexível.","c-25k edu+1 l+1"],
 ["Manter","Os pais protestam.","l-2"]]],
["edu_auxiliares","educacao",2,"","Faltam auxiliares nas escolas","Escolas com casas de banho fechadas por falta de pessoal.",[
 ["Contratar 8 auxiliares","Escolas funcionam bem.","c-90k edu+3"],
 ["Bolsa de substitutos","Remedeia.","c-25k edu+1"],
 ["Pedir ao Ministério","Nada muda.","edu-1"]]],
["edu_erasmus","educacao",1,"","Escola quer Erasmus","Uma escola quer levar alunos à Polónia e receber alunos de lá.",[
 ["Apoiar a viagem","Alunos fazem amigos na Europa.","c-8k edu+1 cul+1"],
 ["Não","Nada.",""]]],
["juv_conselho","juventude",1,"","Criar Conselho Municipal da Juventude","Os jovens querem voz nas decisões.",[
 ["Criar e ouvir a sério","Jovens mais envolvidos.","c-3k m+1"],
 ["Criar só no papel","Ninguém aparece.","k-1"]]],
["juv_emprego_verao","juventude",1,"","Emprego de verão para jovens","Proposta de dar trabalho de verão a 30 jovens na Câmara.",[
 ["Avançar","Jovens ganham experiência.","c-30k m+1"],
 ["Não","Nada.",""]],"H.m()>=3&&H.m()<=6"],
/* ---- Cultura e desporto (mais) ---- */
["cul_banda","cultura",1,"*","Banda filarmónica de {F} precisa de instrumentos","Os instrumentos têm 30 anos.",[
 ["Comprar instrumentos","Concerto de agradecimento.","c-25k cul+2 l+2"],
 ["Apoiar metade","Metade dos instrumentos.","c-12k cul+1 l+1"]]],
["cul_rancho","cultura",1,"*","Rancho folclórico de {F} sem jovens","O rancho pode acabar.",[
 ["Apoio para trajes e viagens","Entram jovens novos.","c-6k cul+2 l+1"],
 ["Nada","O rancho fecha.","cul-1 l-1"]]],
["cul_teatro","cultura",1,"","Companhia de teatro quer residência","Uma companhia quer ensaiar num pavilhão municipal.",[
 ["Ceder espaço","Espetáculos no concelho.","cul+2"],
 ["Não","Vão embora.",""]]],
["cul_festival_literario","cultura",1,"","Festival literário","Proposta de reforçar o festival literário com autores nacionais.",[
 ["Reforçar","Mais público.","c-30k cul+2"],
 ["Manter pequeno","Fica igual.","cul+0"]]],
["desp_campo","desporto",2,"*","Clube de {F} pede relvado sintético","O campo de terra fica um lamaçal no inverno.",[
 ["Relvado sintético","Mais crianças a jogar.","c-280k cul+3 l+4"],
 ["Drenagem do campo","Melhora sem gastar tanto.","c-40k cul+1 l+1"],
 ["Não","O clube perde atletas.","l-2"]]],
["desp_piscina_horario","desporto",1,"","Piscina municipal com horário curto","As pessoas que trabalham não conseguem ir à piscina.",[
 ["Abrir até às 22h","Mais utentes. Mais custos.","c-20k cul+1 sau+1"],
 ["Manter","Queixas.",""]]],
["desp_caminhada","desporto",1,"","Caminhada solidária","Uma IPSS quer fazer uma caminhada pela serra.",[
 ["Apoiar com logística","Muita gente participa.","c-3k cul+1 m+1"],
 ["Não","Nada.",""]]],
/* ---- Habitação (mais) ---- */
["hab_rendas","habitacao",2,"","Rendas sobem 20%","As rendas subiram muito. Jovens e famílias sofrem.",[
 ["Programa de arrendamento acessível com proprietários","A Câmara garante a renda e os proprietários baixam o preço.","c-60k hab+3 m+1"],
 ["Pedir ao Governo","Nada muda.","hab-1"]]],
["hab_bairro","habitacao",1,"u","Bairro social degradado em {F}","Humidade e janelas partidas no bairro municipal.",[
 ["Reabilitação completa","Famílias muito agradecidas.","c-300k hab+4 l+4"],
 ["Reparações urgentes","Remedeia.","c-60k hab+1 l+1"],
 ["Nada","Os moradores protestam.","l-3 hab-1"]]],
["hab_condominio","habitacao",1,"u","Prédio sem elevador com idosos","Idosos de um prédio na {R} não saem de casa porque não há elevador.",[
 ["Apoio a 50% para elevadores","Idosos voltam à rua.","c-30k sau+1 l+1"],
 ["Não","Nada.",""]]],
/* ---- Ambiente e energia (mais) ---- */
["amb_biomassa","ambiente",1,"","Central de biomassa proposta","Uma empresa quer usar restos florestais para energia. Ajuda a limpar a floresta.",[
 ["Aceitar","Floresta mais limpa. Camiões na estrada.","amb+2 j+10 l-1"],
 ["Recusar","Nada muda.",""]]],
["amb_hortas","ambiente",1,"u","Hortas urbanas","Terreno municipal vazio pode virar hortas para famílias.",[
 ["Criar 40 hortas","Muita procura.","c-15k amb+2 cul+1"],
 ["Não","Fica o mato.",""]]],
["amb_plasticos","ambiente",1,"","Plástico nas festas","Proposta de copos reutilizáveis em todas as festas apoiadas pela Câmara.",[
 ["Obrigar","Menos lixo. As comissões resmungam.","amb+2 l-1"],
 ["Oferecer copos","Toda a gente gosta.","c-8k amb+2"]]],
["amb_carros_eletricos","ambiente",1,"","Carregadores elétricos","Há poucos carregadores no concelho.",[
 ["Instalar 10","Mais carros elétricos.","c-60k amb+1 mob+1"],
 ["Deixar aos privados","Lento.",""]]],
/* ---- Política (mais) ---- */
["pol_vereador_acusa","politica",2,"","Vereador do {P} acusa-te de mentir","Numa reunião de câmara, o vereador do {P} diz que escondes o valor real da dívida.",[
 ["Mostrar as contas na hora","Fica claro que dizes a verdade.","k+2 r{P}-2"],
 ["Pedir desculpa se houve erro","Parece fraqueza, mas honesto.","k+1 m-1"],
 ["Sair da sala","Muito mal visto.","m-3 k-2"]]],
["pol_coligacao_pedido","politica",2,"","{P} oferece acordo pontual","O {P} oferece votar o próximo orçamento em troca de uma obra na freguesia que mais lhe interessa.",[
 ["Aceitar","Orçamento garantido.","r{P}+8 c-150k L+1"],
 ["Recusar","Ficas sem garantia.","r{P}-3"],
 ["Contraproposta mais barata","Aceitam metade.","r{P}+4 c-60k"]]],
["pol_presidente_junta_muda","politica",1,"","Presidente da Junta muda de partido","O presidente da Junta de {F} deixou o partido e diz que vai trabalhar contigo.",[
 ["Aceitar o apoio","Ganhas um aliado.","l+3"],
 ["Manter distância","Ficas neutro.",""]]],
["pol_militantes","politica",1,"","Militantes do teu partido descontentes","Dizem que só ouves os técnicos e não o partido.",[
 ["Reunião aberta com os militantes","Ficam contentes.","m+0 x:fundos+3000"],
 ["Ignorar","Alguns saem.","x:fundos-2000"]]],
["pol_debate_tv","media",1,"","Televisão regional convida para debate","Um programa quer um debate sobre a indústria do concelho.",[
 ["Ir e falar de números","Bom desempenho.","m+1 k+1"],
 ["Mandar um vereador","Menos impacto.",""]]],
["pol_redes_ataque","media",2,"","Página anónima ataca-te nas redes","Uma página anónima publica todos os dias críticas e memes.",[
 ["Ignorar e trabalhar","As pessoas percebem com o tempo.","m+0"],
 ["Responder a cada post","Dás-lhe mais visibilidade.","m-1"],
 ["Fazer queixa","Notícia de que queres calar críticos.","m-2 k-1"]]],
/* ---- Segurança e proteção civil (mais) ---- */
["seg_gnr_posto","seguranca",1,"r","Posto da GNR pode fechar em {F}","O Ministério quer concentrar postos.",[
 ["Oferecer instalações municipais","O posto fica.","c-30k seg+2 l+3"],
 ["Protestar","O posto fecha mesmo.","seg-2 l-3"]]],
["seg_cheia_plano","seguranca",1,"","Plano para cheias do Caima","Os técnicos propõem um plano de alerta para cheias.",[
 ["Avançar com sensores e sirenes","Mais segurança junto ao rio.","c-50k seg+2"],
 ["Não","Fica igual.",""]]],
["seg_desfibrilhadores","seguranca",1,"","Desfibrilhadores na rua","Proposta de pôr desfibrilhadores em 10 locais.",[
 ["Avançar e dar formação","Pode salvar vidas.","c-25k sau+2 seg+1"],
 ["Não","Nada.",""]]],
/* ---- Finanças (mais) ---- */
["fin_venda_edificio","financas",1,"","Vender edifício municipal vazio","Uma antiga escola está vazia há 10 anos. Há um comprador.",[
 ["Vender","Receita.","c+250k"],
 ["Reabilitar para associações","Uso público.","c-180k cul+2"],
 ["Deixar","Degrada-se.","cul-1"]]],
["fin_derrama_isencao","financas",1,"","Empresas pequenas pedem isenção de derrama","As empresas com menos de 150 mil euros de faturação pedem isenção.",[
 ["Isentar","Pequenas empresas contentes.","c-30k rpsd+2 rcds+2"],
 ["Manter","Nada muda.",""]]],
["fin_orcamento_participativo","financas",1,"","Orçamento participativo","Proposta: os cidadãos escolhem como gastar 200 mil euros.",[
 ["Criar","Muita participação.","c-200k L+2 k+2 m+1"],
 ["Não","Nada.",""]]],
["fin_fatura_luz","financas",1,"","Fatura da luz da Câmara dispara","O preço da eletricidade subiu muito.",[
 ["Desligar iluminação decorativa à noite","Poupança.","c+20k amb+1 seg-1"],
 ["Pagar","Fica caro.","c-40k"]],"!H.flag('led')"],
/* ---- Turismo (mais) ---- */
["tur_caravanas","turismo",1,"r","Autocaravanas acampam na serra em {F}","Dezenas de autocaravanas param sem condições.",[
 ["Área de serviço para autocaravanas","Turistas gastam cá.","c-40k cul+1 amb+1"],
 ["Proibir","Turistas vão embora.","amb+1"]]],
["tur_posto","turismo",1,"","Posto de turismo fechado ao domingo","Os turistas chegam ao domingo e encontram tudo fechado.",[
 ["Abrir ao domingo","Mais visitas.","c-12k cul+1"],
 ["Não","Nada.",""]]],
["tur_bicicleta","turismo",1,"","Ecopista e bicicletas","Uma empresa quer alugar bicicletas elétricas para a serra.",[
 ["Apoiar","Turismo verde.","cul+1 amb+1"],
 ["Não","Nada.",""]]],
]);
