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
THEMES.algo = 'Algorithmique';

Q('python', `Que fait print("Bonjour") ?`, `Affiche Bonjour à l’écran`, [`Crée un fichier Bonjour`, `Demande une saisie`, `Calcule une addition`], `print affiche une valeur dans la console Python.`);
Q('python', `Quelle affectation de variable est correcte en Python ?`, `age = 20`, [`age = = 20`, `$age = 20`, `var age = 20`], `En Python, on écrit simplement nom = valeur sans $ ni mot-clé var.`);
Q('python', `Quel caractère commence un commentaire en Python ?`, `#`, [`//`, `/*`, `--`], `Python utilise # pour les commentaires.`);
Q('python', `Que renvoie len("Linux") ?`, `5`, [`4`, `6`, `Linux`], `len compte les caractères : Linux contient 5 lettres.`);

Q('algo', `Quelle est la complexité d’une recherche linéaire ?`, `O(n)`, [`O(1)`, `O(log n)`, `O(n²)`], `Une recherche linéaire examine les éléments un par un dans le pire cas.`);
Q('algo', `Quel prérequis est nécessaire pour une recherche dichotomique ?`, `Le tableau doit être trié`, [`Le tableau doit être vide`, `Le tableau doit contenir des doublons`, `Aucun prérequis`], `La recherche dichotomique divise l intervalle trié en deux à chaque étape.`);
Q('algo', `Que fait le tri à bulles ?`, `Il compare et échange des éléments adjacents`, [`Il trie par insertion`, `Il utilise un arbre`, `Il compte les occurrences`], `Le tri à bulles parcourt le tableau en comparant les éléments voisins.`);
Q('algo', `Que vaut la factorielle de 0 ?`, `1`, [`0`, `-1`, `Indefini`], `Par définition, 0! = 1.`);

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
  title: 'Somme d’une liste',
  text: `Écris un algorithme ou un script Python qui affiche la somme des nombres [1, 2, 3].`,
  starter: '# Ton algorithme ici\n',
  sol: ['nombres = [1, 2, 3]\nprint(sum(nombres))'],
  hint: `Tu peux utiliser sum ou une boucle for.`,
  checkCode: source => [
    ['un calcul de somme est présent', /(sum\s*\(|\bfor\b)/.test(source)],
    ['le résultat est affiché', /print\s*\(/.test(source)]
  ]
}));
T('algo', () => ({
  title: 'Trouver le maximum',
  text: `Écris un algorithme qui compare 3 et 7 puis affiche le maximum.`,
  starter: '# Ton algorithme ici\n',
  sol: ['a = 3\nb = 7\nif a > b:\n    print(a)\nelse:\n    print(b)'],
  hint: `Compare les deux valeurs avec >.`,
  checkCode: source => [
    ['une comparaison est présente', />/.test(source)],
    ['le maximum est affiché', /print\s*\(/.test(source)]
  ]
}));
T('algo', () => ({
  title: 'Calculer une factorielle',
  text: `Écris un algorithme qui calcule la factorielle de 5 et affiche le résultat.`,
  starter: '# Ton algorithme ici\n',
  sol: ['n = 5\nresultat = 1\nfor i in range(1, n + 1):\n    resultat = resultat * i\nprint(resultat)'],
  hint: `Multiplie successivement les entiers de 1 à n avec *.`,
  checkCode: source => [
    ['une multiplication est présente', /\*/.test(source)],
    ['le résultat est affiché', /print\s*\(/.test(source)]
  ]
}));
T('algo', () => ({
  title: 'Inverser une liste',
  text: `Écris un algorithme qui inverse la liste [1, 2, 3] et affiche le résultat.`,
  starter: '# Ton algorithme ici\n',
  sol: ['nombres = [1, 2, 3]\nprint(nombres[::-1])'],
  hint: `Utilise [::-1] ou .reverse().`,
  checkCode: source => [
    ['une inversion est présente', /(\[\s*:\s*:\s*-1\s*\]|\.reverse\s*\()/.test(source)],
    ['le résultat est affiché', /print\s*\(/.test(source)]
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
  text: `Écris une expression Python qui calcule la somme de [1, 2, 3].`,
  ref: 'print(sum([1, 2, 3]))',
  alts: ['print(sum([1,2,3]))'],
  output: '6',
  hint: `Utilise sum.`
}));
C('algo', () => ({
  text: `Écris une expression Python qui affiche le maximum de 3 et 7.`,
  ref: 'print(max(3, 7))',
  alts: ['print(max(3,7))'],
  output: '7',
  hint: `Utilise max.`
}));
C('algo', () => ({
  text: `Écris une expression Python qui calcule 5! par multiplication.`,
  ref: 'print(5 * 4 * 3 * 2 * 1)',
  output: '120',
  hint: `Multiplie les nombres de 5 à 1.`
}));
C('algo', () => ({
  text: `Écris une expression Python qui inverse [1, 2, 3].`,
  ref: 'print([1, 2, 3][::-1])',
  alts: ['print([1,2,3][::-1])'],
  output: '[3, 2, 1]',
  hint: `Utilise la tranche [::-1].`
}));

const originalEvalCmd = G.Bank.evalCmd;
const normalizeCode = value => String(value ?? '').trim().replace(/\s+/g, ' ');
G.Bank.evalCmd = (exercise, line) => {
  if (exercise.th !== 'python' && exercise.th !== 'algo') return originalEvalCmd(exercise, line);
  const candidates = [exercise.ref, ...(exercise.alts || [])];
  const ok = candidates.some(candidate => normalizeCode(candidate) === normalizeCode(line));
  return { ok, out: ok ? (exercise.output || '') : 'Code non reconnu', must: false, outOk: false, stOk: false };
};

})(typeof window !== 'undefined' ? window : globalThis);
