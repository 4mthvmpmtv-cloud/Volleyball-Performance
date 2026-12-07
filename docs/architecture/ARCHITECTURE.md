# Architektur

## Phase 03 · Vereinsbestand

Mannschaft und Spielerprofil nutzen `/api/roster` mit der vorhandenen Geräteautorisierung. Der Browser speichert Snapshot und ausstehende Mutation verschlüsselt in Dexie. Der Server vergleicht die erwartete Revision und validiert die Vereins- und Gerätebindung in PostgreSQL. Die Anwendung zeigt Konflikte an und hält den lokalen Entwurf. Der Umfang betrifft ausschließlich Stammdaten dieser Phase. [Phase-03-Bericht](../reports/PHASE-03-REPORT.md)

## Aktualisierung vom 01.12.2026

Der aktive Stand nutzt die Same-Origin-Session-API. Die Trennung von dauerhafter Gerätefreigabe und erneuerbarer Sitzung ist eine offene Sicherheitsentscheidung (N11).

Verbindliche Produktregeln: ../requirements/MASTER-PROMPT.md. Vorgeschlagene Implementierungsstruktur:
```
src/app
src/features/{dashboard,live-match,analytics,tournaments,teams,archive,reports,settings}
src/{core,shared,design-system,database,sync}
supabase/{migrations,functions}
tests/{unit,integration,e2e}
public
.github/workflows
```
UI → Domain-Kommandos → lokale transaktionale Speicherung (Dexie) → Outbox → autorisierte Serveroperation → PostgreSQL → Realtime/Delta-Abgleich. Server prüft Vereinsgrenze, Slotrechte, Schreibgerätegeneration und Idempotenz; Realtime ersetzt keinen dauerhaften Delta-Abgleich. Domain-Projektionen aus Ereignissen, zentrale Statistikbibliothek für UI, PDF und freigegebene Berichte. Korrektur/Undo als referenzierende Operation, keine stille Rohdatenmutation. Score/Rotation/Lineup-Änderungen atomar; serverseitige Versionsprüfung für Controlleroperationen. Konflikte in separater Review-Queue, unklarer Kontext explizit. Cache pro Umgebung/Verein; PWA Service Worker nur für passende Assets, sensible Freigabeantworten nicht öffentlich cachen. Offlinezugang nur nach vorheriger autorisierter Bereitstellung. Keine persönlichen Konten: serverseitig verifizierter Vereinszugang, scoped kurzlebige Sitzungen und Erfasserslot-Capabilities; Supabase-RLS oder streng begrenzte serverseitige Operationen mit zusätzlicher Autorisierung. Keine Service-Role-Schlüssel im Browser. Berichtstoken nur gehasht speichern, hohe Entropie, Rate-Limits, Widerruf, noindex/no-store, Referrer-Policy no-referrer; keine Tokenlogs. Separate Test-/Produktivprojekte, Origins und PWA-IDs. Keine Videomodule. Erweiterungen über Domain-Schnittstellen, keine leeren UI-Reiter. Konkrete Auth-/Hosting-/Migrationsstrategie vor Umsetzung prüfen.


Der konkrete Phase-01-Zugriff über Vercel und Supabase sowie die späteren Schritte für Offline-Speicher und Berichte sind dokumentiert. [Vereinszugang und lokaler Datenschutz](ACCESS-AND-OFFLINE.md)

N11 trennt Vereins-Gerätefreigabe und technische Sitzung. Der Vercel-Handler prüft die Same-Origin-Requests und bindet Supabase über eng begrenzte RPCs an. Der Browser erneuert ablaufende Sitzungen bei Start, Fokus und Wiederverbindung. [Vereinszugang und lokaler Datenschutz](ACCESS-AND-OFFLINE.md)
