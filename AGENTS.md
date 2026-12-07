# Verbindliche Agentenanweisungen

Vor der Arbeit README, [Übergabe](docs/handover/CODEX_HANDOVER.md), Master-Spezifikation und Checkliste, Architektur, Datenmodell, Designsystem, Roadmap, Entscheidungen, Projektstatus, Phasenbericht und Testplan lesen. Die letzte ausdrückliche Freigabe des Projektinhabers hat Vorrang. Bestehende Änderungen zuerst inventarisieren.

- Jede Phase im zugehörigen Feature-Branch bearbeiten und den Pull Request auf `develop` führen. Kleine, thematisch getrennte Commits verwenden. `main` ist für persönlich freigegebene Versionen reserviert. In diesem Auftrag bleiben Änderungen und Merges auf `main` gesperrt. Zwischenabnahmen erfolgen durch GPT Work gemäß V4.0/V4.1.
- Anforderungen und freigegebene Bewertungslogik nur nach ausdrücklicher Zustimmung ändern. Nur konkret dokumentierte, freigegebene Oberflächen implementieren. Bestehende Architektur erhalten und grundlegende Änderungen zur Freigabe vorlegen.
- Test und Produktion bei Domains, Projekten, Sitzungen, Daten und PWA trennen. Keine Veröffentlichung, kostenpflichtigen Dienste oder destruktiven Datenbankänderungen ohne Freigabe. Keine Secrets oder personenbezogenen Daten in GitHub, Browser-Bundles oder Testnachweise übernehmen.
- Änderungen, Entscheidungen, Checklistenstatus, Fehler, Ursachen und offene Arbeiten im Repository dokumentieren. Pro Phase den geprüften Commit, Anforderungen, Befehle, tatsächliche Testergebnisse, offene Fehler und nächste Schritte berichten. Browserautomation und echte Gerätetests getrennt ausweisen. Reproduzierbare Nachweise beifügen, soweit möglich.
- Fehlgeschlagene oder ausstehende Pflichtprüfungen und P0/P1-Fehler blockieren die Abnahme. P2/P3-Abweichungen brauchen eine ausdrückliche Ausnahme. Fehlende Zugänge konkret benennen und verfügbare lokale Arbeit fortsetzen.

- Vor Änderungen an der Liquid-Glass-Materialwirkung alle acht [freigegebenen Originalbilder](docs/design/references/liquid-glass-v3/README.md) visuell mit der aktuellen iPhone- und iPad-Vorschau vergleichen. Das [Designregelwerk V3.0](docs/design/DESIGN-SYSTEM.md#liquid-glass-v30--verbindliche-materialreferenz) ist dafür verbindlich. Für Layout und Funktion bleiben die 17 Oberflächenfreigaben maßgeblich.

## Verantwortlichkeiten

GPT Work führt die Anforderungen und Aufträge, koordiniert Migrationen ausschließlich im bestätigten Testprojekt, überprüft den tatsächlichen Diff und führt die unabhängige Qualitätsprüfung. Codex verantwortet Code, Migrationen, automatisierte Tests und technische Dokumentation im beauftragten Umfang. Nur ein Bearbeiter darf gleichzeitig denselben Code ändern. Bei einem unerwarteten Remote-Commit zuerst den Diff prüfen und die Arbeitspakete abgleichen.

Die Aufträge für Phase 01 stehen unter [docs/development/tasks](docs/development/tasks/). Alle 17 iPad-Freigaben gelten als Gestaltungsgrundlage. Physische iPad-/iPhone-Abnahmen getrennt vom technischen Status führen und für die persönliche Schlussabnahme dokumentieren. Sicherheitsentscheidungen, Bewertungsänderungen, Kosten und Freigaben des Produktivbetriebs durch den Projektinhaber entscheiden lassen.

## V4.1 – Autonome Fertigstellung
Work nimmt Phasen unabhängig ab und integriert nach develop, Codex implementiert und testet. Keine persönliche Zwischenabnahme. Auftragsstatus und Checkpoints in GitHub dokumentieren (Issue #4). Nach Phase 11 Schlussabnahme-Checkliste mit Soll-Ergebnissen, Testnachweisen und offenen physischen Tests bereitstellen. Keine kostenpflichtige Aktivierung ohne ausdrückliche Zustimmung; main bleibt gesperrt.

## V5.1 – Rapid Release (07.12.2026)
Der Projektinhaber hat Entwicklung, Qualitätssicherung und Integration nach develop an Claude übertragen. GPT Work und Codex arbeiten nicht parallel. main bleibt bis zur persönlichen Schlussabnahme gesperrt. Stand: [Checkpoint](docs/development/CHECKPOINT.md).
