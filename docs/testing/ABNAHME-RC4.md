# Abnahme Version 1.0.0-rc.4

Testadresse: https://volleyball-performance-test-git-develop-volleyball-performance.vercel.app · Testumgebung, nur erfundene Daten.

**Vorher auf jedem Gerät:** App vollständig schließen, öffnen, nach einigen Sekunden erneut schließen und öffnen. Auf dem Dashboard ganz unten muss `v1.0.0-rc.4` stehen.

## Spielerperformance

| Nr. | Schritt | Erwartet | OK |
|---|---|---|---|
| 1 | Spiel mit selbst angelegten Spielern öffnen oder neu starten | Frühere Bewertungen zeigen jetzt Prozentwerte | ☐ |
| 2 | Neuen Spieler wählen, ohne Bewertung | Karte zeigt „–“ | ☐ |
| 3 | Eine Bewertung geben | Sofort ein Prozentwert und „1 Akt.“ | ☐ |
| 4 | Nur „Fehler“ bewerten | 0 % | ☐ |
| 5 | Rückgängig | Wert springt sofort zurück | ☐ |
| 6 | Denselben Spieler in Live-Karte, Reiter „Statistik“, Analyse und Spielerprofil vergleichen (gleiches einziges Spiel) | Gleicher Wert | ☐ |

## Satzanzeige, Glas und Hintergrund

| Nr. | Schritt | Erwartet | OK |
|---|---|---|---|
| 7 | Spielstand und Satzanzeige in Hell und Dunkel ansehen, Punkte vergeben | Scharf und gut lesbar, Anordnung wie bisher | ☐ |
| 8 | Einstellungen: „Dezent“, „Ausgewogen“, „Intensiv“ | Deutlich unterschiedlich, Text gut lesbar | ☐ |
| 9 | In „Intensiv“ Dashboard und Analyse scrollen | Flüssig; falls nicht, bitte melden | ☐ |
| 10 | Bild wählen, Unschärfe und Abdunklung ändern; Dashboard, Spielbetrieb, Einrichtung, Archiv, Analyse, Teams öffnen | Bild überall sichtbar | ☐ |
| 11 | Live-Spiel öffnen und wieder verlassen | Beim Erfassen kein Bild, danach wieder da | ☐ |
| 12 | WLAN aus, Bereiche wechseln | Bild bleibt, Erfassung läuft | ☐ |
| 13 | „Bewegung reduzieren“ einschalten | Keine Bewegungen | ☐ |

## Kurze Gegenprobe

| Nr. | Schritt | Erwartet | OK |
|---|---|---|---|
| 14 | +1 kurz und gedrückt halten, Rotation, Rückgängig, Seitenwechsel | Wie in rc.3 | ☐ |
| 15 | Doppeltipp „Ass“, Wechsel, Auszeit, Satzende | Wie in rc.3 | ☐ |
| 16 | Archiv, Analyse, PDF eines älteren Spiels | Wie in rc.3, Spielerwerte auch für UNI | ☐ |
| 17 | iPhone: Punkte 8, 10 und 14 wiederholen | Kein seitliches Schieben | ☐ |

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

Werden nach Abschluss der GitHub-Prüfung eingetragen.

## Nicht geprüft

- Keine Tests auf echtem iPad oder iPhone. Safari wird nur automatisiert über die WebKit-Engine in der CI geprüft.
- Schärfe der Satzanzeige und Wirkung des Glases müssen am echten Display beurteilt werden.

## Bekannte Einschränkungen

- Die Lichtbrechung an den Kanten ist mit Verläufen und Lichtkanten nachgebildet; eine echte optische Verzerrung ist im Browser auf Safari nicht möglich.
- Das Mattieren ganzer Karten gibt es nur in „Intensiv“, weil es das Scrollen verlangsamt.
- Eigene Hintergrundbilder hochladen kann die App nicht; auch rc.3 hatte diese Funktion nicht.
- Der Ansichtswechsel in der Analyse liegt bei vielen Daten über 100 ms (wie in rc.3).
- Das Repository ist öffentlich, damit auch die Hintergrundmotive.
