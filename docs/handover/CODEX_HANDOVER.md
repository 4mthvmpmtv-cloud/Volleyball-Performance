# Codex-Übergabe

## Aktuelle Arbeitsgrundlage

Phase 03 und Folgephasen richten sich nach [V4.0](../development/ENTWICKLUNG-UND-ABNAHME.md). Für die Wiederaufnahme zuerst [Projektstatus](../development/PROJECT-STATUS.md), PR-Head und jüngsten Phasenbericht prüfen. Die folgenden Abschnitte dokumentieren ältere Übergaben.

## Abschlussstand am 03.12.2026

Die manuelle N11-Prüfung ist abgeschlossen. Das Update auf `v0.1.0+5c1f052` und der anschließende Offline-Kaltstart bestanden auf iPhone und iPad. Der Nachweisverlust wurde in Chrome am PC geprüft. Der technische Rückbau liegt in `d7c2c9a` auf `feature/phase-01-foundation`. Die Testvereine A und B und ihre Nachweise sind bereinigt. Die Listen-RPC wurde mit Migration `20261203211000` entfernt. Historische Zugangsanleitungen sind außer Betrieb. Die unabhängige HTTP-Abschlussprüfung auf der geschützten Branch-Vorschau (Commit `4417ed6`) ist bestanden. Beide kurzlebigen Testvereine sind bereinigt, der temporäre Vercel-Freigabelink ist widerrufen. Phase 01 liegt zur persönlichen Abnahme vor. Ergebnisse stehen im [Prüfbericht](../../docs/reports/PHASE-01-REPORT.md).

**Stand 03.12.2026 · Phase 01 in Arbeit · Abnahme ausstehend**

Diese Datei wurde bei der Übernahme angelegt. Eine frühere Datei unter diesem Pfad war in keinem der vorhandenen Git-Branches oder Commits enthalten. Der frühere Projektimport nennt das ursprüngliche ZIP-Übergabepaket. [Ursprünglicher Startauftrag](../../GPT-WORK-STARTPROMPT.md)

## Ausgangspunkt und Arbeitsstand

- `main` und `develop` lagen bei der Übernahme auf `718fd29`. Der bestehende Phase-01-Branch `feature/phase-01-foundation` stand auf `adbb12e`. Weiterarbeit und Prüfung laufen im Entwurfs-PR nach `develop`. [GitHub PR #1](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/1)
- `0a4a769` ergänzt den serverseitigen Vereinszugang, persistente Gerätesitzungen und die additive Migration. `a6e4d90` ergänzt Vite-/PWA-Umgebungstrennung und Tests. [Phase-01-Bericht](../reports/PHASE-01-REPORT.md)
- Alle 17 iPad-Oberflächen sind visuell freigegeben. Der App-Einstieg dient in Phase 01 der technischen Zustandsprüfung. [Designsystem](../design/DESIGN-SYSTEM.md)
- Einstiegspunkte sind `api/session.ts`, `server/session.ts`, `server/supabase.ts`, `supabase/migrations/`, `supabase/tests/`, `src/core/database/` und `e2e/foundation.spec.ts`. Die serverseitige API und die Entwicklung ohne Backend schließen im Fehlerfall. [Betriebsanleitung](../testing/PHASE-01-TESTUMGEBUNG.md)

## Aktueller Phase-01-Auftrag

Die Basis der N11-Umsetzung war der geprüfte Remote-Head `77d38dd` auf dem Feature-Branch. Der lokale ältere Client-Commit `19eabfb` ist kein erforderlicher Nachtrag zum serverseitigen Sitzungsmodell. Den aktuellen PR-Head vor jeder Fortsetzung vergleichen.

GPT Work verwaltet Anforderungen, koordiniert die Testinfrastruktur und prüft Codex-Ergebnisse unabhängig. Codex führt [P01-OFFLINE](../development/tasks/P01-OFFLINE.md), [P01-MIG](../development/tasks/P01-MIG.md) und [P01-INFRA](../development/tasks/P01-INFRA.md) gemäß Auftrag und Ist-Stand aus. Die gehostete Testdatenbank registriert `20261201135835_foundation` und `20261201135853_device_sessions`. Der vollständige Hosted-Nachweis umfasst zusätzlich die Vercel-API und zwei synthetische Vereine. N11 ist freigegeben, implementiert und lokal geprüft. Codex hat N11 und die Geräteübersicht nach Freigabe im Testprojekt als `20261203094609` und `20261203094617` eingespielt. GPT Work kann den gehosteten Lebenszyklus im geschützten N11-Prüfbereich unabhängig wiederholen. [N11-Prüfbericht](../reports/PHASE-01-REPORT.md)

## Fortsetzen

1. PR-Head und die Actions-Jobs `verify` und `database` prüfen. Für lokale Prüfung Node 24, npm 11 und das Lockfile verwenden. [Prüfbericht](../reports/PHASE-01-REPORT.md)
2. Isoliertes Supabase-Testprojekt und private Vercel-Preview-Zielumgebung verifizieren. Migrationen zuerst mit synthetischen Testvereinen prüfen. Hosted API, Rechte, Cookie-Lebenszyklus und Projekttennung gemäß Anleitung testen. [Testumgebung](../testing/PHASE-01-TESTUMGEBUNG.md)
3. Reale Geräteprüfungen anhand der Anleitung erfassen. Code, Infrastrukturtests und Gerätetests haben eigene Nachweise. [iPad- und iPhone-Prüfung](../testing/PHASE-01-GERAETETESTS.md)
4. Vor der Abnahme die offenen Prüfungen und die Testadresse im Bericht nachtragen. Für spätere Phasen bleiben Berichtsschutz, Erfasserslots, Offline-Spielbetrieb, lokale Datenverschlüsselung und Synchronisation auf der Roadmap. Phase 02 beginnt erst nach persönlicher Abnahme von Phase 01. [Roadmap](../development/ROADMAP.md)
