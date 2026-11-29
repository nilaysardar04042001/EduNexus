import { memo } from 'react'
import type { MouseEventHandler, ReactNode } from 'react'
import { cn } from '../../utils/common'
import { SvgIcon } from './SvgIcon'
import type { FaIconDefinition } from './SvgIcon'
import './Button.css'

export type ButtonVariant = 'contained' | 'tonal' | 'outlined' | 'text'
export type ButtonSize = 'small' | 'medium' | 'large'

export interface ButtonProps {
  /** Visual Material UI button variant (default: "contained") */
  variant?: ButtonVariant
  /** Button density preset (default: "medium") */
  size?: ButtonSize
  /** Render as native <button>, <a>, or non-nested visual <span> inside stretched-link cards */
  as?: 'button' | 'a' | 'span'
  /** Native button type when as="button" (default: "button") */
  type?: 'button' | 'submit' | 'reset'
  /** Destination URL when as="a" */
  href?: string
  /** Optional click handler for native <button> or <a> */
  onClick?: MouseEventHandler<HTMLElement>
  /** Stretch button across full container width */
  fullWidth?: boolean
  /** Stationary leading icon rendered via shared SvgIcon */
  startIcon?: FaIconDefinition
  /** Stationary trailing icon rendered via shared SvgIcon */
  endIcon?: FaIconDefinition
  /** Disabled state when as="button" */
  disabled?: boolean
  className?: string
  children: ReactNode
}

/**
 * Reusable Material UI (M3)–inspired Button primitive.
 * Supports `contained`, `tonal`, `outlined`, and `text` variants with Material elevation,
 * state layers, pure-CSS press ripple, stationary crisp icons, and strict CSP compliance.
 */
export const Button = memo(function Button({
  variant = 'contained',
  size = 'medium',
  as = 'button',
  type = 'button',
  href,
  onClick,
  fullWidth = false,
  startIcon,
  endIcon,
  disabled = false,
  className,
  children,
}: ButtonProps) {
  const classes = cn('edunexus-mui-btn', fullWidth && 'is-full-width', className)

  const content = (
    <>
      {startIcon ? (
        <span className="edunexus-mui-btn-icon-slot" aria-hidden="true">
          <SvgIcon icon={startIcon} className="edunexus-mui-btn-icon" />
        </span>
      ) : null}
      <span className="edunexus-mui-btn-label">{children}</span>
      {endIcon ? (
        <span className="edunexus-mui-btn-icon-slot" aria-hidden="true">
          <SvgIcon icon={endIcon} className="edunexus-mui-btn-icon" />
        </span>
      ) : null}
    </>
  )

  if (as === 'span') {
    return (
      <span className={classes} data-btn-variant={variant} data-btn-size={size}>
        {content}
      </span>
    )
  }

  if (as === 'a') {
    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        data-btn-variant={variant}
        data-btn-size={size}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      data-btn-variant={variant}
      data-btn-size={size}
    >
      {content}
    </button>
  )
})

export default Button
