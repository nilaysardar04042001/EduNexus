import { faArrowLeft } from '@fortawesome/free-solid-svg-icons/faArrowLeft'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons/faArrowRight'
import { faChartLine } from '@fortawesome/free-solid-svg-icons/faChartLine'
import { faUsers } from '@fortawesome/free-solid-svg-icons/faUsers'
import { memo, useCallback, useEffect, useMemo, useState } from 'react'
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
import type { CardColorMix } from '../components/common'
import { fetchPlatformStats } from '../utils/catalogApi'
import type { PlatformStatsPayload } from '../utils/catalogApi'
import { scrollToElementById, scrollToTop } from '../utils/common'
import './pages.css'

export interface AboutPageProps {
  targetHash?: string
  onNavigateUrl: (href: string) => void
}

const COMMUNITY_CARDS = [
  {
    id: 'dev-discussions',
    title: 'Architecture & Code Reviews',
    subheader: 'Peer Learning & Standards',
    badge: 'Community',
    description:
      'Discuss clean TypeScript patterns, SQL query tuning, and modern accessibility standards with fellow learners.',
    chips: ['Code Reviews', 'Best Practices', 'Q&A'],
    mix: 'aqua-seafoam' as CardColorMix,
    href: '/projects',
  },
  {
    id: 'dev-showcases',
    title: 'Project Showcases & Roadmaps',
    subheader: 'Build in Public',
    badge: 'Showcase',
    description:
      'Share finished web apps, algorithm notebooks, and learning milestones to inspire peers and track growth.',
    chips: ['Portfolios', 'Milestones', 'Guides'],
    mix: 'coral-apricot' as CardColorMix,
    href: '/courses',
  },
] as const

export const AboutPage = memo(function AboutPage({
  targetHash = '',
  onNavigateUrl,
}: AboutPageProps) {
  const [stats, setStats] = useState<PlatformStatsPayload | null>(null)
  const [source, setSource] = useState<'database' | 'fallback'>('database')

  useEffect(() => {
    let isMounted = true
    void fetchPlatformStats().then((res) => {
      if (!isMounted) return
      setStats(res.stats)
      setSource(res.source)
    })
    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    if (stats === null) return undefined
    const rafId = requestAnimationFrame(() => {
      if (targetHash && scrollToElementById(targetHash)) return
      scrollToTop()
    })
    return () => cancelAnimationFrame(rafId)
  }, [stats, targetHash])

  const topToolLabels = useMemo(
    () => (stats ? stats.topTools.map((tool) => tool.label) : []),
    [stats],
  )

  const handleReturnHome = useCallback(() => {
    onNavigateUrl('/')
  }, [onNavigateUrl])

  if (stats === null) {
    return (
      <PageLoader
        label="Loading Performance Analytics..."
        subtitle="Fetching live EduNexus curriculum telemetry from Turso"
        skeletonCount={4}
      />
    )
  }

  const totalHours = Math.max(1, Math.round(stats.totals.totalDurationMins / 60))

  return (
    <div className="edunexus-page-shell" data-page-theme="about">
      <section className="edunexus-page-hero" aria-labelledby="about-page-title">
        <div className="edunexus-page-hero-top">
          <span className="edunexus-page-eyebrow">
            04 TRACKING & COMMUNITY • {source === 'database' ? 'LIVE TURSO STATS' : 'TELEMETRY READY'}
          </span>
          <Button variant="outlined" size="small" startIcon={faArrowLeft} onClick={handleReturnHome}>
            Back to Home
          </Button>
        </div>

        <h1 id="about-page-title" className="edunexus-page-title">
          Performance Analytics & Developer Corner
        </h1>
        <p className="edunexus-page-desc">
          EduNexus connects structured learning, interactive practice, real-world project building,
          and measurable progress analytics in one fast, accessible platform.
        </p>
      </section>

      <section
        id="performance-analytics"
        className="edunexus-subpage-section"
        aria-labelledby="analytics-heading"
      >
        <div className="edunexus-subpage-head">
          <h2 id="analytics-heading" className="edunexus-subpage-heading">
            Live Platform Curriculum Telemetry
          </h2>
          <p className="edunexus-subpage-sub">Backed by Prisma 6 + Turso libSQL</p>
        </div>

        <div className="edunexus-stats-grid">
          <div className="edunexus-stat-tile">
            <span className="edunexus-stat-value">{stats.totals.courses}</span>
            <span className="edunexus-stat-label">Published Courses</span>
          </div>
          <div className="edunexus-stat-tile">
            <span className="edunexus-stat-value">{stats.totals.modules}</span>
            <span className="edunexus-stat-label">Structured Modules</span>
          </div>
          <div className="edunexus-stat-tile">
            <span className="edunexus-stat-value">{stats.totals.lessons}</span>
            <span className="edunexus-stat-label">Guided Lessons (~{totalHours}h)</span>
          </div>
          <div className="edunexus-stat-tile">
            <span className="edunexus-stat-value">
              {stats.totals.questions} ({stats.totals.totalXpAvailable} XP)
            </span>
            <span className="edunexus-stat-label">Practice MCQs & Rewards</span>
          </div>
        </div>

        <div className="edunexus-detail-panel">
          <div className="edunexus-subpage-head">
            <h3 className="edunexus-module-title">Core Technologies Taught</h3>
            <span className="edunexus-subpage-sub">
              Difficulty Split: {stats.questionDifficulty.easy} Easy · {stats.questionDifficulty.medium}{' '}
              Medium · {stats.questionDifficulty.hard} Hard
            </span>
          </div>
          <CardChips items={topToolLabels} />
        </div>
      </section>

      <section
        id="developer-corner"
        className="edunexus-subpage-section"
        aria-labelledby="dev-corner-heading"
      >
        <div className="edunexus-subpage-head">
          <h2 id="dev-corner-heading" className="edunexus-subpage-heading">
            Developer Corner & Community
          </h2>
          <p className="edunexus-subpage-sub">Collaborate, review code & showcase builds</p>
        </div>

        <div className="edunexus-page-grid">
          {COMMUNITY_CARDS.map((item, idx) => (
            <Card key={item.id} colorMix={item.mix} staggerIndex={idx}>
              <CardMedia
                icon={idx === 0 ? faChartLine : faUsers}
                iconClassName="edunexus-hub-svg"
                badge={item.badge}
              />
              <CardHeader title={item.title} subheader={item.subheader} href={item.href} />
              <CardContent>
                <p className="edunexus-mui-card-desc">{item.description}</p>
                <CardChips items={item.chips} />
              </CardContent>
              <CardActions>
                <Button as="span" variant="contained" size="small" fullWidth endIcon={faArrowRight}>
                  Explore Space
                </Button>
              </CardActions>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
})

export default AboutPage
