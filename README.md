# exactement-

Application web d’entraînement pour un examen Linux, basée sur la version **Linux Lab** fournie.

## Fonctionnalités

- 300 gabarits d’exercices : 107 QCM, 97 tâches et 96 commandes, avec des données aléatoires.
- Sept thèmes : bureautique, administrateur, droits, scripts, commandes spéciales, Python et algorithmique.
- Python et Algorithmique ont chacun 50 exercices dans leur banque.
- Des éditeurs dédiés pour Python et le pseudocode Awalgo (Algorithmique).
- La partie Algorithmique suit la syntaxe de l’extension VS Code **Awalgo**.
- L’éditeur Algorithmique insère automatiquement `Algorithme`, les déclarations de variables, `Debut` et `Fin`.
- Une barre de signes spéciaux cliquables (`<`, `>`, `|`, `/`, `\`, etc.) pour faciliter la saisie au clavier.
- Un recueil de commandes Linux de base avec leur rôle avant la session.
- Une note finale en pourcentage et une note sur 20 affichée en bas du résultat.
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
