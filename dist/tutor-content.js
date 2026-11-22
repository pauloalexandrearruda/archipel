/* Aide pédagogique rédigée pour les questions du jeu. Aucun clavardage externe. */
const COMPANIONS={
 '🦊':{name:'Milo',animal:'le renard',color:'#edb482',background:'#fff1df'},
 '🐼':{name:'Pico',animal:'le panda',color:'#91baa0',background:'#eaf6ed'},
 '🐸':{name:'Lili',animal:'la grenouille',color:'#a7be72',background:'#f0f7df'},
 '🐱':{name:'Nino',animal:'le chat',color:'#bea0df',background:'#f3ebfc'}
};
const REPHRASES={
 french:{
 easy:[
 'Parmi ces mots, lequel sert à nommer un animal ?',
 'Comment écris-tu « chat » quand il y en a plusieurs ?',
 'Quel petit mot peux-tu placer devant « pomme » quand il y en a une seule ?',
 'Quand tu poses une question dans une phrase, quel signe mets-tu à la fin ?',
 'Cherche un mot qui veut dire l’inverse de « grand ».',
 'Cherche le mot qui indique l’action de Léa dans la phrase.'
 ],
 normal:[
 'Le mot qui décrit les fleurs doit s’accorder avec elles. Quelle écriture convient à plusieurs fleurs ?',
 'Que fait Milo dans cette phrase ? Trouve le mot qui exprime son action.',
 'Comment écris-tu « bateau » quand tu parles de plusieurs bateaux ?',
 'Observe ce que Lina met et ce qu’elle ouvre. Qu’est-ce que cela te fait penser sur la météo ?',
 'Quel mot a un sens lié à « jardin » et contient une partie du même mot ?',
 'Choisis la forme du verbe « jouer » qui va avec le sujet « nous ».'
 ],
 hard:[
 'Le sujet est « les renards », donc plusieurs animaux. Quelle forme du verbe va avec ce sujet ?',
 'Trouve le groupe qui contient un petit mot comme « le », un nom et un mot qui décrit ce nom.',
 'Vérifie chaque phrase : les fleurs sont plusieurs et les mots qui vont avec doivent s’accorder.',
 'Zoé partage sa pomme avec Sam. Quel mot décrit son geste ?',
 'Quelle phrase parle d’une action qui arrivera plus tard ?',
 'Quel autre mot pourrait remplacer « joyeux » tout en gardant presque le même sens ?'
 ]},
 english:{
 easy:[
 'Quel mot anglais utilises-tu pour saluer quelqu’un ?',
 'Quel animal désigne le mot anglais « cat » ?',
 'À quelle couleur française correspond « blue » ?',
 'Quelle expression anglaise utilises-tu pour remercier une personne ?',
 'Quel nombre français correspond au mot anglais « three » ?',
 'Quel mot anglais désigne l’animal qui aboie ?'
 ],
 normal:[
 'Regarde l’image. Quel mot anglais nomme ce fruit ?',
 'Quand quelqu’un dit « How are you? », qu’est-ce qu’il veut savoir ?',
 'Il y a deux chats. Comment écris-tu le nom anglais quand il y en a plusieurs ?',
 'Lequel de ces mots anglais nomme une partie de ton corps ?',
 'Une personne te donne la consigne « Open your book ». Que dois-tu faire ?',
 'Quel mot anglais correspond à la couleur verte ?'
 ],
 hard:[
 'On te demande « What is your name? ». Quelle réponse donne le renseignement demandé ?',
 'Le chien est placé quelque part par rapport à la table. Que veut dire la phrase anglaise ?',
 'Quelle phrase anglaise dit que tu aimes manger des pommes ?',
 'Une personne te demande « How old are you? ». Quel renseignement dois-tu lui donner ?',
 'Cette phrase décrit la météo d’aujourd’hui. Quel temps annonce-t-elle ?',
 'Choisis la forme du verbe « avoir » en anglais qui va avec « she ».'
 ]},
 geography:{
 easy:[
 'Le Québec fait partie d’un très grand territoire appelé un continent. Quel est son nom ?',
 'Quel objet représente les lieux et peut t’aider à trouver ton chemin ?',
 'Qu’est-ce qui existe dans le paysage sans avoir été construit par des humains ?',
 'Sur la rose des vents, quelle direction est représentée par la lettre N ?',
 'Quand il fait très froid en hiver, quel vêtement protège bien ton corps ?',
 'Le Québec est une province. À quel pays appartient cette province ?'
 ],
 normal:[
 'Quel est le nom du grand cours d’eau qui traverse le Québec ?',
 'Place le nord en haut de la carte. De quel côté se trouve la direction est ?',
 'Quelle ville est le siège du gouvernement de la province de Québec ?',
 'Sur une carte, à quoi sert la partie qui explique les petits dessins et les couleurs ?',
 'Quel endroit du paysage contient surtout des constructions faites par des humains ?',
 'Repère le nord sur la rose des vents. Quelle direction se trouve exactement de l’autre côté ?'
 ],
 hard:[
 'Imagine que tu regardes vers le nord. Tu fais un quart de tour à droite. Quelle direction regardes-tu maintenant ?',
 'Sur une carte du monde, quel continent se trouve sous l’Amérique du Nord, vers le sud ?',
 'Qu’est-ce qu’un cours d’eau pouvait apporter aux personnes qui installaient un village près de lui ?',
 'Si tu vois le petit dessin d’une tente sur une carte, quel lieu peut-il indiquer ?',
 'Quel océan rencontre-t-on du côté est du Canada ?',
 'Quel élément vient de la nature et peut être utilisé par les humains ?'
 ]},
 science:{
 easy:[
 'Que faut-il apporter à une plante pour qu’elle puisse grandir ?',
 'Parmi ces animaux, lequel appartient au groupe des insectes ?',
 'Quel nom donne-t-on au sens qui permet de percevoir les sons ?',
 'Quand l’eau devient très froide et se solidifie, qu’obtient-on ?',
 'Lequel de ces animaux donne naissance à ses petits en pondant des œufs ?',
 'Quel objet produit lui-même de la lumière quand il fonctionne ?'
 ],
 normal:[
 'Compte les pattes d’un insecte adulte. Combien doit-il en avoir ?',
 'Quand une chenille a terminé sa transformation, quel animal adulte devient-elle ?',
 'Quel objet de la liste contient une matière qu’un aimant peut attirer ?',
 'Quelle tâche les parties de la plante situées sous la terre accomplissent-elles ?',
 'Comment nomme-t-on l’eau quand elle n’est ni solide ni liquide, mais gazeuse ?',
 'À travers quelle matière la lumière peut-elle passer facilement ?'
 ],
 hard:[
 'Que se passe-t-il entre une source de lumière et un objet pour qu’une ombre apparaisse ?',
 'Quand un glaçon se réchauffe et fond, dans quel état l’eau se retrouve-t-elle ?',
 'Quel matériau permet au courant électrique de passer facilement ?',
 'Quel geste permet d’utiliser moins de nouvelles ressources et de produire moins de déchets ?',
 'Replace les étapes de la vie d’un papillon dans le bon ordre.',
 'Tu veux observer seulement l’effet de l’eau sur les plantes. Que dois-tu changer et que dois-tu garder pareil ?'
 ]},
 history:{
 easy:[
 'Parmi ces événements, lequel se trouve au tout début de ton histoire personnelle ?',
 'Quel objet conservé pourrait te montrer comment les gens vivaient dans le passé ?',
 'Quel type d’habitation accueillait des familles dans plusieurs villages iroquoiens vers 1500 ?',
 'Quelle plante les Iroquoiens faisaient-ils pousser dans leurs champs vers 1500 ?',
 'Quand on dit « autrefois », de quel moment parle-t-on ?'
 ],
 normal:[
 'Les « trois sœurs » sont trois plantes cultivées ensemble. Quel groupe contient ces trois plantes ?',
 'Comment décrit-on le mode de vie d’une population qui reste longtemps dans un même lieu ?',
 'Avant les moteurs, quelle embarcation pouvait-on faire avancer avec une pagaie ?',
 'Quel outil permet de placer les événements dans l’ordre où ils se sont produits ?',
 'Cherche l’année qui s’est déroulée plus tôt que 1500.'
 ],
 hard:[
 'Pourquoi une terre où les plantes poussent bien était-elle utile près des villages iroquoiens ?',
 'Quelle phrase décrit correctement la vie dans une maison longue vers 1500 ?',
 'Quel document a réellement été conservé depuis une époque passée ?',
 'Quelle liste commence par l’année la plus ancienne et se termine par la plus récente ?',
 'Comment un moteur change-t-il la façon de faire avancer une embarcation ?'
 ]}
};
const WORLD_REPHRASES={
 easy:['Dans quel pays se situent les grandes pyramides appelées pyramides de Gizeh ?','À quoi les grands murs d’un château fort pouvaient-ils servir ?'],
 normal:['Quel peuple ancien est à l’origine des pyramides de Gizeh ?','Sur quel continent vivaient les populations de l’Empire inca ?'],
 hard:['Quelle invention a facilité la fabrication de nombreux livres identiques ?','Comment s’appellent les montagnes d’Amérique du Sud où vivaient les Incas ?']
};
const SUPPORT_REPHRASES=new Map();
for(const [subject,levels] of Object.entries(REPHRASES))for(const [difficulty,phrases] of Object.entries(levels))BANK[subject][difficulty].forEach((q,i)=>{if(phrases[i])SUPPORT_REPHRASES.set(q[0],phrases[i])});
for(const [difficulty,phrases] of Object.entries(WORLD_REPHRASES))WORLD_BONUS[difficulty].forEach((q,i)=>SUPPORT_REPHRASES.set(q[0],phrases[i]));
const MATH_REPHRASES=[
 ['Quelle forme a trois côtés ?','Compte les côtés de chaque forme. Laquelle en possède exactement trois ?'],
 ['Quelle fraction représente une moitié ?','Le tout est séparé en deux parts égales. Comment écrit-on une seule de ces parts ?'],
 ['Combien y a-t-il de dizaines dans 34 ?','Dans 34, combien de paquets de dix peux-tu former ?'],
 ['L’activité commence à 10 h et dure 30 minutes. Quand finit-elle ?','Pars de 10 h sur une horloge et avance de 30 minutes. Quelle heure obtiens-tu ?'],
 ['Une pizza est coupée en 4 parts égales. Tu en prends une. Quelle fraction as-tu ?','Sur quatre morceaux identiques de pizza, tu en choisis un. Quelle fraction décrit ce morceau ?'],
 ['Quel nombre contient 4 centaines, 2 dizaines et 7 unités ?','Écris le nombre formé par 400, puis 20, puis 7.'],
 ['Un rectangle mesure 6 cm de long et 3 cm de large. Quel est son périmètre ?','Quelle est la longueur totale si tu fais tout le tour de ce rectangle ?'],
 ['Tu partages 24 billes également entre 4 enfants. Combien chacun reçoit-il ?','Distribue 24 billes en quatre groupes de même taille. Combien y a-t-il de billes dans un groupe ?'],
 ['Quel nombre est le plus grand ?','Compare les chiffres, en commençant par la gauche. Quel nombre représente la plus grande quantité ?']
];
MATH_REPHRASES.forEach(([prompt,rephrase])=>SUPPORT_REPHRASES.set(prompt,rephrase));
const LEARNING_RESOURCES={
 french:[{title:'Alloprof · Français',url:'https://www.alloprof.qc.ca/fr/eleves/bv/francais',description:'Des fiches et des exercices. Choisis le niveau Primaire 3.'}],
 math:[{title:'Alloprof · Mathématiques',url:'https://www.alloprof.qc.ca/fr/eleves/bv/mathematiques',description:'Des explications et des exercices de calcul, de mesure et de géométrie.'}],
 english:[{title:'Alloprof · Anglais',url:'https://www.alloprof.qc.ca/fr/eleves/bv/anglais',description:'Du vocabulaire et des notions pour pratiquer ton anglais.'}],
 science:[{title:'Alloprof · Sciences et technologies',url:'https://www.alloprof.qc.ca/fr/eleves/bv/sciences',description:'Une bibliothèque de notions scientifiques à explorer avec un adulte.'}],
 geography:[{title:'Alloprof · Géographie',url:'https://www.alloprof.qc.ca/fr/eleves/bv/geographie',description:'Des notions pour mieux comprendre les cartes et les territoires.'}],
 history:[{title:'RÉCIT · Sociétés et territoires',url:'https://primaire.recitus.qc.ca/',description:'Des textes et des images sur les sociétés étudiées au primaire.'}]
};
function getLearningResources(q,subject){
 if(q.visual==='🧭')return[{title:'Alloprof · Se déplacer dans un plan',url:'https://www.alloprof.qc.ca/fr/eleves/bv/mathematiques/se-deplacer-dans-un-plan-1er-cycle-m1709p12',description:'Une fiche du primaire avec les points cardinaux et la rose des vents.'}];
 if(subject==='history'&&/iroquoi|sœurs|sédentaire/i.test(q.prompt))return[{title:'RÉCIT · Un mode de vie sédentaire',url:'https://primaire.recitus.qc.ca/sujet/organisation/iroquoiens-1500/content/un-mode-de-vie-sedentaire',description:'Découvre les villages et les cultures des Iroquoiens vers 1500.'}];
 if(q.bonus&&/inca/i.test(q.prompt))return[{title:'RÉCIT · Les Incas vers 1500',url:'https://primaire.recitus.qc.ca/sujet/organisation/incas-1500',description:'Les territoires et la vie quotidienne des Incas, pour le 2e cycle.'}];
 if(q.bonus&&/Gizeh|pyramides/i.test(q.prompt))return[{title:'Lumni · L’Égypte',url:'https://www.lumni.fr/dossier/l-egypte',description:'Pour aller plus loin sur l’Égypte ancienne, avec un adulte.'}];
 return LEARNING_RESOURCES[subject]||[];
}
function getLearningExample(q,subject){const text=q.prompt;
 if(subject==='math'){
  if(q.type==='number'&&q.visual.includes('+'))return 'Avec 23 + 14, commence par 3 + 4 = 7 unités, puis 2 + 1 = 3 dizaines. Tu obtiens 37. Essaie cette méthode avec les nombres de ton défi.';
  if(/coquillages/.test(text))return 'Si tu as 18 autocollants et que tu en donnes 5, il en reste 18 − 5 = 13. Repère de la même façon le nombre de départ et celui qu’on enlève.';
  if(/paniers/.test(text))return 'Deux boîtes de cinq crayons font 5 + 5 = 10 crayons. C’est aussi 2 × 5. Dans ton défi, cherche les groupes et le nombre dans chaque groupe.';
  if(/fraction|moitié|pizza/.test(text))return 'Un gâteau coupé en trois parts égales donne des tiers. Une part s’écrit 1/3 : en haut, les parts choisies ; en bas, toutes les parts égales.';
  if(/périmètre/.test(text))return 'Pour un rectangle de 5 cm sur 2 cm, fais le tour : 5 + 2 + 5 + 2 = 14 cm. N’oublie aucun côté.';
  if(/partages/.test(text))return 'Partager 15 jetons entre 3 personnes, c’est faire 3 groupes égaux. Chacun reçoit 5 jetons, car 3 × 5 = 15.';
  if(/h et|minutes/.test(text))return 'Si une activité commence à 9 h et dure 15 minutes, elle finit à 9 h 15. Avance sur l’horloge de la durée indiquée.';
  if(/forme/.test(text))return 'Un carré a quatre côtés droits. Pour reconnaître une autre forme, compte aussi tous ses côtés.';
  return 'Dans 256, il y a 2 centaines, 5 dizaines et 6 unités. Pour comparer 256 et 263, les centaines sont égales : on compare ensuite les dizaines.';
 }
 if(subject==='french'){
  if(/contraire/.test(text))return 'Le contraire de « chaud » est « froid ». Les deux mots expriment des idées opposées.';
  if(/synonyme/.test(text))return '« Petit » et « minuscule » ont un sens proche : ce sont des synonymes. Cherche une paire semblable dans ton défi.';
  if(/famille/.test(text))return '« Chant », « chanter » et « chanteur » ont une partie commune et un sens lié. Ils appartiennent à une même famille de mots.';
  if(/verbe|que fait|Nous|nous|renards/i.test(text))return 'Dans « Les oiseaux chantent », l’action est « chantent ». Le sujet est au pluriel ; le verbe doit aller avec ce sujet.';
  if(/pluriel|fleurs|phrase bien écrite/.test(text))return 'On écrit « un petit chien » et « des petits chiens ». Quand il y en a plusieurs, regarde ce qui change dans les mots.';
  if(/déterminant/.test(text))return 'On peut dire « une table » et « un crayon ». Le petit mot placé devant le nom doit aller avec son genre et son nombre.';
  if(/Lina|Sam/.test(text))return 'Si un personnage met son pyjama et se glisse dans son lit, tu peux déduire qu’il va dormir. Utilise les indices du texte de la même façon.';
  if(/futur/.test(text))return '« Bientôt, nous partirons » parle de ce qui arrivera plus tard. Les mots qui indiquent le temps peuvent t’aider.';
  if(/signe/.test(text))return 'Une phrase peut raconter, s’exclamer ou poser une question. Lis-la avec la bonne intonation pour choisir sa ponctuation.';
  return 'Un nom sert à désigner une personne, un animal, une chose ou un lieu : « école » est un nom de lieu.';
 }
 if(subject==='english'){
  if(/has|have|She/.test(text))return '« I have a book » signifie « J’ai un livre ». Avec « he », on dit « He has a book ». Regarde le sujet avant de choisir le verbe.';
  if(/deux|two/.test(text))return 'Un livre se dit « a book ». Plusieurs livres se dit « books ». En anglais, beaucoup de noms prennent un s au pluriel.';
  if(/under/.test(text))return '« On » signifie « sur » et « next to » signifie « à côté de ». Les petits mots de position indiquent où se trouve un objet.';
  if(/How|What|name|réponse convient/i.test(text))return 'À « What color is it? », on répond par une couleur. Commence par comprendre quel renseignement la question demande.';
  if(/phrase|signifie|Open/.test(text))return 'Dans « I see a bird », « I » signifie « je », « see » signifie « vois » et « bird » signifie « oiseau ». Cherche les mots que tu connais.';
  return 'Le mot anglais « bird » désigne un oiseau. Pour apprendre un mot, associe-le à une image ou à un geste, puis prononce-le doucement.';
 }
 if(subject==='geography'){
  if(q.visual==='🧭')return 'Sur la rose des vents du jeu, E et O sont face à face. Deux directions opposées sont de part et d’autre du centre. Utilise le même repère pour ton défi.';
  if(/légende|symbole|tente/.test(text))return 'Un petit arbre sur une carte pourrait indiquer une forêt. La légende t’explique le sens de chaque symbole.';
  if(/naturel|naturelle|paysage|ressource/.test(text))return 'Un lac est un élément naturel ; un pont est une construction humaine. Demande-toi d’où vient l’élément observé.';
  if(/continent|pays|capitale|océan/.test(text))return 'Une ville se trouve dans une région ou une province, qui fait partie d’un pays. Plusieurs pays peuvent être sur un même continent. Ce sont des échelles différentes.';
  if(/hiver/.test(text))return 'Quand il pleut, un imperméable protège de la pluie. De la même façon, choisis un vêtement adapté à la météo décrite.';
  return 'Pour comprendre un lieu, regarde ses cours d’eau, ses habitations et ses routes. Chaque détail t’apprend quelque chose sur le territoire.';
 }
 if(subject==='science'){
  if(/plante|racines|croissance/.test(text))return 'Pour savoir si la lumière aide une plante, garde la même terre et la même quantité d’eau pour deux plantes. Change seulement la lumière et observe.';
  if(/insecte|pattes/.test(text))return 'Pour classer un animal, observe ses caractéristiques : son nombre de pattes, ses ailes et les parties de son corps. Un seul détail ne suffit pas toujours.';
  if(/eau|glace|glaçon/.test(text))return 'Un glaçon est solide ; l’eau dans un verre est liquide. Une même matière peut changer d’état lorsqu’elle se réchauffe ou se refroidit.';
  if(/chenille|papillon|œufs/.test(text))return 'Une grenouille commence sa vie dans un œuf, puis devient un têtard. Les animaux peuvent changer beaucoup en grandissant.';
  if(/lumière|ombre|transparent/.test(text))return 'Place une feuille de carton devant une lampe : elle bloque la lumière. Un objet transparent, lui, laisse passer la lumière.';
  if(/aimant|conducteur|matériau/.test(text))return 'Le bois, le verre et les métaux n’ont pas les mêmes propriétés. Choisis la propriété utile à l’expérience décrite.';
  if(/ressources/.test(text))return 'Utiliser le verso d’une feuille avant de la recycler permet d’économiser du papier. Pense aux gestes qui évitent le gaspillage.';
  return 'Pour sentir le parfum d’une fleur, tu utilises ton odorat. Chaque sens t’aide à obtenir un type d’information sur ce qui t’entoure.';
 }
 if(/année|ordre|temps|premier|autrefois/.test(text))return 'Sur une ligne du temps, 1800 se place avant 1900, puis 2000 vient après. Pour ton histoire personnelle, commence aussi par ce qui est arrivé le plus tôt.';
 if(/trace|passé|document|objet/.test(text))return 'Un vieux journal, une lettre ou une photographie sont des traces du passé. Ils peuvent nous renseigner sur la vie à une autre époque.';
 return 'Pour comprendre une société d’autrefois, demande-toi où les gens vivaient, comment ils se nourrissaient et comment ils se déplaçaient. Regarde quel aspect la question te demande.';
}
function getQuestionSupport(q,subject){
 let rephrase=SUPPORT_REPHRASES.get(q.prompt);
 if(q.type==='number'){
  if(q.visual.includes('+'))rephrase=`Trouve le total quand tu réunis les deux quantités : ${q.visual}.`;
  else if(/coquillages/.test(q.prompt)){const [a,b]=q.prompt.match(/\d+/g);rephrase=`Au départ, il y a ${a} coquillages. On en enlève ${b}. Quelle quantité reste-t-il ?`}
  else if(/paniers/.test(q.prompt)){const [a,b]=q.prompt.match(/\d+/g);rephrase=`Tu as ${a} groupes de ${b} pommes. Combien cela donne-t-il si tu réunis tous les groupes ?`}
 }
 return{rephrase:rephrase||'Repère ce qu’on te demande, puis regarde les choix un à un. Tu peux aussi demander un indice.',example:getLearningExample(q,subject),hint:q.hint,explanation:q.explanation,resources:getLearningResources(q,subject)};
}
if(typeof module!=='undefined')module.exports={COMPANIONS,REPHRASES,WORLD_REPHRASES,SUPPORT_REPHRASES,MATH_REPHRASES,getQuestionSupport};
