/* =====================================
   AI COMMAND CENTER
   Application Logic v1.0
   ===================================== */

"use strict";

const STORAGE_KEY = "ai-command-center-tasks";

/* PROJECTS
   Statische Liste bestehender Repositories (Stand: GitHub-Abfrage).
   Status: archiviert bei archive-Präfix oder archived-Flag,
   sonst aktiv; privat wird zusätzlich angezeigt. */

const PROJECTS = [
  {
    name: "beat-empire",
    description: "Beat Empire – Step-Sequencer mit integriertem Marktplatz-Chat für Beat-Produktion und Verkauf",
    status: "aktiv · privat",
    url: "https://github.com/wantedbeats-maker/beat-empire"
  },
  {
    name: "roehre",
    description: "TV-Röhre – Smart-TV-Oberfläche für Live-TV mit Programmführer aus drei XMLTV-Quellen",
    status: "aktiv · privat",
    url: "https://github.com/wantedbeats-maker/roehre"
  },
  {
    name: "Streamify-Pro",
    description: "Professionelle Streaming-Seite",
    status: "aktiv · privat",
    url: "https://github.com/wantedbeats-maker/Streamify-Pro"
  },
  {
    name: "streamifly-pro",
    description: "TV-App",
    status: "aktiv · privat",
    url: "https://github.com/wantedbeats-maker/streamifly-pro"
  },
  {
    name: "Au-Business-Hunter",
    description: "Business-Hunter-Projekt (keine Beschreibung im Repo hinterlegt)",
    status: "aktiv",
    url: "https://github.com/wantedbeats-maker/Au-Business-Hunter"
  },
  {
    name: "sat-net-connect",
    description: "SAT-NET Connect – Mobiles Satelliteninternet für Camper, Vanlife, Boote und mobile Unternehmen",
    status: "aktiv",
    url: "https://github.com/wantedbeats-maker/sat-net-connect"
  },
  {
    name: "set-net-connect",
    description: "Satelliten-Internetanschlüsse für Privat- und Geschäftskunden in Deutschland, später international",
    status: "aktiv",
    url: "https://github.com/wantedbeats-maker/set-net-connect"
  },
  {
    name: "klartag",
    description: "Gemeinsamer Familienplaner für Aufgaben, Termine und Einkaufslisten",
    status: "aktiv · privat",
    url: "https://github.com/wantedbeats-maker/klartag"
  },
  {
    name: "klartag-familienplaner",
    description: "Gemeinsamer Familienplaner für Aufgaben, Termine und Einkaufslisten",
    status: "aktiv",
    url: "https://github.com/wantedbeats-maker/klartag-familienplaner"
  },
  {
    name: "archive-roehre-preview",
    description: "Archiviert: Statischer Build/Preview von TV-Röhre. Master ist das Repo roehre.",
    status: "archiviert · privat",
    url: "https://github.com/wantedbeats-maker/archive-roehre-preview"
  },
  {
    name: "archive-tv-app",
    description: "Archiviert: Entwicklungsversion von TV-Röhre. Master ist das Repo roehre.",
    status: "archiviert · privat",
    url: "https://github.com/wantedbeats-maker/archive-tv-app"
  }
];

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

/* RENDER PROJECTS */

function renderProjects() {
  const grid = document.getElementById("projectGrid");

  if (!grid) return;

  grid.replaceChildren();

  PROJECTS.forEach(project => {
    const card = document.createElement("article");
    card.className = "card project-card";

    const badges = document.createElement("div");
    badges.className = "project-badges";

    String(project.status || "")
      .split("·")
      .map(part => part.trim())
      .filter(Boolean)
      .forEach(part => {
        const badge = document.createElement("span");
        badge.className = "project-status project-status--" + part;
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
    link.setAttribute("aria-label", "GitHub-Repository " + project.name + " öffnen");

    card.append(badges, title, description, link);
    grid.appendChild(card);
  });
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

  renderProjects();
  renderTasks();
});

/* SYSTEM INFO */

console.log("AI Command Center v1.0 gestartet.");
