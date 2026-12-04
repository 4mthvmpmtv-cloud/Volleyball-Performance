# Prüf- und Abnahmekriterien

**Bezug:** A–P · Designregelwerk V2.0

Alle Fälle sind Soll-Tests, nicht bereits ausgeführte Prüfungen. Testdaten fiktiv, keine persönlichen Produktionsdaten. CI mindestens Lint, Typprüfung sofern vorgesehen, Unit-, Integrations-, Build-, E2E- und Abhängigkeitsprüfung. Reale Geräte zusätzlich, nicht nur Emulatoren.

| Test | Bereich | Erwartetes Ergebnis |
|---|---|---|
| QA01 | Design | Hell/Dunkel/System, 3 Glasstufen, Palette, Kontrast, reduzierte Bewegung |
| QA02 | Navigation | 5 Hauptbereiche, korrekte Team-/Saisonwahl und gemeinsamer Dashboardfilter |
| QA03 | iPad | Querformat mit Rotations-Halbfeld links, vollständigem Trackingfeld rechts, Einzelspielererfassung darunter; kein versteckter Undo, reale Touch-Ziele |
| QA04 | iPhone | Hochformat, Spielerwahl nur Feld, Scroll klappt Feld ein, Punktestand fixiert |
| QA05 | Desktop | Mausbedienung, Tastaturkürzel frei, keine Eingabe-Konflikte |
| QA06 | Spielstart | 3 Schritte, Vorlagen, Kader, Drag-and-drop, Aufschlag/Seite, Startprüfung |
| QA07 | Vollspiel | 5 Sätze mit Auszeiten, Wechseln, Seitenwechseln, Satzpause, Abschluss |
| QA08 | Bewertung | Jede gültige Stufe, Neutral nicht im Angriff, Sondertechniken, Doppeltipp eine Aktion |
| QA09 | Punkte | Ass/Killblock/Fehler erzeugen keine automatischen Punkte; manuell korrekte Rotation |
| QA10 | Undo | Ereignis rückgängig, Kennzahlen stimmen, Punkte nur gezielt ändern |
| QA11 | Satzkorrektur | Letzten Satz öffnen, ältere korrigieren; abhängige Daten konsistent |
| QA12 | Offline | Netzverlust, Reload, lokale Daten erhalten, Retry, exakt einmal serverseitig |
| QA13 | Mehrerfasser | 2–4 Geräte, späterer Beitritt, zunächst read-only, Rechte funktionsbezogen |
| QA14 | Sicherheit | Fremdverein, widerrufenes Gerät, fremdes Spiel/Link, Schreibrechte serverseitig gesperrt |
| QA15 | Formel | 73,25 % Beispiel; Neutral, Fehler, Maximum, 0/fehlend, Aktionsgewichtung |
| QA16 | Gewichte | Gleichgewicht Team, konfiguriert Spieler, fehlende Disziplinen normiert und Hinweis |
| QA17 | Index | 84/75 = 112; null/fehlende Referenz nicht berechenbar; keine Zukunftsdaten |
| QA18 | Stichprobe | Bei 1–4 Aktionen Warnung, ab 5 keine Mindestwarnung, 0 keine Bewertung |
| QA19 | Verlauf | 3-Spiel-Fenster, 3 Ballwechsel vor/nach, verkürzte Datenbasis sichtbar |
| QA20 | Tracking | Live alle Satzpunkte inkl. Auszonen, teamrelative Farben, 180°-Wechsel, Analyse ohne Auszonen, kombinierte/getrennte Sätze |
| QA21 | Turnier | Freie Spielsammlung, Kader, Gegnerliste, Regeln, mehrtägiger Verlauf, Abschluss |
| QA22 | Archiv | iPad-Spiel am iPhone nach Sync öffnen; normale Analyse und Bericht vollständig |
| QA23 | Korrektur | Geschützter Editor, Änderungshistorie, Berichte aktualisieren |
| QA24 | Spieler | Saisonhistorie, mehrere Teams, Inaktivierung; neues Gastübernahmeprofil getrennt |
| QA25 | PDF | A4, drei Farbmodi, Einzelspiel einseitig, Turnierfolgen ohne abgeschnittene Inhalte |
| QA26 | Freigaben | Kein Login nötig, begrenzter Bericht, Widerruf, Neugenerierung nach Korrektur |
| QA27 | Training | Übung/Vorlage/Empfehlung/Animation auf Abruf; keine Trainingsperformance in Spielstatistik |
| QA28 | Athletik | Reichhöhen, Testversuche, Mittel-/Bestwert, historische Entwicklung |
| QA29 | Einstellungen | Gerätebezogene Präferenzen, Undo, Reset ohne Datenverlust, Deutsch/Englisch, Hintergrundbilder und Vorlagen |
| QA30 | Lifecycle | Unterbrechung, Dashboard bei Rückkehr, Fortsetzen, Share-Dialog, PWA-Installation |
| QA31 | Backup | Wiederherstellung aus Sicherung nachweisen; keine behauptete Sicherung ohne Beleg |
| QA32 | Regression | Vollständiger Spielbetrieb, Archiv, Bericht, Mehrbenutzer und Datenzugriff nach Updates |
| QA33 | Punkteschreiber | Hauptgerät übergibt Punkte exklusiv an zweites Gerät; alte Rechte serverseitig unwirksam, Retry idempotent. |
| QA34 | Join / Widerruf | Code/QR/Link nur für Spiel, zunächst read-only; vier Teilnehmergrenze, Gerätewiderruf und Rollenwechsel getrennt. |
| QA35 | Konflikte / Undo | Zwei Geräte, verzögerte und doppelte Zustellung, Korrektur/Undo zielt auf genau ein Ereignis; ungelöste Konflikte sichtbar. |
| QA36 | Rotation / Regelprüfung | P2→P1→P6→P5→P4→P3→P2; bei eigenem Aufschlag kein Wechsel, bei Aufschlaggewinn Rotation, Startaufstellung nächste Runde übernehmen, fünfter Satz Seitenwechsel. |
| QA37 | Gewicht / Index | Unkonfiguriert vorläufig —; Summe 100; Spielerüberschreibung und Reset; historische Referenz nur vergangene, Radarwahl verändert Index nicht. |
| QA38 | Mandant / Freigabe | Zwei Vereine; manipulierte Spieler-, Spiel-, Storage- und Report-ID; kein fremder Zugriff, keine Indexierung oder Schlüssel im Repo. |
| QA39 | Rotationsanalyse | Relative R1 je Satz, Ballwechsel vor Rotation zuordnen; beide Punktquoten inkl. Fehler, exakte Spieler-ID-Kombination, Nenner 0 → —. |
| QA40 | Historische Konsistenz | Gleiche Daten und Formel-/Gewichtsversion in Dashboard, Analyse, Archiv und PDF; ältere Korrektur und Neuberechnungsfreigabe. |
| QA41 | Archiv-/Saisonwechsel | Historisches Spiel nach Sync öffnen, Kontext korrekt, unvollständig markiert, Korrektur/Restore, kein Verlust lokaler Outbox beim Archivbereinigen. |
| QA42 | Court-Tracking unabhängig | Bewertung ohne Track und Track ohne Spieler/Bewertung; alle Satzpunkte, Farben bleiben bei Seitenwechsel, Auszonen aus Analyse und KPIs ausgeschlossen. |
| QA43 | PDF / Systemteilen | Echte PDF-Datei, A4 und Seitenzahl, kein Clipping, drei Modi, Dateiname, Download/natives Teilen auf iPhone; Link aktualisiert und widerrufbar. |
| QA44 | Hintergrundbilder | Standardmotive, Fotoimport, Abdunklung/Blur/Ausschnitt, lokal nach Neustart/offline, Entfernen/Undo, fehlende Vorlagenreferenz, Reset ohne Spieldatenverlust. |
| QA45 | Trainingsanimation | Eigene Übung mit Spieler/Ball und drei Phasen, simultane Wege, korrekte Ziel-/Startpositionen, Speed/Pause/Seek, Speichern/Laden, kein Einfluss auf Statistik. |
| QA46 | Athletik | 240→305 = 65 cm; Block getrennte beidarmige Basis; neue Körpermessung ändert historische Sprunghöhe nicht; mehrere Versuche, Best-/Mittelwert. |
| QA47 | Umgebungsisolation / Restore | Test-URL und Test-DB getrennt von Produktion, CI dokumentiert, Restore in Testumgebung nachweisbar, keine produktiven Änderungen. |
| QA48 | Reale Geräte | iPad quer und iPhone hochkant, Touch/Scroll/Safe Area, reduzierte Animation, 400 ms ohne Eingabeblockade, App-Wechsel/Share/Upload. |

Pro Phase: reproduzierbare Testfälle, Resultat (bestanden/fehlgeschlagen/nicht geprüft), Geräte/Browser, Commit, offene Abweichungen und explizite Abnahme. Fehlgeschlagene oder nicht durchführbare Pflichtprüfungen nicht als bestanden markieren.

## Evidenzvorlage pro Test
- ID, relevante S-/T-IDs, Commit, Umgebung und Gerät/Browser/OS, reproduzierbarer Setup, tatsächliche Schritte, erwartetes und beobachtetes Ergebnis, Status, Screenshot/Log ohne sensible Daten, offene Abweichung.
- Automatisiert und manuell getrennt; nicht ausgeführt = nicht geprüft. Keine Testabnahme allein aus HTML-Mockups.

## Deterministische Testvektoren (technische Sollwerte)
- Team: [80,60,NULL,90,70] mit 20/20/20/20/20 → 75 %, fehlende Disziplin gekennzeichnet. [0,NULL,NULL,NULL,NULL] → 0 %, nicht —. Alle NULL → —.
- Spieler: Gewichte [20,10,30,5,35], Q=[80,60,NULL,90,70] → (1600+600+450+2450)/70 = 72,857… %. Gewichte sind reine Testfixture, keine Standardmatrix.
- Gepoolte Disziplin: Spiel A zwei Aktionen [100,100], Spiel B acht [0,…,0] → 20 %, nicht 50 %. Glättungsalgorithmus getrennt entscheiden.
- Annahme-Punktquote 6 gewonnene von 10 gegnerischen Aufschlägen → 60 %; Aufschlag-Punktquote 3 gewonnene von 8 eigenen → 37,5 %; Bilanz 9−9=0. Nenner null → —.
- Tracking: Punkt (x,y) in voller Feldnormierung [0,1] → (1−x,1−y) beim Seitenwechsel, Team-ID unverändert; zweifache Transformation ergibt Original. Auszonen erhalten, nicht in Infield-KPI.
- Persönlicher Index 84/75×100=112, Referenz 0/NULL → —. Keine Rundung vor Aggregation.
