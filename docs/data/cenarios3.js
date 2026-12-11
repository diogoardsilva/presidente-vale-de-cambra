/* Terceiro bloco de cenários (mesmo formato) */
window.CEN=window.CEN.concat([
/* ---- Serviços e Estado ---- */
["ctt_fecha","servicos",2,"r","Correios querem fechar o balcão de {F}","Os CTT anunciam o fecho do posto de {F}. Os idosos recebem lá a reforma.",[
 ["Oferecer instalações na Junta","O posto passa para a Junta e continua aberto.","c-12k l+4 rcds+1"],
 ["Protestar junto da administração dos CTT","Conseguem adiar seis meses.","l+1 fu:ctt_fecha2@6:0.6"],
 ["Aceitar","Os idosos têm de ir ao centro.","l-4 sau-1"]]],
["ctt_fecha2","servicos",0,"r","CTT voltam à carga em {F}","O prazo acabou e os CTT querem mesmo fechar.",[
 ["Posto na Junta, pago pela Câmara","Fica resolvido.","c-15k l+3"],
 ["Deixar fechar","A freguesia sente-se abandonada.","l-5"]]],
["banco_fecha","servicos",2,"*","Banco fecha agência em {F}","A única agência bancária de {F} vai fechar. Fica sem multibanco.",[
 ["Pagar um multibanco na Junta","As pessoas continuam a levantar dinheiro.","c-8k l+3"],
 ["Negociar com outro banco","Um banco aceita abrir uma caixa automática.","l+2"],
 ["Nada","Comércio local queixa-se.","l-3"]]],
["multibanco_avaria","servicos",1,"r","Único multibanco de {F} avariado","Há uma semana que não há multibanco na freguesia.",[
 ["Pressionar a SIBS e o banco","Reparam em três dias.","l+1"],
 ["Nada","Os idosos fazem 10 km para levantar a reforma.","l-2"]]],
["farmacia_turno","servicos",1,"","Farmácias sem turno de noite","À noite não há farmácia aberta no concelho.",[
 ["Acordo com as farmácias e apoio municipal","Há sempre uma de serviço.","c-10k sau+2"],
 ["Nada","Quem precisa vai a Oliveira de Azeméis.","sau-1"]]],
["loja_cidadao","servicos",1,"","Espaço do Cidadão sobrecarregado","Filas de duas horas para tratar do cartão de cidadão.",[
 ["Mais um balcão e marcações online","Filas acabam.","c-25k mob+1 m+1"],
 ["Pedir ao Estado mais funcionários","Demora meses.","m-1"]]],
["apagao","servicos",1,"","Apagão geral","Uma falha elétrica deixa o concelho sem luz durante horas. Semáforos, bombas de água e lares sem energia.",[
 ["Ligar geradores nos lares e na rede de água","Ninguém fica em perigo.","c-20k seg+2 m+1"],
 ["Esperar que volte","Um lar fica às escuras e sem aquecimento.","sau-2 m-2"],
 ["Comprar geradores para o futuro","Preparação para a próxima vez.","c-60k seg+3"]]],
["antena_5g","servicos",2,"*","Antena de telemóvel gera protestos em {F}","Uma operadora quer instalar uma antena junto a uma escola. Os pais estão preocupados.",[
 ["Pedir outro local mais afastado","A antena muda de sítio, a rede melhora.","l+2 mob+1"],
 ["Autorizar como está","Rede melhor, pais zangados.","l-3 mob+2"],
 ["Recusar a antena","Sem rede boa na zona.","l+1 mob-1"]]],
["rede_movel","servicos",2,"r","Sem rede de telemóvel em {F}","Há aldeias de {F} onde não se consegue ligar para o 112.",[
 ["Ceder terreno para uma antena","Rede chega às aldeias.","l+4 seg+2"],
 ["Pedir à ANACOM","Processo lento.","l-1"]]],
/* ---- Cemitérios e religião ---- */
["cemiterio_cheio","servicos",2,"*","Cemitério de {F} sem espaço","Já não há covas livres no cemitério.",[
 ["Ampliar o cemitério","Obra respeitosa e necessária.","c-120k l+3"],
 ["Construir ossários","Mais barato.","c-40k l+1"],
 ["Encaminhar para outros cemitérios","Famílias revoltadas.","l-5"]]],
["cemiterio_muro","servicos",1,"*","Muro do cemitério de {F} caiu","Uma parte do muro caiu com a chuva.",[
 ["Reconstruir em granito","Fica digno.","c-25k l+2"],
 ["Rede provisória","Feio, mas resolve.","c-3k l-1"]]],
["crematorio","servicos",1,"","Empresa quer construir crematório","Não há crematório no concelho. Uma empresa propõe um.",[
 ["Aceitar numa zona industrial","Serviço útil, sem polémica.","c+10k j+4"],
 ["Recusar","As famílias continuam a ir longe.",""]]],
["capela_restauro","cultura",2,"r","Capela de {F} com frescos antigos","Uma capela tem pinturas antigas a desaparecer com a humidade.",[
 ["Restauro com técnicos","Património salvo.","c-45k cul+2 l+3"],
 ["Pedir apoio à Diocese","Partilham custos.","c-15k cul+1 l+1"],
 ["Nada","Os frescos degradam-se.","cul-1 l-1"]]],
["sinos","cultura",1,"u","Queixa contra o sino da igreja","Um morador novo queixa-se do sino da igreja às 7 da manhã.",[
 ["Mediar: o sino toca a partir das 8","Ambos cedem.","l+1"],
 ["Defender o sino","Tradição mantida.","l+1 rcds+1"],
 ["Pedir medição de ruído","Polémica no café.","l-2"]]],
/* ---- Festas e calendário ---- */
["natal_luzes","cultura",2,"","Iluminações de Natal","As luzes de Natal estão velhas. O comércio pede iluminação nova no centro.",[
 ["Luzes LED novas e mercado de Natal","Centro cheio em dezembro.","c-60k cul+2 l+0 m+2"],
 ["Usar as antigas","Algumas não acendem.","m-1"],
 ["Luzes também nas freguesias","Todos se sentem incluídos.","c-90k L+1 m+2"]],"H.m()>=9&&H.m()<=11"],
["passagem_ano","cultura",1,"","Festa de passagem de ano","Propõem fogo de artifício e concerto na passagem de ano.",[
 ["Festa grande","Muita gente.","c-50k cul+2 m+2"],
 ["Só concerto, sem fogo","Mais barato e mais seguro para os animais.","c-20k cul+1 m+1"],
 ["Nada","Vão a outros concelhos.",""]],"H.m()>=10||H.m()===0"],
["carnaval","cultura",1,"","Desfile de Carnaval das escolas","As escolas querem cortar a avenida para o desfile.",[
 ["Apoiar com trajes e som","Crianças felizes.","c-8k cul+2 edu+1"],
 ["Só cortar a estrada","Desfile mais simples.","cul+1"]],"H.m()===1||H.m()===2"],
["abril25","cultura",1,"","Comemorações do 25 de Abril","Associações propõem um programa para o 25 de Abril.",[
 ["Concerto e exposição","Muita participação.","c-10k cul+2 rps+2 rcdu+2"],
 ["Sessão solene só","Formal.","cul+0"],
 ["Nada","A oposição critica.","rps-2 rcdu-2"]],"H.m()===2||H.m()===3"],
["santos_populares","cultura",1,"*","Arraial dos Santos Populares em {F}","A associação de {F} quer fazer um arraial com sardinhas e música.",[
 ["Apoiar com palco e luzes","Noite animada.","c-5k l+3 cul+1"],
 ["Licenciar só","Fazem mais pequeno.","l+1"]],"H.m()===5"],
["dia_crianca","cultura",1,"","Dia da Criança","Proposta de um dia de atividades no Parque da Cidade.",[
 ["Organizar","Milhares de famílias.","c-12k cul+1 edu+1 m+1"],
 ["Não","Nada.",""]],"H.m()===4||H.m()===5"],
["feira_franca","cultura",1,"","Feira com diversões","Uma feira de diversões quer instalar-se no centro durante 2 semanas.",[
 ["Autorizar e cobrar taxa","Receita e animação. Barulho à noite.","c+8k cul+1 l-1"],
 ["Mandar para um terreno afastado","Menos barulho, menos gente.","c+4k"],
 ["Recusar","Nada.",""]]],
/* ---- Ambiente (mais) ---- */
["acacias","ambiente",2,"r","Acácias invadem terrenos em {F}","As acácias espalham-se e secam os ribeiros.",[
 ["Programa de controlo com sapadores","Trabalho de anos, mas resulta.","c-30k amb+3"],
 ["Pedir ao ICNF","Pouco acontece.","amb-1"]]],
["sapadores","fogo",1,"","Equipa de sapadores florestais","Proposta de criar uma equipa municipal de sapadores.",[
 ["Criar com 5 elementos","Floresta mais limpa todo o ano.","c-120k amb+3 seg+2 f:sapadores"],
 ["Partilhar com Arouca","Metade do custo.","c-60k amb+2 seg+1"],
 ["Não","Nada.",""]],"!H.flag('sapadores')"],
["caima_trutas","ambiente",1,"","Pescadores denunciam menos trutas no Caima","A associação de pescadores diz que as trutas estão a desaparecer.",[
 ["Estudo da qualidade da água","Descobre descargas a corrigir.","c-15k amb+2"],
 ["Repovoamento com trutas","Pescadores contentes.","c-8k amb+1"],
 ["Nada","Os pescadores criticam.","amb-1"]]],
["ruido_estrada","ambiente",1,"u","Ruído do trânsito na {R}","Moradores medem ruído acima da lei à noite.",[
 ["Asfalto silencioso e zona 30","Mais sossego.","c-60k l+3"],
 ["Barreira de árvores","Bonito e ajuda.","c-15k l+1 amb+1"]]],
["lixo_contentores","ambiente",3,"*","Contentores a transbordar em {F}","Lixo espalhado à volta dos contentores na {R}.",[
 ["Mais uma recolha por semana","Rua limpa.","c-15k l+2 amb+1"],
 ["Contentores enterrados","Solução bonita e cara.","c-40k l+3 amb+2"],
 ["Multar quem deixa lixo fora","Pouco efeito.","c+2k l-1"]]],
["monos","ambiente",1,"","Móveis velhos deixados na rua","Sofás e colchões abandonados em várias ruas.",[
 ["Recolha gratuita por marcação","Ruas limpas.","c-10k amb+1 m+1"],
 ["Multas pesadas","Medo, mas continua.","c+2k"]]],
["ribeira_limpeza","ambiente",2,"*","Ribeira entupida em {F}","Uma ribeira está cheia de canas e lixo. No inverno pode transbordar.",[
 ["Limpar antes do inverno","Evita cheias.","c-12k l+2 seg+1"],
 ["Esperar","Primeira chuvada forte inunda campos.","l-2 fu:ribeira_cheia@3:0.5"]]],
["ribeira_cheia","ambiente",0,"*","Ribeira transborda em {F}","A ribeira entupida transbordou e alagou campos e duas garagens.",[
 ["Indemnizar e limpar","Cara a lição.","c-30k l+1"],
 ["Só limpar","Os afetados ficam zangados.","c-12k l-2"]]],
["arvore_monumental","ambiente",1,"*","Carvalho centenário em risco em {F}","Uma obra privada quer cortar um carvalho com mais de 200 anos.",[
 ["Classificar a árvore e proteger","A árvore fica.","amb+2 cul+1 l+1"],
 ["Deixar cortar","Polémica nas redes.","amb-2 m-1"]]],
["poluicao_luminosa","ambiente",1,"r","Céu escuro na serra","Astrónomos amadores pedem menos luz na serra para ver estrelas.",[
 ["Luzes viradas para baixo e mais fracas","Turismo de estrelas.","c-10k amb+1 cul+1"],
 ["Não","Nada.",""]]],
["agua_garrafas","ambiente",1,"","Fontes de água nas escolas","Proposta de trocar garrafas de plástico por bebedouros.",[
 ["Instalar","Menos plástico.","c-12k amb+1 edu+1"],
 ["Não","Nada.",""]]],
/* ---- Indústria e economia (mais) ---- */
["emp_exportacao","empresas",1,"","Empresas pedem apoio para feiras internacionais","Pequenas empresas querem ir a feiras no estrangeiro.",[
 ["Pavilhão do concelho numa feira","Contactos e encomendas.","c-35k j+15 rpsd+1"],
 ["Não","Vão sozinhas, menos.",""]]],
["emp_turno_noite","empresas",2,"","Autocarro para o turno da noite","Trabalhadores de várias fábricas não têm transporte às 23h.",[
 ["Autocarro partilhado com as empresas","Trabalhadores agradecem.","c-20k ope+0 j+10 mob+1"],
 ["Deixar às empresas","Alguns desistem do turno.","j-5"]]],
["emp_estagios","empresas",1,"","Estágios para jovens","A ACIC propõe estágios pagos a meias.",[
 ["Avançar com 30 estágios","Jovens com primeiro emprego.","c-60k j+20 m+1"],
 ["Avançar com 10","Menos impacto.","c-20k j+7"]]],
["emp_coworking","empresas",1,"u","Espaço de trabalho partilhado no centro","Um empreendedor quer abrir um cowork num edifício vazio.",[
 ["Arrendar edifício municipal barato","Nómadas digitais chegam.","c-10k pop+8 cul+1"],
 ["Não","Nada.",""]]],
["emp_desemprego_longo","empresas",1,"","Desempregados de longa duração","Há 200 pessoas há mais de um ano sem trabalho.",[
 ["Programa de requalificação","Metade arranja trabalho.","c-50k u-0.3 j+40"],
 ["Contratar para a Câmara em programas","Trabalho temporário.","c-80k u-0.2"]]],
["emp_queijo_marca","empresas",1,"","Marca coletiva de lacticínios","Produtores querem uma marca do concelho, ligada à história dos laticínios.",[
 ["Criar a marca e promover","Produtos nas lojas do Porto.","c-25k j+10 cul+1"],
 ["Não","Nada.",""]]],
["emp_inovacao","empresas",1,"","Prémio para inovação industrial","Uma empresa local ganhou um prémio europeu de inovação.",[
 ["Homenagem pública","Orgulho no concelho.","m+1 rpsd+1"],
 ["Nada","Ninguém repara.",""]]],
["emp_falencia","empresas",1,"*","Empresa de {F} em insolvência","Uma metalomecânica de {F} entrou em insolvência. 60 trabalhadores com salários em atraso.",[
 ["Apoio de emergência às famílias","Alívio enquanto procuram trabalho.","c-30k u+0.3 j-60 m+1"],
 ["Ajudar a encontrar comprador","Um grupo compra e mantém 40.","c-10k j-20"],
 ["Nada","60 famílias em crise.","u+0.5 j-60 m-2"]]],
["emp_ipi","empresas",1,"","Plataforma logística quer instalar-se","Um armazém de distribuição de 30 mil m2 quer vir para o concelho.",[
 ["Aceitar na zona industrial","200 empregos, muitos camiões.","j+200 mob-2 amb-2"],
 ["Exigir acesso direto à A32","Negociação longa.","fu:logistica@6:0.5"],
 ["Recusar","Vai para Oliveira de Azeméis.",""]]],
["logistica","empresas",0,"","Plataforma logística aceita condições","A empresa paga parte do acesso e instala-se.",[["Ótimo","Empregos com menos camiões no centro.","j+180 c-200k"]]],
["comercio_horario","empresas",1,"u","Lojas querem abrir ao domingo","Algumas lojas do centro querem abrir ao domingo de manhã.",[
 ["Autorizar","Mais vendas.","l+1 rpsd+1"],
 ["Não mudar","Trabalhadores agradecem.","rcdu+1"]]],
/* ---- Agricultura e serra (mais) ---- */
["castanha","agricultura",1,"r","Doença dos castanheiros em {F}","O cancro do castanheiro está a matar árvores.",[
 ["Apoio a tratamentos","Salvam-se muitos soutos.","c-15k l+2 amb+1"],
 ["Nada","Perdem-se rendimentos.","l-2 amb-1"]]],
["mel","agricultura",1,"r","Apicultores perdem colmeias","A vespa asiática e a seca mataram muitas colmeias em {F}.",[
 ["Armadilhas e apoio","Apicultores recuperam.","c-10k l+2 amb+1"],
 ["Nada","Menos mel e menos polinização.","l-1 amb-1"]]],
["cogumelos","agricultura",1,"r","Apanha de cogumelos descontrolada","Grupos de fora apanham cogumelos e deixam lixo na serra.",[
 ["Regras e licenças de apanha","Controlo e receita.","c+3k amb+1"],
 ["Nada","Os locais queixam-se.","l-1"]],"H.m()>=9&&H.m()<=11"],
["caca_acidente","agricultura",1,"r","Acidente de caça em {F}","Um caçador feriu-se perto de casas.",[
 ["Zonas de não caça junto às aldeias","Mais segurança.","seg+1 l+1"],
 ["Nada","Medo nas aldeias.","seg-1"]]],
["broa","agricultura",1,"r","Último forno comunitário de {F}","O forno onde se cozia a broa precisa de obras.",[
 ["Recuperar e fazer feira da broa","Tradição viva.","c-12k cul+2 l+2"],
 ["Nada","O forno cai.","cul-1"]]],
["regadio","agricultura",1,"r","Agricultores pedem charca de rega","Uma charca guardaria água para o verão em {F}.",[
 ["Construir","Campos regados.","c-40k l+3"],
 ["Não","Seca no verão.","l-1"]]],
["gado_doenca","agricultura",1,"r","Doença no gado em {F}","Vários animais doentes. Os veterinários pedem vacinação geral.",[
 ["Pagar a vacinação","Surto controlado.","c-15k l+3"],
 ["Nada","Perdas grandes.","l-4"]]],
["terra_abandonada","agricultura",2,"r","Terrenos abandonados em {F}","Metade dos campos de {F} está ao abandono.",[
 ["Bolsa de terras para jovens agricultores","Alguns jovens começam a cultivar.","c-10k l+2 pop+6"],
 ["Nada","Mato e risco de fogo.","amb-1 seg-1"]]],
/* ---- Saúde (mais) ---- */
["gripe","saude",1,"","Surto de gripe nos lares","Vários lares com surtos de gripe.",[
 ["Vacinação reforçada e apoio","Surto controlado.","c-10k sau+2"],
 ["Deixar à Saúde","Mais internamentos.","sau-2"]],"H.m()>=10||H.m()<=1"],
["ambulancia","saude",1,"","Ambulância demora 40 minutos","Uma ambulância demorou 40 minutos a chegar a uma aldeia.",[
 ["Apoiar os Bombeiros com mais uma ambulância","Tempos mais curtos.","c-90k sau+3 seg+1"],
 ["Pedir ao INEM","Respostas vagas.","sau-1"]]],
["saude_oral","saude",1,"","Rastreio de visão nas escolas","Proposta de rastreio de visão gratuito a todas as crianças.",[
 ["Avançar","Óculos para quem precisa.","c-8k sau+1 edu+1"],
 ["Não","Nada.",""]]],
["demencia","saude",1,"","Apoio a pessoas com demência","As famílias pedem um centro de dia especializado.",[
 ["Criar com uma IPSS","Famílias aliviadas.","c-80k sau+3 m+1"],
 ["Formação a cuidadores","Ajuda.","c-6k sau+1"]]],
["consulta_psico","saude",1,"","Consulta de psicologia gratuita","Proposta de consultas gratuitas para jovens.",[
 ["Avançar","Muita procura.","c-30k sau+2"],
 ["Não","Nada.",""]]],
["exercicio_senior","saude",1,"","Ginástica para seniores","Aulas de ginástica gratuitas para idosos nas freguesias.",[
 ["Avançar em todas as freguesias","Idosos mais ativos.","c-20k sau+2 L+1"],
 ["Só no centro","Menos gente.","c-6k sau+1"]]],
/* ---- Educação (mais) ---- */
["escola_obras_ministerio","educacao",1,"","Ministério passa escolas para a Câmara","A Câmara recebe a manutenção da escola secundária.",[
 ["Aceitar com verbas","Mais responsabilidade.","edu+2 c+40k"],
 ["Negociar mais dinheiro","Arrasta-se.",""]]],
["refeicoes_queixa","educacao",2,"","Pais queixam-se das refeições escolares","Fotografias de refeições pobres nas redes sociais.",[
 ["Mudar de empresa e cozinhas próprias","Refeições melhores.","c-60k edu+2 m+1"],
 ["Multar a empresa","Melhora um pouco.","c+3k edu+1"],
 ["Defender a empresa","Pais furiosos.","edu-1 m-2"]]],
["atl","educacao",1,"","Pais pedem ATL nas férias","Os pais trabalham e não têm onde deixar as crianças nas férias.",[
 ["ATL municipal","Pais agradecem muito.","c-35k edu+1 hab+1 m+1"],
 ["Apoiar IPSS","Menos lugares.","c-15k edu+1"]]],
["musica_escolas","educacao",1,"","Aulas de música em todas as escolas","A Academia de Música propõe aulas nas escolas.",[
 ["Avançar","Crianças a tocar.","c-25k edu+1 cul+2"],
 ["Não","Nada.",""]]],
["bullying","educacao",1,"","Caso de bullying numa escola","Um caso grave de bullying chega ao jornal.",[
 ["Programa com psicólogos e polícia","Mais prevenção.","c-10k edu+1 seg+1"],
 ["Deixar à escola","Os pais acham pouco.","edu-1"]]],
["escola_digital","educacao",1,"","Escola pede robótica e programação","Professores querem kits de robótica.",[
 ["Comprar kits","Alunos entusiasmados.","c-15k edu+2"],
 ["Não","Nada.",""]]],
/* ---- Juventude e desporto (mais) ---- */
["btt","desporto",1,"r","Prova de BTT na serra","Uma prova de BTT quer passar em {F}.",[
 ["Apoiar","Centenas de atletas.","c-5k cul+2 l+1"],
 ["Não","Vão para Arouca.",""]]],
["trail","desporto",1,"r","Trail running na serra","Uma prova de corrida de montanha pede apoio.",[
 ["Apoiar","Turismo desportivo.","c-6k cul+2"],
 ["Não","Nada.",""]]],
["futebol_feminino","desporto",1,"","Equipa de futebol feminino","Raparigas querem formar equipa, mas não há horário no campo.",[
 ["Garantir horário e equipamentos","Nasce a equipa.","c-5k cul+2"],
 ["Não","As raparigas desistem.","cul-1"]]],
["padel","desporto",1,"u","Pedido de campos de padel","Muitos pedidos de campos de padel.",[
 ["Construir dois campos","Sempre cheios.","c-80k cul+2"],
 ["Deixar a privados","Um privado constrói.","cul+1"]]],
["piscina_avaria","desporto",1,"","Piscina municipal fechada por avaria","A caldeira da piscina avariou.",[
 ["Reparar já","Reabre em 2 semanas.","c-40k cul+0"],
 ["Trocar por bomba de calor","Mais caro, mais barato a usar.","c-90k amb+1"],
 ["Fechar até ao verão","Nadadores revoltados.","cul-2 m-1"]]],
["jovens_associacao","juventude",1,"*","Associação juvenil de {F} sem sede","Os jovens de {F} querem um espaço para se juntar.",[
 ["Ceder uma sala da Junta","Jovens com sede.","c-3k cul+1 l+2"],
 ["Não","Ficam no café.",""]]],
["jovens_drogas","juventude",1,"","Festas com álcool a menores","Relatos de venda de álcool a menores em festas.",[
 ["Fiscalização e campanha","Menos casos.","c-5k seg+1"],
 ["Nada","Continua.","seg-1"]]],
["erasmus_jovens","juventude",1,"","Jovens europeus em voluntariado","Uma associação quer receber jovens europeus em voluntariado.",[
 ["Apoiar alojamento","Intercâmbio animado.","c-6k cul+1"],
 ["Não","Nada.",""]]],
/* ---- Habitação e urbanismo (mais) ---- */
["hab_devolutos","habitacao",2,"u","Casas devolutas no centro de {F}","Há 40 casas vazias no centro. Os donos não as arrendam.",[
 ["IMI agravado para casas devolutas","Alguns donos arrendam.","c+20k hab+2 rch-1"],
 ["Câmara arrenda e subarrenda","Casas a preço acessível.","c-50k hab+3"],
 ["Nada","Centro vazio.","hab-1"]]],
["hab_casas_modulares","habitacao",1,"","Casas modulares rápidas","Uma empresa propõe casas modulares para famílias com urgência.",[
 ["Comprar 6 casas","Resposta rápida.","c-300k hab+2"],
 ["Não","Nada.",""]]],
["hab_condominio_obras","habitacao",1,"u","Prédio com fachada a cair na {R}","Pedaços de fachada caem no passeio.",[
 ["Intimar o condomínio e vedar","Segurança primeiro.","seg+1 l+1"],
 ["Obras coercivas","A Câmara paga e cobra.","c-40k seg+2 l+2"]]],
["urb_jardim","habitacao",1,"u","Terreno baldio no centro de {F}","Um terreno abandonado no meio das casas.",[
 ["Fazer um jardim de bairro","Os vizinhos adoram.","c-60k l+3 amb+1"],
 ["Estacionamento","Útil, menos bonito.","c-30k l+1 mob+1"],
 ["Vender para construção","Receita.","c+150k hab+1"]]],
["urb_toponimia","habitacao",1,"*","Ruas sem placa em {F}","Muitas ruas não têm placa e os correios perdem cartas.",[
 ["Placas novas em azulejo","Bonito e útil.","c-15k l+2 cul+1"],
 ["Placas simples","Útil.","c-5k l+1"]]],
["urb_numeros","habitacao",1,"r","Casas sem número de porta em {F}","As ambulâncias não encontram as casas.",[
 ["Numerar todas as casas","Mais segurança.","c-8k seg+1 l+2"],
 ["Não","Continua o problema.",""]]],
/* ---- Mobilidade (mais) ---- */
["taxis","ruas",1,"","Faltam táxis à noite","Não há táxis depois das 22h.",[
 ["Licenças novas de táxi","Mais oferta.","mob+1"],
 ["Autocarro noturno ao fim de semana","Jovens contentes.","c-20k mob+1 seg+1"]]],
["paragens","ruas",2,"*","Paragens de autocarro sem abrigo em {F}","Idosos esperam à chuva.",[
 ["Abrigos novos","Mais conforto.","c-15k l+2 mob+1"],
 ["Nada","Queixas.","l-1"]]],
["estrada_desvio","ruas",1,"*","Obras da IP cortam estrada em {F}","A Infraestruturas de Portugal corta uma estrada durante 3 meses.",[
 ["Negociar desvio bem sinalizado","Menos confusão.","l+1"],
 ["Protestar","Nada muda.","l-1"]]],
["autocarro_eletrico","ruas",1,"","Autocarro urbano elétrico","Proposta de um autocarro elétrico gratuito no centro.",[
 ["Avançar","Muita gente usa.","c-120k mob+3 amb+2"],
 ["Não","Nada.",""]]],
["parque_bicicletas","ruas",1,"u","Estacionamento para bicicletas","Os ciclistas não têm onde prender as bicicletas.",[
 ["Instalar suportes no centro","Barato e útil.","c-3k amb+1 mob+1"],
 ["Não","Nada.",""]]],
["acidente_grave","ruas",2,"*","Acidente grave na {R}","Um acidente grave numa curva perigosa da {R}.",[
 ["Corrigir a curva e pôr rails","Obra cara, curva segura.","c-90k seg+3 l+2"],
 ["Sinalização e lombas","Ajuda.","c-8k seg+1"],
 ["Dizer que foi excesso de velocidade","Família da vítima revoltada.","l-4 m-2"]]],
/* ---- Política (mais) ---- */
["pol_fundos_partido","politica",1,"","Militante oferece donativo ao partido","Um empresário com obras na Câmara quer dar dinheiro ao teu partido.",[
 ["Recusar por conflito de interesses","Credibilidade sobe.","k+3"],
 ["Aceitar e declarar","Legal, mas mal visto.","x:fundos+8000 k-2"]]],
["pol_estatuto","politica",1,"","Oposição pede pelouro","Um vereador da oposição pede um pelouro para colaborar.",[
 ["Dar o pelouro do desporto","Relação melhora.","r{P}+8"],
 ["Recusar","Fica tudo igual.","r{P}-2"]]],
["pol_reuniao_publica","politica",2,"","Reunião de Câmara cheia de moradores","Dezenas de moradores vêm protestar à reunião pública.",[
 ["Ouvir todos e responder um a um","Reunião longa, imagem boa.","m+1 k+1"],
 ["Limitar o tempo de intervenção","Ordem, mas frieza.","m-1"]]],
["pol_jornal_local","media",1,"","Jornal local pede publicidade","O jornal local pede publicidade institucional para sobreviver.",[
 ["Contrato transparente","O jornal sobrevive.","c-12k k+1"],
 ["Recusar","O jornal fica mais crítico.","m-1"]]],
["pol_inquerito","politica",1,"","Inquérito à satisfação","Proposta de inquérito anual aos munícipes.",[
 ["Fazer","Ficas a saber o que pensam.","c-6k k+1"],
 ["Não","Nada.",""]]],
["pol_ministro","politica",1,"","Visita de um ministro","Um ministro vem inaugurar uma obra nacional no concelho.",[
 ["Aproveitar para pedir a variante","Promete estudar.","m+1"],
 ["Pedir médicos de família","Promete reforço.","sau+1"],
 ["Recusar aparecer por diferenças políticas","Fica feio.","m-1"]]],
["pol_geminacao","politica",1,"","Geminação com uma cidade francesa","Emigrantes propõem geminar o concelho com uma cidade em França.",[
 ["Aceitar","Intercâmbios e turismo.","c-8k cul+1 m+1"],
 ["Não","Nada.",""]]],
["pol_assembleia_tempo","politica",1,"","Assembleia Municipal sem fim","As sessões duram até às 3 da manhã.",[
 ["Regimento com tempos","Mais eficiência.","k+1"],
 ["Deixar","Cansaço geral.",""]]],
["pol_legislativas","politica",1,"","Eleições legislativas antecipadas","O país vai a votos. O teu partido pede-te para fazer campanha.",[
 ["Fazer campanha nacional","Ganhas notoriedade, perdes tempo.","m+0 x:fundos+5000"],
 ["Ficar a governar","Os munícipes gostam.","m+1"]]],
["pol_orcamento_estado","politica",1,"","Orçamento do Estado corta transferências","O Governo reduz as verbas para as câmaras.",[
 ["Cortar despesa interna","Contas equilibradas.","c+80k m-1"],
 ["Aceitar défice","Mantém serviços.","c-80k"],
 ["Liderar protesto de autarcas","Visibilidade nacional.","m+1"]]],
["pol_presidente_junta","politica",1,"*","Presidente da Junta de {F} demite-se","O presidente da Junta saiu. Há confusão na freguesia.",[
 ["Apoiar a transição","Tudo calmo.","l+2"],
 ["Não intervir","Confusão continua.","l-2"]]],
/* ---- Segurança (mais) ---- */
["seg_bombeiros_voluntarios","seguranca",1,"","Bombeiros perdem voluntários","Cada vez menos voluntários nos Bombeiros.",[
 ["Benefícios para voluntários (IMI, piscina)","Mais inscrições.","c-15k seg+2"],
 ["Campanha nas escolas","Alguns jovens aderem.","c-3k seg+1"]]],
["seg_policia_municipal","seguranca",1,"","Criar polícia municipal?","Proposta de criar uma pequena polícia municipal.",[
 ["Criar","Mais fiscalização. Custa.","c-150k seg+4 rch+3"],
 ["Não","Fica a GNR.",""]]],
["seg_burlas","seguranca",2,"","Burlas a idosos","Falsos técnicos enganam idosos em casa.",[
 ["Campanha com a GNR e as Juntas","Menos burlas.","c-4k seg+2 L+1"],
 ["Nada","Mais vítimas.","seg-1"]]],
["seg_cheia_garagens","seguranca",1,"u","Garagens inundadas na {R}","Chuva forte inundou garagens.",[
 ["Bombas e sarjetas novas","Problema resolvido.","c-35k l+2 e+3"],
 ["Nada","Repete-se.","l-2"]],"H.m()>=9||H.m()<=2"],
["seg_cao_solto","seguranca",2,"r","Matilha de cães assusta {F}","Cães soltos atacam galinhas e assustam crianças.",[
 ["Recolha e campanha de chip","Problema controlado.","c-6k seg+1 l+2"],
 ["Nada","Medo continua.","l-2"]]],
/* ---- Social (mais) ---- */
["soc_refugiados","social",1,"","Pedido para acolher famílias refugiadas","O Estado pede ao concelho para acolher 3 famílias.",[
 ["Acolher com apoio","Integração com voluntários.","c-20k rps+2 rcdu+2 rch-3"],
 ["Recusar","Polémica nacional.","rps-2 rch+2"]]],
["soc_igualdade","social",1,"","Plano para a igualdade","Proposta de plano municipal para a igualdade.",[
 ["Aprovar","Boa imagem.","c-5k rps+2 rch-1"],
 ["Não","Nada.",""]]],
["soc_cantina_social","social",1,"","Cantina social precisa de apoio","A cantina social serve 90 refeições por dia e está sem dinheiro.",[
 ["Apoiar","Ninguém fica sem comer.","c-25k m+1"],
 ["Não","Fecha ao fim de semana.","m-1"]]],
["soc_solidao","social",1,"r","Idosos isolados em {F}","Muitos idosos não falam com ninguém durante dias.",[
 ["Voluntários que ligam e visitam","Companhia.","c-5k sau+1 l+2"],
 ["Nada","Isolamento continua.","l-1"]]],
["soc_cartao_idoso","social",1,"","Cartão municipal sénior","Descontos para idosos em farmácias e comércio.",[
 ["Criar","Idosos e comércio contentes.","c-15k sau+1 l+0 m+1"],
 ["Não","Nada.",""]]],
["soc_pobreza_energetica","social",1,"","Famílias com frio em casa","Muitas famílias não aquecem a casa por falta de dinheiro.",[
 ["Apoio a janelas e isolamento","Casas mais quentes.","c-50k hab+2 sau+1"],
 ["Cheque-aquecimento","Ajuda imediata.","c-30k m+1"]],"H.m()>=9||H.m()<=2"],
/* ---- Cultura e turismo (mais) ---- */
["arquivo","cultura",1,"","Arquivo municipal com documentos antigos","Documentos do antigo concelho de Cambra estão a degradar-se.",[
 ["Digitalizar","História salva.","c-20k cul+2"],
 ["Nada","Perdem-se.","cul-1"]]],
["livro_historia","cultura",1,"","Livro sobre a história do concelho","Um historiador local quer publicar um livro.",[
 ["Editar pela Câmara","Livro nas escolas.","c-8k cul+1 edu+1"],
 ["Não","Nada.",""]]],
["fotografias","cultura",1,"","Exposição de fotografias antigas","Famílias emprestam fotografias antigas do concelho.",[
 ["Fazer exposição","Muitas visitas emocionadas.","c-4k cul+2 m+1"],
 ["Não","Nada.",""]]],
["turismo_rota","turismo",1,"","Rota dos moinhos","Proposta de rota turística pelos moinhos do Caima.",[
 ["Criar rota sinalizada","Turistas ao fim de semana.","c-20k cul+2 l+0"],
 ["Não","Nada.",""]]],
["turismo_freita","turismo",1,"r","Turistas da Freita não param no concelho","Os turistas vão à Serra da Freita por Arouca e não passam por cá.",[
 ["Campanha e sinalização","Mais turistas.","c-25k cul+2"],
 ["Parceria com Arouca","Ganham os dois.","c-10k cul+1"]]],
["turismo_casas","turismo",1,"r","Casas de xisto e granito à venda em {F}","Estrangeiros compram casas antigas para recuperar.",[
 ["Apoiar licenças rápidas","Aldeias recuperadas.","pop+6 hab+1 l+1"],
 ["Limitar","Protege preços.","hab+1"]]],
["turismo_parque","turismo",1,"","Parque de campismo","Proposta de parque de campismo junto ao Caima.",[
 ["Avançar","Turismo no verão.","c-150k cul+2 j+6"],
 ["Não","Nada.",""]]],
["gastronomia","cultura",1,"","Concurso de vitela assada","Restaurantes propõem um concurso gastronómico.",[
 ["Apoiar","Restaurantes cheios.","c-6k cul+1 m+1"],
 ["Não","Nada.",""]]],
/* ---- Tecnologia (mais) ---- */
["tec_ia","tecnologia",1,"","Usar inteligência artificial nos serviços","Proposta de assistente automático no site da Câmara.",[
 ["Testar com cuidado","Respostas mais rápidas.","c-15k mob+1"],
 ["Não","Nada.",""]]],
["tec_dados","tecnologia",1,"","Fuga de dados pessoais","Um ficheiro com dados de munícipes ficou visível na internet.",[
 ["Avisar as pessoas e a CNPD","Transparente.","k+2 m-1"],
 ["Corrigir em silêncio","Pode vir a saber-se.","fu:tec_dados2@3:0.5"]]],
["tec_dados2","tecnologia",0,"","Jornal descobre fuga de dados","O jornal revela que a Câmara escondeu a fuga de dados.",[["Pedir desculpa","Dano feito.","k-4 m-3"]]],
["tec_site","tecnologia",1,"","Site da Câmara antiquado","O site é difícil de usar no telemóvel.",[
 ["Site novo","Mais fácil para todos.","c-25k mob+1 k+1"],
 ["Não","Nada.",""]]],
/* ---- Finanças (mais) ---- */
["fin_derrama_empresas","financas",1,"","Empresas oferecem-se para pagar obra","Empresas propõem pagar uma rotunda em troca de publicidade.",[
 ["Aceitar","Obra sem custo.","mob+1"],
 ["Recusar","A Câmara paga.","c-100k mob+1"]]],
["fin_imt","financas",1,"","Receita de IMT dispara","Muitas casas vendidas. Receita extra.",[
 ["Guardar para amortizar dívida","Contas sólidas.","c+100k d-100k"],
 ["Gastar em obras","Obra visível.","c+100k"]]],
["fin_cobranca","financas",1,"","Dívidas de água por cobrar","Há 300 mil euros em faturas de água por pagar.",[
 ["Planos de pagamento","Recebes metade.","c+150k m-1"],
 ["Cortar a água a quem deve","Polémico.","c+200k m-3"],
 ["Perdoar a famílias carenciadas","Justo, menos receita.","c+80k m+1"]]],
["fin_fornecedor","financas",1,"","Fornecedor cobra a mais","Uma auditoria descobre que um fornecedor cobrou a mais.",[
 ["Exigir devolução","Recuperas 40 mil.","c+40k k+1"],
 ["Deixar","Perdes dinheiro.","k-1"]]],
["fin_seguro","financas",1,"","Seguro dos edifícios municipais","Os edifícios não têm seguro contra incêndio.",[
 ["Contratar seguro","Proteção.","c-20k"],
 ["Arriscar","Se ardem, paga a Câmara.",""]]],
/* ---- Juntas e freguesias ---- */
["junta_sede","politica",1,"*","Junta de {F} precisa de sede nova","A sede da Junta de {F} tem infiltrações.",[
 ["Obras na sede","Junta agradece.","c-60k l+3"],
 ["Mudar para escola fechada","Solução barata.","c-15k l+2"]]],
["junta_maquina","politica",1,"r","Junta de {F} pede máquina","A Junta precisa de uma máquina para limpar caminhos.",[
 ["Comprar e emprestar","Caminhos limpos.","c-45k l+3"],
 ["Alugar quando precisar","Mais barato.","c-10k l+1"]]],
["junta_festa","politica",1,"*","Junta de {F} quer festa da freguesia","A Junta pede apoio para a festa anual.",[
 ["Apoiar","Festa bonita.","c-5k l+2"],
 ["Não","Festa mais pequena.","l-1"]]],
["junta_caminhos","politica",2,"r","Caminhos agrícolas intransitáveis em {F}","Os tratores não passam nos caminhos.",[
 ["Arranjar com tout-venant","Caminhos transitáveis.","c-30k l+3"],
 ["Alcatroar","Caro, para sempre.","c-90k l+5"],
 ["Nada","Agricultores furiosos.","l-3"]]],
/* ---- Animais (mais) ---- */
["canil_novo","animais",1,"","Canil municipal próprio","Proposta de canil e gatil municipal.",[
 ["Construir","Animais tratados.","c-200k amb+1 m+1"],
 ["Continuar intermunicipal","Mais barato.",""]]],
["cavalos","animais",1,"r","Cavalos soltos na estrada em {F}","Cavalos sem dono passeiam na estrada.",[
 ["Recolher e encontrar o dono","Estrada segura.","c-2k seg+1"],
 ["Nada","Risco de acidente.","seg-1"]]],
["veterinario_social","animais",1,"","Veterinário social","Consultas baratas para animais de famílias pobres.",[
 ["Criar","Muita procura.","c-15k m+1"],
 ["Não","Nada.",""]]],
/* ---- Clima e proteção civil (mais) ---- */
["granizo","fogo",1,"*","Granizo destrói culturas em {F}","Uma trovoada com granizo estragou vinhas e telhados.",[
 ["Apoio de emergência","Agricultores agradecem.","c-30k l+3"],
 ["Pedir apoio ao Estado","Demora.","l-1"]],"H.m()>=3&&H.m()<=8"],
["deslizamento","fogo",1,"r","Deslizamento de terras em {F}","A chuva fez cair terra numa estrada.",[
 ["Limpar e muro de suporte","Estrada segura.","c-80k l+2 seg+1"],
 ["Só limpar","Pode voltar a cair.","c-10k fu:deslizamento2@4:0.4"]],"H.m()>=9||H.m()<=2"],
["deslizamento2","fogo",0,"r","Novo deslizamento em {F}","A terra voltou a cair e apanhou um carro. Sem feridos.",[["Fazer o muro agora","Devia ter sido logo.","c-90k m-2"]]],
["calor_escolas","educacao",1,"","Salas de aula a 35 graus","Em junho as salas estão quentíssimas.",[
 ["Estores e ventilação","Salas mais frescas.","c-40k edu+2"],
 ["Nada","Alunos maldispostos.","edu-1"]],"H.m()>=4&&H.m()<=6"],
["plano_emergencia","fogo",1,"","Plano municipal de emergência desatualizado","O plano de emergência tem 10 anos.",[
 ["Atualizar","Preparação melhor.","c-15k seg+2"],
 ["Adiar","Risco.",""]]],
["vaga_frio","saude",1,"","Vaga de frio","Temperaturas negativas. Sem-abrigo e idosos em risco.",[
 ["Abrir abrigo de emergência","Ninguém dorme na rua.","c-6k sau+1 m+1"],
 ["Só avisos","Pouco.",""]],"H.m()===11||H.m()<=1"],
/* ---- Habitação, obras particulares ---- */
["licenca_vizinho","habitacao",2,"*","Vizinhos contra obra em {F}","Uma moradia nova vai tapar o sol a três casas.",[
 ["Licenciar como manda o PDM","Legal, vizinhos zangados.","l-1"],
 ["Pedir ao dono para reduzir um piso","Acordo.","l+1"],
 ["Recusar sem base legal","O dono vai a tribunal.","fu:licenca_tribunal@6:0.7"]]],
["licenca_tribunal","habitacao",0,"*","Tribunal dá razão ao dono da obra","A Câmara tem de licenciar e pagar custas.",[["Cumprir","Lição aprendida.","c-8k k-1"]]],
["piscina_ilegal","habitacao",1,"r","Piscina ilegal em zona agrícola de {F}","Um proprietário construiu piscina sem licença.",[
 ["Mandar legalizar com multa","Receita e regra.","c+5k"],
 ["Mandar demolir","Exemplo forte.","k+1 l-1"]]],
/* ---- Comércio e consumo ---- */
["feira_semanal","empresas",2,"","Feira semanal perde vendedores","A feira tem metade das bancas de há 10 anos.",[
 ["Renovar o recinto com cobertura","Mais vendedores e clientes.","c-120k cul+1 l+0 m+1"],
 ["Baixar taxas","Alguns voltam.","c-5k"],
 ["Nada","Feira morre.","m-1"]]],
["loja_chinesa","empresas",1,"u","Grande loja de produtos baratos","Uma loja de produtos baratos quer abrir no centro.",[
 ["Licenciar","Mais oferta. Pequenas lojas sofrem.","j+6 l-1"],
 ["Recusar sem base legal","Tribunal pode obrigar.","k-1"]]],
["esplanadas","empresas",1,"u","Cafés pedem esplanadas maiores na {R}","Querem ocupar parte do estacionamento com esplanadas.",[
 ["Autorizar no verão","Rua mais viva.","l+2 mob-1"],
 ["Recusar","Estacionamento mantido.","l-1"]]],
/* ---- Imigração e trabalho ---- */
["trabalhadores_casas","social",1,"","Trabalhadores vivem em armazéns","A GNR encontra trabalhadores a dormir em armazéns de uma empresa.",[
 ["Fiscalizar e realojar","Justiça feita.","c-10k seg+1 rcdu+2"],
 ["Deixar à ACT","Lento.",""]]],
["aulas_portugues","social",1,"","Aulas de português para estrangeiros","Muitos trabalhadores estrangeiros não falam português.",[
 ["Aulas gratuitas à noite","Melhor integração.","c-8k j+5 rps+1"],
 ["Não","Nada.",""]]],
/* ---- Derivados de promessas e flags ---- */
["sapadores_ok","fogo",0,"","Sapadores evitam incêndio","A equipa de sapadores apagou um fogo nascente na serra.",[["Agradecer à equipa","A aposta valeu a pena.","m+2 amb+1"]],"H.flag('sapadores')"],
["led_poupanca","financas",0,"","Fatura da luz desce com o LED","A troca para LED já poupa todos os meses.",[["Ótimo","Poupança visível.","c+60k amb+1"]],"H.flag('led')"],
]);
