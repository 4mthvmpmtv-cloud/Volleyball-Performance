# Checkpoint · Version 1.0.0-rc.5

Stand 09.12.2026.

- **Auftrag:** rc.5 (transparenteres Glas, Vereinszugang in den Einstellungen, Hintergrund je Bereich, Hintergrund im Live-Spiel).
- **Branch:** `feature/rc5` → `develop` (Pull Request #15). `main` unverändert.
- **Testadresse:** https://volleyball-performance-test-git-develop-volleyball-performance.vercel.app (Vercel-Zugang erforderlich); aktualisiert sich nach dem Zusammenführen nach `develop`.
- **Fertig:** alle Punkte inklusive Tests; CI grün (Code-Stand `b4578c3`).
- **Letzte Tests:** `docs/testing/PRUEFBERICHT-RC5.md`.

## Offen

1. Zusammenführen von #15 nach `develop` (Freigabe des Projektinhabers).
2. Persönliche Abnahme auf iPad und iPhone (`ABNAHME-RC5.md`).
3. Branch `chore/rc2-snapshots` löschen.
4. Das Repository ist öffentlich; die Hintergrundmotive sind damit öffentlich sichtbar. Eigene Bilder hochladen gibt es nicht; Entscheidung des Projektinhabers.
5. Freigabe nach `main` erst nach der Abnahme.
6. WebKit-Live-Test: vereinzelte Zeitüberschreitung im Spielaufbau und eine zeitabhängige Rotationsprüfung beobachten (Ursache offen; Abschnittsmarken im Protokoll).

## Hinweise für die Entwicklung

- Karten nie mit `backdrop-filter` versehen (halbiert die Bildrate beim Scrollen); Transparenz über Alphawerte.
- Referenzbilder lassen sich nur in der CI-Umgebung erneuern (Hilfs-Workflow auf einem Hilfsbranch, danach löschen).
- Der Vereinszugang liegt in den Einstellungen (`ClubAccess`); Bereiche ohne Freigabe zeigen `AccessNotice`.
