# Entwicklungsplan & offene Entscheidungen

**Bezug:** A–P · Designregelwerk V2.0

## Vorgehen (Vorschlag, noch nicht als Implementierungsauftrag freigegeben)
| Phase | Inhalt | Abnahme vor Folgephase |
|---|---|---|
| 01 | Vorhandenes Grundgerüst prüfen: PWA, lokale DB, Supabase-Testprojekt, getrennte Test-URL, CI | Tatsächlicher Repo-Stand, CI und echte Gerätetests |
| 02 | Designsystem, Navigation, Layouts | iPad-Entwürfe bereits freigegeben; iPhone/Desktop-Detailentwürfe und Kontrast/Touch prüfen |
| 03 | Vereine, Mannschaften, Spieler, Kader, Gegner, Regelvorlagen | Stammdaten, Saisons, Berechtigungsgrundlage |
| 04 | Spieleinrichtung, Spielzustand, Live, Rotation, Tracking, lokale Persistenz | Vollständiges Fünf-Satz-Spiel inkl. Offline/Undo |
| 05 | Mehrerfasser, Gerätefreigabe, Cloud-Sync | Rollen-/Konflikt-/Retry-Tests |
| 06 | Performance-Engine und Analyse | Mathematische Unit-Tests, Vergleichbarkeit |
| 07 | Turniere, Archiv, Korrekturen | Geräteübergreifende Archivprüfung |
| 08 | PDF und Freigaben | Dateitest, Teilen, sichere Links |
| 09 | Athletik und Training inkl. Animationseditor | Messvorlagen, separater Trainingsumfang |
| 10 | QA, Feinschliff und Release | Vollständige Regression, Datenschutz-/Restore-Prüfung |

Vor Implementierung vorhandene Branches/PR/CI und Abnahmestatus prüfen. Keine neue Grundlage bauen, wenn Phase 01 bereits passt. Phasen einzeln auf Feature-Branch, Tests und PR; develop als Integrationszweig, main erst nach Freigabe. Keine Veröffentlichung auf produktive Umgebung ohne ausdrückliche Freigabe. Keine eigenständigen fachlichen oder wesentlichen Designentscheidungen durch Codex; Abweichung mit betroffener ID, Begründung und Testnachweis vorlegen.

## Abnahmestand und Branch-Gates
Phase 01 wurde laut früherem Bericht auf `feature/phase-01-foundation` begonnen (React/Vite/PWA, Dexie, Supabase-Migration, CI, PR #1). Dieser Stand wurde für V2.0 nicht live geprüft; Benutzer meldete Einrichtung eines Supabase-Testprojekts. Nicht behaupten, dass es verbunden, abgenommen oder produktionsreif ist. Vor Codeänderungen tatsächlichen Branch-/PR-/CI-Stand, Env-Konfiguration, Test-URL und Testdatenbank prüfen. Keine echten Schlüssel aus früheren Chats übernehmen. Kein neues Repository, keine Neuimplementierung vorhandener Arbeit ohne Befund.

1. Paket als Dokumentationsänderung einbringen, bestehende README und AGENTS.md nicht ungeprüft überschreiben. Altes Regelwerk ausdrücklich als historisch markieren.
2. Pro Phase zuerst Ist-Analyse, Abgleich mit Sxx/Txx/QAxx, Umsetzungsplan und Blocker; fachliche offene Fragen rechtzeitig entscheiden lassen. Rein technische Details dürfen als Vorschlag implementiert und dokumentiert werden, sofern sie keine freigegebenen Regeln ändern.
3. Feature-Branch, kleine überprüfbare Commits, PR nach develop; CI und separate Test-App. Keine produktive Datenbank oder Veröffentlichung ohne persönliche Freigabe. Kein Merge nach main ohne ausdrückliche Freigabe.
4. Jede Phase mit reproduzierbaren Testnachweisen, Commit, Screenshots der betroffenen Oberflächen, Test-URL sofern tatsächlich vorhanden und Status bestanden/fehlgeschlagen/nicht geprüft abschließen. Erst dann nächste Phase gemäß Freigabe.

## Abhängigkeiten
S01/06/07/08/09/10/11/15 hängen an einer gemeinsamen Performance-Engine und gültigen Rohereignissen. S03/04/05 hängen an Regelvorlagen, gültigem Spielzustand und lokaler Persistenz. S17 und das Backend-Rechtemodell müssen vor Mehrgeräte-Schreibzugriff wirksam sein. S14 empfiehlt nur freigegebene Übungen auf Grundlage realer Spieldaten. PDF-/Archivzugriffe erst nach Rechteprüfung. Mobile und Desktop-Detailentwürfe stehen aus; keine nicht freigegebene visuelle Neuinterpretation.

## Offene Anforderungen
Verbindliches Register `19-OPEN-TECHNICAL-REQUIREMENTS.md`; IDs T01–T27 entsprechen der Abschlusszusammenfassung vom 01.12.2026. Historische T-IDs in V1.0 hatten andere Bedeutungen, siehe 18. QA-Sollfälle in 15. Eine technische Priorität ist keine Umsetzungsfreigabe.
