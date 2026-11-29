# 02 — Frontend & UI Architecture

> Previous: [01 — System Architecture](./ARCHITECTURE.md) · Next: [03 — Backend REST API](./API.md)

The Frontend (`Frontend/src/`) is organized around a clear **4-stage learner journey** backed by a lightweight reusable component library, a single navigation/hash registry, and a 7-role Google Fonts typography system.

---

## 1. Logical Page Hierarchy & Landmarks

```text
App.tsx
├── <Suspense fallback={SPLASH_FALLBACK}>
│   └── SplashScreen (lazy-loaded on first session visit or ?splash=1)
└── <div inert={showSplash}>
    ├── <a href="#main-content" class="edunexus-skip-link">Skip to main content</a>
    ├── <header class="edunexus-navbar">   (Navbar — single page banner landmark + hover prefetch)
    │   ├── NavbarBrand                    (Home `/` link + Cloudinary logo)
    │   ├── <nav aria-label="Primary">     (5-item Segmented Switch / mobile Popover)
    │   ├── NavbarAuthSwitch               (Register / Login segmented switch)
    │   └── NavbarThemeToggle              (Light / Dark <meta name="color-scheme"> toggle)
    ├── PageProgressBar                    (Slim GPU-composited top transition bar)
    └── <main id="main-content">           (Single non-empty main landmark)
        └── PageView                       (Client Page Loader: PageErrorBoundary + Suspense)
            ├── `/`        -> HomePage          (Synchronous: HeaderImageSlider + 8 Hub Cards)
            ├── `/courses` -> LazyCoursesPage   (Live Turso catalog, `/courses/:slug` syllabus & Library)
            ├── `/practice`-> LazyPracticePage  (Interactive CS MCQ drill & Exam Preparation)
            ├── `/projects`-> LazyProjectsPage  (Multi-language Playground & Project Workspace)
            └── `/about`   -> LazyAboutPage     (Live Turso platform stats & Developer Corner)
```

### Page Loader & Code-Splitting Strategy ([`PageLoader.tsx`](../Frontend/src/components/common/PageLoader.tsx), [`PageView.tsx`](../Frontend/src/pages/PageView.tsx))
- **Zero-Waterfall Home LCP:** `HomePage` is imported synchronously so the primary Hero Banner & 8 Hub Cards never wait behind a JS spinner.
- **Lazy Route Chunks + Hover Prefetch:** `CoursesPage`, `PracticePage`, `ProjectsPage`, and `AboutPage` are split into dedicated Vite chunks via `React.lazy()` in [`pageRegistry.ts`](../Frontend/src/pages/pageRegistry.ts) and prefetched on Navbar pointer/focus (`prefetchPage()`).
- **Non-Blocking Loader UI:** Switching pages triggers a slim `3px` GPU-composited `PageProgressBar` directly under the sticky `Navbar`, while cold route chunks or live API hydration render `PageLoader` (native indeterminate `<progress>` spinner + Material Card skeletons) inside `<main>` so the `Navbar` remains interactive and layout shifts (CLS) stay zero.
- **Resilient Recovery:** `PageErrorBoundary` catches lazy chunk network failures with one-click **Retry Page** and **Back to Home** buttons and resets automatically on navigation.

### Splash Screen Coordination ([`SplashScreen/`](../Frontend/src/components/SplashScreen/))
- **Zero Flash:** Static matching dark `SPLASH_FALLBACK` prevents the Home Screen from flashing while the lazy `SplashScreen` chunk (`~21.7 kB` JS / `~3.4 kB` CSS) loads; repeat visits in the same session download `0 kB`.
- **Focus & GPU Isolation:** While `showSplash` is `true`, the app shell is marked `inert`, and `paused={showSplash}` freezes ambient `Navbar` ribbons, `HeaderImageSlider` auto-advance, and `HeaderCards` aura drift.
- **Accessibility & Motion:** Uses `overflow: hidden; overscroll-behavior: contain` (never mutating `document.body.style.overflow`), opts animations into `@media (prefers-reduced-motion: no-preference)`, provides a zero-`rAF` reduced-motion fast path, pauses on `document.hidden`, and supports instant `Escape`-key skip.

---

## 2. Navigation, Client Routing & Cross-Linking Registry ([`navigation.ts`](../Frontend/src/utils/navigation.ts))

Every Navbar link, Hero Slide CTA, and Material Hub Card connects through one canonical route map in [`Frontend/src/utils/navigation.ts`](../Frontend/src/utils/navigation.ts), supporting History API clean URLs (`pushState` / `popstate` Back & Forward), per-page `document.title` updates, and automatic resolution of legacy `#hash` / shorthand CTA links:

| Stage | Navbar Route | Page Component | Hero Slide CTAs → Resolved Route | Hub Card Routes |
| :---: | :--- | :--- | :--- | :--- |
| `00` | `Home` (`/`) | `HomePage` (sync) | `#learn` → `/courses#learning-hub`, `#courses` → `/courses` | — |
| `01` | `Courses` (`/courses`) | `LazyCoursesPage` | `#courses` → `/courses`, `#learn` → `/courses#learning-hub` | `/courses`, `/courses#digital-library`, `/courses/:slug` |
| `02` | `Practice` (`/practice`) | `LazyPracticePage` | `#practice` → `/practice`, `#quiz` → `/practice#exam-preparation` | `/practice`, `/practice#exam-preparation` |
| `03` | `Projects` (`/projects`) | `LazyProjectsPage` | `#coding-playground` → `/projects#coding-playground`, `#project-workspace` → `/projects#project-workspace` | `/projects`, `/projects#project-workspace` |
| `04` | `About` (`/about`) | `LazyAboutPage` | `#progress` → `/about#performance-analytics`, `#learn` → `/courses#learning-hub` | `/about`, `/about#developer-corner` |

All sections and cards apply `scroll-margin-top: calc(var(--edunexus-navbar-height, 3.375rem) + ...)` and `:target` highlight outlines so programmatic and sub-section hash jumps land cleanly below the sticky `Navbar`.

---

## 3. Common Reusable Modules

To prevent code duplication and keep bundle size compact, shared UI primitives and browser utilities live in two barrel-exported modules:

### Reusable UI Primitives ([`Frontend/src/components/common/`](../Frontend/src/components/common/index.ts))
- **`Card`, `CardMedia`, `CardHeader`, `CardContent`, `CardChips`, `CardActions`** ([`Card.tsx`](../Frontend/src/components/common/Card.tsx), [`Card.css`](../Frontend/src/components/common/Card.css)):
  - Material UI (M3)–inspired `<article>` card architecture with dual-layer elevation shadows, 8 perceptual `oklab` light color-mix palettes (`sky-mint`, `periwinkle-ice`, `mint-lemon`, `peach-butter`, `lavender-sky`, `rose-lilac`, `aqua-seafoam`, `coral-apricot`), staggered GPU-composited pastel aura drift (`::before`), hover diagonal sheen (`::after`), stationary icon avatars, CSS `subgrid` row-track alignment across sibling cards, and accessible stretched-link full-card clickability.
- **`Button`** ([`Button.tsx`](../Frontend/src/components/common/Button.tsx), [`Button.css`](../Frontend/src/components/common/Button.css)):
  - Material UI–style button supporting `variant` (`contained`, `tonal`, `outlined`, `text`), `size` (`small`, `medium`, `large`), `fullWidth`, stationary `startIcon` / `endIcon`, Material M3 state layers (`::before`), pure-CSS radial press ripple (`::after`), and polymorphic `as` (`button` | `a` | `span`).
- **`PageLoader`, `PageProgressBar`, `PageErrorBoundary`** ([`PageLoader.tsx`](../Frontend/src/components/common/PageLoader.tsx), [`PageLoader.css`](../Frontend/src/components/common/PageLoader.css)):
  - Non-blocking page transition indicator, native indeterminate `<progress>` spinner + Material card skeleton grid, and chunk-error recovery boundary.
- **`SvgIcon`** ([`SvgIcon.tsx`](../Frontend/src/components/common/SvgIcon.tsx)):
  - Direct-SVG Font Awesome 7 renderer shared by `Navbar`, `HeaderImageSlider`, `HeaderCards`, `CardMedia`, `Button`, and `SlideIcon` (zero `@fortawesome/fontawesome-svg-core` runtime overhead).

### Shared Frontend Utilities ([`Frontend/src/utils/`](../Frontend/src/utils/index.ts))
| Module | Exports & Role |
| :--- | :--- |
| [`common.ts`](../Frontend/src/utils/common.ts) | `cn`, `isRecord`, `prefersReducedMotion`, `subscribeReducedMotion`, `isDocumentHidden`, `subscribeDocumentVisibility`, `scrollToTop`, `scrollToElementById`, safe storage helpers, `fetchJsonWithTimeout` |
| [`navigation.ts`](../Frontend/src/utils/navigation.ts) | `PAGE_META_MAP`, `PLATFORM_JOURNEY_STAGES`, `parseRoute`, `resolveHrefToRoute`, `commitRouteToHistory`, `scrollForRoute`, and legacy hash alias resolution |
| [`catalogApi.ts`](../Frontend/src/utils/catalogApi.ts) | Deduplicated `fetchCoursesCatalog()`, `fetchCourseDetail(slug)`, and `fetchPlatformStats()` with seeded fallback datasets |
| [`slidesApi.ts`](../Frontend/src/utils/slidesApi.ts) | Deduplicated, retry-safe `fetchHeaderSlides()` hydrator for `GET /api/slides` with instant fallback |
| [`fonts.ts`](../Frontend/src/utils/fonts.ts) | 7-role Google Fonts registry & CSP-safe `data-font-preset` runtime preset switcher (`default`, `editorial`, `technical`, `system`) |
| [`theme.ts`](../Frontend/src/utils/theme.ts) | Two-state Light/Dark `<meta name="color-scheme">` toggle + cross-tab storage synchronization |
| [`cloudinary.ts`](../Frontend/src/utils/cloudinary.ts) | Responsive Cloudinary `f_auto,q_auto` URL & `srcSet` builders for Logo, Banner, and Slide media |

---

## 4. Typography & Dual-Theme System
- **7 Semantic Font Roles** loaded via one batched Google Fonts CSS2 request in [`Frontend/index.html`](../Frontend/index.html) and mapped in [`Frontend/src/styles/fonts.css`](../Frontend/src/styles/fonts.css):
  - `brand` (**Outfit**), `display` (**Space Grotesk**), `editorial` (**Fraunces**), `heading` (**Sora**), `body` (**Plus Jakarta Sans**), `ui` (**Inter**), `mono` (**JetBrains Mono**).
- **Zero-FOUC Theme Switching:** An inline CSP-hashed script in `index.html` restores `localStorage['color-scheme']` to `<meta name="color-scheme">` before first paint, and [`Frontend/src/index.css`](../Frontend/src/index.css) syncs Tailwind `dark:*` variants and native CSS `light-dark()` tokens automatically.
