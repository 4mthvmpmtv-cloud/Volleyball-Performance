# Bewertungs- und Performance-Engine

**Bezug:** G10–14, G22–25, N18–22, P01–10 · Designregelwerk V2.0

## 1. Freigegebene Skala
| Qualität | Wert |
|---|---:|
| Fehler | 0 % |
| Schlecht | 25 % |
| Neutral | 50 % |
| Gut | 75 % |
| Sehr gut | 90 % |
| Maximum (Ass/Killblock/Perfekt) | 100 % |

Nur tatsächlich verfügbare Qualitätsstufen der jeweiligen Disziplin verwenden. Neutral nur in vier Disziplinen, nicht Angriff. Keine Startgutschrift von 50 %. Keine automatische Punktveränderung durch Bewertungen. Geblockt: explizite Klassifikation noch offen (nicht stillschweigend 0 oder 25 zuordnen). Aktionstyp und Qualitätswert getrennt speichern.

## 2. Absolute Disziplinperformance
Für eine Auswahl S mit n gültigen Aktionen einer Disziplin d: Q_d = Summe der Qualitätswerte / n. Bei n=0: nicht verfügbar (NULL), nicht 0 %. Über mehrere Spiele werden alle Aktionen derselben Disziplin zusammengeführt; niemals Spiel-Prozentwerte ungewichtet mitteln. Neutral zählt im Nenner und mit 50 im Zähler. Ausschließlich gültige, nicht rückgängig gemachte Aktionen.

Beispiel: 2 Fehler + 3 Neutral + 5 Gut + 6 Sehr gut + 4 Asse = 20 Aktionen; (0 + 150 + 375 + 540 + 400)/20 = 73,25 %. Weitere Gut-Aktion: 1540/21 = 73,333… %. Bei bisheriger Leistung über 75 % kann eine Gut-Aktion die Performance hingegen senken. Kein Fehler in der Formel.

## 3. Gesamtperformance
Team: fünf Disziplinen mit je 20 % Grundgewicht. Spieler: Gewichte je Mannschaft/Position, individuelle Überschreibung möglich; keine fest vorgegebene Positionsmatrix. Gewichte fachlich gemeinsam gespeichert, nicht je Gerät. Für vorhandene Disziplinen mit positiven Gewichten: Q = Summe(w_d × Q_d) / Summe(w_d). Fehlende Disziplinen aus Zähler und Nenner entfernen, Hinweis neben Gesamtwert; keine bewertbaren gewichteten Disziplinen = NULL. Ein tatsächlicher Wert 0 bleibt erhalten. Beispiel Team mit 80/60/fehlend/90/70 = 75 %, Hinweis: eine Disziplin fehlt. 5 Aktionen je Disziplin sind Mindestwert für Warnhinweis; 1–4 gültige Aktionen: Wert anzeigen und warnen, nicht automatisch auslassen; 0: nicht verfügbar. Keine Rundung vor Aggregation; Anzeigepräzision als UI-Parameter noch festlegen.

Gewichtsvalidierung gemäß 12 V1.0: nichtnegative Gewichte, Summe 100 %; Vorschau in 5-Prozentpunkt-Schritten, exakte Eingabeschritte noch zu bestätigen. Fehlt der Mannschaftsstandard und die Spielerüberschreibung, vorläufig keinen individuellen Gesamtwert anzeigen (kein erfundener Fallback). Die endgültige Fallback-Regel ist offen; keine vorgegebenen Beispielgewichte in Produktivdaten übernehmen. Positionszuordnung bei Rollenwechsel und historischer Gewichtsstand vor Implementierung entscheiden. Frühere Anforderung positionsabhängiger Modus optional für Wettkampfsysteme; Hobby/Mixed gleichmäßig als bisheriger Standard, konkrete Aktivierung prüfen.

## 4. Persönlicher Leistungsindex
I = 100 × Q_aktuell / Q_Referenz. Absolute Performance 0–100 %, Index ohne obere 100er-Grenze. Referenz des Index: eigene frühere Spiele der aktuellen Saison. Der frei wählbare Vergleich im Radar (N20, 07/16) ist davon getrennt und ändert den Index nicht. Aktuell betrachtete Spiele aus Referenz ausschließen, keine Zukunftsdaten (technische Konkretisierung). Referenz fehlend oder 0: Index nicht berechenbar, keine erfundene 100. Vergleichsberechnungen müssen identische Bewertungsgrundlagen verwenden oder Abweichung sichtbar kennzeichnen. Beispiel 84/75×100 = 112; 12 % relativ besser, 9 Prozentpunkte absolut. Index nicht als Prozent formatieren. Bei unterschiedlichen Disziplinabdeckungen Vergleichbarkeit kennzeichnen; genaue Auswahl einer gemeinsamen Disziplinbasis ist offen.

## 5. Zeitreihen und Ereignisse
Rollierender Durchschnitt 3 Spiele. In 06/07 wurde ein arithmetisches Mittel dreier einzelner Spiel-Disziplinwerte gezeigt, während V1.0 eine aktionsgewichtete Zusammenführung vorgeschlagen hatte. Die Aggregation über einen frei gewählten Zeitraum bleibt eindeutig aktionsgewichtet; die genaue Glättungsdefinition (3 Spielmittel vs. gepoolte Aktionen, Lücken/Teilfenster) ist fachlich offen. Bis Freigabe keine unterschiedlichen Implementierungen oder erfundene Werte. Vorschau zeigte erst ab drittem vollständigem Messpunkt eine geglättete Linie. Turnier-Tagesverlauf kann Einzelspielwerte zeigen. Vor/Nach Auszeit oder Wechsel je 3 abgeschlossene Ballwechsel im selben Spiel; keine Wiederholung erfundener Daten, verkürztes Fenster kennzeichnen. Überschneidende Ereignisse anzeigen; kein Kausalitätsversprechen. Ballwechsel an den manuell erfassten Spielpunkten orientieren, nicht an Aktionsqualität.

## 6. Weitere Kennzahlen getrennt halten
Ballkontakte = gültige erfasste Aktionen, keine Schätzung realer unaufgezeichneter Kontakte. Assquote = Asse/Aufschläge; Killblockquote analog, nur passende direkte Ereignisse zählen. Effizienz etwa (direkte gewonnene − direkt verlorene Aktionen)/Versuche, nur wenn diese Ereignisse fachlich eindeutig erfasst sind; negative Werte möglich. Punktquote nur direkte Punktaktionen je Versuch, nicht Qualitätswert und nicht tatsächliche Mannschaftspunkte. Exakte Effizienzdefinitionen für Angriff/Block, geblockt/weitergespielt und eventuelle zusätzliche Punktklassifikation sind offene fachliche Entscheidungen, keine freigegebenen Formeln.

## 7. Versionierung
Fest programmierte Formeln; Änderung nur durch Softwareupdate. Vor historischer Neuberechnung Entscheidung gemäß N22. Rohaktionen unverändert nachvollziehbar, Formel-/Gewichtsversion speichern (technische Empfehlung). Berichte und Analysen müssen dieselbe Berechnungsbibliothek nutzen. Kein stilles Umschreiben historischer Werte.

## 8. Pflicht-Tests
0/1/4/5 Aktionen, fehlende Disziplin vs 0 %, Neutral 50, alle Maxima 100, ungleiche Spielumfänge, individuelle Gewichte, Referenz 0/fehlend, Index >100, Undo, unterschiedliche Datenabdeckung, Wechsel der Gewichtung und Formelversion. Beispiel oben als deterministischer Unit-Test.

## Annahme- und Aufschlag-Punktquote (08 V1.2)
Annahme-Punktquote = gewonnene Ballwechsel bei gegnerischem Aufschlag / alle Ballwechsel bei gegnerischem Aufschlag × 100. Aufschlag-Punktquote analog bei eigenem Aufschlag. Aufschlagfehler eingeschlossen; Nenner 0 = NULL. Punktbilanz = gewonnen − verloren. Ballwechsel vor Rotation und Wechsel der neuen Situation zuordnen. Bezeichnungen Side-Out/Breakpoint im UI und PDF durch diese deutschen Begriffe ersetzen. Diese Quoten nicht mit Annahmequalität, Assquote, direkter Angriffs-Punktquote oder Effizienz verwechseln.
