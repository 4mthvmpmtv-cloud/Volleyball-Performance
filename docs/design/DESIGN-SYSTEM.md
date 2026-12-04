# Designsystem und visuelle Freigaben

Der Projektinhaber hat 17 iPad-Oberflächen visuell freigegeben. Je Oberfläche enthält das [Register](../spec/v2.0/docs/17-IPAD-APPROVALS.md) Namen, Freigabeversion und Detailbeschreibung. Der [Quellenabgleich](../spec/README.md) kennzeichnet Abweichungen zum älteren Entwurf und dokumentiert die eingeschränkte Verfügbarkeit einzelner Originale. Für iPhone und Desktop sind die Geräteanforderungen beschrieben; die detaillierte visuelle Abnahme steht aus.

Phase 01 prüft die technische PWA-Oberfläche, die Erreichbarkeit und das Verhalten auf den drei Geräteklassen. Ein responsiver Smoke-Test ist kein Nachweis der Umsetzung einer freigegebenen Fachansicht.

## Phase 02 · technische Regeln

Der dekorative Akzent verwendet den Vereinsfarbwert als Ausgangspunkt. Für kleine Akzenttexte und die Auswahlkontur kombiniert `--accent-ink` 24 % Vereinsakzent mit der Textfarbe des aktiven Themes. Der Fokus verwendet die Textfarbe. Die Markierungen sind für Hell/Dunkel, Intensivglas sowie Schwarz, Weiß, Sport Green und Gelb geprüft. Die Touchflächen der fünf Hauptziele und der geprüften Darstellungsoptionen messen auf iPhone-Vergleichsbreiten mindestens 44×44 CSS-px.

Im Dashboard belegt die Trendkarte bei 1194×834 drei von vier Spalten, bei 1024×768 eine von zwei Spalten. Auf schmalen Viewports belegen Trend und Mannschaft je eine vollständige Zeile unter den zweispaltigen KPIs. „Teamperformance“ kann zwischen „Team“ und „performance“ umbrechen. Im Analyse-Raster belegt die einzelne Trendkarte die volle Breite. [Referenzvergleich und Messwerte](../reports/PHASE-02-REPORT.md)

## Historischer Gestaltungsentwurf des Grundgerüsts

Apple Liquid Glass inspiriert, nicht überladen: klare Typografie, dezente Transluzenz, kontrastreiche Flächen, reduzierte Animationen, keine dekorativen Effekte im Livebetrieb. Vorschlag Dark #0B0D10/#171B22/#F5F5F7/#34D399; Light #F2F4F7/#FFFFFF/#151820/#059669. Vereinsakzent konfigurierbar, semantische Farben unabhängig; Bewertung auch per Text/Symbol. Light/Dark/Auto, reduzierte Bewegung, Touchziele >=44 CSS px. iPad Querformat Hauptgerät, Sidebar; iPhone Hochformat, Bottom-Navigation; Desktop responsive. Live Fokusmodus: Score/Sync/Undo oben, Feld links, 5×3 Matrix rechts, Angriffsart darunter; kein Scrollen auf Ziel-iPad. Spielerkarte Name, Nummer, Rolle, Position, Aufschlagmarker. Legende ausklappbar. Kompakte Setup-/Satzdialoge. Dashboard Standard: vier KPIs oben, Trend und Kategorien mittig, letzte Spiele und Schnellstart unten; frei verschiebbar/skalierbar. Analysen fest: KPIs oben, Radar und Details mittig, Verlauf unten. Archiv Baum links/Liste rechts. Bericht mobil eigenständig, keine Hauptnavigation. PDF A4 weiß, klare Charts, keine abgeschnittenen Inhalte. Alle Mockdaten ausschließlich Test/Demo. Endgültige Layouts im Cleanup auf echten Geräten prüfen; keine behauptete Pixelgenauigkeit zu verlorenen Skizzen.
