# 06 – Teamanalyse · V1.0

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** G, C, P; 06 V1.0. Fachmodule: 06,07 (Dateinummern in `../docs/`).

## Layout
Sechs KPI-Karten oben: Teamring und fünf Disziplinen (Qualität, Anzahl, Delta). Mitte Netzdiagramm und Mehrlinienverlauf ca. 1:1,66. Unten alphabetische Spielertabelle und Spielübersicht. Gemeinsame Filter und Vergleich. Kein Live-Punktestand in Analyseinhalt.

## Verhalten und Interaktionen
Scope Satz/Spiel/letzte 3/Saison/Turnier/Wettbewerb/freier Zeitraum. Referenz frühere nicht ausgewertete Spiele, anderes Spiel oder kein Vergleich. Drilldown pro Disziplin mit Verteilung, Kontakten und Spielerübersicht; Linien umschalten; Spielkarte öffnet Satz-/Ballwechselverlauf. Teamwert fünf gleichgewichtete Disziplinen, verfügbare neu normieren.

## Fehler-, Leer- und Randzustände
Nullaktionen — statt 0; 1–4 gültige Aktionen mit Warnung; fehlende Disziplinen am Gesamtwert kennzeichnen. Referenz ohne Daten keine erfundene Differenz. Keine abweichenden Dashboard-/PDF-Werte.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Glättungsdefinition und historische Formel-/Gewichtsversionen klären. Der Prototyp war synthetisch und zeigte nicht alle Ballwechsel-Auswertungen.
