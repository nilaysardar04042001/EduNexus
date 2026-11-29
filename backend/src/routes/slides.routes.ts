import { Router } from 'express'
import { z } from 'zod'
import { env } from '../config/env.js'
import { databaseProvider, prisma } from '../db/prisma.js'
import { HttpError } from '../middleware/errorHandler.js'
import { TtlCache } from '../utils/ttlCache.js'

export const slidesRouter = Router()

const slidesListCache = new TtlCache<unknown>(env.CACHE_TTL_MS, 4)
const slideDetailCache = new TtlCache<unknown>(env.CACHE_TTL_MS, 16)
const isProd = env.NODE_ENV === 'production'
const debugProviderField = isProd ? {} : { provider: databaseProvider }

const slugParamSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1)
    .max(64)
    .regex(/^[a-z0-9-]+$/, 'Invalid slide slug format'),
})

const SLIDE_SELECT = {
  slug: true,
  sortOrder: true,
  themeKey: true,
  variant: true,
  eyebrow: true,
  headingPrefix: true,
  headingHighlight: true,
  subheading: true,
  description: true,
  cardsSectionTitle: true,
  cardsTabLabel: true,
  pointsSectionTitle: true,
  pointsTabLabel: true,
  closingLead: true,
  mottoBrand: true,
  mottoTagline: true,
  primaryCtaLabel: true,
  primaryCtaHref: true,
  primaryCtaIcon: true,
  secondaryCtaLabel: true,
  secondaryCtaHref: true,
  secondaryCtaIcon: true,
  mediaPublicId: true,
  mediaVersion: true,
  mediaExtension: true,
  mediaAspect: true,
  mediaAlt: true,
  cards: {
    orderBy: { sortOrder: 'asc' as const },
    select: {
      itemKey: true,
      title: true,
      tag: true,
      description: true,
      iconKey: true,
      accentKey: true,
    },
  },
  points: {
    orderBy: { sortOrder: 'asc' as const },
    select: {
      text: true,
    },
  },
}

interface RawSlideRecord {
  slug: string
  sortOrder: number
  themeKey: string
  variant: number
  eyebrow: string
  headingPrefix: string
  headingHighlight: string
  subheading: string
  description: string
  cardsSectionTitle: string
  cardsTabLabel: string
  pointsSectionTitle: string
  pointsTabLabel: string
  closingLead: string
  mottoBrand: string
  mottoTagline: string
  primaryCtaLabel: string
  primaryCtaHref: string
  primaryCtaIcon: string
  secondaryCtaLabel: string
  secondaryCtaHref: string
  secondaryCtaIcon: string
  mediaPublicId: string | null
  mediaVersion: string | null
  mediaExtension: string | null
  mediaAspect: string | null
  mediaAlt: string | null
  cards: {
    itemKey: string
    title: string
    tag: string | null
    description: string
    iconKey: string
    accentKey: string
  }[]
  points: { text: string }[]
}

function serializeSlide(slide: RawSlideRecord) {
  const media = slide.mediaPublicId
    ? {
        publicId: slide.mediaPublicId,
        version: slide.mediaVersion ?? undefined,
        extension: slide.mediaExtension ?? 'png',
        aspect: slide.mediaAspect === 'wide' ? 'wide' : 'square',
        alt: slide.mediaAlt ?? '',
      }
    : null

  return {
    id: slide.slug,
    sortOrder: slide.sortOrder,
    themeKey: slide.themeKey,
    variant: slide.variant === 1 || slide.variant === 2 ? slide.variant : 0,
    eyebrow: slide.eyebrow,
    headingPrefix: slide.headingPrefix,
    headingHighlight: slide.headingHighlight,
    subheading: slide.subheading,
    description: slide.description,
    cardsSectionTitle: slide.cardsSectionTitle,
    cardsTabLabel: slide.cardsTabLabel,
    pointsSectionTitle: slide.pointsSectionTitle,
    pointsTabLabel: slide.pointsTabLabel,
    closingLead: slide.closingLead,
    mottoBrand: slide.mottoBrand,
    mottoTagline: slide.mottoTagline,
    primaryCta: {
      label: slide.primaryCtaLabel,
      href: slide.primaryCtaHref,
      iconKey: slide.primaryCtaIcon,
    },
    secondaryCta: {
      label: slide.secondaryCtaLabel,
      href: slide.secondaryCtaHref,
      iconKey: slide.secondaryCtaIcon,
    },
    media,
    cards: slide.cards.map((card) => ({
      id: card.itemKey,
      title: card.title,
      ...(card.tag === null ? {} : { tag: card.tag }),
      description: card.description,
      iconKey: card.iconKey,
      accentKey: card.accentKey,
    })),
    points: slide.points.map((point) => point.text),
  }
}

/** GET /api/slides — Ordered published header hero slides (TTL-cached) */
slidesRouter.get('/', async (_req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300')
  if (!isProd) {
    res.setHeader('X-Database-Provider', databaseProvider)
  }

  const cached = slidesListCache.get('all')
  if (cached !== undefined) {
    res.setHeader('X-Cache', 'HIT')
    res.json(cached)
    return
  }

  const slides = await prisma.headerSlide.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: 'asc' },
    select: SLIDE_SELECT,
  })

  const payload = {
    count: slides.length,
    ...debugProviderField,
    data: slides.map(serializeSlide),
  }

  slidesListCache.set('all', payload)
  res.setHeader('X-Cache', 'MISS')
  res.json(payload)
})

/** GET /api/slides/:slug — Single published header slide by slug */
slidesRouter.get('/:slug', async (req, res) => {
  const { slug } = slugParamSchema.parse(req.params)

  res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300')
  if (!isProd) {
    res.setHeader('X-Database-Provider', databaseProvider)
  }

  const cached = slideDetailCache.get(slug)
  if (cached !== undefined) {
    res.setHeader('X-Cache', 'HIT')
    res.json(cached)
    return
  }

  const slide = await prisma.headerSlide.findFirst({
    where: { slug, isPublished: true },
    select: SLIDE_SELECT,
  })

  if (!slide) {
    throw new HttpError(404, `Header slide "${slug}" not found`)
  }

  const payload = {
    ...debugProviderField,
    data: serializeSlide(slide),
  }

  slideDetailCache.set(slug, payload)
  res.setHeader('X-Cache', 'MISS')
  res.json(payload)
})
