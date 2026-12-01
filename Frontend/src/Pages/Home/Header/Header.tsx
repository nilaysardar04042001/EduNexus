import { memo, useMemo } from 'react'
import type { NavSectionId } from '../../../components/Navbar/types'
import {
  buildCloudinaryImageUrl,
  EDUNEXUS_HOME_HEADER_BG_DEFAULT_URL,
  EDUNEXUS_HOME_HEADER_BG_PUBLIC_ID,
  EDUNEXUS_HOME_HEADER_BG_SRCSET,
  EDUNEXUS_HOME_HEADER_BG_VERSION,
} from '../../../utils/cloudinary'
import { HeaderBrandIdentity } from './HeaderBrandIdentity'
import { HeaderDescription } from './HeaderDescription'
import { HeaderHeroBanner } from './HeaderHeroBanner'
import { HeaderHexParticles } from './HeaderHexParticles'
import { HeaderHighlights } from './HeaderHighlights'
import { HeaderPowerStrip } from './HeaderPowerStrip'
import { useHomeHeaderContent } from './useHomeHeaderContent'
import './Header.css'

export interface HeaderProps {
  onNavigate?: (section: NavSectionId) => void
}

const HEADER_BG_WIDTHS = [640, 960, 1440, 1920] as const

/**
 * Database-backed 4-part Home Page Header + Power Ribbon:
 * - Renders immediately with zero-CLS fallback snapshot and hydrates live from GET /api/header.
 * - Part 1 (`top-left`): Brand Identity, taglines, 6-phrase typewriter & metadata
 * - Part 2 (`top-right`): Hero Banner surrounded by logo, knowledge network & tech symbols
 * - Part 3 (`bottom-left`): About EduNexus, 6 numbered value pillars & 4 CTA buttons
 * - Part 4 (`bottom-right`): 8 Platform Features & Highlights cards (2x4 grid)
 * - Base ribbon: Mission, Vision, Core Values, Audience & Technology Focus
 */
export const Header = memo(function HomeHeader({ onNavigate }: HeaderProps) {
  const { content, source } = useHomeHeaderContent()

  const { bgSrc, bgSrcSet } = useMemo(() => {
    const { publicId, version, extension } = content.visual.bgMedia
    if (
      publicId === EDUNEXUS_HOME_HEADER_BG_PUBLIC_ID &&
      version === EDUNEXUS_HOME_HEADER_BG_VERSION &&
      extension === 'jpg'
    ) {
      return {
        bgSrc: EDUNEXUS_HOME_HEADER_BG_DEFAULT_URL,
        bgSrcSet: EDUNEXUS_HOME_HEADER_BG_SRCSET,
      }
    }
    return {
      bgSrc: buildCloudinaryImageUrl(publicId, { width: 1440, version, extension }),
      bgSrcSet: HEADER_BG_WIDTHS.map(
        (width) => `${buildCloudinaryImageUrl(publicId, { width, version, extension })} ${width}w`,
      ).join(', '),
    }
  }, [content.visual.bgMedia])

  return (
    <header id="home-header" className="edunexus-home-header" data-content-source={source}>
      <div className="edunexus-home-header-media" aria-hidden="true">
        <img
          src={bgSrc}
          srcSet={bgSrcSet}
          sizes="100vw"
          alt=""
          decoding="async"
          fetchPriority="high"
          crossOrigin="anonymous"
          className="edunexus-home-header-bg-img"
        />
        <div className="edunexus-home-header-mix" />
        <HeaderHexParticles />
      </div>

      <div className="edunexus-home-header-content">
        <div className="edunexus-home-header-grid">
          <div className="edunexus-header-part edunexus-header-part-tl" data-header-part="top-left">
            <HeaderBrandIdentity brand={content.brand} />
          </div>
          <div className="edunexus-header-part edunexus-header-part-tr" data-header-part="top-right">
            <HeaderHeroBanner visual={content.visual} />
          </div>
          <div
            className="edunexus-header-part edunexus-header-part-bl"
            data-header-part="bottom-left"
          >
            <HeaderDescription about={content.about} onNavigate={onNavigate} />
          </div>
          <div
            className="edunexus-header-part edunexus-header-part-br"
            data-header-part="bottom-right"
          >
            <HeaderHighlights highlights={content.highlights} />
          </div>
          <div className="edunexus-header-power-row" data-header-part="power-strip">
            <HeaderPowerStrip items={content.powerStrip} />
          </div>
        </div>
      </div>
    </header>
  )
})

export default Header
