'use strict';
(function (G) {
const { BANK } = G.Bank;
const Q = (th, q, good, bad) => BANK.qcm.push({ th, gen: R => {
  const choices = R.shuffle([good, ...bad]);
  return { q, choices, ans: choices.indexOf(good), why: `Bonne réponse : ${good}.` };
} });
const T = (th, fn) => BANK.task.push({ th, gen: fn });
const C = (th, fn) => BANK.cmd.push({ th, gen: fn });
const addQcm = (th, items) => items.forEach(([q, good, bad]) => Q(th, q, good, bad));
const addTasks = (th, items) => items.forEach(([title, solution, patterns]) => T(th, () => ({
  title,
  text: title,
  starter: th === 'python' ? '# Ton code Python ici\n' : '// Ton pseudocode ici\n',
  sol: [solution],
  hint: 'Vérifie les mots-clés et la structure demandés.',
  checkCode: source => patterns.map((pattern, index) => [`critère ${index + 1}`, pattern.test(source)])
})));
const addCommands = (th, items) => items.forEach(([text, ref, output]) => C(th, () => ({
  text,
  ref,
  output,
  hint: 'Utilise la syntaxe demandée.'
})));

addQcm('python', [
  [`Que fait print("Hello") ?`, `Affiche Hello`, [`Crée Hello`, `Lit Hello`, `Calcule Hello`]],
  [`Que fait input("Nom : ") ?`, `Demande une saisie`, [`Affiche Nom`, `Supprime Nom`, `Calcule Nom`]],
  [`Que renvoie len("abc") ?`, `3`, [`2`, `4`, `abc`]],
  [`Que fait "abc".upper() ?`, `ABC`, [`abc`, `Abc`, `aBc`]],
  [`Que fait "ABC".lower() ?`, `abc`, [`ABC`, `Abc`, `aBc`]],
  [`Que fait "a,b".split(",") ?`, `["a", "b"]`, [`["a,b"]`, `"a,b"`, `["a", "b", ""]`]],
  [`Que fait ",".join(["a", "b"]) ?`, `a,b`, [`["a", "b"]`, `ab`, `a b`]],
  [`Que fait "a-b".replace("-", "_") ?`, `a_b`, [`a-b`, `a_b_`, `ab`]],
  [`Que fait " abc ".strip() ?`, `abc`, [` abc `, `abc `, ` abc`]],
  [`Que renvoie type(5) ?`, `int`, [`str`, `float`, `bool`]],
  [`Que renvoie type("5") ?`, `str`, [`int`, `float`, `bool`]],
  [`Que fait [1, 2, 3][-1] ?`, `3`, [`1`, `2`, `0`]],
  [`Que fait [1, 2, 3][0] ?`, `1`, [`3`, `2`, `0`]],
  [`Que fait len([1, 2, 3]) ?`, `3`, [`1`, `2`, `4`]],
  [`Que fait list("abc") ?`, `['a', 'b', 'c']`, [`"abc"`, `["abc"]`, `[1, 2, 3]`]],
  [`Que fait bool(0) ?`, `False`, [`True`, `0`, `None`]]
]);

addQcm('algo', [
  [`Que signifie DEBUT ?`, `Début de l’algorithme`, [`Fin de la boucle`, `Affichage`, `Variable`]],
  [`Que signifie FIN ?`, `Fin de l’algorithme ou du bloc`, [`Début`, `Boucle`, `Condition`]],
  [`Que fait AFFICHER x ?`, `Affiche x`, [`Affecte x`, `Crée x`, `Calcule x`]],
  [`Que signifie x <- 5 ?`, `x reçoit 5`, [`x est égal à 5`, `x vaut 0`, `x est affiché`]],
  [`Que fait SI condition ALORS ?`, `Exécute les instructions si la condition est vraie`, [`Répète la condition`, `Affiche la condition`, `Termine le programme`]],
  [`Que fait SINON ?`, `Instructions alternatives si la condition est fausse`, [`Condition vraie`, `Boucle infinie`, `Début du programme`]],
  [`Que termine FIN SI ?`, `Une structure conditionnelle`, [`Une boucle`, `Une variable`, `Un affichage`]],
  [`Que fait POUR i DE 1 A 3 FAIRE ?`, `Répéter le bloc pour i = 1, 2, 3`, [`Créer i = 3`, `Afficher i`, `Supprimer i`]],
  [`Que termine FIN POUR ?`, `Une boucle POUR`, [`Une condition`, `Une variable`, `Un affichage`]],
  [`Que fait LIRE x ?`, `Demande une valeur à l’utilisateur`, [`Affiche x`, `Affecte 0 à x`, `Supprime x`]],
  [`Que fait ECRIRE x ?`, `Affiche x`, [`Lit x`, `Crée x`, `Calcule x`]],
  [`Que signifie une affectation avec <- ?`, `Stocker une valeur dans une variable`, [`Comparer deux valeurs`, `Afficher une valeur`, `Terminer un bloc`]],
  [`Que fait une boucle TANTQUE condition FAIRE ?`, `Répéter tant que la condition est vraie`, [`Exécuter une seule fois`, `Terminer le programme`, `Créer une liste`]],
  [`Que fait RETOURNER x ?`, `Renvoyer x depuis une fonction`, [`Arrêter le programme`, `Afficher x`, `Créer x`]],
  [`Que fait FONCTION nom() ?`, `Définir une fonction`, [`Appeler une fonction`, `Créer une variable`, `Afficher nom`]],
  [`Que fait PROCEDURE nom() ?`, `Définir une procédure`, [`Appeler une procédure`, `Créer une liste`, `Afficher nom`]]
]);

addTasks('python', [
  [`Afficher Hello avec print`, `print("Hello")`, [/print\s*\(/i, /Hello/i]],
  [`Additionner 2 et 5`, `a = 2\nb = 5\nprint(a + b)`, [/\+/, /print\s*\(/i]],
  [`Multiplier 4 par 5`, `print(4 * 5)`, [/\*/, /print\s*\(/i]],
  [`Afficher la longueur de Linux`, `print(len("Linux"))`, [/len\s*\(/i, /print\s*\(/i]],
  [`Mettre abc en majuscules`, `print("abc".upper())`, [/upper\s*\(/i, /print\s*\(/i]],
  [`Mettre ABC en minuscules`, `print("ABC".lower())`, [/lower\s*\(/i, /print\s*\(/i]],
  [`Séparer a,b en deux éléments`, `print("a,b".split(","))`, [/split\s*\(/i, /print\s*\(/i]],
  [`Joindre a et b avec une virgule`, `print(",".join(["a", "b"]))`, [/join\s*\(/i, /print\s*\(/i]],
  [`Remplacer - par _ dans a-b`, `print("a-b".replace("-", "_"))`, [/replace\s*\(/i, /print\s*\(/i]],
  [`Inverser la chaîne abc`, `print("abc"[::-1])`, [/\[\s*:\s*:\s*-1\s*\]/, /print\s*\(/i]],
  [`Afficher le premier élément de [1, 2, 3]`, `print([1, 2, 3][0])`, [/\[0\]/, /print\s*\(/i]]
]);

addTasks('algo', [
  [`Afficher Hello en pseudocode`, `DEBUT\nAFFICHER "Hello"\nFIN`, [/DEBUT/, /AFFICHER/i, /FIN/]],
  [`Calculer la somme de 1 à 3 avec une boucle`, `DEBUT\nsomme <- 0\nPOUR i DE 1 A 3 FAIRE\n  somme <- somme + i\nFIN POUR\nAFFICHER somme\nFIN`, [/POUR/, /FAIRE/, /AFFICHER/]],
  [`Comparer 3 et 7 avec une condition`, `DEBUT\na <- 3\nb <- 7\nSI a > b ALORS\n  AFFICHER a\nSINON\n  AFFICHER b\nFIN SI\nFIN`, [/SI/, /ALORS/, /SINON/, /FIN SI/]],
  [`Calculer 5! avec une boucle`, `DEBUT\nn <- 5\nr <- 1\nPOUR i DE 1 A n FAIRE\n  r <- r * i\nFIN POUR\nAFFICHER r\nFIN`, [/POUR/, /\*/, /AFFICHER/]],
  [`Inverser [1, 2, 3] avec une boucle`, `DEBUT\nliste <- [1, 2, 3]\ninverse <- []\nPOUR i DE 3 A 1 FAIRE\n  inverse <- inverse + [liste[i]]\nFIN POUR\nAFFICHER inverse\nFIN`, [/POUR/, /inverse/i, /AFFICHER/]],
  [`Demander un nom puis l’afficher`, `DEBUT\nLIRE nom\nAFFICHER nom\nFIN`, [/LIRE/, /AFFICHER/]],
  [`Afficher Linux avec ECRIRE`, `DEBUT\nECRIRE "Linux"\nFIN`, [/ECRIRE/, /FIN/]],
  [`Créer une fonction somme`, `FONCTION somme(a, b)\n  RETOURNER a + b\nFIN FONCTION\nDEBUT\nAFFICHER somme(2, 3)\nFIN`, [/FONCTION/, /RETOURNER/, /AFFICHER/]],
  [`Créer une procédure saluer`, `PROCEDURE saluer()\n  ECRIRE "Bonjour"\nFIN PROCEDURE\nDEBUT\nsaluer()\nFIN`, [/PROCEDURE/, /ECRIRE/, /saluer/i]],
  [`Afficher 1 à 3 avec TANTQUE`, `DEBUT\ni <- 1\nTANTQUE i <= 3 FAIRE\n  ECRIRE i\n  i <- i + 1\nFIN TANTQUE\nFIN`, [/TANTQUE/, /FAIRE/, /ECRIRE/]],
  [` Tester pair ou impair en pseudocode`, `DEBUT\nn <- 4\nSI n % 2 = 0 ALORS\n  ECRIRE "pair"\nSINON\n  ECRIRE "impair"\nFIN SI\nFIN`, [/SI/, /%/, /ECRIRE/]]
]);

addCommands('python', [
  [`Afficher Hello en Python`, `print("Hello")`, `Hello`],
  [`Afficher 2 + 5 en Python`, `print(2 + 5)`, `7`],
  [`Afficher 4 * 5 en Python`, `print(4 * 5)`, `20`],
  [`Afficher la longueur de Linux`, `print(len("Linux"))`, `5`],
  [`Mettre abc en majuscules`, `print("abc".upper())`, `ABC`],
  [`Mettre ABC en minuscules`, `print("ABC".lower())`, `abc`],
  [`Séparer a,b en Python`, `print("a,b".split(","))`, `['a', 'b']`],
  [`Joindre a et b avec une virgule`, `print(",".join(["a", "b"]))`, `a,b`],
  [`Remplacer - par _ dans a-b`, `print("a-b".replace("-", "_"))`, `a_b`],
  [`Inverser abc en Python`, `print("abc"[::-1])`, `cba`],
  [`Afficher le premier élément de [1, 2, 3]`, `print([1, 2, 3][0])`, `1`]
]);

addCommands('algo', [
  [`Afficher Hello en pseudocode`, `AFFICHER "Hello"`, `Hello`],
  [`Afficher la somme de [1, 2, 3]`, `AFFICHER somme([1, 2, 3])`, `6`],
  [`Afficher le maximum de 3 et 7`, `AFFICHER maximum(3, 7)`, `7`],
  [`Calculer 5! en pseudocode`, `AFFICHER factorielle(5)`, `120`],
  [`Inverser [1, 2, 3] en pseudocode`, `AFFICHER inverser([1, 2, 3])`, `[3, 2, 1]`],
  [`Demander un nom en pseudocode`, `LIRE nom`, `saisie utilisateur`],
  [`Afficher Linux avec ECRIRE`, `ECRIRE "Linux"`, `Linux`],
  [`Afficher la somme de 2 et 3`, `AFFICHER somme(2, 3)`, `5`],
  [`Appeler la procédure saluer`, `saluer()`, `Bonjour`],
  [`Afficher 1 à 3 avec TANTQUE`, `TANTQUE i <= 3 FAIRE`, `1 2 3`],
  [`Tester pair ou impair en pseudocode`, `SI n % 2 = 0 ALORS ECRIRE "pair" SINON ECRIRE "impair" FIN SI`, `pair`]
]);

})(typeof window !== 'undefined' ? window : globalThis);
