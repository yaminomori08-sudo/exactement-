import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadLab() {
  const context = { console };
  context.window = context;
  vm.createContext(context);
  for (const file of ["engine.js", "bank.js", "bank-extra.js", "subjects-extra.js", "subjects-bank.js", "algo-clean.js", "nouveaux-gabarits.js", "grading.js"]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  }
  return context;
}

const lab = loadLab();
const { BANK, THEMES, rng, buildShell, ctx, evalCmd } = lab.Bank;

test("la banque couvre les sept thèmes avec 900 gabarits", () => {
  assert.equal(BANK.qcm.length, 307);
  assert.equal(BANK.task.length, 297);
  assert.equal(BANK.cmd.length, 296);
  assert.equal(BANK.qcm.length + BANK.task.length + BANK.cmd.length, 900);
  for (const theme of ["python", "algo"]) {
    const total = BANK.qcm.filter(item => item.th === theme).length +
      BANK.task.filter(item => item.th === theme).length +
      BANK.cmd.filter(item => item.th === theme).length;
    assert.equal(total, 200, `${theme} doit avoir 200 exercices`);
  }
  assert.equal(
    JSON.stringify(Object.keys(THEMES).sort()),
    JSON.stringify(["admin", "algo", "bureautique", "droit", "python", "script", "special"])
  );
});

test("tous les QCM générés ont quatre choix et une réponse valide", () => {
  for (let seed = 1; seed <= 5; seed += 1) {
    const random = rng(seed * 7919);
    for (const entry of BANK.qcm) {
      const item = entry.gen(random);
      assert.equal(item.choices.length, 4);
      assert.ok(item.ans >= 0 && item.ans < item.choices.length);
      assert.ok(item.q);
      assert.ok(item.why);
    }
  }
});

test("toutes les commandes de référence et alternatives sont validées", () => {
  for (let seed = 1; seed <= 5; seed += 1) {
    const random = rng(seed * 7919);
    BANK.cmd.forEach((entry, index) => {
      const item = Object.assign({ th: entry.th }, entry.gen(random));
      for (const command of [item.ref, ...(item.alts || [])]) {
        const result = evalCmd(item, command);
        assert.ok(result.ok, `Commande ${index}: ${command}\n${result.out}`);
      }
    });
  }
});

test("la correction signale les différences de majuscules", () => {
  const entry = BANK.cmd.find(item => item.th === "python");
  const item = Object.assign({ th: entry.th }, entry.gen(rng(1)));
  const result = evalCmd(item, item.ref.toUpperCase());
  assert.ok(result.ok);
  assert.ok(result.warning);
  const different = evalCmd(item, item.ref.replace("Bonjour", "Au revoir"));
  assert.equal(different.ok, false);
});

test("toutes les solutions de tâches satisfont leurs contrôles", () => {
  for (let seed = 1; seed <= 5; seed += 1) {
    const random = rng(seed * 7919);
    BANK.task.forEach((entry, index) => {
      const item = entry.gen(random);
      if (entry.th === "python" || entry.th === "algo") {
        const failed = item.checkCode(item.sol.join("\n")).filter(([, ok]) => !ok);
        assert.equal(failed.length, 0, `Tâche ${index} (${item.title}): ${failed.map(([label]) => label).join(", ")}`);
        return;
      }
      const shell = buildShell(item.setup);
      shell.editor = () => {};
      if (item.solFiles) {
        for (const [file, content] of Object.entries(item.solFiles)) {
          assert.equal(shell.saveEdit(shell.abs(file), content), "");
        }
      }
      for (const command of item.sol || []) shell.run(command);
      const failed = item.check(ctx(shell)).filter(([, ok]) => !ok);
      assert.equal(failed.length, 0, `Tâche ${index} (${item.title}): ${failed.map(([label]) => label).join(", ")}`);
    });
  }
});

test("le calcul de note donne un pourcentage et une note sur 20", () => {
  const { computeGrade } = lab.Grading;
  const grade = computeGrade(9, 12);
  assert.equal(grade.percent, "75.0");
  assert.equal(grade.note20, "15.0");
  assert.equal(computeGrade(12, 12).percent, "100.0");
  assert.equal(computeGrade(12, 12).note20, "20.0");
  assert.equal(computeGrade(0, 12).percent, "0.0");
});

test("le squelette Awalgo contient les declarations et Debut/Fin", () => {
  const task = BANK.task.find(entry => entry.th === "algo").gen(rng(1));
  assert.ok(task.starter.includes("Algorithme"));
  assert.ok(task.starter.includes("Variable"));
  assert.ok(task.starter.includes("Debut"));
  assert.ok(task.starter.includes("Fin"));
  const entry = BANK.cmd.find(item => item.th === "algo");
  const item = Object.assign({ th: entry.th }, entry.gen(rng(1)));
  const skeleton = `Algorithme Test\nVariable resultat : Entier\nDebut\n  ${item.ref}\nFin`;
  assert.ok(evalCmd(item, skeleton).ok);
});

test("le shell simule les fichiers et les commandes Linux", () => {
  const shell = buildShell({ files: { "notes.txt": "alpha\nbeta\n" } });
  assert.equal(shell.run("echo Linux").out, "Linux\n");
  assert.equal(shell.run("grep -n alpha notes.txt").out, "1:alpha\n");
  assert.equal(shell.run("wc -l notes.txt").out.trim().split(/\s+/)[0], "2");
  const item = BANK.cmd[0].gen(rng(1));
  assert.equal(evalCmd(item, "commande_inexistante").ok, false);
});

test("les corrections Python et Awalgo sont appliquées", () => {
  const stripEntry = BANK.qcm.find(entry => entry.th === "python" && entry.gen(rng(1)).q.includes("strip"));
  const strip = stripEntry.gen(rng(7919));
  assert.ok(strip.q.includes("Que renvoie"));
  assert.ok(strip.choices.every(choice => choice.includes('"')));
  assert.ok(strip.why.includes("strip()"));

  const inverseEntry = BANK.task.find(entry => entry.th === "algo" && entry.gen(rng(1)).title === "Inverser l’affichage d’une liste");
  const inverse = inverseEntry.gen(rng(7919));
  const inverseChecks = inverse.checkCode(inverse.sol[0]);
  assert.ok(inverse.sol[0].includes("POUR i DE 0 À 2 FAIRE"));
  assert.ok(inverse.sol[0].includes("Ecrire(liste[2 - i])"));
  assert.ok(inverseChecks.every(([, ok]) => ok));
  assert.ok(inverseChecks.every(([label]) => !label.startsWith("critère")));

  const searchEntry = BANK.cmd.find(entry => entry.th === "algo" && entry.gen(rng(1)).text.includes("recherche d’une cible"));
  const search = Object.assign({ th: searchEntry.th }, searchEntry.gen(rng(7919)));
  assert.ok(search.ref.includes("trouve ← faux"));
  assert.ok(search.ref.includes('Ecrire("non trouvé")'));
  assert.ok(search.output.includes("non trouvé"));
});

test("la variante o+rX est validée pour la lecture récursive", () => {
  const entry = BANK.task.find(item => item.th === "droit" && item.gen(rng(1)).title === "Lecture pour tous");
  const item = entry.gen(rng(7919));
  const shell = buildShell(item.setup);
  shell.editor = () => {};
  assert.ok(item.alts.includes("chmod -R o+rX partage"));
  assert.equal(shell.run("chmod -R o+rX partage").code, 0);
  assert.ok(item.check(ctx(shell)).every(([, ok]) => ok));
});

test("le score ne compte que les exercices vérifiés avec succès", () => {
  const { scoreSession } = lab.Grading;
  const items = [
    { st: { done: true, ok: true } },
    { st: { done: false, ok: false } },
    { st: { done: true, ok: false } },
    { st: { done: false, ok: true } }
  ];
  assert.equal(scoreSession(items), 1);
});

test("le timer est facultatif et calcule la durée restante", () => {
  const { createSessionTimer, timerRemaining, formatTimer } = lab.Grading;
  const now = 1000000;
  const disabled = createSessionTimer(false, 10, now);
  assert.equal(disabled.enabled, false);
  assert.equal(disabled.endsAt, undefined);
  const timer = createSessionTimer(true, 10, now);
  assert.equal(timer.enabled, true);
  assert.equal(timer.duration, 600);
  assert.equal(timer.endsAt, now + 600000);
  assert.equal(timerRemaining(timer, now), 600);
  assert.equal(timerRemaining(timer, now + 300000), 300);
  assert.equal(timerRemaining(timer, now + 600000), 0);
  assert.equal(formatTimer(600), "10:00");
  assert.equal(formatTimer(0), "00:00");
});
