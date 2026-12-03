# Phase 01 · Prüf- und Abnahmebericht

## Stand vom 03.12.2026

Phase 01 ist in Entwicklung. Der geprüfte App-Commit ist `cca62c6` auf `feature/phase-01-foundation`. [CI erfolgreich](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/46927206951) · [Entwurfs-PR #1](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/1)

| Prüfung | Ergebnis |
|---|---|
| Private Vercel-Testumgebung | Branch-Vorschau bereitgestellt. Anonymer Aufruf am 03.12. ergab HTTP 302. [Testadresse](https://volleyball-performance-test-git-f-32f859-volleyball-performance.vercel.app) |
| Session-API | Am 02.12. lieferte die autorisiert aufgerufene Testadresse für die Startseite 200 und für GET /api/session ohne Vereinssitzung 401 mit private, no-store. Der vorherige Konfigurationsfehler 503 trat bei diesem Aufruf nicht mehr auf. |
| Gehosteter Vereinszugang | Der 401-Test endet vor dem Datenbankaufruf. Anmeldung, Cookie, Mandantentrennung und Widerruf über Vercel mit zwei Testvereinen sind offen. Die Erstellung eines temporären Freigabelinks für diese Prüfung wurde bei der Berechtigungsprüfung abgelehnt. Die unten dokumentierte Supabase-Transaktionsprüfung ist ein separater Nachweis. |
| Geräteautorisierung N11 | [Codex-Auftrag zur Sicherheitsentscheidung](../development/tasks/P01-N11.md) auf dem Feature-Branch. Umsetzung und zugehörige Tests nach persönlicher Entscheidung. |
| Manuelle Abnahme | Physische iPad-/iPhone-Prüfungen offen. |

## Historische Nachprüfung

**Nachprüfung vom 01.12.2026 · Phase 01 in Entwicklung · persönliche Abnahme offen**

| Gegenstand | Erhobener Befund |
|---|---|
| Basis | Feature-Branch auf 3963386, bestehender PR #1 nach develop. Die Ergänzungen betreffen die Projektunterlagen, zwei Dexie-Tests und die Angleichung der beiden Migrationsdateinamen an die gehostete Historie. Der frühere lokale Browserclient 19eabfb gehört nicht zum serverseitigen Zugangskonzept. |
| Supabase-Testprojekt | Beide Migrationen angewandt und registriert: 20261201135835 foundation und 20261201135853 device_sessions. Die SQL-Inhalte stimmen mit der geprüften Branch-Basis überein. |
| Tabellenrechte | organizations, organization_access und device_sessions erzwingen RLS. Katalogprüfung: anon, authenticated und service_role haben keine direkten SELECT/INSERT/UPDATE/DELETE-Rechte. Leseaufruf per Publishable Key auf jede der drei Tabellen ergab HTTP 401. |
| Zwei synthetische Vereine | In zurückgerollter Transaktion zwei Sitzungen eröffnet. Fremder Schlüssel und vereinsfremder Widerruf wurden abgewiesen. Eigener Widerruf entzog den Zugriff, die zweite Sitzung blieb gültig. Ein erster Prüfversuch kombinierte Widerruf und Lesen in einem SQL-Ausdruck und lieferte einen Fehler. In getrennten Anweisungen bestanden alle Einzelprüfungen. |
| Lokale Prüfung | npm run check und separater Testbuild erfolgreich. Sechs Vitest-Tests bestanden einschließlich Wiederöffnung und Speichertrennung. Drei PostgREST-Tests ohne lokalen Testserver übersprungen. npm audit meldete 0 Schwachstellen. Lokaler Playwright-Lauf konnte alle sieben Fälle wegen fehlender Chromium-Binärdatei nicht starten. Remote-CI separat anhand des jeweiligen Commits prüfen. |
| Offene technische Freigaben | Vercel-Verbindung, private HTTPS-Testadresse, gehosteter API-Lebenszyklus und serverseitige Variablen. N11 erfordert dauerhafte, einzeln widerrufbare Geräteautorisierung. Bisher endet die einzige Sitzung nach 30 Tagen. Vorschlag zur Entscheidung: dauerhafte Gerätefreigabe von kurzlebigen, erneuerbaren Sitzungen trennen und bei Erneuerung Widerruf und Schlüsselgeneration prüfen. |
| Manuelle Abnahme | Installation, Offline-Neustart und Sitzungsverhalten auf echtem iPad und iPhone stehen aus. Phase 02 wartet auf persönliche Freigabe. |

Der folgende frühere Prüfstand bis Commit 3963386 bleibt als historischer Nachweis erhalten. Für den aktuellen Status gelten die Nachprüfung oben und der CI-Lauf auf dem neuesten PR-Head.

**Früherer Prüfstand**
**Branch** `feature/phase-01-foundation` · **Implementierungs-Commits** `0a4a769` und `a6e4d90`

## Übernommener Stand

`main` und `develop` standen auf `718fd29`. Fünf Folgecommits im Feature-Branch bis `adbb12e` umfassten Dokumentation, React/TypeScript/Vite, PWA, IndexedDB, eine anfänglich gesperrte Datenbankmigration und CI. PR #1 ist der einzige Pull Request, ein Entwurf nach `develop`. Für `adbb12e` bestanden Push- und PR-CI mit den Runs `46235669503` und `46235673428`. In GitHub war kein Deployment erfasst. [Vorheriger PR-Lauf](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/46235673428)

## Umgesetzte Anforderungen

- Kontofreier Vereinszugang mit serverseitiger Schlüsselverifikation, dauerhaft gespeichertem Cookie mit 30 Tagen Gültigkeit und gezieltem Online-Widerruf je Gerätesitzung. Der Browser nutzt den Same-Origin-Endpunkt. Ein Wiederanmelden im selben Kontext widerruft den vorherigen Token. [Sitzungsarchitektur](../architecture/ACCESS-AND-OFFLINE.md)
- Additive Gerätesitzungsmigration mit zusammengesetztem Vereins-Fremdschlüssel. Erzwungene RLS gilt für alle drei vorhandenen Tabellen. Service-RPCs erzwingen Vereinsgrenze, Ablauf und Schlüsselgeneration. Browserrollen erhalten keine Tabellen- oder RPC-Rechte. [SQL-Migrationen](../../supabase/migrations/)
- Build lädt die Vite-Umgebungsdateien ein und sperrt eine Produktionskennung in Vercel Preview. Die PWA übernimmt ihre Shell beim ersten Start und schließt API-Navigation vom Shell-Fallback aus. Der Vereinsstatus wird bei Wiederverbindung neu geprüft.
- Technische Bestandsoberfläche responsiv geprüft. Aus dem separaten Design-Chat fehlen die detaillierten Freigabevorlagen. Die sieben freigegebenen Ansichten wurden für spätere Umsetzung im Handover erfasst. [Übergabe](../handover/CODEX_HANDOVER.md)

## Ausgeführte Prüfungen

| Prüfung | Ergebnis | Nachweis |
| --- | --- | --- |
| ESLint, TypeScript, Unit und Produktions-Build | Bestanden | `npm run check`. Vier Vitest-Tests für IndexedDB-Atomarität/Rollback und fehlersichere API-Konfiguration. |
| Test-Build und Umgebungsgrenzen | Bestanden | `VITE_APP_ENV=test npm run build`. Eigenes Manifest. `VERCEL_ENV=preview VITE_APP_ENV=production` wurde abgewiesen. |
| Bundle-Inspektion | Bestanden | In `dist` nach einer synthetisch gesetzten Secret-Marke sowie nach `service_role` und `open_club_session` gesucht. Keine Übereinstimmung. |
| DB-Migration, RLS und Rechte | Bestanden | Beide Dateien auf frischem PostgreSQL 17.12 eingespielt. SQL-Prüfung deckt RLS/ACLs, fremden Vereins-Fremdschlüssel, Ablauf, Schlüsselgeneration und Widerruf des Verwaltungsschlüssels ab. |
| REST-Integration | 3 von 3 bestanden | Echtes lokales PostgREST 16.6 und PostgreSQL 17.12 mit Supabase SDK. Direkte Lese-/Schreibzugriffe und RPC-Aufrufe für `anon` und `authenticated` abgewiesen. Vereinsgrenze, getrennte Geräte, Wiederanmeldung, Widerruf, Abmeldung, fremde Origin und ungültige Requests geprüft. |
| Playwright Chromium und PWA | 7 von 7 bestanden | Chromium 156. Shell im Offline-Browserkontext erneut geöffnet, API-Pfade vom Cache und vom Navigationsfallback ausgeschlossen. Statuswechsel nach Reconnect mit simulierter Serverantwort geprüft. |
| Responsive Darstellung | Bestanden | Vier Chromium-Viewports im Playwright-Lauf 1180×820, 390×844, 320×568 und 1440×900. Keine horizontale Überbreite der vorhandenen Shell. |
| Abhängigkeitsaudit | Bestanden | `npm audit --audit-level=moderate` meldete 0 bekannte Schwachstellen. |
| Gehostete Supabase- und Vercel-Integration | Offen | Testprojekt, feste private HTTPS-URL, geschützte Runtime-Konfiguration und Deployment-Zugriff fehlen. |
| Physisches iPad und iPhone | Offen | Testanleitung mit Installation, Session-Persistenz, Offline-Kaltstart, Rotation, Update und Widerruf liegt vor. [Gerätetests](../testing/PHASE-01-GERAETETESTS.md) |
| Spiel-Synchronisation, lokale personenbezogene Daten, Berichtslinks | Spätere Phasen | Der vorhandene Dexie-Sockel schreibt lokal atomar. Fachliche Synchronisation, lokale Verschlüsselung, Erfasserslots und Berichtsfreigabe sind gemäß Roadmap offen. [Roadmap](../development/ROADMAP.md) |

Die erste erweiterte Offline-Prüfung zeigte, dass der Service Worker die zuerst geöffnete Seite nach Installation noch nicht kontrollierte. `clientsClaim` behebt den Fehler. Ein lokaler Zombieprozess hinterließ außerdem eine Vite-Lockdatei. Playwright verwendet seitdem für seinen streng festgelegten Testport die separate Preview-Instanz mit `--bypass-lock`. Der Wiederholungslauf war erfolgreich.

Die erste Remote-CI wurde wegen einer Workflow-Auswertung vor dem Start der Jobs abgewiesen. Die dynamische PostgreSQL-Portzuordnung stand auf Job-Ebene. Commit `4b600cc` wertet sie in den betroffenen Schritten aus. Danach liefen `verify` und `database` in GitHub Actions auf Push und Pull Request erfolgreich. [Fehlversuch](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/46654639140) · [Grüner PR-Lauf](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/46654846725) · [Grüner Push-Lauf](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/46654837456)

## Sicherheitsstatus und Restrisiken

Die drei Tabellen und die Session-API wurden im lokalen Testprofil geprüft. Übertragbarkeit der Ergebnisse auf Vercel, Supabase-Gateway und Safari/PWA ist in der Zielumgebung zu verifizieren. Verlust eines gemeinsamen Verwaltungsschlüssels erfordert Rotation. Lokal gespeicherte personenbezogene Daten und die verschlüsselte Behandlung ausstehender Ereignisse erfordern die vorgesehenen Folgearbeiten und Datenschutzentscheidungen. Ein Gerät ohne Netz erfährt einen serverseitigen Widerruf erst beim nächsten Onlinekontakt. Die erforderliche lokale Sperrung und Wiederanlaufregeln für spätere Daten sind dokumentiert. [Sicherheitskonzept](../architecture/ACCESS-AND-OFFLINE.md)

## Entscheidung zur Abnahme

**Phase 01 noch nicht abnehmen.** Die Implementierung und lokalen technischen Prüfungen sind als Entwurf in PR #1 zusammengeführt. Für den Abschluss das isolierte Supabase-Testprojekt und die feste private Vercel-Testadresse bereitstellen. Test- und Produktionszugänge getrennt halten. Hosted- und Geräteprüfungen samt Ergebnissen und Testadresse ergänzen. Phase 02 setzt die ausdrückliche persönliche Abnahme voraus. [PR #1](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/1) · [Testumgebung](../testing/PHASE-01-TESTUMGEBUNG.md) · [Aktuelle CI](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/workflows/ci.yml?query=branch%3Afeature%2Fphase-01-foundation)
