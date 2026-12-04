# Codex – Übergabe- und Implementierungsregeln

Diese Datei ist eine Arbeitsanweisung für einen späteren **ausdrücklich erteilten** Entwicklungsauftrag. Die Erstellung dieses ZIP ist keine Erlaubnis, Code zu ändern, zu pushen oder zu veröffentlichen.

## Pflichtlektüre
`README.md`, `docs/17-IPAD-APPROVALS.md`, `docs/18-CHANGELOG-RESOLUTIONS.md`, `docs/19-OPEN-TECHNICAL-REQUIREMENTS.md`, betroffene Fachmodule und `screens/`, `docs/15-ACCEPTANCE-TESTS.md`. Das historische V1.0-ZIP ist ausschließlich Archiv.

## Startauftrag (nach Freigabe)
1. Repository `https://github.com/4mthvmpmtv-cloud/Volleyball-Performance` lesen; Branches/PR/CI, README/AGENTS, bestehende Migrationen, Env-Konventionen, Test-Deployment prüfen. Keine Zugangsdaten aus früherem Chat verwenden. Befund mit Commit-IDs und Teststatus dokumentieren.
2. V2.0-Dokumentation als neue kanonische Referenz in vorhandene Doku einordnen; keine existierenden Projektdateien ungeprüft überschreiben. Widersprüche anhand 18 lösen, nicht nach Geschmack. Fehlende Original-Screenshots dokumentieren.
3. Phase 01 zuerst abschließen oder tatsächliche Abnahme nachweisen. Nur beauftragte Phase durchführen; keine Neuanlage bereits funktionierender Architektur. Offene fachliche Entscheidungen Txx vor abhängiger Implementierung bestätigen lassen.
4. Feature-Branch und PR nach develop, getrennte Testumgebung. Keine Änderungen an main oder produktiver Datenbank, kein Produktivdeploy ohne ausdrückliche Freigabe. Secrets nicht im Repo oder Client, keine echten Spieler-/Vereinsdaten in Tests.
5. Gemeinsame Komponenten/Design-Tokens, einheitliche Domain- und Berechnungsbibliothek, kein duplizierter Statistikcode. Barrierearme semantische Controls; keine Fake-Funktionen. Keine Festlegung von unbekannten Regel-/Formelparametern aus Beispielcode. Fehlende Daten explizit anzeigen.
6. Lint, Typprüfung, Unit/Integration/Build/E2E/Audit; reale iPad/iPhone-Prüfungen als manuelle Gates. CI allein ist keine Geräteabnahme. Fehler nicht verstecken. Versions-/Migrationstests und sichere negative Zugriffstests.

## Empfohlene technische Modulgrenzen (keine erzwungenen Pfade)
- UI: AppShell, Navigation, GlassCard, GlassDialog, Scoreboard, Court, PlayerMarker, RatingControl, charts, report preview, settings.
- Domain: club/team/season/player, match/sets/rules, event reducer/rotation/undo, tracking, statistics, tournament/archive, athletics, training/animation, reports, authorization/sync.
- Infrastructure: IndexedDB transactions/outbox, Supabase API + RLS, auth tokens, server validation, realtime, migrations, storage, deployment.
- Tests: deterministische Fixtures, domain unit, sync/permissions integration, E2E; keine produktive Daten.

## Phasenbericht (verpflichtend)
- Phase / Auftrag / Branch / Commit / PR / Test-URL (nur falls verifiziert)
- umgesetzte Sxx/Fach-IDs/Txx; geänderte Dateien; Entscheidungen und Abweichungen mit Begründung
- QAxx: bestanden / fehlgeschlagen / nicht geprüft, genaue Ausführung/Evidenz
- offene Blocker, Sicherheitsrisiken, technische Schuld, manuelle Geräteprüfung
- nächste Entscheidung/Freigabe benötigt; keine automatische Übernahme nach main.

## Stop-Kriterien
Fehlende Rechte oder Testumgebung, unklare Fachregel mit Einfluss auf Spielpunkte/Statistiken, Datenverlust, unzureichende Isolation, rote Pflicht-CI, nicht durchführbare Pflichtprüfung oder wesentliche Abweichung von freigegebenem Screen: als Blocker ausweisen. Keine Produktivfreigabe vortäuschen. Technische Möglichkeiten anbieten, aber nicht ohne Zustimmung eine neue Fachregel erfinden.
