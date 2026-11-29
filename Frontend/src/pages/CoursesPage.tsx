import { faArrowLeft } from '@fortawesome/free-solid-svg-icons/faArrowLeft'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons/faArrowRight'
import { faBookBookmark } from '@fortawesome/free-solid-svg-icons/faBookBookmark'
import { faBookOpen } from '@fortawesome/free-solid-svg-icons/faBookOpen'
import { faCode } from '@fortawesome/free-solid-svg-icons/faCode'
import { faDatabase } from '@fortawesome/free-solid-svg-icons/faDatabase'
import { faDesktop } from '@fortawesome/free-solid-svg-icons/faDesktop'
import { faGears } from '@fortawesome/free-solid-svg-icons/faGears'
import { faGlobe } from '@fortawesome/free-solid-svg-icons/faGlobe'
import { faNetworkWired } from '@fortawesome/free-solid-svg-icons/faNetworkWired'
import { memo, useCallback, useEffect, useMemo, useState } from 'react'
import type { MouseEvent } from 'react'
import {
  Button,
  Card,
  CardActions,
  CardChips,
  CardContent,
  CardHeader,
  CardMedia,
  PageLoader,
} from '../components/common'
import type { CardColorMix, FaIconDefinition } from '../components/common'
import { fetchCourseDetail, fetchCoursesCatalog } from '../utils/catalogApi'
import type { CourseDetailItem, CourseSummaryItem } from '../utils/catalogApi'
import { scrollToElementById, scrollToTop } from '../utils/common'
import './pages.css'

export interface CoursesPageProps {
  selectedSlug: string | null
  targetHash?: string
  onNavigateUrl: (href: string) => void
}

type PillarFilter = 'all' | 'learn' | 'practice' | 'create' | 'excel'

const PILLAR_FILTERS: readonly { readonly id: PillarFilter; readonly label: string }[] = [
  { id: 'all', label: 'All Tracks' },
  { id: 'learn', label: 'Learn' },
  { id: 'practice', label: 'Practice' },
  { id: 'create', label: 'Create' },
  { id: 'excel', label: 'Excel' },
] as const

const COURSE_ICON_MAP: Readonly<Record<string, FaIconDefinition>> = {
  computer: faDesktop,
  web: faGlobe,
  python: faCode,
  database: faDatabase,
  network: faNetworkWired,
  os: faGears,
}

const COURSE_MIX_CYCLE: readonly CardColorMix[] = [
  'sky-mint',
  'periwinkle-ice',
  'mint-lemon',
  'peach-butter',
  'lavender-sky',
  'aqua-seafoam',
] as const

const LIBRARY_GUIDES = [
  {
    id: 'lib-cs-basics',
    title: 'Computer Architecture & OS Notes',
    subheader: 'Quick Revision Pack',
    badge: 'PDF / Notes',
    description: 'Concise diagrams for CPU pipelines, RAM vs ROM, paging, and process states.',
    chips: ['Hardware', 'Memory', 'OS Basics'],
    mix: 'periwinkle-ice' as CardColorMix,
    href: '/courses/fundamentals-of-computer',
  },
  {
    id: 'lib-web-css',
    title: 'Modern HTML5, CSS Grid & Subgrid Sheet',
    subheader: 'Frontend Reference',
    badge: 'Cheat Sheet',
    description: 'Ready-to-use CSS Grid, Subgrid, Container Queries, and accessibility landmark patterns.',
    chips: ['HTML5', 'CSS Grid', 'WCAG'],
    mix: 'sky-mint' as CardColorMix,
    href: '/courses/web-development-essentials',
  },
  {
    id: 'lib-python-bigo',
    title: 'Python & Big-O Complexity Handbook',
    subheader: 'Algorithms Guide',
    badge: 'DSA Sheet',
    description: 'Time/space tradeoffs across lists, hash maps, trees, graphs, and sorting algorithms.',
    chips: ['Big-O', 'Recursion', 'Graphs'],
    mix: 'mint-lemon' as CardColorMix,
    href: '/courses/python-problem-solving',
  },
  {
    id: 'lib-sql-indexes',
    title: 'Relational Modeling & SQL Query Guide',
    subheader: 'Database Reference',
    badge: 'SQL Guide',
    description: 'Joins, aggregations, normalization forms (1NF–3NF), and composite indexing patterns.',
    chips: ['SQL Joins', '3NF', 'Indexes'],
    mix: 'aqua-seafoam' as CardColorMix,
    href: '/courses/database-sql-mastery',
  },
] as const

export const CoursesPage = memo(function CoursesPage({
  selectedSlug,
  targetHash = '',
  onNavigateUrl,
}: CoursesPageProps) {
  const [courses, setCourses] = useState<readonly CourseSummaryItem[] | null>(null)
  const [dataSource, setDataSource] = useState<'database' | 'fallback'>('database')
  const [activePillar, setActivePillar] = useState<PillarFilter>('all')
  const [loadedDetail, setLoadedDetail] = useState<{
    readonly slug: string
    readonly detail: CourseDetailItem | null
  } | null>(null)

  useEffect(() => {
    let isMounted = true
    void fetchCoursesCatalog().then((res) => {
      if (!isMounted) return
      setCourses(res.courses)
      setDataSource(res.source)
    })
    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    if (!selectedSlug) return undefined

    let isMounted = true
    void fetchCourseDetail(selectedSlug).then((detail) => {
      if (!isMounted) return
      setLoadedDetail({ slug: selectedSlug, detail })
    })

    return () => {
      isMounted = false
    }
  }, [selectedSlug])

  const isLoadingDetail = selectedSlug !== null && loadedDetail?.slug !== selectedSlug
  const courseDetail =
    selectedSlug !== null && loadedDetail?.slug === selectedSlug ? loadedDetail.detail : null
  const isDataReady = courses !== null && !isLoadingDetail

  useEffect(() => {
    if (!isDataReady) return undefined
    const rafId = requestAnimationFrame(() => {
      if (targetHash && scrollToElementById(targetHash)) return
      scrollToTop()
    })
    return () => cancelAnimationFrame(rafId)
  }, [isDataReady, selectedSlug, targetHash])

  useEffect(() => {
    if (selectedSlug && courseDetail) {
      document.title = `${courseDetail.title} | EduNexus`
    }
  }, [courseDetail, selectedSlug])

  const filteredCourseCards = useMemo(() => {
    if (!courses) return []
    const visible =
      activePillar === 'all' ? courses : courses.filter((course) => course.pillar === activePillar)
    return visible.map((course) => ({
      course,
      chips: course.tools.slice(0, 3).map((tool) => tool.label),
    }))
  }, [activePillar, courses])

  const detailChips = useMemo(() => {
    if (!courseDetail) return []
    return [
      courseDetail.level,
      courseDetail.duration,
      courseDetail.modules,
      courseDetail.credential,
    ]
  }, [courseDetail])

  const handlePillarClick = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    const next = event.currentTarget.dataset.pillar as PillarFilter | undefined
    if (next) {
      setActivePillar(next)
    }
  }, [])

  const handleReturnHome = useCallback(() => {
    onNavigateUrl('/')
  }, [onNavigateUrl])

  const handleReturnToCatalog = useCallback(() => {
    onNavigateUrl('/courses')
  }, [onNavigateUrl])

  const handleGoPractice = useCallback(() => {
    onNavigateUrl('/practice')
  }, [onNavigateUrl])

  if (courses === null || (selectedSlug !== null && isLoadingDetail)) {
    return (
      <PageLoader
        label={selectedSlug ? 'Loading Course Syllabus...' : 'Loading Courses Catalog...'}
        subtitle="Fetching structured CS tracks, modules, and study guides"
        skeletonCount={4}
      />
    )
  }

  if (selectedSlug && courseDetail) {
    return (
      <div className="edunexus-page-shell" data-page-theme="courses">
        <section className="edunexus-page-hero" aria-labelledby="course-detail-title">
          <div className="edunexus-page-hero-top">
            <span className="edunexus-page-eyebrow">
              {courseDetail.order} • {courseDetail.category}
            </span>
            <div className="edunexus-inline-actions">
              <Button
                variant="outlined"
                size="small"
                startIcon={faArrowLeft}
                onClick={handleReturnToCatalog}
              >
                All Courses
              </Button>
              <Button variant="tonal" size="small" onClick={handleGoPractice}>
                Practice MCQs
              </Button>
            </div>
          </div>

          <h1 id="course-detail-title" className="edunexus-page-title">
            {courseDetail.title}
          </h1>
          <p className="edunexus-page-desc">{courseDetail.summary}</p>
          <CardChips items={detailChips} />
        </section>

        <section className="edunexus-detail-panel" aria-labelledby="syllabus-heading">
          <div className="edunexus-subpage-head">
            <h2 id="syllabus-heading" className="edunexus-subpage-heading">
              Course Modules & Lessons ({courseDetail.modulesList.length})
            </h2>
            <p className="edunexus-subpage-sub">Structured step-by-step curriculum</p>
          </div>

          <div className="edunexus-module-list">
            {courseDetail.modulesList.map((mod, idx) => (
              <div key={mod.id} className="edunexus-module-card">
                <h3 className="edunexus-module-title">
                  Module {idx + 1}: {mod.title}
                </h3>
                <p className="edunexus-page-desc">{mod.description}</p>
                <ul className="edunexus-lesson-list">
                  {mod.lessons.map((lesson) => (
                    <li key={lesson.id} className="edunexus-lesson-item">
                      <span>{lesson.title}</span>
                      <span className="edunexus-lesson-mins">{lesson.durationMins} min</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="edunexus-page-shell" data-page-theme="courses">
      <section className="edunexus-page-hero" aria-labelledby="courses-page-title">
        <div className="edunexus-page-hero-top">
          <span className="edunexus-page-eyebrow">
            01 LEARNING HUB • {dataSource === 'database' ? 'LIVE TURSO CATALOG' : 'CATALOG READY'}
          </span>
          <Button variant="outlined" size="small" startIcon={faArrowLeft} onClick={handleReturnHome}>
            Back to Home
          </Button>
        </div>

        <h1 id="courses-page-title" className="edunexus-page-title">
          Courses & Digital Library
        </h1>
        <p className="edunexus-page-desc">
          Explore structured Computer Science and software engineering tracks with ordered modules,
          practical lessons, and topic-wise quick revision guides.
        </p>
      </section>

      <section id="learning-hub" className="edunexus-subpage-section" aria-labelledby="catalog-heading">
        <div className="edunexus-page-toolbar">
          <div>
            <h2 id="catalog-heading" className="edunexus-subpage-heading">
              Published Courses ({filteredCourseCards.length})
            </h2>
          </div>
          <div
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- segmented pillar filter bar in catalog toolbar
            role="group"
            className="edunexus-filter-group"
            aria-label="Filter courses by pillar"
          >
            {PILLAR_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                data-pillar={filter.id}
                aria-pressed={activePillar === filter.id}
                onClick={handlePillarClick}
                className="edunexus-filter-chip"
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="edunexus-page-grid is-three-col">
          {filteredCourseCards.map(({ course, chips }, idx) => (
            <Card
              key={course.id}
              colorMix={COURSE_MIX_CYCLE[idx % COURSE_MIX_CYCLE.length]}
              staggerIndex={idx}
            >
              <CardMedia
                icon={COURSE_ICON_MAP[course.icon] ?? faBookOpen}
                iconClassName="edunexus-hub-svg"
                badge={`${course.order} • ${course.duration}`}
              />
              <CardHeader
                title={course.title}
                subheader={`${course.category} · ${course.level}`}
                href={`/courses/${course.slug}`}
              />
              <CardContent>
                <p className="edunexus-mui-card-desc">{course.summary}</p>
                <CardChips items={chips} />
              </CardContent>
              <CardActions>
                <Button as="span" variant="contained" size="small" fullWidth endIcon={faArrowRight}>
                  Open Syllabus
                </Button>
              </CardActions>
            </Card>
          ))}
        </div>
      </section>

      <section
        id="digital-library"
        className="edunexus-subpage-section"
        aria-labelledby="library-heading"
      >
        <div className="edunexus-subpage-head">
          <h2 id="library-heading" className="edunexus-subpage-heading">
            Digital Library & Quick Revision
          </h2>
          <p className="edunexus-subpage-sub">Organized notes, concept guides & cheat sheets</p>
        </div>

        <div className="edunexus-page-grid">
          {LIBRARY_GUIDES.map((guide, idx) => (
            <Card key={guide.id} colorMix={guide.mix} staggerIndex={idx + 2}>
              <CardMedia
                icon={faBookBookmark}
                iconClassName="edunexus-hub-svg"
                badge={guide.badge}
              />
              <CardHeader title={guide.title} subheader={guide.subheader} href={guide.href} />
              <CardContent>
                <p className="edunexus-mui-card-desc">{guide.description}</p>
                <CardChips items={guide.chips} />
              </CardContent>
              <CardActions>
                <Button as="span" variant="contained" size="small" fullWidth endIcon={faArrowRight}>
                  Read Guide
                </Button>
              </CardActions>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
})

export default CoursesPage
