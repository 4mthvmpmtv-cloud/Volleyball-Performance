# Entwicklung und Abnahme · V4.0 vom 06.12.2026

## Ergänzung V4.1 vom 07.12.2026

GPT Work pflegt während der Entwicklung die [persönliche Schlussabnahme A–I](../testing/FINAL-ACCEPTANCE-CHECKLIST.md). Pro Phase neue Funktionen ihren fachlichen IDs und persönlichen Prüfpunkten zuordnen, Schritte an die reale Oberfläche anpassen und automatisierte Ergebnisse am geprüften Commit belegen.

Zur Übergabe nach Phase 11 gehören die geschützte Vorschau, getrennte synthetische Testvereine, Beispielkader, Spiele und Turniere, die aktuelle Checkliste als Markdown und druckbare PDF, eine Installationsanleitung für iPhone und iPad, der gemessene Zeitbedarf eines Probedurchlaufs als Grundlage der Schätzung, Versionsnummer und Commit-ID. Dazu die vollständige Anforderungs- und Testmatrix, bekannte Einschränkungen und verbleibende technische Restrisiken bereitstellen. Vorher die komplette Regressionssuite und den Designabgleich kontrollieren.

Während der persönlichen Schlussabnahme erfasst der Projektinhaber Befunde direkt an den Prüfnummern. GPT Work priorisiert die Befunde, übergibt Codex reproduzierbare Nachbesserungsaufträge und prüft die Regressionen. Erneut vorzulegen sind betroffene Fälle und nachweislich betroffene Folgeabläufe. Eine vollständige Wiederholung erfordert erhebliche übergreifende Änderungen. Die technische Zwischenabnahme erteilt GPT Work. Die Entscheidung zur Produktivveröffentlichung liegt beim Projektinhaber.

## Verantwortlichkeit und Freigabe

GPT Work leitet das Projekt und entscheidet anhand der Nachweise über die technische, funktionale und visuelle Zwischenabnahme. Codex implementiert und testet. Die persönliche Freigabe des Projektinhabers bleibt für Änderungen an main und die Produktivveröffentlichung erforderlich. Die ursprünglichen persönlichen Zwischenabnahmen und physischen Pflichtprüfungen sind ab Phase 03 durch diesen Ablauf ersetzt. Historische Abnahmen bleiben als solche erhalten.

Innerhalb der bestehenden Testinfrastruktur sind Feature-Branches und PRs, automatisierte Tests, synthetische Testdaten und deren kontrollierte Bereinigung, geprüfte additive Migrationen im Supabase-Testprojekt cpwnbzumbysoaxvcbcoo, geschützte Vercel-Previews sowie temporäre private Testfreigaben mit anschließendem Widerruf delegiert. GPT Work kontrolliert Widerruf und Zielumgebung. Daten, Berechtigungen, Kosten und Endpunkte im Produktivbetrieb sind von dieser Freigabe ausgenommen.

## Ablauf je Phase

1. Aktuellen develop-Stand, Roadmap, Entscheidungen, Design und Anforderungs-IDs abgleichen. Bereits getestete Komponenten weiterverwenden.
2. GPT Work hinterlegt den Codex-Auftrag mit Branch, Quellen, Lieferumfang, Grenzen, Akzeptanzkriterien und verpflichtenden Tests im Repository. Nach Möglichkeit direkt an Codex übergeben.
3. Codex implementiert im Feature-Branch, sichert Zwischenstände und öffnet einen PR nach develop. Er dokumentiert Befehle, Commit, Umgebung und Ergebnisse. Fehlende oder übersprungene Nachweise bleiben offen.
4. GPT Work prüft Diff, CI und die risikoreichen Bedien- und Datenpfade unabhängig. Screenshot-Vergleiche beziehen sich auf die schriftlichen Freigaben und tatsächlich vorhandenen Originale. Erforderliche Korrekturen gehen mit Regressionskriterium an Codex.
5. GPT Work entscheidet nach erfolgreicher Nachprüfung über die Zwischenabnahme. Blockierende Fehler, fehlgeschlagene Pflichtprüfungen oder fehlende Nachweise verhindern den Merge. Dokumentierte physische Restrisiken werden gesondert bewertet.
6. Freigegebenen PR nach develop integrieren. Merge-SHA und CI kontrollieren. Checkliste, Projektstatus, Bericht, Entscheidungen und Übergabe aktualisieren. Folgephase auf dem integrierten Stand beginnen.
7. Phase 11 endet mit Gesamtbericht, bekannten Restrisiken und einer Entscheidungsvorlage zur Produktivfreigabe.

## Eskalation

Den Projektinhaber einbeziehen, wenn Anforderungen substanziell undefiniert oder unauflösbar widersprüchlich sind, Berechtigungen fehlen, Zusatzkosten entstehen, erhebliche Sicherheitsrisiken oder potenziell irreversible Änderungen vorliegen, sowie zur finalen Produktivfreigabe. Fachliche Anforderungen, Mandantentrennung und freigegebene Designreferenzen gelten weiterhin. Historische Daten bleiben erhalten. Secrets und personenbezogene Daten gehören weder in das Repository noch in Protokolle.

## Nachweise

Der Phasenbericht ordnet jeder Pflichtanforderung den Test, geprüften SHA, Umgebung, Ergebnis und Beleg zu. Zwischen implementiert, automatisiert getestet, unabhängig bestätigt, offen und abgenommen unterscheiden. Simulator, Browser-Viewport und physisches Gerät jeweils ausdrücklich benennen. Tatsächliche Geräteeigenschaften wie iOS-Speicherbereinigung, thermische Drosselung, Hardware-GPU und Systemdialoge nur bei vorhandener physischer Evidenz als geprüft führen. Die Teststrategie steht im [Testplan](../testing/TEST-PLAN.md).
