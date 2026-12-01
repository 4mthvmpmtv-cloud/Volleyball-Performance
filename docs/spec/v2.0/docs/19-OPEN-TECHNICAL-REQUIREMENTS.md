# Offene technische Anforderungen V2.0

Stand 01.12.2026. **Alle Punkte sind offen bzw. erneut zu verifizieren**, nicht als erledigt bewertet. Prioritäten aus Abschlussübersicht: P0 zuverlässiger Spielbetrieb, P1 Funktionsumfang, P2 Feinschliff. Die Phase ist ein vorgeschlagener Klärungs-/Umsetzungszeitpunkt, kein eigenständiger Arbeitsauftrag. Entscheidungen mit fachlicher Auswirkung vor Implementierung bestätigen lassen.

| ID | Priorität | Phase | Thema |
|---|---|---|---|
| T01 | P0 | 01 | Testumgebung / bestehendes Grundgerüst |
| T02 | P0 | 01/05 | Geräteautorisierung |
| T03 | P0 | 01/03 | Vereinsisolation |
| T04 | P0 | 04 | Offline-Spielbetrieb |
| T05 | P0 | 05 | Mehrgeräte-Sync |
| T06 | P0 | 04/05 | Doppelaktionen und Score |
| T07 | P0 | 03/04 | Regelvorlagen |
| T08 | P0 | 04/06 | Doppeltipp und Korrektur |
| T09 | P0 | 06 | Statistikengine |
| T10 | P0 | 04/05 | Undo und Ereigniskorrektur |
| T11 | P0 | 07 | Cloudarchiv |
| T12 | P0 | 01/05/10 | Backups und Restore |
| T13 | P0 | 03/05 | Rollen und Zugriffsschutz |
| T14 | P1 | 07 | Historische Korrektur |
| T15 | P1 | 06 | Rotation und Aufstellung |
| T16 | P1 | 04/06 | Trackingkoordinaten |
| T17 | P1 | 08 | PDF-Renderer |
| T18 | P1 | 08 | Teilen und Berichtslinks |
| T19 | P1 | 02 | Hintergrundbilder |
| T20 | P1 | 09 | Übungsanimation |
| T21 | P1 | 09 | Athletiktests |
| T22 | P1 | 02/10 | Responsive Geräte |
| T23 | P1 | 06/09 | Empfehlungslogik |
| T24 | P2 | 02/10 | Englisch |
| T25 | P2 | 02/10 | Tastatursteuerung |
| T26 | P2 | 02/10 | Animationen und Leistung |
| T27 | P2 | 09 | Übungskatalog |

## T01 – Testumgebung / bestehendes Grundgerüst
**P0 · Phase 01 · offen**

Branch/PR/CI, Supabase-Testprojekt und getrennte Test-URL tatsächlich verifizieren; migrationssichere Testdaten, Umgebungsvariablen und getrennte Produktivkonfiguration.

**Abnahmeevidenz:** CI-Log, Commit, Test-URL und Isolation nachweisen; kein main-Merge.

**Tests:** QA01,QA12,QA32,QA47.

## T02 – Geräteautorisierung
**P0 · Phase 01/05 · offen**

Sicherer serverseitiger Gerätezugriff ohne klassische Anmeldung, Verwaltungsschlüssel-Verifikation, Rotation/Recovery, Token-Lebensdauer, Speicherung und Rate-Limits definieren.

**Abnahmeevidenz:** Unberechtigtes Gerät kann nicht lesen/schreiben; Einzelwiderruf, Recovery und Schlüsselwechsel testen.

**Tests:** QA14,QA33,QA34.

## T03 – Vereinsisolation
**P0 · Phase 01/03 · offen**

Alle Tabellen, Storage, Realtime, Serverfunktionen und Berichte auf Mandant/Spiel/Rolle beschränken; Datenschutz, Jugend-/Bilddaten und Löschung klären.

**Abnahmeevidenz:** Negativtests mit zwei Testvereinen, manipulierten IDs und direkten API-Anfragen.

**Tests:** QA14,QA38.

## T04 – Offline-Spielbetrieb
**P0 · Phase 04 · offen**

Aktive Spiel-, Satz-, Aufstellungs-, Tracking- und Aktionsdaten transaktional lokal sichern; Reload, PWA-Neustart, Netzverlust; Outbox und Status.

**Abnahmeevidenz:** Fünf-Satz-Spiel bei Netzverlust ohne verlorene Aktionen; nach Sync konsistent.

**Tests:** QA07,QA12,QA30.

## T05 – Mehrgeräte-Sync
**P0 · Phase 05 · offen**

Kanonische Ereignisreihenfolge, Serverversionen, deduplizierte Outbox, Retry/Ack, Konflikte bei Korrekturen und Reconnect; Offline-Rechtewechsel.

**Abnahmeevidenz:** 2–4 Clients, konkurrierende und verzögerte Zustellungen, kein stilles Verwerfen.

**Tests:** QA12,QA13,QA33,QA35.

## T06 – Doppelaktionen und Score
**P0 · Phase 04/05 · offen**

Exklusives Punkteschreiberrecht, atomare Übergabe; Idempotenz je Event-ID, fachliche Doppelstatistik/Tracking durch Aufgabenverteilung oder Klärungsprozess verhindern.

**Abnahmeevidenz:** Retry zählt einmal; parallele alte/neue Schreiberrechte verweigert; Doppeltipp ein Kontakt.

**Tests:** QA08,QA09,QA33,QA35.

## T07 – Regelvorlagen
**P0 · Phase 03/04 · offen**

Je Wettbewerb Satzanzahl/-ziele, Vorsprung, Aufschlag, Seitenwechsel, Wechsel-/Auszeitregeln, Mixed zwei Frauen, Libero und freies System fachlich prüfen.

**Abnahmeevidenz:** Gültige/unzulässige Starts, Wechsel, Satz-/Spielabschluss, Entscheidungssatz und Mixed testen.

**Tests:** QA06,QA07,QA36.

## T08 – Doppeltipp und Korrektur
**P0 · Phase 04/06 · offen**

Konkrete Zuordnung Maximum und geblockter Angriff, Zeitfenster, Halten Minus, Einzel-/Doppeltipp ohne doppelte Aktion, schnelle Spielerwechsel; Sonderfälle bestätigen.

**Abnahmeevidenz:** Alle gültigen Stufen und Timinggrenzen, Doppeltipp atomar, keine Punkte aus Qualität.

**Tests:** QA08,QA09,QA10.

## T09 – Statistikengine
**P0 · Phase 06 · offen**

Aktionsgewichtung, Null/fehlend, fehlende Gewichte, Gewichtsversion, Positionswechsel, Indexreferenz/Abdeckung, 3-Spiel-Glättung, Effizienz/Punktquote und unvollständige Spiele; Definitionen verbindlich klären.

**Abnahmeevidenz:** Deterministische Unit-Tests, identische Werte auf allen Screens/PDF, Versionswechsel nachvollziehbar.

**Tests:** QA15–19,QA37,QA40.

## T10 – Undo und Ereigniskorrektur
**P0 · Phase 04/05 · offen**

Zielereignis, Berechtigungen, globale vs. persönliche Undo-Reihenfolge, Folgekaskade bei früherem Punkt, Satz-/Spiel-Wiederöffnung und Mehrgeräte-Korrektur definieren.

**Abnahmeevidenz:** Undo von Aktion, Tracking, Punkt, Rotation/Wechsel/Satzabschluss; Historie und Wiederberechnung konsistent.

**Tests:** QA10,QA11,QA35,QA40.

## T11 – Cloudarchiv
**P0 · Phase 07 · offen**

Idempotente Archivierung, Aktualisierung bei Zugriff, Status unvollständig, Cloudstatus und Team/Saison/Turnier-Zuordnung; offline lokale Outbox erhalten.

**Abnahmeevidenz:** iPad-Spiel auf anderem autorisiertem Gerät vollständig öffnen; keine doppelte Archivierung.

**Tests:** QA21–23,QA41.

## T12 – Backups und Restore
**P0 · Phase 01/05/10 · offen**

Tarif, Intervall, Aufbewahrung, Zugriff auf Sicherungen, Wiederherstellungsverfahren und RPO/RTO vereinbaren; keine behauptete Sicherung ohne Beleg.

**Abnahmeevidenz:** Restore in getrennte Testumgebung protokollieren; Konsistenz und Isolation prüfen.

**Tests:** QA31,QA47.

## T13 – Rollen und Zugriffsschutz
**P0 · Phase 03/05 · offen**

Adminrecht vs. Spielrolle, Haupt-Erfasser, read-only Beitritt, Rechte Punkte/Statistik/Tracking, Hauptrollenübergabe/Entzug/Offline-Widerruf.

**Abnahmeevidenz:** Read-only/entzogene Rechte auch via direkte API unwirksam; alte bestätigte Aktionen bleiben.

**Tests:** QA13,QA14,QA33,QA34.

## T14 – Historische Korrektur
**P1 · Phase 07 · offen**

Geschützter vollständiger Ereigniseditor, Änderungsgrund/Audit, freie Neuzuordnung, Papierkorb/Restore/Endlöschung, Auswirkungen auf Referenz und Berichte.

**Abnahmeevidenz:** Änderung nachvollziehbar, Berichte neu, keine fremdvereinsübergreifende Zuordnung.

**Tests:** QA11,QA23,QA41.

## T15 – Rotation und Aufstellung
**P1 · Phase 06 · offen**

Vor-Ballwechsel-Position/Aufschlag/Rotation; relative Satzrotation, exakte 6er-Kombination, Qualität je Aufstellung, 3/3-Ereignisvergleich und Timeline.

**Abnahmeevidenz:** Definierte Rally-Folge mit Wechseln/Rotationen und Quoten-/Netto-Tests.

**Tests:** QA19,QA39.

## T16 – Trackingkoordinaten
**P1 · Phase 04/06 · offen**

Einheitliche Speicherung, Teamzuordnung unabhängig von Seite, Satzstartreferenz vs. Segment im fünften Satz, Netz-/Ausgrenzen, Zonen und Heatmap-Skala; optionale Verknüpfungen.

**Abnahmeevidenz:** Beide Seiten, 180°-Rotation, Entscheidungssatz, Auszonen nicht in Analyse, korrekte Zonen/Filter.

**Tests:** QA20,QA36,QA42.

## T17 – PDF-Renderer
**P1 · Phase 08 · offen**

Echte PDF-Ausgabe A4, Seitenumbrüche, Schriften, Diagramme, Farben, Dateinamen/Kollisionen; kein abgeschnittener Inhalt.

**Abnahmeevidenz:** Datei maschinell und visuell prüfen; Einzelspiel einseitig soweit möglich; Mehrspiel/Folgeseiten.

**Tests:** QA25,QA43.

## T18 – Teilen und Berichtslinks
**P1 · Phase 08 · offen**

Native Share-/Download-Fallbacks auf iOS; scoped Token, kein PIN/Login, unbefristet bis Widerruf, nicht indexierbar; kein unberechtigter Zugriff.

**Abnahmeevidenz:** Link ohne Login nur freigegebener Bericht, Korrektur aktualisiert, Widerruf sperrt; PDF-Kopie unverändert.

**Tests:** QA26,QA38,QA43.

## T19 – Hintergrundbilder
**P1 · Phase 02 · offen**

Drei separate lizenzierte/erzeugte realistische Assets, Import iOS inkl. Formatprüfung, lokale Komprimierung/Persistenz, Bildausschnitt, Kontrast und Bereichsauswahl.

**Abnahmeevidenz:** Offline nach Reload, Upload/Entfernen/Undo, Vorlagenreferenz und Reset; Live neutral.

**Tests:** QA01,QA29,QA44.

## T20 – Übungsanimation
**P1 · Phase 09 · offen**

Editierbares Objekt-/Phasenmodell, Bewegungsarten, Dauer, simultane Wege, Vorschau/Playback; Lösch-/Undo-Konsistenz.

**Abnahmeevidenz:** Mehrphasige Übung bearbeiten, speichern, laden und abspielen; Lauf-/Ballwege unterscheidbar.

**Tests:** QA27,QA45.

## T21 – Athletiktests
**P1 · Phase 09 · offen**

Testmethoden, passende Reichhöhen, Mehrfachversuche, Mittel-/Bestwert, Schnelligkeit, optionale Maße und Korrekturhistorie.

**Abnahmeevidenz:** Historische Sprunghöhen ändern sich nicht bei neuer Reichhöhe; Methoden getrennt.

**Tests:** QA28,QA46.

## T22 – Responsive Geräte
**P1 · Phase 02/10 · offen**

iPhone Hochformat, Desktop Maus/Tastatur, iPad reale Größen, Kontrast/Safe Areas, PWA-Lifecycle und Installations-/Share-Dialoge.

**Abnahmeevidenz:** Physische iPad/iPhone-Abnahme, Browser/Viewport-Tests; mobile Entwürfe separat freigeben.

**Tests:** QA03–05,QA30,QA48.

## T23 – Empfehlungslogik
**P1 · Phase 06/09 · offen**

Reale Disziplinwerte, Mindeststichprobe, Referenz und Positionsgewichtung, freigegebener Katalog; keine Diagnose aus niedrigem Score.

**Abnahmeevidenz:** Keine Vorschläge ohne Daten; nachvollziehbarer Bezug; identisch in Spieleransicht/PDF.

**Tests:** QA18,QA27,QA45.

## T24 – Englisch
**P2 · Phase 02/10 · offen**

Alle sichtbaren Texte, Datum/Zahlen und PDF lokalisieren, deutsche freigegebene Begriffe erhalten.

**Abnahmeevidenz:** Keine Mischsprache und vollständige Locale-Tests.

**Tests:** QA29.

## T25 – Tastatursteuerung
**P2 · Phase 02/10 · offen**

Individuelle Shortcuts, Kollisionsprüfung, kein Trigger in Eingabefeldern, Doppelklick-Äquivalent.

**Abnahmeevidenz:** Desktop und externe iPad-Tastatur testen.

**Tests:** QA05.

## T26 – Animationen und Leistung
**P2 · Phase 02/10 · offen**

400 ms Rotation ohne Erfassungsblockade, reduzierte Bewegung, performante Charts/Glas, reale Touch-Größen und Farbschwellen.

**Abnahmeevidenz:** Schnelle Eingaben, CPU/Memory/Render-Verhalten, kein Verlust von Aktionen; Kontrast.

**Tests:** QA01,QA03,QA08,QA48.

## T27 – Übungskatalog
**P2 · Phase 09 · offen**

Fachlich ausgearbeitete Übungen, Material/Teilnehmer/Dauer und realistische Lauf-/Ballabläufe; Qualität prüfen.

**Abnahmeevidenz:** Freigegebene Inhalte, Filter/Details, keine erfundenen Übungen als reale Freigabe.

**Tests:** QA27,QA45.
