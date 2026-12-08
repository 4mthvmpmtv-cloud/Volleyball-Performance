# Bewertungsskala und Zuordnung

Seit 1.0.0-rc.3 trägt jede neue Bewertung `v: 2`. Ereignisse ohne `v` stammen aus rc.1/rc.2 und werden **unverändert mit ihren damaligen Punktwerten** gerechnet. Gespeicherte Spiele werden nicht umgeschrieben; keine Datenbankmigration.

## Neue Skala (`v: 2`)

| Stufe | Punkte | Doppeltipp |
|---|---|---|
| Fehler | 0 | Angriff: Geblockt (0) |
| Schlecht | 25 | – |
| Gut | 75 | – |
| Sehr gut | 100 | Aufschlag: Ass · Block: Killblock · Angriff: Direkter Angriffspunkt (je 100) |

## Ältere Bewertungen

| Disziplin | Damals (Punkte) | Gerechnet mit | Anzeige in der Verteilung |
|---|---|---|---|
| Aufschlag, Block | Fehler 0 · Gut 50 · Sehr gut 75 · Ass/Killblock 100 | unverändert | gleichnamige Stufe |
| Annahme, Zuspiel | Fehler 0 · Schlecht 25 · Gut 75 · Perfekt 100 | unverändert | „Perfekt“ erscheint als „Sehr gut“ |
| Angriff | Fehler 0 · Geblockt 0 · Schlecht 25 · Gut 75 · Perfekt 100 | unverändert | „Perfekt“ zählt wie bisher als direkter Punkt |

Folge: Beim Aufschlag und Block sind Werte aus alten und neuen Spielen nicht ganz vergleichbar (Gut 50 gegenüber 75, Sehr gut ohne Ass 75 gegenüber 100).

Angriffsarten werden nicht mehr erfasst. Vorhandene Angaben bleiben gespeichert; die Auswertung erscheint nur für Spiele, die sie enthalten.

## Teamringe

0–29 % rot, 30–49 % gelb, 50–79 % hellgrün, 80–100 % dunkelgrün. Maßgeblich ist der angezeigte, gerundete Wert.
