# My Health Express — documentation

## Quick links

| Doc | Description |
|-----|-------------|
| [Local Postgres (Mac)](./how-to/local-postgres-mac.md) | Homebrew install and the `my_health` database (used by the storage repo) |
| [OSS wire contract](./oss/wire-contract.md) | Web + Express pairing, env vars, routes |
| [OSS governance](./oss/README.md) | Release checklist and audit guide links |

## Schema setup

The schema lives in [my-health-storage-express-server](https://github.com/Luckee-Core/my-health-storage-express-server): `npm run db:apply-migrations` on a fresh database. This API holds no SQL.

## Smoke test

```bash
curl http://localhost:3009/api/health
curl http://localhost:3009/api/data/specialties
```

Expected: JSON with `status: "ok"` and seeded specialty rows.
