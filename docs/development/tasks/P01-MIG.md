# P01-MIG · Datenbank, Sessions und Vereinsgrenzen

1. **Auftrags-ID.** P01-MIG

2. **Phase.** 01 · Projektgrundlage

3. **Ausgangssituation.** Die bestehende Sitzungs-API und zwei Migrationen liegen auf dem Feature-Branch. Das Supabase-Testprojekt registriert foundation als 20261201135835 und device_sessions als 20261201135853.

4. **GitHub-Stand.** Prüfbasis 3963386 im offenen PR #1 gegen develop. main und develop standen auf 718fd29. Vor jeder Bearbeitung neuesten Remote-Head prüfen, vorhandene Folgeänderungen erhalten und bereits erledigte Punkte nur nachtesten.

5. **Branch.** feature/phase-01-foundation · PR #1 weiterführen.

6. **Relevante Dokumente.** docs/architecture/DATABASE.md, docs/architecture/ACCESS-AND-OFFLINE.md, docs/testing/PHASE-01-TESTUMGEBUNG.md, supabase/migrations/, supabase/tests/, server/session.ts. Arbeitsregeln und aktuelle Projektfreigaben stehen in AGENTS.md, MASTER-PROMPT.md und MASTER-CHECKLIST.md unter docs/requirements/ für die beiden Masterdokumente.

7. **Anforderungs-IDs.** VP-01-007a/b, VP-01-008a, VP-02-009a/b; N11, T02/T03 und QA14/33/34 als zugehörige Teilkriterien.

8. **Implementierungsauftrag.** Dateinamen und Pfadbezüge mit den tatsächlich angewandten Versionen in Einklang bringen. Auf frischer Wegwerf-DB beide Migrationen ausführen. Hosted-Migrationsstand lesend vergleichen und Tabellenrechte, erzwungene RLS sowie RPC-Rechte erfassen. Technische Vorschläge für N11 vorlegen: Dauerberechtigung des Geräts bis Widerruf, mit rotierenden, kurzlebigen Sitzungstoken. Die aktuelle Sitzung verlangt nach 30 Tagen einen neuen Schlüssel. Vor sicherheitsrelevanter Änderung ein bestätigtes Gerätemodell abwarten.

9. **Technische Rahmenbedingungen.** Postgres/PostgREST, drei bestehende Tabellen und Same-Origin-API wiederverwenden. Keine klassischen Konten. Keine Neuinstallation auf dem bereits migrierten Testprojekt.

10. **Designvorgaben.** Die 17 iPad-Oberflächen sind visuell freigegeben. Die technische Statusoberfläche bleibt Prüfgegenstand der Phase 01. iPad quer, iPhone hochkant und Desktop bei betroffenen Abläufen berücksichtigen.

11. **Abnahmekriterien.** Je zwei Vereine und mehrere Geräte: valide Sitzung, Ablehnung falscher Schlüssel, kein fremder Vereinszugriff, dauerhafter Widerruf und gesperrte Direktzugriffe mit Browserrollen. Sitzungslaufzeit und Lebensdauer der Geräteberechtigung getrennt ausweisen.

12. **Pflichttests.** In der lokalen Wegwerf-DB Bootstrap, Migrationen, Fixtures und permissions.sql gemäß CI; server/session.test.ts und server/session.rest.test.ts gegen laufendes PostgREST. Hosted-Nachweise getrennt. Einen übersprungenen REST-Test als offen melden.

13. **Sicherheit.** Geschützte Session-RPCs nur serverseitig. Keine echten Vereinszugänge, Klartextwerte oder Remote-Fixtures im Repository. Produktivdatenbank und Schema-Historie bleiben außerhalb des Auftrags.

14. **Dokumentation und Übergabe.** Im PR die Auftrags-ID, Basis- und Ergebnis-Commit, Dateien, betroffene Anforderungs-IDs, Testbefehle, Ist-/Soll-Ergebnis, Umgebung, bekannte Fehler, Restpunkte und nächsten Schritt nennen. Status und Nachweise an GPT Work zur unabhängigen Prüfung zurückgeben.

15. **Erwartete Ergebnisse.** Abgeglichene Migrationsdateien, technische Nachweise zu RLS und Mandantengrenzen, Entscheidungsvorlage zu N11. Rechtebelege nennen Rolle, erwartetes und beobachtetes Ergebnis.

16. **Nicht erlaubte Änderungen.** Keine Änderungen auf main, keine Produktivveröffentlichung, kein Start von Phase 02, keine Änderung von Spielregeln, Statistik oder freigegebenen Oberflächen. Keine destruktiven Datenbankoperationen oder kostenpflichtigen Dienste.
