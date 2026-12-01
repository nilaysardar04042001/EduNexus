import AutoStoriesRounded from '@mui/icons-material/AutoStoriesRounded'
import CodeRounded from '@mui/icons-material/CodeRounded'
import HubRounded from '@mui/icons-material/HubRounded'
import MemoryRounded from '@mui/icons-material/MemoryRounded'
import SchoolRounded from '@mui/icons-material/SchoolRounded'
import TerminalRounded from '@mui/icons-material/TerminalRounded'
import { memo, useMemo } from 'react'
import type { ReactElement } from 'react'
import {
  buildCloudinaryImageUrl,
  EDUNEXUS_HERO_BANNER_DEFAULT_URL,
  EDUNEXUS_HERO_BANNER_PUBLIC_ID,
  EDUNEXUS_HERO_BANNER_SIZES,
  EDUNEXUS_HERO_BANNER_SRCSET,
  EDUNEXUS_HERO_BANNER_VERSION,
  EDUNEXUS_LOGO_128_URL,
  EDUNEXUS_LOGO_64_URL,
} from '../../../utils/cloudinary'
import { DEFAULT_HOME_HEADER_CONTENT } from './headerContent'
import type { HomeHeaderVisualContent } from './headerContent'

export interface HeaderHeroBannerProps {
  visual?: HomeHeaderVisualContent
}

const HERO_BANNER_WIDTHS = [320, 480, 640, 960] as const
const BADGE_POSITION_CLASSES = [
  'edunexus-hero-badge edunexus-hero-badge-tl',
  'edunexus-hero-badge edunexus-hero-badge-tr',
  'edunexus-hero-badge edunexus-hero-badge-bl',
  'edunexus-hero-badge edunexus-hero-badge-br',
] as const

const HERO_BADGE_ICONS: Readonly<Record<string, ReactElement>> = {
  logo: (
    <img
      src={EDUNEXUS_LOGO_64_URL}
      srcSet={`${EDUNEXUS_LOGO_64_URL} 64w, ${EDUNEXUS_LOGO_128_URL} 128w`}
      sizes="22px"
      alt=""
      width={22}
      height={22}
      decoding="async"
      crossOrigin="anonymous"
      className="edunexus-hero-badge-logo"
    />
  ),
  code: <CodeRounded fontSize="inherit" className="edunexus-hero-badge-icon-sky" />,
  learning: <AutoStoriesRounded fontSize="inherit" className="edunexus-hero-badge-icon-green" />,
  graph: <HubRounded fontSize="inherit" className="edunexus-hero-badge-icon-orange" />,
}

/**
 * Part 2 (Top-Right): Database-backed EduNexus Hero Banner stage surrounded by:
 * - EduNexus logo medallion, coding/learning/knowledge badges & floating technology orbs
 * - Knowledge network constellation SVG graphic & oklab gradient aura
 * - Platform slogan ribbon
 */
export const HeaderHeroBanner = memo(function HeaderHeroBanner({
  visual = DEFAULT_HOME_HEADER_CONTENT.visual,
}: HeaderHeroBannerProps) {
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
    <div className="edunexus-hero-visual-panel">
      <div className="edunexus-hero-stage-wrap">
        {/* Decorative Knowledge Network Graph SVG */}
        <svg
          className="edunexus-hero-network-svg"
          viewBox="0 0 360 360"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.32">
            <line x1="48" y1="54" x2="180" y2="180" strokeDasharray="4 5" />
            <line x1="312" y1="62" x2="180" y2="180" strokeDasharray="4 5" />
            <line x1="46" y1="298" x2="180" y2="180" strokeDasharray="4 5" />
            <line x1="314" y1="302" x2="180" y2="180" strokeDasharray="4 5" />
            <line x1="48" y1="54" x2="312" y2="62" strokeOpacity="0.18" />
            <line x1="46" y1="298" x2="314" y2="302" strokeOpacity="0.18" />
            <circle cx="180" cy="180" r="142" strokeDasharray="6 8" strokeOpacity="0.24" />
            <circle cx="180" cy="180" r="168" strokeDasharray="3 9" strokeOpacity="0.14" />
          </g>
          <circle cx="48" cy="54" r="4.5" fill="#38bdf8" />
          <circle cx="312" cy="62" r="4.5" fill="#34d399" />
          <circle cx="46" cy="298" r="4.5" fill="#fb7185" />
          <circle cx="314" cy="302" r="4.5" fill="#fb923c" />
          <circle cx="180" cy="38" r="3" fill="#a78bfa" />
          <circle cx="180" cy="322" r="3" fill="#22d3ee" />
        </svg>

        {/* Orbiting Brand, Learning, Coding & Knowledge Network Symbols */}
        {visual.badges.slice(0, 4).map((badge, index) => (
          <div key={badge.id} className={BADGE_POSITION_CLASSES[index]} aria-hidden="true">
            {HERO_BADGE_ICONS[badge.iconKey] ?? HERO_BADGE_ICONS.logo}
            <span className={badge.iconKey === 'code' ? 'edunexus-hero-code-chip' : undefined}>
              {badge.label}
            </span>
          </div>
        ))}

        {/* Floating Minimal Technology Accent Icons */}
        <span className="edunexus-hero-tech-orb edunexus-hero-tech-orb-left" aria-hidden="true">
          <TerminalRounded fontSize="inherit" />
        </span>
        <span className="edunexus-hero-tech-orb edunexus-hero-tech-orb-right" aria-hidden="true">
          <MemoryRounded fontSize="inherit" />
        </span>
        <span className="edunexus-hero-tech-orb edunexus-hero-tech-orb-top" aria-hidden="true">
          <SchoolRounded fontSize="inherit" />
        </span>

        {/* Central Frosted Glass Hero Emblem */}
        <figure className="edunexus-hero-banner-stage">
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
      </div>

      <p className="edunexus-hero-slogan">{visual.slogan}</p>
    </div>
  )
})

export default HeaderHeroBanner
