import PauseRounded from '@mui/icons-material/PauseRounded'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  cn,
  isDocumentHidden,
  prefersReducedMotion,
  subscribeDocumentVisibility,
  subscribeReducedMotion,
} from '../../../utils/common'
import { DEFAULT_HOME_HEADER_CONTENT } from './headerContent'
import type { HomeHeaderBrandContent } from './headerContent'

export interface HeaderBrandIdentityProps {
  brand?: HomeHeaderBrandContent
}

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

/**
 * Part 1 (Top-Left): Database-backed EduNexus Brand Identity & accessible Dynamic Typewriter.
 * - Renders platform badge, version, status, welcome text, document <h1>, primary heading,
 *   short description, taglines, dynamic typewriter phrases, and brand metadata.
 * - Includes WCAG 2.2.2 Pause/Play toggle, prefers-reduced-motion default, visibility/viewport
 *   auto-pausing, and static screen-reader text.
 */
export const HeaderBrandIdentity = memo(function HeaderBrandIdentity({
  brand = DEFAULT_HOME_HEADER_CONTENT.brand,
}: HeaderBrandIdentityProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const phrases =
    brand.typewriterPhrases.length > 0
      ? brand.typewriterPhrases
      : DEFAULT_HOME_HEADER_CONTENT.brand.typewriterPhrases

  const [state, setState] = useState<TypewriterState>(() => ({
    phraseIndex: 0,
    charCount: phrases[0].length,
    phase: 'holding',
  }))
  const [isUserPaused, setIsUserPaused] = useState<boolean>(prefersReducedMotion)
  const [isTabHidden, setIsTabHidden] = useState<boolean>(isDocumentHidden)
  const [isInViewport, setIsInViewport] = useState<boolean>(true)

  useEffect(() => subscribeDocumentVisibility(setIsTabHidden), [])

  useEffect(
    () =>
      subscribeReducedMotion((reduced) => {
        if (reduced) {
          setIsUserPaused(true)
          setState((prev) => {
            const idx = prev.phraseIndex % phrases.length
            return {
              phraseIndex: idx,
              charCount: phrases[idx].length,
              phase: 'holding',
            }
          })
        }
      }),
    [phrases],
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
        const currentIdx = prev.phraseIndex % phrases.length
        const phrase = phrases[currentIdx]
        if (prev.phase === 'holding') {
          return {
            phraseIndex: currentIdx,
            charCount: Math.max(0, phrase.length - 1),
            phase: 'deleting',
          }
        }
        if (prev.phase === 'deleting') {
          if (prev.charCount > 0) {
            return {
              phraseIndex: currentIdx,
              charCount: prev.charCount - 1,
              phase: 'deleting',
            }
          }
          return {
            phraseIndex: (currentIdx + 1) % phrases.length,
            charCount: 1,
            phase: 'typing',
          }
        }
        if (prev.charCount < phrase.length) {
          const nextCount = prev.charCount + 1
          return {
            phraseIndex: currentIdx,
            charCount: nextCount,
            phase: nextCount >= phrase.length ? 'holding' : 'typing',
          }
        }
        return {
          phraseIndex: currentIdx,
          charCount: phrase.length,
          phase: 'holding',
        }
      })
    }, delayMs)

    return () => {
      window.clearTimeout(timerId)
    }
  }, [isRunning, phrases, state.charCount, state.phase, state.phraseIndex])

  const handleTogglePause = useCallback(() => {
    setIsUserPaused((prevPaused) => {
      const nextPaused = !prevPaused
      if (nextPaused) {
        setState((prev) => {
          const idx = prev.phraseIndex % phrases.length
          return {
            phraseIndex: idx,
            charCount: phrases[idx].length,
            phase: 'holding',
          }
        })
      }
      return nextPaused
    })
  }, [phrases])

  const safeIndex = state.phraseIndex % phrases.length
  const activePhrase = phrases[safeIndex]
  const visibleText = activePhrase.slice(0, state.charCount)

  const srSummary = useMemo(
    () => `${brand.typewriterKicker} ${phrases.join('. ')}.`,
    [brand.typewriterKicker, phrases],
  )

  const isDefaultBrandSplit = brand.brandName === 'EduNexus'

  return (
    <div ref={containerRef} className="edunexus-brand-identity">
      <div className="edunexus-brand-status-row">
        <span className="edunexus-brand-eyebrow">
          <span className="edunexus-brand-eyebrow-dot" aria-hidden="true" />
          <span>{brand.platformBadge}</span>
        </span>
        <span className="edunexus-brand-version-pill">{brand.versionLabel}</span>
        <span className="edunexus-brand-status-pill">{brand.statusLabel}</span>
      </div>

      <p className="edunexus-brand-welcome">{brand.welcomeText}</p>

      <h1 className="edunexus-brand-title">
        {isDefaultBrandSplit ? (
          <>
            <span className="edunexus-brand-title-edu">Edu</span>
            <span className="edunexus-brand-title-nexus">Nexus</span>
          </>
        ) : (
          <span className="edunexus-brand-title-nexus">{brand.brandName}</span>
        )}
      </h1>

      <p className="edunexus-brand-primary-heading">{brand.primaryHeading}</p>

      <p className="edunexus-brand-short-desc">{brand.shortDescription}</p>

      <ul className="edunexus-brand-taglines">
        {brand.taglines.map((tagline) => (
          <li key={tagline} className="edunexus-brand-tagline-item">
            {tagline}
          </li>
        ))}
      </ul>

      <div className={cn('edunexus-typewriter-box', isRunning ? null : 'is-paused')}>
        <div className="edunexus-typewriter-header">
          <span className="edunexus-typewriter-kicker">{brand.typewriterKicker}</span>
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
          <span className="edunexus-sr-only">{srSummary}</span>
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
        {brand.metadata.map((item) => (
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
