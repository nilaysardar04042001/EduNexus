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
    ├── <header class="edunexus-mui-appbar"> (Material UI AppBar — animated oklab gradient color-mixing backdrop)
    │   ├── NavbarBrand                      (MUI ButtonBase Home link + Cloudinary logo)
    │   ├── <nav aria-label="Primary">       (Home, Courses, Practices, Development, Resources)
    │   ├── NavbarNotifications              (MUI Badge + Popover — rendered only when user is logged in)
    │   ├── NavbarAuthSwitch                 (Theme-colored Login tonal & Register gradient Buttons)
    │   └── NavbarThemeToggle                (Single themed MUI IconButton cycling Aurora/Obsidian/Lagoon/Botanical/Ember)
    └── Pages/Home                           (Equal full visible-viewport height per section)
        ├── <main id="main-content">
        │   ├── Header                       (<header id="home-header"> — 4-part CSS Grid, Top Right Hero Banner & Rust WASM 20-Hexagon particles)
        │   └── Main                         (<section id="home-main"> — calc(100dvh - navbar))
        └── Footer                           (<footer id="home-footer"> — calc(100dvh - navbar), contentinfo)
```

### Splash Screen Coordination ([`SplashScreen/`](../Frontend/src/components/SplashScreen/))
- **Zero Flash:** Static matching dark `SPLASH_FALLBACK` prevents the page from flashing while the lazy `SplashScreen` chunk (`~21.7 kB` JS / `~3.4 kB` CSS) loads; repeat visits in the same session download `0 kB`.
- **Focus & GPU Isolation:** While `showSplash` is `true`, the app shell is marked `inert`, and `paused={showSplash}` freezes ambient `Navbar` ribbons.
- **Accessibility & Motion:** Uses `overflow: hidden; overscroll-behavior: contain` (never mutating `document.body.style.overflow`), opts animations into `@media (prefers-reduced-motion: no-preference)`, provides a zero-`rAF` reduced-motion fast path, pauses on `document.hidden`, and supports instant `Escape`-key skip.

---

## 2. Navigation & Cross-Linking Registry ([`navigation.ts`](../Frontend/src/utils/navigation.ts))

Every Navbar link, Hero Slide CTA, and Material Hub Card connects through one canonical map in [`Frontend/src/utils/navigation.ts`](../Frontend/src/utils/navigation.ts):

| Stage | Navbar Link | Hero Slide | Slide Primary CTA → Target | Slide Secondary CTA → Target | Section Anchor | Hub Card IDs |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- |
| `00` | `Home` (`#home`) | Slide 1 — Welcome | `Start Learning` (`#learn` → `#learning-hub`) | `Explore Courses` (`#courses`) | `#home` (top) | — |
| `01` | `Courses` (`#courses`) | Slide 2 — Courses | `Explore All Courses` (`#courses`) | `Start Learning` (`#learn` → `#learning-hub`) | `#courses` | `#learning-hub`, `#digital-library` |
| `02` | `Practice` (`#practice`) | Slide 3 — Practice | `Start Practicing` (`#practice`) | `Take a Quiz` (`#quiz` → `#exam-preparation`) | `#practice` | `#practice-zone`, `#exam-preparation` |
| `03` | `Projects` (`#projects`) | Slide 4 — Build | `Start Building` (`#coding-playground`) | `Explore Projects` (`#project-workspace`) | `#projects` | `#coding-playground`, `#project-workspace` |
| `04` | `About` (`#about`) | Slide 5 — Analyze | `View Your Progress` (`#progress` → `#performance-analytics`) | `Start Learning` (`#learn` → `#learning-hub`) | `#about` | `#performance-analytics`, `#developer-corner` |

All sections and cards apply `scroll-margin-top: calc(var(--edunexus-navbar-height, 3.375rem) + ...)` and `:target` highlight outlines so programmatic and hash jumps land cleanly below the sticky `Navbar`.

---

## 3. Common Reusable Modules

To prevent code duplication and keep bundle size compact, shared UI primitives and browser utilities live in two barrel-exported modules:

### Reusable UI Primitives ([`Frontend/src/components/common/`](../Frontend/src/components/common/index.ts))
- **`Card`, `CardMedia`, `CardHeader`, `CardContent`, `CardChips`, `CardActions`** ([`Card.tsx`](../Frontend/src/components/common/Card.tsx), [`Card.css`](../Frontend/src/components/common/Card.css)):
  - Material UI (M3)–inspired `<article>` card architecture with dual-layer elevation shadows, 8 perceptual `oklab` light color-mix palettes (`sky-mint`, `periwinkle-ice`, `mint-lemon`, `peach-butter`, `lavender-sky`, `rose-lilac`, `aqua-seafoam`, `coral-apricot`), staggered GPU-composited pastel aura drift (`::before`), hover diagonal sheen (`::after`), stationary icon avatars, CSS `subgrid` row-track alignment across sibling cards, and accessible stretched-link full-card clickability.
- **`Button`** ([`Button.tsx`](../Frontend/src/components/common/Button.tsx), [`Button.css`](../Frontend/src/components/common/Button.css)):
  - Material UI–style button supporting `variant` (`contained`, `tonal`, `outlined`, `text`), `size` (`small`, `medium`, `large`), `fullWidth`, stationary `startIcon` / `endIcon`, Material M3 state layers (`::before`), pure-CSS radial press ripple (`::after`), and polymorphic `as` (`button` | `a` | `span`).
- **`SvgIcon`** ([`SvgIcon.tsx`](../Frontend/src/components/common/SvgIcon.tsx)):
  - Direct-SVG Font Awesome 7 renderer shared by `Navbar`, `CardMedia`, and `Button` (zero `@fortawesome/fontawesome-svg-core` runtime overhead).

### Shared Frontend Utilities ([`Frontend/src/utils/`](../Frontend/src/utils/index.ts))
| Module | Exports & Role |
| :--- | :--- |
| [`common.ts`](../Frontend/src/utils/common.ts) | `cn`, `isRecord`, `prefersReducedMotion`, `subscribeReducedMotion`, `isDocumentHidden`, `subscribeDocumentVisibility`, `scrollToTop`, `scrollToElementById`, safe storage helpers, `fetchJsonWithTimeout` |
| [`navigation.ts`](../Frontend/src/utils/navigation.ts) | `PLATFORM_JOURNEY_STAGES`, `HASH_TO_NAV_SECTION`, `HASH_TARGET_ALIAS`, hash & section navigation helpers |
| [`fonts.ts`](../Frontend/src/utils/fonts.ts) | 7-role Google Fonts registry & CSP-safe `data-font-preset` runtime preset switcher (`default`, `editorial`, `technical`, `system`) |
| [`theme.ts`](../Frontend/src/utils/theme.ts) | 5-theme switcher (`light`, `dark`, `ocean`, `forest`, `sunset`), `<html data-theme>` + `<meta name="color-scheme">` sync, and cross-tab storage synchronization |
| [`cloudinary.ts`](../Frontend/src/utils/cloudinary.ts) | Responsive Cloudinary `f_auto,q_auto` URL builder for the EduNexus brand logo |

---

## 4. Typography & Dual-Theme System
- **7 Semantic Font Roles** loaded via one batched Google Fonts CSS2 request in [`Frontend/index.html`](../Frontend/index.html) and mapped in [`Frontend/src/styles/fonts.css`](../Frontend/src/styles/fonts.css):
  - `brand` (**Outfit**), `display` (**Space Grotesk**), `editorial` (**Fraunces**), `heading` (**Sora**), `body` (**Plus Jakarta Sans**), `ui` (**Inter**), `mono` (**JetBrains Mono**).
- **Zero-FOUC Theme Switching:** An inline CSP-hashed script in `index.html` restores `localStorage['color-scheme']` to `<meta name="color-scheme">` before first paint, and [`Frontend/src/index.css`](../Frontend/src/index.css) syncs Tailwind `dark:*` variants and native CSS `light-dark()` tokens automatically.
