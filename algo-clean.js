'use strict';
(function (G) {
const { BANK } = G.Bank;
BANK.qcm = BANK.qcm.filter(entry => entry.th !== 'algo');
BANK.task = BANK.task.filter(entry => entry.th !== 'algo');
BANK.cmd = BANK.cmd.filter(entry => entry.th !== 'algo');
const qcmExplanations = {
  'Que fait Algorithme Nom ?': `Le mot-clé Algorithme, suivi d’un nom, ouvre l’algorithme.`,
  'Que fait Debut ?': `Debut marque le commencement du bloc d’instructions ; les déclarations sont placées avant.`,
  'Que fait Fin ?': `Fin marque la fin de l’algorithme.`,
  'Que fait Variable a, b : Entier ?': `Variable réserve deux emplacements nommés a et b, de type Entier.`,
  'Que fait Constante PI = 3.14 ?': `Une constante garde la même valeur pendant toute l’exécution.`,
  'Que fait Lire(a) ?': `Lire attend une saisie et la range dans a.`,
  'Que fait Ecrire("x vaut ", x) ?': `Ecrire affiche ses arguments l’un après l’autre : le texte puis le contenu de x.`,
  'Que signifie a ← b ?': `La flèche ← est l’affectation : la valeur de droite est copiée dans la variable de gauche.`,
  'Que fait SI condition ALORS ... FINSI ?': `Le bloc n’est exécuté que si la condition est vraie.`,
  'Que fait SINON ?': `Le bloc SINON est exécuté quand la condition du SI est fausse.`,
  'Que termine FINSI ?': `FINSI ferme la structure ouverte par SI … ALORS.`,
  'Que fait SELON QUE … VAUT … FINSQ ?': `SELON compare une expression à plusieurs valeurs et exécute le bloc du cas correspondant.`,
  'Que fait TANT QUE condition FAIRE … FINTQ ?': `La condition est testée avant chaque tour : si elle est fausse dès le départ, le bloc n’est jamais exécuté.`,
  'Que termine FINTQ ?': `FINTQ ferme la boucle TANT QUE.`,
  'Que fait POUR i DE 0 À 9 FAIRE … FINPR ?': `i prend successivement les valeurs 0 à 9, soit 10 tours (les deux bornes sont incluses).`,
  'Que termine FINPR ?': `FINPR ferme la boucle POUR.`,
  'Que fait Renvoie(valeur) ?': `Renvoie termine la fonction et transmet la valeur à l’appelant.`,
  'Que fait Tableau[10] de Entier ?': `Un tableau de 10 cases de type Entier, indicées de 0 à 9 en Awalgo.`,
  'Que fait a MOD b ?': `Exemple : 17 MOD 5 = 2.`,
  'Que fait a DIV b ?': `Exemple : 17 DIV 5 = 3.`
};
const taskLabels = {
  'Afficher Bonjour': [`l’en-tête Algorithme est présent`, `le bloc Debut … Fin est présent`, `Ecrire est utilisé`, `Bonjour est affiché`],
  'Demander puis afficher un nom': [`une variable de type Texte est déclarée`, `le nom est lu avec Lire`, `le nom est affiché avec Ecrire`, `la structure Debut … Fin est respectée`],
  'Additionner deux nombres': [`les deux nombres sont lus`, `l’affectation ← est utilisée`, `la somme est calculée avec +`, `la somme est affichée`],
  'Trouver le maximum de deux nombres': [`les deux nombres sont lus`, `une structure SI … ALORS est utilisée`, `le cas SINON est traité`, `le plus grand nombre est affiché`],
  'Tester pair ou impair': [`le nombre est lu`, `MOD 2 est utilisé`, `une structure SI … SINON est utilisée`, `pair ou impair est affiché`],
  'Calculer la somme de 1 à n': [`n est lu`, `la somme est initialisée à 0`, `une boucle POUR de 1 à n est utilisée`, `la somme est affichée`],
  'Calculer une factorielle': [`n est lu`, `le résultat est initialisé à 1`, `une boucle multiplie de 1 à n`, `la factorielle est affichée`],
  'Afficher de 1 à 5 avec POUR': [`une boucle POUR est utilisée`, `les bornes sont 1 et 5`, `chaque valeur est affichée`],
  'Afficher de 1 à 5 avec TANT QUE': [`i est initialisé à 1`, `la condition est i ≤ 5`, `i est incrémenté dans la boucle`, `chaque valeur est affichée`],
  'Inverser l’affichage d’une liste': [`un tableau de 3 entiers est déclaré`, `les valeurs 1, 2, 3 sont rangées`, `une boucle POUR est utilisée`, `l’affichage est 3, 2, 1`],
  'Calculer la somme d’une liste': [`un tableau est utilisé`, `la somme est initialisée à 0`, `une boucle parcourt les 3 cases`, `le résultat affiché est 6`],
  'Trouver le maximum d’une liste': [`un tableau est utilisé`, `max est initialisé avec le premier élément`, `une boucle parcourt les autres éléments`, `un SI compare et met à jour max`, `le résultat affiché est 7`],
  'Compter les nombres pairs': [`un tableau est utilisé`, `le compteur est initialisé à 0`, `une boucle parcourt les 4 cases`, `MOD 2 teste la parité`, `le résultat affiché est 2`],
  'Rechercher un élément': [`la cible est lue`, `un tableau est utilisé`, `une boucle parcourt les 3 cases`, `chaque élément est comparé à la cible`, `trouvé ou non trouvé est affiché`],
  'Afficher les nombres pairs de 1 à 10': [`une boucle de 1 à 10 est utilisée`, `MOD 2 teste la parité`, `un SI filtre les nombres`, `l’affichage est 2, 4, 6, 8, 10`]
};
const Q = (q, good, bad) => BANK.qcm.push({ th: 'algo', gen: R => {
  const choices = R.shuffle([good, ...bad]);
  return { q, choices, ans: choices.indexOf(good), why: qcmExplanations[q] || `Bonne réponse : ${good}.` };
} });
const algoStarter = (title, text) => {
  const declarations = [];
  if (/nom/i.test(title + text)) declarations.push('Variable nom : Texte');
  if (/liste|tableau/i.test(title + text)) declarations.push('Variable liste : Tableau[3] de Entier');
  if (/recherche|trouve/i.test(title + text)) declarations.push('Variable trouve : Logique');
  declarations.push('Variable a, b, resultat : Entier');
  return `Algorithme Exercice\n${declarations.join('\n')}\nDebut\n  // Ton code Awalgo ici\nFin`;
};
const T = (title, text, solution, patterns, hint) => BANK.task.push({ th: 'algo', gen: () => ({
  title,
  text,
  starter: algoStarter(title, text),
  sol: [solution],
  hint,
  checkCode: source => patterns.map((pattern, index) => [
    (taskLabels[title] && taskLabels[title][index]) || `critère ${index + 1}`,
    pattern.test(source)
  ])
}) });
const C = (text, ref, output, alts = [], hint = 'Utilise la syntaxe Awalgo : Algorithme, Variable, Debut, Fin, SI…FINSI, POUR…FINPR, TANT QUE…FINTQ, Lire, Ecrire.') => BANK.cmd.push({ th: 'algo', gen: () => ({
  text,
  ref,
  alts,
  output,
  starter: algoStarter('Commande', text),
  hint
}) });

[
  [`Que fait Algorithme Nom ?`, `Ouvre la déclaration d’un algorithme`, [`Ferme l’algorithme`, `Crée une boucle`, `Affiche un résultat`]],
  [`Que fait Debut ?`, `Commence les instructions`, [`Termine l’algorithme`, `Déclare une variable`, `Affiche un résultat`]],
  [`Que fait Fin ?`, `Termine l’algorithme`, [`Commence les instructions`, `Crée une variable`, `Affiche une valeur`]],
  [`Que fait Variable a, b : Entier ?`, `Déclare a et b comme des entiers`, [`Crée une boucle`, `Affiche a et b`, `Calcule a + b`]],
  [`Que fait Constante PI = 3.14 ?`, `Déclare une constante`, [`Crée une variable modifiable`, `Ouvre une boucle`, `Affiche PI`]],
  [`Que fait Lire(a) ?`, `Demande une valeur pour a`, [`Affiche a`, `Affecte 0 à a`, `Supprime a`]],
  [`Que fait Ecrire("x vaut ", x) ?`, `Affiche un texte puis la valeur de x`, [`Lit x`, `Crée x`, `Calcule x`]],
  [`Que signifie a ← b ?`, `a reçoit la valeur de b`, [`a est égal à b`, `a vaut 0`, `a est affiché`]],
  [`Que fait SI condition ALORS ... FINSI ?`, `Exécute un bloc selon une condition`, [`Répète un bloc indéfiniment`, `Crée une fonction`, `Trie une liste`]],
  [`Que fait SINON ?`, `Instructions alternatives si la condition est fausse`, [`Condition vraie`, `Boucle infinie`, `Début du programme`]],
  [`Que termine FINSI ?`, `Une structure SI … ALORS`, [`Une boucle POUR`, `Une variable`, `Un affichage`]],
  [`Que fait SELON QUE … VAUT … FINSQ ?`, `Choisit un bloc selon la valeur d’une expression`, [`Répète un bloc`, `Crée une variable`, `Affiche une erreur`]],
  [`Que fait TANT QUE condition FAIRE … FINTQ ?`, `Répète tant que la condition est vraie`, [`Exécute une seule fois`, `Termine le programme`, `Crée une liste`]],
  [`Que termine FINTQ ?`, `Une boucle TANT QUE`, [`Une condition`, `Une variable`, `Un affichage`]],
  [`Que fait POUR i DE 0 À 9 FAIRE … FINPR ?`, `Répète un bloc pour i de 0 à 9`, [`Crée i = 9`, `Affiche i`, `Supprime i`]],
  [`Que termine FINPR ?`, `Une boucle POUR`, [`Une condition`, `Une variable`, `Un affichage`]],
  [`Que fait Renvoie(valeur) ?`, `Renvoie une valeur depuis une fonction`, [`Arrête le programme`, `Affiche valeur`, `Crée valeur`]],
  [`Que fait Tableau[10] de Entier ?`, `Déclare un tableau de 10 entiers`, [`Crée une boucle`, `Affiche 10`, `Calcule 10`]],
  [`Que fait a MOD b ?`, `Reste de la division entière de a par b`, [`Division entière de a par b`, `Produit de a et b`, `Somme de a et b`]],
  [`Que fait a DIV b ?`, `Division entière de a par b`, [`Reste de la division`, `Produit de a et b`, `Somme de a et b`]]
].forEach(([q, good, bad]) => Q(q, good, bad));

[
  [`Afficher Bonjour`, `Écris un algorithme Awalgo qui affiche Bonjour.`, `Algorithme Bonjour\nDebut\n  Ecrire("Bonjour")\nFin`, [/Algorithme/i, /Debut/, /Ecrire/i, /Fin/], `Utilise Algorithme, Debut, Ecrire et Fin.`],
  [`Demander puis afficher un nom`, `Écris un algorithme Awalgo qui demande un nom puis l’affiche.`, `Algorithme Nom\nVariable nom : Texte\nDebut\n  Lire(nom)\n  Ecrire(nom)\nFin`, [/Variable/, /Texte/, /Lire/, /Ecrire/], `Déclare nom comme Texte puis utilise Lire et Ecrire.`],
  [`Additionner deux nombres`, `Écris un algorithme Awalgo qui demande deux nombres puis affiche leur somme.`, `Algorithme Addition\nVariable a, b, somme : Entier\nDebut\n  Lire(a)\n  Lire(b)\n  somme ← a + b\n  Ecrire(somme)\nFin`, [/Variable/, /Entier/, /\+/, /Ecrire/], `Déclare les entiers puis stocke la somme avec ←.`],
  [`Trouver le maximum de deux nombres`, `Écris un algorithme Awalgo qui demande deux nombres puis affiche le maximum.`, `Algorithme Maximum\nVariable a, b : Entier\nDebut\n  Lire(a)\n  Lire(b)\n  SI a > b ALORS\n    Ecrire(a)\n  SINON\n    Ecrire(b)\n  FINSI\nFin`, [/SI/, />/, /SINON/, /FINSI/], `Utilise SI … ALORS … SINON … FINSI.`],
  [`Tester pair ou impair`, `Écris un algorithme Awalgo qui demande un nombre et affiche pair ou impair.`, `Algorithme PairImpair\nVariable n : Entier\nDebut\n  Lire(n)\n  SI n MOD 2 = 0 ALORS\n    Ecrire("pair")\n  SINON\n    Ecrire("impair")\n  FINSI\nFin`, [/SI/, /MOD/, /SINON/, /Ecrire/], `Utilise MOD pour tester la divisibilité par 2.`],
  [`Calculer la somme de 1 à n`, `Écris un algorithme Awalgo qui demande n puis affiche la somme de 1 à n.`, `Algorithme Somme\nVariable n, i, somme : Entier\nDebut\n  Lire(n)\n  somme ← 0\n  POUR i DE 1 À n FAIRE\n    somme ← somme + i\n  FINPR\n  Ecrire(somme)\nFin`, [/POUR/, /FAIRE/, /FINPR/, /Ecrire/], `Utilise POUR … FAIRE … FINPR.`],
  [`Calculer une factorielle`, `Écris un algorithme Awalgo qui demande n puis calcule n!.`, `Algorithme Factorielle\nVariable n, i, r : Entier\nDebut\n  Lire(n)\n  r ← 1\n  POUR i DE 1 À n FAIRE\n    r ← r * i\n  FINPR\n  Ecrire(r)\nFin`, [/POUR/, /\*/, /FINPR/, /Ecrire/], `Multiplie r par chaque entier de 1 à n.`],
  [`Afficher de 1 à 5 avec POUR`, `Écris un algorithme Awalgo qui affiche les nombres de 1 à 5 avec POUR.`, `Algorithme Compteur\nVariable i : Entier\nDebut\n  POUR i DE 1 À 5 FAIRE\n    Ecrire(i)\n  FINPR\nFin`, [/POUR/, /FINPR/, /Ecrire/], `Utilise POUR i DE 1 À 5 FAIRE … FINPR.`],
  [`Afficher de 1 à 5 avec TANT QUE`, `Écris un algorithme Awalgo qui affiche les nombres de 1 à 5 avec TANT QUE.`, `Algorithme CompteurTQ\nVariable i : Entier\nDebut\n  i ← 1\n  TANT QUE i ≤ 5 FAIRE\n    Ecrire(i)\n    i ← i + 1\n  FINTQ\nFin`, [/TANT/, /FAIRE/, /FINTQ/, /Ecrire/], `Utilise TANT QUE … FAIRE … FINTQ et incrémente i.`],
  [`Inverser l’affichage d’une liste`, `Écris un algorithme Awalgo qui affiche [1, 2, 3] dans l’ordre inverse.`, `Algorithme Inverser\nVariable liste : Tableau[3] de Entier\nVariable i : Entier\nDebut\n  liste[0] ← 1\n  liste[1] ← 2\n  liste[2] ← 3\n  POUR i DE 0 À 2 FAIRE\n    Ecrire(liste[2 - i])\n  FINPR\nFin`, [/Tableau/, /POUR/, /FINPR/, /Ecrire/], `Les indices commencent à 0 : parcours i de 0 à 2 et affiche liste[2 - i].`],
  [`Calculer la somme d’une liste`, `Écris un algorithme Awalgo qui calcule la somme de [1, 2, 3].`, `Algorithme SommeListe\nVariable liste : Tableau[3] de Entier\nVariable i, somme : Entier\nDebut\n  liste[0] ← 1\n  liste[1] ← 2\n  liste[2] ← 3\n  somme ← 0\n  POUR i DE 0 À 2 FAIRE\n    somme ← somme + liste[i]\n  FINPR\n  Ecrire(somme)\nFin`, [/Tableau/, /POUR/, /somme/, /Ecrire/], `Ajoute chaque liste[i] à la variable somme.`],
  [`Trouver le maximum d’une liste`, `Écris un algorithme Awalgo qui affiche le maximum de [3, 7, 2].`, `Algorithme MaximumListe\nVariable liste : Tableau[3] de Entier\nVariable i, max : Entier\nDebut\n  liste[0] ← 3\n  liste[1] ← 7\n  liste[2] ← 2\n  max ← liste[0]\n  POUR i DE 1 À 2 FAIRE\n    SI liste[i] > max ALORS\n      max ← liste[i]\n    FINSI\n  FINPR\n  Ecrire(max)\nFin`, [/Tableau/, /POUR/, /SI/, /max/, /Ecrire/], `Compare chaque élément au maximum courant.`],
  [`Compter les nombres pairs`, `Écris un algorithme Awalgo qui compte les pairs dans [1, 2, 3, 4].`, `Algorithme CompterPairs\nVariable liste : Tableau[4] de Entier\nVariable i, nombre : Entier\nDebut\n  liste[0] ← 1\n  liste[1] ← 2\n  liste[2] ← 3\n  liste[3] ← 4\n  nombre ← 0\n  POUR i DE 0 À 3 FAIRE\n    SI liste[i] MOD 2 = 0 ALORS\n      nombre ← nombre + 1\n    FINSI\n  FINPR\n  Ecrire(nombre)\nFin`, [/Tableau/, /POUR/, /SI/, /MOD/, /Ecrire/], `Incrémente un compteur quand l’élément est pair.`],
  [`Rechercher un élément`, `Écris un algorithme Awalgo qui demande une cible et indique si elle est dans [4, 8, 15].`, `Algorithme Recherche\nVariable liste : Tableau[3] de Entier\nVariable cible, i : Entier\nVariable trouve : Logique\nDebut\n  liste[0] ← 4\n  liste[1] ← 8\n  liste[2] ← 15\n  Lire(cible)\n  trouve ← faux\n  POUR i DE 0 À 2 FAIRE\n    SI liste[i] = cible ALORS\n      trouve ← vrai\n    FINSI\n  FINPR\n  SI trouve ALORS\n    Ecrire("trouvé")\n  SINON\n    Ecrire("non trouvé")\n  FINSI\nFin`, [/Logique/, /Lire/i, /POUR/, /SI/, /Ecrire/], `Utilise une variable Logique pour mémoriser le résultat.`],
  [`Afficher les nombres pairs de 1 à 10`, `Écris un algorithme Awalgo qui affiche les nombres pairs de 1 à 10.`, `Algorithme Pairs\nVariable i : Entier\nDebut\n  POUR i DE 1 À 10 FAIRE\n    SI i MOD 2 = 0 ALORS\n      Ecrire(i)\n    FINSI\n  FINPR\nFin`, [/POUR/, /SI/, /MOD/, /Ecrire/], `Ajoute un SI dans la boucle POUR.`]
].forEach(([title, text, solution, patterns, hint]) => T(title, text, solution, patterns, hint));

[
  [`Écris l’instruction qui affiche Bonjour.`, `Ecrire("Bonjour")`, `Bonjour`, [], `Ecrire("texte")`],
  [`Écris l’instruction qui demande un nom.`, `Lire(nom)`, `(aucun affichage : le programme attend une saisie)`, [], `Lire(variable)`],
  [`Écris l’instruction qui affiche la valeur de nom.`, `Ecrire(nom)`, `la valeur de nom (ex. Awa)`, [], `Sans guillemets, Ecrire affiche le contenu de la variable.`],
  [`Écris l’affectation qui stocke a + b dans somme.`, `somme ← a + b`, `(aucun affichage)`, [`somme <- a + b`], `L’affectation s’écrit ← (ou <-).`],
  [`Écris l’instruction conditionnelle qui affiche le maximum de a et b.`, `SI a > b ALORS Ecrire(a) SINON Ecrire(b) FINSI`, `la plus grande valeur (ex. 9 si a = 4 et b = 9)`, [], `SI … ALORS … SINON … FINSI`],
  [`Écris la boucle qui affiche de 1 à 5.`, `POUR i DE 1 À 5 FAIRE Ecrire(i) FINPR`, `1 2 3 4 5`, [], `POUR i DE 1 À 5 FAIRE … FINPR`],
  [`Écris la boucle TANT QUE qui affiche de 1 à 5.`, `i ← 1 TANT QUE i ≤ 5 FAIRE Ecrire(i) i ← i + 1 FINTQ`, `1 2 3 4 5`, [], `Initialise i, puis incrémente-le dans la boucle.`],
  [`Écris le calcul de 5! avec une boucle.`, `r ← 1 POUR i DE 1 À 5 FAIRE r ← r * i FINPR Ecrire(r)`, `120`, [], `Commence avec r ← 1 et multiplie à chaque tour.`],
  [`Écris le test pair ou impair.`, `Lire(n) SI n MOD 2 = 0 ALORS Ecrire("pair") SINON Ecrire("impair") FINSI`, `pair (ex. n = 4) ou impair (ex. n = 7)`, [], `Un nombre est pair si n MOD 2 = 0.`],
  [`Écris l’affichage inversé de [1, 2, 3].`, `liste[0] ← 1 liste[1] ← 2 liste[2] ← 3 POUR i DE 0 À 2 FAIRE Ecrire(liste[2 - i]) FINPR`, `3 2 1`, [], `Parcours i de 0 à 2 et affiche liste[2 - i].`],
  [`Écris le calcul de la somme de 1 à 3.`, `somme ← 0 POUR i DE 1 À 3 FAIRE somme ← somme + i FINPR Ecrire(somme)`, `6`, [], `Commence avec somme ← 0.`],
  [`Écris la recherche du maximum de [3, 7, 2].`, `liste[0] ← 3 liste[1] ← 7 liste[2] ← 2 max ← liste[0] POUR i DE 1 À 2 FAIRE SI liste[i] > max ALORS max ← liste[i] FINSI FINPR Ecrire(max)`, `7`, [], `Commence avec max ← liste[0], puis compare.`],
  [`Écris la recherche d’une cible dans [4, 8, 15].`, `liste[0] ← 4 liste[1] ← 8 liste[2] ← 15 Lire(cible) trouve ← faux POUR i DE 0 À 2 FAIRE SI liste[i] = cible ALORS trouve ← vrai FINSI FINPR SI trouve ALORS Ecrire("trouvé") SINON Ecrire("non trouvé") FINSI`, `trouvé (ex. cible = 8) ou non trouvé (ex. cible = 5)`, [], `Mémorise le résultat dans une variable trouve.`],
  [`Écris l’affichage des nombres pairs de 1 à 10.`, `POUR i DE 1 À 10 FAIRE SI i MOD 2 = 0 ALORS Ecrire(i) FINSI FINPR`, `2 4 6 8 10`, [], `Place un SI avec MOD 2 dans la boucle.`],
  [`Écris un algorithme minimal nommé Finale qui affiche Fin (avec Algorithme, Debut, Ecrire et Fin).`, `Algorithme Finale Debut Ecrire("Fin") Fin`, `Fin`, [], `Algorithme Nom, puis Debut … Fin.`]
].forEach(([text, ref, output, alts, hint]) => C(text, ref, output, alts, hint));

})(typeof window !== 'undefined' ? window : globalThis);
