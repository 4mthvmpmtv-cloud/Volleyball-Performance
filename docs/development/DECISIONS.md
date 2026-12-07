# Entscheidungen

## Ergänzung V4.1 vom 07.12.2026

V4.1 ergänzt V4.0. Der Projektinhaber delegiert alle Zwischenabnahmen einschließlich funktionaler und visueller Qualitätssicherung. Die persönliche Schlussabnahme folgt erst auf den vollständigen Abschluss von Phase 11. Bei Fehlern betroffene Prüfpunkte gezielt erneut vorlegen. Kosten, produktive Infrastruktur und main bleiben gesondert freigabepflichtig.

## 06.12.2026 · Autonomer Entwicklungsprozess V4.0

Der Projektinhaber delegiert technische, funktionale und visuelle Zwischenabnahmen sowie nachgewiesene Phasenmerges nach develop und den Start der nächsten Phase an GPT Work. Die dauerhaften Infrastrukturfreigaben, Eskalationsgrenzen und finale Produktivfreigabe sind im [verbindlichen Prozess](ENTWICKLUNG-UND-ABNAHME.md) festgehalten.

## 05.12.2026 · Ausgeführte Infrastrukturfreigaben

Beide persönlichen Freigaben wurden ausgeführt. PR #2 wurde per Merge-Commit mit beiden Eltern nach develop integriert. Die additive Migration 20261205162659 wurde ausschließlich im bestehenden Testprojekt cpwnbzumbysoaxvcbcoo ausgeführt und registriert. PR #3 bleibt bis zur persönlichen Abnahme offen.

## 05.12.2026 · Infrastruktur und Integration Phase 03
Das bestehende Vercel-Testprojekt baut jetzt auch feature/phase-03-team-management als geschützte Preview. APP_ORIGIN ist auf diesen Preview-Branch begrenzt. Zwei neue synthetische Vereinszugänge dienen der Abnahme. Das gehostete Datenbankschema benötigt die gesonderte Migrationsfreigabe. Integration in Reihenfolge PR #2, danach PR #3: bei Freigabe #2 mit historienerhaltendem Merge nach develop übernehmen und den verbleibenden Diff von #3 erneut prüfen. Die vorherige persönliche Designabnahme und die Startfreigabe für Phase 03 sind im Register getrennt von der Merge-Freigabe geführt. Gastspieler bleiben gemäß P11 im Turniermodul. Die Materialfeinabstimmung bleibt Phase 10.

## Endgültige persönliche Abnahme von Phase 02 · 05.12.2026

Der Projektinhaber hat Phase 02 auf Grundlage der V3.0-Abschlussprüfung zum Implementierungsstand `3c7781a` endgültig abgenommen. Für die Materialoptik gilt die vorläufige Akzeptanz bis zur verbindlichen Feinabstimmung in Phase 10 anhand des Designregelwerks V3.0 und der acht Originalreferenzen. Gerätespezifische Einzelbefunde wurden mit der Abnahme nicht gemeldet. Merge und Start von Phase 03 erfordern eine gesonderte Freigabe.

## 05.12.2026 · Vorläufige Materialfreigabe V3.0

Der Projektinhaber hat das Dashboard persönlich begutachtet und die aktuelle Materialoptik für die weitere Entwicklung vorläufig akzeptiert. Die acht freigegebenen Originalreferenzen und das Designregelwerk V3.0 bleiben das verbindliche Endziel. Die abschließende optische Feinabstimmung ist Phase 10 zugeordnet. In Phase 02 sind nur funktionale, sicherheitsrelevante oder erhebliche Performanceprobleme Anlass für Nachbesserungen. Die persönliche Dashboard-Begutachtung ist dokumentiert. Die ausstehenden V3-Gerätetests werden separat erfasst.

## Persönliche Freigabe · 04.12.2026

Der Projektinhaber hat Phase 02 – Designsystem nach Vorlage der unabhängigen Qualitätskontrolle persönlich abgenommen. Geprüfter Implementierungsstand: `49f9534`. Für die sechs manuellen Prüfschritte wurden keine gerätebezogenen Einzelresultate gemeldet. PR #2 ist offen. Phase 03 benötigt eine eigene Freigabe.

## Persönliche Abnahme · 04.12.2026

Der Projektinhaber hat Phase 01 auf Grundlage des Abschlussberichts persönlich abgenommen. Der iPad-Systemhinweis beim Offline-Start ist als nicht blockierende Auffälligkeit akzeptiert. Die Ursachenuntersuchung bleibt offen. Phase 02 (Designsystem) ist freigegeben. Die persönliche Freigabe für Phase 03 steht aus.

## 01.12.2026 · Arbeitsauftrag und Spezifikationsstände

- Die technische Fertigstellung von Phase 01 ist beauftragt. GPT Work steuert und prüft; Codex übernimmt die Implementierung. Prüfbasis ist der aktuelle GitHub-Stand, für diesen Abgleich `3963386`.
- Der Masterauftrag benennt V1.0, elf Phasen sowie den Fortbestand freigegebener Produktanforderungen. Zuvor wurden V2.0 und 17 iPad-Oberflächen freigegeben. Der [Quellenabgleich](../spec/README.md) nennt die Abweichungen. Zum Zeitpunkt des Abgleichs ist keine pauschale Rücknahme der 17 Freigaben dokumentiert.
- Für den Übergang zu Phase 02 ist der vollständige Prüfbericht persönlich zu kontrollieren. Manuelle iPad-/iPhone-Gates einzeln dokumentieren. Technische Arbeit in der beauftragten Phase ohne Geräteabhängigkeit kann weiterlaufen.

## Bisherige Entscheidungsstände

Freigegeben: alle 16 Abschnitte gemäß MASTER-PROMPT. Spätere Änderungen: keine persönlichen Accounts (13), Vereinsverwaltungsschlüssel, individuelle Erfassercodes, unbegrenzte widerrufbare dynamische Berichtslinks ohne PIN; keine Videoanalyse (14); vollständige Branchstrategie, getrennte Testumgebung, persönliche Live-Freigabe (15); selbstständige Phasen, Bericht je Phase, Cleanup am Ende, vollständiger Kernumfang vor Release (16).

## Offen / vor betroffener Implementierung klären
- UNI-Gewichte und Aggregation bei mehreren tatsächlichen Rollen; keine willkürliche Gesamtwertung.
- Vergleichbarer Rotationsanker über Spiele/Systeme (z.B. Zuspielerposition bei 5-1), sonst getrennt darstellen.
- Schwellen für regelbasierte Erkenntnisse, Mindeststichprobe für Gesamt-Rangliste; vorhandene Kategoriegrenze 10 und Stichprobenlabels sind heuristisch.
- Doppeltipp 300 ms und Vor-/Nachfenster 5 Ballwechsel sind vorgeschlagene Startwerte, Gerätetest bzw. Konfiguration.
- Papierkorbfrist (30 Tage war Vorschlag, nicht freigegeben), Audit-/Backup-Retention, Rechtsgrundlage und Jugenddatenschutz.
- Konkrete Hosting-URLs, Supabase-Projekte, Schlüsselbereitstellung, Recovery sowie Aufbewahrung und Bearbeitung ungesendeter Daten bei Offline-Rechteentzug.
- Dashboard-Personalisierung ohne Benutzerkonto: geräte-/zugangsbezogen; geräteübergreifende Präferenzzuordnung noch klären.
- Endgültige PDF-Layouts, iPad-Modell/Viewport und echte Gerätetests.
- Präzise Regeln für Zeitspiele, Sonderwechsel und Scorekorrektur mit historischen Rally-Kontexten; nicht stillschweigend raten.
- Vollständige ursprüngliche temporäre Chatfassung nicht verfügbar; dieses Paket basiert auf rekonstruierter und anschließend abgestimmter Spezifikation. Keine Originalskizzen enthalten.


## Technische Festlegungen aus Phase 01 (29.11.2026)
- Entwicklungsstand: React 19, TypeScript 5.9, Vite 8, Tailwind CSS 4, `vite-plugin-pwa`, Dexie 4, Zustand 5, Supabase JS 2, Recharts 3, React PDF 4, Vitest 5, Playwright 1 und ESLint 9. npm-Lockfile fixiert die konkreten Paketauflösungen. Aktualisierungen bleiben reguläre Reviewänderungen.
- PWA-Service-Worker cached nur statische App-Shell-Dateien; keine API-Antworten, Spielerdaten oder Freigaben werden durch Workbox gecacht. Updates benötigen Bestätigung (`prompt`).
- Lokale IndexedDB-Outbox und Metadaten werden in einer Dexie-Transaktion geschrieben. Datenbanknamen unterscheiden die Laufzeitumgebung. Dies ist ein Fundament und noch kein Spiel-/Sync-Datenmodell.
- Test- und Produktionsmanifest tragen getrennte Namen und App-IDs. Getrennte Origins, Projekte, Datenbanken und PWA-Scopes müssen bei der Bereitstellung noch tatsächlich eingerichtet werden; die Kennungen allein sind keine Isolation.
- Die SQL-Migration legt nur Organisation und Zugangsschlüssel-Verifier an, aktiviert `FORCE ROW LEVEL SECURITY` und widerruft Clientrechte. Es gibt absichtlich keine permissive Policy und noch keinen clientfähigen Vereinszugang.
- Sicherheitskonflikt bleibt offen: anonyme/scoped Zugänge ohne persönliche Konten müssen mit RLS, serverseitiger Widerrufbarkeit und Offline-Nutzung zusammenpassen. Offline-Rechteentzug kann nach bestehender lokaler Bereitstellung erst beim nächsten Onlinekontakt wirksam werden; dies ist in der Spezifikation ausdrücklich als Grenze festgehalten. Kein Session-/JWT-Verfahren wird ohne Testprojekt und Sicherheitsprüfung festgelegt.
- npm-Audit meldete initial moderate Glob-/minimatch-Funde in Workbox. Mit aufgelösten, nicht betroffenen Versionen (`glob` 14.0.6 und `minimatch` 11.0.9) ist `npm audit --audit-level=moderate` sauber; Build und Tests liefen danach erneut erfolgreich.
- Keine Kostenpflicht oder Hostinganbieter festgelegt. Fehlende Projekt-URL/Zugänge blockieren die Cloudteile von Phase 01.

- ESLint 9 wird als geforderter Linter verwendet. TypeScript wurde für die unterstützte `typescript-eslint`-Peer-Range auf 5.9 festgelegt; TypeScript 7 wird derzeit vom ausgewählten Parser nicht unterstützt.

## Historische technische Festlegungen aus Phase 01 (01.12.2026)

- Same-Origin-Vercel-API und opaque Browser-Sitzung mit 30 Tagen absoluter Laufzeit. Schlüssel und Sitzungstoken aus 32 Zufallsbytes, serverseitig gehasht, Widerruf je Geräte-ID oder Schlüsselgeneration. Die technische Laufzeitwahl übernimmt keine personenbezogenen Konten und ändert keinen Offline-Spielablauf. [Sitzungsarchitektur](../architecture/ACCESS-AND-OFFLINE.md)
- Aktuelle Tabellen bleiben für Browserrollen gesperrt. Gezielte Server-RPCs prüfen den Verein anhand der Sitzung. Die additive Migration wurde in einem isolierten PostgreSQL-17-Testsystem geprüft. Das Supabase-Projekt und das feste Vercel-Testziel müssen bereitgestellt werden. [Testumgebung](../testing/PHASE-01-TESTUMGEBUNG.md)
- Phase 02 beginnt erst nach persönlicher Abnahme von Phase 01. Konkrete Designfreigaben aus dem separaten Chat werden vor der Implementierung der jeweiligen Oberfläche als Projektunterlage benötigt. [Übergabe](../handover/CODEX_HANDOVER.md)

## Freigabe N11 vom 03.12.2026

Der Projektinhaber hat die dauerhafte und widerrufbare Vereins-Gerätefreigabe, den separaten 256-Bit-Gerätenachweis, technische Sitzungen von 24 Stunden und die erneute Freigabe mit Verwaltungsschlüssel bei Verlust des Nachweises ausdrücklich bestätigt. Bestehende Sitzungen behalten ihre bisherige Frist. Die festgelegte technische Umsetzung verwendet ein bei Erneuerung aufgefrischtes Nachweis-Cookie von bis zu 400 Tagen. Die Abnahme von Phase 01 bleibt eine eigene Entscheidung. [Entscheidungsregister](../spec/v2.0/docs/16-DECISION-REGISTER.md) · [P01-N11](tasks/P01-N11.md)
