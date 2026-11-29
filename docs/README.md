# EduNexus Documentation Hub

Welcome to the central documentation for **EduNexus — Learn • Practice • Create • Excel**.  
The guides below are arranged in logical reading order from high-level architecture down to UI components, REST endpoints, and database tables.

---

## Reading Order

1. **[01 — System Architecture](./ARCHITECTURE.md)**  
   High-level data flow, monorepo structure, strict CSP & Trusted Types security model, caching layers, Cloudflare Workers deployment, and CI checks.
2. **[02 — Frontend & UI Architecture](./FRONTEND.md)**  
   Logical user journey (`SplashScreen -> Navbar -> 5 Hero Slides -> 4 Material Card Sections`), centralized Navigation & Anchor Registry (`navigation.ts`), reusable Material UI–style `Card` / `Button` / `SvgIcon` primitives, 7-role Google Fonts system, and Light/Dark theming.
3. **[03 — Backend REST API](./API.md)**  
   Complete endpoint catalog grouped by domain (`/api`, `/health`, `/platform`, `/slides`, `/courses`, `/auth`, `/progress`), middleware stack, rate limits, and caching headers.
4. **[04 — Database & Prisma Schema](./DATABASE.md)**  
   Entity-relationship diagram and reference for all **14 relational tables** in Turso libSQL / local SQLite, migrations (`0001`–`0003`), idempotent seeding, and what stays static vs DB-backed.

---

## Related Project Files
- **[Root README](../README.md)** — Quick start, scripts, and platform overview
- **[Contributing Guide](../CONTRIBUTING.md)** — Branching, lint/build checks, and PR checklist
- **[Security Policy](../SECURITY.md)** — Responsible disclosure and hardening practices
- **[Code of Conduct](../CODE_OF_CONDUCT.md)** — Community expectations
