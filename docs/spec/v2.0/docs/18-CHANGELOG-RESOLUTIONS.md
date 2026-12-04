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
