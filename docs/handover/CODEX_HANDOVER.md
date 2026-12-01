# Codex-Übergabe

**Stand 01.12.2026 · Phase 01 in Arbeit · Abnahme ausstehend**

Diese Datei wurde bei der Übernahme angelegt. Eine frühere Datei unter diesem Pfad war in keinem der vorhandenen Git-Branches oder Commits enthalten. Der frühere Projektimport nennt das ursprüngliche ZIP-Übergabepaket. [Ursprünglicher Startauftrag](../../GPT-WORK-STARTPROMPT.md)

## Ausgangspunkt und Arbeitsstand

- `main` und `develop` lagen bei der Übernahme auf `718fd29`. Der bestehende Phase-01-Branch `feature/phase-01-foundation` stand auf `adbb12e`. Weiterarbeit und Prüfung laufen im Entwurfs-PR nach `develop`. [GitHub PR #1](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/1)
- `0a4a769` ergänzt den serverseitigen Vereinszugang, persistente Gerätesitzungen und die additive Migration. `a6e4d90` ergänzt Vite-/PWA-Umgebungstrennung und Tests. [Phase-01-Bericht](../reports/PHASE-01-REPORT.md)
- Die vorhandene Oberfläche zeigt den technischen Status. Die sieben ausdrücklich freigegebenen Ansichten sind Dashboard, Spielbetrieb, Spieleinrichtung, Live-Spiel, Auszeiten und Satzwechsel, Teamanalyse und Spieleranalyse. Die konkreten Layoutfreigaben liegen im separaten Chat. Der Checkout enthält das allgemeine Designsystem. Für eine spätere Implementierung die freigegebenen Vorlagen anfordern und versionieren. [Designsystem](../design/DESIGN-SYSTEM.md)
- Einstiegspunkte sind `api/session.ts`, `server/session.ts`, `server/supabase.ts`, `supabase/migrations/`, `supabase/tests/`, `src/core/database/` und `e2e/foundation.spec.ts`. Die serverseitige API und die Entwicklung ohne Backend schließen im Fehlerfall. [Betriebsanleitung](../testing/PHASE-01-TESTUMGEBUNG.md)

## Fortsetzen

1. PR-Head und die Actions-Jobs `verify` und `database` prüfen. Für lokale Prüfung Node 24, npm 11 und das Lockfile verwenden. [Prüfbericht](../reports/PHASE-01-REPORT.md)
2. Isoliertes Supabase-Testprojekt und private Vercel-Preview-Zielumgebung verifizieren. Migrationen zuerst mit synthetischen Testvereinen prüfen. Hosted API, Rechte, Cookie-Lebenszyklus und Projekttennung gemäß Anleitung testen. [Testumgebung](../testing/PHASE-01-TESTUMGEBUNG.md)
3. Reale Geräteprüfungen anhand der Anleitung erfassen. Code, Infrastrukturtests und Gerätetests haben eigene Nachweise. [iPad- und iPhone-Prüfung](../testing/PHASE-01-GERAETETESTS.md)
4. Vor der Abnahme die offenen Prüfungen und die Testadresse im Bericht nachtragen. Für spätere Phasen bleiben Berichtsschutz, Erfasserslots, Offline-Spielbetrieb, lokale Datenverschlüsselung und Synchronisation auf der Roadmap. Phase 02 beginnt erst nach persönlicher Abnahme von Phase 01. [Roadmap](../development/ROADMAP.md)
