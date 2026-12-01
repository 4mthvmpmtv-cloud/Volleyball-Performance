# 03 – Spieleinrichtung · V1.0

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** F, H04–07, J, M04. Fachmodule: 04,08,09 (Dateinummern in `../docs/`).

## Layout
Zentrierter Glasdialog mit dreistufigem Fortschritt. 1 Spiel/Gegner/Regeln, 2 Kaderauswahl, 3 Startaufstellung und Startparameter; Zusammenfassung innerhalb Abschluss des Ablaufs. Karten statt langer Formularlisten. Spieltyp bestimmt relevante Felder.

## Verhalten und Interaktionen
Gegner suchen/anlegen, Spielsystem/Regelvorlage wählen. Kaderkarten mit optionaler Nummer, eindeutige Spieler; Aufstellung per Tausch durch Antippen zweier Spieler, Bankersatz und Rotation. Seite/Aufschlagrecht ausdrücklich wählen. Mixed-Vorlage verlangt zwei Frauen nach vereinbarter Regel; andere Vorlagen nach bestätigten Regeln. Weiter erst bei gültigem Zustand; bei Abbruch bestätigen. Start atomar genau einmal.

## Fehler-, Leer- und Randzustände
Doppelte Spieler, unvollständiges Feld, ungültige Kader-/Mixed-Regel oder Startparameter blockieren Start mit verständlichem Fehler. Keine stillen Defaults, die Regeln verletzen. Bei Turnier Kader/Regeln vorbelegen, nicht erzwingen.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Regelvorlagen, verpflichtende/optionale Felder, tatsächliche Drag-and-drop-/Tauschinteraktion und physische Touch-Tests. Verfügbare ältere HTML/PNG-Referenz in references/03-match-setup ist nicht identisch mit zuletzt freigegebener Inline-Version.
