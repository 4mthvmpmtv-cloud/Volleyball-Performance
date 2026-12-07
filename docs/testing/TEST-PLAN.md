# Testplan

## Ergänzung V4.1 vom 07.12.2026

Vor Übergabe der fertigen Anwendung das vollständige Testprogramm am Releasekandidaten ausführen und die Ergebnisse mit der [Schlussabnahme-Checkliste](FINAL-ACCEPTANCE-CHECKLIST.md) verknüpfen. Pflichtumfang: Unit-, Integrations-, HTTP- und End-to-End-Fälle, Chromium/WebKit, Touch und responsive Viewports, PWA/Offline/Neustart, mehrere Geräte und Vereine, DB-Rechte, Synchronisation, Statistik mit bekannten Sollwerten, PDF-Inhalte, Performance und visuelle Regression aller 17 Oberflächen. Fehlende Bildoriginale und nicht simulierte physische Eigenschaften separat ausweisen.

## Teststrategie ab Phase 03

Pro Phase Vitest und Integrationsfälle anhand der betroffenen Anforderungen auswählen. Playwright prüft Chromium und WebKit, iPad quer, iPhone hochkant, Desktop, Touch-Eingabe und responsive Darstellung. PWA-Neustart, Offlinebetrieb, Netzverlust und Wiederverbindung mit isolierten Browserkontexten prüfen. Mehrere Geräte und Vereine getrennt simulieren. Für geänderte Datenpfade reguläre HTTP-API, DB/RLS, Sitzungen, Revisionskonflikte und Mandantenisolation nachweisen. Für visuelle Änderungen Screenshots mit freigegebenen Vorlagen abgleichen und Abweichungen prüfen. Performance und später PDF-Struktur, Seiteninhalt und vollständige End-to-End-Abläufe überprüfen, sobald der Funktionsumfang existiert. GPT Work übernimmt vorhandene SHA-bezogene Evidenz und prüft risikobasiert nach. Simulierte Geräte kennzeichnen und physische Restrisiken im Bericht führen.

## Phase 02 · Designsystem und Navigation

Den Testbuild mit `VITE_APP_ENV=test npm run check` erstellen. `npm run test:e2e` prüft Dashboard und Analyse bei 320×844, 390×844, 1024×768 und 1194×834, die Touchziele bei beiden iPhone-Breiten, Kontrast in Hell/Dunkel mit vier Akzenten, reduzierte Bewegung, Darstellungsdialog und Offline-Kaltstart. Die drei visuellen Varianten sichern isolierte Karten und Navigation in Linux-Chromium. Bei Abweichungen die erwarteten und aktuellen Bilder sowie den Differenzbildschirm im CI-Artefakt prüfen. Baselines nur nach Sichtvergleich anpassen.

CI baut zusätzlich die Produktionskonfiguration und prüft auf fehlende synthetische Vorschauinhalte. Der Datenbankjob verwendet eine frische PostgreSQL-Instanz mit PostgREST und führt seine Sitzungsregression mit echten Browser-Cookies aus. Physische Geräteprüfung und lokale CDP-Messung getrennt protokollieren. [Prüfergebnisse und Geräteanleitung](../reports/PHASE-02-REPORT.md)

## Aktualisierung vom 01.12.2026

Der aktuelle Prüfumfang und die tatsächlich ausgeführten Tests stehen im [Phase-01-Bericht](../reports/PHASE-01-REPORT.md).

Automatisiert: TypeScript, ESLint, Vitest Unit/Integration, Statistikreferenzen, DB/RLS und Serverrechte, Playwright, Produktionsbuild, Abhängigkeits-/Sicherheitsprüfung. Reale Safari/PWA-Tests iPad Querformat und iPhone Hochformat zusätzlich, Desktop. Ergebnisse mit Umgebung, Commit, Befehlen, Pass/Fail/Blocked und Nachweis dokumentieren.

## A Ligaspiel
Best-of-5 mit fünf Sätzen; alle 21 Bewertungen; Aufschlagwechsel/Rotation; Wechsel, Auszeiten; Satzabschluss undo; Scorekorrektur; Archiv; unabhängige Statistikrechnung. Doppeltipp gleiche Aktion, anderer Spieler/Button, Zeitgrenze, Undo, automatische Punkte atomar. Satzstartaufstellung wiederherstellen.
## B Turnier
8 Spieler, 5 Gegner/Spiele; Kader/Regeln übernehmen; Aufstellungen ändern; Einzel-/Gesamtanalyse; gepoolte Tagesperformance; 8 Einzel-PDFs, gemeinsame PDF, ZIP; iPhone teilen; Mannschafts-/Spielerlink; Korrektur aktualisiert Link; Filter/Vorlagen; keine fremden personenbezogenen Details in Einzelberichten.
## C Mehrgeräte
Solo starten, drei Erfasser hinzufügen; Rechte, gleichzeitige Aktionen; Slotwechsel, gleiches Code auf anderem Gerät, alte Sitzung sperren; Aufgaben neu verteilen; Controller übertragen; Netzwerkduplikate; solo beenden. Unberechtigte Aktionen serverseitig ablehnen; alte Offline-Ereignisse zur Prüfung.
## D Offline
Netz trennen, alle Aktionen lokal; App schließen, Gerät neu starten, offline abschließen; Netz wiederherstellen, Outbox vollständig; Konflikte, späte Ereignisse, unklarer Kontext, Offline-Undo; JSON Backup/Restore; keine Duplikate oder verlorenen bestätigten lokalen Ereignisse im getesteten Szenario. Cache-/Speichergrenzen dokumentieren. PWA-Update während Spiel testen.
## E Regeln/Sicherheit
Mixed Mindestzahl, Mehrfachwechsel, Warn/Block/Aus, Libero optional, Systeme, Satzregeln; fehlende Aktionen nicht bewerten; tenant isolation, direkte API/DB-Zugriffe, Token-Ratenlimit, widerrufene Links, abgelaufene Slots, eingeschränkte Berichtsinhalte, kein PIN für Links, keine Secrets in Bundle/Logs, Test-/Produktivtrennung. Weitergeleitete Links sind bewusst zugänglich.
## F Statistik und UI
0 Aktionen = kein Wert; Gewichtungsrenormalisierung; 0 und 100 Grenzen; negative Effizienz; Geblockt separat; Stichprobengrenzen; Pooling statt Mittelung; Rollenhinweis; taktische Kennzahlen nur gültiger Rally-Startkontext; fehlende Daten nicht nullsetzen; identische Live/Archiv/PDF/Link-Berechnung. Beispiel Angriff [3 Fehler,2 Geblockt,4 Schlecht,6 Gut,5 Perfekt] = 52.5%, nach 41 Gut = 67.62295%; Punktquote 25%→8.19672%, Effizienz 0. Dashboard verschieben/skalieren, Filter erhalten, iPad Live ohne Scrollen, iPhone vollständige Erfassung, PDF Seitenumbrüche.
## Performanceziele (zu messen, keine Garantien)
Spielerauswahl, lokale Bewertung, Undo <100 ms; Rotation <150 ms; Sync stabiles Netz <2 s; Einzelanalyse <500 ms; Turnier <2 s; Einzel-PDF <5 s; warmer Start <2 s. Repräsentative Daten und reale Geräte dokumentieren.
## Release-Gate
P0 Datenverlust/Sicherheit/falsche Statistik/nicht nutzbare Live-Erfassung; P1 schwerwiegende Kernfehler; P2 Nebenfunktion; P3 Optik. P0/P1 und jede fehlgeschlagene Pflichtprüfung blockieren. P2/P3 nur ausdrücklich akzeptiert. Keine fiktiven Produktivdaten/Platzhalter. Persönliche Freigabe, Tag, Release Notes, Rollbackplan.


## Historischer Prüfstand 29.11.2026
- `npm run check` — bestanden: ESLint; Vitest 2/2 (Outbox + Metadaten atomar, Rollback bei Folgefehler); TypeScript 5.9 und Vite/PWA-Build.
- `VITE_APP_ENV=test npm run build` — bestanden; Test-Manifest/App-ID erzeugt.
- `npm audit --audit-level=moderate` — bestanden, 0 Schwachstellen nach Auflösung gepatchter Workbox-Abhängigkeiten.
- `npm run test:e2e` lokal — blockiert, Chromium fehlt; `npx playwright install chromium` scheiterte mit HTTP 403 vom Browser-CDN. Derselbe Playwright-Smoke-Test lief in GitHub Actions erfolgreich (Run `46235546043`, Commit `8e80ea59703ad03ee7e4b8ac5517a79dae2eae18`).
- Supabase-Migration/RLS und Rechte: nicht ausgeführt, weil kein Projekt oder CLI-/Datenbankzugang bereitgestellt wurde.
- Safari/PWA auf realem iPad/iPhone, Desktop, Deploy, Offline-Neustart: nicht geprüft.

Siehe vollständigen Phasenbericht `../reports/PHASE-01-REPORT.md`.

## Aktueller Prüfstand 01.12.2026

Der Prüfbericht dokumentiert Chromium-PWA, PostgreSQL, PostgREST und die offenen Prüfungen. Die folgenden Anleitungen beschreiben den gehosteten Testlauf und die physische Geräteprüfung. [Prüfbericht](../reports/PHASE-01-REPORT.md) · [Testumgebung](PHASE-01-TESTUMGEBUNG.md) · [Gerätetests](PHASE-01-GERAETETESTS.md)

## N11 in Phase 01

Vor der Migration eine gültige Altsitzung mit bisheriger Frist anlegen. Danach RLS und Direktzugriffsverbote für alle vier Tabellen sowie neue RPCs prüfen. Tag 31 mit zurückdatierten Datenbanksätzen simulieren und stabile Geräte-ID sowie unveränderten Verein nachweisen. Schlüsselrotation und Einzelwiderruf sperren frühere bzw. betroffene Freigaben. Der REST-Test startet Erneuerung und Widerruf gleichzeitig und prüft anschließend alle ausgestellten Sitzungen. Playwright testet echte Browser-Cookies gegen den lokalen API-Handler und PostgREST, einschließlich paralleler Tabs, simulierter Sitzungs-Cookie-Abläufe, verlorener Erneuerungsantwort und Offline-Neustart. Hosted- und physische Tests erhalten getrennte Ergebnisse. [Testumgebung](PHASE-01-TESTUMGEBUNG.md) · [Physische Gerätetests](PHASE-01-GERAETETESTS.md)
