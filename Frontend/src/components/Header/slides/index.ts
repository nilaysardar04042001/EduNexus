import { HeaderSlide1 } from './HeaderSlide1'
import { HeaderSlide2 } from './HeaderSlide2'
import { HeaderSlide3 } from './HeaderSlide3'
import { HeaderSlide4 } from './HeaderSlide4'
import { HeaderSlide5 } from './HeaderSlide5'
import type { HeaderSlideComponent, HeaderSlideItem } from './types'

export { DEFAULT_SLIDES_DATA_MAP } from './defaultSlidesData'
export { HeaderSlideContent } from './HeaderSlideContent'
export type { HeaderSlideContentProps } from './HeaderSlideContent'
export { HeaderSlideFrame } from './HeaderSlideFrame'
export type { HeaderSlideFrameProps } from './HeaderSlideFrame'
export { HeaderSlide1 } from './HeaderSlide1'
export type { HeaderSlide1Props } from './HeaderSlide1'
export { HeaderSlide2 } from './HeaderSlide2'
export type { HeaderSlide2Props } from './HeaderSlide2'
export { HeaderSlide3 } from './HeaderSlide3'
export type { HeaderSlide3Props } from './HeaderSlide3'
export { HeaderSlide4 } from './HeaderSlide4'
export type { HeaderSlide4Props } from './HeaderSlide4'
export { HeaderSlide5 } from './HeaderSlide5'
export type { HeaderSlide5Props } from './HeaderSlide5'
export { SlideIcon } from './slideIcons'
export type { SlideIconProps } from './slideIcons'
export type {
  HeaderSlideAccentKey,
  HeaderSlideCardData,
  HeaderSlideComponent,
  HeaderSlideCtaData,
  HeaderSlideData,
  HeaderSlideItem,
  HeaderSlideMediaData,
  HeaderSlideProps,
  HeaderSlideThemeKey,
} from './types'

export const SLIDE_COMPONENT_BY_ID: Readonly<Record<string, HeaderSlideComponent>> = {
  'slide-1': HeaderSlide1,
  'slide-2': HeaderSlide2,
  'slide-3': HeaderSlide3,
  'slide-4': HeaderSlide4,
  'slide-5': HeaderSlide5,
}

export const DEFAULT_HEADER_SLIDES: readonly HeaderSlideItem[] = [
  { id: 'slide-1', Component: HeaderSlide1 },
  { id: 'slide-2', Component: HeaderSlide2 },
  { id: 'slide-3', Component: HeaderSlide3 },
  { id: 'slide-4', Component: HeaderSlide4 },
  { id: 'slide-5', Component: HeaderSlide5 },
]
