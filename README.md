# exactement-

Application web d’entraînement pour un examen Linux, basée sur la version **Linux Lab** fournie.

## Fonctionnalités

- 200 gabarits d’exercices : 67 QCM, 67 tâches et 66 commandes, avec des données aléatoires.
- Cinq thèmes : bureautique, administrateur, droits, scripts et commandes spéciales.
- Une session contient 6 QCM, 3 tâches et 3 commandes.
- Un terminal Linux simulé avec fichiers, permissions, utilisateurs, processus, redirections, pipes et éditeur `nano`.
- Correction automatique, indices, solutions, score sur 20 et historique local.
- Interface responsive, sans dépendance ni appels réseau.

Le terminal est pédagogique : les commandes sont simulées dans le navigateur et ne modifient pas la machine de l’utilisateur.

## Lancer localement

Depuis la racine du projet :

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Ouvrir [le site local](http://127.0.0.1:8000) dans un navigateur.

## Tests

```bash
npm test
npm run check
```

Les tests vérifient la banque, les QCM, les commandes de référence et alternatives, les solutions des tâches et le fonctionnement du shell simulé.
