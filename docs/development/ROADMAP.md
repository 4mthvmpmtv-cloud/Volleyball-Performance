# Roadmap v1.0.0
Phasen selbstständig sequenziell, Prüfbericht nach jeder Phase. Stand 29.11.2026: Phase 01 teilweise umgesetzt; Abnahme wegen fehlendem Supabase-Testprojekt, Hosting und blockiertem Browserdownload offen. Abnahme: zugehörige Checklist-IDs umgesetzt, Pflichtprüfungen grün, keine Regression, Dokumentation aktualisiert, Test-App bereitgestellt soweit Infrastruktur vorhanden. Keine Live-Freigabe vor Phase 11 und persönlicher Zustimmung.

| Phase | Lieferumfang | Abnahme |
|---|---|---|
| 01 | Repo und Dokumentation übernommen; Stack, PWA, lokale Dexie-Transaktion, gesperrte DB-Migration und CI-Grundlage umgesetzt. Vereinszugang, Migrationstest und Testumgebung blockiert. | Lokale Prüfungen grün; Cloud-RLS, Testdeployment und Browserprüfung fehlen — Phase offen |
| 02 | Designsystem, Navigation, responsive Shell | Light/Dark, Touch, iPad/iPhone/Desktop |
| 03 | Vereine, Teams, Kader, Saisons, Gegner, Messwerte | Historie, CSV, Duplikate, Gastspieler |
| 04 | Spiele, Turniere, Regeln, Aufstellung | Setup, Schnellstart, Mixed, Satzwechsel |
| 05 | Live, Matrix, Doppeltipp, Score, Rotation, Undo | Test A und relevante E-Fälle |
| 06 | Offline, Sync, Slots, Gerätewechsel | Tests C/D, Zugriffsschutz |
| 07 | Statistik und Taktikberechnungen | unabhängige Referenzrechnungen, Randfälle |
| 08 | Dashboard, Analysen, Vergleich, Entwicklung | Filter, Layout, gleiche Ergebnisse aller Ansichten |
| 09 | Archiv, PDF, Links | Test B, Link-/Export-Sicherheit |
| 10 | Design-Cleanup, Performance | Zielwerte und reale Geräte prüfen |
| 11 | Gesamttest, Fehlerbehebung, Freigabe | alle Pflichtprüfungen, keine P0/P1, persönliche Freigabe |

Zukunft nur vorbereiten: Training, Court-Tracking, Scouting, KI-Trainingsplanung. Keine Videoanalyse.
