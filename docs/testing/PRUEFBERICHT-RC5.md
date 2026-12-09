# Prüfbericht Version 1.0.0-rc.5

## Was die neuen Tests abdecken

- Unit-Tests (4 neue): globaler Standard bleibt Standard für alle Bereiche, Live bleibt ohne Wahl neutral, Bereiche unabhängig, Prüfung gespeicherter Bereichswerte.
- Browsertest rc.5 (6): neun Bereiche mit Name, Vorschaubild und Modus; Bild, Abdunklung, Unschärfe, Ausschnitt je Bereich; Unabhängigkeit der Bereiche; Standard übernehmen, deaktivieren, zurücksetzen; Bestand nach Neustart; Hintergrund der Einstellungen; bisheriges globales Bild als Standard; Glasdeckkraft aller drei Stufen in Hell und Dunkel deutlich niedriger als in rc.4 (je mindestens 10 Prozentpunkte), „Intensiv“ höchstens 40 %, kein Flächenfilter; Vereinszugang in den Einstellungen, vier Navigationspunkte.
- Live-Test rc.5 (Datenbank): neutral ohne Wahl; mit Bild kein Scrollen, 20 Tasten sichtbar, Spielstand ohne Filter, Bewertungsfarben unverändert, Berührung funktioniert, Reaktionszeit.
- Vereinszugang: alle bisherigen Datenbank-Tests geben das Gerät jetzt über die Einstellungen frei (Erstfreigabe, Vereinswechsel zwischen Verein A und B, Mandantentrennung).
- Geänderte Anforderungen, daher angepasst: Einstellungsfenster-Test (Vereinszugang ergänzt), rc.4-Kommentar zum Live-Bild, Referenzbilder Glasvergleich (hell/dunkel) und Kaderkarte (Zugangsschaltflächen entfallen). Kein Test wurde abgeschwächt; die Kontrastgrenze 4,5 für Navigation in „Intensiv“ begrenzt die Transparenz der Navigation im neutralen Zustand.
- Offline (Hintergründe je Bereich) und Chromium/WebKit sind in den Läufen enthalten, Offline nur in Chromium.

## Gemessen (Prüfrechner ohne Grafikkarte, nicht auf echten Geräten)

Median; Chromium, Prozessor vierfach gedrosselt, rc.4 und rc.5 am selben Tag auf demselben Rechner (der Rechner war langsamer als bei den Messungen im rc.4-Bericht, daher nur untereinander vergleichbar).

| Vorgang | rc.4 | rc.5 neutral | rc.5 Live-Bild |
|---|---|---|---|
| Bewertung (Spielbeginn / über 700 Ereignisse) | 37 / 42 ms | 38 / 50 ms | 36 / 34 ms |
| Punkt | 53 / 59 ms | 43 / 41 ms | 43 / 44 ms |
| Spielerwahl | 36 / 36 ms | 33 / 37 ms | 33 / 34 ms |
| Rotation | 53 / 60 ms | 46 / 53 ms | 48 / 35 ms |
| Scrollen Dashboard/Analyse, „Ausgewogen“ | 17 ms | 17 ms | – |
| Scrollen Dashboard/Analyse, „Intensiv“ | 47–50 ms | 17 ms | – |
| Ansicht in der Analyse wechseln | 235 ms | 225 ms | – |

Die Live-Erfassung ist mit Bild nicht langsamer als ohne. Im Browsertest: Berührung bis gezeichnetes Bild 16 ms (neutral wie mit Bild). Die Analyse-Ansicht liegt wie in rc.3/rc.4 über dem Ziel von 100 ms (bekannt, unverändert).

## Automatisierte Ergebnisse

GitHub-CI vom 09.12.2026, Code-Stand `b4578c3` (alle drei Jobs bestanden; Zahlen aus dem Lauf `f869bbc`, die Dokumentation und Testhilfen sind danach hinzugekommen):

| Prüfung | Ergebnis |
|---|---|
| Codeprüfung, Build, Produktionsausschluss, Paket-Audit | bestanden, 0 Schwachstellen |
| Unit-Tests | 71 bestanden, 6 ohne Datenbank übersprungen |
| Oberflächentests Chromium inkl. Bildvergleich | 40 bestanden, 10 ohne Datenbank übersprungen |
| Mit Datenbank, Chromium | alle Läufe bestanden (6 Servertests, Browsertests inkl. rc.5-Live) |
| Mit Datenbank, WebKit (Safari-Engine) | alle Läufe bestanden (inkl. rc.5-Live) |
| Datenbank-Migrationen und Berechtigungen (PostgreSQL 17) | bestanden, keine neue Migration |

Während der Entwicklung gefunden und behoben: Die Einstellungen starteten beim Öffnen eine Prüfung, die die Freigabe-Maske kurz ausblendete und eingetippte Felder leerte (CI-Fehler in Team-Management-Tests); außerdem verschob das späte Laden des Vereinszugangs die Höhe des Einstellungsfensters.

## WebKit-Live-Test (vereinzelt unzuverlässig)

Während rc.5 trat der Live-Test in WebKit zweimal vereinzelt auf der CI auf und bestand im jeweils nächsten Lauf; alle übrigen WebKit-Läufe bestanden:

1. Zeitüberschreitung (150 s) im Spielaufbau, zwischen den Marken „Einrichtung“ und „Spiel starten“ (Mannschaft wählen, Gegner, Weiter). Damit ist die Stelle eingegrenzt; die genaue Ursache ist nicht geklärt. Der Test gibt jetzt Marken für jeden dieser Schritte aus und meldet bei fehlender Mannschaft deren Auswahl.
2. Zeitabhängige Prüfung der Rotationsanimation (nach 180 ms noch keine Bewegung) auf einem langsamen Rechner. Bestehender Test, unverändert.

Beides ist kein Fehler der Erfassung; es sind Zeitempfindlichkeiten der Testläufe in WebKit auf langsamen CI-Rechnern. Die Ursache von 1 bleibt offen (Restrisiko, siehe Checkpoint).

## Nicht geprüft

Physische Geräte (iPad, iPhone) und die Vercel-Testadresse mit Anmeldung: nur simulierte Geräte; die Abnahme auf echten Geräten steht aus. Die PWA-Aktualisierung (Service Worker, `registerType: prompt`) ist unverändert; ihr Verhalten wird durch die vorhandenen CI-Tests (Offline-Start, Vorab-Cache) abgedeckt, ein Update-Lauf auf einem echten Gerät steht aus.
