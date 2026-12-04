# Prüf- und Abnahmekriterien

**Bezug:** A–P · Designregelwerk V1.0

Alle Fälle sind Soll-Tests, nicht bereits ausgeführte Prüfungen. Testdaten fiktiv, keine persönlichen Produktionsdaten. CI mindestens Lint, Typprüfung sofern vorgesehen, Unit-, Integrations-, Build-, E2E- und Abhängigkeitsprüfung. Reale Geräte zusätzlich, nicht nur Emulatoren.

| Test | Bereich | Erwartetes Ergebnis |
|---|---|---|
| QA01 | Design | Hell/Dunkel/System, 3 Glasstufen, Palette, Kontrast, reduzierte Bewegung |
| QA02 | Navigation | 5 Hauptbereiche, korrekte Team-/Saisonwahl und gemeinsamer Dashboardfilter |
| QA03 | iPad | Querformat 60:40, alle aktiven Spieler, ausreichend große Buttons, kein versteckter Undo |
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
| QA20 | Tracking | Positionen inkl. Auszonen, reale Feldseiten, Satztrennung, Filter/Heatmap |
| QA21 | Turnier | Freie Spielsammlung, Kader, Gegnerliste, Regeln, mehrtägiger Verlauf, Abschluss |
| QA22 | Archiv | iPad-Spiel am iPhone nach Sync öffnen; normale Analyse und Bericht vollständig |
| QA23 | Korrektur | Geschützter Editor, Änderungshistorie, Berichte aktualisieren |
| QA24 | Spieler | Saisonhistorie, mehrere Teams, Inaktivierung; neues Gastübernahmeprofil getrennt |
| QA25 | PDF | A4, drei Farbmodi, Einzelspiel einseitig, Turnierfolgen ohne abgeschnittene Inhalte |
| QA26 | Freigaben | Kein Login nötig, begrenzter Bericht, Widerruf, Neugenerierung nach Korrektur |
| QA27 | Training | Übung/Vorlage/Empfehlung; keine Trainingsperformance in Spielstatistik |
| QA28 | Athletik | Reichhöhen, Testversuche, Mittel-/Bestwert, historische Entwicklung |
| QA29 | Einstellungen | Gerätebezogene Präferenzen, Undo, Reset ohne Datenverlust, Deutsch/Englisch |
| QA30 | Lifecycle | Unterbrechung, Dashboard bei Rückkehr, Fortsetzen, Share-Dialog, PWA-Installation |
| QA31 | Backup | Wiederherstellung aus Sicherung nachweisen; keine behauptete Sicherung ohne Beleg |
| QA32 | Regression | Vollständiger Spielbetrieb, Archiv, Bericht, Mehrbenutzer und Datenzugriff nach Updates |

Pro Phase: reproduzierbare Testfälle, Resultat (bestanden/fehlgeschlagen/nicht geprüft), Geräte/Browser, Commit, offene Abweichungen und explizite Abnahme. Fehlgeschlagene oder nicht durchführbare Pflichtprüfungen nicht als bestanden markieren.
