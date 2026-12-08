# Prüfbericht Version 1.0.0-rc.4

## Was die neuen Tests abdecken

- Spielerperformance (19 Unit-Tests): Gewichte aller sechs Positionen, selbst angelegte Spieler (Universal), ohne Bewertung, erste Bewertung je Position, nur Fehler, eine und mehrere Disziplinen, Normalisierung, nur nicht gewertete Aktionen, mehrere Positionen, fehlende oder unbekannte Position, Rückgängig, Teamperformance unverändert.
- Browsertest rc.4: neu angelegte Spieler, Rückgängig, gleicher Wert in Live-Karte, Statistik, Analyse und Profil; Hintergrund in allen Bereichen und nicht beim Erfassen, in Hell/Dunkel und drei Glasstufen; Spielstand ohne Filter und Verformung; iPhone-Breiten 390 und 320; offline (nur Chromium).
- Testspieler der erfundenen Mannschaft: im Live-Test enthalten.

## Gemessen (Prüfrechner ohne Grafikkarte, nicht auf echten Geräten)

Median; Chromium, Prozessor vierfach gedrosselt, rc.3 und rc.4 unter gleichen Bedingungen.

| Vorgang | rc.3 | rc.4 |
|---|---|---|
| Bewertung (Spielbeginn / über 700 Ereignisse) | 43 / 36 ms | 36 / 30 ms |
| Punkt | 47 / 49 ms | 36 / 40 ms |
| Spielerwahl | 34 / 35 ms | 27 / 30 ms |
| Rotation | 51 / 48 ms | 34 / 40 ms |
| Scrollen Dashboard/Analyse, „Ausgewogen“ und „Dezent“ | 17 ms je Bild | 17 ms je Bild |
| Scrollen, „Intensiv“ | 17 ms je Bild | 36–39 ms je Bild |
| Ansicht in der Analyse wechseln (955 Aktionen) | 119–179 ms | 121–167 ms |

## Automatisierte Ergebnisse

GitHub-CI vom 08.12.2026, Code-Stand `a8f4f0e`:

| Prüfung | Ergebnis |
|---|---|
| Codeprüfung, Build, Produktionsausschluss, Paket-Audit | bestanden, 0 Schwachstellen |
| Unit-Tests (neu: 19 zur Spielerperformance) | 56 bestanden, 6 ohne Datenbank übersprungen |
| Oberflächentests Chromium inkl. Bildvergleich | 32 bestanden, 8 ohne Datenbank übersprungen |
| Mit Datenbank, Chromium: Server, Teams, Spielbetrieb, freie Kader, Live-Bereich, rc.4 | 6 Server- und 8 Browsertests bestanden |
| Mit Datenbank, WebKit (Safari-Engine): Teams, Einstellungen, Live-Bereich, rc.4 | 11 bestanden |

In früheren Läufen derselben Fassung scheiterte der Live-Test in WebKit zweimal (einmal Doppeltipp, weil die ferngesteuerten Tipps zu weit auseinanderlagen; einmal eine Zeitüberschreitung ohne Fehlerangabe). Der Doppeltipp-Test wurde zeitunabhängig gemacht; die Zeitüberschreitung trat in den übrigen Läufen nicht mehr auf.
