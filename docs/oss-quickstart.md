# OSS quickstart (web + Express)

Run the **My Health** pair locally: storage (Postgres) first, then Express API, then the Next.js dashboard.

| Repo | URL |
|------|-----|
| Web | https://github.com/Luckee-Core/my-health-open-source |
| Express | https://github.com/Luckee-Core/my-health-open-source-express-server |

Governance pack: [mentorai-server `data/open-source/`](https://github.com/trouthouse-tech/mentorai-server/tree/main/data/open-source).

**Wire contract:** [`docs/oss/wire-contract.md`](./oss/wire-contract.md) (ports, env, routes, JSON envelopes).

---

## 1. Storage + Postgres

The schema and all SQL live in [my-health-storage-express-server](https://github.com/Luckee-Core/my-health-storage-express-server). Postgres on a Mac: [docs/how-to/local-postgres-mac.md](./how-to/local-postgres-mac.md).

```bash
git clone https://github.com/Luckee-Core/my-health-storage-express-server.git
cd my-health-storage-express-server
createdb my_health
cp .env.example .env    # DATABASE_URL=…/my_health, STORAGE_DISPATCHER_SECRET=<any long random string>
npm install && npm run db:apply-migrations && npm run dev   # http://127.0.0.1:3080
```

---

## 2. Express API

```bash
cd my-health-open-source-express-server
cp .env.example .env
# STORAGE_URL=http://127.0.0.1:3080, STORAGE_SECRET=<storage's STORAGE_DISPATCHER_SECRET> (server only — never NEXT_PUBLIC_*)

npm install
npm run dev
```

Default listen: **http://localhost:3009**

```bash
curl http://localhost:3009/api/health
# → { "status": "ok", "message": "...", "timestamp": "...", "environment": "..." }
```

---

## 3. Web app

```bash
cd my-health-open-source
cp .env.example .env.local
# NEXT_PUBLIC_API_URL=http://localhost:3009

npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) → landing at `/`, dashboard at `/appointments`.

---

## 4. Smoke test

1. Express health returns `{ "status": "ok", ... }` (no `{ success }` wrapper on health)
2. Web landing loads at `/` (health record section visible)
3. Dashboard loads appointments and care team tables
4. Open [http://localhost:3000/docs/api](http://localhost:3000/docs/api) — API reference (Express must be running)
5. Create a doctor or appointment — confirm `{ success: true }` in network tab

---

## Environment reference

See [`docs/oss/wire-contract.md`](./oss/wire-contract.md) for full env tables.

**Never** put `STORAGE_SECRET` or `DISPATCHER_GATE_SECRET` in `NEXT_PUBLIC_*`.
