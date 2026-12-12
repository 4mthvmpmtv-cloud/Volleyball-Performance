# Checkpoint · Version 1.0.0-rc.6

Stand 11.12.2026.

- **Auftrag:** rc.6 (visuelle Feinabstimmung: Glas, Ringe, Live-Spiel; kein Redesign).
- **Branch:** `feature/rc6` → `develop`. `main` unverändert.
- **Fertig:** Umsetzung, lokale Tests, Vorher/Nachher, Prüfbericht, Abnahme.
- **Letzte Tests:** `docs/testing/PRUEFBERICHT-RC6.md`.

## Offen

1. CI auf dem Pull Request, Referenzbilder in der CI erneuern, Zusammenführen nach `develop` (Freigabe des Projektinhabers).
2. Persönliche Abnahme auf iPad und iPhone (`ABNAHME-RC6.md`).
3. Freigabe nach `main` erst nach der Abnahme.
4. Vorheriger Stand rc.5 siehe Git-Verlauf dieser Datei.

## Hinweise für die Entwicklung

- Karten nie mit `backdrop-filter` versehen; Transparenz über Alphawerte. Verschachtelte Karten bleiben nur leicht getönt und ohne Schatten.
- Referenzbilder lassen sich nur in der CI-Umgebung erneuern (Hilfs-Workflow auf einem Hilfsbranch, danach löschen).
