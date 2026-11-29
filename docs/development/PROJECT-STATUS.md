# Projektstatus

Stand: 29.11.2026

Das Repository wurde am 29.11.2026 inventarisiert: `main` enthielt ausschließlich die kurze Ausgangs-README (Initial-Commit `718fd29c15384ea20de7f902a66df2babedded89`). Weitere Dateien oder Branches waren nicht vorhanden. Der Bestand der README wurde mit dem Übergabe-README zusammengeführt; alle übrigen ZIP-Dokumente wurden konfliktfrei in ihrer vorgegebenen Struktur übernommen.

`develop` und `feature/phase-01-foundation` wurden angelegt. Die Implementierung liegt auf dem Feature-Branch; `main` blieb unverändert. Phase 01 ist teilweise umgesetzt: Vite/React/TypeScript-Projekt, PWA-Manifest und App-Shell, getrennte Test-/Produktivkennungen, transaktionaler Dexie-Outbox-Sockel, minimale Supabase-Migration ohne Clientrechte sowie CI-Konfiguration. Es gibt weiterhin keine Spiel-, Team- oder Analysefunktionen und keine veröffentlichte Version.

Lokale Prüfungen: `npm run check` bestanden (ESLint, 2 Vitest-Tests, TypeScript 5.9 und Build); `VITE_APP_ENV=test npm run build` bestanden; `npm audit --audit-level=moderate` meldet 0 Schwachstellen. Playwright-E2E läuft in GitHub Actions erfolgreich; lokaler Browserdownload ist durch HTTP 403 vom CDN blockiert. Der vollständige GitHub-CI-Lauf einschließlich E2E bestand am 29.11.2026 auf Commit `8e80ea59703ad03ee7e4b8ac5517a79dae2eae18`. Migration, RLS, Hosting und echte iPad-/iPhone-PWA-Tests sind nicht geprüft.

Blocker für die Phase-01-Abnahme: Es gibt keine getrennte Supabase-Testprojekt-URL, keinen anon key, keine Test-Hosting-URL und keine sicher bereitgestellten serverseitigen Secrets. Daher kann weder die Migration ausgeführt noch Vereinszugang/RLS serverseitig verifiziert oder eine Test-App bereitgestellt werden. Bitte Testprojekt und Test-Hosting bereitstellen oder den gewünschten Bereitstellungsweg festlegen. Service-Role-Schlüssel gehören ausschließlich in geschützte Server-/CI-Secrets, nie ins Repository oder in den Browser.

Keine Live-Freigabe erteilt. Nächster Schritt nach Entsperrung: serverseitigen scoped Vereinszugang in der Testumgebung implementieren, Migration/RLS und Rechteprüfungen ausführen, E2E in einer Umgebung mit Browser installieren und Phase 01 vollständig abnehmen. Danach Phase 02. Offene Fach- und Architekturentscheidungen siehe `DECISIONS.md`.
