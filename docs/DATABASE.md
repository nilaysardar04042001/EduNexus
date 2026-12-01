# 04 — Database & Prisma Schema

> Previous: [03 — Backend REST API](./API.md) · Back to [Documentation Hub](./README.md)

EduNexus uses **Prisma 6** connected to **Turso Cloud (`libSQL`)** via `@prisma/adapter-libsql` ([`backend/src/db/prisma.ts`](../backend/src/db/prisma.ts)), automatically falling back to local SQLite (`backend/prisma/dev.db`) when Turso credentials are absent.

The schema in [`backend/prisma/schema.prisma`](../backend/prisma/schema.prisma) defines **19 relational tables** across 5 domains.

---

## Entity-Relationship Diagram

```mermaid
erDiagram
  HomeHeaderConfig ||--o{ HomeHeaderItem : "has grouped items"
  HomeHeaderConfig ||--o{ HomeHeaderValuePillar : "has value pillars"
  HomeHeaderConfig ||--o{ HomeHeaderAction : "has CTA buttons"
  HomeHeaderConfig ||--o{ HomeHeaderHighlight : "has feature cards"

  HeaderSlide ||--o{ HeaderSlideCard : "has cards"
  HeaderSlide ||--o{ HeaderSlidePoint : "has checklist points"

  Course ||--o{ CourseOutcome : "has outcomes"
  Course ||--o{ CourseTool : "teaches tools"
  Course ||--o{ CourseModule : "contains modules"
  Course ||--o{ PracticeQuestion : "has MCQs"
  Course ||--o{ Enrollment : "enrolled by"

  CourseModule ||--o{ Lesson : "contains lessons"
  Lesson ||--o{ LessonProgress : "tracked by"

  User ||--o{ Session : "holds sessions"
  User ||--o{ Enrollment : "enrolls in"
  User ||--o{ LessonProgress : "completes"
  User ||--o{ DailyActivity : "logs activity"
```

---

## Table Reference by Domain

### 1. Expanded 4-Part Home Header (`5` tables)
| Model | Key Fields & Indexes | Seeded Records |
| :--- | :--- | :--- |
| `HomeHeaderConfig` | `slug` (unique), Brand Identity fields, Cloudinary Hero/BG media metadata, section headings, `slogan`, `isPublished` · Index: `(isPublished, slug)` | `1` default config (`default`) |
| `HomeHeaderItem` | `headerId` (FK cascade), `groupKey` (`tagline`\|`typewriter`\|`brand_meta`\|`about_paragraph`\|`hero_badge`\|`power_strip`), `itemKey`, `label`, `title`, `description`, `iconKey`, `accentKey`, `sortOrder` · Index: `(headerId, groupKey, sortOrder)` | `26` ordered items |
| `HomeHeaderValuePillar` | `headerId` (FK cascade), `number` (`01`–`06`), `title`, `description`, `sortOrder` · Index: `(headerId, sortOrder)` | `6` value pillars |
| `HomeHeaderAction` | `headerId` (FK cascade), `itemKey`, `sectionId`, `href`, `label`, `variant`, `iconKey`, `sortOrder` · Index: `(headerId, sortOrder)` | `4` CTA buttons |
| `HomeHeaderHighlight` | `headerId` (FK cascade), `itemKey`, `title`, `description`, `iconKey`, `accentKey`, `sortOrder` · Index: `(headerId, sortOrder)` | `8` feature highlight cards |

### 2. Home Hero Banner Slides (`3` tables)
| Model | Key Fields & Indexes | Seeded Records |
| :--- | :--- | :--- |
| `HeaderSlide` | `slug` (unique), `sortOrder`, `themeKey`, `variant`, headings, description, Primary/Secondary CTAs, Cloudinary media metadata, `isPublished` · Index: `(isPublished, sortOrder)` | `5` slides (`slide-1`..`slide-5`) |
| `HeaderSlideCard` | `slideId` (FK cascade), `itemKey`, `title`, `tag`, `description`, `iconKey`, `accentKey`, `sortOrder` · Index: `(slideId, sortOrder)` | `28` slide cards |
| `HeaderSlidePoint` | `slideId` (FK cascade), `text`, `sortOrder` · Index: `(slideId, sortOrder)` | `27` bullet points |

### 3. Courses, Curriculum & Practice (`6` tables)
| Model | Key Fields & Indexes | Seeded Records |
| :--- | :--- | :--- |
| `Course` | `slug` (unique), `order`, `sortOrder`, `shortLabel`, `title`, `category`, `level`, `summary`, `duration`, `credential`, `pillar`, `iconKey`, `isFeaturedHero`, `isPublished` · Indexes: `(isPublished, sortOrder)`, `(isFeaturedHero, sortOrder)`, `(pillar)` | `6` courses |
| `CourseOutcome` | `courseId` (FK cascade), `text`, `sortOrder` · Index: `(courseId, sortOrder)` | Seeded per course |
| `CourseTool` | `courseId` (FK cascade), `label`, `logoKey`, `sortOrder` · Index: `(courseId, sortOrder)` | Seeded per course |
| `CourseModule` | `courseId` (FK cascade), `title`, `description`, `outcome`, `sortOrder` · Index: `(courseId, sortOrder)` | `12` modules |
| `Lesson` | `moduleId` (FK cascade), `slug`, `title`, `summary`, `durationMins`, `sortOrder` · Unique: `(moduleId, slug)` | `23` lessons |
| `PracticeQuestion` | `courseId` (FK cascade), `difficulty`, `prompt`, `optionsJson`, `answerIndex`, `explanation`, `xpReward`, `sortOrder` · Index: `(courseId, difficulty)` | `7` MCQs |

### 4. Accounts & Sessions (`2` tables)
| Model | Key Fields & Indexes | Notes |
| :--- | :--- | :--- |
| `User` | `id`, `name`, `email` (unique), `passwordHash`, `avatarUrl`, `role` (`student`\|`instructor`\|`admin`), `theme`, `dailyGoalMins` | Created via `POST /api/auth/register` |
| `Session` | `tokenHash` (unique), `userId` (FK cascade), `userAgent`, `expiresAt` · Indexes: `(userId)`, `(expiresAt)` | Backs `HttpOnly` auth cookies |

### 5. Learner Progress & Analytics (`3` tables)
| Model | Key Fields & Indexes | Notes |
| :--- | :--- | :--- |
| `Enrollment` | `userId`, `courseId`, `progressPercent`, `enrolledAt`, `completedAt` · Unique: `(userId, courseId)` | Updated automatically when lessons toggle |
| `LessonProgress` | `userId`, `lessonId`, `status` (`not_started`\|`in_progress`\|`completed`), `updatedAt` · Unique: `(userId, lessonId)` | Persisted via `PUT /api/progress/lessons/:lessonId` |
| `DailyActivity` | `userId`, `activityDate` (`YYYY-MM-DD`), `xpEarned`, `lessonsCompleted`, `problemsSolved` · Unique: `(userId, activityDate)` | Ready for daily streak & analytics views |

---

## Migrations & Seeding Workflow

| Migration | File | Summary |
| :--- | :--- | :--- |
| `0001_init` | [`0001_init/migration.sql`](../backend/prisma/migrations/0001_init/migration.sql) | Core `User`, `Course`, `CourseOutcome`, `CourseTool`, `CourseModule`, `Lesson`, `PracticeQuestion`, `Enrollment`, `LessonProgress`, `DailyActivity` tables |
| `0002_auth_sessions` | [`0002_auth_sessions/migration.sql`](../backend/prisma/migrations/0002_auth_sessions/migration.sql) | `User.passwordHash` and `Session` table + indexes |
| `0003_header_slides_and_indexes` | [`0003_header_slides_and_indexes/migration.sql`](../backend/prisma/migrations/0003_header_slides_and_indexes/migration.sql) | `HeaderSlide`, `HeaderSlideCard`, `HeaderSlidePoint` tables + composite `(isPublished, sortOrder)` indexes |
| `0004_home_header_content` | [`0004_home_header_content/migration.sql`](../backend/prisma/migrations/0004_home_header_content/migration.sql) | `HomeHeaderConfig`, `HomeHeaderItem`, `HomeHeaderValuePillar`, `HomeHeaderAction`, `HomeHeaderHighlight` tables + covering indexes |

### Commands
- `npm run db:setup` — Generates Prisma Client, runs [`migrate-turso.ts`](../backend/prisma/migrate-turso.ts) against Turso/SQLite, and executes idempotent [`seed.ts`](../backend/prisma/seed.ts).
- `npm run db:migrate:turso` — Applies pending SQL migrations only.
- `npm run db:seed` — Safely upserts all 6 courses, 5 hero slides, and the 4-part Home Header without duplicating records.

---

## DB-Backed vs Static Frontend Data Boundary

- **Stored in Database:** Dynamic and CMS-managed content — 4-Part Home Header (`HomeHeaderConfig` + items, value pillars, CTAs, 8 feature highlights, and power strip), Hero Banner Slides, Courses, Modules, Lessons, Practice MCQs, Users, Auth Sessions, Enrollments, Lesson Progress, and Daily Activity.
- **Kept Static in Frontend:** Fast-paint UI chrome, zero-CLS fallback defaults, and design tokens — `SplashScreen`, `Navbar` links, 7-role Google Fonts (`fonts.ts`), 5-Theme engine (`theme.ts`), and Rust WASM glowing hexagon particles (`hex_particles.wasm`).
