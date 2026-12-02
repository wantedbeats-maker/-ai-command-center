/* =====================================
   AI COMMAND CENTER
   Daten: Projekte, Dropshipping-Checkliste, Workflows
   ===================================== */

"use strict";

/* PROJECTS
   Stand: GitHub-Abfrage vom 02.12.2026.
   Status: archiviert bei archive-Präfix, sonst aktiv; privat zusätzlich. */

const PROJECTS = [
  {
    name: "-ai-command-center",
    description: "Dieses Dashboard – zentrale Steuerung für KI-Agenten, Dropshipping, Freelancing und Auftragsakquise",
    status: "aktiv",
    url: "https://github.com/wantedbeats-maker/-ai-command-center"
  },
  {
    name: ".github-workflows-auftragssuche.yml",
    description: "Automatische Auftragssuche per GitHub Actions mit Suchprofil und Suchskript",
    status: "aktiv",
    url: "https://github.com/wantedbeats-maker/.github-workflows-auftragssuche.yml"
  },
  {
    name: "python-sqlite-ai-starter",
    description: "Python- und SQLite-Startervorlage für KI-Projekte (noch leer)",
    status: "aktiv · privat",
    url: "https://github.com/wantedbeats-maker/python-sqlite-ai-starter"
  },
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
    name: "archive-zero-ai-dashboard2",
    description: "Archiviert: Leeres Dashboard-Repo ohne Inhalt. Master ist -ai-command-center.",
    status: "archiviert · privat",
    url: "https://github.com/wantedbeats-maker/archive-zero-ai-dashboard2"
  },
  {
    name: "archive-zero-ai-dashboard",
    description: "Archiviert: Leeres Dashboard-Repo ohne Inhalt. Master ist -ai-command-center.",
    status: "archiviert · privat",
    url: "https://github.com/wantedbeats-maker/archive-zero-ai-dashboard"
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

/* DROPSHIPPING LAUNCH-CHECKLISTE
   Aus dem Leitfaden „WordPress-Dropshipping einrichten“. */

const LAUNCH_PHASES = [
  {
    id: "p0",
    title: "Phase 0 · Geschäftliche Basis",
    items: [
      "Gewerbe anmelden, Kleinunternehmer vs. Regelbesteuerung mit Steuerberater klären",
      "Separates Geschäftskonto eröffnen",
      "Nische wählen, Produkte mit zuverlässigem EU-Versand",
      "2–3 Musterprodukte bestellen (Qualität und Lieferzeit prüfen)"
    ]
  },
  {
    id: "p1",
    title: "Phase 1 · Infrastruktur",
    items: [
      "Domain kaufen (.de oder .com)",
      "Hosting mit PHP 8.x, Backups und EU-Rechenzentrum",
      "SSL aktivieren",
      "WordPress installieren, Permalinks auf „Beitragsname“",
      "Geschäftliche E-Mail-Adresse anlegen"
    ]
  },
  {
    id: "p2",
    title: "Phase 2 · Kern-Plugins",
    items: [
      "WooCommerce",
      "AliDropship Woo",
      "WooCommerce Stripe Payment Gateway",
      "WooCommerce PayPal Payments",
      "Germanized für WooCommerce",
      "Backup, Sicherheit, SEO, Cache, Cookie-Einwilligung"
    ]
  },
  {
    id: "p3",
    title: "Phase 3 · WooCommerce & Recht",
    items: [
      "Shop-Adresse, Währung EUR, Verkaufsländer",
      "Steuern und Steuersätze (ggf. EU-OSS)",
      "Versandzonen und Versandkosten",
      "Impressum, AGB, Datenschutz, Widerrufsbelehrung, Versand & Zahlung",
      "Widerrufsbutton aktiv und getestet"
    ]
  },
  {
    id: "p4",
    title: "Phase 4–5 · AliDropship & Produkte",
    items: [
      "Lizenz aktiviert, Chrome-Erweiterung autorisiert",
      "Preisformel festgelegt",
      "10–30 Produkte importiert und auf Deutsch überarbeitet",
      "Lieferzeit bei jedem Produkt ehrlich angegeben",
      "GPSR-Angaben (Hersteller, EU-Verantwortlicher, Warnhinweise)"
    ]
  },
  {
    id: "p6",
    title: "Phase 6 · Zahlungen",
    items: [
      "Stripe verbunden (Testmodus → live)",
      "PayPal verbunden (Sandbox → live)",
      "Webhook-Status bei beiden grün"
    ]
  },
  {
    id: "p7",
    title: "Phase 7 · Bestandssync",
    items: [
      "Auto-Update an, Intervall täglich",
      "Regel für ausverkaufte Produkte gesetzt",
      "Regel für Preis- und Bestandsänderungen gesetzt",
      "Tägliche E-Mail-Benachrichtigung an"
    ]
  },
  {
    id: "p8",
    title: "Phase 8–9 · Test & Launch",
    items: [
      "3 Testbestellungen (Stripe, PayPal, Apple/Google Pay)",
      "1 Testerstattung",
      "Mobilen Checkout getestet",
      "Zahlungsarten live, Wartungsmodus aus",
      "Sitemap in der Google Search Console eingereicht"
    ]
  }
];

/* WORKFLOWS W1–W10
   Aus „Dropshipping-Workflows“. */

const WORKFLOWS = [
  {
    id: "W1",
    title: "Shop-Launch",
    trigger: "Projektstart",
    frequency: "Einmalig",
    steps: [
      "Phase 0: Gewerbe, Geschäftskonto, Muster",
      "Phase 1: Domain, Hosting, SSL, WordPress",
      "Phase 2: Kern-Plugins",
      "Phase 3: WooCommerce, Germanized, Rechtstexte",
      "Phase 4–5: AliDropship und Produkte (W3)",
      "Phase 6: Zahlungen (W2)",
      "Phase 7: Bestandssync (W5)",
      "Phase 8: End-to-End-Test – erst bei Erfolg weiter",
      "Phase 9: Live schalten, danach Routine (W9)"
    ]
  },
  {
    id: "W2",
    title: "Zahlungs-Setup Stripe + PayPal",
    trigger: "Phase 6 im Launch",
    frequency: "Einmalig",
    steps: [
      "Beide Plugins installieren",
      "Stripe: Zahlungen > Stripe > Complete setup > Create or connect an account",
      "Stripe: Verifizierung abschließen, Status Payment/Payout/Webhook/Sync grün",
      "Stripe: Testkonto + Enable test mode, Testkauf mit 4242 4242 4242 4242",
      "PayPal: Zahlungen > PayPal (nicht Standard) > Advanced options > Sandbox",
      "PayPal: Sandbox-Geschäftskonto verbinden, Testkauf mit Sandbox-Privatkonto",
      "Stripe Testmodus aus, PayPal live aktivieren",
      "Reihenfolge im Checkout: PayPal, Karte, Klarna/SEPA"
    ]
  },
  {
    id: "W3",
    title: "Produkt-Import & Freigabe",
    trigger: "Neues Produkt gefunden",
    frequency: "Laufend",
    steps: [
      "Lieferant prüfen: Bewertung ab 4,7, 500+ Bestellungen, 2+ Jahre, Tracking nach DE",
      "EU-Verantwortlicher für GPSR vorhanden?",
      "Marge nach Preisformel ausreichend?",
      "Import über Chrome-Erweiterung, Versandland DE",
      "Titel und Beschreibung auf Deutsch umschreiben",
      "Bilder bereinigen",
      "Lieferzeit, Grundpreis, GPSR eintragen, Kategorie zuweisen",
      "Qualitätscheck, dann veröffentlichen"
    ]
  },
  {
    id: "W4",
    title: "Bestellabwicklung",
    trigger: "Neue bezahlte Bestellung",
    frequency: "Täglich",
    steps: [
      "Bestätigungsmail geht automatisch raus",
      "Betrugscheck (Adressen, hoher Warenwert)",
      "AliDropship > Orders > Order klicken (innerhalb 24 Std.)",
      "Lieferanten auf AliExpress bezahlen",
      "Tracking wird automatisch an den Kunden gemailt",
      "Bei PayPal-Bestellungen Tracking zu PayPal hochladen",
      "Nach Zustellung Status „Fertiggestellt“"
    ]
  },
  {
    id: "W5",
    title: "Bestandssync & Ausnahmen",
    trigger: "Täglicher Auto-Update-Lauf",
    frequency: "Täglich",
    steps: [
      "Plugin prüft Produkte in kleinen Paketen",
      "Preis gestiegen: neuer Preis nach Formel",
      "Ausverkauft: Menge auf null oder Entwurf",
      "Varianten geändert: in „Update issues“ markiert",
      "Notify-me-Mail und Activities-Liste prüfen",
      "Dauerhaft weg: weiter mit W6"
    ]
  },
  {
    id: "W6",
    title: "Lieferanten-Ausfall",
    trigger: "Produkt nicht mehr verfügbar",
    frequency: "Bei Bedarf",
    steps: [
      "Ersatzlieferanten für den gleichen Artikel suchen",
      "Gefunden: Change Supplier, Varianten und Preise zurücksetzen",
      "Preis und GPSR-Angaben des neuen Lieferanten prüfen",
      "Offene Bestellungen beim neuen Lieferanten aufgeben",
      "Nicht gefunden: Produkt im Entwurf, Kunden Ersatz oder Erstattung anbieten"
    ]
  },
  {
    id: "W7",
    title: "Widerruf, Retoure & Erstattung",
    trigger: "Kunde klickt Widerrufsbutton",
    frequency: "Bei Bedarf",
    steps: [
      "Eingangsbestätigung mit Datum und Uhrzeit geht automatisch raus",
      "Widerrufsfrist prüfen",
      "Noch nicht versendet: AliExpress-Bestellung stornieren, voll erstatten",
      "Versendet: Rücksendeadresse mitteilen, Eingang prüfen, erstatten",
      "Erstattung in WooCommerce auslösen (läuft über Stripe/PayPal zurück)",
      "Grund dokumentieren, bei Häufung W6"
    ]
  },
  {
    id: "W8",
    title: "Kundenanfragen & Lieferverzug",
    trigger: "E-Mail oder Streitfall",
    frequency: "Täglich",
    steps: [
      "„Wo ist meine Bestellung?“: Tracking prüfen, Textbaustein senden",
      "Über Lieferzeit: Lieferant fragen, Kunden informieren",
      "Mehr als 10 Tage Verzug: Erstattung oder Neuversand anbieten",
      "Mangel: Fotos anfordern, Streitfall beim Lieferanten",
      "PayPal-/Stripe-Streitfall: Nachweise hochladen, Frist eintragen"
    ]
  },
  {
    id: "W9",
    title: "Tages- und Wochenroutine",
    trigger: "Kalender",
    frequency: "Täglich / wöchentlich",
    steps: [
      "Täglich: Bestellungen abwickeln (W4)",
      "Täglich: Sync-Meldungen prüfen (W5)",
      "Täglich: Support und Streitfälle (W8)",
      "Montags: KPI-Bericht, schwache Produkte aussortieren",
      "Montags: 2–5 neue Produkte (W3), Werbebudget anpassen",
      "Monatlich: Backup, Plugin-Updates, Rechtstexte prüfen"
    ]
  },
  {
    id: "W10",
    title: "Automatisierungen (n8n / Make / Zapier)",
    trigger: "Diverse",
    frequency: "Laufend",
    steps: [
      "A1: Neue Bestellung → Google Sheet + Telegram",
      "A2: Bestand unter 5 → Alarm",
      "A3: 3 Tage ohne Tracking → Erinnerung",
      "A4: Fertiggestellt + 5 Tage → Bewertungsanfrage",
      "A5: Warenkorb abgebrochen → Erinnerungsmail",
      "A6: Montag 8:00 → KPI-Bericht",
      "A7: Neuer Streitfall → Sofort-Alarm mit Frist"
    ]
  }
];

/* TAGESROUTINE (setzt sich täglich zurück) */

const DAILY_ROUTINE = [
  "Neue Bestellungen an Lieferanten weitergeben (W4)",
  "Activities-Liste und „Update issues“ prüfen (W5)",
  "Kunden-E-Mails und Streitfälle bearbeiten (W8)",
  "Tracking zu PayPal hochladen"
];

const WORKFLOW_STATES = ["geplant", "aktiv", "pausiert"];
