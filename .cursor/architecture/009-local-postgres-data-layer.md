# ADR 009: Local Postgres data layer

## Status

**Superseded — 2026-12-03.** The API no longer holds a pool or `DATABASE_URL`. Schema and CRUD moved to [my-health-storage-express-server](https://github.com/Luckee-Core/my-health-storage-express-server); this repo calls `POST /api/storage/v1/invoke` through `src/services/canonical-data-client/` (direct: `STORAGE_URL` + `STORAGE_SECRET`; gateway: `MAIN_GATEWAY_URL` + `MAIN_GATEWAY_PROJECT_ID` + `DISPATCHER_GATE_SECRET`). Kept for history.

Accepted — 2026-06-27

## Context

Template ADRs 003–004 describe Supabase managed clients (`getManagedSupabaseClient()`). **My Health Express** uses **local/on-device Postgres** via the `pg` pool and `DATABASE_URL`.

## Decision

| Concern | This repo |
|---------|-----------|
| Database | Local Postgres (`my_health` database) |
| Client | `getManagedPgPool()` / `requirePgPool()` in `src/services/postgres/` |
| Env | `DATABASE_URL` (server only) |
| Schema | `migrations/*.sql` applied with `psql` or Luckee Hub Setup database |
| CRUD | Still only in `src/data/{entity}/` — one function per file |

HTTP routers remain in `src/services/{entity}/` (documented exception in wire contract).

## Consequences

- Do not add `@supabase/supabase-js` for OSS default paths.
- When copying ADR 003–004 from other Luckee slices, read this addendum first.
- Hub operators can provision Postgres via `localDatabaseSupported: true` in Luckee Dev Hub.
