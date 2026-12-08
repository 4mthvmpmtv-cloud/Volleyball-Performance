# Abnahme Version 1.0.0-rc.3 · Live-Spielbereich

Testadresse: https://volleyball-performance-test-git-develop-volleyball-performance.vercel.app · Testumgebung, nur erfundene Daten. Die Liste ergänzt [ABNAHME-RC2](ABNAHME-RC2.md).

## Vorbereitung

1. **Zuerst alle Geräte aktualisieren:** App vollständig schließen, öffnen, nach einigen Sekunden erneut schließen und öffnen. Unter **Dashboard** ganz unten muss `v1.0.0-rc.3` stehen. Ein Gerät mit rc.2 kann neu erfasste Spiele nicht auswerten.
2. Testdaten (falls noch nötig): **Einstellungen** → „Testdaten anlegen“.
3. Spielbetrieb → Spiel einrichten → starten. iPad quer halten.

## Checkliste

| Nr. | Schritt | Erwartet | OK |
|---|---|---|---|
| 1 | Live-Ansicht ansehen | Alles ohne Scrollen sichtbar | ☐ |
| 2 | +1 kurz antippen, beide Seiten | Genau ein Punkt | ☐ |
| 3 | +1 etwa eine Sekunde halten und loslassen | Genau ein Punkt weniger, keiner dazu | ☐ |
| 4 | Bei 0 halten | Bleibt 0 | ☐ |
| 5 | Gegner schlägt auf, eigenen Punkt vergeben | Alle sechs Karten gleiten eine Position weiter | ☐ |
| 6 | Rückgängig | Karten gleiten zurück, Stand stimmt | ☐ |
| 7 | Rotation in der Leiste | P2 → P1 → P6 → P5 → P4 → P3 | ☐ |
| 8 | Seitenwechsel | Netz links, Positionen richtig gespiegelt | ☐ |
| 9 | Aufstellung → Weiterrotieren → Übernehmen | Gleitende Bewegung | ☐ |
| 10 | Spieler auf dem Feld oder unten antippen | Sofort grün markiert | ☐ |
| 11 | Jede der 20 Tasten einmal | Meldung über der Matrix passt | ☐ |
| 12 | Aufschlag „Sehr gut“ zweimal schnell | Eine Aktion „Ass“ | ☐ |
| 13 | Block / Angriff „Sehr gut“ doppelt, Angriff „Fehler“ doppelt | Killblock, Direkter Angriffspunkt, Geblockt | ☐ |
| 14 | Rückgängig nach Doppeltipp | Gesamte Aktion entfernt | ☐ |
| 15 | Spielerkarten unten | Prozent ändert sich sofort, ohne Aktion „–“ | ☐ |
| 16 | Teamringe | Füllung und Farbe passen (30 / 50 / 80 %) | ☐ |
| 17 | Reiter „Statistik“ und zurück | Werte je Spieler | ☐ |
| 18 | Auszeit, Wechsel | Zähler steigen | ☐ |
| 19 | Mehr: Gegner-Auszeit, Aufschlagrecht, Rotation zurück, Verlauf, Legende | Alles erreichbar | ☐ |
| 20 | Satz zu Ende spielen, nächsten Satz starten | Stand und Satzstand richtig | ☐ |
| 21 | Spiel beenden | Im Archiv, Analyse und PDF lesbar | ☐ |
| 22 | WLAN aus, erfassen, WLAN an | „Offline“, danach „Cloud“ oben rechts | ☐ |
| 23 | Älteres Spiel (vor rc.3) in der Analyse öffnen | Werte wie zuvor | ☐ |
| 24 | iPhone: vollständiges Spiel bedienen | Kein seitliches Schieben, Rückgängig immer erreichbar | ☐ |
| 25 | Hell, Dunkel, eigenes Hintergrundbild | Gut lesbar | ☐ |
| 26 | Systemeinstellung „Bewegung reduzieren“ | Karten springen ohne Animation | ☐ |

## Gemessene Reaktionszeiten

Chromium auf dem Prüfrechner, Prozessor vierfach gedrosselt, 15 Wiederholungen, nicht auf echten Geräten.

| Vorgang | Median | Langes Spiel (über 700 Ereignisse) |
|---|---|---|
| Bewertung | 33 ms | 35 ms |
| Punkt | 39 ms | 42 ms |
| Spielerwahl | 30 ms | 26 ms |
| Rotation | 39 ms | 38 ms |

Einzelne Ausreißer bis 129 ms.

## Automatisierte Ergebnisse

GitHub-CI vom 08.12.2026 (Code-Stand `fda786a`), alles bestanden:

| Prüfung | Ergebnis |
|---|---|
| Codeprüfung, Build, Produktionsausschluss, Paket-Audit | bestanden, 0 Schwachstellen |
| Unit-Tests (u. a. Skala, alte Spiele, Farbgrenzen) | 37 bestanden, 6 ohne Datenbank übersprungen |
| Oberflächentests Chromium inkl. Bildvergleich | 32 bestanden, 7 ohne Datenbank übersprungen |
| Mit Datenbank, Chromium: Server, Teams, Spielbetrieb, freie Kader, Live-Bereich | 6 + 7 bestanden |
| Mit Datenbank, WebKit (Safari-Engine): Teams, Einstellungen, Live-Bereich | 10 bestanden |

## Nicht geprüft

- Keine Tests auf echtem iPad oder iPhone. WebKit läuft nur automatisiert in der CI.
- Doppeltipp und gedrückt halten sollten am echten Gerät auf Gefühl geprüft werden.

## Bekannte Einschränkungen

- Aufschlag und Block: alte und neue Werte sind nicht ganz vergleichbar ([Zuordnung](../development/BEWERTUNGSSKALA.md)).
- Spieler mit Rolle UNI haben keinen Gesamtwert (keine Gewichtung freigegeben); die Karte zeigt „–“ und die Zahl der Aktionen.
- iPhone und iPad hochkant: die Bereiche stehen untereinander und werden gescrollt.
- Das Repository ist öffentlich, damit auch die Hintergrundmotive.
