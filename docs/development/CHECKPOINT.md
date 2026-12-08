# Checkpoint · Version 1.0.0-rc.4

Stand 08.12.2026.

- **Auftrag:** rc.4 plus Ergänzung (Spielerauswahl, Entfernen-Bestätigung, Einzelspielerperformance mit Leistungsringen).
- **Branch:** `feature/rc4-teil2` → `develop`. `main` unverändert.
- **Testadresse:** https://volleyball-performance-test-git-develop-volleyball-performance.vercel.app (Vercel-Zugang erforderlich).
- **Fertig:** alle Punkte inklusive Tests (Code-Stand `e62b4d0`). Migration `20261208222617` in der Testdatenbank angewendet.
- **Letzte Tests:** `docs/testing/PRUEFBERICHT-RC4.md`.

## Offen

1. Persönliche Abnahme auf iPad und iPhone (`ABNAHME-RC4.md`).
2. Entscheidung, ob eigene Hintergrundbilder hochgeladen werden sollen (bisher nicht vorhanden).
3. Branch `chore/rc2-snapshots` löschen.
4. Das Repository ist öffentlich; die Hintergrundmotive sind damit öffentlich sichtbar. Entscheidung des Projektinhabers.
5. Freigabe nach `main` erst nach der Abnahme.
6. WebKit-Live-Test: vereinzelte Zeitüberschreitung beobachten (Abschnittsmarken im Protokoll).

## Hinweise für die Entwicklung

- Karten nie zusätzlich mit `backdrop-filter` im Randring versehen: halbiert im Prüfrechner die Bildrate beim Scrollen.
- Referenzbilder lassen sich nur in der CI-Umgebung erneuern.
