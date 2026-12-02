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
import { useHomeHeaderContent } from './useHomeHeaderContent'
import './Header.css'

export interface HeaderProps {
  onNavigate?: (section: NavSectionId) => void
}

const HEADER_BG_WIDTHS = [640, 960, 1440, 1920] as const

/**
 * Production-ready, compact database-backed Home Page Header:
 * - Renders immediately with zero-CLS fallback snapshot and hydrates live from GET /api/header.
 * - Tier 1 (`hero-stage`): Unified 2-column hero pairing Brand Identity, live Typewriter,
 *   3 above-the-fold Primary CTAs & 3 inline value checkpoints with the floating Hero Emblem.
 * - Tier 2 (`capabilities-dock`): Full-width compact 4×2 interactive quick-launch module cards.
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
        <div className="edunexus-home-header-shell">
          <div className="edunexus-hero-stage-card" data-header-part="hero-stage">
            <div className="edunexus-hero-lead-col" data-header-part="top-left">
              <HeaderBrandIdentity brand={content.brand} />
              <HeaderDescription about={content.about} onNavigate={onNavigate} />
            </div>
            <div className="edunexus-hero-visual-col" data-header-part="top-right">
              <HeaderHeroBanner visual={content.visual} />
            </div>
          </div>

          <div className="edunexus-hero-dock" data-header-part="capabilities-dock">
            <HeaderHighlights
              highlights={content.highlights}
              metadata={content.brand.metadata}
              onNavigate={onNavigate}
            />
          </div>
        </div>
      </div>
    </header>
  )
})

export default Header
