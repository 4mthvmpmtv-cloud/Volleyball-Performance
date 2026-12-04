# Designsystem und visuelle Freigaben

Der Projektinhaber hat 17 iPad-Oberflächen visuell freigegeben. Je Oberfläche enthält das [Register](../spec/v2.0/docs/17-IPAD-APPROVALS.md) Namen, Freigabeversion und Detailbeschreibung. Der [Quellenabgleich](../spec/README.md) kennzeichnet Abweichungen zum älteren Entwurf und dokumentiert die eingeschränkte Verfügbarkeit einzelner Originale. Für iPhone und Desktop sind die Geräteanforderungen beschrieben; die detaillierte visuelle Abnahme steht aus.

Phase 01 prüft die technische PWA-Oberfläche, die Erreichbarkeit und das Verhalten auf den drei Geräteklassen. Ein responsiver Smoke-Test ist kein Nachweis der Umsetzung einer freigegebenen Fachansicht.

## Liquid Glass V3.0 · verbindliche Materialreferenz

Die [acht Originalbilder](references/liquid-glass-v3/README.md) sind die visuelle Zielvorgabe für die Materialwirkung auf iPhone und iPad. Für Aufbau und Funktion gelten die freigegebenen Oberflächen und das [Designregelwerk V2.0](../spec/v2.0/Designregelwerk_V2.0.md). Die iPad-Navigation bleibt seitlich, die iPhone-Navigation unten. Beide behalten die fünf freigegebenen Hauptbereiche.

- Realistische Volleyballmotive bleiben auf Dashboard und Analyse durch das Glas sichtbar. Die Motive zeigen einen Ball am Hallenboden, die beleuchtete Halle und den Angriff am Netz. Live-Flächen bleiben neutral und kontrastreich.
- Transparenz, gerichtete Lichtreflexe an den Kanten, Staffelung und Schatten erzeugen die räumliche Tiefe. Die Navigation wirkt schwebend. Eine Glaslinse hebt das aktive Ziel hervor. Dialoge zeigen die Ebenenstaffelung besonders deutlich.
- Dezent, Ausgewogen und Intensiv unterscheiden sich sichtbar in Durchsicht, Reflexion und Tiefe. Die beiden ausgewiesenen Intensivbilder dienen als Maßstab für die stärkste Wirkung. Hell, Dunkel und System, Vereinsfarben, Lesbarkeit und zugängliche Bedienung sind Teil der Anforderungen.

Die Fotokarten lassen in Dezent 12 % durch ihre Grundtönung. Ausgewogen lässt 30 % in Hell und 39 % in Dunkel durch. Intensiv lässt 44 % in Hell und 65 % in Dunkel durch. Gerichtetes Licht und Texttönung liegen darüber. Die separat wählbaren Volleyballmotive sind eigenständige WebP-Dateien. Die Darstellungspräferenz für Motiv, Unschärfe und zusätzliche Abdunklung bleibt lokal pro Gerät. [Implementierung und Bildvergleich](../reports/LIQUID-GLASS-V3.md)


## Phase 02 · technische Regeln

Die zentrale Materialdefinition in `src/design/material.css` verwendet halbtransparente Tönung, gerichtetes Licht in der Fläche, partiell maskierte Kantenreflexe und gestaffelte Schatten. Die gläserne Auswahlkapsel trägt eine kontrastierende Markierung. Fokus, Antippen und Mauszeiger heben an geeigneten Elementen die Reflexion hervor. Die Touchflächen der fünf Hauptziele und der geprüften Darstellungsoptionen messen auf iPhone-Vergleichsbreiten mindestens 44×44 CSS-px.

| Glasstufe | Lichtdurchlass der Karten-Tönung | Hintergrundunschärfe von Navigation und Dialog |
| --- | --- | --- |
| Dezent | 16 % | 5 px |
| Ausgewogen | 47 % | 14 px |
| Intensiv | 75 % | 24 px |

Der Lichtdurchlass in der Tabelle beschreibt die Tönung vor den darüberliegenden Reflexen. „Ausgewogen“ behält den vorhandenen Speicherwert `standard`. Die optische Brechung wird durch versetzte Licht- und Schattenkanten angenähert. CSS maskiert die Kante, sofern die Browser-Engine Maskenkomposition unterstützt. Navigation und Dialog verwenden bei fehlendem Filter eine geschlossene Tönung. Bei gemeldeter reduzierter Transparenz bleiben die Karten ebenfalls deckend. Reduzierte Bewegung schaltet die Reflexübergänge ab.

Der dekorative Akzent verwendet den Vereinsfarbwert als Ausgangspunkt. Für kleine Akzenttexte kombiniert `--accent-ink` 18 % Vereinsakzent mit der Textfarbe des aktiven Themes. Die Auswahlmarkierung hat einen eigenen kontrastfesten Farbwert. Der Fokus verwendet die Textfarbe. Kontraste sind für Hell/Dunkel, Intensivglas sowie Schwarz, Weiß, Sport Green und Gelb geprüft. [Materialbeschreibung von Apple](https://developer.apple.com/design/human-interface-guidelines/materials)

Im Dashboard belegt die Trendkarte bei 1194×834 drei von vier Spalten, bei 1024×768 eine von zwei Spalten. Auf schmalen Viewports belegen Trend und Mannschaft je eine vollständige Zeile unter den zweispaltigen KPIs. „Teamperformance“ kann zwischen „Team“ und „performance“ umbrechen. Im Analyse-Raster belegt die einzelne Trendkarte die volle Breite. [Referenzvergleich und Messwerte](../reports/PHASE-02-REPORT.md)

## Historischer Gestaltungsentwurf des Grundgerüsts

Apple Liquid Glass inspiriert, nicht überladen: klare Typografie, dezente Transluzenz, kontrastreiche Flächen, reduzierte Animationen, keine dekorativen Effekte im Livebetrieb. Vorschlag Dark #0B0D10/#171B22/#F5F5F7/#34D399; Light #F2F4F7/#FFFFFF/#151820/#059669. Vereinsakzent konfigurierbar, semantische Farben unabhängig; Bewertung auch per Text/Symbol. Light/Dark/Auto, reduzierte Bewegung, Touchziele >=44 CSS px. iPad Querformat Hauptgerät, Sidebar; iPhone Hochformat, Bottom-Navigation; Desktop responsive. Live Fokusmodus: Score/Sync/Undo oben, Feld links, 5×3 Matrix rechts, Angriffsart darunter; kein Scrollen auf Ziel-iPad. Spielerkarte Name, Nummer, Rolle, Position, Aufschlagmarker. Legende ausklappbar. Kompakte Setup-/Satzdialoge. Dashboard Standard: vier KPIs oben, Trend und Kategorien mittig, letzte Spiele und Schnellstart unten; frei verschiebbar/skalierbar. Analysen fest: KPIs oben, Radar und Details mittig, Verlauf unten. Archiv Baum links/Liste rechts. Bericht mobil eigenständig, keine Hauptnavigation. PDF A4 weiß, klare Charts, keine abgeschnittenen Inhalte. Alle Mockdaten ausschließlich Test/Demo. Endgültige Layouts im Cleanup auf echten Geräten prüfen; keine behauptete Pixelgenauigkeit zu verlorenen Skizzen.
