import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import type { SxProps, Theme } from '@mui/material/styles'
import { memo } from 'react'
import type { MouseEvent } from 'react'
import { EDUNEXUS_LOGO_128_URL, EDUNEXUS_LOGO_64_URL } from '../../utils/cloudinary'

export interface NavbarBrandProps {
  onHomeClick: (event: MouseEvent<HTMLAnchorElement>) => void
}

const BRAND_BUTTON_SX: SxProps<Theme> = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 1.25,
  borderRadius: 2.5,
  px: 1,
  py: 0.5,
  textDecoration: 'none',
  color: 'text.primary',
  transition: 'background-color 160ms ease',
  '&:hover': {
    backgroundColor: 'action.hover',
  },
  '&:focus-visible': {
    outline: '2px solid',
    outlineColor: 'primary.main',
    outlineOffset: '2px',
  },
}

const BRAND_COPY_SX: SxProps<Theme> = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  lineHeight: 1.1,
}

const BRAND_TITLE_SX: SxProps<Theme> = {
  fontFamily: 'var(--edunexus-font-brand, "Outfit", system-ui, sans-serif)',
  fontWeight: 800,
  fontSize: '1.1rem',
  letterSpacing: '-0.02em',
  lineHeight: 1.15,
}

const BRAND_ACCENT_SX: SxProps<Theme> = {
  color: 'primary.main',
}

const BRAND_TAGLINE_SX: SxProps<Theme> = {
  display: { xs: 'none', sm: 'block' },
  fontFamily: 'var(--edunexus-font-ui, "Inter", system-ui, sans-serif)',
  fontSize: '0.66rem',
  fontWeight: 600,
  letterSpacing: '0.03em',
  color: 'text.secondary',
  mt: 0.15,
}

/**
 * Material UI Brand Home link with Cloudinary CDN logo tile and EduNexus wordmark.
 */
export const NavbarBrand = memo(function NavbarBrand({ onHomeClick }: NavbarBrandProps) {
  return (
    <ButtonBase
      component="a"
      href="#home"
      data-section="home"
      onClick={onHomeClick}
      aria-label="EduNexus — Go to Home page"
      sx={BRAND_BUTTON_SX}
    >
      <span className="edunexus-mui-brand-logo">
        <img
          src={EDUNEXUS_LOGO_64_URL}
          srcSet={`${EDUNEXUS_LOGO_64_URL} 64w, ${EDUNEXUS_LOGO_128_URL} 128w`}
          sizes="34px"
          alt=""
          width={34}
          height={34}
          decoding="async"
          crossOrigin="anonymous"
          className="edunexus-mui-brand-img"
        />
      </span>
      <Box sx={BRAND_COPY_SX}>
        <Typography component="span" sx={BRAND_TITLE_SX}>
          Edu
          <Box component="span" sx={BRAND_ACCENT_SX}>
            Nexus
          </Box>
        </Typography>
        <Typography component="span" sx={BRAND_TAGLINE_SX}>
          Learn • Practice • Create • Excel
        </Typography>
      </Box>
    </ButtonBase>
  )
})
