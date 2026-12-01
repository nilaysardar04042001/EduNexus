# EduNexus — Learn • Practice • Create • Excel

[![License: MIT](https://img.shields.io/badge/License-MIT-cyan.svg)](./LICENSE)
[![CI](https://github.com/nilaysardar04042001/EduNexus/actions/workflows/ci.yml/badge.svg)](https://github.com/nilaysardar04042001/EduNexus/actions/workflows/ci.yml)
![React 19](https://img.shields.io/badge/React-19-149eca)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06b6d4)
![Express 5](https://img.shields.io/badge/Express-5-0f172a)
![Turso libSQL](https://img.shields.io/badge/Database-Turso_libSQL-10b981)

**EduNexus** is a full-stack Computer Science and technology learning platform structured as a clean `Frontend/` + `backend/` monorepo, built with **React 19**, **Vite 8**, **TypeScript (`strict`)**, **Tailwind CSS v4**, **Express 5**, **Prisma 6**, and **Turso Cloud (`libSQL`)** with automatic local SQLite fallback.

- **Live Frontend:** <https://edunexus.edunexusorg.workers.dev/>
- **Documentation Hub:** [`docs/README.md`](./docs/README.md)

---

## Documentation Map (Logical Reading Order)

| Order | Guide | What It Covers |
| :---: | :--- | :--- |
| `01` | **[Architecture](./docs/ARCHITECTURE.md)** | System diagram, monorepo layout, strict CSP + Trusted Types, caching, Cloudflare Workers deployment, and CI |
| `02` | **[Frontend & UI](./docs/FRONTEND.md)** | Logical user journey (`Splash -> Navbar -> 5 Slides -> 4 Card Sections`), Navigation Registry, Material `Card`/`Button` library, 7-role Google Fonts, and Light/Dark theming |
| `03` | **[Backend API](./docs/API.md)** | Complete REST endpoint reference (`/api`, `/health`, `/platform`, `/slides`, `/courses`, `/auth`, `/progress`), security middleware, and rate limiting |
| `04` | **[Database & Schema](./docs/DATABASE.md)** | Full 14-table Prisma + Turso libSQL ER diagram, indexes, migrations (`0001`–`0003`), seeding, and DB vs Static data boundaries |

---

## Logical Platform Flow

EduNexus organizes every screen, navigation item, hero slide, and platform hub card in one unified progression:

| Stage | Navbar Item | Hero Slide (DB-Backed) | Platform Section & Anchor | Material Hub Cards |
| :---: | :--- | :--- | :--- | :--- |
| `00` | **Home** (`#home`) | Slide 1 — *Welcome to EduNexus* | Top Hero Banner | CTAs → `#learning-hub`, `#courses` |
| `01` | **Courses** (`#courses`) | Slide 2 — *Explore Courses & Learning* | **01 Learning** (`#courses`) | **Learning Hub** (`#learning-hub`), **Digital Library** (`#digital-library`) |
| `02` | **Practice** (`#practice`) | Slide 3 — *Practice & Improve* | **02 Practice** (`#practice`) | **Practice Zone** (`#practice-zone`), **Exam Preparation** (`#exam-preparation`) |
| `03` | **Projects** (`#projects`) | Slide 4 — *Create & Build* | **03 Development** (`#projects`) | **Coding Playground** (`#coding-playground`), **Project Workspace** (`#project-workspace`) |
| `04` | **About** (`#about`) | Slide 5 — *Analyze & Track* | **04 Tracking & Community** (`#about`) | **Performance Analytics** (`#performance-analytics`), **Developer Corner** (`#developer-corner`) |

All links and shorthand CTA aliases (`#learn`, `#quiz`, `#progress`) are coordinated from a single source of truth in [`Frontend/src/utils/navigation.ts`](./Frontend/src/utils/navigation.ts).

---

## Project Structure

```text
EduNexus/
├── docs/                               # Organized project documentation (Architecture, Frontend, API, DB)
├── Frontend/                           # React 19 + Vite 8 + TypeScript + Tailwind CSS v4
│   ├── index.html                      # Preloads, 7-role Google Fonts CSS2, CSP-hashed theme bootstrap
│   ├── public/                         # _headers (strict CSP/HSTS/cache), wasm/hex_particles.wasm & brand PNGs
│   ├── wasm/hex-particles/             # Rust (#![no_std]) WebAssembly 20-hexagon particle engine crate
│   ├── vite.config.ts                  # Rolldown vendor splitting + /api -> :4000 dev proxy
│   └── src/
│       ├── App.tsx                     # Splash lifecycle, MUI ThemeProvider, Navbar & Home page
│       ├── index.css                   # @layer theme/base/mui/utilities, Tailwind v4 dark-mode & skip-link
│       ├── styles/fonts.css            # 7-role typography tokens & runtime data-font-preset switching
│       ├── theme/muiTheme.ts           # Cached 5-theme Material UI palettes (Aurora/Obsidian/Lagoon/Botanical/Ember)
│       ├── Pages/Home/                 # Full-viewport Home page divided into Header, Main, and Footer
│       ├── utils/                      # common, navigation, theme, fonts, cloudinary (+ index.ts)
│       └── components/
│           ├── common/                 # Reusable Material UI-style Card, Button, and SvgIcon primitives
│           ├── SplashScreen/           # Lazy-loaded intro overlay (zero-rAF reduced-motion & Esc skip)
│           └── Navbar/                 # Animated gradient MUI AppBar (5 links, logged-in Notification, themed Login/Register & 5-Theme button)
├── backend/                            # Express 5 + TypeScript + Prisma 6 + Turso libSQL
│   ├── .env.example                    # Environment variable template
│   ├── prisma/                         # 14-model schema, SQL migrations (0001-0003), Turso runner & seed
│   └── src/
│       ├── app.ts / server.ts          # Helmet/CORS/FetchMetadata middleware & graceful HTTP shutdown
│       ├── config/ & db/               # Zod env validation & Turso libSQL / SQLite Prisma adapter
│       ├── middleware/                 # Error handler, Fetch Metadata guard, rate limiter, auth guard
│       ├── routes/                     # /api, /health, /platform, /slides, /courses, /auth, /progress
│       └── utils/                      # common HTTP helpers, scrypt password, sessions & LRU+TTL cache
├── scripts/
│   ├── dev.mjs                         # Starts Frontend + Backend concurrently with prefixed logs
│   └── build-frontend.mjs              # CI / Cloudflare build runner (auto-install + frontend build)
├── .github/workflows/ci.yml            # Automated CI (Prisma generate + 157-rule Oxlint + full build)
├── .oxlintrc.json                      # Strict workspace Oxlint configuration (157 rules)
├── wrangler.jsonc                      # Cloudflare Workers static SPA asset deployment config
└── package.json                        # Root monorepo scripts
```

---

## Quick Start

### 1. Install Dependencies
```powershell
npm run install:all
```

### 2. Configure Backend Environment
Copy [`backend/.env.example`](./backend/.env.example) to `backend/.env` and add your Turso `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` (or leave `TURSO_AUTH_TOKEN` empty to use the local SQLite database at `backend/prisma/dev.db`).

### 3. Generate Prisma Client, Apply Migrations & Seed
```powershell
npm run db:setup
```

### 4. Start Frontend & Backend Together
```powershell
npm run dev
```
- **Frontend:** `http://localhost:5173/` (proxies `/api/*` → `http://localhost:4000`)
- **Backend API:** `http://localhost:4000/api` (live route map + DB telemetry at `/api/health`)

---

## Available Root Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` / `npm run dev:all` | Start **both** Frontend (`:5173`) and Backend (`:4000`) concurrently |
| `npm run dev:frontend` | Start Vite frontend dev server only |
| `npm run dev:backend` | Start Express + TypeScript backend only (`tsx watch`) |
| `npm run build` / `npm run build:frontend` | Strict TypeScript check (`tsc -b`) and Vite 8 production build (`Frontend/dist`) |
| `npm run build:backend` | Compile backend TypeScript to `backend/dist/` |
| `npm run build:all` | Build both Frontend and Backend |
| `npm run lint` | Run strict Oxlint across `Frontend/`, `backend/`, and `scripts/` (`157` rules) |
| `npm run install:all` | Install dependencies for both `Frontend/` and `backend/` |
| `npm run db:setup` | Generate Prisma Client, apply migrations to Turso/SQLite, and seed all tables |
| `npm run db:migrate:turso` | Apply pending SQL migrations to Turso Cloud |
| `npm run db:seed` | Idempotently seed 6 courses, 12 modules, 23 lessons, 7 questions, and 5 hero slides |
| `npm run db:studio` | Open Prisma Studio |
| `npm run preview` | Preview the built production Frontend bundle locally |

---

## Community & Governance
- **Contributing:** [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Code of Conduct:** [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md)
- **Security Policy:** [SECURITY.md](./SECURITY.md)
- **License:** Released under the [MIT License](./LICENSE)
