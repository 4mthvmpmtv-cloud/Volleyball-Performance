# 17 – Vereins- & Erfasserverwaltung · V1.0

**Status:** visuell freigegeben · Designstand 01.12.2026 · keine Implementierungs- oder technische Abnahme.
**Bezug:** N09–17, N23, D15–17; VE01–08. Fachmodule: 08,12,13 (Dateinummern in `../docs/`).

## Layout
Bento-KPI für Teams/Geräte/Erfasser/Freigaben. Vier Reiter Verein, Geräte, Erfasser, Freigaben. Vereinsprofil/Logo/Farben/Mannschaftskarten, Geräteübersicht mit Einzelwiderruf. Erfasserliste und rechte Einladung/Rechte. Live nur kleine Profilkreise, zentrierter Glasdialog bei Bedarf.

## Verhalten und Interaktionen
Verwaltungsschlüssel pro Verein, dauerhafte Geräteautorisierung bis Widerruf, Vereinsrecht getrennt von Spielrolle. 2–4 Erfasser, Beitritt später per Code/QR/Link, zunächst lesend, nur aktuelles Spiel. Haupt-Erfasser vergibt Rechte Punkte/Statistik/Tracking, steuert Spiel, kann Teilnehmer entfernen. Punktestand exklusiv einem Gerät zugewiesen, Wechsel möglich. Berichtsfreigaben zentral widerrufen. Kein verpflichtendes persönliches Konto.

## Fehler-, Leer- und Randzustände
Widerruf/Entfernen bestätigen; bereits bestätigte Ereignisse behalten. Kein unberechtigter Zugriff auf andere Vereine/Spiele. Code abgelaufen/gesperrt, Kapazität erreicht, Konflikt oder Offline-Widerruf sichtbar behandeln. Keine echten Demo-Codes, QR oder Zugriffe vortäuschen.

## Abnahme dieser Oberfläche
Die hier beschriebenen Layout- und Funktionsanforderungen auf den Referenzgrößen prüfen, Hell/Dunkel und reduzierte Bewegung soweit relevant, alle sichtbaren Bedienelemente funktionsfähig, zugängliche Beschriftung und keine abgeschnittenen Inhalte. Konkrete Sollfälle: `../docs/15-ACCEPTANCE-TESTS.md`; fachliche Daten und Berechtigungen aus gemeinsamen Diensten. Keine Demo-Daten in Produktion.

## Offene Technik / Abweichungen des Prototyps
Serverseitige Rollenprüfung, Geräte-Token, Key-Rotation/Recovery, Join-Limits/Expiry, Hauptrollenübergabe und Offline-Konflikte, Mehrfachstatistik/Tracking-Duplikate; technische Tests erforderlich.
