# Volleyball Performance · Fachquellen und ursprüngliche Spezifikation

## Ergänzung V4.1 vom 07.12.2026

Ziel ist die vollständige Anwendung gemäß fachlichen Anforderungs-IDs und sämtlichen 17 Oberflächen. V3.0 gilt für die Materialwirkung. Der Entwicklungsauftrag läuft bis zur technischen Abnahme der Phase 11. GPT Work und Codex übernehmen die Zwischenprüfungen. Der Projektinhaber erhält danach das vollständige Abnahmepaket und bewertet die [Szenarien A–I](../testing/FINAL-ACCEPTANCE-CHECKLIST.md).

Der Arbeitsauftrag umfasst die autonome Entwicklung bis einschließlich Phase 11 nach dem [Verfahren V4.0](../development/ENTWICKLUNG-UND-ABNAHME.md). Die abschließende Produktiventscheidung trifft der Projektinhaber. Für Quellen, Freigaberegister und fachliche Widersprüche gilt der [Spezifikationsindex](../spec/README.md). Codex implementiert die freigegebenen Arbeitspakete; GPT Work leitet das Projekt und prüft unabhängig. Die folgenden VP-Abschnitte dokumentieren die ursprüngliche Übergabe. Bei fachlichen Abweichungen ist vor betroffener Umsetzung die dokumentierte Auflösung oder Entscheidung des Projektinhabers einzuholen.

## Ausgangsdokument vom 28.11.2026

Stand: 28.11.2026 | Ziel: v1.0.0 | Repository: https://github.com/4mthvmpmtv-cloud/Volleyball-Performance

Alle 16 Abschnitte sind konzeptionell freigegeben. Spätere Entscheidungen ersetzen frühere widersprüchliche Vorschläge. Technische Detailentscheidungen in DECISIONS.md sind ausdrücklich noch offen. Keine Videoanalyse, keine persönlichen Benutzerkonten. Keine Veröffentlichung ohne persönliche Freigabe.

## 01 Systemarchitektur
React, TypeScript, Vite, PWA, Tailwind mit eigenem Liquid-Glass-System, Lucide, Zustand, IndexedDB/Dexie, Supabase PostgreSQL/Realtime/Storage soweit erforderlich, Recharts, React PDF, Vitest und Playwright. Featurebasierte modulare Architektur, getrennte UI-, Domain- und Datenebenen. Ereignisbasierte Erfassung; zentrale Statistikfunktionen, unveränderte Rohereignisse und nachvollziehbare Korrekturen. Offline-first von Anfang an. Keine personenbezogenen Daten in GitHub. Kein fest codierter Verein. Geschützter Vereinszugang statt persönlicher Konten; serverseitige Zugriffskontrolle. Siehe ARCHITECTURE.md.

## 02 Datenmodell
Organisationen, Mannschaften, Saisons, Spieler, Kaderzuordnungen, Messhistorie, Gegner, Turniere, Spiele, Spielkader, Sätze, Aufstellungen, Ballwechsel, Ereignisse, Bewertungsschemata, Erfasserslots, Geräte-Sitzungen, Berichtsfreigaben, Änderungsprotokoll. Spieler-ID dauerhaft unabhängig von Nummer, Mannschaft und Saison. Mehrere Mannschaften und Positionen möglich. Turnier optionaler Container für normale Spiele, auch saisonunabhängig. Historische Spielkader und Aufstellungen erhalten. Gegnerkader optional. Rohereignisse mit Spieler, Aktion, Bewertung, Satz, Spielstand, Rotation, Ballwechsel, Erfasser, Zeit und eindeutiger ID; fehlender Kontext explizit. Keine persönlichen Accounts oder Videotabellen. Siehe DATABASE.md.

## 03 Design und Navigation
Apple Liquid Glass, clean, hell/dunkel/automatisch, Vereinsakzent konfigurierbar, semantische Bewertungsfarben unabhängig davon. Dashboard, Spiele, Analysen, Team, Einstellungen. iPad Querformat primär mit Sidebar, iPhone Hochformat mit schwebender Bottom-Navigation, Desktop responsive. Live-Erfassung im Fokusmodus, iPad ohne Scrollen, iPhone vollständig erfassbar. Mindestens 44 CSS-px Touchziele; möglichst ein bis zwei Interaktionen. Kompakte Dialoge statt kompletter Einstellungsseite, kurze abschaltbare Animationen, Undo und Syncstatus sichtbar. Deutsch zuerst, Lokalisierung vorbereiten. Keine leeren Zukunftsreiter. Siehe DESIGN-SYSTEM.md.

## 04 Mannschaften und Spieler
Mehrere Vereine/Mannschaften, zentraler Wechsel, Kader je Saison, aktive/inaktive Spieler, Suche, historische Profile archivieren statt unbedacht löschen; Datenschutzlöschung gesondert. Vor-/Nachname, optional Anzeigename, Nummer, Bild, regelrelevante Geschlechtskategorie, Haupt-/Nebenpositionen AA, MB, DIA, Z, L, UNI. Tatsächliche Rolle spielbezogen; Libero optional. Messhistorie mit Datum: Größe, Gewicht, Standreichhöhe, Angriffs-/Blockreichhöhe, daraus Sprunghöhen. Gegnername erforderlich, Club/Liga/Logo/Notizen/Kader optional. CSV-Import/-Export, Saisonübernahme, Gastspieler, kontrolliertes Zusammenführen von Duplikaten. Keine Spieleraccounts.

## 05 Spiel und Turnier
Kompakte Einrichtung in drei Schritten: Spieldaten, Kader, Aufstellung. Wiederverwendbare Regeln: Best-of-3/5, feste Satzanzahl, Zeitspiele, Satzpunkte, Tiebreak, Mindestabstand, Punktelimit, Libero optional, automatische/manuelle Rotation, Wechselregeln. Systeme 5-1, 4-2, 6-2, frei. Turnier als gemeinsame Gruppe mit optionalen Phasen, kein vollständiger Turnierbaum erforderlich. Schnellstart übernimmt Kader/Regeln und vorherige Startaufstellung; Gegner und erster Aufschlag wählen. Aufstellung per Tap/Drag. Neuer Satz im kompakten Dialog: vorherige Satzstartaufstellung als Standard, letzte Rotation optional, ersten Aufschlag wählen. Spiel/Satz abschließen, kontrolliert rückgängig machen, automatisch speichern und fortsetzen. Abgeschlossene und abgebrochene Spiele archivieren; kein Pin-Symbol bei Einrichtung.

## 06 Live-Erfassung
Punktestand oben, eigenes Spielfeld links, Bewertungsmatrix rechts, keine Scrollpflicht auf iPad. Spieler wählen, Aktion/Bewertung direkt tippen; Auswahl bleibt aktiv. Manuelle Punkte standardmäßig, optional automatische Punkte bei eindeutig entscheidenden Aktionen nur im Solobetrieb. Ballwechsel-ID, Rotation bei Side-out, taktische Rolle getrennt von Rotationsposition. Feldpositionen vorne P4/P3/P2, hinten P5/P6/P1; Rotation P2→P1→P6→P5→P4→P3→P2. Wechsel mit Namen und Nummer, separate Libero-Wechsel, Auszeiten, Spiel-/Satzzeit, Notizen, Punktkorrektur, Undo, nachträgliche Korrektur. Schnell-/Detail-/verteilter Modus mit demselben Datenmodell. Mixed-Regel konfigurierbar (z.B. mindestens zwei Frauen), Mindestzahl Frauen/Männer, blockieren/warnen/aus; Prüfung bei Start, Wechsel, Libero, Satzwechsel, Korrektur; Mehrfachwechsel als resultierende Aufstellung validieren. Optional Haptik. Keine Bewertung nicht erfasster Aktionen.

## 07 Bewertungsmatrix
15 sichtbare Buttons, 21 Bewertungen. Drei Spalten von schlecht nach gut, Farbverlauf, keine Platzhalter. Keine separate Feldabwehr: alles Annahme. Kein Freeball.

| Aktion | Links | Mitte | Rechts |
|---|---|---|---|
| Aufschlag | Fehler | Gut | Sehr Gut (2× Ass) |
| Block | Fehler | Gut | Sehr Gut (2× Killblock) |
| Annahme | Fehler | Schlecht | Gut (2× Perfekt) |
| Zuspiel | Fehler | Schlecht | Gut (2× Perfekt) |
| Angriff | Fehler (2× Geblockt) | Schlecht | Gut (2× Perfekt) |

Aufschlag: Fehler direkter Verlust; Gut gültig, Gegner kann aufbauen; Sehr Gut schränkt Gegner stark ein; Ass direkter Punkt. Block: Fehler direkter Verlust; Gut spielbarer Blockkontakt; Sehr Gut kontrollierter Kontakt mit eigenem Vorteil; Killblock direkter Punkt. Annahme: Fehler direkter Verlust; Schlecht Aufbau stark eingeschränkt; Gut kontrollierter Angriff möglich; Perfekt alle Angriffsoptionen. Zuspiel: Fehler direkter Verlust; Schlecht Angriff eingeschränkt; Gut kontrollierter Angriff; Perfekt optimal für Angreifer. Angriff: Fehler Netz/Aus/eigener Regelverstoß; Geblockt direkter Verlust durch Gegnerblock; Schlecht Gegner erhält günstigen Gegenangriff; Gut Druck, Ball bleibt im Spiel; Perfekt direkter Punkt inkl. Blockout.

Optionale Angriffsart vorwählen: Starker Angriff, Lob, PowerTip, BlockOut; nach Angriff verbrauchen/zurücksetzen, keine Annahme eines Standardtyps. Ausklappbare Legende aller Bewertungen. Doppeltipp zunächst 300 ms (Gerätetest): erster Tap sofort lokal erfasst, zweiter gleicher Spieler/Button wandelt dasselbe Ereignis um; kein zweites Ereignis, Auswahlwechsel beendet Fenster. Automatische Punkte/Rotation atomar mit Umwandlung und Undo. Kein Doppeltipp-Zoom. Undo letztes berechtigtes fachliches Ereignis unabhängig aktueller Auswahl; Auswahl/Legende keine Ereignisse, Auswahl bleibt.

## 08 Statistik
Bewertungspunkte Aufschlag/Block: Fehler 0, Gut 50, Sehr Gut 75, Ass/Killblock 100. Annahme/Zuspiel/Angriff: Fehler 0, Schlecht 25, Gut 75, Perfekt 100; Geblockt 0 separat. Kategorieperformance = Summe Punkte / Anzahl erfasster Aktionen. Keine künstliche Untergrenze. Ohne Aktionen kein Wert. Positivquote = Gut oder besser / alle Aktionen. Direkte Punktquote = direkte Punkte / alle Aktionen; Effizienz = (direkte Punkte − direkte Verluste)/alle Aktionen, kann negativ sein. Nur fachlich sinnvolle Kennzahlen pro Kategorie. Gute Aktionen können Durchschnitt senken, wenn er vorher höher war; keine Schönrechnung.

| Rolle | Aufschlag | Block | Annahme | Zuspiel | Angriff |
|---|---:|---:|---:|---:|---:|
| AA | 15 | 10 | 35 | 5 | 35 |
| MB | 15 | 40 | 10 | 5 | 30 |
| DIA | 15 | 25 | 10 | 5 | 45 |
| Z | 15 | 10 | 10 | 60 | 5 |
| L | 0 | 0 | 80 | 20 | 0 |

Gesamtperformance positionsabhängig; fehlende Kategorien auslassen und positive Gewichte renormalisieren. Mannschaft: je 20 % pro Kategorie, Rohaktionen je Kategorie poolen, fehlende Kategorien renormalisieren. Keine Mittelung fertiger Spiel-/Spielerprozente bei Turnieren. Rolle aus Spielkontext; UNI und Mehrrollenaggregation noch zu entscheiden. Aussagekraft: 0 kein Wert, 1–4 sehr gering, 5–9 gering, 10–19 mittel, ab 20 erhöht; heuristisch, nicht statistisch validiert. Rangliste Kategorie mindestens 10 Aktionen, geringere Mengen separat. Kumulierte Tagesentwicklung aus Rohereignissen.

## 09 Mehrgerätebetrieb
Solo oder 2–4 gleichzeitige Erfasser, Beobachter nur freigegebene Sicht. Aufgaben nach Aktion und optional Spieler; jedes Spieler×Aktions-Paar höchstens einem Slot zuweisen. Nicht zugewiesene Felder ausblenden. Ein Hauptcontroller für Punkte, Rotation, Wechsel, Satz-/Spielabschluss; übertragbar. Erfasser Undo eigener Aktionen, Hauptcontroller korrigiert alle. Automatische Punkte im verteilten Modus aus. Individueller spielgebundener Code je Slot, nicht person-/gerätegebunden, per QR/Link/Code teilbar, widerrufbar/regenerierbar, endet mit Spielabschluss. Aufgabenänderung behält Code. Beitritt jederzeit nach Freigabe, atomare Rechtevergabe, aktueller Spielstand und Statistik. Gerätewechsel mit gleichem Code nach Bestätigung, nur ein aktives Schreibgerät pro Slot; altes Onlinegerät sperren, Offlinegerät erst bei Kontakt, ungesyncte Daten nicht automatisch übertragbar. Keine automatische Neuvergabe bei Verbindungsverlust. Slot, Gerätekennung und optional bekannte Person protokollieren. Netzwerkduplikate idempotent, menschliche Doppelerfassung nicht automatisch löschen. Solo starten, erweitern, solo beenden.

## 10 Offline und Sync
Nach initialer Bereitstellung offline Spiele/Turniere erstellen, erfassen, korrigieren, abschließen, analysieren, PDFs erzeugen und gecachtes Archiv öffnen. Jede Aktion lokal transaktional speichern, dann Outbox/Supabase; UI wartet nicht auf Netzwerk. Status synchron/offline/synchronisiert gerade/Fehler plus ausstehende Anzahl, nicht blockierend. Kein neuer Gerätebeitritt oder geräteübergreifender Live-Sync ohne Netz. Offline-Notmodus für Erfasser: gesamten Spielkader auswählbar, veraltete Aufstellung markieren, unklaren Satz/Rotation/Ballwechsel kennzeichnen. Bewertungen erhalten, unklarer taktischer Kontext nicht erraten; manuell klären. Konflikte, späte Ereignisse nach Abschluss und Aufgabenüberschneidungen durch Hauptcontroller prüfen. Idempotente IDs, Offline-Undo synchronisieren, Neustart/Update-Wiederherstellung. Cloud stellt nur synchronisierte Daten wieder her. JSON-Vollbackup und Restore, autorisiertes Statistikarchiv lokal cachen; Speicherlöschung/Geräteverlust bleibt Risiko. Keine automatische Löschung ähnlicher Ereignisse.

## 11 Dashboard und Analysen
### 11.1 Dashboard
Standardmodule Teamperformance, Siegquote, Spielanzahl, Ballkontakte, Leistungsentwicklung, Mannschaftsleistung, letzte Spiele, Schnellstart. Optional Rangliste, Rotationsbilanz, Leistungserkenntnisse, aktuelles Turnier. Frei verschiebbar/skalierbar, je Geräteklasse lokal bzw. zugangsbezogen speichern; gemeinsamer Zeitraumfilter mit individuellen Ausnahmen. Standard iPad ohne Scrollen. Schnellstart kontextabhängig: neues Spiel/Turnier/Archiv, nächstes Turnierspiel/Übersicht, laufendes Spiel prominent fortsetzen. Modul öffnet Details.
### 11.2 Analysegrundlage
Übersicht, Spieler, Vergleich, Taktik, Entwicklung. Filter über Reiter erhalten: Spiel, Satz, Turnier, Saison, freie Spielauswahl, Mannschaft/Spieler. Gleiche Analyse live und Archiv; live aktualisieren. Chartdetails per Tap, Stichprobe anzeigen, fehlend nicht 0, einzelne Charts als Bild exportierbar, PDF respektiert Filter.
### 11.3 Mannschaft
Festes Layout: KPIs Teamperformance, Positivquote, Ballkontakte, Ergebnis; Radar als einziges Leistungsprofil, Referenzen frei auswählbar; Bewertungsverteilung (Angriff fünf Kategorien), Satz-/Spielverlauf. Keine zusätzliche Statistikmatrix, Detailzahlen per Chart. Einzelner Satz innerhalb Satz, Spiel je Satz, Turnier je Spiel, Saison chronologisch, freie Auswahl Vergleich.
### 11.4 Spieler
Festes Layout: Identität, Rolle, Stichprobe, positionsgewichtete Gesamtperformance; Radar ungewichtete Kategorien, Referenzen eigene frühere Leistung, Mannschafts- und Positionsdurchschnitt. Aktionsdetails mit Anzahl, Performance, Positivquote, Fehler und sinnvollen Punkt-/Effizienzkennzahlen; Bewertungsverteilung. Angriffsarten mit Performance und Punktquote plus Anzahl; unbekannter Typ separat. Verlauf Einzelspiele und kumuliert. Keine zusätzliche Matrix.
### 11.5 Vergleich
Genau zwei Objekte, Zeiträume separat: Spieler/Spieler, Spieler/Referenz, Mannschaft/Mannschaft, Zeitraum/Zeitraum. Radar und Kategorienvergleich mit Prozentpunktdifferenz, Stichproben. Unterschiedliche Rollen mit Hinweis bei Gesamtperformance; inkompatible Bewertungsschemata nicht still vergleichen. Ranglisten nach Position und Aktionskategorie; mindestens 10 Aktionen je Kategorie.
### 11.6 Taktik
Rotation: Punktbilanz, Side-out (gewonnene Ballwechsel bei Gegneraufschlag / alle bei Gegneraufschlag), Breakpoint (gewonnene bei eigenem Aufschlag / alle bei eigenem Aufschlag), stärkste/schwächste Rotation, Serien, Stichprobe. Aufstellungsanalyse separat nach tatsächlicher Sechserkombination, Drilldown Rotation. Auszeiten/Wechsel: Leistung vor/nach Maßnahme, vorgeschlagen fünf Ballwechsel je Seite konfigurierbar, Überlappungen kennzeichnen, keine Kausalbehauptung. Detaillierte Ballwechselhistorie mit Spielstand, Aufstellung, Rotation, Aufschlag und zugeordneten Aktionen. Rally-Startkontext verwenden; fehlender Kontext aus Taktik ausschließen, nicht aus Spielerperformance. Rotationsvergleich über Spiele erst nach Definition vergleichbarer Anker.
### 11.7 Entwicklung
Team/Spieler, Zeit-/Spieltyp-/Metrik-/Aktions-/Rollenfilter. Einzelspiele und frei wählbare Trendlinie (z.B. 3/5/10 Spiele), gepoolte Rohaktionen. Regelbasierte Erkenntnisse letzte N vs vorherige N, Stichprobe, keine Kausalität. Athletische Messhistorie separat. Entwicklungsziele Start/Ist/Ziel/Datum, getrennt von Performance. Keine Heatmap ohne echte räumliche Daten.

## 12 Archiv und PDF
Virtuelle Ordner und chronologische Liste: Mannschaft→Saison→Liga/Pokal/Turniere/Freundschaft→Turnier→Spiele; saisonunabhängiger Zweig. iPad Ordnerbaum links, Spiele rechts; Suche, Filter, Mehrfachauswahl, Turnierübersicht. Spiel öffnet dieselben Analysen wie live. Metadaten/Zuordnung und Aktionen korrigierbar, betroffene Statistiken neu berechnen. Papierkorb/Wiederherstellung, Frist offen. Sync und Offlinecache. Fünf Berichtstypen: Spiel Mannschaft, Spiel Spieler, Turnier Mannschaft, Turnier Spieler (Einzelspiele und kumulierter Tagesverlauf), Saisonbericht. Individuelle Inhalte mit speicherbaren Vorlagen: Profil, Aktionen, Angriffsarten, Einzelspielergebnisse, kumuliert, Erkenntnisse, optional Athletik. Einzel-PDFs, gemeinsame PDF, ZIP; alle oder ausgewählte Spieler. Persönliche Berichte keine fremden personenbezogenen Details. Sammelberichte nur Verwaltungszugang. A4 Hochformat, weiß, Logo/Farben, Vektorcharts soweit möglich, Stichproben, saubere Seitenumbrüche, Dateiname Datum_Turnier_Spieler.pdf. Bei Bedarf generieren, keine dauerhafte PDF-Cloudspeicherung. Native Share-Funktion wenn unterstützt, sonst Download; keine automatische Versendung.

## 13 Zugriff und Freigaben
Keine Registrierung, keine klassischen persönlichen Konten, keine Apple-/Google-/E-Mail-Anmeldung. Geschützter Verwaltungsschlüssel pro Verein, individuelle temporäre Erfassercodes. Serverseitig begrenzte Sitzungen, Schlüssel niemals im Clientcode. Berichte für Mannschaft oder einzelnen Spieler per zufälligem nicht erratbarem Link, unbegrenzt bis Widerruf, kein PIN, automatisch aktualisiert, individuell ausgewählte Inhalte. Nur konkret freigegebener Bericht, keine Hauptnavigation/Schreibrechte, mobiloptimiert, PDF-Download. Linkverwaltung mit Widerruf; keine Suchmaschinenindexierung, keine Tokens in Logs/Referrern. Weitergabe des Links ermöglicht Zugriff; Widerruf kann bereits heruntergeladene Kopien nicht löschen. RLS und serverseitige Prüfung, strikte Vereinstrennung, Änderungsprotokoll, Datenschutzexport/-löschung. Offline-Rechteentzug erst bei Onlinekontakt durchsetzbar; Cache dann bereinigen. Keine personenbezogenen Daten oder Secrets in GitHub. Rechtsgrundlage und Jugenddatenschutz vor realem Betrieb klären.

## 14 Erweiterungen
Nur Architektur vorbereiten: Training/Übungsbibliothek, Court-Tracking/Heatmaps, Gegneranalyse/Scouting, KI-gestützte Trainingsplanung. Training getrennt von Spielperformance, spätere Übungen und Trainingsblöcke; räumliche Daten optional, nie aus Bewertungen erfinden; Scouting auf Gegnerstammdaten aufbauen; KI-Vorschläge nur unterstützend, keine externen personenbezogenen Daten ohne Freigabe. Manuelle, synchronisierte und automatische Videoanalyse vollständig ausgeschlossen, keine speziellen Tabellen/Schnittstellen. Athletik, Ziele und regelbasierte Erkenntnisse bleiben Kernumfang.

## 15 GitHub
main stabil, develop Test, feature/*, fix/*, hotfix/*. Separate Test-App, URL, Datenbank, lokaler Speicher/PWA-Identität; keine Testdaten in Produktion. SemVer, Version in Einstellungen, Tags und Release Notes, Rollback mit gesonderter Datenbankstrategie. Dokumentation bei jeder relevanten Änderung. GitHub Actions: TypeScript, ESLint, Unit, Statistik, DB/Rechte, Playwright, Build, Sicherheitsprüfung. Fehlgeschlagene Pflichtprüfung blockiert Release. Keine Live-Veröffentlichung ohne persönliche Freigabe. Siehe AGENTS.md.

## 16 Entwicklung und Qualität
11 Phasen gemäß ROADMAP.md selbstständig nacheinander, Prüfbericht je Phase, abschließender Design-Cleanup. Priorität Sicherheit/Korrektheit, Bediengeschwindigkeit, Analysequalität, Optik. Erste Live-Version erst nach vollständigem Kernumfang und persönlicher Freigabe. P0/P1 blockieren, P2/P3 nur ausdrücklich akzeptiert; fehlgeschlagene Pflichtprüfungen blockieren immer. Reale iPad/iPhone-PWA-Tests zusätzlich zu Browserautomation. Keine Platzhalter oder fiktiven Produktivdaten. Offene technische Entscheidungen dokumentieren, keine stillen Abweichungen. Siehe TEST-PLAN.md.
