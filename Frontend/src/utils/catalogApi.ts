import { fetchJsonWithTimeout, isRecord } from './common'

export interface CourseToolBadge {
  readonly id?: string
  readonly label: string
  readonly logo: string
}

export interface CourseSummaryItem {
  readonly id: string
  readonly slug: string
  readonly order: string
  readonly shortLabel: string
  readonly title: string
  readonly category: string
  readonly level: string
  readonly summary: string
  readonly duration: string
  readonly modules: string
  readonly credential: string
  readonly pillar: 'learn' | 'practice' | 'create' | 'excel'
  readonly icon: string
  readonly moduleCount: number
  readonly questionCount: number
  readonly studyOutcomes: readonly string[]
  readonly tools: readonly CourseToolBadge[]
}

export interface CourseLessonItem {
  readonly id: string
  readonly slug: string
  readonly title: string
  readonly summary: string
  readonly durationMins: number
}

export interface CourseModuleItem {
  readonly id: string
  readonly title: string
  readonly description: string
  readonly outcome: string
  readonly lessons: readonly CourseLessonItem[]
}

export interface PracticeQuestionItem {
  readonly id: string
  readonly difficulty: 'easy' | 'medium' | 'hard'
  readonly prompt: string
  readonly options: readonly string[]
  readonly answerIndex: number
  readonly explanation: string
  readonly xpReward: number
  readonly courseTitle?: string
}

export interface CourseDetailItem extends CourseSummaryItem {
  readonly modulesList: readonly CourseModuleItem[]
  readonly questions: readonly PracticeQuestionItem[]
}

export interface PlatformStatsPayload {
  readonly totals: {
    readonly courses: number
    readonly modules: number
    readonly lessons: number
    readonly questions: number
    readonly learners: number
    readonly totalDurationMins: number
    readonly totalXpAvailable: number
  }
  readonly questionDifficulty: {
    readonly easy: number
    readonly medium: number
    readonly hard: number
  }
  readonly topTools: readonly { readonly label: string; readonly logo: string }[]
}

/** Instant fallback catalog matching the 6 seeded Turso courses (works cleanly in static SPA mode). */
export const FALLBACK_COURSES: readonly CourseSummaryItem[] = [
  {
    id: 'fallback-fundamentals',
    slug: 'fundamentals-of-computer',
    order: '01',
    shortLabel: 'Computer Fundamentals',
    title: 'Fundamentals of Computer',
    category: 'Core Computing',
    level: 'Beginner',
    summary:
      'Build rock-solid digital fluency from the ground up — understand hardware, operating systems, office productivity, and safe computing.',
    duration: '35 Hours',
    modules: '6 Modules',
    credential: 'Foundations Certificate',
    pillar: 'learn',
    icon: 'computer',
    moduleCount: 2,
    questionCount: 2,
    studyOutcomes: [
      'Identify core computer hardware (CPU, RAM, storage, I/O) & architecture',
      'Operate desktop operating systems and organize files cleanly',
      'Browse securely and troubleshoot common PC issues',
    ],
    tools: [
      { label: 'CPU & Hardware', logo: 'cpu' },
      { label: 'Operating Systems', logo: 'os' },
      { label: 'Cyber Safety', logo: 'shield' },
    ],
  },
  {
    id: 'fallback-web',
    slug: 'web-development-essentials',
    order: '02',
    shortLabel: 'Web Development',
    title: 'Web Application Development',
    category: 'Full-Stack Web',
    level: 'Beginner to Intermediate',
    summary:
      'Design responsive, accessible, and fast web applications using semantic HTML5, modern CSS Grid/Flexbox, TypeScript, and REST APIs.',
    duration: '48 Hours',
    modules: '8 Modules',
    credential: 'Web Developer Certificate',
    pillar: 'create',
    icon: 'web',
    moduleCount: 2,
    questionCount: 2,
    studyOutcomes: [
      'Build semantic, WCAG-compliant layouts with CSS Grid & Subgrid',
      'Manage client state and REST API hydration cleanly',
      'Optimize Core Web Vitals (LCP, INP, CLS) and strict CSP security',
    ],
    tools: [
      { label: 'HTML5 & CSS3', logo: 'html' },
      { label: 'JavaScript / TS', logo: 'js' },
      { label: 'React & APIs', logo: 'react' },
    ],
  },
  {
    id: 'fallback-python',
    slug: 'python-problem-solving',
    order: '03',
    shortLabel: 'Python & DSA',
    title: 'Python Programming & Data Structures',
    category: 'Programming & Logic',
    level: 'Intermediate',
    summary:
      'Master clean Python syntax, algorithmic problem-solving, recursion, trees, graphs, and time/space complexity analysis.',
    duration: '52 Hours',
    modules: '8 Modules',
    credential: 'Algorithms Certificate',
    pillar: 'practice',
    icon: 'python',
    moduleCount: 2,
    questionCount: 1,
    studyOutcomes: [
      'Write idiomatic, modular Python code for real coding problems',
      'Analyze Big-O complexity across arrays, hash maps, trees, and graphs',
      'Solve timed technical interview & competitive logic drills',
    ],
    tools: [
      { label: 'Python 3', logo: 'python' },
      { label: 'Algorithms', logo: 'code' },
      { label: 'Complexity', logo: 'chart' },
    ],
  },
  {
    id: 'fallback-sql',
    slug: 'database-sql-mastery',
    order: '04',
    shortLabel: 'Database & SQL',
    title: 'Database Management & SQL',
    category: 'Data & Storage',
    level: 'Beginner to Intermediate',
    summary:
      'Model normalized relational schemas, write analytical SQL joins & aggregations, design composite indexes, and guarantee ACID safety.',
    duration: '40 Hours',
    modules: '6 Modules',
    credential: 'SQL Practitioner Certificate',
    pillar: 'excel',
    icon: 'database',
    moduleCount: 2,
    questionCount: 1,
    studyOutcomes: [
      'Design normalized 3NF schemas with foreign keys and constraints',
      'Write fast JOIN, CTE, and window-function queries',
      'Optimize read latency with composite indexes and query plans',
    ],
    tools: [
      { label: 'SQLite / libSQL', logo: 'database' },
      { label: 'Prisma ORM', logo: 'prisma' },
      { label: 'Indexing', logo: 'bolt' },
    ],
  },
  {
    id: 'fallback-networks',
    slug: 'computer-networks-fundamentals',
    order: '05',
    shortLabel: 'Computer Networks',
    title: 'Computer Networks & Internet Protocols',
    category: 'Systems & Networking',
    level: 'Intermediate',
    summary:
      'Explore the OSI/TCP-IP stack, IP addressing, DNS resolution, HTTP/HTTPS TLS handshakes, and practical network security.',
    duration: '36 Hours',
    modules: '5 Modules',
    credential: 'Networking Certificate',
    pillar: 'learn',
    icon: 'network',
    moduleCount: 2,
    questionCount: 1,
    studyOutcomes: [
      'Trace packets across OSI and TCP/IP layers cleanly',
      'Understand DNS, HTTP/2, HTTP/3, and TLS encryption',
      'Diagnose latency, routing, and CORS/security headers',
    ],
    tools: [
      { label: 'TCP/IP & DNS', logo: 'network' },
      { label: 'HTTP / TLS', logo: 'lock' },
      { label: 'Security', logo: 'shield' },
    ],
  },
  {
    id: 'fallback-os',
    slug: 'operating-systems-core',
    order: '06',
    shortLabel: 'Operating Systems',
    title: 'Operating Systems & Concurrency',
    category: 'Core CS Systems',
    level: 'Intermediate',
    summary:
      'Understand processes, threads, CPU scheduling, deadlocks, virtual memory paging, and modern file system internals.',
    duration: '42 Hours',
    modules: '6 Modules',
    credential: 'Systems Certificate',
    pillar: 'excel',
    icon: 'os',
    moduleCount: 2,
    questionCount: 0,
    studyOutcomes: [
      'Compare preemptive and cooperative CPU scheduling algorithms',
      'Prevent race conditions and deadlocks with mutexes and semaphores',
      'Explain paging, virtual memory, and SSD/POSIX file systems',
    ],
    tools: [
      { label: 'Processes', logo: 'gears' },
      { label: 'Virtual Memory', logo: 'memory' },
      { label: 'Linux CLI', logo: 'terminal' },
    ],
  },
] as const

export const FALLBACK_PRACTICE_QUESTIONS: readonly PracticeQuestionItem[] = [
  {
    id: 'q-cpu-alu',
    difficulty: 'easy',
    courseTitle: 'Computer Fundamentals',
    prompt: 'Which component inside the CPU performs arithmetic calculations and logical comparisons?',
    options: ['Control Unit (CU)', 'Arithmetic Logic Unit (ALU)', 'Read-Only Memory (ROM)', 'System Bus'],
    answerIndex: 1,
    explanation: 'The ALU executes arithmetic (+, -, *, /) and bitwise/logical operations directed by the Control Unit.',
    xpReward: 25,
  },
  {
    id: 'q-http-idempotent',
    difficulty: 'medium',
    courseTitle: 'Web Development',
    prompt: 'Which HTTP method is defined as idempotent and commonly used to replace or upsert a specific resource?',
    options: ['POST', 'PUT', 'CONNECT', 'PATCH (always)'],
    answerIndex: 1,
    explanation: 'PUT is idempotent by specification: repeating the exact same PUT request leaves the server in the same state.',
    xpReward: 40,
  },
  {
    id: 'q-css-subgrid',
    difficulty: 'easy',
    courseTitle: 'Web Development',
    prompt: 'What does `grid-template-rows: subgrid` allow a child grid container to do?',
    options: [
      'Create a masonry layout automatically',
      'Inherit and align its rows to its parent grid tracks',
      'Force horizontal scrolling inside the card',
      'Disable responsive breakpoints',
    ],
    answerIndex: 1,
    explanation: 'CSS Subgrid lets nested grid items inherit their parent grid tracks so sibling card regions line up cleanly.',
    xpReward: 25,
  },
  {
    id: 'q-dsa-lookup',
    difficulty: 'easy',
    courseTitle: 'Python & DSA',
    prompt: 'What is the average-case time complexity of key lookup in a Python `dict` (hash table)?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    answerIndex: 0,
    explanation: 'Hash tables compute the bucket index directly from the key hash, giving O(1) average-case lookup.',
    xpReward: 30,
  },
  {
    id: 'q-sql-index',
    difficulty: 'medium',
    courseTitle: 'Database & SQL',
    prompt: 'Why does a composite index on `(isPublished, sortOrder)` speed up `WHERE isPublished = 1 ORDER BY sortOrder`?',
    options: [
      'It compresses text columns automatically',
      'The database filters and reads rows already sorted without an extra filesort',
      'It removes the need for primary keys',
      'It caches JSON responses in RAM',
    ],
    answerIndex: 1,
    explanation: 'A leftmost-prefix composite index lets SQLite/libSQL seek matching published rows already in `sortOrder` order.',
    xpReward: 45,
  },
  {
    id: 'q-net-tls',
    difficulty: 'hard',
    courseTitle: 'Computer Networks',
    prompt: 'Which protocol layer in the TCP/IP model is primarily responsible for reliable ordered byte streams and congestion control?',
    options: ['Link Layer (Ethernet)', 'Internet Layer (IP)', 'Transport Layer (TCP)', 'Application Layer (DNS)'],
    answerIndex: 2,
    explanation: 'TCP at the Transport Layer handles sequence numbers, acknowledgments, retransmissions, and congestion control.',
    xpReward: 60,
  },
] as const

export const FALLBACK_PLATFORM_STATS: PlatformStatsPayload = {
  totals: {
    courses: 6,
    modules: 12,
    lessons: 23,
    questions: 7,
    learners: 1,
    totalDurationMins: 575,
    totalXpAvailable: 265,
  },
  questionDifficulty: {
    easy: 3,
    medium: 3,
    hard: 1,
  },
  topTools: [
    { label: 'HTML5 & CSS3', logo: 'html' },
    { label: 'TypeScript', logo: 'js' },
    { label: 'React 19', logo: 'react' },
    { label: 'Python 3', logo: 'python' },
    { label: 'SQL / libSQL', logo: 'database' },
    { label: 'TCP/IP & DNS', logo: 'network' },
  ],
}

let cachedCourses: readonly CourseSummaryItem[] | null = null
let cachedStats: PlatformStatsPayload | null = null
const cachedCourseDetails = new Map<string, CourseDetailItem>()

function parsePillar(value: unknown): CourseSummaryItem['pillar'] {
  if (value === 'learn' || value === 'practice' || value === 'create' || value === 'excel') {
    return value
  }
  return 'learn'
}

function parseCourseSummary(raw: unknown): CourseSummaryItem | null {
  if (
    !isRecord(raw) ||
    typeof raw.id !== 'string' ||
    typeof raw.slug !== 'string' ||
    typeof raw.title !== 'string' ||
    typeof raw.summary !== 'string'
  ) {
    return null
  }

  const tools = Array.isArray(raw.tools)
    ? raw.tools
        .filter((item): item is Record<string, unknown> => isRecord(item) && typeof item.label === 'string')
        .map((item) => ({
          ...(typeof item.id === 'string' ? { id: item.id } : {}),
          label: item.label as string,
          logo: typeof item.logo === 'string' ? item.logo : 'code',
        }))
    : []

  const studyOutcomes = Array.isArray(raw.studyOutcomes)
    ? raw.studyOutcomes.filter((item): item is string => typeof item === 'string')
    : []

  return {
    id: raw.id,
    slug: raw.slug,
    order: typeof raw.order === 'string' ? raw.order : '01',
    shortLabel: typeof raw.shortLabel === 'string' ? raw.shortLabel : raw.title,
    title: raw.title,
    category: typeof raw.category === 'string' ? raw.category : 'Computer Science',
    level: typeof raw.level === 'string' ? raw.level : 'All Levels',
    summary: raw.summary,
    duration: typeof raw.duration === 'string' ? raw.duration : 'Self-paced',
    modules:
      typeof raw.modules === 'string'
        ? raw.modules
        : typeof raw.modulesLabel === 'string'
          ? raw.modulesLabel
          : 'Structured Modules',
    credential: typeof raw.credential === 'string' ? raw.credential : 'Certificate',
    pillar: parsePillar(raw.pillar),
    icon: typeof raw.icon === 'string' ? raw.icon : 'code',
    moduleCount: typeof raw.moduleCount === 'number' ? raw.moduleCount : 0,
    questionCount: typeof raw.questionCount === 'number' ? raw.questionCount : 0,
    studyOutcomes,
    tools,
  }
}

function parsePracticeQuestion(raw: unknown, courseTitle?: string): PracticeQuestionItem | null {
  if (
    !isRecord(raw) ||
    typeof raw.id !== 'string' ||
    typeof raw.prompt !== 'string' ||
    !Array.isArray(raw.options) ||
    typeof raw.answerIndex !== 'number'
  ) {
    return null
  }

  const difficulty: PracticeQuestionItem['difficulty'] =
    raw.difficulty === 'medium' || raw.difficulty === 'hard' ? raw.difficulty : 'easy'

  return {
    id: raw.id,
    difficulty,
    prompt: raw.prompt,
    options: raw.options.filter((opt): opt is string => typeof opt === 'string'),
    answerIndex: raw.answerIndex,
    explanation: typeof raw.explanation === 'string' ? raw.explanation : '',
    xpReward: typeof raw.xpReward === 'number' ? raw.xpReward : 25,
    ...(courseTitle ? { courseTitle } : {}),
  }
}

/** Fetches published courses from GET /api/courses with instant seeded fallback. */
export async function fetchCoursesCatalog(): Promise<{
  courses: readonly CourseSummaryItem[]
  source: 'database' | 'fallback'
}> {
  if (cachedCourses !== null) {
    return { courses: cachedCourses, source: 'database' }
  }

  const result = await fetchJsonWithTimeout('/api/courses', 4500)
  if (result.ok && isRecord(result.data) && Array.isArray(result.data.data)) {
    const parsed = result.data.data
      .map(parseCourseSummary)
      .filter((item): item is CourseSummaryItem => item !== null)
    if (parsed.length > 0) {
      cachedCourses = parsed
      return { courses: parsed, source: 'database' }
    }
  }

  return { courses: FALLBACK_COURSES, source: 'fallback' }
}

/** Fetches full course syllabus (modules, lessons, MCQs) from GET /api/courses/:slug. */
export async function fetchCourseDetail(slug: string): Promise<CourseDetailItem | null> {
  const cached = cachedCourseDetails.get(slug)
  if (cached) return cached

  const result = await fetchJsonWithTimeout(`/api/courses/${encodeURIComponent(slug)}`, 4500)
  if (result.ok && isRecord(result.data) && isRecord(result.data.data)) {
    const raw = result.data.data
    const summary = parseCourseSummary(raw)
    if (summary) {
      const modulesList: CourseModuleItem[] = Array.isArray(raw.modules)
        ? raw.modules
            .filter((mod): mod is Record<string, unknown> => isRecord(mod) && typeof mod.id === 'string')
            .map((mod) => ({
              id: mod.id as string,
              title: typeof mod.title === 'string' ? mod.title : 'Module',
              description: typeof mod.description === 'string' ? mod.description : '',
              outcome: typeof mod.outcome === 'string' ? mod.outcome : '',
              lessons: Array.isArray(mod.lessons)
                ? mod.lessons
                    .filter((l): l is Record<string, unknown> => isRecord(l) && typeof l.id === 'string')
                    .map((l) => ({
                      id: l.id as string,
                      slug: typeof l.slug === 'string' ? l.slug : (l.id as string),
                      title: typeof l.title === 'string' ? l.title : 'Lesson',
                      summary: typeof l.summary === 'string' ? l.summary : '',
                      durationMins: typeof l.durationMins === 'number' ? l.durationMins : 15,
                    }))
                : [],
            }))
        : []

      const questions = Array.isArray(raw.questions)
        ? raw.questions
            .map((q) => parsePracticeQuestion(q, summary.shortLabel))
            .filter((q): q is PracticeQuestionItem => q !== null)
        : []

      const detail: CourseDetailItem = {
        ...summary,
        moduleCount: modulesList.length,
        questionCount: questions.length,
        modulesList,
        questions,
      }
      cachedCourseDetails.set(slug, detail)
      return detail
    }
  }

  // Fallback synthesis from static summary when running as static SPA without live backend
  const fallback = FALLBACK_COURSES.find((c) => c.slug === slug)
  if (!fallback) return null

  return {
    ...fallback,
    modulesList: [
      {
        id: `${fallback.slug}-m1`,
        title: `${fallback.shortLabel} — Core Foundations`,
        description: fallback.summary,
        outcome: fallback.studyOutcomes[0] ?? 'Build foundational understanding',
        lessons: fallback.studyOutcomes.map((outcome, index) => ({
          id: `${fallback.slug}-l${index + 1}`,
          slug: `lesson-${index + 1}`,
          title: outcome,
          summary: `Guided walkthrough covering ${fallback.shortLabel} concepts and examples.`,
          durationMins: 20,
        })),
      },
    ],
    questions: FALLBACK_PRACTICE_QUESTIONS.filter((q) => q.courseTitle === fallback.shortLabel),
  }
}

/** Fetches live platform telemetry from GET /api/platform/stats with static fallback. */
export async function fetchPlatformStats(): Promise<{
  stats: PlatformStatsPayload
  source: 'database' | 'fallback'
}> {
  if (cachedStats !== null) {
    return { stats: cachedStats, source: 'database' }
  }

  const result = await fetchJsonWithTimeout('/api/platform/stats', 4500)
  if (
    result.ok &&
    isRecord(result.data) &&
    isRecord(result.data.totals) &&
    isRecord(result.data.questionDifficulty)
  ) {
    const totals = result.data.totals
    const diff = result.data.questionDifficulty
    const topTools = Array.isArray(result.data.topTools)
      ? result.data.topTools
          .filter((item): item is Record<string, unknown> => isRecord(item) && typeof item.label === 'string')
          .map((item) => ({
            label: item.label as string,
            logo: typeof item.logo === 'string' ? item.logo : 'code',
          }))
      : FALLBACK_PLATFORM_STATS.topTools

    const parsed: PlatformStatsPayload = {
      totals: {
        courses: typeof totals.courses === 'number' ? totals.courses : FALLBACK_PLATFORM_STATS.totals.courses,
        modules: typeof totals.modules === 'number' ? totals.modules : FALLBACK_PLATFORM_STATS.totals.modules,
        lessons: typeof totals.lessons === 'number' ? totals.lessons : FALLBACK_PLATFORM_STATS.totals.lessons,
        questions:
          typeof totals.questions === 'number' ? totals.questions : FALLBACK_PLATFORM_STATS.totals.questions,
        learners: typeof totals.learners === 'number' ? totals.learners : FALLBACK_PLATFORM_STATS.totals.learners,
        totalDurationMins:
          typeof totals.totalDurationMins === 'number'
            ? totals.totalDurationMins
            : FALLBACK_PLATFORM_STATS.totals.totalDurationMins,
        totalXpAvailable:
          typeof totals.totalXpAvailable === 'number'
            ? totals.totalXpAvailable
            : FALLBACK_PLATFORM_STATS.totals.totalXpAvailable,
      },
      questionDifficulty: {
        easy: typeof diff.easy === 'number' ? diff.easy : FALLBACK_PLATFORM_STATS.questionDifficulty.easy,
        medium: typeof diff.medium === 'number' ? diff.medium : FALLBACK_PLATFORM_STATS.questionDifficulty.medium,
        hard: typeof diff.hard === 'number' ? diff.hard : FALLBACK_PLATFORM_STATS.questionDifficulty.hard,
      },
      topTools,
    }

    cachedStats = parsed
    return { stats: parsed, source: 'database' }
  }

  return { stats: FALLBACK_PLATFORM_STATS, source: 'fallback' }
}
