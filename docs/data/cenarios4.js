/* Greves, protestos, transportes, metro e comunicação */
window.CEN=window.CEN.concat([
["greve_funcionarios2","greves",2,"","Greve dos trabalhadores municipais","O sindicato marca greve de 3 dias: querem mais pessoal e melhores salários.",[
 ["Negociar e dar aumento de 2%","Acordo antes da greve.","c-70k rcdu+3 m+0"],
 ["Contratar 10 pessoas novas","Sindicato satisfeito e serviços melhores.","c-110k mob+1 hab+1 rcdu+2"],
 ["Aguentar a greve","3 dias sem lixo nem piscinas.","amb-3 m-3 rcdu-5 fu:greve_funcionarios3@2:0.6"]]],
["greve_funcionarios3","greves",0,"","Nova greve, agora por tempo indeterminado","O sindicato endurece. O lixo acumula-se nas ruas.",[
 ["Ceder","Acaba a greve. Custa caro.","c-150k rcdu+2 amb+1"],
 ["Requisição de serviços mínimos","Polémica nacional.","amb-2 m-3 k-2"]]],
["greve_motoristas","greves",1,"","Motoristas das linhas municipais em greve","Os motoristas pedem horários mais curtos.",[
 ["Aceitar turnos mais curtos","Mais 2 motoristas contratados.","c-40k mob+0"],
 ["Serviços mínimos","Metade das carreiras param.","mob-3 m-2"]],"H.linhas()>0"],
["greve_professores","greves",1,"","Greve nacional de professores","As escolas do concelho fecham dois dias.",[
 ["Abrir escolas com atividades da Câmara","Os pais agradecem.","c-10k edu+1 m+1"],
 ["Nada, é com o Ministério","Pais sem solução.","m-1"]]],
["greve_lixo_empresa","greves",1,"","Empresa do lixo em greve","Os trabalhadores da recolha param por salários em atraso.",[
 ["Pagar diretamente aos trabalhadores e descontar à empresa","Recolha retomada.","c-30k amb+1"],
 ["Rescindir contrato e recolha municipal","Mais controlo, mais custo.","c-80k amb+2"],
 ["Esperar","Lixo nas ruas uma semana.","amb-4 m-2"]]],
["protesto_estrada","protestos",2,"r","Moradores cortam a estrada em {F}","Moradores bloqueiam a estrada a exigir obras.",[
 ["Ir lá falar e assinar compromisso","Desbloqueiam.","l+3 k-1 fu:protesto_compromisso@8:1"],
 ["Mandar a GNR desbloquear","Imagem de força. Revolta.","l-6 m-2"],
 ["Lançar a obra já","Problema resolvido.","c-150k l+5"]]],
["protesto_compromisso","protestos",0,"r","Moradores de {F} cobram o compromisso","Passaram oito meses. O compromisso escrito ainda não foi cumprido.",[
 ["Cumprir agora","Palavra cumprida, com atraso.","c-140k l+4 k+2"],
 ["Pedir mais tempo","Ninguém acredita.","l-5 k-4"]]],
["protesto_escola","protestos",1,"r","Pais ocupam a escola de {F}","Os pais recusam o fecho da escola e passam a noite lá dentro.",[
 ["Lutar com eles contra o Ministério","Herói local.","l+6 c-20k"],
 ["Explicar e oferecer transporte","Saem, tristes.","l-2"]]],
["protesto_hiper","protestos",1,"u","Comerciantes fecham lojas em protesto","As lojas do centro fecham uma manhã contra a concorrência das grandes superfícies.",[
 ["Plano de apoio ao comércio","Reabrem com esperança.","c-60k l+3"],
 ["Nada","Imagem de cidade morta.","l-3 m-1"]]],
["protesto_imi","protestos",1,"","Manifestação contra o IMI","Centenas de pessoas protestam contra o valor do IMI.",[
 ["Baixar o IMI","Aplausos.","x:imi-0.02 m+2"],
 ["Explicar onde vai o dinheiro","Metade convence-se.","m-1 k+1"],
 ["Ignorar","Protesto cresce.","m-3"]],"H.imi()>0.36"],
["protesto_ambiental","protestos",1,"","Ambientalistas acampam junto ao Caima","Protestam contra descargas no rio.",[
 ["Plano de fiscalização das descargas","Saem satisfeitos.","c-20k amb+3"],
 ["Ignorar","Televisão aparece.","amb-1 m-2"]]],
/* Transportes */
["tr_pedido_linha","transportes",2,"r","Moradores de {F} pedem autocarro","Em {F} só há um autocarro de manhã e outro à tarde.",[
 ["Prometer uma linha municipal","Fica a promessa: cria a linha em Transportes.","l+2 f:pedido_linha"],
 ["Pedir à Área Metropolitana","Resposta lenta.","l-1"],
 ["Táxi a pedido","Solução barata.","c-15k l+2 mob+1"]]],
["tr_lotado","transportes",1,"","Autocarros cheios em hora de ponta","Uma linha municipal vai a abarrotar de manhã.",[
 ["Reforçar a frequência","Mais conforto.","c-15k mob+1"],
 ["Autocarro maior","Mais lugares.","c-120k mob+1"]],"H.linhas()>0"],
["tr_vazio","transportes",1,"","Linha quase vazia","Uma linha municipal anda quase vazia fora das horas de ponta.",[
 ["Reduzir frequência","Poupança.","c+10k mob-1"],
 ["Campanha a promover a linha","Mais passageiros.","c-6k mob+1"]],"H.linhas()>0"],
["tr_avaria","transportes",1,"","Autocarro avariado na estrada","Um autocarro municipal avariou com passageiros.",[
 ["Manutenção preventiva","Menos avarias.","c-20k mob+1"],
 ["Reparar só este","Barato.","c-5k"]],"H.linhas()>0"],
["tr_passe","transportes",1,"","Passe para estudantes","Estudantes pedem passe gratuito nas linhas municipais.",[
 ["Passe grátis até aos 23 anos","Jovens contentes.","c-20k mob+1 edu+1"],
 ["Desconto de 50%","Meio termo.","c-8k mob+1"]],"H.linhas()>0"],
["tr_metro_ideia","transportes",1,"","Movimento cívico pede metro","Um movimento recolhe 2 000 assinaturas por um metro de superfície até Oliveira de Azeméis.",[
 ["Encomendar estudo de viabilidade","Começa o processo em Transportes.","f:metro_ideia m+1"],
 ["Dizer que é impossível","Desilusão.","m-1"]],"!H.metro()"],
["tr_metro_contra","transportes",0,"","Proprietários contra o traçado do metro","Donos de terrenos no traçado do metro contestam as expropriações.",[
 ["Negociar valores justos","Mais caro, menos conflito.","c-400k k+1"],
 ["Expropriar pelo valor legal","Processos em tribunal.","k-2 fu:tr_metro_atraso@6:0.6"]],"H.metro()>=3"],
["tr_metro_atraso","transportes",0,"","Tribunal suspende obra do metro","Uma providência cautelar trava a obra.",[
 ["Recorrer","Meses perdidos.","m-2"],
 ["Mudar o traçado","Mais caro, avança.","c-1.5M"]]],
/* Comunicação e publicidade */
["com_boletim_erro","comunicacao",1,"","Boletim municipal com erro","O boletim troca o nome de uma freguesia.",[
 ["Pedir desculpa e corrigir","Simpático.","k+1"],
 ["Ignorar","Gozo nas redes.","m-1"]],"H.flag('boletim')"],
["com_outdoor","comunicacao",1,"","Outdoors da Câmara acusados de propaganda","A oposição diz que os outdoors das obras são propaganda paga com dinheiro público.",[
 ["Retirar os outdoors","Polémica acaba.","k+1"],
 ["Manter","Queixa à Comissão Nacional de Eleições.","k-2"]],"H.elecSoon()"],
["com_influencer","comunicacao",1,"","Influenciador quer promover o concelho","Um influenciador com 500 mil seguidores pede estadia paga.",[
 ["Aceitar","Vídeos da serra correm o país.","c-8k cul+2"],
 ["Recusar","Nada.",""]]],
["com_publicidade_abrigos","comunicacao",1,"","Empresa quer vender publicidade nos abrigos","Paga 40 mil euros por ano pelos painéis nos abrigos de autocarro.",[
 ["Aceitar","Receita e abrigos novos.","c+40k mob+1"],
 ["Recusar","Ruas sem publicidade.",""]]],
["com_naming","comunicacao",1,"","Empresa quer dar nome ao pavilhão","Uma empresa paga 30 mil euros por ano para o pavilhão ter o seu nome.",[
 ["Aceitar","Receita.","c+30k m-1"],
 ["Recusar","Nome tradicional mantido.","m+0"]]],
]);
