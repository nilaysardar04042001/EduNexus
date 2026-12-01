import AutoStoriesRounded from '@mui/icons-material/AutoStoriesRounded'
import CodeRounded from '@mui/icons-material/CodeRounded'
import HubRounded from '@mui/icons-material/HubRounded'
import MemoryRounded from '@mui/icons-material/MemoryRounded'
import SchoolRounded from '@mui/icons-material/SchoolRounded'
import TerminalRounded from '@mui/icons-material/TerminalRounded'
import { memo } from 'react'
import {
  EDUNEXUS_HERO_BANNER_DEFAULT_URL,
  EDUNEXUS_HERO_BANNER_SIZES,
  EDUNEXUS_HERO_BANNER_SRCSET,
  EDUNEXUS_LOGO_128_URL,
  EDUNEXUS_LOGO_64_URL,
} from '../../../utils/cloudinary'

/**
 * Part 2 (Top-Right): Modern EduNexus Hero Banner stage surrounded by:
 * - EduNexus logo medallion
 * - Knowledge network constellation SVG graphic
 * - Digital learning symbols, programming/coding badges & floating technology icons
 * - Light effects, oklab gradient aura, and platform slogan ribbon
 */
export const HeaderHeroBanner = memo(function HeaderHeroBanner() {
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
        <div className="edunexus-hero-badge edunexus-hero-badge-tl" aria-hidden="true">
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
          <span>EduNexus</span>
        </div>

        <div className="edunexus-hero-badge edunexus-hero-badge-tr" aria-hidden="true">
          <CodeRounded fontSize="inherit" className="edunexus-hero-badge-icon-sky" />
          <span className="edunexus-hero-code-chip">Code &amp; Dev</span>
        </div>

        <div className="edunexus-hero-badge edunexus-hero-badge-bl" aria-hidden="true">
          <AutoStoriesRounded fontSize="inherit" className="edunexus-hero-badge-icon-green" />
          <span>Digital Learning</span>
        </div>

        <div className="edunexus-hero-badge edunexus-hero-badge-br" aria-hidden="true">
          <HubRounded fontSize="inherit" className="edunexus-hero-badge-icon-orange" />
          <span>Knowledge Graph</span>
        </div>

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
              src={EDUNEXUS_HERO_BANNER_DEFAULT_URL}
              srcSet={EDUNEXUS_HERO_BANNER_SRCSET}
              sizes={EDUNEXUS_HERO_BANNER_SIZES}
              alt="EduNexus Hero Banner"
              width={640}
              height={640}
              decoding="async"
              crossOrigin="anonymous"
              className="edunexus-hero-banner-img"
            />
          </div>
        </figure>
      </div>

      <p className="edunexus-hero-slogan">One Platform. Endless Possibilities.</p>
    </div>
  )
})

export default HeaderHeroBanner
