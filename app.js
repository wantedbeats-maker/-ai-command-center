/* =====================================
   AI COMMAND CENTER
   Application Logic v0.2
   Alles läuft lokal im Browser (localStorage).
   Kein Versand ohne manuelle Freigabe.
   ===================================== */

"use strict";

const KEYS = {
  tasks: "ai-command-center-tasks",
  jobs: "ai-command-center-jobs",
  income: "ai-command-center-income",
  log: "ai-command-center-log",
  profile: "ai-command-center-profile",
  halt: "ai-command-center-halt"
};

const DEFAULT_SKILLS = [
  "Python", "FastAPI", "LangChain", "LangGraph", "Redis", "KI-Agenten", "LLM",
  "Prompt Engineering", "Automatisierung", "n8n", "JavaScript", "HTML", "CSS",
  "Dropshipping", "Shopify", "E-Commerce", "Finanzen", "Controlling", "Excel"
];

/* Synonyme, damit der Skill-Abgleich auch bei anderer Schreibweise greift */
const SKILL_ALIASES = {
  "ki-agenten": ["agent", "agenten", "ai agent", "autonome"],
  "llm": ["gpt", "openai", "claude", "large language", "sprachmodell"],
  "automatisierung": ["automation", "automatisieren", "workflow"],
  "prompt engineering": ["prompt", "prompts"],
  "javascript": ["js", "typescript", "node"],
  "e-commerce": ["ecommerce", "onlineshop", "online-shop"],
  "finanzen": ["finance", "finanz", "buchhaltung"]
};

/* Häufig geforderte Skills, die als "fehlend" markiert werden, wenn sie nicht im Profil stehen */
const KNOWN_SKILLS = [
  "Python", "FastAPI", "Django", "Flask", "LangChain", "LangGraph", "Redis", "Kafka",
  "PostgreSQL", "MongoDB", "Docker", "Kubernetes", "AWS", "Azure", "GCP", "React",
  "Vue", "Angular", "Next.js", "TypeScript", "JavaScript", "Node", "Java", "C#", "Go",
  "Rust", "PHP", "Shopify", "WooCommerce", "SAP", "Salesforce", "n8n", "Zapier",
  "Make", "Terraform", "SQL", "Power BI", "Tableau", "Excel", "Figma", "SEO", "Google Ads"
];

const RED_FLAG_RULES = [
  { re: /unbezahlt|kostenlos|ohne bezahlung|unpaid/i, text: "Unbezahlte Arbeit erwähnt" },
  { re: /probearbeit|testaufgabe|test task|trial task/i, text: "Probearbeit / Testaufgabe vor Auftrag" },
  { re: /equity|beteiligung statt|anteile statt/i, text: "Bezahlung in Anteilen statt Geld" },
  { re: /ab sofort|asap|dringend|urgent|heute noch/i, text: "Hoher Zeitdruck" },
  { re: /festpreis|fixed price|pauschal/i, text: "Festpreis: Scope genau festlegen" },
  { re: /vollautonom|ohne menschliche|ohne freigabe/i, text: "Vollautonomie gefordert: Haftungsrisiko" },
  { re: /\b(24\/7|rund um die uhr|wochenende)\b/i, text: "Erreichbarkeit außerhalb üblicher Zeiten" },
  { re: /(vorkasse|gebühr|fee).{0,30}(zahlen|überweisen|pay)/i, text: "Vorabzahlung durch dich: möglicher Betrug" },
  { re: /telegram|whatsapp/i, text: "Kommunikation außerhalb der Plattform" },
  { re: /scope.{0,20}(offen|flexibel)|nach bedarf erweiter|weitere aufgaben/i, text: "Offener Scope: Scope-Creep-Risiko" }
];

const AGENTS = [
  { icon: "🔎", name: "Research Agent", desc: "Sucht Chancen und Informationen", status: "bereit" },
  { icon: "💼", name: "Business Agent", desc: "Unterstützt bei Geschäftsmodellen", status: "bereit" },
  { icon: "📨", name: "Outreach Agent", desc: "Analysiert Ausschreibungen und schreibt Pitches", status: "aktiv" },
  { icon: "📊", name: "Finance Agent", desc: "Erfasst Einnahmen und Monatssummen", status: "aktiv" }
];

const PIPELINE_STATUS = ["Analysiert", "Freigegeben", "Beworben", "Im Gespräch", "Gewonnen", "Verloren"];

const PROJECTS = [
  { name: "-ai-command-center", description: "Dieses Dashboard – zentrale Steuerung für KI-Agenten, Aufträge und Einnahmen", status: "aktiv", url: "https://github.com/wantedbeats-maker/-ai-command-center" },
  { name: "beat-empire", description: "Beat Empire – Step-Sequencer mit integriertem Marktplatz-Chat für Beat-Produktion und Verkauf", status: "aktiv · privat", url: "https://github.com/wantedbeats-maker/beat-empire" },
  { name: "roehre", description: "TV-Röhre – Smart-TV-Oberfläche für Live-TV mit Programmführer aus drei XMLTV-Quellen", status: "aktiv · privat", url: "https://github.com/wantedbeats-maker/roehre" },
  { name: "roehre-preview", description: "Öffentliche Vorschau von TV-Röhre", status: "aktiv", url: "https://github.com/wantedbeats-maker/roehre-preview" },
  { name: "Streamify-Pro", description: "Professionelle Streaming-Seite", status: "aktiv · privat", url: "https://github.com/wantedbeats-maker/Streamify-Pro" },
  { name: "streamifly-pro", description: "TV-App", status: "aktiv · privat", url: "https://github.com/wantedbeats-maker/streamifly-pro" },
  { name: "Au-Business-Hunter", description: "Business-Hunter-Projekt (keine Beschreibung im Repo hinterlegt)", status: "aktiv", url: "https://github.com/wantedbeats-maker/Au-Business-Hunter" },
  { name: "sat-net-connect", description: "SAT-NET Connect – Mobiles Satelliteninternet für Camper, Vanlife, Boote und mobile Unternehmen", status: "aktiv", url: "https://github.com/wantedbeats-maker/sat-net-connect" },
  { name: "set-net-connect", description: "Satelliten-Internetanschlüsse für Privat- und Geschäftskunden in Deutschland, später international", status: "aktiv", url: "https://github.com/wantedbeats-maker/set-net-connect" },
  { name: "klartag", description: "Gemeinsamer Familienplaner für Aufgaben, Termine und Einkaufslisten", status: "aktiv · privat", url: "https://github.com/wantedbeats-maker/klartag" },
  { name: "klartag-familienplaner", description: "Gemeinsamer Familienplaner für Aufgaben, Termine und Einkaufslisten", status: "aktiv", url: "https://github.com/wantedbeats-maker/klartag-familienplaner" },
  { name: "archive-roehre-preview", description: "Archiviert: Statischer Build/Preview von TV-Röhre. Master ist das Repo roehre.", status: "archiviert · privat", url: "https://github.com/wantedbeats-maker/archive-roehre-preview" },
  { name: "archive-tv-app", description: "Archiviert: Entwicklungsversion von TV-Röhre. Master ist das Repo roehre.", status: "archiviert · privat", url: "https://github.com/wantedbeats-maker/archive-tv-app" },
  { name: "archive-zero-ai-dashboard", description: "Archiviert: Leeres Dashboard-Repo. Master ist -ai-command-center.", status: "archiviert · privat", url: "https://github.com/wantedbeats-maker/archive-zero-ai-dashboard" },
  { name: "archive-zero-ai-dashboard2", description: "Archiviert: Leeres Dashboard-Repo. Master ist -ai-command-center.", status: "archiviert · privat", url: "https://github.com/wantedbeats-maker/archive-zero-ai-dashboard2" }
];

const SAMPLE_JOB = {
  title: "PROJ-001 – AI Engineer für autonome Agentensysteme",
  rate: 85,
  text: "Für ein Remote-Projekt suchen wir ab sofort einen AI Engineer (m/w/d) für den Aufbau autonomer Agentensysteme. " +
    "Aufgaben: Entwicklung von Agenten-Workflows mit Python, FastAPI und LangChain, Live-Streaming von Zwischenergebnissen über Redis, " +
    "Prompt-Evaluierung und Aufbau von Freigabeprozessen. Wünschenswert: Docker und AWS. Laufzeit 6 Monate, 30 Std./Woche, 85 €/h. " +
    "Der Scope kann nach Bedarf erweitert werden."
};

/* ---------- STATE ---------- */

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.error("Konnte nicht laden:", key, error);
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Konnte nicht speichern:", key, error);
    showToast("Speichern fehlgeschlagen (Speicher voll?)");
  }
}

const state = {
  tasks: load(KEYS.tasks, []),
  jobs: load(KEYS.jobs, []),
  income: load(KEYS.income, []),
  log: load(KEYS.log, []),
  profile: load(KEYS.profile, { skills: DEFAULT_SKILLS.join(", "), name: "", targetRate: 75 }),
  halted: load(KEYS.halt, false),
  current: null
};

/* ---------- HELPERS ---------- */

const $ = id => document.getElementById(id);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const euro = n => new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(n || 0);
const fmtDate = iso => new Date(iso).toLocaleString("de-DE", { dateStyle: "short", timeStyle: "short" });
const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === "class") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  });
  [].concat(children).forEach(c => c && node.append(c));
  return node;
}

let toastTimer;
function showToast(message) {
  const toast = $("toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 2800);
}

function addLog(type, message) {
  state.log.unshift({ id: uid(), at: new Date().toISOString(), type, message });
  state.log = state.log.slice(0, 100);
  save(KEYS.log, state.log);
  renderLog();
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = el("textarea", { class: "sr-only" });
    area.value = text;
    document.body.append(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

function guardHalt() {
  if (state.halted) {
    showToast("Notfall-Stopp aktiv. Erst wieder freischalten.");
    return true;
  }
  return false;
}

/* ---------- NOTFALL-STOPP ---------- */

function renderHalt() {
  const box = $("systemStatus");
  box.classList.toggle("halted", state.halted);
  $("statusText").textContent = state.halted ? "Notfall-Stopp aktiv" : "System aktiv";
  $("statusNote").textContent = state.halted
    ? "Alle Agenten-Aktionen sind blockiert. Analysen und Freigaben sind gesperrt."
    : "Alle Agenten arbeiten lokal in deinem Browser. Nichts wird ohne deine Freigabe gesendet.";
  $("haltBtn").textContent = state.halted ? "System freischalten" : "Notfall-Stopp";
  $("haltBtn").setAttribute("aria-pressed", String(state.halted));
  ["analyzeBtn", "approveBtn"].forEach(id => { $(id).disabled = state.halted; });
  renderAgents();
  renderOverview();
}

function toggleHalt() {
  if (!state.halted && !confirm("Notfall-Stopp auslösen? Alle Agenten-Aktionen werden blockiert.")) return;
  state.halted = !state.halted;
  save(KEYS.halt, state.halted);
  addLog(state.halted ? "stopp" : "system", state.halted ? "Notfall-Stopp ausgelöst" : "System wieder freigeschaltet");
  renderHalt();
}

/* ---------- AUFTRAGS-AGENT ---------- */

function profileSkills() {
  return state.profile.skills.split(",").map(s => s.trim()).filter(Boolean);
}

function hasTerm(text, term) {
  const re = new RegExp("(^|[^a-z0-9äöüß])" + escapeRe(term.toLowerCase()) + "($|[^a-z0-9äöüß])", "i");
  return re.test(text);
}

function extractRate(text) {
  const m = text.match(/(\d{2,3})(?:[.,]\d+)?\s*(?:€|eur|euro)\s*(?:\/|pro|je)\s*(?:h|std|stunde)/i);
  return m ? Number(m[1]) : null;
}

function analyzeJob({ title, text, rate, targetRate }) {
  const lower = text.toLowerCase();
  const skills = profileSkills();

  const matched = skills.filter(skill => {
    const key = skill.toLowerCase();
    return hasTerm(lower, key) || (SKILL_ALIASES[key] || []).some(alias => hasTerm(lower, alias));
  });

  const own = new Set(skills.map(s => s.toLowerCase()));
  const missing = KNOWN_SKILLS.filter(s => !own.has(s.toLowerCase()) && hasTerm(lower, s));

  const flags = RED_FLAG_RULES.filter(rule => rule.re.test(text)).map(rule => rule.text);

  const offered = rate || extractRate(text);
  let rateScore = 0.5;
  let rateNote = "Kein Stundensatz genannt: im Gespräch klären.";
  if (offered && targetRate) {
    rateScore = Math.max(0, Math.min(1, offered / targetRate));
    rateNote = offered >= targetRate
      ? `Satz ${offered} €/h liegt über deinem Minimum von ${targetRate} €/h.`
      : `Satz ${offered} €/h liegt unter deinem Minimum von ${targetRate} €/h.`;
    if (offered < targetRate) flags.push(`Satz unter Mindestsatz (${offered} statt ${targetRate} €/h)`);
  } else if (offered) {
    rateNote = `Angebotener Satz: ${offered} €/h.`;
  }

  const demanded = matched.length + missing.length;
  const skillScore = demanded ? matched.length / demanded : 0.3;
  const flagPenalty = Math.min(0.45, flags.length * 0.12);
  const score = Math.round(Math.max(0, Math.min(1, skillScore * 0.6 + rateScore * 0.4 - flagPenalty)) * 100);
  const verdict = score >= 65 ? "GO" : score >= 45 ? "PRÜFEN" : "NO-GO";

  const steps = [
    { type: "Beobachtung", text: `Ausschreibung „${title || "ohne Titel"}“ gelesen (${text.split(/\s+/).length} Wörter).` },
    { type: "Abgleich", text: matched.length ? `${matched.length} deiner Skills werden gefordert: ${matched.join(", ")}.` : "Keine direkten Treffer mit deinem Skill-Profil." },
    { type: "Lücken", text: missing.length ? `Nicht im Profil: ${missing.join(", ")}.` : "Keine erkennbaren Skill-Lücken." },
    { type: "Wirtschaftlichkeit", text: rateNote },
    { type: "Risiko", text: flags.length ? `${flags.length} Warnsignal(e) erkannt.` : "Keine Warnsignale erkannt." },
    { type: "Vorschlag", text: `Urteil ${verdict} (Score ${score}/100). Pitch-Entwurf liegt zur Freigabe bereit.` }
  ];

  return { id: uid(), title: title || "Ohne Titel", text, offered, targetRate, matched, missing, flags, score, verdict, steps, pitch: buildPitch(title, matched, missing, flags) };
}

function buildPitch(title, matched, missing, flags) {
  const name = state.profile.name || "[Dein Name]";
  const skillLine = matched.length ? matched.slice(0, 6).join(", ") : "[deine wichtigsten Skills]";
  const scopeNote = flags.some(f => /Scope|Festpreis/.test(f))
    ? "\nDamit das Projekt planbar bleibt, schlage ich vor, Umfang und Erfolgskriterien zu Beginn schriftlich festzuhalten und Erweiterungen über einen kurzen Change-Request zu regeln.\n"
    : "";
  const gapNote = missing.length
    ? `\nIn ${missing.slice(0, 3).join(", ")} arbeite ich mich bei Bedarf schnell ein bzw. bringe passende Erfahrung aus angrenzenden Themen mit.\n`
    : "";

  return `Betreff: Bewerbung – ${title || "Ihr Projekt"}

Guten Tag,

für Ihr Projekt bringe ich die passende Kombination aus ${skillLine} mit. Mein Fokus liegt auf praxisnahen, transparenten Lösungen: nachvollziehbar, sauber dokumentiert und mit klaren Freigaben an kritischen Stellen.
${gapNote}${scopeNote}
Mein Vorgehen:
- Kurzes Kick-off, um Ziele und Erfolgskriterien festzulegen
- Schneller erster Stand (MVP), danach Feinschliff
- Regelmäßige Updates und klare Übergabe

Verfügbarkeit: ab [Datum], [X] Stunden pro Woche
Stundensatz: [XX] € netto
Referenz: [vergleichbares Projekt in einem Satz]

Ich freue mich auf ein kurzes Gespräch.

Freundliche Grüße
${name}`;
}

function startAnalysis() {
  if (guardHalt()) return;
  const text = $("jobText").value.trim();
  if (text.length < 40) {
    showToast("Bitte einen vollständigen Ausschreibungstext einfügen.");
    return;
  }
  const targetRate = Number($("targetRate").value) || Number(state.profile.targetRate) || 0;
  const result = analyzeJob({
    title: $("jobTitle").value.trim(),
    text,
    rate: Number($("jobRate").value) || null,
    targetRate
  });
  state.current = result;
  addLog("analyse", `Analyse „${result.title}“: ${result.verdict} (${result.score}/100)`);
  renderAnalysis(result);
}

function renderAnalysis(result) {
  $("analysis").hidden = false;
  const stream = $("cotStream");
  stream.replaceChildren();
  result.steps.forEach((step, i) => {
    const item = el("li", { class: "cot-step" }, [
      el("span", { class: "cot-type", text: step.type }),
      el("span", { text: step.text })
    ]);
    item.style.animationDelay = `${i * 180}ms`;
    stream.append(item);
  });

  const verdict = $("verdict");
  verdict.textContent = result.verdict;
  verdict.className = "verdict verdict--" + (result.verdict === "GO" ? "go" : result.verdict === "PRÜFEN" ? "check" : "nogo");
  $("scoreBar").style.width = result.score + "%";
  $("scoreText").textContent = `Score ${result.score}/100`;

  const chips = (id, items, cls, empty) => {
    const box = $(id);
    box.replaceChildren();
    if (!items.length) box.append(el("span", { class: "muted", text: empty }));
    items.forEach(s => box.append(el("span", { class: "chip " + cls, text: s })));
  };
  chips("matchedSkills", result.matched, "chip--ok", "Keine Treffer");
  chips("missingSkills", result.missing, "chip--warn", "Keine");

  const flags = $("redFlags");
  flags.replaceChildren();
  if (!result.flags.length) flags.append(el("li", { class: "muted", text: "Keine erkannt" }));
  result.flags.forEach(f => flags.append(el("li", { text: f })));

  $("pitchText").value = result.pitch;
  $("hitlBadge").textContent = "Wartet auf Freigabe";
  $("hitlBadge").className = "badge-wait";
  $("analysis").scrollIntoView({ behavior: "smooth", block: "start" });
}

async function approvePitch() {
  if (guardHalt() || !state.current) return;
  if (!confirm("Pitch freigeben? Er wird kopiert und der Auftrag in die Pipeline übernommen.")) return;
  const pitch = $("pitchText").value;
  const job = { ...state.current, pitch, status: "Freigegeben", createdAt: new Date().toISOString() };
  delete job.steps;
  state.jobs.unshift(job);
  save(KEYS.jobs, state.jobs);
  const copied = await copyText(pitch);
  addLog("freigabe", `Pitch für „${job.title}“ freigegeben`);
  $("hitlBadge").textContent = "Freigegeben";
  $("hitlBadge").className = "badge-ok";
  state.current = null;
  renderPipeline();
  renderOverview();
  showToast(copied ? "Freigegeben und in die Zwischenablage kopiert." : "Freigegeben. Bitte Text manuell kopieren.");
}

function rejectPitch() {
  if (!state.current) return;
  addLog("verworfen", `Analyse „${state.current.title}“ verworfen`);
  state.current = null;
  $("analysis").hidden = true;
  showToast("Entwurf verworfen.");
}

/* ---------- PIPELINE ---------- */

function renderPipeline() {
  const list = $("pipelineList");
  list.replaceChildren();
  if (!state.jobs.length) {
    list.append(el("p", { class: "muted empty", text: "Noch keine freigegebenen Aufträge. Analysiere oben eine Ausschreibung." }));
    return;
  }
  state.jobs.forEach(job => {
    const select = el("select", { "aria-label": "Status für " + job.title });
    PIPELINE_STATUS.forEach(s => {
      const opt = el("option", { value: s, text: s });
      if (s === job.status) opt.selected = true;
      select.append(opt);
    });
    select.addEventListener("change", () => {
      job.status = select.value;
      save(KEYS.jobs, state.jobs);
      addLog("pipeline", `„${job.title}“ → ${job.status}`);
      renderOverview();
    });

    const copyBtn = el("button", { type: "button", class: "btn-small btn-secondary", text: "Pitch kopieren", onclick: async () => {
      showToast((await copyText(job.pitch)) ? "Pitch kopiert." : "Kopieren fehlgeschlagen.");
    } });
    const delBtn = el("button", { type: "button", class: "btn-small btn-secondary", text: "Entfernen", onclick: () => {
      if (!confirm(`„${job.title}“ aus der Pipeline entfernen?`)) return;
      state.jobs = state.jobs.filter(j => j.id !== job.id);
      save(KEYS.jobs, state.jobs);
      addLog("pipeline", `„${job.title}“ entfernt`);
      renderPipeline();
      renderOverview();
    } });

    list.append(el("div", { class: "row" }, [
      el("div", { class: "row-main" }, [
        el("strong", { text: job.title }),
        el("div", { class: "muted", text: `${job.verdict} · Score ${job.score}/100${job.offered ? " · " + job.offered + " €/h" : ""} · ${fmtDate(job.createdAt)}` })
      ]),
      el("div", { class: "row-actions" }, [select, copyBtn, delBtn])
    ]));
  });
}

/* ---------- EINNAHMEN ---------- */

function addIncome() {
  const source = $("incomeSource").value.trim();
  const amount = Number($("incomeAmount").value);
  const date = $("incomeDate").value || new Date().toISOString().slice(0, 10);
  if (!source || !(amount > 0)) {
    showToast("Bitte Quelle und Betrag angeben.");
    return;
  }
  state.income.unshift({ id: uid(), source, amount, date });
  state.income.sort((a, b) => b.date.localeCompare(a.date));
  save(KEYS.income, state.income);
  addLog("einnahme", `${euro(amount)} aus „${source}“ erfasst`);
  $("incomeSource").value = "";
  $("incomeAmount").value = "";
  renderIncome();
  renderOverview();
}

function renderIncome() {
  const list = $("incomeList");
  list.replaceChildren();
  if (!state.income.length) {
    list.append(el("p", { class: "muted empty", text: "Noch keine Einnahmen erfasst." }));
    return;
  }
  state.income.forEach(entry => {
    list.append(el("div", { class: "row" }, [
      el("div", { class: "row-main" }, [
        el("strong", { text: entry.source }),
        el("div", { class: "muted", text: new Date(entry.date).toLocaleDateString("de-DE") })
      ]),
      el("div", { class: "row-actions" }, [
        el("span", { class: "amount", text: euro(entry.amount) }),
        el("button", { type: "button", class: "btn-small btn-secondary", text: "Löschen", onclick: () => {
          state.income = state.income.filter(e => e.id !== entry.id);
          save(KEYS.income, state.income);
          addLog("einnahme", `Eintrag „${entry.source}“ gelöscht`);
          renderIncome();
          renderOverview();
        } })
      ])
    ]));
  });
}

/* ---------- AUFGABEN ---------- */

function addTask() {
  const input = $("taskInput");
  const value = input.value.trim();
  if (!value) return;
  state.tasks.push({ id: Date.now(), text: value, done: false });
  input.value = "";
  save(KEYS.tasks, state.tasks);
  renderTasks();
}

function toggleTask(id) {
  state.tasks = state.tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t));
  save(KEYS.tasks, state.tasks);
  renderTasks();
}

function deleteTask(id) {
  state.tasks = state.tasks.filter(t => t.id !== id);
  save(KEYS.tasks, state.tasks);
  renderTasks();
}

async function exportTasks() {
  const open = state.tasks.filter(t => !t.done);
  if (!open.length) {
    showToast("Keine offenen Aufgaben.");
    return;
  }
  const md = "## Offene Aufgaben\n\n" + open.map(t => "- [ ] " + t.text).join("\n");
  showToast((await copyText(md)) ? `${open.length} offene Aufgaben kopiert.` : "Kopieren fehlgeschlagen.");
}

function renderTasks() {
  const list = $("taskList");
  list.replaceChildren();
  state.tasks.forEach(task => {
    list.append(el("div", { class: "task" + (task.done ? " done" : "") }, [
      el("span", { text: task.text }),
      el("div", { class: "row-actions" }, [
        el("button", { type: "button", class: "btn-small", text: task.done ? "Erledigt" : "Abhaken", onclick: () => toggleTask(task.id) }),
        el("button", { type: "button", class: "btn-small btn-secondary", text: "Löschen", onclick: () => deleteTask(task.id) })
      ])
    ]));
  });
  renderOverview();
}

/* ---------- AGENTEN, PROJEKTE, ÜBERSICHT ---------- */

function renderAgents() {
  const grid = $("agentGrid");
  grid.replaceChildren();
  AGENTS.forEach(agent => {
    const status = state.halted ? "gestoppt" : agent.status;
    grid.append(el("div", { class: "card" }, [
      el("span", { class: "project-status agent-status agent-status--" + status, text: status }),
      el("strong", { text: `${agent.icon} ${agent.name}` }),
      el("div", { class: "muted", text: agent.desc })
    ]));
  });
}

function renderProjects() {
  const grid = $("projectGrid");
  grid.replaceChildren();
  PROJECTS.forEach(project => {
    const badges = el("div", { class: "project-badges" });
    project.status.split("·").map(p => p.trim()).filter(Boolean).forEach(part => {
      badges.append(el("span", { class: "project-status project-status--" + part, text: part }));
    });
    grid.append(el("article", { class: "card project-card" }, [
      badges,
      el("strong", { text: project.name }),
      el("p", { class: "muted project-description", text: project.description }),
      el("a", { class: "project-link", href: project.url, target: "_blank", rel: "noopener noreferrer", "aria-label": "GitHub-Repository " + project.name + " öffnen", text: "GitHub öffnen" })
    ]));
  });
}

function renderOverview() {
  const active = state.halted ? 0 : AGENTS.length;
  $("agentCount").textContent = active;
  $("agentNote").textContent = state.halted ? "durch Notfall-Stopp pausiert" : "lokal einsatzbereit";

  const openJobs = state.jobs.filter(j => !["Gewonnen", "Verloren"].includes(j.status));
  const won = state.jobs.filter(j => j.status === "Gewonnen").length;
  $("pipelineCount").textContent = openJobs.length;
  $("pipelineNote").textContent = state.jobs.length ? `${won} gewonnen · ${state.jobs.length} gesamt` : "noch keine Analyse";

  const openTasks = state.tasks.filter(t => !t.done).length;
  $("taskCount").textContent = openTasks;
  $("taskNote").textContent = `${state.tasks.length - openTasks} erledigt`;

  const month = new Date().toISOString().slice(0, 7);
  const monthSum = state.income.filter(e => e.date.startsWith(month)).reduce((s, e) => s + e.amount, 0);
  const total = state.income.reduce((s, e) => s + e.amount, 0);
  $("incomeMonth").textContent = euro(monthSum);
  $("incomeTotal").textContent = "gesamt " + euro(total);
}

/* ---------- PROTOKOLL & BACKUP ---------- */

function renderLog() {
  const list = $("logList");
  list.replaceChildren();
  if (!state.log.length) {
    list.append(el("li", { class: "muted", text: "Noch keine Aktivitäten." }));
    return;
  }
  state.log.slice(0, 30).forEach(entry => {
    list.append(el("li", { class: "log-item log--" + entry.type }, [
      el("span", { class: "log-time", text: fmtDate(entry.at) }),
      el("span", { class: "log-type", text: entry.type }),
      el("span", { text: entry.message })
    ]));
  });
}

function exportData() {
  const data = { version: "0.2", exportedAt: new Date().toISOString(), tasks: state.tasks, jobs: state.jobs, income: state.income, log: state.log, profile: state.profile };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const link = el("a", { href: URL.createObjectURL(blob), download: `ai-command-center-backup-${new Date().toISOString().slice(0, 10)}.json` });
  document.body.append(link);
  link.click();
  link.remove();
  addLog("system", "Datensicherung exportiert");
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!confirm("Aktuelle Daten durch die Sicherung ersetzen?")) return;
      ["tasks", "jobs", "income", "log"].forEach(k => { if (Array.isArray(data[k])) { state[k] = data[k]; save(KEYS[k], data[k]); } });
      if (data.profile) { state.profile = data.profile; save(KEYS.profile, data.profile); }
      fillProfile();
      renderAll();
      addLog("system", "Datensicherung wiederhergestellt");
      showToast("Daten wiederhergestellt.");
    } catch {
      showToast("Datei konnte nicht gelesen werden.");
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}

/* ---------- PROFIL ---------- */

function fillProfile() {
  $("profileSkills").value = state.profile.skills;
  $("profileName").value = state.profile.name || "";
  $("targetRate").value = state.profile.targetRate || "";
}

function saveProfile() {
  state.profile = {
    skills: $("profileSkills").value,
    name: $("profileName").value.trim(),
    targetRate: Number($("targetRate").value) || state.profile.targetRate
  };
  save(KEYS.profile, state.profile);
  addLog("system", "Profil aktualisiert");
  showToast("Profil gespeichert.");
}

/* ---------- INIT ---------- */

function renderAll() {
  renderHalt();
  renderPipeline();
  renderIncome();
  renderTasks();
  renderProjects();
  renderLog();
  renderOverview();
}

document.addEventListener("DOMContentLoaded", () => {
  fillProfile();
  $("incomeDate").value = new Date().toISOString().slice(0, 10);

  $("haltBtn").addEventListener("click", toggleHalt);
  $("analyzeBtn").addEventListener("click", startAnalysis);
  $("sampleBtn").addEventListener("click", () => {
    $("jobTitle").value = SAMPLE_JOB.title;
    $("jobText").value = SAMPLE_JOB.text;
    $("jobRate").value = SAMPLE_JOB.rate;
  });
  $("saveProfileBtn").addEventListener("click", saveProfile);
  $("approveBtn").addEventListener("click", approvePitch);
  $("rejectBtn").addEventListener("click", rejectPitch);
  $("addIncomeBtn").addEventListener("click", addIncome);
  $("addTaskBtn").addEventListener("click", addTask);
  $("exportTasksBtn").addEventListener("click", exportTasks);
  $("taskInput").addEventListener("keydown", e => { if (e.key === "Enter") addTask(); });
  $("exportDataBtn").addEventListener("click", exportData);
  $("importDataInput").addEventListener("change", importData);

  renderAll();
});

console.log("AI Command Center v0.2 gestartet.");
