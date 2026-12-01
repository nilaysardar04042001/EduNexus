const CLOUDINARY_BASE_URL = 'https://res.cloudinary.com/dhfhh3ujq/image/upload'

export interface CloudinaryImageOptions {
  width: number
  height?: number
  format?: 'auto' | 'png' | 'webp' | 'avif'
  quality?: string
  crop?: 'limit' | 'fill' | 'fit' | 'scale'
  /** Optional leading Cloudinary transformation chain (e.g. pre-crop / gen-fill before resizing) */
  preTransform?: string
  version?: string
  extension?: string
}

function encodePublicId(publicId: string): string {
  return publicId
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/')
}

/**
 * Builds an optimized Cloudinary delivery URL using on-the-fly resizing and
 * automatic format/quality negotiation (AVIF/WebP/JXL via f_auto,q_auto).
 */
export function buildCloudinaryImageUrl(
  publicId: string,
  {
    width,
    height,
    format = 'auto',
    quality = 'auto',
    crop = 'limit',
    preTransform,
    version,
    extension = 'png',
  }: CloudinaryImageOptions,
): string {
  const transforms = [
    `f_${format}`,
    `q_${quality}`,
    `w_${width}`,
    height === undefined ? null : `h_${height}`,
    `c_${crop}`,
  ]
    .filter(Boolean)
    .join(',')

  const segments = [CLOUDINARY_BASE_URL]
  if (preTransform) {
    segments.push(preTransform)
  }
  segments.push(transforms)
  if (version) {
    segments.push(version)
  }
  segments.push(`${encodePublicId(publicId)}.${extension}`)

  return segments.join('/')
}

export const EDUNEXUS_LOGO_PUBLIC_ID = 'My Brand/EduNexus_iytdmk'
export const EDUNEXUS_LOGO_VERSION = 'v1795340729'

export const EDUNEXUS_LOGO_64_URL = buildCloudinaryImageUrl(EDUNEXUS_LOGO_PUBLIC_ID, {
  width: 64,
  height: 64,
  version: EDUNEXUS_LOGO_VERSION,
})

export const EDUNEXUS_LOGO_128_URL = buildCloudinaryImageUrl(EDUNEXUS_LOGO_PUBLIC_ID, {
  width: 128,
  height: 128,
  version: EDUNEXUS_LOGO_VERSION,
})

export const EDUNEXUS_HOME_HEADER_BG_PUBLIC_ID = 'home-page-header-background_lxt2ub'
export const EDUNEXUS_HOME_HEADER_BG_VERSION = 'v1796042243'
const HOME_HEADER_BG_WIDTHS = [640, 960, 1440, 1920] as const

export const EDUNEXUS_HOME_HEADER_BG_DEFAULT_URL = buildCloudinaryImageUrl(
  EDUNEXUS_HOME_HEADER_BG_PUBLIC_ID,
  {
    width: 1440,
    version: EDUNEXUS_HOME_HEADER_BG_VERSION,
    extension: 'jpg',
  },
)

export const EDUNEXUS_HOME_HEADER_BG_SRCSET = HOME_HEADER_BG_WIDTHS.map(
  (width) =>
    `${buildCloudinaryImageUrl(EDUNEXUS_HOME_HEADER_BG_PUBLIC_ID, {
      width,
      version: EDUNEXUS_HOME_HEADER_BG_VERSION,
      extension: 'jpg',
    })} ${width}w`,
).join(', ')

export const EDUNEXUS_HERO_BANNER_PUBLIC_ID = 'EduNexus_-_HeroBanner_zetlae'
export const EDUNEXUS_HERO_BANNER_VERSION = 'v1795341871'
const HERO_BANNER_WIDTHS = [320, 480, 640, 960] as const

export const EDUNEXUS_HERO_BANNER_DEFAULT_URL = buildCloudinaryImageUrl(
  EDUNEXUS_HERO_BANNER_PUBLIC_ID,
  {
    width: 640,
    version: EDUNEXUS_HERO_BANNER_VERSION,
    extension: 'png',
  },
)

export const EDUNEXUS_HERO_BANNER_SRCSET = HERO_BANNER_WIDTHS.map(
  (width) =>
    `${buildCloudinaryImageUrl(EDUNEXUS_HERO_BANNER_PUBLIC_ID, {
      width,
      version: EDUNEXUS_HERO_BANNER_VERSION,
      extension: 'png',
    })} ${width}w`,
).join(', ')

export const EDUNEXUS_HERO_BANNER_SIZES =
  '(min-width: 1024px) 21rem, (min-width: 768px) 17rem, 15rem'
