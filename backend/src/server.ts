import { createApp } from './app.js'
import { env } from './config/env.js'
import { databaseProvider, prisma } from './db/prisma.js'

const app = createApp()

const server = app.listen(env.PORT, () => {
  console.log(
    `EduNexus Backend API running at http://localhost:${env.PORT}/api [DB: ${databaseProvider}]`,
  )
})

// Production-safe HTTP timeouts to prevent slow-client stalls & proxy 502 resets
server.keepAliveTimeout = 65_000
server.headersTimeout = 66_000
server.requestTimeout = 30_000

let isShuttingDown = false

function shutdown(signal: string) {
  if (isShuttingDown) return
  isShuttingDown = true
  console.log(`\nReceived ${signal}. Shutting down EduNexus Backend gracefully...`)

  // Failsafe so keep-alive sockets can never hang shutdown indefinitely
  const forceExitTimer = setTimeout(() => {
    process.exit(1)
  }, 5000)
  forceExitTimer.unref()

  server.close(async () => {
    clearTimeout(forceExitTimer)
    await prisma.$disconnect()
    process.exit(0)
  })
  server.closeIdleConnections()
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
