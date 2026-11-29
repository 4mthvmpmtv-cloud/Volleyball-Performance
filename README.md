# Volleyball Performance

Offline-first Volleyball-Spielstatistik, Turniere, Analysen und Berichte. Das Projekt befindet sich in der Entwicklung. Es gibt derzeit keine veröffentlichte oder produktiv nutzbare Version.

## Einstieg

- Verbindliche Arbeitsregeln: [AGENTS.md](AGENTS.md)
- Fachliche Spezifikation: [MASTER-PROMPT.md](docs/requirements/MASTER-PROMPT.md)
- Roadmap und Status: [ROADMAP.md](docs/development/ROADMAP.md), [PROJECT-STATUS.md](docs/development/PROJECT-STATUS.md)
- Architektur und Datenmodell: [ARCHITECTURE.md](docs/architecture/ARCHITECTURE.md), [DATABASE.md](docs/architecture/DATABASE.md)

## Lokale Entwicklung

Voraussetzung: Node.js 24 LTS und npm 11.

```sh
npm ci
npm run dev
npm run check
```

Die lokale Oberfläche enthält noch keine Spielerverwaltung oder Live-Erfassung. Phase 01 richtet Projektstruktur, installierbare PWA und transaktionale lokale Datenhaltung ein.

## Umgebungen und Daten

`VITE_APP_ENV` trennt Test- und Produktivkennung. `.env.example` enthält nur leere Platzhalter. Es gibt keine Supabase-Projekt-URL, Schlüssel oder echten Spieler- und Spieldaten im Repository. Die Supabase-Migration ist ein sicher gesperrtes Grundgerüst und noch nicht auf einem Projekt ausgeführt.

Es existiert keine automatische Veröffentlichung. `main` bleibt der freigegebene Produktivstand; Änderungen laufen über `feature/*`, `fix/*` oder `hotfix/*` nach `develop`.
