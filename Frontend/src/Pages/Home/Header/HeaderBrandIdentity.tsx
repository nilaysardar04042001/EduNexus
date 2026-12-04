import PauseRounded from '@mui/icons-material/PauseRounded'
import PlayArrowRounded from '@mui/icons-material/PlayArrowRounded'
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  buildCloudinaryImageUrl,
  EDUNEXUS_HERO_BANNER_DEFAULT_URL,
  EDUNEXUS_HERO_BANNER_PUBLIC_ID,
  EDUNEXUS_HERO_BANNER_SIZES,
  EDUNEXUS_HERO_BANNER_SRCSET,
  EDUNEXUS_HERO_BANNER_VERSION,
} from '../../../utils/cloudinary'
import {
  cn,
  isDocumentHidden,
  prefersReducedMotion,
  subscribeDocumentVisibility,
  subscribeReducedMotion,
} from '../../../utils/common'
import { DEFAULT_HOME_HEADER_CONTENT } from './headerContent'
import type { HomeHeaderBrandContent, HomeHeaderVisualContent } from './headerContent'

export interface HeaderBrandIdentityProps {
  brand?: HomeHeaderBrandContent
  visual?: HomeHeaderVisualContent
  supportingDescription?: string
}

const HERO_BANNER_WIDTHS = [320, 480, 640, 960] as const
const TYPE_STEP_MS = 64
const DELETE_STEP_MS = 36
const HOLD_FULL_MS = 1900
const HOLD_EMPTY_MS = 260

type TypewriterPhase = 'holding' | 'deleting' | 'typing'

/**
 * Combined Brand Identity & Frosted-Glass Emblem Lockup (Raycast / Linear / Codecademy pattern):
 * - Integrates the frosted-glass EduNexus Hero Emblem directly alongside the brand H1,
 *   primary heading, and concise value proposition in minimum horizontal & vertical space.
 * - Zero-re-render DOM-ref Typewriter isolated inside strict CSS containment (`contain: strict`)
 *   so character updates never re-render React, shift layout, or delay keyboard INP.
 */
export const HeaderBrandIdentity = memo(function HeaderBrandIdentity({
  brand = DEFAULT_HOME_HEADER_CONTENT.brand,
  visual = DEFAULT_HOME_HEADER_CONTENT.visual,
  supportingDescription = DEFAULT_HOME_HEADER_CONTENT.about.paragraphs[0],
}: HeaderBrandIdentityProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const textRef = useRef<HTMLSpanElement | null>(null)
  const phrases =
    brand.typewriterPhrases.length > 0
      ? brand.typewriterPhrases
      : DEFAULT_HOME_HEADER_CONTENT.brand.typewriterPhrases

  const stateRef = useRef<{ phraseIndex: number; charCount: number; phase: TypewriterPhase }>({
    phraseIndex: 0,
    charCount: phrases[0].length,
    phase: 'holding',
  })

  const [isUserPaused, setIsUserPaused] = useState<boolean>(prefersReducedMotion)
  const [isTabHidden, setIsTabHidden] = useState<boolean>(isDocumentHidden)
  const [isInViewport, setIsInViewport] = useState<boolean>(true)

  useEffect(() => subscribeDocumentVisibility(setIsTabHidden), [])

  useEffect(
    () =>
      subscribeReducedMotion((reduced) => {
        if (reduced) {
          setIsUserPaused(true)
          const idx = stateRef.current.phraseIndex % phrases.length
          stateRef.current = { phraseIndex: idx, charCount: phrases[idx].length, phase: 'holding' }
          if (textRef.current) {
            textRef.current.textContent = phrases[idx]
          }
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

  // Keep DOM text node synced cleanly when phrases hydrate from GET /api/header
  useEffect(() => {
    const idx = stateRef.current.phraseIndex % phrases.length
    const phrase = phrases[idx]
    const clampedCount = Math.min(stateRef.current.charCount, phrase.length)
    stateRef.current = {
      phraseIndex: idx,
      charCount: clampedCount === 0 ? phrase.length : clampedCount,
      phase: 'holding',
    }
    if (textRef.current) {
      textRef.current.textContent = phrase.slice(0, stateRef.current.charCount)
    }
  }, [phrases])

  const isRunning = !isUserPaused && !isTabHidden && isInViewport

  // Zero-re-render DOM-ref typewriter loop (eliminates 18–33 React commits/sec & layout shift noise)
  useEffect(() => {
    if (!isRunning) return undefined

    let timerId: number | null = null

    const scheduleNext = () => {
      const current = stateRef.current
      let delayMs = TYPE_STEP_MS
      if (current.phase === 'holding') {
        delayMs = HOLD_FULL_MS
      } else if (current.phase === 'deleting') {
        delayMs = current.charCount === 0 ? HOLD_EMPTY_MS : DELETE_STEP_MS
      }

      timerId = window.setTimeout(() => {
        const prev = stateRef.current
        const currentIdx = prev.phraseIndex % phrases.length
        const phrase = phrases[currentIdx]

        if (prev.phase === 'holding') {
          stateRef.current = {
            phraseIndex: currentIdx,
            charCount: Math.max(0, phrase.length - 1),
            phase: 'deleting',
          }
        } else if (prev.phase === 'deleting') {
          if (prev.charCount > 0) {
            stateRef.current = {
              phraseIndex: currentIdx,
              charCount: prev.charCount - 1,
              phase: 'deleting',
            }
          } else {
            stateRef.current = {
              phraseIndex: (currentIdx + 1) % phrases.length,
              charCount: 1,
              phase: 'typing',
            }
          }
        } else if (prev.charCount < phrase.length) {
          const nextCount = prev.charCount + 1
          stateRef.current = {
            phraseIndex: currentIdx,
            charCount: nextCount,
            phase: nextCount >= phrase.length ? 'holding' : 'typing',
          }
        } else {
          stateRef.current = {
            phraseIndex: currentIdx,
            charCount: phrase.length,
            phase: 'holding',
          }
        }

        const next = stateRef.current
        const activeText = phrases[next.phraseIndex % phrases.length].slice(0, next.charCount)
        if (textRef.current) {
          textRef.current.textContent = activeText
        }

        scheduleNext()
      }, delayMs)
    }

    scheduleNext()

    return () => {
      if (timerId !== null) {
        window.clearTimeout(timerId)
      }
    }
  }, [isRunning, phrases])

  const handleTogglePause = useCallback(() => {
    setIsUserPaused((prevPaused) => {
      const nextPaused = !prevPaused
      if (nextPaused) {
        const idx = stateRef.current.phraseIndex % phrases.length
        const fullPhrase = phrases[idx]
        stateRef.current = { phraseIndex: idx, charCount: fullPhrase.length, phase: 'holding' }
        if (textRef.current) {
          textRef.current.textContent = fullPhrase
        }
      }
      return nextPaused
    })
  }, [phrases])

  const srSummary = useMemo(
    () => `${brand.typewriterKicker} ${phrases.join('. ')}.`,
    [brand.typewriterKicker, phrases],
  )

  const isDefaultBrandSplit = brand.brandName === 'EduNexus'

  const { heroSrc, heroSrcSet } = useMemo(() => {
    const { publicId, version, extension } = visual.heroMedia
    if (
      publicId === EDUNEXUS_HERO_BANNER_PUBLIC_ID &&
      version === EDUNEXUS_HERO_BANNER_VERSION &&
      extension === 'png'
    ) {
      return {
        heroSrc: EDUNEXUS_HERO_BANNER_DEFAULT_URL,
        heroSrcSet: EDUNEXUS_HERO_BANNER_SRCSET,
      }
    }
    return {
      heroSrc: buildCloudinaryImageUrl(publicId, { width: 640, version, extension }),
      heroSrcSet: HERO_BANNER_WIDTHS.map(
        (width) => `${buildCloudinaryImageUrl(publicId, { width, version, extension })} ${width}w`,
      ).join(', '),
    }
  }, [visual.heroMedia])

  return (
    <div ref={containerRef} className="edunexus-brand-identity">
      {/* Combined Emblem + Brand Wordmark Lockup */}
      <div className="edunexus-hero-lockup">
        <figure className="edunexus-hero-emblem-wrap">
          <svg
            className="edunexus-hero-orbit-svg"
            viewBox="0 0 200 200"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="100"
              cy="100"
              r="94"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 6"
              strokeOpacity="0.34"
            />
            <circle cx="16" cy="48" r="3" fill="#38bdf8" />
            <circle cx="184" cy="48" r="3" fill="#34d399" />
            <circle cx="16" cy="152" r="3" fill="#fb7185" />
            <circle cx="184" cy="152" r="3" fill="#fb923c" />
          </svg>
          <div className="edunexus-hero-banner-aura" aria-hidden="true" />
          <div className="edunexus-hero-banner-frame">
            <img
              src={heroSrc}
              srcSet={heroSrcSet}
              sizes={EDUNEXUS_HERO_BANNER_SIZES}
              alt={visual.heroMedia.alt}
              width={640}
              height={640}
              decoding="async"
              crossOrigin="anonymous"
              className="edunexus-hero-banner-img"
            />
          </div>
        </figure>

        <div className="edunexus-hero-lockup-copy">
          <p className="edunexus-brand-kicker">
            <span className="edunexus-brand-eyebrow-dot" aria-hidden="true" />
            <span>{brand.platformBadge}</span>
          </p>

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
        </div>
      </div>

      {supportingDescription && supportingDescription !== brand.shortDescription ? (
        <p className="edunexus-brand-extended-desc">{supportingDescription}</p>
      ) : null}

      {/* Strictly Contained Single-Line Terminal Typewriter (Zero React Re-Renders) */}
      <div className={cn('edunexus-typewriter-box', isRunning ? null : 'is-paused')}>
        <div className="edunexus-typewriter-bar">
          <span className="edunexus-sr-only">{srSummary}</span>
          <span className="edunexus-typewriter-prompt" aria-hidden="true">
            &gt;_
          </span>
          <span className="edunexus-typewriter-track" aria-hidden="true">
            <span ref={textRef} className="edunexus-typewriter-text">
              {phrases[0]}
            </span>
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
    </div>
  )
})

export default HeaderBrandIdentity
