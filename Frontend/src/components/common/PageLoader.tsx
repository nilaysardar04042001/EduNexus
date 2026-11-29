import { Component, memo } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { cn } from '../../utils/common'
import { Button } from './Button'
import './PageLoader.css'

export interface PageProgressBarProps {
  /** Shows the slim top accent bar directly beneath the sticky Navbar during transitions */
  isLoading: boolean
  className?: string
}

/**
 * Slim GPU-composited top page transition bar tucked directly under the sticky Navbar.
 * Strictly CSP-safe (zero inline styles) and respects prefers-reduced-motion.
 */
export const PageProgressBar = memo(function PageProgressBar({
  isLoading,
  className,
}: PageProgressBarProps) {
  return (
    <div
      className={cn('edunexus-page-progress', isLoading && 'is-loading', className)}
      aria-hidden="true"
    >
      <span className="edunexus-page-progress-bar" />
    </div>
  )
})

export interface PageLoaderProps {
  /** Descriptive status label for the page being loaded (e.g. "Loading Courses...") */
  label?: string
  /** Optional subtitle shown beside the compact native <progress> indicator */
  subtitle?: string
  /** Number of Material card skeleton placeholders to reserve layout space (default: 4) */
  skeletonCount?: number
  className?: string
}

const SKELETON_SLOTS = [0, 1, 2, 3, 4, 5] as const

/**
 * Non-blocking in-<main> PageLoader used for React.lazy() route chunks and async page data.
 * Combines a native indeterminate <progress> spinner with Material Card skeletons to prevent CLS
 * while keeping the sticky Navbar immediately interactive.
 */
export const PageLoader = memo(function PageLoader({
  label = 'Loading EduNexus page...',
  subtitle = 'Preparing interactive modules and learning content',
  skeletonCount = 4,
  className,
}: PageLoaderProps) {
  const slots = SKELETON_SLOTS.slice(0, Math.max(1, Math.min(skeletonCount, SKELETON_SLOTS.length)))

  return (
    <div className={cn('edunexus-page-loader', className)} aria-busy="true">
      <div className="edunexus-page-loader-banner">
        <div className="edunexus-page-loader-status">
          <progress className="edunexus-page-spinner" aria-label={label} />
          <div className="edunexus-page-loader-copy">
            <p className="edunexus-page-loader-title">{label}</p>
            <p className="edunexus-page-loader-sub">{subtitle}</p>
          </div>
        </div>
      </div>

      <div className="edunexus-page-skeleton-grid" aria-hidden="true">
        {slots.map((slot) => (
          <div key={slot} className="edunexus-page-skeleton-card">
            <div className="edunexus-skel-media">
              <span className="edunexus-skel-avatar" />
              <span className="edunexus-skel-pill" />
            </div>
            <div className="edunexus-skel-body">
              <span className="edunexus-skel-line is-title" />
              <span className="edunexus-skel-line is-sub" />
              <span className="edunexus-skel-line" />
              <span className="edunexus-skel-line is-short" />
            </div>
            <div className="edunexus-skel-foot">
              <span className="edunexus-skel-btn" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
})

interface PageErrorBoundaryProps {
  onReturnHome: () => void
  children: ReactNode
}

interface PageErrorBoundaryState {
  hasError: boolean
}

/** Resilient boundary around lazy page chunks with one-click Retry & Return Home actions. */
export class PageErrorBoundary extends Component<PageErrorBoundaryProps, PageErrorBoundaryState> {
  override state: PageErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): PageErrorBoundaryState {
    return { hasError: true }
  }

  override componentDidCatch(_error: Error, _info: ErrorInfo): void {
    // Handled via accessible fallback UI without leaking internal stacks to the page
  }

  private readonly handleRetry = (): void => {
    this.setState({ hasError: false })
  }

  override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <section className="edunexus-page-error" aria-label="Page failed to load">
          <div className="edunexus-page-error-card">
            <h1 className="edunexus-page-error-title">Unable to load this page</h1>
            <p className="edunexus-page-error-desc">
              A network interruption prevented the page module from loading. Please retry or return
              to the Home Hub.
            </p>
            <div className="edunexus-page-error-actions">
              <Button variant="contained" size="small" onClick={this.handleRetry}>
                Retry Page
              </Button>
              <Button variant="outlined" size="small" onClick={this.props.onReturnHome}>
                Back to Home
              </Button>
            </div>
          </div>
        </section>
      )
    }

    return this.props.children
  }
}

export default PageLoader
