# Projektstatus

## Ergänzung V4.1 vom 07.12.2026

Phase 02 ist in develop integriert. Phase 03 wird in PR #3 geprüft. Die gehostete A/B-Prüfung ist bestanden. Die Datenbankfälle für Chromium und WebKit waren auf 78216b4 erfolgreich. Der visuelle CI-Vergleich wird vor der Zwischenabnahme erneut geprüft. Der Projektinhaber muss dafür keine Tests durchführen. Die [Schlussabnahme-Checkliste](../testing/FINAL-ACCEPTANCE-CHECKLIST.md) wird ab jetzt mit den Phasenberichten fortgeschrieben.

## 06.12.2026 · Phase 03 unter V4.0

Phase 02 ist in develop integriert. Phase 03 steht in der unabhängigen Prüfung. Mit V4.0 übernimmt GPT Work die Zwischenabnahme. Der gehostete A/B-Schreibtest und die automatisierte Abdeckung der bisherigen Geräteprüfschritte sind beauftragt. Ergebnis und Folgephase erst nach Prüfung festhalten.

Laufzeitfix eddb502 auf PR #3. Die geschützte Vercel-Vorschau dpl_3BK99PWDMCCTNFvQ5GaiQCBFrj4Z ist READY. Interne HTTP-Prüfung am Branch-Alias: Startseite 200, /api/session und /api/roster ohne Gerätesitzung jeweils 401. Der bisherige Modulstartfehler ist damit behoben. Die HTTP-Prüfung mit autorisierten A/B-Gerätesitzungen steht noch aus.

## 05.12.2026 · Ausgeführte Infrastrukturfreigaben

Phase 02 ist in develop integriert (ebe5a2f). Die beiden Jobs der [Merge-CI](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47546779476) sind erfolgreich. Phase 03 hat die Datenbankprüfung im Testprojekt bestanden. Die gehostete API-Prüfung und die persönliche Geräteabnahme sind offen.

## 05.12.2026 · Phase 03 in unabhängiger Prüfung
Die geschützte Branchenvorschau für aa6743d ist bereitgestellt. Die Startseite antwortet mit HTTP 200 und der Sitzungsendpunkt ohne Gerätesitzung mit 401. Die Mannschafts-API scheitert beim Laden mit HTTP 500. [Befund und Zuständigkeit](../reports/PHASE-03-REPORT.md) · [Nachbesserungsauftrag](tasks/P03-MV-N01.md). Physische Abnahme ausstehend.

## Phase 03 · Implementierung und Nachweise

Der Entwicklungsbranch enthält Mannschaften, Saisons, Kader, Profile und datierte Athletik, Gegner sowie CSV-Vorschau und kontrollierte Dublettenpflege. Die gehostete Prüfung und die persönliche Geräteabnahme sind im [Phase-03-Bericht](../reports/PHASE-03-REPORT.md) beschrieben.

## Phase 03 · Startfreigabe am 05.12.2026

Phase 02 ist persönlich abgenommen. Phase 03 Mannschaftsverwaltung ist freigegeben. Der [Codex-Auftrag P03-MV](tasks/P03-MV.md) liegt im Branch `feature/phase-03-team-management` auf Basis von `b5a6ed6`. Die Implementierung und ihre Tests stehen aus. PR #2 bleibt offen. Die optische Feinabstimmung ist weiterhin Phase 10 zugeordnet.

## Endgültige persönliche Abnahme von Phase 02 · 05.12.2026

Der Projektinhaber hat Phase 02 auf Grundlage der V3.0-Abschlussprüfung zum Implementierungsstand `3c7781a` endgültig abgenommen. Für die Materialoptik gilt die vorläufige Akzeptanz bis zur verbindlichen Feinabstimmung in Phase 10 anhand des Designregelwerks V3.0 und der acht Originalreferenzen. Gerätespezifische Einzelbefunde wurden mit der Abnahme nicht gemeldet. Merge und Start von Phase 03 erfordern eine gesonderte Freigabe.

## V3.0 · Bereit zur persönlichen Geräteprüfung · 05.12.2026

Der Projektinhaber hat das Dashboard persönlich begutachtet und die aktuelle Materialoptik für die weitere Entwicklung vorläufig akzeptiert. Die acht freigegebenen Originalreferenzen und das Designregelwerk V3.0 bleiben das verbindliche Endziel. Die abschließende optische Feinabstimmung ist Phase 10 zugeordnet. In Phase 02 sind nur funktionale, sicherheitsrelevante oder erhebliche Performanceprobleme Anlass für Nachbesserungen.

Prüfstand `3c7781a`, PR #2 offen. Die persönliche Abnahme ist erteilt. Die physischen V3-Einzelprüfungen sind ohne Ergebnisrückmeldung dokumentiert. Im lokalen Chromium-Vergleich Dunkel/Intensiv, je zehn Wechsel Dashboard/Spielbetrieb, stieg der Navigationsmedian bei 1194×834 von 84,6 auf 109,0 ms (rund 85 → 109 ms, +24,4 ms bzw. +28,8 %). Maximum 182,6 ms. Bei 390×844 stieg der Median von 60,5 auf 70,5 ms. Gemessen wurde bis zum sichtbaren Ziel plus zwei Animationsframes. Keine Long Tasks ab 50 ms im Lauf. Die Messung begründet eine gezielte Geräteprüfung; sie belegt keine Safari-Leistung auf physischer Hardware. [Prüfbericht und Anleitung](../reports/PHASE-02-REPORT.md)

## Phase 02 · Liquid Glass V3.0

Die acht Materialoriginale sind visuell abgeglichen. Der Entwurfs-PR enthält das zentrale Materialsystem mit drei lokal wählbaren Volleyballmotiven, einstellbarer Unschärfe und Abdunklung und zwölf Vergleichsaufnahmen. Die erneute Geräte- und Sichtprüfung steht aus. [V3.0-Entwicklungsbericht](../reports/LIQUID-GLASS-V3.md) · [Entwurfs-PR #2](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/2)

## Phase 02 · Materialnachbesserung

Auf die persönliche Rückmeldung zur Intensivstufe folgte die Überarbeitung der gemeinsamen Glasoberflächen. Der geschützte Vergleich umfasst Dezent, Ausgewogen und Intensiv in Hell und Dunkel. Die erneute persönliche Sichtprüfung der Materialwirkung auf iPad und iPhone steht aus. [Prüfbericht](../reports/PHASE-02-REPORT.md#nachbesserung-des-glasmaterials) · [Entwurfs-PR #2](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/2)

## Persönliche Freigabe · 04.12.2026

Der Projektinhaber hat Phase 02 – Designsystem nach Vorlage der unabhängigen Qualitätskontrolle persönlich abgenommen. Geprüfter Implementierungsstand: `49f9534`. Für die sechs manuellen Prüfschritte wurden keine gerätebezogenen Einzelresultate gemeldet. PR #2 ist offen. Phase 03 benötigt eine eigene Freigabe.

## Phase 02 · Bereit zur persönlichen Sichtprüfung

Die unabhängige Qualitätskontrolle des Implementierungsstands `49f9534` ist abgeschlossen. Push- und PR-CI bestanden; Vercel bestätigte denselben Stand. Die persönliche iPad-/iPhone-Abnahme und Mergefreigabe stehen aus. [Prüfbericht und Geräteanleitung](../reports/PHASE-02-REPORT.md)

## Phase 02 in Entwicklung · 04.12.2026

PR #1 ist in `develop` integriert. Der Merge-Commit `639a950d40a6e740746edb5f0f2e5463d1833d74` sichert den persönlich abgenommenen Stand. Basis für Phase 02 ist derselbe Commit. [Codex-Auftrag P02-DS](tasks/P02-DS.md).

Die Designvorschau enthält die korrigierte Dashboard-Zeilenbelegung und den lesbaren Titel auf schmalen iPhones. Touchziele, Kontrast, reduzierte Bewegung, Offline-Persistenz und lokale Darstellungsleistung sind im Phase-02-Umfang geprüft. Der Entwurfs-PR führt den aktuellen HEAD, die CI und die geschützte Vorschau. Die unabhängige Prüfung und die visuelle Abnahme auf iPad und iPhone stehen aus. [Entwicklungsbericht](../reports/PHASE-02-REPORT.md) · [PR #2](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/2)

## Persönliche Abnahme · 04.12.2026

Der Projektinhaber hat Phase 01 auf Grundlage des Abschlussberichts persönlich abgenommen. Der iPad-Systemhinweis beim Offline-Start ist als nicht blockierende Auffälligkeit akzeptiert. Die Ursachenuntersuchung bleibt offen. Phase 02 (Designsystem) ist freigegeben. Die persönliche Freigabe für Phase 03 steht aus.

## Stand nach der Geräteabnahme

Die manuelle N11-Prüfung ist abgeschlossen. Das Update auf `v0.1.0+5c1f052` und der anschließende Offline-Kaltstart bestanden auf iPhone und iPad. Der Nachweisverlust wurde in Chrome am PC geprüft. Der technische Rückbau liegt in `d7c2c9a` auf `feature/phase-01-foundation`. Die synthetischen Testvereine wurden bereinigt. Die unabhängige HTTP-Abschlussprüfung auf der geschützten Branch-Vorschau (Commit `4417ed6`) ist bestanden. Beide kurzlebigen Testvereine sind bereinigt, der temporäre Vercel-Freigabelink ist widerrufen. Phase 01 liegt zur persönlichen Abnahme vor. PR #1 bleibt im Entwurf. [Abschlussprüfung](../reports/PHASE-01-REPORT.md)

## Abnahmevorbereitung am 03.12.2026

Die beiden synthetischen Testvereine sind bereit. Der Projektinhaber führt die 17 Schritte auf iPhone und iPad durch. GPT Work wertet die Ergebnisse unabhängig aus und beauftragt Codex bei Fehlern. Vollständige gehostete API-Prüfung und persönliche Abnahme stehen aus. [Prüfbericht](../reports/PHASE-01-REPORT.md)




## Stand nach dem temporären N11-Prüfbereich

N11 und die Geräteübersicht sind im bestätigten Supabase-Testprojekt migriert und gegen zwei transiente Testvereine technisch geprüft. Für die manuelle Abnahme steht ein eigener Bereich auf der geschützten Branch-Preview bereit. Der Produktionsbuild enthält ihn nicht. Die manuelle N11-Abnahme auf beiden physischen Geräten bleibt offen. [Gerätetestanleitung](../testing/PHASE-01-GERAETETESTS.md)

## Stand nach N11 am 03.12.2026

Der Projektinhaber hat N11 freigegeben. Dauerhafte Vereins-Gerätefreigaben, technisch kurzlebige Sitzungen, Rotation und Einzelwiderruf sind implementiert und lokal geprüft. Das bestätigte Testprojekt hat die zwei früheren Migrationen registriert. Die gehostete N11-Migration und der autorisierte API-Lebenszyklus auf der geschützten Vercel-Testadresse sind mit GPT Work zu koordinieren. Der Projektinhaber hat am 03.12.2026 die sieben grundlegenden PWA-Prüfpunkte auf beiden physischen Geräten bestätigt: iPhone **7/7**, iPad **7/7**. Geprüft wurde Version **v0.1.0**. Die Prüfungen der dauerhaften Geräteautorisierung N11, des Gerätewiderrufs, der Sitzungserneuerung und der gehosteten API-Integration bleiben offen. Die persönliche Phasenabnahme steht aus. Codex prüft den nicht blockierenden Systemhinweis auf dem iPad. [N11-Prüfbericht](../reports/PHASE-01-REPORT.md)

## Stand vom 03.12.2026

Phase 01 ist in Entwicklung. Die geschützte Vercel-Vorschau ist erreichbar. Der App-Stand `cca62c6` hat eine erfolgreiche CI. Offen sind der vollständige gehostete Vereinszugang, die persönliche Entscheidung über [P01-N11](tasks/P01-N11.md) mit anschließender Umsetzung und die Geräteprüfungen. [Prüfbericht](../reports/PHASE-01-REPORT.md)

## Verlauf vom 01.12.2026

Phase 01 ist in Entwicklung. Zwei Migrationen sind im Supabase-Testprojekt registriert. RLS, Browser-Leseverbote, Vereinsgrenzen und Widerruf wurden dort überprüft. Vercel-Preview, Geräteberechtigung N11 und persönliche Geräteprüfung stehen offen. Maßgebliche Nachweise im [Prüfbericht](../reports/PHASE-01-REPORT.md).


Stand 01.12.2026. Phase 01 ist auf dem Feature-Branch in Arbeit. Der Ausgangsstand `adbb12e` enthielt bereits Vite/React, PWA-Shell, Dexie-Transaktion, eine gesperrte Supabase-Migration und grüne GitHub-CI. `main` und `develop` stehen auf `718fd29`. [Entwurfs-PR nach develop](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/1)

Die aktuelle Implementierung ergänzt den serverseitigen Vereinszugang, persistente Gerätesitzungen, gezielten Widerruf, lokale SQL-/REST-Prüfungen und einen Offline-Wiederanlauf der App-Shell. Chromium 156, PostgreSQL 17.12 und PostgREST 16.6 standen lokal für die automatisierten Prüfungen zur Verfügung. Die Prüfungen und ihre Grenzen sind im Phasenbericht beschrieben. [Phase-01-Prüfbericht](../reports/PHASE-01-REPORT.md)

Phase 01 bleibt bis zur Verifikation der privaten HTTPS-Testadresse mit getrenntem Supabase-Projekt und den realen iPad-/iPhone-Tests offen. Das reale Testprojekt, der serverseitige Secret-Zugang und das Vercel-Deployment fehlen in der aktuellen Sitzung. Phase 02 setzt persönliche Abnahme voraus. Zugriff und Wiederaufnahme sind dokumentiert. [Codex-Übergabe](../handover/CODEX_HANDOVER.md)
