import { Fragment, memo, useEffect, useRef, useState } from 'react'
import { FloatingIcons } from './FloatingIcons'
import { SplashLogo } from './SplashLogo'
import { WaveBackground } from './WaveBackground'
import './SplashScreen.css'

export interface SplashScreenProps {
  /** Called after the exit fade-out animation finishes. */
  onFinish?: () => void
  /** Minimum display duration in milliseconds before dismissal (default: 1500). */
  duration?: number
  /**
   * Optional readiness flag for real app bootstrapping (e.g. auth/config loading).
   * When false, progress smoothly eases up to 92% and waits until true.
   */
  isReady?: boolean
  /** Status label rendered beneath the progress bar (default: "Loading EduNexus..."). */
  statusText?: string
  /** Optional toggle to show numeric percentage beside status text (default: false). */
  showPercentage?: boolean
  /** Tagline keywords displayed beneath the brand title. */
  taglineItems?: readonly string[]
  /** Platform descriptor in the bottom pill badge. */
  footerPlatformText?: string
}

const DEFAULT_TAGLINE = ['Learn', 'Practice', 'Create', 'Excel'] as const
const EXIT_DURATION_MS = 420
const REDUCED_MOTION_MAX_DURATION_MS = 450

/** Smooth ease-out cubic curve for natural progress feel. */
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

export const SplashScreen = memo(function SplashScreen({
  onFinish,
  duration = 1500,
  isReady = true,
  statusText = 'Loading EduNexus...',
  showPercentage = false,
  taglineItems = DEFAULT_TAGLINE,
  footerPlatformText = 'Your Learning & Practice Platform',
}: SplashScreenProps) {
  const [isExiting, setIsExiting] = useState(false)
  const [isTabHidden, setIsTabHidden] = useState(
    () => typeof document !== 'undefined' && document.hidden,
  )

  // DOM refs for 60fps GPU-composited progress updates with ZERO React re-renders
  const barFillRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const percentTextRef = useRef<HTMLSpanElement>(null)

  // Stable refs so inline callbacks/flags never restart the animation loop
  const onFinishRef = useRef(onFinish)
  const isReadyRef = useRef(isReady)
  const hasCompletedRef = useRef(false)

  useEffect(() => {
    onFinishRef.current = onFinish
  }, [onFinish])

  useEffect(() => {
    isReadyRef.current = isReady
  }, [isReady])

  // Pause decorative animations when tab is hidden
  useEffect(() => {
    const syncVisibility = () => {
      setIsTabHidden(document.hidden)
    }
    document.addEventListener('visibilitychange', syncVisibility)
    return () => {
      document.removeEventListener('visibilitychange', syncVisibility)
    }
  }, [])

  // Zero-re-render rAF progress loop (with reduced-motion fast path, hidden-tab clock pause & Escape skip)
  useEffect(() => {
    hasCompletedRef.current = false

    const safeDuration = Math.max(400, duration)
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId: number | null = null
    let exitTimerId: number | null = null
    let reducedTimerId: number | null = null
    let currentProgress = 0
    let lastAriaValue = -1
    let settleStart: number | null = null
    let progressAtSettle = 0
    let activeElapsed = 0
    let lastFrameTime = performance.now()

    const applyProgressToDom = (value: number) => {
      const clamped = Math.max(4, Math.min(100, value))
      if (barFillRef.current) {
        barFillRef.current.style.transform = `translate3d(${clamped - 100}%, 0, 0)`
      }

      const rounded = Math.round(value)
      if (rounded !== lastAriaValue) {
        lastAriaValue = rounded
        if (progressBarRef.current) {
          progressBarRef.current.setAttribute('aria-valuenow', String(rounded))
        }
        if (percentTextRef.current) {
          percentTextRef.current.textContent = `${rounded}%`
        }
      }
    }

    const finishSplash = (immediate = false) => {
      if (hasCompletedRef.current) return
      hasCompletedRef.current = true
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
      if (reducedTimerId !== null) {
        window.clearTimeout(reducedTimerId)
        reducedTimerId = null
      }

      applyProgressToDom(100)
      setIsExiting(true)

      if (immediate || prefersReducedMotion) {
        onFinishRef.current?.()
        return
      }

      exitTimerId = window.setTimeout(() => {
        onFinishRef.current?.()
      }, EXIT_DURATION_MS)
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        finishSplash(true)
      }
    }
    window.addEventListener('keydown', handleKeyDown)

    if (prefersReducedMotion) {
      // Static reduced-motion path: zero rAF churn, instant dismissal once ready
      const reducedHoldMs = Math.min(safeDuration, REDUCED_MOTION_MAX_DURATION_MS)
      applyProgressToDom(isReadyRef.current ? 100 : 75)

      const pollReady = () => {
        if (hasCompletedRef.current) return
        if (isReadyRef.current) {
          finishSplash(true)
          return
        }
        applyProgressToDom(90)
        reducedTimerId = window.setTimeout(pollReady, 150)
      }

      reducedTimerId = window.setTimeout(pollReady, reducedHoldMs)

      return () => {
        window.removeEventListener('keydown', handleKeyDown)
        if (reducedTimerId !== null) window.clearTimeout(reducedTimerId)
        if (exitTimerId !== null) window.clearTimeout(exitTimerId)
      }
    }

    const tick = (now: number) => {
      if (hasCompletedRef.current) return

      // Pause progress accumulation while tab is hidden (clamp huge dt jumps on tab resume)
      const delta = document.hidden ? 0 : Math.min(100, Math.max(0, now - lastFrameTime))
      lastFrameTime = now
      activeElapsed += delta

      const rawRatio = Math.min(1, activeElapsed / safeDuration)
      const ready = isReadyRef.current

      if (settleStart !== null) {
        const settleRatio = Math.min(1, (activeElapsed - settleStart) / 350)
        currentProgress =
          progressAtSettle + (100 - progressAtSettle) * easeOutCubic(settleRatio)
        applyProgressToDom(currentProgress)

        if (settleRatio >= 1) {
          finishSplash(false)
          return
        }
      } else if (ready) {
        if (rawRatio >= 1 && currentProgress < 99.5) {
          settleStart = activeElapsed
          progressAtSettle = currentProgress
        } else {
          currentProgress = Math.max(currentProgress, easeOutCubic(rawRatio) * 100)
          applyProgressToDom(currentProgress)

          if (rawRatio >= 1) {
            finishSplash(false)
            return
          }
        }
      } else {
        if (rawRatio < 1) {
          currentProgress = Math.max(currentProgress, easeOutCubic(rawRatio) * 92)
        } else {
          const overtime = activeElapsed - safeDuration
          const asymptotic = 92 + 5 * (1 - Math.exp(-overtime / 4000))
          currentProgress = Math.max(currentProgress, asymptotic)
        }
        applyProgressToDom(currentProgress)
      }

      rafId = window.requestAnimationFrame(tick)
    }

    applyProgressToDom(0)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      if (reducedTimerId !== null) window.clearTimeout(reducedTimerId)
      if (exitTimerId !== null) window.clearTimeout(exitTimerId)
    }
  }, [duration])

  const shouldPauseAmbient = isExiting || isTabHidden

  return (
    <div
      aria-busy={!isExiting}
      className={`edunexus-splash-root fixed inset-0 z-100 flex flex-col items-center justify-between bg-[radial-gradient(ellipse_at_top,#081d58_0%,#030e30_48%,#02081f_100%)] text-white ${
        isExiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      } ${shouldPauseAmbient ? 'is-paused' : ''}`.trim()}
    >
      {/* Background Luminous Waves & Floating Educational Icons */}
      <WaveBackground />
      <FloatingIcons />

      {/* Top Spacer for Vertical Optical Balance */}
      <div className="h-6 sm:h-10 shrink-0" aria-hidden="true" />

      {/* Main Centered Brand Hero */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center px-6 text-center">
        {/* Brand Emblem — Immediate opacity: 1 for instant First Paint */}
        <div className="edunexus-lcp-enter mb-1 sm:mb-2">
          <SplashLogo className="w-52 sm:w-64 md:w-72 h-auto" />
        </div>

        {/* Wordmark — Uses <p> so Home Screen hero keeps the document's single semantic <h1> */}
        <p className="edunexus-lcp-enter font-brand text-5xl sm:text-6xl md:text-[4.25rem] font-extrabold leading-none tracking-tight select-none">
          <span className="text-white">Edu</span>
          <span className="bg-linear-to-r from-[#00D8FF] via-[#4C8DFF] to-[#C278FF] bg-clip-text text-transparent">
            Nexus
          </span>
        </p>

        {/* Tagline: ——— Learn • Practice • Create • Excel ——— */}
        <div className="edunexus-animate-enter edunexus-delay-1 mt-4 sm:mt-5 flex items-center justify-center gap-3 sm:gap-4">
          <span
            className="inline-block h-[1.5px] w-6 sm:w-12 rounded-full bg-linear-to-r from-transparent to-white/45"
            aria-hidden="true"
          />
          <p className="font-heading flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-3.5 gap-y-1 text-sm sm:text-base md:text-[1.0625rem] font-medium tracking-wide text-slate-200/95">
            {taglineItems.map((item, index) => (
              <Fragment key={item}>
                <span>{item}</span>
                {index < taglineItems.length - 1 && (
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full bg-[#9B6BFF] shadow-[0_0_8px_rgba(155,107,255,0.9)]"
                    aria-hidden="true"
                  />
                )}
              </Fragment>
            ))}
          </p>
          <span
            className="inline-block h-[1.5px] w-6 sm:w-12 rounded-full bg-linear-to-l from-transparent to-white/45"
            aria-hidden="true"
          />
        </div>

        {/* GPU-Composited Progress Bar (transform: translate3d, zero reflow / zero React re-renders) */}
        <div className="edunexus-animate-enter edunexus-delay-2 mt-10 sm:mt-12 flex w-full max-w-82.5 sm:max-w-95 flex-col items-center">
          <div
            ref={progressBarRef}
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- custom GPU-composited progress track with inner shimmer bar
            role="progressbar"
            aria-label={statusText}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={0}
            className="relative h-3 sm:h-3.5 w-full overflow-hidden rounded-full border border-[#6C7BFF]/45 bg-[#030b27]/85 p-[1.5px] shadow-[0_0_20px_rgba(0,180,255,0.16)]"
          >
            <div
              ref={barFillRef}
              className="edunexus-bar-fill edunexus-bar-shimmer relative h-full w-full overflow-hidden rounded-full bg-linear-to-r from-[#00F0FF] via-[#2B7FFF] to-[#B76EFF]"
            />
          </div>

          <p className="font-mono mt-3.5 text-xs sm:text-sm font-medium tracking-wide text-slate-200/95">
            {statusText}
            {showPercentage && (
              <span ref={percentTextRef} className="ml-1.5 tabular-nums text-cyan-300">
                0%
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Bottom Platform Pill Badge (uses <div> instead of <footer> to keep one page contentinfo landmark) */}
      <div className="edunexus-animate-enter edunexus-delay-3 relative z-10 mb-6 sm:mb-8 px-4">
        <div className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-[#6E5CE6]/60 bg-[#041036]/88 px-5 sm:px-7 py-2.5 text-xs sm:text-sm text-slate-200/95 shadow-[0_0_24px_rgba(99,102,241,0.25)]">
          <span className="font-brand font-bold tracking-wide text-white">EduNexus</span>
          <span className="text-slate-400/70" aria-hidden="true">
            |
          </span>
          <span className="font-editorial font-medium text-slate-200/90">{footerPlatformText}</span>
        </div>
      </div>
    </div>
  )
})

export default SplashScreen
