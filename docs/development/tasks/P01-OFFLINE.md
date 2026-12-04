# P01-OFFLINE · Architektur und lokale Wiederherstellung

1. **Auftrags-ID.** P01-OFFLINE

2. **Phase.** 01 · Projektgrundlage

3. **Ausgangssituation.** Der React-/TypeScript-/Vite-Einstieg, statischer PWA-Cache, getrennte API und Dexie v1 sind vorhanden. Zwei ursprüngliche Tests belegen Transaktion und Rücknahme bei Fehlern.

4. **GitHub-Stand.** Prüfbasis 3963386 im offenen PR #1 gegen develop. main und develop standen auf 718fd29. Vor jeder Bearbeitung neuesten Remote-Head prüfen, vorhandene Folgeänderungen erhalten und bereits erledigte Punkte nur nachtesten.

5. **Branch.** feature/phase-01-foundation · PR #1 weiterführen.

6. **Relevante Dokumente.** docs/architecture/ARCHITECTURE.md, docs/architecture/ACCESS-AND-OFFLINE.md, docs/testing/TEST-PLAN.md, src/core/database/localDatabase.ts, e2e/foundation.spec.ts. Arbeitsregeln und aktuelle Projektfreigaben stehen in AGENTS.md, MASTER-PROMPT.md und MASTER-CHECKLIST.md unter docs/requirements/ für die beiden Masterdokumente.

7. **Anforderungs-IDs.** VP-01-001a, VP-01-002a, VP-01-004a/b, VP-15-002; Teilnachweis für V2-T04 und QA12/30.

8. **Implementierungsauftrag.** Prüfe einen ausstehenden Befehl und die Metadaten nach Schließen und Wiederöffnen der Datenbank. Prüfe die Trennung der Umgebungen auch bei gleicher Browser-Origin. Ergänze fehlende Regressionstests einmalig. Prüfe den PWA-Wiederanlauf und den Ausschluss von API-Antworten vom Cache.

9. **Technische Rahmenbedingungen.** Browser-UI, fachliche Berechnung und Datenzugriff getrennt halten. Bestehende DB-Versionen und ausstehende Kommandos erhalten. Programmteile nur bei einem reproduzierbaren Fehler ändern.

10. **Designvorgaben.** Die 17 iPad-Oberflächen sind visuell freigegeben. Die technische Statusoberfläche bleibt Prüfgegenstand der Phase 01. iPad quer, iPhone hochkant und Desktop bei betroffenen Abläufen berücksichtigen.

11. **Abnahmekriterien.** Nach dem Wiederöffnen erscheinen dieselbe Ereignis-ID, der ausstehende Status und die zugehörigen Metadaten. Eine getrennte Umgebung sieht weder Kommando noch Metadaten. Ein fehlgeschlagener Transaktionsschritt hinterlässt keinen Teilzustand.

12. **Pflichttests.** npm run check; npm test -- src/core/database/localDatabase.test.ts; VITE_APP_ENV=test npm run build; npm run test:e2e mit verfügbarem Chromium. Echte iOS-Neustarts separat protokollieren.

13. **Sicherheit.** In Testdaten synthetische Kommandos verwenden. Serverantworten, Sitzungsmerkmale und Spielerdaten vom statischen Cache ausschließen.

14. **Dokumentation und Übergabe.** Im PR die Auftrags-ID, Basis- und Ergebnis-Commit, Dateien, betroffene Anforderungs-IDs, Testbefehle, Ist-/Soll-Ergebnis, Umgebung, bekannte Fehler, Restpunkte und nächsten Schritt nennen. Status und Nachweise an GPT Work zur unabhängigen Prüfung zurückgeben.

15. **Erwartete Ergebnisse.** Prüfbarer Testdiff mit Einzelbefunden. Die vier Dexie-Tests einschließlich Wiederöffnen und Umgebungstrennung liefen am 01.12. lokal erfolgreich. Prüfer reproduziert sie auf dem gemeinsamen Endstand.

16. **Nicht erlaubte Änderungen.** Keine Änderungen auf main, keine Produktivveröffentlichung, kein Start von Phase 02, keine Änderung von Spielregeln, Statistik oder freigegebenen Oberflächen. Keine destruktiven Datenbankoperationen oder kostenpflichtigen Dienste.
