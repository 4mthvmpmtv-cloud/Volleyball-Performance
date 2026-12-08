# Abnahme Version 1.0.0-rc.2

Testadresse: https://volleyball-performance-test-git-develop-volleyball-performance.vercel.app · Testumgebung, nur erfundene Daten.

## Vorbereitung

1. **Auf jedem Gerät die App aktualisieren:** App vollständig schließen, neu öffnen und nach einigen Sekunden erneut schließen und öffnen. Unten muss `v1.0.0-rc.2` stehen. Ein Gerät mit rc.1 kann den neuen Kader nicht speichern.
2. Neues Gerät: Adresse in Safari öffnen, „Teilen“ → „Zum Home-Bildschirm“, unter **Teams & Spieler** mit Vereins-ID und Schlüssel freigeben.
3. Testdaten (falls noch nötig): **Einstellungen** → „Testdaten anlegen“.

## Checkliste

| Nr. | Schritt | Erwartet | OK |
|---|---|---|---|
| 1 | Teams & Spieler → Mannschaft anlegen | Ohne Saisonauswahl, erscheint sofort | ☐ |
| 2 | Reiter Spieler → Spieler hinzufügen (nur Vor- und Nachname) | Ohne Mannschaft gespeichert, Meldung erscheint | ☐ |
| 3 | Denselben Namen noch einmal anlegen | Warnung vor Doppelanlage | ☐ |
| 4 | Mannschaft → Spieler hinzufügen, mehrere mit Plus | Fenster bleibt offen | ☐ |
| 5 | Spieler mit Minus entfernen | Nur aus dieser Mannschaft entfernt | ☐ |
| 6 | Denselben Spieler einer zweiten Mannschaft zuordnen | Beide im Profil sichtbar | ☐ |
| 7 | Profil aus einer Mannschaft öffnen, Pfeile | Nur Spieler dieser Mannschaft | ☐ |
| 8 | Profil aus der Spielerliste öffnen, Pfeile | Alle aktiven Spieler nach Nachname | ☐ |
| 9 | Spiel mit bestehender Mannschaft, Kader ändern | Mannschaftskader bleibt unverändert | ☐ |
| 10 | Spiel mit „Freie Spielerauswahl“ und eigenem Teamnamen | Spiel startet | ☐ |
| 11 | Hobbyturnier mit freier Auswahl, zwei Spiele | Kader übernommen und anpassbar | ☐ |
| 12 | Spiel komplett erfassen, schließen, fortsetzen | Gleicher Stand | ☐ |
| 13 | WLAN aus, erfassen, WLAN an | Danach „In der Cloud gespeichert“ | ☐ |
| 14 | Analyse → Spieler: Pfeile und Namensauswahl, Satzfilter | Filter bleibt, kein seitliches Schieben | ☐ |
| 15 | PDF Mannschaft und Spieler | Lesbar und teilbar | ☐ |
| 16 | Einstellungen öffnen, mit dem Finger seitlich ziehen | Fenster bewegt sich nicht | ☐ |
| 17 | Im Fenster nach unten scrollen | Titel und Schließen bleiben sichtbar | ☐ |
| 18 | Nationalmannschaft, Volleyballhalle, Volleyballtraining wählen | Vorschau und Hintergrund passen | ☐ |
| 19 | Unschärfe, Abdunklung, Ausschnitt ändern; App neu starten | Einstellungen bleiben | ☐ |
| 20 | Offline neu starten | Hintergrund wird angezeigt | ☐ |
| 21 | Navigation auf iPad und iPhone | Vier Bereiche, kein „Mehr“, kein Schnellstart | ☐ |
| 22 | Archiv auf dem zweiten Gerät | Dieselben Spiele | ☐ |
| 23 | Bedientempo beim Anlegen und Zuordnen | Spürbar sofort | ☐ |

## Gemessene Reaktionszeiten

Median aus je 5 Wiederholungen, rc.1 und rc.2 unter gleichen Bedingungen. Simuliert in Chromium auf einem Prüfrechner mit 300 ms Verzögerung je Serveranfrage, nicht auf echten Geräten.

| Vorgang | rc.1 | rc.2 |
|---|---|---|
| Mannschaft anlegen | 1327 ms | 59 ms |
| Spieler anlegen | 1323 ms | 60 ms |
| Spieler zur Mannschaft | 1327 ms | 54 ms |
| Spieler entfernen | 1332 ms | 59 ms |
| Wechsel zu Teams & Spieler | 1307 ms | 48 ms |
| Spielerprofil öffnen | 37 ms | 46 ms |
| Wechsel zu Spielbetrieb | 52 ms | 54 ms |
| Spieleinrichtung öffnen | 50 ms | 57 ms |
| Turnier anlegen | 51 ms | 57 ms |
| Neustart bis Kader | 908 ms | 931 ms |

Der Neustart wartet weiterhin auf die Prüfung der Gerätefreigabe am Server. Zusätzlich laufen die Serverfunktionen jetzt in Irland neben der Datenbank (vorher USA); dieser Effekt ist in der Messung nicht enthalten.

## Automatisierte Ergebnisse

GitHub-CI vom 08.12.2026 (Code-Stand `e3c591e`), alles bestanden:

- Lint, Build, Prüfung des Produktions-Builds, `npm audit` ohne Befund.
- 41 Unit- und Integrationstests (davon 6 gegen die Datenbank).
- 32 Oberflächentests in Chromium inklusive Bildvergleiche.
- Mit Datenbank in Chromium: 6 Abläufe (Anmeldung, Kader, Spiel mit Analyse und PDF, freie Aufstellungen und Hobbyturnier).
- In WebKit mit Touch: 9 Prüfungen (Einstellungsfenster, Hintergründe, Kader). Der Offline-Test der Hintergründe läuft nur in Chromium.

## Noch nicht geprüft

Echte iPads und iPhones, Installation als Home-Bildschirm-App, iOS-Teilen-Dialog, Bedienung während eines laufenden Spiels, Akku und Hallen-WLAN. Safari wird nur durch die WebKit-Testumgebung angenähert.

## Bekannte Einschränkungen

- Die Kadereingabe gilt sofort auf dem Gerät; bis „Synchronisiert“ erscheint, sehen andere Geräte sie nicht. Bei gleichzeitiger Änderung auf zwei Geräten muss eine Fassung verworfen werden.
- Die neuen Motive haben 1168 × 880 Pixel und werden auf großen Displays vergrößert dargestellt. Auf dem iPhone ist nur ein Ausschnitt sichtbar (einstellbar).
- Spieler ohne Position gelten als Universal und erhalten keine Gesamtperformance (keine freigegebene Gewichtung).
- Spielpunkte werden weiterhin von Hand gezählt.
