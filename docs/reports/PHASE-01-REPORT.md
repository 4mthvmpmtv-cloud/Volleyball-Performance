# Phase 01 · Prüf- und Abnahmebericht

## Persönliche Abnahme · 04.12.2026

Der Projektinhaber hat Phase 01 auf Grundlage des Abschlussberichts persönlich abgenommen. Der iPad-Systemhinweis beim Offline-Start ist als nicht blockierende Auffälligkeit akzeptiert. Die Ursachenuntersuchung bleibt offen. Phase 02 (Designsystem) ist freigegeben. Die persönliche Freigabe für Phase 03 steht aus.

## Abschlussprüfung vom 03.12.2026

Die manuelle N11-Prüfung ist abgeschlossen. Das Update auf `v0.1.0+5c1f052` und der anschließende Offline-Kaltstart bestanden auf iPhone und iPad. Der Nachweisverlust wurde in Chrome am PC geprüft. Der technische Rückbau liegt in `d7c2c9a` auf `feature/phase-01-foundation`.

| Bereich | Ergebnis |
| --- | --- |
| Projektgrundlage | React/TypeScript/Vite-PWA, lokale Dexie-Transaktionen und Wiederanlauf, serverseitiger Vereinszugang mit dauerhafter Gerätefreigabe, kurzlebigen Sitzungen und Einzelwiderruf sind implementiert. |
| Physische Abnahme | 14/14 PWA-Grundprüfungen bestanden. Die 17 Schritte der manuellen N11-Prüfung sind abgeschlossen. Zuordnung von Geräten, Browsern und Befunden siehe [Geräteprotokoll](../testing/PHASE-01-GERAETETESTS.md). Der bekannte iPad-Systemhinweis blockierte den Offline-Kaltstart nicht. Seine genaue Ursache ist offen. |
| Code und Produktionstestbuild | Temporäre Oberfläche, Buildkennzeichnung, Listenadapter und Vorschaukonfiguration entfernt. Regulärer Vereinszugang und Widerruf bestehen fort. Test auf verbliebene Prüfassets im Produktionsbuild bestanden. |
| Datenbank | Fünf Migrationen im Testprojekt registriert. Version `20261203211000` entfernt ausschließlich die Listen-RPC. Für die beiden genehmigten Testvereine ergab die Kontrollabfrage nach der Bereinigung 0 Vereine, 0 Schlüsselverifier, 0 Geräte und 0 Sitzungen. Die Listenfunktion ist im Katalog abwesend. |
| Regression | ESLint, TypeScript, Builds, 16 Unit-Tests, 4 REST-Integrationstests, 9 Chromium-Playwright-Tests und SQL-Prüfungen bestanden. Frischer PostgreSQL 17.12 mit PostgREST 16.6. Abhängigkeitsaudit ohne Befund. |
| GitHub Actions | Beide Jobs `verify` und `database` auf dem Rückbau-Commit `d7c2c9a` erfolgreich. |
| Gehosteter Dienst | Vercel meldete READY für `d7c2c9a`. Im geschützten HTTP-Test vor dem Rückbau lieferte die reguläre API ohne Vereinssitzung 401 und `Cache-Control: private, no-store`. Ohne Vercel-Anmeldung erfolgte eine Weiterleitung (302). Erfolgreiche Geräteabläufe wurden über die gehostete Oberfläche manuell geprüft. |
| Unabhängige HTTP-Prüfung | Zwei synthetische Vereine, drei frisch autorisierte Geräte. GET ohne Sitzung, falscher Schlüssel und unbekannter Verein je 401. Autorisierung je 201. Beide __Host-Cookies mit Secure, HttpOnly, SameSite=Strict, Path=/ und ohne Domain. Sitzungsfrist rund 24 Stunden; Gerätenachweis Max-Age 34560000 Sekunden. Erneuerung 200 mit neuem Sitzungstoken und gleicher Geräte- und Vereins-ID. Vereinsfremder Widerruf 403, fremde Sitzung weiter gültig. Einzelwiderruf 204, anschließendes Lesen und Erneuern jeweils 401. Eigene Abmeldung 204 mit Löschung beider Cookies und anschließendem 401. Entfernte Geräteübersicht mit und ohne Sitzung 404. Alle geprüften Antworten enthielten no-store. |
| Freigabestand | Die unabhängige HTTP-Abschlussprüfung auf der geschützten Branch-Vorschau (Commit `4417ed6`) ist bestanden. Beide kurzlebigen Testvereine sind bereinigt, der temporäre Vercel-Freigabelink ist widerrufen. Phase 01 liegt zur persönlichen Abnahme vor. Die Kontrollabfrage ergab 0 Vereine, 0 Verifier, 0 Geräte und 0 Sitzungen für die neuen Fixtures. Der iPad-Systemhinweis bleibt als nicht blockierende Beobachtung dokumentiert. |

[Geschützte Test-App](https://volleyball-performance-test-git-f-32f859-volleyball-performance.vercel.app) · [PR #1 nach develop](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/1) · [CI zum Rückbau](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47203757221)

Die folgenden Abschnitte dokumentieren den zeitlichen Verlauf.

## Abnahmevorbereitung am 03.12.2026

Geprüfter App-Stand `d3cc1fb` auf `feature/phase-01-foundation`, [PR #1](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/1) nach develop. [GitHub-CI erfolgreich](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47079761998). Vercel meldete READY für denselben Commit. Der anonyme Aufruf des Prüfbereichs ergab HTTP 302. Die vier erwarteten Migrationen sind im bestätigten Supabase-Testprojekt registriert.

Die zwei synthetischen Testvereine wurden mit getrennten IDs und unabhängigen zufälligen 256-Bit-Verwaltungsschlüsseln eingerichtet. Zwei aktive SHA-256-Verifier wurden nach dem Schreiben bestätigt. Die Schlüsselübergabe erfolgt privat. Die Testvereine bleiben bis zur dokumentierten manuellen Abnahme bestehen.

Eine zurückgerollte Transaktion unter der regulären RPC-Rolle im Testprojekt bestätigte für die neuen Vereine: gültige Autorisierung beider Vereine, Ablehnung eines falschen Schlüssels und einer unbekannten Vereins-ID, unterschiedliche Geräte-IDs, 24-Stunden-Frist, stabile Geräte-ID und Vereinsbindung bei Erneuerung, getrennte Gerätelisten, Ablehnung des vereinsfremden Widerrufs, Einzelwiderruf, Ablehnung weiterer Nutzung und Erneuerung des widerrufenen Geräts sowie eigene Abmeldung. Die synthetischen Prüfgeräte wurden durch den Rollback nicht dauerhaft angelegt.

Die automatische Freigabeprüfung konnte das Öffnen der Vercel-Vorschau im Testbrowser wegen ihres Nutzungslimits nicht genehmigen. Ein authentifizierter HTTP-Durchlauf über Vercel, die dort tatsächlich gesetzten Cookies und die automatische Sitzungserneuerung auf physischen Geräten bleiben für diesen Lauf offen. In Vercel waren die vier erwarteten Preview-Variablennamen vorhanden, der Serverschlüssel als Sensitive. Es wurden keine Variablenwerte entschlüsselt.



## Temporärer N11-Prüfbereich · 03.12.2026

Der Prüfbereich in der geschützten Branch-Preview bietet Autorisierung per synthetischem Vereinsschlüssel, eigene Geräte-ID, Autorisierungsstatus, technische Sitzungsfrist, Erneuerung, Liste aktiver Geräte, Einzelwiderruf und Abmeldung. Der Verein für die Liste wird serverseitig aus der gültigen Sitzung ermittelt. Es werden nur Geräte-IDs und Sitzungsmetadaten ausgegeben. Der Bereich und seine Assets fehlen nachweislich im Produktionsbuild. [Prüfbereich](https://volleyball-performance-test-git-f-32f859-volleyball-performance.vercel.app/?n11=1)

Die zwei ausdrücklich genehmigten additiven Migrationen liegen im Supabase-Testprojekt `cpwnbzumbysoaxvcbcoo` in den registrierten Versionen `20261203094609` und `20261203094617`. Die beiden früheren Versionen sind unverändert. Der gehostete SQL-Test mit rückgerollten Fixtures für zwei Vereine bestätigte erzwungene RLS, RPC-Berechtigungen, Vereinsisolation und abgewiesenen Zugriff nach Abmeldung.

Lokal bestanden 17 Unit-Tests, 5 REST-Integrationstests und 10 Chromium-Playwright-Tests. Der neue Browserfall deckt Schlüsselablehnung, Freigabe, Erneuerung, Geräteanzeige, Widerruf nach Offline-Wechsel und eigene Abmeldung auf Phone- und Tablet-Viewports ab. Die physischen N11-Prüfungen werden auf iPad und iPhone anhand der Anleitung durchgeführt. Historische Nachweise folgen separat. [Manueller Prüfplan](../testing/PHASE-01-GERAETETESTS.md)

## Physische PWA-Grundtests auf iPhone und iPad

Der Projektinhaber hat am 03.12.2026 die sieben grundlegenden PWA-Prüfpunkte auf beiden physischen Geräten bestätigt: iPhone **7/7**, iPad **7/7**. Geprüft wurde Version **v0.1.0**. Die Einzelbefunde stehen im [Geräteprotokoll](../testing/PHASE-01-GERAETETESTS.md). Auf dem iPhone wurde zusätzlich die korrekte Anzeige der im Flugmodus ausstehenden Geräteprüfung bestätigt.

Beim Offline-Start auf dem iPad fordert ein Systemhinweis dazu auf, den Flugmodus auszuschalten oder WLAN zu verwenden. Die Oberfläche bleibt offline verfügbar. Die Auffälligkeit ist nicht blockierend. Die Ursache ist offen. Die Prüfungen der dauerhaften Geräteautorisierung N11, des Gerätewiderrufs, der Sitzungserneuerung und der gehosteten API-Integration bleiben offen.

## Übergabe an GPT Work nach N11 am 03.12.2026

**Stand** · Basis `77d38dd2c48d72e6fce7a46465c1462d0596cadf` · Implementierung `722536b` · Tests und CI-Konfiguration `3f0f29e` · `feature/phase-01-foundation`. [Entwurfs-PR #1 nach develop](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/1)

Die persönliche Freigabe von N11 ist dokumentiert. Die Geräteautorisierung bleibt serverseitig bis zum Widerruf oder bis zum Schlüsselwechsel gültig. Ein separater Gerätenachweis erneuert Sitzungen von 24 Stunden, ohne die Geräte-ID oder den Verein zu ändern. Individueller Widerruf und Logout entziehen sämtlichen Sitzungen des betroffenen Geräts die Berechtigung. Zwei vorhandene Migrationen und historische Sitzungen samt Originalfrist blieben erhalten. N11 deckt VP-01-007a, VP-01-008a, VP-02-009a, V2-T02/T03 und die zugehörigen Vereins-, Geräte- und Zugriffsteile von QA14 und QA34 ab. Spielcodes und Punkteschreiber bleiben ihrer Fachphase zugeordnet. [Entscheidungsregister](../spec/v2.0/docs/16-DECISION-REGISTER.md) · [Auftrag P01-N11](../development/tasks/P01-N11.md)

| Geänderte Dateien | Inhalt |
| --- | --- |
| `supabase/migrations/20261203094609_club_device_authorization.sql` | Additive Gerätefreigabe, erzwungene RLS, Mandanten-FKs, eingeschränkte RPCs und atomare Ordnung für Erneuerung und Widerruf. |
| `server/session.ts`, `server/supabase.ts` | Separate gehashte Nachweise, getrennte hostgebundene Cookies, Status, Origin-Prüfung, gezielter Widerruf und fehlerfester Backendzugriff. |
| `src/core/session/sessionStatus.ts`, `src/App.tsx` | Stille Erneuerung und erneute Statusprüfung, Bündelung paralleler Checks, Web Locks für Tabs und eigener Status für Offline- bzw. Serverfehler. |
| `supabase/tests/`, `server/session*.test.ts`, `src/core/session/sessionStatus.test.ts`, `e2e/`, `tests/support/`, `.github/workflows/ci.yml`, `playwright.config.ts`, `tsconfig.node.json` | Reproduzierbare alte und neue SQL-, REST-, Browser- sowie Unit-Prüfungen. |
| `docs/` und `CHANGELOG.md` | Freigabe, Architektur, Datenmodell, Sicherheit, Anforderungen, Status, Testanleitungen und Übergabe. |

| Ausgeführte Prüfung | Ergebnis |
| --- | --- |
| ESLint, TypeScript, Test- und Produktions-Build | Bestanden mit `npm run lint`, `npx tsc -b` und beiden `VITE_APP_ENV`-Varianten. |
| Unit- und REST-Suite | 19/19 bestanden mit echter lokaler PostgREST-16.6-Instanz auf PostgreSQL 17.12. Davon 15 Unit- und 4 REST-Fälle. Negativfälle für direkte Tabellen-/RPC-Zugriffe, Origin, falsche Nachweise, fremden Verein, Widerruf, Rotation und Backend-Ausfall sind enthalten. |
| SQL-Migration und Berechtigungen | Bestanden mit `bash supabase/tests/run-migrations.sh`. Eine vor N11 angelegte Altsitzung blieb gültig und behielt die Frist. Die SQL-Prüfung simulierte Tag 31 durch Zurückdatieren. Nachweis, Geräte-ID und Verein blieben gültig, die ursprüngliche technische Sitzung war abgelaufen. Schlüsselrotation sperrte die alte Generation. |
| Playwright Chromium | 9/9 lokal bestanden. Zwei N11-Fälle liefen über den Web-Request-Handler bis PostgreSQL. Geprüft wurden Cookies, parallele Tabs, simulierter Session-Ablauf, eine verlorene Erneuerungsantwort, Offline-Neustart und Widerruf beim Reconnect. |
| Audit und Bundle | `npm audit --audit-level=moderate` meldete 0 bekannte Schwachstellen. Ein isolierter Test-Build mit synthetischer Secret-Prüfmarke enthält die Marke, den Servervariablennamen und die neuen RPC-Namen im Browser-Bundle nicht. |
| GitHub Actions | `verify` und `database` bestanden auf `4fa9f5228bd9ced9816fee9661fbab453b40129c`. [PR-Lauf](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47063316480) · [Push-Lauf](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47063310691) |

### Gehostete und manuelle Abnahme

- **Supabase.** Die authentifizierte Lesekontrolle im bestätigten Testprojekt zeigte genau die beiden registrierten Altversionen. Die neue additive Migration wird nach Koordination mit GPT Work eingespielt. Produktivdaten bleiben außerhalb des Auftrags. [Migrationsanleitung](../testing/PHASE-01-TESTUMGEBUNG.md)
- **Vercel.** Der Git-gebaute N11-Stand `4fa9f52` ist im Testprojekt `volleyball-performance-test` als READY bestätigt. Der anonyme Aufruf ergab HTTP 302 und der Browser zeigte die Vercel-Anmeldung. Der authentifizierte End-to-End-Test benötigt ein berechtigtes Vercel-Konto und die registrierte N11-Migration. Die Bereitstellungsprüfung bestätigt den Build, während die Session-Laufzeitprüfung weiterhin offen ist. [Geschützte Testadresse](https://volleyball-performance-test-git-f-32f859-volleyball-performance.vercel.app)
- **Physische Geräte.** Die Grundtests beider Geräte sind oben dokumentiert. Die weiterführenden Sitzungs-, Widerrufs- und Updateprüfungen stehen aus. [Manuelle Anleitung](../testing/PHASE-01-GERAETETESTS.md)

**Einschätzung.** N11 ist für die unabhängige technische Prüfung bereit. Phase 01 kann erst nach positivem Hosted-Nachweis, physischer Geräteprüfung und persönlicher Abnahme abgeschlossen werden. Ein kopierter Gerätenachweis erlaubt bis zum Widerruf die Erneuerung. Browser-Speicherverlust erfordert eine neue Freigabe. Die App erkennt Widerrufe eines offline befindlichen Geräts beim nächsten Onlinekontakt. [Sicherheitskonzept](../architecture/ACCESS-AND-OFFLINE.md)

## Historischer Stand vor N11 vom 03.12.2026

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
