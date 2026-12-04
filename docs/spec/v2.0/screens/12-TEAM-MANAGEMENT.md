# 12 – Mannschaftsverwaltung · V1.0

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** J, P03–04, P11; MV01–08. Fachmodule: 08,06,12 (Dateinummern in `../docs/`).

## Layout
Kopf Team-/Saisonwahl, KPI und sechs Reiter Mannschaften/Kader/Vorlagen/Saison/Gewichtung/Gegner. Kader links alphabetische erweiterte Spielerkarten, rechts Rollenanzahl und sportliche Informationen. Gemeinsamer Vorlagenbereich für Gruppen und Aufstellungen. Saisonkarten, Gegnerliste mit taktischen Notizen.

## Verhalten und Interaktionen
Zentraler Dialog bestehendes Vereinsprofil auswählen oder neu erstellen; Haupt- und optionale Nebenposition, Nummer je Mitgliedschaft optional; Initialen ohne Foto. Mehrere Teams/Saisons, inaktiv statt löschen, Duplikatwarnung ohne Merge, kein CSV. Kadergruppen benennen, Vorlagen mit sechs eindeutigen aktiven Spielern, Tausch/Bank/Rotation. Gewichte je Position/Mannschaft, individuelle Überschreibung, Summe 100, Rücksetzen auf Standard; keine voreingestellte Matrix. Gastspieler nur Turnier, Übernahme als neues Profil, alte Statistik getrennt.

## Fehler-, Leer- und Randzustände
Alte Saisons nicht versehentlich überschreiben; fehlende Gewichte vorläufig kein Gesamtwert, keine doppelten Feldspieler; inaktive Spieler historisch erhalten.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Saisonbindung von Vorlagen, Gewichtsversionen, Trikotnummer-Eindeutigkeit, Gastspieler-/Fotoverwaltung. Demo erlaubte teils Änderungen alter Saison: nicht als Freigabe werten.
