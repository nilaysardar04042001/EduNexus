# 01 — System Architecture

> Back to [Documentation Hub](./README.md) · Next: [02 — Frontend & UI Architecture](./FRONTEND.md)

EduNexus is a full-stack monorepo combining a **React 19 + Vite 8 + Tailwind CSS v4** static-first frontend with an **Express 5 + Prisma 6 + Turso libSQL** backend API.

---

## End-to-End System Flow

```mermaid
flowchart LR
  User["Learner Browser"] --> Edge["Cloudflare Workers Static SPA / Vite Dev Proxy"]
  Edge --> Assets["Immutable Static Assets (JS, CSS, Strict CSP _headers)"]
  Edge --> CDN["Cloudinary CDN (f_auto, q_auto AVIF/WebP)"]
  Edge --> Fonts["Google Fonts CSS2 (7 Semantic Font Roles)"]
  User -->|"GET /api/slides, /courses, /auth, /progress"| API["Express 5 Backend API (:4000)"]
  API --> Cache["In-Memory LRU + TTL Cache"]
  Cache -->|"Cache Miss"| Prisma["Prisma 6 Driver Adapter"]
  Prisma --> Turso["Turso Cloud (libSQL Primary)"]
  Prisma -.->|"Fallback when no token"| SQLite["Local SQLite (backend/prisma/dev.db)"]
```

---

## Monorepo Organization

| Directory | Responsibility | Build Output |
| :--- | :--- | :--- |
| [`Frontend/`](../Frontend/) | React 19 UI, Material `Card`/`Button` library, 5-slide hero carousel, 7-role typography, strict CSP headers | `Frontend/dist/` (deployed via [`wrangler.jsonc`](../wrangler.jsonc)) |
| [`backend/`](../backend/) | Express 5 REST API, auth sessions, rate limiting, LRU+TTL catalog cache, Prisma schema & migrations | `backend/dist/` (`node dist/server.js`) |
| [`scripts/`](../scripts/) | Monorepo orchestration: [`dev.mjs`](../scripts/dev.mjs) (dual dev launcher) and [`build-frontend.mjs`](../scripts/build-frontend.mjs) (CI/Cloudflare builder) | N/A |
| [`docs/`](./README.md) | Organized technical documentation (`ARCHITECTURE`, `FRONTEND`, `API`, `DATABASE`) | N/A |

---

## Security & Performance Architecture

### Frontend Hardening ([`Frontend/public/_headers`](../Frontend/public/_headers))
- **Strict Content Security Policy (CSP):**
  - `script-src 'self' 'sha256-wIyGXplJ3ftEkRRCpT9K4ZkTC0TWnPJhaPrlmm4qWU8=' 'report-sample'` — permits ONLY the single pre-hydration color-scheme script in [`Frontend/index.html`](../Frontend/index.html).
  - `style-src 'self' https://fonts.googleapis.com` — **zero `'unsafe-inline'`**; no component uses JSX `style={{ ... }}` attributes or runtime CSS-in-JS.
  - `require-trusted-types-for 'script'; trusted-types 'none'` — blocks DOM XSS sinks at the browser level.
  - `img-src 'self' https://res.cloudinary.com; font-src 'self' https://fonts.gstatic.com; frame-ancestors 'none'; object-src 'none'; base-uri 'none'`.
- **Additional HTTP Headers:** `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, and `CORP`.
- **Immutable Asset Caching:** `/assets/*` served with `Cache-Control: public, max-age=31536000, immutable`; Vite 8 Rolldown splits `react-vendor` into its own immutable chunk in [`Frontend/vite.config.ts`](../Frontend/vite.config.ts).

### Backend Hardening ([`backend/src/app.ts`](../backend/src/app.ts), [`backend/src/server.ts`](../backend/src/server.ts))
- **Helmet + Locked API CSP** (`default-src 'none'; frame-ancestors 'none'`), strict **CORS** bound to `FRONTEND_ORIGIN` with `credentials: true`, and **Fetch Metadata** CSRF protection ([`fetchMetadata.ts`](../backend/src/middleware/fetchMetadata.ts)).
- **Authentication:** `crypto.scrypt` password hashing with constant-time verification & dummy timing equalization ([`password.ts`](../backend/src/utils/password.ts)), opaque SHA-256-hashed DB sessions in `HttpOnly` cookies ([`session.ts`](../backend/src/utils/session.ts)), and sliding-window rate limiting ([`rateLimit.ts`](../backend/src/middleware/rateLimit.ts)).
- **Resilience:** Bounded LRU + TTL cache ([`ttlCache.ts`](../backend/src/utils/ttlCache.ts)), HTTP timeouts (`keepAliveTimeout: 65s`, `headersTimeout: 66s`, `requestTimeout: 30s`), and graceful `SIGINT`/`SIGTERM` shutdown calling `server.closeIdleConnections()` and `prisma.$disconnect()`.

---

## CI & Deployment Pipeline
- **GitHub Actions ([`.github/workflows/ci.yml`](../.github/workflows/ci.yml)):** Runs on every push/PR to `main` — installs Frontend & Backend deps, generates Prisma Client, enforces **157-rule Oxlint** (`0 warnings, 0 errors`), and builds both Frontend and Backend.
- **Cloudflare Workers ([`wrangler.jsonc`](../wrangler.jsonc)):** Serves `Frontend/dist` as a static Single-Page Application (`not_found_handling: "single-page-application"`) using `scripts/build-frontend.mjs`.
