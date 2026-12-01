# 03 — Backend REST API

> Previous: [02 — Frontend & UI Architecture](./FRONTEND.md) · Next: [04 — Database & Prisma Schema](./DATABASE.md)

The Backend (`backend/src/`) is an **Express 5 + TypeScript** REST API running on `http://localhost:4000/api` (proxied seamlessly from Vite at `http://localhost:5173/api`). All routes are mounted in logical domain order inside [`backend/src/routes/index.ts`](../backend/src/routes/index.ts).

---

## Middleware Pipeline ([`backend/src/app.ts`](../backend/src/app.ts))

1. **`helmet`** — Locked API CSP (`default-src 'none'; frame-ancestors 'none'`), `X-Frame-Options: DENY`, `COOP`, `CORP`, `Referrer-Policy`.
2. **`cors`** — Restricted to `env.FRONTEND_ORIGIN` with `credentials: true`.
3. **`fetchMetadataGuard`** ([`fetchMetadata.ts`](../backend/src/middleware/fetchMetadata.ts)) — Rejects cross-site state-changing requests (`Sec-Fetch-Site`).
4. **`responseCompression`** ([`compression.ts`](../backend/src/middleware/compression.ts)) — Zero-dependency `node:zlib` Brotli (`br`) and Gzip compression for compressible payloads `>= 1 KiB` with `Vary: Accept-Encoding`.
5. **`express.json({ limit: '100kb' })`** — Bounded JSON payload parsing.
6. **Domain Routers** (`/api/*`) with Zod schema validation and route-specific rate limiters.
7. **`notFoundHandler` & `errorHandler`** ([`errorHandler.ts`](../backend/src/middleware/errorHandler.ts)) — Unified JSON error responses (`HttpError` & Zod validation issues).

---

## Endpoint Reference (Logical Order)

### 1. System Discovery, Health & Platform Telemetry
| Method & Path | Cache / Rate Limit | Purpose & Response Highlights |
| :--- | :--- | :--- |
| `GET /api` | `public, max-age=300` | Returns structured JSON map of all logical API endpoint groups |
| `GET /api/health` | `no-store` | Live DB connectivity check (`turso-libsql` / `local-sqlite`), latency ms, and live counts (`courses`, `modules`, `lessons`, `slides`) ([`health.routes.ts`](../backend/src/routes/health.routes.ts)) |
| `GET /api/platform/stats` | LRU+TTL (`X-Cache: HIT/MISS`), `max-age=60, swr=300` | Aggregated catalog totals, question difficulty breakdown, pillar breakdown, course workloads, and top taught tools ([`platform.routes.ts`](../backend/src/routes/platform.routes.ts)) |

### 2. Home Header & Hero Banner Content
| Method & Path | Cache / Rate Limit | Purpose & Response Highlights |
| :--- | :--- | :--- |
| `GET /api/header` | LRU+TTL (`X-Cache: HIT/MISS`), `max-age=120, swr=600` | Returns the published default 4-part Home Header payload (`brand`, `visual`, `about`, `highlights`, `powerStrip`) with Brotli/Gzip compression ([`header.routes.ts`](../backend/src/routes/header.routes.ts)) |
| `GET /api/header/:slug` | LRU+TTL (`X-Cache: HIT/MISS`), `max-age=120, swr=600` | Returns a named published `HomeHeaderConfig` by strict slug, or `404` |
| `GET /api/slides` | LRU+TTL (`X-Cache: HIT/MISS`), `max-age=60, swr=300` | Returns all published `HeaderSlide` records ordered by `sortOrder` with nested `cards` (`28`) and `points` (`27`) ([`slides.routes.ts`](../backend/src/routes/slides.routes.ts)) |
| `GET /api/slides/:slug` | LRU+TTL (`X-Cache: HIT/MISS`), `max-age=60, swr=300` | Returns a single published slide by strict regex slug (`slide-1`..`slide-5`), or `404` |

### 3. Learning Catalog
| Method & Path | Cache / Rate Limit | Purpose & Response Highlights |
| :--- | :--- | :--- |
| `GET /api/courses` | LRU+TTL (`X-Cache: HIT/MISS`), `max-age=60, swr=300` | Lists published courses with outcomes, tools, and module/question counts. Query filters: `?featured=true\|false`, `?pillar=learn\|practice\|create\|excel`, `?level=`, `?search=` ([`courses.routes.ts`](../backend/src/routes/courses.routes.ts)) |
| `GET /api/courses/:slug` | LRU+TTL (`X-Cache: HIT/MISS`), `max-age=60, swr=300` | Full course detail with ordered modules, lessons, parsed MCQ options, explanations, and XP rewards |

### 4. Learner Accounts & Session Authentication ([`auth.routes.ts`](../backend/src/routes/auth.routes.ts))
All `/api/auth/*` responses enforce `Cache-Control: no-store`.

| Method & Path | Auth / Rate Limit | Purpose |
| :--- | :--- | :--- |
| `POST /api/auth/register` | Public · `25 req / 15m` | Validates name/email/strong password, hashes via `scrypt`, creates `User` + `Session`, sets `HttpOnly` cookie (`201`) |
| `POST /api/auth/login` | Public · `25 req / 15m` | Constant-time credential verification (with dummy work on unknown email), issues DB-backed `Session` cookie |
| `POST /api/auth/logout` | Public · `25 req / 15m` | Revokes active DB session, clears cookie, sends `Clear-Site-Data: "cookies", "storage", "cache"` |
| `GET /api/auth/me` | Session cookie (optional) | Returns `{ authenticated: true, user }` or `{ authenticated: false, user: null }` |
| `PATCH /api/auth/me` | `requireAuth` · `60 req / 15m` | Updates signed-in learner's `name` and/or `dailyGoalMins` (`10`–`240`) |

### 5. Learner Progress & Enrollments ([`progress.routes.ts`](../backend/src/routes/progress.routes.ts))
All `/api/progress/*` responses enforce `Cache-Control: no-store`.

| Method & Path | Auth / Rate Limit | Purpose |
| :--- | :--- | :--- |
| `GET /api/progress/:slug` | Session cookie (optional) | Returns completed lesson IDs and `progressPercent` for the signed-in user (or empty guest payload) |
| `PUT /api/progress/lessons/:lessonId` | `requireAuth` · `120 req / 15m` | Upserts `LessonProgress` (`completed` / `not_started`) and recalculates `Enrollment.progressPercent` & `completedAt` |

---

## Shared Backend Utilities
- [`backend/src/utils/common.ts`](../backend/src/utils/common.ts) — Shared `debugProviderField`, `setPublicCacheHeaders(res)`, and `createSlugParamSchema(label, maxLength)`.
- [`backend/src/utils/ttlCache.ts`](../backend/src/utils/ttlCache.ts) — Bounded in-memory LRU + TTL cache minimizing Turso remote row reads and RTT.
