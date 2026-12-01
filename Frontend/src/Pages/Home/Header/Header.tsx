import { memo } from 'react'
import {
  EDUNEXUS_HOME_HEADER_BG_DEFAULT_URL,
  EDUNEXUS_HOME_HEADER_BG_SRCSET,
} from '../../../utils/cloudinary'

export const Header = memo(function HomeHeader() {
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
      </div>
      <div className="edunexus-home-header-content" />
    </header>
  )
})

export default Header
