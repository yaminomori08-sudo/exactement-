import { CATEGORIES, EXERCISES, KIND_LABELS } from "./exercises.js";
import { checkCommand, generateSession } from "./engine.js";

const byId = (id) => document.getElementById(id);

const state = {
  session: null,
  qcm: new Map(),
  tasks: new Set(),
  commands: new Set(),
  revealed: new Set(),
  current: null
};

function makeElement(tag, className = "", text = "") {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text) {
    element.textContent = text;
  }
  return element;
}

function categoryLabel(categoryId) {
  return CATEGORIES.find((category) => category.id === categoryId)?.label ?? categoryId;
}

function appendTerminal(text, type = "") {
  const output = byId("terminal-output");
  const line = makeElement("div", `terminal-line ${type}`.trim(), text);
  output.append(line);
  output.scrollTop = output.scrollHeight;
}

function updateStats() {
  const qcmCorrect = [...state.qcm.values()].filter((result) => result.correct).length;
  const practicalDone = state.tasks.size + state.commands.size;
  byId("stat-qcm").textContent = `${qcmCorrect}/6`;
  byId("stat-tasks").textContent = `${state.tasks.size}/3`;
  byId("stat-commands").textContent = `${state.commands.size}/3`;
  byId("stat-total").textContent = `${qcmCorrect + practicalDone}/12`;
}

function updateExerciseStatus(exercise) {
  const status = document.querySelector(`[data-status="${exercise.id}"]`);
  if (!status) {
    return;
  }
  const validated = exercise.kind === "task" ? state.tasks.has(exercise.id) : state.commands.has(exercise.id);
  if (validated) {
    status.textContent = "Validé";
    status.className = "status success";
  } else if (state.revealed.has(exercise.id)) {
    status.textContent = "Solution affichée";
    status.className = "status revealed";
  } else {
    status.textContent = "À faire";
    status.className = "status";
  }
}

function answerQcm(exercise, selectedIndex, card, explanation) {
  if (state.qcm.has(exercise.id)) {
    return;
  }
  const correct = selectedIndex === exercise.answer;
  state.qcm.set(exercise.id, { selectedIndex, correct });
  card.querySelectorAll(".option").forEach((button, index) => {
    button.disabled = true;
    if (index === exercise.answer) {
      button.classList.add("correct");
    }
    if (index === selectedIndex && !correct) {
      button.classList.add("incorrect");
    }
  });
  explanation.textContent = `${correct ? "Bonne réponse." : "Réponse incorrecte."} ${exercise.explanation}`;
  explanation.classList.add(correct ? "success" : "error");
  explanation.hidden = false;
  updateStats();
}

function renderQcm() {
  const container = byId("qcm-list");
  container.replaceChildren();
  state.session.qcm.forEach((exercise, index) => {
    const card = makeElement("article", "card qcm-card");
    card.dataset.exerciseId = exercise.id;
    const top = makeElement("div", "card-top");
    top.append(
      makeElement("span", "badge", categoryLabel(exercise.category)),
      makeElement("span", "card-number", `QCM ${index + 1}`)
    );
    card.append(
      top,
      makeElement("h3", "", exercise.title),
      makeElement("p", "prompt", exercise.prompt)
    );
    const options = makeElement("div", "options");
    const explanation = makeElement("p", "explanation");
    explanation.hidden = true;
    exercise.options.forEach((option, optionIndex) => {
      const button = makeElement("button", "option", option);
      button.type = "button";
      button.addEventListener("click", () => answerQcm(exercise, optionIndex, card, explanation));
      options.append(button);
    });
    card.append(options, explanation);
    container.append(card);
  });
}

function renderPractical(kind) {
  const isTask = kind === "task";
  const container = byId(isTask ? "task-list" : "command-list");
  const exercises = isTask ? state.session.tasks : state.session.commands;
  container.replaceChildren();
  exercises.forEach((exercise, index) => {
    const card = makeElement("article", "card practical-card");
    card.dataset.exerciseId = exercise.id;
    const top = makeElement("div", "card-top");
    top.append(
      makeElement("span", "badge", categoryLabel(exercise.category)),
      makeElement("span", "card-number", `${KIND_LABELS[kind]} ${index + 1}`)
    );
    const status = makeElement("span", "status", "À faire");
    status.dataset.status = exercise.id;
    const openButton = makeElement("button", "secondary-button", "Ouvrir dans le terminal");
    openButton.type = "button";
    openButton.addEventListener("click", () => selectExercise(exercise));
    const footer = makeElement("div", "card-footer");
    footer.append(status, openButton);
    card.append(
      top,
      makeElement("h3", "", exercise.title),
      makeElement("p", "prompt", exercise.prompt),
      footer
    );
    container.append(card);
  });
}

function selectExercise(exercise, scroll = true) {
  state.current = exercise;
  byId("terminal-kind").textContent = KIND_LABELS[exercise.kind];
  byId("terminal-current-title").textContent = exercise.title;
  byId("terminal-current-prompt").textContent = exercise.prompt;
  byId("terminal-output").replaceChildren();
  appendTerminal(`Exercice sélectionné : ${exercise.title}`, "muted");
  byId("terminal-input").value = "";
  if (scroll) {
    byId("terminal").scrollIntoView({ behavior: "smooth", block: "start" });
    byId("terminal-input").focus();
  }
}

function startNewSession() {
  state.session = generateSession();
  state.qcm.clear();
  state.tasks.clear();
  state.commands.clear();
  state.revealed.clear();
  state.current = null;
  renderQcm();
  renderPractical("task");
  renderPractical("command");
  updateStats();
  selectExercise(state.session.tasks[0], false);
  appendTerminal("Nouvelle série générée : 6 QCM, 3 tâches et 3 commandes.", "muted");
}

function verifyCurrentCommand(event) {
  event.preventDefault();
  const exercise = state.current;
  if (!exercise) {
    appendTerminal("Sélectionnez d’abord une tâche ou une commande.", "error");
    return;
  }
  const input = byId("terminal-input");
  if (!input.value.trim()) {
    appendTerminal("Saisissez une commande avant de vérifier.", "error");
    return;
  }
  if (checkCommand(exercise, input.value)) {
    const collection = exercise.kind === "task" ? state.tasks : state.commands;
    collection.add(exercise.id);
    appendTerminal(`✅ Commande validée : ${exercise.solution}`, "success");
    appendTerminal(exercise.explanation, "muted");
    input.value = "";
    updateExerciseStatus(exercise);
    updateStats();
  } else {
    appendTerminal("❌ Commande non reconnue. Vérifiez les options, les fichiers et les redirections.", "error");
  }
}

function showCurrentSolution() {
  const exercise = state.current;
  if (!exercise) {
    appendTerminal("Sélectionnez d’abord une tâche ou une commande.", "error");
    return;
  }
  state.revealed.add(exercise.id);
  appendTerminal(`Solution : ${exercise.solution}`, "solution");
  appendTerminal(exercise.explanation, "muted");
  updateExerciseStatus(exercise);
}

byId("bank-count").textContent = String(EXERCISES.length);
byId("new-session").addEventListener("click", startNewSession);
byId("terminal-form").addEventListener("submit", verifyCurrentCommand);
byId("solution-button").addEventListener("click", showCurrentSolution);
startNewSession();
