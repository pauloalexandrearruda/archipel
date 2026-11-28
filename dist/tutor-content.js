/* Aide pédagogique rédigée pour les questions du jeu. Aucun clavardage externe. */
const COMPANIONS={
 '🦊':{name:'Milo',animal:'le renard',role:'ton coéquipier',color:'#f97316',background:'#ffedd5'},
 '🐼':{name:'Pico',animal:'le panda',role:'ton coéquipier',color:'#10b981',background:'#d1fae5'},
 '🐸':{name:'Lili',animal:'la grenouille',role:'ta coéquipière',color:'#65a30d',background:'#ecfccb'},
 '🐱':{name:'Nino',animal:'le chat',role:'ton coéquipier',color:'#8b5cf6',background:'#ede9fe'},
 '🦉':{name:'Lou',animal:'le hibou',role:'ton coéquipier',color:'#0284c7',background:'#e0f2fe'},
 '🦄':{name:'Luna',animal:'la licorne',role:'ta coéquipière',color:'#ec4899',background:'#fce7f3'}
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
 history:[{title:'RÉCIT · Sociétés et territoires',url:'https://primaire.recitus.qc.ca/',description:'Des textes et des images sur les sociétés étudiées au primaire.'}],
 problems:[{title:'Alloprof · Résolution de problèmes',url:'https://www.alloprof.qc.ca/fr/eleves/bv/mathematiques',description:'Des stratégies et des fiches pour lire, comprendre et résoudre des problèmes de 3e année.'}]
};
function getLearningResources(q,subject){
 const concept=LEARNING_CONCEPTS[resolveConcept(q)],resource=CONCEPT_RESOURCES[concept?.resource];
 return resource?[resource]:(LEARNING_RESOURCES[subject]||[]);
}
function getLearningExample(q){return LEARNING_CONCEPTS[resolveConcept(q)]?.example||'Relis la consigne avec un adulte pour préciser ce qu’on te demande.'}
function getQuestionSupport(q,subject){
 const concept=LEARNING_CONCEPTS[resolveConcept(q)];
 return{concept:resolveConcept(q),conceptLabel:concept?.label||'',rephrase:q.rephrase||SUPPORT_REPHRASES.get(q.prompt)||'',example:q.example||getLearningExample(q),hint:q.hint,explanation:q.explanation,resources:getLearningResources(q,subject),generalResources:!CONCEPT_RESOURCES[concept?.resource]};
}
if(typeof module!=='undefined')module.exports={COMPANIONS,REPHRASES,WORLD_REPHRASES,SUPPORT_REPHRASES,MATH_REPHRASES,getQuestionSupport};
