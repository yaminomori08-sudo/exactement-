'use strict';
(function () {
const { BANK, THEMES, rng, buildShell, ctx, evalCmd, canonicalCode } = window.Bank;
const { computeGrade, scoreSession, createSessionTimer, timerRemaining, formatTimer } = window.Grading;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SPECIAL_KEYS = ['<', '>', '|', '/', '\\', '&', '$', '#', '*', '(', ')', '[', ']', '{', '}', ';', "'", '"', '`'];
function specialKeysHTML() {
  return `<div class="special-keys" aria-label="Signes spéciaux">${SPECIAL_KEYS.map(key => `<button type="button" class="btn sm special-key" data-key="${esc(key)}" aria-label="Insérer ${esc(key)}">${esc(key)}</button>`).join('')}</div>`;
}
function bindSpecialKeys(input, root = document) {
  root.querySelectorAll('.special-key').forEach(button => {
    button.onclick = () => {
      const key = button.dataset.key;
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? input.value.length;
      input.value = input.value.slice(0, start) + key + input.value.slice(end);
      const position = start + key.length;
      input.focus();
      input.setSelectionRange(position, position);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    };
  });
}
function highlightCode(source, theme) {
  const pythonKeywords = new Set(['if', 'else', 'elif', 'for', 'while', 'in', 'def', 'return', 'import', 'from', 'as', 'and', 'or', 'not', 'true', 'false', 'none', 'break', 'continue', 'class', 'try', 'except', 'finally', 'with', 'lambda', 'pass', 'raise', 'yield', 'global', 'nonlocal', 'assert', 'del', 'is']);
  const pseudoKeywords = new Set(['algorithme', 'variable', 'constante', 'debut', 'fin', 'si', 'alors', 'sinon', 'finsi', 'selon', 'que', 'vaut', 'finsq', 'tant', 'faire', 'fintq', 'pour', 'de', 'a', 'par', 'finpr', 'fonction', 'procedure', 'renvoie', 'lire', 'ecrire', 'entier', 'reel', 'caractere', 'texte', 'logique', 'tableau', 'mod', 'div', 'et', 'ou', 'non', 'vrai', 'faux']);
  const keywords = theme === 'python' ? pythonKeywords : pseudoKeywords;
  const pattern = /(#[^\n]*|\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|[A-Za-z_][A-Za-z0-9_]*|<-|←|==|!=|<=|>=|≠|≤|≥|[+\-*/%<>=&|!])/g;
  let html = '', last = 0, match;
  while ((match = pattern.exec(source)) !== null) {
    html += esc(source.slice(last, match.index));
    const token = match[0];
    let className = '';
    if (token.startsWith('#') || token.startsWith('//') || token.startsWith('/*')) className = 'tok-comment';
    else if (token.startsWith('"') || token.startsWith("'")) className = 'tok-string';
    else if (/^\d/.test(token)) className = 'tok-number';
    else if (/^[A-Za-z_]/.test(token)) {
      const lower = token.toLowerCase();
      if (keywords.has(lower)) className = 'tok-keyword';
      else if (source[pattern.lastIndex] === '(') className = 'tok-function';
    } else className = 'tok-operator';
    html += className ? `<span class="${className}">${esc(token)}</span>` : esc(token);
    last = pattern.lastIndex;
  }
  html += esc(source.slice(last));
  return html;
}
function initCodeEditor(input, theme) {
  const highlight = $('#code-highlight');
  const update = () => {
    highlight.innerHTML = highlightCode(input.value, theme);
    highlight.scrollTop = input.scrollTop;
    highlight.scrollLeft = input.scrollLeft;
  };
  input.addEventListener('input', update);
  input.addEventListener('scroll', update);
  update();
}
const TYPES = { qcm: { label: 'QCM', n: 6 }, task: { label: 'Tâche', n: 3 }, cmd: { label: 'Commande', n: 3 } };
const TKEYS = Object.keys(THEMES);
const isCodeTheme = th => th === 'python' || th === 'algo';
const SUBJECTS = {
  linux: { label: 'Linux', themes: ['bureautique', 'admin', 'droit', 'script', 'special'] },
  python: { label: 'Python', themes: ['python'] },
  algo: { label: 'Algorithmique', themes: ['algo'] }
};
let store = { seen: {}, hist: [] };
try { const s = localStorage.getItem('linuxlab1'); if (s) store = Object.assign(store, JSON.parse(s)); } catch (e) { }
const save = () => { try { localStorage.setItem('linuxlab1', JSON.stringify(store)); } catch (e) { } };

const TIMER_CHOICES = [1, 5, 10, 15, 20, 30, 60];
let S = null, selThemes = [...SUBJECTS.linux.themes], quitArm = false;
let timerWanted = false, timerMinutes = 10, timerInterval = null;

/* ---------- session ---------- */
function newSession(themes) {
  const R = rng((Date.now() ^ (Math.random() * 4294967296)) >>> 0); const items = [];
  [['qcm', 6], ['task', 3], ['cmd', 3]].forEach(([type, n]) => {
    const pool = BANK[type].map((e, i) => ({ e, i })).filter(x => themes.includes(x.e.th));
    let seen = store.seen[type] || []; let fresh = pool.filter(x => !seen.includes(x.i));
    if (fresh.length < n) { store.seen[type] = seen = []; fresh = pool; }
    const order = R.shuffle(themes); const chosen = []; let k = 0;
    while (chosen.length < n) {
      const th = order[k++ % order.length];
      const unused = fresh.filter(x => x.e.th === th && !chosen.includes(x));
      const available = unused.length ? unused : fresh.filter(x => x.e.th === th);
      const c = R.shuffle(available);
      if (c.length) chosen.push(c[0]); else if (k > 60) { chosen.push(R.shuffle(fresh.filter(x => !chosen.includes(x)))[0]); }
    }
    chosen.forEach(x => {
      (store.seen[type] = store.seen[type] || []).push(x.i);
      const g = x.e.gen(R); const it = Object.assign({ type, th: x.e.th, id: type + x.i }, g, { st: { done: false, ok: false, revealed: false, tries: 0 } });
      if (type === 'task' && !isCodeTheme(it.th)) initTerm(it);
      else if (type === 'task') {
        it.code = it.starter || '';
        it.res = null;
        it.hintOn = false;
        it.confirmSol = false;
      }
      items.push(it);
    });
  });
  const timer = createSessionTimer(timerWanted, timerMinutes);
  save(); return { items, idx: 0, themes, finished: false, timer };
}
function initTerm(it) {
  it.sh = buildShell(it.setup); it.tlog = [{ k: 'out', t: 'Terminal Linux simulé. Vous êtes « etudiant » (sudo disponible). Tapez vos commandes ; « nano fichier » ouvre un éditeur.\n' }]; it.thist = []; it.hp = 0; it.res = null; it.editing = null; it.hintOn = false; it.confirmSol = false;
  it.sh.editor = (path, content, name) => { it.editing = { path, content, name }; };
}
const ps1 = it => { const sh = it.sh; let d = sh.cwd; if (d === '/home/etudiant') d = '~'; else if (d.startsWith('/home/etudiant/')) d = '~' + d.slice(14); return `${sh.user}@linux:${d}${sh.user === 'root' ? '#' : '$'}`; };

/* ---------- vues ---------- */
function render() {
  stopTimer();
  const app = $('#app'); window.scrollTo(0, 0);
  if (!S) { app.innerHTML = homeHTML(); bindHome(); }
  else if (S.finished) { app.innerHTML = resultHTML(); bindResult(); }
  else { app.innerHTML = sessionHTML(); bindSession(); startTimer(); }
}
function homeHTML() {
  const h = store.hist || [];
  const avg = h.length ? (h.reduce((sum, x) => sum + Number(computeGrade(x.s, 12).percent), 0) / h.length).toFixed(1) : null;
  const best = h.length ? Math.max(...h.map(x => Number(computeGrade(x.s, 12).percent))).toFixed(1) : null;
  const counts = Object.fromEntries(Object.entries(SUBJECTS).map(([key, subject]) => [key,
    BANK.qcm.filter(e => subject.themes.includes(e.th)).length +
    BANK.task.filter(e => subject.themes.includes(e.th)).length +
    BANK.cmd.filter(e => subject.themes.includes(e.th)).length
  ]));
  return `<header class="hero"><div class="brand"><span class="logo">$_</span> Linux Lab</div>
  <h1>Prépare tes examens Linux, Python et algorithmique</h1>
  <p class="lead">Choisis un sujet : Linux, Python ou Algorithmique. Chaque sujet a ses propres exercices et son éditeur, avec le même format de session.</p></header>
  <main class="wrap">
  <section class="card"><h2 class="h">Commandes de base Linux</h2><p class="muted small">À revoir avant de commencer.</p><ul class="how">${[
    ['pwd', 'Affiche le dossier courant'],
    ['ls', 'Liste les fichiers'],
    ['cd', 'Change de dossier'],
    ['mkdir', 'Crée un dossier'],
    ['touch', 'Crée un fichier vide'],
    ['cat', 'Affiche le contenu d’un fichier'],
    ['grep', 'Recherche un texte'],
    ['cp', 'Copie un fichier'],
    ['mv', 'Déplace ou renomme un fichier'],
    ['rm', 'Supprime un fichier ou un dossier'],
    ['chmod', 'Change les permissions'],
    ['sudo', 'Exécute une commande en administrateur']
  ].map(([command, role]) => `<li><code>${command}</code> — ${role}</li>`).join('')}</ul></section>
  <section class="card"><h2 class="h">Une session</h2>
   <div class="trio"><div class="tri qcm"><b>6</b><span>QCM</span></div><div class="tri task"><b>3</b><span>Tâches dans le terminal</span></div><div class="tri cmd"><b>3</b><span>Commandes à donner</span></div></div>
   <h3 class="h3">Choisis ton sujet</h3>
   <div class="chips" id="chips">${Object.entries(SUBJECTS).map(([key, subject]) => {
     const selected = selThemes.length === subject.themes.length && selThemes.every(th => subject.themes.includes(th));
     return `<button class="chip ${selected ? 'on' : ''}" data-subject="${key}" aria-pressed="${selected}">${subject.label}<small>${counts[key]}</small></button>`;
   }).join('')}</div>
   <div class="timer-settings">
    <label class="timer-choice"><input type="checkbox" id="timer-enabled" ${timerWanted ? 'checked' : ''}> Souhaitez-vous un timer ?</label>
    <div class="timer-duration" ${timerWanted ? '' : 'hidden'}>
     <label for="timer-duration">Durée</label>
     <select id="timer-duration">${TIMER_CHOICES.map(minutes => `<option value="${minutes}" ${minutes === timerMinutes ? 'selected' : ''}>${minutes} minute${minutes > 1 ? 's' : ''}</option>`).join('')}</select>
    </div>
    <p class="muted small">Sans timer, aucun compte à rebours. Les exercices non vérifiés comptent pour 0.</p>
   </div>
   <button class="btn primary big" id="start" ${selThemes.length ? '' : 'disabled'}>Démarrer une session</button>
   <p class="muted small">${BANK.qcm.length} QCM · ${BANK.task.length} tâches · ${BANK.cmd.length} commandes en banque. Les exercices et leurs données changent à chaque session ; ceux déjà vus sont évités tant qu'il en reste de nouveaux.</p>
  </section>
  <section class="card"><h2 class="h">Comment ça marche</h2><ul class="how">
   <li><b>QCM</b> : une seule bonne réponse, correction et explication immédiates.</li>
   <li><b>Tâche</b> : réalisez la consigne dans le terminal Linux ou l’éditeur de code Python/algorithmique, puis cliquez sur « Vérifier ».</li>
   <li><b>Commande</b> : donne la commande ou le code demandé ; il est vérifié automatiquement.</li>
   <li>Une solution affichée = 0 point pour l'exercice. Note finale sur 12, convertie sur 20.</li></ul></section>
  ${h.length ? `<section class="card"><h2 class="h">Tes résultats</h2><div class="stats"><div><b>${h.length}</b><span>sessions</span></div><div><b>${avg} %</b><span>moyenne</span></div><div><b>${best} %</b><span>meilleur score</span></div></div></section>` : ''}
  </main>`;
}
function bindHome() {
  $('#chips').onclick = e => {
    const button = e.target.closest('[data-subject]');
    if (!button) return;
    selThemes = [...SUBJECTS[button.dataset.subject].themes];
    render();
  };
  const timerToggle = $('#timer-enabled');
  timerToggle.onchange = () => { timerWanted = timerToggle.checked; render(); };
  $('#timer-duration').onchange = event => { timerMinutes = Number(event.target.value); };
  $('#start').onclick = () => { S = newSession(selThemes); quitArm = false; render(); };
}
const cur = () => S.items[S.idx];
function pills() {
  return S.items.map((it, i) => { let c = 'pill ' + it.type; if (it.st.done) c += it.st.ok ? ' ok' : ' ko'; if (i === S.idx) c += ' cur'; return `<button class="${c}" data-go="${i}" aria-label="Exercice ${i + 1}">${it.st.done ? (it.st.ok ? '✓' : '✗') : i + 1}</button>`; }).join('');
}
function timerHTML() {
  if (!S.timer || !S.timer.enabled) return '';
  const remaining = timerRemaining(S.timer);
  return `<span class="timer ${remaining <= 60 ? 'urgent' : ''}" id="timer" role="timer" aria-label="Temps restant"><span aria-hidden="true">⏱</span> <b id="timer-value">${formatTimer(remaining)}</b></span>`;
}
function sessionHTML() {
  const it = cur(); const same = S.items.filter(x => x.type === it.type); const k = same.indexOf(it) + 1;
  const answered = S.items.filter(x => x.st.done).length;
  return `<div class="bar"><div class="brand sm"><span class="logo">$_</span> Linux Lab</div><div class="barr">${timerHTML()}<span class="muted small">${answered}/12 terminés</span><button class="btn ghost sm" id="quit">${quitArm ? 'Confirmer : quitter' : 'Quitter'}</button></div></div>
  <div class="pills">${pills()}</div>
  <main class="wrap"><div class="meta"><span class="tag ${it.type}">${TYPES[it.type].label} ${k}/${TYPES[it.type].n}</span><span class="tag th">${THEMES[it.th]}</span></div>
  ${it.type === 'qcm' ? qcmHTML(it) : it.type === 'task' ? (isCodeTheme(it.th) ? codeTaskHTML(it) : taskHTML(it)) : (isCodeTheme(it.th) ? codeCmdHTML(it) : cmdHTML(it))}
  <div class="nav"><button class="btn" id="prev" ${S.idx === 0 ? 'disabled' : ''}>← Précédent</button>
   ${S.idx < 11 ? `<button class="btn ${it.st.done ? 'primary' : ''}" id="next">Suivant →</button>` : `<button class="btn primary" id="finish">Terminer la session</button>`}</div>
  ${S.idx < 11 ? `<div class="center"><button class="btn ghost sm" id="finish2">Terminer maintenant et voir la note</button></div>` : ''}
  </main>${it.type === 'task' && it.editing ? editorHTML(it) : ''}`;
}
function stopTimer() {
  if (timerInterval !== null) { clearInterval(timerInterval); timerInterval = null; }
}
function startTimer() {
  stopTimer();
  if (!S || S.finished || !S.timer || !S.timer.enabled) return;
  const tick = () => {
    if (!S || S.finished || !S.timer || !S.timer.enabled) { stopTimer(); return; }
    const remaining = timerRemaining(S.timer);
    const value = $('#timer-value');
    if (value) value.textContent = formatTimer(remaining);
    const timer = $('#timer');
    if (timer) timer.classList.toggle('urgent', remaining <= 60);
    if (remaining <= 0) finish();
  };
  tick();
  if (S && !S.finished && S.timer && S.timer.enabled) timerInterval = setInterval(tick, 1000);
}
function bindSession() {
  const it = cur();
  document.querySelector('.pills').onclick = e => { const b = e.target.closest('[data-go]'); if (b) { S.idx = +b.dataset.go; quitArm = false; render(); } };
  $('#quit').onclick = () => { if (!quitArm) { quitArm = true; render(); } else { S = null; quitArm = false; render(); } };
  $('#prev').onclick = () => { S.idx--; render(); };
  if ($('#next')) $('#next').onclick = () => { S.idx++; render(); };
  const fin = () => { finish(); };
  if ($('#finish')) $('#finish').onclick = fin; if ($('#finish2')) $('#finish2').onclick = fin;
  if (it.type === 'qcm') bindQcm(it);
  else if (it.type === 'task') { if (isCodeTheme(it.th)) bindCodeTask(it); else bindTask(it); }
  else { if (isCodeTheme(it.th)) bindCodeCmd(it); else bindCmd(it); }
}
function finish() {
  if (!S || S.finished) return;
  S.finished = true; stopTimer(); const s = scoreSession(S.items); store.hist = [...(store.hist || []), { t: Date.now(), s }].slice(-30); save(); render();
}

/* ---- QCM ---- */
function qcmHTML(it) {
  const d = it.st.done;
  return `<section class="card"><h2 class="q">${it.q}</h2><div class="choices">${it.choices.map((c, i) => {
    let cls = 'ch'; if (d) { if (i === it.ans) cls += ' good'; else if (i === it.sel) cls += ' bad'; } else if (i === it.sel) cls += ' sel';
    return `<button class="${cls}" data-ch="${i}" ${d ? 'disabled' : ''}><span class="k">${'ABCD'[i]}</span><span>${c}</span></button>`;
  }).join('')}</div>
  ${d ? `<div class="fb ${it.st.ok ? 'good' : 'bad'}"><b>${it.st.ok ? 'Bonne réponse !' : 'Pas tout à fait.'}</b> ${it.why}</div>` : `<button class="btn primary" id="valid" ${it.sel == null ? 'disabled' : ''}>Valider ma réponse</button>`}</section>`;
}
function bindQcm(it) {
  document.querySelector('.choices').onclick = e => { if (it.st.done) return; const b = e.target.closest('[data-ch]'); if (!b) return; it.sel = +b.dataset.ch; render(); };
  if ($('#valid')) $('#valid').onclick = () => { it.st.done = true; it.st.ok = it.sel === it.ans; render(); };
}

/* ---- Tâche ---- */
function termHTML(it) { return it.tlog.map(l => l.k === 'in' ? `<div class="tl"><span class="ps">${esc(l.p)}</span> ${esc(l.t)}</div>` : `<div class="to">${esc(l.t)}</div>`).join(''); }
function resHTML(it) {
  if (!it.res) return '';
  const ok = it.res.every(r => r[1]);
  return `<div class="checklist ${ok ? 'allok' : ''}">${it.res.map(r => `<div class="ci ${r[1] ? 'y' : 'n'}"><span>${r[1] ? '✓' : '✗'}</span>${esc(r[0])}</div>`).join('')}</div>` +
    (ok && !it.st.revealed ? `<div class="fb good"><b>Tâche réussie !</b> Tous les points sont validés.</div>` : ok ? '' : `<div class="fb bad">Il reste des points à corriger : continuez dans le terminal puis re-vérifiez.</div>`);
}
function solHTML(it) {
  let s = ''; if (it.solFiles) Object.keys(it.solFiles).forEach(f => { s += `# contenu de ${f} (avec nano)\n${it.solFiles[f]}\n`; }); s += (it.solFiles ? '# puis dans le terminal :\n' : '') + it.sol.join('\n');
  return `<div class="sol"><b>Solution possible</b><pre>${esc(s)}</pre></div>`;
}
function taskHTML(it) {
  return `<section class="card"><h2 class="q">${it.title}</h2><p class="stmt">${it.text}</p></section>
  <section class="termwrap"><div class="termhead"><i></i><i></i><i></i><span>terminal — ${esc(it.sh.user)}@linux · vous</span></div>
   <div class="term" id="term"><div id="tout">${termHTML(it)}</div><div class="tline"><span class="ps" id="ps1">${esc(ps1(it))}</span><input id="tin" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Ligne de commande"></div></div></section>
  ${specialKeysHTML()}
  <div class="actions"><button class="btn primary" id="verify" ${it.st.done ? 'disabled' : ''}>Vérifier</button><button class="btn" id="hint">Indice</button><button class="btn" id="clear">Effacer</button><button class="btn" id="reset" ${it.st.done ? 'disabled' : ''}>Réinitialiser</button>
   ${it.st.revealed ? '' : it.confirmSol ? '<button class="btn danger" id="sol">Confirmer : voir la solution (0 point)</button>' : '<button class="btn ghost" id="sol">Solution</button>'}</div>
  ${it.hintOn ? `<div class="fb hint"><b>Indice :</b> ${it.hint}</div>` : ''}
  <div id="res">${resHTML(it)}</div>${it.warning ? `<div class="fb hint">${it.warning}</div>` : ''}${it.st.revealed ? solHTML(it) : ''}`;
}
function runLine(it, line) {
  it.tlog.push({ k: 'in', p: ps1(it), t: line });
  if (line.trim()) { it.thist.push(line); const r = it.sh.run(line); if (it.sh.clear) it.tlog = []; else if (r.out) it.tlog.push({ k: 'out', t: r.out }); }
  it.hp = it.thist.length;
}
function complete(it, input) {
  const v = input.value; const i = v.lastIndexOf(' '); const head = v.slice(0, i + 1), tok = v.slice(i + 1); const j = tok.lastIndexOf('/');
  const dirPart = j >= 0 ? tok.slice(0, j + 1) : '', pre = tok.slice(j + 1); const d = it.sh.node(dirPart || '.');
  if (!d || d.t !== 'd') return; const m = Object.keys(d.c).filter(n => n.startsWith(pre) && (pre.startsWith('.') || n[0] !== '.')).sort();
  if (!m.length) return;
  if (m.length === 1) { input.value = head + dirPart + m[0] + (d.c[m[0]].t === 'd' ? '/' : ' '); return; }
  let p = m[0]; m.forEach(x => { while (!x.startsWith(p)) p = p.slice(0, -1); }); input.value = head + dirPart + p;
  if (it._tabLast === v) { it.tlog.push({ k: 'out', t: m.join('  ') + '\n' }); refreshTerm(it); } it._tabLast = v;
}
function refreshTerm(it) {
  $('#tout').innerHTML = termHTML(it); $('#ps1').textContent = ps1(it); const t = $('#term'); t.scrollTop = t.scrollHeight;
}
function bindTask(it) {
  const inp = $('#tin'), term = $('#term'); term.scrollTop = term.scrollHeight;
  bindSpecialKeys(inp, document.querySelector('main'));
  term.onclick = () => { if (!getSelection().toString()) inp.focus(); };
  inp.onkeydown = e => {
    if (e.key === 'Enter') { e.preventDefault(); const line = inp.value; inp.value = ''; runLine(it, line); refreshTerm(it); if (it.editing) render(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (it.hp > 0) inp.value = it.thist[--it.hp] || ''; }
    else if (e.key === 'ArrowDown') { e.preventDefault(); if (it.hp < it.thist.length - 1) inp.value = it.thist[++it.hp]; else { it.hp = it.thist.length; inp.value = ''; } }
    else if (e.key === 'Tab') { e.preventDefault(); complete(it, inp); }
    else if (e.key === 'l' && e.ctrlKey) { e.preventDefault(); it.tlog = []; refreshTerm(it); }
  };
  $('#verify').onclick = () => { it.res = it.check(ctx(it.sh)); it.st.tries++; if (it.res.every(r => r[1])) { it.st.done = true; it.st.ok = !it.st.revealed; } render(); };
  $('#hint').onclick = () => { it.hintOn = !it.hintOn; render(); };
  $('#clear').onclick = () => { it.tlog = []; refreshTerm(it); inp.focus(); };
  $('#reset').onclick = () => { initTerm(it); render(); };
  $('#sol').onclick = () => { if (!it.confirmSol) { it.confirmSol = true; render(); } else { it.st.revealed = true; it.st.done = true; it.st.ok = false; it.confirmSol = false; render(); } };
  if (it.editing) bindEditor(it);
}
function editorHTML(it) {
  return `<div class="modal"><div class="ed"><div class="edhead"><b>nano — ${esc(it.editing.name)}</b><span class="muted small">Enregistrez pour écrire le fichier</span></div><textarea id="edta" spellcheck="false" autocapitalize="none" autocorrect="off">${esc(it.editing.content)}</textarea>
  ${specialKeysHTML()}
  <div class="edact"><button class="btn primary" id="edsave">Enregistrer et fermer</button><button class="btn" id="edcancel">Annuler</button></div></div></div>`;
}
function bindEditor(it) {
  const ta = $('#edta'); ta.focus();
  bindSpecialKeys(ta, document.querySelector('.ed'));
  ta.onkeydown = e => { if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 2; } };
  $('#edsave').onclick = () => { const err = it.sh.saveEdit(it.editing.path, ta.value.endsWith('\n') || !ta.value ? ta.value : ta.value + '\n'); it.tlog.push({ k: 'out', t: err || `[fichier ${it.editing.name} enregistré]\n` }); it.editing = null; render(); };
  $('#edcancel').onclick = () => { it.tlog.push({ k: 'out', t: '[modification annulée]\n' }); it.editing = null; render(); };
}

/* ---- Commande ---- */
function contextHTML(it) {
  const files = Object.keys((it.setup && it.setup.files) || {}); const peek = it.peek || []; let h = '';
  const shown = files.filter(f => !f.endsWith('/'));
  if (shown.length || (it.setup && it.setup.procs)) {
    h += `<details class="ctxd" ${peek.length ? 'open' : ''}><summary>Contexte : fichiers du dossier courant (~)</summary><div class="ctx">`;
    if (shown.length) h += `<div class="ctxl">${shown.map(f => `<code>${esc(f)}</code>`).join(' ')}</div>`;
    peek.forEach(p => { h += `<div class="peek"><b>${esc(p)}</b><pre>${esc(it.setup.files[p].c !== undefined ? it.setup.files[p].c : it.setup.files[p])}</pre></div>`; });
    h += '</div></details>';
  }
  h += `<details class="ctxd"><summary>Système : comptes et groupes disponibles</summary><div class="ctx small">Utilisateurs : <code>etudiant</code> (vous, membre de sudo), <code>alice</code>, <code>bob</code>, <code>www-data</code>. Groupes : <code>devs</code>, <code>staff</code>, <code>compta</code>, <code>sudo</code>. Vous êtes dans <code>/home/etudiant</code>.</div></details>`;
  return h;
}
function cmdHTML(it) {
  return `<section class="card"><h2 class="q">Donnez la commande</h2><p class="stmt">${it.text}</p>${contextHTML(it)}</section>
  <section class="termwrap"><div class="termhead"><i></i><i></i><i></i><span>terminal — etudiant@linux · vous · état neuf à chaque essai</span></div>
   <div class="term"><div class="tline"><span class="ps">etudiant@linux:~$</span><input id="cin" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="send" value="${esc(it.last || '')}" ${it.st.done ? 'disabled' : ''} aria-label="Commande"></div>
   ${it.out != null ? `<div class="to">${esc(it.out || '(aucune sortie)')}</div>` : ''}</div></section>
  ${specialKeysHTML()}
  <div class="actions"><button class="btn primary" id="run" ${it.st.done ? 'disabled' : ''}>Exécuter et vérifier</button><button class="btn" id="hint">Indice</button><button class="btn" id="clear">Effacer</button>
   ${it.st.revealed ? '' : it.confirmSol ? '<button class="btn danger" id="sol">Confirmer : voir la solution (0 point)</button>' : '<button class="btn ghost" id="sol">Solution</button>'}</div>
  ${it.hintOn ? `<div class="fb hint"><b>Indice :</b> ${it.hint}</div>` : ''}
  ${it.verdict ? `<div class="fb ${it.verdict.ok ? 'good' : 'bad'}">${it.verdict.msg}</div>` : ''}
  ${it.st.revealed || (it.st.done && !it.st.ok) ? `<div class="sol"><b>Solution</b><pre>${esc(it.ref)}</pre>${(it.alts || []).length ? `<div class="muted small">Variantes acceptées : ${(it.alts || []).slice(0, 4).map(a => `<code>${esc(a)}</code>`).join(' ')}</div>` : ''}</div>` : ''}`;
}
function bindCmd(it) {
  const inp = $('#cin'); const go = () => {
    const line = inp.value.trim(); if (!line) return; it.last = line; it.st.tries++;
    const r = evalCmd(it, line); it.out = r.out;
    if (r.ok) { it.st.done = true; it.st.ok = !it.st.revealed; it.verdict = { ok: true, msg: '<b>Correct !</b> Votre commande produit exactement le résultat attendu.' }; }
    else if (r.must) it.verdict = { ok: false, msg: 'La consigne impose d\'utiliser l\'outil ou la syntaxe demandés : votre commande ne le fait pas.' };
    else if (r.outOk && !r.stOk) it.verdict = { ok: false, msg: 'L\'affichage est correct, mais l\'état du système ne correspond pas (fichiers, droits, variables, processus…).' };
    else it.verdict = { ok: false, msg: 'Ce n\'est pas le résultat attendu. Relisez la consigne et réessayez.' };
    render();
  };
  inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go(); } };
  bindSpecialKeys(inp);
  $('#run').onclick = go;
  $('#hint').onclick = () => { it.last = inp.value; it.hintOn = !it.hintOn; render(); };
  $('#clear').onclick = () => { it.out = null; it.verdict = null; it.last = ''; render(); $('#cin').focus(); };
  $('#sol').onclick = () => { it.last = inp.value; if (!it.confirmSol) { it.confirmSol = true; render(); } else { it.st.revealed = true; it.st.done = true; it.st.ok = false; it.confirmSol = false; render(); } };
}

function codeTaskHTML(it) {
  return `<section class="card"><h2 class="q">${it.title}</h2><p class="stmt">${it.text}</p></section>
  <section class="termwrap"><div class="termhead"><i></i><i></i><i></i><span>éditeur — ${THEMES[it.th]} · vous</span></div>
   <div class="ed code-editor"><pre class="code-highlight" aria-hidden="true"><code id="code-highlight"></code></pre><textarea id="code-input" class="code-input" spellcheck="false">${esc(it.code || '')}</textarea></div></section>
  ${specialKeysHTML()}
  <div class="actions"><button class="btn primary" id="verify-code" ${it.st.done ? 'disabled' : ''}>Vérifier</button><button class="btn" id="hint-code">Indice</button><button class="btn" id="clear-code">Effacer</button><button class="btn" id="reset-code" ${it.st.done ? 'disabled' : ''}>Réinitialiser</button>
   ${it.st.revealed ? '' : it.confirmSol ? '<button class="btn danger" id="sol-code">Confirmer : voir la solution (0 point)</button>' : '<button class="btn ghost" id="sol-code">Solution</button>'}</div>
  ${it.hintOn ? `<div class="fb hint"><b>Indice :</b> ${it.hint}</div>` : ''}
  <div id="res">${resHTML(it)}</div>${it.warning ? `<div class="fb hint">${it.warning}</div>` : ''}${it.st.revealed ? solHTML(it) : ''}`;
}
function bindCodeTask(it) {
  const input = $('#code-input');
  bindSpecialKeys(input);
  initCodeEditor(input, it.th);
  input.oninput = () => { it.code = input.value; };
  $('#verify-code').onclick = () => {
    let checks = it.checkCode(it.code);
    it.warning = '';
    if (!checks.every(([, ok]) => ok) && canonicalCode(it.code) === canonicalCode(it.sol.join('\n'))) {
      checks = checks.map(([label]) => [label, true]);
      it.warning = 'Ton code est correct, mais la casse diffère de la solution (majuscules/minuscules).';
    }
    it.res = checks;
    it.st.tries++;
    if (it.res.every(([, ok]) => ok)) { it.st.done = true; it.st.ok = !it.st.revealed; }
    render();
  };
  $('#hint-code').onclick = () => { it.hintOn = !it.hintOn; render(); };
  $('#clear-code').onclick = () => { it.code = ''; input.value = ''; input.focus(); };
  $('#reset-code').onclick = () => { it.code = it.starter || ''; it.res = null; render(); };
  $('#sol-code').onclick = () => {
    if (!it.confirmSol) { it.confirmSol = true; render(); }
    else { it.st.revealed = true; it.st.done = true; it.st.ok = false; it.confirmSol = false; render(); }
  };
}
function codeCmdHTML(it) {
  return `<section class="card"><h2 class="q">Donnez le code</h2><p class="stmt">${it.text}</p></section>
  <section class="termwrap"><div class="termhead"><i></i><i></i><i></i><span>éditeur — ${THEMES[it.th]} · vous</span></div>
   <div class="ed code-editor"><pre class="code-highlight" aria-hidden="true"><code id="code-highlight"></code></pre><textarea id="code-input" class="code-input" spellcheck="false">${esc(it.last || it.starter || '')}</textarea></div>
   ${it.out != null ? `<div class="to">${esc(it.out || '(aucune sortie)')}</div>` : ''}</section>
  ${specialKeysHTML()}
  <div class="actions"><button class="btn primary" id="run-code" ${it.st.done ? 'disabled' : ''}>Exécuter et vérifier</button><button class="btn" id="hint-code">Indice</button><button class="btn" id="clear-code">Effacer</button>
   ${it.st.revealed ? '' : it.confirmSol ? '<button class="btn danger" id="sol-code">Confirmer : voir la solution (0 point)</button>' : '<button class="btn ghost" id="sol-code">Solution</button>'}</div>
  ${it.hintOn ? `<div class="fb hint"><b>Indice :</b> ${it.hint}</div>` : ''}
  ${it.verdict ? `<div class="fb ${it.verdict.ok ? 'good' : 'bad'}">${it.verdict.msg}</div>` : ''}
  ${it.st.revealed || (it.st.done && !it.st.ok) ? `<div class="sol"><b>Solution</b><pre>${esc(it.ref)}</pre>${(it.alts || []).length ? `<div class="muted small">Variantes acceptées : ${(it.alts || []).slice(0, 4).map(a => `<code>${esc(a)}</code>`).join(' ')}</div>` : ''}</div>` : ''}`;
}
function bindCodeCmd(it) {
  const input = $('#code-input');
  bindSpecialKeys(input);
  initCodeEditor(input, it.th);
  input.oninput = () => { it.last = input.value; };
  const go = () => {
    const source = input.value;
    if (!source.trim()) return;
    it.last = source;
    it.st.tries++;
    const result = evalCmd(it, source);
    it.out = result.out;
    if (result.ok) {
      it.st.done = true;
      it.st.ok = !it.st.revealed;
      it.verdict = { ok: true, msg: '<b>Correct !</b> Ton code correspond au résultat attendu.' };
    } else {
      it.verdict = { ok: false, msg: 'Code non reconnu. Relis la consigne et réessaie.' };
    }
    render();
  };
  input.onkeydown = event => {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) { event.preventDefault(); go(); }
  };
  $('#run-code').onclick = go;
  $('#hint-code').onclick = () => { it.last = input.value; it.hintOn = !it.hintOn; render(); };
  $('#clear-code').onclick = () => { it.out = null; it.verdict = null; it.last = ''; render(); $('#code-input').focus(); };
  $('#sol-code').onclick = () => {
    it.last = input.value;
    if (!it.confirmSol) { it.confirmSol = true; render(); }
    else { it.st.revealed = true; it.st.done = true; it.st.ok = false; it.confirmSol = false; render(); }
  };
}

/* ---------- résultats ---------- */
function resultHTML() {
  const total = scoreSession(S.items);
  const grade = computeGrade(total, 12);
  const percent = grade.percent;
  const note20 = grade.note20;
  const by = t => { const l = S.items.filter(x => x.type === t); return [scoreSession(l), l.length]; };
  const msg = Number(percent) >= 83 ? 'Excellent, tu es prêt(e) !' : Number(percent) >= 58 ? 'Bien. Encore un peu de pratique sur les points ratés.' : 'Courage : refais une session, la pratique au terminal fait toute la différence.';
  const themeRows = TKEYS.filter(k => S.items.some(x => x.th === k)).map(k => { const l = S.items.filter(x => x.th === k); const g = scoreSession(l); return `<div class="trow"><span>${THEMES[k]}</span><div class="tbar"><i style="width:${g / l.length * 100}%"></i></div><b>${g}/${l.length}</b></div>`; }).join('');
  return `<header class="hero small"><div class="brand"><span class="logo">$_</span> Linux Lab</div><h1>Résultat de la session</h1></header><main class="wrap">
  <section class="card center"><div class="big-score">${percent}<small> %</small></div><div class="note">${total}/12 exercices réussis</div><p class="lead2">${msg}</p>
   <div class="trio"><div class="tri qcm"><b>${by('qcm').join('/')}</b><span>QCM</span></div><div class="tri task"><b>${by('task').join('/')}</b><span>Tâches</span></div><div class="tri cmd"><b>${by('cmd').join('/')}</b><span>Commandes</span></div></div>
   <div class="actions c"><button class="btn primary big" id="again">Nouvelle session</button><button class="btn" id="home">Accueil</button></div></section>
  <section class="card"><h2 class="h">Par thème</h2>${themeRows}</section>
  <section class="card"><h2 class="h">Revue des exercices</h2>${S.items.map((it, i) => `<div class="rev ${it.st.done && it.st.ok ? 'y' : 'n'}"><span class="rk">${it.st.done && it.st.ok ? '✓' : '✗'}</span><div><div class="rt"><span class="tag ${it.type}">${TYPES[it.type].label}</span> <span class="muted small">${THEMES[it.th]}</span></div>
   <div class="rq">${it.type === 'qcm' ? it.q : it.type === 'task' ? it.title : it.text}</div>
   ${!it.st.done ? '<div class="small muted">Non vérifié — 0 point.</div>' : ''}
   ${!it.st.ok ? (it.type === 'qcm' ? `<div class="small">Bonne réponse : <b>${it.choices[it.ans]}</b>. ${it.why}</div>` : it.type === 'cmd' ? `<div class="small">Réponse : <code>${esc(it.ref)}</code></div>` : `<div class="small">Solution : <code>${esc(it.sol.join(' ; '))}</code>${it.solFiles ? ' (+ le contenu du script)' : ''}</div>`) : ''}</div></div>`).join('')}</section><section class="card center"><h2 class="h">Note finale</h2><div class="big-score">${percent}<small> %</small></div><p class="note">Note sur 20 : ${note20}/20</p></section></main>`;
}
function bindResult() {
  $('#again').onclick = () => { S = newSession(S.themes); render(); };
  $('#home').onclick = () => { S = null; render(); };
}
render();
})();
