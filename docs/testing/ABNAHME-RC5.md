# Abnahme Version 1.0.0-rc.5

Testadresse: https://volleyball-performance-test-git-develop-volleyball-performance.vercel.app · Testumgebung, nur erfundene Daten.

**Vorher auf jedem Gerät:** App vollständig schließen, öffnen, nach einigen Sekunden erneut schließen und öffnen. Auf dem Dashboard ganz unten muss `v1.0.0-rc.5` stehen. Vorhandene Einstellungen und das bisherige Hintergrundbild bleiben erhalten.

## Glas

| Nr. | Schritt | Erwartet | OK |
|---|---|---|---|
| 1 | Dashboard in „Dezent“, „Ausgewogen“, „Intensiv“, jeweils Hell und Dunkel | Hintergrund scheint deutlich durch, keine milchige Fläche; „Intensiv“ ist am transparentesten | ☐ |
| 2 | Texte, Zahlen, Symbole, Leistungsringe, Navigation und ein Dialog ansehen | Alles gut lesbar; Anordnung unverändert | ☐ |
| 3 | In „Intensiv“ Dashboard und Analyse scrollen | Flüssig | ☐ |

## Vereinszugang

| Nr. | Schritt | Erwartet | OK |
|---|---|---|---|
| 4 | Navigation ansehen | Vier Punkte, kein „Vereinszugang“ | ☐ |
| 5 | Einstellungen öffnen | Abschnitt „Vereinszugang“ zeigt deinen Verein; „Verein wechseln“ und „Abmelden“ vorhanden | ☐ |
| 6 | Teams & Spieler und Spielbetrieb öffnen | Bestehende Mannschaften, Spieler und Spiele sind da; keine zweite Freigabemaske | ☐ |
| 7 | Optional (nur mit Testgerät oder nach Abmelden): Vereins-ID und Verwaltungsschlüssel in den Einstellungen eingeben, „Gerät freigeben“ | Verein erscheint, Daten sind da. Ohne Freigabe führt ein Hinweis in „Teams & Spieler“ zu den Einstellungen | ☐ |

## Hintergrund je Bereich

| Nr. | Schritt | Erwartet | OK |
|---|---|---|---|
| 8 | Einstellungen → „Hintergrund je Bereich“ | Neun Bereiche mit Vorschaubild, Modus und „Bearbeiten“ | ☐ |
| 9 | Dashboard bearbeiten: „Eigenes Bild“, Motiv wählen, Abdunklung, Unschärfe, Ausschnitt, Vergrößerung ändern | Vorschau folgt sofort; Dashboard zeigt das Bild | ☐ |
| 10 | Teams & Spieler auf „Kein Hintergrund“ stellen | Nur dort kein Bild; andere Bereiche unverändert | ☐ |
| 11 | Globalen Standard ändern | Nur Bereiche mit „Standard übernommen“ folgen | ☐ |
| 12 | Bereich auf „Auf Standard zurücksetzen“ | Bereich folgt wieder dem Standard | ☐ |
| 13 | App schließen und öffnen; WLAN aus | Einstellungen bleiben, Bilder werden auch offline angezeigt | ☐ |

## Live-Spiel mit Hintergrund

| Nr. | Schritt | Erwartet | OK |
|---|---|---|---|
| 14 | Live-Spiel starten ohne eigene Wahl | Neutraler Hintergrund wie bisher | ☐ |
| 15 | Einstellungen: Live-Spiel → „Eigenes Bild“, Spiel öffnen (iPad quer) | Bild sichtbar; Spielstand, Satz, Feld, Positionen, Tracking-Punkte, Ringe klar lesbar; Bewertungsfarben unverändert | ☐ |
| 16 | Punkte, Bewertungen, Rotation, Rückgängig | Gleich schnell wie ohne Bild; kein zusätzliches Scrollen | ☐ |
| 17 | iPhone: Schritte 9 bis 16 wiederholen | Bedienbar, kein seitliches Schieben | ☐ |

## Kurze Gegenprobe

| Nr. | Schritt | Erwartet | OK |
|---|---|---|---|
| 18 | Archiv, Analyse, PDF, Spielerprofil mit Ringen, Spieler hinzufügen/entfernen | Wie in rc.4 | ☐ |
| 19 | App-Symbol auf dem Home-Bildschirm | Neues Symbol wie zuletzt | ☐ |

Messwerte und automatisierte Tests: [Prüfbericht](PRUEFBERICHT-RC5.md).
