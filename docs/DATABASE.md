# 04 — Database & Prisma Schema

> Previous: [03 — Backend REST API](./API.md) · Back to [Documentation Hub](./README.md)

EduNexus uses **Prisma 6** connected to **Turso Cloud (`libSQL`)** via `@prisma/adapter-libsql` ([`backend/src/db/prisma.ts`](../backend/src/db/prisma.ts)), automatically falling back to local SQLite (`backend/prisma/dev.db`) when Turso credentials are absent.

The schema in [`backend/prisma/schema.prisma`](../backend/prisma/schema.prisma) defines **14 relational tables** across 4 domains.

---

## Entity-Relationship Diagram

```mermaid
erDiagram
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

### 1. Home Hero Banner Content (`3` tables)
| Model | Key Fields & Indexes | Seeded Records |
| :--- | :--- | :--- |
| `HeaderSlide` | `slug` (unique), `sortOrder`, `themeKey`, `variant`, headings, description, Primary/Secondary CTAs, Cloudinary media metadata, `isPublished` · Index: `(isPublished, sortOrder)` | `5` slides (`slide-1`..`slide-5`) |
| `HeaderSlideCard` | `slideId` (FK cascade), `itemKey`, `title`, `tag`, `description`, `iconKey`, `accentKey`, `sortOrder` · Index: `(slideId, sortOrder)` | `28` slide cards |
| `HeaderSlidePoint` | `slideId` (FK cascade), `text`, `sortOrder` · Index: `(slideId, sortOrder)` | `27` bullet points |

### 2. Courses, Curriculum & Practice (`6` tables)
| Model | Key Fields & Indexes | Seeded Records |
| :--- | :--- | :--- |
| `Course` | `slug` (unique), `order`, `sortOrder`, `shortLabel`, `title`, `category`, `level`, `summary`, `duration`, `credential`, `pillar`, `iconKey`, `isFeaturedHero`, `isPublished` · Indexes: `(isPublished, sortOrder)`, `(isFeaturedHero, sortOrder)`, `(pillar)` | `6` courses |
| `CourseOutcome` | `courseId` (FK cascade), `text`, `sortOrder` · Index: `(courseId, sortOrder)` | Seeded per course |
| `CourseTool` | `courseId` (FK cascade), `label`, `logoKey`, `sortOrder` · Index: `(courseId, sortOrder)` | Seeded per course |
| `CourseModule` | `courseId` (FK cascade), `title`, `description`, `outcome`, `sortOrder` · Index: `(courseId, sortOrder)` | `12` modules |
| `Lesson` | `moduleId` (FK cascade), `slug`, `title`, `summary`, `durationMins`, `sortOrder` · Unique: `(moduleId, slug)` | `23` lessons |
| `PracticeQuestion` | `courseId` (FK cascade), `difficulty`, `prompt`, `optionsJson`, `answerIndex`, `explanation`, `xpReward`, `sortOrder` · Index: `(courseId, difficulty)` | `7` MCQs |

### 3. Accounts & Sessions (`2` tables)
| Model | Key Fields & Indexes | Notes |
| :--- | :--- | :--- |
| `User` | `id`, `name`, `email` (unique), `passwordHash`, `avatarUrl`, `role` (`student`\|`instructor`\|`admin`), `theme`, `dailyGoalMins` | Created via `POST /api/auth/register` |
| `Session` | `tokenHash` (unique), `userId` (FK cascade), `userAgent`, `expiresAt` · Indexes: `(userId)`, `(expiresAt)` | Backs `HttpOnly` auth cookies |

### 4. Learner Progress & Analytics (`3` tables)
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

### Commands
- `npm run db:setup` — Generates Prisma Client, runs [`migrate-turso.ts`](../backend/prisma/migrate-turso.ts) against Turso/SQLite, and executes idempotent [`seed.ts`](../backend/prisma/seed.ts).
- `npm run db:migrate:turso` — Applies pending SQL migrations only.
- `npm run db:seed` — Safely upserts all 6 courses and 5 hero slides without duplicating records.

---

## DB-Backed vs Static Frontend Data Boundary

- **Stored in Database:** Dynamic or growing content — Hero Banner Slides, Courses, Modules, Lessons, Practice MCQs, Users, Auth Sessions, Enrollments, Lesson Progress, and Daily Activity.
- **Kept Static in Frontend:** Fast-paint UI chrome and design tokens — `SplashScreen`, `Navbar` items, 7-role Google Fonts (`fonts.ts`), Light/Dark theme engine (`theme.ts`), and the 4 logical sections / 8 Material Platform Hub Cards (`headerCardsData.ts`).
