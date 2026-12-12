# Changelog

## 1.0.0-rc.6 · 11.12.2026 (noch nicht veröffentlicht)

Visuelle Feinabstimmung des bestehenden Designsystems, kein Redesign. Keine Änderung an Datenbank, Datenmodell, Berechnungen, Bewertungsfarben oder Funktionen.

- Glas: höhere Transparenz in allen drei Stufen (Dezent, Ausgewogen, Intensiv bleiben deutlich unterscheidbar), weniger milchige und weißliche Tönung, hellere Kartenverläufe entfernt, Kantenlicht und weiße Ränder deutlich dezenter, Schlagschatten und Plastikrand reduziert, Hintergrundbilder treten stärker hervor
- Verschachtelte Flächen (Karten in Karten, Einstellungen, Dialoge) nur leicht getönt und ohne eigenen Schatten, damit sie sich nicht undurchsichtig aufaddieren
- Auswahlfelder, Eingabefelder, Filter, Segmentschalter und Aktionsknöpfe durchscheinend im selben Material; Navigation transparenter
- Leistungsringe: durchsichtiger Innenraum statt weißer Scheibe, kein Außenschatten, schlanke Kante; Farben, Prozentwerte und Formeln unverändert; ein Ring für Dashboard, Analyse, Spielerprofil und Live-Spiel
- Live-Spiel: Spielstand nicht mehr milchig, Spielfeldrahmen und Linien zurückgenommen, Spielerfelder und Leistungskarten transparent im Designsystem, Bewertungsknöpfe ohne Plastikkanten (Farben unverändert)
- iPhone: „Rückgängig“ liegt in einem freigehaltenen Streifen am unteren Rand und überdeckt am Seitenende keine Bewertungsfläche und keine Karte; iPad quer unverändert ohne zusätzliches Scrollen
- Neue Tests `e2e/rc6.spec.ts` und eine Überdeckungsprüfung in `e2e/live-area.spec.ts`
- [Abnahme rc.6](docs/testing/ABNAHME-RC6.md), [Prüfbericht](docs/testing/PRUEFBERICHT-RC6.md), [Vorher/Nachher](docs/testing/rc6/)

## 1.0.0-rc.5 · 09.12.2026 (noch nicht veröffentlicht)

- Liquid Glass deutlich transparenter in allen drei Stufen und beiden Darstellungen; reine Material- und Alphawerte, Kantenlicht unverändert. Der Flächenfilter auf Karten in „Intensiv“ entfällt: Hintergrund scheint klar durch, Scrollen bleibt flüssig.
- „Vereinszugang“ ist ein eigener Abschnitt in den Einstellungen (Erstfreigabe, Verein wechseln, Abmelden). Bereiche ohne Freigabe verweisen dorthin. Berechtigungskonzept, Verwaltungsschlüssel und Geräteautorisierung unverändert.
- Hintergrund je Bereich (Einstellungen → Hintergrund je Bereich): Dashboard, Spielbetrieb, Spieleinrichtung, Live-Spiel, Turniere, Archiv, Analyse, Teams & Spieler, Einstellungen. Je Bereich Standard übernehmen, eigenes Bild oder kein Hintergrund, Abdunklung, Unschärfe, Ausschnitt, Vorschau, Zurücksetzen. Dieselbe Motivbibliothek wie der globale Standard; das bisherige globale Bild ist der Standard.
- Hintergrundbild im Live-Spiel auf ausdrückliche Wahl; ohne Wahl bleibt es neutral.
- Fehler behoben: Beim Öffnen der Einstellungen konnte die Freigabe-Maske kurz neu aufgebaut werden und eingetippte Felder leeren.
- Speicherung additiv im bisherigen Geräteschlüssel (`areas`); keine Datenbankänderung.
- [Abnahme rc.5](docs/testing/ABNAHME-RC5.md), [Prüfbericht](docs/testing/PRUEFBERICHT-RC5.md).

## 1.0.0-rc.4 · 08.12.2026 (noch nicht veröffentlicht)

- Fehler behoben: Spieler mit Position „Universal“ (Vorgabe beim Anlegen) hatten keine Spielerperformance. Freigegebene Gewichtung 20/20/20/20/20 ergänzt; Einsätze auf mehreren Positionen werden nach gewerteten Aktionen gemittelt ([Berechnung](docs/development/BEWERTUNGSSKALA.md#spielerperformance)).
- Satzanzeige ohne Filter und Skalieranimation, damit Schrift und Zahlen scharf bleiben.
- Stärkeres Liquid Glass mit drei deutlich unterscheidbaren Stufen; vollflächiges Mattieren der Karten nur in „Intensiv“.
- Hintergrundbild in allen Bereichen außer der Live-Erfassung.
- Ergänzung: „Spieler hinzufügen“ zeigt nur Spieler, die noch nicht in der Mannschaft sind; Entfernen erst nach Bestätigung.
- Ergänzung: „Einzelspielerperformance“ mit Leistungsringen im Spielerprofil und auf den Live-Karten; eine gemeinsame Ring-Komponente, Berechnung unverändert.
- Datenbankmigration `20261208222617_single_team_membership` (additiv): weist neue doppelte Mannschaftszuordnungen ab.
- App-Symbol: neues Symbol (Apple-Touch-Icon 180 px, Manifest 192/512 px, Favicon 32 px) unter `public/icons/v2/`; alte SVG-Symbole entfernt. Der versionierte Ordner und der Vorab-Cache des Service Workers verhindern veraltete Symbole; keine Datenänderung.
- App-Symbol: Das Apple-Symbol wird in die Startseite eingebettet, weil iOS es sonst hinter dem Vercel-Zugangsschutz der Testumgebung nicht laden kann (Ersatzsymbol „V“).
- [Abnahme rc.4](docs/testing/ABNAHME-RC4.md), [Prüfbericht](docs/testing/PRUEFBERICHT-RC4.md).

## 1.0.0-rc.3 · 08.12.2026 (noch nicht veröffentlicht)

- Live-Spielbereich nach Referenzbild neu aufgebaut: Spielstandleiste, Holzspielfeld mit seitlichem Netz, 20 Bewertungstasten, Steuerleiste, Einzelspielerkarten, fünf Teamringe.
- +1 gedrückt halten zieht genau einen Punkt ab; Minus-Tasten entfallen.
- Rotation gleitet in 400 ms, auch bei Rückgängig und im Aufstellungseditor.
- Einheitliche Bewertungsskala 0/25/75/100; ältere Spiele behalten ihre Werte ([Zuordnung](docs/development/BEWERTUNGSSKALA.md)). Angriffsarten werden nicht mehr erfasst.
- Kompatibilität: **alle Geräte vor der nächsten Erfassung aktualisieren** – rc.2 kann neue Spiele nicht auswerten. Keine Datenbankmigration.
- [Abnahme rc.3](docs/testing/ABNAHME-RC3.md).

## 1.0.0-rc.2 · 08.12.2026 (noch nicht veröffentlicht)

- Saisonverwaltung, CSV, Schnellstart, Bereich „Mehr“ und Designvorschau-Button aus der Oberfläche entfernt. Gespeicherte Daten bleiben erhalten.
- Spieler ohne Mannschaft anlegen, eigene Spielerliste, Zuordnung per Plus/Minus, mehrere Mannschaften je Spieler.
- Freie Spielerauswahl für Spiele und Turniere.
- Kadereingaben werden sofort lokal übernommen und im Hintergrund synchronisiert; Serverfunktionen in `dub1`.
- Spielerwechsler in Profil und Analyse, drei neue Hintergrundmotive, festes Einstellungsfenster.
- Kompatibilität: rc.1-Clients müssen aktualisiert werden. Keine Datenbankmigration.
- [Abnahme rc.2](docs/testing/ABNAHME-RC2.md).

## 1.0.0-rc.1 · 07.12.2026 (noch nicht veröffentlicht)

- Spiele und Turniere einrichten, live erfassen (21 Bewertungen), unterbrechen und fortsetzen.
- Analyse, Dashboard, Archiv mit Papierkorb, PDF-Berichte.
- Geschütztes vereinsgebundenes Cloud-Archiv (`club_records`).
- Stand und Einschränkungen: [Checkpoint](docs/development/CHECKPOINT.md), [Abnahme](docs/testing/ABNAHME-V1.md).

## Phase 03 · Mannschafts- und Spielerverwaltung

- Vereinsgebundene Mannschaften, Saisons, Kader und Gegner. Stabile Spielerprofile mit archivierter Historie und datierten Athletikmessungen.
- CSV-Vorschau, Saisonübernahme, bestätigte Dublettenpflege und verschlüsselter Offline-Entwurf.

## Phase 02 · Liquid Glass V3.0

- Fotorealistische Volleyballmotive mit einstellbarer Unschärfe und Abdunklung für Dashboard und Analyse. Die lokale Auswahl und die Motive funktionieren offline.
- Glasstufen, Kantenlicht und Ringdarstellung anhand der acht Originale überarbeitet. Zwölf Aufnahmen der laufenden App und vier Vorher-Belege sind im Entwicklungsbericht verlinkt.

## Phase 02 · Materialnachbesserung

- Karten, Dialoge und Navigation erhalten eine transparentere Tönung, gerichtete Lichtreflexe und einen stärkeren räumlichen Eindruck. Der aktive Reiter erscheint als Glaslinse.
- Die geschützte Vergleichsvorschau zeigt Dezent, Ausgewogen und Intensiv jeweils in Hell und Dunkel.

## Phase 02 · 04.12.2026

- In der geschützten Designvorschau füllt die Trendkarte die freie Rasterbreite. „Teamperformance“ bleibt in der zweispaltigen iPhone-Darstellung am natürlichen Wortübergang lesbar.
- Textakzent und Auswahlkontur bleiben auch mit extremen Vereinsfarben kontrastreich. Chromium prüft Layout, Touchziele, Kontraste und reduzierte Bewegung. CI prüft die Trennung von Test- und Produktionsartefakten.

## Abschlussstand am 03.12.2026

Die manuelle N11-Prüfung ist abgeschlossen. Das Update auf `v0.1.0+5c1f052` und der anschließende Offline-Kaltstart bestanden auf iPhone und iPad. Der Nachweisverlust wurde in Chrome am PC geprüft. Der technische Rückbau liegt in `d7c2c9a` auf `feature/phase-01-foundation`. Die Testvereine A und B und ihre Nachweise sind bereinigt. Die Listen-RPC wurde mit Migration `20261203211000` entfernt. Historische Zugangsanleitungen sind außer Betrieb. Die unabhängige HTTP-Abschlussprüfung auf der geschützten Branch-Vorschau (Commit `4417ed6`) ist bestanden. Beide kurzlebigen Testvereine sind bereinigt, der temporäre Vercel-Freigabelink ist widerrufen. Phase 01 liegt zur persönlichen Abnahme vor. Ergebnisse stehen im [Prüfbericht](docs/reports/PHASE-01-REPORT.md).

## Abnahmevorbereitung am 03.12.2026

Zwei getrennte Testvereine für die manuelle N11-Abnahme eingerichtet. Die 17 physischen Schritte mit erwarteter Anzeige, Fehlerkriterien und zeitabhängigen Prüfungen sind im [Geräteprotokoll](docs/testing/PHASE-01-GERAETETESTS.md) dokumentiert.


## Aktualisierung vom 01.12.2026

Phase 01: Spezifikationsindex, Arbeitsaufträge, Hosted-Supabase-Nachweis und Tests für Wiederöffnung und Umgebungstrennung ergänzt.

## Unreleased – 28.11.2026
- Konzeption und Übergabedokumentation erstellt. Keine implementierte oder veröffentlichte App-Version.

## Unreleased – 29.11.2026
- Übergabedokumentation konfliktfrei in `feature/phase-01-foundation` übernommen; bestehende README-Inhalte zusammengeführt.
- React/TypeScript/Vite/PWA-Grundprojekt, envabhängige Testkennung, transaktionale Dexie-Outbox, Supabase-Migrationssockel ohne Clientrechte und CI angelegt.
- Phase 01 bleibt bis zur Cloud-/Browser-/Geräteprüfung offen; keine Veröffentlichung.

- Lint-Setup auf das in der Spezifikation geforderte ESLint umgestellt; TypeScript auf kompatible 5.9-Version gesetzt.

## Unreleased – 01.12.2026

- Phase 01 um serverseitige Vereinsfreigabe, persistente Gerätesitzungen und gezielten Widerruf erweitert.
- Rechte und Vereinsgrenzen mit PostgreSQL und PostgREST geprüft. CI um SQL-, API- und Browserabdeckung erweitert.
- Test-Builds von Produktionskennungen getrennt. Offline-Start und erneute Statusprüfung nach Wiederverbindung geprüft.
- Übernahme, Testumgebung und manuelle Prüfungen für iPad und iPhone dokumentiert.

- N11 nach persönlicher Freigabe umgesetzt. Stabile Vereins-Gerätefreigabe bis Widerruf, separate 24-Stunden-Sitzungen und stille Erneuerung über einen gehashten Gerätenachweis.
- Neue additive Supabase-Migration erhält Altsitzungen und prüft Vereinsgrenze sowie Schlüsselgeneration. SQL-, REST- und Browserabdeckung für Tag 31, parallele Erneuerung, Widerruf und Offline-Wiederverbindung ergänzt.

- Temporären N11-Prüfbereich in der geschützten Branch-Preview ergänzt. Geräte werden über die reguläre Session-API freigegeben und widerrufen. Der Produktionsbuild enthält den Bereich nicht.
