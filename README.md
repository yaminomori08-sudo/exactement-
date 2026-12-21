# exactement-

Application web statique d’entraînement pour un examen Linux.

## Fonctionnalités

- 80 types d’exercices répartis entre bureautique/fichiers, administration, droits, scripts et commandes spéciales.
- Une série contient 6 QCM, 3 tâches et 3 commandes à donner.
- Le tirage aléatoire couvre les cinq catégories à chaque série sans répéter un exercice dans la série.
- Un terminal simulé vérifie les commandes saisies et affiche la correction.
- Interface responsive, sans dépendance ni appels réseau.

Le terminal est pédagogique : il vérifie les réponses mais n’exécute pas les commandes sur la machine de l’utilisateur.

## Lancer localement

Depuis la racine du projet :

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Ouvrir `http://127.0.0.1:8000` dans un navigateur.

## Tests

```bash
npm test
npm run check
```

Les tests vérifient la banque de 80 exercices, la composition des séries, la couverture des catégories, l’absence de doublons et la correction des commandes.
