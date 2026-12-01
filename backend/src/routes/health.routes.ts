import { Router } from 'express'
import { prisma } from '../db/prisma.js'
import { debugProviderField } from '../utils/common.js'

export const healthRouter = Router()

healthRouter.get('/', async (_req, res) => {
  const startedAt = performance.now()
  const [courses, modules, lessons, slides, homeHeaders] = await Promise.all([
    prisma.course.count({ where: { isPublished: true } }),
    prisma.courseModule.count(),
    prisma.lesson.count(),
    prisma.headerSlide.count({ where: { isPublished: true } }),
    prisma.homeHeaderConfig.count({ where: { isPublished: true } }),
  ])
  const latencyMs = Math.round(performance.now() - startedAt)

  res.setHeader('Cache-Control', 'no-store')
  res.json({
    status: 'ok',
    service: 'edunexus-backend',
    timestamp: new Date().toISOString(),
    database: {
      connected: true,
      ...debugProviderField,
      latencyMs,
      courses,
      modules,
      lessons,
      slides,
      homeHeaders,
    },
  })
})
