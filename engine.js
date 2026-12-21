import { CATEGORIES, EXERCISES } from "./exercises.js";

export function shuffle(items, random = Math.random) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

export function generateSession(random = Math.random) {
  const categoryIds = CATEGORIES.map((category) => category.id);
  const extraCategories = Array.from({ length: 2 }, () => (
    categoryIds[Math.floor(random() * categoryIds.length)]
  ));
  const categorySlots = shuffle([...categoryIds, ...categoryIds, ...extraCategories], random);
  const kindSlots = shuffle([
    ...Array(6).fill("qcm"),
    ...Array(3).fill("task"),
    ...Array(3).fill("command")
  ], random);
  const used = new Set();
  const selected = categorySlots.map((category, index) => {
    const kind = kindSlots[index];
    const candidates = EXERCISES.filter((exercise) => (
      exercise.category === category && exercise.kind === kind && !used.has(exercise.id)
    ));
    if (candidates.length === 0) {
      throw new Error(`Aucun exercice disponible pour ${category}/${kind}`);
    }
    const exercise = candidates[Math.floor(random() * candidates.length)];
    used.add(exercise.id);
    return exercise;
  });
  return {
    qcm: selected.filter((exercise) => exercise.kind === "qcm"),
    tasks: selected.filter((exercise) => exercise.kind === "task"),
    commands: selected.filter((exercise) => exercise.kind === "command"),
    items: selected
  };
}

export function normalizeCommand(value) {
  return String(value ?? "")
    .trim()
    .replace(/^\$\s*/, "")
    .replace(/\s+/g, " ");
}

export function checkCommand(exercise, input) {
  const normalized = normalizeCommand(input);
  if (!normalized) {
    return false;
  }
  const rules = exercise.accept ?? [exercise.solution];
  return rules.some((rule) => {
    if (typeof rule === "string") {
      return normalizeCommand(rule) === normalized;
    }
    if (rule instanceof RegExp) {
      rule.lastIndex = 0;
      return rule.test(normalized);
    }
    return false;
  });
}
