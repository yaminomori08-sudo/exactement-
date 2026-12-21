'use strict';
(function (G) {
const { BANK } = G.Bank;
BANK.qcm = BANK.qcm.filter(entry => entry.th !== 'algo');
BANK.task = BANK.task.filter(entry => entry.th !== 'algo');
BANK.cmd = BANK.cmd.filter(entry => entry.th !== 'algo');
const Q = (q, good, bad) => BANK.qcm.push({ th: 'algo', gen: R => {
  const choices = R.shuffle([good, ...bad]);
  return { q, choices, ans: choices.indexOf(good), why: `Bonne réponse : ${good}.` };
} });
const T = (title, text, solution, patterns, hint) => BANK.task.push({ th: 'algo', gen: () => ({
  title,
  text,
  starter: '// Ton pseudocode ici\n',
  sol: [solution],
  hint,
  checkCode: source => patterns.map((pattern, index) => [`critère ${index + 1}`, pattern.test(source)])
}) });
const C = (text, ref, output, alts = []) => BANK.cmd.push({ th: 'algo', gen: () => ({
  text,
  ref,
  alts,
  output,
  hint: 'Utilise la syntaxe du pseudocode : DEBUT, FIN, SI, POUR, TANTQUE, LIRE, ECRIRE.'
}) });

[
  [`Que fait DEBUT ?`, `Commence l’algorithme`, [`Termine l’algorithme`, `Crée une boucle`, `Affiche un résultat`]],
  [`Que fait FIN ?`, `Termine l’algorithme ou le bloc`, [`Commence l’algorithme`, `Crée une variable`, `Affiche une valeur`]],
  [`Que fait ECRIRE x ?`, `Affiche x à l’écran`, [`Lit x`, `Affecte x`, `Calcule x`]],
  [`Que fait LIRE x ?`, `Demande une valeur à l’utilisateur`, [`Affiche x`, `Affecte 0 à x`, `Supprime x`]],
  [`Que signifie x <- 5 ?`, `x reçoit la valeur 5`, [`x est égal à 5`, `x vaut 0`, `x est affiché`]],
  [`Que fait SI condition ALORS ?`, `Exécute les instructions si la condition est vraie`, [`Répète la condition`, `Affiche la condition`, `Termine le programme`]],
  [`Que fait SINON ?`, `Instructions alternatives si la condition est fausse`, [`Condition vraie`, `Boucle infinie`, `Début du programme`]],
  [`Que termine FIN SI ?`, `Une structure conditionnelle`, [`Une boucle`, `Une variable`, `Un affichage`]],
  [`Que fait POUR i DE 1 A 3 FAIRE ?`, `Répéter le bloc pour i = 1, 2, 3`, [`Créer i = 3`, `Afficher i`, `Supprimer i`]],
  [`Que termine FIN POUR ?`, `Une boucle POUR`, [`Une condition`, `Une variable`, `Un affichage`]],
  [`Que fait TANTQUE condition FAIRE ?`, `Répéter tant que la condition est vraie`, [`Exécuter une seule fois`, `Terminer le programme`, `Créer une liste`]],
  [`Que termine FIN TANTQUE ?`, `Une boucle TANTQUE`, [`Une condition`, `Une variable`, `Un affichage`]],
  [`Que fait une affectation avec <- ?`, `Stocker une valeur dans une variable`, [`Comparer deux valeurs`, `Afficher une valeur`, `Terminer un bloc`]],
  [`Que fait une condition SI ... ALORS ... FIN SI ?`, `Exécuter ou non un bloc selon une condition`, [`Répéter un bloc indéfiniment`, `Créer une fonction`, `Trier une liste`]],
  [`Que fait une boucle POUR ... FAIRE ... FIN POUR ?`, `Répéter un bloc un nombre déterminé de fois`, [`Répéter indéfiniment`, `Créer une variable`, `Afficher une erreur`]],
  [`Que fait une boucle TANTQUE ... FAIRE ... FIN TANTQUE ?`, `Répéter tant que la condition reste vraie`, [`Exécuter une seule fois`, `Terminer le programme`, `Créer une fonction`]],
  [`Que représente une variable en pseudocode ?`, `Un emplacement pour stocker une valeur`, [`Une boucle`, `Un affichage`, `Une condition`]],
  [`Que fait une affectation simple comme x <- 10 ?`, `Stocker 10 dans x`, [`Comparer x à 10`, `Affiche 10`, `Crée une boucle`]],
  [`Que fait ECRIRE "Bonjour" ?`, `Affiche Bonjour`, [`Lit Bonjour`, `Crée Bonjour`, `Calcule Bonjour`]],
  [`Que fait LIRE nom puis ECRIRE nom ?`, `Demande un nom puis l’affiche`, [`Affiche puis demande un nom`, `Crée un fichier`, `Calcule un nombre`]]
].forEach(([q, good, bad]) => Q(q, good, bad));

[
  [`Afficher Bonjour`, `Écris un algorithme qui affiche Bonjour.`, `DEBUT\nECRIRE "Bonjour"\nFIN`, [/DEBUT/, /ECRIRE/i, /FIN/], `Utilise DEBUT, ECRIRE et FIN.`],
  [`Demander puis afficher un nom`, `Écris un algorithme qui demande un nom puis l’affiche.`, `DEBUT\nLIRE nom\nECRIRE nom\nFIN`, [/LIRE/, /ECRIRE/], `Utilise LIRE pour demander une valeur et ECRIRE pour l’afficher.`],
  [`Additionner deux nombres`, `Écris un algorithme qui demande deux nombres puis affiche leur somme.`, `DEBUT\nLIRE a\nLIRE b\nsomme <- a + b\nECRIRE somme\nFIN`, [/LIRE/, /\+/, /ECRIRE/], `Stocke la somme dans une variable avec <-.`],
  [`Trouver le maximum de deux nombres`, `Écris un algorithme qui demande deux nombres puis affiche le maximum.`, `DEBUT\nLIRE a\nLIRE b\nSI a > b ALORS\n  ECRIRE a\nSINON\n  ECRIRE b\nFIN SI\nFIN`, [/SI/, />/, /SINON/, /ECRIRE/], `Utilise SI ... ALORS ... SINON ... FIN SI.`],
  [`Tester pair ou impair`, `Écris un algorithme qui demande un nombre et affiche pair ou impair.`, `DEBUT\nLIRE n\nSI n % 2 = 0 ALORS\n  ECRIRE "pair"\nSINON\n  ECRIRE "impair"\nFIN SI\nFIN`, [/SI/, /%/, /ECRIRE/], `Utilise l’opérateur % pour tester la divisibilité par 2.`],
  [`Calculer la somme de 1 à n`, `Écris un algorithme qui demande n puis affiche la somme de 1 à n.`, `DEBUT\nLIRE n\nsomme <- 0\nPOUR i DE 1 A n FAIRE\n  somme <- somme + i\nFIN POUR\nECRIRE somme\nFIN`, [/POUR/, /FAIRE/, /ECRIRE/], `Utilise une boucle POUR de 1 à n.`],
  [`Calculer une factorielle`, `Écris un algorithme qui demande n puis calcule n!.`, `DEBUT\nLIRE n\nr <- 1\nPOUR i DE 1 A n FAIRE\n  r <- r * i\nFIN POUR\nECRIRE r\nFIN`, [/POUR/, /\*/, /ECRIRE/], `Multiplie r par chaque entier de 1 à n.`],
  [`Afficher de 1 à 5 avec POUR`, `Écris un algorithme qui affiche les nombres de 1 à 5 avec une boucle POUR.`, `DEBUT\nPOUR i DE 1 A 5 FAIRE\n  ECRIRE i\nFIN POUR\nFIN`, [/POUR/, /ECRIRE/], `Utilise POUR i DE 1 A 5 FAIRE ... FIN POUR.`],
  [`Afficher de 1 à 5 avec TANTQUE`, `Écris un algorithme qui affiche les nombres de 1 à 5 avec une boucle TANTQUE.`, `DEBUT\ni <- 1\nTANTQUE i <= 5 FAIRE\n  ECRIRE i\n  i <- i + 1\nFIN TANTQUE\nFIN`, [/TANTQUE/, /FAIRE/, /ECRIRE/], `Incrémente i à chaque passage avec i <- i + 1.`],
  [`Inverser une liste`, `Écris un algorithme qui inverse la liste [1, 2, 3] et l’affiche.`, `DEBUT\nliste <- [1, 2, 3]\ninverse <- []\nPOUR i DE 3 A 1 FAIRE\n  inverse <- inverse + [liste[i]]\nFIN POUR\nECRIRE inverse\nFIN`, [/POUR/, /inverse/i, /ECRIRE/], `Parcours la liste de l’indice 3 à l’indice 1.`],
  [`Calculer la somme d’une liste`, `Écris un algorithme qui calcule la somme des éléments de [1, 2, 3].`, `DEBUT\nliste <- [1, 2, 3]\nsomme <- 0\nPOUR i DE 1 A 3 FAIRE\n  somme <- somme + liste[i]\nFIN POUR\nECRIRE somme\nFIN`, [/POUR/, /somme/, /ECRIRE/], `Ajoute chaque élément à la variable somme.`],
  [`Trouver le maximum d’une liste`, `Écris un algorithme qui affiche le maximum de [3, 7, 2].`, `DEBUT\nliste <- [3, 7, 2]\nmax <- liste[1]\nPOUR i DE 2 A 3 FAIRE\n  SI liste[i] > max ALORS\n    max <- liste[i]\n  FIN SI\nFIN POUR\nECRIRE max\nFIN`, [/POUR/, /SI/, /max/, /ECRIRE/], `Compare chaque élément au maximum courant.`],
  [`Compter les nombres pairs`, `Écris un algorithme qui compte les nombres pairs dans [1, 2, 3, 4].`, `DEBUT\nliste <- [1, 2, 3, 4]\nnombre <- 0\nPOUR i DE 1 A 4 FAIRE\n  SI liste[i] % 2 = 0 ALORS\n    nombre <- nombre + 1\n  FIN SI\nFIN POUR\nECRIRE nombre\nFIN`, [/POUR/, /SI/, /%/, /ECRIRE/], `Incrémente un compteur quand l’élément est pair.`],
  [`Rechercher un élément`, `Écris un algorithme qui demande une cible et indique si elle est dans [4, 8, 15].`, `DEBUT\nliste <- [4, 8, 15]\nLIRE cible\ntrouve <- faux\nPOUR i DE 1 A 3 FAIRE\n  SI liste[i] = cible ALORS\n    trouve <- vrai\n  FIN SI\nFIN POUR\nSI trouve ALORS\n  ECRIRE "trouvé"\nSINON\n  ECRIRE "non trouvé"\nFIN SI\nFIN`, [/LIRE/, /POUR/, /SI/, /ECRIRE/], `Utilise un booléen trouve pour mémoriser le résultat.`],
  [`Afficher les nombres pairs de 1 à 10`, `Écris un algorithme qui affiche les nombres pairs de 1 à 10.`, `DEBUT\nPOUR i DE 1 A 10 FAIRE\n  SI i % 2 = 0 ALORS\n    ECRIRE i\n  FIN SI\nFIN POUR\nFIN`, [/POUR/, /SI/, /%/, /ECRIRE/], `Ajoute un SI dans la boucle POUR.`]
].forEach(([title, text, solution, patterns, hint]) => T(title, text, solution, patterns, hint));

[
  [`Écris l’instruction qui affiche Bonjour.`, `ECRIRE "Bonjour"`, `Bonjour`, [`AFFICHER "Bonjour"`]],
  [`Écris l’instruction qui demande un nom.`, `LIRE nom`, `saisie utilisateur`],
  [`Écris l’instruction qui affiche la valeur de nom.`, `ECRIRE nom`, `valeur de nom`],
  [`Écris l’affectation qui stocke a + b dans somme.`, `somme <- a + b`, `somme`],
  [`Écris la condition qui affiche le maximum de a et b.`, `LIRE a LIRE b SI a > b ALORS ECRIRE a SINON ECRIRE b FIN SI`, `maximum de a et b`],
  [`Écris la boucle qui affiche de 1 à 5.`, `POUR i DE 1 A 5 FAIRE ECRIRE i FIN POUR`, `1 2 3 4 5`],
  [`Écris la boucle TANTQUE qui affiche de 1 à 5.`, `i <- 1 TANTQUE i <= 5 FAIRE ECRIRE i i <- i + 1 FIN TANTQUE`, `1 2 3 4 5`],
  [`Écris le calcul de 5! avec une boucle.`, `r <- 1 POUR i DE 1 A 5 FAIRE r <- r * i FIN POUR ECRIRE r`, `120`],
  [`Écris le test pair ou impair.`, `LIRE n SI n % 2 = 0 ALORS ECRIRE "pair" SINON ECRIRE "impair" FIN SI`, `pair ou impair`],
  [`Écris l’affichage inversé de [1, 2, 3].`, `liste <- [1, 2, 3] POUR i DE 3 A 1 FAIRE ECRIRE liste[i] FIN POUR`, `3 2 1`],
  [`Écris le calcul de la somme de 1 à 3.`, `somme <- 0 POUR i DE 1 A 3 FAIRE somme <- somme + i FIN POUR ECRIRE somme`, `6`],
  [`Écris la recherche du maximum de [3, 7, 2].`, `liste <- [3, 7, 2] max <- liste[1] POUR i DE 2 A 3 FAIRE SI liste[i] > max ALORS max <- liste[i] FIN SI FIN POUR ECRIRE max`, `maximum de la liste`],
  [`Écris la recherche d’une cible dans [4, 8, 15].`, `liste <- [4, 8, 15] LIRE cible POUR i DE 1 A 3 FAIRE SI liste[i] = cible ALORS ECRIRE "trouvé" FIN SI FIN POUR`, `trouvé ou non trouvé`],
  [`Écris l’affichage des nombres pairs de 1 à 10.`, `POUR i DE 1 A 10 FAIRE SI i % 2 = 0 ALORS ECRIRE i FIN SI FIN POUR`, `2 4 6 8 10`],
  [`Écris un algorithme minimal avec DEBUT et FIN.`, `DEBUT ECRIRE "Fin" FIN`, `Fin`]
].forEach(([text, ref, output, alts]) => C(text, ref, output, alts));

})(typeof window !== 'undefined' ? window : globalThis);
