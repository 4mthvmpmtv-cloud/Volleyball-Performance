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

## N11 im Browser · 03.12.2026

Der Projektinhaber bestätigt, dass sich der N11-Prüfbereich auf dem iPhone öffnen lässt. Auf dem iPad zeigt der Browser für Testverein A eine aktive Gerätefreigabe und die erfolgreiche manuelle Sitzungserneuerung. Der anschließende Gerätevergleich ist unten dokumentiert.

## N11-Gerätevergleich · 03.12.2026

**Schritt 3 bestanden (persönliche Geräteprüfung).** iPhone und iPad zeigen unterschiedliche eigene Geräte-IDs. Der Projektinhaber bestätigt die Anzeige beider IDs in der Geräteübersicht auf beiden Geräten. Auch Safari und die installierte Web-App hatten bei seinem Test getrennte IDs. Eine ID bezeichnet hier die Freigabe im jeweiligen Browser- oder App-Kontext. Neustart, Ablauf und Widerruf sind gesonderte Prüfungen.

**Schritt 4 bestanden · 03.12.2026.** Nach vollständigem Schließen im App-Umschalter und erneutem Start über das Home-Symbol zeigten die installierten PWAs auf iPhone und iPad weiterhin „Autorisiert“. Beide behielten ihre jeweilige Geräte-ID. Eine erneute Schlüsseleingabe war auf keinem der beiden Geräte erforderlich.

**Schritt 5 bestanden · 03.12.2026.** Der Projektinhaber bestätigte den vollständigen Geräteneustart auf iPhone und iPad. Nach dem Online-Start über das Home-Symbol waren beide Web-Apps ohne erneute Schlüsseleingabe autorisiert. Jede zeigte weiterhin ihre bisherige Geräte-ID.

**Schritt 6 bestanden · 03.12.2026.** In der installierten iPhone-PWA bestätigte der Projektinhaber die manuelle Sitzungserneuerung. Die Erfolgsmeldung erschien, der angezeigte Ablaufzeitpunkt rückte vor und Geräte-ID sowie Testverein blieben gleich. Die automatische Erneuerung nach tatsächlichem Ablauf wird separat in Schritt 7 geprüft.

**Schritt 7 bestanden.** Der Projektinhaber bestätigte die automatische Sitzungserneuerung in der installierten iPad-Web-App nach Ablauf der bisherigen Sitzung. Beim Online-Start erschien ohne manuelle Erneuerung oder erneute Schlüsseleingabe eine spätere Ablaufzeit. Geräte-ID und Testverein blieben gleich.

**Schritte 8 und 9 bestanden · 03.12.2026.** Der Projektinhaber bestätigte den Offline-Kaltstart des N11-Prüfbereichs auf dem iPhone mit Status „Derzeit nicht prüfbar“ und die automatische Rückkehr zu „Autorisiert“ mit derselben Geräte-ID nach Wiederverbindung.

**Schritt 10 bestanden · 03.12.2026.** Der Projektinhaber bestätigte den Einzelwiderruf der online befindlichen iPhone-Web-App aus dem autorisierten iPad-Browser. Nach der Statusprüfung zeigte das iPhone keine gültige Freigabe mehr. Seine ID verschwand aus der Liste, der iPad-Browser blieb autorisiert.

**Schritte 11 und 12 bestanden · 03.12.2026.** Der Projektinhaber bestätigte den Widerruf der erneut autorisierten iPhone-Web-App im Flugmodus über den iPad-Browser. Die neue iPhone-ID verschwand aus der Vereinsliste. Nach Wiederverbindung und Rückkehr in den Vordergrund zeigte die iPhone-Web-App automatisch „Keine gültige Freigabe“ an.

**Schritt 13 bestanden · 03.12.2026.** Nach erneuter Freigabe mit Testverein A zeigte die iPhone-Web-App „Autorisiert“. Der iPad-Browser zeigte nach der Statusprüfung die neue iPhone-Geräte-ID. Die zuvor widerrufene ID blieb aus der Liste entfernt.

**Schritt 14 bestanden.** Der Projektinhaber bestätigte die Trennung der sichtbaren Gerätelisten. Im privaten Safari-Tab auf dem iPad zeigte Testverein B seine eigene Geräte-ID und keine bekannte A-ID. In der iPhone-Web-App von Testverein A erschien die B-ID nicht.

**Schritt 15 bestanden.** Der Projektinhaber bestätigte die eigene Abmeldung in der iPhone-Web-App von Testverein A. Nach dem erneuten Öffnen hatte das iPhone keine gültige Freigabe und keine Geräteliste. Das iPad blieb für A autorisiert und zeigte die abgemeldete iPhone-ID nicht mehr an.

**Schritt 16 bestanden · PC, Chrome.** Der Projektinhaber bestätigte den Test mit Verein B. Nach dem Schließen aller Inkognitofenster und dem Öffnen einer neuen Inkognitositzung fehlte die Gerätefreigabe. Nach erneuter Autorisierung erhielt der Browser eine andere Geräte-ID. Der Nachweis gilt für Chrome am PC.

**Schritt 17 bestanden · iPhone und iPad.** Der Projektinhaber bestätigte auf beiden installierten PWAs den Wechsel zur Testversion `v0.1.0+5c1f052` und den anschließenden Offline-Kaltstart mit neuer Versionskennung und Offline-Anzeige. Damit sind die manuellen Schritte abgeschlossen. Schritt 16 wurde in Chrome am PC durchgeführt.

## N11 mit dem Prüfbereich abnehmen

Öffne die installierte Test-PWA auf beiden Geräten und tippe **N11-Prüfbereich öffnen**. Bei Aufforderung zuerst mit deinem berechtigten Vercel-Konto anmelden. Die Vereinszugänge A und B stehen in deiner privat bereitgestellten Datei. Nutze für A zunächst auf beiden Geräten immer dieselbe installierte PWA. [Geschützter Prüfbereich](https://volleyball-performance-test-git-f-32f859-volleyball-performance.vercel.app/?n11=1)

| Nr. | Gerät und Bedienung | Erwartetes Ergebnis | Als Fehler festhalten |
|---|---|---|---|
| 1 | iPhone online: A in **Testvereins-ID** und **Verwaltungsschlüssel** eintragen, **Gerät autorisieren**. Eigene Geräte-ID als „iPhone A“ notieren. | **Autorisiert**, Sitzung **Aktiv** mit Ablaufzeit, Testverein A. Das Schlüsselfeld wird geleert. | Ablehnung gültiger Daten, fehlende ID oder falscher Verein. |
| 2 | iPad online: wie in Schritt 1 mit A autorisieren. ID als „iPad A“ notieren. | Eigene ID, aktive Sitzung für A. | Keine aktive Sitzung oder falscher Verein. |
| 3 | Beide: **Status prüfen**, die eigenen IDs und **Autorisierte Geräte des Testvereins** vergleichen. | Zwei unterschiedliche IDs. Beide erscheinen auf beiden Listen. **Dieses Gerät** kennzeichnet jeweils die eigene. | Gleiche IDs oder eine der beiden fehlt. |
| 4 | Beide: PWA im App-Umschalter vollständig schließen und über das Home-Symbol öffnen. Prüfbereich öffnen. | Ohne Schlüsseleingabe weiterhin A und dieselbe eigene ID. | Schlüssel erneut erforderlich oder ID geändert. |
| 5 | Beide Geräte online aus- und wieder einschalten, PWA und Prüfbereich öffnen. | Wie Schritt 4. | Gerätefreigabe oder Identität geht verloren. |
| 6 | iPhone: Ablaufzeit notieren. Mindestens eine Minute später **Sitzung erneuern** antippen. | Erfolgsmeldung und späterer Ablaufzeitpunkt, identische Geräte-ID und Vereins-ID. | Ablehnung, unveränderte Frist oder andere ID. |
| 7 | **Zeitabhängig.** Auf dem iPad Ablaufzeit notieren, diese PWA schließen und erst nach der angezeigten Frist online wieder öffnen. **Sitzung erneuern** dabei unberührt lassen. | Automatisch aktiv, spätere Frist, gleiche Geräte-ID, keine Schlüsseleingabe. | Alte Frist bleibt, neue ID oder Schlüssel wird verlangt. |
| 8 | iPhone: Flugmodus aktivieren, WLAN ausschalten. PWA schließen und vom Home-Bildschirm öffnen. Prüfbereich öffnen. | Oberfläche verfügbar, Gerätefreigabe und Sitzung **Derzeit nicht prüfbar**. | Leere App oder offline als aktuell bestätigt dargestellte Freigabe. |
| 9 | iPhone: Verbindung wiederherstellen, App in den Vordergrund holen. | Automatisch wieder **Autorisiert**, dieselbe ID und A. | Status erholt sich bei bestehender Verbindung erst durch erneute Autorisierung. |
| 10 | iPad online: Bei der aktuellen iPhone-ID **Widerrufen → Widerruf bestätigen**. Auf dem online befindlichen iPhone **Status prüfen**. | iPhone ohne gültige Freigabe, seine ID verschwindet aus der Liste. iPad bleibt aktiv. | iPhone weiter gültig oder iPad verliert seine Freigabe. |
| 11 | iPhone zuerst erneut mit A autorisieren und neue ID notieren. Dann Flugmodus an, WLAN aus. iPad: genau diese neue iPhone-ID widerrufen und bestätigen. | iPad bestätigt Widerruf, eigene Freigabe bleibt aktiv. iPhone offline: **Derzeit nicht prüfbar**. | Falsche ID gesperrt oder Liste enthält nach Aktualisierung noch das widerrufene Gerät. |
| 12 | iPhone: wieder online gehen, PWA in den Vordergrund holen. | **Keine gültige Freigabe** und **Keine gültige Sitzung**. | Widerrufene Freigabe wird reaktiviert. |
| 13 | iPhone: A-Daten eingeben und **Gerät autorisieren**. Auf dem iPad **Status prüfen**. | Neue gültige iPhone-ID erscheint in der A-Liste, widerrufene ID bleibt entfernt. | Alte ID reaktiviert oder neue ID fehlt. |
| 14 | iPad: A in der PWA geöffnet lassen. In einem separaten Safari-Privatfenster den Prüfbereich öffnen, ggf. bei Vercel anmelden und B autorisieren. In beiden Kontexten **Status prüfen**. | B sieht seine B-ID und keine A-ID. Die PWA von A zeigt keine B-ID. | Ein fremdes Gerät wird gelistet oder ist zum Widerruf auswählbar. |
| 15 | iPhone in der A-PWA: **Eigenes Gerät abmelden**, schließen und wieder öffnen. iPad-A-PWA: **Status prüfen**. | iPhone ohne gültige Freigabe und Liste. iPad A bleibt autorisiert. | Automatische Wiederanmeldung des iPhones oder Mitabmeldung des iPads. |
| 16 | iPad: Ausschließlich im separaten, zuvor autorisierten **privaten B-Kontext** alle zu diesem Test gehörenden privaten Tabs schließen und die private Sitzung vollständig beenden. Neuen leeren Privatkontext öffnen. Vor der erneuten Eingabe Status prüfen, dann B autorisieren. Nur durchführen, wenn keine fremden privaten Tabs betroffen sind. | Im neuen Kontext zunächst keine gültige Freigabe. B-Schlüssel stellt den Zugang mit neuer Geräte-ID her. | Zugang im nachweislich leeren Kontext oder Wiederherstellung ohne Schlüssel. Falls Safari die alte private Sitzung wiederherstellt, Ergebnis als **nicht geprüft** protokollieren. |
| 17 | **Weitere Buildversion erforderlich.** Nach Bereitstellung eines unterscheidbaren neuen Testbuilds auf derselben Adresse auf beiden Geräten online öffnen, alte App-Fenster schließen und erneut öffnen. Neue Version anhand des vereinbarten Merkmals bestätigen, anschließend Schritt 8 wiederholen. | Neuer Build sichtbar, Oberfläche auch nach Offline-Kaltstart verfügbar. | Alter Build trotz bestätigtem Update oder Offline-Oberfläche fehlt. |

**Reihenfolge:** Schritte 1–6 sind sofort möglich. Für Schritt 7 kann auch nach den Soforttests eine frische gültige Sitzung verwendet werden. Bis zur Prüfung dieses Geräts dessen Sitzung weder erneuern noch widerrufen. Die simulierte 31-Tage-Prüfung erfordert keine 31 Tage Wartezeit.

**Rückmeldung:** Pro Schritt Nummer, Gerät, Betriebssystemversion, PWA oder Safari, Zeitpunkt und „bestanden“, „Fehler“ oder „ausstehend“ angeben. Bei Fehlern die sichtbare Meldung ergänzen. Verwaltungsschlüssel und Cookies bleiben privat. Die Testvereine bleiben für Wiederholungen bestehen.
