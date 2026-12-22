'use strict';
(function (G) {
const { BANK, THEMES } = G.Bank;
const Q = (th, q, good, bad, why) => BANK.qcm.push({ th, gen: R => {
  const choices = R.shuffle([good, ...bad]);
  return { q, choices, ans: choices.indexOf(good), why };
} });
const T = (th, fn) => BANK.task.push({ th, gen: fn });
const C = (th, fn) => BANK.cmd.push({ th, gen: fn });

THEMES.python = 'Python';
THEMES.algo = 'Algorithmique (Awalgo)';

Q('python', `Que fait print("Bonjour") ?`, `Affiche Bonjour à l’écran`, [`Crée un fichier Bonjour`, `Demande une saisie`, `Calcule une addition`], `print affiche la valeur entre parenthèses dans la console.`);
Q('python', `Quelle affectation de variable est correcte en Python ?`, `age = 20`, [`age = = 20`, `$age = 20`, `var age = 20`], `En Python, on écrit simplement nom = valeur sans $ ni mot-clé var.`);
Q('python', `Quel caractère commence un commentaire en Python ?`, `#`, [`//`, `/*`, `--`], `Python utilise # pour les commentaires.`);
Q('python', `Que renvoie len("Linux") ?`, `5`, [`4`, `6`, `Linux`], `len compte les caractères : Linux contient 5 lettres.`);

Q('algo', `Que signifie l’opérateur <- en pseudocode ?`, `Une affectation de variable`, [`Une comparaison`, `Une boucle`, `Un affichage`], `En pseudocode, x <- 5 signifie que x reçoit la valeur 5.`);
Q('algo', `Que fait l’instruction AFFICHER x ?`, `Elle affiche la valeur de x`, [`Elle affecte x`, `Elle crée une variable`, `Elle termine l’algorithme`], `AFFICHER demande d’afficher une valeur à l’utilisateur.`);
Q('algo', `Quel mot termine une structure SI ... ALORS ... SINON ?`, `FIN SI`, [`FIN POUR`, `FIN`, `STOP`], `Une structure conditionnelle se termine avec FIN SI.`);
Q('algo', `Que fait POUR i DE 1 A n FAIRE ... FIN POUR ?`, `Répéter un traitement de 1 à n`, [`Créer une variable`, `Trier une liste`, `Afficher une erreur`], `POUR ... DE ... A ... FAIRE ... FIN POUR décrit une boucle.`);

T('python', () => ({
  title: 'Premier script Python',
  text: `Écris un script Python qui affiche Bonjour.`,
  starter: '# Ton code Python ici\n',
  sol: ['print("Bonjour")'],
  hint: `Utilise print("Bonjour").`,
  checkCode: source => [
    ['une instruction print est présente', /print\s*\(/.test(source)],
    ['Bonjour est affiché', /Bonjour/.test(source)]
  ]
}));
T('python', () => ({
  title: 'Addition de deux nombres',
  text: `Écris un script Python qui additionne 3 et 4 puis affiche le résultat.`,
  starter: '# Ton code Python ici\n',
  sol: ['a = 3\nb = 4\nprint(a + b)'],
  hint: `Stocke les nombres dans des variables puis utilise +.`,
  checkCode: source => [
    ['une addition est présente', /\+/.test(source)],
    ['le résultat est affiché', /print\s*\(/.test(source)]
  ]
}));
T('python', () => ({
  title: 'Pair ou impair',
  text: `Écris un script Python qui affiche pair si un nombre est divisible par 2, sinon impair.`,
  starter: '# Ton code Python ici\n',
  sol: ['n = 4\nif n % 2 == 0:\n    print("pair")\nelse:\n    print("impair")'],
  hint: `Utilise l’opérateur % et une structure if ... else.`,
  checkCode: source => [
    ['le modulo 2 est utilisé', /%\s*2/.test(source)],
    ['le résultat est affiché', /print\s*\(/.test(source)]
  ]
}));
T('python', () => ({
  title: 'Inverser une chaîne',
  text: `Écris un script Python qui inverse la chaîne Linux et affiche le résultat.`,
  starter: '# Ton code Python ici\n',
  sol: ['texte = "Linux"\nprint(texte[::-1])'],
  hint: `Utilise la tranche [::-1].`,
  checkCode: source => [
    ['la tranche inversée est utilisée', /\[\s*:\s*:\s*-1\s*\]/.test(source)],
    ['le résultat est affiché', /print\s*\(/.test(source)]
  ]
}));

T('algo', () => ({
  title: 'Somme d’une liste en pseudocode',
  text: `Écris en pseudocode un algorithme qui affiche la somme des nombres [1, 2, 3].`,
  starter: '// Ton pseudocode ici\n',
  sol: ['DEBUT\nsomme <- 0\nPOUR i DE 1 A 3 FAIRE\n  somme <- somme + i\nFIN POUR\nAFFICHER somme\nFIN'],
  hint: `Utilise DEBUT, POUR ... FAIRE, FIN POUR et AFFICHER.`,
  checkCode: source => [
    ['le début et la fin sont présents', /DEBUT/.test(source) && /FIN/.test(source)],
    ['une boucle est présente', /POUR/.test(source) && /FAIRE/.test(source)],
    ['le résultat est affiché', /AFFICHER/.test(source)]
  ]
}));
T('algo', () => ({
  title: 'Trouver le maximum en pseudocode',
  text: `Écris en pseudocode un algorithme qui compare 3 et 7 puis affiche le maximum.`,
  starter: '// Ton pseudocode ici\n',
  sol: ['DEBUT\na <- 3\nb <- 7\nSI a > b ALORS\n  AFFICHER a\nSINON\n  AFFICHER b\nFIN SI\nFIN'],
  hint: `Utilise SI ... ALORS ... SINON ... FIN SI et AFFICHER.`,
  checkCode: source => [
    ['une condition est présente', /SI/.test(source) && /ALORS/.test(source)],
    ['la comparaison est présente', />/.test(source)],
    ['le maximum est affiché', /AFFICHER/.test(source)]
  ]
}));
T('algo', () => ({
  title: 'Calculer une factorielle en pseudocode',
  text: `Écris en pseudocode un algorithme qui calcule la factorielle de 5 et affiche le résultat.`,
  starter: '// Ton pseudocode ici\n',
  sol: ['DEBUT\nn <- 5\nresultat <- 1\nPOUR i DE 1 A n FAIRE\n  resultat <- resultat * i\nFIN POUR\nAFFICHER resultat\nFIN'],
  hint: `Utilise une boucle POUR et l’opérateur *.`,
  checkCode: source => [
    ['une boucle est présente', /POUR/.test(source)],
    ['une multiplication est présente', /\*/.test(source)],
    ['le résultat est affiché', /AFFICHER/.test(source)]
  ]
}));
T('algo', () => ({
  title: 'Inverser une liste en pseudocode',
  text: `Écris en pseudocode un algorithme qui inverse la liste [1, 2, 3] et affiche le résultat.`,
  starter: '// Ton pseudocode ici\n',
  sol: ['DEBUT\nliste <- [1, 2, 3]\ninverse <- []\nPOUR i DE 3 A 1 FAIRE\n  inverse <- inverse + [liste[i]]\nFIN POUR\nAFFICHER inverse\nFIN'],
  hint: `Utilise une boucle POUR de 3 à 1 et AFFICHER.`,
  checkCode: source => [
    ['une boucle est présente', /POUR/.test(source)],
    ['la liste inversée est construite', /inverse/i.test(source)],
    ['le résultat est affiché', /AFFICHER/.test(source)]
  ]
}));

C('python', () => ({
  text: `Écris la commande Python qui affiche Bonjour.`,
  ref: 'print("Bonjour")',
  alts: ["print('Bonjour')"],
  output: 'Bonjour',
  hint: `Utilise print.`
}));
C('python', () => ({
  text: `Écris la commande Python qui affiche le résultat de 2 + 3.`,
  ref: 'print(2 + 3)',
  alts: ['print(2+3)'],
  output: '5',
  hint: `Affiche le résultat avec print.`
}));
C('python', () => ({
  text: `Écris la commande Python qui affiche la longueur de Linux.`,
  ref: 'print(len("Linux"))',
  alts: ["print(len('Linux'))"],
  output: '5',
  hint: `Utilise len.`
}));
C('python', () => ({
  text: `Écris la commande Python qui affiche le premier élément de [1, 2, 3].`,
  ref: 'print([1, 2, 3][0])',
  alts: ['print([1,2,3][0])'],
  output: '1',
  hint: `Les index Python commencent à 0.`
}));

C('algo', () => ({
  text: `Écris en pseudocode l’instruction qui affiche la somme de [1, 2, 3].`,
  ref: 'AFFICHER somme([1, 2, 3])',
  alts: ['AFFICHER somme([1,2,3])'],
  output: '6',
  hint: `Utilise AFFICHER et somme.`
}));
C('algo', () => ({
  text: `Écris en pseudocode l’instruction qui affiche le maximum de 3 et 7.`,
  ref: 'AFFICHER maximum(3, 7)',
  alts: ['AFFICHER maximum(3,7)'],
  output: '7',
  hint: `Utilise AFFICHER et maximum.`
}));
C('algo', () => ({
  text: `Écris en pseudocode l’instruction qui calcule 5!.`,
  ref: 'AFFICHER factorielle(5)',
  output: '120',
  hint: `Utilise AFFICHER et factorielle.`
}));
C('algo', () => ({
  text: `Écris en pseudocode l’instruction qui inverse [1, 2, 3].`,
  ref: 'AFFICHER inverser([1, 2, 3])',
  alts: ['AFFICHER inverser([1,2,3])'],
  output: '[3, 2, 1]',
  hint: `Utilise AFFICHER et inverser.`
}));

const originalEvalCmd = G.Bank.evalCmd;
const normalizeCode = value => String(value ?? '').trim().replace(/\s+/g, ' ');
const canonicalCode = value => String(value ?? '').toLowerCase();
G.Bank.canonicalCode = canonicalCode;
const extractInstruction = value => {
  const match = String(value ?? '').match(/Debut([\s\S]*)\bFin\b/i);
  return match ? match[1] : value;
};
G.Bank.evalCmd = (exercise, line) => {
  if (exercise.th !== 'python' && exercise.th !== 'algo') return originalEvalCmd(exercise, line);
  const candidates = [exercise.ref, ...(exercise.alts || [])];
  const sources = [line, extractInstruction(line)];
  const exact = candidates.some(candidate => sources.some(source => normalizeCode(candidate) === normalizeCode(source)));
  if (exact) return { ok: true, out: exercise.output || '', warning: null, must: false, outOk: false, stOk: false };
  const equivalent = candidates.some(candidate => sources.some(source => canonicalCode(candidate) === canonicalCode(source)));
  if (equivalent) return {
    ok: true,
    out: exercise.output || '',
    warning: 'Ton code est correct, mais la casse diffère de la solution (majuscules/minuscules).',
    must: false,
    outOk: false,
    stOk: false
  };
  return { ok: false, out: 'Code non reconnu', warning: null, must: false, outOk: false, stOk: false };
};

})(typeof window !== 'undefined' ? window : globalThis);
