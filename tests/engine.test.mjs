import test from "node:test";
import assert from "node:assert/strict";
import { CATEGORIES, EXERCISES } from "../exercises.js";
import { checkCommand, generateSession, normalizeCommand } from "../engine.js";

function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 2 ** 32;
  };
}

test("la banque contient 80 types uniques", () => {
  assert.equal(EXERCISES.length, 80);
  assert.equal(new Set(EXERCISES.map((exercise) => exercise.id)).size, 80);
});

test("chaque catégorie et chaque format contient au moins quatre exercices", () => {
  for (const category of CATEGORIES) {
    for (const kind of ["qcm", "task", "command"]) {
      const count = EXERCISES.filter((exercise) => (
        exercise.category === category.id && exercise.kind === kind
      )).length;
      assert.ok(count >= 4, `${category.id}/${kind}`);
    }
  }
});

test("tous les exercices ont les données nécessaires", () => {
  for (const exercise of EXERCISES) {
    assert.ok(exercise.title);
    assert.ok(exercise.prompt);
    assert.ok(exercise.explanation);
    if (exercise.kind === "qcm") {
      assert.equal(exercise.options.length, 4);
      assert.ok(exercise.answer >= 0 && exercise.answer < exercise.options.length);
    } else {
      assert.ok(exercise.solution);
      assert.ok(Array.isArray(exercise.accept));
      assert.ok(exercise.accept.length > 0);
    }
  }
});

test("chaque série contient 6 QCM, 3 tâches et 3 commandes", () => {
  const random = seededRandom(42);
  for (let iteration = 0; iteration < 200; iteration += 1) {
    const session = generateSession(random);
    assert.equal(session.qcm.length, 6);
    assert.equal(session.tasks.length, 3);
    assert.equal(session.commands.length, 3);
    assert.equal(session.items.length, 12);
  }
});

test("chaque série couvre les cinq catégories sans doublon", () => {
  const random = seededRandom(7);
  for (let iteration = 0; iteration < 200; iteration += 1) {
    const session = generateSession(random);
    const ids = session.items.map((exercise) => exercise.id);
    assert.equal(new Set(ids).size, 12);
    for (const category of CATEGORIES) {
      assert.ok(session.items.some((exercise) => exercise.category === category.id));
    }
  }
});

test("la normalisation supprime le prompt et les espaces superflus", () => {
  assert.equal(normalizeCommand("  $   grep   -n   erreur   log.txt  "), "grep -n erreur log.txt");
  assert.equal(normalizeCommand(""), "");
});

test("la vérification accepte la solution et ses alternatives", () => {
  const exercise = EXERCISES.find((item) => item.id === "cs-task-1");
  assert.ok(checkCommand(exercise, `  ${exercise.solution}  `));
  assert.ok(checkCommand(exercise, "cut -d: -f 3 data.txt"));
  assert.ok(checkCommand(exercise, "$ cut -d: -f3 data.txt"));
});

test("toutes les solutions pratiques sont acceptées", () => {
  for (const exercise of EXERCISES.filter((item) => item.kind !== "qcm")) {
    assert.ok(checkCommand(exercise, exercise.solution), exercise.id);
  }
});

test("la vérification rejette une entrée vide ou incorrecte", () => {
  const exercise = EXERCISES.find((item) => item.id === "cs-task-2");
  assert.equal(checkCommand(exercise, ""), false);
  assert.equal(checkCommand(exercise, "sort nombres.txt"), false);
});
