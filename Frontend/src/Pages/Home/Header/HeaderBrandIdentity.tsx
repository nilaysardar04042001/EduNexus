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
 * Combined Brand Identity & Frosted-Glass Emblem Lockup (Raycast / Linear / Codecademy pattern):
 * - Integrates the frosted-glass EduNexus Hero Emblem directly alongside the brand H1,
 *   primary heading, and concise value proposition in minimum horizontal & vertical space.
 * - Includes an accessible single-line Terminal Typewriter with WCAG 2.2.2 Pause/Play toggle,
 *   prefers-reduced-motion default, visibility/viewport auto-pausing, and static SR summary.
 */
export const HeaderBrandIdentity = memo(function HeaderBrandIdentity({
  brand = DEFAULT_HOME_HEADER_CONTENT.brand,
  visual = DEFAULT_HOME_HEADER_CONTENT.visual,
  supportingDescription = DEFAULT_HOME_HEADER_CONTENT.about.paragraphs[0],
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

      {/* Slim Single-Line Live Terminal Typewriter */}
      <div className={cn('edunexus-typewriter-box', isRunning ? null : 'is-paused')}>
        <div className="edunexus-typewriter-bar">
          <span className="edunexus-sr-only">{srSummary}</span>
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
    </div>
  )
})

export default HeaderBrandIdentity
