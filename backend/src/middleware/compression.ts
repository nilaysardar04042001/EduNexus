import { brotliCompressSync, gzipSync, constants as zlibConstants } from 'node:zlib'
import type { NextFunction, Request, Response } from 'express'

const MIN_COMPRESS_BYTES = 1024
const COMPRESSIBLE_TYPE_RE =
  /^(?:text\/|application\/(?:json|javascript|xml|problem\+json)|image\/svg\+xml)/i

const BROTLI_OPTIONS = {
  params: {
    [zlibConstants.BROTLI_PARAM_QUALITY]: 4,
    [zlibConstants.BROTLI_PARAM_MODE]: zlibConstants.BROTLI_MODE_TEXT,
  },
} as const

const GZIP_OPTIONS = {
  level: 6,
} as const

type SupportedEncoding = 'br' | 'gzip'

function parseEncodingQuality(acceptEncoding: string, target: SupportedEncoding): number {
  const tokens = acceptEncoding.toLowerCase().split(',')
  let wildcardQ = -1

  for (const rawToken of tokens) {
    const [rawName, ...params] = rawToken.trim().split(';')
    const name = rawName?.trim()
    if (!name) continue

    let q = 1
    for (const param of params) {
      const [key, val] = param.trim().split('=')
      if (key === 'q' && val !== undefined) {
        const parsed = Number.parseFloat(val)
        q = Number.isNaN(parsed) ? 0 : Math.min(1, Math.max(0, parsed))
      }
    }

    if (name === target) return q
    if (name === '*') wildcardQ = q
  }

  return wildcardQ > 0 ? wildcardQ : 0
}

function negotiateEncoding(acceptEncodingHeader: string | string[] | undefined): SupportedEncoding | null {
  if (!acceptEncodingHeader) return null
  const header = Array.isArray(acceptEncodingHeader)
    ? acceptEncodingHeader.join(', ')
    : acceptEncodingHeader

  const brQ = parseEncodingQuality(header, 'br')
  const gzipQ = parseEncodingQuality(header, 'gzip')

  if (brQ <= 0 && gzipQ <= 0) return null
  return brQ >= gzipQ ? 'br' : 'gzip'
}

/**
 * Zero-dependency Express 5 response compression middleware powered by Node's built-in `node:zlib`.
 * Negotiates Brotli (`br`, quality 4 for fast dynamic JSON) with Gzip fallback for compressible
 * payloads >= 1 KiB while preserving `Vary: Accept-Encoding` and existing `Content-Type` headers.
 */
export function responseCompression(req: Request, res: Response, next: NextFunction): void {
  if (req.method === 'HEAD') {
    next()
    return
  }

  const encoding = negotiateEncoding(req.headers['accept-encoding'])
  const originalSend = res.send.bind(res)

  res.send = ((body?: unknown): Response => {
    if (
      !encoding ||
      res.statusCode === 204 ||
      res.statusCode === 304 ||
      res.getHeader('Content-Encoding') !== undefined
    ) {
      return originalSend(body)
    }

    const cacheControl = String(res.getHeader('Cache-Control') ?? '')
    if (cacheControl.toLowerCase().includes('no-transform')) {
      return originalSend(body)
    }

    let rawBuffer: Buffer | null = null
    if (typeof body === 'string') {
      rawBuffer = Buffer.from(body, 'utf8')
    } else if (Buffer.isBuffer(body)) {
      rawBuffer = body
    } else if (body instanceof Uint8Array) {
      rawBuffer = Buffer.from(body.buffer, body.byteOffset, body.byteLength)
    }

    if (!rawBuffer || rawBuffer.byteLength < MIN_COMPRESS_BYTES) {
      return originalSend(body)
    }

    const contentType = String(res.getHeader('Content-Type') ?? '')
    if (!COMPRESSIBLE_TYPE_RE.test(contentType)) {
      return originalSend(body)
    }

    res.vary('Accept-Encoding')

    const compressed =
      encoding === 'br'
        ? brotliCompressSync(rawBuffer, BROTLI_OPTIONS)
        : gzipSync(rawBuffer, GZIP_OPTIONS)

    if (compressed.byteLength >= rawBuffer.byteLength) {
      return originalSend(body)
    }

    res.setHeader('Content-Encoding', encoding)
    res.setHeader('Content-Length', String(compressed.byteLength))
    return originalSend(compressed)
  }) as Response['send']

  next()
}
