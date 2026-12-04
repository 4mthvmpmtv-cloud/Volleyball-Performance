# 05 – Auszeit & Satzwechsel · V1.2

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** F10–20, E08; SZ01–06. Fachmodule: 04,05,06 (Dateinummern in `../docs/`).

## Layout
Zentrierter Glasdialog über weichgezeichnetem Live-Spiel. Auszeit mit Spielfeld/Tracking links, prominenter Spielerleistung rechts, aufwärtslaufender Stoppuhr. Kompakte Satz-/Spielergebnisübersicht, neuer Satz in eigenem Aufstellungsdialog statt kompletter Einrichtung. Rotation als 400-ms-Gleitbewegung.

## Verhalten und Interaktionen
Auszeit direkt erfassen, Stoppuhr beginnt beim Öffnen, manuell fortsetzen; kein Countdown. Spielerwerte je Disziplin samt Aktionen, geringe Basis kennzeichnen. Reguläres Satzende Abfrage, manuell beenden möglich. Ursprüngliche Startaufstellung des vorherigen Satzes übernehmen, nicht Endrotation; ändern, Seite/Aufschlagrecht bestätigen und neuen Satz starten. Tracking und Satz-Zähler neu, vorige Sätze bleiben. Letzten Satz wieder öffnen bzw. ältere geschützt korrigieren. Spielende Ergebnisübersicht, Archiv, bei Turnier Rückkehr.

## Fehler-, Leer- und Randzustände
Nicht bei Gleichstand regulär schließen; Regeln je Vorlage. Vorzeitiger Abschluss markiert unvollständig. Entscheidungssatz-Seitenwechsel/Aufschlagrecht korrekt. Animation aus: sofortige Positionsänderung; keine Erfassungsverzögerung.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Timer bei PWA-Unterbrechung, Mehrgerätezeit/Undo-Auswirkung, Satzregelprüfung und Korrekturkaskaden. Prototyp zeigte teils gleichgewichtete individuelle Vorschau: Produktion nutzt tatsächlich konfiguriertes Gewicht bzw. kein Wert.
