# 07 – Spieleranalyse · V1.0

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** G10–14, G25, P03–08, N20. Fachmodule: 06,07,08 (Dateinummern in `../docs/`).

## Layout
Kompakter Spielerwechsel und Filter oben; vier Hero-Karten Spieler, absolute Performance, persönlicher Index, Kontakte/Spiele. Fünf Disziplinkarten (Qualität, Anzahl, Gewicht, Vergleich). Überlagertes Radar und Trend, unten Spielhistorie und Trainingstipps.

## Verhalten und Interaktionen
Vergleich eigene frühere Saison, Mannschaft, gleiche Hauptposition, anderer Spieler oder keiner; eigener Index unabhängig vom Radar-Vergleich. Gewichte aus Mannschaft/individueller Überschreibung; keine Beispielmatrix. Einzelspiel Trend nach Satz, Mehrspiel nach Spiel; Detailkarten Verteilung und Angriffstechnik. Spielhistorie öffnet Detail/Satzfilter. Übungsempfehlung aus belastbarer niedriger Disziplinqualität, keine Technikdiagnose.

## Fehler-, Leer- und Randzustände
Index bei Referenz 0/fehlend —. Nicht konfigurierte Gewichte vorläufig —. Kleine Stichprobe und unterschiedliche Disziplinabdeckung kennzeichnen; gewählte Referenz ohne Daten anzeigen.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Gewichtshistorie, Referenzbasis, Vergleichbarkeit bei fehlenden Disziplinen und rollierende Mittelwerte offen. Prototyp-Beispielgewichte sind niemals Defaults.
