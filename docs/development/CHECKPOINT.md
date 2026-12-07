# Checkpoint · V5.1 Rapid Release

Stand 07.12.2026, abends.

- **Branch:** `feature/v1-rapid-release` (lokal, noch nicht auf GitHub). Letzter Commit: `git log -1`.
- **Fertig (Pakete 1–4 im Code):** Spieleinrichtung, Turniere, Live-Erfassung, Wiederaufnahme, Archiv, Analyse, Dashboard, PDF, geschütztes Cloud-Archiv, Testdaten.
- **Datenbank:** Migration `20261207165034_club_records` in Supabase-Testprojekt eingespielt; Security Advisor nur INFO (RLS ohne Policy, beabsichtigt).
- **Blockade:** Kein Schreibzugriff auf GitHub. Dadurch weder CI noch Vercel-Build noch Testadresse.

## Letzte Prüfungen (lokal, ohne `npm ci`)

Ersatzaufbau mit esbuild, TypeScript 6 und Ersatzmodulen für Dexie, Icons, Service Worker; PostgreSQL 16 statt PostgREST. **Kein** Ersatz für die CI.

- 11 Unit-Tests Spiel-Logik und PDF: bestanden.
- Migrationen und Berechtigungstests inklusive Mandantentrennung: bestanden.
- `e2e/match-operation.spec.ts` (Spiel, 21 Bewertungen, Wiederaufnahme, Turnier, PDF, Papierkorb, zweites Gerät, fremder Verein): bestanden.
- Vorhandene Tests Anmeldung, Kader, Layout: bestanden bis auf Artefakte des Ersatzaufbaus (Manifest fehlt, Rundung der Cookie-Laufzeit). Bildvergleiche nicht aussagekräftig.
- Nicht gelaufen: ESLint, Vite-Build, Vitest, TypeScript 5.9 mit echten Typen, npm audit, WebKit.

## Nächste Schritte

1. GitHub-Zugang, dann `git push -u origin feature/v1-rapid-release`, PR nach `develop`.
2. CI grün bekommen (voraussichtlich Lint, Typen, Bildvergleiche der Navigation).
3. Vercel-Vorschau: `APP_ORIGIN` für den Branch setzen, „Ignored Build Step“ prüfen.
4. Testverein und Zugangsschlüssel im Testprojekt anlegen (Schlüssel nur persönlich übergeben).
5. Testadresse in `docs/testing/ABNAHME-V1.md` eintragen, PDF neu erzeugen.
6. Nach `develop` mergen. `main` bleibt bis zur Schlussabnahme unverändert.
