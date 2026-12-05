# P02-DS · Liquid Glass V3.0

## Gegenstand der Übergabe

Ausgangspunkt ist der Referenzcommit `18d4d2bafc9aa2812d9e3252c64b6ba3addbc51f`. Die Umsetzung liegt in `dcf2b1b76262f311153788ea29c690a342abd914`. Die Vergleichsaufnahmen zeigen den daraus erstellten Testbuild. Der Entwurfs-PR führt den aktuellen HEAD, das zugehörige Deployment und die CI. [Entwurfs-PR #2](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/2) · [Implementierungscommit](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/commit/dcf2b1b76262f311153788ea29c690a342abd914) · [Geschütztes Dashboard](https://volleyball-performance-test-git-f-11d628-volleyball-performance.vercel.app/#design/dashboard) · [Geschützter Materialvergleich](https://volleyball-performance-test-git-f-11d628-volleyball-performance.vercel.app/#design/material)

Alle acht Originalbilder wurden vor der Umsetzung visuell betrachtet. Für die Materialwirkung ist V3.0 maßgeblich. Kartenraster, Navigation, Inhalte und Funktionen folgen weiter den fachlichen Freigaben. Der Vergleich prüft das gemeinsame Material am bestehenden Dashboard und Darstellungsdialog. [Designregelwerk V3.0](../design/DESIGN-SYSTEM.md#liquid-glass-v30--verbindliche-materialreferenz) · [Inventar der Originale](../design/references/liquid-glass-v3/README.md)

## Visueller Referenzabgleich

| Original · Gerät und Motiv | Sichtbefund und Umsetzung |
| --- | --- |
| [iPad Dunkel · Angriff am Netz](../design/references/liquid-glass-v3/ipad/angriff-am-netz-dunkel.png) | Die Netzdiagonale und Hallenlichter laufen durch die Glasflächen und geben ihnen Tiefe. Das eigenständige Angriffsmotiv und die getönte seitliche Navigation übertragen diesen Zusammenhang. |
| [iPad Hell · Volleyballhalle](../design/references/liquid-glass-v3/ipad/volleyballhalle-hell.png) | Warmer Boden und helle Reflexe wirken in den Oberflächen. Die iPad-Vorschau behält die seitliche Navigation aus dem Layoutregelwerk, während das Original eine untere Leiste zeigt. |
| [iPad Dunkel · Ball und Intensivdialog](../design/references/liquid-glass-v3/ipad/volleyball-am-boden-dunkel-intensiv.png) | Seitliche Linse, Kantenlicht und separate Dialogebene vor dem Hallenboden sind sichtbar. Der echte Darstellungsdialog bündelt mehr Bedienelemente und ist entsprechend höher. Sein Scrim dämpft Hintergrundspitzen. |
| [iPhone · Angriff am Netz](../design/references/liquid-glass-v3/iphone/angriff-am-netz.png) | Kühles Oberlicht und helle Netzkanten zeichnen sich unter den Glasflächen ab. Das separate Angriffsmotiv lässt sich mit drei Glasstufen wählen. Der Sportler und der Zuschnitt unterscheiden sich. |
| [iPhone Dunkel · leere Halle](../design/references/liquid-glass-v3/iphone/leere-volleyballhalle-dunkel.png) | Zurückhaltende Kanten und tiefblaues Hallenlicht passen zur dunklen Dezentstufe. Die eigenständige Hallenaufnahme bietet dieses Motiv zur manuellen Gegenprobe. |
| [iPhone Dunkel · Ball am Boden](../design/references/liquid-glass-v3/iphone/volleyball-am-boden-dunkel.png) | Ballfarbe und Holz bleiben in den dunklen Flächen wahrnehmbar. Die echte Kapsel markiert das gewählte Ziel auch ohne Bewegung. |
| [iPhone Hell · Milchglas](../design/references/liquid-glass-v3/iphone/volleyball-am-boden-hell-milchglas.png) | Die hellen Karten wirken geschlossen und milchig. Dezent verwendet die stärkste Tönung der drei Fotostufen. |
| [iPhone Hell · Intensiv](../design/references/liquid-glass-v3/iphone/volleyball-am-boden-hell-intensiv.png) | Ball und Hallenreflexe zeichnen sich sichtbar hinter den Karten ab. Intensiv erhöht die Durchsicht und das gerichtete Kantenlicht, während der Textbereich eine eigene Tönung behält. |

Der Ausgangsstand zeigte einen abstrakten Farbverlauf, mit gleichmäßigerer Tönung und ohne fotografische Durchsicht. V3.0 verwendet drei eigens generierte fotorealistische Sportmotive als separate WebP-Dateien. Die Original-PNGs bleiben Referenzen im Dokumentationsordner. Karten, Ring, Auswahlkapsel, Schwebeschatten und Dialog werden in HTML, CSS und SVG aufgebaut.

## Zwölf Aufnahmen der laufenden App

Chromium Headless Shell 159 auf Linux, iPhone-Viewport 390×844 und iPad-Viewport 1194×834 CSS-px. Die Aufnahmen zeigen das Dashboard mit dem gleichen Ballmotiv, 2 px Hintergrundunschärfe und 8 % zusätzlicher Abdunklung. So lässt sich die Materialwirkung vergleichen. Das dunkle Intensiv-iPad zeigt zusätzlich den geöffneten Darstellungsdialog, passend zur Primärreferenz. Die Zuordnung nennt das jeweils nächstliegende Original. Die Freigaben decken keine vollständige Zwölf-Felder-Matrix ab.

| Gerät | Modus | Stufe | V3.0 | Nächstliegende Originalreferenz |
| --- | --- | --- | --- | --- |
| iPhone | Hell | Dezent | [Aufnahme](evidence/liquid-glass-v3/v3/iphone-hell-dezent.jpg) | [Milchglas](../design/references/liquid-glass-v3/iphone/volleyball-am-boden-hell-milchglas.png) |
| iPhone | Hell | Ausgewogen | [Aufnahme](evidence/liquid-glass-v3/v3/iphone-hell-ausgewogen.jpg) | [Milchglas](../design/references/liquid-glass-v3/iphone/volleyball-am-boden-hell-milchglas.png) und [Intensiv](../design/references/liquid-glass-v3/iphone/volleyball-am-boden-hell-intensiv.png) als Endpunkte |
| iPhone | Hell | Intensiv | [Aufnahme](evidence/liquid-glass-v3/v3/iphone-hell-intensiv.jpg) | [Ball am Boden, Intensiv](../design/references/liquid-glass-v3/iphone/volleyball-am-boden-hell-intensiv.png) |
| iPhone | Dunkel | Dezent | [Aufnahme](evidence/liquid-glass-v3/v3/iphone-dunkel-dezent.jpg) | [Leere Halle, zurückhaltendes Material](../design/references/liquid-glass-v3/iphone/leere-volleyballhalle-dunkel.png) |
| iPhone | Dunkel | Ausgewogen | [Aufnahme](evidence/liquid-glass-v3/v3/iphone-dunkel-ausgewogen.jpg) | [Ball am Boden, Dunkel](../design/references/liquid-glass-v3/iphone/volleyball-am-boden-dunkel.png) |
| iPhone | Dunkel | Intensiv | [Aufnahme](evidence/liquid-glass-v3/v3/iphone-dunkel-intensiv.jpg) | [Ball am Boden](../design/references/liquid-glass-v3/iphone/volleyball-am-boden-dunkel.png) und [Kantenlicht beim Angriff](../design/references/liquid-glass-v3/iphone/angriff-am-netz.png) |
| iPad | Hell | Dezent | [Aufnahme](evidence/liquid-glass-v3/v3/ipad-hell-dezent.jpg) | [Helle Halle](../design/references/liquid-glass-v3/ipad/volleyballhalle-hell.png), Stufe aus Materialvergleich |
| iPad | Hell | Ausgewogen | [Aufnahme](evidence/liquid-glass-v3/v3/ipad-hell-ausgewogen.jpg) | [Helle Halle](../design/references/liquid-glass-v3/ipad/volleyballhalle-hell.png), Stufe aus Materialvergleich |
| iPad | Hell | Intensiv | [Aufnahme](evidence/liquid-glass-v3/v3/ipad-hell-intensiv.jpg) | [Helle Halle mit Kantenreflexen](../design/references/liquid-glass-v3/ipad/volleyballhalle-hell.png) |
| iPad | Dunkel | Dezent | [Aufnahme](evidence/liquid-glass-v3/v3/ipad-dunkel-dezent.jpg) | [Dunkler iPad-Materialaufbau](../design/references/liquid-glass-v3/ipad/angriff-am-netz-dunkel.png), zurückhaltende Stufe aus Materialvergleich |
| iPad | Dunkel | Ausgewogen | [Aufnahme](evidence/liquid-glass-v3/v3/ipad-dunkel-ausgewogen.jpg) | [Angriff am Netz, Dunkel](../design/references/liquid-glass-v3/ipad/angriff-am-netz-dunkel.png) |
| iPad | Dunkel | Intensiv | [Aufnahme mit Darstellungsdialog](evidence/liquid-glass-v3/v3/ipad-dunkel-intensiv.jpg) | [Ball am Boden mit Glasdialog](../design/references/liquid-glass-v3/ipad/volleyball-am-boden-dunkel-intensiv.png) |

### Vorher-Nachher · Intensiv

| Gerät und Modus | Ausgangsstand `18d4d2b` | V3.0 |
| --- | --- | --- |
| iPhone Hell | [Vorher](evidence/liquid-glass-v3/vorher/iphone-hell-intensiv.jpg) | [Nachher](evidence/liquid-glass-v3/v3/iphone-hell-intensiv.jpg) |
| iPhone Dunkel | [Vorher](evidence/liquid-glass-v3/vorher/iphone-dunkel-intensiv.jpg) | [Nachher](evidence/liquid-glass-v3/v3/iphone-dunkel-intensiv.jpg) |
| iPad Hell | [Vorher](evidence/liquid-glass-v3/vorher/ipad-hell-intensiv.jpg) | [Nachher](evidence/liquid-glass-v3/v3/ipad-hell-intensiv.jpg) |
| iPad Dunkel mit Dialog | [Vorher](evidence/liquid-glass-v3/vorher/ipad-dunkel-intensiv.jpg) | [Nachher](evidence/liquid-glass-v3/v3/ipad-dunkel-intensiv.jpg) |

Reproduzierbar mit Testbuild, laufendem Vite-Preview-Server und `node tests/support/captureLiquidGlass.mjs http://127.0.0.1:4272`. Das Skript wartet auf das Dashboard und das decodierte Motiv. [Aufnahmeskript](../../tests/support/captureLiquidGlass.mjs)

## Technik und Prüfungen

- Das Materialsystem bündelt transparentes Glas, Texttönung, Lichtstreifen, gerichtete Maskenkanten und die offene Ringfläche. Die optische Brechung wird über CSS-Reflexe und getrennte Schichten angenähert. Der Hintergrundfilter bleibt auf Navigation, Dialog und die einzelne Fotofläche begrenzt. Wiederholte Karten benötigen jeweils keinen Filter.
- Motiv, Unschärfe von 0 bis 16 px und zusätzliche Abdunklung von 0 bis 60 % werden lokal gespeichert. Frühere Einstellungen erhalten ihre Theme-, Akzent- und Glaswerte. Bei gesetzter Systempräferenz zur reduzierten Transparenz werden Motiv und Backdrop-Filter ausgeblendet. Live bleibt neutral. Die drei lokalen WebPs belegen zusammen rund 457 kB im PWA-Precache.
- `VITE_APP_ENV=test npm run check` war erfolgreich. ESLint, TypeScript, Vite/PWA und 20 Unit-Tests bestanden. Die vier REST-Fälle benötigen PostgREST und sind dem CI-Datenbankjob zugeordnet.
- Playwright Chromium 159 bestand 23 allgemeine Fälle. Enthalten sind Layout auf vier Viewports, 44-px-Touchziele, Fokus, Kontraste, lokale Einstellungen, Offline-Neustart mit Bild und neutrale Live-Fläche. Zwei dienstgebundene Browsertests werden im CI-Datenbankjob ausgeführt. Die beiden Bildbaselines der Materialvorschau wurden nach Sichtprüfung aktualisiert. Die vorhandenen sechs Komponentenbilder dienen weiter als neutrale Vergleichsbasis.
- Playwright WebKit 27.2 auf Linux bestand die Stichprobe bei 390×844 und 1194×834. Geprüft wurden CSP aus der Vercel-Konfiguration, Maskenkomposition, 5/14/24-px-Glasfilter, Touch, Dialog, HEX-Farbe, Motivauswahl, Unschärfe, Abdunklung und Offline-Neuladen mit gespeicherter Szene. [CI des aktuellen PR-HEADs](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/2/checks)

### Rendering-Leistung in Dunkel/Intensiv

Lokales Chromium-Profil mit demselben Testablauf vor und nach V3.0. Je Viewport wurden zehn Navigationen zwischen Dashboard und Spielbetrieb sowie zehn Dialogöffnungen gemessen. Die Interaktionszeit endet nach sichtbarem Ziel und zwei Animationsframes. Chrome DevTools Protocol zählt Layout- und Paint-Ereignisse. Zeiten in Millisekunden, jeweils vorher → nachher.

| CSS-Viewport | Median Navigation | Median Öffnen | Layout Anzahl / Dauer | Paint Anzahl / Dauer |
| --- | --- | --- | --- | --- |
| 1194×834 | 84,6 → 109,0 | 41,2 → 44,2 | 30 / 16,3 → 40 / 18,8 | 114 / 29,8 → 118 / 32,7 |
| 390×844 | 60,5 → 70,5 | 37,4 → 41,7 | 40 / 19,9 → 50 / 21,8 | 129 / 27,9 → 141 / 29,2 |

Die höchsten Navigationswerte im Ergebnislauf betrugen 182,6 ms auf dem iPad-Viewport und 98,5 ms auf dem iPhone-Viewport. Beide Durchläufe meldeten keine Long Tasks ab 50 ms. Das fotografische Material erhöht die gemessene Arbeit, am deutlichsten beim Wechsel zum Dashboard auf dem breiten Viewport. Ein Versuch mit dauerhaft eingebundener und ausgeblendeter Fotofläche senkte diese Mehrarbeit im Kontrolllauf nicht und wurde verworfen. Die Ergebnisse beziehen sich auf die Browserumgebung und messen weder Safari-GPU-Komposition noch Energiebedarf.

## Offene Sichtprüfung und technische Grenzen

Das Browsermaterial nähert die Lichtbrechung mit gerichteten CSS-Kanten und Reflexschichten an. Native Apple-Materialien verformen den Hintergrund abhängig von der Form des Glases. Bildausschnitt, Materialstärke, Helligkeit und Schatten der drei eigenständigen Motive weichen sichtbar von den Originalen ab. Die Layoutregel hält auf dem iPad die seitliche Navigation bei, auch im hellen Referenzvergleich. Die Motive und lokalen Einstellungen sind unabhängig vom freigegebenen fachlichen Aufbau der 17 Oberflächen.

1. Geschützten Materialvergleich auf dem iPhone hochkant und dem iPad quer öffnen. Hell und Dunkel auf Ball, Linien, Lichtkanten und Auswahlkapsel vergleichen. [Materialvergleich](https://volleyball-performance-test-git-f-11d628-volleyball-performance.vercel.app/#design/material)
2. Im Dashboard über **Mehr → Darstellung** alle Motive wählen und Unschärfe sowie Abdunklung ändern. Den Bildausschnitt und den Kontrast bei hellen Lampen und Holzboden prüfen. Auf dem iPhone mit sichtbarer unterer Leiste scrollen. Auf dem iPad den Darstellungsdialog über der Intensivstufe prüfen. [Dashboard-Vorschau](https://volleyball-performance-test-git-f-11d628-volleyball-performance.vercel.app/#design/dashboard)
3. In der Home-Bildschirm-PWA mit gespeichertem Motiv starten, Flugmodus aktivieren und die PWA erneut öffnen. Die Auswahl im Fokusmodus auf neutraler Fläche prüfen. Modell, OS, Browser oder PWA, Commit aus dem PR und beobachtete Verzögerungen oder Darstellungsabweichungen festhalten.

Browser-Viewport- und Engine-Tests sind erledigt. Die physische Safari- und PWA-Prüfung sowie die visuelle Freigabe des neuen Materials stehen aus.
