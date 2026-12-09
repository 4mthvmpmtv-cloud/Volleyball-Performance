# Prüfbericht Version 1.0.0-rc.4

## Was die neuen Tests abdecken

- Spielerperformance (19 Unit-Tests): Gewichte aller sechs Positionen, selbst angelegte Spieler (Universal), ohne Bewertung, erste Bewertung je Position, nur Fehler, eine und mehrere Disziplinen, Normalisierung, nur nicht gewertete Aktionen, mehrere Positionen, fehlende oder unbekannte Position, Rückgängig, Teamperformance unverändert.
- Browsertest rc.4: neu angelegte Spieler, Rückgängig, gleicher Wert in Live-Karte, Statistik, Analyse und Profil; Hintergrund in allen Bereichen und nicht beim Erfassen, in Hell/Dunkel und drei Glasstufen; Spielstand ohne Filter und Verformung; iPhone-Breiten 390 und 320; offline (nur Chromium).
- Testspieler der erfundenen Mannschaft: im Live-Test enthalten.
- Ergänzung Mannschaft: Mitglieder werden nicht angeboten, Mehrfachmitgliedschaft, Liste folgt sofort, Suche, Hinweis bei leerer Liste, Abbrechen, Entfernen nur der Zuordnung, wieder wählbar, Statistik bleibt.
- Ergänzung Doppelzuordnung: Serverprüfung (422), Datenbank-Trigger (SQL-Test und direkter Aufruf), Zusammenführen von Profilen.
- Ergänzung Ringe: Wert, Füllgrad, vier Farben, „–“ und 0 %, Rückgängig, Wechsel, Auswahl, gleiche Werte in Live und Profil, Hell/Dunkel mit drei Glasstufen, iPad quer (1180×820, 1024×768, 1366×1024) ohne Scrollen, iPhone-Breiten 390 und 320, „Bewegung reduzieren“.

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

## Geschwindigkeit der Ergänzung

Gleicher Prüfrechner, Live-Spiel, Prozessor vierfach gedrosselt, je zwei Läufe, Mediane von „vor der Ergänzung“ zu „mit Ringen“:

| Vorgang | Vorher | Mit Ringen |
|---|---|---|
| Bewertung | 21–26 ms | 21–28 ms |
| Punkt | 27–37 ms | 27–38 ms |
| Spielerwahl | 16–36 ms | 15–24 ms |
| Rotation | 27–39 ms | 25–34 ms |

Einzelne Ausreißer bis 150 ms (vorher) und 131 ms (mit Ringen); die Mediane liegen klar unter 100 ms.

## Automatisierte Ergebnisse

GitHub-CI vom 08.12.2026, Code-Stand `e62b4d0`:

| Prüfung | Ergebnis |
|---|---|
| Codeprüfung, Build, Produktionsausschluss, Paket-Audit | bestanden, 0 Schwachstellen |
| Unit-Tests | 67 bestanden, 6 ohne Datenbank übersprungen |
| Oberflächentests Chromium inkl. Bildvergleich | 32 bestanden, 9 ohne Datenbank übersprungen |
| Mit Datenbank, Chromium | 6 Server- und 9 Browsertests bestanden |
| Mit Datenbank, WebKit (Safari-Engine) | 12 bestanden |
| Datenbank-Migrationen und Berechtigungen (PostgreSQL 17) | bestanden |
| Sicherheitsprüfung der Testdatenbank (Supabase) | keine Warnungen; nur Hinweise „RLS ohne Policy“ (Zugriff absichtlich gesperrt) |

Bekannte Unzuverlässigkeit: Der Live-Test lief in WebKit am 08.12. vereinzelt in eine Zeitüberschreitung ohne Fehlerangabe (einmal vor und einmal während der Ergänzung) und bestand im jeweils nächsten Lauf. Die Ursache ist nicht geklärt. Der Test gibt jetzt Abschnittsmarken aus.
