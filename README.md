# L’Archipel des petits génies

Jeu web statique en français destiné à une première révision de 3e année au Québec.

## Jouer

Le dossier `dist` contient le site complet, sans installation ni compilation. Ouvrir `dist/index.html` ou lancer `node preview.mjs`, puis visiter http://127.0.0.1:4173.

Les enfants choisissent un prénom, l’un des quatre avatars et une difficulté (Tout doux, Aventure, Super défi). Chaque île propose cinq questions, avec indices, explications et récompenses. Les profils et leurs meilleurs résultats sont sauvegardés dans le stockage local du navigateur, séparément pour chaque matière et difficulté. Les parties inachevées ne sont pas sauvegardées. Les polices web sont facultatives : des polices système prennent le relais hors connexion.

## Contenu

- Français, mathématiques, anglais, histoire, sciences et géographie.
- Banque originale de 102 questions à choix multiples, plus des calculs générés. Les questions et l’ordre des réponses varient à chaque partie.
- Une question d’histoire du monde, explicitement indiquée comme enrichissement, dans chaque partie d’histoire.
- Aucun compte externe, serveur de résultats, chronomètre ou classement.
- Commandes au clavier, dialogues natifs, lecture vocale facultative et respect de la réduction des animations.
- Compagnon flottant correspondant à l’avatar choisi : reformulation de la question, indice, exemple, références et explication de la réponse après validation. L’aide reste accessible dans le dialogue du quiz et se met à jour à chaque question.
- L’aide est guidée et rédigée pour le jeu ; elle ne repose pas sur un service de clavardage et n’envoie pas les questions ni les prénoms à un modèle externe. Les références sont des liens ouverts à la demande dans un nouvel onglet.
- Première banque de révision indépendante : elle ne couvre pas toute l’année scolaire et n’est pas une évaluation ministérielle.

## Sources pédagogiques

- Programme de formation de l’école québécoise : https://www.quebec.ca/education/prescolaire-primaire-et-secondaire/programmes-formations-evaluation/programme-formation-ecole-quebecoise/primaire
- Géographie, histoire et éducation à la citoyenneté : https://www.quebec.ca/education/prescolaire-primaire-et-secondaire/programmes-formations-evaluation/programme-formation-ecole-quebecoise/primaire/geographie-histoire-education-citoyennete
- RÉCIT, sociétés iroquoiennes vers 1500 : https://primaire.recitus.qc.ca/sujet/organisation/iroquoiens-1500/content/un-mode-de-vie-sedentaire

## Modifier

`dist/questions.js` contient les matières, les trois difficultés et les questions. `dist/app.js` contient les illustrations SVG originales, les profils et le parcours de jeu. `dist/styles.css` contient les styles adaptatifs et les animations.

`dist/tutor-content.js` contient les reformulations, exemples et références du compagnon. Les listes de reformulations suivent l’ordre des questions de chaque matière et difficulté. `dist/companion.js` gère le widget et `dist/companion.css` son affichage sur ordinateur et mobile.

## Vérifications

La syntaxe JavaScript a été vérifiée avec `node --check`. Un contrôle de 2 700 questions tirées sur les 18 combinaisons matière/difficulté vérifie les cinq questions par partie, les choix distincts, la présence de la bonne réponse, les indices, les explications, les calculs entiers positifs et le bonus d’histoire.
