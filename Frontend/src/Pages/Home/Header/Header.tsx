import { memo } from 'react'
import type { NavSectionId } from '../../../components/Navbar/types'
import {
  EDUNEXUS_HOME_HEADER_BG_DEFAULT_URL,
  EDUNEXUS_HOME_HEADER_BG_SRCSET,
} from '../../../utils/cloudinary'
import { HeaderBrandIdentity } from './HeaderBrandIdentity'
import { HeaderDescription } from './HeaderDescription'
import { HeaderHeroBanner } from './HeaderHeroBanner'
import { HeaderHexParticles } from './HeaderHexParticles'
import { HeaderHighlights } from './HeaderHighlights'
import { HeaderPowerStrip } from './HeaderPowerStrip'
import './Header.css'

export interface HeaderProps {
  onNavigate?: (section: NavSectionId) => void
}

/**
 * Full-width Home Page Header organized into 4 responsive CSS Grid quadrants + power ribbon:
 * - Part 1 (`top-left`): Brand Identity, taglines, 6-phrase typewriter & metadata
 * - Part 2 (`top-right`): Hero Banner surrounded by logo, knowledge network & tech symbols
 * - Part 3 (`bottom-left`): About EduNexus, 6 numbered value pillars & 4 CTA buttons
 * - Part 4 (`bottom-right`): 8 Platform Features & Highlights cards (2x4 / 4x2 grid)
 * - Base ribbon: Mission, Vision, Core Values, Audience & Technology Focus
 */
export const Header = memo(function HomeHeader({ onNavigate }: HeaderProps) {
  return (
    <header id="home-header" className="edunexus-home-header">
      <div className="edunexus-home-header-media" aria-hidden="true">
        <img
          src={EDUNEXUS_HOME_HEADER_BG_DEFAULT_URL}
          srcSet={EDUNEXUS_HOME_HEADER_BG_SRCSET}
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
            <HeaderBrandIdentity />
          </div>
          <div className="edunexus-header-part edunexus-header-part-tr" data-header-part="top-right">
            <HeaderHeroBanner />
          </div>
          <div
            className="edunexus-header-part edunexus-header-part-bl"
            data-header-part="bottom-left"
          >
            <HeaderDescription onNavigate={onNavigate} />
          </div>
          <div
            className="edunexus-header-part edunexus-header-part-br"
            data-header-part="bottom-right"
          >
            <HeaderHighlights />
          </div>
          <div className="edunexus-header-power-row" data-header-part="power-strip">
            <HeaderPowerStrip />
          </div>
        </div>
      </div>
    </header>
  )
})

export default Header
