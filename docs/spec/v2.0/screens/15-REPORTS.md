# 15 – PDF-Export · V1.0

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** L, H18, I12, P12–13; PDF01–08. Fachmodule: 11,06,12 (Dateinummern in `../docs/`).

## Layout
Konfiguration links, rechts A4-Hochformat-Vorschau mit Zoom/Seitenwahl, unten Dateiname und Speichern/Teilen. Sportmagazin-Stil, große Kennzahlen, minimalistischer Kopf. Unabhängige Modi Hell/Dunkel/Druckoptimiert. Mannschaft erste Seite Teamperformance, Folgeseiten Spielerprofile/Taktik; Einzelspiel-Spielerbericht kompakt einseitig.

## Verhalten und Interaktionen
Team oder einen Spieler, einzelnes Spiel/Turnier/Saison/Wettbewerb/Zeitraum/freie Spielauswahl. Mehrspiel persönlicher Tagesbericht mit Übersicht plus zusätzlichen Spielseiten bei Bedarf. Radar eigene Referenz, Empfehlungen, Datenbasis. Dieselbe Engine wie Analyse. Automatische Dateinamen mit Datum/Team/Spieler/Gegner/Turnier. Download, native Freigabe soweit unterstützt, unbefristeter widerrufbarer Link ohne Login/PIN; Neugenerierung aus aktuellen freigegebenen Daten.

## Fehler-, Leer- und Randzustände
Keine Spiele Export deaktiviert, keine Daten —, kein fremder Spielerbericht; heruntergeladene PDFs bleiben unverändert. Kein Clipping, keine falschen Seitenzahlen. Freigabewiderruf sperrt künftige Abrufe, nicht Kopien.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Tatsächliche PDF-Erzeugung, Paginierung, eingebettete Diagramme, Share-API, sichere Links und Namen bei Zeiträumen. HTML-Vorschau nicht als PDF-Implementierung übernehmen.
