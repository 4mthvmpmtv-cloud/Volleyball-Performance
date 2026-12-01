# Phase 01 in der Testumgebung prüfen

## Benötigte Zugänge

| Infrastruktur | Erforderlich für die Prüfung |
| --- | --- |
| Supabase Test | Projekt-URL, gesicherte Möglichkeit zum Anwenden der Migrationen und Testzugriff auf die PostgREST-API mit Publishable Key. Dazu zwei synthetische Vereine und je ein neu erzeugter Verwaltungsschlüssel. |
| Vercel Test | Zugriff auf das bestehende Testprojekt oder auf eine freigegebene private Preview, feste HTTPS-Testadresse und Zugriff auf Deployment-Konfiguration und Funktionslogs. |
| Geschützte Laufzeitvariablen | `APP_ORIGIN` entspricht exakt der festen HTTPS-Test-Origin ohne Slash. `SUPABASE_URL` bezeichnet das Testprojekt ohne Pfad. `SUPABASE_SECRET_KEY` enthält den `sb_secret_`-Schlüssel ausschließlich in der serverseitigen Vercel-Testkonfiguration. `VITE_APP_ENV=test` ist eine öffentliche Build-Einstellung. |

Produktiv- und Testwerte getrennt verwalten. Die API weist fehlende oder unplausible Konfiguration mit HTTP 503 ab. Bei 503 in Vercel zuerst Branch, Node 24, Test-Origin, die serverseitigen Variablennamen, Supabase-Projekt und RPC-Migrationsstand prüfen. Keine Secret-Werte in Diagnoseausgaben kopieren. Vite Preview liefert nur die App-Shell. Sie kann den Vercel-Handler und die Supabase-Verbindung nicht prüfen.

## Migration und Testdaten

1. Im Supabase-Zielprojekt die Projekt-Referenz und Umgebung kontrollieren. Migrationshistorie lesen und prüfen, welche Dateien aus `supabase/migrations/` ausstehen. Für das vorhandene Testprojekt sind `20261201135835_foundation.sql` und `20261201135853_device_sessions.sql` bereits in dieser Reihenfolge registriert. Bei einer neuen, leeren Testdatenbank nur tatsächlich fehlende Versionen in Dateireihenfolge einspielen. Bei Migration der bestehenden Tabelle die Datenbankeigentümerschaft und Rollen prüfen. Produktionsmigrationen sind gesondert freizugeben.
2. Zwei synthetische Vereins-UUIDs und pro Verein je 32 Zufallsbytes mit einem kryptografischen Generator erzeugen. Die ursprünglichen Bytes als Base64url ohne Padding kodieren. Der Verwaltungsschlüssel hat genau 43 Zeichen. In `organization_access.secret_hash` den SHA-256-Hash der **kodierten Zeichenfolge** als 64-stelligen Hexwert hinterlegen. Klartext nur im Passwortmanager bzw. bei der Anmeldung verwenden. Gleich aussehende oder kürzere Altverifier vor Verwendung überprüfen und bei Bedarf neu ausstellen.
3. `supabase/tests/permissions.sql` verwendet feste lokale Fixture-IDs. Den SQL-Test und die Test-Fixtures nur auf einer wegwerfbaren lokalen Datenbank ausführen. Für die gehostete Prüfung entsprechende Testdaten und die HTTP-Schritte unten verwenden. Supabase legt die API-Rollen bereits an.

## Vercel und Supabase zusammen prüfen

1. Bestehende Deployment Protection für die private Testadresse prüfen. Den getesteten Commit, die Test-Origin, das Testprojekt und die Vercel-Laufzeit erfassen. Den Build aus `feature/phase-01-foundation` für die private Testumgebung verwenden, sobald der Zugriff vorliegt. Die GitHub-CI enthält Prüfjobs.
2. App auf der festen Testadresse aufrufen. Testkennung und Testmanifest prüfen. Vor Freigabe muss `GET /api/session` 401 liefern. Die Browserantwort verlangt `Cache-Control: private, no-store`. Ein fremder Origin bei einem Schreibrequest muss 403 ergeben.
3. `POST /api/session` mit `Content-Type: application/json` sowie `organizationId` und `accessKey` ausführen. Der Browser setzt bei erfolgreicher Antwort 201 das Cookie `__Host-vp_session`. Attribute `Secure`, `HttpOnly`, `SameSite=Strict`, `Path=/` und ein Ablaufdatum prüfen. Der Klartextschlüssel und der Cookiewert dürfen im Prüfbericht und in Anwendungslogs nicht auftauchen. Falscher Schlüssel bzw. falsche Vereins-ID ergeben 401.
4. Eine zweite Freigabe für Verein A und eine Freigabe für Verein B in separaten Browserkontexten erzeugen. Die Geräte-ID aus der JSON-Antwort festhalten. `DELETE /api/session?deviceId=<id>` mit Sitzung A für das Gerät B muss 403 liefern. Für das zweite Gerät A gilt 204, ein dort folgender `GET` liefert 401. Gerät B bleibt bei 200. `DELETE /api/session` widerruft die aktuelle Sitzung. Nach abermaliger erfolgreicher Freigabe im selben Kontext muss ein alter Test-Cookiewert 401 erhalten.
5. Mit Test-Publishable-Key direkte Lese- und Schreibanfragen an die drei Tabellen und Session-RPCs gegen das Supabase-Testprojekt richten. 401/403 bzw. 404 bei einer ausgeblendeten RPC erwarten. Einen normal authentifizierten Test-JWT, sofern im Testprojekt verfügbar, ebenfalls prüfen. Den Secret Key ausschließlich für serverseitige Aufrufe verwenden. Antwortstatus dokumentieren und keine Token mitspeichern.
6. Build-Artefakte, Cache Storage, Weiterleitungen und Vercel-/Supabase-Logs der Testläufe auf versehentlich ausgegebene vertrauliche Werte prüfen. Erst danach die physischen Geräteprüfungen durchführen. [Gerätetests](PHASE-01-GERAETETESTS.md)

## Lokale Reproduktion der CI

`npm ci`, `npm run check`, `VITE_APP_ENV=test npm run build` und `npm run test:e2e` durchführen. Auf dem CI-Runner übernimmt Playwright das Browserpaket. Lokal lässt sich ein vorhandener Chromium mit `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` auswählen.

Eine frische, wegwerfbare PostgreSQL-17-Datenbank starten. Nacheinander `supabase/tests/bootstrap.sql`, die Migrationen, `supabase/tests/fixtures.sql` und `supabase/tests/permissions.sql` mit `psql -v ON_ERROR_STOP=1` ausführen. PostgREST 16.6 mit der Fixture-Rolle `authenticator`, Schema `public`, anonymer Rolle `anon` und einem ausschließlich lokalen JWT-Signaturwert auf Loopback starten. `TEST_POSTGREST_URL` und `TEST_POSTGREST_JWT_SECRET` auf diese Instanz setzen und `npm run test -- server/session.rest.test.ts` ausführen. Die ausführbare Konfiguration einschließlich der Prüfsumme für PostgREST steht im Workflow. [GitHub Actions](../../.github/workflows/ci.yml)
