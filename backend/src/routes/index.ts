import { Router } from 'express'
import { authRouter } from './auth.routes.js'
import { coursesRouter } from './courses.routes.js'
import { headerRouter } from './header.routes.js'
import { healthRouter } from './health.routes.js'
import { platformRouter } from './platform.routes.js'
import { progressRouter } from './progress.routes.js'
import { slidesRouter } from './slides.routes.js'

export const apiRouter = Router()

/** GET /api — Logical API endpoint discovery map */
apiRouter.get('/', (_req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=300')
  res.json({
    service: 'edunexus-backend',
    status: 'ok',
    endpoints: {
      system: {
        health: '/api/health',
        platformStats: '/api/platform/stats',
      },
      content: {
        header: '/api/header',
        headerBySlug: '/api/header/:slug',
        slides: '/api/slides',
        slideBySlug: '/api/slides/:slug',
      },
      catalog: {
        courses: '/api/courses',
        courseBySlug: '/api/courses/:slug',
      },
      auth: {
        register: '/api/auth/register',
        login: '/api/auth/login',
        logout: '/api/auth/logout',
        me: '/api/auth/me',
      },
      progress: {
        courseProgress: '/api/progress/:slug',
        toggleLesson: '/api/progress/lessons/:lessonId',
      },
    },
  })
})

// 1. System Health & Live Platform Telemetry
apiRouter.use('/health', healthRouter)
apiRouter.use('/platform', platformRouter)

// 2. Home Header Content & Slides (DB-backed)
apiRouter.use('/header', headerRouter)
apiRouter.use('/slides', slidesRouter)

// 3. Learning Catalog (Courses, Modules, Lessons & Practice Questions)
apiRouter.use('/courses', coursesRouter)

// 4. Learner Accounts & Session Auth
apiRouter.use('/auth', authRouter)

// 5. Learner Progress & Enrollments
apiRouter.use('/progress', progressRouter)
