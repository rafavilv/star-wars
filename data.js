// ===== DADOS EDITÁVEIS =====
const sl=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
// k=nome do arquivo (assets/images/films/<k>-poster.jpg) | c=ordem cronológica | e=nº do episódio (0=spin-off) | r=faixas (assets/audio/<faixa>.mp3)
const F=[
{k:'episode-i',q:'star wars phantom menace john williams',w:'phantom menace',n:'Episódio I',e:1,t:'A Ameaça Fantasma',y:1999,d:'George Lucas',c:1,s:'Dois Jedi escoltam a rainha Amidala e descobrem o jovem Anakin em Tatooine.',f:'Estreia de Darth Maul e da corrida de pods.',m:'John Williams',r:['Duel of the Fates',"Anakin's Theme"]},
{k:'episode-ii',q:'star wars attack of the clones john williams',w:'attack of the clones',n:'Episódio II',e:2,t:'Ataque dos Clones',y:2002,d:'George Lucas',c:2,s:'Obi-Wan investiga uma conspiração enquanto Anakin e Padmé se aproximam.',f:'Primeiro filme da saga gravado totalmente em digital.',m:'John Williams',r:['Across the Stars','Zam the Assassin and the Chase Through Coruscant']},
{k:'episode-iii',q:'star wars revenge of the sith john williams',w:'revenge of the sith',n:'Episódio III',e:3,t:'A Vingança dos Sith',y:2005,d:'George Lucas',c:3,s:'Anakin cai para o Lado Sombrio e nasce o Império Galáctico.',f:'Fecha o arco que liga as duas trilogias.',m:'John Williams',r:['Battle of the Heroes',"Anakin's Dark Deeds"]},
{k:'solo',q:'solo a star wars story john powell',w:'solo',n:'Spin-off',e:0,t:'Han Solo: Uma História Star Wars',y:2018,d:'Ron Howard',c:4,s:'O jovem Han conhece Chewbacca, Lando e a Millennium Falcon.',f:'Mostra a famosa Corrida de Kessel.',m:'John Powell',r:['The Adventures of Han','Train Heist']},
{k:'rogue-one',q:'rogue one a star wars story michael giacchino',w:'rogue one',n:'Spin-off',e:0,t:'Rogue One: Uma História Star Wars',y:2016,d:'Gareth Edwards',c:5,s:'Rebeldes roubam os planos da Estrela da Morte.',f:'Termina minutos antes de Uma Nova Esperança.',m:'Michael Giacchino',r:['Jyn Erso & Hope Suite','Your Father Would Be Proud']},
{k:'episode-iv',a:1375814280,n:'Episódio IV',e:4,t:'Uma Nova Esperança',y:1977,d:'George Lucas',c:6,s:'Luke se une à Rebelião para destruir a Estrela da Morte.',f:'Lançou a franquia e revolucionou os efeitos especiais.',m:'John Williams',r:['Main Title','Binary Sunset']},
{k:'episode-v',q:'star wars empire strikes back john williams',w:'empire strikes back',n:'Episódio V',e:5,t:'O Império Contra-Ataca',y:1980,d:'Irvin Kershner',c:7,s:'O Império ataca Hoth; Luke treina com Yoda e enfrenta Vader.',f:'Para muitos, o melhor filme da saga.',m:'John Williams',r:['The Imperial March',"Yoda's Theme"]},
{k:'episode-vi',q:'star wars return of the jedi john williams',w:'return of the jedi',n:'Episódio VI',e:6,t:'O Retorno de Jedi',y:1983,d:'Richard Marquand',c:8,s:'A Rebelião enfrenta o Império em Endor e Luke desafia o Imperador.',f:'Marca a redenção de Anakin Skywalker.',m:'John Williams',r:['The Emperor Arrives','Luke and Leia']},
{k:'episode-vii',q:'star wars force awakens john williams',w:'force awakens',n:'Episódio VII',e:7,t:'O Despertar da Força',y:2015,d:'J.J. Abrams',c:9,s:'Rey, Finn e Poe enfrentam a Primeira Ordem e Kylo Ren.',f:'Trouxe de volta Han, Luke e Leia.',m:'John Williams',r:["Rey's Theme",'Scherzo for X-Wings']},
{k:'episode-viii',q:'star wars last jedi john williams',w:'last jedi',n:'Episódio VIII',e:8,t:'Os Últimos Jedi',y:2017,d:'Rian Johnson',c:10,s:'Rey busca Luke enquanto a Resistência é perseguida.',f:'Última atuação de Carrie Fisher lançada em vida.',m:'John Williams',r:['The Rebellion Is Reborn','Canto Bight']},
{k:'episode-ix',q:'star wars rise of skywalker john williams',w:'rise of skywalker',n:'Episódio IX',e:9,t:'A Ascensão Skywalker',y:2019,d:'J.J. Abrams',c:11,s:'A Resistência enfrenta o retorno de Palpatine.',f:'Encerra a saga Skywalker de nove filmes.',m:'John Williams',r:['The Rise of Skywalker','Anthem of Evil']}];
// imagem do diretor: assets/images/directors/<nome>.jpg
const D=[['George Lucas','Criador da saga e fundador da Lucasfilm e da ILM.'],['Irvin Kershner','Deu tom sombrio e maduro a O Império Contra-Ataca.'],['Richard Marquand','Conduziu a conclusão da trilogia clássica.'],['J.J. Abrams','Reacendeu a franquia com O Despertar da Força.'],['Rian Johnson','Trouxe uma visão ousada a Os Últimos Jedi.'],['Gareth Edwards','Levou ao cinema o filme de guerra Rogue One.'],['Ron Howard','Assumiu Han Solo no meio da produção.']];
// [nome, origem, história, personalidade, habilidades, importância] — imagem: assets/images/characters/<nome>.jpg
const C=[
['Anakin Skywalker','Tatooine','Escravo que vira Jedi e cai para o Lado Sombrio.','Corajoso, impulsivo, apegado','Pilotagem, sabre, Força','O Escolhido; pai de Luke e Leia.'],
['Darth Vader','Tatooine / Império','Lorde Sith e braço direito do Imperador.','Implacável, sombrio, dividido','Sabre, Força, estrangulamento','Vilão central; se redime ao salvar Luke.'],
['Luke Skywalker','Tatooine','Fazendeiro que se torna o último Jedi da Aliança.','Idealista, leal, teimoso','Sabre, Força, pilotagem','Derrota o Império e redime o pai.'],
['Leia Organa','Alderaan','Princesa e líder da Aliança Rebelde.','Corajosa, irônica, líder nata','Diplomacia, tática, Força','Coração da Rebelião e da Resistência.'],
['Obi-Wan Kenobi','Stewjon','Mestre de Anakin e mentor de Luke.','Sábio, paciente, leal','Sabre (Soresu), diplomacia','Liga as duas trilogias.'],
['Yoda','Desconhecida','Grão-Mestre Jedi por quase 900 anos.','Sereno, sábio, bem-humorado','Força, sabre acrobático','Treinou gerações de Jedi.'],
['Padmé Amidala','Naboo','Rainha e senadora que defende a República.','Corajosa, diplomática','Política, estratégia, tiro','Mãe de Luke e Leia.'],
['Han Solo','Corellia','Contrabandista que se une à Rebelião.','Cínico, carismático, leal','Pilotagem, pontaria','Herói rebelde e dono da Millennium Falcon.'],
['Chewbacca','Kashyyyk','Wookiee, copiloto e melhor amigo de Han.','Leal, feroz, protetor','Força bruta, besta de energia, mecânica','Aliado inseparável da Rebelião.'],
['Palpatine','Naboo','Senador que se torna Imperador.','Manipulador, paciente, cruel','Raios, Força, intriga','Mente por trás da queda da República.'],
['Ahsoka Tano','Shili','Padawan de Anakin que deixa a Ordem Jedi.','Leal, destemida, íntegra','Dois sabres, Força','Elo entre Guerra dos Clones e Rebeldes.'],
['Rey','Jakku','Catadora que descobre seu poder na Força.','Determinada, empática','Sabre, Força, mecânica','Protagonista da trilogia final.'],
['Kylo Ren','Chandrila','Ben Solo, neto de Vader, seduzido pelo lado sombrio.','Conflituoso, explosivo','Sabre instável, Força','Antagonista que busca redenção.'],
['R2-D2','Naboo','Astromech presente em toda a saga.','Corajoso, esperto, teimoso','Hackear, reparar, projetar hologramas','Guarda os planos da Estrela da Morte.'],
['C-3PO','Tatooine','Droide de protocolo fluente em milhões de línguas.','Medroso, educado, leal','Tradução, etiqueta','Testemunha de toda a saga.'],
['Qui-Gon Jinn','Desconhecida','Mestre Jedi que descobre Anakin.','Intuitivo, independente','Sabre, Força viva','Foi o primeiro a acreditar no Escolhido.']];
// Lutadores: n=nome hp=vida at=ataque sp=especial sd=dano do especial | cores: s=pele h=cabelo/capacete r=roupa a=detalhe l=pernas c=capa w=sabre ('b'=blaster) | t=tipo x=extra z=escala
const FT=[
{n:'Luke Skywalker',hp:100,at:15,sp:'Salto da Força',sd:32,s:'#f0c8a0',h:'#d9b36c',r:'#222',a:'#555',l:'#222',w:'#3f3'},
{n:'Darth Vader',hp:120,at:16,sp:'Estrangulamento',sd:34,t:'h',s:'#3a3a44',h:'#15151c',r:'#15151c',a:'#c33',l:'#15151c',c:'#0b0b10',w:'#f22'},
{n:'Yoda',hp:85,at:14,sp:'Investida Acrobática',sd:30,s:'#8fbf6a',h:'#cfd8cf',r:'#b08d57',a:'#6b4a2b',l:'#8b6b45',w:'#3f3',x:'ears',z:.55},
{n:'Obi-Wan Kenobi',hp:105,at:15,sp:'Soresu Perfeito',sd:31,s:'#f0c8a0',h:'#b5651d',r:'#cbb48a',a:'#6b4a2b',l:'#8b6b45',c:'#8b6b45',w:'#39f',x:'beard'},
{n:'Anakin Skywalker',hp:105,at:16,sp:'Fúria Sombria',sd:33,s:'#f0c8a0',h:'#7a5a2b',r:'#2b1d14',a:'#555',l:'#2b1d14',c:'#2b1d14',w:'#39f'},
{n:'Ahsoka Tano',hp:100,at:15,sp:'Duplo Corte',sd:31,s:'#e07b3f',h:'#f2f2f2',r:'#1d2433',a:'#6b4a2b',l:'#1d2433',w:'#fff',x:'lekku'},
{n:'Darth Maul',hp:110,at:16,sp:'Sabre Duplo',sd:33,s:'#c1121f',r:'#111',a:'#444',l:'#111',c:'#1a0a0a',w:'#f22',w2:1,x:'horns'},
{n:'Palpatine',hp:95,at:14,sp:'Raios da Força',sd:35,s:'#d8cfc0',h:'#241818',r:'#241818',a:'#555',l:'#241818',c:'#241818',w:'#f22',x:'hood'},
{n:'Kylo Ren',hp:105,at:16,sp:'Golpe Instável',sd:32,s:'#e0c3a8',h:'#111',r:'#1a1a1a',a:'#333',l:'#111',c:'#111',w:'#f33',x:'guard'},
{n:'Rey',hp:100,at:15,sp:'Força Despertada',sd:31,s:'#e8bf9a',h:'#6b4a2b',r:'#d9c9a0',a:'#8b6b45',l:'#d9c9a0',w:'#fd3'},
{n:'Mandaloriano',hp:105,at:14,sp:'Chamas do Beskar',sd:30,t:'h',s:'#111',h:'#b8c0cc',r:'#8a97a6',a:'#6b4a2b',l:'#4a5a6a',c:'#6b4a2b',w:'b',x:'tvisor'},
{n:'Grogu',hp:70,at:12,sp:'Empurrão da Força',sd:28,s:'#9fcf8f',r:'#c9b58a',a:'#8b6b45',l:'#c9b58a',x:'ears',z:.42},
{n:'Boba Fett',hp:100,at:15,sp:'Jetpack Strike',sd:31,t:'h',s:'#111',h:'#3f6b4a',r:'#5f7f67',a:'#7a2a2a',l:'#4a5a52',c:'#6b5a3a',w:'b',x:'tvisor'},
{n:'Leia Organa',hp:90,at:13,sp:'Disparo Certeiro',sd:29,s:'#f0c8a0',h:'#5a3a22',r:'#f2f2f2',a:'#bbb',l:'#f2f2f2',c:'#f2f2f2',w:'b',x:'buns'},
{n:'Han Solo',hp:95,at:14,sp:'Atirou Primeiro',sd:30,s:'#f0c8a0',h:'#5a3a22',r:'#e8dfc8',a:'#7a4a2a',l:'#222',w:'b',x:'vest'},
{n:'Chewbacca',hp:115,at:15,sp:'Rugido Wookiee',sd:31,t:'f',s:'#6b4a2a',h:'#6b4a2a',r:'#6b4a2a',a:'#5a3a1a',l:'#6b4a2a',w:'b'},
{n:'R2-D2',hp:80,at:12,sp:'Choque Elétrico',sd:28,t:'d1'},
{n:'C-3PO',hp:75,at:11,sp:'Tradução Fatal',sd:26,t:'d2'}];
// Censura do jogo "Adivinhe pela capa": [x%, y%, largura%, altura%] por episódio.
// Se você enviar pôsteres já censurados em assets/images/games/posters, deixe vazio: const CZ={}
const CZ={1:[12,69,76,19],2:[8,73,74,18],3:[20,72,66,17],4:[3,77,94,15],5:[15,66,70,32],6:[3,5,56,33],7:[22,66,56,22],8:[15,55,70,28],9:[22,76,56,14]};

// ===== FILMES E SÉRIES AVULSOS =====
// k=nome do arquivo da imagem (assets/images/films/avulsos/<k>.jpg) | tp=tipo | y=ano | s=sinopse curta | m=sobre a produção | f=curiosidade
const X=[
{k:'visions',t:'Star Wars: Visions',tp:'Antologia animada',y:'2021',s:'Curtas em que estúdios de anime japoneses reimaginam o universo Star Wars, fora da cronologia oficial.',m:'Lançada no Disney+ em setembro de 2021, reúne histórias independentes feitas por estúdios como Kamikaze Douga, Science SARU, Trigger e Production I.G. Um segundo volume, com estúdios de vários países, estreou em 2023.',f:'Cada episódio tem estilo próprio e não depende dos outros, então pode ser visto em qualquer ordem.'},
{k:'lego-star-wars',t:'LEGO Star Wars',tp:'Animação e especiais',y:'2011–2024',s:'A saga em versão bem-humorada, com personagens de tijolinhos LEGO em especiais e séries curtas.',m:'A linha LEGO Star Wars começou em 2005 com videogames e ganhou animações como The Padawan Menace (2011), The Empire Strikes Out (2012), Droid Tales (2015), o Holiday Special (2020) e Summer Vacation (2022).',f:'As histórias parodiam cenas e personagens clássicos e podem ser vistas separadamente.'},
{k:'freemaker-adventures',t:'LEGO Star Wars: The Freemaker Adventures',tp:'Série animada',y:'2016–2017',s:'Uma família de construtores e catadores vive aventuras pela galáxia ao lado de personagens clássicos.',m:'Série em tijolinhos LEGO exibida no Disney XD, com duas temporadas, protagonizada pelos irmãos Freemaker, que montam naves e máquinas com peças recuperadas.',f:'Os Freemaker foram criados só para a série e se encontram com personagens conhecidos da saga.'},
{k:'forces-of-destiny',t:'Star Wars: Forces of Destiny',tp:'Série animada (curtas)',y:'2017–2018',s:'Curtas que mostram momentos de coragem e amizade das heroínas da saga, como Rey, Leia, Ahsoka e Padmé.',m:'Estreou em 2017 na Disney Channel e no YouTube, em episódios de poucos minutos. Cada curta é uma aventura independente, com momentos entre os filmes e as séries.',f:'Foi criada para dar destaque às personagens femininas da franquia.'},
{k:'ewoks',t:'Ewoks',tp:'Série animada',y:'1985–1986',s:'Wicket e seus amigos vivem aventuras na floresta de Endor.',m:'Produzida pelo estúdio Nelvana e exibida pela rede ABC, teve duas temporadas e mostra os Ewoks enfrentando criaturas e vilões na lua de Endor.',f:'Foi exibida em bloco com a série animada Droids.'},
{k:'caravan-of-courage',t:'Caravan of Courage: An Ewok Adventure',tp:'Filme para TV',y:'1984',s:'Dois irmãos perdidos em Endor contam com Wicket e os Ewoks para encontrar os pais.',m:'Dirigido por John Korty, com história de George Lucas, estreou na TV americana em novembro de 1984 e ganhou uma sequência, Ewoks: The Battle for Endor, em 1985.',f:'Em alguns países foi exibido nos cinemas com o título The Ewok Adventure.'},
{k:'battle-for-endor',t:'Ewoks: The Battle for Endor',tp:'Filme para TV',y:'1985',s:'Cindel e Wicket enfrentam invasores que atacam a vila dos Ewoks em Endor.',m:'Sequência de Caravan of Courage, dirigida por Jim e Ken Wheat e lançada na TV americana em 1985.',f:'Apresenta a feiticeira Charal e os saqueadores liderados por Terak.'},
{k:'droids',t:'Star Wars: Droids',tp:'Série animada',y:'1985–1986',s:'C-3PO e R2-D2 vivem aventuras por vários planetas, servindo a novos mestres.',m:'Também produzida pela Nelvana e exibida pela ABC, a série acompanha os droides em missões antes dos acontecimentos do Episódio IV.',f:'Dividiu o horário de exibição com a série Ewoks.'},
{k:'holiday-special',t:'The Star Wars Holiday Special',tp:'Especial de TV',y:'1978',s:'Chewbacca tenta voltar a Kashyyyk para celebrar o Dia da Vida com a família.',m:'Exibido pela rede CBS em novembro de 1978, com o elenco original de Star Wars e números musicais. Teve uma única exibição original e nunca foi relançado oficialmente em vídeo.',f:'Apresentou Boba Fett pela primeira vez, em um segmento animado.'}];
