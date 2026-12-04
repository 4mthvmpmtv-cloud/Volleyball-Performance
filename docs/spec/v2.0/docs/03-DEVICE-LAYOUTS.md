# Gerätelayouts

**Bezug:** M, D, E · Designregelwerk V2.0

## iPad (Hauptgerät)
Live ausschließlich quer. 04 V1.6 ersetzt 60:40 und die Vollmatrix: links eigenes Rotations-Halbfeld, rechts größeres vollständiges Trackingfeld mit Auszonen; darunter eine horizontale Erfassungszeile je Disziplin für den ausgewählten Spieler (fünf Disziplingruppen nebeneinander). Spielerwechsel ausschließlich über Feldmarker; keine Nummernreihe. Beide Spielfelder groß, Score dauerhaft sichtbar. Beispielverhältnis der Felder ca. 1:1,94, kein starres Pixelmaß. Große Wettkampfanzeige oberhalb; kleine schwebende Navigationssymbole im Live-Modus; Undo permanent sichtbar. Kompakte zentrierte Glasdialoge. Hochformat zeigt klare Aufforderung zum Drehen, ohne Datenverlust; übrige Bereiche dürfen hochkant nutzbar sein.

## iPhone
Hochformat, Bottom-Navigation außerhalb Live, kleine Live-Symbole. Fixierter Spielstand in Live, Mini-Anzeige außerhalb. Spielfeld aufklappbar, beim Scrollen automatisch schließen; manueller Spielerwechsel ausschließlich über Spielfeldmarker, automatische Vorauswahl des Aufschlägers bleibt. Ein gewählter Spieler, fünf Bewertungszeilen untereinander. Wichtige Aktionen im unteren erreichbaren Bereich, Undo dauerhaft. Analysen einspaltig; Dashboard gemäß C12. Vereinswechsel über Seitenkopf. Keine Haptik.

## Desktop
iPad-Grundlayout mit Mausoptimierung, gleiche schwebende Seitenleiste, volle nutzbare Breite. Frei konfigurierbare Tastaturkürzel; keine Auslösung in Texteingaben; Kollisionen erkennen. Mauszugriff auf alle Touch-Funktionen; Doppelklick entspricht Doppeltipp.

## Lebenszyklus und Gerätewechsel
Persönliche Darstellung/Bedienung lokal pro Gerät. Bei Rückkehr nach erkennbarem App-Wechsel Dashboard; Spielzustand vollständig erhalten. Systemdialoge, Datei-Teilen und kurzfristige Sichtbarkeitswechsel nicht versehentlich als App-Wechsel interpretieren (technische Konkretisierung). Berechtigtes anderes Gerät kann Spiel über Dashboard fortsetzen. Mehrerfasser-Beitritt separat. Installationsanleitung im Einstellungsbereich; PWA installierbar, keine erzwungene Installationsaufforderung.

## Abnahme / offene Machbarkeit
Auf realem iPad quer und iPhone hochkant alle Touch-Flächen testen, insbesondere fünf nebeneinander liegende Disziplingruppen und beide Spielfelder. 1194×834 und 1024×768 CSS-Referenzansichten; tatsächliche Mindestgröße muss bestätigt werden. Bei Konflikt Layout nicht eigenmächtig ändern. iPhone- und Desktop-Detailentwürfe stehen noch aus; die Grundentscheidungen in M bleiben verbindlich. App-Lebenszyklus auf iOS/Safari/PWA, Safe Areas, Tastatur, Teilen-Dialog und Desktop-Fenstergrößen testen.
