# Datenverträge und Invarianten – technischer Entwurf

**Status:** Vorschlag zur Umsetzung, keine abgenommene Datenbankmigration. Bestehendes Schema der Phase 01 prüfen und kompatibel erweitern; keine doppelte Quelle der Wahrheit.

| Objekt | Mindestinformationen / Invarianten |
|---|---|
| Verein / Gerät | eindeutige ID, Vereinskontext, Status, sichere widerrufbare Autorisierung; keine Klartext-Verwaltungsschlüssel |
| Mannschaft / Saison / Spieler | stabile Identität je Verein; Mitgliedschaft Team/Saison, Haupt-/Nebenposition, optionale Nummer, aktiv/inaktiv, Historie |
| Regelvorlage | versionierte Wettbewerbsvorgaben, Sieg-/Satzregeln, Seitenwechsel, Wechsel, Auszeit und Mixed-/Libero-Regeln |
| Spiel / Satz | ID, Verein/Team/Saison/Wettbewerb/Gegner/Turnier, Regelversion, Status, Startaufstellung, Aufschlagrecht, Seite, Ergebnis; Status unvollständig separat |
| Ballwechsel | tatsächlicher Punktgewinner, Aufschlagseite vor Punkt, Vor-Ballwechsel-Rotation und 6er-Aufstellung, Satz, Reihenfolge; nicht aus Aktionsqualität ableiten |
| Bewertung | Event-ID, Spieler-ID, Disziplin, Qualitätstyp/Wert, ggf. Angriffstechnik, Satz und optional eindeutiger Ballwechselbezug, Formelversion; kein automatischer Punkt |
| Track | eigenständige Event-ID, Satz, Koordinaten, physische Orientierung/Team-ID, Reihenfolge, optional eindeutiger Ereignisbezug; außerhalb separat erkennbar |
| Ereignisse / Korrektur | ID, Autorgerät, Zeit/Serverreihenfolge, Typ und Bezug, vorher/nachher oder deterministischer Reducer, Undo-/Korrekturreferenz, Grund; Audit erhalten |
| Gewichtung | Team/Position, optional individuelle Mitgliedschaftsüberschreibung, Gültigkeits-/Versionsbezug, Summe 100; keine künstlichen Defaults |
| Turnier | freie Spielsammlung, Zeitraum, Kader, Gegnerliste, Regelvorlage, Status; keine erzwungene Turnierphase |
| Athletik | Spieler-ID, Test-/Methodenversion, Datum, passende Standreichhöhe als Snapshot, erreichte Höhe, Versuch(e), Best-/Mittelwert, optionale Körperdaten |
| Übung | ID/Name/Kategorie/Material/Dauer/Beschreibung, statische Startobjekte mit stabilen IDs, Bewegungsphasen geordnet, je Phase Dauer/Name und Zielposition je bewegtem Objekt |
| Trainingsvorlage | Name, geordnete Übungsreferenzen und Zeitblöcke; Umgang mit später geänderter Übung definieren; keine Leistungsdaten |
| Berichtsfreigabe | Token serverseitig geschützt, Scope Verein/Team/Spielauswahl/ggf. Spieler, Design, Erzeugungs-/Datenstand, Widerruf; kein Zugriff über Scope hinaus |
| Gerätepräferenzen | lokal: Darstellung, Palette, Layout, Bildreferenz, Blur/Dim/Ausschnitt, Vergleichsvorauswahl, Sprache, Kürzel, Animation, PDF-Modus; nicht gemeinsame Regeln |

## Ereignis- und Sync-Vorschlag
Lokal atomar Rohereignis und Outbox speichern; eindeutige ID zur Idempotenz. Server prüft Gerät, Verein, laufendes Spiel, konkrete Schreibberechtigung, Version und Domänenregeln; akzeptiert oder weist nachvollziehbar zurück. Ack markiert synchronisiert, Retry identische ID. Realtime verteilt autoritative Zustände; Konflikte nicht durch blindes last-write-wins bei Spielpunkten lösen. Widerruf kann offline nicht sofort erkannt werden; serverseitig nicht autorisierte Rückübertragung ablehnen und sichtbar behandeln. Genaue Merge-/Undo-/Handover-Semantik vor Implementierung freigeben (T05/T06/T10/T13).

## Rechenvertrag
Alle Aggregate aus gültigen, nicht widerrufenen Rohereignissen und identischer Formel-/Gewichtsversion; null von 0 unterscheiden, keine Rundung vor Aggregation, Anzeigepräzision offen. Gemeinsame Scopes und Filternormalisierung. Fehlende Datensätze nicht interpolieren. Heatmap aus realen Tracks, Teamfarbe separat von Qualität. Spiel- und Trainingsstatistik strikt getrennt. Siehe 06/07.

## Datenschutz und Betriebsgrenzen
Keine realen Spieler-/Jugenddaten, privaten Fotos oder Schlüssel in GitHub/öffentlichen Logs. Storage- und Realtime-Rechte ebenso prüfen wie SQL/API. Lokale Daten begrenzen, ausstehende Aktionen niemals durch Bereinigung verlieren. Verantwortlichkeiten, Einwilligung bzw. geeignete Rechtsgrundlage, Aufbewahrung/Löschung, Zugriffs- und Wiederherstellungskonzept vor Produktivbetrieb klären. Keine Aussage über rechtliche Konformität ohne entsprechende Prüfung.
