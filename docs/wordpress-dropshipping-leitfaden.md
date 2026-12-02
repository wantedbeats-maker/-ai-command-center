# WordPress-Dropshipping einrichten: Checkliste & Umsetzungsleitfaden für Einsteiger

Stack: WordPress + WooCommerce + AliDropship Woo + Stripe + PayPal
Ausgelegt für Händler mit Sitz in Deutschland, die an EU-Verbraucher verkaufen. Stand: Dezember 2026. Menüs und Preise der Plugins ändern sich, deshalb vor dem Kauf immer die verlinkten offiziellen Seiten prüfen.

---

## Teil 1: Launch-Reihenfolge im Überblick

Arbeite die Phasen in dieser Reihenfolge ab. Jede baut auf der vorherigen auf.

| Phase | Was du tust | Dauer (ca.) | Erledigt, wenn |
|---|---|---|---|
| 0. Geschäftliche Basis | Gewerbe anmelden, Geschäftskonto, Nische wählen | 1–7 Tage | Du darfst Rechnungen stellen und Auszahlungen empfangen |
| 1. Infrastruktur | Domain, WooCommerce-taugliches Hosting, SSL, WordPress | 1 Tag | `https://deinshop.de` lädt mit Schloss-Symbol |
| 2. Kern-Plugins | WooCommerce, Theme, Rechts-Plugin, Sicherheit, Backup, SEO, Cache | 1 Tag | Plugins aktiv, keine Konflikte |
| 3. WooCommerce-Einstellungen | Währung, Steuern, Versandzonen, E-Mails, Rechtstexte | 1 Tag | Testwarenkorb zeigt korrekte MwSt. und Versand |
| 4. AliDropship | Lizenz, Chrome-Erweiterung, Preisformel, Update-Regeln | 1 Tag | Einstellungen gespeichert, Erweiterung autorisiert |
| 5. Produkte | 10–30 Produkte importieren, Titel und Texte umschreiben, GPSR-Daten | 2–4 Tage | Jede Produktseite vollständig und rechtlich sauber |
| 6. Zahlungen | Stripe und PayPal, erst Testmodus, dann live | ½ Tag | Testbestellungen funktionieren mit beiden |
| 7. Bestandssync | Auto-Update-Intervall, Ausverkauft-Regeln, Benachrichtigungen | 1 Stunde | Erster Sync-Lauf ohne Fehler |
| 8. End-to-End-Test | Komplette Bestellung: Checkout → Zahlung → AliExpress-Bestellung → Tracking-Mail → Erstattung | ½ Tag | Jeder Schritt läuft ohne manuelles Eingreifen |
| 9. Go-live | Zahlungsarten live schalten, Wartungsmodus aus, Sitemap einreichen | 1 Stunde | Erste echte Bestellung möglich |
| 10. Nach dem Launch | Tägliche Bestellprüfung, wöchentliche Sync-Kontrolle, erste Anzeigen | Laufend | Routine läuft |

---

## Teil 2: Master-Checkliste

Kopiere sie in dein Aufgaben-Tool und hake ab.

### Phase 0: Geschäftliche Basis
- [ ] Gewerbe beim Gewerbeamt anmelden, Kleinunternehmerregelung vs. Regelbesteuerung klären (mit Steuerberater)
- [ ] Separates Geschäftskonto eröffnen (nötig für Auszahlungen von Stripe und PayPal)
- [ ] Nische mit Produkten wählen, die zuverlässig in die EU geliefert werden
- [ ] 2–3 Musterprodukte selbst bestellen, um Qualität und echte Lieferzeit zu prüfen

### Phase 1: Infrastruktur
- [ ] Domain kaufen (.de oder .com)
- [ ] Hosting mit PHP 8.x, genug Speicher für WooCommerce, täglichen Backups und EU-Rechenzentrum
- [ ] SSL aktivieren (Let's Encrypt ist beim Hoster meist kostenlos). Stripe verlangt SSL im Live-Modus ([WordPress.org, Stripe-Plugin](https://de.wordpress.org/plugins/payment-gateway-stripe-and-woocommerce-integration/))
- [ ] WordPress installieren, Permalinks auf „Beitragsname“ stellen
- [ ] Geschäftliche E-Mail-Adresse anlegen (info@deinshop.de)

### Phase 2: Kern-Plugins
- [ ] WooCommerce
- [ ] AliDropship Woo
- [ ] WooCommerce Stripe Payment Gateway
- [ ] WooCommerce PayPal Payments
- [ ] Germanized für WooCommerce (deutsche Rechtsanforderungen)
- [ ] Plugins für Sicherheit, Backup, SEO, Cache und Cookie-Einwilligung (siehe Teil 3)

### Phase 3: WooCommerce-Einstellungen
- [ ] Shop-Adresse, Währung EUR, Verkaufsländer
- [ ] Steuereinstellungen und Steuersätze (inkl. EU-OSS bei grenzüberschreitenden Verkäufen über der Schwelle)
- [ ] Versandzonen und Versandkosten
- [ ] Rechtstexte: Impressum, AGB, Datenschutzerklärung, Widerrufsbelehrung, Versand & Zahlung
- [ ] Widerrufsbutton aktiv und getestet

### Phase 4–5: AliDropship und Produkte
- [ ] Lizenz aktiviert, Chrome-Erweiterung installiert und Website autorisiert
- [ ] Preisformel festgelegt
- [ ] 10–30 Produkte importiert und überarbeitet
- [ ] Lieferzeit bei jedem Produkt ehrlich angegeben
- [ ] GPSR-Produktsicherheitsangaben (Hersteller, EU-Verantwortlicher, Warnhinweise) bei jedem Produkt

### Phase 6: Zahlungen
- [ ] Stripe verbunden (Testmodus → live)
- [ ] PayPal verbunden (Sandbox → live)
- [ ] Webhook-Status bei beiden grün

### Phase 7: Bestandssync
- [ ] Auto-Update an, Intervall festgelegt
- [ ] Regel für ausverkaufte Produkte festgelegt
- [ ] Regel für Preis- und Bestandsänderungen festgelegt
- [ ] Tägliche E-Mail-Benachrichtigung an

### Phase 8–9: Testen und Launch
- [ ] 3 Testbestellungen (Stripe-Karte, PayPal, Apple/Google Pay falls aktiviert)
- [ ] 1 Testerstattung
- [ ] Mobilen Checkout getestet
- [ ] Zahlungsarten live geschaltet, Wartungsmodus aus
- [ ] Sitemap in der Google Search Console eingereicht

---

## Teil 3: Die wichtigsten Plugins

| Plugin | Zweck | Kosten | Pflicht? |
|---|---|---|---|
| WooCommerce | Shop-System: Produkte, Warenkorb, Checkout, Bestellungen | Kostenlos | Ja |
| AliDropship Woo | AliExpress-Import, Preisregeln, Auto-Bestellung, Sync, Tracking | 89 $ einmalig ([AliDropship](https://alidropship.com/woocommerce-dropshipping-plugin/)) | Ja (oder eine Alternative unten) |
| WooCommerce Stripe Payment Gateway | Kartenzahlung, Apple Pay, Google Pay, lokale Zahlungsarten | Plugin kostenlos, Gebühren pro Transaktion | Ja |
| WooCommerce PayPal Payments | PayPal, Später bezahlen, Karten über PayPal | Plugin kostenlos, Gebühren pro Transaktion | Ja |
| Germanized für WooCommerce | Button-Lösung, Lieferzeiten, Grundpreise, Rechts-Checkboxen, Widerrufsbutton | Kostenlos (Pro optional) | Ja für Deutschland |
| Backup (z. B. UpdraftPlus) | Tägliche externe Backups | Kostenlose Version | Dringend empfohlen |
| Sicherheit (z. B. Wordfence) | Firewall, Login-Schutz | Kostenlose Version | Dringend empfohlen |
| SEO (z. B. Rank Math oder Yoast) | Meta-Titel, Sitemap, Schema | Kostenlose Version | Empfohlen |
| Cache (Hoster-Cache oder WP Rocket) | Ladegeschwindigkeit | Kostenlos bis kostenpflichtig | Empfohlen |
| Cookie-Einwilligung (z. B. Borlabs, Complianz) | DSGVO-konforme Einwilligung für Tracking-Pixel | Kostenlos bis kostenpflichtig | Ja, wenn du Anzeigen/Analytics nutzt |

### Zu AliDropship
Die Woo-Version kostet einmalig 89 $ inklusive lebenslanger Updates und Support ([AliDropship](https://alidropship.com/woocommerce-dropshipping-plugin/)) und hat eine 30-Tage-Geld-zurück-Garantie ([TLinky](https://tlinky.com/woocommerce-dropshipping/)). Zu den Funktionen gehören Import per Klick, eine Preisaufschlagsformel, Bestellung per Klick, automatische Aktualisierung der Produktdaten, eine Chrome-Erweiterung, ein Bildeditor und automatische Tracking-E-Mails ([AliDropship](https://alidropship.com/woocommerce-dropshipping-plugin/)). Der Nachteil: Es funktioniert nur mit AliExpress, daher kann die Lieferung Wochen dauern ([WPLegible](https://www.wplegible.com/blog/best-woocommerce-plugins-for-dropshipping/)).

Nicht verwechseln mit dem gehosteten AliDropship-Shop: Der kostet nach 14 Tagen Testphase 39 $ pro Monat und ist ein separates Produkt ([ezproductinfo](https://www.ezproductinfo.com/reviews/alidropship)).

### Alternativen, falls AliExpress-Versand für deine Nische zu langsam ist
| Tool | Stärke | Einstiegspreis |
|---|---|---|
| DSers | Kostenloser Tarif, Massenabwicklung von Bestellungen | Kostenlos / 179 $ pro Jahr ([WPLegible](https://www.wplegible.com/blog/best-woocommerce-plugins-for-dropshipping/)) |
| Spocket | Lieferanten in USA/EU, schnellerer Versand | 39,99 $/Monat ([WPLegible](https://www.wplegible.com/blog/best-woocommerce-plugins-for-dropshipping/)) |
| Syncee | Globale Großhandelslieferanten | 360 $/Jahr ([WPLegible](https://www.wplegible.com/blog/best-woocommerce-plugins-for-dropshipping/)) |
| Ali2Woo (AliNext) | Kostenlose Lite-Version; automatischer Sync nur in Pro ([Build the Drop](https://buildthedrop.com/de/help/guides/best-aliexpress-dropshipping-plugins-woocommerce-2026)) | Kostenlos / Pro |

Faustregel: Nutze nur ein Import-/Sync-Plugin. Zwei Plugins, die dieselben Produkte synchronisieren, überschreiben sich gegenseitig.

---

## Teil 4: Umsetzung Schritt für Schritt

### Schritt 1: WordPress und WooCommerce installieren
1. WordPress über den 1-Klick-Installer deines Hosters installieren.
2. Einstellungen → Allgemein: Seitentitel, Untertitel, Zeitzone „Berlin“, Datumsformat.
3. Einstellungen → Permalinks → „Beitragsname“ → Speichern.
4. Plugins → Installieren → „WooCommerce“ suchen → Installieren → Aktivieren.
5. Einrichtungsassistent durchlaufen: Shop-Adresse in Deutschland, Branche, Produkttyp „physisch“, Währung EUR.
6. Ein schlankes, WooCommerce-kompatibles Theme installieren (z. B. Astra, Kadence oder Blocksy). AliDropship Woo funktioniert mit WooCommerce-Themes ([AliDropship](https://alidropship.com/woocommerce-dropshipping-plugin/)).

### Schritt 2: WooCommerce-Grundeinstellungen
WooCommerce → Einstellungen:

Reiter „Allgemein“
- Verkaufsländer: die EU-Länder, die du beliefern willst (Start mit DE, AT, evtl. NL).
- Steuern aktivieren: ja.
- Währung: Euro, 2 Dezimalstellen.

Reiter „Steuer“
- Preise inklusive Steuer eingeben: „Ja“ (Standard im B2C-Handel in Deutschland).
- Preise im Shop und Warenkorb anzeigen: inklusive Steuer.
- Standardsatz DE: 19 %. Den ermäßigten Satz von 7 % nur, wenn deine Produkte dafür infrage kommen.
- Als Kleinunternehmer: Steuern deaktivieren und den Kleinunternehmer-Hinweis in Germanized aktivieren.

Reiter „Versand“
- Zone „Deutschland“ anlegen → Methode „Kostenloser Versand“ oder Pauschalbetrag.
- Zone „EU“ für die übrigen Länder anlegen.
- Tipp: Viele Dropshipper rechnen den Versand in den Produktpreis ein und bieten kostenlosen Versand an. Das vereinfacht den Checkout.

Reiter „Konten & Datenschutz“
- Gastbestellung erlauben (höhere Conversion).
- Datenschutzseite verknüpfen.

Reiter „E-Mails“
- Absendername und -adresse auf deine geschäftliche E-Mail setzen.
- Prüfen, ob Bestellmails ankommen (bei Spam-Problemen ein SMTP-Plugin nutzen).

### Schritt 3: Rechtliche Einrichtung (Germanized)
1. Plugins → Installieren → „Germanized für WooCommerce“ → Installieren → Aktivieren.
2. Germanized ergänzt Lieferzeiten, Grundpreise, Hinweise zu Versandkosten und Steuern, Rechts-Checkboxen und die Kleinunternehmerregelung und passt den Checkout an die Button-Lösung an ([WordPress.org](https://de.wordpress.org/plugins/woocommerce-germanized/)).
3. Rechtsseiten anlegen und Texte aus einem anwaltlich gepflegten Generator oder Dienst einfügen: Impressum, AGB, Datenschutzerklärung, Widerrufsbelehrung, Zahlung & Versand.
4. Widerrufsbutton: Germanized enthält die Widerrufsfunktion seit Version 4.0 auch in der kostenlosen Version; die Einstellungen liegen unter WooCommerce → Einstellungen → Germanized → Allgemein ([easyRechtssicher](https://easyrechtssicher.de/index.php/blog/widerrufsbutton-woocommerce)). Seit dem 19. Juni 2026 muss die Widerrufsbelehrung außerdem darüber informieren, dass es den Widerrufsbutton gibt und wo er zu finden ist ([easyRechtssicher](https://easyrechtssicher.de/index.php/blog/widerrufsbutton-woocommerce)).
5. GPSR: Die EU-Produktsicherheitsverordnung verlangt Herstellerangaben, eine verantwortliche Person in der EU und Warnhinweise ([Shopproof auf WordPress.org](https://de.wordpress.org/plugins/shopproof/)). Das ist bei AliExpress-Ware besonders wichtig, weil der chinesische Verkäufer oft kein EU-Unternehmen ist. Prüfe vor dem Listen, ob der Lieferant einen EU-Verantwortlichen nennt.
6. Realistische Lieferzeiten pro Produkt angeben (z. B. „10–20 Werktage“). Wer schnellere Lieferung verspricht, als er halten kann, riskiert Rückbuchungen und Abmahnungen.

Hinweis: Dieser Leitfaden ist keine Rechtsberatung. Eine einmalige Prüfung durch einen Anwalt oder einen Rechtstexte-Dienst (z. B. IT-Recht Kanzlei, Händlerbund) vor dem Launch lohnt sich.

### Schritt 4: AliDropship Woo installieren und einrichten
1. Das Woo-Plugin auf alidropship.com kaufen und die ZIP-Datei herunterladen.
2. Plugins → Installieren → Plugin hochladen → ZIP wählen → Installieren → Aktivieren.
3. Lizenzschlüssel im AliDropship-Menü eingeben.
4. Die AliDropship-Chrome-Erweiterung installieren und deine Website darin autorisieren. Automatische Bestands- und Preisupdates setzen voraus, dass die Website in der Erweiterung autorisiert ist; sonst musst du Updates manuell starten ([AliDropship-Forum](https://forum.alidropship.com/threads/products-went-out-of-stock.5982/)).
5. Im selben Chrome-Browser bei AliExpress einloggen (nötig für Import und Bestellung).

Preisformel (AliDropship → Settings → Pricing)
Lege die Aufschlagsregeln einmal fest, damit jeder Import automatisch bepreist wird. Eine Einsteiger-Formel:

| Einkaufspreis (inkl. Versand) | Regel | Beispiel |
|---|---|---|
| 0–10 € | Kosten × 3 | 6 € → 18 € |
| 10–25 € | Kosten × 2,5 | 15 € → 37,50 € |
| 25–50 € | Kosten × 2 | 30 € → 60 € |
| ab 50 € | Kosten × 1,7 | 60 € → 102 € |

- Auf „psychologische“ Preise runden (,99 oder ,95).
- Einen Streichpreis nur setzen, wenn er echt ist. Fake-Streichpreise sind in der EU unzulässig.
- Deine Marge muss Zahlungsgebühren (ca. 2–3,5 %), Werbekosten, Retouren und Mehrwertsteuer abdecken.

Wichtig: Der Auto-Updater passt den Verkaufspreis gemäß deiner Preisformel an ([AliDropship-Forum](https://forum.alidropship.com/threads/updating-product-info-doesnt-work.1330/)). Setzt du bei einem Produkt einen manuellen Preis, musst du dort „Update Product“ ausschalten, womit auch dessen Bestandssync stoppt ([AliDropship Knowledge Base](https://help.alidropship.com/en/articles/2233211-product-options)). Deshalb am besten immer mit der Formel bepreisen.

### Schritt 5: Produkte importieren und vorbereiten
1. Auf AliExpress stöbern → AliDropship-Erweiterung anklicken → Import (einzeln oder gesammelt). Beim Import kannst du Versandländer und Versandarten wählen ([AliDropship](https://alidropship.com/woocommerce-dropshipping-plugin/)).
2. Lieferantenfilter: Bewertung ab 4,7, mehr als 500 Bestellungen, Shop seit mindestens 2 Jahren, Versand nach DE mit Sendungsverfolgung.
3. Jedes Produkt in gutem Deutsch umschreiben:
   - Titel: klar und keywordbasiert, ohne Lieferanten-Kauderwelsch.
   - Beschreibung: Nutzen, Material, Maße, Pflege, Lieferumfang.
   - Bilder: Wasserzeichen und chinesischen Text mit dem integrierten Bildeditor entfernen ([AliDropship](https://alidropship.com/woocommerce-dropshipping-plugin/)).
4. GPSR-Angaben, Lieferzeit und Grundpreis (Germanized) bei jedem Produkt ergänzen.
5. In 3–6 Kategorien ordnen. Lieber mit 10–30 guten Produkten starten als mit 500 schwachen.

### Schritt 6: Stripe einrichten
Offizielles Plugin: WooCommerce Stripe Payment Gateway.

1. Plugins → Installieren → „WooCommerce Stripe Gateway“ suchen → das Plugin von WooCommerce installieren → Aktivieren ([WooCommerce-Doku](https://woocommerce.com/document/stripe/setup-and-configuration/installation/)).
2. WooCommerce → Einstellungen → Zahlungen → bei Stripe auf „Complete setup“ klicken ([WooCommerce-Doku](https://woocommerce.com/document/stripe/setup-and-configuration/connecting-to-stripe/)).
3. „Create or connect an account“ klicken. Du wirst zu connect.stripe.com weitergeleitet und verbindest dort ein bestehendes Konto oder legst ein neues an ([WooCommerce-Doku](https://woocommerce.com/document/stripe/setup-and-configuration/connecting-to-stripe/)).
4. Bei Stripe die Unternehmensverifizierung abschließen (Gewerbedaten, Ausweis, Geschäftskonto für Auszahlungen).
5. Zurück in WooCommerce prüfen, ob unter „Account details“ Payment, Payout, Webhook und Sync alle grün bzw. „Enabled“ sind ([WooCommerce-Doku](https://woocommerce.com/document/stripe/setup-and-configuration/connecting-to-stripe/)). Beim normalen Weg musst du keine API-Schlüssel kopieren, und die Webhooks werden bei der Verbindung eingerichtet ([Putler](https://www.putler.com/blog/woocommerce-stripe/)).
6. Testmodus: Unter Account details → Configure connection → Test „Create or connect a test account“ wählen, dann „Enable test mode“ anhaken und speichern ([Putler](https://www.putler.com/blog/woocommerce-stripe/)).
7. Zahlungsarten: Karten aktivieren und „Express checkouts“ für Apple Pay und Google Pay anhaken ([Blocksy](https://creativethemes.com/blocksy/blog/how-to-set-up-stripe-for-woocommerce/)). Für Deutschland zusätzlich Klarna und SEPA prüfen, falls Stripe sie für dein Konto anbietet.
8. Testbestellung mit Stripes Testkarte `4242 4242 4242 4242` (beliebiges zukünftiges Datum, beliebige Prüfziffer) und prüfen, ob sie im Stripe-Dashboard erscheint.
9. Live schalten: „Enable test mode“ deaktivieren, speichern und Live-Konto, Zahlungsarten und Live-Webhook-Status erneut prüfen ([Putler](https://www.putler.com/blog/woocommerce-stripe/)).

### Schritt 7: PayPal einrichten
Offizielles Plugin: WooCommerce PayPal Payments (von PayPal). PayPal ist für deutsche Kunden sehr wichtig.

1. Plugins → Installieren → „WooCommerce PayPal Payments“ suchen → Installieren → Aktivieren ([WooCommerce-Doku](https://woocommerce.com/document/woocommerce-paypal-payments/paypal-payments-startup-guide/)).
2. Ein PayPal-Geschäftskonto nutzen, das mit deinem Geschäftskonto verknüpft ist.
3. WooCommerce → Einstellungen → Zahlungen → bei PayPal (nicht „PayPal Standard“) auf „Enable“ oder „Complete setup“ klicken ([WooCommerce-Doku](https://woocommerce.com/document/woocommerce-paypal-payments/account-setup-and-onboarding/)).
4. Zuerst Sandbox: „See advanced options“ anklicken, Sandbox Mode aktivieren und dein Sandbox-Konto verbinden ([WooCommerce-Doku](https://woocommerce.com/document/woocommerce-paypal-payments/paypal-payments-startup-guide/)). Mit dem Sandbox-Geschäftskonto verbindest du den Shop, mit dem Sandbox-Privatkonto bezahlst du die Testbestellungen ([WooCommerce-Doku](https://woocommerce.com/document/woocommerce-paypal-payments/account-setup-and-onboarding/)).
5. Live: „Activate PayPal Payments“ klicken. Der Assistent hat bis zu vier Schritte: Shop-Typ, Produkttypen, Checkout-Optionen und Kontoverbindung ([WooCommerce-Doku](https://woocommerce.com/document/woocommerce-paypal-payments/account-setup-and-onboarding/)). „Business“ und „Physische Waren“ wählen.
6. Das Onboarding legt die REST-App und die Webhooks automatisch an, du brauchst also keine API-Schlüssel ([WooCommerce-Doku, Legacy](https://woocommerce.com/document/woocommerce-paypal-payments/paypal-payments-documentation-legacy/)).
7. Optionale Einstellungen: Später-bezahlen-Hinweise; Fastlane für schnelleren Gast-Checkout; Apple Pay über PayPal erst nach Registrierung deiner Domain ([WooCommerce-Doku](https://woocommerce.com/document/woocommerce-paypal-payments/plugin-settings-guide/)). Wenn Stripe Apple Pay schon abdeckt, nicht doppelt aktivieren.
8. Sandbox-Bestellung durchführen, dann auf live umstellen.

Reihenfolge der Zahlungsarten im Checkout (WooCommerce → Einstellungen → Zahlungen, per Drag & Drop): zuerst PayPal, dann Karte/Apple Pay/Google Pay (Stripe), dann Klarna/SEPA.

Dropshipping und PayPal: PayPal achtet auf Lieferzeiten und Sendungsverfolgung. Lade immer Trackingnummern hoch und nenne lange Lieferzeiten deutlich, sonst kann PayPal Gelder zurückhalten.

### Schritt 8: Automatischer Bestandssync
Gehe zu AliDropship → Settings → Updates ([AliDropship Knowledge Base](https://help.alidropship.com/en/articles/2233177-updating-products)).

Empfohlene Einstellungen für den Start:

| Einstellung | Empfohlener Wert | Warum |
|---|---|---|
| Auto-Update | An | Hält Preis und Bestand synchron mit AliExpress |
| Umfang | Alle Produkte | Einfacher als Regeln pro Kategorie am Anfang |
| Intervall | Täglich | Verfügbar sind täglich, wöchentlich oder monatlich ([AliDropship KB](https://help.alidropship.com/en/articles/2233177-updating-products)) |
| Produkt nicht mehr verfügbar | „Set its quantity to zero“ (Menge auf null) | Der Bestand wird automatisch wiederhergestellt, wenn der Artikel zurückkommt ([AliDropship KB](https://help.alidropship.com/en/articles/2233177-updating-products)) |
| Alternative für eingestellte Artikel | „Send it to draft/restore“ (Entwurf/Wiederherstellen) | Nimmt das Produkt offline und veröffentlicht es automatisch wieder, sobald es verfügbar ist ([AliDropship KB](https://help.alidropship.com/en/articles/2233177-updating-products)) |
| Preisänderungen | Automatisch aktualisieren | Schützt die Marge, wenn der Lieferant die Preise erhöht |
| Bestandsänderungen | Automatisch aktualisieren | Verhindert Verkäufe ausverkaufter Artikel |
| Notify me | An | Tägliche E-Mail zu Änderungen ([AliDropship KB](https://help.alidropship.com/en/articles/2233177-updating-products)) |

Dann „Update Now“ für den ersten vollständigen Sync klicken.

Gut zu wissen:
- Updates laufen in kleinen Paketen, nicht alle auf einmal. Laut einem Forenbeitrag wurden bei einem 15-Minuten-Intervall nur 3 Produkte pro Durchlauf aktualisiert ([AliDropship-Forum](https://forum.alidropship.com/threads/updating-product-info-doesnt-work.1330/)). Bei großem Sortiment dauert ein kompletter Sync lange, ein weiterer Grund, klein anzufangen.
- Mit dem Filter „Update issues“ in der Produktliste findest du „No longer available“, „Stock is zero“, „Variations changed“ und „Attributes changed“ ([AliDropship KB](https://help.alidropship.com/en/articles/2233177-updating-products)).
- Die Activities-Liste zeigt letzte Änderungen, etwa geänderte AliExpress-Preise und Bestände ([AliDropship](https://alidropship.com/our-woocommerce-wordpress-plugin-update/)).
- Stellt ein Lieferant ein Produkt ein, wechselst du mit „Change Supplier“ zu einem anderen Verkäufer desselben Artikels ([KasaReviews](https://kasareviews.com/alidropship-review-pros-cons/)).
- Preisupdates können manuelle Angebotspreise oder Rabatte überschreiben ([AliDropship-Forum](https://forum.alidropship.com/tags/update/)). Aktionen deshalb über WooCommerce-Gutscheine statt über geänderte Produktpreise laufen lassen.
- WooCommerce → Einstellungen → Produkte → Inventar: Lagerverwaltung aktivieren, Schwelle für geringen Bestand setzen (z. B. 5) und ausverkaufte Artikel im Katalog ausblenden.

### Schritt 9: Ablauf der Bestellabwicklung
1. Kunde bezahlt → Bestellung erscheint in WooCommerce als „In Bearbeitung“.
2. In AliDropship → Orders auf „Order“ klicken und bestätigen. Das Plugin gibt die AliExpress-Bestellung auf ([AliDropship](https://alidropship.com/woocommerce-dropshipping-plugin/)).
3. Den Lieferanten auf AliExpress mit einer Geschäftskarte bezahlen.
4. Tracking: Das Plugin prüft Tracking-Updates und schickt Kunden automatisch E-Mails ([AliDropship](https://alidropship.com/woocommerce-dropshipping-plugin/)).
5. Bei PayPal-Bestellungen die Trackingnummer zu PayPal hochladen (schützt vor „Artikel nicht erhalten“-Fällen).
6. Nach Zustellung den Bestellstatus auf „Fertiggestellt“ setzen.

Tägliche Routine (15–30 Minuten): neue Bestellungen abwickeln → Activities-Liste prüfen → Kunden-E-Mails beantworten → Update-Benachrichtigungen prüfen.

### Schritt 10: End-to-End-Test vor dem Launch
- [ ] Bestellung mit Stripe-Testkarte → Zahlung im Stripe-Dashboard → Bestellmail kommt an
- [ ] Bestellung mit PayPal-Sandbox → Zahlung im Sandbox-Konto sichtbar
- [ ] Bestellung vom Smartphone (iOS + Android)
- [ ] Bestellbutton lautet „zahlungspflichtig bestellen“ (Button-Lösung)
- [ ] MwSt. und Versand stimmen in Warenkorb, Checkout und Rechnung
- [ ] Widerrufsbutton funktioniert und schickt eine Bestätigung mit Datum und Uhrzeit
- [ ] Erstattung aus der WooCommerce-Bestellansicht läuft über die Zahlungsart zurück
- [ ] Eine echte Bestellung an die eigene Adresse (kleinstes Produkt), um den ganzen Ablauf inklusive Lieferzeit zu sehen
- [ ] Footer-Links: Impressum, AGB, Datenschutz, Widerruf, Versand, Kontakt
- [ ] Cookie-Banner blockiert Tracking bis zur Einwilligung

### Schritt 11: Go-live
1. Stripe: Testmodus aus. PayPal: Sandbox trennen, Live-Konto verbinden.
2. Wartungs- bzw. „Coming soon“-Modus ausschalten.
3. Einstellungen → Lesen: „Suchmaschinen davon abhalten …“ muss deaktiviert sein.
4. Sitemap (aus dem SEO-Plugin) in der Google Search Console einreichen.
5. Google Analytics 4 / Meta-Pixel über das Einwilligungstool einbinden.
6. Mit kleinem Testbudget für Anzeigen starten (z. B. 10–20 € pro Tag für ein Produkt), bevor du skalierst.

---

## Teil 5: Typische Anfängerfehler

| Fehler | Folge | Lösung |
|---|---|---|
| Hunderte Produkte importieren | Langsamer Sync, schlechte Qualität, dünne Seiten | Mit 10–30 getesteten Produkten starten |
| Beschreibungen im „AliExpress-Englisch“ lassen | Wenig Vertrauen, niedrige Conversion | Alles auf Deutsch umschreiben |
| Lange Lieferzeiten verschweigen | Rückbuchungen, PayPal-Sperren, Abmahnungen | Echte Lieferzeiten auf Produktseite und im Checkout zeigen |
| Manuelle Preise bei aktivem Auto-Update | Preise werden durch die Formel zurückgesetzt | Immer die Preisformel nutzen; Rabatte über Gutscheine |
| Fehlendes Impressum oder fehlende Widerrufsbelehrung | Abmahnung | Germanized + Rechtstexte vor dem Launch |
| Keine GPSR-Angaben | Produkte dürfen in der EU nicht verkauft werden | EU-Verantwortlichen vor dem Listen prüfen |
| Zwei Sync-Plugins gleichzeitig | Widersprüchliche Bestände und Preise | Nur ein Import-/Sync-Tool |
| Testbestellungen überspringen | Verlorene erste Verkäufe | Checkliste aus Schritt 10 komplett abarbeiten |
| Keine Backups | Ganzer Shop weg nach einem fehlerhaften Update | Tägliche automatische Backups auf externen Speicher |

---

## Teil 6: Automatisierungsideen nach dem Launch

Sobald der Shop läuft und die ersten Bestellungen kommen:
- Warenkorbabbrecher-E-Mails (z. B. über ein WooCommerce-E-Mail-Plugin wie MailPoet oder Klaviyo).
- Automatische Bewertungsanfragen einige Tage nach Zustellung.
- Automatische PDF-Rechnungen (Germanized Pro oder ein PDF-Rechnungs-Plugin).
- Zapier/Make- oder n8n-Abläufe: neue Bestellung → Google Sheet / Buchhaltungstool; geringer Bestand → E-Mail- oder Telegram-Alarm.
- Wöchentlicher KPI-Bericht: Umsatz, Bestellungen, Conversion-Rate, durchschnittlicher Bestellwert, Werbeausgaben, Marge.

---

## Kurzreferenz: Wo finde ich was?

| Aufgabe | Pfad im WordPress-Admin |
|---|---|
| Steuern, Versand, Zahlungen | WooCommerce → Einstellungen |
| Stripe-Verbindung und Testmodus | WooCommerce → Einstellungen → Zahlungen → Stripe |
| PayPal-Verbindung und Sandbox | WooCommerce → Einstellungen → Zahlungen → PayPal |
| Deutsche Rechtseinstellungen | WooCommerce → Einstellungen → Germanized |
| Preisformel | AliDropship → Settings → Pricing |
| Regeln für den Bestandssync | AliDropship → Settings → Updates |
| Sync-Ausnahme für einzelne Produkte | Produkt bearbeiten → Bereich „Update“ |
| Lieferantenbestellungen aufgeben | AliDropship → Orders |
