'use strict';
window.ZorroStory = {
  acts: ['A Tirania de Monastário','A Sombra da Águia','Intriga em Monterey'],
  rooms: {
    hacienda: {name:'Hacienda de la Vega',kind:'house',people:['Bernardo','Don Alejandro'],objects:['Castiçal'],exits:['taverna','pueblo']},
    taverna: {name:'Taverna de Los Angeles',kind:'tavern',people:['Sargento Garcia','Cabo Reyes'],objects:['Mesa'],exits:['hacienda','pueblo']},
    caverna: {name:'Caverna secreta',kind:'cave',people:[],objects:['Traje negro','Espada','Chicote','Tornado'],exits:['hacienda']},
    pueblo: {name:'Pueblo de Los Angeles',kind:'plaza',people:['Don Rodolfo','Juan Ortega','Carlos Galindo'],objects:['Proclamação'],exits:['hacienda','taverna','quartel','missao','porto']},
    quartel: {name:'Quartel dos lanceiros',kind:'fort',people:['Don Nacho Torres','Capitão Monastário'],objects:['Cela','Arquivo'],exits:['pueblo']},
    missao: {name:'Missão San Gabriel',kind:'mission',people:['Padre Felipe'],objects:['Fonte'],exits:['pueblo']},
    porto: {name:'Porto de Los Angeles',kind:'port',people:['José Sebastián Varga'],objects:['Caixotes','Barril de pólvora'],exits:['pueblo','monterey']},
    monterey: {name:'Monterey · praça e porto',kind:'port',people:['Gregório Verdugo','Ana María Verdugo','Ricardo del Amo','Esteban de La Cruz','Anita Campillo','Andrés Felipe Basilio','Capitão Arrellanos','Governador'],objects:['Phantom','Gabinete'],exits:['porto']}
  },
  characters: {
    'Diego': ['#d5c7a9','Voltei da Espanha com dois diplomas: esgrima e a arte de parecer ocupado lendo.'],
    'Zorro': ['#15151b','A justiça chega a cavalo. A burocracia ainda procura estacionamento.'],
    'Bernardo': ['#71533e','[Finge não ouvir. Quando o soldado se afasta, aponta para os ouvidos e sorri.]'],
    'Don Alejandro': ['#6d5033','Meu filho, livros não detêm tiranos! Diego: Mas um dicionário bem lançado faz pensar.'],
    'Sargento Garcia': ['#345481','A lei deve ser cumprida. Especialmente a lei que manda servir o jantar às seis.'],
    'Cabo Reyes': ['#345481','Recebi ordens para não pensar. Finalmente uma missão para a qual fui treinado.'],
    'Padre Felipe': ['#826d50','Há homens que escondem o rosto para fazer o mal. Você precisa escondê-lo para fazer o bem.'],
    'Governador': ['#523d68','Uma acusação precisa de provas. Uma pilha de impostos não conta como argumento moral.'],
    'Capitão Monastário': ['#253754','A ordem é minha espada. O imposto sobre a ordem também é meu.'],
    'Carlos Galindo': ['#4a354a','A justiça é cega. Eu apenas administro o que ela não consegue enxergar.'],
    'José Sebastián Varga': ['#292f37','A Califórnia é um tabuleiro, e todos vocês são peças descartáveis.'],
    'Juan Ortega': ['#68452f','Meu selo é autêntico. E proíbo perguntas sobre a autenticidade do meu selo.'],
    'Don Rodolfo': ['#914536','Um cavalheiro defende sua honra! Diego: Você aceita um recibo dela como garantia?'],
    'Gregório Verdugo': ['#674c38','As contribuições para o navio desaparecem antes de chegar ao porto.'],
    'Ana María Verdugo': ['#9c3c48','Não preciso de alguém que fale por mim. Preciso que me escutem quando apresento as contas.'],
    'Ricardo del Amo': ['#53765d','Diego! Uma pequena brincadeira torna a vida mais interessante. O juiz discorda.'],
    'Esteban de La Cruz': ['#884535','Sobrinho, esta oportunidade dobra seu dinheiro! Basta dobrar a nota antes de entregá-la.'],
    'Anita Campillo': ['#457e87','Há uma carta sobre minha família no gabinete. Basilio quer que ela desapareça.'],
    'Andrés Felipe Basilio': ['#733b38','Tudo será legal assim que eu escrever uma lei permitindo.'],
    'Capitão Arrellanos': ['#3b536c','Não confundam meu uniforme com uma opinião. Recebi ordens e pretendo cumpri-las.'],
    'Don Nacho Torres': ['#94724d','Monastário me prendeu por protestar. Ao menos ainda não cobra aluguel pela cela.']
  },
  duels: [
    ['Sua guarda tem mais buracos que uma peneira!','Então pare de derramar ameaças sobre ela.'],
    ['Vou ensinar você a respeitar um uniforme!','Comece respeitando quem paga por ele.'],
    ['Minha espada já calou homens melhores!','Imagino que eles dormiram durante seu discurso.'],
    ['Você recua como um covarde!','Estou dando espaço para seu ego cair.'],
    ['Seu destino está selado!','Espero que o selo seja mais autêntico que suas ordens.'],
    ['Minha lâmina corta qualquer argumento!','Que pena: o seu já nasceu sem ponta.'],
    ['Nem sua máscara esconderá a derrota!','Mas poderia esconder sua expressão quando perder.'],
    ['A Califórnia inteira teme meu nome!','Os cobradores de impostos também não são populares.'],
    ['Você não tem classe para este duelo!','E você cobra entrada para uma apresentação tão ruim?'],
    ['Sua insolência será sua ruína!','A sua contabilidade parece ter chegado primeiro.'],
    ['Vou pendurar sua capa no meu gabinete!','Finalmente terá algo decente para vestir.'],
    ['Nenhum homem escapa da minha espada!','Talvez deva parar de apontá-la para as saídas.']
  ],
  quests: [
    {act:1,room:'taverna',target:'Sargento Garcia',verb:'Dar',item:'Queijo',flag:'cheese',text:'Distraia Garcia com o queijo.',line:'Garcia: Confiscado por razões de segurança alimentar. Bernardo pode ficar; ele não ouve nada mesmo.'},
    {act:1,room:'hacienda',target:'Bernardo',verb:'Falar com',flag:'secret',text:'Peça a Bernardo que conte o que ouviu.',line:'[Bernardo imita um castiçal sendo puxado e uma parede deslizando.] Diego: Uma biblioteca que abre portas literalmente!'},
    {act:1,room:'hacienda',target:'Castiçal',verb:'Puxar',flag:'cave',text:'Puxe o castiçal da hacienda.',line:'A parede gira. Uma passagem desce até a caverna, longe dos olhos dos soldados.'},
    {act:1,room:'caverna',target:'Traje negro',verb:'Usar',flag:'mask',text:'Vista o traje negro na caverna.',line:'Diego amarra a máscara. Bernardo ergue os polegares: nasce Zorro.'},
    {act:1,room:'quartel',target:'Cela',verb:'Abrir',item:'Espada',identity:'Zorro',flag:'torres',text:'Pegue a espada na caverna e abra a cela de Torres como Zorro.',line:'A fechadura cede. Torres foge para a missão. Zorro: Considere isto uma revisão extraordinária da sentença.'},
    {act:1,room:'missao',target:'Padre Felipe',verb:'Falar com',flag:'seal',reward:'Registro de selos',text:'Fale com Padre Felipe sobre os documentos do quartel.',line:'Padre Felipe: Compare o selo de Ortega com este registro. Até uma mentira precisa de papel.'},
    {act:1,room:'pueblo',target:'Juan Ortega',verb:'Usar',item:'Registro de selos',identity:'Diego',flag:'ortega',reward:'Depoimento de Ortega',text:'Como Diego, confronte Ortega com o registro de selos.',line:'Diego aponta a data impossível. Ortega deixa cair seu selo falso e confessa a fraude.'},
    {act:1,room:'quartel',target:'Capitão Monastário',verb:'Usar',item:'Espada',identity:'Zorro',flag:'monastario',duel:0,text:'Aprenda réplicas na taverna e desafie Monastário como Zorro.',line:'A espada de Monastário cai. Torres entrega sua denúncia e o capitão é afastado.'},
    {act:2,room:'pueblo',target:'Don Rodolfo',verb:'Falar com',flag:'feather',reward:'Pena de águia',text:'Investigue a marca da Águia com Don Rodolfo.',line:'Rodolfo: Achei esta pena junto a uma ordem clandestina. Minha honra exige investigação; minha prudência exige companhia.'},
    {act:2,room:'pueblo',target:'Carlos Galindo',verb:'Dar',item:'Pena de águia',identity:'Diego',flag:'galindo',reward:'Ordem de carga',text:'Mostre a pena a Galindo sob o disfarce de Diego.',line:'Galindo confunde Diego com um mensageiro e entrega uma ordem de transporte de pólvora.'},
    {act:2,room:'porto',target:'Caixotes',verb:'Usar',item:'Ordem de carga',flag:'cargo',reward:'Manifesto da Águia',text:'Compare a ordem de carga com os caixotes do porto.',line:'Sob sacos de farinha há munição. O manifesto liga Varga aos conspiradores.'},
    {act:2,room:'missao',target:'Fonte',verb:'Usar',item:'Lenço de seda',flag:'wet',reward:'Lenço molhado',text:'Molhe o lenço na fonte da missão.',line:'Um lenço de seda agora vale mais como ferramenta que como prova de elegância.'},
    {act:2,room:'porto',target:'Barril de pólvora',verb:'Usar',item:'Lenço molhado',identity:'Zorro',flag:'powder',text:'Como Zorro, neutralize o pavio do carregamento com o lenço molhado.',line:'Zorro remove o pavio com o lenço úmido. Sem explosão, sem vítimas, sem discurso triunfal de Varga.'},
    {act:2,room:'porto',target:'José Sebastián Varga',verb:'Usar',item:'Espada',identity:'Zorro',flag:'eagle',duel:1,text:'Desafie a Águia e impeça a partida do navio.',line:'Varga é desarmado. Seu manifesto prova a conspiração; a guarda leal ao governador toma o porto.'},
    {act:3,room:'monterey',target:'Gregório Verdugo',verb:'Falar com',identity:'Diego',flag:'verdugo',reward:'Livro de contribuições',text:'Viaje a Monterey como Diego e ouça Gregório Verdugo.',line:'Gregório: Vencemos os conspiradores, mas o dinheiro dos suprimentos continua sumindo. Veja as contas.'},
    {act:3,room:'monterey',target:'Ana María Verdugo',verb:'Dar',item:'Livro de contribuições',flag:'ana',reward:'Lista de desvios',text:'Entregue as contas a Ana María.',line:'Ana María encontra três pagamentos repetidos para uma empresa de Basilio. Diego: Sua aritmética é mais perigosa que minha espada.'},
    {act:3,room:'monterey',target:'Ricardo del Amo',verb:'Falar com',flag:'ricardo',reward:'Convite do baile',text:'Converse com Ricardo sobre o baile do governo.',line:'Ricardo: Apostei que você não dançaria! Aqui está seu convite. Diego: Hoje vou pisar em algo mais interessante que seus pés.'},
    {act:3,room:'monterey',target:'Esteban de La Cruz',verb:'Dar',item:'Convite do baile',flag:'esteban',reward:'Chave do gabinete',text:'Troque o convite com Esteban por acesso ao gabinete.',line:'Esteban: Um baile cheio de investidores! Pegue esta chave. Meu negócio agora é socializar com o capital.'},
    {act:3,room:'monterey',target:'Anita Campillo',verb:'Falar com',flag:'anita',text:'Ouça Anita antes de abrir o gabinete.',line:'Anita: A carta está presa no alto do arquivo. Basilio a escondeu para me obrigar a ficar calada.'},
    {act:3,room:'monterey',target:'Gabinete',verb:'Abrir',item:'Chave do gabinete',flag:'cabinet',text:'Abra o gabinete com a chave de Esteban.',line:'A fechadura gira. A carta e a escritura falsificada estão numa prateleira alta demais para alcançar à mão.'},
    {act:3,room:'monterey',target:'Gabinete',verb:'Usar',item:'Chicote',identity:'Zorro',flag:'letter',reward:'Carta e escritura',text:'Pegue o chicote na caverna e alcance os documentos como Zorro.',line:'O chicote puxa a pasta sem derrubar a estante. Anita recupera a verdade sobre sua família.'},
    {act:3,room:'monterey',target:'Andrés Felipe Basilio',verb:'Usar',item:'Lista de desvios',identity:'Diego',flag:'basilio',text:'Como Diego, confronte Basilio com a lista dos desvios.',line:'Basilio tenta queimar o livro, mas Ana María guardou cópias. Ele chama Arrellanos para prender as testemunhas.'},
    {act:3,room:'monterey',target:'Capitão Arrellanos',verb:'Usar',item:'Espada',identity:'Zorro',flag:'arrellanos',duel:2,text:'Impeça Arrellanos de prender Anita e Ana María.',line:'Arrellanos perde a espada. Os soldados leem as provas e se recusam a obedecer ordens ilegais.'},
    {act:3,room:'monterey',target:'Governador',verb:'Dar',item:'Carta e escritura',identity:'Diego',flag:'ending',text:'Entregue os documentos ao governador como Diego.',line:'O governador anula as prisões e devolve as terras. Ao longe, Bernardo desenha um Z no ar. A Califórnia pode enfim dormir — e Garcia pode jantar.'}
  ]
};
window.ZorroStory.missions = [
 {from:0,to:4,title:'Uma máscara para a justiça',brief:'Diego retorna a uma Califórnia submetida a Monastário. Mantenha as aparências, descubra o que Bernardo ouviu e transforme a biblioteca numa entrada para outra vida.'},
 {from:4,to:8,title:'Um prisioneiro e um impostor',brief:'Torres precisa sair do quartel. Os documentos que sustentam a tirania escondem uma fraude. Use a espada para libertar e o intelecto para provar; depois enfrente Monastário.'},
 {from:8,to:11,title:'O sinal da Águia',brief:'A derrota do capitão não eliminou a conspiração. Siga a pena de águia, engane Galindo e descubra o verdadeiro conteúdo das cargas que passam pelo porto.'},
 {from:11,to:14,title:'O navio que não partirá',brief:'Varga pretende transformar pólvora em poder. Neutralize a carga sem ferir os trabalhadores e impeça que o chefe da conspiração escape pelo mar.'},
 {from:14,to:16,title:'As contas de Monterey',brief:'A família Verdugo pede ajuda: as contribuições para os suprimentos desapareceram. Ana María sabe encontrar uma mentira entre números; entregue a ela as provas.'},
 {from:16,to:18,title:'Um baile e um péssimo investimento',brief:'Ricardo oferece uma brincadeira, Esteban oferece um negócio. Descubra como transformar as ambições de ambos em acesso ao gabinete de Basilio.'},
 {from:18,to:21,title:'A carta de Anita',brief:'Uma carta sobre a família de Anita está presa num arquivo alto. A chave abre a porta, mas alcançar a verdade exigirá uma ferramenta de Zorro.'},
 {from:21,to:24,title:'A lei e a espada',brief:'Confronte Basilio como um cidadão, proteja as testemunhas como Zorro e devolva os documentos ao governador. A vitória só estará completa quando a justiça sobreviver à máscara.'}
];
window.ZorroStory.topics = {
 'Bernardo':[['Pode me ajudar?','[Aponta para seus olhos, depois para os ouvidos. Põe um dedo sobre os lábios.] Diego: Observar, escutar e guardar segredo. A melhor conversa da semana.']],
 'Don Alejandro':[['O que aconteceu ao pueblo?','Homens honestos passaram a ter medo da própria porta. Monastário chama isso de ordem; eu chamo de covardia com patente.'],['Por que me chamou da Espanha?','Precisava do meu filho aqui. Mesmo que ele insista em se esconder atrás de um livro.']],
 'Sargento Garcia':[['Monastário é um bom comandante?','É muito organizado. Primeiro aumenta os impostos; depois organiza quem reclamou dentro da cadeia.'],['Como anda sua carreira musical?','Meu barítono alcança a cozinha inteira. O cozinheiro me chama de instrumento de pressão.']],
 'Cabo Reyes':[['Alguma novidade no quartel?','O capitão mandou duplicar a vigilância. Estou olhando com os dois olhos.'],['Qual é sua estratégia?','Se eu descobrir alguma coisa, aviso antes de esquecer.']],
 'Padre Felipe':[['O que posso fazer pelo povo?','Comece ouvindo as pessoas que ninguém deixa terminar uma frase. A coragem vem depois da atenção.'],['E se descobrirem meu segredo?','Uma máscara só protege se houver alguém que valha a pena proteger debaixo dela.']],
 'Don Rodolfo':[['O que sabe da conspiração?','Há homens que recebem ordens sem brasão e partem antes do amanhecer. Um deles perdeu uma pena.']],
 'Juan Ortega':[['Onde estudou direito?','Na Espanha, naturalmente. Numa escola tão respeitável que não precisa ser citada.']],
 'Carlos Galindo':[['Posso examinar as contas?','As contas são públicas. O acesso é privado. Uma distinção muito conveniente para a administração.']],
 'Capitão Monastário':[['Por que prender Torres?','Porque o exemplo de um homem que protesta custa mais que a manutenção de uma cela.']],
 'José Sebastián Varga':[['Por que vender a Califórnia?','Pessoas sentimentais veem uma terra. Pessoas práticas veem uma proposta.']],
 'Don Nacho Torres':[['Sua família está segura?','Espero que sim. O capitão pode prender um homem, mas não tem celas para toda a verdade.']],
 'Gregório Verdugo':[['Quem transportava as contribuições?','Homens que apresentavam recibos perfeitos. É justamente essa perfeição que me preocupa.']],
 'Ana María Verdugo':[['Você confia em Zorro?','Confio em quem assume riscos por outras pessoas. A máscara é a parte menos interessante dele.'],['O que achou das contas?','Quem desviou esse dinheiro sabia contar. Só esqueceu que eu também sei.']],
 'Ricardo del Amo':[['Você leva alguma coisa a sério?','Minhas brincadeiras exigem um planejamento que muitos governos invejariam.'],['E Ana María?','Ela prefere homens misteriosos. Pensei em parar de explicar minhas piadas.']],
 'Esteban de La Cruz':[['Seu negócio é seguro?','Absolutamente! O dinheiro fica comigo, longe de qualquer aventura perigosa.']],
 'Anita Campillo':[['Por que precisa da carta?','Porque outra pessoa decidiu escrever minha história. Quero ao menos poder ler a verdade.']],
 'Andrés Felipe Basilio':[['Por que tantas escrituras novas?','O progresso exige documentos atualizados. Especialmente quando os antigos discordam de mim.']],
 'Capitão Arrellanos':[['Não questiona suas ordens?','Um oficial obedece. Mas há noites em que a consciência permanece acordada depois da sentinela.']],
 'Governador':[['Como impedir novos abusos?','As provas devem chegar ao tribunal, e as testemunhas precisam voltar para casa vivas. Um governo começa por isso.']]
};
window.ZorroStory.sideQuests = [
 {id:'baritone',title:'Um barítono em serviço',steps:[
  {room:'taverna',target:'Sargento Garcia',verb:'Usar',item:'Livro de poesia',reward:'Partitura improvisada',identity:'Diego',hint:'Use o livro de poesia com Garcia para ajudá-lo a ensaiar.',line:'Garcia transforma uma estrofe numa marcha de jantar. Diego anota a partitura. Garcia: Falta um acompanhante que saiba contar até quatro.'},
  {room:'taverna',target:'Cabo Reyes',verb:'Dar',item:'Partitura improvisada',hint:'Entregue a partitura a Reyes.',line:'Reyes acompanha Garcia batendo no capacete. Pela primeira vez, a guarnição produz alguma coisa além de impostos. Garcia agradece com um ensaio privado.'}
 ]},
 {id:'family',title:'Uma lembrança de família',steps:[
  {room:'hacienda',target:'Don Alejandro',verb:'Dar',item:'Lenço de seda',reward:'Medalhão de família',identity:'Diego',hint:'Dê o lenço a Alejandro: ele está limpando uma lembrança antiga.',line:'Alejandro limpa um medalhão e pede que Diego o mostre a Anita. A inscrição pode esclarecer um nome nas cartas de sua família.'},
  {room:'monterey',target:'Anita Campillo',verb:'Dar',item:'Medalhão de família',hint:'Mostre o medalhão de Alejandro a Anita em Monterey.',line:'Anita reconhece as iniciais da inscrição. Pela primeira vez, sua história cabe numa lembrança que ela pode segurar. Diego promete devolver a peça a Alejandro.'}
 ]},
 {id:'taxes',title:'O imposto que não existia',steps:[
  {room:'quartel',target:'Arquivo',verb:'Empurrar',reward:'Recibo duplicado',identity:'Zorro',hint:'Como Zorro, empurre o arquivo do quartel para investigar atrás dele.',line:'Atrás do arquivo há recibos cobrados duas vezes. Zorro: A contabilidade também usa uma máscara, mas a dela é bem menos elegante.'},
  {room:'missao',target:'Padre Felipe',verb:'Dar',item:'Recibo duplicado',reward:'Petição dos moradores',hint:'Leve o recibo ao Padre Felipe para recolher os depoimentos.',line:'Padre Felipe reúne os depoimentos dos moradores numa petição. Agora a fraude tem nomes, datas e testemunhas.'},
  {room:'monterey',target:'Governador',verb:'Dar',item:'Petição dos moradores',identity:'Diego',hint:'Entregue a petição ao governador como Diego.',line:'O governador determina a restituição da cobrança duplicada. Os moradores recuperam o dinheiro. Garcia tenta descobrir se a taxa sobre sobremesas também era imaginária.'}
 ]}
];
