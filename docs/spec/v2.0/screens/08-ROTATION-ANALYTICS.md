# 08 – Rotations- & Aufstellungsanalyse · V1.2

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** G15–18, P09; RA01–08. Fachmodule: 05,06,07 (Dateinummern in `../docs/`).

## Layout
Analyse-Unterreiter Rotation und Aufstellung. Vier KPI, sechs Karten R1–R6 im 3×2 Raster und rechtes Detail mit Rotationsfeld, Quoten und Bilanz. Zwei Quotendiagramme unten, Satz-/Spieltabelle. Aufstellungskombinationen separat listen und auswählen.

## Verhalten und Interaktionen
R1 ist Satzstart, relative Reihenfolge zyklisch; tatsächliche Vor-Ballwechsel-Aufstellung speichern. Referenzsatz für schematisches Rotationsfeld auswählbar und kennzeichnen. Aufstellung = exakt gleiche sechs IDs, unabhängig ihrer Position. Annahme-Punktquote und Aufschlag-Punktquote inkl. Aufschlagfehler, Punktbilanz gewonnen−verloren. Keine englischen Side-Out-/BreakPoint-Bezeichnungen. Vor-/Nach-Auszeit/Wechsel (3 Ballwechsel) und Ballwechselhistorie bleiben Anforderungen.

## Fehler-, Leer- und Randzustände
Nenner 0 —; wenig Daten warnen. Referenzaufstellung ist nicht die gleiche Besetzung aller aggregierten Rotationen. Keine kausale Behauptung über Auszeit/Wechsel. Kein fiktiver Spielerverlauf.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Performance je Aufstellung, Ereignisvergleich und Timeline nicht vollständig umgesetzt; Referenz bei unvollständiger Ereignishistorie und Vergleich mehrerer Kombinationen ausarbeiten.
