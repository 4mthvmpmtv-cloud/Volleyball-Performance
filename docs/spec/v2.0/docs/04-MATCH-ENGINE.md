# Spielorganisation & Spielzustand

**Bezug:** F, P02, H07, O22–23 · Designregelwerk V2.0

## Einrichtung
Drei adaptive Schritte: Spiel/Wettbewerb/Gegner/Regelvorlage, Kader, Aufstellung/Startparameter. Schrittinhalte je Liga, Einzelspiel, Turnier anpassen; Gegnersuche, Regelvorlagen, Spielerkarten, Drag-and-drop, zwei Felder für Aufschlag und Seite; vollständige Zusammenfassung vor Start. Jedes weitere Spiel normal einrichten, Turnierregeln dürfen vorbelegt sein. Regelvorlagen statt fest codierter Ligaregeln; Mixed-Regel (zwei Frauen) aus vereinbarter Vorlage, weitere Details je Wettbewerb prüfen. Spielsystem frei konfigurierbar neben Vorlagen. Beim Abbrechen eines geöffneten Einrichtungsdialogs immer bestätigen.

## Zustandsmodell (technische Konkretisierung)
Entwurf → laufendes Spiel → Satzabschlussdialog → nächster Satz oder Spielabschlussdialog → archiviert. Unterbrochenes Spiel bleibt laufend und über Dashboard wieder erreichbar. Auszeit ist ein eigener Spielzustand bzw. ein Ereignis, keine neue Partie. Vorzeitiger Abschluss erhält Kennzeichnung unvollständig. Automatisches Speichern und Auto-Archivierung nach Abschluss. Reguläres Satz-/Spielende löst eine Abfrage aus; manueller Abschluss möglich. Keine automatische Punkterhöhung durch Bewertung. Punktestand manuell erfassen und separat korrigieren; Aufschlagrecht, Rotation und Satzende aus tatsächlich bestätigtem Spielstand/Regeln ableiten. Max. Satzanzahl durch Regelvorlage (bisher 5 vorgesehen).

## Satzwechsel und Auszeiten
Auszeit direkt erfassen, Taktikübersicht (Spielfeld/Spielstand/geeignete Leistungswerte). Satzpause: Spielerübersicht; kompakter Aufstellungsdialog statt erneuter Spieleinrichtung. Vorherige **Startaufstellung** übernehmen, nicht Aufstellung am Satzende. Bestätigung erlaubt Anpassungen. Court-Tracking satzweise neu, frühere Sätze erhalten. Seitenwechsel und Aufschlagrecht korrekt führen. Nach Spielabschluss Ergebnisübersicht, dann bei Turnier Rückkehr zur Turnierübersicht.

## Korrekturen
Undo für Bewertungen, letzter Satz wieder öffnen oder ältere Sätze im geschützten Editor korrigieren. Satz-/Spielkorrektur muss Punktstand, Spielstatus, Rotationen, Statistik und abhängige Berichte konsistent halten. Kein Löschen der Originalhistorie bei Korrekturen; Freigaben/Rollen beachten. Die genaue Entscheidung, welche Folgeereignisse bei früherer Punktkorrektur neu berechnet werden, ist vor Implementierung zu definieren.

## Abnahme
Fünf-Satz-Simulation inkl. Satzende, Wechsel, Auszeit, Seitenwechsel, Undo, vorzeitigem Ende, Offline-Unterbrechung und erneutem Öffnen. Keine doppelte Archivierung; keine Punkte durch Statistik; Satzwechsel übernimmt richtige Startaufstellung.

## Konkretisierung 03 / 05
Startaufstellung per Antippen zweier Spieler tauschen; Drag-and-drop bleibt als früherer Bedienwunsch, keine Pflicht, die Touch-Funktion dadurch zu ersetzen. Sechs eindeutige aktive Spieler prüfen. Aufstellungseditor und Rotationsfeld teilen dieselbe Orientierung. Satzwechsel kompakte Ergebnisübersicht, optional Spielerwerte; neue Satzaufstellung bestätigen; im Entscheidungssatz Aufschlagrecht und Seite ausdrücklich bestätigen (abhängig von Regeln). Auszeit direkt ohne zusätzliche Vorabfrage erfassen, Stoppuhr zählt aufwärts; manuell fortsetzen, kein Countdown oder automatisches Ende. Grundrotation und taktische Annahmeformation getrennt, letzteres verändert niemals Aufschlagreihenfolge. Regeln des realen Wettbewerbs (u. a. Mixed, Auszeiten, Wechsel, Libero, Entscheidungssatz) sind je Vorlage zu validieren und nicht aus Demo-Scores abzuleiten.
