# Persönliche Schlussabnahme · Volleyball Performance

**Arbeitsfassung vom 07.12.2026.** Maurice prüft erst nach der technischen Abnahme von Phase 11. Codex führt die technischen Tests aus. GPT Work trägt für den Schlussstand Nachweise, tatsächliche Beschriftungen und betroffene Prüfpunkte ein.

**Prüfling:** Version ______ · Commit ______ · geschützte Testadresse ______ · Datum ______ · iPad/OS ______ · iPhone/OS ______ · Browser/PWA ______.

**Vorbereitung:** Installationsanleitung aus dem Abnahmepaket verwenden. „Tablet“ bedeutet iPad quer, „Telefon“ iPhone hochkant. A und B sind getrennte synthetische Vereine. Die Testleitung stellt vorbereitete Kader, Spielstände kurz vor Satz-/Spielende, Turniere, Sollwerte und CSV-Dateien bereit. Ein zweiter Lesebrowser dient der Prüfung geteilter Berichte. Alle Handlungen erfolgen über die App. Zugangsschlüssel und private Berichtslinks nicht in das Fehlerprotokoll kopieren.

**Automatik:** „Offen“ bedeutet, dass der vollständige Ablauf am finalen Build noch nachgewiesen werden muss. „Teil P01/P02/P03“ verweist auf bereits geprüfte Teile früherer Implementierungsstände. Diese Nachweise sind keine Abnahme des finalen Builds. In Phase 11 je Zeile den SHA, Testlauf und das Ergebnis verlinken. Simulation und physisches Gerät getrennt benennen. [Phase 01](../reports/PHASE-01-REPORT.md) · [Phase 02](../reports/PHASE-02-REPORT.md) · [Phase 03](../reports/PHASE-03-REPORT.md)

**Eintragen:** ✓ bestanden, ✗ Fehler oder ? nicht geprüft. Bei einem Fehler Schritt, Gerät und tatsächliches Ergebnis angeben. P0 = möglicher Datenverlust oder unberechtigter Zugriff, P1 = fachlich falsches Ergebnis oder blockierter Hauptablauf, P2 = Einschränkung mit Ausweichweg, P3 = kleine optische Abweichung. Die endgültige Einstufung richtet sich nach dem beobachteten Fehler.

Die Kennungen verweisen auf die [Master-Checkliste](../requirements/MASTER-CHECKLIST.md), die [V2-Entscheidungen](../spec/v2.0/docs/16-DECISION-REGISTER.md), die [Solltests](../spec/v2.0/docs/15-ACCEPTANCE-TESTS.md) und die [17 freigegebenen Ansichten](../spec/v2.0/docs/17-IPAD-APPROVALS.md).

## A · Verein, Mannschaft und Saison vorbereiten

| Nr. | Funktionsbereich | Anforderungs-ID | Gerät | Voraussetzung | Handlung | Erwartetes Ergebnis | Automatik | Persönliche Bewertung | Fehler | Priorität |
|---|---|---|---|---|---|---|---|---|---|---|
| A01 | Vereinszugang S17 | VP-13-001, VP-13-002, VP-13-008 | Beide | Zugänge A/B | Tablet für A freigeben, Telefon für B. Vereinsprofil und Mannschaftsliste vergleichen. | Beide Geräte zeigen ausschließlich den jeweiligen Verein. Die Freigabe verlangt kein Spielerkonto. | Teil P01/P03 | _____ | _____ | P0 |
| A02 | Mannschaften und Kader S12 | VP-04-001, VP-04-002, VP-02-002, J11 | Tablet | A, erste Saison | Zwei Teams anlegen. Ein Profil mit Haupt- und Nebenposition beiden Teams mit unterschiedlichen Nummern zuordnen. Nach dem Nachnamen suchen. | Ein Vereinsprofil mit zwei Teams. Die Nummer gehört zur jeweiligen Kaderzuordnung. | Teil P03 | _____ | _____ | P1 |
| A03 | Saison und Gegner S12 | VP-04-005, VP-04-006, VP-02-005 | Tablet | A02, Folgesaison | Kader übernehmen. In der neuen Saison die Nummer ändern. Alte Saison öffnen. Gegner nur mit Namen anlegen, Notiz ergänzen, archivieren und wiederfinden. | Alte Nummer und Kader bleiben erhalten. Der archivierte Gegner enthält die Notiz. | Teil P03 | _____ | _____ | P1 |
| A04 | CSV und Zusammenführen S12 | VP-04-006, VP-02-002 | Tablet | Fehlerhafte und gültige CSV sowie zwei Dublettenprofile | Fehlerhafte Datei in der Vorschau öffnen, dann gültige importieren und exportieren. Dublette gezielt mit dem gewünschten Zielprofil zusammenführen. | Kein Teilimport bei Fehlern. Umlaute und Nummern stimmen. Ziel enthält beide Historien; Quelle ist archiviert. | Teil P03 | _____ | _____ | P0 |
| A05 | Messhistorie S13 | VP-04-004, J15, J16 | Tablet | A02 | Blocksprung mit beidarmiger Standreichhöhe 220 cm und erreichter Höhe 270 cm erfassen. Auf 272 cm korrigieren. Versuch ohne Basis speichern. | 50 cm und korrigiert 52 cm. Original bleibt nachvollziehbar. Fehlende Basis ergibt keinen erfundenen Wert. | Teil P03 | _____ | _____ | P1 |

## B · Ein vollständiges Spiel mit mehreren Sätzen erfassen

| Nr. | Funktionsbereich | Anforderungs-ID | Gerät | Voraussetzung | Handlung | Erwartetes Ergebnis | Automatik | Persönliche Bewertung | Fehler | Priorität |
|---|---|---|---|---|---|---|---|---|---|---|
| B01 | Spielbetrieb und Einrichtung S02/S03 | F02, F07, F08, F09, VP-06-008 | Tablet | Testkader, Mixed-Vorlage mit zwei Frauen | Gegner und Regeln wählen. Sechs Spieler aufstellen, mit einer ungültigen Mixed-Aufstellung den Start versuchen. Korrigieren, Seite und ersten Aufschlag wählen. Zusammenfassung bestätigen. | Ungültiger Start wird verständlich abgelehnt. Genau ein Spiel startet mit den bestätigten Werten. | Offen | _____ | _____ | P1 |
| B02 | Bewertungen S04 | D06, D09, D20, VP-07-019, VP-07-022 | Tablet | B01 | Feldspieler antippen, Legende öffnen. Ass per Doppeltipp erfassen. Spieler wechseln, Undo antippen. Lob wählen und zwei Angriffe erfassen. | Ein Ass zählt als ein Ereignis. Undo entfernt dieses Ereignis. Gewählte Angriffsart bleibt beim zweiten Angriff aktiv. | Offen | _____ | _____ | P1 |
| B03 | Punkte, Rotation und Wechsel S04 | VP-06-004, VP-06-006, VP-06-008, E07 | Tablet | Gegner hat Aufschlag | Eigenen Punkt eintragen. Rotation und Aufschlag prüfen. Feld-/Bankspieler tauschen, regelwidrigen Mixed-Wechsel versuchen. Taktische Annahmeformation ändern. | Genau eine Rotation bei Aufschlaggewinn. Wechsel betrifft die ausgewählten Personen. Regelprüfung entspricht Vorlage; taktische Anzeige ändert die Aufschlagfolge nicht. | Offen | _____ | _____ | P1 |
| B04 | Auszeit und Satzwechsel S05 | F10, F11, F14, F15 | Tablet | Vorbereiteter Satz kurz vor Ende, Rotation gegenüber Start verändert | Auszeit nehmen, kurz warten und fortsetzen. Letzten Punkt eintragen. Satz abschließen, vorgeschlagene Aufstellung prüfen und neuen Satz beginnen. | Auszeituhr zählt aufwärts. Kompakter Dialog bietet die vorherige Startaufstellung an. Satznummer und -stand stimmen. | Offen | _____ | _____ | P1 |
| B05 | Spielabschluss und Berichtigung S02/S04/S05 | F17, F18, F19, F20, VP-05-008 | Tablet | Mehrsatzspiel und Sollblatt | Entscheidungssatz fortsetzen und Spiel abschließen. Letzten Satz wieder öffnen, einen falsch verbuchten Punkt berichtigen und erneut abschließen. | Ein Spiel im Archiv, richtige Satzfolge, nachvollziehbare Korrektur und Ergebnis laut Sollblatt. | Offen | _____ | _____ | P1 |
| B06 | Tracking im Spiel S04/S09 | E03, E13, E14, E15 | Telefon | Spiel mit Seitenwechsel | Zwei Feldpunkte ohne Spielerbewertung setzen, nach dem Seitenwechsel einen weiteren. Zwischen Satzansichten wechseln. | Alle Punkte des gewählten Satzes sind sichtbar, neuester hervorgehoben. Teamfarben bleiben korrekt; Marker ändern den Punktestand nicht. | Offen | _____ | _____ | P1 |

## C · Turniertag

| Nr. | Funktionsbereich | Anforderungs-ID | Gerät | Voraussetzung | Handlung | Erwartetes Ergebnis | Automatik | Persönliche Bewertung | Fehler | Priorität |
|---|---|---|---|---|---|---|---|---|---|---|
| C01 | Turnieranlage und Schnellstart S02/S03/S10 | VP-05-004, VP-05-005, H09, H10, H16 | Tablet | A, zwei Gegner, Saisonkader | Turnier anlegen; zwei Spiele mit verschiedenen Gegnern starten. Kader/Regeln für Spiel 2 anpassen. Bei laufendem Spiel Turnierabschluss versuchen, dann beide Spiele und Turnier abschließen. | Beide Ergebnisse gehören zum Turnier. Spiel 1 behält seinen Kader. Laufendes Spiel verhindert versehentlichen Abschluss. | Offen | _____ | _____ | P1 |
| C02 | Gastspieler S10/S12 | J20, J21, P11 | Tablet | Zwei Turniere | Gast im ersten Turnier einsetzen. Im zweiten Turnier und im regulären Kader suchen. Anschließend als reguläres Profil übernehmen. | Gast zunächst nur im ursprünglichen Turnier. Übernahme schafft eine eigene Identität; Gaststatistik bleibt beim Turniereinsatz. | Offen | _____ | _____ | P1 |
| C03 | Turnierauswertung S06/S07/S10 | H12, H13, H18, H19, VP-08-018 | Tablet | Zwei Referenzspiele mit unterschiedlichen Aktionszahlen und Sollblatt | Beide Spiele gemeinsam wählen, Team und Spieler vergleichen. Danach nur Spiel 2 wählen. | Stichproben folgen der Auswahl. Gepoolter Tageswert und Einzelwerte stimmen mit dem Sollblatt überein. | Offen | _____ | _____ | P1 |

## D · Parallel erfassen und Zugriffe steuern

| Nr. | Funktionsbereich | Anforderungs-ID | Gerät | Voraussetzung | Handlung | Erwartetes Ergebnis | Automatik | Persönliche Bewertung | Fehler | Priorität |
|---|---|---|---|---|---|---|---|---|---|---|
| D01 | Beitritt und Aufgaben S17/S04 | VP-09-001, VP-09-002, VP-09-007, VP-09-009, N15 | Beide | Tablet steuert laufendes Spiel | Telefon per Einladung beitreten lassen. Vor der Freigabe lesend öffnen. Nur Annahme zuweisen. Auf beiden Geräten parallel unterschiedliche Aktionen erfassen. | Telefon sieht aktuellen Stand und nur zugewiesene Schreibaktionen. Beide Beiträge erscheinen einmal. Punkte kontrolliert ein einziges Gerät. | Offen | _____ | _____ | P0 |
| D02 | Rollenwechsel und Ende S17 | VP-09-004, VP-09-005, VP-09-008, VP-09-010, VP-09-014 | Beide | D01 | Punktsteuerung wechseln, Punkt buchen. Einladungsrecht widerrufen, alten Spielcode erneut öffnen. Zweites Gerät entfernen und solo weiterarbeiten. | Nur die neue Steuerung kann Punkte ändern. Alter Code erlaubt keine weiteren Beiträge. Bereits bestätigte Ereignisse bleiben erhalten. | Offen | _____ | _____ | P0 |
| D03 | Gerätewiderruf S17 | VP-13-008, VP-13-009 | Beide | Beide für A autorisiert; Schlüssel für B | Telefon offline nehmen und am Tablet einzeln widerrufen. Wieder verbinden, dann für B freigeben und nach dem Team von A suchen. | Nach Verbindung endet der Zugriff auf A. A bleibt am Tablet verfügbar. B zeigt keine Daten von A. | Teil P01/P03 | _____ | _____ | P0 |

## E · Offline erfassen, neu starten und synchronisieren

| Nr. | Funktionsbereich | Anforderungs-ID | Gerät | Voraussetzung | Handlung | Erwartetes Ergebnis | Automatik | Persönliche Bewertung | Fehler | Priorität |
|---|---|---|---|---|---|---|---|---|---|---|
| E01 | Offline-Spiel S04 | VP-10-001, VP-10-002, VP-10-003, VP-10-008 | Tablet-PWA | App und Testspiel einmal online geöffnet | Flugmodus einschalten. Eine Aktion erfassen und eine korrigieren. App schließen, über das Symbol öffnen und Spiel fortsetzen. Wieder verbinden. | Stand und Korrektur überstehen den Neustart. Ausstehende Aktionen sind sichtbar und erscheinen nach Verbindung genau einmal. | Teil P01/P03 | _____ | _____ | P0 |
| E02 | Revisionskonflikt S12 | VP-04-005, VP-10-003, VP-10-007 | Beide | Beide sehen Bestand A | Telefon offline schalten und neuen Gegner speichern. Am Tablet anderen Gegner online speichern. Telefon verbinden, Konflikt lesen, bewusst Serverstand wählen. | Entwurf bleibt bis zur Entscheidung erhalten. Der neuere Servereintrag wird nicht still überschrieben. | Teil P03 | _____ | _____ | P0 |
| E03 | Verspätete Aktion und Sicherung S04/S11 | VP-10-005, VP-10-006, VP-10-007, VP-10-010 | Beide | Geteiltes Spiel, separater Wiederherstellungsbestand | Erfasser offline nehmen; am Tablet Satz wechseln. Auf Telefon Bewertung erfassen, verbinden und unklaren Kontext klären. Testbackup im bereitgestellten Wiederherstellungsbestand öffnen. | Verspätete Bewertung bleibt erhalten; Zuordnung kann geprüft werden. Wiederhergestellte Spiele, Kader und Messungen stimmen mit der Sicherung überein. | Offen | _____ | _____ | P0 |

## F · Team, Spieler, Aufstellung und Entwicklung auswerten

| Nr. | Funktionsbereich | Anforderungs-ID | Gerät | Voraussetzung | Handlung | Erwartetes Ergebnis | Automatik | Persönliche Bewertung | Fehler | Priorität |
|---|---|---|---|---|---|---|---|---|---|---|
| F01 | Dashboard und Teamanalyse S01/S06 | VP-11-001, VP-11-006, VP-08-003, VP-08-005, VP-08-020 | Tablet | Sollspiel mit Annahmen Fehler/Gut/Perfekt und ohne Zuspiele | Dashboard auf Sollspiel filtern. Mannschaftsleistung öffnen und Annahme-/Zuspieldetails antippen. | Annahme zeigt drei Aktionen und 58,33 % vor Anzeigerundung. Stichprobe klein. Bei Zuspiel steht kein Wert. | Offen | _____ | _____ | P1 |
| F02 | Spieler, Vergleich und Entwicklung S07/S13 | VP-11-014, VP-11-016, VP-11-019, VP-11-020, VP-11-030, VP-11-032 | Tablet | Zwei synthetische Spieler unterschiedlicher Rolle und Sollblatt | Spieleranalyse und Satzfilter wählen. Zwei Spieler vergleichen, Angriffsarten und chronologischen Verlauf öffnen. Athletikprofil separat ansehen. | Referenz, Rolle, Zeitraum und Stichprobe sind erkennbar. Spielwerte entsprechen dem Sollblatt. Körpermessungen verändern die Spielperformance nicht. | Offen | _____ | _____ | P1 |
| F03 | Rotation und Aufstellung S08 | VP-11-023, VP-11-024, VP-11-025, VP-11-026 | Tablet | Sollrotation mit 3 von 4 gewonnenen Ballwechseln bei Gegneraufschlag | Rotation im Referenzsatz antippen. Sechserkombination, Ballwechsel und Vorher-/Nachherwerte einer Auszeit öffnen. | Annahme-Punktquote 75 %. Sechserkombination stimmt. Fehlender Nenner bleibt leer, Vergleich nach Auszeit enthält keine Kausalbehauptung. | Offen | _____ | _____ | P1 |
| F04 | Trackinganalyse S09 | E03, E14, G19, VP-11-034 | Tablet | Zwei Sätze mit Seitenwechsel, drei Innenpunkte, ein Außenpunkt, ein leerer Satz | Punkte, Zonen und Heatmap öffnen. Sätze gemeinsam, dann einzeln auswählen. Leeren Satz prüfen. | Teamhälften bleiben richtig orientiert. Innenstatistik zählt drei Punkte. Für den leeren Satz erscheint keine erfundene Heatmap. | Offen | _____ | _____ | P1 |
| F05 | Athletik-Testserie S13 | QA28, QA46, T21, K23, K25 | Tablet | Vorbereitete Sprungserie und separat freigegebenes Sprintprotokoll im Abnahmepaket | Einarmige Basis 240 cm und erreichte Höhen 300 und 305 cm in einer Serie erfassen. Mittel- und Bestwert öffnen. Später neue Körpermessung eintragen, anschließend Sprintserie nach beigelegtem Protokoll erfassen. | Sprünge 60 und 65 cm, Bestwert 65 cm, Mittel 62,5 cm. Neue Körpermessung lässt die Serie unverändert. Sprint-Ergebnisse und Einheiten folgen dem freigegebenen Protokoll. Ohne bestätigte Methode bleibt der Sprintfall offen. | Offen | _____ | _____ | P1 |

## G · Archiv, PDF und Berichtszugriff

| Nr. | Funktionsbereich | Anforderungs-ID | Gerät | Voraussetzung | Handlung | Erwartetes Ergebnis | Automatik | Persönliche Bewertung | Fehler | Priorität |
|---|---|---|---|---|---|---|---|---|---|---|
| G01 | Archiv und Berichtigung S11 | I06, I10, VP-12-001, VP-12-002, VP-12-003, VP-12-004 | Beide | Synchronisiertes Turnier und separates Archiv-Testspiel | Am Telefon Turnierordner durchsuchen und Spielanalyse öffnen. Separates Spiel korrigieren, ausblenden und wiederherstellen. Am Tablet neu öffnen. | Ein wiederhergestelltes Spiel, aktueller Stand, nachvollziehbare Änderungen und passende Analyse. | Offen | _____ | _____ | P1 |
| G02 | PDF-Ausgabe S15 | VP-12-006, VP-12-007, VP-12-008, VP-12-009, VP-12-011, VP-12-013 | Beide | Zwei Spiele mit zwei Spielern und Sollbericht | Team- und Spielerberichte für beide Spiele wählen; Einzel-PDFs, gemeinsames Dokument und ZIP öffnen. Saisonbericht ansehen. Teilen-Menü am Telefon öffnen und abbrechen. | Auswahl, Summen und Stichproben stimmen. A4-Seiten lesbar. Einzelbericht enthält nur freigegebene persönliche Details. Abbrechen versendet nichts. | Offen | _____ | _____ | P0 |
| G03 | Links und Widerruf S17/S15 | VP-13-004, VP-13-005, VP-13-006, VP-13-007 | Beide | Bericht aus G02, separater Lesebrowser | Freigabe nur für eine Person erstellen. Link im Lesebrowser öffnen. Autorisierte Korrektur speichern, Bericht neu laden. Link widerrufen und erneut öffnen. | Freigegebener Bericht aktualisiert sich ohne PIN. Leser hat keine Hauptnavigation oder Bearbeitungsrechte. Nach Widerruf ist der Onlinezugang gesperrt. | Offen | _____ | _____ | P0 |

## H · Design, Bedienbarkeit und Einstellungen

| Nr. | Funktionsbereich | Anforderungs-ID | Gerät | Voraussetzung | Handlung | Erwartetes Ergebnis | Automatik | Persönliche Bewertung | Fehler | Priorität |
|---|---|---|---|---|---|---|---|---|---|---|
| H01 | Navigation, Dashboard-Layout und Fokus S01/S02/S04/S16 | VP-03-002, VP-03-003, VP-03-004, VP-11-003 | Tablet, Telefon, Desktop | Startseite, Testspiel | Fünf Hauptbereiche öffnen. Tablet-Seitenleiste und schwebende Telefonleiste benutzen. Fokusmodus betreten/verlassen. Dashboard-Karte verschieben und skalieren, neu starten. | Orientierung und Touchziele funktionieren auf allen Größen. Live-Steuerung erreichbar. Gespeichertes Dashboard-Layout kehrt zurück. | Teil P02 | _____ | _____ | P2 |
| H02 | Material, Hintergründe und Einstellungen S16 | VP-03-001, VP-03-005, VP-03-008, ES01–10 | Beide | Standardmotive, synthetisches eigenes Bild | Hell/Dunkel/Automatik testen, Systemdarstellung wechseln. Palette und drei Glasstufen wählen. Ball/Halle/Angriff und eigenes Bild wählen; Unschärfe/Abdunklung ändern. App erneut öffnen. | Auswahl hält. Text, Dialoge und aktive Bedienfelder bleiben lesbar. Bewertungsfarben sind unabhängig vom Vereinsakzent. Eigener Hintergrund lässt sich entfernen. | Teil P02 | _____ | _____ | P2 |
| H03 | Installation und lokale Optionen S16 | VP-03-005, VP-15-002, VP-15-003 | Beide | Anleitung, geschützte Testadresse | Test-App auf beiden Home-Bildschirmen öffnen. Version ansehen, Bewegung reduzieren und nur persönliche Darstellung zurücksetzen. Kader öffnen. | Eigenständige App zeigt richtige Version. Animation reagiert auf Einstellung. Kader bleibt erhalten. | Teil P01/P02 | _____ | _____ | P1 |

## I · Training planen und durchführen

| Nr. | Funktionsbereich | Anforderungs-ID | Gerät | Voraussetzung | Handlung | Erwartetes Ergebnis | Automatik | Persönliche Bewertung | Fehler | Priorität |
|---|---|---|---|---|---|---|---|---|---|---|
| I01 | Bibliothek und Editor S14 | K01, K09, K10, K11 | Tablet | Synthetische Bibliothek | Nach Disziplin filtern, Übung mit Material anlegen. Spieler, Ballweg und Laufweg setzen. Zwei benannte Phasen mit Dauer speichern und wieder öffnen. | Beschreibung und Skizze bleiben. Laufweg gelb gestrichelt, Ballweg blau durchgezogen. Phasen lassen sich unterscheiden. | Offen | _____ | _____ | P1 |
| I02 | Plan und Trainingsansicht S14 | K05, K06, K13, K17 | Beide | I01 und statische Übung | Beide Übungen zum Plan hinzufügen, Reihenfolge und Dauer ändern. Vorlage speichern/laden. Stoppuhr, Pause, Neustart und Tempo der Animation nutzen. | Plan behält Reihenfolge und Dauer. Stoppuhr zählt aufwärts, Animation folgt Phasen. Statische Übung bleibt nutzbar. | Offen | _____ | _____ | P1 |
| I03 | Empfehlungen und Trennung S14/S06 | K18, K21, VP-14-002 | Tablet | Referenzteam und Team ohne Daten | Team- und Spielerempfehlungen vergleichen, dann Team ohne Daten öffnen. Übung durchführen, Zahl der letzten Spielaktionen vergleichen. | Empfehlungen passen zur Auswahl. Fehlende Grundlage erkennbar. Training verändert Spielstatistik nicht. | Offen | _____ | _____ | P1 |

## Übergabepaket nach Phase 11

GPT Work befüllt und prüft diese Tabelle unmittelbar vor der persönlichen Schlussabnahme. Vorbereitete Spiele und Turniere haben einen nachvollziehbaren Ausgangsstand und ein Sollblatt, sodass sich fehlgeschlagene Schritte gezielt wiederholen lassen.

| Bestandteil | Übergabefeld |
|---|---|
| Geschützte Adresse, Versionsnummer, Commit und technischer Abschlussbericht | Offen |
| Privat übergebene Testvereine A/B, Beispielteams, Spieler und Gerätesitzungen | Offen |
| Vorbereitete Spiele, Turniere, Konfliktfall, Beispielübungen, CSV-Dateien und Sollwerte | Offen |
| Checkliste und druckbare A4-PDF derselben Version | Offen |
| Testzusammenfassung aller elf Phasen mit SHA, Testumgebung, Ergebnis und Nachweis | Offen |
| Anforderungsmatrix, Vergleich der 17 Oberflächen und acht V3-Materialreferenzen; fehlende Einzeloriginale kennzeichnen | Offen |
| Einschränkungen und Restrisiken, etwa iOS-Speicherbereinigung, reale Geräteleistung, Systemdialoge und Touchgefühl | Offen |
| Installationsanleitung für Test-PWA auf iPad und iPhone ohne Entwicklerwerkzeuge | Offen |
| Zeitbedarf A–I aus einem Probedurchlauf einschließlich Gerätewechsel und Wiederherstellung | Offen |

## Nachprüfung

GPT Work bewertet gemeldete Fehler und verknüpft Prüfnr., Anforderungs-ID, Beschreibung und Auswirkung. Codex dokumentiert Fix-Commit und Regressionstest. Maurice erhält die betroffenen Prüfnrn. mit Sollstand und Änderungsgrund erneut. Eine vollständige Wiederholung setzt eine begründete erhebliche übergreifende Änderung voraus. Persönliche Gesamtentscheidung und anschließende Produktivfreigabe getrennt dokumentieren.

| Befund | Prüfnr. | Betroffener Build | Fix-Commit und automatischer Beleg | Persönliche Nachprüfung | Ergebnis |
|---|---|---|---|---|---|
| _____ | _____ | _____ | _____ | _____ | _____ |
