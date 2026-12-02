# Dropshipping-Workflows: WordPress + WooCommerce + AliDropship

Abgeleitet aus dem Leitfaden „WordPress-Dropshipping einrichten“. Jeder Workflow hat ein Ablaufdiagramm, eine Schritttabelle mit Auslöser, Werkzeug und Automatisierungsgrad sowie Prüfpunkte.

Legende Automatisierungsgrad:
- **Auto** = läuft ohne dich
- **Halb** = Klick oder Bestätigung nötig
- **Manuell** = du machst es selbst

## Übersicht

| Nr. | Workflow | Auslöser | Häufigkeit |
|---|---|---|---|
| W1 | Shop-Launch (Gesamtablauf) | Projektstart | Einmalig |
| W2 | Zahlungs-Setup Stripe + PayPal | Phase 6 im Launch | Einmalig |
| W3 | Produkt-Import & Freigabe | Neues Produkt gefunden | Laufend |
| W4 | Bestellabwicklung | Neue bezahlte Bestellung | Täglich |
| W5 | Bestandssync & Ausnahmen | Auto-Update-Lauf | Täglich |
| W6 | Lieferanten-Ausfall | Produkt nicht mehr verfügbar | Bei Bedarf |
| W7 | Widerruf, Retoure & Erstattung | Kunde klickt Widerrufsbutton | Bei Bedarf |
| W8 | Kundenanfragen & Lieferverzug | E-Mail oder Streitfall | Täglich |
| W9 | Tages- und Wochenroutine | Kalender | Täglich / wöchentlich |
| W10 | Automatisierungen (n8n / Make / Zapier) | Diverse | Laufend |

---

## W1: Shop-Launch (Gesamtablauf)

```mermaid
flowchart TD
    A["Start: Nische gewählt"] --> B["Phase 0: Gewerbe, Geschäftskonto, Muster bestellen"]
    B --> C["Phase 1: Domain, Hosting, SSL, WordPress"]
    C --> D["Phase 2: Kern-Plugins installieren"]
    D --> E["Phase 3: WooCommerce-Einstellungen + Germanized + Rechtstexte"]
    E --> F["Phase 4: AliDropship Lizenz, Chrome-Erweiterung, Preisformel"]
    F --> G["Phase 5: 10-30 Produkte importieren - siehe W3"]
    G --> H["Phase 6: Stripe + PayPal - siehe W2"]
    H --> I["Phase 7: Bestandssync einrichten - siehe W5"]
    I --> J{"Phase 8: End-to-End-Test bestanden?"}
    J -- Nein --> K["Fehler beheben"] --> J
    J -- Ja --> L["Phase 9: Live schalten"]
    L --> M["Phase 10: Tagesroutine starten - siehe W9"]
```

| Schritt | Ergebnis (Gate) | Wenn nicht erfüllt |
|---|---|---|
| Phase 0 | Gewerbeschein, Geschäftskonto, Muster erhalten | Nicht weitermachen, ohne Konto keine Auszahlungen |
| Phase 1 | Shop lädt über https | Hoster-Support kontaktieren |
| Phase 2 | Alle Plugins aktiv, keine Fehlermeldungen | Plugins einzeln deaktivieren, um den Konflikt zu finden |
| Phase 3 | Warenkorb zeigt MwSt. und Versand korrekt | Steuer- und Versandzonen prüfen |
| Phase 4 | Erweiterung autorisiert, Preisformel gespeichert | Neu autorisieren, Browser-Login bei AliExpress prüfen |
| Phase 5 | Jede Produktseite vollständig (DE-Text, GPSR, Lieferzeit) | Produkt bleibt im Entwurf |
| Phase 6 | Testzahlungen in beiden Zahlungsarten erfolgreich | W2 erneut durchlaufen |
| Phase 7 | Erster Sync ohne Fehler | Filter „Update issues“ prüfen |
| Phase 8 | Alle Punkte der Testcheckliste grün | Kein Launch |
| Phase 9 | Testmodi aus, Wartungsmodus aus, Sitemap eingereicht | Checkliste Schritt 11 wiederholen |

---

## W2: Zahlungs-Setup Stripe + PayPal

```mermaid
flowchart TD
    S0["Start: Geschäftskonto vorhanden, SSL aktiv"] --> S1["Stripe-Plugin installieren"]
    S0 --> P1["PayPal-Payments-Plugin installieren"]

    S1 --> S2["Zahlungen > Stripe > Complete setup"]
    S2 --> S3["Create or connect an account"]
    S3 --> S4["Verifizierung bei Stripe abschließen"]
    S4 --> S5{"Payment, Payout, Webhook, Sync grün?"}
    S5 -- Nein --> S6["Webhooks neu konfigurieren"] --> S5
    S5 -- Ja --> S7["Testkonto verbinden + Enable test mode"]
    S7 --> S8["Testkauf mit 4242 4242 4242 4242"]

    P1 --> P2["Zahlungen > PayPal - nicht PayPal Standard"]
    P2 --> P3["Advanced options > Sandbox Mode"]
    P3 --> P4["Sandbox-Geschäftskonto verbinden"]
    P4 --> P5["Testkauf mit Sandbox-Privatkonto"]

    S8 --> T{"Beide Testkäufe erfolgreich?"}
    P5 --> T
    T -- Nein --> F["Fehlerprotokoll prüfen, Schritt wiederholen"] --> T
    T -- Ja --> L1["Stripe: Testmodus aus"]
    L1 --> L2["PayPal: Activate PayPal Payments live"]
    L2 --> L3["Reihenfolge im Checkout: PayPal, Karte, Klarna/SEPA"]
    L3 --> E["Fertig"]
```

| Schritt | Werkzeug | Grad | Prüfpunkt |
|---|---|---|---|
| Plugins installieren | WordPress | Manuell | Beide Plugins aktiv |
| Konten verbinden | Stripe Connect / PayPal-Assistent | Halb | Kein API-Schlüssel nötig |
| Webhooks | Automatisch beim Verbinden | Auto | Status grün |
| Testkäufe | Testkarte / Sandbox | Manuell | Zahlung im jeweiligen Dashboard sichtbar |
| Live schalten | Plugin-Einstellungen | Manuell | Live-Webhook erneut prüfen |
| Apple Pay | Nur in einer Zahlungsart | Manuell | Nicht doppelt im Checkout |

---

## W3: Produkt-Import & Freigabe

```mermaid
flowchart TD
    A["Produktidee auf AliExpress"] --> B{"Lieferant ok? Bewertung ab 4,7, 500+ Bestellungen, 2+ Jahre, Versand DE mit Tracking"}
    B -- Nein --> X["Verwerfen oder anderen Lieferanten suchen"]
    B -- Ja --> C{"EU-Verantwortlicher für GPSR vorhanden?"}
    C -- Nein --> X
    C -- Ja --> D{"Marge nach Preisformel ausreichend?"}
    D -- Nein --> X
    D -- Ja --> E["Import über Chrome-Erweiterung, Versandland DE wählen"]
    E --> F["Titel und Beschreibung auf Deutsch umschreiben"]
    F --> G["Bilder bereinigen: Wasserzeichen, chinesischer Text"]
    G --> H["Lieferzeit, Grundpreis, GPSR-Angaben eintragen"]
    H --> I["Kategorie zuweisen"]
    I --> J{"Qualitätscheck bestanden?"}
    J -- Nein --> F
    J -- Ja --> K["Veröffentlichen"]
    K --> L["Optional: Musterbestellung für Bestseller-Kandidaten"]
```

Qualitätscheck vor dem Veröffentlichen:
- [ ] Titel ohne Lieferanten-Kauderwelsch, mit Haupt-Keyword
- [ ] Beschreibung: Nutzen, Material, Maße, Pflege, Lieferumfang
- [ ] Mindestens 4 saubere Bilder
- [ ] Preis aus der Formel, kein Fake-Streichpreis
- [ ] Lieferzeit realistisch angegeben
- [ ] GPSR: Hersteller, EU-Verantwortlicher, Warnhinweise
- [ ] Auto-Update für dieses Produkt aktiv

---

## W4: Bestellabwicklung (täglich)

```mermaid
flowchart TD
    A["Kunde bezahlt"] --> B["WooCommerce: Status In Bearbeitung"]
    B --> C["Automatische Bestellbestätigung mit Rechtstexten"]
    C --> D{"Betrugsverdacht? Adresse und Zahlungsadresse weichen stark ab, hoher Wert"}
    D -- Ja --> E["Bestellung pausieren, Kunden kontaktieren"]
    E --> D2{"Geklärt?"}
    D2 -- Nein --> R["Erstatten und stornieren"]
    D2 -- Ja --> F
    D -- Nein --> F["AliDropship > Orders > Order klicken"]
    F --> G["Bestellung auf AliExpress bestätigen und bezahlen"]
    G --> H{"Artikel beim Lieferanten verfügbar?"}
    H -- Nein --> W6["Weiter mit W6 Lieferanten-Ausfall"]
    H -- Ja --> I["Warten auf Trackingnummer"]
    I --> J["Plugin übernimmt Tracking und mailt Kunden"]
    J --> K{"PayPal-Bestellung?"}
    K -- Ja --> L["Tracking zu PayPal hochladen"]
    K -- Nein --> M
    L --> M["Sendung beobachten"]
    M --> N{"Zugestellt?"}
    N -- Ja --> O["Status Fertiggestellt, Bewertungsanfrage auslösen"]
    N -- "Nein, Verzug" --> W8["Weiter mit W8"]
```

| Schritt | Werkzeug | Grad | Zeitziel |
|---|---|---|---|
| Bestätigungs-Mail | WooCommerce + Germanized | Auto | Sofort |
| Betrugscheck | Bestellansicht, Stripe Radar | Halb | Am selben Tag |
| Lieferantenbestellung | AliDropship Orders | Halb | Innerhalb 24 Std. |
| Lieferant bezahlen | AliExpress, Geschäftskarte | Manuell | Innerhalb 24 Std. |
| Tracking an Kunden | AliDropship | Auto | Sobald verfügbar |
| Tracking an PayPal | PayPal / Plugin | Manuell oder Halb | Innerhalb 48 Std. nach Tracking |
| Abschluss | WooCommerce-Status | Manuell | Nach Zustellung |

---

## W5: Bestandssync & Ausnahmen

```mermaid
flowchart TD
    A["Täglicher Auto-Update-Lauf"] --> B["Plugin prüft Produkte in kleinen Paketen"]
    B --> C{"Was hat sich geändert?"}
    C -- "Preis gestiegen" --> D["Neuer Verkaufspreis nach Formel"]
    C -- "Bestand geändert" --> E["Bestand aktualisiert"]
    C -- "Ausverkauft oder nicht verfügbar" --> F["Menge auf null oder Entwurf"]
    C -- "Varianten oder Attribute geändert" --> G["In Update issues markiert"]
    C -- "Keine Änderung" --> Z["Nichts zu tun"]
    D --> H["Tägliche Notify-me-E-Mail"]
    E --> H
    F --> H
    G --> H
    H --> I["Du prüfst Activities-Liste und Filter Update issues"]
    I --> J{"Handlungsbedarf?"}
    J -- "Variante geändert" --> K["Produkt prüfen, ggf. Reset im Supplier-Tab"]
    J -- "Dauerhaft weg" --> L["Weiter mit W6"]
    J -- "Preis frisst Marge" --> M["Formel oder Produkt überdenken"]
    J -- Nein --> Z
```

Feste Einstellungen (AliDropship → Settings → Updates):

| Regel | Wert |
|---|---|
| Auto-Update | An, täglich, alle Produkte |
| Produkt nicht verfügbar | Menge auf null (oder Entwurf/Wiederherstellen) |
| Preisänderung | Automatisch |
| Bestandsänderung | Automatisch |
| Notify me | An |
| Rabatte | Nur über WooCommerce-Gutscheine, nie über Produktpreise |
| Sync-Plugins | Nur eines |

---

## W6: Lieferanten-Ausfall

```mermaid
flowchart TD
    A["Produkt nicht verfügbar oder Lieferant unzuverlässig"] --> B{"Offene Kundenbestellungen betroffen?"}
    B -- Ja --> C["Ersatzlieferanten für gleichen Artikel suchen"]
    B -- Nein --> C
    C --> D{"Gleichwertiger Lieferant gefunden?"}
    D -- Ja --> E["Change Supplier im Produkt, Varianten und Preise zurücksetzen"]
    E --> F["Preis mit Formel prüfen, GPSR-Angaben des neuen Lieferanten prüfen"]
    F --> G["Offene Bestellungen beim neuen Lieferanten aufgeben"]
    D -- Nein --> H["Produkt im Entwurf lassen"]
    H --> I{"Offene Bestellungen?"}
    I -- Ja --> J["Kunden informieren: Ersatz anbieten oder voll erstatten"]
    I -- Nein --> K["Ähnliches Ersatzprodukt über W3 aufnehmen"]
```

---

## W7: Widerruf, Retoure & Erstattung

```mermaid
flowchart TD
    A["Kunde klickt Vertrag widerrufen"] --> B["Formular, zweistufige Bestätigung"]
    B --> C["Automatische Eingangsbestätigung mit Datum und Uhrzeit"]
    C --> D{"Innerhalb der Widerrufsfrist?"}
    D -- Nein --> E["Freundlich ablehnen, Gewährleistung prüfen, falls Mangel"]
    D -- Ja --> F{"Ware schon versendet?"}
    F -- Nein --> G["AliExpress-Bestellung stornieren, falls möglich"]
    G --> H["Volle Erstattung über die ursprüngliche Zahlungsart"]
    F -- Ja --> I["Rücksendeadresse mitteilen, Kosten laut AGB"]
    I --> J{"Ware eingegangen und geprüft?"}
    J -- Ja --> H
    J -- "Nein, keine Rücksendung" --> K["Erinnern, Frist dokumentieren"]
    H --> L["Erstattung in WooCommerce auslösen - läuft über Stripe oder PayPal zurück"]
    L --> M["Grund dokumentieren: Qualität, Lieferzeit, Gefallen"]
    M --> N{"Häufung bei diesem Produkt?"}
    N -- Ja --> O["Produkt oder Lieferant überprüfen - W6"]
    N -- Nein --> P["Fertig"]
```

Hinweise:
- Rücksendungen nach China sind teuer und langsam. Lege in den AGB eine eigene oder eine EU-Rücksendeadresse fest und regle, wer die Rücksendekosten trägt. Lass das rechtlich prüfen.
- Bei günstigen Artikeln kann eine Erstattung ohne Rücksendung wirtschaftlicher sein.

---

## W8: Kundenanfragen & Lieferverzug

```mermaid
flowchart TD
    A["Anfrage per E-Mail oder Streitfall bei PayPal/Stripe"] --> B{"Art der Anfrage"}
    B -- "Wo ist meine Bestellung?" --> C["Trackingstatus prüfen"]
    C --> D{"Innerhalb angegebener Lieferzeit?"}
    D -- Ja --> E["Textbaustein: Tracking-Link + erwartetes Datum"]
    D -- Nein --> F["Beim Lieferanten nachfragen, Kunden informieren"]
    F --> G{"Mehr als 10 Tage über Lieferzeit?"}
    G -- Ja --> H["Erstattung oder Neuversand anbieten"]
    G -- Nein --> E
    B -- "Mangel / falscher Artikel" --> I["Fotos anfordern"]
    I --> J["Streitfall beim Lieferanten eröffnen"]
    J --> H
    B -- "PayPal- oder Stripe-Streitfall" --> K["Tracking, Zustellnachweis, Kommunikation hochladen"]
    K --> L["Frist im Kalender eintragen"]
    B -- "Widerruf" --> W7["Weiter mit W7"]
```

Textbausteine, die du einmal anlegen solltest:
1. Lieferstatus mit Tracking-Link
2. Lieferverzug mit Entschuldigung
3. Fotoanforderung bei Mangel
4. Erstattungsbestätigung
5. Eingangsbestätigung Widerruf

---

## W9: Tages- und Wochenroutine

```mermaid
flowchart LR
    subgraph Täglich ["Täglich, 15-30 Minuten"]
        T1["Neue Bestellungen abwickeln - W4"] --> T2["Activities-Liste und Update issues - W5"]
        T2 --> T3["Kunden-E-Mails und Streitfälle - W8"]
        T3 --> T4["Tracking zu PayPal hochladen"]
    end
    subgraph Wöchentlich ["Wöchentlich, ca. 1 Stunde"]
        W1a["KPI-Bericht prüfen"] --> W2a["Schwache Produkte aussortieren"]
        W2a --> W3a["2-5 neue Produkte über W3"]
        W3a --> W4a["Werbebudget anpassen"]
        W4a --> W5a["Backup und Plugin-Updates prüfen"]
    end
    Täglich --> Wöchentlich
```

| Wann | Aufgabe | Dauer |
|---|---|---|
| Täglich morgens | Bestellungen an Lieferanten weitergeben | 10 Min. |
| Täglich | Sync-Meldungen prüfen | 5 Min. |
| Täglich | Support und Streitfälle | 10–15 Min. |
| Montags | KPI-Bericht: Umsatz, Bestellungen, Conversion, Warenkorbwert, Werbekosten, Marge | 20 Min. |
| Montags | Produkte: aussortieren, neu aufnehmen | 30 Min. |
| Monatlich | Plugin-Updates nach Backup, Rechtstexte aktuell? | 30 Min. |

---

## W10: Automatisierungen (n8n / Make / Zapier)

Diese Abläufe kannst du nach dem Launch in n8n, Make oder Zapier nachbauen, um die Routine aus W9 weiter zu verkleinern.

| Nr. | Auslöser | Aktionen | Ersetzt |
|---|---|---|---|
| A1 | WooCommerce: neue Bestellung | Zeile in Google Sheet / Buchhaltung, Telegram-Nachricht an dich | Manuelles Mitschreiben |
| A2 | WooCommerce: Bestand unter 5 | Telegram- oder E-Mail-Alarm mit Produktlink | Tägliche Bestandskontrolle |
| A3 | Bestellung 3 Tage auf „In Bearbeitung“ ohne Tracking | Erinnerung an dich + Hinweis-Mail an Kunden | Vergessene Bestellungen |
| A4 | Status „Fertiggestellt“ + 5 Tage | Bewertungsanfrage per E-Mail | Manuelle Review-Anfragen |
| A5 | Warenkorb abgebrochen | Erinnerungsmail nach 1 Std. und 24 Std. (mit Einwilligung) | Verlorene Umsätze |
| A6 | Jeden Montag 8:00 | KPI-Bericht aus WooCommerce + Werbekonto per E-Mail | Manueller Wochenbericht |
| A7 | Neuer PayPal- oder Stripe-Streitfall | Sofort-Alarm + Aufgabe mit Frist | Übersehene Fristen |

```mermaid
flowchart LR
    WC["WooCommerce Webhook: order.created"] --> N1["n8n: Daten aufbereiten"]
    N1 --> N2["Google Sheet: Zeile anfügen"]
    N1 --> N3["Telegram: Neue Bestellung, Betrag, Produkt"]
    N1 --> N4{"Betrag über 150 Euro?"}
    N4 -- Ja --> N5["Hinweis: Betrugscheck nötig"]
    N4 -- Nein --> N6["Ende"]
```

Reihenfolge für den Einstieg: zuerst A1 und A3 (verhindern verlorene Bestellungen), dann A7 (Fristen), danach A4 bis A6 (Wachstum).
