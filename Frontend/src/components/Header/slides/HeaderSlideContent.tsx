import { memo, useCallback, useMemo, useState } from 'react'
import type { MouseEvent, MouseEventHandler, ReactNode } from 'react'
import { buildCloudinaryImageUrl } from '../../../utils/cloudinary'
import { HeaderSlideFrame } from './HeaderSlideFrame'
import { SlideIcon } from './slideIcons'
import type { HeaderSlideData, HeaderSlideMediaData } from './types'
import './HeaderSlideContent.css'

type SlidePanelKey = 'cards' | 'points'

export interface HeaderSlideContentProps {
  data: HeaderSlideData
  index: number
  total: number
  isActive: boolean
  /** Render the slide's main heading as <h1> on Slide 1 and <h2> on Slides 2-5 */
  isPrimaryHero?: boolean
  ariaLabel?: string
  className?: string
  children?: ReactNode
  primaryCtaHref?: string
  secondaryCtaHref?: string
  onPrimaryCtaClick?: MouseEventHandler<HTMLAnchorElement>
  onSecondaryCtaClick?: MouseEventHandler<HTMLAnchorElement>
  imageSrcOverride?: string
  imageSrcSetOverride?: string
  imageSizesOverride?: string
  imageAltOverride?: string
}

interface ResolvedMediaAttrs {
  src: string
  srcSet?: string
  sizes: string
  width: number
  height: number
  alt: string
  aspect: 'square' | 'wide'
}

function buildResponsiveMedia(media: HeaderSlideMediaData): ResolvedMediaAttrs {
  const isWide = media.aspect === 'wide'
  const widths = isWide ? ([320, 480, 640] as const) : ([256, 384, 512] as const)
  const defaultWidth = isWide ? 480 : 384
  const defaultHeight = isWide ? 270 : 384
  const extension = media.extension || 'png'

  const src = buildCloudinaryImageUrl(media.publicId, {
    width: defaultWidth,
    height: defaultHeight,
    crop: 'fill',
    version: media.version,
    extension,
  })

  const srcSet = widths
    .map(
      (w) =>
        `${buildCloudinaryImageUrl(media.publicId, {
          width: w,
          height: isWide ? Math.round((w * 9) / 16) : w,
          crop: 'fill',
          version: media.version,
          extension,
        })} ${w}w`,
    )
    .join(', ')

  return {
    src,
    srcSet,
    sizes: isWide
      ? '(min-width: 1280px) 200px, (min-width: 768px) 176px, 120px'
      : '(min-width: 1280px) 104px, (min-width: 768px) 96px, 76px',
    width: isWide ? 640 : 384,
    height: isWide ? 360 : 384,
    alt: media.alt,
    aspect: media.aspect,
  }
}

/**
 * Unified, lightweight slide presenter powering HeaderSlide1-HeaderSlide5.
 * Renders DB-backed or default slide payloads with zero duplicated CSS/JSX across slides.
 */
export const HeaderSlideContent = memo(function HeaderSlideContent({
  data,
  index,
  total,
  isActive,
  isPrimaryHero = false,
  ariaLabel,
  className,
  children,
  primaryCtaHref,
  secondaryCtaHref,
  onPrimaryCtaClick,
  onSecondaryCtaClick,
  imageSrcOverride,
  imageSrcSetOverride,
  imageSizesOverride,
  imageAltOverride,
}: HeaderSlideContentProps) {
  const [activePanel, setActivePanel] = useState<SlidePanelKey>('cards')

  const handlePanelSelect = useCallback((event: MouseEvent<HTMLButtonElement>) => {
    const nextPanel = event.currentTarget.dataset.panel
    if (nextPanel === 'cards' || nextPanel === 'points') {
      setActivePanel(nextPanel)
    }
  }, [])

  const resolvedMedia = useMemo<ResolvedMediaAttrs | null>(() => {
    if (imageSrcOverride) {
      const aspect = data.media?.aspect ?? 'square'
      return {
        src: imageSrcOverride,
        srcSet: imageSrcSetOverride,
        sizes:
          imageSizesOverride ??
          (aspect === 'wide'
            ? '(min-width: 1280px) 200px, (min-width: 768px) 176px, 120px'
            : '(min-width: 1280px) 104px, (min-width: 768px) 96px, 76px'),
        width: aspect === 'wide' ? 640 : 384,
        height: aspect === 'wide' ? 360 : 384,
        alt: imageAltOverride ?? data.media?.alt ?? data.headingHighlight,
        aspect,
      }
    }

    if (!data.media) return null
    const built = buildResponsiveMedia(data.media)
    return {
      ...built,
      ...(imageSrcSetOverride === undefined ? {} : { srcSet: imageSrcSetOverride }),
      ...(imageSizesOverride === undefined ? {} : { sizes: imageSizesOverride }),
      ...(imageAltOverride === undefined ? {} : { alt: imageAltOverride }),
    }
  }, [data.headingHighlight, data.media, imageAltOverride, imageSizesOverride, imageSrcOverride, imageSrcSetOverride])

  const cardGridLayout = data.cards.length <= 4 ? '4' : '6'
  const showLeadingPrimaryIcon = data.primaryCta.iconKey !== 'arrow-right'

  const headerBlock = (
    <div className="edunexus-slide-header">
      <p className="edunexus-slide-eyebrow">
        <span className="edunexus-slide-eyebrow-dot" aria-hidden="true" />
        <span>{data.eyebrow}</span>
      </p>
      {isPrimaryHero ? (
        <h1 className="edunexus-slide-heading">
          {data.headingPrefix}
          <span className="edunexus-slide-brand">{data.headingHighlight}</span>
        </h1>
      ) : (
        <h2 className="edunexus-slide-heading">
          {data.headingPrefix}
          <span className="edunexus-slide-brand">{data.headingHighlight}</span>
        </h2>
      )}
      <p className="edunexus-slide-subheading">{data.subheading}</p>
    </div>
  )

  const descBlock = <p className="edunexus-slide-desc">{data.description}</p>

  return (
    <HeaderSlideFrame
      slideId={data.id}
      themeKey={data.themeKey}
      index={index}
      total={total}
      isActive={isActive}
      variant={data.variant}
      ariaLabel={ariaLabel}
      className={className}
    >
      <div className="edunexus-slide-surface">
        <div
          className="edunexus-slide-grid"
          data-has-media={resolvedMedia ? 'true' : 'false'}
        >
          {resolvedMedia ? (
            <>
              {headerBlock}
              {descBlock}
              <div className="edunexus-slide-media" data-aspect={resolvedMedia.aspect}>
                <img
                  src={resolvedMedia.src}
                  srcSet={resolvedMedia.srcSet}
                  sizes={resolvedMedia.sizes}
                  alt={resolvedMedia.alt}
                  width={resolvedMedia.width}
                  height={resolvedMedia.height}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  fetchPriority={index === 0 ? undefined : 'low'}
                  decoding="async"
                  crossOrigin="anonymous"
                  className="edunexus-slide-img"
                />
              </div>
            </>
          ) : (
            <div className="edunexus-slide-top">
              {headerBlock}
              {descBlock}
            </div>
          )}

          <div className="edunexus-slide-panels-wrap">
            <div
              // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- non-form segmented panel toggle inside slide
              role="group"
              className="edunexus-slide-panel-switch"
              aria-label={`${data.eyebrow} views`}
            >
              <button
                type="button"
                data-panel="cards"
                aria-pressed={activePanel === 'cards'}
                onClick={handlePanelSelect}
                className="edunexus-slide-switch-btn"
              >
                {data.cardsTabLabel}
              </button>
              <button
                type="button"
                data-panel="points"
                aria-pressed={activePanel === 'points'}
                onClick={handlePanelSelect}
                className="edunexus-slide-switch-btn"
              >
                {data.pointsTabLabel}
              </button>
            </div>

            <div
              className="edunexus-slide-panels"
              data-active-panel={activePanel}
              data-card-grid={cardGridLayout}
            >
              <div className="edunexus-slide-panel edunexus-slide-cards-panel">
                {isPrimaryHero ? (
                  <h2 className="edunexus-slide-section-title">{data.cardsSectionTitle}</h2>
                ) : (
                  <h3 className="edunexus-slide-section-title">{data.cardsSectionTitle}</h3>
                )}
                <ul className="edunexus-slide-cards" data-card-grid={cardGridLayout}>
                  {data.cards.map((card) => (
                    <li
                      key={card.id}
                      className="edunexus-slide-card"
                      data-accent={card.accentKey}
                    >
                      <span className="edunexus-slide-card-icon" aria-hidden="true">
                        <SlideIcon iconKey={card.iconKey} />
                      </span>
                      <div className="edunexus-slide-card-body">
                        <div className="edunexus-slide-card-head">
                          {isPrimaryHero ? (
                            <h3 className="edunexus-slide-card-title">{card.title}</h3>
                          ) : (
                            <h4 className="edunexus-slide-card-title">{card.title}</h4>
                          )}
                          {card.tag ? (
                            <span className="edunexus-slide-card-tag">{card.tag}</span>
                          ) : null}
                        </div>
                        <p className="edunexus-slide-card-desc">{card.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="edunexus-slide-panel edunexus-slide-points-panel">
                {isPrimaryHero ? (
                  <h2 className="edunexus-slide-section-title">{data.pointsSectionTitle}</h2>
                ) : (
                  <h3 className="edunexus-slide-section-title">{data.pointsSectionTitle}</h3>
                )}
                <ul className="edunexus-slide-points-list">
                  {data.points.map((point) => (
                    <li key={point} className="edunexus-slide-points-item">
                      <span className="edunexus-slide-points-icon" aria-hidden="true">
                        <SlideIcon
                          iconKey="circle-check"
                          className="edunexus-slide-check-svg"
                        />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="edunexus-slide-footer">
            <div className="edunexus-slide-closing">
              <p className="edunexus-slide-closing-lead">{data.closingLead}</p>
              <p className="edunexus-slide-motto">
                <strong className="edunexus-slide-motto-brand">{data.mottoBrand}</strong>
                <span aria-hidden="true"> — </span>
                <span className="edunexus-slide-motto-tagline">{data.mottoTagline}</span>
              </p>
            </div>

            <div className="edunexus-slide-actions">
              <a
                href={primaryCtaHref ?? data.primaryCta.href}
                onClick={onPrimaryCtaClick}
                className="edunexus-slide-cta edunexus-slide-cta-primary"
              >
                {showLeadingPrimaryIcon ? <SlideIcon iconKey={data.primaryCta.iconKey} /> : null}
                <span>{data.primaryCta.label}</span>
                <SlideIcon iconKey="arrow-right" />
              </a>
              <a
                href={secondaryCtaHref ?? data.secondaryCta.href}
                onClick={onSecondaryCtaClick}
                className="edunexus-slide-cta edunexus-slide-cta-secondary"
              >
                <SlideIcon iconKey={data.secondaryCta.iconKey} />
                <span>{data.secondaryCta.label}</span>
              </a>
            </div>
          </div>

          {children ? <div className="edunexus-slide-extra">{children}</div> : null}
        </div>
      </div>
    </HeaderSlideFrame>
  )
})

export default HeaderSlideContent
