# P03-MV · Phase 03 Mannschaftsverwaltung

Persönliche Startfreigabe am 05.12.2026. GPT Work führt Auftrag und unabhängige Abnahme. Codex übernimmt Implementierung und automatisierte Tests.

## Arbeitsstand und Quellen

Auf feature/phase-03-team-management arbeiten. Ausgangspunkt ist der abgenommene Phase-02-Stand b5a6ed687ddebdd9ef0c771a828348d84886dac0 (Implementierung 3c7781a). PR #2 ist bei Auftragsanlage offen. Änderungen dieser Phase ab b5a6ed6 prüfen. Den Phase-03-PR auf develop richten und die Abhängigkeit von #2 im PR ausweisen. Keine Zusammenführung ausführen.

Vor dem ersten Codecommit AGENTS.md und die dort verlinkten Grundlagen, docs/spec/README.md, docs/requirements/MASTER-PROMPT.md, docs/requirements/MASTER-CHECKLIST.md und docs/development/ROADMAP.md lesen. S12 Mannschaftsverwaltung und S13 Spielerprofil/Athletik im V2-Bestand sowie docs/design/DESIGN-SYSTEM.md anwenden. Die acht V3-Materialreferenzen gelten weiter. Fehlende Bildvorlagen einzeln dokumentieren. Vorhandene Komponenten, Datenmodelle, Migrationen, Gerätezugang und Tests mit den Anforderungen abgleichen und wiederverwenden.

## Lieferumfang und Abnahmekriterien

| Paket | Anforderungen | Nachweis am normalen Bedienweg |
|---|---|---|
| Vereine, Teams und Saisons | VP-04-001, VP-02-001 anteilig | Berechtigten Vereinskontext und Mannschaft wechseln, Saison wählen, Kader suchen und nach aktiv/inaktiv unterscheiden. Wechsel zeigt ausschließlich den gewählten Bestand. |
| Profile und Zuordnungen | VP-04-002/003/007, VP-02-002/003/005 | Vor- und Nachname, optionale Felder, regelrelevante Geschlechtskategorie und Haupt-/Nebenpositionen gemäß Spezifikation. Spieler-ID bleibt bei Nummern-, Mannschafts- und Saisonwechsel stabil. Mehrfachzuordnung und Archivierung erhalten Historie. Spielbezogene Rolle und optionalen Libero im Datenmodell respektieren. |
| Athletik | VP-04-004 | Datierte Größe, Gewicht, Standreichhöhe, Angriffs- und Blockreichhöhe erfassen. Beide Sprunghöhen aus der jeweils zugehörigen Reichhöhe abzüglich Standreichhöhe ableiten. Zeitreihe nach Neustart erhalten. Fehlende Messwerte als fehlend darstellen. |
| Gegner | VP-04-005, VP-02-006 | Gegner mit Namen allein anlegen und wiederfinden. Verein, Liga, Logo, Notizen und Kader optional ergänzen. |
| Kaderpflege | VP-04-006 | CSV exportieren und importieren, fehlerhafte Eingaben verständlich melden und Teilkorruption ausschließen. Kader in Folgesaison übernehmen und ursprüngliche Zuordnungen erhalten. Duplikate kontrolliert zusammenführen und Referenzen erhalten. Gastspielerregeln mit exakter Fundstelle belegen. Bei offener Entscheidung ausschließlich den betroffenen Teil zurückstellen. |

Bestehende Dexie-Transaktionen, Offline-Persistenz, sichere Session-API und Mandantentrennung verwenden. Datenzugriffe für autorisierten Vereinskontext serverseitig prüfen. Migrationen bei Bedarf additiv und mit Upgrade-Nachweis entwickeln. Für gehostete Änderungen koordiniert GPT Work das bestehende Testprojekt. Keine realen Spielerprofile in Testdaten, Screenshots oder Logs. Keine Spieleraccounts, Spiel-/Turniereinrichtung, Statistikmodule, allgemeine Synchronisationsimplementierung oder Materialüberarbeitung vorziehen.

## Prüfung und Übergabe

Codex prüft Import/Export-Rundlauf einschließlich Sonderzeichen und ungültiger Zeilen, stabile IDs, historische Zuordnungen nach Übernahme und Zusammenführung, Messhistorie und Fehlerfälle. Integrationstests mit synthetischen Vereinen A/B belegen Vereinsgrenzen beim Lesen und Schreiben, inklusive Import und Zusammenführen. Offline-Neustart und Persistenz über die Oberfläche prüfen. Playwright deckt Kernabläufe auf iPad-Querformat und iPhone-Hochformat ab. Desktop, Touch, Kontraste, Themewechsel, PWA und bestehende Autorisierung regressionsprüfen. Vorhandene CI für Lint, Typprüfung, Unit-/Integrationstests, Browser, Builds und DB-Prüfungen nutzen. Manuelle Geräteprüfung mit Handlungsfolge und Sollwert pro Schritt vorbereiten.

Erwartete Übergabe: Feature-Commits und Entwurfs-PR, geschützte Testvorschau, Anforderungsmatrix mit Quellen, Diff, CI-Links zum exakten SHA, tatsächliche Testergebnisse, bekannte Abweichungen und offene Geräteprüfungen. Projektstatus, Master-Checkliste, betroffene Architektur-/Datenbankdokumentation, Changelog und Phase-03-Bericht aktualisieren. Nur vollständig belegte Teilanforderungen abhaken. GPT Work prüft unabhängig vor persönlicher Abnahme. Änderungen an main, produktive Veröffentlichungen und kostenpflichtige Infrastruktur sind ausgeschlossen.
