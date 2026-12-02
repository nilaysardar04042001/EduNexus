import AutoStoriesRounded from '@mui/icons-material/AutoStoriesRounded'
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded'
import CodeRounded from '@mui/icons-material/CodeRounded'
import HubRounded from '@mui/icons-material/HubRounded'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import { memo, useCallback, useId, useState } from 'react'
import type { MouseEvent, ReactElement } from 'react'
import { EDUNEXUS_LOGO_128_URL, EDUNEXUS_LOGO_64_URL } from '../../../utils/cloudinary'
import { DEFAULT_HOME_HEADER_CONTENT } from './headerContent'
import type { HomeHeaderVisualContent } from './headerContent'

export interface HeaderHeroBannerProps {
  visual?: HomeHeaderVisualContent
  tagline?: string
}

type StudioTabId = 'learn' | 'practice' | 'build'

interface StudioSnippet {
  readonly id: StudioTabId
  readonly label: string
  readonly filename: string
  readonly lines: readonly {
    readonly num: string
    readonly comment?: string
    readonly kw?: string
    readonly code: string
  }[]
  readonly idleOutput: string
  readonly runOutput: string
}

const STUDIO_SNIPPETS: readonly StudioSnippet[] = [
  {
    id: 'learn',
    label: 'Learn',
    filename: 'roadmap.ts',
    lines: [
      { num: '01', kw: 'const', code: " track = eduNexus.course('CS & DSA')" },
      { num: '02', code: "track.study(['Trees', 'Graphs', 'DP'])" },
      { num: '03', kw: 'export', code: ' default track.mastery()' },
    ],
    idleOutput: '6 structured tracks • 23 interactive lessons',
    runOutput: 'Track ready — Next: Binary Trees & Traversals',
  },
  {
    id: 'practice',
    label: 'Practice',
    filename: 'drill.mcq',
    lines: [
      { num: '01', comment: '// Binary Search worst-case time?', code: '' },
      { num: '02', kw: 'const', code: " pick = select('O(log n)')" },
      { num: '03', code: 'verify(pick) // Instant explanation' },
    ],
    idleOutput: 'Timed MCQs, mock tests & accuracy tracking',
    runOutput: 'Correct (+25 XP) — Halves search range each step',
  },
  {
    id: 'build',
    label: 'Build',
    filename: 'workspace.dev',
    lines: [
      { num: '01', kw: 'const', code: " app = workspace.init('Full-Stack')" },
      { num: '02', kw: 'await', code: " app.test({ suite: 'e2e' })" },
      { num: '03', code: "app.deploy('production')" },
    ],
    idleOutput: 'Live browser playground & project workspace',
    runOutput: 'Built in 240ms — All checks passed & ready to ship',
  },
] as const

const HERO_BADGE_ICONS: Readonly<Record<string, ReactElement>> = {
  logo: (
    <img
      src={EDUNEXUS_LOGO_64_URL}
      srcSet={`${EDUNEXUS_LOGO_64_URL} 64w, ${EDUNEXUS_LOGO_128_URL} 128w`}
      sizes="16px"
      alt=""
      width={16}
      height={16}
      decoding="async"
      crossOrigin="anonymous"
      className="edunexus-hero-badge-logo"
    />
  ),
  code: <CodeRounded fontSize="inherit" />,
  learning: <AutoStoriesRounded fontSize="inherit" />,
  graph: <HubRounded fontSize="inherit" />,
}

/**
 * Interactive Mini-Workspace Studio & Ecosystem Architecture Proof (Vercel / Supabase / Brilliant pattern):
 * - Interactive 3-tab code preview (`Learn` | `Practice` | `Build`) with live `Run` micro-feedback
 * - Compact 2×2 database-backed ecosystem architecture pills & flanked platform slogan
 */
export const HeaderHeroBanner = memo(function HeaderHeroBanner({
  visual = DEFAULT_HOME_HEADER_CONTENT.visual,
  tagline = DEFAULT_HOME_HEADER_CONTENT.brand.taglines[0],
}: HeaderHeroBannerProps) {
  const baseId = useId()
  const [activeTab, setActiveTab] = useState<StudioTabId>('learn')
  const [executedTabs, setExecutedTabs] = useState<Readonly<Record<StudioTabId, boolean>>>({
    learn: false,
    practice: false,
    build: false,
  })

  const currentSnippet =
    STUDIO_SNIPPETS.find((snippet) => snippet.id === activeTab) ?? STUDIO_SNIPPETS[0]
  const hasRun = executedTabs[activeTab]

  const handleTabClick = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    const nextTab = event.currentTarget.dataset.tab
    if (nextTab === 'learn' || nextTab === 'practice' || nextTab === 'build') {
      setActiveTab(nextTab)
    }
  }, [])

  const handleRunClick = useCallback(() => {
    setExecutedTabs((prev) => ({ ...prev, [activeTab]: true }))
  }, [activeTab])

  return (
    <div className="edunexus-hero-studio">
      {/* Dual-Coded Signature Mantra directly anchoring the Learn / Practice / Build Studio */}
      {tagline ? (
        <div className="edunexus-studio-mantra">
          <span className="edunexus-brand-eyebrow-dot" aria-hidden="true" />
          <p className="edunexus-studio-mantra-text">{tagline}</p>
        </div>
      ) : null}

      {/* Interactive Mini-IDE Proof Window */}
      <div className="edunexus-studio-window">
        <div className="edunexus-studio-chrome">
          <span className="edunexus-studio-dots" aria-hidden="true">
            <span className="edunexus-studio-dot edunexus-studio-dot-red" />
            <span className="edunexus-studio-dot edunexus-studio-dot-amber" />
            <span className="edunexus-studio-dot edunexus-studio-dot-green" />
          </span>

          <div
            className="edunexus-studio-tabs"
            role="tablist"
            aria-label="Interactive EduNexus workflow preview"
          >
            {STUDIO_SNIPPETS.map((snippet) => {
              const isSelected = snippet.id === activeTab
              return (
                <button
                  key={snippet.id}
                  id={`${baseId}-tab-${snippet.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`${baseId}-panel-${snippet.id}`}
                  data-tab={snippet.id}
                  onClick={handleTabClick}
                  className={
                    isSelected ? 'edunexus-studio-tab is-active' : 'edunexus-studio-tab'
                  }
                >
                  {snippet.label}
                </button>
              )
            })}
          </div>

          <span className="edunexus-studio-filename">{currentSnippet.filename}</span>
        </div>

        <div
          id={`${baseId}-panel-${currentSnippet.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${currentSnippet.id}`}
          className="edunexus-studio-code"
        >
          {currentSnippet.lines.map((line) => (
            <div key={line.num} className="edunexus-studio-line">
              <span className="edunexus-studio-ln" aria-hidden="true">
                {line.num}
              </span>
              <code className="edunexus-studio-src">
                {line.comment ? (
                  <span className="edunexus-studio-comment">{line.comment}</span>
                ) : (
                  <>
                    {line.kw ? <span className="edunexus-studio-kw">{line.kw}</span> : null}
                    <span>{line.code}</span>
                  </>
                )}
              </code>
            </div>
          ))}
        </div>

        <div className="edunexus-studio-footer">
          <div
            className={hasRun ? 'edunexus-studio-output is-success' : 'edunexus-studio-output'}
            aria-live="polite"
          >
            {hasRun ? (
              <CheckCircleRounded fontSize="inherit" aria-hidden="true" />
            ) : (
              <span className="edunexus-brand-eyebrow-dot" aria-hidden="true" />
            )}
            <span>{hasRun ? currentSnippet.runOutput : currentSnippet.idleOutput}</span>
          </div>

          <button
            type="button"
            onClick={handleRunClick}
            className="edunexus-studio-run-btn"
            aria-label={`Run ${currentSnippet.label} preview`}
          >
            <PlayArrowRounded fontSize="inherit" aria-hidden="true" />
            <span>{hasRun ? 'Re-run' : 'Run'}</span>
          </button>
        </div>
      </div>

      {/* Compact 2×2 Ecosystem Architecture Micro-Pills */}
      <ul className="edunexus-hero-node-list" aria-hidden="true">
        {visual.badges.slice(0, 4).map((badge) => (
          <li key={badge.id} className="edunexus-hero-node-pill" data-accent={badge.accentKey}>
            <span className="edunexus-hero-node-icon">
              {HERO_BADGE_ICONS[badge.iconKey] ?? HERO_BADGE_ICONS.logo}
            </span>
            <span className="edunexus-hero-node-title">{badge.label}</span>
          </li>
        ))}
      </ul>

      {/* Subtle Flanked Slogan */}
      <div className="edunexus-hero-slogan-bar">
        <span className="edunexus-hero-slogan-line" aria-hidden="true" />
        <p className="edunexus-hero-slogan">{visual.slogan}</p>
        <span className="edunexus-hero-slogan-line" aria-hidden="true" />
      </div>
    </div>
  )
})

export default HeaderHeroBanner
