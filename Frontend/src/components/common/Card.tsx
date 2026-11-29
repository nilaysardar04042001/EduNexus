import { memo } from 'react'
import type { ReactNode } from 'react'
import { cn } from '../../utils/common'
import { SvgIcon } from './SvgIcon'
import type { FaIconDefinition } from './SvgIcon'
import './Card.css'

export type CardVariant = 'elevated' | 'outlined' | 'filled'

export type CardColorMix =
  | 'sky-mint'
  | 'periwinkle-ice'
  | 'mint-lemon'
  | 'peach-butter'
  | 'lavender-sky'
  | 'rose-lilac'
  | 'aqua-seafoam'
  | 'coral-apricot'

export interface CardProps {
  id?: string
  variant?: CardVariant
  colorMix?: CardColorMix
  staggerIndex?: number
  /** Optional semantic data attribute identifying a hub/module card */
  hubCardId?: string
  className?: string
  children: ReactNode
}

/**
 * Reusable Material UI (M3)–inspired Card root (<article>).
 * Composes CardMedia, CardHeader, CardContent, CardChips, and CardActions with
 * perceptual oklab light color-mix palettes, M3 dual-layer elevation, stretched-link
 * clickability, CSS subgrid alignment, and zero-runtime-CSS strict CSP safety.
 */
export const Card = memo(function Card({
  id,
  variant = 'elevated',
  colorMix,
  staggerIndex,
  hubCardId,
  className,
  children,
}: CardProps) {
  return (
    <article
      id={id}
      data-card-variant={variant}
      data-card-mix={colorMix}
      data-card-stagger={staggerIndex === undefined ? undefined : staggerIndex % 8}
      data-hub-card={hubCardId}
      className={cn('edunexus-mui-card', className)}
    >
      {children}
    </article>
  )
})

export interface CardMediaProps {
  /** Leading FontAwesome icon rendered inside the elevated Material avatar container */
  icon?: FaIconDefinition
  /** Optional className applied to the rendered icon SVG */
  iconClassName?: string
  /** Optional custom avatar node rendered inside the Material avatar container */
  avatar?: ReactNode
  /** Trailing Material badge/pill rendered inside the top media strip */
  badge?: ReactNode
  className?: string
  children?: ReactNode
}

/** Material CardMedia top visual strip with pastel color-mix texture, avatar, and badge. */
export const CardMedia = memo(function CardMedia({
  icon,
  iconClassName,
  avatar,
  badge,
  className,
  children,
}: CardMediaProps) {
  const hasAvatar = icon !== undefined || avatar !== undefined

  return (
    <div className={cn('edunexus-mui-card-media', className)}>
      {hasAvatar ? (
        <span className="edunexus-mui-card-avatar" aria-hidden="true">
          {icon === undefined ? avatar : <SvgIcon icon={icon} className={iconClassName} />}
        </span>
      ) : null}
      {children}
      {badge ? <span className="edunexus-mui-card-badge">{badge}</span> : null}
    </div>
  )
})

export interface CardHeaderProps {
  title: string
  subheader?: string
  /** Optional primary destination URL — applies the accessible stretched-link pattern */
  href?: string
  trailing?: ReactNode
  className?: string
}

/** Material CardHeader with title (optionally stretched-linked across the full Card) & subheader. */
export const CardHeader = memo(function CardHeader({
  title,
  subheader,
  href,
  trailing,
  className,
}: CardHeaderProps) {
  return (
    <div className={cn('edunexus-mui-card-header', className)}>
      <div className="edunexus-mui-card-heading-group">
        <h3 className="edunexus-mui-card-title">
          {href ? (
            <a href={href} className="edunexus-mui-card-link">
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        {subheader ? <p className="edunexus-mui-card-subheader">{subheader}</p> : null}
      </div>
      {trailing ? <div className="edunexus-mui-card-trailing">{trailing}</div> : null}
    </div>
  )
})

export interface CardContentProps {
  className?: string
  children: ReactNode
}

/** Material CardContent body region for prose, metadata, and Assist Chips. */
export const CardContent = memo(function CardContent({ className, children }: CardContentProps) {
  return <div className={cn('edunexus-mui-card-content', className)}>{children}</div>
})

export interface CardChipsProps {
  items: readonly string[]
  className?: string
}

/** Material M3 Assist Chips row with balanced wrapping (`flex-wrap: balance` + `wrap` fallback). */
export const CardChips = memo(function CardChips({ items, className }: CardChipsProps) {
  if (items.length === 0) return null

  return (
    <ul className={cn('edunexus-mui-chips', className)}>
      {items.map((item) => (
        <li key={item} className="edunexus-mui-chip">
          <span className="edunexus-mui-chip-dot" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
})

export interface CardActionsProps {
  className?: string
  children: ReactNode
}

/** Material CardActions footer bar with hairline divider and tonal/icon action controls. */
export const CardActions = memo(function CardActions({ className, children }: CardActionsProps) {
  return <footer className={cn('edunexus-mui-card-actions', className)}>{children}</footer>
})
