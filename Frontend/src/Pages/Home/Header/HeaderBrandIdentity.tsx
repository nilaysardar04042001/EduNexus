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

const TYPEWRITER_PHRASES = [
  'Learn Computer Science',
  'Master Programming Skills',
  'Practice. Improve. Excel.',
  'Build Real-World Projects',
  'Explore the Future of Technology',
] as const

const TYPEWRITER_SR_SUMMARY = `${TYPEWRITER_PHRASES.join('. ')}.`

const TYPE_STEP_MS = 62
const DELETE_STEP_MS = 34
const HOLD_FULL_MS = 1850
const HOLD_EMPTY_MS = 260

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
 * Top-Left Home Header quadrant: EduNexus Brand Identity & accessible Typewriter showcase.
 * - Renders the document's single semantic <h1> ("EduNexus") for clean landmark outline.
 * - Provides a keyboard-accessible Pause/Play button (WCAG 2.2.2) alongside prefers-reduced-motion
 *   defaults, visibility/viewport auto-pausing, and static screen-reader text.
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
        // Snap cleanly to the complete phrase whenever the user pauses so text is never truncated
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
      <p className="edunexus-brand-eyebrow">
        <span className="edunexus-brand-eyebrow-dot" aria-hidden="true" />
        <span>Your Learning &amp; Practice Platform</span>
      </p>

      <h1 className="edunexus-brand-title">
        <span className="edunexus-brand-title-edu">Edu</span>
        <span className="edunexus-brand-title-nexus">Nexus</span>
      </h1>

      <p className="edunexus-brand-motto">Learn Smarter. Practice Better. Create More.</p>

      <div className={cn('edunexus-typewriter-bar', isRunning ? null : 'is-paused')}>
        <span className="edunexus-sr-only">{TYPEWRITER_SR_SUMMARY}</span>
        <span className="edunexus-typewriter-prompt" aria-hidden="true">
          &gt;_
        </span>
        <span className="edunexus-typewriter-track" aria-hidden="true">
          <span className="edunexus-typewriter-text">{visibleText}</span>
          <span className="edunexus-typewriter-caret" />
        </span>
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
    </div>
  )
})

export default HeaderBrandIdentity
