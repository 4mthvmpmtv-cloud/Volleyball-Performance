# 01 – Dashboard · V1.1

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** A–C, O, M; DA01–06. Fachmodule: 01,02,06,07 (Dateinummern in `../docs/`).

## Layout
Schwebende fünfteilige Symbolnavigation links, Kopf mit Vereinslogo, Mannschaft, Saison, Liga und gemeinsamem Zeitraumfilter. Bento-Raster mit Teamperformance-Ring, Siegquote, Spielanzahl und erfassten Ballkontakten; Mehrlinien-Leistungsentwicklung (fünf Disziplinen), Netzdiagramm/Mannschaftsleistung, letzte Spiele und Schnellstart. Layout V1.1 beibehalten, neutrale Graphit-Glasflächen, stärkere transparente Navigation und atmosphärische Tiefe. Keine unnötigen zusätzlichen Karten.

## Verhalten und Interaktionen
Zeitraum: letzte Spiele, Saison, Spiel/Satz, Turnier/Wettbewerb und freie Auswahl, soweit zum Modul passend. Karten führen zur passenden Analyse, letzte Spiele zum Bericht, laufendes Spiel direkt fortsetzen. Mannschafts-/Vereinskontext sichtbar. Persönliche Layoutvorlagen. Teamperformance aus der gemeinsamen Engine, keine eigenständige Formel.

## Fehler-, Leer- und Randzustände
Kein Spiel: sinnvoller leerer Zustand und Schnellstart; fehlende Disziplinen/kleine Stichprobe kennzeichnen. Online-Archiv nicht verfügbar: Status statt falscher 0. Kein Live-Punktestand innerhalb normaler Diagramme, nur globale Miniansicht bei laufendem Spiel.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Exakte Farb-/Glas-Tokens, flexible Rastergrenzen, Touch-Kontrast; historische PNG/HTML-Referenz in references/01-dashboard. iPhone-Detailentwurf ausstehend.
