# 14 – Training · V1.1

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** K, TR01–08 + Animation. Fachmodule: 10,07 (Dateinummern in `../docs/`).

## Layout
Bibliothek links in Karten, Trainingsplanung rechts. Reiter Bibliothek/Planung/Empfehlungen, Zeitblöcke und benannte Vorlagen. Übungskarten Skizze, Disziplin, Dauer, Spielerzahl. Editor mit Aufbau, Bewegungsphasen und Vorschau; Laufwege gelb gestrichelt, Ballwege blau durchgezogen.

## Verhalten und Interaktionen
Eigene Übung erstellen, Material/Beschreibung, Spieler/Ball/Markierung platzieren. Bewegung per Objekt und Ziel; Phasen mit Name/Dauer, mehrere Bewegungen gleichzeitig, sequenziell abspielen. Pause/Neustart/Phasenwahl/0,5×/1×/2×, als Bewegungsdaten speichern. Plan zusammenstellen, Dauer/Reihenfolge ändern, Vorlage laden/speichern. Team-/Spielerempfehlungen umschalten. Trainingsansicht mit Beschreibung, Feld, Stoppuhr und Animation auf Abruf. Keine Trainingsbewertung.

## Fehler-, Leer- und Randzustände
Keine Daten keine Empfehlung, keine falsche Ursachenanalyse; leere Animation statische Skizze, ungültige Phasen/Dauern verhindern. Keine Trainingskontakte in Spielstatistik.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Katalog, Empfehlungszuordnung, echte Speicherung, UX bei Löschen/Ändern von Vorlagen, Kurven/3D/Loop nicht als Pflicht. iPad-Test der Editor-Touchziele.
