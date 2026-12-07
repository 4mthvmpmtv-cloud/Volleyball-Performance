# Master-Checkliste

## Ergänzung V4.1 vom 07.12.2026

Die [Schlussabnahme-Checkliste](../testing/FINAL-ACCEPTANCE-CHECKLIST.md) ergänzt diese Anforderungsmatrix um konkrete Bedienwege. Je Phase fachliche IDs, automatisierte Ergebnisse und zugehörigen Prüfstand abgleichen. Persönliche Bewertungen bleiben bis zur Schlussabnahme offen.

## Laufende Freigabekriterien ab Phase 03

Je Phase den [V4.0-Nachweis](../development/ENTWICKLUNG-UND-ABNAHME.md) führen: geprüfter Commit, Anforderungsabdeckung, automatische Tests, unabhängige Stichprobe, simulierte Gerätebedingungen, tatsächliche Restrisiken, technischer Entscheid und kontrollierter Merge. Frühere offene persönliche Geräteprüfungen werden durch die zugehörigen automatisierten Fälle ersetzt. Der Status „bestanden“ setzt deren tatsächliche Ausführung voraus.

Laufzeitfix eddb502 auf PR #3. Die geschützte Vercel-Vorschau dpl_3BK99PWDMCCTNFvQ5GaiQCBFrj4Z ist READY. Interne HTTP-Prüfung am Branch-Alias: Startseite 200, /api/session und /api/roster ohne Gerätesitzung jeweils 401. Der bisherige Modulstartfehler ist damit behoben. Die HTTP-Prüfung mit autorisierten A/B-Gerätesitzungen steht noch aus.

## 05.12.2026 · Ausgeführte Infrastrukturfreigaben

- [x] Phase-02-Merge mit erhaltener Historie und grüner Merge-CI kontrolliert.
- [x] Testmigration 20261205162659 sowie RLS und Funktionsrechte nach Ausführung geprüft.
- [x] Mandanten A und B über die reguläre Datenbank-RPC mit separaten Gerätesitzungen lesen und schreiben, fremde Zuordnung ablehnen und alte Revision als Konflikt erkennen.
- [ ] Gleiche Pfade über die bereitgestellte Vercel-API bestätigen.
- [ ] Persönliche Geräteabnahme auf iPad und iPhone.

## 05.12.2026 · Unabhängige Prüfung P03-MV
- [x] Phase-03-Vorschau für den geprüften Implementierungscommit aa6743d im geschützten Testprojekt bereitgestellt.
- [x] Vorhandene CI-Nachweise am Commit und zwei aktive synthetische Vereinsfreigaben kontrolliert.
- [ ] Hosted-Endpunkt für Kader lesen/schreiben, Mandantentrennung und Revisionskonflikt auf der Test-Origin bestätigen. HTTP 500 beim Start der Funktion blockiert diese Prüfung.
- [ ] Additive Testmigration bestätigen und tatsächliche Registrierung, RLS und Funktionsrechte nach Ausführung prüfen.
- [ ] Physische Prüfung auf iPad und iPhone und persönliche Abnahme. [Geräteprotokoll](../reports/PHASE-03-GERAETETESTS.md).

VP-04-001 bis VP-04-007 bleiben bis zur jeweils erforderlichen Prüfung offen. Der turniergebundene Teil von VP-04-006 ist P11 zugeordnet.

## Endgültige persönliche Abnahme von Phase 02 · 05.12.2026

Der Projektinhaber hat Phase 02 auf Grundlage der V3.0-Abschlussprüfung zum Implementierungsstand `3c7781a` endgültig abgenommen. Für die Materialoptik gilt die vorläufige Akzeptanz bis zur verbindlichen Feinabstimmung in Phase 10 anhand des Designregelwerks V3.0 und der acht Originalreferenzen. Gerätespezifische Einzelbefunde wurden mit der Abnahme nicht gemeldet. Merge und Start von Phase 03 erfordern eine gesonderte Freigabe.

## Verbindliche Nachprüfung in Phase 10 · Liquid Glass V3.0

Der Projektinhaber hat das Dashboard persönlich begutachtet und die aktuelle Materialoptik für die weitere Entwicklung vorläufig akzeptiert. Die acht freigegebenen Originalreferenzen und das Designregelwerk V3.0 bleiben das verbindliche Endziel. Die abschließende optische Feinabstimmung ist Phase 10 zugeordnet. In Phase 02 sind nur funktionale, sicherheitsrelevante oder erhebliche Performanceprobleme Anlass für Nachbesserungen.

- [ ] Alle 17 Oberflächen gegen die acht Materialoriginale und die jeweils verfügbaren freigegebenen Screen-Originale vergleichen. Fehlende Einzelvorlagen und Grenzen des Vergleichs ausweisen.
- [ ] Materialwirkung, Hintergrundmotive, Ausschnitt und Unschärfe in Hell und Dunkel abstimmen.
- [ ] Lichtbrechung, Reflexionen, Transparenz und Tiefenwirkung anhand der Originale nachprüfen.
- [ ] Dezent, Ausgewogen und Intensiv auf identischem Motiv unterscheiden und die Konsistenz über alle 17 Oberflächen prüfen.
- [ ] Rendering und Navigation auf physischem iPhone und iPad messen; als Vergleich den dokumentierten Chromium-Verlauf 84,6 → 109,0 ms bei 1194×834 heranziehen.
- [ ] Abschließende Designoptimierung dokumentieren und zur persönlichen visuellen Abnahme vorlegen.

**Phase 02:** Material vorläufig akzeptiert. Persönliche Abnahme erteilt. Einzelbefunde zur physischen V3-Geräteprüfung sind nicht übermittelt.

## Persönliche Freigabe · 04.12.2026

Der Projektinhaber hat Phase 02 – Designsystem nach Vorlage der unabhängigen Qualitätskontrolle persönlich abgenommen. Geprüfter Implementierungsstand: `49f9534`. Für die sechs manuellen Prüfschritte wurden keine gerätebezogenen Einzelresultate gemeldet. PR #2 ist offen. Phase 03 benötigt eine eigene Freigabe.

## Phase 02 · Unabhängige Kontrolle am 04.12.2026

- [x] Implementierung, Referenzbestand, sechs Vergleichsbilder, CI und Testdeployment auf `49f9534` abgeglichen.
- [x] Technische Designsystemkriterien und Phase-01-Regression im geprüften Umfang belegt.
- [ ] Persönliche Prüfung der iPad- und iPhone-PWA einschließlich Glaswirkung, Bedienbarkeit und Leistung.
- [x] Persönliche Freigabe von Phase 02. [Prüfbericht](../reports/PHASE-02-REPORT.md)

## Persönliche Abnahme · 04.12.2026

Der Projektinhaber hat Phase 01 auf Grundlage des Abschlussberichts persönlich abgenommen. Der iPad-Systemhinweis beim Offline-Start ist als nicht blockierende Auffälligkeit akzeptiert. Die Ursachenuntersuchung bleibt offen. Phase 02 (Designsystem) ist freigegeben. Die persönliche Freigabe für Phase 03 steht aus.

## Abnahmevorbereitung am 03.12.2026

- [x] Zwei dauerhafte synthetische Testvereine samt aktiven Schlüsselverifiern im Testprojekt eingerichtet und die vereinsgebundenen RPCs in einer zurückgerollten Transaktion geprüft.
- [x] Manuelle N11-Prüfung einschließlich PWA-Update und Offline-Kaltstart auf iPhone und iPad. Nachweisverlust in Chrome am PC bestätigt.
- [x] Temporäre Prüffunktionen zurückgebaut, Produktionsbundle geprüft und beide Testvereine einschließlich aller zugehörigen Berechtigungen bereinigt.
- [x] Vollständige unabhängige gehostete HTTP-Prüfung einschließlich tatsächlicher Cookie-Header. [Prüfanleitung](../testing/PHASE-01-GERAETETESTS.md)

Die VP-IDs stammen aus der ursprünglichen Übergabe. Für den Arbeitsumfang gilt der [Spezifikationsindex](../spec/README.md). Ein Haken in einer Unteranforderung steht für den dort benannten Einzelbeleg. Der aktuelle Phasenbericht fasst unabhängige Nachprüfungen und offene Gates zusammen.

## Nachprüfung vom 03.12.2026

- [x] VP-15-002, Teilnachweis: private Branch-Vorschau, Startseite 200 und Session-API ohne Sitzung 401. [Prüfbericht](../reports/PHASE-01-REPORT.md)
- [x] VP-01-007b / VP-02-009b: vollständiger Sitzungslebenszyklus mit zwei synthetischen Vereinen über Vercel und Supabase.
- [x] N11 / VP-01-007a — Dauerhafte Gerätefreigabe und 24-Stunden-Sitzungen nach Freigabe implementiert. Lokale SQL- und REST-Tests einschließlich simuliertem Tag 31, Widerruf und Schlüsselrotation bestanden. [P01-N11](../development/tasks/P01-N11.md)
- [x] N11 / VP-01-007b / VP-02-009b — Gehosteten N11-Lebenszyklus über die geschützte Vercel-Testadresse und das bestätigte Supabase-Testprojekt unabhängig prüfen.
- [x] VP-16-005 · Physische PWA-Grundtests v0.1.0 am 03.12.2026: iPhone 7/7 und iPad 7/7. [Sieben Einzelbefunde je Gerät](../testing/PHASE-01-GERAETETESTS.md)
- [x] VP-16-005 · Weiterführende Geräteprüfung: dauerhafte Geräteautorisierung N11, Sitzungserneuerung und Einzelwiderruf.
- [ ] Nicht blockierende iPad-Auffälligkeit: Ursache des Systemhinweises beim Offline-Start prüfen.

## Historischer Steuerungsstand am Eingang des Masterauftrags

Ausgangscommit `3963386` auf `feature/phase-01-foundation`, [PR #1](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/1). Die Tabelle hält den Startbefund fest. Der [Phasenbericht](../reports/PHASE-01-REPORT.md) führt spätere Prüfungen und Änderungen fort.

| Anforderung | Einstufung | Beleg und offene Prüfung |
|---|---|---|
| Stack und Schichtentrennung (VP-01-001/002) | Implementiert | Vite/React/TypeScript, separates API-/Server-Modul, Dexie-Zugriff. Fachberechnungen folgen ab den vorgesehenen Fachphasen. |
| PWA/Offline-Sockel (VP-01-004, QA12 Teilumfang) | Automatisiert getestet | Transaktion/Rollback und Offline-Shell im bestehenden Testumfang. Vollspiel-Retry und Mehrgeräteabgleich stehen aus. |
| Vereinszugang (VP-01-007, N11/N12, QA14 Teilumfang) | Implementiert; lokale/CI-Teilprüfungen vorhanden | Server-RPC, Generationsprüfung und Widerruf. Das Bestehen einer 30-Tage-Sitzung deckt die dauerhaft widerrufbare Geräteautorisierung nur teilweise ab. |
| Datenbankgrenzen (VP-01-008, VP-02-009, QA14 Teilumfang) | Automatisiert getestet, Umfang lokale/CI-Datenbank | Drei RLS-Tabellen, Privilegien und Zwei-Vereins-Fälle. Hosted-Beleg separat im Phasenbericht. |
| Testhosting (VP-15-002, QA32 Teilumfang) | In Entwicklung | Vercel-Handler/Konfiguration vorhanden. Private Preview, eigener Origin und tatsächlicher Verweis auf die Testdatenbank benötigen einen Betriebsnachweis. |
| Geräteprüfung (VP-16-005) | Manuelle Geräteprüfung ausstehend | Reales iPad quer und iPhone hochkant mit OS, Browser, Commit und Ergebnis protokollieren. |
| Phase 02 und Fachfunktionen | Nicht begonnen im aktuellen Auftrag | 17 iPad-Designfreigaben als Referenzen registriert. Produktivfreigabe separat. |

**Statusmodell:** Nicht begonnen → In Entwicklung → Implementiert → Automatisiert getestet → Technisch abgeschlossen → Vollständig abgenommen. „Manuelle Geräteprüfung ausstehend“ kann parallel zum technischen Stand gelten. „Technisch abgeschlossen“ erfordert Nachweise für die vereinbarten technischen Gates; „Vollständig abgenommen“ erfordert zusätzlich die persönliche Abnahme.

## Implementierungsstand Phase 01 (01.12.2026)
Die großen Anforderungsgruppen bleiben offen, bis alle Unteranforderungen geprüft sind. Teilfortschritte: React/TypeScript/Vite/PWA-Projekt, IndexedDB-Transaktion, statische Offline-App-Shell, envabhängige App-/DB-Kennung, serverseitig gesperrter SQL-Sockel sowie CI-Workflow angelegt. Zwei lokale Datenbanktests, Lint, TypeScript-Build und npm-Audit bestanden.

- [x] VP-01-001a — Grundprojekt React/TypeScript 5.9/Vite erstellt; übrige in VP-01-001 genannte Bibliotheken im Lockfile installiert. Fachfunktionen dieser Bibliotheken noch offen.
- [x] VP-01-002a — `src/core/database` als getrennte Datengrenze angelegt; UI greift nicht direkt auf Datenbanktabellen zu. Domain-Schicht muss mit Fachmodellen erweitert werden.
- [x] VP-01-004a — PWA-App-Shell und lokale Dexie-Transaktion eingerichtet; atomarer Schreib-/Rollbacktest bestanden. Vollständige Offline-Spielabläufe sind offen.
- [x] VP-01-005a — Repository enthält keine Projektschlüssel, Spieler- oder Spieldaten; Environment-Dateien mit Credentials sind ignoriert.
- [x] VP-15-001a — `develop` und `feature/phase-01-foundation` angelegt; `main` blieb unverändert. Weitere `fix/*`/`hotfix/*` werden bei Bedarf angelegt.
- [x] VP-15-005a — GitHub Actions für Lint, Unit-Tests, Test-Build, Playwright-E2E und npm-Audit angelegt und auf Commit `8e80ea59703ad03ee7e4b8ac5517a79dae2eae18` vollständig erfolgreich ausgeführt.
- [x] VP-01-007a — Same-Origin-Sitzungs-API mit persistentem Cookie, Gerätesperre und serverseitiger Vereinsprüfung implementiert und gegen lokales PostgREST/PostgreSQL verifiziert.
- [x] VP-01-008a / VP-02-009a — Migrationen und Rechte für die drei vorhandenen Tabellen auf frischem PostgreSQL geprüft. Direkte anonyme und authentifizierte REST-Lese- und Schreibversuche wurden abgewiesen.
- [x] VP-01-004b — Test-PWA in automatisiertem Chromium ohne Netz wieder geöffnet. API-Navigation und API-Antworten bleiben außerhalb des Service-Worker-Caches.
- [ ] VP-01-007b / VP-02-009b — Sitzungs-API, Migration und Host-Rechte im isolierten Supabase-Testprojekt und auf Vercel verifizieren.
- [ ] VP-15-002 — Getrennte Test-App, HTTPS-URL, Datenbankprojekt und Origins/PWA-Scope auf der Zielinfrastruktur nachweisen.
- [ ] VP-16-005 — Reale iPad-/iPhone-PWA-Tests durchführen. [Gerätetests](../testing/PHASE-01-GERAETETESTS.md)



## 01 Systemarchitektur
- [ ] VP-01-001 — React, TypeScript, Vite, PWA, Tailwind mit eigenem Liquid-Glass-System, Lucide, Zustand, IndexedDB/Dexie, Supabase PostgreSQL/Realtime/Storage soweit erforderlich, Recharts, React PDF, Vitest und Playwright.
- [ ] VP-01-002 — Featurebasierte modulare Architektur, getrennte UI-, Domain- und Datenebenen.
- [ ] VP-01-003 — Ereignisbasierte Erfassung; zentrale Statistikfunktionen, unveränderte Rohereignisse und nachvollziehbare Korrekturen.
- [ ] VP-01-004 — Offline-first von Anfang an.
- [ ] VP-01-005 — Keine personenbezogenen Daten in GitHub.
- [ ] VP-01-006 — Kein fest codierter Verein.
- [ ] VP-01-007 — Geschützter Vereinszugang statt persönlicher Konten; serverseitige Zugriffskontrolle.
- [ ] VP-01-008 — Siehe ARCHITECTURE.md.

## 02 Datenmodell
- [ ] VP-02-001 — Organisationen, Mannschaften, Saisons, Spieler, Kaderzuordnungen, Messhistorie, Gegner, Turniere, Spiele, Spielkader, Sätze, Aufstellungen, Ballwechsel, Ereignisse, Bewertungsschemata, Erfasserslots, Geräte-Sitzungen, Berichtsfreigaben, Änderungsprotokoll.
- [ ] VP-02-002 — Spieler-ID dauerhaft unabhängig von Nummer, Mannschaft und Saison.
- [ ] VP-02-003 — Mehrere Mannschaften und Positionen möglich.
- [ ] VP-02-004 — Turnier optionaler Container für normale Spiele, auch saisonunabhängig.
- [ ] VP-02-005 — Historische Spielkader und Aufstellungen erhalten.
- [ ] VP-02-006 — Gegnerkader optional.
- [ ] VP-02-007 — Rohereignisse mit Spieler, Aktion, Bewertung, Satz, Spielstand, Rotation, Ballwechsel, Erfasser, Zeit und eindeutiger ID; fehlender Kontext explizit.
- [ ] VP-02-008 — Keine persönlichen Accounts oder Videotabellen.
- [ ] VP-02-009 — Siehe DATABASE.md.

## 03 Design und Navigation

Phase-02-Nachweise auf der geschützten Designvorschau

- [x] VP-03-001, VP-03-008 im geprüften Systemumfang — Hell/Dunkel/Automatik, drei Glasintensitäten, gespeicherter Vereinsakzent und geprüfte Kontraste für Text, Fokus und Auswahl.
- [x] VP-03-002, VP-03-004 im Vorschauumfang — fünf Ziele, iPad-Seitenleiste, iPhone-Bottom-Navigation, Dashboard-/Analysegeometrie auf vier Viewports, geprüfte Touchziele ab 44 CSS-px bei 320/390 px.
- [x] VP-03-003, VP-03-005 im Layoutumfang — Ein-/Ausstieg der Fokusansicht, Dialogfokus und abgeschaltete Dialoganimation per OS oder Geräteeinstellung.

Persönliche Geräteabnahme und fachliche Integration sind weiterhin Teil der jeweiligen Gesamtanforderung. [Nachweise und Geräteanleitung](../reports/PHASE-02-REPORT.md)

- [ ] VP-03-001 — Apple Liquid Glass, clean, hell/dunkel/automatisch, Vereinsakzent konfigurierbar, semantische Bewertungsfarben unabhängig davon.
- [ ] VP-03-002 — Dashboard, Spiele, Analysen, Team, Einstellungen. iPad Querformat primär mit Sidebar, iPhone Hochformat mit schwebender Bottom-Navigation, Desktop responsive.
- [ ] VP-03-003 — Live-Erfassung im Fokusmodus, iPad ohne Scrollen, iPhone vollständig erfassbar.
- [ ] VP-03-004 — Mindestens 44 CSS-px Touchziele; möglichst ein bis zwei Interaktionen.
- [ ] VP-03-005 — Kompakte Dialoge statt kompletter Einstellungsseite, kurze abschaltbare Animationen, Undo und Syncstatus sichtbar.
- [ ] VP-03-006 — Deutsch zuerst, Lokalisierung vorbereiten.
- [ ] VP-03-007 — Keine leeren Zukunftsreiter.
- [ ] VP-03-008 — Siehe DESIGN-SYSTEM.md.

## 04 Mannschaften und Spieler

Der Phase-03-Bericht ordnet die lokalen Nachweise zu Mannschaft und Saison, stabiler Profil-ID, Athletik, CSV-Vorschau und Vereinsgrenzen zu. Gastspieler bleiben an das Turniermodul gebunden. Gehostete Prüfung und Geräteabnahme stehen aus. [Phase-03-Nachweise](../reports/PHASE-03-REPORT.md)
- [ ] VP-04-001 — Mehrere Vereine/Mannschaften, zentraler Wechsel, Kader je Saison, aktive/inaktive Spieler, Suche, historische Profile archivieren statt unbedacht löschen; Datenschutzlöschung gesondert.
- [ ] VP-04-002 — Vor-/Nachname, optional Anzeigename, Nummer, Bild, regelrelevante Geschlechtskategorie, Haupt-/Nebenpositionen AA, MB, DIA, Z, L, UNI.
- [ ] VP-04-003 — Tatsächliche Rolle spielbezogen; Libero optional.
- [ ] VP-04-004 — Messhistorie mit Datum: Größe, Gewicht, Standreichhöhe, Angriffs-/Blockreichhöhe, daraus Sprunghöhen.
- [ ] VP-04-005 — Gegnername erforderlich, Club/Liga/Logo/Notizen/Kader optional.
- [ ] VP-04-006 — CSV-Import/-Export, Saisonübernahme, Gastspieler, kontrolliertes Zusammenführen von Duplikaten.
- [ ] VP-04-007 — Keine Spieleraccounts.

## 05 Spiel und Turnier
- [ ] VP-05-001 — Kompakte Einrichtung in drei Schritten: Spieldaten, Kader, Aufstellung.
- [ ] VP-05-002 — Wiederverwendbare Regeln: Best-of-3/5, feste Satzanzahl, Zeitspiele, Satzpunkte, Tiebreak, Mindestabstand, Punktelimit, Libero optional, automatische/manuelle Rotation, Wechselregeln.
- [ ] VP-05-003 — Systeme 5-1, 4-2, 6-2, frei.
- [ ] VP-05-004 — Turnier als gemeinsame Gruppe mit optionalen Phasen, kein vollständiger Turnierbaum erforderlich.
- [ ] VP-05-005 — Schnellstart übernimmt Kader/Regeln und vorherige Startaufstellung; Gegner und erster Aufschlag wählen.
- [ ] VP-05-006 — Aufstellung per Tap/Drag.
- [ ] VP-05-007 — Neuer Satz im kompakten Dialog: vorherige Satzstartaufstellung als Standard, letzte Rotation optional, ersten Aufschlag wählen.
- [ ] VP-05-008 — Spiel/Satz abschließen, kontrolliert rückgängig machen, automatisch speichern und fortsetzen.
- [ ] VP-05-009 — Abgeschlossene und abgebrochene Spiele archivieren; kein Pin-Symbol bei Einrichtung.

## 06 Live-Erfassung
- [ ] VP-06-001 — Punktestand oben, eigenes Spielfeld links, Bewertungsmatrix rechts, keine Scrollpflicht auf iPad.
- [ ] VP-06-002 — Spieler wählen, Aktion/Bewertung direkt tippen; Auswahl bleibt aktiv.
- [ ] VP-06-003 — Manuelle Punkte standardmäßig, optional automatische Punkte bei eindeutig entscheidenden Aktionen nur im Solobetrieb.
- [ ] VP-06-004 — Ballwechsel-ID, Rotation bei Side-out, taktische Rolle getrennt von Rotationsposition.
- [ ] VP-06-005 — Feldpositionen vorne P4/P3/P2, hinten P5/P6/P1; Rotation P2→P1→P6→P5→P4→P3→P2.
- [ ] VP-06-006 — Wechsel mit Namen und Nummer, separate Libero-Wechsel, Auszeiten, Spiel-/Satzzeit, Notizen, Punktkorrektur, Undo, nachträgliche Korrektur.
- [ ] VP-06-007 — Schnell-/Detail-/verteilter Modus mit demselben Datenmodell.
- [ ] VP-06-008 — Mixed-Regel konfigurierbar (z.B. mindestens zwei Frauen), Mindestzahl Frauen/Männer, blockieren/warnen/aus; Prüfung bei Start, Wechsel, Libero, Satzwechsel, Korrektur; Mehrfachwechsel als resultierende Aufstellung validieren.
- [ ] VP-06-009 — Optional Haptik.
- [ ] VP-06-010 — Keine Bewertung nicht erfasster Aktionen.

## 07 Bewertungsmatrix
- [ ] VP-07-001 — 15 sichtbare Buttons, 21 Bewertungen.
- [ ] VP-07-002 — Drei Spalten von schlecht nach gut, Farbverlauf, keine Platzhalter.
- [ ] VP-07-003 — Keine separate Feldabwehr: alles Annahme.
- [ ] VP-07-004 — Kein Freeball.
- [ ] VP-07-005 —  Aktion  /  Links  /  Mitte  /  Rechts 
- [ ] VP-07-006 —  Aufschlag  /  Fehler  /  Gut  /  Sehr Gut (2× Ass) 
- [ ] VP-07-007 —  Block  /  Fehler  /  Gut  /  Sehr Gut (2× Killblock) 
- [ ] VP-07-008 —  Annahme  /  Fehler  /  Schlecht  /  Gut (2× Perfekt) 
- [ ] VP-07-009 —  Zuspiel  /  Fehler  /  Schlecht  /  Gut (2× Perfekt) 
- [ ] VP-07-010 —  Angriff  /  Fehler (2× Geblockt)  /  Schlecht  /  Gut (2× Perfekt) 
- [ ] VP-07-011 — Aufschlag: Fehler direkter Verlust; Gut gültig, Gegner kann aufbauen; Sehr Gut schränkt Gegner stark ein; Ass direkter Punkt.
- [ ] VP-07-012 — Block: Fehler direkter Verlust; Gut spielbarer Blockkontakt; Sehr Gut kontrollierter Kontakt mit eigenem Vorteil; Killblock direkter Punkt.
- [ ] VP-07-013 — Annahme: Fehler direkter Verlust; Schlecht Aufbau stark eingeschränkt; Gut kontrollierter Angriff möglich; Perfekt alle Angriffsoptionen.
- [ ] VP-07-014 — Zuspiel: Fehler direkter Verlust; Schlecht Angriff eingeschränkt; Gut kontrollierter Angriff; Perfekt optimal für Angreifer.
- [ ] VP-07-015 — Angriff: Fehler Netz/Aus/eigener Regelverstoß; Geblockt direkter Verlust durch Gegnerblock; Schlecht Gegner erhält günstigen Gegenangriff; Gut Druck, Ball bleibt im Spiel; Perfekt direkter Punkt inkl.
- [ ] VP-07-016 — Blockout.
- [ ] VP-07-017 — Optionale Angriffsart vorwählen: Starker Angriff, Lob, PowerTip, BlockOut; nach Angriff verbrauchen/zurücksetzen, keine Annahme eines Standardtyps.
- [ ] VP-07-018 — Ausklappbare Legende aller Bewertungen.
- [ ] VP-07-019 — Doppeltipp zunächst 300 ms (Gerätetest): erster Tap sofort lokal erfasst, zweiter gleicher Spieler/Button wandelt dasselbe Ereignis um; kein zweites Ereignis, Auswahlwechsel beendet Fenster.
- [ ] VP-07-020 — Automatische Punkte/Rotation atomar mit Umwandlung und Undo.
- [ ] VP-07-021 — Kein Doppeltipp-Zoom.
- [ ] VP-07-022 — Undo letztes berechtigtes fachliches Ereignis unabhängig aktueller Auswahl; Auswahl/Legende keine Ereignisse, Auswahl bleibt.

## 08 Statistik
- [ ] VP-08-001 — Bewertungspunkte Aufschlag/Block: Fehler 0, Gut 50, Sehr Gut 75, Ass/Killblock 100.
- [ ] VP-08-002 — Annahme/Zuspiel/Angriff: Fehler 0, Schlecht 25, Gut 75, Perfekt 100; Geblockt 0 separat.
- [ ] VP-08-003 — Kategorieperformance = Summe Punkte / Anzahl erfasster Aktionen.
- [ ] VP-08-004 — Keine künstliche Untergrenze.
- [ ] VP-08-005 — Ohne Aktionen kein Wert.
- [ ] VP-08-006 — Positivquote = Gut oder besser / alle Aktionen.
- [ ] VP-08-007 — Direkte Punktquote = direkte Punkte / alle Aktionen; Effizienz = (direkte Punkte − direkte Verluste)/alle Aktionen, kann negativ sein.
- [ ] VP-08-008 — Nur fachlich sinnvolle Kennzahlen pro Kategorie.
- [ ] VP-08-009 — Gute Aktionen können Durchschnitt senken, wenn er vorher höher war; keine Schönrechnung.
- [ ] VP-08-010 —  Rolle  /  Aufschlag  /  Block  /  Annahme  /  Zuspiel  /  Angriff 
- [ ] VP-08-011 —  AA  /  15  /  10  /  35  /  5  /  35 
- [ ] VP-08-012 —  MB  /  15  /  40  /  10  /  5  /  30 
- [ ] VP-08-013 —  DIA  /  15  /  25  /  10  /  5  /  45 
- [ ] VP-08-014 —  Z  /  15  /  10  /  10  /  60  /  5 
- [ ] VP-08-015 —  L  /  0  /  0  /  80  /  20  /  0 
- [ ] VP-08-016 — Gesamtperformance positionsabhängig; fehlende Kategorien auslassen und positive Gewichte renormalisieren.
- [ ] VP-08-017 — Mannschaft: je 20 % pro Kategorie, Rohaktionen je Kategorie poolen, fehlende Kategorien renormalisieren.
- [ ] VP-08-018 — Keine Mittelung fertiger Spiel-/Spielerprozente bei Turnieren.
- [ ] VP-08-019 — Rolle aus Spielkontext; UNI und Mehrrollenaggregation noch zu entscheiden.
- [ ] VP-08-020 — Aussagekraft: 0 kein Wert, 1–4 sehr gering, 5–9 gering, 10–19 mittel, ab 20 erhöht; heuristisch, nicht statistisch validiert.
- [ ] VP-08-021 — Rangliste Kategorie mindestens 10 Aktionen, geringere Mengen separat.
- [ ] VP-08-022 — Kumulierte Tagesentwicklung aus Rohereignissen.

## 09 Mehrgerätebetrieb
- [ ] VP-09-001 — Solo oder 2–4 gleichzeitige Erfasser, Beobachter nur freigegebene Sicht.
- [ ] VP-09-002 — Aufgaben nach Aktion und optional Spieler; jedes Spieler×Aktions-Paar höchstens einem Slot zuweisen.
- [ ] VP-09-003 — Nicht zugewiesene Felder ausblenden.
- [ ] VP-09-004 — Ein Hauptcontroller für Punkte, Rotation, Wechsel, Satz-/Spielabschluss; übertragbar.
- [ ] VP-09-005 — Erfasser Undo eigener Aktionen, Hauptcontroller korrigiert alle.
- [ ] VP-09-006 — Automatische Punkte im verteilten Modus aus.
- [ ] VP-09-007 — Individueller spielgebundener Code je Slot, nicht person-/gerätegebunden, per QR/Link/Code teilbar, widerrufbar/regenerierbar, endet mit Spielabschluss.
- [ ] VP-09-008 — Aufgabenänderung behält Code.
- [ ] VP-09-009 — Beitritt jederzeit nach Freigabe, atomare Rechtevergabe, aktueller Spielstand und Statistik.
- [ ] VP-09-010 — Gerätewechsel mit gleichem Code nach Bestätigung, nur ein aktives Schreibgerät pro Slot; altes Onlinegerät sperren, Offlinegerät erst bei Kontakt, ungesyncte Daten nicht automatisch übertragbar.
- [ ] VP-09-011 — Keine automatische Neuvergabe bei Verbindungsverlust.
- [ ] VP-09-012 — Slot, Gerätekennung und optional bekannte Person protokollieren.
- [ ] VP-09-013 — Netzwerkduplikate idempotent, menschliche Doppelerfassung nicht automatisch löschen.
- [ ] VP-09-014 — Solo starten, erweitern, solo beenden.

## 10 Offline und Sync
- [ ] VP-10-001 — Nach initialer Bereitstellung offline Spiele/Turniere erstellen, erfassen, korrigieren, abschließen, analysieren, PDFs erzeugen und gecachtes Archiv öffnen.
- [ ] VP-10-002 — Jede Aktion lokal transaktional speichern, dann Outbox/Supabase; UI wartet nicht auf Netzwerk.
- [ ] VP-10-003 — Status synchron/offline/synchronisiert gerade/Fehler plus ausstehende Anzahl, nicht blockierend.
- [ ] VP-10-004 — Kein neuer Gerätebeitritt oder geräteübergreifender Live-Sync ohne Netz.
- [ ] VP-10-005 — Offline-Notmodus für Erfasser: gesamten Spielkader auswählbar, veraltete Aufstellung markieren, unklaren Satz/Rotation/Ballwechsel kennzeichnen.
- [ ] VP-10-006 — Bewertungen erhalten, unklarer taktischer Kontext nicht erraten; manuell klären.
- [ ] VP-10-007 — Konflikte, späte Ereignisse nach Abschluss und Aufgabenüberschneidungen durch Hauptcontroller prüfen.
- [ ] VP-10-008 — Idempotente IDs, Offline-Undo synchronisieren, Neustart/Update-Wiederherstellung.
- [ ] VP-10-009 — Cloud stellt nur synchronisierte Daten wieder her.
- [ ] VP-10-010 — JSON-Vollbackup und Restore, autorisiertes Statistikarchiv lokal cachen; Speicherlöschung/Geräteverlust bleibt Risiko.
- [ ] VP-10-011 — Keine automatische Löschung ähnlicher Ereignisse.

## 11 Dashboard und Analysen
### 11.1 Dashboard
- [ ] VP-11-001 — Standardmodule Teamperformance, Siegquote, Spielanzahl, Ballkontakte, Leistungsentwicklung, Mannschaftsleistung, letzte Spiele, Schnellstart.
- [ ] VP-11-002 — Optional Rangliste, Rotationsbilanz, Leistungserkenntnisse, aktuelles Turnier.
- [ ] VP-11-003 — Frei verschiebbar/skalierbar, je Geräteklasse lokal bzw. zugangsbezogen speichern; gemeinsamer Zeitraumfilter mit individuellen Ausnahmen.
- [ ] VP-11-004 — Standard iPad ohne Scrollen.
- [ ] VP-11-005 — Schnellstart kontextabhängig: neues Spiel/Turnier/Archiv, nächstes Turnierspiel/Übersicht, laufendes Spiel prominent fortsetzen.
- [ ] VP-11-006 — Modul öffnet Details.
### 11.2 Analysegrundlage
- [ ] VP-11-007 — Übersicht, Spieler, Vergleich, Taktik, Entwicklung.
- [ ] VP-11-008 — Filter über Reiter erhalten: Spiel, Satz, Turnier, Saison, freie Spielauswahl, Mannschaft/Spieler.
- [ ] VP-11-009 — Gleiche Analyse live und Archiv; live aktualisieren.
- [ ] VP-11-010 — Chartdetails per Tap, Stichprobe anzeigen, fehlend nicht 0, einzelne Charts als Bild exportierbar, PDF respektiert Filter.
### 11.3 Mannschaft
- [ ] VP-11-011 — Festes Layout: KPIs Teamperformance, Positivquote, Ballkontakte, Ergebnis; Radar als einziges Leistungsprofil, Referenzen frei auswählbar; Bewertungsverteilung (Angriff fünf Kategorien), Satz-/Spielverlauf.
- [ ] VP-11-012 — Keine zusätzliche Statistikmatrix, Detailzahlen per Chart.
- [ ] VP-11-013 — Einzelner Satz innerhalb Satz, Spiel je Satz, Turnier je Spiel, Saison chronologisch, freie Auswahl Vergleich.
### 11.4 Spieler
- [ ] VP-11-014 — Festes Layout: Identität, Rolle, Stichprobe, positionsgewichtete Gesamtperformance; Radar ungewichtete Kategorien, Referenzen eigene frühere Leistung, Mannschafts- und Positionsdurchschnitt.
- [ ] VP-11-015 — Aktionsdetails mit Anzahl, Performance, Positivquote, Fehler und sinnvollen Punkt-/Effizienzkennzahlen; Bewertungsverteilung.
- [ ] VP-11-016 — Angriffsarten mit Performance und Punktquote plus Anzahl; unbekannter Typ separat.
- [ ] VP-11-017 — Verlauf Einzelspiele und kumuliert.
- [ ] VP-11-018 — Keine zusätzliche Matrix.
### 11.5 Vergleich
- [ ] VP-11-019 — Genau zwei Objekte, Zeiträume separat: Spieler/Spieler, Spieler/Referenz, Mannschaft/Mannschaft, Zeitraum/Zeitraum.
- [ ] VP-11-020 — Radar und Kategorienvergleich mit Prozentpunktdifferenz, Stichproben.
- [ ] VP-11-021 — Unterschiedliche Rollen mit Hinweis bei Gesamtperformance; inkompatible Bewertungsschemata nicht still vergleichen.
- [ ] VP-11-022 — Ranglisten nach Position und Aktionskategorie; mindestens 10 Aktionen je Kategorie.
### 11.6 Taktik
- [ ] VP-11-023 — Rotation: Punktbilanz, Side-out (gewonnene Ballwechsel bei Gegneraufschlag / alle bei Gegneraufschlag), Breakpoint (gewonnene bei eigenem Aufschlag / alle bei eigenem Aufschlag), stärkste/schwächste Rotation, Serien, Stichprobe.
- [ ] VP-11-024 — Aufstellungsanalyse separat nach tatsächlicher Sechserkombination, Drilldown Rotation.
- [ ] VP-11-025 — Auszeiten/Wechsel: Leistung vor/nach Maßnahme, vorgeschlagen fünf Ballwechsel je Seite konfigurierbar, Überlappungen kennzeichnen, keine Kausalbehauptung.
- [ ] VP-11-026 — Detaillierte Ballwechselhistorie mit Spielstand, Aufstellung, Rotation, Aufschlag und zugeordneten Aktionen.
- [ ] VP-11-027 — Rally-Startkontext verwenden; fehlender Kontext aus Taktik ausschließen, nicht aus Spielerperformance.
- [ ] VP-11-028 — Rotationsvergleich über Spiele erst nach Definition vergleichbarer Anker.
### 11.7 Entwicklung
- [ ] VP-11-029 — Team/Spieler, Zeit-/Spieltyp-/Metrik-/Aktions-/Rollenfilter.
- [ ] VP-11-030 — Einzelspiele und frei wählbare Trendlinie (z.B. 3/5/10 Spiele), gepoolte Rohaktionen.
- [ ] VP-11-031 — Regelbasierte Erkenntnisse letzte N vs vorherige N, Stichprobe, keine Kausalität.
- [ ] VP-11-032 — Athletische Messhistorie separat.
- [ ] VP-11-033 — Entwicklungsziele Start/Ist/Ziel/Datum, getrennt von Performance.
- [ ] VP-11-034 — Keine Heatmap ohne echte räumliche Daten.

## 12 Archiv und PDF
- [ ] VP-12-001 — Virtuelle Ordner und chronologische Liste: Mannschaft→Saison→Liga/Pokal/Turniere/Freundschaft→Turnier→Spiele; saisonunabhängiger Zweig. iPad Ordnerbaum links, Spiele rechts; Suche, Filter, Mehrfachauswahl, Turnierübersicht.
- [ ] VP-12-002 — Spiel öffnet dieselben Analysen wie live.
- [ ] VP-12-003 — Metadaten/Zuordnung und Aktionen korrigierbar, betroffene Statistiken neu berechnen.
- [ ] VP-12-004 — Papierkorb/Wiederherstellung, Frist offen.
- [ ] VP-12-005 — Sync und Offlinecache.
- [ ] VP-12-006 — Fünf Berichtstypen: Spiel Mannschaft, Spiel Spieler, Turnier Mannschaft, Turnier Spieler (Einzelspiele und kumulierter Tagesverlauf), Saisonbericht.
- [ ] VP-12-007 — Individuelle Inhalte mit speicherbaren Vorlagen: Profil, Aktionen, Angriffsarten, Einzelspielergebnisse, kumuliert, Erkenntnisse, optional Athletik.
- [ ] VP-12-008 — Einzel-PDFs, gemeinsame PDF, ZIP; alle oder ausgewählte Spieler.
- [ ] VP-12-009 — Persönliche Berichte keine fremden personenbezogenen Details.
- [ ] VP-12-010 — Sammelberichte nur Verwaltungszugang.
- [ ] VP-12-011 — A4 Hochformat, weiß, Logo/Farben, Vektorcharts soweit möglich, Stichproben, saubere Seitenumbrüche, Dateiname Datum_Turnier_Spieler.pdf.
- [ ] VP-12-012 — Bei Bedarf generieren, keine dauerhafte PDF-Cloudspeicherung.
- [ ] VP-12-013 — Native Share-Funktion wenn unterstützt, sonst Download; keine automatische Versendung.

## 13 Zugriff und Freigaben
- [ ] VP-13-001 — Keine Registrierung, keine klassischen persönlichen Konten, keine Apple-/Google-/E-Mail-Anmeldung.
- [ ] VP-13-002 — Geschützter Verwaltungsschlüssel pro Verein, individuelle temporäre Erfassercodes.
- [ ] VP-13-003 — Serverseitig begrenzte Sitzungen, Schlüssel niemals im Clientcode.
- [ ] VP-13-004 — Berichte für Mannschaft oder einzelnen Spieler per zufälligem nicht erratbarem Link, unbegrenzt bis Widerruf, kein PIN, automatisch aktualisiert, individuell ausgewählte Inhalte.
- [ ] VP-13-005 — Nur konkret freigegebener Bericht, keine Hauptnavigation/Schreibrechte, mobiloptimiert, PDF-Download.
- [ ] VP-13-006 — Linkverwaltung mit Widerruf; keine Suchmaschinenindexierung, keine Tokens in Logs/Referrern.
- [ ] VP-13-007 — Weitergabe des Links ermöglicht Zugriff; Widerruf kann bereits heruntergeladene Kopien nicht löschen.
- [ ] VP-13-008 — RLS und serverseitige Prüfung, strikte Vereinstrennung, Änderungsprotokoll, Datenschutzexport/-löschung.
- [ ] VP-13-009 — Offline-Rechteentzug erst bei Onlinekontakt durchsetzbar; Cache dann bereinigen.
- [ ] VP-13-010 — Keine personenbezogenen Daten oder Secrets in GitHub.
- [ ] VP-13-011 — Rechtsgrundlage und Jugenddatenschutz vor realem Betrieb klären.

## 14 Erweiterungen
- [ ] VP-14-001 — Nur Architektur vorbereiten: Training/Übungsbibliothek, Court-Tracking/Heatmaps, Gegneranalyse/Scouting, KI-gestützte Trainingsplanung.
- [ ] VP-14-002 — Training getrennt von Spielperformance, spätere Übungen und Trainingsblöcke; räumliche Daten optional, nie aus Bewertungen erfinden; Scouting auf Gegnerstammdaten aufbauen; KI-Vorschläge nur unterstützend, keine externen personenbezogenen Daten ohne Freigabe.
- [ ] VP-14-003 — Manuelle, synchronisierte und automatische Videoanalyse vollständig ausgeschlossen, keine speziellen Tabellen/Schnittstellen.
- [ ] VP-14-004 — Athletik, Ziele und regelbasierte Erkenntnisse bleiben Kernumfang.

## 15 GitHub
- [ ] VP-15-001 — main stabil, develop Test, feature/*, fix/*, hotfix/*.
- [ ] VP-15-002 — Separate Test-App, URL, Datenbank, lokaler Speicher/PWA-Identität; keine Testdaten in Produktion.
- [ ] VP-15-003 — SemVer, Version in Einstellungen, Tags und Release Notes, Rollback mit gesonderter Datenbankstrategie.
- [ ] VP-15-004 — Dokumentation bei jeder relevanten Änderung.
- [ ] VP-15-005 — GitHub Actions: TypeScript, ESLint, Unit, Statistik, DB/Rechte, Playwright, Build, Sicherheitsprüfung.
- [ ] VP-15-006 — Fehlgeschlagene Pflichtprüfung blockiert Release.
- [ ] VP-15-007 — Keine Live-Veröffentlichung ohne persönliche Freigabe.
- [ ] VP-15-008 — Siehe AGENTS.md.

## 16 Entwicklung und Qualität
- [ ] VP-16-001 — 11 Phasen gemäß ROADMAP.md selbstständig nacheinander, Prüfbericht je Phase, abschließender Design-Cleanup.
- [ ] VP-16-002 — Priorität Sicherheit/Korrektheit, Bediengeschwindigkeit, Analysequalität, Optik.
- [ ] VP-16-003 — Erste Live-Version erst nach vollständigem Kernumfang und persönlicher Freigabe.
- [ ] VP-16-004 — P0/P1 blockieren, P2/P3 nur ausdrücklich akzeptiert; fehlgeschlagene Pflichtprüfungen blockieren immer.
- [x] VP-16-005 — Reale iPad/iPhone-PWA-Tests zusätzlich zu Browserautomation.
- [ ] VP-16-006 — Keine Platzhalter oder fiktiven Produktivdaten.
- [ ] VP-16-007 — Offene technische Entscheidungen dokumentieren, keine stillen Abweichungen.
- [ ] VP-16-008 — Siehe TEST-PLAN.md.
