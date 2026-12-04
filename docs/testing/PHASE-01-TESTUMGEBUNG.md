# Phase 01 in der Testumgebung prüfen

## Abschlussstand am 03.12.2026

Die manuelle N11-Prüfung ist abgeschlossen. Das Update auf `v0.1.0+5c1f052` und der anschließende Offline-Kaltstart bestanden auf iPhone und iPad. Der Nachweisverlust wurde in Chrome am PC geprüft. Der technische Rückbau liegt in `d7c2c9a` auf `feature/phase-01-foundation`. Die Testvereine A und B und ihre Nachweise sind bereinigt. Die Listen-RPC wurde mit Migration `20261203211000` entfernt. Historische Zugangsanleitungen sind außer Betrieb. Die unabhängige HTTP-Abschlussprüfung auf der geschützten Branch-Vorschau (Commit `4417ed6`) ist bestanden. Beide kurzlebigen Testvereine sind bereinigt, der temporäre Vercel-Freigabelink ist widerrufen. Phase 01 liegt zur persönlichen Abnahme vor. Ergebnisse stehen im [Prüfbericht](../../docs/reports/PHASE-01-REPORT.md).

## Abnahmevorbereitung am 03.12.2026

Beide dauerhaften synthetischen Vereine und ihre separaten aktiven Verifier wurden im bestehenden Testprojekt bestätigt. Der Prüfbericht dokumentiert die erfolgreiche RPC-Prüfung und den offenen HTTP-Nachweis. Die vier registrierten Migrationen wurden beim Einrichten der Vereine unverändert übernommen. [Prüfbericht](../reports/PHASE-01-REPORT.md)


## Benötigte Zugänge

| Infrastruktur | Erforderlich für die Prüfung |
| --- | --- |
| Supabase Test | Projekt-URL, gesicherte Möglichkeit zum Anwenden der Migrationen und Testzugriff auf die PostgREST-API mit Publishable Key. Dazu zwei synthetische Vereine und je ein neu erzeugter Verwaltungsschlüssel. |
| Vercel Test | Zugriff auf das bestehende Testprojekt oder auf eine freigegebene private Preview, feste HTTPS-Testadresse und Zugriff auf Deployment-Konfiguration und Funktionslogs. |
| Geschützte Laufzeitvariablen | `APP_ORIGIN` entspricht exakt der festen HTTPS-Test-Origin ohne Slash. `SUPABASE_URL` bezeichnet das Testprojekt ohne Pfad. `SUPABASE_SECRET_KEY` enthält den `sb_secret_`-Schlüssel ausschließlich in der serverseitigen Vercel-Testkonfiguration. `VITE_APP_ENV=test` ist eine öffentliche Build-Einstellung. |

Produktiv- und Testwerte getrennt verwalten. Die API weist fehlende oder unplausible Konfiguration mit HTTP 503 ab. Bei 503 in Vercel zuerst Branch, Node 24, Test-Origin, die serverseitigen Variablennamen, Supabase-Projekt und RPC-Migrationsstand prüfen. Keine Secret-Werte in Diagnoseausgaben kopieren. Vite Preview liefert nur die App-Shell. Sie kann den Vercel-Handler und die Supabase-Verbindung nicht prüfen.

## Registrierte Migrationen im Testprojekt

Das Testprojekt `cpwnbzumbysoaxvcbcoo` registriert neben den beiden Altversionen `20261201135835` und `20261201135853` die N11-Version `20261203094609` sowie die Geräteübersicht `20261203094617`. Die Dateinamen im Repository entsprechen dieser Historie. Eingespielte Versionen werden bei der manuellen Abnahme nicht erneut ausgeführt.

Der Vercel-Testursprung bietet den temporären [N11-Prüfbereich](https://volleyball-performance-test-git-f-32f859-volleyball-performance.vercel.app/?n11=1) für die manuelle Abnahme. Er wird für die festgelegte Branch-Preview gebaut, auf genau dieser Origin dargestellt und fehlt im Produktionsbuild. `GET /api/session?devices=1` ist serverseitig auf dieselbe Preview und das Testprojekt begrenzt. Die gültige Sitzung bestimmt den Verein. Außerhalb dieser Konfiguration liefert der Listenaufruf 404. Antworten gehen mit `private, no-store` aus. Die normale Session-API bleibt von dieser Listenfreigabe getrennt. Das Prüfmodul und der Listenaufruf sind nach der Abnahme zu entfernen. [Physischer Prüfplan](PHASE-01-GERAETETESTS.md)

Die folgenden Prüfschritte beschreiben die technische Wiederholungsprüfung der API. Der physische Prüfplan verwendet den neuen Prüfbereich.

## Geschützte Vercel-Preview und Supabase zusammen prüfen

1. Den festen [Vercel-Testursprung](https://volleyball-performance-test-git-f-32f859-volleyball-performance.vercel.app), Preview-Commit, Testmanifest und Testprojekt erfassen. Mit einem berechtigten Vercel-Teamkonto oder einer bereits eingerichteten, auf das Projekt beschränkten Authentifizierung testen. Deployment Protection bleibt aktiv.
2. Ohne Vereinsfreigabe muss `GET /api/session` nach Vercel-Anmeldung 401 und `Cache-Control: private, no-store` liefern. Ein fremder Origin für Freigabe, Erneuerung oder Widerruf ergibt 403. Eine 401 ohne Vereinssitzung bestätigt den Handler, während die Datenbankverbindung erst durch eine erfolgreiche Freigabe oder Erneuerung nachgewiesen wird.
3. `POST /api/session` mit `organizationId` und `accessKey` in JSON liefert 201 und setzt zwei Cookies `__Host-vp_session` und `__Host-vp_device`. Beide sind `Secure`, `HttpOnly`, `SameSite=Strict`, ohne Domain und mit `Path=/`. Das Session-Cookie gilt 24 Stunden, das Nachweis-Cookie wird bei Nutzung aufgefrischt. Falscher Schlüssel bzw. falsche Vereins-ID ergeben 401.
4. Nur das Session-Cookie im Testkontext löschen oder dessen Frist im Test vereinbart abwarten. Die App erneut öffnen, parallel einen zweiten Tab öffnen und `POST /api/session?renew=1` sowie anschließendes GET prüfen. Der neue Token muss sich ändern. Geräte-ID und Verein bleiben stabil. Das Nachweis-Cookie weder kopieren noch speichern. Testweise eine Erneuerungsantwort verlieren lassen und beim nächsten Fokus prüfen. Simulierten Cookie-Ablauf getrennt vom tatsächlichen Ablauf kennzeichnen.
5. Mindestens zwei Testgeräte desselben Vereins und ein Gerät eines zweiten Vereins freigeben. `DELETE /api/session?deviceId=<id>` über die Vereinsgrenze liefert 403, für ein Gerät des eigenen Vereins 204. Beim widerrufenen Gerät liefern GET und Erneuerung nach Wiederverbindung 401. Die anderen gültigen Geräte behalten ihren Zugriff. `DELETE /api/session` widerruft den eigenen Browserkontext und löscht beide Cookies. Sind nur noch Nachweis und inaktives Session-Cookie vorhanden, zuerst die Sitzung erneuern. Fehlt der Nachweis, erfordert die Wiederherstellung eine ausdrückliche Schlüsselanmeldung.
6. Mit Test-Publishable-Key direkte Lese- und Schreibanfragen an die vier Tabellen und die Session-RPCs gegen das Supabase-Testprojekt richten. 401/403 bzw. 404 bei einer ausgeblendeten RPC erwarten. Wenn verfügbar, dieselben Prüfungen mit einem normalen authentifizierten Test-JWT durchführen.
7. Testbuild, Cache Storage, Weiterleitungen und Funktionslogs auf versehentlich ausgegebene vertrauliche Werte prüfen. In Nachweisen nur Status, Cookie-Attribute und synthetische Geräte-IDs festhalten. Keine Cookie- oder Secret-Werte protokollieren. [Physische Gerätetests](PHASE-01-GERAETETESTS.md)

## Lokale Reproduktion der CI

`npm ci`, `npm run check`, `VITE_APP_ENV=test npm run build` und `npm run test:e2e` durchführen. Auf dem CI-Runner übernimmt Playwright das Browserpaket. Lokal lässt sich ein vorhandener Chromium mit `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` auswählen.

Eine frische, wegwerfbare PostgreSQL-17-Datenbank starten. `bash supabase/tests/run-migrations.sh` spielt die Migrationen ein, legt eine gültige Altsitzung vor N11 an und führt die SQL-Prüfungen aus. Der 31-Tage-Test datiert die Testzeilen kontrolliert zurück. PostgREST 16.6 mit der Fixture-Rolle `authenticator`, Schema `public`, anonymer Rolle `anon` und einem ausschließlich lokalen JWT-Signaturwert auf Loopback starten. `TEST_POSTGREST_URL` und `TEST_POSTGREST_JWT_SECRET` auf diese Instanz setzen und `npm run test` sowie nach dem Test-Build `npm run test:e2e` ausführen. Die zwei N11-Browserfälle verwenden den lokalen API-Handler und PostgREST. Die Prüfungen ohne PostgREST überspringen diese Fälle ausdrücklich. Die ausführbare Konfiguration einschließlich der PostgREST-Prüfsumme steht im Workflow. [GitHub Actions](../../.github/workflows/ci.yml)
