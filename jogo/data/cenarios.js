/* Cenários de decisão. Formato:
 [id, categoria, peso, freguesia, título, texto, [[opção, resultado, efeitos], ...], condição]
 freguesia: "*" qualquer, "u" urbana (vc, mac, spc), "r" rural (aroes, cep, junq, roge), id, ou "" (concelho)
 Marcadores: {F} freguesia, {R} rua real dessa freguesia, {E} grande empresa real, {P} partido da oposição, {N} número
 Efeitos: c dinheiro, d dívida, m humor geral, l freguesia, L todas, edu sau mob cul hab amb seg serviços,
 u desemprego, j empregos, rcds rpsd rps rch rcdu relação com partidos, s esgoto, e estado da rede, pop,
 k credibilidade, f:marca nf:tirar marca, fu:id@meses:probabilidade (derivado), x:especial
 Os nomes de pessoas são inventados. Ruas, freguesias, empresas e partidos são reais. */
window.CEN=[
/* ---------------- ÁGUA E ESGOTOS ---------------- */
["esg_cheiro","esgotos",3,"*","Cheiro a esgoto na {R}","Os moradores da {R} queixam-se de mau cheiro há semanas. A Junta diz que o coletor está entupido e rachado.",[
 ["Mandar a equipa municipal já","A equipa desentope e remenda o cano. Fica resolvido por agora.","c-12k l+2 e+4"],
 ["Substituir o troço todo","Obra de três semanas com a rua cortada. Problema resolvido de vez.","c-85k l+4 e+12 mob-1 fu:esg_obra_queixa@1:0.5"],
 ["Pedir à Junta que trate","A Junta não tem meios. O cheiro continua e a história chega ao jornal.","l-4 m-1 fu:esg_jornal@1:0.7"]]],
["esg_obra_queixa","esgotos",0,"*","Comerciantes da {R} irritados","As obras no coletor fecharam a rua. Dois cafés dizem que perderam metade da clientela.",[
 ["Pagar uma compensação","Os comerciantes aceitam 3 mil euros cada. A oposição fala em precedente.","c-6k l+2 rps-1"],
 ["Acelerar a obra com turnos extra","A obra acaba uma semana antes. Custa mais.","c-15k l+2"],
 ["Explicar que é para o bem de todos","Metade percebe, metade não.","l-1"]]],
["esg_jornal","esgotos",0,"*","Jornal: «Rua com cheiro a esgoto há dois meses»","Uma reportagem com fotografias do esgoto na {R}. Os moradores dizem que a Câmara os esqueceu.",[
 ["Ir lá pessoalmente e pedir desculpa","A visita corre bem. Prometes obra em 30 dias.","m+1 l+3 c-40k e+10 k+2"],
 ["Responder por comunicado","Ninguém lê comunicados. A imagem piora.","m-2 l-2"],
 ["Culpar o executivo anterior","O CDS-PP responde no dia seguinte. Fica feio para todos.","m-1 rcds-6 k-2"]]],
["esg_fossas","esgotos",3,"r","Fossas a transbordar em {F}","Com as chuvas, várias fossas transbordam em {F}. Há casas a 50 metros da rede mas sem ligação.",[
 ["Camião limpa-fossas grátis este inverno","Alívio imediato. Custa todos os meses.","c-30k l+3"],
 ["Lançar a ligação à rede","Projeto de 8 meses. As pessoas acreditam quando virem as máquinas.","c-180k s+8 l+2 fu:esg_ligacao_ok@8:0.8"],
 ["Multar quem não ligou","As pessoas dizem que não têm dinheiro para ligar.","c+8k l-5 rch-2"]]],
["esg_ligacao_ok","esgotos",0,"r","Rede de esgoto chega a mais casas em {F}","As máquinas acabaram. 40 famílias deixam de usar fossa.",[
 ["Fazer uma pequena inauguração","A Junta agradece em público.","l+4 m+1"],
 ["Discretamente, sem festa","Pouca gente repara, mas quem ligou está contente.","l+2"]]],
["agua_corte","esgotos",3,"*","Sem água em {F}","Uma conduta velha rebentou durante a noite. {N} casas estão sem água na {R}.",[
 ["Reparar já e distribuir garrafões","Água de volta em 10 horas. Elogios à rapidez.","c-18k l+2 e+3"],
 ["Reparar e trocar 500 metros de conduta","Mais caro, mas evita a próxima rotura.","c-95k l+3 e+15"],
 ["Esperar pela empresa contratada","A empresa só vem amanhã. 30 horas sem água.","l-6 m-2"]]],
["agua_qualidade","esgotos",1,"r","Análise da água com bactérias em {F}","Uma análise numa captação de {F} deu bactérias acima do limite.",[
 ["Avisar a população e cortar a captação","Transparente e seguro. Distribuis água engarrafada.","c-25k l+1 k+3 sau+1"],
 ["Tratar com cloro sem avisar","A próxima análise já está boa. Mas um funcionário conta ao jornal.","fu:agua_escandalo@2:0.5 k-2"],
 ["Pedir nova análise antes de agir","Três dias de espera. Duas pessoas ficam doentes.","l-4 sau-1 m-2"]]],
["agua_escandalo","esgotos",0,"r","Escândalo: Câmara escondeu bactérias na água","O jornal revela que a análise má foi escondida. A oposição pede explicações.",[
 ["Assumir o erro e abrir inquérito","Dói, mas mostras que não tens medo.","m-2 k+2"],
 ["Negar tudo","Aparece o documento. Pior ainda.","m-5 k-6 rps-4 rpsd-4"]]],
["etar_avaria","esgotos",2,"","Avaria na estação de tratamento","Uma bomba avariou. Durante dois dias o esgoto vai para o Caima sem tratamento.",[
 ["Bomba nova de urgência","45 mil euros, resolvido em 48 horas.","c-45k amb-1"],
 ["Alugar bomba provisória","Mais barato, mas a solução dura pouco.","c-12k amb-2 fu:etar_avaria2@4:0.6"],
 ["Não dizer nada","Pescadores veem peixes mortos.","amb-5 m-3 k-3"]]],
["etar_avaria2","esgotos",0,"","A bomba provisória falhou","A bomba alugada parou. Esgoto outra vez no rio.",[
 ["Comprar a bomba nova agora","Devia ter sido logo.","c-50k amb-1"],
 ["Pedir ajuda à Águas do Norte","Resposta lenta. O problema dura semanas.","amb-4 m-2"]]],
["chuva_sarjetas","esgotos",2,"u","Sarjetas entupidas inundam a {R}","Chuvada forte. A {R} ficou com 30 centímetros de água e lojas inundadas.",[
 ["Limpeza geral de sarjetas no concelho","Plano de limpeza antes de cada inverno.","c-35k L+1 e+2"],
 ["Só limpar aquela rua","Resolve ali. Noutras ruas volta a acontecer.","c-5k l+1"],
 ["Dizer que foi chuva excecional","Os lojistas não aceitam.","l-3 m-1"]]],
["rio_lixo","ambiente",2,"","Lixo nas margens do Caima","Fotografias de plástico e sofás velhos nas margens do Caima circulam nas redes sociais.",[
 ["Limpeza com voluntários e escolas","Dia bonito, muita gente, boa imagem.","c-4k amb+3 cul+1 m+1"],
 ["Equipa municipal limpa e põe câmaras","Mais limpo e mais vigiado.","c-30k amb+3 seg+1"],
 ["Ignorar","As fotografias continuam a circular.","amb-1 m-1"]]],

/* ---------------- RUAS, TRÂNSITO E MOBILIDADE ---------------- */
["rua_buraco","ruas",4,"*","Buraco na {R} parte um carro","Um morador de {F} partiu a suspensão do carro num buraco da {R} e pede indemnização.",[
 ["Pagar a reparação e tapar o buraco","Pagas 600 euros. O morador fica satisfeito.","c-2k l+1"],
 ["Tapar o buraco e recusar pagar","O caso vai para tribunal.","c-1k l-1 fu:rua_tribunal@5:0.6"],
 ["Repavimentar a rua inteira","Rua nova. Toda a gente repara.","c-120k l+4 mob+1"]]],
["rua_tribunal","ruas",0,"*","Tribunal dá razão ao morador","O juiz condena a Câmara a pagar o carro e as custas.",[
 ["Pagar e não recorrer","Custa 3 500 euros com custas.","c-4k"],
 ["Recorrer","Mais um ano de processo e de notícias.","c-3k m-1 fu:rua_tribunal2@10:0.7"]]],
["rua_tribunal2","ruas",0,"*","Recurso perdido","O tribunal da Relação confirma. A Câmara paga mais.",[["Pagar","Lição aprendida.","c-7k m-1"]]],
["passadeira","ruas",3,"*","Atropelamento numa passadeira da {R}","Uma idosa foi atropelada na {R}. Sem gravidade, mas a passadeira está apagada.",[
 ["Passadeira elevada e luz","Os carros abrandam. Os pais agradecem.","c-22k l+3 seg+2"],
 ["Pintar a passadeira","Barato e rápido.","c-1k l+1 seg+1"],
 ["Pedir à GNR mais fiscalização","A GNR passa duas vezes e depois esquece.","seg+0 l-1"]]],
["transito_escola","ruas",2,"u","Caos à porta da escola em {F}","Todas as manhãs há filas e carros em segunda fila à porta da escola.",[
 ["Criar zona de largada e um sinaleiro","Fica mais ordenado.","c-15k l+2 edu+1 mob+1"],
 ["Comboio de bicicletas e pedibus","Os pais mais novos adoram. Os mais velhos acham estranho.","c-6k amb+1 mob+1 cul+1"],
 ["Proibir paragem e multar","Multas sobem. Pais furiosos.","c+5k l-4"]]],
["camioes_centro","ruas",2,"u","Camiões a atravessar o centro","Camiões das zonas industriais passam pela {R}. Ruído, pó e passeios partidos.",[
 ["Proibir pesados no centro","Os moradores aplaudem. As empresas reclamam.","l+3 rcds-2 rpsd-2"],
 ["Estudar uma variante","Estudo de 60 mil euros. Resultados daqui a um ano.","c-60k fu:variante@12:0.9"],
 ["Deixar como está","Nada muda.","l-1"]]],
["variante","ruas",0,"u","Estudo da variante está pronto","O estudo propõe uma via de 2,8 km que tira os camiões do centro. Custa 7 milhões.",[
 ["Avançar e candidatar a fundos europeus","Se houver fundos, a obra começa. Divide opiniões.","c-150k mob+3 m+1 fu:variante_fundos@6:0.5"],
 ["Guardar na gaveta","Gastaste 60 mil num estudo parado.","m-1 k-1"]]],
["variante_fundos","ruas",0,"","Fundos aprovados para a variante","Bruxelas paga 60%. Mas a Câmara tem de pôr o resto.",[
 ["Avançar com empréstimo","Obra grande. Daqui a 2 anos os camiões saem do centro.","d+2.8M mob+8 L+2 m+2"],
 ["Recusar por causa da dívida","Os fundos vão para outro concelho.","m-2"]]],
["estacionamento","ruas",2,"u","Falta estacionamento perto do Mercado","Os comerciantes dizem que os clientes não têm onde parar.",[
 ["Parque de terra batida num terreno municipal","Rápido e barato.","c-25k l+2"],
 ["Silo automóvel de 3 pisos","Caro. Resolve por 20 anos.","c-900k l+5 mob+2"],
 ["Promover andar a pé e transportes","Os comerciantes não ficam convencidos.","l-2 amb+1"]]],
["velocidade_aldeia","ruas",2,"r","Carros a alta velocidade em {F}","A estrada atravessa a aldeia. Os moradores pedem lombas.",[
 ["Lombas e radar de velocidade","Os carros abrandam.","c-18k l+3 seg+1"],
 ["Só sinais de 40","Pouca diferença.","c-2k l+0"],
 ["Pedir à Infraestruturas de Portugal","Respondem daqui a meses. Se é estrada nacional, é deles.","l-1 fu:ip_resposta@5:0.5"]]],
["ip_resposta","ruas",0,"r","Infraestruturas de Portugal responde","A IP aceita pôr semáforos de velocidade, mas a Câmara paga metade.",[
 ["Aceitar","Dividido a meias. A aldeia fica mais segura.","c-20k l+3 seg+1"],
 ["Recusar","Fica tudo igual.","l-2"]]],
["ciclovia_pedido","ruas",1,"u","Jovens pedem ciclovia","Um grupo de jovens entrega 600 assinaturas a pedir ciclovia entre as escolas e o centro.",[
 ["Prometer e avançar com projeto","Os jovens ficam contigo. Os automobilistas desconfiam.","c-40k amb+1 mob+1 m+1 f:ciclo_prom"],
 ["Receber e agradecer","Sentem que não foram ouvidos.","m-1"],
 ["Dizer que o concelho tem muitas subidas","É verdade, mas soa a desculpa.","m-1"]]],
["autocarro_horario","ruas",2,"r","Autocarro deixa de parar em {F}","A operadora cortou duas carreiras. Idosos ficam sem transporte para o centro de saúde.",[
 ["Pagar à operadora para manter","Custa 2 mil euros por mês.","c-24k l+4 mob+1"],
 ["Táxi social para idosos","Marca-se por telefone. Os idosos gostam.","c-15k l+3 sau+1"],
 ["Reclamar à Área Metropolitana do Porto","Processo lento. Os idosos ficam sem autocarro.","l-4"]]],
["semaforo","ruas",1,"u","Semáforo avariado há uma semana","No cruzamento da {R} o semáforo está a piscar amarelo há uma semana.",[
 ["Reparar já","Pronto.","c-3k l+1"],
 ["Trocar por rotunda","Mais fluído, obra de 4 meses.","c-180k mob+2 l+2"]]],
["neve_freita","ruas",1,"r","Neve corta estradas em {F}","Nevou na serra. Várias aldeias estão isoladas.",[
 ["Mandar limpa-neves e sal","Estradas abertas em 6 horas.","c-15k l+3"],
 ["Esperar que derreta","Dois dias sem acesso. Uma ambulância não passa.","l-6 sau-1 m-2"]],"H.m()==0||H.m()==1||H.m()==11"],

/* ---------------- EMPRESAS E EMPREGO ---------------- */
["emp_ampliar_terreno","empresas",2,"","{E} quer comprar terreno municipal","A {E} quer comprar um terreno da Câmara ao lado da fábrica para crescer.",[
 ["Vender a preço de mercado","Recebes 400 mil. A empresa cresce.","c+400k j+25 rpsd+2"],
 ["Vender barato em troca de empregos","Contrato com 50 empregos garantidos.","c+120k j+50 k+1 rps-2"],
 ["Não vender","A empresa fala em ir para Oliveira de Azeméis.","fu:emp_ameaca@3:0.5"]]],
["emp_ameaca","empresas",0,"","{E} estuda mudar-se","A administração confirma que está a ver terrenos noutros concelhos.",[
 ["Reunir e oferecer apoio","Ficam, por agora.","c-50k m+1"],
 ["Deixar ir","Perdem-se 60 postos de trabalho.","j-60 u+0.5 m-3"]]],
["emp_poluicao","empresas",2,"","Queixas de poluição perto da {E}","Moradores dizem que há fumo com cheiro estranho à noite.",[
 ["Pedir inspeção à CCDR","A inspeção encontra irregularidades. Multa para a empresa.","amb+2 rpsd-1 k+1"],
 ["Falar com a empresa em privado","Prometem filtros novos. Ninguém confirma.","amb+0 fu:emp_poluicao2@4:0.5"],
 ["Defender a empresa","Os moradores sentem-se traídos.","l-3 amb-1"]]],
["emp_poluicao2","empresas",0,"","Afinal não puseram filtros","O fumo voltou. Os moradores fazem uma manifestação à porta da Câmara.",[
 ["Avançar com a queixa à CCDR","Tarde, mas bem.","amb+2 m-1"],
 ["Prometer outra vez","Ninguém acredita.","m-3 k-3"]]],
["emp_layoff","empresas",2,"","{E} anuncia lay-off","Encomendas caíram. A {E} vai pôr 80 pessoas em lay-off durante três meses.",[
 ["Criar apoio de emergência às famílias","Cartão para supermercado e farmácia.","c-60k m+2 u+0.3"],
 ["Pedir reunião com o Ministério da Economia","Conseguem mais formação paga.","u+0.3 k+1"],
 ["Não intervir, é privado","Os trabalhadores não esquecem.","u+0.4 m-2"]]],
["emp_formacao","empresas",2,"","Empresas não encontram soldadores","A metalomecânica do concelho tem 70 vagas por preencher.",[
 ["Curso municipal com a Escola Tecnológica","Daqui a 9 meses saem 25 soldadores.","c-55k edu+2 fu:emp_formados@9:0.9"],
 ["Campanha para atrair trabalhadores de fora","Chegam famílias novas. Falta casa para elas.","c-15k pop+40 hab-2"],
 ["Isso é problema das empresas","As empresas ficam irritadas.","rpsd-2 rcds-2"]]],
["emp_formados","empresas",0,"","Primeiros soldadores formados","25 jovens acabaram o curso. 22 já têm contrato.",[["Entregar diplomas em cerimónia","Boa notícia para todos.","j+22 u-0.2 m+2"]]],
["emp_startup","empresas",2,"u","Jovens querem incubadora","Três jovens engenheiros querem abrir empresas no concelho mas não há espaço barato.",[
 ["Incubadora num edifício municipal vazio","Custa pouco e atrai talento.","c-80k j+12 edu+1 m+1"],
 ["Bolsa de 5 mil euros por empresa","Mais rápido.","c-15k j+6"],
 ["Não há dinheiro","Vão para o Porto.","pop-6 m-1"]]],
["emp_inspecao_trabalho","empresas",1,"","Denúncia de horas extra não pagas","Trabalhadores de uma fábrica do concelho pedem ajuda à Câmara.",[
 ["Encaminhar para a ACT e apoiar","Os trabalhadores agradecem.","rcdu+3 rps+2 rpsd-1"],
 ["Não é competência da Câmara","Tecnicamente certo. Politicamente frio.","m-1"]]],
["emp_comercio_fecha","empresas",3,"u","Loja histórica fecha na {R}","Uma loja com 60 anos fecha. O dono diz que as rendas e os hipermercados mataram o negócio.",[
 ["Programa de apoio ao comércio local","Vales de desconto e montras arranjadas.","c-50k l+3 m+1"],
 ["Feira de comércio no centro todos os meses","Mais gente na rua.","c-20k l+2 cul+1"],
 ["Lamentar nas redes sociais","Parece pouco.","l-1"]]],
["emp_energia","empresas",1,"","Fábricas pedem painéis solares partilhados","As empresas da zona industrial querem uma comunidade de energia com a Câmara.",[
 ["Avançar em parceria","A Câmara poupa na fatura e as empresas também.","c-120k amb+3 c+0 f:comunidade_energia rpsd+2"],
 ["Deixar às empresas","Fazem sozinhas, sem a Câmara.","amb+1"]]],
["emp_reciclagem_inox","empresas",1,"","Sobras de inox em terrenos baldios","Aparecem restos de metal deitados num terreno em {F}.",[
 ["Descobrir quem foi e multar","A multa paga a limpeza.","c+5k amb+1"],
 ["Limpar e calar","A Câmara paga.","c-10k amb+1"]]],
["emp_feira_emprego","empresas",2,"","Organizar feira de emprego","A ACIC propõe uma feira de emprego com as empresas do concelho.",[
 ["Apoiar com o pavilhão e divulgação","Cerca de 120 pessoas arranjam trabalho.","c-12k j+30 u-0.2 m+1"],
 ["Recusar","A ACIC faz sozinha, mais pequena.","j+8"]]],

/* ---------------- AGRICULTURA, SERRA E ANIMAIS ---------------- */
["agri_leite","agricultura",2,"r","Produtores de leite em crise em {F}","O preço do leite caiu. Pequenos produtores de {F} dizem que vão vender as vacas.",[
 ["Apoio ao gasóleo agrícola e rações","Ajuda curta, mas sentida.","c-40k l+4"],
 ["Marca municipal de produtos da serra","Vendas nas escolas e cantinas.","c-25k l+3 cul+1 f:marca_serra"],
 ["Dizer que é assunto do Governo","Os agricultores votam.","l-4"]]],
["agri_lobo","agricultura",2,"r","Lobos atacam rebanho em {F}","Um pastor de {F} perdeu 9 cabras. Pede que alguém faça alguma coisa.",[
 ["Ajudar no pedido de indemnização ao ICNF","Demora meses, mas vem.","l+2"],
 ["Oferecer cães de proteção e cercas","O pastor fica contente. Os ambientalistas também.","c-8k l+3 amb+1"],
 ["Defender abate de lobos","O lobo é protegido. Polémica nacional.","l+1 amb-3 m-2 k-2"]]],
["agri_javali","agricultura",2,"r","Javalis destroem hortas em {F}","Todas as noites os javalis reviram campos de milho e batata.",[
 ["Pagar cercas elétricas a quem pedir","Muita gente pede.","c-20k l+3"],
 ["Pedir montarias às associações de caça","Algumas resultam.","l+2"],
 ["Nada","Os agricultores desistem dos campos.","l-3 amb-1"]]],
["agri_arouquesa","agricultura",1,"r","Feira da raça arouquesa","Os criadores de {F} querem uma feira de gado com concurso de vacas arouquesas.",[
 ["Apoiar com 15 mil euros","Feira cheia e boa imagem.","c-15k l+3 cul+2"],
 ["Apoiar só com o espaço","Mais pequena.","l+1"]]],
["agri_rega","agricultura",2,"r","Levada de rega destruída em {F}","Uma levada antiga ruiu. Os campos de baixo ficam sem água.",[
 ["Reconstruir em pedra, como antes","Bonita e funcional.","c-30k l+4 cul+1"],
 ["Tubo de plástico","Barato, feio, funciona.","c-6k l+2"]]],
["animais_abandono","animais",2,"","Cães abandonados aumentam","O canil intermunicipal está cheio e há cães soltos nas aldeias.",[
 ["Campanha de esterilização gratuita","Resolve a longo prazo.","c-18k L+1 sau+1"],
 ["Mais vagas no canil","Resolve agora.","c-40k"],
 ["Nada","Aparecem matilhas.","L-1 seg-1"]]],
["animais_gatos","animais",1,"u","Gatos de rua em {F}","Uma senhora alimenta 30 gatos na {R}. Os vizinhos queixam-se.",[
 ["Colónia controlada com abrigos","Todos ficam mais ou menos contentes.","c-3k l+1"],
 ["Mandar recolher os gatos","Os amigos dos animais organizam protesto.","l-2 m-1"]]],
["vespa","animais",2,"*","Ninhos de vespa asiática em {F}","Apareceram ninhos de vespa asiática perto da escola.",[
 ["Equipa de destruição de ninhos","Rápido e seguro.","c-6k l+2"],
 ["Ensinar apicultores a pôr armadilhas","Os apicultores gostam.","c-3k l+1 amb+1"]]],
["eucalipto_fogo","agricultura",2,"r","Proprietários querem plantar eucalipto em {F}","Querem transformar 40 hectares de mato em eucaliptal.",[
 ["Parecer contra","Os ambientalistas aplaudem.","amb+2 l-2"],
 ["Parecer a favor","Rende dinheiro aos donos. Mais risco de fogo.","amb-3 l+2 f:mais_eucalipto"],
 ["Propor carvalhos com apoio","Metade aceita.","c-12k amb+2 l+1"]]],

/* ---------------- FOGO E PROTEÇÃO CIVIL ---------------- */
["fogo_limpeza","fogo",3,"r","Mato por limpar junto às casas em {F}","Faltam 3 semanas para a época de fogos. Há terrenos com mato até às portas.",[
 ["Câmara limpa e manda a conta","Fica limpo. Alguns donos não pagam.","c-30k l+1 fu:fogo_safe@3:0.4"],
 ["Notificar e multar","Mais papel, menos limpeza.","c+5k l-2"],
 ["Brigadas de voluntários","Bonito, mas lento.","c-5k l+2 cul+1"]],"H.m()>=3&&H.m()<=6"],
["fogo_safe","fogo",0,"r","Fogo para à porta das casas em {F}","Um incêndio chegou às casas, mas parou onde o mato tinha sido limpo.",[["Agradecer aos bombeiros","As casas ficaram de pé. A limpeza valeu a pena.","l+5 m+2"]]],
["fogo_grande","fogo",2,"r","Incêndio grande em {F}","Fogo com três frentes. Os bombeiros pedem que se retirem pessoas de duas aldeias.",[
 ["Ordenar a evacuação","Ninguém se magoa. Casas de arrumos ardem.","l-2 amb-5 c-60k m+1"],
 ["Esperar mais uma hora","O vento muda. Duas casas ardem com pessoas lá dentro. Salvam-se por pouco.","l-8 amb-6 m-4 k-3"],
 ["Pedir meios aéreos e evacuar","Os aviões chegam. Menos área ardida.","l-1 amb-3 c-30k"]],"H.m()>=5&&H.m()<=8"],
["fogo_apoio","fogo",0,"r","Famílias perderam tudo no fogo","Três famílias de {F} ficaram sem casa.",[
 ["Casas municipais e apoio total","A população vê uma Câmara presente.","c-90k l+5 m+2 hab-1"],
 ["Pedir apoio ao Estado","Chega daqui a meses.","l-2"]]],
["bombeiros_material","fogo",2,"","Bombeiros Voluntários pedem viatura nova","A viatura de combate tem 25 anos. Os Bombeiros de Vale de Cambra pedem ajuda para uma nova.",[
 ["Pagar metade (120 mil)","Os bombeiros agradecem em público.","c-120k seg+3 m+2 f:bombeiros_ok"],
 ["Pagar tudo","Muito bem recebido. Muito dinheiro.","c-240k seg+4 m+3 f:bombeiros_ok"],
 ["Não há verba este ano","Os bombeiros mostram a viatura avariada na televisão.","m-3 seg-1"]]],
["queimada","fogo",1,"r","Queimada ilegal em {F}","Um agricultor fez uma queimada em dia de risco máximo. O fogo foi apanhado a tempo.",[
 ["Apresentar queixa","A lei é para cumprir.","l-1 seg+1"],
 ["Sessões de esclarecimento","Mais gente percebe o perigo.","c-2k l+1 seg+1"]],"H.m()>=5&&H.m()<=8"],
["tempestade","fogo",2,"","Tempestade derruba árvores","Vento forte. Árvores caídas em várias estradas e uma escola sem telhado.",[
 ["Proteção civil a trabalhar 24 horas","Tudo limpo em dois dias.","c-70k L+1"],
 ["Primeiro as escolas, depois as estradas","As escolas reabrem. Algumas estradas ficam fechadas uma semana.","c-40k edu+1 L-1"]],"H.m()<=2||H.m()>=9"],
["sismo_simulacro","fogo",1,"","Simulacro de sismo nas escolas","A Proteção Civil propõe um simulacro em todas as escolas.",[
 ["Fazer","Corre bem. Os pais gostam.","c-3k seg+2 edu+1"],
 ["Adiar","Ninguém repara.",""]]],

/* ---------------- SAÚDE E SOCIAL ---------------- */
["saude_medico","saude",3,"r","Extensão de saúde sem médico em {F}","O médico de família da extensão de saúde reformou-se. 900 pessoas ficam sem médico.",[
 ["Oferecer casa e subsídio a um médico","Aparece uma médica jovem daqui a 3 meses.","c-40k fu:saude_medico_ok@3:0.7"],
 ["Carrinha de saúde que vai às aldeias","Consultas de enfermagem duas vezes por semana.","c-60k sau+3 l+3"],
 ["Exigir ao Ministério","O Ministério diz que está a tratar.","l-4 sau-2"]]],
["saude_medico_ok","saude",0,"r","Nova médica chega a {F}","A médica aceitou a proposta. Os utentes voltam a ter médica de família.",[["Dar as boas-vindas","Boa notícia.","sau+4 l+5 m+1"]]],
["idosos_sos","saude",3,"r","Idosa encontrada sozinha há dias em {F}","Uma idosa que vivia sozinha caiu em casa e só foi encontrada dois dias depois.",[
 ["Teleassistência grátis para idosos sós","Botão de alarme ligado aos bombeiros.","c-35k sau+3 L+1"],
 ["Rede de vizinhos com a Junta","Barato e humano.","c-5k sau+1 l+2"],
 ["Lamentar","Muita gente acha pouco.","l-3"]]],
["social_renda","social",3,"u","Família despejada em {F}","Uma família com dois filhos tem ordem de despejo. O senhorio aumentou a renda para o dobro.",[
 ["Casa municipal temporária","A família fica no concelho.","c-8k hab-1 m+1"],
 ["Apoio à renda durante 6 meses","Ficam onde estão.","c-5k m+1"],
 ["Encaminhar para a Segurança Social","Mudam-se para casa de familiares em Aveiro.","pop-4 m-1"]]],
["social_fome","social",2,"","Banco alimentar sem stock","A conferência vicentina diz que há 140 famílias a pedir comida e a despensa está vazia.",[
 ["Comprar alimentos para 3 meses","Ninguém fica sem comer.","c-25k m+2"],
 ["Campanha com supermercados e escolas","Muita solidariedade.","c-3k cul+1 m+2"],
 ["Não é função da Câmara","A Igreja critica.","m-3"]]],
["social_cantina","social",2,"","Pais pedem refeições escolares grátis","Há crianças que só comem bem na escola. Pedem refeições grátis também nas férias.",[
 ["Refeições de verão gratuitas","Custa, mas é bem recebido.","c-30k edu+1 m+2"],
 ["Só para escalão A","Mais barato e focado.","c-10k m+1"],
 ["Não","Fica como está.","m-1"]],"H.m()>=4&&H.m()<=6"],
["social_ipss","social",2,"*","IPSS de {F} em dificuldades","O lar de {F} tem contas em atraso. Pode fechar e deixar 40 idosos sem lugar.",[
 ["Subsídio extraordinário","O lar mantém-se.","c-70k l+4 sau+1"],
 ["Ajudar a fazer candidatura a fundos","Pode resultar.","c-4k fu:ipss_fundos@4:0.5"],
 ["Deixar fechar","40 famílias sem resposta.","l-8 sau-3 m-3"]]],
["ipss_fundos","social",0,"*","Candidatura do lar aprovada","A IPSS de {F} recebe 300 mil euros de fundos.",[["Celebrar com a direção","O lar está salvo.","l+4 sau+2"]]],
["solidao_natal","social",1,"","Natal sozinhos","Muitos idosos passam o Natal sozinhos. A Cruz Vermelha propõe almoço de Natal.",[
 ["Apoiar o almoço","300 pessoas juntas. Momento bonito.","c-8k m+2"],
 ["Não","Sem notícia.",""]],"H.m()==10||H.m()==11"],
["deficiencia","social",2,"u","Passeios sem rampas na {R}","Uma pessoa em cadeira de rodas mostra nas redes que não consegue andar no passeio.",[
 ["Plano de acessibilidades","Rampas e passeios rebaixados em todo o centro.","c-150k L+2 mob+2"],
 ["Arranjar só esta rua","Resolve um caso.","c-15k l+2"],
 ["Prometer para o próximo ano","Mais uma promessa.","k-1 m-1"]]],
["droga","social",1,"u","Seringas num parque em {F}","Pais encontram seringas no parque infantil.",[
 ["Limpeza, luz e equipa de rua","Menos consumo à vista e apoio a quem precisa.","c-30k seg+2 sau+1"],
 ["Pedir patrulha à GNR","A GNR passa mais vezes.","seg+1"]]],

/* ---------------- EDUCAÇÃO E JUVENTUDE ---------------- */
["escola_frio","educacao",3,"*","Alunos com frio na escola de {F}","Os pais mostram fotografias de crianças de casaco dentro da sala.",[
 ["Aquecimento novo já","Obra nas férias de Natal.","c-90k edu+3 l+2"],
 ["Aquecedores elétricos provisórios","Ajuda, mas a fatura dispara.","c-12k edu+1"],
 ["Dizer que é responsabilidade do Ministério","Parte é. Os pais não querem saber.","l-3 edu-1"]],"H.m()>=9||H.m()<=1"],
["escola_fecho","educacao",2,"r","Escola de {F} pode fechar","Só restam 12 alunos. O Ministério quer fechar e levar as crianças de autocarro.",[
 ["Lutar para manter aberta","A aldeia agradece. Gastas em transporte e professor.","c-25k l+6 rcds+2"],
 ["Aceitar e garantir bom transporte","Faz sentido, mas a aldeia fica triste.","l-5 edu+1"],
 ["Transformar em centro comunitário","A escola fecha mas o edifício ganha vida.","c-60k l+2 cul+2"]]],
["escola_tablets","educacao",1,"","Escolas pedem computadores","Metade dos computadores das escolas não funciona.",[
 ["Comprar 300 portáteis","Alunos e professores contentes.","c-150k edu+4"],
 ["Arranjar os que há","Metade volta a funcionar.","c-20k edu+1"]]],
["jovens_fogem","juventude",2,"","Jovens vão embora do concelho","Um estudo mostra que 6 em cada 10 jovens licenciados deixam Vale de Cambra.",[
 ["Apoio à primeira casa para jovens","Alguns ficam.","c-100k hab+3 pop+30 m+1"],
 ["Festival de verão para jovens","Animação, mas não resolve casas.","c-60k cul+3 m+1"],
 ["Teletrabalho: espaço de cowork","Jovens trabalham daqui para o Porto.","c-50k pop+15 mob+1"]]],
["jovens_skate","juventude",2,"u","Jovens pedem skate park novo","O skate park está degradado. Os jovens recolheram assinaturas.",[
 ["Renovar com os jovens a ajudar no desenho","Os jovens sentem-se ouvidos.","c-45k cul+2 m+1"],
 ["Arranjar o mínimo","Fica funcional.","c-8k cul+1"],
 ["Não","Os jovens publicam vídeos a gozar com a Câmara.","m-1"]]],
["jovens_bar","juventude",1,"u","Noite sem sítio para os jovens","Os jovens vão sair a Oliveira de Azeméis e São João da Madeira e voltam de carro à noite.",[
 ["Autocarro noturno ao fim de semana","Mais segurança.","c-20k seg+2 m+1"],
 ["Licenciar espaço de noite no centro","Os vizinhos protestam.","l-2 cul+2"]]],
["universidade","educacao",1,"","Escola Tecnológica quer novo curso","A Escola Tecnológica de Vale de Cambra quer abrir um curso de automação com o ISEP.",[
 ["Apoiar com instalações","Mais alunos e empresas contentes.","c-80k edu+3 j+10 rpsd+1"],
 ["Apoiar com bolsas","Ajuda alunos de famílias pobres.","c-25k edu+2"]]],
["biblioteca","educacao",1,"","Biblioteca Municipal quer abrir ao sábado à tarde","Precisa de mais um funcionário.",[
 ["Contratar","Mais leitores, mais crianças.","c-18k cul+2 edu+1"],
 ["Voluntários","Funciona, às vezes.","cul+1"]]],

/* ---------------- CULTURA, FESTAS, DESPORTO, TURISMO ---------------- */
["festa_santo","cultura",3,"*","Comissão de festas de {F} pede apoio","A festa da padroeira está à porta. A comissão pede apoio para a banda e o fogo de artifício.",[
 ["Apoiar com 8 mil euros","Festa bonita. A freguesia agradece.","c-8k l+3 cul+1"],
 ["Apoiar só a banda","Sem fogo de artifício. Alguns resmungam.","c-3k l+1"],
 ["Não apoiar fogo de artifício por causa do risco","Os mais velhos zangam-se. Os bombeiros aplaudem.","l-2 seg+1"]],"H.m()>=4&&H.m()<=8"],
["festa_concelho","cultura",1,"","Feriado municipal de 13 de junho","Este ano a Câmara pode fazer uma festa maior no dia do concelho.",[
 ["Concerto grande no centro","Milhares de pessoas. Gastas bastante.","c-90k cul+3 m+3"],
 ["Festa simples com coletividades","Mais barato e mais da terra.","c-20k cul+2 m+1"],
 ["Só cerimónia oficial","Ninguém dá por nada.",""]],"H.m()==5"],
["trebilhadouro","turismo",1,"roge","Aldeia de Trebilhadouro atrai turistas","Muita gente visita a aldeia de Trebilhadouro. Faltam casas de banho e estacionamento.",[
 ["Estacionamento e casas de banho","Melhor visita.","c-60k cul+2 l+2"],
 ["Taxa de visita","Dinheiro para manter. Alguns turistas desistem.","c+15k l-1"],
 ["Deixar como está","Lixo e carros mal estacionados.","l-2 amb-1"]]],
["burgaes_verao","turismo",2,"","Praia fluvial de Burgães cheia","Calor. A praia fluvial de Burgães tem centenas de pessoas e pede nadador-salvador.",[
 ["Nadador-salvador e bar","Época tranquila.","c-18k cul+2 seg+1 m+1"],
 ["Só sinalética","Um susto com uma criança.","seg-1 m-1"]],"H.m()>=5&&H.m()<=7"],
["freita_trilhos","turismo",2,"r","Trilhos da serra estragados em {F}","Os percursos pedestres têm sinalização apagada e pontes partidas.",[
 ["Recuperar trilhos e mapas novos","Mais caminhantes. Restaurantes contentes.","c-35k cul+2 l+2 amb+1"],
 ["Parceria com associação de montanha","Fazem metade do trabalho de graça.","c-8k cul+1 l+1"]]],
["hoquei","desporto",2,"","Hóquei Académico de Cambra pede apoio","O clube de hóquei em patins precisa de dinheiro para a época.",[
 ["Apoiar 25 mil euros","O clube agradece. Outros clubes pedem o mesmo.","c-25k cul+2 fu:clubes_inveja@2:0.6"],
 ["Contrato-programa igual para todos os clubes","Justo e transparente.","c-40k cul+2 k+2"],
 ["Não","O clube corta escalões de formação.","cul-2 m-1"]]],
["clubes_inveja","desporto",0,"","Outros clubes pedem o mesmo","Os clubes de futebol e atletismo pedem igualdade.",[
 ["Apoiar todos","Fica caro.","c-40k cul+2"],
 ["Recusar","Acusam-te de favoritismo.","m-2 k-1"]]],
["corrida","desporto",1,"","Prova de atletismo pede apoio","Uma associação quer organizar uma milha urbana na Avenida Camilo Tavares de Matos.",[
 ["Apoiar e cortar o trânsito","Boa festa desportiva.","c-6k cul+2 m+1"],
 ["Apoiar sem cortar o trânsito","Prova mais curta, num circuito alternativo.","c-3k cul+1"]]],
["rally","desporto",1,"","Rally quer passar no concelho","Uma prova de rally quer usar estradas de {F}.",[
 ["Aceitar","Turismo e barulho.","c+10k cul+2 l-1"],
 ["Recusar","Os fãs reclamam.","m-1"]]],
["museu_lacticinios","cultura",1,"vc","Museu dos Laticínios: que conteúdo?","O futuro museu na antiga fábrica Martins & Rebello precisa de coleção.",[
 ["Pedir peças às famílias e às cooperativas","Coleção com histórias da terra.","c-15k cul+3 m+1"],
 ["Contratar museólogos de fora","Coleção profissional e cara.","c-120k cul+4"],
 ["Adiar o museu","O edifício fica parado.","cul-1 k-2"]]],
["artista","cultura",1,"u","Artista quer pintar mural na {R}","Um artista de rua oferece-se para pintar uma parede municipal.",[
 ["Aceitar e pagar materiais","Mural bonito. Muita gente tira fotografias.","c-4k cul+2 l+1"],
 ["Pedir concurso público","Leva meses.","cul+0"]]],
["cinema","cultura",1,"","Cinema ao ar livre no verão","Proposta de sessões de cinema gratuitas no Parque da Cidade.",[
 ["Fazer 8 sessões","Famílias adoram.","c-12k cul+2 m+1"],
 ["Não","Nada.",""]],"H.m()>=5&&H.m()<=7"],

/* ---------------- HABITAÇÃO E URBANISMO ---------------- */
["hab_ruina","habitacao",3,"u","Prédio em ruínas na {R}","Um prédio abandonado ameaça cair. Os donos são herdeiros que vivem fora.",[
 ["Obras coercivas e mandar a conta","A Câmara paga primeiro, recebe depois (se receber).","c-60k l+2 seg+1"],
 ["Expropriar para habitação","Processo longo, mas dá casas.","c-150k hab+3 fu:hab_ruina_ok@12:0.7"],
 ["Vedar e esperar","Fica feio por anos.","l-2"]]],
["hab_ruina_ok","habitacao",0,"u","Prédio recuperado na {R}","O prédio expropriado tem agora 6 apartamentos com renda acessível.",[["Entregar as chaves","Seis famílias com casa.","hab+3 l+4 m+2"]]],
["hab_licenca_lenta","habitacao",3,"","Licenças de obra demoram 9 meses","Construtores e famílias queixam-se da lentidão do urbanismo.",[
 ["Contratar dois técnicos","Licenças em 3 meses.","c-50k hab+2 rpsd+2"],
 ["Plataforma digital","Melhora aos poucos.","c-40k hab+1 mob+1"],
 ["Pedir paciência","Os construtores vão para outros concelhos.","hab-2"]]],
["hab_al","habitacao",1,"u","Casas a virar alojamento local em {F}","Os jovens de {F} não encontram casa para arrendar.",[
 ["Limitar novos registos","Mais casas para morar.","hab+2 cul-1"],
 ["Deixar o mercado funcionar","Turismo cresce. Rendas também.","hab-2 cul+1"]]],
["hab_jovens","habitacao",2,"","Casal jovem não consegue comprar casa","Um casal escreve uma carta aberta: querem ficar, mas não há casas a preço possível.",[
 ["Lotes municipais a preço de custo","Os jovens agradecem.","c-200k hab+4 pop+20 m+2"],
 ["Isenção de IMT e taxas","Ajuda a quem consegue comprar.","c-20k hab+1"],
 ["Responder que o mercado é livre","Carta partilhada mil vezes.","m-2"]]],
["pdm","habitacao",1,"","Revisão do PDM em discussão","O Plano Diretor Municipal define onde se pode construir. Há muitos pedidos para mudar terrenos rústicos para urbanos.",[
 ["Aceitar muitos pedidos","Donos de terrenos contentes. Mais betão.","hab+3 amb-3 rcds+2"],
 ["Aceitar poucos, proteger a paisagem","Ambientalistas contentes. Proprietários não.","amb+2 hab-1"],
 ["Equilíbrio caso a caso","Leva mais tempo. Menos polémica.","c-20k hab+1"]]],
["obra_ilegal","habitacao",2,"*","Construção ilegal em {F}","Um anexo ilegal foi construído em zona agrícola por um conhecido empresário.",[
 ["Mandar demolir","A lei é igual para todos.","k+3 rcds-1"],
 ["Legalizar com multa","Polémico.","c+10k k-2"],
 ["Fechar os olhos","Alguém conta ao jornal.","k-4 fu:obra_ilegal_jornal@3:0.6"]]],
["obra_ilegal_jornal","habitacao",0,"*","Jornal: obra ilegal tolerada","O jornal pergunta porque é que a Câmara deixou a obra ilegal.",[
 ["Mandar demolir agora","Tarde demais para a imagem.","k-1 m-1"],
 ["Não comentar","Pior.","k-3 m-2"]]],

/* ---------------- AMBIENTE E ENERGIA ---------------- */
["amb_ruido_fabrica","ambiente",2,"","Ruído noturno de fábrica em {F}","Moradores não dormem por causa do ruído de uma fábrica que trabalha à noite.",[
 ["Medições de ruído e notificação","A fábrica isola as máquinas.","amb+2 l+2"],
 ["Pedir bom senso à empresa","Baixam um pouco.","l+1"]]],
["amb_led","ambiente",2,"","Trocar a iluminação pública por LED","A fatura da luz é enorme. O LED poupa 60%.",[
 ["Trocar tudo com empréstimo","Paga-se a si mesma em 6 anos.","d+1.2M amb+3 f:led"],
 ["Trocar aos poucos","Mais lento.","c-150k amb+1"]],"!H.flag('led')"],
["amb_lixo_seletivo","ambiente",2,"","Reciclagem baixa no concelho","A reciclagem está abaixo da média nacional. A taxa de resíduos vai subir.",[
 ["Recolha porta a porta","Muito mais reciclagem.","c-120k amb+4"],
 ["Mais ecopontos","Ajuda um pouco.","c-30k amb+1"],
 ["Nada","A taxa sobe para todos.","c-40k m-1"]]],
["amb_compostagem","ambiente",1,"r","Compostores para as aldeias","Oferecer compostores reduz o lixo.",[
 ["Oferecer 500 compostores","Muita gente adere.","c-15k amb+2"],
 ["Não","Nada.",""]]],
["amb_arvores","ambiente",2,"u","Moradores querem cortar árvores na {R}","As raízes levantam o passeio e as folhas entopem caleiras.",[
 ["Cortar e plantar outras espécies","Mais adequadas.","c-12k l+1 amb+0"],
 ["Manter e arranjar passeio","Os ambientalistas aplaudem.","c-20k amb+1 l+0"],
 ["Cortar sem replantar","Rua sem sombra.","l+1 amb-2"]]],
["amb_solar_publico","ambiente",1,"","Painéis solares nas escolas","Proposta de pôr painéis em todas as escolas.",[
 ["Avançar","Poupança e exemplo para os alunos.","c-180k amb+3 edu+1"],
 ["Só numa, como teste","Prudente.","c-30k amb+1"]]],
["mosquito","ambiente",1,"","Praga de mosquitos junto ao Caima","Calor e água parada. Muitas queixas.",[
 ["Limpar zonas de água parada","Menos mosquitos.","c-8k amb+1 sau+1"],
 ["Inseticida","Rápido. Mata outros insetos também.","c-5k amb-1"]],"H.m()>=5&&H.m()<=8"],

/* ---------------- POLÍTICA, OPOSIÇÃO, JUNTAS, ASSEMBLEIA ---------------- */
["op_pergunta","politica",3,"","Vereador do {P} pede documentos","O vereador do {P} pede todos os contratos de ajuste direto dos últimos meses.",[
 ["Entregar tudo em 10 dias","Transparência. Não encontram nada grave.","k+3 r{P}+2"],
 ["Entregar só o que a lei obriga, no prazo máximo","Correto, mas frio.","r{P}-1"],
 ["Atrasar","Fazem queixa à CADA e ao jornal.","k-3 r{P}-4 m-1"]]],
["op_moção","politica",2,"","{P} apresenta moção de censura simbólica","Na Assembleia Municipal o {P} acusa o executivo de não cumprir promessas.",[
 ["Responder com números concretos","Discurso forte. Ganhas o debate.","m+1 k+1"],
 ["Atacar o passado do {P}","A sala aquece.","r{P}-5 m+0"],
 ["Não responder","Parece fraqueza.","m-2"]]],
["junta_pede","politica",4,"*","Presidente da Junta de {F} pede mais dinheiro","A Junta de {F} diz que o protocolo de delegação de competências não chega para limpar caminhos.",[
 ["Reforçar o protocolo em 20 mil","A Junta fica contigo.","c-20k l+4"],
 ["Fazer a Câmara o trabalho diretamente","Mais controlo, menos simpatia da Junta.","c-15k l+1"],
 ["Manter o valor","A Junta queixa-se em público.","l-3"]]],
["junta_conflito","politica",2,"*","Junta de {F} critica a Câmara no jornal","O presidente da Junta diz que {F} é esquecida.",[
 ["Convidar para reunião e plano conjunto","Fica resolvido.","l+3 c-10k"],
 ["Responder no jornal","Guerra pública.","l-3 m-1"],
 ["Ignorar","A guerra continua.","l-2"]]],
["vereador_demite","politica",1,"","Vereador da tua equipa quer sair","Um vereador da tua lista diz que está cansado e quer sair.",[
 ["Convencê-lo a ficar com mais apoio","Fica.","c-5k"],
 ["Aceitar e entrar o seguinte da lista","Entra alguém sem experiência.","mob-1 k-1"]]],
["assessor","politica",1,"","Contratar um assessor de imprensa","A comunicação da Câmara é fraca.",[
 ["Contratar","Melhor imagem.","c-30k m+1"],
 ["Não","Mais barato.",""]]],
["redes_fake","media",2,"","Notícia falsa nas redes sociais","Circula que a Câmara vai fechar a extensão de saúde de Junqueira. É falso.",[
 ["Desmentir com vídeo curto","O desmentido chega a muita gente.","m+1 k+1"],
 ["Queixa às autoridades","Demora. O boato continua.","m-1"],
 ["Ignorar","Muita gente acredita.","m-2"]]],
["jornal_entrevista","media",2,"","Jornal regional pede entrevista","Um jornal regional quer uma entrevista sobre o primeiro ano de mandato.",[
 ["Aceitar e falar de números","Entrevista séria e útil.","m+1"],
 ["Aceitar e prometer muito","Títulos bonitos. Promessas guardadas.","m+2 k-2 f:promessas_jornal"],
 ["Recusar","Fica a ideia de que te escondes.","m-1"]]],
["ajuste_direto","politica",2,"","Ajuste direto a empresa de um amigo","Um técnico avisa que uma obra vai ser entregue a uma empresa de um familiar de um vereador teu.",[
 ["Cancelar e fazer concurso","Correto. O vereador fica zangado.","k+4"],
 ["Deixar avançar","Mais rápido. Risco grande.","fu:ajuste_escandalo@4:0.6"]]],
["ajuste_escandalo","politica",0,"","Escândalo de favorecimento","O jornal descobre a ligação familiar. A oposição pede demissão do vereador.",[
 ["Demitir o vereador","Limitas o estrago.","m-3 k-2"],
 ["Defender o vereador","O caso cresce. Ministério Público abre inquérito.","m-6 k-6 rpsd-4 rps-4 rch-4"]]],
["funcionarios_greve","politica",2,"","Funcionários da Câmara ameaçam greve","O sindicato pede 50 euros de subsídio de refeição a mais e melhores carreiras.",[
 ["Negociar metade","Acordo.","c-60k rcdu+2"],
 ["Aceitar tudo","Funcionários contentes. Contas pesadas.","c-120k rcdu+4 m+1"],
 ["Recusar","Greve de 2 dias. Lixo por recolher.","amb-2 m-2 rcdu-4"]]],
["funcionarios_falta","politica",2,"","Faltam funcionários na Câmara","Muitos funcionários vão reformar-se. Os serviços estão lentos.",[
 ["Abrir concurso para 12 lugares","Serviços melhoram.","c-90k mob+1 hab+1"],
 ["Contratar empresas de fora","Mais caro e menos controlo.","c-110k"],
 ["Esperar","Tudo mais lento.","mob-1 hab-1 m-1"]]],
["amp_porto","politica",1,"","Área Metropolitana do Porto pede contributo","A AMP pede reforço para o passe Andante e transportes.",[
 ["Pagar","Mais autocarros para o Porto.","c-50k mob+2"],
 ["Negociar menos","Menos autocarros.","c-20k mob+1"]]],
["vizinhos_arouca","politica",1,"","Arouca propõe parceria na Serra da Freita","A Câmara de Arouca propõe promoção turística comum da serra.",[
 ["Aceitar","Mais turistas para os dois concelhos.","c-20k cul+2"],
 ["Recusar","Arouca fica com os turistas.","cul-1"]]],
["oaz_ligacao","politica",1,"","Ligação à A32 congestionada","O acesso ao nó da A32 tem filas nas horas de ponta.",[
 ["Pressionar a IP com Oliveira de Azeméis","Resultado lento.","mob+1"],
 ["Pagar estudo para alargamento","Fica um projeto.","c-40k mob+1 fu:a32_obra@10:0.4"]]],
["a32_obra","politica",0,"","IP aceita alargar o acesso","A IP vai alargar o acesso, com o estudo pago pela Câmara.",[["Anunciar","Boa notícia para quem trabalha fora.","mob+3 m+2"]]],
["transparencia_contas","politica",1,"","Ranking de transparência","Vale de Cambra aparece a meio da tabela num ranking de transparência municipal.",[
 ["Publicar tudo online","Sobe no ranking.","c-6k k+3"],
 ["Não ligar","Fica onde está.",""]]],
["deputado_lei","politica",1,"","Deputados pedem opinião sobre descentralização","O Governo quer passar mais competências na saúde para as câmaras.",[
 ["Aceitar com verbas","Mais trabalho, mais poder.","sau+2 c-30k"],
 ["Recusar até haver dinheiro","Seguro.",""]]],

/* ---------------- SEGURANÇA ---------------- */
["seg_furtos","seguranca",2,"*","Vaga de furtos em {F}","Vários assaltos a casas e carros em {F}. As pessoas têm medo.",[
 ["Videovigilância nas entradas","Menos furtos. Polémica sobre privacidade.","c-60k seg+3 l+2 rch+2 rcdu-2"],
 ["Iluminação e policiamento de proximidade com a GNR","Mais presença.","c-25k seg+2 l+2"],
 ["Dizer que é com a GNR","As pessoas sentem-se sozinhas.","l-3 seg-1"]]],
["seg_vandalismo","seguranca",2,"u","Vandalismo no Parque da Cidade","Bancos partidos e grafitis.",[
 ["Reparar e pôr guarda à noite","Fica cuidado.","c-30k seg+2 cul+1"],
 ["Envolver os jovens a pintar","Grafitis viram arte.","c-5k cul+2 seg+1"],
 ["Só reparar","Volta a acontecer.","c-10k"]]],
["seg_cao_perigoso","seguranca",1,"*","Cão perigoso solto em {F}","Um cão mordeu uma criança.",[
 ["Apreender o cão e processar o dono","As famílias aplaudem.","seg+2 l+1"],
 ["Advertir o dono","Muita gente acha pouco.","l-2"]]],

/* ---------------- FINANÇAS E ESTADO ---------------- */
["fin_juros","financas",1,"","Banco propõe renegociar dívida","Um banco propõe trocar a dívida por juros mais baixos.",[
 ["Aceitar","Pagas menos juros.","c-15k d-200k"],
 ["Recusar","Fica igual.",""]],"H.debt()>2e6"],
["fin_fundo_ue","financas",2,"","Aviso de fundos europeus aberto","Há um concurso de fundos europeus para eficiência energética em edifícios públicos.",[
 ["Candidatar já com técnicos da casa","Pode ou não ganhar.","c-10k fu:ue_ganho@4:0.55"],
 ["Contratar consultora","Maior hipótese.","c-35k fu:ue_ganho@4:0.8"],
 ["Não candidatar","Perdes a oportunidade.",""]]],
["ue_ganho","financas",0,"","Candidatura europeia aprovada","Vale de Cambra recebe 600 mil euros para eficiência energética.",[["Ótimo","Dinheiro para obras.","c+600k amb+2 m+1"]]],
["fin_imi_queixa","financas",2,"","Proprietários pedem IMI mais baixo","A associação de proprietários diz que o IMI é alto para os rendimentos do concelho.",[
 ["Baixar 0,01 pontos","Menos receita, mais simpatia.","x:imi-0.01 m+1"],
 ["Manter","A associação critica.","m-1"]]],
["fin_tribunal_contas","financas",1,"","Tribunal de Contas faz auditoria","Uma auditoria normal encontra pequenas falhas nos contratos.",[
 ["Corrigir os procedimentos","Tudo arrumado.","c-10k k+2"],
 ["Contestar","Processo arrasta-se.","k-1"]]],
["fin_heranca","financas",1,"","Herança deixada à Câmara","Uma senhora deixou à Câmara uma quinta em {F} no testamento.",[
 ["Transformar em parque público","Bonito presente para a freguesia.","c-80k l+5 cul+2 amb+1"],
 ["Vender","Dinheiro para obras.","c+350k"],
 ["Fazer habitação social","Casas para famílias.","c-250k hab+3"]]],
["fin_multa_ue","financas",1,"","Multa por atraso nas águas residuais","O Estado avisa que pode haver multas por causa das aldeias sem tratamento de esgoto.",[
 ["Acelerar o plano de saneamento","Evita a multa.","c-200k s+5 amb+2"],
 ["Arriscar","Pode vir a multa.","fu:multa_vem@8:0.5"]]],
["multa_vem","financas",0,"","Multa aplicada","A Câmara paga 150 mil euros de multa ambiental.",[["Pagar","Dinheiro perdido.","c-150k m-2"]]],

/* ---------------- RELIGIÃO, TRADIÇÕES ---------------- */
["igreja_telhado","cultura",2,"*","Igreja de {F} com o telhado a cair","A Comissão Fabriqueira pede apoio para o telhado da igreja.",[
 ["Apoiar como património","A comunidade agradece.","c-30k l+4 cul+1"],
 ["Apoiar com técnicos, sem dinheiro","Ajuda a fazer a candidatura.","c-2k l+1"],
 ["A Câmara não apoia igrejas","Uns concordam, outros ficam ofendidos.","l-3"]]],
["procissao","cultura",1,"*","Procissão e estrada nacional","A procissão de {F} precisa de cortar a estrada durante duas horas.",[
 ["Autorizar e pôr sinalização","Tudo corre bem.","c-2k l+2"],
 ["Mudar o percurso","Os mais velhos não gostam.","l-2"]],"H.m()>=4&&H.m()<=8"],
["tasquinhas","cultura",1,"","Feira de gastronomia","Restaurantes propõem um fim de semana de vitela arouquesa e cabrito.",[
 ["Organizar","Muito público.","c-25k cul+2 m+1"],
 ["Não","Nada.",""]]],
["linho","cultura",1,"r","Artesãs do linho sem sucessoras","As últimas tecedeiras de linho de {F} não têm a quem ensinar.",[
 ["Oficinas pagas para jovens","Tradição salva.","c-10k cul+2 l+1"],
 ["Gravar em vídeo para o arquivo","Fica a memória.","c-3k cul+1"]]],

/* ---------------- EMIGRANTES E POPULAÇÃO ---------------- */
["emigrantes_agosto","social",1,"","Agosto: emigrantes voltam","Centenas de emigrantes estão de visita. Pedem um balcão para tratar papéis.",[
 ["Balcão do emigrante em agosto","Muito procurado.","c-6k m+1"],
 ["Não","Nada.",""]],"H.m()==6||H.m()==7"],
["imigrantes_trabalho","social",2,"","Trabalhadores estrangeiros nas fábricas","Chegaram dezenas de trabalhadores estrangeiros. Vivem amontoados em casas pequenas.",[
 ["Gabinete de apoio e aulas de português","Integração mais fácil.","c-20k hab-1 j+20 rcdu+2 rch-3"],
 ["Fiscalizar sobrelotação das casas","Menos abusos dos senhorios.","hab+1 seg+1"],
 ["Nada","Tensões crescem.","seg-1 m-1"]]],
["natalidade","social",1,"","Concelho com poucos bebés","Em 2021 havia mais do dobro de pessoas com mais de 65 anos do que crianças.",[
 ["Creches gratuitas","Grande apoio às famílias.","c-150k pop+30 m+2"],
 ["Cheque-bebé","Simbólico.","c-30k pop+8 m+1"]]],

/* ---------------- TECNOLOGIA ---------------- */
["tec_ciberataque","tecnologia",1,"","Ataque informático à Câmara","Os computadores da Câmara foram bloqueados. Pedem resgate.",[
 ["Não pagar e recuperar backups","Uma semana parados.","c-40k mob-1"],
 ["Pagar o resgate","Volta tudo, mas a polícia desaconselha.","c-80k k-3"]]],
["tec_wifi","tecnologia",1,"u","Wi-Fi grátis no centro","Proposta de internet grátis nas praças.",[
 ["Avançar","Jovens e turistas gostam.","c-25k mob+1 cul+1"],
 ["Não","Nada.",""]]],
["tec_app","tecnologia",1,"","App para reportar problemas","Uma aplicação onde as pessoas fotografam buracos e lixo.",[
 ["Criar","Muitos pedidos chegam. Tens de responder a todos.","c-20k mob+1 k+1"],
 ["Não","Nada.",""]]],

/* ---------------- CLIMA ---------------- */
["seca","ambiente",2,"r","Seca: fontes secas em {F}","Várias fontes secaram. Há casas abastecidas por camião.",[
 ["Camião-cisterna diário","Ninguém fica sem água.","c-25k l+2"],
 ["Novo furo","Solução mais duradoura.","c-70k l+3 e+5"]],"H.m()>=6&&H.m()<=9"],
["calor","saude",2,"","Onda de calor","Temperaturas de 40 graus. Idosos em risco.",[
 ["Abrir espaços frescos e ligar aos idosos","Ninguém morre de calor.","c-8k sau+2 m+1"],
 ["Só avisos","Ajuda pouco.","sau-1"]],"H.m()>=5&&H.m()<=7"],
["geada","agricultura",1,"r","Geada tardia queima culturas","Os agricultores de {F} perderam a fruta.",[
 ["Apoio de emergência","Gratidão.","c-20k l+3"],
 ["Pedir apoio ao Ministério da Agricultura","Demora.","l-1"]],"H.m()>=2&&H.m()<=4"],

/* ---------------- GRANDES EMPRESAS PEDEM OBRAS ---------------- */
["gemp_rotunda","empresas",2,"","{E} pede rotunda à porta","A {E} diz que os camiões não conseguem entrar e sair em segurança.",[
 ["Fazer a rotunda (450 mil)","A empresa promete 30 empregos.","c-450k j+30 mob+1 rpsd+1"],
 ["Partilhar o custo a meias","A empresa aceita.","c-225k j+20"],
 ["Recusar","A empresa critica a Câmara.","m-1 fu:emp_ameaca@4:0.3"]]],
["gemp_agua","empresas",1,"","{E} precisa de mais água","A fábrica vai crescer e precisa de mais caudal de água.",[
 ["Reforçar a conduta","Obra cara, mas serve outras casas.","c-300k e+5 j+25"],
 ["Empresa faz furo próprio","Sem custo para a Câmara. Os vizinhos temem que os poços sequem.","l-2"]]],
["gemp_formacao","empresas",1,"","{E} quer academia de formação","A {E} propõe uma academia técnica se a Câmara ceder um edifício.",[
 ["Ceder edifício","Formação para jovens do concelho.","c-40k edu+3 j+15"],
 ["Não","A academia vai para outro concelho.",""]]],
["gemp_parque","empresas",1,"","{E} pede terreno para estacionamento de camiões","Camiões parados nas ruas à espera de carga.",[
 ["Ceder terreno municipal","Ruas mais livres.","c-20k mob+2"],
 ["Exigir que a empresa compre","A empresa resmunga.","mob+0"]]],

/* ---------------- DERIVADOS EXTRA DE PROMESSAS ---------------- */
["promessa_ciclovia","ruas",0,"u","Jovens perguntam pela ciclovia","Já passou um ano. Os jovens perguntam onde está a ciclovia prometida.",[
 ["Lançar a obra agora","Cumpres a palavra.","c-250k amb+2 mob+2 m+2 k+3 nf:ciclo_prom"],
 ["Dizer que está em estudo","Mais uma promessa adiada.","k-3 m-2"]],"H.flag('ciclo_prom')"],
["promessa_jornal","media",0,"","Jornal faz lista de promessas por cumprir","O jornal publica as promessas da tua entrevista.",[
 ["Admitir atrasos e mostrar plano","Respeitável.","k+1 nf:promessas_jornal"],
 ["Atacar o jornal","Muito mal visto.","k-4 m-3"]],"H.flag('promessas_jornal')"],
];
