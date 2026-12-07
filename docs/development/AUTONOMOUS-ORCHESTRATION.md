# Autonome Orchestrierung V4.1

Issue #4 ist der zentrale Auftrag. Der erste offene Entwicklungs-PR ist #3; seinen aktuellen Head und Nachweise vor Änderungen prüfen. Keine parallelen Änderungen desselben Codes.

## Zustandsmaschine
QUEUED → IMPLEMENTING → CI → INDEPENDENT_REVIEW → ACCEPTED → MERGED → nächste Phase. Bei Fehlern zurück zur Implementierung, bei Kontingent oder fehlenden Rechten BLOCKED mit konkretem nächsten Schritt. Jeder Übergang speichert Phase, Issue, Branch, PR, Commit, Prüfnachweise und nächsten Schritt. Ein aktiver Schreiber pro Branch. Work prüft unabhängig; Codex darf seine eigene Phase nicht abnehmen. Nur develop als Merge-Ziel. Physische Tests in Schlussabnahme.

## Aktivierung
Ein GitHub Issue ist kein Codex-Trigger. Vor Aktivierung muss eine tatsächlich verfügbare Codex-Auftragsschnittstelle mit vorhandenen Berechtigungen nachgewiesen werden. Alternativ offizieller Codex-GitHub-Action-Workflow mit geschütztem API-Secret, separaten minimal berechtigten Jobs für Patch-Erzeugung und Veröffentlichung, unveränderlichen Action-Versionen, autorisierten Aufträgen, Concurrency-Sperre, begrenzten Wiederholungen und Kostenfreigabe. Keine Ausführung von untrusted Issue-Text als Shell. Keine Secrets in Prompts, Logs oder Repository. Geplante GitHub-Workflows benötigen grundsätzlich die Default-Branch-Konfiguration; main bleibt ohne persönliche Freigabe unverändert. Kein kostenpflichtiger Lauf ohne Zustimmung.

## Nachweis vor Betriebsfreigabe
Autorisierter Testauftrag startet ohne manuelles Kopieren, erzeugt überprüfbaren PR/CI-Nachweis, unabhängige Prüfung und Folgeauftrag werden ausgelöst. Unterbrechung und Wiederaufnahme aus Checkpoint separat nachweisen. Bis dahin Status: NICHT AKTIVIERT. Keine erfundenen Nachweise.

## Schlussabnahme
Nach Phase 11 geschützte Testadresse, Commit, synthetische Daten, Testbericht, Restrisiken und zentrale Checkliste (Markdown und PDF) mit Anforderungs-ID, Gerät, Handlung, Soll-Ergebnis, automatisiertem Nachweis, persönlicher Bewertung und Fehlerfeld. Keine Produktivfreigabe ohne Eigentümer.
