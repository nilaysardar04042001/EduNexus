import { faArrowRight } from '@fortawesome/free-solid-svg-icons/faArrowRight'
import { memo, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { cn, isDocumentHidden, subscribeDocumentVisibility } from '../../utils/common'
import {
  Button,
  Card,
  CardActions,
  CardChips,
  CardContent,
  CardHeader,
  CardMedia,
} from '../common'
import { DEFAULT_HEADER_CARD_SECTIONS } from './headerCardsData'
import type { HeaderCardSection } from './headerCardsData'
import './HeaderCards.css'

export interface HeaderCardsProps {
  /** Optional custom logical sections overriding the default 4-section EduNexus card organization */
  sections?: readonly HeaderCardSection[]
  /** Optional legacy custom slot for a 3-column override */
  left?: ReactNode
  /** Optional legacy custom slot for a 3-column override */
  middle?: ReactNode
  /** Optional legacy custom slot for a 3-column override */
  right?: ReactNode
  /** Pause ambient light-mix card animations (e.g. while SplashScreen covers the viewport) */
  paused?: boolean
  /** Optional extra classes on the outer cards section */
  className?: string
}

const LEGACY_CARD_CLASS_NAME =
  'flex h-full min-h-40 min-w-0 flex-col rounded-xl border border-white/85 bg-white/92 p-4 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.2)] ring-1 ring-inset ring-white contain-[layout_style_paint] sm:min-h-48 sm:rounded-2xl sm:p-5 dark:border-white/15 dark:bg-slate-900/90 dark:shadow-[0_14px_34px_-14px_rgba(0,0,0,0.75)] dark:ring-white/10'

/**
 * Organized 4-section platform hub rendered below the HeaderImage banner using
 * composable Material UI–inspired Card primitives (Card, CardMedia, CardHeader,
 * CardContent, CardChips, CardActions) with CSS subgrid alignment and light color-mix palettes.
 */
export const HeaderCards = memo(function HeaderCards({
  sections = DEFAULT_HEADER_CARD_SECTIONS,
  left,
  middle,
  right,
  paused = false,
  className = '',
}: HeaderCardsProps) {
  const [isTabHidden, setIsTabHidden] = useState(isDocumentHidden)
  const hasLegacySlots = left !== undefined || middle !== undefined || right !== undefined

  useEffect(() => subscribeDocumentVisibility(setIsTabHidden), [])

  const isAmbientPaused = paused || isTabHidden

  return (
    <div
      data-header-section="header-cards"
      className={cn(
        'flex w-full flex-1 flex-col px-2 py-2.5 sm:px-2.5 sm:py-3 lg:px-3.5 lg:py-3.5',
        className,
      )}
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
        <div
          className={cn('edunexus-cards-shell', isAmbientPaused && 'is-paused')}
          data-header-cards-parent="true"
        >
          {sections.map((section, sectionIndex) => (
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
                {section.cards.map((card, cardIndex) => (
                  <Card
                    key={card.id}
                    id={card.id}
                    hubCardId={card.id}
                    colorMix={card.colorMix}
                    staggerIndex={sectionIndex * 2 + cardIndex}
                  >
                    <CardMedia
                      icon={card.icon}
                      iconClassName="edunexus-hub-svg"
                      badge={card.badge}
                    />

                    <CardHeader
                      title={card.title}
                      subheader={card.subheader}
                      href={card.href}
                    />

                    <CardContent>
                      <p className="edunexus-mui-card-desc">{card.description}</p>
                      <CardChips items={card.chips} />
                    </CardContent>

                    <CardActions>
                      <Button
                        as="span"
                        variant="contained"
                        size="small"
                        fullWidth
                        endIcon={faArrowRight}
                      >
                        {card.actionLabel}
                      </Button>
                    </CardActions>
                  </Card>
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
