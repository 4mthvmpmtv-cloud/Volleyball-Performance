# Prüfbericht Version 1.0.0-rc.6

Stand: 11.12.2026. Branch `feature/rc6`. Alle Messungen und Tests unten wurden tatsächlich ausgeführt; Gerätetests sind Simulationen (Chromium und WebKit), keine physischen Geräte.

## Umfang

Visuelle Feinabstimmung des Designsystems (Glas, Ringe, Live-Spiel). Keine Änderung an Datenbank, Datenmodell, Berechnungslogik, Bewertungsfarben, Navigation oder Anordnung. Geänderte Dateien: `src/design/material.css`, `src/index.css`, `src/features/matches/{matches,live,ring}.css`, `src/features/teams/teams.css`, Version, Changelog, Tests, Dokumentation.

## Tests (lokal, Chromium mit Service-Worker-Build)

| Prüfung | Ergebnis |
|---|---|
| design-quality (Kontrast, Touch-Größen, Glasstufen) | 10 bestanden |
| rc5 (Hintergrund je Bereich, Transparenz) | 6 bestanden |
| rc6 (neu: Ringe transparent, verschachtelte Karten, Live-Flächen hell/dunkel, drei Stufen unterscheidbar) | 5 bestanden |
| rc4, rc5-live, settings, team-management, rings | je bestanden |
| live-area mit neuer Überdeckungsprüfung „Rückgängig“ (iPad, iPhone 390 und 320) | bestanden |
| Unit-Tests | bestanden |

Visuelle Referenzbilder (`design-system`, `roster-visual`) und der WebKit-Lauf werden in der CI erzeugt und dort geprüft; Ergebnis siehe Pull Request.

## Leistung (simuliert, lokal, ohne physisches Gerät)

| Messung | rc.5 | rc.6 |
|---|---|---|
| Live: Bewertung (Median, kurzes Spiel) | 36–38 ms | 27 ms |
| Live: Punkt | 43 ms | 32 ms |
| Live: Rotation | 46–48 ms | 29 ms |
| Scrollen Dashboard „Ausgewogen“ / „Intensiv“ | 17 / 17 ms | 17 / 17 ms |

Die rc.5-Werte stammen aus einem Lauf mit 4-facher CPU-Drosselung, die rc.6-Werte aus einem ungedrosselten Lauf; sie sind daher nur grob vergleichbar. Es ist keine Verschlechterung erkennbar. Der Ansichtswechsel in der Analyse (144 ms Median) liegt wie seit rc.3 über dem Ziel von 100 ms.

## Visuelle Nachweise

Vorher/Nachher für iPad quer (dunkel, hell, Dezent, Intensiv), iPhone (hell, dunkel) und Desktop: `docs/testing/rc6/*.jpg` (links rc.5, rechts rc.6) sowie `docs/testing/rc6/VORHER-NACHHER-RC6.pdf`. Die Aufnahmen sind simuliert; Vollseitenbilder des iPhones zeigen feste Elemente (Spielstand, Rückgängig) an Aufnahmeposition, nicht an der echten Bildschirmposition.

## Bekannt / offen

- Physische Prüfung auf iPhone und iPad steht aus (Abnahme-PDF).
- Bekannte vereinzelte WebKit-Instabilität in `live-area` (Zeitüberschreitung im Aufbau, Rotations-Zeitprüfung auf langsamen Läufern) besteht unverändert.
- In „Intensiv“ ist die Navigation wegen des Kontrasttests auf Extremhintergründen nicht beliebig durchsichtiger.
