# My Health Express Server

**TL;DR:** Thin Express API for the [My Health](https://github.com/Luckee-Core/my-health-open-source) dashboard. No database credentials: every read and write goes to [my-health-storage-express-server](https://github.com/Luckee-Core/my-health-storage-express-server), which owns Postgres `my_health`. Consistent `{ success, data }` JSON.

I split this out on purpose: the browser app should not hold database credentials, and I wanted entity HTTP separate from raw SQL. `src/data/{table}/` holds same-name wrappers around storage operations; routers and handlers live in `src/services/{entity}/`.

**Companion web repo:** [my-health-open-source](https://github.com/Luckee-Core/my-health-open-source)

**Wire contract:** [docs/oss/wire-contract.md](./docs/oss/wire-contract.md)

**Pair quickstart:** [docs/oss-quickstart.md](./docs/oss-quickstart.md)

**Storage (schema, migrations, CRUD):** [my-health-storage-express-server](https://github.com/Luckee-Core/my-health-storage-express-server)

---

## What you get

- TypeScript + Express 5
- `/api/data` mounts for **nine** entities (full CRUD each)
- Health at `/` and `/api/health`
- Storage client (`src/services/canonical-data-client/`) built once at boot; not configured → 500 with the missing env names
- Direct mode (`STORAGE_URL`) or gateway mode (Studio main gateway, project `my-health`)
- Health-import commit runs as one storage transaction (`commitHealthImport`, storage ADR 014)

---

## Prerequisites

- Node.js 20+ (see `.nvmrc`)
- A running [my-health-storage-express-server](https://github.com/Luckee-Core/my-health-storage-express-server) (local, or on the Studio behind the main gateway)

---

## Quick start

### 1. Clone and install

```bash
git clone https://github.com/Luckee-Core/my-health-open-source-express-server.git
cd my-health-open-source-express-server
npm install
```

### 2. Storage

Run [my-health-storage-express-server](https://github.com/Luckee-Core/my-health-storage-express-server) first. It creates the schema (`npm run db:apply-migrations`) and listens on `127.0.0.1:3080`. Postgres setup on a Mac: [docs/how-to/local-postgres-mac.md](./docs/how-to/local-postgres-mac.md).

### 3. Environment

```bash
cp .env.example .env
```

Direct mode: set `STORAGE_URL` and `STORAGE_SECRET` (storage's `STORAGE_DISPATCHER_SECRET`). Gateway mode: set `CANONICAL_DATA_ACCESS_MODE=gateway`, `MAIN_GATEWAY_URL`, `MAIN_GATEWAY_PROJECT_ID=my-health` and `DISPATCHER_GATE_SECRET`. All server-only — never in the web app's `NEXT_PUBLIC_*`.

### 4. Run

```bash
npm run dev
```

Default URL: **http://localhost:3009**

### 5. Smoke test

```bash
curl http://localhost:3009/api/health
curl http://localhost:3009/api/data/specialties
curl -s http://localhost:3009/api-docs.json | head -c 200
```

Human-readable API reference: start this server and open **http://localhost:3000/docs/api** in the web app.

You should see JSON with `status: "ok"`. If the storage settings are missing, data routes return 500 naming what to set — fix `.env` first.

---

## API routes

Everything under `/api/data`. Each entity: `GET /`, `POST /`, `PATCH /:id`, `DELETE /:id`.

| Entity | Base path |
|--------|-----------|
| Hospitals | `/api/data/hospitals` |
| Specialties | `/api/data/specialties` |
| Doctors | `/api/data/doctors` |
| Appointments | `/api/data/appointments` |
| Focus areas | `/api/data/focus-areas` |
| Daily entries | `/api/data/daily-entries` |
| Medical history events | `/api/data/medical-history-events` |
| Symptom logs | `/api/data/symptom-logs` |
| Research notes | `/api/data/research-notes` |
| Allergies | `/api/data/allergies` |
| Medications | `/api/data/medications` |
| Conditions | `/api/data/conditions` |
| Vital signs | `/api/data/vital-signs` |
| Clinical results | `/api/data/clinical-results` |
| Clinical notes | `/api/data/clinical-notes` |
| Referrals | `/api/data/referrals` |
| Insurance coverages | `/api/data/insurance-coverages` |
| Health imports | `/api/data/health-imports` |

Import: `POST /api/data/health-imports/preview` (multipart), `POST /api/data/health-imports/commit` (JSON `{ previewId }`).

Speech (read-only, from the Speech Therapy Tracker): `GET /api/data/speech/today?date=YYYY-MM-DD` returns `{ data: { date, exercises, logs, feedLogs, feedFormulas } | null, unavailable, reason }`. It is always `200` for a valid date; `unavailable: true` means the speech project could not be reached.

Health: `GET /` and `GET /api/health`

Aggregator: `src/services/my-health-data-service/router.ts`.

---

## Environment variables

| Variable | Required | Default | Notes |
|----------|----------|---------|-------|
| `PORT` | No | `3009` | Must match web `NEXT_PUBLIC_API_URL` |
| `NODE_ENV` | No | `development` | |
| `CANONICAL_DATA_ACCESS_MODE` | No | gateway when its 3 vars are set, else direct | `direct` or `gateway` |
| `STORAGE_URL`, `STORAGE_SECRET` | Direct mode | — | Storage origin + its secret (injected when the dispatcher spawns this API) |
| `MAIN_GATEWAY_URL`, `MAIN_GATEWAY_PROJECT_ID`, `DISPATCHER_GATE_SECRET` | Gateway mode | — | Studio main gateway, `my-health`, gate client secret |
| `CANONICAL_DATA_REQUEST_TIMEOUT_MS` | No | `10000` | Storage call timeout |
| `SPEECH_GATEWAY_PROJECT_ID` | No | `speech-therapy-tracker` | Gateway project for speech reads (reuses `MAIN_GATEWAY_URL` + `DISPATCHER_GATE_SECRET`) |
| `SPEECH_API_URL` | No | — | Local dev: read a speech API directly instead of the gateway |
| `SPEECH_READ_TIMEOUT_MS` | No | `30000` | Speech read timeout (covers a cold worker spawn) |
| `CORS_ORIGINS` | No | — | Not wired in v1; document before public deploy |

Template: [.env.example](./.env.example)

---

## Project structure

```text
my-health-open-source-express-server/
├── index.ts                          # Middleware, managed init, mounts
├── docs/
│   ├── README.md
│   ├── how-to/                       # Local Postgres setup (for the storage repo)
│   └── oss/                          # Wire contract + governance links
├── src/
│   ├── data/{entity}/                # Storage invoke wrappers — one fn per file, same names as storage
│   ├── services/
│   │   ├── {entity}/                 # HTTP routers + handlers
│   │   ├── my-health-data-service/   # /api/data aggregator
│   │   ├── canonical-data-client/    # Storage client (direct or gateway)
│   │   ├── health/
│   │   ├── middleware/
│   │   └── server/
│   └── utils/http/                   # sendSuccess, requireDataClient, etc.
└── .cursor/architecture/             # ADRs
```

**Layout note:** Entity HTTP is in `src/services/`, not `src/data/*/router.ts` like Lead Studio. SQL lives only in the storage repo; `src/data/` here only invokes it. Documented in the [wire contract](./docs/oss/wire-contract.md).

---

## Scripts

| Command | What it does |
|---------|----------------|
| `npm run dev` | Nodemon + ts-node |
| `npm start` | ts-node |
| `npm run build` | `tsc` compile |

---

## Threat model

Built for **local or trusted-network** use in v1:

- **No API authentication** on CRUD routes. Do not put this on the public internet without auth, HTTPS, and tight CORS.
- **`STORAGE_SECRET` / `DISPATCHER_GATE_SECRET`** never belong in the Next.js bundle.
- **CORS** is permissive for local dev (`cors()` default). Tighten before production.

Report issues: [SECURITY.md](./SECURITY.md)

---

## Key takeaways

1. **Start storage first** (schema via its `npm run db:apply-migrations`) before you wonder why data routes fail.
2. **Port 3009** is the default everywhere — Express `PORT` and web `NEXT_PUBLIC_API_URL`.
3. **Handlers stay thin** — validate, call data layer, return `{ success, error }`.
4. **Pair changes with the web repo** when you add entities or rename paths.

---

## Contributing

[CONTRIBUTING.md](./CONTRIBUTING.md) · ADRs in `.cursor/architecture/`

## License

MIT — [LICENSE](./LICENSE)
