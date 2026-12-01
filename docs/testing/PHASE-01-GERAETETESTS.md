# Physische iPad- und iPhone-Abnahme für Phase 01

Vor Beginn je ein echtes iPad und iPhone, die private HTTPS-Vercel-Testadresse, den geprüften Commit, eine synthetische Vereinsfreigabe und ein zweites autorisiertes Testgerät bereithalten. Für den API-Teil bei Bedarf Safari Web Inspector auf einem Mac mit dem Gerät verbinden. Keine realen Schlüssel, Cookies oder Spielerdaten in Screenshots und Logs aufnehmen.

| Schritt | Auf beiden Geräten durchführen | Erwartung |
| --- | --- | --- |
| 1. Erststart in Safari | iPad im Querformat, iPhone im Hochformat. Testadresse aus Safari öffnen. Sichtbarkeit von Produktkopf, Testkennung und Status prüfen. Einmal drehen und zurückdrehen. | Inhalt und Verbindungstext bleiben lesbar. Keine horizontale Scrollleiste und keine abgeschnittenen Inhalte. Ohne Testfreigabe meldet der Zugangskasten ein Gerät ohne gültige Freigabe. |
| 2. Installieren | Teilen, „Zum Home-Bildschirm“ und je nach iOS-Version „Als Web-App öffnen“. Test-App vom Home-Bildschirm starten. Vollständig laden lassen und einmal schließen und erneut öffnen. | Testname unterscheidet die Installation von einer etwaigen Produktions-App. Der Start funktioniert im eigenständigen Fenster. |
| 3. Freigeben | Im Kontext der installierten App die Session-API mit dem synthetischen Schlüssel aufrufen. Für Phase 01 steht der API-Aufruf über den Web Inspector zur Verfügung. Geräte-ID notieren. App schließen, erneut öffnen und das Gerät online neu starten. | POST liefert 201. Nach erneutem Start liefert GET 200, die freigegebene Sitzung bleibt erhalten. Der Browser kann das Sitzungscookie nicht aus JavaScript auslesen. |
| 4. Offline starten | WLAN und Mobilfunk abschalten. App aus dem App-Umschalter entfernen und über den Home-Bildschirm starten. Wenn möglich das Gerät zusätzlich im Flugmodus neu starten. | Die installierte App-Shell ist weiterhin sichtbar und zeigt „Offline“. Gerätestatus wird als derzeit nicht prüfbar angezeigt. Eine neue Gerätefreigabe steht offline nicht zur Verfügung. |
| 5. Widerrufen und verbinden | Das offline befindliche Gerät über seine Geräte-ID von einem zweiten autorisierten Testkontext desselben Vereins widerrufen. Auf dem Zielgerät online gehen und die App öffnen. | Nach erneutem Kontakt liefert die Sitzung des widerrufenen Geräts 401 und zeigt keine gültige Freigabe. Sitzung des zweiten Geräts bleibt gültig. |
| 6. Update | Mit zweiter freigegebener Test-Buildversion denselben Ursprung aktualisieren, anschließend bei Netz neu öffnen. | Die installierte App lädt nach Beendigung der alten Instanzen die neue Shell. Ein erneuter Offline-Start funktioniert. |
| 7. Bereinigen | Testsitzung serverseitig widerrufen, Test-App und bei Bedarf nur die Websitedaten der Test-Origin löschen. | Die Testinstallation und ihre lokale Bereitstellung sind entfernt. Andere Origins bleiben unberührt. |

Für Schritt 3 im Web Inspector auf dem gebundenen Testgerät im Kontext der Test-App ausführen. Das Browser-Prompt nimmt nur den synthetischen Testschlüssel entgegen. Antwort auf Status und Geräte-ID begrenzen.

```js
await (async () => {
  const organizationId = prompt('UUID des Testvereins')
  const accessKey = prompt('Synthetischer Verwaltungsschlüssel')
  if (!organizationId || !accessKey) return
  const response = await fetch('/api/session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ organizationId, accessKey }),
  })
  return response.ok
    ? { status: response.status, deviceId: (await response.json()).deviceId }
    : { status: response.status }
})()
```

Für Schritt 5 im zweiten Testkontext `fetch('/api/session?deviceId=<UUID>', { method: 'DELETE' })` ausführen und nur den Status erfassen.

Pro Schritt Gerät, Modell, OS-Version, Safari/PWA-Modus, Ausrichtung, Commit, Uhrzeit, Testergebnis und beobachtete Abweichung festhalten. Bei sichtbaren Fehlern einen unkritischen Screenshot beilegen. Die Phase enthält technische Shell und Gerätesitzungen. Spielablauf, Offline-Synchronisation von Spielereignissen, Erfasserslots, Berichtslinks und die finale responsiv gestaltete Bedienoberfläche werden in ihren jeweiligen Phasen physisch getestet.
