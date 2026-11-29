import type { Response } from 'express'
import { z } from 'zod'
import { env } from '../config/env.js'
import { databaseProvider } from '../db/prisma.js'

export const isProduction = env.NODE_ENV === 'production'

/** Exposes active database provider only in non-production responses for safe debugging. */
export const debugProviderField = isProduction ? {} : { provider: databaseProvider }

/** Applies standard edge/browser public cache headers and dev DB provider telemetry header. */
export function setPublicCacheHeaders(
  res: Response,
  maxAgeSeconds = 60,
  staleWhileRevalidateSeconds = 300,
): void {
  res.setHeader(
    'Cache-Control',
    `public, max-age=${maxAgeSeconds}, stale-while-revalidate=${staleWhileRevalidateSeconds}`,
  )
  if (!isProduction) {
    res.setHeader('X-Database-Provider', databaseProvider)
  }
}

/** Reusable strict URL slug validator shared across public catalog routes. */
export function createSlugParamSchema(label: string, maxLength = 120) {
  return z.object({
    slug: z
      .string()
      .trim()
      .min(1)
      .max(maxLength)
      .regex(/^[a-z0-9-]+$/, `Invalid ${label} slug format`),
  })
}
