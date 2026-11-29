import { memo } from 'react'

/** Minimal structural shape shared by every `@fortawesome/free-solid-svg-icons/*` definition. */
export interface FaIconDefinition {
  readonly icon: readonly [number, number, unknown, unknown, string | readonly string[]]
}

export interface SvgIconProps {
  icon: FaIconDefinition
  className?: string
}

/**
 * Shared zero-overhead direct-SVG icon renderer for Font Awesome icon definitions.
 * Eliminates duplicated SVG renderers across Navbar, HeaderImageSlider, HeaderCards, and Slides
 * without pulling `@fortawesome/fontawesome-svg-core` into the runtime bundle.
 */
export const SvgIcon = memo(function SvgIcon({ icon, className }: SvgIconProps) {
  const [width, height, , , svgPathData] = icon.icon

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {typeof svgPathData === 'string' ? (
        <path fill="currentColor" d={svgPathData} />
      ) : (
        svgPathData.map((d) => <path key={d} fill="currentColor" d={d} />)
      )}
    </svg>
  )
})

export default SvgIcon
