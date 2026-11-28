/* Questions originales. L'histoire du monde est identifiée comme enrichissement. */
const ROUND_SIZE = 10;
const SUBJECTS = [
 {id:'french',name:'Français',symbol:'Aa',color:'#c81e6b',accent:'#ff4785',bg:'#ffe4f0',title:'La forêt des mots',cheer:'Les mots n’ont plus de secrets pour toi !'},
 {id:'math',name:'Mathématiques',symbol:'＋',color:'#b85000',accent:'#ff9500',bg:'#fff0cc',title:'Le pic des nombres',cheer:'Tu fais des merveilles avec les nombres !'},
 {id:'english',name:'Anglais',symbol:'Hi!',color:'#0b7a4b',accent:'#18b877',bg:'#dcfce7',title:'Hello Island',cheer:'Well done! Une belle aventure en anglais !'},
 {id:'history',name:'Histoire',symbol:'⌛',color:'#c44110',accent:'#ff6b35',bg:'#ffe8d9',title:'La vallée du temps',cheer:'Tu as fait un beau voyage dans le temps !'},
 {id:'science',name:'Sciences',symbol:'✿',color:'#6d28d9',accent:'#8b5cf6',bg:'#ede5ff',title:'Le jardin des pourquoi',cheer:'Ta curiosité te mène très loin !'},
 {id:'geography',name:'Géographie',symbol:'◎',color:'#0369a1',accent:'#0ea5e9',bg:'#dff3ff',title:'Le cap des explorateurs',cheer:'Le monde est plein de découvertes !'},
 {id:'problems',name:'Résolution de problèmes',symbol:'?!',color:'#0f766e',accent:'#14b8a6',bg:'#ccfbf1',title:'L’île des énigmes',cheer:'Quel sens de la logique ! Tu as brillamment résolu les problèmes !'}
];
const DIFFICULTIES={easy:'Tout doux',normal:'Aventure',hard:'Super défi'};
// [question, choix, index de la bonne réponse, explication, indice, illustration]
const BANK={
 french:{
 easy:[
 ['Quel mot est un nom d’animal ?',['Courir','Renard','Joli','Vite'],1,'« Renard » est un nom : il désigne un animal.','Cherche quelque chose de vivant.','🦊'],
 ['Quel est le pluriel de « chat » ?',['chats','chate','chatent','chattes'],0,'On ajoute un s au nom « chat » : un chat, des chats.','Au pluriel, beaucoup de noms prennent un s.','🐱 🐱'],
 ['Choisis le bon déterminant : « ___ pomme est rouge. »',['Un','Une','Des','Les'],1,'« Pomme » est un nom féminin singulier. On dit « une pomme ».','On dit aussi « la pomme ».','🍎'],
 ['Quel signe termine une question ?',['.','!','?',','],2,'Le point d’interrogation (?) termine une phrase qui pose une question.','Pense à « Comment vas-tu ? ».'],
 ['Quel mot veut dire le contraire de « grand » ?',['Immense','Haut','Petit','Long'],2,'« Petit » est un contraire de « grand ».','Pense à une petite souris à côté d’un grand éléphant.','🐭 🐘'],
 ['Dans « Léa lit un livre », que fait Léa ?',['Léa','lit','un','livre'],1,'« Lit » est le verbe. Il indique l’action de Léa.','Cherche l’action de la phrase.','📖']
 ],
 normal:[
 ['Complète : « Les petites fleurs sont ___. »',['bleu','bleue','bleues','bleus'],2,'« Fleurs » est féminin pluriel. L’adjectif « bleues » prend un e et un s.','L’adjectif s’accorde avec « fleurs ».','🌼 🌼'],
 ['Dans « Milo cherche un trésor », quel est le verbe ?',['Milo','cherche','un','trésor'],1,'« Cherche » est le verbe conjugué. Il dit ce que fait Milo.','Essaie de dire : « Milo ne … pas un trésor ».','🗝️'],
 ['Quel est le pluriel de « bateau » ?',['bâteaus','bateaus','bateaux','bateau'],2,'Les noms en -eau prennent généralement un x au pluriel : des bateaux.','Pense au pluriel de « cadeau ».','⛵'],
 ['Lina enfile ses bottes et ouvre son parapluie. Quel temps fait-il probablement ?',['Il neige','Il pleut','Il fait très chaud','Il vente seulement'],1,'Les bottes et le parapluie sont des indices : il pleut probablement.','À quoi sert un parapluie ?','☂️'],
 ['Quel mot appartient à la même famille que « jardin » ?',['Jardinier','Jour','Joli','Jambe'],0,'« Jardinier » et « jardin » ont une partie commune et un sens lié.','Cherche un métier lié au jardin.','🌱'],
 ['Complète : « Nous ___ au parc. »',['joue','joues','jouons','jouent'],2,'Avec « nous », on écrit « jouons » au présent.','Avec « nous », la terminaison est souvent -ons.','🛝']
 ],
 hard:[
 ['Complète : « Les renards ___ dans la forêt. »',['se cache','se caches','se cachons','se cachent'],3,'Le sujet « les renards » peut être remplacé par « ils » : ils se cachent.','Remplace « les renards » par « ils ».','🦊 🌲'],
 ['Quel groupe contient un déterminant, un nom et un adjectif ?',['Le petit castor','Très rapidement','Milo court','Dans la forêt'],0,'« Le » est le déterminant, « castor » le nom et « petit » l’adjectif.','Cherche un nom avec un mot qui le décrit.','🦫'],
 ['Choisis la phrase bien écrite.',['Les jolie fleurs pousse.','Les jolies fleurs poussent.','Les jolies fleur poussent.','Les joli fleurs pousses.'],1,'« Fleurs » et « jolies » sont au féminin pluriel. « Poussent » s’accorde avec « les fleurs ».','Vérifie les accords au pluriel.','🌷 🌷'],
 ['Sam a oublié sa collation. Zoé lui donne la moitié de sa pomme. Comment est Zoé ?',['Généreuse','Fâchée','Endormie','Pressée'],0,'Partager sa pomme est un geste généreux. Le texte permet de le comprendre.','Zoé partage ce qu’elle a.','🍎'],
 ['Quelle phrase est au futur ?',['Je joue dehors.','Hier, je jouais.','Demain, je jouerai.','Je joue maintenant.'],2,'« Demain » annonce le futur, et « jouerai » est un verbe au futur.','Le futur parle de ce qui arrivera plus tard.','📅'],
 ['Quel mot est un synonyme de « joyeux » ?',['Content','Triste','Froid','Lent'],0,'« Content » et « joyeux » ont un sens proche : ce sont des synonymes.','Un synonyme a un sens semblable.','😊']
 ]},
 english:{
 easy:[
 ['Comment dit-on « bonjour » en anglais ?',['Goodbye','Hello','Thank you','Please'],1,'« Hello » veut dire « bonjour ». Hello, petit génie !','Tu le dis pour saluer une personne.','👋'],
 ['Que veut dire « cat » ?',['Chien','Chat','Lapin','Oiseau'],1,'« Cat » veut dire « chat ».','Cet animal fait « miaou ».','🐱'],
 ['Quelle couleur est « blue » ?',['Rouge','Vert','Jaune','Bleu'],3,'« Blue » veut dire « bleu », comme un ciel sans nuages.','Pense à la couleur du ciel.','🔵'],
 ['Comment dit-on « merci » ?',['Hello','Good night','Thank you','Goodbye'],2,'« Thank you » veut dire « merci ».','On le dit quand quelqu’un nous aide.','💛'],
 ['Que veut dire « three » ?',['1','2','3','4'],2,'« Three » veut dire « trois ». One, two, three !','Compte : one, two…','1 · 2 · ?'],
 ['Quel mot anglais veut dire « chien » ?',['Dog','Fish','Bird','Cat'],0,'« Dog » veut dire « chien ».','Ce mot commence par un d.','🐶']
 ],
 normal:[
 ['Choisis le mot pour cette image.',['Apple','Book','Chair','House'],0,'Une pomme se dit « apple ».','C’est un fruit.','🍎'],
 ['Que signifie « How are you? » ?',['Quel est ton nom ?','Comment vas-tu ?','Où est le chat ?','Quel âge as-tu ?'],1,'« How are you? » veut dire « Comment vas-tu ? ».','On demande comment une personne se sent.','💬'],
 ['Complète : « I have two ___. »',['cat','cats','cates','cat’s'],1,'« Two cats » signifie « deux chats ». On ajoute un s au pluriel.','Two signifie deux : il y en a plusieurs.','🐱 🐱'],
 ['Quel mot désigne une partie du corps ?',['Window','Pencil','Hand','School'],2,'« Hand » veut dire « main ».','Tu peux la lever en classe.','✋'],
 ['Que veut dire « Open your book » ?',['Ferme la porte','Ouvre ton livre','Lève la main','Assieds-toi'],1,'« Open your book » veut dire « Ouvre ton livre ».','Book signifie livre.','📖'],
 ['Comment dit-on « vert » ?',['Red','Yellow','Green','White'],2,'« Green » veut dire « vert ».','C’est la couleur de nombreuses feuilles.','🟢']
 ],
 hard:[
 ['Quelle réponse convient à « What is your name? » ?',['I am fine.','My name is Alex.','It is blue.','I like apples.'],1,'« What is your name? » demande ton nom. Tu peux répondre « My name is Alex. ».','On te demande comment tu t’appelles.','💬'],
 ['Que signifie « The dog is under the table » ?',['Le chien est sur la table.','Le chien est sous la table.','Le chien est dans le jardin.','Le chat est sous la table.'],1,'« Under » signifie « sous » et « table » signifie « table ».','Under est le contraire de « sur ».','🐶'],
 ['Choisis la phrase qui signifie « J’aime les pommes ».',['I like apples.','I am an apple.','I have a book.','I see a dog.'],0,'« I like apples » signifie « J’aime les pommes ».','I like signifie « j’aime ».','🍎'],
 ['Quelle réponse convient à « How old are you? » ?',['I am happy.','I am eight.','My name is Mia.','It is green.'],1,'On demande ton âge. « I am eight » veut dire « J’ai huit ans ».','Old est ici un indice qu’on parle de l’âge.','🎂'],
 ['Que signifie « It is sunny today » ?',['Il pleut aujourd’hui.','Il neige aujourd’hui.','Il fait soleil aujourd’hui.','Il fait nuit.'],2,'« Sunny » signifie « ensoleillé », et « today » signifie « aujourd’hui ».','Tu peux voir le soleil.','☀️'],
 ['Quel mot complète « She ___ a red hat » ?',['have','has','are','am'],1,'« She has a red hat » veut dire « Elle a un chapeau rouge ».','On dit « I have », mais « she has ».','👒']
 ]},
 geography:{
 easy:[
 ['Sur quel continent se trouve le Québec ?',['Afrique','Europe','Amérique du Nord','Asie'],2,'Le Québec est une province du Canada, en Amérique du Nord.','Le Canada est sur ce continent.','🌎'],
 ['Quel outil aide à trouver un lieu ?',['Une carte','Une fourchette','Un ballon','Un pinceau'],0,'Une carte représente un territoire et nous aide à nous repérer.','On peut y voir des routes et des villes.','🗺️'],
 ['Quel élément est naturel ?',['Un pont','Une montagne','Une route','Une école'],1,'Une montagne est un élément naturel du paysage.','Cherche ce qui n’a pas été construit par des humains.','⛰️'],
 ['Que montre le symbole N sur une boussole ?',['Le nord','Le sud','L’est','L’ouest'],0,'Le N indique le nord. C’est un point cardinal.','Le nom commence par N.','🧭'],
 ['Quel vêtement est utile en hiver au Québec ?',['Un maillot','Un manteau chaud','Des sandales','Un chapeau de plage'],1,'Un manteau chaud nous protège du froid en hiver.','Pense à la neige et au froid.','❄️'],
 ['Dans quel pays se trouve le Québec ?',['La France','Le Canada','Le Mexique','L’Italie'],1,'Le Québec est une province du Canada.','Le drapeau de ce pays porte une feuille d’érable.','🍁']
 ],
 normal:[
 ['Quel grand fleuve traverse le Québec ?',['Le Nil','Le Saint-Laurent','L’Amazone','La Seine'],1,'Le fleuve Saint-Laurent est un grand cours d’eau du Québec.','Son nom commence par Saint-.','🌊'],
 ['Sur une carte avec le nord en haut, où est l’est ?',['À gauche','En bas','À droite','Au milieu'],2,'Avec le nord en haut, l’est se trouve à droite et l’ouest à gauche.','Pense aux quatre points cardinaux.','🧭'],
 ['Quelle est la capitale du Québec ?',['Montréal','Québec','Toronto','Gatineau'],1,'La ville de Québec est la capitale de la province de Québec.','La ville et la province portent le même nom.','⚜️'],
 ['À quoi sert la légende d’une carte ?',['À expliquer les symboles','À dire l’heure','À mesurer la pluie','À raconter seulement une histoire'],0,'La légende explique la signification des symboles et des couleurs de la carte.','Elle t’aide à comprendre ce que les dessins représentent.','🗺️'],
 ['Quel paysage est surtout transformé par les humains ?',['Une forêt naturelle','Un lac','Un centre-ville','Une montagne'],2,'Les bâtiments et les rues d’un centre-ville sont construits par les humains.','Cherche un endroit avec beaucoup de bâtiments.','🏙️'],
 ['Quel point cardinal est opposé au nord ?',['L’est','L’ouest','Le sud','Le nord-est'],2,'Le nord et le sud sont opposés. L’est et l’ouest le sont aussi.','Sur une carte, il se trouve généralement en bas.','🧭']
 ],
 hard:[
 ['Tu fais face au nord. Tu tournes à droite. Vers où regardes-tu ?',['Le sud','L’ouest','L’est','Le nord'],2,'Quand tu fais face au nord, l’est est à ta droite.','Imagine une carte avec le nord en haut.','🧭'],
 ['Quel continent se trouve au sud de l’Amérique du Nord ?',['L’Europe','L’Amérique du Sud','L’Océanie','L’Antarctique'],1,'L’Amérique du Sud se trouve au sud de l’Amérique du Nord.','Les deux noms se ressemblent.','🌎'],
 ['Pourquoi des villages se sont-ils installés près de cours d’eau ?',['Pour avoir de l’eau et se déplacer','Pour éviter toute plante','Pour être plus près du Soleil','Pour empêcher la pêche'],0,'Les cours d’eau offrent de l’eau, des ressources et des voies de transport.','L’eau aide à vivre et à voyager.','🛶'],
 ['Un symbole de tente sur une carte représente souvent…',['Un aéroport','Un camping','Un hôpital','Un port'],1,'Une tente sert souvent de symbole pour indiquer un camping. Vérifie toujours la légende.','À quel endroit peut-on dormir dans une tente ?','⛺'],
 ['Quel océan borde l’est du Canada ?',['Le Pacifique','L’Atlantique','L’océan Indien','Aucun océan'],1,'L’océan Atlantique se trouve à l’est du Canada. Le Pacifique est à l’ouest.','Son nom commence par A.','🌊'],
 ['Quel exemple montre une ressource naturelle ?',['Du bois provenant d’une forêt','Une console de jeu','Une route asphaltée','Un autobus'],0,'Le bois provient des arbres : c’est une ressource naturelle.','Cherche ce qui vient directement de la nature.','🌲']
 ]},
 science:{
 easy:[
 ['De quoi une plante a-t-elle besoin pour pousser ?',['De bonbons','D’eau et de lumière','De plastique','De neige seulement'],1,'Une plante a notamment besoin d’eau et de lumière pour grandir.','Pense à ce que tu donnes à une plante à la maison.','🌱'],
 ['Quel animal est un insecte ?',['Un chat','Une fourmi','Un poisson','Une grenouille'],1,'La fourmi est un insecte. Comme les autres insectes, elle a six pattes.','Cherche un petit animal à six pattes.','🐜'],
 ['Quel sens utilises-tu pour entendre ?',['La vue','Le goût','L’ouïe','Le toucher'],2,'L’ouïe est le sens qui nous permet d’entendre les sons.','Pense à tes oreilles.','👂'],
 ['En quoi l’eau se transforme-t-elle quand elle gèle ?',['En sable','En glace','En bois','En métal'],1,'Quand l’eau gèle, elle devient de la glace : elle passe à l’état solide.','Tu peux en trouver dans un bac au congélateur.','🧊'],
 ['Quel animal pond des œufs ?',['La poule','Le chien','Le chat','Le cheval'],0,'La poule est un oiseau. Elle pond des œufs.','Pense aux œufs du déjeuner.','🥚'],
 ['Quel objet est une source de lumière ?',['Une lampe allumée','Un livre fermé','Une chaise','Un caillou'],0,'Une lampe allumée produit de la lumière.','Cet objet aide à voir dans le noir.','💡']
 ],
 normal:[
 ['Combien de pattes a un insecte ?',['4','6','8','10'],1,'Les insectes adultes ont six pattes. Les araignées ont huit pattes et ne sont pas des insectes.','C’est deux de moins que huit.','🐞'],
 ['Que devient une chenille ?',['Un papillon','Une grenouille','Une fourmi','Un poisson'],0,'La chenille se transforme en chrysalide, puis en papillon.','Il a de grandes ailes souvent colorées.','🐛'],
 ['Quel objet est attiré par un aimant ?',['Une cuillère en bois','Un trombone en acier','Une feuille de papier','Une bouteille en plastique'],1,'L’acier contient du fer et peut être attiré par un aimant. Tous les métaux ne le sont pas.','Cherche un objet qui contient du fer.','🧲'],
 ['Les racines d’une plante servent notamment à…',['Capter l’eau du sol','Fabriquer des graines','Attirer les papillons','Produire de la neige'],0,'Les racines absorbent de l’eau dans le sol et maintiennent la plante en place.','Elles se trouvent souvent sous la terre.','🌱'],
 ['Comment appelle-t-on l’eau à l’état gazeux ?',['La glace','La vapeur d’eau','La pluie','Le gravier'],1,'À l’état gazeux, l’eau est de la vapeur d’eau. Elle est invisible.','Pense à ce qui se forme quand l’eau s’évapore.','💧'],
 ['Quelle matière laisse passer la lumière ?',['Le bois','Le carton','Le verre transparent','Une roche'],2,'Le verre transparent laisse passer la lumière.','On l’utilise souvent pour fabriquer les fenêtres.','🪟']
 ],
 hard:[
 ['Pourquoi une ombre se forme-t-elle ?',['Un objet bloque la lumière','L’air devient noir','Le Soleil s’éteint','Le sol change de couleur'],0,'Une ombre se forme lorsqu’un objet opaque bloque le passage de la lumière.','Essaie de placer ta main devant une lampe.','🔦'],
 ['Que se passe-t-il quand de la glace fond ?',['Elle devient liquide','Elle devient du sable','Elle reste toujours solide','Elle devient du bois'],0,'La fusion est le passage de l’état solide à l’état liquide.','Pense à un glaçon laissé au chaud.','🧊'],
 ['Quel matériau est généralement un bon conducteur d’électricité ?',['Le cuivre','Le bois sec','Le plastique','Le caoutchouc'],0,'Le cuivre est un métal qui conduit bien l’électricité. On en trouve dans les fils électriques.','Cherche le métal dans la liste.','⚡'],
 ['Quel geste aide à protéger les ressources naturelles ?',['Réutiliser une bouteille','Jeter les déchets au sol','Laisser couler l’eau','Gaspiller le papier'],0,'Réutiliser un objet réduit les déchets et la quantité de ressources nécessaires pour en fabriquer d’autres.','Pense à utiliser le même objet plusieurs fois.','♻️'],
 ['Quelle suite décrit le cycle d’un papillon ?',['Œuf, chenille, chrysalide, papillon','Papillon, grenouille, œuf','Chenille, œuf, poisson','Chrysalide, œuf, arbre'],0,'Le cycle commence par un œuf. Viennent ensuite la chenille, la chrysalide et le papillon adulte.','La chenille vient avant la chrysalide.','🦋'],
 ['Que faut-il faire pour comparer la croissance de deux plantes avec des quantités d’eau différentes ?',['Changer seulement la quantité d’eau','Changer l’eau, la lumière et la terre','Placer les deux dans le noir','Ne rien observer'],0,'Pour comparer l’effet de l’eau, on garde les autres conditions aussi semblables que possible.','Change une seule chose à la fois.','🌿']
 ]},
 history:{
 easy:[
 ['Qu’est-ce qui est arrivé en premier dans ta vie ?',['Ton entrée en 3e année','Ta naissance','Ta fête de 7 ans','Ta dernière rentrée'],1,'Ta naissance est le début de ton histoire personnelle.','Pense au tout début.','👶'],
 ['Quel objet peut aider à connaître la vie d’autrefois ?',['Une vieille photographie','Un nuage','Une flaque d’eau','Un ballon neuf'],0,'Une ancienne photographie est une trace du passé. Elle peut montrer des lieux et des personnes d’autrefois.','Cherche une trace qu’on a conservée.','📷'],
 ['Vers 1500, plusieurs communautés iroquoiennes vivaient dans…',['Des maisons longues','Des gratte-ciel','Des avions','Des immeubles de verre'],0,'Les maisons longues accueillaient plusieurs familles dans des villages iroquoiens.','Le nom de ces maisons décrit leur forme.','🏘️'],
 ['Quel aliment les Iroquoiens cultivaient-ils vers 1500 ?',['Le maïs','Les bananes','Les oranges','Le riz'],0,'Le maïs faisait partie des plantes cultivées par les Iroquoiens, avec les haricots et les courges.','On le mange souvent en épis au Québec.','🌽'],
 ['Que signifie « autrefois » ?',['Dans le passé','En ce moment','Demain','La semaine prochaine'],0,'« Autrefois » désigne un temps passé.','C’est avant aujourd’hui.','⏳']
 ],
 normal:[
 ['Quelles plantes formaient les « trois sœurs » cultivées par les Iroquoiens ?',['Maïs, haricots et courges','Riz, blé et oranges','Pommes, poires et prunes','Carottes, riz et bananes'],0,'Le maïs, les haricots et les courges étaient cultivés ensemble. On les appelle les « trois sœurs ».','Le maïs est l’une des trois plantes.','🌽'],
 ['Que veut dire « sédentaire » ?',['Vivre longtemps au même endroit','Voyager sans arrêt','Vivre seulement sur l’eau','Ne jamais manger de plantes'],0,'Une population sédentaire s’établit de façon durable à un endroit.','Pense à un village où l’on habite longtemps.','🏘️'],
 ['Quel moyen de transport utilisait-on sur les cours d’eau avant les bateaux à moteur ?',['Le canot','L’autobus','L’hélicoptère','Le métro'],0,'Le canot permettait de se déplacer sur les lacs et les rivières. Il est encore utilisé aujourd’hui.','Il avance avec une pagaie.','🛶'],
 ['Qu’est-ce qu’une ligne du temps ?',['Des événements placés dans l’ordre','Une carte des océans','Une liste de recettes','Un instrument de musique'],0,'Une ligne du temps permet de situer des événements du plus ancien au plus récent.','Elle sert à mettre des événements en ordre.','📜'],
 ['Quelle année vient avant 1500 ?',['1600','1700','1400','1800'],2,'1400 vient avant 1500. Avec ces années, le plus petit nombre est le plus ancien.','Cherche le nombre plus petit que 1500.','⏳']
 ],
 hard:[
 ['Pourquoi les villages iroquoiens étaient-ils souvent près de terres fertiles ?',['Pour cultiver des plantes','Pour construire des aéroports','Pour trouver du pétrole','Pour éviter toute végétation'],0,'L’agriculture était importante. Une terre fertile aide les plantes cultivées à pousser.','Pense au maïs, aux haricots et aux courges.','🌱'],
 ['Quelle affirmation décrit une maison longue iroquoienne vers 1500 ?',['Plusieurs familles pouvaient y habiter','Elle avait un ascenseur','Elle était faite en verre','Elle servait uniquement à la pêche'],0,'La maison longue pouvait accueillir plusieurs familles apparentées.','C’était un grand lieu de vie partagé.','🏘️'],
 ['Quel document est une trace du passé ?',['Une lettre écrite il y a 100 ans','Une météo de demain','Un projet pas encore réalisé','Une histoire qu’on invente maintenant'],0,'Une lettre ancienne nous renseigne sur les personnes et la vie à l’époque où elle a été écrite.','Cherche un document qui existe depuis longtemps.','✉️'],
 ['Quelle suite est en ordre du plus ancien au plus récent ?',['1500, 1600, 1700','1700, 1500, 1600','1600, 1700, 1500','1700, 1600, 1500'],0,'1500 vient avant 1600, qui vient avant 1700.','Les années avancent du plus petit nombre au plus grand.','📜'],
 ['Quel changement le moteur a-t-il apporté aux déplacements sur l’eau ?',['On peut avancer sans pagayer','Les rivières ont disparu','Les canots n’ont jamais existé','L’eau est devenue solide'],0,'Un moteur permet de propulser un bateau sans pagayer. Les embarcations sans moteur existent toujours.','Compare un canot à un bateau à moteur.','🚤']
 ]}
};
BANK.math={easy:baseMathQuestions('easy'),normal:baseMathQuestions('normal'),hard:baseMathQuestions('hard')};
BANK.problems={easy:[],normal:[],hard:[]};
BANK.english.normal[0][9]='Illustration : une pomme';
const WORLD_BONUS={
 easy:[['Dans quel pays trouve-t-on les célèbres pyramides de Gizeh ?',['En Égypte','Au Canada','En France','Au Japon'],0,'Les pyramides de Gizeh se trouvent en Égypte, un pays d’Afrique.','Ce pays est traversé par le Nil.','🏜️'],['Un château fort servait notamment à…',['Se protéger','Aller dans l’espace','Mesurer la température','Faire rouler les trains'],0,'Les murs et les tours des châteaux forts aidaient à protéger leurs occupants.','Pense à de grands murs solides.','🏰']],
 normal:[['Quelle civilisation a construit les pyramides de Gizeh ?',['Les Égyptiens de l’Antiquité','Les Vikings','Les Incas','Les Romains'],0,'Les Égyptiens de l’Antiquité ont construit les pyramides de Gizeh comme tombeaux royaux.','Le nom du pays est l’Égypte.','🏜️'],['Dans quel continent se trouvait l’Empire inca ?',['L’Amérique du Sud','L’Europe','L’Océanie','L’Antarctique'],0,'L’Empire inca se trouvait en Amérique du Sud, notamment dans les Andes.','Pense au Pérou et à la cordillère des Andes.','⛰️']],
 hard:[['Quelle invention a permis de reproduire les livres en beaucoup d’exemplaires ?',['L’imprimerie','La boussole','Le télescope','Le thermomètre'],0,'L’imprimerie permet de reproduire du texte et a facilité la diffusion des livres.','Son nom ressemble au verbe « imprimer ».','📚'],['Les Incas vivaient notamment dans quelle chaîne de montagnes ?',['Les Andes','Les Alpes','Les Rocheuses','L’Himalaya'],0,'La cordillère des Andes traverse l’Amérique du Sud, où s’est développé l’Empire inca.','Cette chaîne se trouve en Amérique du Sud.','⛰️']]
};
function shuffle(items,rng=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function fromTuple(t){return{prompt:t[0],options:t[1],answer:t[1][t[2]],explanation:t[3],hint:t[4],visual:t[5]||'',rephrase:t[6],example:t[7],concept:t[8],visualAlt:t[9],type:'choice'}}
function baseMathQuestions(difficulty){
 const level={easy:0,normal:1,hard:2}[difficulty];
 const choices=level===0?[
 ['Quelle forme a trois côtés ?',['Un carré','Un triangle','Un cercle','Un rectangle'],1,'Un triangle possède trois côtés et trois sommets.','Le début « tri » fait penser à trois.','🔺'],
 ['Quelle fraction représente une moitié ?',['1/2','1/3','1/4','1/8'],0,'Une moitié, c’est une part sur deux parts égales : 1/2.','Le tout est partagé en deux parts égales.','◐'],
 ['Combien y a-t-il de dizaines dans 34 ?',['3','4','7','34'],0,'34, c’est 3 dizaines et 4 unités.','Le chiffre des dizaines est à gauche des unités.','34']
 ]:level===1?[
 ['L’activité commence à 10 h et dure 30 minutes. Quand finit-elle ?',['10 h 30','11 h','9 h 30','10 h 15'],0,'Trente minutes après 10 h, il est 10 h 30.','Ajoute une demi-heure.','🕙'],
 ['Une pizza est coupée en 4 parts égales. Tu en prends une. Quelle fraction as-tu ?',['1/2','1/4','3/4','4/4'],1,'Une part sur quatre parts égales se note 1/4.','Le nombre du bas indique le nombre total de parts égales.','🍕'],
 ['Quel nombre contient 4 centaines, 2 dizaines et 7 unités ?',['247','472','427','742'],2,'400 + 20 + 7 = 427.','Écris d’abord les centaines, puis les dizaines, puis les unités.','🔢']
 ]:[
 ['Un rectangle mesure 6 cm de long et 3 cm de large. Quel est son périmètre ?',['9 cm','18 cm','12 cm','24 cm'],1,'Le périmètre est la longueur du contour : 6 + 3 + 6 + 3 = 18 cm.','Additionne les quatre côtés.','▭'],
 ['Tu partages 24 billes également entre 4 enfants. Combien chacun reçoit-il ?',['4','8','6','12'],2,'24 ÷ 4 = 6. Chaque enfant reçoit six billes.','Cherche le nombre qui donne 24 quand on le multiplie par 4.','🔵'],
 ['Quel nombre est le plus grand ?',['3 406','3 460','3 064','3 046'],1,'Les milliers sont identiques. Compare ensuite les centaines, puis les dizaines : 3 460 est le plus grand.','Quand les centaines sont identiques, compare les dizaines.','🔢']
 ];
 return choices;
}
function makeMath(difficulty,fullPool=false){
 const r=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
 const level={easy:0,normal:1,hard:2}[difficulty];
 const a=level===0?r(12,40):level===1?r(110,340):r(1300,4300);
 const b=level===0?r(2,9):level===1?r(20,90):r(120,890);
 const m=level===0?r(2,4):level===1?r(3,6):r(6,9),n=r(2,9);
 const add={type:'number',concept:'m-add',rephrase:`Réunis les deux quantités : ${a} + ${b}. Quel est leur total ?`,prompt:'Combien cela fait-il ?',visual:`${a} + ${b}`,visualAlt:`Calcul : ${a} plus ${b}`,answer:a+b,hint:'Additionne les unités, puis les dizaines. Pense aux retenues !',explanation:`${a} + ${b} = ${a+b}. Tu peux décomposer les nombres pour les additionner.`};
 const sub={type:'number',concept:'m-subtract',rephrase:`Au départ, il y a ${a} coquillages. On en enlève ${b}. Combien en reste-t-il ?`,prompt:`Milo a ${a} coquillages. Il en donne ${b}. Combien lui en reste-t-il ?`,visual:'🐚',answer:a-b,hint:'Quand on donne des objets, on en a moins : fais une soustraction.',explanation:`On enlève ${b} à ${a} : ${a} − ${b} = ${a-b}.`};
 const mult={type:'number',concept:'m-multiply',rephrase:`Tu as ${m} groupes de ${n} pommes. Combien y a-t-il de pommes dans tous les groupes réunis ?`,prompt:`Il y a ${m} paniers contenant chacun ${n} pommes. Combien y a-t-il de pommes en tout ?`,visual:`${m} × ${n}`,answer:m*n,hint:`Tu peux additionner ${n} un total de ${m} fois.`,explanation:`${m} groupes de ${n}, c’est ${m} × ${n} = ${m*n} pommes.`};
 const choices=BANK.math[difficulty];
 const pool=shuffle([add,sub,mult,...choices.map(fromTuple)]);return fullPool?pool:pool.slice(0,ROUND_SIZE);
}
function getQuestions(subject,difficulty,recent=[]){
 const previous=new Set(Array.isArray(recent)?recent:[]);
 const pick=(pool,count)=>{const mixed=shuffle(pool);return[...mixed.filter(q=>!previous.has(q.prompt)),...mixed.filter(q=>previous.has(q.prompt))].slice(0,count)};
 let selected;
 if(subject==='math')selected=pick(makeMath(difficulty, true),ROUND_SIZE);
 else if(subject==='history'){selected=pick(BANK.history[difficulty].map(fromTuple),ROUND_SIZE-1);selected.push(...pick(WORLD_BONUS[difficulty].map(t=>({...fromTuple(t),bonus:true})),1))}
 else selected=pick(BANK[subject][difficulty].map(fromTuple),ROUND_SIZE);
 return shuffle(selected).map(q=>q.type==='choice'?{...q,options:shuffle(q.options)}:q);
}
if(typeof module!=='undefined')module.exports={SUBJECTS,DIFFICULTIES,BANK,WORLD_BONUS,getQuestions,makeMath};
