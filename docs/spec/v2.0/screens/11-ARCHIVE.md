# 11 – Archiv · V1.0

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** I01–20, F19–20. Fachmodule: 04,07,09,11,12 (Dateinummern in `../docs/`).

## Layout
KPI archiviert/Turniere/synchronisiert/unvollständig; Ordnerleiste mit Team/Saison/Wettbewerb/Turnier/verborgen/Papierkorb/gespeicherte Suchen. Rechts Liste mit Datum, Gegner, Wettbewerb, Satzstand, Performance/Aktionen, Satzdetails und Cloudstatus. Persistente Mehrspielauswahl mit Exportleiste.

## Verhalten und Interaktionen
Erweiterte Suche, kombinierte Filter Ergebnis/Status/Zeitraum und Sortierung, Suchanfragen speichern. Spiel öffnen → vollständiger Bericht und normale Analyse. Geschützter Korrektureditor, Audit, freie Zuordnung im Verein; ausblenden/wiederherstellen/Papierkorb, endgültige Löschung separat geschützt. Historische Daten online, Archiv beim Öffnen aktualisieren. Unvollständige Spiele normal ablegen mit Status.

## Fehler-, Leer- und Randzustände
Offline Archiv nicht fälschlich leer anzeigen; Live und lokale ausstehende Sync-Daten unabhängig. Auswahl und Kontexte bei Teamwechsel eindeutig. Fehlende Statistik nicht als 0 werten.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Vollständiger Ereigniseditor, Reassignment, Aufbewahrung, endgültige Löschung/Restore und Auswahlpersistenz. Demo-Metadatenkorrektur ist kein sicherer Editor.
