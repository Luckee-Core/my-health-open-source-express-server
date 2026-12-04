# Changelog

## Unreleased (storage split) — 2026-12-03

- **Breaking:** the API no longer talks to Postgres. Run [my-health-storage-express-server](https://github.com/Luckee-Core/my-health-storage-express-server) and point this API at it (`STORAGE_URL` + `STORAGE_SECRET`, or the main gateway). `DATABASE_URL`, `PG_POOL_MAX`, `migrations/` and the `pg` dependency are gone.
- Health import commit is one storage transaction (`commitHealthImport`).
- Duplicate focus-area names now return the friendly 400 message again.
- New read-only `GET /api/data/speech/today` for the dashboard's speech and tube-feed cards.

## 0.1.0 — 2026-06-05

Initial open-source release.

- Express API with `/api/data` CRUD for nine entities
- Local Postgres schema in `migrations/` (apply with `psql`)
- Wire contract and OSS governance docs
- MIT license, CONTRIBUTING, SECURITY, and CI workflow

## Unreleased (OSS polish)

- Luckee-Core repository metadata; `RELEASE.md`; `docs/oss-quickstart.md`
- Wire contract updated for health-record entities and Postgres runbook
- ADR 009 — local Postgres data layer
