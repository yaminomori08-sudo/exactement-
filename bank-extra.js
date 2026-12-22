'use strict';
(function (G) {
const { BANK } = G.Bank;
const code = s => `<code>${s}</code>`;
const Q = (th, q, good, bad, why) => BANK.qcm.push({ th, gen: R => {
  const choices = R.shuffle([good, ...bad]);
  return { q, choices, ans: choices.indexOf(good), why };
} });
const T = (th, fn) => BANK.task.push({ th, gen: fn });
const C = (th, fn) => BANK.cmd.push({ th, gen: fn });

Q('bureautique', `Que fait ${code('stat')} ?`, 'Affiche des informations détaillées sur un fichier', ['Supprime le fichier', 'Change les permissions d’un fichier', 'Crée un lien'], `${code('stat')} affiche notamment la taille, les permissions, le propriétaire et les dates.`);
Q('bureautique', `Que fait ${code('du -sh donnees')} ?`, 'Affiche la taille totale du dossier de façon lisible', ['Affiche le contenu du dossier', 'Supprime le dossier', 'Change les permissions'], `${code('du -sh')} donne un total lisible pour le dossier.`);
Q('bureautique', `Que recherche ${code('find . -empty')} ?`, 'Les fichiers et dossiers vides', ['Les fichiers cachés', 'Les fichiers PDF', 'Les processus en cours'], `${code('find . -empty')} sélectionne les entrées vides.`);
Q('bureautique', `Que fait l’option ${code('ls -F')} ?`, 'Ajoute un indicateur de type aux noms', ['Affiche les droits détaillés', 'Trie par taille', 'Affiche les fichiers cachés uniquement'], `${code('ls -F')} ajoute notamment ${code('/')} pour les dossiers et ${code('*')} pour les exécutables.`);

Q('admin', `Que fait ${code('systemctl status ssh')} ?`, 'Affiche l’état du service SSH', ['Redémarre SSH', 'Supprime SSH', 'Affiche les utilisateurs'], `${code('systemctl status')} montre l’état et les messages d’une unité systemd.`);
Q('admin', `Que fait ${code('journalctl -u ssh')} ?`, 'Affiche les journaux du service SSH', ['Affiche les processus SSH', 'Crée un utilisateur SSH', 'Redémarre le réseau'], `${code('journalctl -u')} filtre les journaux systemd par unité.`);
Q('admin', `Que fait ${code('ss -tulpn')} ?`, 'Affiche les sockets en écoute et les processus associés', ['Affiche les utilisateurs connectés', 'Supprime les ports ouverts', 'Affiche l’espace disque'], `${code('ss -tulpn')} liste les sockets TCP/UDP avec les processus.`);
Q('admin', `Que fait ${code('crontab -l')} ?`, 'Affiche les tâches planifiées de l’utilisateur', ['Crée une tâche planifiée', 'Supprime le cron', 'Affiche les processus'], `${code('crontab -l')} liste le crontab de l’utilisateur courant.`);

Q('droit', `Que signifie ${code('chmod 640')} ?`, 'rw-r-----', ['rw-r--r--', 'rwxr-x---', 'rw-------'], `6 = rw- pour le propriétaire, 4 = r-- pour le groupe, 0 = aucun droit pour les autres.`);
Q('droit', `Que fait ${code('chmod -R 755 site')} ?`, 'Applique 755 récursivement au dossier et à son contenu', ['Applique 755 uniquement au dossier', 'Supprime le dossier', 'Change le propriétaire'], `L’option ${code('-R')} applique la commande récursivement.`);
Q('droit', `Que règle ${code('umask 027')} ?`, 'Le masque de création des fichiers et dossiers', ['Les permissions d’un fichier existant', 'Le propriétaire courant', 'Le shell par défaut'], `${code('umask')} définit les droits retirés lors de la création.`);

Q('script', `Que contient ${code('$0')} dans un script Bash ?`, 'Le nom du script', ['Le premier argument', 'Le nombre d’arguments', 'Le code de retour'], `${code('$0')} est le nom du script ; ${code('$1')} est son premier argument.`);
Q('script', `Que fait ${code('for f in *.txt; do … done')} ?`, 'Parcourt les fichiers correspondant au motif', ['Crée un fichier texte', 'Supprime les doublons', 'Exécute une seule commande'], `La boucle ${code('for')} itère sur les fichiers correspondant à ${code('*.txt')}.`);
Q('script', `Que fait ${code('export NOM=Alice')} ?`, 'Exporte la variable NOM dans l’environnement', ['Crée un fichier NOM', 'Affiche la date', 'Supprime la variable'], `${code('export')} rend la variable disponible pour les processus enfants.`);

Q('special', `Que fait ${code('2>&1')} ?`, 'Redirige stderr vers stdout', ['Redirige stdout vers stderr', 'Supprime les erreurs', 'Lance la commande en arrière-plan'], `${code('2>&1')} copie le descripteur d’erreur vers la sortie standard.`);
Q('special', `Que fait ${code('sort -u')} ?`, 'Trie et supprime les doublons', ['Trie numériquement seulement', 'Inverse l’ordre sans trier', 'Compte les lignes'], `${code('sort -u')} produit une liste triée sans lignes en double.`);
Q('special', `Que fait ${code('grep -c erreur log.txt')} ?`, 'Compte les lignes contenant erreur', ['Affiche les lignes sans erreur', 'Supprime les lignes avec erreur', 'Trie les erreurs'], `${code('grep -c')} affiche le nombre de lignes correspondantes.`);

T('bureautique', () => ({
  title: 'Créer un dossier et une note',
  text: `Créez le dossier ${code('cours')} puis le fichier ${code('cours/note.txt')} contenant ${code('Linux')}.`,
  setup: {},
  check: st => [
    ['le dossier est créé', st.isDir('cours')],
    ['la note contient Linux', st.read('cours/note.txt') === 'Linux\n']
  ],
  sol: ['mkdir -p cours && echo Linux > cours/note.txt'],
  hint: `${code('mkdir -p')} puis une redirection avec ${code('>')}.`
}));
T('bureautique', () => ({
  title: 'Copier et compléter',
  text: `Copiez ${code('a.txt')} dans ${code('b.txt')} puis ajoutez la ligne ${code('deux')} à la fin de ${code('b.txt')}.`,
  setup: { files: { 'a.txt': 'un\n' } },
  check: st => [
    ['la copie existe', st.isFile('b.txt')],
    ['le contenu est complet', st.read('b.txt') === 'un\ndeux\n'],
    ['l’original est intact', st.read('a.txt') === 'un\n']
  ],
  sol: ['cp a.txt b.txt && echo deux >> b.txt'],
  hint: `Utilisez ${code('cp')} puis ${code('>>')}.`
}));
T('bureautique', () => ({
  title: 'Rechercher des PDF',
  text: `Enregistrez dans ${code('pdfs.txt')} la liste des fichiers PDF du dossier courant et de ses sous-dossiers.`,
  setup: { files: { 'cv.pdf': 'x', 'docs/cours.pdf': 'x', 'docs/notes.txt': 'x' } },
  check: st => {
    const lines = st.lines('pdfs.txt') || [];
    return [
      ['deux résultats', lines.length === 2],
      ['le CV et le cours sont trouvés', lines.some(line => line.includes('cv.pdf')) && lines.some(line => line.includes('cours.pdf'))],
      ['notes.txt est exclu', !lines.some(line => line.includes('notes.txt'))]
    ];
  },
  sol: ["find . -name '*.pdf' > pdfs.txt"],
  hint: `${code('find . -name "*.pdf"')} avec une redirection.`
}));
T('bureautique', () => ({
  title: 'Compiler un rapport',
  text: `Créez ${code('rapport.txt')} en concaténant ${code('intro.txt')} puis ${code('conclusion.txt')}.`,
  setup: { files: { 'intro.txt': 'Bonjour\n', 'conclusion.txt': 'Fin\n' } },
  check: st => [
    ['le rapport existe', st.isFile('rapport.txt')],
    ['les deux parties sont dans le bon ordre', st.read('rapport.txt') === 'Bonjour\nFin\n']
  ],
  sol: ['cat intro.txt conclusion.txt > rapport.txt'],
  hint: `${code('cat fichier1 fichier2 > sortie')}.`
}));

T('admin', () => ({
  title: 'Créer un utilisateur et son groupe',
  text: `Créez le groupe ${code('projet')}, l’utilisateur ${code('luc')} avec son dossier personnel, puis ajoutez ${code('luc')} au groupe ${code('projet')}.`,
  setup: {},
  check: st => {
    const user = st.users().find(item => item.name === 'luc');
    const group = st.groups().find(item => item.name === 'projet');
    return [
      ['l’utilisateur existe', Boolean(user)],
      ['le groupe existe', Boolean(group)],
      ['luc appartient à projet', Boolean(group) && group.members.includes('luc')]
    ];
  },
  sol: ['sudo groupadd projet && sudo useradd -m luc && sudo usermod -aG projet luc'],
  hint: `${code('groupadd')}, ${code('useradd -m')} puis ${code('usermod -aG')}.`
}));
T('admin', () => ({
  title: 'Copier un fichier système',
  text: `Copiez ${code('/etc/hostname')} dans ${code('/tmp/hostname.txt')} avec les droits administrateur.`,
  setup: {},
  check: st => [
    ['la copie existe', st.isFile('/tmp/hostname.txt')],
    ['le contenu est correct', st.read('/tmp/hostname.txt') === 'linux-lab\n']
  ],
  sol: ['sudo cp /etc/hostname /tmp/hostname.txt'],
  hint: `${code('sudo cp source destination')}.`
}));
T('admin', () => ({
  title: 'Garder les deux dernières lignes du journal',
  text: `Enregistrez les deux dernières lignes de ${code('/var/log/syslog')} dans ${code('/tmp/derniers.txt')} avec sudo.`,
  setup: {},
  check: st => [
    ['le fichier existe', st.isFile('/tmp/derniers.txt')],
    ['deux lignes sont enregistrées', (st.lines('/tmp/derniers.txt') || []).length === 2]
  ],
  sol: ['sudo tail -n 2 /var/log/syslog > /tmp/derniers.txt'],
  hint: `${code('sudo tail -n 2 fichier > sortie')}.`
}));

T('droit', () => ({
  title: 'Protéger un secret',
  text: `Le fichier ${code('secret.txt')} est en ${code('644')}. Donnez-lui le mode ${code('600')}.`,
  setup: { files: { 'secret.txt': { c: 'secret\n', m: 0o644 } } },
  check: st => [['le mode est 600', st.mode('secret.txt') === 0o600]],
  sol: ['chmod 600 secret.txt'],
  hint: `${code('chmod 600 secret.txt')}.`
}));
T('droit', () => ({
  title: 'Changer le groupe d’un projet',
  text: `Donnez le groupe ${code('devs')} au fichier ${code('projet.txt')} avec sudo.`,
  setup: { files: { 'projet.txt': 'x' } },
  check: st => [['le groupe est devs', st.group('projet.txt') === 'devs']],
  sol: ['sudo chgrp devs projet.txt'],
  hint: `${code('sudo chgrp groupe fichier')}.`
}));
T('droit', () => ({
  title: 'Appliquer des droits récursivement',
  text: `Donnez le mode ${code('755')} au dossier ${code('site')} et à tout son contenu.`,
  setup: { files: { 'site/index.html': { c: 'x', m: 0o600 }, 'site/css/': { m: 0o700 }, 'site/': { m: 0o700 } } },
  check: st => [
    ['le dossier est en 755', st.mode('site') === 0o755],
    ['le fichier est en 755', st.mode('site/index.html') === 0o755],
    ['le sous-dossier est en 755', st.mode('site/css') === 0o755]
  ],
  sol: ['chmod -R 755 site'],
  hint: `${code('chmod -R 755 site')}.`
}));

T('script', () => ({
  title: 'Script de salutation',
  text: `Écrivez ${code('hello.sh')} qui affiche ${code('Bonjour etudiant')}, puis rendez-le exécutable.`,
  setup: {},
  solFiles: { 'hello.sh': '#!/bin/bash\necho "Bonjour $USER"\n' },
  sol: ['chmod +x hello.sh'],
  check: st => [
    ['le script est exécutable', (st.mode('hello.sh') & 0o111) !== 0],
    ['la sortie est correcte', st.runOn('hello.sh').out === 'Bonjour etudiant\n']
  ],
  hint: `Utilisez ${code('$USER')} et ${code('chmod +x')}.`
}));
T('script', () => ({
  title: 'Additionner deux arguments',
  text: `Écrivez ${code('addition.sh')} qui affiche la somme de ses deux arguments entiers, puis rendez-le exécutable.`,
  setup: {},
  solFiles: { 'addition.sh': '#!/bin/bash\necho $(($1 + $2))\n' },
  sol: ['chmod +x addition.sh'],
  check: st => [
    ['le script est exécutable', (st.mode('addition.sh') & 0o111) !== 0],
    ['3 + 4 affiche 7', st.runOn('addition.sh', ['3', '4']).out === '7\n']
  ],
  hint: `Utilisez ${code('$(( ))')} pour l’arithmétique.`
}));
T('script', () => ({
  title: 'Lister les fichiers texte',
  text: `Écrivez ${code('lister.sh')} qui affiche ${code('Fichier : NOM')} pour chaque fichier ${code('.txt')} du dossier, puis rendez-le exécutable.`,
  setup: { files: { 'a.txt': 'a', 'b.txt': 'b', 'c.md': 'c' } },
  solFiles: { 'lister.sh': '#!/bin/bash\nfor f in *.txt; do\n  echo "Fichier : $f"\ndone\n' },
  sol: ['chmod +x lister.sh'],
  check: st => [
    ['le script est exécutable', (st.mode('lister.sh') & 0o111) !== 0],
    ['les deux fichiers sont listés', st.runOn('lister.sh').out === 'Fichier : a.txt\nFichier : b.txt\n']
  ],
  hint: `${code('for f in *.txt; do … done')}.`
}));

T('special', () => ({
  title: 'Extraire les noms',
  text: `Le fichier ${code('eleves.csv')} contient ${code('nom;note')}. Créez ${code('noms.txt')} avec uniquement les noms.`,
  setup: { files: { 'eleves.csv': 'Awa;15\nYao;12\nFatou;18\n' } },
  check: st => [
    ['le fichier existe', st.isFile('noms.txt')],
    ['les noms sont corrects', st.read('noms.txt') === 'Awa\nYao\nFatou\n']
  ],
  sol: ["cut -d';' -f1 eleves.csv > noms.txt"],
  hint: `${code("cut -d';' -f1")}.`
}));
T('special', () => ({
  title: 'Trier les nombres décroissants',
  text: `Triez numériquement ${code('nombres.txt')} du plus grand au plus petit dans ${code('tries.txt')}.`,
  setup: { files: { 'nombres.txt': '3\n12\n7\n100\n' } },
  check: st => [
    ['le fichier existe', st.isFile('tries.txt')],
    ['l’ordre est correct', st.read('tries.txt') === '100\n12\n7\n3\n']
  ],
  sol: ['sort -nr nombres.txt > tries.txt'],
  hint: `${code('sort -nr')}.`
}));
T('special', () => ({
  title: 'Filtrer les erreurs',
  text: `Enregistrez dans ${code('erreurs.txt')} les lignes de ${code('app.log')} contenant ${code('ERROR')}.`,
  setup: { files: { 'app.log': 'INFO demarrage\nERROR disque\nINFO connexion\nERROR timeout\n' } },
  check: st => [
    ['le fichier existe', st.isFile('erreurs.txt')],
    ['seules les erreurs sont conservées', st.read('erreurs.txt') === 'ERROR disque\nERROR timeout\n']
  ],
  sol: ['grep ERROR app.log > erreurs.txt'],
  hint: `${code('grep ERROR app.log > erreurs.txt')}.`
}));

C('bureautique', () => ({
  text: `Affichez les trois premières lignes de ${code('texte.txt')}.`,
  setup: { files: { 'texte.txt': 'un\ndeux\ntrois\nquatre\n' } },
  ref: 'head -n 3 texte.txt',
  alts: ['head -3 texte.txt'],
  hint: `${code('head -n 3 fichier')}.`
}));
C('bureautique', () => ({
  text: `Affichez les deux dernières lignes de ${code('journal.txt')}.`,
  setup: { files: { 'journal.txt': 'un\ndeux\ntrois\n' } },
  ref: 'tail -n 2 journal.txt',
  alts: ['tail -2 journal.txt'],
  hint: `${code('tail -n 2 fichier')}.`
}));
C('bureautique', () => ({
  text: `Affichez le nombre de mots de ${code('poeme.txt')}.`,
  setup: { files: { 'poeme.txt': 'Le vent se lève\nil faut tenter\n' } },
  ref: 'wc -w poeme.txt',
  hint: `${code('wc -w')}.`
}));

C('admin', () => ({
  text: `Affichez le nom de l’utilisateur courant.`,
  setup: {},
  ref: 'whoami',
  alts: ['echo $USER', 'id -un'],
  hint: `${code('whoami')}.`
}));
C('admin', () => ({
  text: `Affichez votre UID, votre GID et vos groupes.`,
  setup: {},
  ref: 'id',
  hint: `${code('id')}.`
}));
C('admin', () => ({
  text: `Affichez l’espace disque des points de montage de façon lisible.`,
  setup: {},
  ref: 'df -h',
  hint: `${code('df -h')}.`
}));

C('droit', () => ({
  text: `Donnez le mode ${code('750')} au fichier ${code('script.sh')}.`,
  setup: { files: { 'script.sh': { c: 'x', m: 0o644 } } },
  ref: 'chmod 750 script.sh',
  alts: ['chmod u=rwx,g=rx,o= script.sh'],
  hint: `${code('chmod 750')}.`
}));
C('droit', () => ({
  text: `Retirez uniquement le droit d’exécution du propriétaire de ${code('outil.sh')}.`,
  setup: { files: { 'outil.sh': { c: 'x', m: 0o755 } } },
  ref: 'chmod u-x outil.sh',
  alts: ['chmod 655 outil.sh'],
  hint: `${code('chmod u-x')}.`
}));
C('droit', () => ({
  text: `Affichez les permissions détaillées des fichiers du dossier courant.`,
  setup: { files: { 'a.txt': { c: 'abc', m: 0o640 }, 'b.sh': { c: 'x', m: 0o755 } } },
  ref: 'ls -l',
  alts: ['ls -l .'],
  hint: `${code('ls -l')}.`
}));

C('script', () => ({
  text: `Créez la variable ${code('nom')} contenant ${code('Paul')}.`,
  setup: {},
  ref: 'nom=Paul',
  alts: ['nom="Paul"', "nom='Paul'"],
  hint: `${code('nom=Paul')}.`
}));
C('script', () => ({
  text: `La variable ${code('ville')} vaut ${code('Abidjan')}. Affichez sa valeur.`,
  setup: { vars: { ville: 'Abidjan' } },
  ref: 'echo $ville',
  alts: ['echo "$ville"', 'echo ${ville}'],
  hint: `${code('echo $ville')}.`
}));
C('script', () => ({
  text: `Exécutez ${code('salut.sh')} avec Bash sans modifier ses droits.`,
  setup: { files: { 'salut.sh': 'echo "Salut"\n' } },
  ref: 'bash salut.sh',
  alts: ['sh salut.sh', 'bash ./salut.sh', 'sh ./salut.sh'],
  hint: `${code('bash salut.sh')}.`
}));

C('special', () => ({
  text: `Affichez le premier champ de chaque ligne de ${code('/etc/passwd')}.`,
  setup: {},
  ref: 'cut -d: -f1 /etc/passwd',
  alts: ["cut -d ':' -f1 /etc/passwd"],
  hint: `${code('cut -d: -f1')}.`
}));
C('special', () => ({
  text: `Affichez ${code('nombres.txt')} trié numériquement.`,
  setup: { files: { 'nombres.txt': '10\n2\n33\n7\n' } },
  ref: 'sort -n nombres.txt',
  alts: ['sort -n < nombres.txt'],
  hint: `${code('sort -n')}.`
}));
C('special', () => ({
  text: `Affichez les lignes de ${code('app.log')} contenant ${code('error')} sans tenir compte de la casse.`,
  setup: { files: { 'app.log': 'Error: disque\ninfo: ok\nERROR: réseau\n' } },
  ref: 'grep -i error app.log',
  alts: ['grep -i "error" app.log'],
  hint: `${code('grep -i')}.`
}));
C('special', () => ({
  text: `Lancez ${code('sleep 60')} en arrière-plan.`,
  setup: {},
  ref: 'sleep 60 &',
  alts: ['sleep 60&'],
  hint: `Ajoutez ${code('&')} à la fin.`
}));

})(typeof window !== 'undefined' ? window : globalThis);
