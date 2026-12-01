# Designsystem

**Bezug:** A, O, N04–N07 · Designregelwerk V2.0

## Verbindliche Gestaltung
Apple Liquid Glass, Dark First, Hell/Dunkel/System; Sport Green als Standard, persönliche Paletten und HEX-Farben bzw. Vereinsfarben. Hintergrund adaptiv: live neutral und kontrastreich, Dashboard/Analyse atmosphärisch. Glass Cards, komfortable Dichte, 12–16 px Kartenradius, native systemnahe Typografie. Drei Glaseffektstufen; aktive Navigation als Glaskapsel; mittlere Icon-Kontur. Logos auf runden Flächen. Bewertungsfarben unabhängig von Vereinsfarben, schlechteste links, beste rechts, zusätzlich Symbole. Disziplinen über Kürzel oder Piktogramme wählbar. Kein Introvideo: statisches Logo nur während tatsächlichem Laden. Kein künstlicher Lade-Delay.

## Technischer Startvorschlag (nicht explizit freigegebene Tokens)
| Token | Dark | Light (Vorschlag) |
|---|---|---|
| Hintergrund | #182329 | #E7EFEC |
| Oberfläche | #202D30 | #FFFFFF |
| Glasfläche | #35444A | #E2ECE5 |
| Primär | #41965F | #267745 |
| Haupttext | #EEF5F1 | #253831 |
| Sekundärtext | #A8BDB2 | #60766C |

4-px Raster; 16 px Standardabstand, 24 px Dialogradius; Touch-Ziele möglichst ≥44 CSS-Pixel (echter Gerätetest entscheidend). Bewertungsfarben Rot, Ocker, Grau, Grün, stärkeres Grün; genaue Kontrastwerte und Tokens prüfen, insbesondere alle individuellen Paletten. Keine alleinige Farbcodierung; sichtbarer Fokus, lesbare Kontraste, semantische Beschriftung. Komponenten: Card, GlassDialog, Sidebar, BottomNav, SegmentedControl, FAB, PlayerCard, Scoreboard, RatingCell, Court, Radar, Heatmap, ProgressRing, Toast, StatusIndicator.

## Bewegung
Seitenwechsel dezente kontextabhängige Übergänge; Dialoge weichgezeichneter Hintergrund, Federbewegung; Ausklappbereiche federnd. Diagramme initial und bei Datenänderung flüssig, Zahlen sofort, nur Ringe/Balken animieren. Antippen mit Glanz; Live-Eingabe ohne Sperre oder Warten. Reduzierte Animationen manuell schaltbar; zusätzlich Berücksichtigung von Betriebssystem-Präferenz empfohlen. Startwerte 120–180 ms kurze Animationen, 180–250 ms Seiten, 250–320 ms Dialoge: Vorschlag, auf iPad testen. Keine Vibration; keine zusätzlichen Gesten außerhalb Live.

## Abnahme
Alle Zustände hell/dunkel, drei Glasintensitäten und individuelle Farbe prüfen; aktive Navigation, Fokus, Kontraste, reduzierte Bewegung und schnelle Mehrfacheingabe ohne verlorene Aktionen.

## Präzisierung aus 01 V1.1 und 16 V1.2
Neutrale Graphit-Glasflächen statt grün eingefärbter Karten; grüner Akzent, atmosphärische räumliche Tiefe und ausgeprägterer Glaseffekt der Navigation. Kein 1:1-Nachbau einer proprietären Systemimplementierung erforderlich; Web-Umsetzung visuell eigenständig. Hintergrundbilder optional: zwei realistische minimalistische Motive (Ball auf Hallenboden; leere beleuchtete Halle mit Netz) und ein realistischer Angriffsmoment am Netz. Eigene Bildauswahl, Upload, Entfernen, Abdunklung, Unschärfe und Bildausschnitt. Vorschlag: lokal pro Gerät, Dashboard/Analyse, Live neutral; feinere Bereichsauswahl noch offen. Mockup in `../references/16-settings/` ist Bildreferenz, keine Änderung der festgelegten Kategorien. Kein lizenzfreies oder separat verfügbares Foto aus dem Mockup ableiten; finale Bilddateien mit Nutzungsrechten beschaffen/generieren. Alle exakten CSS-Tokens und Kontraste bleiben technische Abnahmepunkte.
