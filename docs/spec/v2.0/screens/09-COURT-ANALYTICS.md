# 09 – Court-Tracking · V1.1

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** G19–21, E03, 04 V1.6; CT01–08. Fachmodule: 05,07 (Dateinummern in `../docs/`).

## Layout
KPI Gesamt/Infield eigene/Gegner/Spiele; links großes vollständiges Feld, rechts 6 Zonen pro Hälfte und Detail. Umschaltung Punkte (Standard), Heatmap, Zonen; eigene/Gegner/beide. Unten Satztabelle oder Mini-Heatmaps, räumliche Zusammenfassung. Eigene Hälfte rot, Gegner grün.

## Verhalten und Interaktionen
Kombiniert alle gewählten Sätze in einheitliche Perspektive, 180° Seitenwechsel normalisieren; getrennte Ansicht je Satz in Startperspektive, ausgewählter Satz steuert Detail. Zonen 18×9, je Hälfte 6 Zonen (Angriffslinie und Drittel); Feldseiten und Teamfarben stabil. Auszonen in sämtlichen sichtbaren Statistiken ausschließen, Rohdaten erhalten. Zonenwahl hebt hervor, löscht keine Daten. Bei nur einer Hälfte Anzeige filtern, globale KPIs klar beschriften. Heatmaps vergleichbarer separater Sätze gleiche Skala als Vorschlag.

## Fehler-, Leer- und Randzustände
Keine Tracks → keine Heatmap. Netzlinien/Grenzen nach konsistenter Konvention; keine Rückschlüsse auf Angriffstechnik ohne verknüpfte Ereignisse. Keine gemischten Koordinatensysteme.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
5. Satz mit Seitenwechsel, Referenzorientierung/Segmente, Dichtekernel, Normalisierung und Zonen-Grenzen; exakte Optionen noch testen. Prototyp-Dichte nur Demo.
