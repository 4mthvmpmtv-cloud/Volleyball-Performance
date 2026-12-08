# Checkpoint · Version 1.0.0-rc.4

Stand 08.12.2026.

- **Auftrag:** Spielerperformance korrigieren, scharfe Satzanzeige, stärkeres Liquid Glass, Hintergrundbilder außerhalb der Live-Erfassung.
- **Branch:** `feature/rc4` → `develop` (PR #11). `main` unverändert.
- **Testadresse:** https://volleyball-performance-test-git-develop-volleyball-performance.vercel.app (Vercel-Zugang erforderlich).
- **Fertig:** alle vier Punkte inklusive Tests (Code-Stand `a8f4f0e`). Keine Datenbankmigration.
- **Letzte Tests:** siehe `docs/testing/ABNAHME-RC4.md`.

## Offen

1. Persönliche Abnahme auf iPad und iPhone (`ABNAHME-RC4.md`).
2. Entscheidung, ob eigene Hintergrundbilder hochgeladen werden sollen (bisher nicht vorhanden).
3. Branch `chore/rc2-snapshots` löschen.
4. Das Repository ist öffentlich; die Hintergrundmotive sind damit öffentlich sichtbar. Entscheidung des Projektinhabers.
5. Freigabe nach `main` erst nach der Abnahme.

## Hinweise für die Entwicklung

- Karten nie zusätzlich mit `backdrop-filter` im Randring versehen: halbiert im Prüfrechner die Bildrate beim Scrollen.
- Referenzbilder lassen sich nur in der CI-Umgebung erneuern.
