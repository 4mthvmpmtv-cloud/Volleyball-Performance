# Physische iPad- und iPhone-Abnahme für Phase 01

## Manuelles Prüfprotokoll · 03.12.2026

Der Projektinhaber hat am 03.12.2026 die sieben grundlegenden PWA-Prüfpunkte auf beiden physischen Geräten bestätigt: iPhone **7/7**, iPad **7/7**. Geprüft wurde Version **v0.1.0**. Modell, Betriebssystemversion und Build-Commit wurden für diesen Lauf nicht angegeben.

| Grundtest | iPhone | iPad |
| --- | --- | --- |
| Installation auf dem Home-Bildschirm | Bestanden | Bestanden |
| Online-Start | Bestanden | Bestanden |
| Automatische Offline-Erkennung | Bestanden | Bestanden |
| Offline-Kaltstart der PWA | Bestanden | Bestanden |
| Automatische Wiederverbindung | Bestanden | Bestanden |
| Geräteneustart im Flugmodus | Bestanden | Bestanden |
| Gerätespezifische Darstellung | Bestanden | Bestanden |

Beim Offline-Start auf dem iPad fordert ein Systemhinweis dazu auf, den Flugmodus auszuschalten oder WLAN zu verwenden. Die Oberfläche bleibt offline verfügbar. Die Auffälligkeit ist nicht blockierend. Die Ursache ist offen.

Die Prüfungen der dauerhaften Geräteautorisierung N11, des Gerätewiderrufs, der Sitzungserneuerung und der gehosteten API-Integration bleiben offen. Auch Update und Bereinigung sind separate Prüfschritte.

## Codex-Prüfung zum iPad-Systemhinweis

Im geprüften Branch-Stand `2c50f84` startet `src/main.tsx` die Service-Worker-Registrierung sofort. Die PWA-Konfiguration in `vite.config.ts` stellt die Startseite aus dem Cache bereit. Bei gemeldetem Offline-Zustand überspringt `src/core/session/sessionStatus.ts` die Sitzungsanfrage. Codex fand im Startpfad keinen app-eigenen Dialog mit dieser Meldung. Welcher Vorgang den Systemhinweis auf dem getesteten iPad auslöst, lässt sich aus dem Code allein nicht bestimmen.

Für die Ursachenprüfung beim nächsten reproduzierbaren Kaltstart iPadOS-Version, Test-Origin und Build erfassen. Nach dem Online-Start die Service-Worker-Kontrolle prüfen. Beim anschließenden Start im Flugmodus den Zeitpunkt des Hinweises relativ zur Anzeige der App festhalten und im Safari Web Inspector Navigation, Service-Worker-Update und Sitzungsanfrage zeitlich zuordnen. Die weitere Entwicklung kann während dieser Prüfung fortgesetzt werden.

## Weiterführender Prüfplan

Vor Beginn je ein echtes iPad und iPhone, die private HTTPS-Vercel-Testadresse, den geprüften Commit, eine synthetische Vereinsfreigabe und ein zweites autorisiertes Testgerät bereithalten. Für den API-Teil bei Bedarf Safari Web Inspector auf einem Mac mit dem Gerät verbinden. Keine realen Schlüssel, Cookies oder Spielerdaten in Screenshots und Logs aufnehmen.

| Schritt | Auf beiden Geräten durchführen | Erwartung |
| --- | --- | --- |
| 1. Erststart in Safari | iPad im Querformat, iPhone im Hochformat. Testadresse aus Safari öffnen. Sichtbarkeit von Produktkopf, Testkennung und Status prüfen. Einmal drehen und zurückdrehen. | Inhalt und Verbindungstext bleiben lesbar. Keine horizontale Scrollleiste und keine abgeschnittenen Inhalte. Ohne Testfreigabe meldet der Zugangskasten ein Gerät ohne gültige Freigabe. |
| 2. Installieren | Teilen, „Zum Home-Bildschirm“ und je nach iOS-Version „Als Web-App öffnen“. Test-App vom Home-Bildschirm starten. Vollständig laden lassen und einmal schließen und erneut öffnen. | Testname unterscheidet die Installation von einer etwaigen Produktions-App. Der Start funktioniert im eigenständigen Fenster. |
| 3. Freigeben | Im Kontext der installierten App die Session-API mit dem synthetischen Schlüssel aufrufen. Für Phase 01 steht der API-Aufruf über den Web Inspector zur Verfügung. Geräte-ID notieren. App schließen, erneut öffnen und das Gerät online neu starten. | POST liefert 201. Nach erneutem Start liefert GET 200, die freigegebene Sitzung bleibt erhalten. Die installierte App besitzt zwei getrennte HttpOnly-Cookies. JavaScript kann weder Sitzung noch Gerätenachweis auslesen. |
| 4a. Erneuerung | Nach 24 Stunden erneut öffnen oder im Web Inspector nur das technische Session-Cookie löschen und den Nachweis belassen. App schließen, erneut öffnen und Fokus wechseln. In Safari dieselbe Prüfung mit zwei Tabs wiederholen. | Automatischer POST zur Erneuerung und anschließend GET 200. Geräte-ID und Verein bleiben gleich. Bei der Löschvariante den Ablauf als simuliert protokollieren. |
| 4b. Verlust des Nachweises | In einer separaten Testfreigabe beide Auth-Cookies im Web Inspector entfernen. App erneut öffnen und anschließend mit gültigem synthetischem Verwaltungsschlüssel freigeben. | Ohne den Gerätenachweis erfolgt nach Ablauf der technischen Sitzung keine stille Wiederherstellung. Explizite Neuautorisierung ergibt 201 und eine neue Geräte-ID. |
| 4c. Offline starten | WLAN und Mobilfunk abschalten. App aus dem App-Umschalter entfernen und über den Home-Bildschirm starten. Wenn möglich das Gerät zusätzlich im Flugmodus neu starten. | Die installierte App-Shell ist weiterhin sichtbar und zeigt „Offline“. Gerätestatus wird als derzeit nicht prüfbar angezeigt. Eine neue Gerätefreigabe steht offline nicht zur Verfügung. |
| 5. Widerrufen und verbinden | Das offline befindliche Gerät über seine Geräte-ID von einem zweiten autorisierten Testkontext desselben Vereins widerrufen. Auf dem Zielgerät online gehen und die App öffnen. | Nach erneutem Kontakt liefern Sitzung und Erneuerung 401. Der Status meldet keine gültige Gerätefreigabe. Sitzung des zweiten Geräts bleibt gültig. |
| 6. Update | Mit zweiter freigegebener Test-Buildversion denselben Ursprung aktualisieren, anschließend bei Netz neu öffnen. | Die installierte App lädt nach Beendigung der alten Instanzen die neue Shell. Ein erneuter Offline-Start funktioniert. |
| 7. Bereinigen | Eigene Freigabe online mit DELETE /api/session abmelden. Test-App und bei Bedarf nur die Websitedaten der Test-Origin löschen. | Beide Auth-Cookies sind nach der Abmeldung entfernt. Die Testinstallation und ihre lokale Bereitstellung sind nach dem Löschen entfernt. Andere Origins bleiben unberührt. |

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
