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

const HERO_BADGE_ICONS: Readonly<Record<string, ReactElement>> = {
  logo: (
    <img
      src={EDUNEXUS_LOGO_64_URL}
      srcSet={`${EDUNEXUS_LOGO_64_URL} 64w, ${EDUNEXUS_LOGO_128_URL} 128w`}
      sizes="20px"
      alt=""
      width={20}
      height={20}
      decoding="async"
      crossOrigin="anonymous"
      className="edunexus-hero-badge-logo"
    />
  ),
  code: <CodeRounded fontSize="inherit" />,
  learning: <AutoStoriesRounded fontSize="inherit" />,
  graph: <HubRounded fontSize="inherit" />,
}

const HERO_BADGE_CAPTIONS: Readonly<Record<string, string>> = {
  logo: 'Unified Core',
  code: 'Build & Run',
  learning: 'Courses & Docs',
  graph: 'Connected Skills',
}

const TECH_SYMBOLS = [
  { id: 'cli', label: 'Code', icon: <TerminalRounded fontSize="inherit" aria-hidden="true" /> },
  { id: 'cs', label: 'CS Core', icon: <MemoryRounded fontSize="inherit" aria-hidden="true" /> },
  { id: 'edu', label: 'Learn', icon: <SchoolRounded fontSize="inherit" aria-hidden="true" /> },
  { id: 'net', label: 'Graph', icon: <HubRounded fontSize="inherit" aria-hidden="true" /> },
] as const

/**
 * Part 2 (Top-Right): Enhanced EduNexus Visual Studio Showcase:
 * - Compact brand lockup bar with EduNexus logo & ecosystem indicator
 * - Frosted glass Hero Banner emblem framed by a precision SVG knowledge network & tech orbs
 * - Structured side telemetry rail displaying database-backed ecosystem badges & tech symbols
 * - Flanked platform slogan footer ribbon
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
      {/* Compact Studio Panel Top Bar */}
      <div className="edunexus-hero-panel-bar" aria-hidden="true">
        <span className="edunexus-hero-panel-brand">
          <img
            src={EDUNEXUS_LOGO_64_URL}
            srcSet={`${EDUNEXUS_LOGO_64_URL} 64w, ${EDUNEXUS_LOGO_128_URL} 128w`}
            sizes="20px"
            alt=""
            width={20}
            height={20}
            decoding="async"
            crossOrigin="anonymous"
            className="edunexus-hero-panel-logo"
          />
          <span>EduNexus Ecosystem</span>
        </span>
        <span className="edunexus-hero-panel-pill">
          <span className="edunexus-brand-eyebrow-dot" />
          <span>Learn • Code • Build</span>
        </span>
      </div>

      {/* Main 2-Zone Editorial + Orbital Showcase */}
      <div className="edunexus-hero-showcase-body">
        <div className="edunexus-hero-stage-wrap">
          {/* Precision Knowledge Network & Orbit Constellation SVG */}
          <svg
            className="edunexus-hero-network-svg"
            viewBox="0 0 320 320"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.32">
              <circle cx="160" cy="160" r="126" strokeDasharray="5 7" strokeOpacity="0.28" />
              <circle cx="160" cy="160" r="149" strokeDasharray="2 8" strokeOpacity="0.18" />
              <line x1="34" y1="42" x2="160" y2="160" strokeDasharray="3 5" />
              <line x1="286" y1="42" x2="160" y2="160" strokeDasharray="3 5" />
              <line x1="34" y1="278" x2="160" y2="160" strokeDasharray="3 5" />
              <line x1="286" y1="278" x2="160" y2="160" strokeDasharray="3 5" />
              {/* Architectural corner framing ticks */}
              <path d="M18 36V18H36" strokeOpacity="0.45" />
              <path d="M284 18H302V36" strokeOpacity="0.45" />
              <path d="M18 284V302H36" strokeOpacity="0.45" />
              <path d="M284 302H302V284" strokeOpacity="0.45" />
            </g>
            <circle cx="34" cy="42" r="4" fill="#38bdf8" />
            <circle cx="286" cy="42" r="4" fill="#34d399" />
            <circle cx="34" cy="278" r="4" fill="#fb7185" />
            <circle cx="286" cy="278" r="4" fill="#fb923c" />
            <circle cx="160" cy="34" r="3" fill="#a78bfa" />
            <circle cx="160" cy="286" r="3" fill="#22d3ee" />
          </svg>

          {/* Compact Perimeter Floating Tech Orbs */}
          <span className="edunexus-hero-tech-orb edunexus-hero-tech-orb-tl" aria-hidden="true">
            <TerminalRounded fontSize="inherit" />
          </span>
          <span className="edunexus-hero-tech-orb edunexus-hero-tech-orb-tr" aria-hidden="true">
            <MemoryRounded fontSize="inherit" />
          </span>
          <span className="edunexus-hero-tech-orb edunexus-hero-tech-orb-bl" aria-hidden="true">
            <SchoolRounded fontSize="inherit" />
          </span>
          <span className="edunexus-hero-tech-orb edunexus-hero-tech-orb-br" aria-hidden="true">
            <CodeRounded fontSize="inherit" />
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

        {/* Structured Ecosystem Nodes & Tech Symbols Rail */}
        <div className="edunexus-hero-rail" aria-hidden="true">
          <ul className="edunexus-hero-node-list">
            {visual.badges.slice(0, 4).map((badge) => (
              <li
                key={badge.id}
                className="edunexus-hero-node-card"
                data-accent={badge.accentKey}
              >
                <span className="edunexus-hero-node-icon">
                  {HERO_BADGE_ICONS[badge.iconKey] ?? HERO_BADGE_ICONS.logo}
                </span>
                <span className="edunexus-hero-node-copy">
                  <span className="edunexus-hero-node-title">{badge.label}</span>
                  <span className="edunexus-hero-node-sub">
                    {HERO_BADGE_CAPTIONS[badge.iconKey] ?? 'Platform Pillar'}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <div className="edunexus-hero-tech-strip">
            {TECH_SYMBOLS.map((sym) => (
              <span key={sym.id} className="edunexus-hero-tech-chip">
                {sym.icon}
                <span>{sym.label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Flanked Platform Slogan Footer Ribbon */}
      <div className="edunexus-hero-slogan-bar">
        <span className="edunexus-hero-slogan-line" aria-hidden="true" />
        <p className="edunexus-hero-slogan">{visual.slogan}</p>
        <span className="edunexus-hero-slogan-line" aria-hidden="true" />
      </div>
    </div>
  )
})

export default HeaderHeroBanner
