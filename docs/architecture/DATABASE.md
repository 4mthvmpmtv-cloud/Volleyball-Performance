# Logisches Datenmodell (Entwurf, keine ausgeführte Migration)

## Implementierungsstand Phase 03

Die additive Migration `20261205162659_club_rosters.sql` führt einen revisionsgebundenen Kaderbestand je Verein ein. Das gemeinsame Schema enthält Mannschaften, Saisons, Spieler, Zuordnungen, Messungen und Gegner als typisierte Entitäten mit stabilen UUIDs. Der Vereins-FK, erzwungene RLS und eine nur für die Serverrolle freigegebene RPC trennen Bestände. Der Server prüft Referenzen und unveränderliche Historie vor dem atomaren Revisionswechsel. [Phase-03-Bericht](../reports/PHASE-03-REPORT.md)

## Aktualisierung vom 01.12.2026

Die im Testprojekt registrierten Versionen lauten 20261201135835 und 20261201135853. Beide Dateien sind inhaltlich unverändert zum Stand 3963386. Die Tabelle device_sessions und beide Vereinstabellen erzwingen RLS. Die Browserrollen haben keine direkten Tabellenrechte.

Alle IDs UUID, Zeitstempel UTC, Vereinsgrenze durch FK/Constraints und serverseitige Autorisierung. Historische Zuordnungen erhalten.

| Entität | Wesentliche Felder / Beziehungen |
|---|---|
| organizations | id, name, accent, settings |
| organization_access | org_id, secret_hash, generation, revoked_at |
| access_sessions | org_id, scope, device_id, expiry, generation |
| teams | org_id, name, settings |
| seasons | org_id, name, dates |
| players | org_id, names, display_name, rule_gender, positions, status, optional photo |
| team_players | team_id, player_id, season_id, jersey, dates |
| player_measurements | player_id, date, height, weight, standing/attack/block reach |
| opponents | org_id, name, optional club/league/logo/notes/roster |
| tournaments | team_id, optional season_id, rules, dates, phases |
| matches | team_id, optional season/tournament, opponent, rules snapshot, status, controller slot, revision |
| match_players | match_id, player_id, jersey/name snapshot, roles |
| sets | match_id, number, first_server, start_lineup, status |
| lineups | set_id, effective event, six positions, roles, libero context |
| rallies | set_id, sequence, start score, serving side, rotation, lineup, winner, context status |
| match_events | id, match/set/rally, player, action, rating, attack_type, score/rotation context, slot/device, timestamp, revision, correction reference |
| rating_schemes | version, scores, weights, effective scope |
| recorder_slots | match_id, code_hash, assignments, epoch, active_device, status |
| sync_conflicts | match_id, event refs, reason, resolution |
| report_shares | org_id, token_hash, scope, selected sections, revoked_at |
| report_templates | org_id, name, selected sections |
| development_goals | player/team scope, metric, baseline, target, dates |
| dashboard_layouts | org/team scope, device class, layout, filters |
| audit_events | scope, operation, actor slot/device, time, before/after as appropriate |
| deleted_items | scope, deletion date, restore metadata |

No personal users/memberships or video tables. Actual SQL, RLS, indexes, composite tenant FKs, transaction boundaries and retention policy require implementation and tests. Preserve event IDs for idempotency; assignment epochs and controller revision prevent stale writes from silently overriding state. Data deletion must also consider backups, caches and audit retention. Store secrets only as secure hashes; never expose through report queries.


## Implementierungsstand Phase 01

Die Migration `20261203094609_club_device_authorization.sql` ergänzt `club_devices` mit stabiler Geräte-ID, Vereins-ID, Schlüssel-ID, Schlüsselgeneration, Hash des Gerätenachweises sowie Erstellungs- und Widerrufszeit. Ein kombinierter Fremdschlüssel bindet die Autorisierung an denselben Verein wie den Verwaltungsschlüssel. `device_sessions.device_id` ist für historische Sitzungen optional. Ein zweiter zusammengesetzter Fremdschlüssel bindet neue Sitzungen an Gerät, Verein, Schlüssel und Generation. Bestehende Datensätze werden bei der Migration weder geändert noch umgewandelt.

Für `organizations`, `organization_access`, `club_devices` und `device_sessions` gilt erzwungene RLS. API-Rollen besitzen keine direkten Tabellenrechte. Die neuen RPCs zur Autorisierung und Erneuerung sind ausschließlich für die Serverrolle freigegeben. Die vorhandenen Status- und Widerrufs-RPCs unterstützen beide Sitzungsarten. Alte Migrationen und registrierte Versionen bleiben als Historie erhalten. [Migrationen](../../supabase/migrations/)
