# Volleyball Performance

Offline-first Volleyball-Spielstatistik, Turniere, Analysen und Berichte. Das Projekt befindet sich in der Entwicklung. Es gibt derzeit keine veröffentlichte oder produktiv nutzbare Version.

## Einstieg

- Technischer Übergabestand und nächste Schritte: [CODEX_HANDOVER.md](docs/handover/CODEX_HANDOVER.md)
- Verbindliche Arbeitsregeln: [AGENTS.md](AGENTS.md)
- Fachliche Spezifikation: [MASTER-PROMPT.md](docs/requirements/MASTER-PROMPT.md)
- Roadmap und Status: [ROADMAP.md](docs/development/ROADMAP.md), [PROJECT-STATUS.md](docs/development/PROJECT-STATUS.md)
- Architektur und Datenmodell: [ARCHITECTURE.md](docs/architecture/ARCHITECTURE.md), [DATABASE.md](docs/architecture/DATABASE.md)

## Phase 01

GPT Work koordiniert und prüft. Codex bearbeitet die beauftragte Implementierung im bestehenden PR #1. Die 17 iPad-Ansichten sind visuell freigegeben. Der technische Abnahmestand steht im Phasenbericht.

- [Architektur und Offline-Persistenz](docs/development/tasks/P01-OFFLINE.md)
- [Datenbank und Sessions](docs/development/tasks/P01-MIG.md)
- [Vercel-Testbetrieb und Abnahme](docs/development/tasks/P01-INFRA.md)

## Lokale Entwicklung

Voraussetzung: Node.js 24 LTS und npm 11.

```sh
npm ci
npm run dev
npm run check
```

Die lokale Oberfläche enthält noch keine Spielerverwaltung oder Live-Erfassung. Phase 01 richtet Projektstruktur, installierbare PWA und transaktionale lokale Datenhaltung ein.

## Umgebungen und Daten

`VITE_APP_ENV` bestimmt die Test- bzw. Produktivkennung für Manifest und lokalen Speicher. Der Vercel-Handler verbindet `/api/session` serverseitig mit Supabase. Getrennte Origins und Projekte werden über die jeweilige Infrastruktur konfiguriert. Für lokale Fortschrittskontrolle, Vercel und Supabase gelten die Schritte der [Testumgebung](docs/testing/PHASE-01-TESTUMGEBUNG.md).

Pull Requests für Phasen gehen nach `develop`. `main` ist für persönlich freigegebene Versionen reserviert. [Phase-01-Prüfbericht](docs/reports/PHASE-01-REPORT.md)
