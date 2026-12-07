# Verbindliche Agentenanweisungen

## Ergänzung V4.1 vom 07.12.2026

GPT Work übergibt Codex-Arbeitspakete direkt und kontrolliert den tatsächlichen PR-Diff, das Deployment und die Nachweise je Anforderung. Die einzige reguläre persönliche Abnahme folgt auf Phase 11. Bei jeder Übergabe die [zentrale Schlussabnahme-Checkliste](docs/testing/FINAL-ACCEPTANCE-CHECKLIST.md) und den [Abnahmeprozess](docs/development/ENTWICKLUNG-UND-ABNAHME.md) beachten.

Ab 06.12.2026 gilt der [Entwicklungs- und Abnahmeprozess V4.0](docs/development/ENTWICKLUNG-UND-ABNAHME.md). GPT Work entscheidet über Zwischenabnahmen, Merge nach develop und Folgestart. Codex entwickelt und testet. Frühere persönliche Zwischenfreigaben und Geräteprüfungen sind als historische Vorgaben zu lesen.

Vor der Arbeit README, [Übergabe](docs/handover/CODEX_HANDOVER.md), Master-Spezifikation und Checkliste, Architektur, Datenmodell, Designsystem, Roadmap, Entscheidungen, Projektstatus, Phasenbericht und Testplan lesen. Die letzte ausdrückliche Freigabe des Projektinhabers hat Vorrang. Bestehende Änderungen zuerst inventarisieren.

- Jede Phase im zugehörigen Feature-Branch bearbeiten und den Pull Request auf `develop` führen. Kleine, thematisch getrennte Commits verwenden. `main` ist für persönlich freigegebene Versionen reserviert. In diesem Auftrag bleiben Änderungen und Merges auf `main` gesperrt. Phase 02 setzt die ausdrückliche Abnahme von Phase 01 voraus.
- Anforderungen und freigegebene Bewertungslogik nur nach ausdrücklicher Zustimmung ändern. Nur konkret dokumentierte, freigegebene Oberflächen implementieren. Bestehende Architektur erhalten und grundlegende Änderungen zur Freigabe vorlegen.
- Test und Produktion bei Domains, Projekten, Sitzungen, Daten und PWA trennen. Keine Veröffentlichung, kostenpflichtigen Dienste oder destruktiven Datenbankänderungen ohne Freigabe. Keine Secrets oder personenbezogenen Daten in GitHub, Browser-Bundles oder Testnachweise übernehmen.
- Änderungen, Entscheidungen, Checklistenstatus, Fehler, Ursachen und offene Arbeiten im Repository dokumentieren. Pro Phase den geprüften Commit, Anforderungen, Befehle, tatsächliche Testergebnisse, offene Fehler und nächste Schritte berichten. Browserautomation und echte Gerätetests getrennt ausweisen. Reproduzierbare Nachweise beifügen, soweit möglich.
- Fehlgeschlagene oder ausstehende Pflichtprüfungen und P0/P1-Fehler blockieren die Abnahme. P2/P3-Abweichungen brauchen eine ausdrückliche Ausnahme. Fehlende Zugänge konkret benennen und verfügbare lokale Arbeit fortsetzen.

- Vor Änderungen an der Liquid-Glass-Materialwirkung alle acht [freigegebenen Originalbilder](docs/design/references/liquid-glass-v3/README.md) visuell mit der aktuellen iPhone- und iPad-Vorschau vergleichen. Das [Designregelwerk V3.0](docs/design/DESIGN-SYSTEM.md#liquid-glass-v30--verbindliche-materialreferenz) ist dafür verbindlich. Für Layout und Funktion bleiben die 17 Oberflächenfreigaben maßgeblich.

## Verantwortlichkeiten

GPT Work führt die Anforderungen und Aufträge, koordiniert Migrationen ausschließlich im bestätigten Testprojekt, überprüft den tatsächlichen Diff und führt die unabhängige Qualitätsprüfung. Codex verantwortet Code, Migrationen, automatisierte Tests und technische Dokumentation im beauftragten Umfang. Nur ein Bearbeiter darf gleichzeitig denselben Code ändern. Bei einem unerwarteten Remote-Commit zuerst den Diff prüfen und die Arbeitspakete abgleichen.

Die Aufträge für Phase 01 stehen unter [docs/development/tasks](docs/development/tasks/). Alle 17 iPad-Freigaben gelten als Gestaltungsgrundlage. Simulierte Gerätetests und physische Restrisiken getrennt ausweisen. Sicherheitsentscheidungen, Bewertungsänderungen, Kosten und Freigaben des Produktivbetriebs durch den Projektinhaber entscheiden lassen.
