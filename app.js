/* =====================================
   AI COMMAND CENTER
   Application Logic v1.1 – Business Agent Hub
   ===================================== */

"use strict";

const STORAGE_KEY = "ai-command-center-tasks";

/* PROJECTS – aktualisiert, ChatNow-Status markiert */

const PROJECTS = [
  { name: "python-sqlite-ai-starter", description: "AI-Starter mit ChatNow-Responder", status: "aktiv · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/python-sqlite-ai-starter" },
  { name: "-ai-command-center", description: "Dieses Dashboard – Business Agent Hub", status: "aktiv · Hub", url: "https://github.com/wantedbeats-maker/-ai-command-center" },
  { name: "Au-Business-Hunter", description: "Business-Hunter mit ChatNow", status: "aktiv · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/Au-Business-Hunter" },
  { name: "ai-command-center", description: "AI Command Center (privat)", status: "aktiv · privat · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/ai-command-center" },
  { name: "beat-empire", description: "Beat Empire – Step-Sequencer mit ChatNow", status: "aktiv · privat · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/beat-empire" },
  { name: "nova-payhip-ki-analystin", description: "Nova – visuelle KI-Analystin", status: "aktiv · privat · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/nova-payhip-ki-analystin" },
  { name: "roehre", description: "TV-Röhre mit ChatNow", status: "aktiv · privat · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/roehre" },
  { name: "klartag", description: "Familienplaner mit ChatNow", status: "aktiv · privat · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/klartag" },
  { name: "tv-app", description: "TV-App mit ChatNow", status: "aktiv · privat · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/tv-app" },
  { name: "klartag-familienplaner", description: "Familienplaner mit ChatNow", status: "aktiv · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/klartag-familienplaner" },
  { name: "Streamify", description: "Streaming-App mit ChatNow", status: "aktiv · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/Streamify" },
  { name: "sat-net-connect", description: "SAT-NET Connect mit ChatNow", status: "aktiv · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/sat-net-connect" },
  { name: "Streamify-Pro", description: "Professionelle Streaming-Seite", status: "aktiv · privat", url: "https://github.com/wantedbeats-maker/Streamify-Pro" },
  { name: "streamifly-pro", description: "TV-App", status: "aktiv · privat", url: "https://github.com/wantedbeats-maker/streamifly-pro" },
  { name: "set-net-connect", description: "Satelliten-Internet", status: "aktiv", url: "https://github.com/wantedbeats-maker/set-net-connect" }
];

let tasks = loadTasks();

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Tasks konnten nicht geladen werden:", error);
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("taskInput");
  if (!input) return;
  const value = input.value.trim();
  if (!value) return;
  tasks.push({ id: Date.now(), text: value, done: false });
  input.value = "";
  saveTasks();
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(task => task.id === id ? { ...task, done: !task.done } : task);
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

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
  if (count) count.textContent = tasks.length;
}

function renderProjects() {
  const grid = document.getElementById("projectGrid");
  if (!grid) return;
  grid.replaceChildren();
  PROJECTS.forEach(project => {
    const card = document.createElement("article");
    card.className = "card project-card";
    if (project.status.includes("ChatNow verbunden") || project.status.includes("Hub")) {
      card.style.borderLeft = "4px solid #00e676";
    }
    const badges = document.createElement("div");
    badges.className = "project-badges";
    String(project.status || "").split("·").map(part => part.trim()).filter(Boolean).forEach(part => {
      const badge = document.createElement("span");
      badge.className = "project-status project-status--" + part.replace(/\s+/g, "-");
      badge.textContent = part;
      badges.appendChild(badge);
    });
    const title = document.createElement("strong");
    title.textContent = project.name;
    const description = document.createElement("p");
    description.className = "muted project-description";
    description.textContent = project.description || "";
    const link = document.createElement("a");
    link.className = "project-link";
    link.href = project.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "GitHub öffnen";
    card.append(badges, title, description, link);
    grid.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("taskInput");
  if (input) {
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") addTask();
    });
  }
  renderProjects();
  renderTasks();
});

console.log("AI Command Center v1.1 – Business Agent Hub gestartet.");
