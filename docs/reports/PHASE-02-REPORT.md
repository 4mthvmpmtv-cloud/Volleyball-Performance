# Phase 02 · Entwicklungsbericht für GPT Work

## Endgültige persönliche Abnahme von Phase 02 · 05.12.2026

Der Projektinhaber hat Phase 02 auf Grundlage der V3.0-Abschlussprüfung zum Implementierungsstand `3c7781a` endgültig abgenommen. Für die Materialoptik gilt die vorläufige Akzeptanz bis zur verbindlichen Feinabstimmung in Phase 10 anhand des Designregelwerks V3.0 und der acht Originalreferenzen. Gerätespezifische Einzelbefunde wurden mit der Abnahme nicht gemeldet. Merge und Start von Phase 03 erfordern eine gesonderte Freigabe.

## Unabhängige V3.0-Abschlussprüfung · 05.12.2026

Der Projektinhaber hat das Dashboard persönlich begutachtet und die aktuelle Materialoptik für die weitere Entwicklung vorläufig akzeptiert. Die acht freigegebenen Originalreferenzen und das Designregelwerk V3.0 bleiben das verbindliche Endziel. Die abschließende optische Feinabstimmung ist Phase 10 zugeordnet. In Phase 02 sind nur funktionale, sicherheitsrelevante oder erhebliche Performanceprobleme Anlass für Nachbesserungen.

PR #2 war offen und im Entwurf nach develop. Geprüfter Implementierungsstand und READY-Deployment: `3c7781a97f592709e675750a16f9da5c6007587d`. Push- und PR-CI erfolgreich. Die vorhandenen Codex-Nachweise umfassen 20 Unit- und 23 allgemeine Chromium-Fälle, dienstgebundene Datenbank-/Sitzungsprüfungen sowie die separat berichtete WebKit-Stichprobe auf Linux. Umfangreiche Testläufe wurden nicht wiederholt. [Push-CI](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47425720646) · [PR-CI](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47425732918)

Acht Original-PNGs (drei iPad, fünf iPhone), zwölf Chromium-Aufnahmen und drei eigenständige WebP-Motive wurden gesichtet und mit dem Auswahlmodell abgeglichen. Alle drei Fotos und Neutral sind im Darstellungsdialog vorgesehen. Gegenüber den Originalen unterscheiden sich Bildausschnitt, Licht, Reflexkanten, Materialstärke und räumliche Tiefe. Die Brechung ist eine CSS-Annäherung. Die Materialreferenzen allein erlauben keinen vollständigen Originalvergleich aller 17 Fachoberflächen. [Codex-Nachweise und Bildmatrix](LIQUID-GLASS-V3.md)

Im lokalen Chromium-Vergleich Dunkel/Intensiv, je zehn Wechsel Dashboard/Spielbetrieb, stieg der Navigationsmedian bei 1194×834 von 84,6 auf 109,0 ms (rund 85 → 109 ms, +24,4 ms bzw. +28,8 %). Maximum 182,6 ms. Bei 390×844 stieg der Median von 60,5 auf 70,5 ms. Gemessen wurde bis zum sichtbaren Ziel plus zwei Animationsframes. Keine Long Tasks ab 50 ms im Lauf. Die Messung begründet eine gezielte Geräteprüfung; sie belegt keine Safari-Leistung auf physischer Hardware.

### Persönliche Geräteprüfung · offen

Auf iPad quer und iPhone hochkant dieselben Schritte separat durchführen. Je Gerät Modell, OS, Safari oder installierte PWA, Datum und Ergebnis je Schritt festhalten.

1. [Dashboard](https://volleyball-performance-test-git-f-11d628-volleyball-performance.vercel.app/#design/dashboard) öffnen. Auf dem iPad die Seitenleiste, auf dem iPhone die untere Leiste bedienen und scrollen. Erwartet: aktive Auswahl sichtbar, Inhalte und Touchziele erreichbar.
2. Über **Mehr → Darstellung** nacheinander **Volleyball am Hallenboden**, **Beleuchtete Halle**, **Angriff am Netz** und **Neutral** wählen. Zum Dashboard zurückkehren. Erwartet: passendes Motiv bzw. neutrale Fläche; Unschärfe (0–16 px) und Abdunklung (0–60 %) verändern das gewählte Foto.
3. Auf demselben Motiv Hell/Dunkel und die drei Glasstufen durchschalten. Automatik mit einem Wechsel der Systemdarstellung prüfen. Erwartet: Einstellung wirksam, Text, Fokus und Auswahl auch über hellem Boden lesbar. Bei aktivierter reduzierter Transparenz ist das Ausblenden der Fotofläche vorgesehen. [Sechs Materialvarianten direkt vergleichen](https://volleyball-performance-test-git-f-11d628-volleyball-performance.vercel.app/#design/material).
4. In Dunkel/Intensiv zehnmal zwischen Dashboard und Spielbetrieb wechseln und den Darstellungsdialog wiederholt öffnen und schließen. Erwartet: jeder Tipp wird verarbeitet; reproduzierbare Hänger, verspätete Eingaben oder Scrollruckler mit Gerät und Motiv protokollieren.
5. In der **installierten Phase-02-PWA** online Motiv und Glasstufe speichern. Flugmodus aktivieren, WLAN ausschalten, App vollständig schließen und über das Symbol neu öffnen. Erwartet: Oberfläche, Motiv und Einstellungen bleiben verfügbar; der Live-Fokus bleibt neutral. Nach Wiederverbindung aktualisiert sich der Status.

Die endgültige persönliche Abnahme ist erteilt. Die Mergeentscheidung steht aus. Einzelne Gerätetestpunkte gelten erst nach ausdrücklicher Rückmeldung als bestanden.

Der aktuelle Stand zur verbindlichen Materialumsetzung, zur Zwölf-Bilder-Matrix und zu den technischen Prüfungen liegt im [Entwicklungsbericht Liquid Glass V3.0](LIQUID-GLASS-V3.md).

## Nachbesserung des Glasmaterials

Die persönliche Sichtprüfung meldete eine zu geringe Materialwirkung der Intensivstufe. Der Implementierungscommit `648a908` überarbeitet Karten, Dialog und Navigation über gemeinsame Materialregeln. In der geschützten Vorschau stehen alle sechs Kombinationen aus Hell/Dunkel und Dezent/Ausgewogen/Intensiv auf identischem Motiv nebeneinander oder untereinander. Die Vorschau verwendet die gleichen Materialregeln wie die App und speichert keine Darstellungspräferenz. [Materialvergleich](https://volleyball-performance-test-git-f-11d628-volleyball-performance.vercel.app/#design/material) · [Implementierungscommit](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/commit/648a908e930a66d6e70e422fc16a1d287171ed38)

### Material, Barrierefreiheit und Browsergrenzen

- Gerichtetes Flächenlicht, halbtransparente Tönung, weiche Innenreflexe und partielle Lichtkanten statt eines umlaufenden Rahmens. Die Bottom-Navigation setzt sich mit einem Schatten vom Hintergrund ab. Die aktive Kapsel kombiniert eine getönte Linse mit einer klaren Auswahlmarkierung.
- Die Brechung an der Kante wird optisch durch gegeneinander versetzte CSS-Licht- und Schattenverläufe angenähert. Es gibt keine native optische Verzerrung des Hintergrunds. Die beiden schwebenden Komponenten nutzen `backdrop-filter` und die WebKit-Variante. Karten nutzen Transparenz ohne eigenen Hintergrundfilter. Ohne Maskenkomposition bleiben Schattierung und Innenlicht sichtbar. Ohne Hintergrundfilter tragen Navigation und Dialog eine deckende Tönung. Betriebssystempräferenzen für reduzierte Transparenz wirken, wenn die Browser-Engine sie als Media Query meldet.
- In der höchsten Glasstufe lagen die ungünstigsten berechneten Kontrastwerte über den Schwellen. Sekundärer Kartentext erreichte 4,74:1, Navigationstext 5,04:1, Text der aktiven Linse 5,31:1, Auswahlmarkierung 4,78:1 und Tastaturfokus 5,04:1. Die Berechnung verwendet die CSS-Farben einschließlich geschichteter Tönung und Reflexe. Schwarz, Weiß, Sport Green und Gelb sind in Hell und Dunkel geprüft; die Ergebnisse beziehen sich auf die getesteten Komponenten.

### Regression und Darstellungsleistung

| Prüfung | Ergebnis |
| --- | --- |
| `VITE_APP_ENV=test npm run check` | ESLint, TypeScript, Vite/PWA und 19 Unit-Tests bestanden. Vier dienstgebundene REST-Tests gehören in den CI-Datenbankjob. |
| Playwright Chromium 159 | 22 Prüfungen bestanden. Enthalten sind Layout auf vier CSS-Viewports, 44-px-Touchziele, Kontrast, Reduktion von Bewegung und Transparenz, Fokus, PWA-Kaltstart und Präferenzen. Zwei PostgREST-Browsertests laufen separat im CI-Datenbankjob. |
| Visueller Vergleich | Zwei neue sichtgeprüfte Snapshots für die sechs Materialvarianten. Die sechs bestehenden Komponentenvergleiche bestanden. |
| Playwright WebKit 27.2 auf Linux | Bei 390×844 und 1194×834 bestanden sechs Materialmuster, Maskenkomposition, 5/14/24-px-Blur, Touch, Darstellungsdialog, reduzierte Bewegung, CSP aus der Vercel-Konfiguration, Offline-Neuladen und Präferenzen. Diese Engine-Prüfung bildet Safari auf Apple-Geräten und die installierte Apple-PWA nur teilweise ab. |
| Produktionsbuild und Audit | Bestanden. Vergleichsvorschau und Beispieldaten fehlen im Produktionsbundle. Abhängigkeitsaudit mit 0 gemeldeten Schwachstellen. |

Der Chromium-Leistungsvergleich misst je zehn Navigationen und Dialogöffnungen in Dunkel/Intensiv mit identischen Abläufen. Die Dauer läuft vom Klick über das sichtbare Ziel bis zwei Animationsframes danach. Der Ausgangsstand ist `abbfef9`. Zeitwerte sind Millisekunden. [CI des aktuellen PR-HEAD](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/2/checks)

| CSS-Viewport | Median Navigation | Median Öffnen | Paint-Anzahl / summierte Dauer |
| --- | --- | --- | --- |
| 1194×834 | 62,3 → 74,3 | 38,1 → 47,5 | 107 / 20,7 → 119 / 28,5 |
| 390×844 | 62,8 → 66,9 | 31,3 → 38,9 | 105 / 20,7 → 135 / 26,7 |

Im Lauf der Nachbesserung lagen die Einzelwerte unter 100 ms. Beide Läufe meldeten keine Long Tasks ab 50 ms. Das neue Material erzeugte mehr Paint-Ereignisse. Die Messung erfasst weder Energiebedarf noch Safari-GPU-Komposition. Die Leistung auf physischen Geräten bleibt ein Abnahmepunkt.

### Erneute Sichtprüfung auf iPad und iPhone

1. In Safari auf dem iPad quer und dem iPhone hochkant im geschützten Vergleich anmelden. Jeweils dieselbe Karte und Navigationslinse in allen drei Stufen vergleichen. Transparenz, Lichtkanten und Innenlicht in Hell und Dunkel beurteilen. [Materialvergleich](https://volleyball-performance-test-git-f-11d628-volleyball-performance.vercel.app/#design/material)
2. Zum Dashboard wechseln. Unter „Mehr“ → „Darstellung“ Intensiv wählen. Helle und dunkle Systemdarstellung prüfen. Auf dem iPhone scrollen und beobachten, wie der Hintergrund durch die schwebende Navigation wirkt. Mehrmals Ziel wechseln und die aktive Linse, Textlesbarkeit, Reaktion, Ruckler sowie den Abstand zum Home-Indikator beachten. Auf dem iPad die seitliche Navigation und den Dialog prüfen. [Dashboard-Vorschau](https://volleyball-performance-test-git-f-11d628-volleyball-performance.vercel.app/#design/dashboard)
3. Die geschützte App als Home-Bildschirm-PWA öffnen und die Stufe in derselben PWA einstellen. Online starten und danach im Flugmodus neu öffnen. Darstellung und gespeicherte Stufe prüfen. Falls verfügbar, „Bewegung reduzieren“ und „Transparenz reduzieren“ in den Systemeinstellungen testen. Modell, OS, Safari oder PWA, Commit aus dem PR und beobachtete Abweichungen für die persönliche Sichtprüfung erfassen.

## Persönliche Freigabe · 04.12.2026

Der Projektinhaber hat Phase 02 – Designsystem nach Vorlage der unabhängigen Qualitätskontrolle persönlich abgenommen. Geprüfter Implementierungsstand: `49f9534`. Für die sechs manuellen Prüfschritte wurden keine gerätebezogenen Einzelresultate gemeldet. PR #2 ist offen. Phase 03 benötigt eine eigene Freigabe.

## Unabhängige Qualitätskontrolle · 04.12.2026

**Zur persönlichen Sichtprüfung empfohlen.** Prüfobjekt war `49f953472f2a176a1ad327d70cfd32918c96026` in Entwurfs-PR #2 nach `develop`. Der geschützte Vercel-Branchalias meldete READY für denselben Commit. Die anschließende QM-Dokumentation ändert ausschließlich Markdown. Die Versionsnummer im App-Fußbereich ist keine Commitkennung.

| Abnahmekriterium im Phase-02-Umfang | Unabhängiger Befund |
| --- | --- |
| Tokens, Typografie, Komponenten, Themes und Präferenzen | Semantische CSS-Tokens, native Systemschrift, gemeinsame Karte, Tabelle, Auswahl, Button, Status und Glasdialog vorhanden. Gerätebezogene Speicherung, Systemwechsel, fehlerhafte Eingaben, Rückkehrfokus und Offline-Persistenz sind durch Implementierung und Testfälle belegt. Deutsche Shell-Texte und sprachunabhängige Routenschlüssel bereiten die Lokalisierung vor. |
| Responsive Shell, Navigation und Layoutkorrekturen | Fünf Ziele in der Designvorschau; Desktop/iPad mit Seitenleiste, iPhone mit Bottom-Navigation. Fokuslayout mit Rückkehr vorhanden. Geometrieprüfungen decken 320/390 px und beide iPad-Querformate ab. Titelumbruch und die zuvor unvollständig belegte Bento-Zeile sind behoben. |
| Gestaltung und visuelle Regression | Sechs eingecheckte PNG-Baselines für Ringkarte und Navigation in drei Theme-/Glaskombinationen gesichtet. Ausrichtung, Auswahlkontur, Ring und Kartenflächen passen zu den Systemmerkmalen aus S01/S02. Beispieldaten und vereinfachte Karten sind als Vorschau gekennzeichnet. Titel und Zahlen sind im Kartenvergleich maskiert, Navigationsbeschriftungen im Snapshot ausgeblendet. Die Beurteilung ihrer Lesbarkeit auf echten Geräten bleibt offen. |
| Barrierefreiheit, Animation, Leistung | Die gezielten Kontrast-, 44-px-Touchziel- und Bewegungstests bestanden. Das gilt für die untersuchten Bedienelemente und Farbkombinationen. Die im Entwicklungsbericht ausgewiesenen Dialogspitzen bis rund 87 ms und die höhere summierte Layoutzeit beim iPhone-Viewport sind konkrete Beobachtungspunkte für die Geräteprüfung. |
| Regression der Phase-01-Grundlage | Diff gegen `develop` ohne Änderungen an API, Server, Migrationen, fachlichem Kern oder PWA-Einstieg `src/main.tsx`. CI bestätigt Dexie, PWA-Cache/Kaltstart, Reconnect, PostgreSQL-Migrationen, RLS/RPC, PostgREST, Sitzungserneuerung und Widerruf. Test-/Produktionsbuild und Ausschluss temporärer Prüfansichten aus dem Produktionsbuild bestanden. |
| CI-Nachweis | Push und PR jeweils mit erfolgreichen Jobs `verify` und `database`. Die Push-Protokolle zeigen 19 Unit- und 20 Chromium-Tests im allgemeinen Job. Die dort mangels Dienst übersprungenen vier REST- und zwei Sitzungstests bestanden im Datenbankjob. Audit: 0 gemeldete Schwachstellen. [Push-CI](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47353487347) · [PR-CI](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47353496799) |
| Referenzgrenzen | 17 schriftliche Freigaben. Vollständige visuelle Originale für S01/S02; S03 älterer Entwurf, S16 Teildemo und Hintergrundmockup. S04–S15 und S17 ohne eigenständige Originale. Dadurch ist ein vollständiger visueller Vergleich dieser Fachansichten offen. Die bereitgestellten gemeinsamen Komponenten sind anhand S01/S02 prüfbar. |
| Persönliche Freigabe | Kein technischer Blocker für die Geräteprüfung festgestellt. Offen bleiben Safari-/PWA-Darstellung auf beiden Geräten, Glaswirkung, Bildschirmtastatur, Safe Areas, gefühlte Leistung und die persönliche Entscheidung. Die Geräteanleitung weiter unten führt die erwarteten Ergebnisse auf. Phase 03 benötigt eine eigene Freigabe. |

## Übergabe vom 04.12.2026

Phase 02 baut auf dem persönlich abgenommenen Merge `639a950` in `develop` auf. Die Umsetzung des [Anschlussauftrags P02-DS](../development/tasks/P02-DS.md#aktiver-anschlussauftrag--04122026) liegt auf `feature/phase-02-design-system`. `f235799` enthält Anwendung und Qualitätsnachweise. `2470154` sichert den Navigationswechsel im Geometrietest und archiviert CI-Bilddifferenzen. `204c3ff` enthält die Korrektur des hellen Navigationsvergleichs. Der Entwurfs-PR führt den aktuellen HEAD, dessen CI und dessen Deployment. [Commits in Entwurfs-PR #2](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/2/commits)

### Geschützte Testumgebung

Die Designvorschau liegt im bestehenden Projekt `volleyball-performance-test` unter einer eigenen Origin mit eigenem lokalem Speicher und eigenen Sitzungs-Cookies. Vercel bestätigt Preview-Schutz, die branchspezifische Origin, `VITE_APP_ENV=test` und die Bindung an das Supabase-Testprojekt `cpwnbzumbysoaxvcbcoo`. Ein anonymer HTTP-Aufruf wurde mit HTTP 302 zu Vercel umgeleitet. Der authentifizierte Safari-Aufruf ist Teil der Geräteprüfung. [Geschützte Designvorschau](https://volleyball-performance-test-git-f-11d628-volleyball-performance.vercel.app/#design/dashboard) · [Deployment und CI in PR #2](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/2/checks)

## Umsetzung und Dateien

| Auftrag | Ergebnis | Dateien |
| --- | --- | --- |
| VP-03-002, VP-03-008 · KPI-Karte | Bei schmaler Breite ist der Umbruch nur an der Wortgrenze „Team“ / „performance“ möglich. Die zugängliche Überschrift bleibt „Teamperformance“. Die Karte behält die zwei KPI-Spalten pro iPhone-Zeile. | `src/design/DesignPreview.tsx`, `src/design/components.tsx`, `src/index.css` |
| VP-03-002, VP-03-008 · Trendkarte | Gesicherten Grid-Stand aus `bbbfb93` übernommen. Bei 1194×834 teilen sich Trend und Mannschaft die Zeile im Verhältnis drei zu einer Rasterspalte. Bei 1024×768 teilen sie sich zwei gleich breite Spalten. Bei 320/390 px stehen beide Karten untereinander, jeweils in voller Breite. Die einzelne Trendkarte in „Analyse“ füllt auf allen vier Viewports die Breite. | `src/design/DesignPreview.tsx`, `src/index.css`, `e2e/design-quality.spec.ts` |
| VP-03-001, VP-03-004, VP-03-005 · Lesbarkeit und Eingabe | Technische Tokenentscheidung. Für Textzeile und Auswahlkontur mischt `--accent-ink` 24 % Vereinsakzent mit der Textfarbe des aktiven Themes. Der frei gewählte Vereinsakzent bleibt gespeichert und dekorative Akzente verwenden ihren bisherigen Token. Fokus nutzt weiterhin die Textfarbe. Zwei Touch-Viewports und beide Reduktionswege für Bewegung sind abgesichert. | `src/index.css`, `e2e/design-quality.spec.ts` |
| Technische Bildregression | Zwei helle Baselines nach Sichtprüfung aktualisiert. Vier Baselines unverändert. | `e2e/design-system.spec.ts`, `e2e/design-snapshot.css`, `e2e/design-system.spec.ts-snapshots/` |
| QA32, QA47/48 im Phase-02-Umfang | Der CI-Produktionsbuild prüft zusätzlich auf Dateien und charakteristische Texte der isolierten Designvorschau. Der bestehende Ausschluss des N11-Prüfbereichs wird weiterhin geprüft. | `.github/workflows/ci.yml` |

## Visueller Referenzabgleich

Der Referenzcommit `043a623` enthält fünf HTML-Dateien und elf PNGs einschließlich einer Dashboard-Kopie. Alle 17 schriftlichen Screen-Spezifikationen und die iPad-Freigaben sind vorhanden. [Referenzinventar](../spec/v2.0/references/README.md) · [Freigaberegister](../spec/v2.0/docs/17-IPAD-APPROVALS.md)

| Oberfläche | Original und Abgleich | Offener Umfang |
| --- | --- | --- |
| S01 Dashboard | V1.1 in Hell/Dunkel. In den verfügbaren Originalen und der Vorschau sind schwebende Navigation mit aktivem Glasziel, helle und graphitfarbene Flächen, grüner Grundakzent, vier KPIs mit Performance-Ring und die Trendkarte neben einer zweiten Karte erkennbar. | Beispielwerte, einfacher Trend, Karteninhalte und Dichte unterscheiden sich vom vollständigen Dashboard. Mannschaftskarte statt Bewertungsgrafik, Filter, jüngste Spiele und Schnellstart bleiben den Fachphasen zugeordnet. |
| S02 Spielbetrieb | V1.1 in Hell/Dunkel und mit Auswahldialog. Abgleich der gemeinsamen vertikalen Navigation, Auswahlmarkierung und Glaskarten. Der Dialograhmen wird als Systemkomponente am Darstellungsdialog geprüft. | Die Vorschau zeigt eine technische Live-Layout-Karte mit Fokuswechsel. Laufendes und neues Spiel, Turniere, jüngste Spiele und der fachliche Auswahldialog gehören zur späteren Integration. |
| S03 Spieleinrichtung | Früherer HTML-/PNG-Entwurf vorhanden. | Das identische Original der später freigegebenen Inline-Fassung fehlt. Das Register führt V1.0. |
| S16 Einstellungen | V1.1-Teildemo und V1.2-Hintergrundmockup vorhanden. | Die vollständige V1.2-Ansicht und separate Originalfotos fehlen. |
| S04–S15, S17 | Schriftliche Spezifikationen und Freigaben vorhanden. | Eigenständige visuelle Originaldateien fehlen. |

Die PNG-Vergleichsbilder aus Chromium prüfen technische Regressionen. Der Projektinhaber entscheidet über die visuelle Abnahme, einschließlich iPhone und Desktop.

## Prüfergebnisse

### Übernommene Nachweise

- `c18e1ae4fc330f77a82db40437e5c9b1f4e6be09` hatte 19 erfolgreiche Unit-Tests, sieben Chromium-Tests und erfolgreiche Test- und Produktionsbuilds. Vercel meldete `READY` für den Commit. [Push-CI](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47331903777) · [PR-CI](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47331911404)
- Die unabhängige Chromium-Prüfung bestätigte auf vier Viewports fünf Navigationsziele, Fokusrückgabe, Persistenz, Fokuslayout und keinen horizontalen Seitenüberlauf. Auf dem iPad-Viewport unter Vercel-CSP waren HEX-Akzent und 24-px-Blur wirksam. Im unabhängigen Cache-Kaltstart blieb der Browserstatus online, daher entstand dort kein separater Nachweis für die Offline-Anzeige. [Übergabeprotokoll](../development/tasks/P02-DS.md#noch-auszuführen)
- `bbbfb93` sichert den Trendkarten-Fix und fünf neue Browserfälle. Der Datenbankjob bestand. Im Browserjob schlug einzig die helle Performance-Karte mit Glasstufe „Intensiv“ fehl. Auf dem CI-Runner maß sie 175×178 statt 175×156 px. Das entspricht einer zusätzlichen Textzeile bei unterschiedlichen Schriftmetriken. Nach der Titelkorrektur war die lokal sichtgeprüfte Karte mit unverändertem Ring 175×154 px. Dieser Commit ersetzt dieses eine Bild. Maskierung und Pixeltoleranz blieben gleich. [Übergabe-CI](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47348674529) · [Bildänderung](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/commit/f23579987b250537310ffcbca24485b5281f5ffb)

### Neu ausgeführte Nachweise

Der erste Ergebnislauf von `f235799` bestätigte die Performance-Karte und den Datenbankjob. Zwei Geometrieprüfungen liefen vor dem Abschluss der Analysenavigation. `2470154` wartet auf die sichtbare Analyse und Trendkarte. Danach blieb ausschließlich der helle Navigationsvergleich offen. Der CI-Bilddiff zeigte abweichende Textpixel und die beabsichtigte stärkere Auswahlkontur. `204c3ff` verwendet Playwrights `stylePath`, blendet Beschriftungen nur während des Komponentenvergleichs aus und aktualisiert das sichtgeprüfte helle Bild. Die Toleranz bleibt bei 1,5 %. Die fünf zugänglichen Namen und die Touch-Bedienung werden weiterhin funktional geprüft. [Erster Ergebnislauf](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47351848010) · [CI-Bilddiff](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47352442950/artifacts/15848324716) · [Bildkorrektur](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/commit/204c3ffed4cc281182205a95da42ddb791992e19)

Der folgende PR-Lauf bestätigte alle visuellen Vergleiche. Eine Touchmessung fiel während der Dialog-Eingangsanimation durch Rundung um weniger als 0,00001 CSS-px unter 44. Die Geometrieprüfung misst jetzt mit deaktivierter Eingangsanimation und hält am Grenzwert 44 CSS-px fest. Die Animation bleibt in ihrem eigenen Testfall geprüft. [CI-Befund](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/actions/runs/47353167207)

| Prüfung | Ergebnis |
| --- | --- |
| `VITE_APP_ENV=test npm run check` mit Node 24.22.3 | ESLint, TypeScript, Vite/PWA und 19 Vitest-Tests erfolgreich. Vier PostgREST-Tests werden ohne lokalen Dienst übersprungen und im CI-Datenbankjob ausgeführt. |
| `CI=1 npm run test:e2e -- --workers=2` | 20 Tests erfolgreich mit Playwrights Chromium Headless Shell 159 auf Linux. Enthalten sind die fünf aus der Übergabe und acht neue Fälle. Zwei Browser-Sitzungstests werden ohne PostgREST übersprungen und im CI-Datenbankjob ausgeführt. |
| Responsive Geometrie und Touch | Vier CSS-Viewports mit natürlichen Titelteilen, korrekter Zeilenbelegung und ohne horizontalen Seitenüberlauf. Bei 320 und 390 px messen die fünf Hauptziele und geprüften Dialogbedienelemente mindestens 44×44 CSS-px. |
| Kontraste | Bei Intensivglas, Hell/Dunkel und Schwarz, Weiß, Sport Green sowie Gelb ergaben berechnete CSS-Farben im ungünstigsten geprüften Fall 5,08:1 für die Abschnittskennung, 5,20:1 für Text im ausgewählten Ziel, 5,08:1 für die Auswahlmarkierung und 9,98:1 für die Fokusmarkierung. Schwellen sind 4,5:1 für Text und 3:1 für Markierungen. |
| Bewegung und Offline | Die Dialoganimation entfällt mit OS-Einstellung oder lokaler Auswahl. Playwright schaltet das Browsernetz ab und bestätigt Offline-Anzeige, Service-Worker-Kaltstart, Ausschluss von API-Antworten aus dem Cache, Persistenz von Glas/Akzent/Bewegung und die erneute Sitzungsprüfung bei Wiederverbindung. |
| `VITE_APP_ENV=production npm run build` | Erfolgreich. Weder Vorschau-Chunk und Beispieldaten noch der frühere N11-Prüfbereich sind in den Produktionsartefakten enthalten. Die gemeinsame Oberfläche und der reguläre Sitzungsstatus bleiben Bestandteil des Builds. |
| `npm audit --audit-level=moderate` | Erfolgreich, 0 gemeldete Schwachstellen. |
| GitHub Actions | `verify` und `database` werden getrennt ausgeführt. Der Datenbankjob deckt frische PostgreSQL-Migrationen, RLS/RPC-Rechte, erlaubte und unerlaubte Zugriffe über PostgREST sowie Sitzungserneuerung und Widerruf ab. [Prüfungen des Übergabe-HEAD](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/2/checks) |

### Navigation und Dialogleistung

Lokale Chromium-156-Messung mit identischer Testkonfiguration, je zehn Navigationswechsel zwischen Dashboard und Spielbetrieb und zehn Dialogöffnungen pro Viewport. Auf dem schmalen Viewport wird vor dem Dialog „Mehr“ gewählt. Die Zeiten messen ab Klick bis Ziel sichtbar plus zwei Animationsframes. Layout stammt aus den CDP-Performance-Metriken. Paint stammt aus den `Paint`-Ereignissen der Chromium-Timeline. Zeiten sind Millisekunden. Werte je Zelle zeigen `bbbfb93` → `f235799`.

| Viewport | Navigation Median / Maximum | Dialog Median / Maximum | Layout Anzahl / Dauer | Paint Anzahl / Dauer |
| --- | --- | --- | --- | --- |
| 1194×834 | 62,5 / 64,0 → 52,2 / 63,7 | 32,8 / 49,3 → 31,1 / 82,1 | 30 / 16,9 → 30 / 17,4 | 107 / 21,1 → 107 / 21,0 |
| 390×844 | 61,9 / 64,5 → 62,8 / 64,7 | 34,7 / 53,5 → 30,8 / 86,9 | 40 / 17,8 → 40 / 31,0 | 105 / 21,0 → 105 / 23,0 |

In diesen Läufen gab es keine Long Tasks ab 50 ms. Layout- und Paint-Anzahl blieben gleich. Die einzelnen Dialogmaxima und die summierte Layoutzeit bei 390 px lagen höher. Ein lokaler Durchlauf bildet weder die GPU-Komposition noch das Verhalten auf echter Apple-Hardware ab. Die praktische Prüfung auf Ruckler bleibt offen.

## Kurze Geräteanleitung

Die Schritte separat in Safari auf einem iPad quer und einem iPhone hochkant ausführen. Für die Abnahme zu jedem Lauf Modell, iPadOS/iOS, Browser oder Home-Bildschirm-PWA, Datum, App-Version im Fußbereich, PR-HEAD, Resultat und beobachtete Abweichungen notieren. Für iPads sind 1194×834 und 1024×768 die automatisierten Vergleichsgrößen. Für iPhones sind 320 und 390 CSS-px die automatisierten Vergleichsbreiten.

1. Die [geschützte Designvorschau](https://volleyball-performance-test-git-f-11d628-volleyball-performance.vercel.app/#design/dashboard) in Safari öffnen und am Vercel-Schutz anmelden. „Designvorschau · Beispieldaten“ und den Build im Fußbereich kontrollieren.
2. Auf dem Dashboard die vier KPI-Karten, Titel, Trend und Mannschaft prüfen. Auf dem iPad bleibt die zweite Rasterzeile vollständig belegt. Auf dem iPhone stehen zwei KPIs pro Zeile, Trend und Mannschaft füllen einzeln die Breite. Der Titel darf auf „Team“ / „performance“ umbrechen. In „Analyse“ nutzt der einzelne Trend die volle Inhaltsbreite. Scrollen und iPad-Drehung prüfen, einschließlich Home-Indikator und verdeckungsfreier Navigation.
3. Über „Mehr“ → „Darstellung“ Hell, Dunkel und Automatisch wählen. Für Automatisch das Systemfarbschema wechseln und die Änderung kontrollieren. Dezent, Standard und Intensiv durchschalten. Sport Green sowie `#000000` und `#FFFFFF` anwenden und Text, Auswahlmarkierung und Fokus ansehen. Eine ungültige Farbe eingeben, die Fehlermeldung prüfen und beobachten, ob die Tastatur die Eingabe oder „Anwenden“ verdeckt.
4. Mit „Fertig“ schließen. Mit angeschlossener Tastatur zusätzlich Tab und Umschalt+Tab im Dialog, Escape und die Rückkehr zum Auslöser prüfen. „Bewegung reduzieren“ einmal in der App und einmal über die Systemeinstellung testen. Je zehnmal Navigation wechseln und den Dialog öffnen, auffällige Verzögerungen, Ruckler oder verlorene Eingaben protokollieren.
5. Dashboard, Spielbetrieb, Analyse, Mannschaft und Mehr antippen. Im Spielbetrieb „Fokusansicht öffnen“ wählen. Die neutrale Ansicht blendet die Hauptnavigation aus, der Rücksprung „Spielbetrieb“ führt in die Vorschau zurück.
6. Die Vorschau über Safari zum Home-Bildschirm hinzufügen und die PWA online starten. Falls sie das Grundgerüst öffnet, im Fußbereich „Designvorschau“ wählen. Einen erkennbaren Akzent und „Intensiv“ in derselben PWA speichern, damit der Test ihren eigenen Speicher verwendet. Anschließend Flugmodus einschalten, WLAN/Mobilfunk ausschalten, die PWA vollständig schließen und aus dem Home-Bildschirm erneut öffnen. In der Vorschau die gespeicherten Werte und den Status „Offline“ prüfen. Systemhinweise getrennt protokollieren. Netz wieder einschalten und zurückkehrenden Verbindungsstatus kontrollieren.

## Abnahmestand

GPT Work prüft Diff, CI, aktuellen Preview-HEAD, die vorhandenen Originale und die bekannten Abweichungen unabhängig. Physische Safari/PWA-Tests, wahrgenommene Leistung sowie die persönliche visuelle Freigabe stehen aus. Der Entwurfs-PR bleibt für diese Prüfung offen. [Entwurfs-PR #2](https://github.com/4mthvmpmtv-cloud/Volleyball-Performance/pull/2)
