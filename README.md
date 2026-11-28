# L’Archipel des petits génies

Jeu web indépendant en français pour réviser des notions de 3e année du primaire au Québec.

## Jouer

Le dossier `dist` contient le site complet, sans installation ni compilation. Ouvrir `dist/index.html`, ou lancer `node preview.mjs` puis visiter http://localhost:4173.

Chaque enfant choisit son prénom, son compagnon (renard, panda, grenouille ou chat) et son rythme : Tout doux, Aventure ou Super défi. Une partie comporte dix questions. Pour chaque question, on choisit une réponse puis on clique sur « Confirmer ma réponse ». Le choix reste modifiable avant confirmation. Les meilleurs résultats sont sauvegardés par joueur, matière et difficulté dans ce navigateur. Les anciens scores sur cinq sont conservés avec leur dénominateur et comparés aux nouveaux sur dix en proportion. Une partie inachevée ne compte pas comme terminée et ne survit pas à un rechargement ; la confirmation de sortie permet de reprendre sans perdre la réponse saisie.

Le bouton lune/soleil change le thème depuis la carte ou pendant le quiz. Le choix reste enregistré sur cet appareil ; sans choix explicite, le thème suit la préférence du système.

## Contenu

| Matière | Tout doux | Aventure | Super défi | Total rédigé |
| --- | ---: | ---: | ---: | ---: |
| Français | 18 | 18 | 18 | 54 |
| Mathématiques | 24 | 24 | 24 | 72 |
| Anglais | 18 | 18 | 18 | 54 |
| Histoire | 20 | 20 | 20 | 60 |
| Sciences | 18 | 18 | 18 | 54 |
| Géographie | 18 | 18 | 18 | 54 |
| Résolution de problèmes | 18 | 18 | 18 | 54 |
| **Total** | **134** | **134** | **134** | **402** |

Les 60 questions d’histoire comprennent six découvertes du monde en enrichissement. Chaque partie d’histoire tire neuf questions principales et une découverte, placée à une position aléatoire. Les mathématiques ajoutent aussi des calculs générés.

Les questions et les choix sont mélangés à chaque partie. Le tirage privilégie les questions absentes de la partie précédente du même joueur, dans la même matière et difficulté. Le tirage limite ainsi les répétitions au minimum possible : avec 18 questions par niveau et des parties de dix questions, deux questions peuvent revenir à la partie suivante.

Le compagnon flottant suit l’avatar choisi et la question courante. Il propose une reformulation, un indice, un exemple correspondant à la notion, des références et le raisonnement après validation. Les exemples utilisent des notions explicites, sans détection approximative par mots-clés. Certaines références sont des leçons ciblées ; les autres sont annoncées comme des portails de matière.

Aucun compte externe, chronomètre, classement ni service de clavardage. Les liens pédagogiques s’ouvrent seulement à la demande. La lecture vocale dépend des voix du navigateur. Les animations respectent la préférence de réduction des mouvements ; les polices système prennent le relais si les polices web ne sont pas disponibles.

Ce jeu ne couvre pas toute l’année scolaire et n’est pas une évaluation ministérielle. Les difficultés proposent différents degrés de réflexion sans changer l’année scolaire.

## Modifier

- `dist/questions.js` : matières, noyau initial, calculs générés et tirage.
- `dist/question-bank.js` et `dist/questions-*.js` : questions supplémentaires et notion de chaque défi.
- `dist/learning-concepts.js` : exemples et références par notion.
- `dist/tutor-content.js` : reformulations initiales et assemblage de l’aide.
- `dist/game-logic.js` : étoiles, meilleurs résultats et validation des données sauvegardées.
- `dist/app.js` : carte SVG, profils et parcours de jeu.
- `dist/companion.js` et `dist/companion.css` : compagnon flottant.
- `dist/palette.css`, `dist/theme.css`, `dist/theme.js` : couleurs vives et thème sombre.

## Vérifier

Lancer `node tests/audit.cjs`. Ce contrôle examine toute la banque et 18 000 questions tirées sur les 18 combinaisons matière/difficulté. Il vérifie la présence des aides, les choix distincts, les calculs, les tirages, la répartition du bonus, la conservation des meilleurs scores et l’isolation des progressions. Il contient une régression pour « I have two ___ » : l’exemple doit porter sur le pluriel.

Les résultats reproductibles sont écrits dans `audit/automated-results.json`. `audit/question-review.json` contient les 330 questions avec réponse, notion, reformulation, indice, exemple, explication et références. Consulter `AUDIT.md` pour les contrôles manuels et leurs limites.

## Repères pédagogiques

- [Programme de formation de l’école québécoise, primaire](https://www.quebec.ca/education/prescolaire-primaire-et-secondaire/programmes-formations-evaluation/programme-formation-ecole-quebecoise/primaire)
- [Géographie, histoire et éducation à la citoyenneté](https://www.quebec.ca/education/prescolaire-primaire-et-secondaire/programmes-formations-evaluation/programme-formation-ecole-quebecoise/primaire/geographie-histoire-education-citoyennete)
- [RÉCIT, Sociétés et territoires](https://primaire.recitus.qc.ca/)
- [British Council, noms dénombrables et indénombrables](https://learnenglishkids.britishcouncil.org/grammar-vocabulary/grammar-practice/nouns-countable-uncountable)
