/* =====================================
   AI COMMAND CENTER
   Application Logic v1.2 – Live Data + Business Agent Hub
   ===================================== */

"use strict";

const STORAGE_KEY = "ai-command-center-tasks";

const PROJECTS = [
  { name: "python-sqlite-ai-starter", description: "AI-Starter mit ChatNow-Responder", status: "aktiv · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/python-sqlite-ai-starter", owner: "wantedbeats-maker", repo: "python-sqlite-ai-starter" },
  { name: "-ai-command-center", description: "Dieses Dashboard – Business Agent Hub", status: "aktiv · Hub", url: "https://github.com/wantedbeats-maker/-ai-command-center", owner: "wantedbeats-maker", repo: "-ai-command-center" },
  { name: "Au-Business-Hunter", description: "Business-Hunter mit ChatNow", status: "aktiv · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/Au-Business-Hunter", owner: "wantedbeats-maker", repo: "Au-Business-Hunter" },
  { name: "ai-command-center", description: "AI Command Center (privat)", status: "aktiv · privat · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/ai-command-center", owner: "wantedbeats-maker", repo: "ai-command-center" },
  { name: "beat-empire", description: "Beat Empire – Step-Sequencer mit ChatNow", status: "aktiv · privat · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/beat-empire", owner: "wantedbeats-maker", repo: "beat-empire" },
  { name: "nova-payhip-ki-analystin", description: "Nova – visuelle KI-Analystin", status: "aktiv · privat · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/nova-payhip-ki-analystin", owner: "wantedbeats-maker", repo: "nova-payhip-ki-analystin" },
  { name: "roehre", description: "TV-Röhre mit ChatNow", status: "aktiv · privat · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/roehre", owner: "wantedbeats-maker", repo: "roehre" },
  { name: "klartag", description: "Familienplaner mit ChatNow", status: "aktiv · privat · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/klartag", owner: "wantedbeats-maker", repo: "klartag" },
  { name: "tv-app", description: "TV-App mit ChatNow", status: "aktiv · privat · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/tv-app", owner: "wantedbeats-maker", repo: "tv-app" },
  { name: "klartag-familienplaner", description: "Familienplaner mit ChatNow", status: "aktiv · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/klartag-familienplaner", owner: "wantedbeats-maker", repo: "klartag-familienplaner" },
  { name: "Streamify", description: "Streaming-App mit ChatNow", status: "aktiv · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/Streamify", owner: "wantedbeats-maker", repo: "Streamify" },
  { name: "sat-net-connect", description: "SAT-NET Connect mit ChatNow", status: "aktiv · ChatNow verbunden", url: "https://github.com/wantedbeats-maker/sat-net-connect", owner: "wantedbeats-maker", repo: "sat-net-connect" },
  { name: "Streamify-Pro", description: "Professionelle Streaming-Seite", status: "aktiv · privat", url: "https://github.com/wantedbeats-maker/Streamify-Pro", owner: "wantedbeats-maker", repo: "Streamify-Pro" },
  { name: "streamifly-pro", description: "TV-App", status: "aktiv · privat", url: "https://github.com/wantedbeats-maker/streamifly-pro", owner: "wantedbeats-maker", repo: "streamifly-pro" },
  { name: "set-net-connect", description: "Satelliten-Internet", status: "aktiv", url: "https://github.com/wantedbeats-maker/set-net-connect", owner: "wantedbeats-maker", repo: "set-net-connect" }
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

async function fetchLiveData(owner, repo) {
  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`);
    if (!res.ok) return { open_issues: "privat / n/a", updated: null };
    const data = await res.json();
    return {
      open_issues: data.open_issues_count ?? 0,
      updated: data.updated_at ? new Date(data.updated_at).toLocaleDateString("de-DE") : null
    };
  } catch (e) {
    return { open_issues: "Fehler", updated: null };
  }
}

async function renderProjects() {
  const grid = document.getElementById("projectGrid");
  if (!grid) return;
  grid.innerHTML = "<p class='muted'>Lade Live-Daten…</p>";

  const cards = [];
  for (const project of PROJECTS) {
    const live = await fetchLiveData(project.owner, project.repo);
    const card = document.createElement("article");
    card.className = "card project-card";
    if (project.status.includes("ChatNow verbunden") || project.status.includes("Hub")) {
      card.style.borderLeft = "4px solid #00e676";
    }

    const badges = document.createElement("div");
    badges.className = "project-badges";
    String(project.status || "").split("·").map(p => p.trim()).filter(Boolean).forEach(part => {
      const badge = document.createElement("span");
      badge.className = "project-status";
      badge.textContent = part;
      badges.appendChild(badge);
    });

    const title = document.createElement("strong");
    title.textContent = project.name;

    const description = document.createElement("p");
    description.className = "muted project-description";
    description.textContent = project.description || "";

    const liveInfo = document.createElement("div");
    liveInfo.className = "muted";
    liveInfo.style.marginTop = "8px";
    liveInfo.innerHTML = `<strong>Live:</strong> ${live.open_issues} offene Issues${live.updated ? " · Update: " + live.updated : ""}`;

    const link = document.createElement("a");
    link.className = "project-link";
    link.href = project.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "GitHub öffnen";

    card.append(badges, title, description, liveInfo, link);
    cards.push(card);
  }

  grid.replaceChildren();
  cards.forEach(c => grid.appendChild(c));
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

console.log("AI Command Center v1.2 – Live Data gestartet.");
