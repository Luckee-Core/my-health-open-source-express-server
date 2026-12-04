# Local Postgres — My Health

Canonical docs moved to **mentorai-server** (shared how-to library):

| Topic | Path |
|-------|------|
| **Install + smoke test** | `mentorai-server/data/how-to/on-device-postgres/my-health-local-postgres-mac.md` |
| **Supabase → local migration** | `mentorai-server/data/how-to/on-device-postgres/my-health-supabase-to-local-postgres.md` |
| **What `createdb` does / disk layout** | `mentorai-server/data/how-to/on-device-postgres/createdb-and-where-data-lives.md` |
| **Folder index** | `mentorai-server/data/how-to/on-device-postgres/README.md` |

Quick start (from the [my-health-storage-express-server](https://github.com/Luckee-Core/my-health-storage-express-server) repo root — this API no longer connects to Postgres):

```bash
createdb my_health
# in storage's .env: DATABASE_URL=postgresql://<you>@127.0.0.1:5432/my_health
npm run db:apply-migrations
npm run dev
```

Then point this API at it with `STORAGE_URL` / `STORAGE_SECRET`.
