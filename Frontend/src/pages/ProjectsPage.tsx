import { faArrowLeft } from '@fortawesome/free-solid-svg-icons/faArrowLeft'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons/faArrowRight'
import { faFolderOpen } from '@fortawesome/free-solid-svg-icons/faFolderOpen'
import { faLaptopCode } from '@fortawesome/free-solid-svg-icons/faLaptopCode'
import { memo, useCallback, useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import {
  Button,
  Card,
  CardActions,
  CardChips,
  CardContent,
  CardHeader,
  CardMedia,
} from '../components/common'
import type { CardColorMix } from '../components/common'
import { scrollToElementById, scrollToTop } from '../utils/common'
import './pages.css'

export interface ProjectsPageProps {
  targetHash?: string
  onNavigateUrl: (href: string) => void
}

type StarterKey = 'typescript' | 'python' | 'sql'

interface PlaygroundStarter {
  readonly id: StarterKey
  readonly label: string
  readonly title: string
  readonly code: string
}

const PLAYGROUND_STARTERS: readonly PlaygroundStarter[] = [
  {
    id: 'typescript',
    label: 'TypeScript',
    title: 'Type-Safe Binary Search (O(log n))',
    code: `function binarySearch(sorted: readonly number[], target: number): number {
  let low = 0
  let high = sorted.length - 1

  while (low <= high) {
    const mid = Math.floor((low + high) / 2)
    const value = sorted[mid]
    if (value === target) return mid
    if (value < target) low = mid + 1
    else high = mid - 1
  }

  return -1
}`,
  },
  {
    id: 'python',
    label: 'Python 3',
    title: 'Frequency Counter & Top-K Topics',
    code: `from collections import Counter

def top_topics(sessions: list[str], k: int = 3) -> list[tuple[str, int]]:
    counts = Counter(sessions)
    return counts.most_common(k)

print(top_topics(["sql", "dsa", "web", "dsa", "sql", "dsa"]))`,
  },
  {
    id: 'sql',
    label: 'SQL (libSQL)',
    title: 'Indexed Course Progress Summary Query',
    code: `SELECT
  c.title,
  COUNT(m.id) AS module_count,
  COALESCE(e.progressPercent, 0) AS progress_percent
FROM Course c
LEFT JOIN CourseModule m ON m.courseId = c.id
LEFT JOIN Enrollment e ON e.courseId = c.id
WHERE c.isPublished = 1
GROUP BY c.id
ORDER BY c.sortOrder ASC;`,
  },
] as const

const PROJECT_BLUEPRINTS = [
  {
    id: 'proj-portfolio-spa',
    title: 'Responsive Learning Dashboard',
    subheader: 'Frontend Architecture · Intermediate',
    badge: 'React + CSS',
    description:
      'Build a multi-view SPA with lazy route code-splitting, Material Cards, CSS Subgrid, and Light/Dark sync.',
    chips: ['React 19', 'Subgrid', 'Strict CSP'],
    mix: 'lavender-sky' as CardColorMix,
    href: '/courses/web-development-essentials',
  },
  {
    id: 'proj-dsa-visualizer',
    title: 'Algorithm Complexity Toolkit',
    subheader: 'Python & Logic · Intermediate',
    badge: 'Python CLI',
    description:
      'Implement graph traversal, dynamic programming benchmarks, and automated test cases in Python.',
    chips: ['Python', 'BFS / DFS', 'Big-O'],
    mix: 'rose-lilac' as CardColorMix,
    href: '/courses/python-problem-solving',
  },
  {
    id: 'proj-rest-api',
    title: 'Turso libSQL Course API',
    subheader: 'Full-Stack Backend · Intermediate',
    badge: 'Express + Prisma',
    description:
      'Create a typed REST API with Zod validation, LRU+TTL caching, and HttpOnly session authentication.',
    chips: ['Express 5', 'Prisma', 'libSQL'],
    mix: 'sky-mint' as CardColorMix,
    href: '/courses/database-sql-mastery',
  },
] as const

export const ProjectsPage = memo(function ProjectsPage({
  targetHash = '',
  onNavigateUrl,
}: ProjectsPageProps) {
  const [activeStarter, setActiveStarter] = useState<StarterKey>('typescript')

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      if (targetHash && scrollToElementById(targetHash)) return
      scrollToTop()
    })
    return () => cancelAnimationFrame(rafId)
  }, [targetHash])

  const starter =
    PLAYGROUND_STARTERS.find((item) => item.id === activeStarter) ?? PLAYGROUND_STARTERS[0]

  const handleSelectStarter = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    const next = event.currentTarget.dataset.starter as StarterKey | undefined
    if (next) {
      setActiveStarter(next)
    }
  }, [])

  const handleReturnHome = useCallback(() => {
    onNavigateUrl('/')
  }, [onNavigateUrl])

  return (
    <div className="edunexus-page-shell" data-page-theme="projects">
      <section className="edunexus-page-hero" aria-labelledby="projects-page-title">
        <div className="edunexus-page-hero-top">
          <span className="edunexus-page-eyebrow">03 DEVELOPMENT & CREATION</span>
          <Button variant="outlined" size="small" startIcon={faArrowLeft} onClick={handleReturnHome}>
            Back to Home
          </Button>
        </div>

        <h1 id="projects-page-title" className="edunexus-page-title">
          Coding Playground & Project Workspace
        </h1>
        <p className="edunexus-page-desc">
          Move from theory to hands-on engineering with clean starter templates, multi-language code
          patterns, and structured real-world portfolio builds.
        </p>
      </section>

      <section
        id="coding-playground"
        className="edunexus-subpage-section"
        aria-labelledby="playground-heading"
      >
        <div className="edunexus-page-toolbar">
          <h2 id="playground-heading" className="edunexus-subpage-heading">
            Coding Playground Starters
          </h2>
          <div
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- segmented language selector inside playground toolbar
            role="group"
            className="edunexus-filter-group"
            aria-label="Choose starter language"
          >
            {PLAYGROUND_STARTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                data-starter={item.id}
                aria-pressed={activeStarter === item.id}
                onClick={handleSelectStarter}
                className="edunexus-filter-chip"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="edunexus-detail-panel">
          <div className="edunexus-page-hero-top">
            <span className="edunexus-page-eyebrow">{starter.label}</span>
            <span className="edunexus-subpage-sub">{starter.title}</span>
          </div>
          {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollable code block must be keyboard reachable */}
          <pre className="edunexus-code-preview" tabIndex={0}>
            <code>{starter.code}</code>
          </pre>
        </div>
      </section>

      <section
        id="project-workspace"
        className="edunexus-subpage-section"
        aria-labelledby="workspace-heading"
      >
        <div className="edunexus-subpage-head">
          <h2 id="workspace-heading" className="edunexus-subpage-heading">
            Guided Project Workspace
          </h2>
          <p className="edunexus-subpage-sub">Practical builds aligned with EduNexus courses</p>
        </div>

        <div className="edunexus-page-grid is-three-col">
          {PROJECT_BLUEPRINTS.map((project, idx) => (
            <Card key={project.id} colorMix={project.mix} staggerIndex={idx}>
              <CardMedia
                icon={idx === 0 ? faLaptopCode : faFolderOpen}
                iconClassName="edunexus-hub-svg"
                badge={project.badge}
              />
              <CardHeader title={project.title} subheader={project.subheader} href={project.href} />
              <CardContent>
                <p className="edunexus-mui-card-desc">{project.description}</p>
                <CardChips items={project.chips} />
              </CardContent>
              <CardActions>
                <Button as="span" variant="contained" size="small" fullWidth endIcon={faArrowRight}>
                  Explore Related Track
                </Button>
              </CardActions>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
})

export default ProjectsPage
