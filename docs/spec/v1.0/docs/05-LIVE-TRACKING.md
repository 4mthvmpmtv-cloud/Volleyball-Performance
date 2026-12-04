# Live-Erfassung & Spielfeld

**Bezug:** D, E, M, P01–02 · Designregelwerk V1.0

## Erfassung
Wettkampfanzeige: Mannschaftslogos, große Punkte, Satzstand, Aufschlagindikator, sichtbare Plus-Buttons und getrennte Korrektur. Spieler mit Name, Spiel- und Rotationsposition, Trikotnummer optional. Reihenfolge Aufschlag → Block → Annahme/Feldabwehr → Zuspiel → Angriff. Kein Dankeball. Legende ausklappbar. Permanente Undo-Schaltfläche, Floating-Menü, Teamperformance, Verbindungs-/Sync-Status und kompakte Erfasserprofile. Auswahl im Feld und Matrix synchron; keine Nummernreihe.

| Disziplin | Qualitätsstufen / Ereignisse |
|---|---|
| Aufschlag | Fehler, Neutral, Gut, Sehr gut; Ass per Doppeltipp |
| Block | Fehler, Neutral, Gut, Sehr gut; Killblock per Doppeltipp |
| Annahme/Feldabwehr | Fehler, Schlecht, Neutral, Gut, Perfekt (Doppeltipp) |
| Zuspiel | Fehler, Schlecht, Neutral, Gut, Perfekt (Doppeltipp) |
| Angriff | Fehler, Geblockt (Doppeltipp), Schlecht, Gut, Perfekt (Doppeltipp); kein Neutral |

Angriffstechnik: Starker Angriff Standard, Lob, PowerTip, BlockOut als Sonderwahl. Die genaue Zuordnung von Doppeltipp zur Schaltfläche und Wertung eines geblockten, aber weitergespielten Angriffs ist vor Implementierung zu bestätigen. Zwei Taps für ein Maximum sollen als eine Bewertung gelten (Konsolidierungsvorschlag); keine doppelte Aktion oder blockierende Erfassung. Statistik erzeugt niemals Spielpunkte. Fachliche Bewertung siehe 06.

## Spielfeld
Horizontal, vollständiges Feld plus Auszonen; orange innen, blau außen; Erfasserperspektive entsprechend Erfasserseite und realen Seitenwechseln. Direkte Spielerwahl mit grüner Umrandung, vorausgewählter Aufschläger bei neuem eigenem Aufschlag. Grundrotation statt taktischer Laufwege; kurze Gleitbewegung. Rotation vor/zurück plus Editor; ausklappbare Bank. Feldspieler, dann Ersatz wählen; nur beteiligte Spieler zeigen und Regelprüfung durchführen.

## Tracking
Separater Modus mit Schalter. Zuerst Position antippen, dann Spieler/Bewertung; zuletzt erfasste Ballposition anzeigen. Koordinaten, Satz, Seitenorientierung, Disziplin, Spieler, Bewertung, optional Angriffstechnik und zugehörigen Ballwechsel speichern. Einheitliches Koordinatensystem und eindeutige Bedeutung der Position je Disziplin sind technische Entwurfsaufgaben; keine Flugbahn oder Angriffsausgangsposition aus nur einem Punkt ableiten. Historische Heatmaps pro Satz mit tatsächlicher Orientierung. Kein 3D-Replay im vereinbarten Umfang.

## Abnahme
Jede Stufe und Sondertechnik testen, schnelle Eingaben/Undo, direkter Spielerwechsel, Tracking in beiden Feldrichtungen, Auszonen, Wiederöffnung und Wechsel. Doppeltipp darf weder zwei Kontakte noch zwei Punkte erzeugen.
