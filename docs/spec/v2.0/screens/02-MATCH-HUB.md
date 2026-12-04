# 02 – Spielbetrieb · V1.1

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** B, F, H; SB01–06. Fachmodule: 02,04,09 (Dateinummern in `../docs/`).

## Layout
Obere Zeile ca. 70:30: laufendes Spiel prominent links, ergänzende Information rechts; darunter Turniere und letzte Spiele. Ein zentraler Startbutton statt mehrerer konkurrierender Schnellstartbuttons. Unterreiter wie freigegebene V1.1-Referenz.

## Verhalten und Interaktionen
Startbutton öffnet Auswahl Liga/Einzelspiel/Turnier. Laufendes Spiel direkt öffnen; Turnierkarte öffnet 10. Letztes Spiel in Bericht/Analyse. Keine Duplizierung laufender Spiele durch mehrfaches Antippen.

## Fehler-, Leer- und Randzustände
Kein laufendes Spiel: klarer Startzustand. Beim Offline-Start nur zulässige lokale Daten nutzen. Fehlende Gegner-/Kaderdaten nicht erfinden.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Zuordnung neuer Liga-/Turnierspiele über 03, konkrete PWA-Lifecycle- und Parallelspielregeln prüfen. Referenz in references/02-match-hub.
