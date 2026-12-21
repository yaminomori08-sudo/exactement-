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
  for (const file of ["engine.js", "bank.js", "bank-extra.js"]) {
    vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context, { filename: file });
  }
  return context;
}

const lab = loadLab();
const { BANK, THEMES, rng, buildShell, ctx, evalCmd } = lab.Bank;

test("la banque couvre les cinq thèmes avec 200 gabarits", () => {
  assert.equal(BANK.qcm.length, 67);
  assert.equal(BANK.task.length, 67);
  assert.equal(BANK.cmd.length, 66);
  assert.equal(BANK.qcm.length + BANK.task.length + BANK.cmd.length, 200);
  assert.equal(
    JSON.stringify(Object.keys(THEMES).sort()),
    JSON.stringify(["admin", "bureautique", "droit", "script", "special"])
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
      const item = entry.gen(random);
      for (const command of [item.ref, ...(item.alts || [])]) {
        const result = evalCmd(item, command);
        assert.ok(result.ok, `Commande ${index}: ${command}\n${result.out}`);
      }
    });
  }
});

test("toutes les solutions de tâches satisfont leurs contrôles", () => {
  for (let seed = 1; seed <= 5; seed += 1) {
    const random = rng(seed * 7919);
    BANK.task.forEach((entry, index) => {
      const item = entry.gen(random);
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

test("le shell simule les fichiers et les commandes Linux", () => {
  const shell = buildShell({ files: { "notes.txt": "alpha\nbeta\n" } });
  assert.equal(shell.run("echo Linux").out, "Linux\n");
  assert.equal(shell.run("grep -n alpha notes.txt").out, "1:alpha\n");
  assert.equal(shell.run("wc -l notes.txt").out.trim().split(/\s+/)[0], "2");
  const item = BANK.cmd[0].gen(rng(1));
  assert.equal(evalCmd(item, "commande_inexistante").ok, false);
});
