import PauseRounded from '@mui/icons-material/PauseRounded'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import { memo, useCallback, useEffect, useRef, useState } from 'react'
import {
  cn,
  isDocumentHidden,
  prefersReducedMotion,
  subscribeDocumentVisibility,
  subscribeReducedMotion,
} from '../../../utils/common'

const BRAND_TAGLINES = [
  'Learn Smarter. Practice Better. Create More.',
  'Knowledge to Skills. Ideas to Innovation.',
  'Discover Knowledge. Develop Skills. Build the Future.',
] as const

const TYPEWRITER_PHRASES = [
  'Explore Computer Science & Technology',
  'Master Programming & Development',
  'Practice with Interactive Challenges',
  'Build Real-World Projects',
  'Prepare for Competitive Examinations',
  'Transform Ideas into Innovation',
] as const

const BRAND_METADATA = [
  { label: 'Platform category', value: 'Education & Technology' },
  { label: 'Learning approach', value: 'Learn • Practice • Create' },
  { label: 'Audience', value: 'Students, Learners, Programmers & Developers' },
  { label: 'Platform focus', value: 'Knowledge, Skills & Innovation' },
] as const

const TYPEWRITER_SR_SUMMARY = `Learn. Explore. Innovate. ${TYPEWRITER_PHRASES.join('. ')}.`

const TYPE_STEP_MS = 56
const DELETE_STEP_MS = 30
const HOLD_FULL_MS = 1850
const HOLD_EMPTY_MS = 240

type TypewriterPhase = 'holding' | 'deleting' | 'typing'

interface TypewriterState {
  phraseIndex: number
  charCount: number
  phase: TypewriterPhase
}

const INITIAL_TYPEWRITER_STATE: TypewriterState = {
  phraseIndex: 0,
  charCount: TYPEWRITER_PHRASES[0].length,
  phase: 'holding',
}

/**
 * Part 1 (Top-Left): Expanded EduNexus Brand Identity & accessible Dynamic Typewriter.
 * - Renders platform badge, version, status, welcome text, document <h1> ("EduNexus"),
 *   primary heading, short description, 3 taglines, 6-phrase typewriter, and brand metadata.
 * - Includes WCAG 2.2.2 keyboard-accessible Pause/Play toggle, prefers-reduced-motion default,
 *   visibility/viewport auto-pausing, and static screen-reader text.
 */
export const HeaderBrandIdentity = memo(function HeaderBrandIdentity() {
  const containerRef = useRef<HTMLDivElement | null>(null)

  const [state, setState] = useState<TypewriterState>(INITIAL_TYPEWRITER_STATE)
  const [isUserPaused, setIsUserPaused] = useState<boolean>(prefersReducedMotion)
  const [isTabHidden, setIsTabHidden] = useState<boolean>(isDocumentHidden)
  const [isInViewport, setIsInViewport] = useState<boolean>(true)

  useEffect(() => subscribeDocumentVisibility(setIsTabHidden), [])

  useEffect(
    () =>
      subscribeReducedMotion((reduced) => {
        if (reduced) {
          setIsUserPaused(true)
          setState((prev) => ({
            phraseIndex: prev.phraseIndex,
            charCount: TYPEWRITER_PHRASES[prev.phraseIndex].length,
            phase: 'holding',
          }))
        }
      }),
    [],
  )

  useEffect(() => {
    const node = containerRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) {
          setIsInViewport(entry.isIntersecting)
        }
      },
      { threshold: 0.05 },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
    }
  }, [])

  const isRunning = !isUserPaused && !isTabHidden && isInViewport

  useEffect(() => {
    if (!isRunning) return undefined

    let delayMs = TYPE_STEP_MS
    if (state.phase === 'holding') {
      delayMs = HOLD_FULL_MS
    } else if (state.phase === 'deleting') {
      delayMs = state.charCount === 0 ? HOLD_EMPTY_MS : DELETE_STEP_MS
    }

    const timerId = window.setTimeout(() => {
      setState((prev) => {
        const phrase = TYPEWRITER_PHRASES[prev.phraseIndex]
        if (prev.phase === 'holding') {
          return {
            phraseIndex: prev.phraseIndex,
            charCount: Math.max(0, phrase.length - 1),
            phase: 'deleting',
          }
        }
        if (prev.phase === 'deleting') {
          if (prev.charCount > 0) {
            return {
              phraseIndex: prev.phraseIndex,
              charCount: prev.charCount - 1,
              phase: 'deleting',
            }
          }
          return {
            phraseIndex: (prev.phraseIndex + 1) % TYPEWRITER_PHRASES.length,
            charCount: 1,
            phase: 'typing',
          }
        }
        if (prev.charCount < phrase.length) {
          const nextCount = prev.charCount + 1
          return {
            phraseIndex: prev.phraseIndex,
            charCount: nextCount,
            phase: nextCount >= phrase.length ? 'holding' : 'typing',
          }
        }
        return {
          phraseIndex: prev.phraseIndex,
          charCount: phrase.length,
          phase: 'holding',
        }
      })
    }, delayMs)

    return () => {
      window.clearTimeout(timerId)
    }
  }, [isRunning, state.charCount, state.phase, state.phraseIndex])

  const handleTogglePause = useCallback(() => {
    setIsUserPaused((prevPaused) => {
      const nextPaused = !prevPaused
      if (nextPaused) {
        setState((prev) => ({
          phraseIndex: prev.phraseIndex,
          charCount: TYPEWRITER_PHRASES[prev.phraseIndex].length,
          phase: 'holding',
        }))
      }
      return nextPaused
    })
  }, [])

  const activePhrase = TYPEWRITER_PHRASES[state.phraseIndex]
  const visibleText = activePhrase.slice(0, state.charCount)

  return (
    <div ref={containerRef} className="edunexus-brand-identity">
      <div className="edunexus-brand-status-row">
        <span className="edunexus-brand-eyebrow">
          <span className="edunexus-brand-eyebrow-dot" aria-hidden="true" />
          <span>Learning &amp; Technology Platform</span>
        </span>
        <span className="edunexus-brand-version-pill">EduNexus v1.0.0</span>
        <span className="edunexus-brand-status-pill">Learning Beyond Boundaries</span>
      </div>

      <p className="edunexus-brand-welcome">Welcome to the World of EduNexus</p>

      <h1 className="edunexus-brand-title">
        <span className="edunexus-brand-title-edu">Edu</span>
        <span className="edunexus-brand-title-nexus">Nexus</span>
      </h1>

      <p className="edunexus-brand-primary-heading">
        Your Gateway to Learning, Technology &amp; Innovation.
      </p>

      <p className="edunexus-brand-short-desc">
        A unified learning and development platform where knowledge meets creativity, practical
        skills, and innovation.
      </p>

      <ul className="edunexus-brand-taglines">
        {BRAND_TAGLINES.map((tagline) => (
          <li key={tagline} className="edunexus-brand-tagline-item">
            {tagline}
          </li>
        ))}
      </ul>

      <div className={cn('edunexus-typewriter-box', isRunning ? null : 'is-paused')}>
        <div className="edunexus-typewriter-header">
          <span className="edunexus-typewriter-kicker">Learn. Explore. Innovate.</span>
          <button
            type="button"
            onClick={handleTogglePause}
            aria-label={isUserPaused ? 'Play typewriter text' : 'Pause typewriter text'}
            title={isUserPaused ? 'Play typewriter text' : 'Pause typewriter text'}
            className="edunexus-typewriter-toggle"
          >
            {isUserPaused ? (
              <PlayArrowRounded fontSize="inherit" aria-hidden="true" />
            ) : (
              <PauseRounded fontSize="inherit" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="edunexus-typewriter-bar">
          <span className="edunexus-sr-only">{TYPEWRITER_SR_SUMMARY}</span>
          <span className="edunexus-typewriter-prompt" aria-hidden="true">
            &gt;_
          </span>
          <span className="edunexus-typewriter-track" aria-hidden="true">
            <span className="edunexus-typewriter-text">{visibleText}</span>
            <span className="edunexus-typewriter-caret" />
          </span>
        </div>
      </div>

      <dl className="edunexus-brand-meta">
        {BRAND_METADATA.map((item) => (
          <div key={item.label} className="edunexus-brand-meta-item">
            <dt className="edunexus-brand-meta-label">{item.label}</dt>
            <dd className="edunexus-brand-meta-value">{item.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
})

export default HeaderBrandIdentity
