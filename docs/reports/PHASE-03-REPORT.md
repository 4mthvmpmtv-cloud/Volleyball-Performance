# Phase 03 · Mannschafts- und Spielerverwaltung

## 07.12.2026 · Gehostete Abschlussprüfung mit zwei Vereinen

Codex hat den regulären HTTP-Pfad am geschützten Branch-Alias in zwei getrennten Sitzungen geprüft. Vor der Ausführung war der Alias dem Deployment dpl_G1QJCYXuMB8iwawqQy7br1cQTbWD für fd33a4e zugeordnet. Bei der späteren Widerrufskontrolle zeigte er auf einen neueren Teststand. Die Nachweise beziehen sich auf den Alias und die unveränderte Anwendungsimplementierung eddb502. Eine requestgenaue Deployment-Zuordnung ist nicht belegt.

| Vorgang | Tatsächliches Ergebnis |
|---|---|
| Ohne App-Sitzung, danach autorisieren | Beide Sitzungen zuerst 401. Gerätefreigaben A und B je 201. |
| Eigenen Bestand lesen und schreiben | GET und PUT je Verein 200. Nach erneutem Laden war nur die jeweils eigene synthetische Gegnermarkierung sichtbar. |
| Veraltete Revision schreiben | Beide Schreibversuche ergaben 409. |
| Abmelden und erneut abrufen | Beide Abmeldungen 204, danach GET jeweils 401. |
| Temporäre Vercel-Freigabe | Codex bestätigte Widerruf und leere Freigabeliste. Anonymer Aufruf anschließend 302 zur Anmeldung. |
| Unabhängige DB-Stichprobe | Die beiden dedizierten Testvereine hatten jeweils einen archivierten synthetischen Gegner. Revision A 6, B 2. |

Weitere technische Zwischenabnahme gemäß V4.1. WebKit- und Chromium-Datenbankjobs für 78216b4 erfolgreich. Der CI-Lauf 47765938680 meldete Abweichungen bei den visuellen Tests. Die Zwischenabnahme bleibt bis zur geprüften Korrektur offen. S12/S13 werden anhand der schriftlichen Freigaben und V3-Materialreferenzen bewertet. Physische Geräte wurden für diese Phase nicht geprüft.

Laufzeitfix eddb502 auf PR #3. Die geschützte Vercel-Vorschau dpl_3BK99PWDMCCTNFvQ5GaiQCBFrj4Z ist READY. Interne HTTP-Prüfung am Branch-Alias: Startseite 200, /api/session und /api/roster ohne Gerätesitzung jeweils 401. Der bisherige Modulstartfehler ist damit behoben. Die HTTP-Prüfung mit autorisierten A/B-Gerätesitzungen steht noch aus.

## 05.12.2026 · Ausgeführte Infrastrukturfreigaben

Der Merge-Commit ebe5a2fb231290552d253d1a2b912522a5a8f88a auf develop hat die Eltern 639a950 und b5a6ed6. Beide Jobs (verify, database) im [Lauf 47546779476](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47546779476) sind erfolgreich. PR #3 bleibt offen.

Die unveränderte Migrationsquelle (Git-Blob 1081c6c7d8e6859488c21a5fdb5b614650bcf9ab) wurde im Testprojekt cpwnbzumbysoaxvcbcoo angewendet. Die Historie enthält die bisherigen fünf Versionen und die neue Version 20261205162659 club_rosters. RLS ist aktiv und erzwungen. anon, authenticated und service_role besitzen keine direkten Lese- oder Schreibrechte an der Tabelle. Von diesen drei Rollen darf ausschließlich service_role die RPC aufrufen.

Eine zurückgerollte Prüfung im gehosteten PostgreSQL hat zwei temporäre synthetische Vereine getrennt autorisiert. Unter service_role wurden über die reguläre RPC beide Vereinsbestände geschrieben und getrennt gelesen. Eine fremde Vereins-/Gerätebindung ergab scope und eine veraltete Revision conflict. Der Bestand von B blieb intakt. Diese Datenbankprüfung umfasst weder Vercel-Cookies noch den HTTP-Endpunkt. Die dauerhaften Geräte-Testvereine wurden dabei nicht verändert.

## Unabhängige Prüfung · 05.12.2026

**Abnahme zurückgestellt.** Die Oberfläche lädt vom geschützten Branch-Alias. Die gehostete Kaderverwaltung ist am geprüften Implementierungsstand aa6743d nicht benutzbar.

| Prüfung | Ergebnis |
|---|---|
| Integration | develop bei 639a950, PR #2 bei b5a6ed6, PR #3 bei aa6743d. Beide als Entwurf offen. Gemeinsamer Vorfahr der beiden Feature-Heads ist exakt b5a6ed6. Kein Rebase nötig. #2 nach separater Freigabe mit erhaltener Historie integrieren, dann den PR-Diff und CI von #3 gegen develop kontrollieren. |
| Testnachweise | Geschützter [PR-Lauf](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47543875243) mit verify und database grün. [Push-Lauf Phase 03](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47543866214) und [Phase 02](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47508808861) erfolgreich. Codex dokumentiert 24 Unit-, 23 allgemeine Chromium-, vier DB-Browser- und sechs REST-Fälle, beide Builds und Audit ohne bekannte Befunde. WebKit auf zwei Viewports ist ein lokaler Nachweis. Umfangreiche Tests wurden für diesen Review nicht wiederholt. |
| Vercel | Das alte Ignore-Kommando berücksichtigte ausschließlich die Feature-Branches 01 und 02 und beendete den Phase-03-Build mit Exit 0. Im bestehenden Projekt nur den zusätzlichen Preview-Branch zugelassen und APP_ORIGIN auf dessen exakten Alias gesetzt. Preview-SSO aktiv. Deployment dpl_3F3ZecgXjn3SK2xiNNaYypUxFgdm für aa6743d ist READY. |
| Gehostete HTTP-Prüfung | Über die Vercel-geschützte Test-Origin liefert die Startseite 200. GET /api/session ohne App-Sitzung liefert 401. GET /api/roster liefert 500 FUNCTION_INVOCATION_FAILED. Node 24 meldet ERR_MODULE_NOT_FOUND für /var/task/server/session.ts. Der Abbruch erfolgt vor Datenbankzugriff. [Codex-Nachbesserung](../development/tasks/P03-MV-N01.md). |
| Supabase | Im Projekt cpwnbzumbysoaxvcbcoo sind fünf Altversionen bis 20261203211000 registriert. read_club_session(text) existiert. club_rosters und die Version 20261205162659 fehlten zum Prüfzeitpunkt. Zwei getrennte synthetische Vereinsfreigaben wurden angelegt, in der Datenbank gezählt und die Zugangsdaten privat bereitgestellt. |
| Datenmodell und Sicherheit | Der Diff ergänzt genau eine Migration. Ein Dokument pro Vereins-ID, erzwungene RLS, keine direkten Tabellenrechte für die Anwendungsrollen, eng begrenzte RPC mit leerem search_path und Ausführungsrecht für service_role. Die RPC prüft die bestehende Sitzung und beim Schreiben zusätzlich Verein, Gerät und Revision. Das Backend validiert Schema und historische Referenzen. Die lokale DB- und REST-Evidenz ersetzt die ausstehende Prüfung des gehosteten Pfads nicht. |
| Fachlicher Abgleich | Im Modell und den Bedienwegen nachverfolgt: mehrere Teams, saisongebundene Zuordnungen, Kaderübernahme ohne erneute Profilanlage, UUID unabhängig von Nummer und Saison, Haupt-/Nebenposition, Gegner mit optionalem Kader, Archivstatus, CSV-Gesamtvorschau, bestätigte Zusammenführung mit Erhalt der Quell-ID. Athletik führt die Reichhöhe jedes Versuchs und seine ein-/beidarmige Basis mit. Korrekturen hängen einen Eintrag an. Lokal speichert Dexie den AES-GCM-verschlüsselten Entwurf; ein Revisionskonflikt erfordert eine bewusste Auswahl. Für diese Befunde lagen Code und lokale Testnachweise vor. |
| S12 und S13 | Schriftliche Freigaben und Designsystem V3 sind die Grundlage. Für beide Screens fehlen eigenständige Bildoriginale. In S12 sind vier der sechs beschriebenen Reiter implementiert; Vorlagen und Gewichtung sind als spätere Arbeiten ausgewiesen. CSV und kontrollierter Merge folgen dem neueren Auftrag. S13 enthält Profilkopf, vier Testkarten, Silhouette, Trend und Historie. Gastspieler sind im regulären Kader nicht als Turnierfunktion vorgezogen. Pixelgenauer Originalabgleich und physische Darstellungsprüfung sind offen. |
| Grenzen | Rund 2 MB pro Vereinsdokument, Profilbilder verkleinert, CSV nur für Grunddaten und Kadernummer. Ein serverseitiger Widerruf im Offlinebetrieb wird bei Wiederverbindung geprüft. Ein echter Gerätevergleich und eine Prüfung der installierten PWA stehen aus. |

[Geräteanleitung und synthetische Testdateien](PHASE-03-GERAETETESTS.md). Nach Codex-Korrektur und freigegebener Testmigration zuerst den echten Zugriff mit Verein A/B, Sitzungen und Konflikt testen. Erst danach die Geräteprüfung starten.

Der Entwicklungsbranch `feature/phase-03-team-management` baut mit Freigabe des Projektinhabers auf dem abgenommenen Phase-02-Stand `b5a6ed6` auf. Der Datenzugriff liegt in `3ebfac8`, die Oberfläche und Offline-Integration in `b23e7ca`. Die Phase bleibt bis zur Integration von PR #2 von dessen Diff abhängig. Für das Review der Phase-03-Änderungen den Diff ab `b5a6ed6` verwenden. [Entwicklungsauftrag P03-MV](../development/tasks/P03-MV.md) · [Phase-02-PR](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/2)

## Lieferumfang und Referenzen

| Anforderung | Umsetzung und Nachweis |
| --- | --- |
| VP-04-001 · Vereine, Mannschaften, Saisons | Gerätefreigabe und expliziter Vereinswechsel über die vorhandene Session-API. Aktive und archivierte Teams und Saisons mit eigener Auswahl. Historische Zuordnungen bleiben in der Kaderansicht filterbar. Mannschaftseinstellungen enthalten Spielsystem und sportliche Ziele. |
| VP-04-002/003 · Profile und Kader | UUID pro Profil, Vor- und Nachname, Anzeigename und optionale regelrelevante Kategorie, Haupt- und Nebenposition, optionales Bild und Status. Trikotnummer und Kaderstatus pro Mannschaft und Saison. Mehrfachzuordnung behält dieselbe Spieler-ID. Die Position im Profil bleibt von tatsächlichen Spielrollen getrennt. |
| VP-04-004 · Messhistorie | Datierte Körperwerte und Sprungtests mit ein- bzw. beidarmiger Reichhöhe. Block verwendet die beidarmige Methode. Sprunghöhe ist die Differenz zur gespeicherten Standreichhöhe dieses Versuchs. Fehlende Werte bleiben leer. Korrekturen ergänzen den Verlauf und verweisen auf die bisherige Messung. |
| VP-04-005 · Gegner | Name genügt als Pflichtwert. Verein, Liga, Logo, Notizen und ein optionaler Gegenspielerkader ergänzen den Datensatz. Suche, Bearbeitung und Archivierung halten Gegner wiederverwendbar. |
| VP-04-006 · Saisonübernahme, CSV, Dubletten | Aktive Zuordnungen in gewählte Folgesaison kopieren, vorhandene Zuordnungen behalten. CSV-Vorschau prüft jede Zeile und warnt bei möglichen Duplikaten. Bei Fehlern wird kein Teilbestand übernommen. Bei bestätigter Zusammenführung bleibt die archivierte Quell-ID erhalten, historische Messungen werden zum Zielprofil angezeigt. Aktive fehlende Team-/Saisonzuordnungen werden ergänzt. |
| VP-04-007 · Anmeldung | Der Vereins-Verwaltungsschlüssel autorisiert das Gerät. Spielerprofile besitzen keinen Anmeldeweg. |

S12 und S13 sind als schriftliche Freigaben vorhanden. Die Phase nutzt ihre dokumentierte Anordnung und das bestehende zentrale Materialsystem V3.0. Eigenständige Originalbilder für S12 und S13 fehlen. [S12](../spec/v2.0/screens/12-TEAM-MANAGEMENT.md) · [S13](../spec/v2.0/screens/13-ATHLETE-PROFILE.md) · [Referenzinventar](../spec/v2.0/references/README.md)

CSV und bestätigte Zusammenführung folgen dem aktuellen Auftrag. Ältere Texte zeigen den früheren Stand mit manueller Anlage und Duplikatwarnung. Gastspieler bleiben nach J20/J21 und P11 ausschließlich ihrem jeweiligen Turnier zugeordnet. Eine spätere Übernahme erzeugt ein neues reguläres Profil und belässt Gaststatistiken beim Gastprofil. Für Phase 03 bleibt dieser Bedienweg offen, da das erforderliche Turniermodul separat beauftragt wird. Vorlagen, spielbezogene Rollenwahl und Bewertungsgewichte gehören ebenfalls zu späteren Aufträgen. [Entscheidungsregister](../spec/v2.0/docs/16-DECISION-REGISTER.md) · [Fachmodul 08](../spec/v2.0/docs/08-TEAM-MANAGEMENT.md)

## Architektur und Sicherheit

- Der Same-Origin-Endpunkt `/api/roster` verwendet dieselben hostgebundenen Geräte-Cookies wie Phase 01. Die Datenbank leitet den Verein aus der gültigen Sitzung ab. Ein Schreibvorgang bindet zusätzlich die erwartete Vereins- und Geräte-ID an dieselbe Sitzung. Die Tabelle erzwingt RLS und verweigert direkten Zugriff. Alle Operationen laufen über eine eng begrenzte RPC für die Serverrolle.
- Der Phase-03-Bestand besteht aus einem atomar versionierten JSON-Dokument je Verein mit typisierten Entitäten und stabilen IDs. Server und Browser validieren Referenzen und Historien. Revisionskonflikte werden abgelehnt und die unübertragene lokale Fassung bleibt zur Prüfung erhalten. Eine Mutations-ID ermöglicht eine sichere Wiederholung der letzten bestätigten Revision.
- Dexie v2 ergänzt einen verschlüsselten Bestand mit einem nicht exportierbaren AES-GCM-Schlüssel. Bereich und Entwurf werden bei Wiederverbindung gegen die aktuelle Freigabe geprüft. Ein bestätigter Widerruf bzw. Vereinswechsel räumt den bisherigen Bestand auf. Bei Offlinebetrieb kann ein serverseitiger Widerruf erst mit erneuter Verbindung erkannt werden. Die Verschlüsselung ersetzt weder eine Gerätesperre noch Schutz vor Code auf derselben Origin.
- Offline-Änderungen betreffen ausschließlich Phase-03-Stammdaten. Unterschiedliche Gerätefassungen werden ohne stilles Überschreiben als Konflikt angezeigt. Der Entwurf bleibt lokal, bis der Bediener ausdrücklich den neuen Serverstand übernehmen will. Das Modell speichert höchstens rund 2 MB pro Vereinsbestand. Fotos werden lokal auf maximal 320 px verkleinert und als JPEG abgelegt. CSV enthält Profilgrunddaten und Kadernummer, keine Bilder oder Athletikdaten.

## Prüfergebnisse

| Prüfung | Ausgeführt und Ergebnis |
| --- | --- |
| Lint, Typprüfung, Build und Unit-Tests | `VITE_APP_ENV=test npm run check`. 24 Unit-Tests einschließlich CSV mit Sonderzeichen, Sprunghöhen, Historie, Saisonübernahme und Dublettenpflege. |
| Migration und HTTP | Alle Migrationen mit Altsitzung und SQL-Regression auf PostgreSQL 17.12 angewandt. Sechs REST-Fälle über PostgREST 16.6 erfolgreich. Geprüft sind Zugriff von A und B, direkte Tabellen-/RPC-Sperren und Abweisung fremder, anonymer, widerrufener und veralteter Schreibzugriffe. |
| Browser mit Datenbank | Zwei Chromium-Tests für die bestehenden Gerätefreigaben und zwei für Phase 03. Tabletpfad umfasst Anlegen, Zuordnen, CSV-Vorschau, Messung und Saisonübernahme. Der Telefonpfad belegt verschlüsselten Offline-Entwurf, Wiederöffnen und Übertragung nach Wiederverbindung. |
| WebKit | Beide Phase-03-Browserabläufe bestanden lokal auch mit WebKit 27.2 auf Linux, den beiden Geräte-Viewports und derselben PostgREST-Anbindung über eine lokale HTTPS-Testorigin. Die Testfixture unterstützt dafür ein Zertifikat und filtert die HTTP/2-Pseudoheader beim Aufbau des Web Requests. |
| Produktionsbuild und Abhängigkeiten | Produktionsbuild erfolgreich, synthetische Designvorschau und N11-Prüfbereich aus dem Build ausgeschlossen. Ein neu gemeldeter niedriger Befund in `minimatch` wurde über Patchversion 11.0.10 behoben. |

## Prüfplan für die persönliche Geräteabnahme

Auf iPad quer und iPhone hochkant, zusätzlich Desktop. Modell, OS, Browser oder PWA, Commit und Ergebnis pro Schritt dokumentieren. Ausschließlich synthetische Vereinsdaten verwenden.

1. Geschützte Preview öffnen und über **Mannschaft** das Gerät für Verein A freigeben. Erwartet wird ausschließlich der Bestand von A. Einen falschen Schlüssel prüfen, anschließend bewusst zu B wechseln. Erwartet wird ein getrennter Bestand.
2. In A zwei Teams und zwei Saisons anlegen. Ein Profil erstellen und demselben Spieler zwei Zuordnungen mit verschiedenen Nummern geben. Die erste Saison in die zweite übernehmen. Beim Wechsel die unveränderten Nummern und ursprünglichen Zuordnungen prüfen.
3. Im Profil Blockreichhöhe 270 cm und beidarmige Standreichhöhe 220 cm erfassen. Erwartet sind 50 cm Sprunghöhe. Eine weitere Messung ohne Standreichhöhe erfassen. Erwartet ist ein Strich beim Ergebnis. Nach Korrektur muss die ältere Zeile erkennbar erhalten bleiben.
4. Eine gültige CSV mit Umlauten öffnen, die Vorschau prüfen und übernehmen. Eine fehlerhafte Zeile und eine mögliche Dublette müssen den Import blockieren. Den Kader exportieren. Zwei bewusst gewählte Duplikatprofile zusammenführen und die Messhistorie sowie die bestehende Zuordnung am Ziel prüfen.
5. Gegner nur mit Namen anlegen, danach Notizen und optionalen Kader ergänzen. Archivieren und über den Archivfilter wiederfinden.
6. Als installierte PWA online starten. Flugmodus aktivieren, einen synthetischen Datensatz erfassen, die PWA schließen und erneut öffnen. Die lokale Änderung muss sichtbar sein. Nach Wiederverbindung muss sie im richtigen Vereinsbestand erscheinen. Parallel am zweiten Gerät eine andere Änderung erzeugen und prüfen, dass ein Revisionskonflikt sichtbar bleibt.
7. Gerät online widerrufen, anschließend auf dem zuvor offline arbeitenden Gerät das Netz wieder aktivieren. Der Zugriff auf den alten Bestand wird bei erneuter Prüfung gesperrt. Hell-/Dunkelwechsel, 44-px-Bedienflächen, Tastaturfokus und horizontales Layout auf beiden Geräten prüfen.

## Gehostete Abnahme

Die lesende Prüfung des Supabase-Testprojekts `cpwnbzumbysoaxvcbcoo` zeigte die Phase-03-Migration noch nicht. Vercel lieferte für den Phase-03-Branch keinen Override für `APP_ORIGIN`. GPT Work koordiniert die additive Migration `20261205162659_club_rosters.sql`, die exakte Preview-Origin und die synthetischen Testfreigaben. Der lokale Lauf bindet ein eigenes Wegwerf-PostgreSQL an PostgREST. Die gehostete Berechtigungsprüfung und die physische Geräteabnahme stehen aus.
