# 13 – Spielerprofil & Athletik · V1.0

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** J09–18, K23–25; AT01–08. Fachmodule: 08,10 (Dateinummern in `../docs/`).

## Layout
Athletenkopf mit Foto/Initialen, Name, Position(en), Teams; Körpergröße, Gewicht und Standreichhöhe als eigene Kennzahlen. Vier Testkarten mit Bestwert, erreichter Höhe, letzter Messung und Delta. Links Silhouette mit Höhenmaßen, rechts gemeinsames Trenddiagramm. Unten Messhistorie und Bestwerte.

## Verhalten und Interaktionen
Spieler wechseln, Test auswählen, neue Messung per Glasdialog. Stand/Block/Zwei-Schritt/Angriff, Datum, erreichte Höhe, passende ein-/beidarmige Standreichhöhe zum Messzeitpunkt speichern; Sprunghöhe Differenz. Körperdaten optional, Historie erhalten. Trend alle/einzelne Tests, Sprung-/Reichhöhe. Bestwert und Messdetail; Messkorrektur nachvollziehbar. Separat von Spielperformance.

## Fehler-, Leer- und Randzustände
Keine Messung — statt erfundenem Wert. Erreichte Höhe ≥ Basis, gültiges Datum und Werte, keine nachträgliche Neuberechnung mit späterer Körpergröße. Vergleich nur gleiche Testart/Methode.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Fachliche Protokolle, mehrere Versuche/Mittelwert, Schnelligkeitstests, optionale weitere Maße, Fotofunktion und historisch korrekte Silhouette (aktuelle vs. historische Referenz).
