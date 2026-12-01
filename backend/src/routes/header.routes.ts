import { Router } from 'express'
import { env } from '../config/env.js'
import { prisma } from '../db/prisma.js'
import { HttpError } from '../middleware/errorHandler.js'
import {
  createSlugParamSchema,
  debugProviderField,
  setPublicCacheHeaders,
} from '../utils/common.js'
import { TtlCache } from '../utils/ttlCache.js'

export const headerRouter = Router()

const headerCache = new TtlCache<unknown>(env.CACHE_TTL_MS, 16)
const slugParamSchema = createSlugParamSchema('header', 64)

const HOME_HEADER_SELECT = {
  slug: true,
  platformBadge: true,
  versionLabel: true,
  statusLabel: true,
  welcomeText: true,
  brandName: true,
  primaryHeading: true,
  shortDescription: true,
  typewriterKicker: true,
  heroMediaPublicId: true,
  heroMediaVersion: true,
  heroMediaExtension: true,
  heroMediaAlt: true,
  bgMediaPublicId: true,
  bgMediaVersion: true,
  bgMediaExtension: true,
  slogan: true,
  aboutKicker: true,
  aboutHeading: true,
  valueHeading: true,
  highlightsKicker: true,
  highlightsHeading: true,
  items: {
    orderBy: [{ groupKey: 'asc' as const }, { sortOrder: 'asc' as const }],
    select: {
      groupKey: true,
      itemKey: true,
      label: true,
      title: true,
      description: true,
      iconKey: true,
      accentKey: true,
    },
  },
  valuePillars: {
    orderBy: { sortOrder: 'asc' as const },
    select: {
      number: true,
      title: true,
      description: true,
    },
  },
  actions: {
    orderBy: { sortOrder: 'asc' as const },
    select: {
      itemKey: true,
      sectionId: true,
      href: true,
      label: true,
      variant: true,
      iconKey: true,
    },
  },
  highlights: {
    orderBy: { sortOrder: 'asc' as const },
    select: {
      itemKey: true,
      title: true,
      description: true,
      iconKey: true,
      accentKey: true,
    },
  },
}

interface RawHomeHeaderRecord {
  slug: string
  platformBadge: string
  versionLabel: string
  statusLabel: string
  welcomeText: string
  brandName: string
  primaryHeading: string
  shortDescription: string
  typewriterKicker: string
  heroMediaPublicId: string
  heroMediaVersion: string
  heroMediaExtension: string
  heroMediaAlt: string
  bgMediaPublicId: string
  bgMediaVersion: string
  bgMediaExtension: string
  slogan: string
  aboutKicker: string
  aboutHeading: string
  valueHeading: string
  highlightsKicker: string
  highlightsHeading: string
  items: {
    groupKey: string
    itemKey: string | null
    label: string | null
    title: string | null
    description: string | null
    iconKey: string | null
    accentKey: string | null
  }[]
  valuePillars: {
    number: string
    title: string
    description: string
  }[]
  actions: {
    itemKey: string
    sectionId: string
    href: string
    label: string
    variant: string
    iconKey: string
  }[]
  highlights: {
    itemKey: string
    title: string
    description: string
    iconKey: string
    accentKey: string
  }[]
}

function serializeHomeHeader(record: RawHomeHeaderRecord) {
  const taglines: string[] = []
  const typewriterPhrases: string[] = []
  const metadata: { label: string; value: string }[] = []
  const aboutParagraphs: string[] = []
  const heroBadges: { id: string; label: string; iconKey: string; accentKey: string }[] = []
  const powerStrip: { label: string; value: string }[] = []

  for (const item of record.items) {
    switch (item.groupKey) {
      case 'tagline':
        if (item.title) taglines.push(item.title)
        break
      case 'typewriter':
        if (item.title) typewriterPhrases.push(item.title)
        break
      case 'brand_meta':
        if (item.label && item.title) metadata.push({ label: item.label, value: item.title })
        break
      case 'about_paragraph':
        if (item.description) aboutParagraphs.push(item.description)
        break
      case 'hero_badge':
        if (item.itemKey && item.title) {
          heroBadges.push({
            id: item.itemKey,
            label: item.title,
            iconKey: item.iconKey ?? 'logo',
            accentKey: item.accentKey ?? 'brand',
          })
        }
        break
      case 'power_strip':
        if (item.label && item.title) powerStrip.push({ label: item.label, value: item.title })
        break
      default:
        break
    }
  }

  return {
    slug: record.slug,
    brand: {
      platformBadge: record.platformBadge,
      versionLabel: record.versionLabel,
      statusLabel: record.statusLabel,
      welcomeText: record.welcomeText,
      brandName: record.brandName,
      primaryHeading: record.primaryHeading,
      shortDescription: record.shortDescription,
      taglines,
      typewriterKicker: record.typewriterKicker,
      typewriterPhrases,
      metadata,
    },
    visual: {
      heroMedia: {
        publicId: record.heroMediaPublicId,
        version: record.heroMediaVersion,
        extension: record.heroMediaExtension,
        alt: record.heroMediaAlt,
      },
      bgMedia: {
        publicId: record.bgMediaPublicId,
        version: record.bgMediaVersion,
        extension: record.bgMediaExtension,
      },
      badges: heroBadges,
      slogan: record.slogan,
    },
    about: {
      kicker: record.aboutKicker,
      heading: record.aboutHeading,
      paragraphs: aboutParagraphs,
      valueHeading: record.valueHeading,
      valuePillars: record.valuePillars,
      actions: record.actions.map((action) => ({
        id: action.itemKey,
        section: action.sectionId,
        href: action.href,
        label: action.label,
        variant: action.variant,
        iconKey: action.iconKey,
      })),
    },
    highlights: {
      kicker: record.highlightsKicker,
      heading: record.highlightsHeading,
      cards: record.highlights.map((card) => ({
        id: card.itemKey,
        title: card.title,
        description: card.description,
        iconKey: card.iconKey,
        accent: card.accentKey,
      })),
    },
    powerStrip,
  }
}

async function fetchSerializedHeader(slug: string) {
  return headerCache.getOrLoad(slug, async () => {
    const header = await prisma.homeHeaderConfig.findFirst({
      where: { slug, isPublished: true },
      select: HOME_HEADER_SELECT,
    })

    if (!header) {
      throw new HttpError(404, `Home header "${slug}" not found`)
    }

    return {
      ...debugProviderField,
      data: serializeHomeHeader(header),
    }
  })
}

/** GET /api/header — Published default 4-part EduNexus Home Header content (TTL-cached & coalesced) */
headerRouter.get('/', async (_req, res) => {
  setPublicCacheHeaders(res, 120, 600)
  const { value: payload, hit } = await fetchSerializedHeader('default')
  res.setHeader('X-Cache', hit ? 'HIT' : 'MISS')
  res.json(payload)
})

/** GET /api/header/:slug — Named published Home Header configuration */
headerRouter.get('/:slug', async (req, res) => {
  const { slug } = slugParamSchema.parse(req.params)
  setPublicCacheHeaders(res, 120, 600)
  const { value: payload, hit } = await fetchSerializedHeader(slug)
  res.setHeader('X-Cache', hit ? 'HIT' : 'MISS')
  res.json(payload)
})
