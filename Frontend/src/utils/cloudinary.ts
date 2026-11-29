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

export const EDUNEXUS_HEADER_BANNER_PUBLIC_ID = 'EduNexus_Neon_Learning_Banner_yck9sn'
export const EDUNEXUS_HEADER_BANNER_VERSION = 'v1795350388'

// Standard (<1920px): full 3:1 banner (2172x724) matching hero height cleanly across mobile, tablet, laptop & desktop
export const EDUNEXUS_HEADER_BANNER_MOBILE_WIDTH = 2172
export const EDUNEXUS_HEADER_BANNER_MOBILE_HEIGHT = 724
const HEADER_BANNER_STANDARD_WIDTHS = [640, 960, 1440, 2172] as const

export const EDUNEXUS_HEADER_BANNER_MOBILE_DEFAULT_URL = buildCloudinaryImageUrl(
  EDUNEXUS_HEADER_BANNER_PUBLIC_ID,
  {
    width: 1440,
    version: EDUNEXUS_HEADER_BANNER_VERSION,
  },
)

export const EDUNEXUS_HEADER_BANNER_MOBILE_SRCSET = HEADER_BANNER_STANDARD_WIDTHS.map(
  (width) =>
    `${buildCloudinaryImageUrl(EDUNEXUS_HEADER_BANNER_PUBLIC_ID, {
      width,
      version: EDUNEXUS_HEADER_BANNER_VERSION,
    })} ${width}w`,
).join(', ')

export const EDUNEXUS_HEADER_BANNER_MOBILE_SIZES =
  '(min-width: 1024px) calc(100vw - 1.75rem), (min-width: 640px) calc(100vw - 1.25rem), calc(100vw - 1rem)'

// Ultrawide (1920px+): clean 4.68:1 pre-cropped band (2172x464, y=58) for wide panoramic displays
export const EDUNEXUS_HEADER_BANNER_TABLET_WIDTH = 2172
export const EDUNEXUS_HEADER_BANNER_TABLET_HEIGHT = 464
const HEADER_BANNER_TABLET_CROP = 'c_crop,w_2172,h_464,x_0,y_58'
const HEADER_BANNER_TABLET_WIDTHS = [1440, 2172] as const

export const EDUNEXUS_HEADER_BANNER_TABLET_SRCSET = HEADER_BANNER_TABLET_WIDTHS.map(
  (width) =>
    `${buildCloudinaryImageUrl(EDUNEXUS_HEADER_BANNER_PUBLIC_ID, {
      width,
      preTransform: HEADER_BANNER_TABLET_CROP,
      version: EDUNEXUS_HEADER_BANNER_VERSION,
    })} ${width}w`,
).join(', ')

export const EDUNEXUS_HEADER_BANNER_TABLET_SIZES = 'calc(100vw - 1.75rem)'

// Header Slide 1 square emblem from Cloudinary EduNexus/Images folder (1254x1254 1:1 PNG)
export const EDUNEXUS_SLIDE1_IMAGE_PUBLIC_ID = 'EduNexus_-_HeroBanner_zetlae'
export const EDUNEXUS_SLIDE1_IMAGE_VERSION = 'v1795341871'

// Header Slide 4 futuristic coding workspace visual (16:9 landscape JPG on Cloudinary)
export const EDUNEXUS_SLIDE4_IMAGE_PUBLIC_ID =
  'GE_ocBxAc8RG6_GxOSOFQOoMFuKXULnVHydO1aok3lfqO2YOX6HNs8LP5fV0IhA5aRHf8t6acEH6007otVegUvBP0M9NfUeQZLW27Sz0Fo7opNBQ_uJFG8rUW7eIEF72EerYbnxQLPB6M5qfG-npgg-RKzUXMuUqmxTJsQscw3MmYUtiUrDdBFl32jZdb_JD_x8ehfg'
export const EDUNEXUS_SLIDE4_IMAGE_VERSION = 'v1795404362'
