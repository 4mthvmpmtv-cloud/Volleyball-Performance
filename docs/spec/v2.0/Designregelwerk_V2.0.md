# Volleyball Performance – vollständiges Designregelwerk V2.0

Stand 01.12.2026 · 17/17 visuell freigegebene iPad-Oberflächen. Keine technische Abnahme.

Diese Lesefassung fasst alle aktiven Module und Screen-Spezifikationen des ZIP zusammen. Relative Links beziehen sich auf die ursprünglichen modularen Dateien; bei Bedarf diese im ZIP öffnen.

## Inhaltsübersicht
- docs/01-DESIGN-SYSTEM.md – Designsystem
- docs/02-NAVIGATION.md – Navigation & Dashboard
- docs/03-DEVICE-LAYOUTS.md – Gerätelayouts
- docs/04-MATCH-ENGINE.md – Spielorganisation & Spielzustand
- docs/05-LIVE-TRACKING.md – Live-Erfassung & Spielfeld
- docs/06-PERFORMANCE-ENGINE.md – Bewertungs- und Performance-Engine
- docs/07-ANALYTICS.md – Analyse & Performance-Oberflächen
- docs/08-TEAM-MANAGEMENT.md – Vereine, Mannschaften & Spieler
- docs/09-TOURNAMENTS-ARCHIVE.md – Turniere & Archiv
- docs/10-TRAINING.md – Training & Athletik
- docs/11-REPORTS.md – PDF, Berichte & Freigaben
- docs/12-SECURITY-SYNC.md – Zugriff, Datenmodell & Synchronisation
- docs/13-SETTINGS.md – Einstellungen & Bedienkomfort
- docs/14-DEVELOPMENT-ROADMAP.md – Entwicklungsplan & offene Entscheidungen
- docs/15-ACCEPTANCE-TESTS.md – Prüf- und Abnahmekriterien
- docs/16-DECISION-REGISTER.md – Entscheidungsregister A–P
- docs/17-IPAD-APPROVALS.md – Visuelles Freigaberegister (iPad)
- docs/18-CHANGELOG-RESOLUTIONS.md – V2.0 – Änderungen, Vorrang und Abweichungen
- docs/19-OPEN-TECHNICAL-REQUIREMENTS.md – Offene technische Anforderungen V2.0
- docs/20-CODEX-HANDOFF.md – Codex – Übergabe- und Implementierungsregeln
- docs/21-DATA-CONTRACTS.md – Datenverträge und Invarianten – technischer Entwurf
- screens/01-DASHBOARD.md – 01 – Dashboard · V1.1
- screens/02-MATCH-HUB.md – 02 – Spielbetrieb · V1.1
- screens/03-MATCH-SETUP.md – 03 – Spieleinrichtung · V1.0
- screens/04-LIVE-MATCH.md – 04 – Live-Spiel · V1.6
- screens/05-TIMEOUT-SET.md – 05 – Auszeit & Satzwechsel · V1.2
- screens/06-TEAM-ANALYTICS.md – 06 – Teamanalyse · V1.0
- screens/07-PLAYER-ANALYTICS.md – 07 – Spieleranalyse · V1.0
- screens/08-ROTATION-ANALYTICS.md – 08 – Rotations- & Aufstellungsanalyse · V1.2
- screens/09-COURT-ANALYTICS.md – 09 – Court-Tracking · V1.1
- screens/10-TOURNAMENTS.md – 10 – Turniere · V1.0
- screens/11-ARCHIVE.md – 11 – Archiv · V1.0
- screens/12-TEAM-MANAGEMENT.md – 12 – Mannschaftsverwaltung · V1.0
- screens/13-ATHLETE-PROFILE.md – 13 – Spielerprofil & Athletik · V1.0
- screens/14-TRAINING.md – 14 – Training · V1.1
- screens/15-REPORTS.md – 15 – PDF-Export · V1.0
- screens/16-SETTINGS.md – 16 – Einstellungen · V1.2
- screens/17-CLUB-SCORERS.md – 17 – Vereins- & Erfasserverwaltung · V1.0

---

<!-- Modul: docs/01-DESIGN-SYSTEM.md -->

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


---

<!-- Modul: docs/02-NAVIGATION.md -->

# Navigation & Dashboard

**Bezug:** B, C, G01–02, F12, M09–10 · Designregelwerk V2.0

## Fünf Hauptbereiche
Dashboard | Spielbetrieb | Analyse | Mannschaft | Mehr. iPad/Desktop schwebende Symbolseitenleiste; iPhone minimale schwebende Bottom-Navigation. Aktive Glaskapsel, Large Title, Segmented Control für Unteransichten, kontextabhängiger FAB. Einstellungen über Profilmenü; Mehr bündelt Archiv, Training und Zugang zu Einstellungen. Vereins-/Mannschaftswechsel in Sidebar, iPhone per Mannschaftsname im Seitenkopf. Vereins-/Mannschaftskontext immer eindeutig, keine Vermischung von Daten. Laufendes Spiel als Mini-Anzeige außerhalb Live und fortsetzbare Dashboard-Karte.

## Dashboard
Bento Grid mit Teamperformance-Ring, KPI (Siegquote, Spiele, Ballkontakte), Mehrlinien-Trend der fünf Disziplinen, Radar mit Vergleich, Mannschaftsleistung, letzte Spiele und Schnellstart. Gemeinsamer Zeitraumfilter: Presets und freie Datums-/Spielauswahl. Header Logo, Mannschaft, Saison, Liga. Erweiterte Spielkarten mit Performance und Satzverhältnis. KPI führt zur passenden Analyse, Spielkarte zum Bericht. Gespeicherte Layoutvorlagen statt freiem Verschieben. iPhone Dashboard-KPI zweispaltig, Diagramme einspaltig; Analysebereich hingegen vollständig einspaltig.

## Unterbereiche (Zuordnung konsolidiert)
Spielbetrieb: Einrichtung, laufende Spiele, Turniere. Analyse: Team/Spieler, darunter Detailanalyse, Rotation, Aufstellung, Heatmap, Verlauf. Mannschaft: Mannschaften, Kader, Spielerprofile, Athletik. Mehr: Archiv, Training, PDF-Export, Einstellungen, Vereins-/Erfasserverwaltung und Hilfe. PDF-Export auch kontextuell aus Analyse, Archiv und Turnier. Team und Spieler sind fachliche Analysebereiche; Rotation/Aufstellung und Court-Tracking sind direkt erreichbare Unterreiter der Analyse, keine zusätzlichen Hauptbereiche.

## Abnahme
Alle fünf Bereiche mit klarer Rücknavigation; Dashboard-Filter wirken auf alle relevanten Module; keine Live-Punkte in der normalen Analyse außer der vereinbarten Mini-Anzeige; Kontextwechsel führt nicht zu falscher Mannschaft oder Saison.


---

<!-- Modul: docs/03-DEVICE-LAYOUTS.md -->

# Gerätelayouts

**Bezug:** M, D, E · Designregelwerk V2.0

## iPad (Hauptgerät)
Live ausschließlich quer. 04 V1.6 ersetzt 60:40 und die Vollmatrix: links eigenes Rotations-Halbfeld, rechts größeres vollständiges Trackingfeld mit Auszonen; darunter eine horizontale Erfassungszeile je Disziplin für den ausgewählten Spieler (fünf Disziplingruppen nebeneinander). Spielerwechsel ausschließlich über Feldmarker; keine Nummernreihe. Beide Spielfelder groß, Score dauerhaft sichtbar. Beispielverhältnis der Felder ca. 1:1,94, kein starres Pixelmaß. Große Wettkampfanzeige oberhalb; kleine schwebende Navigationssymbole im Live-Modus; Undo permanent sichtbar. Kompakte zentrierte Glasdialoge. Hochformat zeigt klare Aufforderung zum Drehen, ohne Datenverlust; übrige Bereiche dürfen hochkant nutzbar sein.

## iPhone
Hochformat, Bottom-Navigation außerhalb Live, kleine Live-Symbole. Fixierter Spielstand in Live, Mini-Anzeige außerhalb. Spielfeld aufklappbar, beim Scrollen automatisch schließen; manueller Spielerwechsel ausschließlich über Spielfeldmarker, automatische Vorauswahl des Aufschlägers bleibt. Ein gewählter Spieler, fünf Bewertungszeilen untereinander. Wichtige Aktionen im unteren erreichbaren Bereich, Undo dauerhaft. Analysen einspaltig; Dashboard gemäß C12. Vereinswechsel über Seitenkopf. Keine Haptik.

## Desktop
iPad-Grundlayout mit Mausoptimierung, gleiche schwebende Seitenleiste, volle nutzbare Breite. Frei konfigurierbare Tastaturkürzel; keine Auslösung in Texteingaben; Kollisionen erkennen. Mauszugriff auf alle Touch-Funktionen; Doppelklick entspricht Doppeltipp.

## Lebenszyklus und Gerätewechsel
Persönliche Darstellung/Bedienung lokal pro Gerät. Bei Rückkehr nach erkennbarem App-Wechsel Dashboard; Spielzustand vollständig erhalten. Systemdialoge, Datei-Teilen und kurzfristige Sichtbarkeitswechsel nicht versehentlich als App-Wechsel interpretieren (technische Konkretisierung). Berechtigtes anderes Gerät kann Spiel über Dashboard fortsetzen. Mehrerfasser-Beitritt separat. Installationsanleitung im Einstellungsbereich; PWA installierbar, keine erzwungene Installationsaufforderung.

## Abnahme / offene Machbarkeit
Auf realem iPad quer und iPhone hochkant alle Touch-Flächen testen, insbesondere fünf nebeneinander liegende Disziplingruppen und beide Spielfelder. 1194×834 und 1024×768 CSS-Referenzansichten; tatsächliche Mindestgröße muss bestätigt werden. Bei Konflikt Layout nicht eigenmächtig ändern. iPhone- und Desktop-Detailentwürfe stehen noch aus; die Grundentscheidungen in M bleiben verbindlich. App-Lebenszyklus auf iOS/Safari/PWA, Safe Areas, Tastatur, Teilen-Dialog und Desktop-Fenstergrößen testen.


---

<!-- Modul: docs/04-MATCH-ENGINE.md -->

# Spielorganisation & Spielzustand

**Bezug:** F, P02, H07, O22–23 · Designregelwerk V2.0

## Einrichtung
Drei adaptive Schritte: Spiel/Wettbewerb/Gegner/Regelvorlage, Kader, Aufstellung/Startparameter. Schrittinhalte je Liga, Einzelspiel, Turnier anpassen; Gegnersuche, Regelvorlagen, Spielerkarten, Drag-and-drop, zwei Felder für Aufschlag und Seite; vollständige Zusammenfassung vor Start. Jedes weitere Spiel normal einrichten, Turnierregeln dürfen vorbelegt sein. Regelvorlagen statt fest codierter Ligaregeln; Mixed-Regel (zwei Frauen) aus vereinbarter Vorlage, weitere Details je Wettbewerb prüfen. Spielsystem frei konfigurierbar neben Vorlagen. Beim Abbrechen eines geöffneten Einrichtungsdialogs immer bestätigen.

## Zustandsmodell (technische Konkretisierung)
Entwurf → laufendes Spiel → Satzabschlussdialog → nächster Satz oder Spielabschlussdialog → archiviert. Unterbrochenes Spiel bleibt laufend und über Dashboard wieder erreichbar. Auszeit ist ein eigener Spielzustand bzw. ein Ereignis, keine neue Partie. Vorzeitiger Abschluss erhält Kennzeichnung unvollständig. Automatisches Speichern und Auto-Archivierung nach Abschluss. Reguläres Satz-/Spielende löst eine Abfrage aus; manueller Abschluss möglich. Keine automatische Punkterhöhung durch Bewertung. Punktestand manuell erfassen und separat korrigieren; Aufschlagrecht, Rotation und Satzende aus tatsächlich bestätigtem Spielstand/Regeln ableiten. Max. Satzanzahl durch Regelvorlage (bisher 5 vorgesehen).

## Satzwechsel und Auszeiten
Auszeit direkt erfassen, Taktikübersicht (Spielfeld/Spielstand/geeignete Leistungswerte). Satzpause: Spielerübersicht; kompakter Aufstellungsdialog statt erneuter Spieleinrichtung. Vorherige **Startaufstellung** übernehmen, nicht Aufstellung am Satzende. Bestätigung erlaubt Anpassungen. Court-Tracking satzweise neu, frühere Sätze erhalten. Seitenwechsel und Aufschlagrecht korrekt führen. Nach Spielabschluss Ergebnisübersicht, dann bei Turnier Rückkehr zur Turnierübersicht.

## Korrekturen
Undo für Bewertungen, letzter Satz wieder öffnen oder ältere Sätze im geschützten Editor korrigieren. Satz-/Spielkorrektur muss Punktstand, Spielstatus, Rotationen, Statistik und abhängige Berichte konsistent halten. Kein Löschen der Originalhistorie bei Korrekturen; Freigaben/Rollen beachten. Die genaue Entscheidung, welche Folgeereignisse bei früherer Punktkorrektur neu berechnet werden, ist vor Implementierung zu definieren.

## Abnahme
Fünf-Satz-Simulation inkl. Satzende, Wechsel, Auszeit, Seitenwechsel, Undo, vorzeitigem Ende, Offline-Unterbrechung und erneutem Öffnen. Keine doppelte Archivierung; keine Punkte durch Statistik; Satzwechsel übernimmt richtige Startaufstellung.

## Konkretisierung 03 / 05
Startaufstellung per Antippen zweier Spieler tauschen; Drag-and-drop bleibt als früherer Bedienwunsch, keine Pflicht, die Touch-Funktion dadurch zu ersetzen. Sechs eindeutige aktive Spieler prüfen. Aufstellungseditor und Rotationsfeld teilen dieselbe Orientierung. Satzwechsel kompakte Ergebnisübersicht, optional Spielerwerte; neue Satzaufstellung bestätigen; im Entscheidungssatz Aufschlagrecht und Seite ausdrücklich bestätigen (abhängig von Regeln). Auszeit direkt ohne zusätzliche Vorabfrage erfassen, Stoppuhr zählt aufwärts; manuell fortsetzen, kein Countdown oder automatisches Ende. Grundrotation und taktische Annahmeformation getrennt, letzteres verändert niemals Aufschlagreihenfolge. Regeln des realen Wettbewerbs (u. a. Mixed, Auszeiten, Wechsel, Libero, Entscheidungssatz) sind je Vorlage zu validieren und nicht aus Demo-Scores abzuleiten.


---

<!-- Modul: docs/05-LIVE-TRACKING.md -->

# Live-Erfassung & Spielfeld

**Bezug:** D, E, M, P01–02 · Designregelwerk V2.0

## Erfassung
Wettkampfanzeige: Mannschaftslogos, große Punkte, Satzstand, Aufschlagindikator, sichtbare Plus-Buttons und getrennte Korrektur. Spieler mit Name, Spiel- und Rotationsposition, Trikotnummer optional. Reihenfolge Aufschlag → Block → Annahme/Feldabwehr → Zuspiel → Angriff. Kein Dankeball. Legende ausklappbar. Permanente Undo-Schaltfläche, Floating-Menü, Teamperformance, Verbindungs-/Sync-Status und kompakte Erfasserprofile. Auswahl im Rotationsfeld und Einzelspielererfassung synchron; keine Nummernreihe. Unter beiden Feldern fünf horizontale Disziplingruppen; schlechteste links, beste rechts.

| Disziplin | Qualitätsstufen / Ereignisse |
|---|---|
| Aufschlag | Fehler, Neutral, Gut, Sehr gut; Ass per Doppeltipp |
| Block | Fehler, Neutral, Gut, Sehr gut; Killblock per Doppeltipp |
| Annahme/Feldabwehr | Fehler, Schlecht, Neutral, Gut, Perfekt (Doppeltipp) |
| Zuspiel | Fehler, Schlecht, Neutral, Gut, Perfekt (Doppeltipp) |
| Angriff | Fehler, Geblockt (Doppeltipp), Schlecht, Gut, Perfekt (Doppeltipp); kein Neutral |

Angriffstechnik: Starker Angriff, Lob, PowerTip, BlockOut; Starker Angriff initial, gewählte Angriffsart bleibt für weitere Aktionen aktiv bis zur bewussten Änderung (04 V1.4–V1.6). Die genaue Zuordnung von Doppeltipp zur Schaltfläche und Wertung eines geblockten, aber weitergespielten Angriffs ist vor Implementierung zu bestätigen. Zwei Taps für ein Maximum sollen als eine Bewertung gelten (Konsolidierungsvorschlag); keine doppelte Aktion oder blockierende Erfassung. Statistik erzeugt niemals Spielpunkte. Fachliche Bewertung siehe 06.

## Spielfeld
Zwei Felder: links eigenes Rotations-Halbfeld, rechts vollständiges horizontales Trackingfeld plus Auszonen; orange innen, blau außen; Erfasserperspektive entsprechend Erfasserseite und realen Seitenwechseln. Direkte Spielerwahl mit grüner Umrandung, vorausgewählter Aufschläger bei neuem eigenem Aufschlag. Grundrotation und separate taktische Annahmeformation im Editor (04 V1.4); offizielle Rotation bleibt unverändert. Gleitbewegung 400 ms (05 V1.2), abschaltbar. Antippen zweier Spieler tauscht, keine doppelten Feldspieler; Rotation vor/zurück auch im Editor. Taktische Formation nur bei Annahme darstellen; Speicherung je Rotation offen. Rotation vor/zurück plus Editor; ausklappbare Bank. Feldspieler, dann Ersatz wählen; nur beteiligte Spieler zeigen und Regelprüfung durchführen.

## Tracking
Separates großes Trackingfeld, Schalter für Tracking, Tippen speichert Position unmittelbar und unabhängig von Bewertung oder Spielerwahl. Alle Punkte des laufenden Satzes gleichzeitig sichtbar, neuester bzw. ausgewählter hervorgehoben, ältere dezent. Eigene Hälfte rot, Gegnerhälfte grün (teambezogen, nicht physische linke/rechte Hälfte). Beim Seitenwechsel um 180° transformieren, Teamzuordnung beibehalten; Satzwechsel leert nur die aktuelle Anzeige, Rohdaten erhalten. Trackingereignis eigenständig speichern: ID, Spiel/Satz, Koordinaten, Orientierung, Teamzuordnung, Reihenfolge; optionale Verknüpfungen zu Aktion/Ballwechsel nur bei eindeutiger Zuordnung. Kein Zwang zu Spieler/Disziplin/Bewertung. Auszonen live erfassbar, in Analyse vollständig ausgeblendet und aus Kennzahlen ausgeschlossen (09 V1.1). Exakte Grenzfälle (Netzlinie, Auszonen-Zuordnung), Koordinatenkonvention und optionale Verknüpfung offen. Keine Flugbahn aus einzelnen Punkten ableiten; kein 3D-Replay.

## Abnahme
Jede Stufe und Sondertechnik testen, schnelle Eingaben/Undo, direkter Spielerwechsel, Tracking in beiden Feldrichtungen, Auszonen, Wiederöffnung und Wechsel. Doppeltipp darf weder zwei Kontakte noch zwei Punkte erzeugen.

## Rotationskonvention und Korrekturen
Positionen P1–P6, offizielle Vorwärtsrotation P2→P1→P6→P5→P4→P3→P2. Referenz eigenes Feld links, Netz rechts: P1 unten hinten, P2 unten vorne, P3 mittig vorne, P4 oben vorne, P5 oben hinten, P6 mittig hinten. Andere Seite 180° drehen. Bei Aufschlaggewinn nach gegnerischem Aufschlag vorwärts rotieren, bei eigenem Aufschlag und Punktgewinn nicht. Manuelle Rotation und Spielerkorrektur protokollieren; doppelte Spieler ablehnen. Vorschauwerte 380 ms Doppeltipp und 650 ms Halten für Minus waren nicht fachlich bestätigt: T03. Keine zusätzliche Spielerwahl unter dem Feld. Sichtbare Statusmeldung je Trackingereignis, letzte Punkte auswählbar. Undo umfasst Aktionen, Tracking und Spielereignisse, nicht bloße Auswahlzustände; Mehrgeräte- und Folgeereignisregeln offen.


---

<!-- Modul: docs/06-PERFORMANCE-ENGINE.md -->

# Bewertungs- und Performance-Engine

**Bezug:** G10–14, G22–25, N18–22, P01–10 · Designregelwerk V2.0

## 1. Freigegebene Skala
| Qualität | Wert |
|---|---:|
| Fehler | 0 % |
| Schlecht | 25 % |
| Neutral | 50 % |
| Gut | 75 % |
| Sehr gut | 90 % |
| Maximum (Ass/Killblock/Perfekt) | 100 % |

Nur tatsächlich verfügbare Qualitätsstufen der jeweiligen Disziplin verwenden. Neutral nur in vier Disziplinen, nicht Angriff. Keine Startgutschrift von 50 %. Keine automatische Punktveränderung durch Bewertungen. Geblockt: explizite Klassifikation noch offen (nicht stillschweigend 0 oder 25 zuordnen). Aktionstyp und Qualitätswert getrennt speichern.

## 2. Absolute Disziplinperformance
Für eine Auswahl S mit n gültigen Aktionen einer Disziplin d: Q_d = Summe der Qualitätswerte / n. Bei n=0: nicht verfügbar (NULL), nicht 0 %. Über mehrere Spiele werden alle Aktionen derselben Disziplin zusammengeführt; niemals Spiel-Prozentwerte ungewichtet mitteln. Neutral zählt im Nenner und mit 50 im Zähler. Ausschließlich gültige, nicht rückgängig gemachte Aktionen.

Beispiel: 2 Fehler + 3 Neutral + 5 Gut + 6 Sehr gut + 4 Asse = 20 Aktionen; (0 + 150 + 375 + 540 + 400)/20 = 73,25 %. Weitere Gut-Aktion: 1540/21 = 73,333… %. Bei bisheriger Leistung über 75 % kann eine Gut-Aktion die Performance hingegen senken. Kein Fehler in der Formel.

## 3. Gesamtperformance
Team: fünf Disziplinen mit je 20 % Grundgewicht. Spieler: Gewichte je Mannschaft/Position, individuelle Überschreibung möglich; keine fest vorgegebene Positionsmatrix. Gewichte fachlich gemeinsam gespeichert, nicht je Gerät. Für vorhandene Disziplinen mit positiven Gewichten: Q = Summe(w_d × Q_d) / Summe(w_d). Fehlende Disziplinen aus Zähler und Nenner entfernen, Hinweis neben Gesamtwert; keine bewertbaren gewichteten Disziplinen = NULL. Ein tatsächlicher Wert 0 bleibt erhalten. Beispiel Team mit 80/60/fehlend/90/70 = 75 %, Hinweis: eine Disziplin fehlt. 5 Aktionen je Disziplin sind Mindestwert für Warnhinweis; 1–4 gültige Aktionen: Wert anzeigen und warnen, nicht automatisch auslassen; 0: nicht verfügbar. Keine Rundung vor Aggregation; Anzeigepräzision als UI-Parameter noch festlegen.

Gewichtsvalidierung gemäß 12 V1.0: nichtnegative Gewichte, Summe 100 %; Vorschau in 5-Prozentpunkt-Schritten, exakte Eingabeschritte noch zu bestätigen. Fehlt der Mannschaftsstandard und die Spielerüberschreibung, vorläufig keinen individuellen Gesamtwert anzeigen (kein erfundener Fallback). Die endgültige Fallback-Regel ist offen; keine vorgegebenen Beispielgewichte in Produktivdaten übernehmen. Positionszuordnung bei Rollenwechsel und historischer Gewichtsstand vor Implementierung entscheiden. Frühere Anforderung positionsabhängiger Modus optional für Wettkampfsysteme; Hobby/Mixed gleichmäßig als bisheriger Standard, konkrete Aktivierung prüfen.

## 4. Persönlicher Leistungsindex
I = 100 × Q_aktuell / Q_Referenz. Absolute Performance 0–100 %, Index ohne obere 100er-Grenze. Referenz des Index: eigene frühere Spiele der aktuellen Saison. Der frei wählbare Vergleich im Radar (N20, 07/16) ist davon getrennt und ändert den Index nicht. Aktuell betrachtete Spiele aus Referenz ausschließen, keine Zukunftsdaten (technische Konkretisierung). Referenz fehlend oder 0: Index nicht berechenbar, keine erfundene 100. Vergleichsberechnungen müssen identische Bewertungsgrundlagen verwenden oder Abweichung sichtbar kennzeichnen. Beispiel 84/75×100 = 112; 12 % relativ besser, 9 Prozentpunkte absolut. Index nicht als Prozent formatieren. Bei unterschiedlichen Disziplinabdeckungen Vergleichbarkeit kennzeichnen; genaue Auswahl einer gemeinsamen Disziplinbasis ist offen.

## 5. Zeitreihen und Ereignisse
Rollierender Durchschnitt 3 Spiele. In 06/07 wurde ein arithmetisches Mittel dreier einzelner Spiel-Disziplinwerte gezeigt, während V1.0 eine aktionsgewichtete Zusammenführung vorgeschlagen hatte. Die Aggregation über einen frei gewählten Zeitraum bleibt eindeutig aktionsgewichtet; die genaue Glättungsdefinition (3 Spielmittel vs. gepoolte Aktionen, Lücken/Teilfenster) ist fachlich offen. Bis Freigabe keine unterschiedlichen Implementierungen oder erfundene Werte. Vorschau zeigte erst ab drittem vollständigem Messpunkt eine geglättete Linie. Turnier-Tagesverlauf kann Einzelspielwerte zeigen. Vor/Nach Auszeit oder Wechsel je 3 abgeschlossene Ballwechsel im selben Spiel; keine Wiederholung erfundener Daten, verkürztes Fenster kennzeichnen. Überschneidende Ereignisse anzeigen; kein Kausalitätsversprechen. Ballwechsel an den manuell erfassten Spielpunkten orientieren, nicht an Aktionsqualität.

## 6. Weitere Kennzahlen getrennt halten
Ballkontakte = gültige erfasste Aktionen, keine Schätzung realer unaufgezeichneter Kontakte. Assquote = Asse/Aufschläge; Killblockquote analog, nur passende direkte Ereignisse zählen. Effizienz etwa (direkte gewonnene − direkt verlorene Aktionen)/Versuche, nur wenn diese Ereignisse fachlich eindeutig erfasst sind; negative Werte möglich. Punktquote nur direkte Punktaktionen je Versuch, nicht Qualitätswert und nicht tatsächliche Mannschaftspunkte. Exakte Effizienzdefinitionen für Angriff/Block, geblockt/weitergespielt und eventuelle zusätzliche Punktklassifikation sind offene fachliche Entscheidungen, keine freigegebenen Formeln.

## 7. Versionierung
Fest programmierte Formeln; Änderung nur durch Softwareupdate. Vor historischer Neuberechnung Entscheidung gemäß N22. Rohaktionen unverändert nachvollziehbar, Formel-/Gewichtsversion speichern (technische Empfehlung). Berichte und Analysen müssen dieselbe Berechnungsbibliothek nutzen. Kein stilles Umschreiben historischer Werte.

## 8. Pflicht-Tests
0/1/4/5 Aktionen, fehlende Disziplin vs 0 %, Neutral 50, alle Maxima 100, ungleiche Spielumfänge, individuelle Gewichte, Referenz 0/fehlend, Index >100, Undo, unterschiedliche Datenabdeckung, Wechsel der Gewichtung und Formelversion. Beispiel oben als deterministischer Unit-Test.

## Annahme- und Aufschlag-Punktquote (08 V1.2)
Annahme-Punktquote = gewonnene Ballwechsel bei gegnerischem Aufschlag / alle Ballwechsel bei gegnerischem Aufschlag × 100. Aufschlag-Punktquote analog bei eigenem Aufschlag. Aufschlagfehler eingeschlossen; Nenner 0 = NULL. Punktbilanz = gewonnen − verloren. Ballwechsel vor Rotation und Wechsel der neuen Situation zuordnen. Bezeichnungen Side-Out/Breakpoint im UI und PDF durch diese deutschen Begriffe ersetzen. Diese Quoten nicht mit Annahmequalität, Assquote, direkter Angriffs-Punktquote oder Effizienz verwechseln.


---

<!-- Modul: docs/07-ANALYTICS.md -->

# Analyse & Performance-Oberflächen

**Bezug:** G, C, P06–10 · Designregelwerk V2.0

Team und Spieler bleiben fachliche Analysebereiche; freigegebene direkte Unterreiter Team, Spieler, Rotation/Aufstellung und Court-Tracking in der Analyse. Bento Grid; Filter für Satz, Spiel, Turnier, Wettbewerb, Saison, freie Zeiträume. Team: Gesamtperformance und fünf Disziplinkarten; Disziplin-Drilldown mit Qualitätsverteilung, Anzahl und Spielertabelle. Stärken/Schwächen farblich (Schwellen noch festlegen); Warnung bei weniger als 5 Aktionen, Hinweis bei fehlenden Disziplinen. Spielverlauf: Punkte, Differenz, Performance und markierte Ereignisse.

Spieler: Spielerkarten, Netzdiagramm mit zwei überlagerten Profilen, eigene bisherige Leistung als Standard; persönlicher Index nach P05. Vergleiche mit eigener Leistung, Mannschaft, Position oder zweitem ausgewählten Objekt, sofern vergleichbar; keine willkürliche Rangliste bei kleiner Datenbasis. Rollierender Durchschnitt 3 Spiele.

Rotation: sechs Rotationen über Spielfeldansicht; Annahme-Punktquote = gewonnene Ballwechsel bei gegnerischem Aufschlag / solche Ballwechsel; Aufschlag-Punktquote = gewonnene Ballwechsel bei eigenem Aufschlag / solche Ballwechsel. Prozentwerte; Aufschlagfehler eingeschlossen. Nenner 0 = nicht verfügbar. Aufstellungsanalyse separat nach tatsächlicher Spielerkombination; Gesamtperformance je Kombination, Datenbasis sichtbar. Auszeiten/Wechsel: 3 Ballwechsel vorher/nachher, keine kausale Behauptung. Ballwechselhistorie als Zeitleiste, Korrekturen nachvollziehbar.

Court-Tracking 09 V1.1: Punkte standardmäßig, Heatmap und Zonen umschaltbar; 6 Zonen pro Hälfte, rot eigene/grün gegnerische Hälfte. Kombiniert in gemeinsame Orientierung normieren; getrennt je Satz in Startperspektive, Seitenwechsel innerhalb eines Satzes nachvollziehbar (Segmentdarstellung noch zu entscheiden). Auszonen aus allen sichtbaren Trackingstatistiken ausschließen, Rohdaten behalten. Rechte Zonenübersicht, unten Satztabelle oder Mini-Heatmaps. Filter Spieler/Disziplin/Bewertung/Angriffstechnik nur bei tatsächlich verknüpften Daten; keine erfundene Zuordnung. Keine Heatmap ohne Trackingdaten. Keine künstliche Zusammenführung unterschiedlicher Koordinatenbedeutungen.

Abnahme: gleiche Rohdaten liefern in Dashboard, Analyse, Archiv und PDF gleiche Werte; alle Filter wirken konsistent; archivierte Spiele vollständig analysierbar; kein Live-Editor statt Analyse öffnen.

## Rotationsdetail 08 V1.2
R1 = Startaufstellung des jeweiligen Satzes, R2 nach erster Vorwärtsrotation usw. Nicht Zuspielerposition als Bezug. Ereignisse vor dem Ballwechsel-Ende der tatsächlichen Aufstellung, Rotation und Aufschlagseite zuordnen. Über mehrere Spiele aggregierte relative Rotationen sind nicht zwangsläufig identische Spielergruppen; Referenzaufstellung aus gewähltem Satz ausdrücklich als solche markieren. Aufstellungsanalyse gruppiert exakt dieselben sechs Spieler-IDs unabhängig von Positionen; Wechsel können neue Kombination bilden oder zu alter zurückführen. Diagramme für beide Punktquoten, Detail und Satzliste; fehlende Daten —, geringe Basis sichtbar. Fachlich weiterhin vorgesehen: Performance je Aufstellung, 3/3-Auszeit-/Wechselvergleich und Ballwechselzeitleiste; diese waren nicht vollständig im Prototyp umgesetzt.


---

<!-- Modul: docs/08-TEAM-MANAGEMENT.md -->

# Vereine, Mannschaften & Spieler

**Bezug:** J, P11, N09–12 · Designregelwerk V2.0

Mehrvereinsfähig, mehrere Mannschaften und Saisons; Vereinskontext schützt Daten voneinander. Mannschaftskarten, Mannschafts-Dashboard mit Kader, Kennzahlen, letzten Spielen; sportliche Stammdaten, Spielsystem, Leistungsziele; Saisonkarten. Gegnerverwaltung und Suche; Bilder/Logos optional. Spielerprofil unabhängig von Mannschaft, mehrere Mannschaftszugehörigkeiten mit jeweiliger Rolle/Nummer und Historie. Eine Hauptposition, eine optionale Nebenposition, Kürzel AA/MB/Z/D/L. Erweiterte Karten alphabetisch; Foto sonst Initialen. Sportlerkopf, Bento Grid, Netzdiagramm. Volle Namen im Profil, kompakte Live-Kurzform. Kadergruppen und Aufstellungsvorlagen. Adaptives Anlageformular, nur notwendige Pflichtfelder; Nummer optional. Keine CSV-/Excel-Importe, nur manuelle Anlage. Duplikatwarnung ohne Zusammenführung. Inaktiv setzen statt Löschen; historische Leistungen bleiben. Optional Körpermessfelder je Spieler.

Gastspieler nur im zugeordneten Turnier sichtbar. Manuelle Übernahme erzeugt ausdrücklich **ein neues reguläres Profil**; alte Gaststatistik bleibt getrennt. Keine automatische Übertragung oder Zusammenführung, P11 ersetzt frühere Vorschläge.

Athletik: Stand-, Block-, Zwei-Schritt-, Angriffssprung; erreichte Höhe, berechnete Höhe, Messdatum; Liniendiagramm, Silhouette und Netzhöhe gemäß Regelvorlage. Separate Tests für Sprungkraft und Schnelligkeit, Spieler nacheinander, Bestwert und Mittelwert. Messprotokoll je Sprungart fachlich festlegen; getrennte ein- und beidarmige Reichhöhe gemäß S13, nicht ungeprüft dieselbe Referenz für alle Sprungarten verwenden. Sprinttestdistanz und Messmethode müssen in der Vorlage definiert werden.

Abnahme: Spieler in mehreren Teams/Saisons ohne doppelte Identität; inaktiver Spieler bleibt in alten Berichten; Gastübernahme trennt Profile; Daten und Bilder nur berechtigt abrufbar.

## Konkretisierung 12 / 13
Mannschaftsbereich: Reiter Mannschaften, Kader, Vorlagen, Saison, Gewichtung, Gegner. Kader links (erweiterte alphabetische Karten, Suche/Positionsfilter), Rollenanzahl und sportliche Informationen rechts; zentrale Auswahl vorhandenes Vereinsprofil oder neues Profil. Mitgliedschaft team-/saisonbezogen; inaktive Spieler erhalten Historie. Saisonwechsel aktive Mitgliedschaften und bei Bedarf Gewichte übernehmen, alte Saison vor unbeabsichtigter Änderung schützen. Genaue Gültigkeit von Kadergruppen und Vorlagen (team- vs. saisonbezogen) noch klären. Keine doppelten Spieler auf Feld, Vorlagen mit sechs aktiven Mitgliedern prüfen. Historische Gewichte und Trikotnummer-Eindeutigkeit noch offen. Gegnerprofile mit taktischen Notizen.

13 V1.0: kompakte Athletenkopfkarte mit Foto/Initialen, Mitgliedschaften, Körpergröße, Gewicht, einarmige und beidarmige Standreichhöhe als getrennte optionale Werte; vier Sprungtestkarten mit Bestwert, letzter Messung, erreichter Höhe, Veränderung. Schematische Silhouette mit Maßlinien, gemeinsames Verlaufsdiagramm (alle/einzelner Test, Sprung-/Reichhöhe), Messhistorie. Neue Messung speichert die zum Versuch gehörige Standreichhöhe unveränderlich. Sprunghöhe = erreichte Höhe − passende Standreichhöhe; Block mit beidarmiger Referenz. Messmethodik, mehrere Versuche, Durchschnitt, Sprintvorlagen und weitere Messfelder fachlich ausarbeiten. Netzdiagramm im Athletenprofil war frühere Anforderung, nicht in 13 sichtbar: Leistungsprofil über Spieleranalyse erreichbar halten, genaue zusätzliche Platzierung offen. Athletik nicht in Spielperformance verrechnen.


---

<!-- Modul: docs/09-TOURNAMENTS-ARCHIVE.md -->

# Turniere & Archiv

**Bezug:** H, I, F18–20, P12 · Designregelwerk V2.0

## Turniere
Turnierkarten mit Spielen und Statistikzugriff, Turnier-Dashboard, freie Spielsammlung ohne verpflichtende Phasen/Spielplan. Adaptive Anlage; Turnierkader und individuelle Spielauswahl; Regeln vorbelegt, je Spiel änderbar. Gegnerliste und nächster Gegner; Plus-Button führt in normale Spieleinrichtung. Erweiterte Spielkarten mit Satzverhältnis/Performance; nach Ergebnisübersicht zum Turnier zurück. Gemeinsamer Verlauf auch mehrtägig. Team- und Spielerentwicklung über Spiele, Vergleich der Gesamtperformance, persönliche Referenz. Abschlussbestätigungsdialog; manueller Auslöser mit Bestätigung ist in 10 V1.0 freigegeben; kein Abschluss bei noch laufendem Spiel. Gegnerliste definiert kein automatisches Turnierende. Nach Abschluss Turnier-Dashboard; Export von Team- und Einzelspielerberichten und freier Spielauswahl, Einzelberichtserstellung gemäß L17.

## Archiv
Wettbewerbsordner Liga/Pokal/Turniere/Freundschaft; Turnierspiele in ihrem Turnierordner. Listenansicht, neueste zuerst, vollständige Infos inkl. Datenvollständigkeit. Erweiterte Live-Suche, kombinierte Filter, gespeicherte Suchanfragen. Historische Mannschaften/Saisons im Altbestand. Spiel öffnen = vollständiger Spielbericht mit Zugriff auf normale Analyse; kein leeres Archiv/keine fehlende Statistik. Mehrfachauswahl für PDF. Freie Zuordnung innerhalb Verein; Auswirkungen auf Mannschaft, Saison, Turnier, Referenz und Berichte nachvollziehen. Geschützter Editor mit Änderungshistorie. Ausblenden/Papierkorb und separat geschützte endgültige Löschung. Unvollständige Spiele normal ablegen, Abschlussstatus bleibt erkennbar. Einbezug unvollständiger Spiele in aggregierte Kennzahlen (insbes. Siegquote) noch fachlich definieren.

## Datenzugriff
Archiv beim Zugriff aktualisieren, Cloud-Symbol je Spiel. Historische Archivdaten nur online; keine Offline-Pflicht für abgeschlossene Spiele. Lokal ausstehende Aktionen niemals durch Archivbereinigung verlieren. Automatische Speicherverwaltung, serverseitige automatische Sicherung; Tarif/Intervall/Aufbewahrung/Wiederherstellung nachweisen. Supabase als zentrale Datenbasis, GitHub nur Code/Dokumentation, keine personenbezogenen Daten.

Abnahme: Spiel am iPad erfassen, auf iPhone nach Sync im richtigen Turnier/Archiv öffnen, vollständige Analyse und PDF; Suchfilter, Korrektur, Zuordnungsänderung, geschützte Löschung und Wiederherstellung testen.

## Darstellung 10 / 11
Turnierübersicht mit KPI, Spielkarten, nächstem Gegner, Kader und Team-/Spielertrend; Auswertung über gewählte Spiele, keine simulierten Beispielwerte in Produktion. Archiv: Ordnerleiste links (alle, Wettbewerb, Turnier, verborgen, Papierkorb, gespeicherte Suchen, Saison/Mannschaft), Tabelle rechts mit Gegner/Datum, Wettbewerb, Satzstand, Performance/Aktionen, Satzdetails und Cloudstatus; Auswahl für Export. Suche, Ergebnis-/Status-/Zeitraumfilter und Sortierung kombinierbar. Spielbericht öffnet die reguläre Analyse. Schutz, Freigabe und Audit-Historie für alle Änderungen. Alte Saison- und Gruppenkontexte nicht versehentlich überschreiben. Genaue Auswahlpersistenz beim Team-/Saisonwechsel als UI-Detail zu prüfen.


---

<!-- Modul: docs/10-TRAINING.md -->

# Training & Athletik
**Bezug:** K, J15–18, L12 · 13 V1.0 / 14 V1.1

## Verbindlicher Umfang
Übungserstellung und Auswahl, Planung und wiederverwendbare benannte Vorlagen; keine Anwesenheit, Zielvorgaben, Wiederholungserfassung, Trainingsbewertung, Trainingsanalyse oder Verrechnung mit Spielperformance. K12–16 sind zurückgestellt, K19/20 entfallen. Athletik bleibt separate Messfunktion (08, Screen 13).

## Bibliothek / Planung
Links zweispaltige Übungskarten mit Skizze, Name, Disziplin, Schwierigkeit, Spieleranzahl, Zeit und Detailzugriff; rechts aktuelle Trainingseinheit mit Zeitblöcken und Gesamtzeit. Kategorien fünf Spieldisziplinen plus Taktik, Athletik, Trainingsspiel, Aufwärmen. Suche/Filter. Eigene Übungen mit Material, Beschreibung, Dauer und Teilnehmerzahl. Reihenfolge und Dauer ändern, aus Planung entfernen, Vorlage benennen, speichern und wiederverwenden. Vor dem Ersetzen der Planung bestätigen. Team-/Spielerempfehlungen umschaltbar; nur aus realer Spielstatistik und freigegebenem Übungskatalog, Stichprobengröße und Begründung sichtbar, keine Technikdiagnose. Kein erfundener Vorschlag ohne Daten.

## Editor und Übungsanimation – freigegeben in 14 V1.1
Grundaufstellung: nummerierte Spieler, Ball, gelbe Markierungen, orange Spielfeld/blauer Außenbereich. Laufwege gelb gestrichelt, Ballwege blau durchgezogen; zusätzlich Beschriftung zur Unterscheidung. Drei Editoransichten: Aufbau, Bewegungsphasen, Vorschau. Spieler/Ball wählen, Zielposition antippen; mehrere Bewegungen in einer Phase gleichzeitig, Phasen in Reihenfolge, Dauer und Bezeichnung pro Phase. Nächste Phase übernimmt Endpositionen der vorherigen. Rückgängig, Elemente und Wege entfernen, neue Phase anlegen, Vorschau speichern. Animation als editierbare Bewegungsdaten, nicht als Video; Abspielen, Pause, Neustart, direkte Phasenwahl, Geschwindigkeit 0,5×/1×/2×. Auf Abruf in Übungsdetails und während Trainingsansicht. Linearer 2D-Pfad ist Startvorschlag, reale Ballflugkurven/3D nicht Pflicht. Endlosschleife, 1,5×, Pfeil- und Phasenbeschriftungsschalter noch Vorschläge. Phasenzeit ist nicht Trainingsdauer.

## Trainingsansicht
Spielfeld, Beschreibung, Material, geplante Dauer, aufwärtslaufende Stoppuhr mit Start/Pause/Reset, vorherige/nächste Übung, Animation auf Abruf. Keine statistische Bewertung oder Speicherung von Übungserfolg. Stoppuhr-Reset bei Übungswechsel als Prototypverhalten; technische Lebenszyklusprüfung nötig.

## Abnahme
Übung erstellen und ändern, Animation mit mindestens drei Phasen und gleichzeitig bewegtem Ball/Spieler, korrekte Endpositionen, Phase anspringen, Pause/Speed/Neustart; Trainingsvorlage mit Zeitblöcken speichern und laden; Team-/Spielerempfehlung nachvollziehbar; keine Trainingsdaten in Spielstatistik. Vollständigen Übungskatalog und Empfehlungslogik separat fachlich ausarbeiten.


---

<!-- Modul: docs/11-REPORTS.md -->

# PDF, Berichte & Freigaben

**Bezug:** L, H18, I12, P12–13 · Designregelwerk V2.0

Sportmagazin-Stil, dynamische Typografie und große Kennzahlen, A4 Hochformat, Light/Dark/Druckmodus wählbar. Minimalistischer Kopf (Titel, Datum), Standardbericht. Mannschaftsbericht erste Seite Teamperformance, Spielerkarten mit Leistungsprofil, Spielverlauf. Einzelspielerbericht für Einzelspiel kompakt einseitig, überlagertes Netzdiagramm zur eigenen Referenz, passende Übungsempfehlung. Absolute Performance und persönlichen Index eindeutig beschriften. Turnierbericht: Leistungsentwicklung; Spieler-Tagesbericht einzelne Abschnitte je Spiel, Übersichtsseite plus Folgeseiten bei Platzbedarf. Universal Spiel-/Turnier-/Zeitraum-/Wettbewerbsauswahl; kompakter Exportdialog. Jeden Spielerbericht einzeln erzeugen, mehrere Spiele in einem Bericht sind erlaubt; keine Sammelerstellung als Pflichtfunktion.

## Dateinamen
L21 für Spielbericht Datum/Mannschaft/Gegner; P13 für persönliche/Mehrspielberichte Datum/Mannschaft/Spieler bzw. Turnier. Beispiel (Namenskonvention vorgeschlagen): 2026-11-29_Herren1_TeamA.pdf; 2026-11-29_Herren1_Max-Mueller.pdf; 2026-11-29_Herren1_Wintercup.pdf. Bei Spieler-Turnierbericht beide Namen ergänzen, bei freiem Zeitraum geeignete Datumsbezeichnung; Kollisionen und Sonderzeichen behandeln.

## Teilen & Datenstand
Download, natives System-Teilen soweit unterstützt (z. B. AirDrop auf geeignetem Apple-Gerät), Online-Link zu statischer PDF-Ansicht. Kein Spielerlogin/PIN, grundsätzlich unbefristet, widerrufbar; Zugriff auf exakt freigegebenen Bericht beschränken. Nicht dauerhaft als PDF-Datei in der App speichern, bei Abruf aus aktuellen freigegebenen Daten neu generieren. Bereits heruntergeladene/verschickte Dateien unveränderlich. Erstellungsdatum und Datenstand nachvollziehbar; Online-Abruf nach Korrektur aktuell. Zentrale Freigabeliste. Freigabewiderruf verhindert künftigen Abruf, nicht Zugriff auf bereits kopierte PDFs.

Abnahme: A4-Layout, Netzdiagramm und Labels lesbar, keine abgeschnittenen Inhalte, einseitiger Einzelspielbericht, mehrere Turnierspiele sauber umbrechen, drei Farbmodi, iPhone Teilen/Download, Link ohne Login und nach Widerruf gesperrt. Kein personenbezogener Bericht öffentlich indexierbar.

## Präzisierung 15 V1.0
Konfiguration links, A4-Vorschau rechts mit Seitenblättern und Zoom, unten Dateiname/Seitenzahl/Speichern/Teilen. Typ Mannschaft oder einzelner Spieler; Umfang Einzelspiel, Turnier, Saison, Wettbewerb, freier Zeitraum oder freie Spielauswahl; Mehrfachauswahl. Berichtsthema unabhängig von App. Mannschaftsseite 1 Performance/Ergebnisse, Folgeseiten Spielerprofile, taktische Auswertung und Tracking soweit vorhanden. Einzelspiel möglichst eine Seite, Mehrspiel persönliche Übersicht und zusätzliche Spielseiten bei Platzbedarf; keine abgeschnittenen Inhalte. Dateinamen mit ISO-Datum, Mannschaft, ggf. Spieler und Gegner/Turnier, z. B. `2026-11-29_Herren-1_Max_Wintercup.pdf`. Endgültige Datumsregel/Kollisionen offen. App-Hintergrundbilder nicht automatisch in PDF übernehmen. Berichte enthalten keine Daten anderer Spieler außer bei ausdrücklich freigegebenem Mannschaftsbericht; Linkumfang fixieren, Neugenerierung aus aktuellen berechtigten Daten. Fehlende Daten kennzeichnen, keine Demo-Heatmaps. Vorschau war HTML, kein validierter PDF-Renderer.


---

<!-- Modul: docs/12-SECURITY-SYNC.md -->

# Zugriff, Datenmodell & Synchronisation

**Bezug:** B, D15–17, I13–17, N11–17, L18–20, O20–22 · Designregelwerk V2.0

## Architekturgrundlage
React/Vite/PWA, Dexie/IndexedDB lokal, Supabase zentral, GitHub für Code und CI. Vercel als bisher vorgeschlagener Hostingweg; aktuellen Stand prüfen. Phase 01 nicht neu aufsetzen, ohne vorhandene Artefakte zu prüfen. Niemals Service-Schlüssel oder personenbezogene Daten in öffentlichen Quellcode, Logs oder Frontend-Bundle. Supabase-Client-Publishable-Key ist kein Ersatz für serverseitige Rechteprüfung. RLS und Serverfunktionen restriktiv konfigurieren und testen.

## Rollen / Zugriff
Kein verpflichtendes Benutzerkonto für Spieler/Erfasser. Verwaltungsschlüssel pro Verein, Gerät dauerhaft autorisieren bis zum Widerruf; Geräteübersicht mit Einzelwiderruf. Schlüssel nicht im Klartext dauerhaft auf Client speichern; serverseitig verifizierbare, widerrufbare Geräteberechtigung als technische Empfehlung. Zwei bis vier gleichzeitige Erfasser, späterer Beitritt per Code, QR, Link. Zunächst schreibgeschützt, gezielte Freigabe nach Funktion (Punkte, Statistik, Tracking), separates Verwaltungsfenster live. Haupt-Erfasser standardmäßig Spielsteuerung. Schreibrechte serverseitig prüfen, nicht nur UI ausblenden. Vereinsgrenzen, Spielgrenzen, Berichtsgrenzen und Widerruf testen. Link ohne PIN ist Besitznachweis; ausreichend zufälliger Token, keine erratbaren IDs, Rate-Limits, keine Indexierung, keine übergreifenden Daten. Datenschutz, Speicher-/Löschkonzept, Umgang mit Jugenddaten und Verantwortlichkeiten vor Produktivbetrieb klären; keine rechtliche Freigabe behauptet.

## Datenmodell (technischer Vorschlag)
Verein, Mannschaft, Saison, Spieler, Mitgliedschaft (mit Position/Nummer/Zeitraum), Gegner, Regelvorlage, Kader-/Aufstellungsvorlage, Turnier, Spiel, Satz, Ballwechsel, Aktion (Qualität, Typ, Technik, Koordinate, Seitenbezug), Spielereignis, Gewichtsversion, Messvorlage, Athletikmessung, Übung/Trainingsvorlage, Gerätefreigabe, Erfasserberechtigung, Berichtsfreigabe, Änderungshistorie. Dauerhafte eindeutige IDs; Vereinszuordnung, referenzielle Integrität, Daten-/Formelversion. Spielaktionen und Scoreereignisse getrennt; Rohereignisse nicht aus aggregierten Prozenten rekonstruieren.

## Offline / Sync
Live muss bei Verbindungsverlust weiter funktionieren; lokal dauerhaft speichern, offene Aktionen anzeigen, automatische Wiederholung. Historisches Archiv online-only, Aktualisierung beim Öffnen. Eindeutige Event-IDs, idempotente Übertragung, atomare lokale Transaktionen, serverseitig geordnete Ereignisse (technische Konkretisierung). Keine Duplikate bei Retry, kein stilles Verwerfen. Berechtigung und Konfliktauflösung bei gleichzeitigen Korrekturen/Punkten und nach Offline-Widerruf sind kritische offene Architekturfragen. Offline-Client kann Widerruf nicht sofort erfahren; Server muss unberechtigte ausstehende Schreibversuche nach Wiederverbindung ablehnen und sichtbar behandeln. Keine Erfolgsmeldung, wenn Server noch nicht bestätigt hat. Undo muss gezielt das richtige Ereignis betreffen; Mehrbenutzer-Undo-Regeln offen. Automatische Backups erst als vorhanden bezeichnen, wenn Tarif, Konfiguration und Restore geprüft sind.

Abnahme: RLS-Negativtests (Fremdverein, nicht autorisiert, read-only, widerrufen, fremder Berichtslink), Offline/Online-Tests, doppelte Zustellung, gleichzeitige Eingaben, Konflikte, Reload, Abbruch, Datenwiederherstellung, keine Secrets/Spielerdaten im Repo.

## Präzisierung 17 V1.0 / 04
Vier Verwaltungsreiter Verein/Geräte/Erfasser/Freigaben. Vereins-Adminrecht und Spielrolle unabhängig. Spielcode, QR und Link gelten ausschließlich für das jeweilige laufende Spiel, keine automatische dauerhafte Vereinsautorisierung. Neue Teilnehmer lesen zunächst nur; Haupt-Erfasser vergibt Rechte Punkte/Statistik/Tracking einzeln und steuert Spiel, Wechsel, Auszeiten und Satzabschluss. Punktestand exklusiv einem Gerät zuweisen und während Spiel wechseln können; keine zwei gleichzeitigen Punktestand-Schreiber. Verfahren bei Abbruch, Übernahme der Hauptrolle, Offline-Rechten, fehlendem Punkteschreiber und konkurrierenden Berechtigungsänderungen offen. Mehrere Statistik-/Tracking-Erfasser möglich; fachliche Duplikatvermeidung/Aufgabenaufteilung zusätzlich zur Transport-Idempotenz klären. Rechteentzug stoppt künftige serverseitige Aktionen; bereits bestätigte Ereignisse bleiben. Gerätewiderruf und Teilnehmerentfernung unterscheiden; kein versehentliches Selbst-Aussperren. Kein echter Verwaltungsschlüssel oder Einladungslink in Beispielcode übernehmen.


---

<!-- Modul: docs/13-SETTINGS.md -->

# Einstellungen & Bedienkomfort

**Bezug:** N, O, M20–22 · Designregelwerk V2.0

Gruppierte Apple-Stil-Listen, Basis/Erweitert, automatische Speicherung mit Undo. Persönliche Geräteeinstellungen getrennt: Hell/Dunkel/System als Segmented Control, Vereinsfarben/Paletten/HEX, drei Glaseffektstufen, gespeicherte Dashboard-Vorlagen, Sprache Deutsch/Englisch manuell, Disziplin Kürzel/Piktogramm, Tastaturkürzel, reduzierte Animationen. Reset nur persönliche lokale Einstellungen, nie Spiel-/Vereinsdaten. App-Version und Verbindungsstatus, Installationsanleitung, zentraler Hilfebereich.

Vereins-Dashboard und adaptive Anlage; Geräteverwaltung/Widerruf; zentrale Berichtsfreigabeübersicht. Gemeinsame fachliche Einstellungen geschützt: Mannschaftspositionsgewichte, Spielerüberschreibung, verbindliche Indexreferenz, Regelvorlagen. Persönliche Radar-Vergleichsvorauswahl getrennt und lokal (16 V1.2). Kein frei editierbarer Formeleditor; Mindestwert 5 fest, Fenster 3 Spiele bzw. 3 Ballwechsel. Entscheidung vor historischer Neuberechnung bei Softwareupdate.

Ladezustand textlich, keine Skeleton-Pflicht; leere Bereiche einfacher Text; Erfolg außerhalb Live kurze Textmeldung, Fehler kleine schwebende Meldung. Nichtflüchtiger Sync-Status weiterhin bei ausstehenden Live-Aktionen. Suche aktualisiert während Eingabe. Abgestufte Bestätigungen (normales Spielende, zusätzlicher Schutz endgültige Löschung); Einrichtung verlassen immer bestätigen. Kleiner Updatehinweis, kein Introvideo. Keine zusätzlichen Gesten außerhalb Live.

Abnahme: Einstellungsänderung/Undo, persistenter Gerätekontext, Sprache vollständig, Reset ohne Datenverlust, geschützte fachliche Änderungen, Kontrast bei eigenen Farben, Fehler-/Lade-/Leerzustände.

## Einstellungen 16 V1.2
Seitliche Kategorien, gruppierte Listen rechts; Allgemein, Erscheinungsbild, Hintergrundbilder, Layout & Bedienung, Live-Erfassung, Analyse, Berichte, Daten/Synchronisation, Hilfe/Installation, Erweitert. Rechts Live-Vorschau für Gestaltung/Bedienung. Hintergrundbildbibliothek mit 3 fotografischen Standardmotiven (siehe 01), eigene Bilder, Aktivierung, Abdunklung, Unschärfe, Bildposition, Entfernen; lokale Offline-Bildspeicherung und Komprimierung als technische Lösung vorgesehen. Dateiformate und Limits (JPG/PNG/WebP ≤10 MB im Demo) noch zu validieren, HEIC/iOS Import berücksichtigen. Keine Cloud-Übertragung eigener Bilder als Default. Bei Entfernen einer Bildreferenz in Vorlagen sinnvoller Fallback, Originaldatei bleibt unverändert. Gerätelayoutvorlagen einschließlich Hintergrundwahl. Reset mit Bestätigung, keine Vereins-/Spiel-/Sync-Daten löschen. Glaseffekt, Farbe und Hintergrund dürfen Bewertungsfarben nicht verändern. Rotationsgeschwindigkeit 400 ms oder aus, kein unfreigegebener Regler. Authentische Systemmodus-Reaktion und vollständige Tastaturfunktion noch testen.


---

<!-- Modul: docs/14-DEVELOPMENT-ROADMAP.md -->

# Entwicklungsplan & offene Entscheidungen

**Bezug:** A–P · Designregelwerk V2.0

## Vorgehen (Vorschlag, noch nicht als Implementierungsauftrag freigegeben)
| Phase | Inhalt | Abnahme vor Folgephase |
|---|---|---|
| 01 | Vorhandenes Grundgerüst prüfen: PWA, lokale DB, Supabase-Testprojekt, getrennte Test-URL, CI | Tatsächlicher Repo-Stand, CI und echte Gerätetests |
| 02 | Designsystem, Navigation, Layouts | iPad-Entwürfe bereits freigegeben; iPhone/Desktop-Detailentwürfe und Kontrast/Touch prüfen |
| 03 | Vereine, Mannschaften, Spieler, Kader, Gegner, Regelvorlagen | Stammdaten, Saisons, Berechtigungsgrundlage |
| 04 | Spieleinrichtung, Spielzustand, Live, Rotation, Tracking, lokale Persistenz | Vollständiges Fünf-Satz-Spiel inkl. Offline/Undo |
| 05 | Mehrerfasser, Gerätefreigabe, Cloud-Sync | Rollen-/Konflikt-/Retry-Tests |
| 06 | Performance-Engine und Analyse | Mathematische Unit-Tests, Vergleichbarkeit |
| 07 | Turniere, Archiv, Korrekturen | Geräteübergreifende Archivprüfung |
| 08 | PDF und Freigaben | Dateitest, Teilen, sichere Links |
| 09 | Athletik und Training inkl. Animationseditor | Messvorlagen, separater Trainingsumfang |
| 10 | QA, Feinschliff und Release | Vollständige Regression, Datenschutz-/Restore-Prüfung |

Vor Implementierung vorhandene Branches/PR/CI und Abnahmestatus prüfen. Keine neue Grundlage bauen, wenn Phase 01 bereits passt. Phasen einzeln auf Feature-Branch, Tests und PR; develop als Integrationszweig, main erst nach Freigabe. Keine Veröffentlichung auf produktive Umgebung ohne ausdrückliche Freigabe. Keine eigenständigen fachlichen oder wesentlichen Designentscheidungen durch Codex; Abweichung mit betroffener ID, Begründung und Testnachweis vorlegen.

## Abnahmestand und Branch-Gates
Phase 01 wurde laut früherem Bericht auf `feature/phase-01-foundation` begonnen (React/Vite/PWA, Dexie, Supabase-Migration, CI, PR #1). Dieser Stand wurde für V2.0 nicht live geprüft; Benutzer meldete Einrichtung eines Supabase-Testprojekts. Nicht behaupten, dass es verbunden, abgenommen oder produktionsreif ist. Vor Codeänderungen tatsächlichen Branch-/PR-/CI-Stand, Env-Konfiguration, Test-URL und Testdatenbank prüfen. Keine echten Schlüssel aus früheren Chats übernehmen. Kein neues Repository, keine Neuimplementierung vorhandener Arbeit ohne Befund.

1. Paket als Dokumentationsänderung einbringen, bestehende README und AGENTS.md nicht ungeprüft überschreiben. Altes Regelwerk ausdrücklich als historisch markieren.
2. Pro Phase zuerst Ist-Analyse, Abgleich mit Sxx/Txx/QAxx, Umsetzungsplan und Blocker; fachliche offene Fragen rechtzeitig entscheiden lassen. Rein technische Details dürfen als Vorschlag implementiert und dokumentiert werden, sofern sie keine freigegebenen Regeln ändern.
3. Feature-Branch, kleine überprüfbare Commits, PR nach develop; CI und separate Test-App. Keine produktive Datenbank oder Veröffentlichung ohne persönliche Freigabe. Kein Merge nach main ohne ausdrückliche Freigabe.
4. Jede Phase mit reproduzierbaren Testnachweisen, Commit, Screenshots der betroffenen Oberflächen, Test-URL sofern tatsächlich vorhanden und Status bestanden/fehlgeschlagen/nicht geprüft abschließen. Erst dann nächste Phase gemäß Freigabe.

## Abhängigkeiten
S01/06/07/08/09/10/11/15 hängen an einer gemeinsamen Performance-Engine und gültigen Rohereignissen. S03/04/05 hängen an Regelvorlagen, gültigem Spielzustand und lokaler Persistenz. S17 und das Backend-Rechtemodell müssen vor Mehrgeräte-Schreibzugriff wirksam sein. S14 empfiehlt nur freigegebene Übungen auf Grundlage realer Spieldaten. PDF-/Archivzugriffe erst nach Rechteprüfung. Mobile und Desktop-Detailentwürfe stehen aus; keine nicht freigegebene visuelle Neuinterpretation.

## Offene Anforderungen
Verbindliches Register `19-OPEN-TECHNICAL-REQUIREMENTS.md`; IDs T01–T27 entsprechen der Abschlusszusammenfassung vom 01.12.2026. Historische T-IDs in V1.0 hatten andere Bedeutungen, siehe 18. QA-Sollfälle in 15. Eine technische Priorität ist keine Umsetzungsfreigabe.


---

<!-- Modul: docs/15-ACCEPTANCE-TESTS.md -->

# Prüf- und Abnahmekriterien

**Bezug:** A–P · Designregelwerk V2.0

Alle Fälle sind Soll-Tests, nicht bereits ausgeführte Prüfungen. Testdaten fiktiv, keine persönlichen Produktionsdaten. CI mindestens Lint, Typprüfung sofern vorgesehen, Unit-, Integrations-, Build-, E2E- und Abhängigkeitsprüfung. Reale Geräte zusätzlich, nicht nur Emulatoren.

| Test | Bereich | Erwartetes Ergebnis |
|---|---|---|
| QA01 | Design | Hell/Dunkel/System, 3 Glasstufen, Palette, Kontrast, reduzierte Bewegung |
| QA02 | Navigation | 5 Hauptbereiche, korrekte Team-/Saisonwahl und gemeinsamer Dashboardfilter |
| QA03 | iPad | Querformat mit Rotations-Halbfeld links, vollständigem Trackingfeld rechts, Einzelspielererfassung darunter; kein versteckter Undo, reale Touch-Ziele |
| QA04 | iPhone | Hochformat, Spielerwahl nur Feld, Scroll klappt Feld ein, Punktestand fixiert |
| QA05 | Desktop | Mausbedienung, Tastaturkürzel frei, keine Eingabe-Konflikte |
| QA06 | Spielstart | 3 Schritte, Vorlagen, Kader, Drag-and-drop, Aufschlag/Seite, Startprüfung |
| QA07 | Vollspiel | 5 Sätze mit Auszeiten, Wechseln, Seitenwechseln, Satzpause, Abschluss |
| QA08 | Bewertung | Jede gültige Stufe, Neutral nicht im Angriff, Sondertechniken, Doppeltipp eine Aktion |
| QA09 | Punkte | Ass/Killblock/Fehler erzeugen keine automatischen Punkte; manuell korrekte Rotation |
| QA10 | Undo | Ereignis rückgängig, Kennzahlen stimmen, Punkte nur gezielt ändern |
| QA11 | Satzkorrektur | Letzten Satz öffnen, ältere korrigieren; abhängige Daten konsistent |
| QA12 | Offline | Netzverlust, Reload, lokale Daten erhalten, Retry, exakt einmal serverseitig |
| QA13 | Mehrerfasser | 2–4 Geräte, späterer Beitritt, zunächst read-only, Rechte funktionsbezogen |
| QA14 | Sicherheit | Fremdverein, widerrufenes Gerät, fremdes Spiel/Link, Schreibrechte serverseitig gesperrt |
| QA15 | Formel | 73,25 % Beispiel; Neutral, Fehler, Maximum, 0/fehlend, Aktionsgewichtung |
| QA16 | Gewichte | Gleichgewicht Team, konfiguriert Spieler, fehlende Disziplinen normiert und Hinweis |
| QA17 | Index | 84/75 = 112; null/fehlende Referenz nicht berechenbar; keine Zukunftsdaten |
| QA18 | Stichprobe | Bei 1–4 Aktionen Warnung, ab 5 keine Mindestwarnung, 0 keine Bewertung |
| QA19 | Verlauf | 3-Spiel-Fenster, 3 Ballwechsel vor/nach, verkürzte Datenbasis sichtbar |
| QA20 | Tracking | Live alle Satzpunkte inkl. Auszonen, teamrelative Farben, 180°-Wechsel, Analyse ohne Auszonen, kombinierte/getrennte Sätze |
| QA21 | Turnier | Freie Spielsammlung, Kader, Gegnerliste, Regeln, mehrtägiger Verlauf, Abschluss |
| QA22 | Archiv | iPad-Spiel am iPhone nach Sync öffnen; normale Analyse und Bericht vollständig |
| QA23 | Korrektur | Geschützter Editor, Änderungshistorie, Berichte aktualisieren |
| QA24 | Spieler | Saisonhistorie, mehrere Teams, Inaktivierung; neues Gastübernahmeprofil getrennt |
| QA25 | PDF | A4, drei Farbmodi, Einzelspiel einseitig, Turnierfolgen ohne abgeschnittene Inhalte |
| QA26 | Freigaben | Kein Login nötig, begrenzter Bericht, Widerruf, Neugenerierung nach Korrektur |
| QA27 | Training | Übung/Vorlage/Empfehlung/Animation auf Abruf; keine Trainingsperformance in Spielstatistik |
| QA28 | Athletik | Reichhöhen, Testversuche, Mittel-/Bestwert, historische Entwicklung |
| QA29 | Einstellungen | Gerätebezogene Präferenzen, Undo, Reset ohne Datenverlust, Deutsch/Englisch, Hintergrundbilder und Vorlagen |
| QA30 | Lifecycle | Unterbrechung, Dashboard bei Rückkehr, Fortsetzen, Share-Dialog, PWA-Installation |
| QA31 | Backup | Wiederherstellung aus Sicherung nachweisen; keine behauptete Sicherung ohne Beleg |
| QA32 | Regression | Vollständiger Spielbetrieb, Archiv, Bericht, Mehrbenutzer und Datenzugriff nach Updates |
| QA33 | Punkteschreiber | Hauptgerät übergibt Punkte exklusiv an zweites Gerät; alte Rechte serverseitig unwirksam, Retry idempotent. |
| QA34 | Join / Widerruf | Code/QR/Link nur für Spiel, zunächst read-only; vier Teilnehmergrenze, Gerätewiderruf und Rollenwechsel getrennt. |
| QA35 | Konflikte / Undo | Zwei Geräte, verzögerte und doppelte Zustellung, Korrektur/Undo zielt auf genau ein Ereignis; ungelöste Konflikte sichtbar. |
| QA36 | Rotation / Regelprüfung | P2→P1→P6→P5→P4→P3→P2; bei eigenem Aufschlag kein Wechsel, bei Aufschlaggewinn Rotation, Startaufstellung nächste Runde übernehmen, fünfter Satz Seitenwechsel. |
| QA37 | Gewicht / Index | Unkonfiguriert vorläufig —; Summe 100; Spielerüberschreibung und Reset; historische Referenz nur vergangene, Radarwahl verändert Index nicht. |
| QA38 | Mandant / Freigabe | Zwei Vereine; manipulierte Spieler-, Spiel-, Storage- und Report-ID; kein fremder Zugriff, keine Indexierung oder Schlüssel im Repo. |
| QA39 | Rotationsanalyse | Relative R1 je Satz, Ballwechsel vor Rotation zuordnen; beide Punktquoten inkl. Fehler, exakte Spieler-ID-Kombination, Nenner 0 → —. |
| QA40 | Historische Konsistenz | Gleiche Daten und Formel-/Gewichtsversion in Dashboard, Analyse, Archiv und PDF; ältere Korrektur und Neuberechnungsfreigabe. |
| QA41 | Archiv-/Saisonwechsel | Historisches Spiel nach Sync öffnen, Kontext korrekt, unvollständig markiert, Korrektur/Restore, kein Verlust lokaler Outbox beim Archivbereinigen. |
| QA42 | Court-Tracking unabhängig | Bewertung ohne Track und Track ohne Spieler/Bewertung; alle Satzpunkte, Farben bleiben bei Seitenwechsel, Auszonen aus Analyse und KPIs ausgeschlossen. |
| QA43 | PDF / Systemteilen | Echte PDF-Datei, A4 und Seitenzahl, kein Clipping, drei Modi, Dateiname, Download/natives Teilen auf iPhone; Link aktualisiert und widerrufbar. |
| QA44 | Hintergrundbilder | Standardmotive, Fotoimport, Abdunklung/Blur/Ausschnitt, lokal nach Neustart/offline, Entfernen/Undo, fehlende Vorlagenreferenz, Reset ohne Spieldatenverlust. |
| QA45 | Trainingsanimation | Eigene Übung mit Spieler/Ball und drei Phasen, simultane Wege, korrekte Ziel-/Startpositionen, Speed/Pause/Seek, Speichern/Laden, kein Einfluss auf Statistik. |
| QA46 | Athletik | 240→305 = 65 cm; Block getrennte beidarmige Basis; neue Körpermessung ändert historische Sprunghöhe nicht; mehrere Versuche, Best-/Mittelwert. |
| QA47 | Umgebungsisolation / Restore | Test-URL und Test-DB getrennt von Produktion, CI dokumentiert, Restore in Testumgebung nachweisbar, keine produktiven Änderungen. |
| QA48 | Reale Geräte | iPad quer und iPhone hochkant, Touch/Scroll/Safe Area, reduzierte Animation, 400 ms ohne Eingabeblockade, App-Wechsel/Share/Upload. |

Pro Phase: reproduzierbare Testfälle, Resultat (bestanden/fehlgeschlagen/nicht geprüft), Geräte/Browser, Commit, offene Abweichungen und explizite Abnahme. Fehlgeschlagene oder nicht durchführbare Pflichtprüfungen nicht als bestanden markieren.

## Evidenzvorlage pro Test
- ID, relevante S-/T-IDs, Commit, Umgebung und Gerät/Browser/OS, reproduzierbarer Setup, tatsächliche Schritte, erwartetes und beobachtetes Ergebnis, Status, Screenshot/Log ohne sensible Daten, offene Abweichung.
- Automatisiert und manuell getrennt; nicht ausgeführt = nicht geprüft. Keine Testabnahme allein aus HTML-Mockups.

## Deterministische Testvektoren (technische Sollwerte)
- Team: [80,60,NULL,90,70] mit 20/20/20/20/20 → 75 %, fehlende Disziplin gekennzeichnet. [0,NULL,NULL,NULL,NULL] → 0 %, nicht —. Alle NULL → —.
- Spieler: Gewichte [20,10,30,5,35], Q=[80,60,NULL,90,70] → (1600+600+450+2450)/70 = 72,857… %. Gewichte sind reine Testfixture, keine Standardmatrix.
- Gepoolte Disziplin: Spiel A zwei Aktionen [100,100], Spiel B acht [0,…,0] → 20 %, nicht 50 %. Glättungsalgorithmus getrennt entscheiden.
- Annahme-Punktquote 6 gewonnene von 10 gegnerischen Aufschlägen → 60 %; Aufschlag-Punktquote 3 gewonnene von 8 eigenen → 37,5 %; Bilanz 9−9=0. Nenner null → —.
- Tracking: Punkt (x,y) in voller Feldnormierung [0,1] → (1−x,1−y) beim Seitenwechsel, Team-ID unverändert; zweifache Transformation ergibt Original. Auszonen erhalten, nicht in Infield-KPI.
- Persönlicher Index 84/75×100=112, Referenz 0/NULL → —. Keine Rundung vor Aggregation.


---

<!-- Modul: docs/16-DECISION-REGISTER.md -->

# Entscheidungsregister A–P

Aktiver Stand V2.0. Alle ursprünglichen IDs und Variantennummern sind erhalten; aktualisierte Texte kennzeichnen spätere visuelle Entscheidungen. Historische Originaltexte in `../history/Dokumentation_V1.0_HISTORISCH.zip`. Varianten sind historische Auswahlkennungen, keine Implementierungsparameter. K-Teilfunktionen und technische offene Punkte sind keine Implementierungsfreigabe. Ergänzende Bildschirmfreigaben und Änderungsregister: 17/18.

## A – Grunddesign

| ID | Variante | Entscheidung |
|---|---|---|
| A01 | 1 | Apple Liquid Glass |
| A02 | 3 | Sport Green: Grün, Schwarz, Weiß |
| A03 | 5 | Adaptiver Hintergrund; 16 V1.2 ergänzt optionale eigene Bilder und 3 fotografische Motive, Live neutral als Standard |
| A04 | 2 | Glass Cards |
| A05 | 3 | Kartenradius 12–16 px |
| A06 | 2 | Komfortable Informationsdichte |
| A07 | 1 | Apple-orientierte Typografie |
| A08 | 2 | Dark First; Hell und System verfügbar |

## B – Navigation

| ID | Variante | Entscheidung |
|---|---|---|
| B01 | 5 | Hybrid: Dashboard, Spielbetrieb, Analyse, Mannschaft, Mehr |
| B02 | 3 | Schwebende iPad-Symbolseitenleiste |
| B03 | 3 | Schwebende minimale iPhone-Bottom-Navigation mit Symbolen |
| B04 | 2 | Aktive Glaskapsel |
| B05 | 1 | Segmented Control |
| B06 | 2 | Apple Large Title |
| B07 | 2 | Floating Action Button |
| B08 | 3 | Live-Miniansicht außerhalb des Spiels |
| B09 | 1 | Vereins-/Mannschaftswechsel in Seitenleiste (iPhone gemäß M09) |
| B10 | 3 | Einstellungen im Profilmenü |

## C – Dashboard

| ID | Variante | Entscheidung |
|---|---|---|
| C01 | 2 | Bento Grid |
| C02 | 2 | Teamperformance als Ring |
| C03 | 2 | KPI mit Symbolen |
| C04 | 4 | Mehrlinien-Diagramm für fünf Disziplinen |
| C05 | 2 | Netzdiagramm mit Vergleich |
| C06 | 5 | Gemeinsamer Zeitraumfilter mit Vorlagen und freier Datum-/Spielauswahl |
| C07 | 3 | Erweiterte Spielkarten mit Performance und Satzverhältnis |
| C08 | 5 | Kontextabhängiger FAB |
| C09 | 5 | Vereinslogo, Mannschaft, Saison, Liga im Kopf |
| C10 | 5 | Kontextbezogene Kartenaktionen: KPI zu Analyse, Spiel zu Bericht |
| C11 | 4 | Layoutvorlagen |
| C12 | 3 | Adaptives iPhone-Dashboard: KPI zweispaltig, Diagramme einspaltig |

## D – Live-Spiel

| ID | Variante | Entscheidung |
|---|---|---|
| D01 | 2 | Ersetzt durch 04 V1.6: Rotations-Halbfeld links, vollständiges Trackingfeld rechts, Einzelspielerbewertung darunter |
| D02 | 3 | Wettkampfanzeige: Logos, große Punkte, Aufschlagindikator |
| D03 | 2 | Satzstand anzeigen |
| D04 | 2 | Sichtbare Plus-Buttons; Korrektur separat |
| D05 | 3 | Name, Spielposition und Rotationsposition |
| D06 | 1 | Ersetzt durch 04 V1.6: Einzelspielererfassung unter beiden Feldern |
| D07 | 4 | Farben und Symbole |
| D08 | 2 | Bewertungsfarben Rot bis Grün |
| D09 | 4 | 04 V1.4–V1.6: Starker Angriff initial, gewählte Technik bleibt aktiv (Lob/PowerTip/BlockOut) |
| D10 | 2 | Doppeltipp-Symbol |
| D11 | 2 | Impulsanimation bei Erfassung |
| D12 | 1 | Undo-Symbol dauerhaft sichtbar |
| D13 | 4 | Spielsteuerung sichtbar erreichbar; Floating-Menü als frühere Variante, finale Darstellung 04 V1.6 |
| D14 | 2 | Teamperformance live |
| D15 | 5 | Kompakte Erfasser-Profilkreise, Aufgaben/Sync-Details auf Abruf |
| D16 | 4 | iPhone Einzelspieler-Umschalter; Spielerauswahl gemäß M05 |
| D17 | 4 | Verbindungsstatus und Anzahl ausstehender Aktionen |
| D18 | Ergänzung | Großes horizontales Spielfeld |
| D19 | Ergänzung | Spieler direkt durch Antippen der Spielfeldmarker auswählen |
| D20 | Ergänzung | Neutral-Buttons in Aufschlag, Block, Annahme/Feldabwehr, Zuspiel; nicht Angriff |
| D21 | Ergänzung | Keine zusätzliche Spielernummernreihe unter dem Spielfeld |
| D22 | Ergänzung | Ausreichend große Touch-Flächen |
| D23 | Ergänzung | Synchronisierte Hervorhebung Feld und Einzelspielererfassung, keine Vollmatrix (04 V1.6) |

## E – Spielfeld & Rotation

| ID | Variante | Entscheidung |
|---|---|---|
| E01 | 4 | Vollständiges horizontales Spielfeld mit Auszonen |
| E02 | 1 | Oranges Spielfeld, blaue Außenzone |
| E03 | 4 | Erfasserperspektive; Startseite wählen, tatsächliche Seitenwechsel nachvollziehen |
| E04 | 5 | Name, Trikotnummer falls vorhanden und Rolle |
| E05 | 1 | Grüne Umrandung ausgewählter Spieler |
| E06 | 3 | Automatische Vorauswahl des Aufschlägers bei neuem eigenem Aufschlag |
| E07 | 1 | 04 V1.4: Grundrotation plus separate Annahmeformation; offizielle Rotation bleibt unverändert |
| E08 | 2 | 400 ms Gleitbewegung, abschaltbar (05 V1.2) |
| E09 | 5 | Rotation vor/zurück und Aufstellungseditor |
| E10 | 3 | Ausklappbare Ersatzbank |
| E11 | 2 | Feldspieler wählen, dann Ersatzspieler |
| E12 | 1 | Nur beteiligte Spieler beim Wechsel anzeigen; Regelprüfung bleibt |
| E13 | 1 | Separates Trackingfeld mit Schalter, unabhängig von Bewertung (04 V1.4) |
| E14 | 2 | Ersetzt 04 V1.5: alle Punkte des aktuellen Satzes, neuester hervorgehoben |
| E15 | 1 | Ersetzt 04 V1.4: Tracking unabhängig von Spielerwahl und Bewertung |
| E16 | 3 | Aufklappbares Spielfeld auf iPhone |

## F – Spielorganisation

| ID | Variante | Entscheidung |
|---|---|---|
| F01 | 2 | Zentriertes Glasfenster |
| F02 | 5 | Adaptive drei Einrichtungsschritte |
| F03 | 2 | Gegnersuchfeld |
| F04 | 2 | Regelvorlagen |
| F05 | 1 | Normale Einrichtung jedes weiteren Spiels |
| F06 | 2 | Spielerkarten zur Kaderauswahl |
| F07 | 1 | Startaufstellung; Drag-and-drop früherer Wunsch, Tausch durch Antippen zweier Spieler in 03/04/05 freigegeben |
| F08 | 1 | Zwei Auswahlfelder: Aufschlagrecht und Feldseite |
| F09 | 3 | Vollständige Zusammenfassung vor Spielbeginn |
| F10 | 1 | Direkte Auszeiterfassung |
| F11 | 4 | Taktikübersicht und Spielerleistung, aufwärtslaufende Stoppuhr (05 V1.2) |
| F12 | 3 | Spiel über Dashboard-Karte fortsetzen |
| F13 | 5 | Automatische Satzabschlussabfrage und manueller Abschluss |
| F14 | 3 | Aufstellungsdialog bei Satzwechsel |
| F15 | 2 | Vorherige Startaufstellung übernehmen |
| F16 | 4 | Spielerübersicht zwischen Sätzen |
| F17 | 5 | Automatische Spielabschlussabfrage und manueller Abschluss |
| F18 | 3 | Ergebnisübersicht nach Spielabschluss |
| F19 | 5 | Letzten Satz wieder öffnen; ältere Sätze gezielt korrigieren |
| F20 | 3 | Vorzeitig abschließen, als unvollständig archivieren |

## G – Analyse & Performance

| ID | Variante | Entscheidung |
|---|---|---|
| G01 | 1 | Bento Grid |
| G02 | 1 | Fachlich Team/Spieler; direkt erreichbare Analyse-Unterreiter auch Rotation/Aufstellung und Tracking (08/09) |
| G03 | 5 | Universeller Analyseumfang: Satz, Spiel, Turnier, Wettbewerb, Zeitraum |
| G04 | 4 | Performance-Dashboard: Gesamtwert und fünf Disziplinkarten |
| G05 | 5 | Disziplindetail: Verteilung, Leistung, Anzahl und Spielertabelle |
| G06 | 5 | Spielverlauf: Punkte, Differenz, Performance, Ereignisse |
| G07 | 2 | Farbliche Stärken-/Schwächenbewertung |
| G08 | 2 | Spielerkarten |
| G09 | 2 | Netzdiagramm mit Vergleich |
| G10 | 5 | Positionsabhängige Gewichte mit individueller Anpassung |
| G11 | 3 | Warnhinweis bei geringer Datenbasis |
| G12 | 2 | Überlagertes Netzdiagramm für zwei Vergleichsobjekte |
| G13 | 1 | Eigene bisherige Leistung als Standardreferenz |
| G14 | 4 | Rollierender Durchschnitt |
| G15 | 3 | Rotationsanalyse über Spielfeldansicht |
| G16 | 2 | Performance je Spielerkombination |
| G17 | 4 | Vorher-Nachher-Vergleich für Auszeiten und Wechsel |
| G18 | 3 | Ballwechselhistorie als Zeitleiste |
| G19 | 2 | Klassische Heatmap |
| G20 | 5 | Kombinierbare Filter nach Disziplin, Spieler, Bewertung und Angriffstechnik |
| G21 | 4 | 09 V1.1: kombiniert normiert oder getrennt je Satz; Auszonen in Analyse verborgen |
| G22 | 2 | Neutral zählt 50 % |
| G23 | 3 | Aktionsgewichtete Aggregation |
| G24 | 3 | Vorhandene Disziplinen neu gewichten |
| G25 | 4 | Persönliche Referenz; konkretisiert durch P05 |

## H – Turnierverwaltung

| ID | Variante | Entscheidung |
|---|---|---|
| H01 | 5 | Turnierkarten mit Spielen und Statistikzugriff |
| H02 | 2 | Turnier-Dashboard |
| H03 | 3 | Erweiterte Spielkarten mit Performance und Satzverhältnis |
| H04 | 5 | Adaptive Einrichtung |
| H05 | 1 | Freie Spielsammlung ohne feste Phasen |
| H06 | 3 | Turnierkader mit Spielauswahl |
| H07 | 4 | Turnierregeln vorbelegen, je Spiel änderbar |
| H08 | 1 | Plus-Button für neues Spiel |
| H09 | 2 | Gegnerliste, kein verbindlicher Spielplan |
| H10 | 1 | Nach Ergebnisübersicht zurück zum Turnier |
| H11 | 2 | Nächsten Gegner anzeigen |
| H12 | 4 | Entwicklungsorientierte Turnierleistung |
| H13 | 3 | Leistungsentwicklung einzelner Spieler |
| H14 | 2 | Gesamtperformancevergleich aller Spiele |
| H15 | 4 | Persönliche Referenz |
| H16 | 3 | Manueller Turnierabschluss mit Bestätigung (10 V1.0) |
| H17 | 2 | Turnier-Dashboard nach Abschluss |
| H18 | 5 | Team-, Einzelspielerberichte und freie Spielauswahl; Erstellung einzeln gemäß L17 |
| H19 | 1 | Gemeinsamer Verlauf auch bei mehrtägigen Turnieren |

## I – Archiv

| ID | Variante | Entscheidung |
|---|---|---|
| I01 | 4 | Wettbewerbsordner |
| I02 | 2 | Turnierordner |
| I03 | 4 | Ligaspiele wettbewerbsbezogen |
| I04 | 3 | Listenansicht |
| I05 | 5 | Vollständige Informationen: Gegner, Ergebnis, Datum, Performance, Wettbewerb, Ballkontakte, Satzdetails, Datenvollständigkeit |
| I06 | 5 | Erweiterte Suche, Filter, gespeicherte Suchanfragen |
| I07 | 5 | Kombinierbare Filter |
| I08 | 1 | Neueste zuerst |
| I09 | 3 | Vollständiger Spielbericht als Einstieg |
| I10 | 5 | Geschützter vollständiger Editor mit Änderungshistorie |
| I11 | 4 | Freie Zuordnung innerhalb des Vereins |
| I12 | 2 | Mehrfachauswahl für PDF-Export |
| I13 | 3 | Aktualisierung beim Archivzugriff |
| I14 | 1 | Historische Archivspiele nur online |
| I15 | 2 | Cloud-Statussymbol je Spiel |
| I16 | 4 | Automatische serverseitige Datensicherung |
| I17 | 5 | Ausblenden/Papierkorb, endgültige Löschung separat geschützt |
| I18 | 1 | Normale Ablage unvollständiger Spiele; Kennzeichnung nach F20 bleibt |
| I19 | 3 | Separater Altbestand |
| I20 | 1 | Automatische Speicherverwaltung |

## J – Spieler & Mannschaft

| ID | Variante | Entscheidung |
|---|---|---|
| J01 | 2 | Mannschaftskarten |
| J02 | 2 | Mannschafts-Dashboard |
| J03 | 4 | Sportliche Informationen inklusive Spielsystem und Leistungszielen |
| J04 | 4 | Saisonkarten |
| J05 | 3 | Erweiterte Spielerkarten |
| J06 | 1 | Initialen ohne Profilfoto |
| J07 | 1 | Alphabetische Sortierung |
| J08 | 2 | Positionskürzel |
| J09 | 4 | Spielerprofil als Bento Grid |
| J10 | 3 | Sportlerprofilkopf |
| J11 | 2 | Eine Haupt- und eine optionale Nebenposition |
| J12 | 3 | Mannschaftskarten mit Rolle und Nummer |
| J13 | 3 | Netzdiagramm als frühere Anforderung; 13 V1.0 Athletikprofil ohne Radar, Spieleranalyse 07 enthält Radar; zusätzliche Platzierung offen |
| J14 | 5 | Individuelle optionale Körpermessfelder |
| J15 | 5 | Vier Sprungtests mit passender zum Versuch gespeicherter Standreichhöhe, erreichter/berechneter Höhe und Datum (13 V1.0) |
| J16 | 3 | Sprungentwicklung im Liniendiagramm |
| J17 | 4 | Spielersilhouette für Reichhöhen |
| J18 | 4 | Testvorlagen |
| J19 | 5 | Kadergruppen und Aufstellungsvorlagen |
| J20 | 4 | Gastspieler ausschließlich im zugeordneten Turnier anzeigen |
| J21 | 1 | Manuelle Übernahme; neues Profil gemäß P11 |
| J22 | 5 | Adaptives Spielerformular |
| J23 | 1 | Manuelle Anlage, kein CSV-/Excel-Import |
| J24 | 1 | Nur Duplikatwarnung, keine Zusammenführung |
| J25 | 2 | Inaktiv setzen; historische Statistik erhalten |

## K – Training

| ID | Variante | Entscheidung |
|---|---|---|
| K01 | 2 | 14 V1.1: vollständige Übungsplanung, Bibliothek, Editor und Animationsphasen, keine Trainingsanalyse |
| K02 | 3 | Übungsorientierter Einstieg |
| K03 | 1 | Dokumentation; keine Trainingsanalyse |
| K04 | 4 | Technik, Taktik, Athletik, Trainingsspiele |
| K05 | 3 | Trainingsvorlagen |
| K06 | 3 | Zeitblöcke |
| K07 | 1 | Keine Anwesenheitserfassung |
| K08 | 1 | Keine Trainingszielvorgaben |
| K09 | 2 | Übungsbibliothek nach Disziplinen |
| K10 | 5 | Beschreibung, Spielfeldskizze und Animation auf Abruf (14 V1.1) |
| K11 | 5 | Eigene Übungen, Editor mit Laufwegen/Ballwegen und zeitlichen Phasen; Bewertung zurückgestellt (14 V1.1) |
| K12 | 1 | Erfolgreich/nicht erfolgreich; zurückgestellt aufgrund Ergänzung |
| K13 | Offen | Trainingsansicht mit Beschreibung, Animation und Stoppuhr freigegeben; keine Wiederholungs-/Leistungserfassung |
| K14 | 1 | Manuelle Wiederholungserfassung; zurückgestellt |
| K15 | 1 | Ein Erfasser; nur bei späterer Erfassung relevant |
| K16 | 1 | Nur Eingabe; zurückgestellt |
| K17 | 2 | Stoppuhr |
| K18 | 1 | Trainings- und Spielstatistik vollständig getrennt |
| K19 | Entfällt | Keine Trainingsentwicklungsauswertung |
| K20 | Entfällt | Kein Trainingsleistungsvergleich |
| K21 | 3 | Übungsempfehlungen für Team und Spieler auf Basis der Spielanalyse |
| K22 | 1 | Einfach speichern |
| K23 | 2 | Sprungkraft und Schnelligkeit als separate Athletiktests |
| K24 | 1 | Spielerweiser Testablauf |
| K25 | 4 | Bestwert und Durchschnitt |

## L – PDF & Export

| ID | Variante | Entscheidung |
|---|---|---|
| L01 | 3 | Sportmagazin-Stil |
| L02 | 5 | Farbmodus frei wählbar |
| L03 | 1 | A4 Hochformat |
| L04 | 1 | Minimalistischer Kopf: Titel und Datum |
| L05 | 2 | Standardbericht |
| L06 | 2 | Teamperformance auf erster Mannschaftsberichtsseite |
| L07 | 3 | Spielerkarten mit Leistungsprofil |
| L08 | 2 | Spielverlauf als taktische Auswertung |
| L09 | 1 | Kompakter einseitiger Einzelspiel-Spielerbericht |
| L10 | 2 | Eigene bisherige Leistung |
| L11 | 2 | Netzdiagramm |
| L12 | 3 | Passende Übungen empfehlen |
| L13 | 3 | Turnierleistungsentwicklung |
| L14 | 2 | Leistungsabschnitte je Spiel im Tagesbericht |
| L15 | 5 | Universelle Spiel-/Turnier-/Zeitraum-/Wettbewerbsauswahl |
| L16 | 2 | 15 V1.0: links Konfiguration, rechts A4-Vorschau, kompakte Dialoge für Teilen |
| L17 | 1 | Jeden Spielerbericht einzeln erzeugen |
| L18 | 5 | Download, System-Teilen, widerrufbare Online-Freigaben |
| L19 | 1 | Statische PDF-Ansicht im Browser ohne Spieleranmeldung |
| L20 | 1 | Keine dauerhafte PDF-Ablage, bei Bedarf neu erzeugen |
| L21 | 3 | Dateiname spielbezogen; P13 ergänzt persönliche und Mehrspielberichte |
| L22 | 2 | Aktualisierte Berichte ersetzen frühere Version im Abruf |

## M – Geräteoptimierung

| ID | Variante | Entscheidung |
|---|---|---|
| M01 | 2 | Ersetzt durch 04 V1.6: zwei Spielfelder oben, Einzelspielererfassung darunter |
| M02 | 4 | Kleine schwebende Live-Navigationssymbole |
| M03 | 1 | iPad Live nur im Querformat |
| M04 | 1 | Kompakte zentrierte Glasfenster |
| M05 | 1 | Spieler ausschließlich am Spielfeld auswählen (manuelle Wahl) |
| M06 | 4 | iPhone-Spielfeld klappt beim Scrollen ein |
| M07 | 1 | iPhone fünf Bewertungszeilen untereinander; iPad fünf Disziplingruppen nebeneinander (04 V1.6) |
| M08 | 5 | Punktestand live fixiert, außerhalb Mini-Anzeige |
| M09 | 2 | iPhone Mannschafts-/Vereinswechsel über Seitenkopf |
| M10 | 1 | iPhone Analysen einspaltig |
| M11 | 1 | Desktop dieselbe schwebende Seitenleiste wie iPad |
| M12 | 2 | Volle Bildschirmbreite am Desktop |
| M13 | 2 | iPad-Layout mit Mausoptimierung |
| M14 | 5 | Individuell konfigurierbare Tastaturkürzel |
| M15 | 2 | Standardgröße Bewertungsbuttons |
| M16 | 2 | Wichtige iPhone-Aktionen unten |
| M17 | 1 | Sofort erfassen, Undo bei Fehlern |
| M18 | 1 | Keine Vibration |
| M19 | 1 | Laufendes Spiel über Dashboard auf berechtigtem Gerät fortsetzen |
| M20 | 2 | Persönliche Einstellungen getrennt je Gerät |
| M21 | 4 | Installationsanleitung in Einstellungen |
| M22 | 2 | Nach App-Wechsel zum Dashboard; Spielzustand bleibt gespeichert |

## N – Einstellungen

| ID | Variante | Entscheidung |
|---|---|---|
| N01 | 1 | Gruppierte Apple-Einstellungslisten |
| N02 | 3 | Grundlegend/Erweitert trennen |
| N03 | 5 | Automatisch speichern mit Undo |
| N04 | 2 | Segmented Control Hell/Dunkel/System |
| N05 | 5 | Vereinsfarben/Paletten/HEX; 16 V1.2 zusätzlich Hintergrundbildverwaltung |
| N06 | 3 | Drei Intensitäten für Glas/Unschärfe |
| N07 | 2 | Persönliche Layoutvorlagen einschließlich Hintergrundbild (16 V1.2) |
| N08 | 2 | Deutsch/Englisch manuell umschalten |
| N09 | 3 | Vereins-Dashboard |
| N10 | 5 | Adaptive Vereinsanlage |
| N11 | 4 | Geräteautorisierung dauerhaft bis Widerruf |
| N12 | 4 | Geräteübersicht mit einzelnem Widerruf |
| N13 | 5 | Spielcode, QR-Code, Einladungslink |
| N14 | 4 | Beitritt zunächst schreibgeschützt, Erfassung separat freigeben |
| N15 | 4 | Einzelrechte Punkte/Statistik/Tracking, Punktestand exklusiv einem Gerät (17 V1.0) |
| N16 | 4 | Separates Live-Verwaltungsfenster |
| N17 | 5 | Haupt-Erfasser steuert, gezielte Freigaben möglich |
| N18 | 1 | Fest programmierte Bewertungsformeln |
| N19 | 3 | Positionsgewichte je Mannschaft; P04 ergänzt Spielerüberschreibung |
| N20 | 5 | Wählbare persönliche Vergleichsvorauswahl für Radar, Index bleibt eigene bisherige Saisonleistung (07/16) |
| N21 | 1 | Einheitlicher Mindestwert; P07 = 5 |
| N22 | 4 | Bei Formeländerung vor Neuberechnung historischer Daten entscheiden |
| N23 | 3 | Zentrale Berichtsfreigabeübersicht |
| N24 | 2 | App-Version und Verbindungsstatus |
| N25 | 3 | Alle persönlichen Einstellungen des Geräts zurücksetzen |
| N26 | 3 | Zentraler Hilfebereich |

## O – Feinschliff

| ID | Variante | Entscheidung |
|---|---|---|
| O01 | 5 | Dezente kontextabhängige Apple-Übergänge |
| O02 | 5 | Glasdialoge mit Federbewegung und dezenter Vergrößerung |
| O03 | 5 | Initiale Diagrammanimation und flüssige Updates |
| O04 | 4 | Nur Performance-Ringe/Balken animieren, Zahlen sofort |
| O05 | 4 | Dezenter Glanz-/Lichteffekt bei Antippen |
| O06 | 2 | Mittlere Symbolkonturstärke |
| O07 | 5 | Disziplinkürzel oder Piktogramme einstellbar |
| O08 | 2 | Logos mit einheitlichem rundem Hintergrund |
| O09 | 3 | Dialoghintergrund weichzeichnen |
| O10 | 2 | Kurze statische Logoanzeige während des Ladens; kein Introvideo |
| O11 | 2 | Text-Ladehinweis für Archiv/Analyse |
| O12 | 2 | Kurze Erfolgstextmeldung außerhalb Live |
| O13 | 2 | Kleine schwebende Fehlermeldung |
| O14 | 1 | Einfacher Keine-Daten-Text |
| O15 | 4 | Federnde Ausklappanimation |
| O16 | 2 | Live-Suche |
| O17 | 5 | Vollständige Namen im Profil, Kurzform live |
| O18 | 1 | Keine zusätzlichen Gesten außerhalb Live |
| O19 | 3 | Manueller Schalter reduzierte Animationen |
| O20 | 5 | Adaptiver Offlinebetrieb |
| O21 | 2 | Automatische Sync-Wiederholung |
| O22 | 5 | Abgestufte kritische Bestätigungen |
| O23 | 4 | Verlassen eines Einrichtungsdialogs immer bestätigen |
| O24 | 2 | Kleiner Versionshinweis |

## P – Konsolidierung

| ID | Variante | Entscheidung |
|---|---|---|
| P01 | 1 | Fehler 0, Schlecht 25, Neutral 50, Gut 75, Sehr gut 90, Maximum 100 Prozent |
| P02 | 1 | Bewertung und Spielpunkt vollständig getrennt |
| P03 | 4 | Individuelle Mannschaftsgewichte ohne vorgegebene Positionsmatrix |
| P04 | 2 | Mannschaftsstandard mit individueller Spielerüberschreibung |
| P05 | 3 | Persönlicher Leistungsindex; Referenz entspricht 100 |
| P06 | 4 | Bisherige Spiele der aktuellen Saison als Standardreferenz |
| P07 | 1 | 5 Aktionen je Disziplin als Mindestwert |
| P08 | 1 | Rollierender Durchschnitt über 3 Spiele |
| P09 | 1 | 3 Ballwechsel vor/nach Auszeit oder Wechsel |
| P10 | 2 | Hinweis neben Gesamtperformance bei fehlenden Disziplinen |
| P11 | 1 | Neues reguläres Profil, Gaststatistik bleibt getrennt |
| P12 | 2 | Turnierbericht: Übersicht plus Folgeseiten bei Platzbedarf |
| P13 | 3 | Dateinamen Datum, Mannschaft, Spieler beziehungsweise Turnier |



---

<!-- Modul: docs/17-IPAD-APPROVALS.md -->

# Visuelles Freigaberegister (iPad)

Stand 01.12.2026. **17/17 visuell freigegeben.** Einzelne Freigabeversionen unten. Keine technische Abnahme; iPhone-/Desktop-Detailentwürfe ausstehend. Die Freigabe gilt für Gestaltung und beschriebene Interaktionen, nicht für Demo-Werte, Bugs oder im Prototyp nicht realisierte technische Funktionen.

| ID | Oberfläche | Freigabe | Detail-Spezifikation |
|---|---|---|---|
| S01 | Dashboard | V1.1 ✓ | [S01](../screens/01-DASHBOARD.md) |
| S02 | Spielbetrieb | V1.1 ✓ | [S02](../screens/02-MATCH-HUB.md) |
| S03 | Spieleinrichtung | V1.0 ✓ | [S03](../screens/03-MATCH-SETUP.md) |
| S04 | Live-Spiel | V1.6 ✓ | [S04](../screens/04-LIVE-MATCH.md) |
| S05 | Auszeit & Satzwechsel | V1.2 ✓ | [S05](../screens/05-TIMEOUT-SET.md) |
| S06 | Teamanalyse | V1.0 ✓ | [S06](../screens/06-TEAM-ANALYTICS.md) |
| S07 | Spieleranalyse | V1.0 ✓ | [S07](../screens/07-PLAYER-ANALYTICS.md) |
| S08 | Rotations- & Aufstellungsanalyse | V1.2 ✓ | [S08](../screens/08-ROTATION-ANALYTICS.md) |
| S09 | Court-Tracking | V1.1 ✓ | [S09](../screens/09-COURT-ANALYTICS.md) |
| S10 | Turniere | V1.0 ✓ | [S10](../screens/10-TOURNAMENTS.md) |
| S11 | Archiv | V1.0 ✓ | [S11](../screens/11-ARCHIVE.md) |
| S12 | Mannschaftsverwaltung | V1.0 ✓ | [S12](../screens/12-TEAM-MANAGEMENT.md) |
| S13 | Spielerprofil & Athletik | V1.0 ✓ | [S13](../screens/13-ATHLETE-PROFILE.md) |
| S14 | Training | V1.1 ✓ | [S14](../screens/14-TRAINING.md) |
| S15 | PDF-Export | V1.0 ✓ | [S15](../screens/15-REPORTS.md) |
| S16 | Einstellungen | V1.2 ✓ | [S16](../screens/16-SETTINGS.md) |
| S17 | Vereins- & Erfasserverwaltung | V1.0 ✓ | [S17](../screens/17-CLUB-SCORERS.md) |


---

<!-- Modul: docs/18-CHANGELOG-RESOLUTIONS.md -->

# V2.0 – Änderungen, Vorrang und Abweichungen

**Regel:** Letzte ausdrückliche Entscheidung und letzte freigegebene Screen-Version ersetzen widersprechende ältere Vorgaben. Nicht gezeigte frühere Funktionen bleiben Anforderungen, sofern sie nicht ausdrücklich gestrichen wurden. Freigabe eines Demos legitimiert weder dessen Bugs noch simulierte Werte. Fachlich offene Punkte nicht durch Prototyp-Zufall entscheiden.

| Thema | Älterer Stand (historisch) | Aktiver Stand V2.0 |
|---|---|---|
| D01/D06/D23/M01 | 60:40 und Vollmatrix | S04 V1.6: zwei große Felder oben, ausgewählter Spieler unten, keine Nummernreihe |
| M07 | fünf Zeilen untereinander | iPhone weiterhin fünf Zeilen; iPad fünf Gruppen nebeneinander |
| E07/E08 | nur Grundrotation, kurze Animation | S04 getrennte taktische Annahmeformation; S05 400 ms, abschaltbar |
| E13–15 | Position vor Bewertung, nur letzter Punkt | unabhängig, alle Punkte des Satzes, neuester/fokussierter hervorgehoben |
| D09 | Sondertechnik als Einmalwahl | Auswahl bleibt aktiv |
| G21 | nur nach Satz getrennt | kombiniert normalisiert oder getrennt, auswärtige Punkte nur Analyse ausblenden |
| G15 | Side-Out/Breakpoint | Annahme-Punktquote/Aufschlag-Punktquote, Punktbilanz |
| G10/P03–04 | Gewichts-Fallback als Vorschlag | keine Beispielmatrix; konfigurieren, fehlend vorläufig kein individueller Wert |
| G14/P08 | vorgeschlagenes gepooltes 3-Spiel-Fenster | 3 Spiele bestätigt; Demo arithmetisch, genaue Glättungsdefinition offen |
| N20/P06 | wählbare Indexreferenz | Index eigene bisherige Saison; Radar-Vergleich frei (07/16) |
| H16 | manueller Abschluss noch offen | manuelle Bestätigung freigegeben S10 |
| K01/K10–16 | Grundgerüst, Live-Trainingsfunktion zurückgestellt | S14 Übungseditor, Zeitphasenanimation und Trainingsansicht mit Stoppuhr; keine Trainingsbewertung |
| L16/L17/P12 | kompakter Dialog, Bericht einzeln | S15 Konfiguration links/Vorschau rechts; Einzelspieler nacheinander, Mehrspiel möglich |
| A03/N05–07 | atmosphärischer Hintergrund, Palette | S16 drei realistische Bildmotive, eigener Import, Bildanpassung und lokale Vorlagen |
| N15/N17 | Funktionen einzeln | S17 exklusiver Punkteschreiber, Hauptsteuerung separat, Gast zunächst nur lesend |
| J23/24/P11 | ursprünglich vereinzelt CSV/Profilzusammenführung erwogen | keine CSV, nur Duplikatwarnung, Gastübernahme neues Profil |

## Nicht als neue Vorgaben übernehmen
- Demo-Score, Spieler-/Gegnernamen, Beispielgewichte, künstliche Tracks, Empfehlungen und Spielcodes sind fiktiv. Keine echte Rangliste oder Nutzerstatistik daraus.
- S04/05 Timer und Doppeltipp-/Hold-Demo sind keine fachlich vollständig geprüfte Engine. Reguläre Rotation/Wechsel und Folgekorrekturen noch prüfen.
- S08/S09 enthalten nicht alle Ereignis-/Verlaufsanalysen; fehlende Features nicht streichen.
- S12 ältere Saison teilweise editierbar, fehlende Nummern-/Vorlagenvalidierung: Demo-Einschränkung. Produktionsschutz definieren.
- S13 Silhouette vereinfacht, keine echte Körperformanalyse; mehrere Versuche/Speed-Messung nicht gezeigt.
- S14 separate Pfeil-Demo ist nicht ein vollständiger Animationseditor; Pfade und Bewegungsphasen gemäß S14.
- S15 HTML-Seiten keine PDF-Dateien, Links nur simuliert.
- S16 Foto-Mockup zeigt einzelne nicht vereinbarte Menüpunkte; keine neue Konten-/Mitteilungsfunktion daraus ableiten. Keine freigegebenen finalen Einzelbilder vorhanden.
- S17 Demo-Rollen und Geräte nicht echte Berechtigungen. Keine künstliche dauerhafte Limitierung auf vier autorisierte Vereinsgeräte; vier gilt für gleichzeitige Erfasser pro Spiel. Punkteschreiber darf in Demo deaktiviert werden; produktives Verhalten bei fehlendem Schreiber noch definieren.

## ID-Kompatibilität
A–P-IDs und ursprüngliche Varianten bleiben im aktiven Register erhalten. S01–S17 ergänzen die Freigabeversionen. T01–T27 sind die Nummerierung der Abschlusszusammenfassung V2.0; die alten zwölf T-IDs in der historischen ZIP sind nicht gleichbedeutend. Zuordnung: alt T01 → neu T22/T26/T19; alt T02 → T07; alt T03 → T08/T09; alt T04/05 → T09; alt T06 → T10/T16; alt T07 → T02/T05/T06/T13; alt T08 → T09/T11; alt T09 → T12/T03; alt T10 → T22/T18; alt T11 → T17; alt T12 → T20/T21/T23/T27. QA01–QA32 behalten ihre Kennungen, neue Tests werden angehängt.

## Referenzlage
S01/S02 vorhandene V1.1-Referenzen; S03 ältere Dateireferenz; S16 V1.1-Teilprototyp plus V1.2-Bildmockup. Andere letzte Inline-Entwürfe liegen hier nicht als eigenständige Dateien vor. S01–S17 wurden vollständig textlich spezifiziert; fehlende Originalbilder nicht nachträglich als freigegeben ausgeben. Pixelgenaue Prüfung ohne Originalreferenz ist nicht möglich. Das vollständige V1.0-ZIP ist zur Historie beigefügt und nicht mehr normativ.


---

<!-- Modul: docs/19-OPEN-TECHNICAL-REQUIREMENTS.md -->

# Offene technische Anforderungen V2.0

Stand 01.12.2026. **Alle Punkte sind offen bzw. erneut zu verifizieren**, nicht als erledigt bewertet. Prioritäten aus Abschlussübersicht: P0 zuverlässiger Spielbetrieb, P1 Funktionsumfang, P2 Feinschliff. Die Phase ist ein vorgeschlagener Klärungs-/Umsetzungszeitpunkt, kein eigenständiger Arbeitsauftrag. Entscheidungen mit fachlicher Auswirkung vor Implementierung bestätigen lassen.

| ID | Priorität | Phase | Thema |
|---|---|---|---|
| T01 | P0 | 01 | Testumgebung / bestehendes Grundgerüst |
| T02 | P0 | 01/05 | Geräteautorisierung |
| T03 | P0 | 01/03 | Vereinsisolation |
| T04 | P0 | 04 | Offline-Spielbetrieb |
| T05 | P0 | 05 | Mehrgeräte-Sync |
| T06 | P0 | 04/05 | Doppelaktionen und Score |
| T07 | P0 | 03/04 | Regelvorlagen |
| T08 | P0 | 04/06 | Doppeltipp und Korrektur |
| T09 | P0 | 06 | Statistikengine |
| T10 | P0 | 04/05 | Undo und Ereigniskorrektur |
| T11 | P0 | 07 | Cloudarchiv |
| T12 | P0 | 01/05/10 | Backups und Restore |
| T13 | P0 | 03/05 | Rollen und Zugriffsschutz |
| T14 | P1 | 07 | Historische Korrektur |
| T15 | P1 | 06 | Rotation und Aufstellung |
| T16 | P1 | 04/06 | Trackingkoordinaten |
| T17 | P1 | 08 | PDF-Renderer |
| T18 | P1 | 08 | Teilen und Berichtslinks |
| T19 | P1 | 02 | Hintergrundbilder |
| T20 | P1 | 09 | Übungsanimation |
| T21 | P1 | 09 | Athletiktests |
| T22 | P1 | 02/10 | Responsive Geräte |
| T23 | P1 | 06/09 | Empfehlungslogik |
| T24 | P2 | 02/10 | Englisch |
| T25 | P2 | 02/10 | Tastatursteuerung |
| T26 | P2 | 02/10 | Animationen und Leistung |
| T27 | P2 | 09 | Übungskatalog |

## T01 – Testumgebung / bestehendes Grundgerüst
**P0 · Phase 01 · offen**

Branch/PR/CI, Supabase-Testprojekt und getrennte Test-URL tatsächlich verifizieren; migrationssichere Testdaten, Umgebungsvariablen und getrennte Produktivkonfiguration.

**Abnahmeevidenz:** CI-Log, Commit, Test-URL und Isolation nachweisen; kein main-Merge.

**Tests:** QA01,QA12,QA32,QA47.

## T02 – Geräteautorisierung
**P0 · Phase 01/05 · offen**

Sicherer serverseitiger Gerätezugriff ohne klassische Anmeldung, Verwaltungsschlüssel-Verifikation, Rotation/Recovery, Token-Lebensdauer, Speicherung und Rate-Limits definieren.

**Abnahmeevidenz:** Unberechtigtes Gerät kann nicht lesen/schreiben; Einzelwiderruf, Recovery und Schlüsselwechsel testen.

**Tests:** QA14,QA33,QA34.

## T03 – Vereinsisolation
**P0 · Phase 01/03 · offen**

Alle Tabellen, Storage, Realtime, Serverfunktionen und Berichte auf Mandant/Spiel/Rolle beschränken; Datenschutz, Jugend-/Bilddaten und Löschung klären.

**Abnahmeevidenz:** Negativtests mit zwei Testvereinen, manipulierten IDs und direkten API-Anfragen.

**Tests:** QA14,QA38.

## T04 – Offline-Spielbetrieb
**P0 · Phase 04 · offen**

Aktive Spiel-, Satz-, Aufstellungs-, Tracking- und Aktionsdaten transaktional lokal sichern; Reload, PWA-Neustart, Netzverlust; Outbox und Status.

**Abnahmeevidenz:** Fünf-Satz-Spiel bei Netzverlust ohne verlorene Aktionen; nach Sync konsistent.

**Tests:** QA07,QA12,QA30.

## T05 – Mehrgeräte-Sync
**P0 · Phase 05 · offen**

Kanonische Ereignisreihenfolge, Serverversionen, deduplizierte Outbox, Retry/Ack, Konflikte bei Korrekturen und Reconnect; Offline-Rechtewechsel.

**Abnahmeevidenz:** 2–4 Clients, konkurrierende und verzögerte Zustellungen, kein stilles Verwerfen.

**Tests:** QA12,QA13,QA33,QA35.

## T06 – Doppelaktionen und Score
**P0 · Phase 04/05 · offen**

Exklusives Punkteschreiberrecht, atomare Übergabe; Idempotenz je Event-ID, fachliche Doppelstatistik/Tracking durch Aufgabenverteilung oder Klärungsprozess verhindern.

**Abnahmeevidenz:** Retry zählt einmal; parallele alte/neue Schreiberrechte verweigert; Doppeltipp ein Kontakt.

**Tests:** QA08,QA09,QA33,QA35.

## T07 – Regelvorlagen
**P0 · Phase 03/04 · offen**

Je Wettbewerb Satzanzahl/-ziele, Vorsprung, Aufschlag, Seitenwechsel, Wechsel-/Auszeitregeln, Mixed zwei Frauen, Libero und freies System fachlich prüfen.

**Abnahmeevidenz:** Gültige/unzulässige Starts, Wechsel, Satz-/Spielabschluss, Entscheidungssatz und Mixed testen.

**Tests:** QA06,QA07,QA36.

## T08 – Doppeltipp und Korrektur
**P0 · Phase 04/06 · offen**

Konkrete Zuordnung Maximum und geblockter Angriff, Zeitfenster, Halten Minus, Einzel-/Doppeltipp ohne doppelte Aktion, schnelle Spielerwechsel; Sonderfälle bestätigen.

**Abnahmeevidenz:** Alle gültigen Stufen und Timinggrenzen, Doppeltipp atomar, keine Punkte aus Qualität.

**Tests:** QA08,QA09,QA10.

## T09 – Statistikengine
**P0 · Phase 06 · offen**

Aktionsgewichtung, Null/fehlend, fehlende Gewichte, Gewichtsversion, Positionswechsel, Indexreferenz/Abdeckung, 3-Spiel-Glättung, Effizienz/Punktquote und unvollständige Spiele; Definitionen verbindlich klären.

**Abnahmeevidenz:** Deterministische Unit-Tests, identische Werte auf allen Screens/PDF, Versionswechsel nachvollziehbar.

**Tests:** QA15–19,QA37,QA40.

## T10 – Undo und Ereigniskorrektur
**P0 · Phase 04/05 · offen**

Zielereignis, Berechtigungen, globale vs. persönliche Undo-Reihenfolge, Folgekaskade bei früherem Punkt, Satz-/Spiel-Wiederöffnung und Mehrgeräte-Korrektur definieren.

**Abnahmeevidenz:** Undo von Aktion, Tracking, Punkt, Rotation/Wechsel/Satzabschluss; Historie und Wiederberechnung konsistent.

**Tests:** QA10,QA11,QA35,QA40.

## T11 – Cloudarchiv
**P0 · Phase 07 · offen**

Idempotente Archivierung, Aktualisierung bei Zugriff, Status unvollständig, Cloudstatus und Team/Saison/Turnier-Zuordnung; offline lokale Outbox erhalten.

**Abnahmeevidenz:** iPad-Spiel auf anderem autorisiertem Gerät vollständig öffnen; keine doppelte Archivierung.

**Tests:** QA21–23,QA41.

## T12 – Backups und Restore
**P0 · Phase 01/05/10 · offen**

Tarif, Intervall, Aufbewahrung, Zugriff auf Sicherungen, Wiederherstellungsverfahren und RPO/RTO vereinbaren; keine behauptete Sicherung ohne Beleg.

**Abnahmeevidenz:** Restore in getrennte Testumgebung protokollieren; Konsistenz und Isolation prüfen.

**Tests:** QA31,QA47.

## T13 – Rollen und Zugriffsschutz
**P0 · Phase 03/05 · offen**

Adminrecht vs. Spielrolle, Haupt-Erfasser, read-only Beitritt, Rechte Punkte/Statistik/Tracking, Hauptrollenübergabe/Entzug/Offline-Widerruf.

**Abnahmeevidenz:** Read-only/entzogene Rechte auch via direkte API unwirksam; alte bestätigte Aktionen bleiben.

**Tests:** QA13,QA14,QA33,QA34.

## T14 – Historische Korrektur
**P1 · Phase 07 · offen**

Geschützter vollständiger Ereigniseditor, Änderungsgrund/Audit, freie Neuzuordnung, Papierkorb/Restore/Endlöschung, Auswirkungen auf Referenz und Berichte.

**Abnahmeevidenz:** Änderung nachvollziehbar, Berichte neu, keine fremdvereinsübergreifende Zuordnung.

**Tests:** QA11,QA23,QA41.

## T15 – Rotation und Aufstellung
**P1 · Phase 06 · offen**

Vor-Ballwechsel-Position/Aufschlag/Rotation; relative Satzrotation, exakte 6er-Kombination, Qualität je Aufstellung, 3/3-Ereignisvergleich und Timeline.

**Abnahmeevidenz:** Definierte Rally-Folge mit Wechseln/Rotationen und Quoten-/Netto-Tests.

**Tests:** QA19,QA39.

## T16 – Trackingkoordinaten
**P1 · Phase 04/06 · offen**

Einheitliche Speicherung, Teamzuordnung unabhängig von Seite, Satzstartreferenz vs. Segment im fünften Satz, Netz-/Ausgrenzen, Zonen und Heatmap-Skala; optionale Verknüpfungen.

**Abnahmeevidenz:** Beide Seiten, 180°-Rotation, Entscheidungssatz, Auszonen nicht in Analyse, korrekte Zonen/Filter.

**Tests:** QA20,QA36,QA42.

## T17 – PDF-Renderer
**P1 · Phase 08 · offen**

Echte PDF-Ausgabe A4, Seitenumbrüche, Schriften, Diagramme, Farben, Dateinamen/Kollisionen; kein abgeschnittener Inhalt.

**Abnahmeevidenz:** Datei maschinell und visuell prüfen; Einzelspiel einseitig soweit möglich; Mehrspiel/Folgeseiten.

**Tests:** QA25,QA43.

## T18 – Teilen und Berichtslinks
**P1 · Phase 08 · offen**

Native Share-/Download-Fallbacks auf iOS; scoped Token, kein PIN/Login, unbefristet bis Widerruf, nicht indexierbar; kein unberechtigter Zugriff.

**Abnahmeevidenz:** Link ohne Login nur freigegebener Bericht, Korrektur aktualisiert, Widerruf sperrt; PDF-Kopie unverändert.

**Tests:** QA26,QA38,QA43.

## T19 – Hintergrundbilder
**P1 · Phase 02 · offen**

Drei separate lizenzierte/erzeugte realistische Assets, Import iOS inkl. Formatprüfung, lokale Komprimierung/Persistenz, Bildausschnitt, Kontrast und Bereichsauswahl.

**Abnahmeevidenz:** Offline nach Reload, Upload/Entfernen/Undo, Vorlagenreferenz und Reset; Live neutral.

**Tests:** QA01,QA29,QA44.

## T20 – Übungsanimation
**P1 · Phase 09 · offen**

Editierbares Objekt-/Phasenmodell, Bewegungsarten, Dauer, simultane Wege, Vorschau/Playback; Lösch-/Undo-Konsistenz.

**Abnahmeevidenz:** Mehrphasige Übung bearbeiten, speichern, laden und abspielen; Lauf-/Ballwege unterscheidbar.

**Tests:** QA27,QA45.

## T21 – Athletiktests
**P1 · Phase 09 · offen**

Testmethoden, passende Reichhöhen, Mehrfachversuche, Mittel-/Bestwert, Schnelligkeit, optionale Maße und Korrekturhistorie.

**Abnahmeevidenz:** Historische Sprunghöhen ändern sich nicht bei neuer Reichhöhe; Methoden getrennt.

**Tests:** QA28,QA46.

## T22 – Responsive Geräte
**P1 · Phase 02/10 · offen**

iPhone Hochformat, Desktop Maus/Tastatur, iPad reale Größen, Kontrast/Safe Areas, PWA-Lifecycle und Installations-/Share-Dialoge.

**Abnahmeevidenz:** Physische iPad/iPhone-Abnahme, Browser/Viewport-Tests; mobile Entwürfe separat freigeben.

**Tests:** QA03–05,QA30,QA48.

## T23 – Empfehlungslogik
**P1 · Phase 06/09 · offen**

Reale Disziplinwerte, Mindeststichprobe, Referenz und Positionsgewichtung, freigegebener Katalog; keine Diagnose aus niedrigem Score.

**Abnahmeevidenz:** Keine Vorschläge ohne Daten; nachvollziehbarer Bezug; identisch in Spieleransicht/PDF.

**Tests:** QA18,QA27,QA45.

## T24 – Englisch
**P2 · Phase 02/10 · offen**

Alle sichtbaren Texte, Datum/Zahlen und PDF lokalisieren, deutsche freigegebene Begriffe erhalten.

**Abnahmeevidenz:** Keine Mischsprache und vollständige Locale-Tests.

**Tests:** QA29.

## T25 – Tastatursteuerung
**P2 · Phase 02/10 · offen**

Individuelle Shortcuts, Kollisionsprüfung, kein Trigger in Eingabefeldern, Doppelklick-Äquivalent.

**Abnahmeevidenz:** Desktop und externe iPad-Tastatur testen.

**Tests:** QA05.

## T26 – Animationen und Leistung
**P2 · Phase 02/10 · offen**

400 ms Rotation ohne Erfassungsblockade, reduzierte Bewegung, performante Charts/Glas, reale Touch-Größen und Farbschwellen.

**Abnahmeevidenz:** Schnelle Eingaben, CPU/Memory/Render-Verhalten, kein Verlust von Aktionen; Kontrast.

**Tests:** QA01,QA03,QA08,QA48.

## T27 – Übungskatalog
**P2 · Phase 09 · offen**

Fachlich ausgearbeitete Übungen, Material/Teilnehmer/Dauer und realistische Lauf-/Ballabläufe; Qualität prüfen.

**Abnahmeevidenz:** Freigegebene Inhalte, Filter/Details, keine erfundenen Übungen als reale Freigabe.

**Tests:** QA27,QA45.


---

<!-- Modul: docs/20-CODEX-HANDOFF.md -->

# Codex – Übergabe- und Implementierungsregeln

Diese Datei ist eine Arbeitsanweisung für einen späteren **ausdrücklich erteilten** Entwicklungsauftrag. Die Erstellung dieses ZIP ist keine Erlaubnis, Code zu ändern, zu pushen oder zu veröffentlichen.

## Pflichtlektüre
`README.md`, `docs/17-IPAD-APPROVALS.md`, `docs/18-CHANGELOG-RESOLUTIONS.md`, `docs/19-OPEN-TECHNICAL-REQUIREMENTS.md`, betroffene Fachmodule und `screens/`, `docs/15-ACCEPTANCE-TESTS.md`. Das historische V1.0-ZIP ist ausschließlich Archiv.

## Startauftrag (nach Freigabe)
1. Repository `https://github.com/4mthvmpmtv-cloud/Volleyball-Performance` lesen; Branches/PR/CI, README/AGENTS, bestehende Migrationen, Env-Konventionen, Test-Deployment prüfen. Keine Zugangsdaten aus früherem Chat verwenden. Befund mit Commit-IDs und Teststatus dokumentieren.
2. V2.0-Dokumentation als neue kanonische Referenz in vorhandene Doku einordnen; keine existierenden Projektdateien ungeprüft überschreiben. Widersprüche anhand 18 lösen, nicht nach Geschmack. Fehlende Original-Screenshots dokumentieren.
3. Phase 01 zuerst abschließen oder tatsächliche Abnahme nachweisen. Nur beauftragte Phase durchführen; keine Neuanlage bereits funktionierender Architektur. Offene fachliche Entscheidungen Txx vor abhängiger Implementierung bestätigen lassen.
4. Feature-Branch und PR nach develop, getrennte Testumgebung. Keine Änderungen an main oder produktiver Datenbank, kein Produktivdeploy ohne ausdrückliche Freigabe. Secrets nicht im Repo oder Client, keine echten Spieler-/Vereinsdaten in Tests.
5. Gemeinsame Komponenten/Design-Tokens, einheitliche Domain- und Berechnungsbibliothek, kein duplizierter Statistikcode. Barrierearme semantische Controls; keine Fake-Funktionen. Keine Festlegung von unbekannten Regel-/Formelparametern aus Beispielcode. Fehlende Daten explizit anzeigen.
6. Lint, Typprüfung, Unit/Integration/Build/E2E/Audit; reale iPad/iPhone-Prüfungen als manuelle Gates. CI allein ist keine Geräteabnahme. Fehler nicht verstecken. Versions-/Migrationstests und sichere negative Zugriffstests.

## Empfohlene technische Modulgrenzen (keine erzwungenen Pfade)
- UI: AppShell, Navigation, GlassCard, GlassDialog, Scoreboard, Court, PlayerMarker, RatingControl, charts, report preview, settings.
- Domain: club/team/season/player, match/sets/rules, event reducer/rotation/undo, tracking, statistics, tournament/archive, athletics, training/animation, reports, authorization/sync.
- Infrastructure: IndexedDB transactions/outbox, Supabase API + RLS, auth tokens, server validation, realtime, migrations, storage, deployment.
- Tests: deterministische Fixtures, domain unit, sync/permissions integration, E2E; keine produktive Daten.

## Phasenbericht (verpflichtend)
- Phase / Auftrag / Branch / Commit / PR / Test-URL (nur falls verifiziert)
- umgesetzte Sxx/Fach-IDs/Txx; geänderte Dateien; Entscheidungen und Abweichungen mit Begründung
- QAxx: bestanden / fehlgeschlagen / nicht geprüft, genaue Ausführung/Evidenz
- offene Blocker, Sicherheitsrisiken, technische Schuld, manuelle Geräteprüfung
- nächste Entscheidung/Freigabe benötigt; keine automatische Übernahme nach main.

## Stop-Kriterien
Fehlende Rechte oder Testumgebung, unklare Fachregel mit Einfluss auf Spielpunkte/Statistiken, Datenverlust, unzureichende Isolation, rote Pflicht-CI, nicht durchführbare Pflichtprüfung oder wesentliche Abweichung von freigegebenem Screen: als Blocker ausweisen. Keine Produktivfreigabe vortäuschen. Technische Möglichkeiten anbieten, aber nicht ohne Zustimmung eine neue Fachregel erfinden.


---

<!-- Modul: docs/21-DATA-CONTRACTS.md -->

# Datenverträge und Invarianten – technischer Entwurf

**Status:** Vorschlag zur Umsetzung, keine abgenommene Datenbankmigration. Bestehendes Schema der Phase 01 prüfen und kompatibel erweitern; keine doppelte Quelle der Wahrheit.

| Objekt | Mindestinformationen / Invarianten |
|---|---|
| Verein / Gerät | eindeutige ID, Vereinskontext, Status, sichere widerrufbare Autorisierung; keine Klartext-Verwaltungsschlüssel |
| Mannschaft / Saison / Spieler | stabile Identität je Verein; Mitgliedschaft Team/Saison, Haupt-/Nebenposition, optionale Nummer, aktiv/inaktiv, Historie |
| Regelvorlage | versionierte Wettbewerbsvorgaben, Sieg-/Satzregeln, Seitenwechsel, Wechsel, Auszeit und Mixed-/Libero-Regeln |
| Spiel / Satz | ID, Verein/Team/Saison/Wettbewerb/Gegner/Turnier, Regelversion, Status, Startaufstellung, Aufschlagrecht, Seite, Ergebnis; Status unvollständig separat |
| Ballwechsel | tatsächlicher Punktgewinner, Aufschlagseite vor Punkt, Vor-Ballwechsel-Rotation und 6er-Aufstellung, Satz, Reihenfolge; nicht aus Aktionsqualität ableiten |
| Bewertung | Event-ID, Spieler-ID, Disziplin, Qualitätstyp/Wert, ggf. Angriffstechnik, Satz und optional eindeutiger Ballwechselbezug, Formelversion; kein automatischer Punkt |
| Track | eigenständige Event-ID, Satz, Koordinaten, physische Orientierung/Team-ID, Reihenfolge, optional eindeutiger Ereignisbezug; außerhalb separat erkennbar |
| Ereignisse / Korrektur | ID, Autorgerät, Zeit/Serverreihenfolge, Typ und Bezug, vorher/nachher oder deterministischer Reducer, Undo-/Korrekturreferenz, Grund; Audit erhalten |
| Gewichtung | Team/Position, optional individuelle Mitgliedschaftsüberschreibung, Gültigkeits-/Versionsbezug, Summe 100; keine künstlichen Defaults |
| Turnier | freie Spielsammlung, Zeitraum, Kader, Gegnerliste, Regelvorlage, Status; keine erzwungene Turnierphase |
| Athletik | Spieler-ID, Test-/Methodenversion, Datum, passende Standreichhöhe als Snapshot, erreichte Höhe, Versuch(e), Best-/Mittelwert, optionale Körperdaten |
| Übung | ID/Name/Kategorie/Material/Dauer/Beschreibung, statische Startobjekte mit stabilen IDs, Bewegungsphasen geordnet, je Phase Dauer/Name und Zielposition je bewegtem Objekt |
| Trainingsvorlage | Name, geordnete Übungsreferenzen und Zeitblöcke; Umgang mit später geänderter Übung definieren; keine Leistungsdaten |
| Berichtsfreigabe | Token serverseitig geschützt, Scope Verein/Team/Spielauswahl/ggf. Spieler, Design, Erzeugungs-/Datenstand, Widerruf; kein Zugriff über Scope hinaus |
| Gerätepräferenzen | lokal: Darstellung, Palette, Layout, Bildreferenz, Blur/Dim/Ausschnitt, Vergleichsvorauswahl, Sprache, Kürzel, Animation, PDF-Modus; nicht gemeinsame Regeln |

## Ereignis- und Sync-Vorschlag
Lokal atomar Rohereignis und Outbox speichern; eindeutige ID zur Idempotenz. Server prüft Gerät, Verein, laufendes Spiel, konkrete Schreibberechtigung, Version und Domänenregeln; akzeptiert oder weist nachvollziehbar zurück. Ack markiert synchronisiert, Retry identische ID. Realtime verteilt autoritative Zustände; Konflikte nicht durch blindes last-write-wins bei Spielpunkten lösen. Widerruf kann offline nicht sofort erkannt werden; serverseitig nicht autorisierte Rückübertragung ablehnen und sichtbar behandeln. Genaue Merge-/Undo-/Handover-Semantik vor Implementierung freigeben (T05/T06/T10/T13).

## Rechenvertrag
Alle Aggregate aus gültigen, nicht widerrufenen Rohereignissen und identischer Formel-/Gewichtsversion; null von 0 unterscheiden, keine Rundung vor Aggregation, Anzeigepräzision offen. Gemeinsame Scopes und Filternormalisierung. Fehlende Datensätze nicht interpolieren. Heatmap aus realen Tracks, Teamfarbe separat von Qualität. Spiel- und Trainingsstatistik strikt getrennt. Siehe 06/07.

## Datenschutz und Betriebsgrenzen
Keine realen Spieler-/Jugenddaten, privaten Fotos oder Schlüssel in GitHub/öffentlichen Logs. Storage- und Realtime-Rechte ebenso prüfen wie SQL/API. Lokale Daten begrenzen, ausstehende Aktionen niemals durch Bereinigung verlieren. Verantwortlichkeiten, Einwilligung bzw. geeignete Rechtsgrundlage, Aufbewahrung/Löschung, Zugriffs- und Wiederherstellungskonzept vor Produktivbetrieb klären. Keine Aussage über rechtliche Konformität ohne entsprechende Prüfung.


---

<!-- Modul: screens/01-DASHBOARD.md -->

# 01 – Dashboard · V1.1

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** A–C, O, M; DA01–06. Fachmodule: 01,02,06,07 (Dateinummern in `../docs/`).

## Layout
Schwebende fünfteilige Symbolnavigation links, Kopf mit Vereinslogo, Mannschaft, Saison, Liga und gemeinsamem Zeitraumfilter. Bento-Raster mit Teamperformance-Ring, Siegquote, Spielanzahl und erfassten Ballkontakten; Mehrlinien-Leistungsentwicklung (fünf Disziplinen), Netzdiagramm/Mannschaftsleistung, letzte Spiele und Schnellstart. Layout V1.1 beibehalten, neutrale Graphit-Glasflächen, stärkere transparente Navigation und atmosphärische Tiefe. Keine unnötigen zusätzlichen Karten.

## Verhalten und Interaktionen
Zeitraum: letzte Spiele, Saison, Spiel/Satz, Turnier/Wettbewerb und freie Auswahl, soweit zum Modul passend. Karten führen zur passenden Analyse, letzte Spiele zum Bericht, laufendes Spiel direkt fortsetzen. Mannschafts-/Vereinskontext sichtbar. Persönliche Layoutvorlagen. Teamperformance aus der gemeinsamen Engine, keine eigenständige Formel.

## Fehler-, Leer- und Randzustände
Kein Spiel: sinnvoller leerer Zustand und Schnellstart; fehlende Disziplinen/kleine Stichprobe kennzeichnen. Online-Archiv nicht verfügbar: Status statt falscher 0. Kein Live-Punktestand innerhalb normaler Diagramme, nur globale Miniansicht bei laufendem Spiel.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Exakte Farb-/Glas-Tokens, flexible Rastergrenzen, Touch-Kontrast; historische PNG/HTML-Referenz in references/01-dashboard. iPhone-Detailentwurf ausstehend.


---

<!-- Modul: screens/02-MATCH-HUB.md -->

# 02 – Spielbetrieb · V1.1

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** B, F, H; SB01–06. Fachmodule: 02,04,09 (Dateinummern in `../docs/`).

## Layout
Obere Zeile ca. 70:30: laufendes Spiel prominent links, ergänzende Information rechts; darunter Turniere und letzte Spiele. Ein zentraler Startbutton statt mehrerer konkurrierender Schnellstartbuttons. Unterreiter wie freigegebene V1.1-Referenz.

## Verhalten und Interaktionen
Startbutton öffnet Auswahl Liga/Einzelspiel/Turnier. Laufendes Spiel direkt öffnen; Turnierkarte öffnet 10. Letztes Spiel in Bericht/Analyse. Keine Duplizierung laufender Spiele durch mehrfaches Antippen.

## Fehler-, Leer- und Randzustände
Kein laufendes Spiel: klarer Startzustand. Beim Offline-Start nur zulässige lokale Daten nutzen. Fehlende Gegner-/Kaderdaten nicht erfinden.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Zuordnung neuer Liga-/Turnierspiele über 03, konkrete PWA-Lifecycle- und Parallelspielregeln prüfen. Referenz in references/02-match-hub.


---

<!-- Modul: screens/03-MATCH-SETUP.md -->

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


---

<!-- Modul: screens/04-LIVE-MATCH.md -->

# 04 – Live-Spiel · V1.6

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** D, E, M, P01–02; LS-Revisionen. Fachmodule: 04,05,06,12 (Dateinummern in `../docs/`).

## Layout
Vollbild quer, Wettkampfanzeige oben mit Logos, großem Punktestand, Satzstand und Aufschlag. Mittig eigenes Rotations-Halbfeld links und deutlich größeres vollständiges Trackingfeld rechts (ca. 1:1,94). Unter beiden Feldern Bewertung eines ausgewählten Spielers: fünf Gruppen Aufschlag→Block→Annahme/Abwehr→Zuspiel→Angriff nebeneinander, schlechteste links. Keine Matrix/Nummernreihe. Permanente Undo-Schaltfläche, Spielsteuerung, Teamperformance, Verbindungs-/Erfasserstatus. Live neutral und kontrastreich.

## Verhalten und Interaktionen
Spieler direkt im Rotationsfeld wählen; Marker Name/Kürzel/Nummer wenn vorhanden/Position. Autoauswahl des Aufschlägers bei neuem eigenem Aufschlag. Plus-Buttons und separate Korrektur; Punkte unabhängig von Qualität. Rotationseditor mit Grundrotation und getrennter Annahmeformation, Tausch durch zwei Taps, Rotation vor/zurück, sechs verschiedene Spieler. Wechsel über Bank mit Regelprüfung. Tracking separat, jeder Tap unmittelbar ein Punkt unabhängig von Bewertung; alle Punkte des Satzes sichtbar, neuester/fokussierter hervorgehoben. Teamfarben rot eigene/grün gegnerische Hälfte; bei Seitenwechsel gemeinsam 180° drehen. Angriffstechnik bleibt gewählt. Satzwechsel löscht nur aktuelle Ansicht, nicht historische Rohdaten.

## Fehler-, Leer- und Randzustände
Kein ausgewählter Spieler: keine versehentliche Bewertung, Tracking weiterhin möglich. Offline lokale Speicherung, ausstehende Aktionen sichtbar. Keine doppelten Punkte durch Doppeltipp/Retry; keine regelwidrigen Wechsel. Undo sichtbar und korrekt, auch Tracking. Rechteentzug und Konflikt klar anzeigen.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Exakte Doppeltipp-/Haltedauer, Mapping geblockter Angriff, Mehrgeräte-Undo und Rollback, freie Annahmeformationsspeicherung sowie Grenzfälle von Koordinaten offen. 1194×834 und 1024×768 Referenzformate; reale Mindest-Touch-Größe prüfen. Kein Prototyp-Ereignis als Produktivdaten übernehmen.


---

<!-- Modul: screens/05-TIMEOUT-SET.md -->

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


---

<!-- Modul: screens/06-TEAM-ANALYTICS.md -->

# 06 – Teamanalyse · V1.0

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** G, C, P; 06 V1.0. Fachmodule: 06,07 (Dateinummern in `../docs/`).

## Layout
Sechs KPI-Karten oben: Teamring und fünf Disziplinen (Qualität, Anzahl, Delta). Mitte Netzdiagramm und Mehrlinienverlauf ca. 1:1,66. Unten alphabetische Spielertabelle und Spielübersicht. Gemeinsame Filter und Vergleich. Kein Live-Punktestand in Analyseinhalt.

## Verhalten und Interaktionen
Scope Satz/Spiel/letzte 3/Saison/Turnier/Wettbewerb/freier Zeitraum. Referenz frühere nicht ausgewertete Spiele, anderes Spiel oder kein Vergleich. Drilldown pro Disziplin mit Verteilung, Kontakten und Spielerübersicht; Linien umschalten; Spielkarte öffnet Satz-/Ballwechselverlauf. Teamwert fünf gleichgewichtete Disziplinen, verfügbare neu normieren.

## Fehler-, Leer- und Randzustände
Nullaktionen — statt 0; 1–4 gültige Aktionen mit Warnung; fehlende Disziplinen am Gesamtwert kennzeichnen. Referenz ohne Daten keine erfundene Differenz. Keine abweichenden Dashboard-/PDF-Werte.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Glättungsdefinition und historische Formel-/Gewichtsversionen klären. Der Prototyp war synthetisch und zeigte nicht alle Ballwechsel-Auswertungen.


---

<!-- Modul: screens/07-PLAYER-ANALYTICS.md -->

# 07 – Spieleranalyse · V1.0

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** G10–14, G25, P03–08, N20. Fachmodule: 06,07,08 (Dateinummern in `../docs/`).

## Layout
Kompakter Spielerwechsel und Filter oben; vier Hero-Karten Spieler, absolute Performance, persönlicher Index, Kontakte/Spiele. Fünf Disziplinkarten (Qualität, Anzahl, Gewicht, Vergleich). Überlagertes Radar und Trend, unten Spielhistorie und Trainingstipps.

## Verhalten und Interaktionen
Vergleich eigene frühere Saison, Mannschaft, gleiche Hauptposition, anderer Spieler oder keiner; eigener Index unabhängig vom Radar-Vergleich. Gewichte aus Mannschaft/individueller Überschreibung; keine Beispielmatrix. Einzelspiel Trend nach Satz, Mehrspiel nach Spiel; Detailkarten Verteilung und Angriffstechnik. Spielhistorie öffnet Detail/Satzfilter. Übungsempfehlung aus belastbarer niedriger Disziplinqualität, keine Technikdiagnose.

## Fehler-, Leer- und Randzustände
Index bei Referenz 0/fehlend —. Nicht konfigurierte Gewichte vorläufig —. Kleine Stichprobe und unterschiedliche Disziplinabdeckung kennzeichnen; gewählte Referenz ohne Daten anzeigen.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Gewichtshistorie, Referenzbasis, Vergleichbarkeit bei fehlenden Disziplinen und rollierende Mittelwerte offen. Prototyp-Beispielgewichte sind niemals Defaults.


---

<!-- Modul: screens/08-ROTATION-ANALYTICS.md -->

# 08 – Rotations- & Aufstellungsanalyse · V1.2

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** G15–18, P09; RA01–08. Fachmodule: 05,06,07 (Dateinummern in `../docs/`).

## Layout
Analyse-Unterreiter Rotation und Aufstellung. Vier KPI, sechs Karten R1–R6 im 3×2 Raster und rechtes Detail mit Rotationsfeld, Quoten und Bilanz. Zwei Quotendiagramme unten, Satz-/Spieltabelle. Aufstellungskombinationen separat listen und auswählen.

## Verhalten und Interaktionen
R1 ist Satzstart, relative Reihenfolge zyklisch; tatsächliche Vor-Ballwechsel-Aufstellung speichern. Referenzsatz für schematisches Rotationsfeld auswählbar und kennzeichnen. Aufstellung = exakt gleiche sechs IDs, unabhängig ihrer Position. Annahme-Punktquote und Aufschlag-Punktquote inkl. Aufschlagfehler, Punktbilanz gewonnen−verloren. Keine englischen Side-Out-/BreakPoint-Bezeichnungen. Vor-/Nach-Auszeit/Wechsel (3 Ballwechsel) und Ballwechselhistorie bleiben Anforderungen.

## Fehler-, Leer- und Randzustände
Nenner 0 —; wenig Daten warnen. Referenzaufstellung ist nicht die gleiche Besetzung aller aggregierten Rotationen. Keine kausale Behauptung über Auszeit/Wechsel. Kein fiktiver Spielerverlauf.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Performance je Aufstellung, Ereignisvergleich und Timeline nicht vollständig umgesetzt; Referenz bei unvollständiger Ereignishistorie und Vergleich mehrerer Kombinationen ausarbeiten.


---

<!-- Modul: screens/09-COURT-ANALYTICS.md -->

# 09 – Court-Tracking · V1.1

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** G19–21, E03, 04 V1.6; CT01–08. Fachmodule: 05,07 (Dateinummern in `../docs/`).

## Layout
KPI Gesamt/Infield eigene/Gegner/Spiele; links großes vollständiges Feld, rechts 6 Zonen pro Hälfte und Detail. Umschaltung Punkte (Standard), Heatmap, Zonen; eigene/Gegner/beide. Unten Satztabelle oder Mini-Heatmaps, räumliche Zusammenfassung. Eigene Hälfte rot, Gegner grün.

## Verhalten und Interaktionen
Kombiniert alle gewählten Sätze in einheitliche Perspektive, 180° Seitenwechsel normalisieren; getrennte Ansicht je Satz in Startperspektive, ausgewählter Satz steuert Detail. Zonen 18×9, je Hälfte 6 Zonen (Angriffslinie und Drittel); Feldseiten und Teamfarben stabil. Auszonen in sämtlichen sichtbaren Statistiken ausschließen, Rohdaten erhalten. Zonenwahl hebt hervor, löscht keine Daten. Bei nur einer Hälfte Anzeige filtern, globale KPIs klar beschriften. Heatmaps vergleichbarer separater Sätze gleiche Skala als Vorschlag.

## Fehler-, Leer- und Randzustände
Keine Tracks → keine Heatmap. Netzlinien/Grenzen nach konsistenter Konvention; keine Rückschlüsse auf Angriffstechnik ohne verknüpfte Ereignisse. Keine gemischten Koordinatensysteme.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
5. Satz mit Seitenwechsel, Referenzorientierung/Segmente, Dichtekernel, Normalisierung und Zonen-Grenzen; exakte Optionen noch testen. Prototyp-Dichte nur Demo.


---

<!-- Modul: screens/10-TOURNAMENTS.md -->

# 10 – Turniere · V1.0

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** H01–19, F, P12. Fachmodule: 04,06,09,11 (Dateinummern in `../docs/`).

## Layout
Turnierliste und Detail-Dashboard. KPI Performance/Spiele/Siegquote/Satzverhältnis. Links erweiterte Spielkarten, rechts nächster Gegner und Kader, unten Team-/Spielerentwicklung. Ein Button für neues Spiel, Bericht und Abschluss.

## Verhalten und Interaktionen
Freie Sammlung ohne verpflichtenden Spielplan, mehrere Tage. Name/Zeitraum/Regelvorlage, Turnierkader; pro Spiel Kader und Regeln ändern. Gegnerliste ohne feste Reihenfolge. Normale dreistufige Einrichtung. Nach Spielabschluss zurück. Manueller Turnierabschluss mit Bestätigung, nicht bei laufendem Spiel. Team- und Einzelspielerberichte, freie Spielauswahl.

## Fehler-, Leer- und Randzustände
Kein Kader/keine Spiele sinnvoller Leerzustand; aktive Spiele nicht stillschweigend beenden; keine automatische Finalisierung aus Gegnerliste. Unvollständige Spiele sichtbar.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Statistik unvollständiger Spiele, Gastspielertrennung, echte Spielerentwicklung und Tagesreferenz; alle aus Rohdaten statt Demo-Perturbation.


---

<!-- Modul: screens/11-ARCHIVE.md -->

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


---

<!-- Modul: screens/12-TEAM-MANAGEMENT.md -->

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


---

<!-- Modul: screens/13-ATHLETE-PROFILE.md -->

# 13 – Spielerprofil & Athletik · V1.0

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** J09–18, K23–25; AT01–08. Fachmodule: 08,10 (Dateinummern in `../docs/`).

## Layout
Athletenkopf mit Foto/Initialen, Name, Position(en), Teams; Körpergröße, Gewicht und Standreichhöhe als eigene Kennzahlen. Vier Testkarten mit Bestwert, erreichter Höhe, letzter Messung und Delta. Links Silhouette mit Höhenmaßen, rechts gemeinsames Trenddiagramm. Unten Messhistorie und Bestwerte.

## Verhalten und Interaktionen
Spieler wechseln, Test auswählen, neue Messung per Glasdialog. Stand/Block/Zwei-Schritt/Angriff, Datum, erreichte Höhe, passende ein-/beidarmige Standreichhöhe zum Messzeitpunkt speichern; Sprunghöhe Differenz. Körperdaten optional, Historie erhalten. Trend alle/einzelne Tests, Sprung-/Reichhöhe. Bestwert und Messdetail; Messkorrektur nachvollziehbar. Separat von Spielperformance.

## Fehler-, Leer- und Randzustände
Keine Messung — statt erfundenem Wert. Erreichte Höhe ≥ Basis, gültiges Datum und Werte, keine nachträgliche Neuberechnung mit späterer Körpergröße. Vergleich nur gleiche Testart/Methode.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Fachliche Protokolle, mehrere Versuche/Mittelwert, Schnelligkeitstests, optionale weitere Maße, Fotofunktion und historisch korrekte Silhouette (aktuelle vs. historische Referenz).


---

<!-- Modul: screens/14-TRAINING.md -->

# 14 – Training · V1.1

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** K, TR01–08 + Animation. Fachmodule: 10,07 (Dateinummern in `../docs/`).

## Layout
Bibliothek links in Karten, Trainingsplanung rechts. Reiter Bibliothek/Planung/Empfehlungen, Zeitblöcke und benannte Vorlagen. Übungskarten Skizze, Disziplin, Dauer, Spielerzahl. Editor mit Aufbau, Bewegungsphasen und Vorschau; Laufwege gelb gestrichelt, Ballwege blau durchgezogen.

## Verhalten und Interaktionen
Eigene Übung erstellen, Material/Beschreibung, Spieler/Ball/Markierung platzieren. Bewegung per Objekt und Ziel; Phasen mit Name/Dauer, mehrere Bewegungen gleichzeitig, sequenziell abspielen. Pause/Neustart/Phasenwahl/0,5×/1×/2×, als Bewegungsdaten speichern. Plan zusammenstellen, Dauer/Reihenfolge ändern, Vorlage laden/speichern. Team-/Spielerempfehlungen umschalten. Trainingsansicht mit Beschreibung, Feld, Stoppuhr und Animation auf Abruf. Keine Trainingsbewertung.

## Fehler-, Leer- und Randzustände
Keine Daten keine Empfehlung, keine falsche Ursachenanalyse; leere Animation statische Skizze, ungültige Phasen/Dauern verhindern. Keine Trainingskontakte in Spielstatistik.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Katalog, Empfehlungszuordnung, echte Speicherung, UX bei Löschen/Ändern von Vorlagen, Kurven/3D/Loop nicht als Pflicht. iPad-Test der Editor-Touchziele.


---

<!-- Modul: screens/15-REPORTS.md -->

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


---

<!-- Modul: screens/16-SETTINGS.md -->

# 16 – Einstellungen · V1.2

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** N, O, M20–22, ES01–10; Hintergrundbildrevision. Fachmodule: 01,03,13 (Dateinummern in `../docs/`).

## Layout
Apple-typische linke Kategorienliste, gruppierte Einstellungen rechts, Live-Vorschau für Gestaltung. Allgemein/Erscheinungsbild/Hintergrundbilder/Layout & Bedienung/Live/Analyse/Berichte/Sync/Hilfe/Erweitert. Drei realistische Standardmotive: Ball am Boden, leere beleuchtete Halle, Angriff am Netz. Eigene Fotos optional, Abdunklung/Unschärfe/Ausschnitt. Foto-Mockup Referenz, nicht neue Konten-/Mitteilungsfunktionen.

## Verhalten und Interaktionen
Hell/Dunkel/System, Palette/HEX, drei Glaseffektstufen, Layoutvorlagen mit Hintergrund, Animationen aus oder 400-ms-Rotation, Kürzel/Symbole, Tastaturkürzel, Radar-Referenz, PDF-Farbmodus, Hilfe/Installation. Autosave/Undo, Reset nur persönliche lokale Einstellungen. Hintergrund auswählbar/abschaltbar, Upload/Entfernen; Live standardmäßig neutral. Gemeinsame Gewichte/Regeln/Rechte getrennt.

## Fehler-, Leer- und Randzustände
Uploadfehler, ungültiges Format/HEX, zu niedrige Kontraste, fehlendes Vorlagenbild, Offlinezustand anzeigen. Originalfoto nicht verändern. Keine Vereinsdaten/ausstehenden Aktionen durch Reset löschen.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Exakte Fotodateien und Rechte, HEIC/Komprimierung, lokale Speicherung, Anwendungsbereich je Oberfläche, tatsächliche iPad-Importprüfung, vollständige Übersetzung und Tastaturtests. Älterer HTML-Prototyp V1.1 ist nur Teilreferenz.


---

<!-- Modul: screens/17-CLUB-SCORERS.md -->

# 17 – Vereins- & Erfasserverwaltung · V1.0

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** N09–17, N23, D15–17; VE01–08. Fachmodule: 08,12,13 (Dateinummern in `../docs/`).

## Layout
Bento-KPI für Teams/Geräte/Erfasser/Freigaben. Vier Reiter Verein, Geräte, Erfasser, Freigaben. Vereinsprofil/Logo/Farben/Mannschaftskarten, Geräteübersicht mit Einzelwiderruf. Erfasserliste und rechte Einladung/Rechte. Live nur kleine Profilkreise, zentrierter Glasdialog bei Bedarf.

## Verhalten und Interaktionen
Verwaltungsschlüssel pro Verein, dauerhafte Geräteautorisierung bis Widerruf, Vereinsrecht getrennt von Spielrolle. 2–4 Erfasser, Beitritt später per Code/QR/Link, zunächst lesend, nur aktuelles Spiel. Haupt-Erfasser vergibt Rechte Punkte/Statistik/Tracking, steuert Spiel, kann Teilnehmer entfernen. Punktestand exklusiv einem Gerät zugewiesen, Wechsel möglich. Berichtsfreigaben zentral widerrufen. Kein verpflichtendes persönliches Konto.

## Fehler-, Leer- und Randzustände
Widerruf/Entfernen bestätigen; bereits bestätigte Ereignisse behalten. Kein unberechtigter Zugriff auf andere Vereine/Spiele. Code abgelaufen/gesperrt, Kapazität erreicht, Konflikt oder Offline-Widerruf sichtbar behandeln. Keine echten Demo-Codes, QR oder Zugriffe vortäuschen.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Serverseitige Rollenprüfung, Geräte-Token, Key-Rotation/Recovery, Join-Limits/Expiry, Hauptrollenübergabe und Offline-Konflikte, Mehrfachstatistik/Tracking-Duplikate; technische Tests erforderlich.

