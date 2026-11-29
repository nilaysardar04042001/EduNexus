import { faArrowRight } from '@fortawesome/free-solid-svg-icons/faArrowRight'
import { memo } from 'react'
import type { ReactNode } from 'react'
import { DEFAULT_HEADER_CARD_SECTIONS } from './headerCardsData'
import type { HeaderCardIconDef, HeaderCardSection } from './headerCardsData'
import './HeaderCards.css'

function HubIcon({
  icon,
  className = 'edunexus-hub-svg',
}: {
  icon: HeaderCardIconDef
  className?: string
}) {
  const [width, height, , , svgPathData] = icon.icon
  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false" className={className}>
      {Array.isArray(svgPathData) ? (
        svgPathData.map((d) => <path key={d} fill="currentColor" d={d} />)
      ) : (
        <path fill="currentColor" d={svgPathData} />
      )}
    </svg>
  )
}

export interface HeaderCardsProps {
  /** Optional custom logical sections overriding the default 4-section EduNexus card organization */
  sections?: readonly HeaderCardSection[]
  /** Optional legacy custom slot for a 3-column override */
  left?: ReactNode
  /** Optional legacy custom slot for a 3-column override */
  middle?: ReactNode
  /** Optional legacy custom slot for a 3-column override */
  right?: ReactNode
  /** Optional extra classes on the outer cards section */
  className?: string
}

const LEGACY_CARD_CLASS_NAME =
  'flex h-full min-h-40 min-w-0 flex-col rounded-xl border border-white/85 bg-white/92 p-4 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.2)] ring-1 ring-inset ring-white contain-[layout_style_paint] sm:min-h-48 sm:rounded-2xl sm:p-5 dark:border-white/15 dark:bg-slate-900/90 dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.75)] dark:ring-white/10'

/**
 * Organized 4-section platform hub grid rendered below the HeaderImage banner:
 * Learning, Practice, Development, and Tracking & Community — each grouping its 2 dedicated cards
 * inside the signature sky -> light green -> yellow ochre -> light red -> sky gradient parent.
 */
export const HeaderCards = memo(function HeaderCards({
  sections = DEFAULT_HEADER_CARD_SECTIONS,
  left,
  middle,
  right,
  className = '',
}: HeaderCardsProps) {
  const hasLegacySlots = left !== undefined || middle !== undefined || right !== undefined

  return (
    <div
      data-header-section="header-cards"
      className={`flex w-full flex-1 flex-col px-2 py-2.5 sm:px-2.5 sm:py-3 lg:px-3.5 lg:py-3.5 ${className}`.trim()}
    >
      {hasLegacySlots ? (
        <div
          className="edunexus-cards-shell md:grid-cols-3"
          data-header-cards-parent="true"
        >
          <div className={LEGACY_CARD_CLASS_NAME} data-header-card="left">
            {left}
          </div>
          <div className={LEGACY_CARD_CLASS_NAME} data-header-card="middle">
            {middle}
          </div>
          <div className={LEGACY_CARD_CLASS_NAME} data-header-card="right">
            {right}
          </div>
        </div>
      ) : (
        <div className="edunexus-cards-shell" data-header-cards-parent="true">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.anchorId}
              aria-labelledby={`edunexus-section-${section.id}`}
              data-section-theme={section.id}
              className="edunexus-card-section"
            >
              <div className="edunexus-section-head">
                <div className="edunexus-section-title-group">
                  <span className="edunexus-section-index" aria-hidden="true">
                    {section.order}
                  </span>
                  <h2 id={`edunexus-section-${section.id}`} className="edunexus-section-heading">
                    {section.title}
                  </h2>
                </div>
                <p className="edunexus-section-subtitle">{section.subtitle}</p>
              </div>

              <div className="edunexus-section-cards">
                {section.cards.map((card) => (
                  <a
                    key={card.id}
                    id={card.id}
                    href={card.href}
                    data-hub-card={card.id}
                    className="edunexus-hub-card"
                  >
                    <div className="edunexus-hub-card-top">
                      <span className="edunexus-hub-icon" aria-hidden="true">
                        <HubIcon icon={card.icon} />
                      </span>
                      <div className="edunexus-hub-copy">
                        <h3 className="edunexus-hub-title">{card.title}</h3>
                        <span className="edunexus-hub-tag">{card.tag}</span>
                      </div>
                    </div>

                    <p className="edunexus-hub-desc">{card.description}</p>

                    <div className="edunexus-hub-foot">
                      <span className="edunexus-hub-cta">
                        <span>{card.actionLabel}</span>
                        <HubIcon icon={faArrowRight} className="edunexus-hub-arrow" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
})

export default HeaderCards
