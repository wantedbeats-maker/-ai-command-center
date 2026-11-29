
/* =====================================
   AI COMMAND CENTER
   Application Logic v1.0
   ===================================== */

"use strict";

const STORAGE_KEY = "ai-command-center-tasks";

let tasks = loadTasks();

/* LOAD TASKS */

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Tasks konnten nicht geladen werden:", error);
    return [];
  }
}

/* SAVE TASKS */

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/* ADD TASK */

function addTask() {
  const input = document.getElementById("taskInput");

  if (!input) return;

  const value = input.value.trim();

  if (!value) return;

  tasks.push({
    id: Date.now(),
    text: value,
    done: false
  });

  input.value = "";

  saveTasks();
  renderTasks();
}

/* TOGGLE TASK */

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id
      ? { ...task, done: !task.done }
      : task
  );

  saveTasks();
  renderTasks();
}

/* DELETE TASK */

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);

  saveTasks();
  renderTasks();
}

/* RENDER TASKS */

function renderTasks() {
  const list = document.getElementById("taskList");
  const count = document.getElementById("taskCount");

  if (!list) return;

  list.replaceChildren();

  tasks.forEach(task => {
    const item = document.createElement("div");
    item.className = "task" + (task.done ? " done" : "");

    const label = document.createElement("span");
    label.textContent = task.text;

    const actions = document.createElement("div");

    const toggle = document.createElement("button");
    toggle.textContent = task.done ? "Erledigt" : "Abhaken";
    toggle.addEventListener("click", () => toggleTask(task.id));

    const remove = document.createElement("button");
    remove.textContent = "Löschen";
    remove.style.marginLeft = "6px";
    remove.addEventListener("click", () => deleteTask(task.id));

    actions.append(toggle, remove);
    item.append(label, actions);
    list.appendChild(item);
  });

  if (count) {
    count.textContent = tasks.length;
  }
}

/* ENTER KEY */

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("taskInput");

  if (input) {
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        addTask();
      }
    });
  }

  renderTasks();
});

/* SYSTEM INFO */

console.log("AI Command Center v1.0 gestartet.");
