# Audit de L’Archipel

## Résultat

La banque contient 330 questions rédigées, réparties entre six matières et trois difficultés : 54 par matière, sauf l’histoire qui compte 54 questions principales et six découvertes du monde. Les mathématiques comportent aussi des calculs générés. Les questions, leurs choix et la position du bonus d’histoire sont mélangés. Chaque partie comporte dix questions. Le tirage privilégie les questions absentes de la partie précédente du même joueur et du même niveau. Avec 18 questions fixes par niveau, deux répétitions sont nécessaires pour une seconde partie de dix questions ; le contrôle vérifie ce minimum.

Les contrôles automatisés passent. La relecture du contenu et les essais dans le navigateur ont conduit aux corrections ci-dessous. Cet audit constitue une vérification du jeu et de sa banque ; ce n’est pas une validation pédagogique officielle.

## Questions et compagnon

- L’exemple incorrect signalé pour « I have two ___ » a été remplacé par un exemple de pluriel (« one pencil → two pencils »), avec une référence du British Council. La conjugaison de have/has dispose d’une autre notion.
- L’aide repose sur 156 notions déclarées explicitement. Les reformulations, indices, exemples et explications ont été relus par matière. Les rapprochements approximatifs par mots-clés ont été supprimés.
- Plusieurs notions proches sont distinguées : son/sont, source de lumière/transmission de la lumière, besoins/parties d’une plante, entre autres.
- Les références ciblées ouvrent des leçons liées à la notion. Les références générales sont désormais annoncées comme des portails de matière, à explorer avec un adulte au besoin.
- La question complète reste visible dans le panneau d’aide, même lorsqu’elle est longue. L’aide se renouvelle au changement de question ; l’explication de la bonne réponse est disponible après validation.
- La France métropolitaine et la partie majoritaire du territoire égyptien sont nommées précisément pour éviter des ambiguïtés géographiques. Des distracteurs encombrants et une erreur de conjugaison ont été corrigés.
- La rose des vents comporte les quatre directions clairement étiquetées. Les illustrations essentielles de la pomme et de l’addition disposent d’une alternative textuelle accessible.

## Parcours et sauvegardes

- Une sélection ne valide plus la réponse : le bouton « Confirmer ma réponse » est désactivé tant qu’aucun choix n’est fait. Le choix peut être modifié avec la souris, le toucher ou les touches 1 à 4. La correction, le score et la progression ne changent qu’après confirmation.
- Une partie complète de dix questions a été jouée dans le navigateur. La sélection d’abord erronée a été changée avant validation ; la confirmation a évalué le dernier choix. Les dix progressions, le résultat sur dix et sa sauvegarde après rechargement ont été vérifiés.
- La saisie numérique nécessite elle aussi une confirmation. Un texte non numérique est bloqué ; une valeur valide reste modifiable et survit à la pause avant confirmation.
- Les anciens scores sur cinq conservent leur valeur et leurs étoiles. Ils sont comparés en proportion aux nouveaux scores sur dix. Les seuils deviennent 1 à 5 bonnes réponses pour une étoile, 6 à 9 pour deux et 10 pour trois.
- La confirmation de sortie utilise un dialogue distinct. Reprendre conserve la réponse numérique saisie, la correction déjà affichée et le contexte du compagnon.
- La progression atteint dix questions terminées après la dernière validation.
- Une partie terminée est comptabilisée une seule fois. Rejouer conserve le meilleur score et les meilleures étoiles.
- Les résultats sont séparés par profil, matière et difficulté. Les données de progression invalides sont normalisées au chargement.
- Les parties abandonnées ne donnent pas d’étoiles et n’augmentent pas le nombre de parties terminées.
- Les raccourcis Échap ont été essayés : fermeture de l’aide, ouverture de la pause, puis reprise. L’annulation de l’effacement a été vérifiée sans effacer de profils.

## Couleurs et mode sombre

- La palette claire est plus vive, avec des teintes plus soutenues et des textes foncés.
- Le thème sombre couvre la carte, les questions, les choix, les corrections, les profils, le carnet, les informations aux parents et le compagnon.
- Le bouton lune/soleil est disponible sur la carte et pendant le quiz. Il conserve le choix après rechargement. Sans choix enregistré, le thème suit la préférence du système.
- Des mesures de contraste ont été réalisées sur des textes et contrôles représentatifs. Sur la carte claire, les dix échantillons mesurés atteignent au moins 4,62:1 après correction du texte « Pas de chrono » et de la légende. Sur la carte sombre, les mêmes échantillons atteignent au moins 6,22:1. Les échantillons du quiz et du compagnon dépassent également 4,5:1 dans les deux thèmes. Ces mesures ciblées ne constituent pas une certification WCAG complète.
- Les formats 390 × 844 et 320 × 740 ont été inspectés. Le libellé Mathématiques, auparavant coupé à 320 px, reste désormais dans la carte. Le panneau d’aide défile et ses commandes restent accessibles.

## Vérifications réalisées

`node tests/audit.cjs` vérifie toute la banque ainsi que 18 000 questions tirées sur les 18 combinaisons matière/difficulté. Le contrôle inclut les choix distincts, la correction après mélange, les calculs, les aides obligatoires, la limitation des répétitions, les dix positions possibles du bonus, les étoiles, les meilleurs scores et la normalisation des sauvegardes. La syntaxe de tous les fichiers JavaScript a été vérifiée avec `node --check`.

Dans le navigateur local, deux profils de test ont servi à vérifier les six entrées de matière, l’aide, deux parties complètes, la reprise après pause, une saisie numérique conservée, les corrections, les résultats, le carnet, le changement de difficulté, l’isolation des joueurs, le rechargement et les deux thèmes. Aucune erreur de console n’a été observée dans ces essais. Les profils réels du site publié n’ont pas été manipulés.

Les résultats sont dans `audit/automated-results.json`. Le fichier `audit/question-review.json` contient les 330 questions et leurs aides, pour faciliter une relecture indépendante.

## Sources et limites

Les domaines scolaires ont été confrontés au [programme québécois du primaire](https://www.quebec.ca/education/prescolaire-primaire-et-secondaire/programmes-formations-evaluation/programme-formation-ecole-quebecoise/primaire) et aux repères d’[univers social](https://www.quebec.ca/education/prescolaire-primaire-et-secondaire/programmes-formations-evaluation/programme-formation-ecole-quebecoise/primaire/geographie-histoire-education-citoyennete). Les références comprennent Alloprof, RÉCIT, British Council et Lumni. Les pages ciblées ont été consultées ; le portail Sciences d’Alloprof est bien lié par la navigation officielle, mais son contenu n’a pas pu être récupéré par l’outil de recherche, qui a expiré. La disponibilité future des sites externes n’est pas garantie.

La banque est une révision indépendante et ne couvre pas l’intégralité de l’année scolaire. La difficulté n’est pas un diagnostic de niveau. Certains indices factuels peuvent révéler directement la réponse : le but est l’apprentissage accompagné. Une relecture par une personne enseignante demeure utile pour adapter la progression à sa classe.

Les profils et résultats restent dans ce navigateur, sans synchronisation. Une partie en cours ne survit pas à un rechargement. La lecture vocale dépend des voix et services du navigateur ; le fonctionnement audio n’est pas garanti sur tous les appareils. L’aide du compagnon est rédigée pour les notions du jeu et ne répond pas à des questions libres.
