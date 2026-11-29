import { Router } from 'express'
import { env } from '../config/env.js'
import { databaseProvider, prisma } from '../db/prisma.js'

export const healthRouter = Router()

healthRouter.get('/', async (_req, res) => {
  const startedAt = performance.now()
  const [courses, modules, lessons, slides] = await Promise.all([
    prisma.course.count({ where: { isPublished: true } }),
    prisma.courseModule.count(),
    prisma.lesson.count(),
    prisma.headerSlide.count({ where: { isPublished: true } }),
  ])
  const latencyMs = Math.round(performance.now() - startedAt)

  res.setHeader('Cache-Control', 'no-store')
  res.json({
    status: 'ok',
    service: 'edunexus-backend',
    timestamp: new Date().toISOString(),
    database: {
      connected: true,
      ...(env.NODE_ENV === 'production' ? {} : { provider: databaseProvider }),
      latencyMs,
      courses,
      modules,
      lessons,
      slides,
    },
  })
})
