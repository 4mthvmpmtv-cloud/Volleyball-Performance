# P01-INFRA · Vercel-Testumgebung und unabhängige Abnahme

1. **Auftrags-ID.** P01-INFRA

2. **Phase.** 01 · Projektgrundlage

3. **Ausgangssituation.** CI, Vercel-Konfiguration und Server-Handler existieren. Supabase ist erreichbar und beide Testmigrationen bestehen. Eine verifizierte private Vercel-Testadresse steht zum Auftragsbeginn aus.

4. **GitHub-Stand.** Prüfbasis 3963386 im offenen PR #1 gegen develop. main und develop standen auf 718fd29. Vor jeder Bearbeitung neuesten Remote-Head prüfen, vorhandene Folgeänderungen erhalten und bereits erledigte Punkte nur nachtesten.

5. **Branch.** feature/phase-01-foundation · PR #1 weiterführen.

6. **Relevante Dokumente.** vercel.json, .github/workflows/ci.yml, api/session.ts, server/supabase.ts, docs/testing/PHASE-01-TESTUMGEBUNG.md, docs/testing/PHASE-01-GERAETETESTS.md. Arbeitsregeln und aktuelle Projektfreigaben stehen in AGENTS.md, MASTER-PROMPT.md und MASTER-CHECKLIST.md unter docs/requirements/ für die beiden Masterdokumente.

7. **Anforderungs-IDs.** VP-15-002, VP-15-005a, VP-16-005, VP-01-007b, T01; QA03/04/12/14/30/48 jeweils nur für den vorliegenden Funktionsumfang.

8. **Implementierungsauftrag.** Verknüpfung mit bestehendem Vercel-Testprojekt prüfen, feste Test-Origin und Branchzuordnung verifizieren. Preview-Konfiguration auf Test-Supabase begrenzen. Für den aktuellen Commit nur eine isolierte Testbereitstellung durchführen. Mit zwei synthetischen Vereinen die gehostete Session-API laut Betriebsanleitung durchlaufen. Bei fehlendem Vercel-Zugang den genauen benötigten Kontoschritt benennen.

9. **Technische Rahmenbedingungen.** Nur kostenlose, bereits zugängliche Testumgebung. VITE_APP_ENV=test im Build; APP_ORIGIN, SUPABASE_URL und SUPABASE_SECRET_KEY in der geschützten Preview-Runtime. Host-, DB-, PWA- und Speichertrennung prüfen.

10. **Designvorgaben.** Die 17 iPad-Oberflächen sind visuell freigegeben. Die technische Statusoberfläche bleibt Prüfgegenstand der Phase 01. iPad quer, iPhone hochkant und Desktop bei betroffenen Abläufen berücksichtigen.

11. **Abnahmekriterien.** Geschützte HTTPS-Testadresse, Commit, Testmanifest und Deployment-Ziel belegt. API ohne Sitzung 401, falscher Origin 403, gültige Anmeldung 201, Widerruf 204, Folgezugriff 401. Testfehler mit Commit und Reproduktion.

12. **Pflichttests.** npm run check; Test- und Produktionskonfiguration bauen; Playwright gegen Test-Build; npm audit --audit-level=moderate; beide CI-Jobs prüfen. Gehostete HTTP-Tests getrennt. iPad quer und iPhone hochkant nach Anleitung als manuelle Prüfpunkte ausweisen.

13. **Sicherheit.** Servergeheimnisse weder in VITE_* setzen noch in Bundle oder Logs kopieren. Testzugriff beschränken. Keine Basic-Auth-Umgehung, keine kostenpflichtige Option, kein Produktivdeploy.

14. **Dokumentation und Übergabe.** Im PR die Auftrags-ID, Basis- und Ergebnis-Commit, Dateien, betroffene Anforderungs-IDs, Testbefehle, Ist-/Soll-Ergebnis, Umgebung, bekannte Fehler, Restpunkte und nächsten Schritt nennen. Status und Nachweise an GPT Work zur unabhängigen Prüfung zurückgeben.

15. **Erwartete Ergebnisse.** Test-URL und CI-/Deployment-Nachweise oder konkretes Zugangshindernis. GPT Work wiederholt zentrale Tests unabhängig, entscheidet über den technischen Status und legt die persönliche Abnahme vor.

16. **Nicht erlaubte Änderungen.** Keine Änderungen auf main, keine Produktivveröffentlichung, kein Start von Phase 02, keine Änderung von Spielregeln, Statistik oder freigegebenen Oberflächen. Keine destruktiven Datenbankoperationen oder kostenpflichtigen Dienste.
