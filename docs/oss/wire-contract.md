# My Health — Web + Express wire contract

Documented seam between the Next.js web app and the companion Express API.

## 1. Contract summary

| Field | Value |
|-------|-------|
| **Product name** | My Health |
| **Web repo** | https://github.com/Luckee-Core/my-health-open-source |
| **Express repo** | https://github.com/Luckee-Core/my-health-open-source-express-server |
| **Default web port** | 3000 |
| **Default API port** | 3009 |
| **API base env (web)** | `NEXT_PUBLIC_API_URL` (alias: checklist `NEXT_PUBLIC_SERVER_URL`) |
| **Health endpoint** | `GET /api/health` and `GET /` |
| **API docs catalog** | `GET /api-docs.json` on Express; web renders at `/docs/api` |
| **Success JSON** | `{ success: true, data?, count?, message? }` |
| **Error JSON** | `{ success: false, error: string, message? }` |
| **Auth (OSS default)** | None — open API on localhost for trusted local dev |

### Router layout exception

Entity HTTP routers live in `src/services/{entity}/`. `src/data/{entity}/` holds same-name wrappers that call storage (`POST /api/storage/v1/invoke`); SQL lives in [my-health-storage-express-server](https://github.com/Luckee-Core/my-health-storage-express-server). This differs from Lead Studio’s `src/data/{entity}/router.ts` pattern but matches this repo’s ADRs.

## 2. Environment variables

### 2.1 Web (`my-health-open-source`)

| Variable | Client-visible? | Required | Purpose |
|----------|-----------------|----------|---------|
| `NEXT_PUBLIC_API_URL` | **Yes** | Rec (defaults `http://localhost:3009`) | Browser → Express base URL |
| `NEXT_PUBLIC_GITHUB_ORG` | **Yes** | No | Landing page GitHub org |
| `NEXT_PUBLIC_GITHUB_WEB_URL` | **Yes** | No | Override web repo URL on landing |
| `NEXT_PUBLIC_GITHUB_API_URL` | **Yes** | No | Override API repo URL on landing |
| `NEXT_PUBLIC_DOCS_URL` | **Yes** | No | Override docs link on landing |
| `NEXT_PUBLIC_THT_URL` | **Yes** | No | TroutHouseTech link on landing |

**Rule:** Never put `STORAGE_SECRET`, `DISPATCHER_GATE_SECRET` or other server secrets in `NEXT_PUBLIC_*`.

### 2.2 Express (`my-health-open-source-express-server`)

| Variable | Required | Purpose |
|----------|----------|---------|
| `PORT` | No (default 3009) | Listen port |
| `NODE_ENV` | No | `development` / `production` |
| `CANONICAL_DATA_ACCESS_MODE` | No | `direct` or `gateway` (default: gateway when its three vars are set) |
| `STORAGE_URL`, `STORAGE_SECRET` | Direct mode | Storage origin + its `STORAGE_DISPATCHER_SECRET` (injected when the dispatcher spawns this API) |
| `MAIN_GATEWAY_URL`, `MAIN_GATEWAY_PROJECT_ID`, `DISPATCHER_GATE_SECRET` | Gateway mode | Studio main gateway, `my-health`, gate client secret |
| `CANONICAL_DATA_REQUEST_TIMEOUT_MS` | No | Storage call timeout (default 10000) |
| `SPEECH_GATEWAY_PROJECT_ID` | No | Gateway project for speech reads (default `speech-therapy-tracker`) |
| `SPEECH_API_URL` | No | Local dev: read a speech API directly |
| `SPEECH_READ_TIMEOUT_MS` | No | Speech read timeout (default 30000) |
| `CORS_ORIGINS` | No | Future: comma-separated browser origins |

## 3. HTTP routing map

### Browser → Express

```text
{NEXT_PUBLIC_API_URL}/api/data/...
{NEXT_PUBLIC_API_URL}/api/health
{NEXT_PUBLIC_API_URL}/api-docs.json
```

### Entity CRUD

Each entity supports `GET /`, `POST /`, `PATCH /:id`, `DELETE /:id` under `/api/data/{entity}`:

| Entity | Path prefix |
|--------|-------------|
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

### Health summary import (C-CDA)

| Method | Path | Body | Notes |
|--------|------|------|-------|
| `POST` | `/api/data/health-imports/preview` | multipart `file` (zip or XML, ≤25MB) | Parses C-CDA XML; stores full draft server-side; returns summary + `previewId` |
| `POST` | `/api/data/health-imports/commit` | JSON `{ previewId }` | Transactional upsert by `(source_system, source_entry_key)`; clears draft |
| `GET` | `/api/data/health-imports` | — | Import history |
| `GET` | `/api/data/health-imports/:id` | — | One import metadata |

PDF bytes inside a zip are ignored in v1 (XML is source of truth). See ADR 011. The commit runs in one storage transaction (`commitHealthImport`, storage ADR 014).

### Speech (read-only)

| Method | Path | Body | Notes |
|--------|------|------|-------|
| `GET` | `/api/data/speech/today?date=YYYY-MM-DD` | — | GETs the speech API's `therapy-exercises`, `therapy-exercise-logs?log_date=`, `feed-logs`, `feed-formulas` (only these four; through the gateway or `SPEECH_API_URL`). Returns raw rows, or `data: null, unavailable: true` when speech is down |

Aggregator: `src/services/my-health-data-service/router.ts`.

**Database:** Postgres `my_health`, owned by [my-health-storage-express-server](https://github.com/Luckee-Core/my-health-storage-express-server) (schema via its `npm run db:apply-migrations`; Studio setup in its `docs/STUDIO_SETUP.md`).

## 4. Setup verification

### Express

```bash
cp .env.example .env
# STORAGE_URL + STORAGE_SECRET (start my-health-storage-express-server first)
npm install
npm run dev
curl http://localhost:3009/api/health
curl -s http://localhost:3009/api-docs.json | head -c 200
```

### Web

```bash
cp .env.example .env.local
# NEXT_PUBLIC_API_URL=http://localhost:3009
npm install
npm run dev
# Open http://localhost:3000 — landing and dashboard should load
# Open http://localhost:3000/docs/api — API reference (Express must be running)
# Open http://localhost:3000/health-import — C-CDA zip/XML import wizard
```

## 5. Governance

OSS release checklist and security audit guides: see [docs/oss/README.md](./README.md).
