# Spezifikationen und Freigaben

Stand 01.12.2026. Der Masterauftrag gibt die technische Fertigstellung von Phase 01 frei und nennt V1.0 sowie elf Entwicklungsphasen. Vorher wurden V2.0 und alle 17 iPad-Ansichten ausdrücklich freigegeben. Die beiden Archiv-Roadmaps schlagen je zehn Phasen vor. Der aktuelle Arbeitsumfang, der belegte Implementierungsstand und die visuelle Freigabe sind getrennt zu führen.

| Quelle | Eingelesener Bestand | Verwendung |
|---|---|---|
| [V1.0](v1.0/README.md) | Alle 17 Dateien des eingebetteten V1.0-Archivs, 16 Fachtexte einschließlich 310 A–P-IDs, 32 Solltests und zwölf offenen T-IDs. Keine eigenständigen Screenbilder. | Im Masterauftrag genannte Grundlage. Die Texte sind als unveränderte Quellen übernommen. |
| [V2.0](v2.0/docs/17-IPAD-APPROVALS.md) | 21 Fachtexte und 17 separate Screen-Beschreibungen; gleiche Entscheidungs-IDs, 48 Solltests und 27 technische Themen. | Register der 17 visuellen iPad-Freigaben, betroffene Fachrevisionen und offene technische Fragen. Die iPhone-/Desktop-Detailfreigabe steht aus. |
| [Auflösungen und ID-Zuordnung](v2.0/docs/18-CHANGELOG-RESOLUTIONS.md) | Änderungen seit V1; T-Nummern haben versionsabhängige Bedeutungen. | Jede T-ID mit Versionsstand führen. Fachlich kollidierende Anweisungen vor dem betroffenen Umsetzungsschritt bestätigen. |
| [Referenzlage](v2.0/references/README.md) | Das Originalpaket führt HTML/PNG für S01/S02, frühere S03-Referenzen und S16-Teildemos auf. | In diesem Import liegen die technischen Fachtexte und freigegebenen Screenbeschreibungen. Original-Assets sind im Übergabepaket verfügbar; für ihren separaten Git-Import fehlen die dokumentierte Prüfung von Inhalten und Nutzungsrechten. |
| [Projekt-Roadmap](../development/ROADMAP.md) | Elf vom Projektinhaber als Arbeitsfolge vorgegebene Phasen. | Nur die erste Phase ist beauftragt. |

Herkunft der V1-Kopie: `history/Dokumentation_V1.0_HISTORISCH.zip` in `Volleyball-Performance_Dokumentation_V2.0_Codex.zip`. SHA-256 des inneren Archivs: `ccfb3a6db0abc067c6dd4b18ca6726b5ba7f23dd7f7dc2758a36b04054c1d8a4`. Die importierten V2-Quellen sind mit den Prüfsummen ihres Paketmanifests vergleichbar. Der historische Pakettext beschreibt seinen damaligen Erstellungsstand.

## Widersprüche und Folgen

| Gegenstand | Befund aus den Quellen | Behandlung |
|---|---|---|
| Zugriff N11/N12 | V1 und V2 verlangen eine Geräteautorisierung bis zum Widerruf. Der geprüfte Phase-01-Stand `3963386` hat einen serverseitig geprüften, widerrufbaren Cookie mit absolut 30 Tagen und Ablauf in der Datenbank. | Dauerhafte Geräteberechtigung und technisch begrenzte Sitzung getrennt nachweisen. Vor Bestätigung von N11 Erneuerungs-, Widerrufs- und Recoveryverhalten belegen. |
| Speicherung, Zugriff und Rechte | V1/12 und V2/12 fordern kontrollierten Offlinebetrieb, getrennte Vereinsdaten und einen serverseitigen Rechteentscheid. Vorschaubilder und eine lokale Browserprüfung erbringen dafür keinen Hosted-Nachweis. | Phase 01 trägt Belege getrennt nach CI, isoliertem Supabase-Testprojekt, Vercel und realem Gerät ein. Offene Vollspiel-/Mehrgerätefälle bleiben Folgeaufgaben. |
| Umfang und Planung | Beide Quellen enthalten einen Zehnphasen-Vorschlag, der aktuelle Masterauftrag eine explizite Elfphasen-Folge. V2 S09/S14 enthalten freigegebene Tracking- und Trainingsentwürfe. | Die Elfphasenfolge ist im Arbeitsauftrag festgelegt. Fachumfang und Einordnung der überlappenden Folgephasen erst nach persönlicher Entscheidung verbindlich zuordnen. |
| Live D01/D06, M01/M07, E08/E13–15, D09 | Die V1-Erfassungsmatrix und ältere Tracking-Interaktionen weichen von den 17 Freigaben ab. V2 S04/S05 trennen Felder, Einzelspielerbewertung und Track. Die Angriffsart bleibt aktiv; die Rotationsanimation dauert 400 ms. | Layout-/Interaktionsstand im Freigaberegister erhalten. In Phase 01 bleibt die technische Statusseite bestehen. |
| Statistik G10/G14/G15, P03–P08, N20 | Das frühere VP-Dokument enthält Beispielgewichte und Regelvorschläge. V1/V2 führen konfigurierbare Gewichte. V2 präzisiert Saisonindex, Punktquoten und 3-Spiele-Fenster; die Glättungsformel bleibt offen. | Formeländerungen und Referenzwerte nur mit freigegebenem Stand und deterministischem Test. In Phase 01 werden keine Wertungen implementiert. |
| Berichte, Kader und Zugriff | V2/18 beschreibt S15 mit A4-Vorschau und Einzelspielerablauf, Gastübernahme als neues Profil, Duplikatwarnung sowie einen exklusiven Punkteschreiber neben der Hauptsteuerung. | Das alte VP-Register bleibt als Prüfspur erhalten. Daraus keine CSV-, Zusammenführungs- oder Punktelogik für spätere Phasen ableiten. |
| Referenzprüfung | Aktuelle Originale für S01/S02; ältere Dateien für S03, Teilreferenzen für S16. S04–S15 und S17 sind im Paket textlich spezifiziert. Die zusammengefügte V2-Lesefassung enthält 17 unzutreffende relative Screenlinks. | Das verlinkte Register in Dokument 17 ist der Einstieg. Original-HTML ist kein App-Code. Fehlende Originale und tatsächliche Gerätetests im Prüfbericht benennen. |

## Kontrollweg für Phase 01

GPT Work vergibt die Arbeitspakete, prüft den tatsächlichen Code/Commit, koordiniert die Testinfrastruktur und legt den Phasenbericht vor. Codex implementiert auf dem bestehenden Feature-Branch für PR #1 nach develop. Freigabestand und Abnahmestatus werden über [Master-Checkliste](../requirements/MASTER-CHECKLIST.md) und [Prüfbericht](../reports/PHASE-01-REPORT.md) geführt. Änderungen an Score, Statistik, Bedienkonzept und sicherheitskritischer Schlüsselverwaltung setzen die Entscheidung des Projektinhabers voraus.
