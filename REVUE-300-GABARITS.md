# Revue des 300 gabarits

Document de relecture humaine pour l’application **Linux Lab**.

- **107 QCM**
- **97 tâches**
- **96 commandes**
- **Total : 300 gabarits**
- Une instance déterministe de chaque gabarit est présentée (graine `7919` pour chaque type).
- Les solutions sont des réponses de référence ; d’autres formulations peuvent être valides.
- Les fichiers sources sont indiqués pour faciliter la correction.

## Sommaire

| Thème | QCM | Tâches | Commandes | Total |
|---|---:|---:|---:|---:|
| Bureautique | 14 | 14 | 13 | 41 |
| Administrateur | 14 | 13 | 13 | 40 |
| Droit (permissions) | 13 | 14 | 13 | 40 |
| Script | 13 | 13 | 13 | 39 |
| Commandes spéciales | 13 | 13 | 14 | 40 |
| Python | 20 | 15 | 15 | 50 |
| Algorithmique (Awalgo) | 20 | 15 | 15 | 50 |
| **Total** | **107** | **97** | **96** | **300** |

## Bureautique

### QCM

#### 1. QCM

**Énoncé :** Quelle commande affiche le répertoire de travail actuel ?

**Choix :**

1. ls
2. ✅ pwd
3. whoami
4. cd

**Bonne réponse :** ` pwd ` (choix 2).

**Explication :** pwd (print working directory) affiche le chemin absolu du dossier courant.

*Source : `bank.js`.*

#### 2. QCM

**Énoncé :** Quelle commande crée un nouveau dossier nommé photos ?

**Choix :**

1. cp photos
2. touch photos
3. ✅ mkdir photos
4. ls photos

**Bonne réponse :** ` mkdir photos ` (choix 3).

**Explication :** mkdir crée un répertoire ; touch crée un fichier vide.

*Source : `bank.js`.*

#### 3. QCM

**Énoncé :** Quelle commande copie le dossier cours et tout son contenu vers sauvegarde ?

**Choix :**

1. copy cours sauvegarde
2. mv -r cours sauvegarde
3. cp cours sauvegarde
4. ✅ cp -r cours sauvegarde

**Bonne réponse :** ` cp -r cours sauvegarde ` (choix 4).

**Explication :** Pour copier un répertoire il faut l'option -r (récursif).

*Source : `bank.js`.*

#### 4. QCM

**Énoncé :** Quelle commande renomme brouillon.txt en final.txt ?

**Choix :**

1. rename brouillon.txt final.txt
2. cp brouillon.txt final.txt
3. ✅ mv brouillon.txt final.txt
4. rm brouillon.txt final.txt

**Bonne réponse :** ` mv brouillon.txt final.txt ` (choix 3).

**Explication :** Sous Linux on renomme avec mv (move) : déplacer vers un nouveau nom.

*Source : `bank.js`.*

#### 5. QCM

**Énoncé :** Quelle commande affiche uniquement les 5 dernières lignes de journal.txt ?

**Choix :**

1. cat -5 journal.txt
2. ✅ tail -n 5 journal.txt
3. last 5 journal.txt
4. head -n 5 journal.txt

**Bonne réponse :** ` tail -n 5 journal.txt ` (choix 2).

**Explication :** tail affiche la fin d'un fichier, head le début.

*Source : `bank.js`.*

#### 6. QCM

**Énoncé :** Quelle commande supprime le dossier non vide vieux avec son contenu ?

**Choix :**

1. rmdir vieux
2. del vieux
3. ✅ rm -r vieux
4. rm vieux

**Bonne réponse :** ` rm -r vieux ` (choix 3).

**Explication :** rmdir ne supprime que les dossiers vides ; rm -r supprime récursivement.

*Source : `bank.js`.*

#### 7. QCM

**Énoncé :** Que fait la commande ls -a ?

**Choix :**

1. Elle affiche les droits de chaque fichier
2. Elle liste uniquement les dossiers
3. ✅ Elle liste aussi les fichiers cachés (commençant par un point)
4. Elle trie les fichiers par taille

**Bonne réponse :** ` Elle liste aussi les fichiers cachés (commençant par un point) ` (choix 3).

**Explication :** L'option -a (all) montre aussi ., .. et les fichiers cachés. Les droits, c'est -l.

*Source : `bank.js`.*

#### 8. QCM

**Énoncé :** Dans un chemin, que représente le symbole ~ ?

**Choix :**

1. Le dossier /tmp
2. ✅ Le répertoire personnel de l'utilisateur
3. La racine du système /
4. Le dossier parent

**Bonne réponse :** ` Le répertoire personnel de l'utilisateur ` (choix 2).

**Explication :** ~ est un raccourci vers le home (ex. /home/etudiant). La racine est `/`, le dossier parent est `..`.

*Source : `bank.js`.*

#### 9. QCM

**Énoncé :** Quelle commande compte le nombre de lignes du fichier notes.txt ?

**Choix :**

1. ✅ wc -l notes.txt
2. count notes.txt
3. wc -w notes.txt
4. ls -l notes.txt

**Bonne réponse :** ` wc -l notes.txt ` (choix 1).

**Explication :** wc -l compte les lignes, wc -w les mots, wc -c les octets.

*Source : `bank.js`.*

#### 10. QCM

**Énoncé :** Quelle commande crée un fichier vide rapport.txt ?

**Choix :**

1. ✅ touch rapport.txt
2. new rapport.txt
3. cat rapport.txt
4. mkdir rapport.txt

**Bonne réponse :** ` touch rapport.txt ` (choix 1).

**Explication :** touch crée le fichier s'il n'existe pas (ou met à jour sa date).

*Source : `bank.js`.*

#### 11. QCM

**Énoncé :** Que fait stat ?

**Choix :**

1. Change les permissions d’un fichier
2. ✅ Affiche des informations détaillées sur un fichier
3. Crée un lien
4. Supprime le fichier

**Bonne réponse :** ` Affiche des informations détaillées sur un fichier ` (choix 2).

**Explication :** stat affiche notamment la taille, les permissions, le propriétaire et les dates.

*Source : `bank-extra.js`.*

#### 12. QCM

**Énoncé :** Que fait du -sh donnees ?

**Choix :**

1. Change les permissions
2. ✅ Affiche la taille totale du dossier de façon lisible
3. Affiche le contenu du dossier
4. Supprime le dossier

**Bonne réponse :** ` Affiche la taille totale du dossier de façon lisible ` (choix 2).

**Explication :** du -sh donne un total lisible pour le dossier.

*Source : `bank-extra.js`.*

#### 13. QCM

**Énoncé :** Que recherche find . -empty ?

**Choix :**

1. Les processus en cours
2. ✅ Les fichiers et dossiers vides
3. Les fichiers PDF
4. Les fichiers cachés

**Bonne réponse :** ` Les fichiers et dossiers vides ` (choix 2).

**Explication :** find . -empty sélectionne les entrées vides.

*Source : `bank-extra.js`.*

#### 14. QCM

**Énoncé :** Que fait l’option ls -F ?

**Choix :**

1. Affiche les fichiers cachés uniquement
2. Trie par taille
3. ✅ Ajoute un indicateur de type aux noms
4. Affiche les droits détaillés

**Bonne réponse :** ` Ajoute un indicateur de type aux noms ` (choix 3).

**Explication :** ls -F ajoute notamment / pour les dossiers et * pour les exécutables.

*Source : `bank-extra.js`.*

### Tâches

#### 15. Arborescence

**Énoncé :** Créez le dossier stage qui contient les trois sous-dossiers notes, docs, src.

**Solution de référence :**

```bash
mkdir -p stage/{notes,docs,src}
```

**Contrôles validés par la solution :**

- [x] stage/ existe
- [x] stage/notes/ existe
- [x] stage/docs/ existe
- [x] stage/src/ existe

**Indice :** Pensez à mkdir -p pour créer les parents, et aux accolades {a,b,c}.

*Source : `bank.js`.*

#### 16. Écrire dans un fichier

**Énoncé :** Créez le fichier bienvenue.txt contenant exactement la ligne « Bonjour le monde » (sans éditeur, en une commande).

**Solution de référence :**

```bash
echo "Bonjour le monde" > bienvenue.txt
```

**Contrôles validés par la solution :**

- [x] bienvenue.txt existe
- [x] il contient exactement le texte demandé

**Indice :** Utilisez echo "texte" > fichier.

*Source : `bank.js`.*

#### 17. Copier un fichier

**Énoncé :** Copiez cv.txt dans le dossier sauvegarde (déjà créé). Le fichier original doit rester en place.

**Solution de référence :**

```bash
cp cv.txt sauvegarde/
```

**Contrôles validés par la solution :**

- [x] cv.txt existe toujours
- [x] sauvegarde/cv.txt existe
- [x] le contenu de la copie est identique

**Indice :** cp source destination/

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "cv.txt": "Contenu 658\n",
    "sauvegarde/": {}
  }
}
```

</details>

#### 18. Renommer

**Énoncé :** Renommez le fichier test.txt en resultat.txt.

**Solution de référence :**

```bash
mv test.txt resultat.txt
```

**Contrôles validés par la solution :**

- [x] resultat.txt existe
- [x] test.txt n'existe plus
- [x] le contenu est conservé

**Indice :** Renommer = déplacer vers un nouveau nom avec mv.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "test.txt": "données 39\n"
  }
}
```

</details>

#### 19. Nettoyage

**Énoncé :** Dans le dossier cache, supprimez tous les fichiers .tmp en une seule commande, sans toucher aux fichiers .txt.

**Solution de référence :**

```bash
rm cache/*.tmp
```

**Contrôles validés par la solution :**

- [x] plus aucun .tmp dans cache/
- [x] cache/data.txt est conservé
- [x] cache/liste.txt est conservé

**Indice :** Le joker * remplace n'importe quelle suite de caractères.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "cache/data.txt": "ok\n",
    "cache/liste.txt": "ok\n",
    "cache/a.tmp": "x\n",
    "cache/b.tmp": "x\n",
    "cache/z.tmp": "x\n"
  }
}
```

</details>

#### 20. Ranger les images

**Énoncé :** Déplacez tous les fichiers .jpg du dossier Telechargements vers le dossier Images. Le PDF doit rester dans Telechargements.

**Solution de référence :**

```bash
mv Telechargements/*.jpg Images/
```

**Contrôles validés par la solution :**

- [x] aucun .jpg ne reste dans Telechargements
- [x] tous les .jpg sont dans Images
- [x] cv.pdf est resté dans Telechargements

**Indice :** mv Telechargements/*.jpg Images/

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "Telechargements/famille.jpg": "img",
    "Telechargements/photo1.jpg": "img",
    "Telechargements/plage.jpg": "img",
    "Telechargements/cv.pdf": "pdf",
    "Images/": {}
  }
}
```

</details>

#### 21. Construire une liste

**Énoncé :** Créez le fichier courses.txt qui contient trois lignes, dans cet ordre : ananas, papaye, banane. Astuce : utilisez > puis >>.

**Solution de référence :**

```bash
echo ananas > courses.txt
echo papaye >> courses.txt
echo banane >> courses.txt
```

**Contrôles validés par la solution :**

- [x] courses.txt existe
- [x] il contient exactement 3 lignes
- [x] les lignes sont dans le bon ordre

**Indice :** La première commande utilise >, les suivantes >> pour ne pas écraser.

*Source : `bank.js`.*

#### 22. Sauvegarde de dossier

**Énoncé :** Faites une copie complète du dossier cours (avec ses sous-dossiers) nommée cours_backup.

**Solution de référence :**

```bash
cp -r cours cours_backup
```

**Contrôles validés par la solution :**

- [x] cours/ est intact
- [x] cours_backup existe
- [x] cours_backup contient la même arborescence et les mêmes fichiers

**Indice :** Un dossier se copie avec cp -r.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "cours/algo.txt": "algo 79\n",
    "cours/maths.txt": "maths\n",
    "cours/td/td1.txt": "td1\n"
  }
}
```

</details>

#### 23. Assembler des fichiers

**Énoncé :** Fusionnez partie1.txt puis partie2.txt (dans cet ordre) dans un nouveau fichier complet.txt.

**Solution de référence :**

```bash
cat partie1.txt partie2.txt > complet.txt
```

**Contrôles validés par la solution :**

- [x] complet.txt existe
- [x] contenu = partie1 + partie2
- [x] les fichiers sources sont conservés

**Indice :** cat concatène ; redirigez avec >.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "partie1.txt": "Première partie 5\n",
    "partie2.txt": "Seconde partie 7\n"
  }
}
```

</details>

#### 24. Extrait d'un fichier

**Énoncé :** Le fichier journal.txt contient 8 lignes. Enregistrez ses 3 premières lignes dans un nouveau fichier debut.txt.

**Solution de référence :**

```bash
head -n 3 journal.txt > debut.txt
```

**Contrôles validés par la solution :**

- [x] debut.txt existe
- [x] il contient exactement les 3 premières lignes

**Indice :** head -n 3 fichier > sortie

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "journal.txt": "jour 1 : TP\njour 2 : projet\njour 3 : projet\njour 4 : cours\njour 5 : cours\njour 6 : projet\njour 7 : projet\njour 8 : projet\n"
  }
}
```

</details>

#### 25. Créer un dossier et une note

**Énoncé :** Créez le dossier cours puis le fichier cours/note.txt contenant Linux.

**Solution de référence :**

```bash
mkdir -p cours && echo Linux > cours/note.txt
```

**Contrôles validés par la solution :**

- [x] le dossier est créé
- [x] la note contient Linux

**Indice :** mkdir -p puis une redirection avec >.

*Source : `bank-extra.js`.*

#### 26. Copier et compléter

**Énoncé :** Copiez a.txt dans b.txt puis ajoutez la ligne deux à la fin de b.txt.

**Solution de référence :**

```bash
cp a.txt b.txt && echo deux >> b.txt
```

**Contrôles validés par la solution :**

- [x] la copie existe
- [x] le contenu est complet
- [x] l’original est intact

**Indice :** Utilisez cp puis >>.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "a.txt": "un\n"
  }
}
```

</details>

#### 27. Rechercher des PDF

**Énoncé :** Enregistrez dans pdfs.txt la liste des fichiers PDF du dossier courant et de ses sous-dossiers.

**Solution de référence :**

```bash
find . -name '*.pdf' > pdfs.txt
```

**Contrôles validés par la solution :**

- [x] deux résultats
- [x] le CV et le cours sont trouvés
- [x] notes.txt est exclu

**Indice :** find . -name "*.pdf" avec une redirection.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "cv.pdf": "x",
    "docs/cours.pdf": "x",
    "docs/notes.txt": "x"
  }
}
```

</details>

#### 28. Compiler un rapport

**Énoncé :** Créez rapport.txt en concaténant intro.txt puis conclusion.txt.

**Solution de référence :**

```bash
cat intro.txt conclusion.txt > rapport.txt
```

**Contrôles validés par la solution :**

- [x] le rapport existe
- [x] les deux parties sont dans le bon ordre

**Indice :** cat fichier1 fichier2 > sortie.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "intro.txt": "Bonjour\n",
    "conclusion.txt": "Fin\n"
  }
}
```

</details>

### Commandes

#### 29. Commande

**Énoncé :** Affichez tous les fichiers du dossier courant, y compris les fichiers cachés, au format détaillé (liste longue).

**Commande de référence :**

```bash
ls -la
```

**Variantes acceptées :**

- ` ls -al `
- ` ls -l -a `
- ` ls -a -l `

**Indice :** Deux options : -l et -a.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "a.txt": "x",
    ".secret": "y",
    "docs/": {}
  }
}
```

</details>

#### 30. Commande

**Énoncé :** Affichez les 5 premières lignes du fichier texte.txt.

**Commande de référence :**

```bash
head -n 5 texte.txt
```

**Variantes acceptées :**

- ` head -5 texte.txt `
- ` head -n5 texte.txt `

**Indice :** head -n N fichier

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "texte.txt": "ligne un\nligne deux\nligne trois\nligne quatre\nligne cinq\nligne six\nligne sept\n"
  }
}
```

</details>

#### 31. Commande

**Énoncé :** Affichez les 4 dernières lignes du fichier journal.txt.

**Commande de référence :**

```bash
tail -n 4 journal.txt
```

**Variantes acceptées :**

- ` tail -4 journal.txt `

**Indice :** tail -n N fichier

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "journal.txt": "ligne un\nligne deux\nligne trois\nligne quatre\nligne cinq\nligne six\nligne sept\n"
  }
}
```

</details>

#### 32. Commande

**Énoncé :** Affichez le nombre de mots du fichier poeme.txt (avec le nom du fichier, comme le fait la commande par défaut).

**Commande de référence :**

```bash
wc -w poeme.txt
```

**Indice :** wc -w compte les mots.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "poeme.txt": "Le vent se lève\nil faut tenter de vivre\nla mer immense\n"
  }
}
```

</details>

#### 33. Commande

**Énoncé :** Cherchez tous les fichiers dont le nom se termine par .pdf dans le dossier courant et ses sous-dossiers.

**Commande de référence :**

```bash
find . -name '*.pdf'
```

**Variantes acceptées :**

- ` find . -name "*.pdf" `
- ` find -name "*.pdf" `
- ` find -name '*.pdf' `

**Indice :** find . -name "motif"

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "cv.pdf": "x",
    "docs/cours.pdf": "x",
    "docs/notes.txt": "x",
    "docs/old/livre.pdf": "x"
  }
}
```

</details>

#### 34. Commande

**Énoncé :** Affichez le contenu du fichier menu.txt avec les lignes numérotées.

**Commande de référence :**

```bash
cat -n menu.txt
```

**Variantes acceptées :**

- ` nl menu.txt `

**Indice :** cat -n

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "menu.txt": "riz\nattiéké\nalloco\n"
  }
}
```

</details>

#### 35. Commande

**Énoncé :** Copiez cv.txt vers un nouveau fichier nommé cv_copie.txt.

**Commande de référence :**

```bash
cp cv.txt cv_copie.txt
```

**Indice :** cp source destination

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "cv.txt": "contenu\n"
  }
}
```

</details>

#### 36. Commande

**Énoncé :** Créez les trois fichiers vides f1, f2 et f3 avec UNE seule commande.

**Commande de référence :**

```bash
touch f1 f2 f3
```

**Variantes acceptées :**

- ` touch f{1..3} `
- ` touch f{1,2,3} `

**Indice :** touch accepte plusieurs noms.

*Source : `bank.js`.*

#### 37. Commande

**Énoncé :** Affichez la liste détaillée des fichiers avec leurs tailles en unités lisibles (Ko, Mo…).

**Commande de référence :**

```bash
ls -lh
```

**Variantes acceptées :**

- ` ls -hl `
- ` ls -l -h `
- ` ls -h -l `

**Indice :** -l et -h (human-readable).

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "gros.txt": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "petit.txt": "x"
  }
}
```

</details>

#### 38. Commande

**Énoncé :** Supprimez le dossier vieux ainsi que tout ce qu'il contient.

**Commande de référence :**

```bash
rm -r vieux
```

**Variantes acceptées :**

- ` rm -rf vieux `
- ` rm -R vieux `
- ` rm -fr vieux `

**Indice :** rm avec l'option récursive.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "vieux/a.txt": "a",
    "vieux/sous/b.txt": "b",
    "garde.txt": "g"
  }
}
```

</details>

#### 39. Commande

**Énoncé :** Affichez les trois premières lignes de texte.txt.

**Commande de référence :**

```bash
head -n 3 texte.txt
```

**Variantes acceptées :**

- ` head -3 texte.txt `

**Indice :** head -n 3 fichier.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "texte.txt": "un\ndeux\ntrois\nquatre\n"
  }
}
```

</details>

#### 40. Commande

**Énoncé :** Affichez les deux dernières lignes de journal.txt.

**Commande de référence :**

```bash
tail -n 2 journal.txt
```

**Variantes acceptées :**

- ` tail -2 journal.txt `

**Indice :** tail -n 2 fichier.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "journal.txt": "un\ndeux\ntrois\n"
  }
}
```

</details>

#### 41. Commande

**Énoncé :** Affichez le nombre de mots de poeme.txt.

**Commande de référence :**

```bash
wc -w poeme.txt
```

**Indice :** wc -w.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "poeme.txt": "Le vent se lève\nil faut tenter\n"
  }
}
```

</details>

## Administrateur

### QCM

#### 42. QCM

**Énoncé :** Quelle commande ajoute l'utilisateur luc au système ?

**Choix :**

1. sudo passwd -new luc
2. sudo adduser-del luc
3. sudo groupadd luc
4. ✅ sudo useradd luc

**Bonne réponse :** ` sudo useradd luc ` (choix 4).

**Explication :** useradd crée un compte (il faut les droits root, donc sudo).

*Source : `bank.js`.*

#### 43. QCM

**Énoncé :** Comment ajouter luc au groupe devs SANS le retirer de ses autres groupes ?

**Choix :**

1. sudo usermod -G devs luc
2. ✅ sudo usermod -aG devs luc
3. sudo groupadd devs luc
4. sudo chgrp devs luc

**Bonne réponse :** ` sudo usermod -aG devs luc ` (choix 2).

**Explication :** -a (append) avec -G ajoute le groupe. Sans -a, les autres groupes secondaires sont remplacés.

*Source : `bank.js`.*

#### 44. QCM

**Énoncé :** Quelle commande affiche tous les processus en cours d'exécution ?

**Choix :**

1. ✅ ps aux
2. kill -l
3. top -list
4. ls -p

**Bonne réponse :** ` ps aux ` (choix 1).

**Explication :** ps aux liste tous les processus de tous les utilisateurs.

*Source : `bank.js`.*

#### 45. QCM

**Énoncé :** Quelle commande arrête le processus dont le PID est 4242 ?

**Choix :**

1. ✅ kill 4242
2. rm 4242
3. ps -k 4242
4. stop 4242

**Bonne réponse :** ` kill 4242 ` (choix 1).

**Explication :** kill PID envoie un signal (SIGTERM par défaut) au processus.

*Source : `bank.js`.*

#### 46. QCM

**Énoncé :** À quoi sert la commande sudo ?

**Choix :**

1. Sauvegarder le système
2. ✅ Exécuter une commande avec les droits de l'administrateur (root)
3. Supprimer un utilisateur
4. Lister les fichiers cachés

**Bonne réponse :** ` Exécuter une commande avec les droits de l'administrateur (root) ` (choix 2).

**Explication :** sudo (superuser do) exécute une commande en tant que root, si vous y êtes autorisé.

*Source : `bank.js`.*

#### 47. QCM

**Énoncé :** Quel fichier contient la liste des comptes utilisateurs du système ?

**Choix :**

1. /home/accounts
2. ✅ /etc/passwd
3. /etc/users.txt
4. /var/log/users

**Bonne réponse :** ` /etc/passwd ` (choix 2).

**Explication :** /etc/passwd liste les comptes (login, UID, GID, home, shell). Les mots de passe hachés sont dans /etc/shadow.

*Source : `bank.js`.*

#### 48. QCM

**Énoncé :** Quelle commande affiche l'espace disque libre en format lisible (Go, Mo) ?

**Choix :**

1. ls -s
2. du -x
3. free -d
4. ✅ df -h

**Bonne réponse :** ` df -h ` (choix 4).

**Explication :** df -h montre l'occupation des systèmes de fichiers. du mesure la taille de dossiers.

*Source : `bank.js`.*

#### 49. QCM

**Énoncé :** Quel fichier stocke les mots de passe hachés des utilisateurs ?

**Choix :**

1. ✅ /etc/shadow
2. /var/passwords
3. /etc/passwd
4. /etc/hosts

**Bonne réponse :** ` /etc/shadow ` (choix 1).

**Explication :** /etc/shadow n'est lisible que par root (et le groupe shadow).

*Source : `bank.js`.*

#### 50. QCM

**Énoncé :** Quel est l'UID de l'utilisateur root ?

**Choix :**

1. ✅ 0
2. 1000
3. 500
4. 1

**Bonne réponse :** ` 0 ` (choix 1).

**Explication :** root a toujours l'UID 0. Les utilisateurs normaux commencent généralement à 1000.

*Source : `bank.js`.*

#### 51. QCM

**Énoncé :** Quelle commande crée le groupe equipe ?

**Choix :**

1. sudo chgrp equipe
2. sudo mkdir equipe
3. ✅ sudo groupadd equipe
4. sudo useradd equipe

**Bonne réponse :** ` sudo groupadd equipe ` (choix 3).

**Explication :** groupadd crée un groupe ; chgrp change le groupe d'un fichier.

*Source : `bank.js`.*

#### 52. QCM

**Énoncé :** Que fait systemctl status ssh ?

**Choix :**

1. Supprime SSH
2. Affiche les utilisateurs
3. ✅ Affiche l’état du service SSH
4. Redémarre SSH

**Bonne réponse :** ` Affiche l’état du service SSH ` (choix 3).

**Explication :** systemctl status montre l’état et les messages d’une unité systemd.

*Source : `bank-extra.js`.*

#### 53. QCM

**Énoncé :** Que fait journalctl -u ssh ?

**Choix :**

1. ✅ Affiche les journaux du service SSH
2. Redémarre le réseau
3. Crée un utilisateur SSH
4. Affiche les processus SSH

**Bonne réponse :** ` Affiche les journaux du service SSH ` (choix 1).

**Explication :** journalctl -u filtre les journaux systemd par unité.

*Source : `bank-extra.js`.*

#### 54. QCM

**Énoncé :** Que fait ss -tulpn ?

**Choix :**

1. Affiche l’espace disque
2. Supprime les ports ouverts
3. Affiche les utilisateurs connectés
4. ✅ Affiche les sockets en écoute et les processus associés

**Bonne réponse :** ` Affiche les sockets en écoute et les processus associés ` (choix 4).

**Explication :** ss -tulpn liste les sockets TCP/UDP avec les processus.

*Source : `bank-extra.js`.*

#### 55. QCM

**Énoncé :** Que fait crontab -l ?

**Choix :**

1. Crée une tâche planifiée
2. Affiche les processus
3. ✅ Affiche les tâches planifiées de l’utilisateur
4. Supprime le cron

**Bonne réponse :** ` Affiche les tâches planifiées de l’utilisateur ` (choix 3).

**Explication :** crontab -l liste le crontab de l’utilisateur courant.

*Source : `bank-extra.js`.*

### Tâches

#### 56. Créer un utilisateur

**Énoncé :** En tant qu'administrateur (utilisez sudo), créez l'utilisateur sarah avec son répertoire personnel /home/sarah.

**Solution de référence :**

```bash
sudo useradd -m sarah
```

**Contrôles validés par la solution :**

- [x] sarah figure dans /etc/passwd
- [x] /home/sarah existe
- [x] /home/sarah appartient à sarah

**Indice :** useradd avec l'option -m (make home).

*Source : `bank.js`.*

#### 57. Créer un groupe et y ajouter un utilisateur

**Énoncé :** Créez le groupe rh puis ajoutez-y l'utilisateur existant bob sans le retirer de ses autres groupes (il est déjà dans staff).

**Solution de référence :**

```bash
sudo groupadd rh
sudo usermod -aG rh bob
```

**Contrôles validés par la solution :**

- [x] le groupe rh existe
- [x] bob est membre de rh
- [x] bob est toujours dans staff

**Indice :** groupadd puis usermod -aG groupe utilisateur.

**Prérequis à vérifier (absent de l’export) :** l’utilisateur `bob` et le groupe `staff` doivent exister, avec `bob` membre de `staff`.

*Source : `bank.js`.*

#### 58. Changer de propriétaire

**Énoncé :** Le fichier /srv/site/contact.html appartient à root. Donnez-en la propriété à l'utilisateur www-data.

**Solution de référence :**

```bash
sudo chown www-data /srv/site/contact.html
```

**Contrôles validés par la solution :**

- [x] le propriétaire est www-data
- [x] le fichier existe toujours

**Indice :** sudo chown utilisateur fichier

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "/srv/site/contact.html": "<h1>Site</h1>\n"
  }
}
```

</details>

#### 59. Lancer puis arrêter un processus

**Énoncé :** Lancez sleep 900 en arrière-plan, puis arrêtez ce processus avec kill (trouvez son PID avec ps ou jobs).

**Solution de référence :**

```bash
sleep 900 &
kill %1
```

**Contrôles validés par la solution :**

- [x] sleep a été lancé avec &
- [x] kill a été utilisé
- [x] le processus sleep n'existe plus

**Indice :** sleep N & puis kill %1 ou kill PID.

*Source : `bank.js`.*

#### 60. Lister les comptes

**Énoncé :** Enregistrez la liste des noms de connexion (login) de tous les comptes de /etc/passwd, un par ligne, dans le fichier utilisateurs.txt.

**Solution de référence :**

```bash
cut -d: -f1 /etc/passwd > utilisateurs.txt
```

**Contrôles validés par la solution :**

- [x] utilisateurs.txt existe
- [x] il contient uniquement les logins, un par ligne

**Indice :** Le login est le 1er champ, séparateur :.

*Source : `bank.js`.*

#### 61. Utilisateur avec shell bash

**Énoncé :** Créez l'utilisateur paul avec un répertoire personnel et le shell /bin/bash.

**Solution de référence :**

```bash
sudo useradd -m -s /bin/bash paul
```

**Contrôles validés par la solution :**

- [x] paul existe
- [x] son shell est /bin/bash
- [x] son répertoire personnel existe

**Indice :** Options -m et -s shell.

*Source : `bank.js`.*

#### 62. Supprimer un utilisateur

**Énoncé :** L'utilisateur stagiaire a quitté l'entreprise. Supprimez son compte ET son répertoire personnel.

**Solution de référence :**

```bash
sudo userdel -r stagiaire
```

**Contrôles validés par la solution :**

- [x] stagiaire n'est plus dans /etc/passwd
- [x] /home/stagiaire a été supprimé

**Indice :** userdel -r supprime aussi le home.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "pre": [
    "useradd -m stagiaire"
  ]
}
```

</details>

#### 63. Espace disque

**Énoncé :** Enregistrez l'espace disque affiché par df -h dans le fichier disque.txt.

**Solution de référence :**

```bash
df -h > disque.txt
```

**Contrôles validés par la solution :**

- [x] disque.txt existe
- [x] il contient la sortie de df -h

**Indice :** Redirigez la sortie de la commande avec >.

*Source : `bank.js`.*

#### 64. Photographie des processus

**Énoncé :** Enregistrez la liste de tous les processus (ps aux) dans le fichier procs.txt.

**Solution de référence :**

```bash
ps aux > procs.txt
```

**Contrôles validés par la solution :**

- [x] procs.txt existe
- [x] il contient l'en-tête USER / PID
- [x] il contient la ligne du processus bash

**Indice :** ps aux > procs.txt

*Source : `bank.js`.*

#### 65. Dossier partagé

**Énoncé :** Créez le dossier /srv/echange, donnez-le au groupe devs et réglez ses droits à 770 (propriétaire et groupe : tout, autres : rien). Utilisez sudo.

**Solution de référence :**

```bash
sudo mkdir /srv/echange
sudo chgrp devs /srv/echange
sudo chmod 770 /srv/echange
```

**Contrôles validés par la solution :**

- [x] /srv/echange existe
- [x] son groupe est devs
- [x] ses droits sont 770

**Indice :** Trois commandes : mkdir, chgrp, chmod, toutes avec sudo.

**Prérequis à vérifier (absent de l’export) :** le groupe `devs` doit exister.

*Source : `bank.js`.*

#### 66. Créer un utilisateur et son groupe

**Énoncé :** Créez le groupe projet, l’utilisateur luc avec son dossier personnel, puis ajoutez luc au groupe projet.

**Solution de référence :**

```bash
sudo groupadd projet && sudo useradd -m luc && sudo usermod -aG projet luc
```

**Contrôles validés par la solution :**

- [x] l’utilisateur existe
- [x] le groupe existe
- [x] luc appartient à projet

**Indice :** groupadd, useradd -m puis usermod -aG.

*Source : `bank-extra.js`.*

#### 67. Copier un fichier système

**Énoncé :** Copiez /etc/hostname dans /tmp/hostname.txt avec les droits administrateur.

**Solution de référence :**

```bash
sudo cp /etc/hostname /tmp/hostname.txt
```

**Contrôles validés par la solution :**

- [x] la copie existe
- [x] le contenu est correct

**Indice :** sudo cp source destination.

*Source : `bank-extra.js`.*

#### 68. Garder les deux dernières lignes du journal

**Énoncé :** Enregistrez les deux dernières lignes de /var/log/syslog dans /tmp/derniers.txt avec sudo.

**Solution de référence :**

```bash
sudo tail -n 2 /var/log/syslog > /tmp/derniers.txt
```

**Contrôles validés par la solution :**

- [x] le fichier existe
- [x] deux lignes sont enregistrées

**Indice :** sudo tail -n 2 fichier > sortie.

**Prérequis à vérifier (absent de l’export) :** `/var/log/syslog` doit exister et contenir au moins 2 lignes.

*Source : `bank-extra.js`.*

### Commandes

#### 69. Commande

**Énoncé :** Affichez le nom de l'utilisateur actuellement connecté.

**Commande de référence :**

```bash
whoami
```

**Variantes acceptées :**

- ` echo $USER `
- ` id -un `

**Indice :** Une commande de 6 lettres : « who am i » collé.

*Source : `bank.js`.*

#### 70. Commande

**Énoncé :** Affichez votre UID, votre GID et la liste de vos groupes en une seule commande.

**Commande de référence :**

```bash
id
```

**Indice :** id

*Source : `bank.js`.*

#### 71. Commande

**Énoncé :** Créez l'utilisateur ibrahim avec son répertoire personnel (en administrateur).

**Commande de référence :**

```bash
sudo useradd -m ibrahim
```

**Variantes acceptées :**

- ` sudo useradd ibrahim -m `

**Indice :** sudo useradd -m nom

*Source : `bank.js`.*

#### 72. Commande

**Énoncé :** Ajoutez l'utilisateur existant alice au groupe compta sans le retirer de ses autres groupes (en administrateur).

**Commande de référence :**

```bash
sudo usermod -aG compta alice
```

**Variantes acceptées :**

- ` sudo usermod -a -G compta alice `
- ` sudo usermod -G compta -a alice `

**Indice :** usermod -aG groupe utilisateur

**Prérequis à vérifier (absent de l’export) :** l’utilisateur `alice` et le groupe `compta` doivent exister.

*Source : `bank.js`.*

#### 73. Commande

**Énoncé :** Affichez l'espace disque de chaque partition dans un format lisible par un humain.

**Commande de référence :**

```bash
df -h
```

**Indice :** df -h

*Source : `bank.js`.*

#### 74. Commande

**Énoncé :** Affichez la liste détaillée de tous les processus de tous les utilisateurs (style BSD).

**Commande de référence :**

```bash
ps aux
```

**Indice :** ps aux

*Source : `bank.js`.*

#### 75. Commande

**Énoncé :** Un processus sleep 500 tourne avec le PID 3374. Arrêtez-le.

**Commande de référence :**

```bash
kill 3374
```

**Variantes acceptées :**

- ` kill -9 3374 `
- ` kill -15 3374 `
- ` kill -TERM 3374 `
- ` kill -KILL 3374 `

**Indice :** kill PID

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "procs": [
    {
      "pid": 3374,
      "user": "etudiant",
      "cmd": "sleep 500"
    }
  ]
}
```

</details>

#### 76. Commande

**Énoncé :** Affichez les 3 dernières lignes du journal système /var/log/syslog (réservé à root : utilisez sudo).

**Commande de référence :**

```bash
sudo tail -n 3 /var/log/syslog
```

**Variantes acceptées :**

- ` sudo tail -3 /var/log/syslog `

**Indice :** Le fichier n'est lisible que par root.

**Prérequis à vérifier (absent de l’export) :** `/var/log/syslog` doit exister, contenir au moins 3 lignes et n’être lisible que par root.

*Source : `bank.js`.*

#### 77. Commande

**Énoncé :** Affichez le contenu du fichier des mots de passe hachés /etc/shadow (en administrateur).

**Commande de référence :**

```bash
sudo cat /etc/shadow
```

**Indice :** Lecture réservée à root.

*Source : `bank.js`.*

#### 78. Commande

**Énoncé :** Affichez l'espace occupé par le dossier donnees en un seul total, en format lisible.

**Commande de référence :**

```bash
du -sh donnees
```

**Variantes acceptées :**

- ` du -hs donnees `
- ` du -h -s donnees `
- ` du -s -h donnees `

**Indice :** du -sh

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "donnees/a.bin": "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "donnees/b.bin": "yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy",
    "donnees/sous/c.bin": "z"
  }
}
```

</details>

#### 79. Commande

**Énoncé :** Affichez le nom de l’utilisateur courant.

**Commande de référence :**

```bash
whoami
```

**Variantes acceptées :**

- ` echo $USER `
- ` id -un `

**Indice :** whoami.

*Source : `bank-extra.js`.*

#### 80. Commande

**Énoncé :** Affichez votre UID, votre GID et vos groupes.

**Commande de référence :**

```bash
id
```

**Indice :** id.

*Source : `bank-extra.js`.*

#### 81. Commande

**Énoncé :** Affichez l’espace disque des points de montage de façon lisible.

**Commande de référence :**

```bash
df -h
```

**Indice :** df -h.

*Source : `bank-extra.js`.*

## Droit (permissions)

### QCM

#### 82. QCM

**Énoncé :** Que signifie le droit octal chmod 640 ?

**Choix :**

1. rw-r--r--
2. rwx--x--x
3. rw-------
4. ✅ rw-r-----

**Bonne réponse :** ` rw-r----- ` (choix 4).

**Explication :** Chaque chiffre = r(4)+w(2)+x(1). 640 donne rw-r----- (propriétaire / groupe / autres).

*Source : `bank.js`.*

#### 83. QCM

**Énoncé :** Quelle valeur octale correspond aux droits rwxr----- ?

**Choix :**

1. 644
2. 777
3. ✅ 740
4. 750

**Bonne réponse :** ` 740 ` (choix 3).

**Explication :** r=4, w=2, x=1 : on additionne par groupe de trois. rwxr----- = 740.

*Source : `bank.js`.*

#### 84. QCM

**Énoncé :** Dans -rwxr-x---, que peut faire le groupe propriétaire ?

**Choix :**

1. Uniquement lire
2. Lire, écrire et exécuter
3. ✅ Lire et exécuter, mais pas modifier
4. Rien du tout

**Bonne réponse :** ` Lire et exécuter, mais pas modifier ` (choix 3).

**Explication :** Les trois caractères du milieu sont r-x : lecture et exécution. Les autres (---) n'ont aucun droit.

*Source : `bank.js`.*

#### 85. QCM

**Énoncé :** Que fait chmod u+x script.sh ?

**Choix :**

1. Change le propriétaire du fichier
2. Retire le droit d'écriture au groupe
3. ✅ Ajoute le droit d'exécution au propriétaire
4. Ajoute le droit d'exécution à tout le monde

**Bonne réponse :** ` Ajoute le droit d'exécution au propriétaire ` (choix 3).

**Explication :** u = user (propriétaire), g = groupe, o = autres, a = tous.

*Source : `bank.js`.*

#### 86. QCM

**Énoncé :** Quelle commande change le propriétaire du fichier data.txt pour alice ?

**Choix :**

1. chgrp alice data.txt
2. usermod alice data.txt
3. chmod alice data.txt
4. ✅ sudo chown alice data.txt

**Bonne réponse :** ` sudo chown alice data.txt ` (choix 4).

**Explication :** chown change le propriétaire (réservé à root) ; chgrp change le groupe ; chmod change les droits.

*Source : `bank.js`.*

#### 87. QCM

**Énoncé :** Avec un umask 022, quels droits aura un nouveau fichier créé avec touch ?

**Choix :**

1. 600 (rw-------)
2. 666 (rw-rw-rw-)
3. ✅ 644 (rw-r--r--)
4. 755 (rwxr-xr-x)

**Bonne réponse :** ` 644 (rw-r--r--) ` (choix 3).

**Explication :** Un fichier part de 666 ; on retire le umask 022 → 644. Un dossier part de 777 → 755.

*Source : `bank.js`.*

#### 88. QCM

**Énoncé :** Que permet le droit x sur un répertoire ?

**Choix :**

1. ✅ D'y entrer (cd) et d'accéder à son contenu
2. De lister uniquement les fichiers cachés
3. D'exécuter le dossier comme un programme
4. De le supprimer

**Bonne réponse :** ` D'y entrer (cd) et d'accéder à son contenu ` (choix 1).

**Explication :** Sur un dossier, r = lister, w = créer/supprimer des entrées, x = traverser (cd).

*Source : `bank.js`.*

#### 89. QCM

**Énoncé :** Que fait chmod 600 secret.txt ?

**Choix :**

1. Seul le propriétaire peut l'exécuter
2. Le groupe peut lire et écrire
3. Tout le monde peut lire le fichier
4. ✅ Seul le propriétaire peut lire et écrire le fichier

**Bonne réponse :** ` Seul le propriétaire peut lire et écrire le fichier ` (choix 4).

**Explication :** 600 = rw------- : lecture/écriture pour le propriétaire, rien pour les autres.

*Source : `bank.js`.*

#### 90. QCM

**Énoncé :** Dans la sortie de ls -l, que signifie la lettre d en première position ?

**Choix :**

1. L'élément est en lecture seule (disabled)
2. L'élément est supprimé (deleted)
3. L'élément est un fichier de données
4. ✅ L'élément est un répertoire

**Bonne réponse :** ` L'élément est un répertoire ` (choix 4).

**Explication :** Le premier caractère indique le type : - fichier, d dossier, l lien.

*Source : `bank.js`.*

#### 91. QCM

**Énoncé :** Quelle commande change le groupe propriétaire de projet.txt en devs ?

**Choix :**

1. sudo chown projet.txt devs
2. ✅ sudo chgrp devs projet.txt
3. groupmod devs projet.txt
4. chmod devs projet.txt

**Bonne réponse :** ` sudo chgrp devs projet.txt ` (choix 2).

**Explication :** chgrp groupe fichier ; on peut aussi écrire chown :devs fichier.

*Source : `bank.js`.*

#### 92. QCM

**Énoncé :** Que signifie chmod 640 ?

**Choix :**

1. rw-------
2. rwxr-x---
3. ✅ rw-r-----
4. rw-r--r--

**Bonne réponse :** ` rw-r----- ` (choix 3).

**Explication :** 6 = rw- pour le propriétaire, 4 = r-- pour le groupe, 0 = aucun droit pour les autres.

*Source : `bank-extra.js`.*

#### 93. QCM

**Énoncé :** Que fait chmod -R 755 site ?

**Choix :**

1. ✅ Applique 755 récursivement au dossier et à son contenu
2. Change le propriétaire
3. Applique 755 uniquement au dossier
4. Supprime le dossier

**Bonne réponse :** ` Applique 755 récursivement au dossier et à son contenu ` (choix 1).

**Explication :** L’option -R applique la commande récursivement.

*Source : `bank-extra.js`.*

#### 94. QCM

**Énoncé :** Que règle umask 027 ?

**Choix :**

1. ✅ Le masque de création des fichiers et dossiers
2. Les permissions d’un fichier existant
3. Le shell par défaut
4. Le propriétaire courant

**Bonne réponse :** ` Le masque de création des fichiers et dossiers ` (choix 1).

**Explication :** umask définit les droits retirés lors de la création.

*Source : `bank-extra.js`.*

### Tâches

#### 95. Droits 755

**Énoncé :** Donnez au fichier sauvegarde.sh les droits 755 (rwxr-xr-x).

**Solution de référence :**

```bash
chmod 755 sauvegarde.sh
```

**Contrôles validés par la solution :**

- [x] les droits sont rwxr-xr-x (755)

**Indice :** chmod 755 fichier

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "sauvegarde.sh": {
      "c": "#!/bin/bash\necho ok\n",
      "m": 420
    }
  }
}
```

</details>

#### 96. Fichier privé

**Énoncé :** Faites en sorte que seul vous (le propriétaire) puissiez lire et modifier mdp.txt : aucun droit pour le groupe ni pour les autres.

**Solution de référence :**

```bash
chmod 600 mdp.txt
```

**Contrôles validés par la solution :**

- [x] les droits sont rw------- (600)

**Indice :** rw- pour le propriétaire = 6, --- = 0.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "mdp.txt": {
      "c": "confidentiel\n",
      "m": 436
    }
  }
}
```

</details>

#### 97. Retirer l'écriture

**Énoncé :** Le fichier donnees.txt est modifiable par tout le monde (666). Retirez le droit d'écriture au groupe et aux autres, sans toucher aux autres droits.

**Solution de référence :**

```bash
chmod go-w donnees.txt
```

**Contrôles validés par la solution :**

- [x] les droits sont rw-r--r-- (644)

**Indice :** Mode symbolique : go-w.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "donnees.txt": {
      "c": "x\n",
      "m": 438
    }
  }
}
```

</details>

#### 98. Lecture pour tous

**Énoncé :** Les fichiers du dossier partage (et de ses sous-dossiers) sont illisibles pour les autres (mode 640 ; les dossiers sont en 755). Ajoutez la lecture (r) pour les « autres » sur tout le contenu du dossier partage en une seule commande.

**Solution de référence :**

```bash
chmod -R o+r partage
```

**Contrôles validés par la solution :**

- [x] a.txt lisible par les autres
- [x] b.txt lisible par les autres
- [x] sous/c.txt lisible par les autres
- [x] aucun autre droit n'a été modifié (a.txt = 644)

**Variantes acceptées :**

- ` chmod -R o+rX partage `

**Indice :** Option récursive -R et mode o+r.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "partage/a.txt": {
      "c": "a",
      "m": 416
    },
    "partage/b.txt": {
      "c": "b",
      "m": 416
    },
    "partage/sous/c.txt": {
      "c": "c",
      "m": 416
    }
  }
}
```

</details>

#### 99. Changer le propriétaire

**Énoncé :** Le fichier devoir.txt vous appartient. Transférez-en la propriété à l'utilisateur alice (avec sudo).

**Solution de référence :**

```bash
sudo chown alice devoir.txt
```

**Contrôles validés par la solution :**

- [x] le propriétaire est alice

**Indice :** sudo chown alice fichier

**Prérequis à vérifier (absent de l’export) :** l’utilisateur `alice` doit exister.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "devoir.txt": "contenu\n"
  }
}
```

</details>

#### 100. Changer le groupe

**Énoncé :** Changez le groupe propriétaire du fichier specs.txt pour devs. Le propriétaire doit rester inchangé.

**Solution de référence :**

```bash
sudo chgrp devs specs.txt
```

**Contrôles validés par la solution :**

- [x] le groupe est devs
- [x] le propriétaire est toujours etudiant

**Indice :** chgrp (ou chown :groupe).

**Prérequis à vérifier (absent de l’export) :** le groupe `devs` doit exister.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "specs.txt": "x\n"
  }
}
```

</details>

#### 101. Propriétaire et groupe

**Énoncé :** En une seule commande, donnez le fichier compte-rendu.txt à l'utilisateur bob et au groupe devs.

**Solution de référence :**

```bash
sudo chown bob:devs compte-rendu.txt
```

**Contrôles validés par la solution :**

- [x] propriétaire = bob
- [x] groupe = devs
- [x] une seule commande chown a été utilisée avec user:groupe

**Indice :** Syntaxe chown utilisateur:groupe fichier.

**Prérequis à vérifier (absent de l’export) :** l’utilisateur `bob` et le groupe `devs` doivent exister.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "compte-rendu.txt": "x\n"
  }
}
```

</details>

#### 102. umask

**Énoncé :** Réglez le umask sur 077, puis créez le fichier vide prive.txt et le dossier prive. Leurs droits devront être 600 et 700.

**Solution de référence :**

```bash
umask 077
touch prive.txt
mkdir prive
```

**Contrôles validés par la solution :**

- [x] umask 077 a été utilisé
- [x] prive.txt a les droits 600
- [x] le dossier prive a les droits 700

**Indice :** Le umask retire des droits aux nouveaux éléments : 666 et 777 moins 077.

*Source : `bank.js`.*

#### 103. Lecture seule pour tous

**Énoncé :** Rendez le fichier lecture.txt accessible en lecture seule pour tout le monde (r--r--r--).

**Solution de référence :**

```bash
chmod 444 lecture.txt
```

**Contrôles validés par la solution :**

- [x] les droits sont 444

**Indice :** r seul = 4 pour chacun.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "lecture.txt": {
      "c": "x\n",
      "m": 436
    }
  }
}
```

</details>

#### 104. Exécuter un script

**Énoncé :** Le script hello.sh n'est pas exécutable. Donnez-lui les droits 700 (exécution réservée au propriétaire) puis lancez-le avec ./hello.sh.

**Solution de référence :**

```bash
chmod 700 hello.sh
./hello.sh
```

**Contrôles validés par la solution :**

- [x] hello.sh a les droits 700
- [x] hello.sh a été lancé avec ./hello.sh

**Indice :** chmod 700 puis ./hello.sh.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "hello.sh": {
      "c": "#!/bin/bash\necho \"Salut\"\n",
      "m": 420
    }
  }
}
```

</details>

#### 105. Droits de groupe

**Énoncé :** Dans le dossier docs, le fichier plan.txt (640) doit pouvoir être modifié par son groupe : ajoutez le droit d'écriture au groupe (sans changer le reste).

**Solution de référence :**

```bash
chmod g+w docs/plan.txt
```

**Contrôles validés par la solution :**

- [x] les droits sont rw-rw---- (660)

**Indice :** g+w

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "docs/plan.txt": {
      "c": "plan\n",
      "m": 416
    }
  }
}
```

</details>

#### 106. Protéger un secret

**Énoncé :** Le fichier secret.txt est en 644. Donnez-lui le mode 600.

**Solution de référence :**

```bash
chmod 600 secret.txt
```

**Contrôles validés par la solution :**

- [x] le mode est 600

**Indice :** chmod 600 secret.txt.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "secret.txt": {
      "c": "secret\n",
      "m": 420
    }
  }
}
```

</details>

#### 107. Changer le groupe d’un projet

**Énoncé :** Donnez le groupe devs au fichier projet.txt avec sudo.

**Solution de référence :**

```bash
sudo chgrp devs projet.txt
```

**Contrôles validés par la solution :**

- [x] le groupe est devs

**Indice :** sudo chgrp groupe fichier.

**Prérequis à vérifier (absent de l’export) :** le groupe `devs` doit exister.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "projet.txt": "x"
  }
}
```

</details>

#### 108. Appliquer des droits récursivement

**Énoncé :** Donnez le mode 755 au dossier site et à tout son contenu.

**Solution de référence :**

```bash
chmod -R 755 site
```

**Contrôles validés par la solution :**

- [x] le dossier est en 755
- [x] le fichier est en 755
- [x] le sous-dossier est en 755

**Indice :** chmod -R 755 site.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "site/index.html": {
      "c": "x",
      "m": 384
    },
    "site/css/": {
      "m": 448
    },
    "site/": {
      "m": 448
    }
  }
}
```

</details>

### Commandes

#### 109. Commande

**Énoncé :** Donnez tous les droits (lecture, écriture, exécution) à tout le monde sur le fichier script.sh.

**Commande de référence :**

```bash
chmod 777 script.sh
```

**Variantes acceptées :**

- ` chmod a+rwx script.sh `
- ` chmod ugo+rwx script.sh `
- ` chmod a=rwx script.sh `

**Indice :** En octal : 7 pour chaque catégorie.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "script.sh": {
      "c": "x",
      "m": 420
    }
  }
}
```

</details>

#### 110. Commande

**Énoncé :** Le fichier outil.sh est en rwxr-xr-x. Retirez uniquement le droit d'exécution du propriétaire.

**Commande de référence :**

```bash
chmod u-x outil.sh
```

**Variantes acceptées :**

- ` chmod 655 outil.sh `

**Indice :** Mode symbolique u-x.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "outil.sh": {
      "c": "x",
      "m": 493
    }
  }
}
```

</details>

#### 111. Commande

**Énoncé :** Rendez le fichier run.sh exécutable (il est actuellement en 644).

**Commande de référence :**

```bash
chmod +x run.sh
```

**Variantes acceptées :**

- ` chmod a+x run.sh `
- ` chmod 755 run.sh `
- ` chmod ugo+x run.sh `
- ` chmod u+x run.sh `

**Indice :** chmod +x

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "run.sh": {
      "c": "x",
      "m": 420
    }
  }
}
```

</details>

#### 112. Commande

**Énoncé :** Donnez au fichier budget.txt les droits rw-r-----.

**Commande de référence :**

```bash
chmod 640 budget.txt
```

**Variantes acceptées :**

- ` chmod u=rw,g=r,o= budget.txt `

**Indice :** rw- = 6, r-- = 4, --- = 0.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "budget.txt": {
      "c": "x",
      "m": 511
    }
  }
}
```

</details>

#### 113. Commande

**Énoncé :** Faites de bob le propriétaire du fichier projet.txt (en administrateur).

**Commande de référence :**

```bash
sudo chown bob projet.txt
```

**Indice :** sudo chown

**Prérequis à vérifier (absent de l’export) :** l’utilisateur `bob` doit exister.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "projet.txt": "x"
  }
}
```

</details>

#### 114. Commande

**Énoncé :** Changez le groupe propriétaire de rapport.txt pour staff (en administrateur).

**Commande de référence :**

```bash
sudo chgrp staff rapport.txt
```

**Variantes acceptées :**

- ` sudo chown :staff rapport.txt `
- ` sudo chown etudiant:staff rapport.txt `

**Indice :** chgrp groupe fichier

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "rapport.txt": "x"
  }
}
```

</details>

#### 115. Commande

**Énoncé :** Donnez les droits 755 au dossier site et à tout son contenu (sous-dossiers et fichiers).

**Commande de référence :**

```bash
chmod -R 755 site
```

**Variantes acceptées :**

- ` chmod 755 -R site `
- ` chmod -R a=rwx,go-w site `

**Indice :** Option -R.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "site/index.html": {
      "c": "x",
      "m": 384
    },
    "site/css/style.css": {
      "c": "x",
      "m": 384
    },
    "site/css/": {
      "m": 448
    },
    "site/": {
      "m": 448
    }
  }
}
```

</details>

#### 116. Commande

**Énoncé :** Ajoutez le droit d'écriture pour le groupe sur le fichier equipe.txt.

**Commande de référence :**

```bash
chmod g+w equipe.txt
```

**Variantes acceptées :**

- ` chmod 664 equipe.txt `

**Indice :** g+w

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "equipe.txt": {
      "c": "x",
      "m": 420
    }
  }
}
```

</details>

#### 117. Commande

**Énoncé :** Affichez les permissions (droits, propriétaire, groupe, taille) des fichiers du dossier courant en liste détaillée.

**Commande de référence :**

```bash
ls -l
```

**Variantes acceptées :**

- ` ls -l . `
- ` ls -l * `

**Indice :** ls -l

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "a.txt": {
      "c": "abc",
      "m": 416
    },
    "b.sh": {
      "c": "x",
      "m": 493
    }
  }
}
```

</details>

#### 118. Commande

**Énoncé :** Réglez le masque de création de fichiers (umask) sur 027.

**Commande de référence :**

```bash
umask 027
```

**Indice :** umask valeur

*Source : `bank.js`.*

#### 119. Commande

**Énoncé :** Donnez le mode 750 au fichier script.sh.

**Commande de référence :**

```bash
chmod 750 script.sh
```

**Variantes acceptées :**

- ` chmod u=rwx,g=rx,o= script.sh `

**Indice :** chmod 750.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "script.sh": {
      "c": "x",
      "m": 420
    }
  }
}
```

</details>

#### 120. Commande

**Énoncé :** Retirez uniquement le droit d’exécution du propriétaire de outil.sh.

**Commande de référence :**

```bash
chmod u-x outil.sh
```

**Variantes acceptées :**

- ` chmod 655 outil.sh `

**Indice :** chmod u-x.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "outil.sh": {
      "c": "x",
      "m": 493
    }
  }
}
```

</details>

#### 121. Commande

**Énoncé :** Affichez les permissions détaillées des fichiers du dossier courant.

**Commande de référence :**

```bash
ls -l
```

**Variantes acceptées :**

- ` ls -l . `

**Indice :** ls -l.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "a.txt": {
      "c": "abc",
      "m": 416
    },
    "b.sh": {
      "c": "x",
      "m": 493
    }
  }
}
```

</details>

## Script

### QCM

#### 122. QCM

**Énoncé :** Quelle est la première ligne (shebang) d'un script bash ?

**Choix :**

1. #bash
2. !#/bin/sh/run
3. ✅ #!/bin/bash
4. //bin/bash

**Bonne réponse :** ` #!/bin/bash ` (choix 3).

**Explication :** Le shebang #! suivi du chemin de l'interpréteur indique quel programme exécutera le script.

*Source : `bank.js`.*

#### 123. QCM

**Énoncé :** Dans un script, que contient $1 ?

**Choix :**

1. Le code de retour de la dernière commande
2. Le nombre d'arguments
3. Le nom du script
4. ✅ Le premier argument passé au script

**Bonne réponse :** ` Le premier argument passé au script ` (choix 4).

**Explication :** $0 = nom du script, $1 = 1er argument, $# = nombre d'arguments, $? = code retour.

*Source : `bank.js`.*

#### 124. QCM

**Énoncé :** Que contient la variable $# dans un script ?

**Choix :**

1. ✅ Le nombre d'arguments reçus
2. La liste des fichiers du dossier
3. Le PID du script
4. Le code de retour précédent

**Bonne réponse :** ` Le nombre d'arguments reçus ` (choix 1).

**Explication :** $# donne le nombre d'arguments ; $@ la liste de tous les arguments.

*Source : `bank.js`.*

#### 125. QCM

**Énoncé :** Que contient $? juste après l'exécution d'une commande ?

**Choix :**

1. Le nombre de lignes affichées
2. Sa sortie standard
3. ✅ Son code de retour (0 = succès)
4. Son PID

**Bonne réponse :** ` Son code de retour (0 = succès) ` (choix 3).

**Explication :** Par convention, 0 signifie succès ; toute autre valeur signale une erreur.

*Source : `bank.js`.*

#### 126. QCM

**Énoncé :** Comment rendre backup.sh exécutable puis le lancer ?

**Choix :**

1. ✅ chmod +x backup.sh puis ./backup.sh
2. exec backup.sh puis run backup.sh
3. chown +x backup.sh puis backup.sh
4. chmod 444 backup.sh puis ./backup.sh

**Bonne réponse :** ` chmod +x backup.sh puis ./backup.sh ` (choix 1).

**Explication :** On ajoute le droit x avec chmod, puis on l'appelle avec son chemin (./) car le dossier courant n'est pas dans le PATH.

*Source : `bank.js`.*

#### 127. QCM

**Énoncé :** Quelle commande permet de lire une valeur saisie au clavier dans la variable nom ?

**Choix :**

1. ✅ read nom
2. input nom
3. echo < nom
4. scan nom

**Bonne réponse :** ` read nom ` (choix 1).

**Explication :** read nom attend une ligne au clavier et la stocke dans nom.

*Source : `bank.js`.*

#### 128. QCM

**Énoncé :** Quelle affectation de variable est correcte en bash ?

**Choix :**

1. ✅ prenom=Awa
2. prenom = Awa
3. $prenom=Awa
4. set prenom Awa

**Bonne réponse :** ` prenom=Awa ` (choix 1).

**Explication :** Pas d'espaces autour du =, et pas de $ lors de l'affectation (seulement pour lire la valeur).

*Source : `bank.js`.*

#### 129. QCM

**Énoncé :** Quel mot-clé termine un bloc if en bash ?

**Choix :**

1. done
2. ✅ fi
3. endif
4. end

**Bonne réponse :** ` fi ` (choix 2).

**Explication :** if … then … fi. Les boucles se terminent avec done.

*Source : `bank.js`.*

#### 130. QCM

**Énoncé :** Que fait fichiers=$(ls | wc -l) ?

**Choix :**

1. ✅ Stocke dans la variable le résultat de la commande
2. Crée un fichier nommé fichiers
3. Exécute ls en arrière-plan
4. Affiche la valeur de ls à l'écran

**Bonne réponse :** ` Stocke dans la variable le résultat de la commande ` (choix 1).

**Explication :** $( … ) est la substitution de commande : la sortie remplace l'expression.

*Source : `bank.js`.*

#### 131. QCM

**Énoncé :** Que va afficher echo $(( 4 + 3 )) ?

**Choix :**

1. 14
2. 11
3. 17
4. ✅ 7

**Bonne réponse :** ` 7 ` (choix 4).

**Explication :** $(( )) calcule une expression arithmétique entière : 4 + 3 = 7.

*Source : `bank.js`.*

#### 132. QCM

**Énoncé :** Que contient $0 dans un script Bash ?

**Choix :**

1. ✅ Le nom du script
2. Le premier argument
3. Le code de retour
4. Le nombre d’arguments

**Bonne réponse :** ` Le nom du script ` (choix 1).

**Explication :** $0 est le nom du script ; $1 est son premier argument.

*Source : `bank-extra.js`.*

#### 133. QCM

**Énoncé :** Que fait for f in *.txt; do … done ?

**Choix :**

1. Crée un fichier texte
2. Supprime les doublons
3. Exécute une seule commande
4. ✅ Parcourt les fichiers correspondant au motif

**Bonne réponse :** ` Parcourt les fichiers correspondant au motif ` (choix 4).

**Explication :** La boucle for itère sur les fichiers correspondant à *.txt.

*Source : `bank-extra.js`.*

#### 134. QCM

**Énoncé :** Que fait export NOM=Alice ?

**Choix :**

1. ✅ Exporte la variable NOM dans l’environnement
2. Supprime la variable
3. Affiche la date
4. Crée un fichier NOM

**Bonne réponse :** ` Exporte la variable NOM dans l’environnement ` (choix 1).

**Explication :** export rend la variable disponible pour les processus enfants.

*Source : `bank-extra.js`.*

### Tâches

#### 135. Script : bonjour

**Énoncé :** Écrivez le script bonjour.sh (avec nano bonjour.sh) qui affiche Bonjour, NOM ! où NOM est le premier argument. Rendez-le exécutable.

**Fichiers à créer :**

**bonjour.sh**

```bash
#!/bin/bash
echo "Bonjour, $1 !"

```

**Solution de référence :**

```bash
chmod +x bonjour.sh
```

**Contrôles validés par la solution :**

- [x] le fichier bonjour.sh existe
- [x] bonjour.sh est exécutable (chmod +x)
- [x] bonjour.sh Awa → affiche « Bonjour, Awa ! »
- [x] bonjour.sh Koffi → affiche « Bonjour, Koffi ! »

**Indice :** Utilisez $1 dans un echo.

*Source : `bank.js`.*

#### 136. Script : somme

**Énoncé :** Écrivez somme.sh qui affiche la somme de ses deux arguments (ex. ./somme.sh 3 4 affiche 7). Rendez-le exécutable.

**Fichiers à créer :**

**somme.sh**

```bash
#!/bin/bash
echo $(( $1 + $2 ))

```

**Solution de référence :**

```bash
chmod +x somme.sh
```

**Contrôles validés par la solution :**

- [x] le fichier somme.sh existe
- [x] somme.sh est exécutable (chmod +x)
- [x] somme.sh 3 4 → affiche « 7 »
- [x] somme.sh 10 25 → affiche « 35 »
- [x] somme.sh -2 5 → affiche « 3 »

**Indice :** Arithmétique : $(( $1 + $2 )).

*Source : `bank.js`.*

#### 137. Script : compter

**Énoncé :** Écrivez compte.sh qui affiche les nombres de 1 jusqu'à N (son premier argument), un par ligne. Rendez-le exécutable.

**Fichiers à créer :**

**compte.sh**

```bash
#!/bin/bash
for i in $(seq 1 $1); do
  echo $i
done

```

**Solution de référence :**

```bash
chmod +x compte.sh
```

**Contrôles validés par la solution :**

- [x] le fichier compte.sh existe
- [x] compte.sh est exécutable (chmod +x)
- [x] compte.sh 3 → affiche « 1 ↵ 2 ↵ 3 »
- [x] compte.sh 5 → affiche « 1 ↵ 2 ↵ 3 ↵ 4 ↵ 5 »

**Indice :** Une boucle for i in $(seq 1 $1) ou un while.

*Source : `bank.js`.*

#### 138. Script : le fichier existe-t-il ?

**Énoncé :** Écrivez existe.sh qui reçoit un nom de fichier en argument et affiche existe s'il existe dans le dossier courant, sinon absent. Rendez-le exécutable.

**Fichiers à créer :**

**existe.sh**

```bash
#!/bin/bash
if [ -f "$1" ]; then
  echo existe
else
  echo absent
fi

```

**Solution de référence :**

```bash
chmod +x existe.sh
```

**Contrôles validés par la solution :**

- [x] le fichier existe.sh existe
- [x] existe.sh est exécutable (chmod +x)
- [x] existe.sh a.txt → affiche « existe »
- [x] existe.sh zzz.txt → affiche « absent »

**Indice :** Test [ -f "$1" ] avec if … then … else … fi.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "a.txt": "x\n"
  }
}
```

</details>

#### 139. Script : pair ou impair

**Énoncé :** Écrivez parite.sh qui affiche pair ou impair selon son premier argument (un entier). Rendez-le exécutable.

**Fichiers à créer :**

**parite.sh**

```bash
#!/bin/bash
if [ $(( $1 % 2 )) -eq 0 ]; then
  echo pair
else
  echo impair
fi

```

**Solution de référence :**

```bash
chmod +x parite.sh
```

**Contrôles validés par la solution :**

- [x] le fichier parite.sh existe
- [x] parite.sh est exécutable (chmod +x)
- [x] parite.sh 4 → affiche « pair »
- [x] parite.sh 7 → affiche « impair »
- [x] parite.sh 10 → affiche « pair »

**Indice :** Le reste de la division : $(( $1 % 2 )).

*Source : `bank.js`.*

#### 140. Script : compter les lignes

**Énoncé :** Le fichier liste.txt existe. Écrivez lignes.sh qui affiche UNIQUEMENT le nombre de lignes du fichier donné en argument (pas son nom). Rendez-le exécutable.

**Fichiers à créer :**

**lignes.sh**

```bash
#!/bin/bash
wc -l < "$1"

```

**Solution de référence :**

```bash
chmod +x lignes.sh
```

**Contrôles validés par la solution :**

- [x] le fichier lignes.sh existe
- [x] lignes.sh est exécutable (chmod +x)
- [x] lignes.sh liste.txt → affiche « 7 »

**Indice :** wc -l < fichier n'affiche pas le nom.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "liste.txt": "ligne 0\nligne 1\nligne 2\nligne 3\nligne 4\nligne 5\nligne 6\n"
  }
}
```

</details>

#### 141. Script : nombre d'arguments

**Énoncé :** Écrivez args.sh qui affiche Nombre d'arguments : N (N = nombre d'arguments reçus). Rendez-le exécutable.

**Fichiers à créer :**

**args.sh**

```bash
#!/bin/bash
echo "Nombre d'arguments : $#"

```

**Solution de référence :**

```bash
chmod +x args.sh
```

**Contrôles validés par la solution :**

- [x] le fichier args.sh existe
- [x] args.sh est exécutable (chmod +x)
- [x] args.sh  → affiche « Nombre d'arguments : 0 »
- [x] args.sh a b c → affiche « Nombre d'arguments : 3 »

**Indice :** $# contient le nombre d'arguments.

*Source : `bank.js`.*

#### 142. Script : sauvegarde

**Énoncé :** Écrivez sauvegarde.sh qui copie le fichier donné en argument dans le dossier backup (créé s'il n'existe pas). Rendez-le exécutable. Le fichier rapport.txt existe pour vos tests.

**Fichiers à créer :**

**sauvegarde.sh**

```bash
#!/bin/bash
mkdir -p backup
cp "$1" backup/

```

**Solution de référence :**

```bash
chmod +x sauvegarde.sh
```

**Contrôles validés par la solution :**

- [x] le fichier sauvegarde.sh existe
- [x] sauvegarde.sh est exécutable (chmod +x)
- [x] sauvegarde.sh rapport.txt crée backup/ et y copie le fichier
- [x] il fonctionne aussi si backup/ existe déjà

**Indice :** mkdir -p ne se plaint pas si le dossier existe.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "rapport.txt": "données importantes\n"
  }
}
```

</details>

#### 143. Script : boucle sur les fichiers

**Énoncé :** Écrivez lister.sh qui affiche, pour chaque fichier .txt du dossier courant, la ligne Fichier : NOM. Rendez-le exécutable. (Le dossier contient a.txt, b.txt et c.md.)

**Fichiers à créer :**

**lister.sh**

```bash
#!/bin/bash
for f in *.txt; do
  echo "Fichier : $f"
done

```

**Solution de référence :**

```bash
chmod +x lister.sh
```

**Contrôles validés par la solution :**

- [x] le fichier lister.sh existe
- [x] lister.sh est exécutable (chmod +x)
- [x] lister.sh affiche « Fichier : a.txt ↵ Fichier : b.txt »

**Indice :** for f in *.txt; do … done

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "a.txt": "a",
    "b.txt": "b",
    "c.md": "c"
  }
}
```

</details>

#### 144. Script : le plus grand

**Énoncé :** Écrivez max.sh qui affiche le plus grand de ses deux arguments entiers. Rendez-le exécutable.

**Fichiers à créer :**

**max.sh**

```bash
#!/bin/bash
if [ $1 -gt $2 ]; then
  echo $1
else
  echo $2
fi

```

**Solution de référence :**

```bash
chmod +x max.sh
```

**Contrôles validés par la solution :**

- [x] le fichier max.sh existe
- [x] max.sh est exécutable (chmod +x)
- [x] max.sh 3 9 → affiche « 9 »
- [x] max.sh 12 4 → affiche « 12 »
- [x] max.sh 5 5 → affiche « 5 »

**Indice :** Comparaison numérique : [ $1 -gt $2 ].

*Source : `bank.js`.*

#### 145. Script de salutation

**Énoncé :** Écrivez hello.sh qui affiche Bonjour etudiant, puis rendez-le exécutable.

**Fichiers à créer :**

**hello.sh**

```bash
#!/bin/bash
echo "Bonjour $USER"

```

**Solution de référence :**

```bash
chmod +x hello.sh
```

**Contrôles validés par la solution :**

- [x] le script est exécutable
- [x] la sortie est correcte

**Indice :** Utilisez $USER et chmod +x.

*Source : `bank-extra.js`.*

#### 146. Additionner deux arguments

**Énoncé :** Écrivez addition.sh qui affiche la somme de ses deux arguments entiers, puis rendez-le exécutable.

**Fichiers à créer :**

**addition.sh**

```bash
#!/bin/bash
echo $(($1 + $2))

```

**Solution de référence :**

```bash
chmod +x addition.sh
```

**Contrôles validés par la solution :**

- [x] le script est exécutable
- [x] 3 + 4 affiche 7

**Indice :** Utilisez $(( )) pour l’arithmétique.

*Source : `bank-extra.js`.*

#### 147. Lister les fichiers texte

**Énoncé :** Écrivez lister.sh qui affiche Fichier : NOM pour chaque fichier .txt du dossier, puis rendez-le exécutable.

**Fichiers à créer :**

**lister.sh**

```bash
#!/bin/bash
for f in *.txt; do
  echo "Fichier : $f"
done

```

**Solution de référence :**

```bash
chmod +x lister.sh
```

**Contrôles validés par la solution :**

- [x] le script est exécutable
- [x] les deux fichiers sont listés

**Indice :** for f in *.txt; do … done.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "a.txt": "a",
    "b.txt": "b",
    "c.md": "c"
  }
}
```

</details>

### Commandes

#### 148. Commande

**Énoncé :** Créez la variable nom contenant la valeur Paul.

**Commande de référence :**

```bash
nom=Paul
```

**Variantes acceptées :**

- ` nom="Paul" `
- ` nom='Paul' `

**Indice :** Pas d'espace autour du =.

*Source : `bank.js`.*

#### 149. Commande

**Énoncé :** La variable ville vaut « Abidjan ». Affichez sa valeur.

**Commande de référence :**

```bash
echo $ville
```

**Variantes acceptées :**

- ` echo "$ville" `
- ` echo ${ville} `
- ` echo "${ville}" `

**Indice :** echo $variable

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "vars": {
    "ville": "Abidjan"
  }
}
```

</details>

#### 150. Commande

**Énoncé :** Le fichier hello.sh est exécutable. Lancez-le directement (par son chemin).

**Commande de référence :**

```bash
./hello.sh
```

**Indice :** ./hello.sh

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "hello.sh": {
      "c": "#!/bin/bash\necho \"Hello Linux\"\n",
      "m": 493
    }
  }
}
```

</details>

#### 151. Commande

**Énoncé :** Le fichier salut.sh n'a PAS le droit d'exécution. Lancez-le quand même, sans modifier ses droits, en utilisant l'interpréteur bash.

**Commande de référence :**

```bash
bash salut.sh
```

**Variantes acceptées :**

- ` sh salut.sh `
- ` bash ./salut.sh `
- ` sh ./salut.sh `

**Indice :** bash fichier

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "salut.sh": {
      "c": "echo \"Salut tout le monde\"\n",
      "m": 420
    }
  }
}
```

</details>

#### 152. Commande

**Énoncé :** Affichez le résultat de 5 × 3 grâce à l'arithmétique du shell $(( )).

**Commande de référence :**

```bash
echo $((5*3))
```

**Variantes acceptées :**

- ` echo $(( 5 * 3 )) `
- ` echo "$((5*3))" `

**Indice :** echo $(( a * b ))

*Source : `bank.js`.*

#### 153. Commande

**Énoncé :** En une seule ligne, affichez les nombres de 1 à 5, un par ligne, à l'aide d'une boucle.

**Commande de référence :**

```bash
for i in 1 2 3 4 5; do echo $i; done
```

**Variantes acceptées :**

- ` for i in $(seq 1 5); do echo $i; done `
- ` for i in {1..5}; do echo $i; done `
- ` for i in $(seq 5); do echo $i; done `

**Indice :** for i in 1 2 3; do …; done

*Source : `bank.js`.*

#### 154. Commande

**Énoncé :** Stockez dans la variable n le nombre de lignes du fichier liste.txt (uniquement le nombre) grâce à la substitution de commande.

**Commande de référence :**

```bash
n=$(wc -l < liste.txt)
```

**Variantes acceptées :**

- ` n=$(cat liste.txt | wc -l) `
- `` n=`wc -l < liste.txt` ``
- ` n="$(wc -l < liste.txt)" `
- ` n=$(wc -l < "liste.txt") `

**Indice :** var=$(commande)

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "liste.txt": "a\nb\nc\nd\n"
  }
}
```

</details>

#### 155. Commande

**Énoncé :** Exécutez ls /dossier_inexistant puis affichez le code de retour de cette commande, sur la même ligne.

**Commande de référence :**

```bash
ls /dossier_inexistant; echo $?
```

**Variantes acceptées :**

- ` ls /dossier_inexistant 2>/dev/null; echo $? `
- ` ls /dossier_inexistant ; echo $? `

**Indice :** $? contient le code retour.

*Source : `bank.js`.*

#### 156. Commande

**Énoncé :** Affichez le mot ok seulement si le fichier config.txt existe (une seule ligne, avec un test).

**Commande de référence :**

```bash
[ -f config.txt ] && echo ok
```

**Variantes acceptées :**

- ` test -f config.txt && echo ok `
- ` if [ -f config.txt ]; then echo ok; fi `
- ` [ -e config.txt ] && echo ok `
- ` if test -f config.txt; then echo ok; fi `

**Indice :** [ -f fichier ] && echo ok

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "config.txt": "x"
  }
}
```

</details>

#### 157. Commande

**Énoncé :** Affichez Bonjour etudiant en utilisant la variable d'environnement qui contient le nom de l'utilisateur courant.

**Commande de référence :**

```bash
echo Bonjour $USER
```

**Variantes acceptées :**

- ` echo "Bonjour $USER" `
- ` echo "Bonjour ${USER}" `
- ` echo Bonjour $LOGNAME `

**Indice :** $USER

*Source : `bank.js`.*

#### 158. Commande

**Énoncé :** Créez la variable nom contenant Paul.

**Commande de référence :**

```bash
nom=Paul
```

**Variantes acceptées :**

- ` nom="Paul" `
- ` nom='Paul' `

**Indice :** nom=Paul.

*Source : `bank-extra.js`.*

#### 159. Commande

**Énoncé :** La variable ville vaut Abidjan. Affichez sa valeur.

**Commande de référence :**

```bash
echo $ville
```

**Variantes acceptées :**

- ` echo "$ville" `
- ` echo ${ville} `

**Indice :** echo $ville.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "vars": {
    "ville": "Abidjan"
  }
}
```

</details>

#### 160. Commande

**Énoncé :** Exécutez salut.sh avec Bash sans modifier ses droits.

**Commande de référence :**

```bash
bash salut.sh
```

**Variantes acceptées :**

- ` sh salut.sh `
- ` bash ./salut.sh `
- ` sh ./salut.sh `

**Indice :** bash salut.sh.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "salut.sh": "echo \"Salut\"\n"
  }
}
```

</details>

## Commandes spéciales

### QCM

#### 161. QCM

**Énoncé :** Que fait le symbole | (pipe) dans ls | wc -l ?

**Choix :**

1. Exécute ls et wc en même temps sans lien
2. Écrit la sortie de ls dans un fichier nommé wc
3. Exécute wc seulement si ls échoue
4. ✅ Envoie la sortie de ls comme entrée de wc

**Bonne réponse :** ` Envoie la sortie de ls comme entrée de wc ` (choix 4).

**Explication :** Le pipe relie la sortie standard d'une commande à l'entrée standard de la suivante.

*Source : `bank.js`.*

#### 162. QCM

**Énoncé :** Quelle différence entre > et >> ?

**Choix :**

1. ✅ > écrase le fichier, >> ajoute à la fin
2. Aucune, ce sont des synonymes
3. > ajoute à la fin, >> écrase
4. >> lit un fichier, > l'écrit

**Bonne réponse :** ` > écrase le fichier, >> ajoute à la fin ` (choix 1).

**Explication :** > tronque (écrase) le fichier ; >> conserve le contenu et ajoute.

*Source : `bank.js`.*

#### 163. QCM

**Énoncé :** Que représente /dev/null ?

**Choix :**

1. Un dossier contenant les périphériques USB
2. Un fichier qui contient des zéros
3. ✅ Un fichier spécial qui jette tout ce qu'on y écrit
4. Le fichier des erreurs du système

**Bonne réponse :** ` Un fichier spécial qui jette tout ce qu'on y écrit ` (choix 3).

**Explication :** C'est la « poubelle » du système : tout ce qu'on y envoie disparaît.

*Source : `bank.js`.*

#### 164. QCM

**Énoncé :** Que fait le & à la fin de sleep 60 & ?

**Choix :**

1. Enchaîne avec la commande suivante
2. ✅ Lance la commande en arrière-plan
3. Exécute la commande en root
4. Relance la commande si elle échoue

**Bonne réponse :** ` Lance la commande en arrière-plan ` (choix 2).

**Explication :** Avec & le shell rend la main immédiatement ; jobs liste les tâches de fond.

*Source : `bank.js`.*

#### 165. QCM

**Énoncé :** Que fait sort -n ?

**Choix :**

1. Trie par nom de fichier
2. Supprime les doublons
3. Trie en ordre inverse
4. ✅ Trie numériquement (2 avant 10)

**Bonne réponse :** ` Trie numériquement (2 avant 10) ` (choix 4).

**Explication :** Sans -n le tri est alphabétique : "10" passe avant "2". -r inverse l'ordre.

*Source : `bank.js`.*

#### 166. QCM

**Énoncé :** Que renvoie cut -d: -f1 /etc/passwd ?

**Choix :**

1. La première ligne du fichier
2. ✅ Le premier champ de chaque ligne (les noms de login)
3. Le champ numéro 1 après le dernier :
4. Le premier caractère de chaque ligne

**Bonne réponse :** ` Le premier champ de chaque ligne (les noms de login) ` (choix 2).

**Explication :** -d: définit le séparateur « : » et -f1 sélectionne le champ 1.

*Source : `bank.js`.*

#### 167. QCM

**Énoncé :** Que fait grep -v erreur journal.log ?

**Choix :**

1. ✅ Affiche les lignes qui NE contiennent PAS « erreur »
2. Affiche la version de grep
3. Affiche uniquement les lignes contenant « erreur »
4. Compte les lignes contenant « erreur »

**Bonne réponse :** ` Affiche les lignes qui NE contiennent PAS « erreur » ` (choix 1).

**Explication :** -v inverse la sélection. -c compte, -i ignore la casse, -n numérote.

*Source : `bank.js`.*

#### 168. QCM

**Énoncé :** Que fait commande 2>/dev/null ?

**Choix :**

1. ✅ Supprime l'affichage des messages d'erreur
2. Lance la commande en arrière-plan
3. Supprime la sortie normale
4. Envoie la sortie normale et les erreurs dans un fichier

**Bonne réponse :** ` Supprime l'affichage des messages d'erreur ` (choix 1).

**Explication :** Le descripteur 2 est la sortie d'erreur (stderr). La rediriger vers /dev/null la fait disparaître.

*Source : `bank.js`.*

#### 169. QCM

**Énoncé :** Quelle option de grep ignore la différence majuscules/minuscules ?

**Choix :**

1. ✅ -i
2. -n
3. -v
4. -c

**Bonne réponse :** ` -i ` (choix 1).

**Explication :** grep -i (ignore case). -v inverse, -c compte, -n affiche les numéros de ligne.

*Source : `bank.js`.*

#### 170. QCM

**Énoncé :** Que signifie cmd1 && cmd2 ?

**Choix :**

1. cmd2 s'exécute toujours après cmd1
2. cmd1 et cmd2 s'exécutent en parallèle
3. ✅ cmd2 ne s'exécute que si cmd1 a réussi
4. cmd2 ne s'exécute que si cmd1 a échoué

**Bonne réponse :** ` cmd2 ne s'exécute que si cmd1 a réussi ` (choix 3).

**Explication :** && = ET logique (succès requis), || = OU (si échec), ; = enchaînement inconditionnel.

*Source : `bank.js`.*

#### 171. QCM

**Énoncé :** Que fait 2>&1 ?

**Choix :**

1. Redirige stdout vers stderr
2. Lance la commande en arrière-plan
3. ✅ Redirige stderr vers stdout
4. Supprime les erreurs

**Bonne réponse :** ` Redirige stderr vers stdout ` (choix 3).

**Explication :** 2>&1 copie le descripteur d’erreur vers la sortie standard.

*Source : `bank-extra.js`.*

#### 172. QCM

**Énoncé :** Que fait sort -u ?

**Choix :**

1. ✅ Trie et supprime les doublons
2. Compte les lignes
3. Inverse l’ordre sans trier
4. Trie numériquement seulement

**Bonne réponse :** ` Trie et supprime les doublons ` (choix 1).

**Explication :** sort -u produit une liste triée sans lignes en double.

*Source : `bank-extra.js`.*

#### 173. QCM

**Énoncé :** Que fait grep -c erreur log.txt ?

**Choix :**

1. Affiche les lignes sans erreur
2. Trie les erreurs
3. Supprime les lignes avec erreur
4. ✅ Compte les lignes contenant erreur

**Bonne réponse :** ` Compte les lignes contenant erreur ` (choix 4).

**Explication :** grep -c affiche le nombre de lignes correspondantes.

*Source : `bank-extra.js`.*

### Tâches

#### 174. cut : extraire une colonne

**Énoncé :** Le fichier eleves.csv contient des lignes nom;note. Créez noms.txt contenant uniquement les noms (un par ligne).

**Solution de référence :**

```bash
cut -d';' -f1 eleves.csv > noms.txt
```

**Contrôles validés par la solution :**

- [x] noms.txt existe
- [x] il contient seulement les noms, dans l'ordre

**Indice :** cut -d';' -f1

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "eleves.csv": "Yao;19\nAwa;11\nKoffi;8\nIbrahim;5\nNadia;5\n"
  }
}
```

</details>

#### 175. sort -n

**Énoncé :** Triez numériquement nombres.txt du plus grand au plus petit et enregistrez le résultat dans tries.txt.

**Solution de référence :**

```bash
sort -nr nombres.txt > tries.txt
```

**Contrôles validés par la solution :**

- [x] tries.txt existe
- [x] les nombres sont triés en ordre numérique décroissant

**Indice :** -n numérique, -r inverse.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "nombres.txt": "28\n12\n9\n100\n7\n1\n45\n"
  }
}
```

</details>

#### 176. grep : filtrer un journal

**Énoncé :** Enregistrez dans erreurs.txt toutes les lignes de app.log qui contiennent ERROR.

**Solution de référence :**

```bash
grep ERROR app.log > erreurs.txt
```

**Contrôles validés par la solution :**

- [x] erreurs.txt existe
- [x] il contient exactement les lignes ERROR

**Indice :** grep motif fichier > sortie

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "app.log": "ERROR timeout\nINFO démarrage\nINFO connexion\nWARN lent\nINFO arrêt\nERROR disque plein\n"
  }
}
```

</details>

#### 177. Rediriger les erreurs vers /dev/null

**Énoncé :** Exécutez UNE commande ls docs absent : enregistrez sa sortie normale dans ok.txt et envoyez les messages d'erreur dans /dev/null (le dossier absent n'existe pas).

**Solution de référence :**

```bash
ls docs absent > ok.txt 2>/dev/null
```

**Contrôles validés par la solution :**

- [x] ok.txt existe
- [x] il contient la liste normale de docs
- [x] aucun message d'erreur dans ok.txt
- [x] 2>/dev/null a été utilisé

**Indice :** commande > fichier 2>/dev/null

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "docs/cours.txt": "x",
    "docs/td.txt": "y"
  }
}
```

</details>

#### 178. sort | uniq

**Énoncé :** fruits.txt contient des doublons. Créez uniques.txt : les fruits triés alphabétiquement, chacun une seule fois.

**Solution de référence :**

```bash
sort fruits.txt | uniq > uniques.txt
```

**Contrôles validés par la solution :**

- [x] uniques.txt existe
- [x] trié et sans doublon

**Indice :** Triez d'abord (sort), puis uniq (ou sort -u).

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "fruits.txt": "pomme\nmangue\norange\nmangue\nbanane\nbanane\npomme\n"
  }
}
```

</details>

#### 179. Tâche de fond

**Énoncé :** Lancez sleep 120 en arrière-plan avec &, puis vérifiez avec la commande jobs qu'elle tourne.

**Solution de référence :**

```bash
sleep 120 &
jobs
```

**Contrôles validés par la solution :**

- [x] sleep est lancé avec &
- [x] le processus sleep tourne
- [x] jobs a été exécuté

**Indice :** sleep 120 &

*Source : `bank.js`.*

#### 180. Compter avec grep

**Énoncé :** Écrivez dans nb.txt le nombre de lignes de acces.log qui commencent par OK (uniquement le nombre).

**Solution de référence :**

```bash
grep -c "^OK" acces.log > nb.txt
```

**Contrôles validés par la solution :**

- [x] nb.txt existe
- [x] il contient exactement le bon nombre

**Indice :** grep -c compte les lignes ; ^ = début de ligne.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "acces.log": "OK d\nFAIL e\nOK a\nFAIL b\nOK c\nOK f\n"
  }
}
```

</details>

#### 181. Pipeline : le podium

**Énoncé :** notes.txt contient des lignes nom:note. Enregistrez dans top3.txt les 3 meilleures notes (lignes complètes, de la meilleure à la 3ᵉ).

**Solution de référence :**

```bash
sort -t: -k2 -nr notes.txt | head -n 3 > top3.txt
```

**Contrôles validés par la solution :**

- [x] top3.txt existe
- [x] il contient les 3 meilleures lignes, dans le bon ordre

**Indice :** sort -t: -k2 -nr puis head -n 3 avec un pipe.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "notes.txt": "koffi:7\nluc:15\nfatou:9\nawa:11\npaul:14\nyao:17\nnadia:19\n"
  }
}
```

</details>

#### 182. Ajouter sans écraser

**Énoncé :** Ajoutez la ligne Fin de journée à la fin de journal.txt sans effacer son contenu actuel.

**Solution de référence :**

```bash
echo "Fin de journée" >> journal.txt
```

**Contrôles validés par la solution :**

- [x] les anciennes lignes sont conservées
- [x] la nouvelle ligne est ajoutée à la fin

**Indice :** Utilisez >>, pas >.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "journal.txt": "Matin : cours\nMidi : pause\n"
  }
}
```

</details>

#### 183. Enchaîner avec &&

**Énoncé :** En UNE seule ligne, créez le dossier dist puis, seulement si cela a réussi, créez le fichier vide dist/ok.txt.

**Solution de référence :**

```bash
mkdir dist && touch dist/ok.txt
```

**Contrôles validés par la solution :**

- [x] dist/ existe
- [x] dist/ok.txt existe
- [x] la ligne utilise &&

**Indice :** cmd1 && cmd2

*Source : `bank.js`.*

#### 184. Extraire les noms

**Énoncé :** Le fichier eleves.csv contient nom;note. Créez noms.txt avec uniquement les noms.

**Solution de référence :**

```bash
cut -d';' -f1 eleves.csv > noms.txt
```

**Contrôles validés par la solution :**

- [x] le fichier existe
- [x] les noms sont corrects

**Indice :** cut -d';' -f1.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "eleves.csv": "Awa;15\nYao;12\nFatou;18\n"
  }
}
```

</details>

#### 185. Trier les nombres décroissants

**Énoncé :** Triez numériquement nombres.txt du plus grand au plus petit dans tries.txt.

**Solution de référence :**

```bash
sort -nr nombres.txt > tries.txt
```

**Contrôles validés par la solution :**

- [x] le fichier existe
- [x] l’ordre est correct

**Indice :** sort -nr.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "nombres.txt": "3\n12\n7\n100\n"
  }
}
```

</details>

#### 186. Filtrer les erreurs

**Énoncé :** Enregistrez dans erreurs.txt les lignes de app.log contenant ERROR.

**Solution de référence :**

```bash
grep ERROR app.log > erreurs.txt
```

**Contrôles validés par la solution :**

- [x] le fichier existe
- [x] seules les erreurs sont conservées

**Indice :** grep ERROR app.log > erreurs.txt.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "app.log": "INFO demarrage\nERROR disque\nINFO connexion\nERROR timeout\n"
  }
}
```

</details>

### Commandes

#### 187. Commande

**Énoncé :** Affichez la première colonne (le nom de login) de chaque ligne du fichier /etc/passwd.

**Commande de référence :**

```bash
cut -d: -f1 /etc/passwd
```

**Variantes acceptées :**

- ` cut -d ':' -f1 /etc/passwd `
- ` cut -f1 -d: /etc/passwd `
- ` cut -d":" -f1 /etc/passwd `
- ` cut -d: -f 1 /etc/passwd `

**Indice :** cut -d: -f1

*Source : `bank.js`.*

#### 188. Commande

**Énoncé :** Affichez le contenu de nombres.txt trié dans l'ordre numérique croissant.

**Commande de référence :**

```bash
sort -n nombres.txt
```

**Variantes acceptées :**

- ` sort -n < nombres.txt `
- ` cat nombres.txt | sort -n `

**Indice :** sort -n

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "nombres.txt": "10\n2\n33\n7\n100\n"
  }
}
```

</details>

#### 189. Commande

**Énoncé :** Affichez le contenu de scores.txt trié numériquement du plus grand au plus petit.

**Commande de référence :**

```bash
sort -nr scores.txt
```

**Variantes acceptées :**

- ` sort -rn scores.txt `
- ` sort -n -r scores.txt `
- ` sort -r -n scores.txt `
- ` sort -n scores.txt | tac `

**Indice :** -n et -r.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "scores.txt": "15\n8\n120\n42\n9\n"
  }
}
```

</details>

#### 190. Commande

**Énoncé :** Affichez les lignes de app.log qui contiennent le mot « error », sans tenir compte des majuscules/minuscules.

**Commande de référence :**

```bash
grep -i error app.log
```

**Variantes acceptées :**

- ` grep -i "error" app.log `
- ` grep -i -e error app.log `

**Indice :** grep -i

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "app.log": "Error: disque\ninfo: ok\nERROR: réseau\nwarn: lent\nerror: timeout\n"
  }
}
```

</details>

#### 191. Commande

**Énoncé :** Affichez toutes les lignes de app.log qui NE contiennent PAS le mot « debug ».

**Commande de référence :**

```bash
grep -v debug app.log
```

**Variantes acceptées :**

- ` grep -v "debug" app.log `

**Indice :** grep -v

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "app.log": "info: demarrage\ndebug: x=1\nerror: fichier\ndebug: y=2\ninfo: fin\n"
  }
}
```

</details>

#### 192. Commande

**Énoncé :** Affichez le contenu de a.txt puis de absent.txt (qui n'existe pas) en une seule commande, mais sans afficher le message d'erreur.

**Commande de référence :**

```bash
cat a.txt absent.txt 2>/dev/null
```

**Variantes acceptées :**

- ` cat a.txt absent.txt 2> /dev/null `

**Indice :** 2>/dev/null

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "a.txt": "contenu de a\n"
  }
}
```

</details>

#### 193. Commande

**Énoncé :** Affichez le nombre de lignes de acces.log qui contiennent « OK » (uniquement le nombre).

**Commande de référence :**

```bash
grep -c OK acces.log
```

**Variantes acceptées :**

- ` grep OK acces.log | wc -l `
- ` grep -c "OK" acces.log `

**Indice :** grep -c

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "acces.log": "OK 1\nFAIL 2\nOK 3\nOK 4\nFAIL 5\n"
  }
}
```

</details>

#### 194. Commande

**Énoncé :** Affichez les fruits de fruits.txt triés par ordre alphabétique, chacun une seule fois.

**Commande de référence :**

```bash
sort fruits.txt | uniq
```

**Variantes acceptées :**

- ` sort -u fruits.txt `
- ` sort fruits.txt | sort -u `
- ` sort -u < fruits.txt `

**Indice :** sort | uniq ou sort -u.

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "fruits.txt": "mangue\npomme\nbanane\npomme\nmangue\norange\n"
  }
}
```

</details>

#### 195. Commande

**Énoncé :** Le fichier data.csv est séparé par des virgules. Affichez uniquement sa 2ᵉ colonne.

**Commande de référence :**

```bash
cut -d, -f2 data.csv
```

**Variantes acceptées :**

- ` cut -d',' -f2 data.csv `
- ` cut -d"," -f2 data.csv `
- ` cut -f2 -d, data.csv `

**Indice :** cut -d, -f2

*Source : `bank.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "data.csv": "awa,15,Abidjan\nyao,12,Bouaké\nfatou,18,Korhogo\n"
  }
}
```

</details>

#### 196. Commande

**Énoncé :** Lancez la commande sleep 60 en arrière-plan.

**Commande de référence :**

```bash
sleep 60 &
```

**Variantes acceptées :**

- ` sleep 60& `

**Indice :** Ajoutez le symbole & à la fin.

*Source : `bank.js`.*

#### 197. Commande

**Énoncé :** Affichez le premier champ de chaque ligne de /etc/passwd.

**Commande de référence :**

```bash
cut -d: -f1 /etc/passwd
```

**Variantes acceptées :**

- ` cut -d ':' -f1 /etc/passwd `

**Indice :** cut -d: -f1.

*Source : `bank-extra.js`.*

#### 198. Commande

**Énoncé :** Affichez nombres.txt trié numériquement.

**Commande de référence :**

```bash
sort -n nombres.txt
```

**Variantes acceptées :**

- ` sort -n < nombres.txt `

**Indice :** sort -n.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "nombres.txt": "10\n2\n33\n7\n"
  }
}
```

</details>

#### 199. Commande

**Énoncé :** Affichez les lignes de app.log contenant error sans tenir compte de la casse.

**Commande de référence :**

```bash
grep -i error app.log
```

**Variantes acceptées :**

- ` grep -i "error" app.log `

**Indice :** grep -i.

*Source : `bank-extra.js`.*

<details>
<summary>Contexte initial</summary>

```json
{
  "files": {
    "app.log": "Error: disque\ninfo: ok\nERROR: réseau\n"
  }
}
```

</details>

#### 200. Commande

**Énoncé :** Lancez sleep 60 en arrière-plan.

**Commande de référence :**

```bash
sleep 60 &
```

**Variantes acceptées :**

- ` sleep 60& `

**Indice :** Ajoutez & à la fin.

*Source : `bank-extra.js`.*

## Python

### QCM

#### 201. QCM

**Énoncé :** Que fait print("Bonjour") ?

**Choix :**

1. Calcule une addition
2. Demande une saisie
3. Crée un fichier Bonjour
4. ✅ Affiche Bonjour à l’écran

**Bonne réponse :** ` Affiche Bonjour à l’écran ` (choix 4).

**Explication :** print affiche la valeur entre parenthèses dans la console.

*Source : `subjects-extra.js`.*

#### 202. QCM

**Énoncé :** Quelle affectation de variable est correcte en Python ?

**Choix :**

1. age = = 20
2. var age = 20
3. $age = 20
4. ✅ age = 20

**Bonne réponse :** ` age = 20 ` (choix 4).

**Explication :** En Python, on écrit simplement nom = valeur sans $ ni mot-clé var.

*Source : `subjects-extra.js`.*

#### 203. QCM

**Énoncé :** Quel caractère commence un commentaire en Python ?

**Choix :**

1. //
2. --
3. ✅ #
4. /*

**Bonne réponse :** ` # ` (choix 3).

**Explication :** Python utilise # pour les commentaires.

*Source : `subjects-extra.js`.*

#### 204. QCM

**Énoncé :** Que renvoie len("Linux") ?

**Choix :**

1. ✅ 5
2. 6
3. Linux
4. 4

**Bonne réponse :** ` 5 ` (choix 1).

**Explication :** len compte les caractères : Linux contient 5 lettres.

*Source : `subjects-extra.js`.*

#### 205. QCM

**Énoncé :** Que fait print("Hello") ?

**Choix :**

1. ✅ Affiche Hello
2. Calcule Hello
3. Crée Hello
4. Lit Hello

**Bonne réponse :** ` Affiche Hello ` (choix 1).

**Explication :** print écrit le texte Hello à l’écran.

*Source : `subjects-bank.js`.*

#### 206. QCM

**Énoncé :** Que fait input("Nom : ") ?

**Choix :**

1. Calcule Nom
2. Supprime Nom
3. Affiche Nom
4. ✅ Demande une saisie

**Bonne réponse :** ` Demande une saisie ` (choix 4).

**Explication :** input affiche le message « Nom : », attend une saisie et la renvoie sous forme de texte (str).

*Source : `subjects-bank.js`.*

#### 207. QCM

**Énoncé :** Que renvoie len("abc") ?

**Choix :**

1. 2
2. abc
3. ✅ 3
4. 4

**Bonne réponse :** ` 3 ` (choix 3).

**Explication :** len renvoie le nombre de caractères : a, b, c, soit 3.

*Source : `subjects-bank.js`.*

#### 208. QCM

**Énoncé :** Que renvoie "abc".upper() ?

**Choix :**

1. ✅ ABC
2. abc
3. aBc
4. Abc

**Bonne réponse :** ` ABC ` (choix 1).

**Explication :** upper() renvoie une copie de la chaîne en majuscules.

*Source : `subjects-bank.js`.*

#### 209. QCM

**Énoncé :** Que renvoie "ABC".lower() ?

**Choix :**

1. ✅ abc
2. Abc
3. aBc
4. ABC

**Bonne réponse :** ` abc ` (choix 1).

**Explication :** lower() renvoie une copie de la chaîne en minuscules.

*Source : `subjects-bank.js`.*

#### 210. QCM

**Énoncé :** Que renvoie "a,b".split(",") ?

**Choix :**

1. "a,b"
2. ✅ ["a", "b"]
3. ["a", "b", ""]
4. ["a,b"]

**Bonne réponse :** ` ["a", "b"] ` (choix 2).

**Explication :** split(",") découpe la chaîne à chaque virgule et renvoie une liste.

*Source : `subjects-bank.js`.*

#### 211. QCM

**Énoncé :** Que renvoie ",".join(["a", "b"]) ?

**Choix :**

1. a b
2. ["a", "b"]
3. ✅ a,b
4. ab

**Bonne réponse :** ` a,b ` (choix 3).

**Explication :** join réunit les éléments de la liste en intercalant la chaîne « , ».

*Source : `subjects-bank.js`.*

#### 212. QCM

**Énoncé :** Que renvoie "a-b".replace("-", "_") ?

**Choix :**

1. ✅ a_b
2. a-b
3. ab
4. a_b_

**Bonne réponse :** ` a_b ` (choix 1).

**Explication :** replace("-", "_") renvoie une copie où chaque - est remplacé par _.

*Source : `subjects-bank.js`.*

#### 213. QCM

**Énoncé :** Que renvoie " abc ".strip() ?

**Choix :**

1. `" abc"`
2. ✅ `"abc"`
3. `"abc "`
4. `" abc "`

**Bonne réponse :** `"abc"` (choix 2).

**Explication :** strip() retire les espaces au début et à la fin de la chaîne.

*Source : `subjects-bank.js`.*

#### 214. QCM

**Énoncé :** Que renvoie type(5) ?

**Choix :**

1. float
2. ✅ int
3. str
4. bool

**Bonne réponse :** ` int ` (choix 2).

**Explication :** 5 est un nombre entier : son type est int (affiché <class 'int'>).

*Source : `subjects-bank.js`.*

#### 215. QCM

**Énoncé :** Que renvoie type("5") ?

**Choix :**

1. ✅ str
2. float
3. bool
4. int

**Bonne réponse :** ` str ` (choix 1).

**Explication :** Entre guillemets, "5" est une chaîne de caractères : type str.

*Source : `subjects-bank.js`.*

#### 216. QCM

**Énoncé :** Que renvoie [1, 2, 3][-1] ?

**Choix :**

1. 0
2. 1
3. 2
4. ✅ 3

**Bonne réponse :** ` 3 ` (choix 4).

**Explication :** L’indice -1 désigne le dernier élément de la liste, ici 3.

*Source : `subjects-bank.js`.*

#### 217. QCM

**Énoncé :** Que renvoie [1, 2, 3][0] ?

**Choix :**

1. ✅ 1
2. 2
3. 3
4. 0

**Bonne réponse :** ` 1 ` (choix 1).

**Explication :** Les indices commencent à 0 : l’élément d’indice 0 est 1.

*Source : `subjects-bank.js`.*

#### 218. QCM

**Énoncé :** Que renvoie len([1, 2, 3]) ?

**Choix :**

1. ✅ 3
2. 1
3. 2
4. 4

**Bonne réponse :** ` 3 ` (choix 1).

**Explication :** len renvoie le nombre d’éléments de la liste : 3.

*Source : `subjects-bank.js`.*

#### 219. QCM

**Énoncé :** Que renvoie list("abc") ?

**Choix :**

1. "abc"
2. ✅ ['a', 'b', 'c']
3. ["abc"]
4. [1, 2, 3]

**Bonne réponse :** ` ['a', 'b', 'c'] ` (choix 2).

**Explication :** list() construit une liste avec chaque caractère de la chaîne.

*Source : `subjects-bank.js`.*

#### 220. QCM

**Énoncé :** Que renvoie bool(0) ?

**Choix :**

1. ✅ False
2. True
3. None
4. 0

**Bonne réponse :** ` False ` (choix 1).

**Explication :** 0 est considéré comme faux : bool(0) vaut False.

*Source : `subjects-bank.js`.*

### Tâches

#### 221. Premier script Python

**Énoncé :** Écris un script Python qui affiche Bonjour.

**Solution de référence :**

```python
print("Bonjour")
```

**Contrôles validés par la solution :**

- [x] une instruction print est présente
- [x] Bonjour est affiché

**Indice :** Utilise print("Bonjour").

*Source : `subjects-extra.js`.*

#### 222. Addition de deux nombres

**Énoncé :** Écris un script Python qui additionne 3 et 4 puis affiche le résultat.

**Solution de référence :**

```python
a = 3
b = 4
print(a + b)
```

**Contrôles validés par la solution :**

- [x] une addition est présente
- [x] le résultat est affiché

**Indice :** Stocke les nombres dans des variables puis utilise +.

*Source : `subjects-extra.js`.*

#### 223. Pair ou impair

**Énoncé :** Écris un script Python qui affiche pair si un nombre est divisible par 2, sinon impair.

**Solution de référence :**

```python
n = 4
if n % 2 == 0:
    print("pair")
else:
    print("impair")
```

**Contrôles validés par la solution :**

- [x] le modulo 2 est utilisé
- [x] le résultat est affiché

**Indice :** Utilise l’opérateur % et une structure if ... else.

*Source : `subjects-extra.js`.*

#### 224. Inverser une chaîne

**Énoncé :** Écris un script Python qui inverse la chaîne Linux et affiche le résultat.

**Solution de référence :**

```python
texte = "Linux"
print(texte[::-1])
```

**Contrôles validés par la solution :**

- [x] la tranche inversée est utilisée
- [x] le résultat est affiché

**Indice :** Utilise la tranche [::-1].

*Source : `subjects-extra.js`.*

#### 225. Afficher Hello avec print

**Énoncé :** Écris un script Python qui affiche Hello avec print.

**Solution de référence :**

```python
print("Hello")
```

**Contrôles validés par la solution :**

- [x] print est utilisé
- [x] Hello est affiché

**Indice :** Mets le texte entre guillemets dans print().

*Source : `subjects-bank.js`.*

#### 226. Additionner 2 et 5

**Énoncé :** Écris un script Python qui additionne 2 et 5 puis affiche le résultat.

**Solution de référence :**

```python
a = 2
b = 5
print(a + b)
```

**Contrôles validés par la solution :**

- [x] une addition est présente
- [x] 7 est affiché

**Indice :** Utilise l’opérateur + dans print().

*Source : `subjects-bank.js`.*

#### 227. Multiplier 4 par 5

**Énoncé :** Écris un script Python qui multiplie 4 par 5 et affiche le résultat.

**Solution de référence :**

```python
print(4 * 5)
```

**Contrôles validés par la solution :**

- [x] une multiplication est présente
- [x] 20 est affiché

**Indice :** La multiplication s’écrit avec *.

*Source : `subjects-bank.js`.*

#### 228. Afficher la longueur de Linux

**Énoncé :** Écris un script Python qui affiche la longueur de la chaîne Linux.

**Solution de référence :**

```python
print(len("Linux"))
```

**Contrôles validés par la solution :**

- [x] len est utilisé
- [x] 5 est affiché

**Indice :** Utilise len("Linux").

*Source : `subjects-bank.js`.*

#### 229. Mettre abc en majuscules

**Énoncé :** Écris un script Python qui affiche abc en majuscules.

**Solution de référence :**

```python
print("abc".upper())
```

**Contrôles validés par la solution :**

- [x] upper() est utilisé
- [x] ABC est affiché

**Indice :** Les chaînes ont une méthode upper().

*Source : `subjects-bank.js`.*

#### 230. Mettre ABC en minuscules

**Énoncé :** Écris un script Python qui affiche ABC en minuscules.

**Solution de référence :**

```python
print("ABC".lower())
```

**Contrôles validés par la solution :**

- [x] lower() est utilisé
- [x] abc est affiché

**Indice :** Les chaînes ont une méthode lower().

*Source : `subjects-bank.js`.*

#### 231. Séparer a,b en deux éléments

**Énoncé :** Écris un script Python qui sépare la chaîne a,b en deux éléments et affiche la liste.

**Solution de référence :**

```python
print("a,b".split(","))
```

**Contrôles validés par la solution :**

- [x] split est utilisé
- [x] ['a', 'b'] est affiché

**Indice :** Utilise split(",").

*Source : `subjects-bank.js`.*

#### 232. Joindre a et b avec une virgule

**Énoncé :** Écris un script Python qui joint a et b avec une virgule et affiche le résultat.

**Solution de référence :**

```python
print(",".join(["a", "b"]))
```

**Contrôles validés par la solution :**

- [x] join est utilisé
- [x] a,b est affiché

**Indice :** La syntaxe est séparateur.join(liste).

*Source : `subjects-bank.js`.*

#### 233. Remplacer - par _ dans a-b

**Énoncé :** Écris un script Python qui remplace - par _ dans a-b et affiche le résultat.

**Solution de référence :**

```python
print("a-b".replace("-", "_"))
```

**Contrôles validés par la solution :**

- [x] replace est utilisé
- [x] a_b est affiché

**Indice :** Utilise replace(ancien, nouveau).

*Source : `subjects-bank.js`.*

#### 234. Inverser la chaîne abc

**Énoncé :** Écris un script Python qui affiche la chaîne abc à l’envers.

**Solution de référence :**

```python
print("abc"[::-1])
```

**Contrôles validés par la solution :**

- [x] la tranche inversée est utilisée
- [x] cba est affiché

**Indice :** Utilise la tranche [::-1].

*Source : `subjects-bank.js`.*

#### 235. Afficher le premier élément de [1, 2, 3]

**Énoncé :** Écris un script Python qui affiche le premier élément de la liste [1, 2, 3].

**Solution de référence :**

```python
print([1, 2, 3][0])
```

**Contrôles validés par la solution :**

- [x] l’indice 0 est utilisé
- [x] 1 est affiché

**Indice :** Les indices commencent à 0.

*Source : `subjects-bank.js`.*

### Commandes

#### 236. Commande

**Énoncé :** Écris la commande Python qui affiche Bonjour.

**Commande de référence :**

```python
print("Bonjour")
```

**Variantes acceptées :**

- ` print('Bonjour') `

**Sortie attendue :**

```text
Bonjour
```

**Indice :** Utilise print.

*Source : `subjects-extra.js`.*

#### 237. Commande

**Énoncé :** Écris la commande Python qui affiche le résultat de 2 + 3.

**Commande de référence :**

```python
print(2 + 3)
```

**Variantes acceptées :**

- ` print(2+3) `

**Sortie attendue :**

```text
5
```

**Indice :** Affiche le résultat avec print.

*Source : `subjects-extra.js`.*

#### 238. Commande

**Énoncé :** Écris la commande Python qui affiche la longueur de Linux.

**Commande de référence :**

```python
print(len("Linux"))
```

**Variantes acceptées :**

- ` print(len('Linux')) `

**Sortie attendue :**

```text
5
```

**Indice :** Utilise len.

*Source : `subjects-extra.js`.*

#### 239. Commande

**Énoncé :** Écris la commande Python qui affiche le premier élément de [1, 2, 3].

**Commande de référence :**

```python
print([1, 2, 3][0])
```

**Variantes acceptées :**

- ` print([1,2,3][0]) `

**Sortie attendue :**

```text
1
```

**Indice :** Les index Python commencent à 0.

*Source : `subjects-extra.js`.*

#### 240. Commande

**Énoncé :** Afficher Hello en Python

**Commande de référence :**

```python
print("Hello")
```

**Variantes acceptées :**

- ` print('Hello') `

**Sortie attendue :**

```text
Hello
```

**Indice :** print("texte")

*Source : `subjects-bank.js`.*

#### 241. Commande

**Énoncé :** Afficher 2 + 5 en Python

**Commande de référence :**

```python
print(2 + 5)
```

**Sortie attendue :**

```text
7
```

**Indice :** Fais le calcul directement dans print().

*Source : `subjects-bank.js`.*

#### 242. Commande

**Énoncé :** Afficher 4 * 5 en Python

**Commande de référence :**

```python
print(4 * 5)
```

**Sortie attendue :**

```text
20
```

**Indice :** La multiplication s’écrit avec *.

*Source : `subjects-bank.js`.*

#### 243. Commande

**Énoncé :** Afficher la longueur de Linux

**Commande de référence :**

```python
print(len("Linux"))
```

**Variantes acceptées :**

- ` print(len('Linux')) `

**Sortie attendue :**

```text
5
```

**Indice :** len() compte les caractères.

*Source : `subjects-bank.js`.*

#### 244. Commande

**Énoncé :** Mettre abc en majuscules

**Commande de référence :**

```python
print("abc".upper())
```

**Variantes acceptées :**

- ` print('abc'.upper()) `

**Sortie attendue :**

```text
ABC
```

**Indice :** Méthode upper().

*Source : `subjects-bank.js`.*

#### 245. Commande

**Énoncé :** Mettre ABC en minuscules

**Commande de référence :**

```python
print("ABC".lower())
```

**Variantes acceptées :**

- ` print('ABC'.lower()) `

**Sortie attendue :**

```text
abc
```

**Indice :** Méthode lower().

*Source : `subjects-bank.js`.*

#### 246. Commande

**Énoncé :** Séparer a,b en Python

**Commande de référence :**

```python
print("a,b".split(","))
```

**Variantes acceptées :**

- ` print('a,b'.split(',')) `

**Sortie attendue :**

```text
['a', 'b']
```

**Indice :** Méthode split(",").

*Source : `subjects-bank.js`.*

#### 247. Commande

**Énoncé :** Joindre a et b avec une virgule

**Commande de référence :**

```python
print(",".join(["a", "b"]))
```

**Variantes acceptées :**

- ` print(','.join(['a', 'b'])) `

**Sortie attendue :**

```text
a,b
```

**Indice :** séparateur.join(liste)

*Source : `subjects-bank.js`.*

#### 248. Commande

**Énoncé :** Remplacer - par _ dans a-b

**Commande de référence :**

```python
print("a-b".replace("-", "_"))
```

**Variantes acceptées :**

- ` print('a-b'.replace('-', '_')) `

**Sortie attendue :**

```text
a_b
```

**Indice :** replace(ancien, nouveau)

*Source : `subjects-bank.js`.*

#### 249. Commande

**Énoncé :** Inverser abc en Python

**Commande de référence :**

```python
print("abc"[::-1])
```

**Variantes acceptées :**

- ` print('abc'[::-1]) `

**Sortie attendue :**

```text
cba
```

**Indice :** Tranche [::-1].

*Source : `subjects-bank.js`.*

#### 250. Commande

**Énoncé :** Afficher le premier élément de [1, 2, 3]

**Commande de référence :**

```python
print([1, 2, 3][0])
```

**Sortie attendue :**

```text
1
```

**Indice :** Le premier indice est 0.

*Source : `subjects-bank.js`.*

## Algorithmique (Awalgo)

### QCM

#### 251. QCM

**Énoncé :** Que fait Algorithme Nom ?

**Choix :**

1. Affiche un résultat
2. Crée une boucle
3. Ferme l’algorithme
4. ✅ Ouvre la déclaration d’un algorithme

**Bonne réponse :** ` Ouvre la déclaration d’un algorithme ` (choix 4).

**Explication :** Le mot-clé Algorithme, suivi d’un nom, ouvre l’algorithme.

*Source : `algo-clean.js`.*

#### 252. QCM

**Énoncé :** Que fait Debut ?

**Choix :**

1. Affiche un résultat
2. Termine l’algorithme
3. Déclare une variable
4. ✅ Commence les instructions

**Bonne réponse :** ` Commence les instructions ` (choix 4).

**Explication :** Debut marque le commencement du bloc d’instructions ; les déclarations sont placées avant.

*Source : `algo-clean.js`.*

#### 253. QCM

**Énoncé :** Que fait Fin ?

**Choix :**

1. Crée une variable
2. Affiche une valeur
3. Commence les instructions
4. ✅ Termine l’algorithme

**Bonne réponse :** ` Termine l’algorithme ` (choix 4).

**Explication :** Fin marque la fin de l’algorithme.

*Source : `algo-clean.js`.*

#### 254. QCM

**Énoncé :** Que fait Variable a, b : Entier ?

**Choix :**

1. Affiche a et b
2. Crée une boucle
3. Calcule a + b
4. ✅ Déclare a et b comme des entiers

**Bonne réponse :** ` Déclare a et b comme des entiers ` (choix 4).

**Explication :** Variable réserve deux emplacements nommés a et b, de type Entier.

*Source : `algo-clean.js`.*

#### 255. QCM

**Énoncé :** Que fait Constante PI = 3.14 ?

**Choix :**

1. Crée une variable modifiable
2. ✅ Déclare une constante
3. Affiche PI
4. Ouvre une boucle

**Bonne réponse :** ` Déclare une constante ` (choix 2).

**Explication :** Une constante garde la même valeur pendant toute l’exécution.

*Source : `algo-clean.js`.*

#### 256. QCM

**Énoncé :** Que fait Lire(a) ?

**Choix :**

1. Affecte 0 à a
2. Supprime a
3. ✅ Demande une valeur pour a
4. Affiche a

**Bonne réponse :** ` Demande une valeur pour a ` (choix 3).

**Explication :** Lire attend une saisie et la range dans a.

*Source : `algo-clean.js`.*

#### 257. QCM

**Énoncé :** Que fait Ecrire("x vaut ", x) ?

**Choix :**

1. Calcule x
2. Lit x
3. Crée x
4. ✅ Affiche un texte puis la valeur de x

**Bonne réponse :** ` Affiche un texte puis la valeur de x ` (choix 4).

**Explication :** Ecrire affiche ses arguments l’un après l’autre : le texte puis le contenu de x.

*Source : `algo-clean.js`.*

#### 258. QCM

**Énoncé :** Que signifie a ← b ?

**Choix :**

1. ✅ a reçoit la valeur de b
2. a est égal à b
3. a vaut 0
4. a est affiché

**Bonne réponse :** ` a reçoit la valeur de b ` (choix 1).

**Explication :** La flèche ← est l’affectation : la valeur de droite est copiée dans la variable de gauche.

*Source : `algo-clean.js`.*

#### 259. QCM

**Énoncé :** Que fait SI condition ALORS ... FINSI ?

**Choix :**

1. Trie une liste
2. Crée une fonction
3. Répète un bloc indéfiniment
4. ✅ Exécute un bloc selon une condition

**Bonne réponse :** ` Exécute un bloc selon une condition ` (choix 4).

**Explication :** Le bloc n’est exécuté que si la condition est vraie.

*Source : `algo-clean.js`.*

#### 260. QCM

**Énoncé :** Que fait SINON ?

**Choix :**

1. Condition vraie
2. Début du programme
3. ✅ Instructions alternatives si la condition est fausse
4. Boucle infinie

**Bonne réponse :** ` Instructions alternatives si la condition est fausse ` (choix 3).

**Explication :** Le bloc SINON est exécuté quand la condition du SI est fausse.

*Source : `algo-clean.js`.*

#### 261. QCM

**Énoncé :** Que termine FINSI ?

**Choix :**

1. Une variable
2. Une boucle POUR
3. ✅ Une structure SI … ALORS
4. Un affichage

**Bonne réponse :** ` Une structure SI … ALORS ` (choix 3).

**Explication :** FINSI ferme la structure ouverte par SI … ALORS.

*Source : `algo-clean.js`.*

#### 262. QCM

**Énoncé :** Que fait SELON QUE … VAUT … FINSQ ?

**Choix :**

1. Répète un bloc
2. Affiche une erreur
3. Crée une variable
4. ✅ Choisit un bloc selon la valeur d’une expression

**Bonne réponse :** ` Choisit un bloc selon la valeur d’une expression ` (choix 4).

**Explication :** SELON compare une expression à plusieurs valeurs et exécute le bloc du cas correspondant.

*Source : `algo-clean.js`.*

#### 263. QCM

**Énoncé :** Que fait TANT QUE condition FAIRE … FINTQ ?

**Choix :**

1. Exécute une seule fois
2. Crée une liste
3. Termine le programme
4. ✅ Répète tant que la condition est vraie

**Bonne réponse :** ` Répète tant que la condition est vraie ` (choix 4).

**Explication :** La condition est testée avant chaque tour : si elle est fausse dès le départ, le bloc n’est jamais exécuté.

*Source : `algo-clean.js`.*

#### 264. QCM

**Énoncé :** Que termine FINTQ ?

**Choix :**

1. Une variable
2. Un affichage
3. Une condition
4. ✅ Une boucle TANT QUE

**Bonne réponse :** ` Une boucle TANT QUE ` (choix 4).

**Explication :** FINTQ ferme la boucle TANT QUE.

*Source : `algo-clean.js`.*

#### 265. QCM

**Énoncé :** Que fait POUR i DE 0 À 9 FAIRE … FINPR ?

**Choix :**

1. ✅ Répète un bloc pour i de 0 à 9
2. Affiche i
3. Crée i = 9
4. Supprime i

**Bonne réponse :** ` Répète un bloc pour i de 0 à 9 ` (choix 1).

**Explication :** i prend successivement les valeurs 0 à 9, soit 10 tours (les deux bornes sont incluses).

*Source : `algo-clean.js`.*

#### 266. QCM

**Énoncé :** Que termine FINPR ?

**Choix :**

1. ✅ Une boucle POUR
2. Une variable
3. Un affichage
4. Une condition

**Bonne réponse :** ` Une boucle POUR ` (choix 1).

**Explication :** FINPR ferme la boucle POUR.

*Source : `algo-clean.js`.*

#### 267. QCM

**Énoncé :** Que fait Renvoie(valeur) ?

**Choix :**

1. Arrête le programme
2. Crée valeur
3. Affiche valeur
4. ✅ Renvoie une valeur depuis une fonction

**Bonne réponse :** ` Renvoie une valeur depuis une fonction ` (choix 4).

**Explication :** Renvoie termine la fonction et transmet la valeur à l’appelant.

*Source : `algo-clean.js`.*

#### 268. QCM

**Énoncé :** Que fait Tableau[10] de Entier ?

**Choix :**

1. Affiche 10
2. Calcule 10
3. Crée une boucle
4. ✅ Déclare un tableau de 10 entiers

**Bonne réponse :** ` Déclare un tableau de 10 entiers ` (choix 4).

**Explication :** Un tableau de 10 cases de type Entier, indicées de 0 à 9 en Awalgo.

*Source : `algo-clean.js`.*

#### 269. QCM

**Énoncé :** Que fait a MOD b ?

**Choix :**

1. Division entière de a par b
2. Somme de a et b
3. ✅ Reste de la division entière de a par b
4. Produit de a et b

**Bonne réponse :** ` Reste de la division entière de a par b ` (choix 3).

**Explication :** Exemple : 17 MOD 5 = 2.

*Source : `algo-clean.js`.*

#### 270. QCM

**Énoncé :** Que fait a DIV b ?

**Choix :**

1. ✅ Division entière de a par b
2. Somme de a et b
3. Reste de la division
4. Produit de a et b

**Bonne réponse :** ` Division entière de a par b ` (choix 1).

**Explication :** Exemple : 17 DIV 5 = 3.

*Source : `algo-clean.js`.*

### Tâches

#### 271. Afficher Bonjour

**Énoncé :** Écris un algorithme Awalgo qui affiche Bonjour.

**Solution de référence :**

```text
Algorithme Bonjour
Debut
  Ecrire("Bonjour")
Fin
```

**Contrôles validés par la solution :**

- [x] l’en-tête Algorithme est présent
- [x] le bloc Debut … Fin est présent
- [x] Ecrire est utilisé
- [x] Bonjour est affiché

**Indice :** Utilise Algorithme, Debut, Ecrire et Fin.

*Source : `algo-clean.js`.*

#### 272. Demander puis afficher un nom

**Énoncé :** Écris un algorithme Awalgo qui demande un nom puis l’affiche.

**Solution de référence :**

```text
Algorithme Nom
Variable nom : Texte
Debut
  Lire(nom)
  Ecrire(nom)
Fin
```

**Contrôles validés par la solution :**

- [x] une variable de type Texte est déclarée
- [x] le nom est lu avec Lire
- [x] le nom est affiché avec Ecrire
- [x] la structure Debut … Fin est respectée

**Indice :** Déclare nom comme Texte puis utilise Lire et Ecrire.

*Source : `algo-clean.js`.*

#### 273. Additionner deux nombres

**Énoncé :** Écris un algorithme Awalgo qui demande deux nombres puis affiche leur somme.

**Solution de référence :**

```text
Algorithme Addition
Variable a, b, somme : Entier
Debut
  Lire(a)
  Lire(b)
  somme ← a + b
  Ecrire(somme)
Fin
```

**Contrôles validés par la solution :**

- [x] les deux nombres sont lus
- [x] l’affectation ← est utilisée
- [x] la somme est calculée avec +
- [x] la somme est affichée

**Indice :** Déclare les entiers puis stocke la somme avec ←.

*Source : `algo-clean.js`.*

#### 274. Trouver le maximum de deux nombres

**Énoncé :** Écris un algorithme Awalgo qui demande deux nombres puis affiche le maximum.

**Solution de référence :**

```text
Algorithme Maximum
Variable a, b : Entier
Debut
  Lire(a)
  Lire(b)
  SI a > b ALORS
    Ecrire(a)
  SINON
    Ecrire(b)
  FINSI
Fin
```

**Contrôles validés par la solution :**

- [x] les deux nombres sont lus
- [x] une structure SI … ALORS est utilisée
- [x] le cas SINON est traité
- [x] le plus grand nombre est affiché

**Indice :** Utilise SI … ALORS … SINON … FINSI.

*Source : `algo-clean.js`.*

#### 275. Tester pair ou impair

**Énoncé :** Écris un algorithme Awalgo qui demande un nombre et affiche pair ou impair.

**Solution de référence :**

```text
Algorithme PairImpair
Variable n : Entier
Debut
  Lire(n)
  SI n MOD 2 = 0 ALORS
    Ecrire("pair")
  SINON
    Ecrire("impair")
  FINSI
Fin
```

**Contrôles validés par la solution :**

- [x] le nombre est lu
- [x] MOD 2 est utilisé
- [x] une structure SI … SINON est utilisée
- [x] pair ou impair est affiché

**Indice :** Utilise MOD pour tester la divisibilité par 2.

*Source : `algo-clean.js`.*

#### 276. Calculer la somme de 1 à n

**Énoncé :** Écris un algorithme Awalgo qui demande n puis affiche la somme de 1 à n.

**Solution de référence :**

```text
Algorithme Somme
Variable n, i, somme : Entier
Debut
  Lire(n)
  somme ← 0
  POUR i DE 1 À n FAIRE
    somme ← somme + i
  FINPR
  Ecrire(somme)
Fin
```

**Contrôles validés par la solution :**

- [x] n est lu
- [x] la somme est initialisée à 0
- [x] une boucle POUR de 1 à n est utilisée
- [x] la somme est affichée

**Indice :** Utilise POUR … FAIRE … FINPR.

*Source : `algo-clean.js`.*

#### 277. Calculer une factorielle

**Énoncé :** Écris un algorithme Awalgo qui demande n puis calcule n!.

**Solution de référence :**

```text
Algorithme Factorielle
Variable n, i, r : Entier
Debut
  Lire(n)
  r ← 1
  POUR i DE 1 À n FAIRE
    r ← r * i
  FINPR
  Ecrire(r)
Fin
```

**Contrôles validés par la solution :**

- [x] n est lu
- [x] le résultat est initialisé à 1
- [x] une boucle multiplie de 1 à n
- [x] la factorielle est affichée

**Indice :** Multiplie r par chaque entier de 1 à n.

*Source : `algo-clean.js`.*

#### 278. Afficher de 1 à 5 avec POUR

**Énoncé :** Écris un algorithme Awalgo qui affiche les nombres de 1 à 5 avec POUR.

**Solution de référence :**

```text
Algorithme Compteur
Variable i : Entier
Debut
  POUR i DE 1 À 5 FAIRE
    Ecrire(i)
  FINPR
Fin
```

**Contrôles validés par la solution :**

- [x] une boucle POUR est utilisée
- [x] les bornes sont 1 et 5
- [x] chaque valeur est affichée

**Indice :** Utilise POUR i DE 1 À 5 FAIRE … FINPR.

*Source : `algo-clean.js`.*

#### 279. Afficher de 1 à 5 avec TANT QUE

**Énoncé :** Écris un algorithme Awalgo qui affiche les nombres de 1 à 5 avec TANT QUE.

**Solution de référence :**

```text
Algorithme CompteurTQ
Variable i : Entier
Debut
  i ← 1
  TANT QUE i ≤ 5 FAIRE
    Ecrire(i)
    i ← i + 1
  FINTQ
Fin
```

**Contrôles validés par la solution :**

- [x] i est initialisé à 1
- [x] la condition est i ≤ 5
- [x] i est incrémenté dans la boucle
- [x] chaque valeur est affichée

**Indice :** Utilise TANT QUE … FAIRE … FINTQ et incrémente i.

*Source : `algo-clean.js`.*

#### 280. Inverser l’affichage d’une liste

**Énoncé :** Écris un algorithme Awalgo qui affiche [1, 2, 3] dans l’ordre inverse.

**Solution de référence :**

```text
Algorithme Inverser
Variable liste : Tableau[3] de Entier
Variable i : Entier
Debut
  liste[0] ← 1
  liste[1] ← 2
  liste[2] ← 3
  POUR i DE 0 À 2 FAIRE
    Ecrire(liste[2 - i])
  FINPR
Fin
```

**Contrôles validés par la solution :**

- [x] un tableau de 3 entiers est déclaré
- [x] les valeurs 1, 2, 3 sont rangées
- [x] une boucle POUR est utilisée
- [x] l’affichage est 3, 2, 1

**Indice :** Les indices commencent à 0 : parcours i de 0 à 2 et affiche liste[2 - i].

*Source : `algo-clean.js`.*

#### 281. Calculer la somme d’une liste

**Énoncé :** Écris un algorithme Awalgo qui calcule la somme de [1, 2, 3].

**Solution de référence :**

```text
Algorithme SommeListe
Variable liste : Tableau[3] de Entier
Variable i, somme : Entier
Debut
  liste[0] ← 1
  liste[1] ← 2
  liste[2] ← 3
  somme ← 0
  POUR i DE 0 À 2 FAIRE
    somme ← somme + liste[i]
  FINPR
  Ecrire(somme)
Fin
```

**Contrôles validés par la solution :**

- [x] un tableau est utilisé
- [x] la somme est initialisée à 0
- [x] une boucle parcourt les 3 cases
- [x] le résultat affiché est 6

**Indice :** Ajoute chaque liste[i] à la variable somme.

*Source : `algo-clean.js`.*

#### 282. Trouver le maximum d’une liste

**Énoncé :** Écris un algorithme Awalgo qui affiche le maximum de [3, 7, 2].

**Solution de référence :**

```text
Algorithme MaximumListe
Variable liste : Tableau[3] de Entier
Variable i, max : Entier
Debut
  liste[0] ← 3
  liste[1] ← 7
  liste[2] ← 2
  max ← liste[0]
  POUR i DE 1 À 2 FAIRE
    SI liste[i] > max ALORS
      max ← liste[i]
    FINSI
  FINPR
  Ecrire(max)
Fin
```

**Contrôles validés par la solution :**

- [x] un tableau est utilisé
- [x] max est initialisé avec le premier élément
- [x] une boucle parcourt les autres éléments
- [x] un SI compare et met à jour max
- [x] le résultat affiché est 7

**Indice :** Compare chaque élément au maximum courant.

*Source : `algo-clean.js`.*

#### 283. Compter les nombres pairs

**Énoncé :** Écris un algorithme Awalgo qui compte les pairs dans [1, 2, 3, 4].

**Solution de référence :**

```text
Algorithme CompterPairs
Variable liste : Tableau[4] de Entier
Variable i, nombre : Entier
Debut
  liste[0] ← 1
  liste[1] ← 2
  liste[2] ← 3
  liste[3] ← 4
  nombre ← 0
  POUR i DE 0 À 3 FAIRE
    SI liste[i] MOD 2 = 0 ALORS
      nombre ← nombre + 1
    FINSI
  FINPR
  Ecrire(nombre)
Fin
```

**Contrôles validés par la solution :**

- [x] un tableau est utilisé
- [x] le compteur est initialisé à 0
- [x] une boucle parcourt les 4 cases
- [x] MOD 2 teste la parité
- [x] le résultat affiché est 2

**Indice :** Incrémente un compteur quand l’élément est pair.

*Source : `algo-clean.js`.*

#### 284. Rechercher un élément

**Énoncé :** Écris un algorithme Awalgo qui demande une cible et indique si elle est dans [4, 8, 15].

**Solution de référence :**

```text
Algorithme Recherche
Variable liste : Tableau[3] de Entier
Variable cible, i : Entier
Variable trouve : Logique
Debut
  liste[0] ← 4
  liste[1] ← 8
  liste[2] ← 15
  Lire(cible)
  trouve ← faux
  POUR i DE 0 À 2 FAIRE
    SI liste[i] = cible ALORS
      trouve ← vrai
    FINSI
  FINPR
  SI trouve ALORS
    Ecrire("trouvé")
  SINON
    Ecrire("non trouvé")
  FINSI
Fin
```

**Contrôles validés par la solution :**

- [x] la cible est lue
- [x] un tableau est utilisé
- [x] une boucle parcourt les 3 cases
- [x] chaque élément est comparé à la cible
- [x] trouvé ou non trouvé est affiché

**Indice :** Utilise une variable Logique pour mémoriser le résultat.

*Source : `algo-clean.js`.*

#### 285. Afficher les nombres pairs de 1 à 10

**Énoncé :** Écris un algorithme Awalgo qui affiche les nombres pairs de 1 à 10.

**Solution de référence :**

```text
Algorithme Pairs
Variable i : Entier
Debut
  POUR i DE 1 À 10 FAIRE
    SI i MOD 2 = 0 ALORS
      Ecrire(i)
    FINSI
  FINPR
Fin
```

**Contrôles validés par la solution :**

- [x] une boucle de 1 à 10 est utilisée
- [x] MOD 2 teste la parité
- [x] un SI filtre les nombres
- [x] l’affichage est 2, 4, 6, 8, 10

**Indice :** Ajoute un SI dans la boucle POUR.

*Source : `algo-clean.js`.*

### Commandes

#### 286. Commande

**Énoncé :** Écris l’instruction qui affiche Bonjour.

**Commande de référence :**

```text
Ecrire("Bonjour")
```

**Sortie attendue :**

```text
Bonjour
```

**Indice :** Ecrire("texte")

*Source : `algo-clean.js`.*

#### 287. Commande

**Énoncé :** Écris l’instruction qui demande un nom.

**Commande de référence :**

```text
Lire(nom)
```

**Sortie attendue :**

```text
(aucun affichage : le programme attend une saisie)
```

**Indice :** Lire(variable)

*Source : `algo-clean.js`.*

#### 288. Commande

**Énoncé :** Écris l’instruction qui affiche la valeur de nom.

**Commande de référence :**

```text
Ecrire(nom)
```

**Sortie attendue :**

```text
la valeur de nom (ex. Awa)
```

**Indice :** Sans guillemets, Ecrire affiche le contenu de la variable.

*Source : `algo-clean.js`.*

#### 289. Commande

**Énoncé :** Écris l’affectation qui stocke a + b dans somme.

**Commande de référence :**

```text
somme ← a + b
```

**Variantes acceptées :**

- ` somme <- a + b `

**Sortie attendue :**

```text
(aucun affichage)
```

**Indice :** L’affectation s’écrit ← (ou <-).

*Source : `algo-clean.js`.*

#### 290. Commande

**Énoncé :** Écris l’instruction conditionnelle qui affiche le maximum de a et b.

**Commande de référence :**

```text
SI a > b ALORS Ecrire(a) SINON Ecrire(b) FINSI
```

**Sortie attendue :**

```text
la plus grande valeur (ex. 9 si a = 4 et b = 9)
```

**Indice :** SI … ALORS … SINON … FINSI

*Source : `algo-clean.js`.*

#### 291. Commande

**Énoncé :** Écris la boucle qui affiche de 1 à 5.

**Commande de référence :**

```text
POUR i DE 1 À 5 FAIRE Ecrire(i) FINPR
```

**Sortie attendue :**

```text
1 2 3 4 5
```

**Indice :** POUR i DE 1 À 5 FAIRE … FINPR

*Source : `algo-clean.js`.*

#### 292. Commande

**Énoncé :** Écris la boucle TANT QUE qui affiche de 1 à 5.

**Commande de référence :**

```text
i ← 1 TANT QUE i ≤ 5 FAIRE Ecrire(i) i ← i + 1 FINTQ
```

**Sortie attendue :**

```text
1 2 3 4 5
```

**Indice :** Initialise i, puis incrémente-le dans la boucle.

*Source : `algo-clean.js`.*

#### 293. Commande

**Énoncé :** Écris le calcul de 5! avec une boucle.

**Commande de référence :**

```text
r ← 1 POUR i DE 1 À 5 FAIRE r ← r * i FINPR Ecrire(r)
```

**Sortie attendue :**

```text
120
```

**Indice :** Commence avec r ← 1 et multiplie à chaque tour.

*Source : `algo-clean.js`.*

#### 294. Commande

**Énoncé :** Écris le test pair ou impair.

**Commande de référence :**

```text
Lire(n) SI n MOD 2 = 0 ALORS Ecrire("pair") SINON Ecrire("impair") FINSI
```

**Sortie attendue :**

```text
pair (ex. n = 4) ou impair (ex. n = 7)
```

**Indice :** Un nombre est pair si n MOD 2 = 0.

*Source : `algo-clean.js`.*

#### 295. Commande

**Énoncé :** Écris l’affichage inversé de [1, 2, 3].

**Commande de référence :**

```text
liste[0] ← 1 liste[1] ← 2 liste[2] ← 3 POUR i DE 0 À 2 FAIRE Ecrire(liste[2 - i]) FINPR
```

**Sortie attendue :**

```text
3 2 1
```

**Indice :** Parcours i de 0 à 2 et affiche liste[2 - i].

*Source : `algo-clean.js`.*

#### 296. Commande

**Énoncé :** Écris le calcul de la somme de 1 à 3.

**Commande de référence :**

```text
somme ← 0 POUR i DE 1 À 3 FAIRE somme ← somme + i FINPR Ecrire(somme)
```

**Sortie attendue :**

```text
6
```

**Indice :** Commence avec somme ← 0.

*Source : `algo-clean.js`.*

#### 297. Commande

**Énoncé :** Écris la recherche du maximum de [3, 7, 2].

**Commande de référence :**

```text
liste[0] ← 3 liste[1] ← 7 liste[2] ← 2 max ← liste[0] POUR i DE 1 À 2 FAIRE SI liste[i] > max ALORS max ← liste[i] FINSI FINPR Ecrire(max)
```

**Sortie attendue :**

```text
7
```

**Indice :** Commence avec max ← liste[0], puis compare.

*Source : `algo-clean.js`.*

#### 298. Commande

**Énoncé :** Écris la recherche d’une cible dans [4, 8, 15].

**Commande de référence :**

```text
liste[0] ← 4 liste[1] ← 8 liste[2] ← 15 Lire(cible) trouve ← faux POUR i DE 0 À 2 FAIRE SI liste[i] = cible ALORS trouve ← vrai FINSI FINPR SI trouve ALORS Ecrire("trouvé") SINON Ecrire("non trouvé") FINSI
```

**Sortie attendue :**

```text
trouvé (ex. cible = 8) ou non trouvé (ex. cible = 5)
```

**Indice :** Mémorise le résultat dans une variable trouve.

*Source : `algo-clean.js`.*

#### 299. Commande

**Énoncé :** Écris l’affichage des nombres pairs de 1 à 10.

**Commande de référence :**

```text
POUR i DE 1 À 10 FAIRE SI i MOD 2 = 0 ALORS Ecrire(i) FINSI FINPR
```

**Sortie attendue :**

```text
2 4 6 8 10
```

**Indice :** Place un SI avec MOD 2 dans la boucle.

*Source : `algo-clean.js`.*

#### 300. Commande

**Énoncé :** Écris un algorithme minimal nommé Finale qui affiche Fin (avec Algorithme, Debut, Ecrire et Fin).

**Commande de référence :**

```text
Algorithme Finale Debut Ecrire("Fin") Fin
```

**Sortie attendue :**

```text
Fin
```

**Indice :** Algorithme Nom, puis Debut … Fin.

*Source : `algo-clean.js`.*

---

**Total relu : 300 gabarits.**
