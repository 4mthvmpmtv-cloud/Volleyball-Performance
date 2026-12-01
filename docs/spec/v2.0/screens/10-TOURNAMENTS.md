# 10 – Turniere · V1.0

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** H01–19, F, P12. Fachmodule: 04,06,09,11 (Dateinummern in `../docs/`).

## Layout
Turnierliste und Detail-Dashboard. KPI Performance/Spiele/Siegquote/Satzverhältnis. Links erweiterte Spielkarten, rechts nächster Gegner und Kader, unten Team-/Spielerentwicklung. Ein Button für neues Spiel, Bericht und Abschluss.

## Verhalten und Interaktionen
Freie Sammlung ohne verpflichtenden Spielplan, mehrere Tage. Name/Zeitraum/Regelvorlage, Turnierkader; pro Spiel Kader und Regeln ändern. Gegnerliste ohne feste Reihenfolge. Normale dreistufige Einrichtung. Nach Spielabschluss zurück. Manueller Turnierabschluss mit Bestätigung, nicht bei laufendem Spiel. Team- und Einzelspielerberichte, freie Spielauswahl.

## Fehler-, Leer- und Randzustände
Kein Kader/keine Spiele sinnvoller Leerzustand; aktive Spiele nicht stillschweigend beenden; keine automatische Finalisierung aus Gegnerliste. Unvollständige Spiele sichtbar.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Statistik unvollständiger Spiele, Gastspielertrennung, echte Spielerentwicklung und Tagesreferenz; alle aus Rohdaten statt Demo-Perturbation.
