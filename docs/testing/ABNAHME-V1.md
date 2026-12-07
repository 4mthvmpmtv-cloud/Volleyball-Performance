# Schlussabnahme Version 1.0 · Spiel- und Turniertag

Version `1.0.0-rc.1` · Testadresse: https://volleyball-performance-test-git-develop-volleyball-performance.vercel.app · Alle Daten in der Testumgebung sind erfunden.

## Installation auf iPad und iPhone

1. Testadresse in **Safari** öffnen und, falls verlangt, den Vercel-Zugang bestätigen.
2. „Teilen“ → „Zum Home-Bildschirm“. Die App über das neue Symbol starten.
3. Unter **Mannschaft** Vereins-ID und Verwaltungsschlüssel eingeben (werden persönlich übergeben).
4. Unter **Mehr** „Testdaten anlegen“ antippen (einmalig).
5. Auf dem zweiten Gerät die Schritte 1–3 wiederholen. iPad im Querformat verwenden.

## Checkliste

| Nr. | Schritt | Erwartet | OK |
|---|---|---|---|
| 1 | Mannschaft, Saison, 8 Spieler prüfen oder neu anlegen | Kader vollständig | ☐ |
| 2 | Turnier anlegen (Vorlage Mixed) | Turnier unter Spielbetrieb sichtbar | ☐ |
| 3 | Turnierspiel einrichten, Aufstellung und Aufschlag wählen | Live-Ansicht öffnet | ☐ |
| 4 | Alle Bewertungen erfassen, auch Doppeltipp (Ass, Killblock, Perfekt, Geblockt) | Ein Eintrag je Bewertung im Verlauf | ☐ |
| 5 | Angriffsart wechseln | Auswahl bleibt für folgende Angriffe | ☐ |
| 6 | Punkte zählen, Side-out | Rotation dreht, Aufschläger vorgewählt | ☐ |
| 7 | Wechsel, Libero, Auszeit, Seitenwechsel | Anzeige und Zähler stimmen | ☐ |
| 8 | Rückgängig und Korrektur im Verlauf | Werte ändern sich passend | ☐ |
| 9 | App schließen und neu öffnen | Gleicher Stand, Spiel fortsetzbar | ☐ |
| 10 | WLAN aus, weiter erfassen, WLAN an | „Offline“, danach „In der Cloud gespeichert“ | ☐ |
| 11 | Satz und Spiel abschließen | Spiel liegt im Archiv | ☐ |
| 12 | Zweites Spiel mit Schnellstart | Aufstellung übernommen | ☐ |
| 13 | Analyse: Mannschaft, Spieler, Sätze, Rotationen | Werte nachvollziehbar | ☐ |
| 14 | Turnierauswertung und PDF Mannschaft und Spieler | PDF lesbar, teilbar | ☐ |
| 15 | Auf dem iPhone Archiv öffnen | Dieselben Spiele sichtbar | ☐ |
| 16 | iPhone: ein kurzes Spiel erfassen | Alle Funktionen erreichbar | ☐ |
| 17 | Hell, Dunkel, Vereinsfarbe | Gut lesbar | ☐ |
| 18 | Turnier abschließen | Status „abgeschlossen“ | ☐ |

## Automatisierte Ergebnisse

GitHub-CI vom 07.12.2026 (Stand `3bfa65a`, in `develop` als `eadbd43`): Lint, Unit-Tests, Build, Prüfung des Produktions-Builds, Oberflächentests, `npm audit` sowie Datenbank-, Anmelde-, Kader- und Spiel-Tests in Chromium und WebKit bestanden. Der Spiel-Test läuft nur in Chromium.

## Noch nicht geprüft

Echte Geräte (iPad, iPhone, Safari), Installation als Home-Bildschirm-App, Teilen-Dialog von iOS, Bedienung während eines laufenden Spiels, Akku und Hallen-WLAN. Bisherige Prüfungen liefen nur simuliert.

## Bekannte Einschränkungen

- Spielpunkte werden von Hand gezählt; Bewertungen vergeben keine Punkte.
- Die Angriffsart eines gespeicherten Angriffs lässt sich nicht nachträglich ändern; der Eintrag kann im Verlauf nur gelöscht werden.
- Bei Änderungen desselben Spiels auf zwei Geräten wird eine der beiden Fassungen gewählt, nicht zusammengeführt.
- Ein Spiel sollte nur auf einem Gerät erfasst werden.

## Nachgelagert

Mehrbenutzer-Erfassung, Erfasserverwaltung, Court-Tracking, taktische Annahmeformation, Rotationsanimation, erweiterte Rotations- und Taktikanalysen, Trainingsmodul, erweiterte Athletik, Saisonbericht, Berichtsvorlagen, ZIP- und JSON-Export, Freigabelinks.
