/* =====================================
   AI COMMAND CENTER
   Application Logic v0.2
   Daten (PROJECTS, LAUNCH_PHASES, WORKFLOWS, DAILY_ROUTINE)
   kommen aus data.js.
   ===================================== */

"use strict";

const STORAGE_KEY = "ai-command-center-tasks";
const LAUNCH_KEY = "ai-command-center-launch";
const WORKFLOW_KEY = "ai-command-center-workflows";
const ROUTINE_KEY = "ai-command-center-routine";
const FINANCE_KEY = "ai-command-center-finance";

const ALL_KEYS = [STORAGE_KEY, LAUNCH_KEY, WORKFLOW_KEY, ROUTINE_KEY, FINANCE_KEY];

const euro = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });

/* STORAGE HELPERS */

function load(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error("Daten konnten nicht geladen werden:", key, error);
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function todayKey() {
  const d = new Date();
  const pad = n => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* STATE */

let tasks = load(STORAGE_KEY, []);
let launch = load(LAUNCH_KEY, {});
let workflowStates = load(WORKFLOW_KEY, {});
let routine = load(ROUTINE_KEY, { date: todayKey(), done: [] });
let finance = load(FINANCE_KEY, []);

const openPhases = new Set();
const openWorkflows = new Set();

if (routine.date !== todayKey()) {
  routine = { date: todayKey(), done: [] };
  save(ROUTINE_KEY, routine);
}

/* =====================================
   TASKS
   ===================================== */

function addTask(text) {
  const input = document.getElementById("taskInput");
  const value = (typeof text === "string" ? text : input ? input.value : "").trim();

  if (!value) return;

  tasks.push({ id: Date.now() + Math.random(), text: value, done: false });

  if (typeof text !== "string" && input) input.value = "";

  save(STORAGE_KEY, tasks);
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map(task => (task.id === id ? { ...task, done: !task.done } : task));
  save(STORAGE_KEY, tasks);
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  save(STORAGE_KEY, tasks);
  renderTasks();
}

function clearDoneTasks() {
  tasks = tasks.filter(task => !task.done);
  save(STORAGE_KEY, tasks);
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  if (!list) return;

  list.replaceChildren();

  if (!tasks.length) {
    list.appendChild(el("p", "muted empty", "Noch keine Aufgaben. Lege eine an oder übernimm einen Workflow."));
  }

  tasks.forEach(task => {
    const item = el("div", "task" + (task.done ? " done" : ""));
    const label = el("span", "", task.text);
    const actions = el("div", "task-actions");

    const toggle = el("button", "btn-small", task.done ? "Erledigt" : "Abhaken");
    toggle.type = "button";
    toggle.addEventListener("click", () => toggleTask(task.id));

    const remove = el("button", "btn-small btn-ghost", "Löschen");
    remove.type = "button";
    remove.addEventListener("click", () => deleteTask(task.id));

    actions.append(toggle, remove);
    item.append(label, actions);
    list.appendChild(item);
  });

  renderOverview();
}

/* =====================================
   DROPSHIPPING LAUNCH-CHECKLISTE
   ===================================== */

function launchStats() {
  let total = 0;
  let done = 0;
  LAUNCH_PHASES.forEach(phase => {
    phase.items.forEach((_, i) => {
      total += 1;
      if (launch[phase.id + "-" + i]) done += 1;
    });
  });
  return { total, done, percent: total ? Math.round((done / total) * 100) : 0 };
}

function renderLaunch() {
  const wrap = document.getElementById("launchPhases");
  if (!wrap) return;

  wrap.replaceChildren();

  LAUNCH_PHASES.forEach(phase => {
    const doneCount = phase.items.filter((_, i) => launch[phase.id + "-" + i]).length;
    const complete = doneCount === phase.items.length;

    const details = el("details", "phase card" + (complete ? " phase--done" : ""));
    details.open = openPhases.has(phase.id);
    details.addEventListener("toggle", () => {
      if (details.open) openPhases.add(phase.id);
      else openPhases.delete(phase.id);
    });
    const summary = el("summary", "phase-summary");
    summary.append(
      el("strong", "", phase.title),
      el("span", "phase-count", doneCount + " / " + phase.items.length)
    );
    details.appendChild(summary);

    const list = el("ul", "checklist");
    phase.items.forEach((text, i) => {
      const key = phase.id + "-" + i;
      const li = el("li");
      const label = el("label", "check");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.checked = Boolean(launch[key]);
      box.addEventListener("change", () => {
        if (box.checked) launch[key] = true;
        else delete launch[key];
        save(LAUNCH_KEY, launch);
        renderLaunch();
      });
      label.append(box, el("span", "", text));
      li.appendChild(label);
      list.appendChild(li);
    });

    details.appendChild(list);
    wrap.appendChild(details);
  });

  const stats = launchStats();
  const bar = document.getElementById("launchBar");
  const text = document.getElementById("launchText");
  if (bar) {
    bar.style.width = stats.percent + "%";
    bar.parentElement.setAttribute("aria-valuenow", String(stats.percent));
  }
  if (text) text.textContent = stats.done + " von " + stats.total + " Punkten erledigt (" + stats.percent + " %)";

  renderOverview();
}

function resetLaunch() {
  if (!confirm("Launch-Checkliste wirklich komplett zurücksetzen?")) return;
  launch = {};
  save(LAUNCH_KEY, launch);
  renderLaunch();
}

/* =====================================
   TAGESROUTINE
   ===================================== */

function renderRoutine() {
  const list = document.getElementById("routineList");
  const date = document.getElementById("routineDate");
  if (!list) return;

  if (routine.date !== todayKey()) {
    routine = { date: todayKey(), done: [] };
    save(ROUTINE_KEY, routine);
  }

  if (date) {
    date.textContent = new Date().toLocaleDateString("de-DE", {
      weekday: "long", day: "2-digit", month: "long"
    });
  }

  list.replaceChildren();

  DAILY_ROUTINE.forEach((text, i) => {
    const li = el("li");
    const label = el("label", "check");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = routine.done.includes(i);
    box.addEventListener("change", () => {
      routine.done = box.checked
        ? [...new Set([...routine.done, i])]
        : routine.done.filter(n => n !== i);
      save(ROUTINE_KEY, routine);
      renderRoutine();
    });
    label.append(box, el("span", "", text));
    li.appendChild(label);
    list.appendChild(li);
  });

  const status = document.getElementById("routineStatus");
  if (status) {
    status.textContent = routine.done.length === DAILY_ROUTINE.length
      ? "Routine für heute erledigt"
      : routine.done.length + " / " + DAILY_ROUTINE.length + " erledigt";
  }
}

/* =====================================
   WORKFLOWS
   ===================================== */

function setWorkflowState(id, state) {
  workflowStates[id] = state;
  save(WORKFLOW_KEY, workflowStates);
  renderWorkflows();
}

function workflowToTasks(workflow) {
  workflow.steps.forEach(step => addTask(workflow.id + ": " + step));
  const notice = document.getElementById("workflowNotice");
  if (notice) {
    notice.textContent = workflow.steps.length + " Schritte aus " + workflow.id + " wurden zu „Aufgaben“ hinzugefügt.";
  }
}

function renderWorkflows() {
  const grid = document.getElementById("workflowGrid");
  if (!grid) return;

  grid.replaceChildren();

  WORKFLOWS.forEach(workflow => {
    const state = workflowStates[workflow.id] || "geplant";
    const card = el("article", "card workflow-card workflow--" + state);

    const head = el("div", "workflow-head");
    head.append(
      el("span", "workflow-id", workflow.id),
      el("span", "project-status project-status--" + state, state)
    );

    const title = el("strong", "", workflow.title);
    const meta = el("p", "muted", "Auslöser: " + workflow.trigger + " · " + workflow.frequency);

    const details = el("details", "workflow-steps");
    details.open = openWorkflows.has(workflow.id);
    details.addEventListener("toggle", () => {
      if (details.open) openWorkflows.add(workflow.id);
      else openWorkflows.delete(workflow.id);
    });
    details.appendChild(el("summary", "", workflow.steps.length + " Schritte anzeigen"));
    const ol = el("ol");
    workflow.steps.forEach(step => ol.appendChild(el("li", "", step)));
    details.appendChild(ol);

    const controls = el("div", "workflow-controls");
    const select = document.createElement("select");
    select.setAttribute("aria-label", "Status von " + workflow.id);
    WORKFLOW_STATES.forEach(s => {
      const opt = el("option", "", s.charAt(0).toUpperCase() + s.slice(1));
      opt.value = s;
      if (s === state) opt.selected = true;
      select.appendChild(opt);
    });
    select.addEventListener("change", () => setWorkflowState(workflow.id, select.value));

    const toTasks = el("button", "btn-small", "Als Aufgaben");
    toTasks.type = "button";
    toTasks.addEventListener("click", () => workflowToTasks(workflow));

    controls.append(select, toTasks);
    card.append(head, title, meta, details, controls);
    grid.appendChild(card);
  });

  renderOverview();
}

/* =====================================
   EINNAHMEN & AUSGABEN
   ===================================== */

function financeTotals() {
  let income = 0;
  let expense = 0;
  finance.forEach(entry => {
    if (entry.type === "einnahme") income += entry.amount;
    else expense += entry.amount;
  });
  return { income, expense, profit: income - expense };
}

function addFinanceEntry(event) {
  event.preventDefault();

  const form = event.target;
  const text = form.elements.text.value.trim();
  const amount = parseFloat(String(form.elements.amount.value).replace(",", "."));
  const type = form.elements.type.value;
  const date = form.elements.date.value || todayKey();
  const error = document.getElementById("financeError");

  if (!text || !Number.isFinite(amount) || amount <= 0) {
    if (error) error.textContent = "Bitte Beschreibung und einen Betrag größer als 0 eingeben.";
    return;
  }

  if (error) error.textContent = "";

  finance.push({ id: Date.now(), date, text, amount: Math.round(amount * 100) / 100, type });
  save(FINANCE_KEY, finance);

  form.elements.text.value = "";
  form.elements.amount.value = "";
  renderFinance();
}

function deleteFinanceEntry(id) {
  finance = finance.filter(entry => entry.id !== id);
  save(FINANCE_KEY, finance);
  renderFinance();
}

function renderFinance() {
  const body = document.getElementById("financeBody");
  if (!body) return;

  body.replaceChildren();

  const sorted = [...finance].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id));

  if (!sorted.length) {
    const row = el("tr");
    const cell = el("td", "muted empty", "Noch keine Einträge.");
    cell.colSpan = 5;
    row.appendChild(cell);
    body.appendChild(row);
  }

  sorted.forEach(entry => {
    const row = el("tr");
    const dateText = new Date(entry.date + "T00:00:00").toLocaleDateString("de-DE");
    const amountCell = el(
      "td",
      "num " + (entry.type === "einnahme" ? "pos" : "neg"),
      (entry.type === "einnahme" ? "+ " : "− ") + euro.format(entry.amount)
    );
    const remove = el("button", "btn-small btn-ghost", "Löschen");
    remove.type = "button";
    remove.setAttribute("aria-label", "Eintrag " + entry.text + " löschen");
    remove.addEventListener("click", () => deleteFinanceEntry(entry.id));
    const actionCell = el("td");
    actionCell.appendChild(remove);

    row.append(
      el("td", "", dateText),
      el("td", "", entry.text),
      el("td", "", entry.type === "einnahme" ? "Einnahme" : "Ausgabe"),
      amountCell,
      actionCell
    );
    body.appendChild(row);
  });

  const totals = financeTotals();
  const set = (id, value) => {
    const node = document.getElementById(id);
    if (node) node.textContent = euro.format(value);
  };
  set("financeIncome", totals.income);
  set("financeExpense", totals.expense);
  set("financeProfit", totals.profit);
  const profitNode = document.getElementById("financeProfit");
  if (profitNode) {
    profitNode.classList.toggle("neg", totals.profit < 0);
    profitNode.classList.toggle("pos", totals.profit > 0);
  }

  renderOverview();
}

/* =====================================
   ÜBERSICHT
   ===================================== */

function renderOverview() {
  const set = (id, value) => {
    const node = document.getElementById(id);
    if (node) node.textContent = value;
  };

  const active = WORKFLOWS.filter(w => workflowStates[w.id] === "aktiv").length;
  set("workflowCount", active);
  set("workflowHint", active ? "von " + WORKFLOWS.length + " aktiv" : "Noch nicht aktiviert");

  const open = tasks.filter(t => !t.done).length;
  set("taskCount", open);
  set("taskHint", tasks.length ? "offen · " + tasks.length + " gesamt" : "Lokale Aufgaben");

  const totals = financeTotals();
  set("incomeCount", euro.format(totals.income));
  set("incomeHint", finance.length ? "Gewinn: " + euro.format(totals.profit) : "Noch keine Einträge");

  const stats = launchStats();
  set("launchCount", stats.percent + " %");
  set("launchHint", stats.done + " / " + stats.total + " Punkte");
}

/* =====================================
   PROJEKTE
   ===================================== */

function renderProjects() {
  const grid = document.getElementById("projectGrid");
  if (!grid) return;

  grid.replaceChildren();

  PROJECTS.forEach(project => {
    const card = el("article", "card project-card");
    const badges = el("div", "project-badges");

    String(project.status || "")
      .split("·")
      .map(part => part.trim())
      .filter(Boolean)
      .forEach(part => badges.appendChild(el("span", "project-status project-status--" + part, part)));

    const link = el("a", "project-link", "GitHub öffnen");
    link.href = project.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "GitHub-Repository " + project.name + " öffnen");

    card.append(
      badges,
      el("strong", "", project.name),
      el("p", "muted project-description", project.description || ""),
      link
    );
    grid.appendChild(card);
  });
}

/* =====================================
   DATENSICHERUNG
   ===================================== */

function exportData() {
  const data = { version: 2, exportedAt: new Date().toISOString() };
  ALL_KEYS.forEach(key => {
    data[key] = load(key, null);
  });

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = el("a");
  a.href = url;
  a.download = "ai-command-center-backup-" + todayKey() + ".json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  setDataStatus("Backup heruntergeladen.");
}

function importData(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data || typeof data !== "object") throw new Error("Ungültige Datei");
      ALL_KEYS.forEach(key => {
        if (data[key] !== undefined && data[key] !== null) save(key, data[key]);
      });
      tasks = load(STORAGE_KEY, []);
      launch = load(LAUNCH_KEY, {});
      workflowStates = load(WORKFLOW_KEY, {});
      routine = load(ROUTINE_KEY, { date: todayKey(), done: [] });
      finance = load(FINANCE_KEY, []);
      renderAll();
      setDataStatus("Backup wiederhergestellt.");
    } catch (error) {
      console.error(error);
      setDataStatus("Die Datei konnte nicht gelesen werden.");
    }
  };
  reader.readAsText(file);
}

function setDataStatus(text) {
  const node = document.getElementById("dataStatus");
  if (node) node.textContent = text;
}

/* =====================================
   START
   ===================================== */

function renderAll() {
  renderProjects();
  renderLaunch();
  renderRoutine();
  renderWorkflows();
  renderFinance();
  renderTasks();
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("taskInput");
  if (input) {
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") addTask();
    });
  }

  const addBtn = document.getElementById("taskAdd");
  if (addBtn) addBtn.addEventListener("click", () => addTask());

  const clearBtn = document.getElementById("taskClear");
  if (clearBtn) clearBtn.addEventListener("click", clearDoneTasks);

  const resetBtn = document.getElementById("launchReset");
  if (resetBtn) resetBtn.addEventListener("click", resetLaunch);

  const financeForm = document.getElementById("financeForm");
  if (financeForm) {
    financeForm.addEventListener("submit", addFinanceEntry);
    financeForm.elements.date.value = todayKey();
  }

  const exportBtn = document.getElementById("dataExport");
  if (exportBtn) exportBtn.addEventListener("click", exportData);

  const importInput = document.getElementById("dataImport");
  if (importInput) {
    importInput.addEventListener("change", () => {
      importData(importInput.files[0]);
      importInput.value = "";
    });
  }

  renderAll();
});

console.log("AI Command Center v0.2 gestartet.");
