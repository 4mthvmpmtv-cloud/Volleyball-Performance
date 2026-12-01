# 04 – Live-Spiel · V1.6

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** D, E, M, P01–02; LS-Revisionen. Fachmodule: 04,05,06,12 (Dateinummern in `../docs/`).

## Layout
Vollbild quer, Wettkampfanzeige oben mit Logos, großem Punktestand, Satzstand und Aufschlag. Mittig eigenes Rotations-Halbfeld links und deutlich größeres vollständiges Trackingfeld rechts (ca. 1:1,94). Unter beiden Feldern Bewertung eines ausgewählten Spielers: fünf Gruppen Aufschlag→Block→Annahme/Abwehr→Zuspiel→Angriff nebeneinander, schlechteste links. Keine Matrix/Nummernreihe. Permanente Undo-Schaltfläche, Spielsteuerung, Teamperformance, Verbindungs-/Erfasserstatus. Live neutral und kontrastreich.

## Verhalten und Interaktionen
Spieler direkt im Rotationsfeld wählen; Marker Name/Kürzel/Nummer wenn vorhanden/Position. Autoauswahl des Aufschlägers bei neuem eigenem Aufschlag. Plus-Buttons und separate Korrektur; Punkte unabhängig von Qualität. Rotationseditor mit Grundrotation und getrennter Annahmeformation, Tausch durch zwei Taps, Rotation vor/zurück, sechs verschiedene Spieler. Wechsel über Bank mit Regelprüfung. Tracking separat, jeder Tap unmittelbar ein Punkt unabhängig von Bewertung; alle Punkte des Satzes sichtbar, neuester/fokussierter hervorgehoben. Teamfarben rot eigene/grün gegnerische Hälfte; bei Seitenwechsel gemeinsam 180° drehen. Angriffstechnik bleibt gewählt. Satzwechsel löscht nur aktuelle Ansicht, nicht historische Rohdaten.

## Fehler-, Leer- und Randzustände
Kein ausgewählter Spieler: keine versehentliche Bewertung, Tracking weiterhin möglich. Offline lokale Speicherung, ausstehende Aktionen sichtbar. Keine doppelten Punkte durch Doppeltipp/Retry; keine regelwidrigen Wechsel. Undo sichtbar und korrekt, auch Tracking. Rechteentzug und Konflikt klar anzeigen.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Exakte Doppeltipp-/Haltedauer, Mapping geblockter Angriff, Mehrgeräte-Undo und Rollback, freie Annahmeformationsspeicherung sowie Grenzfälle von Koordinaten offen. 1194×834 und 1024×768 Referenzformate; reale Mindest-Touch-Größe prüfen. Kein Prototyp-Ereignis als Produktivdaten übernehmen.
