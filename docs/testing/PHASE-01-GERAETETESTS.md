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

## N11 mit dem Prüfbereich abnehmen

Je ein physisches iPad und iPhone, ein berechtigtes Vercel-Konto und die synthetischen Testvereinsdaten bereithalten. Auf der privaten Testadresse anmelden. In Safari oder in der installierten Test-PWA **N11-Prüfbereich öffnen** wählen. Der Prüfbereich ist auch über den folgenden Link erreichbar. [Geschützte N11-Prüfung](https://volleyball-performance-test-git-f-32f859-volleyball-performance.vercel.app/?n11=1)

| Schritt | Auf dem Gerät ausführen | Erwartung |
| --- | --- | --- |
| 1. Freigabe und Neustart | Testvereins-ID und Verwaltungsschlüssel aus der berechtigten Testbereitstellung eingeben. **Gerät autorisieren** antippen. Auf beiden Geräten für denselben Verein wiederholen. Die eigene Geräte-ID festhalten und die App erneut öffnen. | Freigabe und Sitzung sind aktiv. Jede Installation hat eine eigene ID. Der Schlüssel verschwindet aus dem Eingabefeld. |
| 2. Stille Erneuerung | **Sitzung erneuern** antippen und die Ablaufanzeige vergleichen. Für den automatischen Ablauf die App nach Ablauf des angezeigten Zeitpunkts online erneut öffnen. | Das Ablaufdatum rückt vor. Geräte-ID und Verein bleiben erhalten. Die manuell ausgelöste Erneuerung und die Erneuerung nach tatsächlichem Ablauf getrennt protokollieren. |
| 3. Vereinsgrenze | In einem weiteren Browserkontext einen anderen Testverein freigeben. Auf **Status prüfen** tippen und die Listen vergleichen. | Jede Liste enthält ausschließlich Geräte ihres Vereins. |
| 4. Offline und Widerruf | Ein Gerät in den Flugmodus versetzen, die PWA schließen, offline neu starten und den Prüfbereich öffnen. Am zweiten Gerät die ID des Offline-Geräts in der Liste auswählen, **Widerrufen** und dann **Widerruf bestätigen** antippen. Das Offline-Gerät wieder verbinden. | Offline sind Freigabe und Sitzung nicht prüfbar. Das widerrufene Gerät verschwindet aus der aktualisierten Liste. Nach der Wiederverbindung meldet es keine gültige Freigabe. Das zweite Gerät bleibt autorisiert. |
| 5. Eigenes Gerät abmelden | Auf dem aktiven Gerät **Eigenes Gerät abmelden** antippen und die App erneut öffnen. Im zweiten Browserkontext für denselben Verein bei Bedarf zuerst erneut autorisieren und dann **Status prüfen** antippen. | Die abgemeldete Installation zeigt keine gültige Freigabe und keine Geräteliste. Andere eigene Vereinsgeräte bleiben aktiv. |
| 6. Nachweisverlust und Wiederherstellung | In einem separaten Testkontext die Website-Daten der **Test-Origin** über die Safari-Einstellungen löschen. Testadresse erneut öffnen und das Gerät mit gültigem Testschlüssel autorisieren. | Nach Datenlöschung keine stille Wiederherstellung. Explizite Neuautorisierung ergibt eine neue Geräte-ID. |
| 7. Update und Bereinigung | Mit einer zweiten freigegebenen Test-Buildversion denselben Ursprung aktualisieren. Anschließend den Prüfbereich öffnen. Testsitzungen abmelden und bei Bedarf die Test-App entfernen. | Die neue Shell lässt sich nach Beenden alter Instanzen öffnen. Der Offline-Start funktioniert weiter. |

Pro Schritt Modell, Betriebssystemversion, Safari- oder PWA-Modus, Ausrichtung, Commit, Uhrzeit und Ergebnis erfassen. Schlüssel und Sitzungscookies bleiben außerhalb des Protokolls. Spielablauf, Offline-Synchronisation von Spielereignissen, Erfasserslots, Berichtslinks und die finale Bedienoberfläche werden in späteren Phasen geprüft.
