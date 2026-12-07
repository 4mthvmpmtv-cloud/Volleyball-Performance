# Checkpoint · V5.1 Rapid Release

Stand 07.12.2026, ca. 18:45.

- **Branch:** `develop`, Merge-Commit `eadbd43` (PR #7). `main` unverändert.
- **Testadresse:** https://volleyball-performance-test-git-develop-volleyball-performance.vercel.app (Vercel-Zugang erforderlich).
- **Fertig:** Pakete 1–4, CI grün, Testverein „Testverein Abnahme“ im Supabase-Testprojekt (Schlüssel nur persönlich übergeben, nicht im Repository).
- **Datenbank:** Migration `20261207165034_club_records` eingespielt; Security Advisor nur INFO (RLS ohne Policy, beabsichtigt).

## Offen

1. Gerätefreigabe und Spielablauf auf der veröffentlichten Test-App prüfen (Teil der Schlussabnahme). Belegt am 07.12.: Startseite 200, `/api/records` ohne Sitzung 401, Ausführungsrechte der Datenbankfunktionen nur für `service_role`.
2. Persönliche Schlussabnahme auf iPad und iPhone nach `docs/testing/ABNAHME-V1.md`.
3. Design mit den freigegebenen Referenzen vergleichen (neue Spiel-Oberflächen wurden nicht einzeln gegen die 17 Entwürfe geprüft).
4. Freigabe nach `main` erst nach der Schlussabnahme.
