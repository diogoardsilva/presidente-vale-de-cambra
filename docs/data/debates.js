/* Debates. Cada pergunta: [id, tema, pergunta, [[resposta, efeitos por grupo de eleitores, afirmação a verificar], x4]]
 Grupos: ref reformados, ope operários, agr agricultores, com comerciantes, jov jovens, fam famílias
 Afirmações verificadas pelo jogo: div (dívida baixou), emp (desemprego baixou), obra (3+ obras feitas), esg (esgoto melhorou),
 imp (impostos baixaram), sau (saúde melhorou), seg (segurança melhorou), cul (cultura acima de 55), pro (cumpriste promessas)
 As falas dos adversários são genéricas e inventadas: não são citações de candidatos reais. */
window.DEB=[
["d_emprego","Emprego","Muitas fábricas não encontram trabalhadores e muitos jovens saem do concelho. O que faz?",[
 ["Curso técnico com a Escola Tecnológica e as empresas, com bolsa para quem fique cá.","ope+2 jov+3 fam+1",""],
 ["Baixar a derrama para atrair mais fábricas.","com+2 ope+1 jov+0 ref-1",""],
 ["O desemprego desceu no meu mandato e vai continuar a descer.","ope+2 fam+1","emp"],
 ["Isso é um problema nacional, a Câmara pouco pode fazer.","ope-2 jov-2 com-1",""]]],
["d_divida","Contas","A dívida da Câmara é um tema. Como estão as contas?",[
 ["Baixámos a dívida e mesmo assim fizemos obra.","ref+2 com+2 fam+1","div"],
 ["Vamos cortar despesa em gabinetes e assessores.","ref+2 com+1 ope+1",""],
 ["A dívida serve para investir. Vamos pedir mais para fazer mais.","jov+1 fam+1 ref-2 com-1",""],
 ["Prefiro não falar de números agora.","ref-2 com-2 fam-1",""]]],
["d_esgotos","Saneamento","Há aldeias sem esgoto e fossas a transbordar. Quando acaba isto?",[
 ["Em quatro anos, todas as aldeias com mais de 50 casas ligadas. Com calendário público.","agr+3 ref+2 fam+1",""],
 ["Já levámos o esgoto a mais casas neste mandato.","agr+2 ref+2","esg"],
 ["Primeiro o centro, que tem mais gente.","com+1 agr-3 ref-1",""],
 ["Quem quiser esgoto pode pagar a ligação.","agr-3 ref-3 com+1",""]]],
["d_saude","Saúde","Há extensões de saúde sem médico. O que propõe?",[
 ["Casa e subsídio para atrair médicos, e carrinha de saúde nas aldeias.","ref+3 agr+2 fam+1",""],
 ["A saúde melhorou com o nosso trabalho.","ref+2 fam+1","sau"],
 ["Vamos exigir ao Governo com toda a força.","ref+1",""],
 ["A saúde é com o Estado, não com a Câmara.","ref-3 agr-2",""]]],
["d_habitacao","Habitação","Os jovens não encontram casa. Qual é a solução?",[
 ["Lotes municipais a preço de custo e casas com renda acessível.","jov+3 fam+3 com+0",""],
 ["Licenças de obra em 60 dias para haver mais construção.","com+2 jov+1 fam+1",""],
 ["Apoio à renda para jovens até aos 35 anos.","jov+3 ref-1",""],
 ["O mercado resolve sozinho.","jov-3 fam-2 com+1",""]]],
["d_impostos","Impostos","Vai baixar o IMI e o IRS?",[
 ["Já baixámos impostos e continuaremos.","ref+2 fam+2 com+1","imp"],
 ["Baixo o IMI para famílias com filhos.","fam+3 ref+0",""],
 ["Mantenho, para ter dinheiro para obras e serviços.","ref-1 fam-1 jov+1",""],
 ["Baixo tudo para o mínimo.","ref+2 fam+2 com+2 jov-1",""]]],
["d_transportes","Mobilidade","As aldeias quase não têm autocarros. O que muda?",[
 ["Transporte a pedido: carrinha que se marca por telefone.","ref+3 agr+2",""],
 ["Mais ligações ao Porto pela Área Metropolitana.","jov+2 ope+2",""],
 ["Ciclovias e passeios seguros no centro.","jov+2 fam+1 agr-1",""],
 ["Toda a gente tem carro.","ref-3 jov-2",""]]],
["d_industria_ambiente","Ambiente","As fábricas dão emprego, mas há queixas de ruído e poluição. De que lado está?",[
 ["Do lado de quem cá vive: empresas sim, mas com regras cumpridas.","fam+2 ref+1 ope+1",""],
 ["Das empresas: sem elas não há trabalho.","ope+2 com+1 fam-1",""],
 ["Vamos mudar indústria pesada para a periferia com apoio.","fam+1 ope-1 com-1",""],
 ["Isso é exagero de meia dúzia de pessoas.","fam-2 ref-1",""]]],
["d_fogos","Incêndios","Todos os verões a serra arde. Que plano tem?",[
 ["Limpar faixas, pagar a pastores para manter o mato baixo e reforçar os bombeiros.","agr+3 ref+2",""],
 ["Multar quem não limpa terrenos.","agr-2 ref-1 fam+1",""],
 ["Plantar carvalhos e castanheiros em vez de eucalipto.","agr+0 jov+2 fam+1",""],
 ["Os incêndios são azar.","agr-3 ref-2",""]]],
["d_comercio","Comércio","O comércio do centro está a morrer. O que faz?",[
 ["Mercado ao sábado, estacionamento gratuito 1 hora e eventos no centro.","com+3 ref+1",""],
 ["Apoio às rendas de lojas novas no primeiro ano.","com+3 jov+1",""],
 ["Atrair um centro comercial.","com-3 jov+2 fam+1",""],
 ["As compras online mataram o comércio, não há nada a fazer.","com-3",""]]],
["d_idosos","Idosos","Muitos idosos vivem sozinhos. Como cuida deles?",[
 ["Teleassistência, visitas regulares e centros de dia em todas as freguesias.","ref+3 fam+1",""],
 ["Mais lugares em lares com apoio às IPSS.","ref+2 fam+2",""],
 ["As famílias devem cuidar dos seus.","ref-2 fam-1",""],
 ["Vamos criar um cartão do idoso com descontos.","ref+2 com+1",""]]],
["d_jovens","Juventude","Porque é que um jovem deve ficar em Vale de Cambra?",[
 ["Porque vamos ter casas acessíveis, emprego técnico e vida cultural.","jov+3 fam+1",""],
 ["Porque é perto do Porto e da A32.","jov+1 ope+1",""],
 ["Porque aqui há qualidade de vida e natureza.","jov+1 ref+1",""],
 ["Os jovens fazem bem em ir conhecer mundo.","jov-2 fam-2",""]]],
["d_cultura","Cultura","A cultura é prioridade?",[
 ["Sim. Museu dos Laticínios, festival e apoio às coletividades.","jov+2 ref+1 com+1",""],
 ["A cultura cresceu no meu mandato.","jov+2 ref+1","cul"],
 ["Primeiro as estradas e os esgotos, depois a cultura.","agr+2 ref+1 jov-1",""],
 ["Cultura é festas. Já temos muitas.","jov-2 ref+0",""]]],
["d_agricultura","Agricultura","Os pequenos agricultores estão a desaparecer. O que faz?",[
 ["Marca dos produtos da serra e venda nas cantinas.","agr+3 ref+1",""],
 ["Apoio ao gasóleo e às rações.","agr+2",""],
 ["Concentrar terras em empresas agrícolas maiores.","agr-2 com+1",""],
 ["A agricultura é do passado.","agr-4 ref-2",""]]],
["d_seguranca","Segurança","Há mais furtos nas aldeias. O que propõe?",[
 ["Iluminação, policiamento de proximidade e vizinhança atenta.","ref+2 fam+2",""],
 ["Videovigilância em todas as entradas das freguesias.","ref+2 fam+1 jov-1",""],
 ["A segurança melhorou no nosso mandato.","ref+2 fam+1","seg"],
 ["Vale de Cambra é seguro, isso é alarmismo.","ref-2 fam-1",""]]],
["d_promessas","Credibilidade","Cumpriu as promessas que fez há quatro anos?",[
 ["Cumprimos a maioria, e explico as que faltam.","ref+2 fam+2 com+1","pro"],
 ["Algumas não, porque a oposição bloqueou.","ref+0 fam+0",""],
 ["Peço desculpa pelas que falharam.","ref+1 fam+1",""],
 ["Promessas são intenções, não contratos.","ref-3 fam-2 com-2",""]]],
["d_estradas","Estradas","As estradas municipais estão cheias de buracos.",[
 ["Plano de repavimentação com mapa público de prioridades.","agr+2 ref+1 com+1",""],
 ["Fizemos várias obras de estradas neste mandato.","agr+2 ref+1","obra"],
 ["Primeiro as estradas das zonas industriais.","ope+2 com+1 agr-1",""],
 ["Isso é com as Juntas.","agr-2 ref-2",""]]],
["d_turismo","Turismo","A Serra da Freita e Trebilhadouro atraem turistas. Como aproveitar?",[
 ["Trilhos, alojamento rural e produtos da serra, com regras para não estragar.","agr+2 com+2 jov+1",""],
 ["Hotel grande e eventos.","com+2 jov+1 agr-1",""],
 ["Taxa turística para pagar a limpeza.","ref+1 com-1",""],
 ["Turistas trazem lixo.","com-2 jov-1",""]]],
["d_educacao","Educação","As escolas precisam de obras?",[
 ["Sim: aquecimento, telhados e computadores em todas.","fam+3 jov+1",""],
 ["Vamos manter abertas as escolas das aldeias.","agr+2 fam+1",""],
 ["Psicólogos e auxiliares são mais urgentes que obras.","fam+2 jov+1",""],
 ["As escolas são do Ministério.","fam-3",""]]],
["d_transparencia","Transparência","A Câmara é transparente?",[
 ["Vamos publicar todos os contratos online e transmitir as reuniões.","jov+2 com+1 ref+1",""],
 ["Sim, cumprimos a lei.","ref+0",""],
 ["Os ajustes diretos são necessários para ser rápido.","com+1 jov-2",""],
 ["Isso não interessa às pessoas.","jov-2 ref-1",""]]],
["d_freguesias","Freguesias","As Juntas queixam-se de pouco dinheiro.",[
 ["Mais verbas e mais competências para as Juntas, com contratos claros.","agr+2 ref+2",""],
 ["A Câmara faz melhor as obras do que as Juntas.","agr-1 com+1",""],
 ["As Juntas desperdiçam.","agr-3 ref-2",""],
 ["Orçamento participativo em cada freguesia.","jov+2 agr+1 ref+1",""]]],
["d_agua_preco","Água","A fatura da água é cara.",[
 ["Tarifa social automática e escalões justos.","ref+2 fam+2",""],
 ["É o preço de ter água de qualidade.","ref-1 fam-1",""],
 ["Baixo a fatura para todos.","ref+2 fam+2 com+1",""],
 ["Privatizar a água baixa custos.","ref-3 fam-2 ope-2",""]]],
["d_natalidade","Natalidade","Nascem poucas crianças no concelho.",[
 ["Creches gratuitas e cheque-bebé.","fam+3 jov+2",""],
 ["Casas acessíveis para jovens casais.","jov+3 fam+2",""],
 ["Não é a Câmara que faz bebés.","fam-3 jov-2",""],
 ["Atrair famílias de fora com emprego.","ope+2 fam+1",""]]],
["d_energia","Energia","Painéis solares e eólicas na serra: sim ou não?",[
 ["Sim nos telhados e zonas industriais. Na serra só com acordo das aldeias.","agr+2 jov+2 fam+1",""],
 ["Sim em todo o lado: dá rendas à Câmara.","jov+1 agr-2",""],
 ["Não: estragam a paisagem.","agr+1 jov-2",""],
 ["Não percebo nada disso.","jov-2 com-1",""]]],
["d_oposicao_obra","Ataque","O adversário diz que não fez obra nenhuma. Responde.",[
 ["Mostro a lista de obras feitas, freguesia a freguesia.","ref+2 agr+1 com+1","obra"],
 ["E o adversário, quando governou, fez o quê?","ref+0",""],
 ["Fizemos menos obra e mais manutenção, que é o que falta.","ref+1",""],
 ["Não respondo a provocações.","ref-1 com-1",""]]],
["d_oposicao_divida","Ataque","O adversário diz que endividou a Câmara. Responde.",[
 ["A dívida está mais baixa do que quando cheguei.","ref+3 com+2","div"],
 ["A dívida subiu para fazer obras que estão à vista.","ref+0 fam+1",""],
 ["É mentira do adversário.","ref-1",""],
 ["Mudo de assunto.","ref-2 com-1",""]]],
["d_saneamento_rural","Saneamento","Numa aldeia ainda há fossas a 50 metros da rede. Porquê?",[
 ["Porque faltava dinheiro. Já está no plano com data.","agr+2 ref+1",""],
 ["As pessoas não quiseram ligar.","agr-2",""],
 ["Vamos pagar metade da ligação a cada casa.","agr+3 ref+2",""],
 ["Não sabia desse caso.","agr-2 ref-1",""]]],
["d_industria_terrenos","Indústria","Há empresas a sair por falta de terrenos.",[
 ["Ampliar as zonas industriais de Lordelo, Rossio e Calvela.","ope+3 com+1 fam+0",""],
 ["Preferimos empresas tecnológicas pequenas.","jov+2 ope-1",""],
 ["Não há empresas a sair.","ope-2",""],
 ["Isso é com o PDM, que demora anos.","ope-1 com-1",""]]],
["d_juventude_noite","Juventude","À noite não há nada para os jovens fazerem.",[
 ["Espaço jovem com concertos e autocarro noturno ao fim de semana.","jov+3 fam+1 ref-1",""],
 ["Os jovens têm o Porto perto.","jov-2",""],
 ["Mais desporto e menos bares.","fam+2 jov+0",""],
 ["Festival de verão grande.","jov+2 com+1",""]]],
["d_cuidadores","Social","Quem cuida de familiares acamados está exausto.",[
 ["Programa de descanso e formação para cuidadores.","ref+2 fam+3",""],
 ["Isso é com a Segurança Social.","ref-2 fam-2",""],
 ["Mais lugares em centros de dia.","ref+2 fam+2",""],
 ["Apoio em dinheiro todos os meses.","fam+2 ref+1",""]]],
["d_cidade","Centro","Como imagina o centro da cidade daqui a 10 anos?",[
 ["Mais árvores, mais passeios, menos carros a atravessar, comércio vivo.","jov+2 fam+2 com+1 ref+0",""],
 ["Com mais estacionamento e circulação rápida.","com+2 ref+1 jov-1",""],
 ["Igual ao que está, que está bem.","ref+1 jov-2",""],
 ["Com um grande centro comercial.","jov+1 com-3",""]]],
["d_animais","Animais","Há muitos cães abandonados.",[
 ["Esterilização gratuita e campanhas de adoção.","fam+2 jov+2",""],
 ["Mais vagas no canil.","fam+1",""],
 ["Há prioridades mais importantes.","jov-2 fam-1",""],
 ["Multar quem abandona.","fam+1 ref+1",""]]],
["d_participacao","Democracia","Os cidadãos sentem que a Câmara não os ouve.",[
 ["Reuniões descentralizadas nas freguesias todos os meses.","agr+2 ref+2",""],
 ["App para reportar problemas e acompanhar a resposta.","jov+2 fam+1",""],
 ["Orçamento participativo.","jov+2 fam+1 ref+1",""],
 ["Quem quer falar vem à Câmara.","agr-2 ref-1 jov-1",""]]],
["d_ultima","Fecho","Última pergunta: porque devem votar em si?",[
 ["Porque trabalhei com números e cumpri. E vou fazer mais.","ref+2 com+1 fam+1","pro"],
 ["Porque tenho um plano claro para cada freguesia.","agr+2 ref+1 fam+1",""],
 ["Porque represento uma mudança.","jov+2 ope+1 ref-1",""],
 ["Porque os outros são piores.","ref-1 jov-1 fam-1",""]]],
];
/* Linhas dos adversários por partido (genéricas, inventadas) */
window.DEBOPP={
 cds:["Fizemos muito por este concelho durante anos e sabemos governar.","Gestão rigorosa e impostos baixos, foi assim que crescemos.","As freguesias rurais não podem ficar esquecidas."],
 psd:["É preciso mudança com experiência e mais investimento.","As empresas precisam de terrenos e de licenças rápidas.","Mais obra, mais emprego, mais futuro."],
 ps:["Habitação acessível e serviços públicos fortes.","Ninguém pode ficar para trás.","Mais transportes e mais apoio social."],
 ch:["Chega de desperdício e de tachos na Câmara.","As pessoas pagam impostos e não veem nada.","Mais segurança e menos burocracia."],
 cdu:["Os trabalhadores das fábricas merecem melhores condições.","A água é um bem público e não pode ser negócio.","Mais serviços públicos e menos privatizações."],
 il:["Menos impostos e menos Câmara a mandar na vida das pessoas.","Licenças rápidas e livre iniciativa."],
 be:["Habitação e ambiente primeiro.","Direitos dos trabalhadores e transportes públicos."],
 livre:["Ambiente, ciclovias e participação dos cidadãos.","Um concelho verde e aberto."]
};
