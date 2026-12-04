# Entwicklungsplan & offene Entscheidungen

**Bezug:** A–P · Designregelwerk V1.0

## Vorgehen (Vorschlag, noch nicht als Implementierungsauftrag freigegeben)
| Phase | Inhalt | Abnahme vor Folgephase |
|---|---|---|
| 01 | Vorhandenes Grundgerüst prüfen: PWA, lokale DB, Supabase-Testprojekt, getrennte Test-URL, CI | Tatsächlicher Repo-Stand, CI und echte Gerätetests |
| 02 | Designsystem, Navigation, Layouts | iPad/iPhone/Desktop Oberflächenentwürfe freigegeben, Kontrast/Touch geprüft |
| 03 | Vereine, Mannschaften, Spieler, Kader, Gegner, Regelvorlagen | Stammdaten, Saisons, Berechtigungsgrundlage |
| 04 | Spieleinrichtung, Spielzustand, Live, Rotation, Tracking, lokale Persistenz | Vollständiges Fünf-Satz-Spiel inkl. Offline/Undo |
| 05 | Mehrerfasser, Gerätefreigabe, Cloud-Sync | Rollen-/Konflikt-/Retry-Tests |
| 06 | Performance-Engine und Analyse | Mathematische Unit-Tests, Vergleichbarkeit |
| 07 | Turniere, Archiv, Korrekturen | Geräteübergreifende Archivprüfung |
| 08 | PDF und Freigaben | Dateitest, Teilen, sichere Links |
| 09 | Athletik und Trainingsgrundgerüst | Messvorlagen, separater Trainingsumfang |
| 10 | QA, Feinschliff und Release | Vollständige Regression, Datenschutz-/Restore-Prüfung |

Vor Implementierung vorhandene Branches/PR/CI und Abnahmestatus prüfen. Keine neue Grundlage bauen, wenn Phase 01 bereits passt. Phasen einzeln auf Feature-Branch, Tests und PR; develop als Integrationszweig, main erst nach Freigabe. Keine Veröffentlichung auf produktive Umgebung ohne ausdrückliche Freigabe. Keine eigenständigen fachlichen oder wesentlichen Designentscheidungen durch GPT Work; Abweichung mit betroffener ID, Begründung und Testnachweis vorlegen.

## Konsolidierte Auflösungen
| IDs | Ergebnis |
|---|---|
| G10/N19/P03–04 | Mannschaftsgewichte ohne vorgegebene Positionsmatrix, individuell überschreibbar |
| G24/G25/P05/10 | Absolute Performance mit Hinweis; persönlicher Index separat |
| P02/D04 | Punkte ausschließlich separat |
| I13/I14/O20 | Historisches Archiv online, Live lokal offlinefähig |
| J20/J21/P11 | Gaststatistik getrennt, neues reguläres Profil |
| K12–20 | Live-Trainingsbewertung zurückgestellt, Trainingsanalyse entfällt |
| H18/L17 | Mehrspielauswahl bleibt, einzelne Spieler-PDF nacheinander |
| L09/L14/P12 | Einzelspiel einseitig, Turnier Übersicht + Folgeseiten |
| L20/L22 | Neugenerierung bei Abruf, Downloads bleiben statisch |
| M20/N19 | Persönliche Einstellungen lokal, fachliche gemeinsam |
| N18/N22 | Formeln fest programmiert, Entscheidung vor historischer Neuberechnung |

## Noch zu klärende Punkte (keine stillschweigende Freigabe)
| ID | Offener Punkt | Vor Phase |
|---|---|---|
| T01 | Finale Design-Tokens, Kontraste, Komponentenmaße, vollständige Screen-Entwürfe und 60:40 Touch-Passung | 02 |
| T02 | Regelvorlagen je Wettbewerb, freie Spielsysteme, Satz-/Wechsel-/Seitenwechselgrenzen | 04 |
| T03 | Genaue Doppeltipp-Belegung, Ereignisersetzung/Undo, geblockter Angriff und direkte Fehlerklassifikation | 04/06 |
| T04 | Gewichts-Fallback, Position bei Rollenwechsel, historische Gewichte, exakte Referenz- und Datenabdeckungsvergleichbarkeit | 06 |
| T05 | Farbschwellen, Anzeigepräzision, exakte Punktquote/Effizienz je Disziplin | 06 |
| T06 | Koordinatenbedeutung und Ballwechselzuordnung, Korrektur von Folgeereignissen | 04 |
| T07 | Mehrbenutzer-Konflikte, Rechteprüfung, Geräteübergabe/Offline-Widerruf, gemeinsame Undo-Regeln | 05 |
| T08 | Freier Turnierabschluss: manueller Auslöser empfohlen; Behandlung unvollständiger Spiele in Siegquote/Statistik | 07 |
| T09 | Backup-Tarif, Intervall, Aufbewahrung, Wiederherstellung, Datenschutz-/Löschregeln | 01/05/10 |
| T10 | PWA-App-Wechsel-Erkennung und Teilen-Kompatibilität auf echten Geräten | 02/08 |
| T11 | Benennung bei Mehrspiel-/Spieler-Turnier-Kombination, Ausgabe-Paginierung und A4-Feintest | 08 |
| T12 | Testprotokolle, konkrete Übungen und Empfehlungslogik, Training später ausbauen | 09 |

Technische Vorschläge können in Umsetzung überführt werden, wenn der Nutzer sie explizit freigibt oder sie rein technische Details ohne fachliche/gestalterische Auswirkungen sind. Der Stand ist konzeptionell, nicht produktionsreif.
