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
