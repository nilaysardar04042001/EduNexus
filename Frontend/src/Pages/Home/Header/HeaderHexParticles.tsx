import { memo, useEffect, useRef } from 'react'
import {
  isDocumentHidden,
  prefersReducedMotion,
  subscribeDocumentVisibility,
  subscribeReducedMotion,
} from '../../../utils/common'

interface HexParticlesWasmExports {
  readonly memory: WebAssembly.Memory
  readonly particle_count: () => number
  readonly particle_stride: () => number
  readonly render_buffer_ptr: () => number
  readonly init_particles: (width: number, height: number, seed: number) => void
  readonly resize_bounds: (width: number, height: number) => void
  readonly step_particles: (dtSec: number) => void
}

interface HexColorTone {
  readonly stroke: string
  readonly fill: string
  readonly glow: string
}

const WASM_URL = '/wasm/hex_particles.wasm'

/**
 * Memory- & INP-safe Canvas 2D limits for soft glowing ambient background particles:
 * - Zero synchronous layout reads on mount (sizes strictly from ResizeObserver entries — 0ms ForcedReflow)
 * - Defers sprite-sheet rasterization & WASM instantiation until idle so first paint & input stay instant
 * - Caps backing store at <= 921,600 pixels (~3.5 MiB single RGBA buffer even on 4K/2x HiDPI screens)
 * - Packs all 20 glowing hexagon sprites into ONE 10x2 offscreen sprite sheet (~780 KiB)
 * - Paces ambient background redraws to ~30fps and pauses automatically while scrolling, hidden, or off-screen
 */
const MAX_CANVAS_PIXELS = 1280 * 720
const FRAME_INTERVAL_MS = 1000 / 30
const SCROLL_RESUME_DELAY_MS = 180
const SPRITE_BASE_RADIUS = 28
const SPRITE_PADDING = 22
const SPRITE_CELL_SIZE = (SPRITE_BASE_RADIUS + SPRITE_PADDING) * 2
const SPRITE_HALF_CELL = SPRITE_CELL_SIZE / 2

/** 10 distinct glowing colors cycled across the 20 Rust-driven Hexagon particles. */
const HEX_COLOR_PALETTE: readonly HexColorTone[] = [
  { stroke: '#38bdf8', fill: 'rgba(56, 189, 248, 0.22)', glow: 'rgba(56, 189, 248, 0.92)' }, // Sky Cyan
  { stroke: '#34d399', fill: 'rgba(52, 211, 153, 0.22)', glow: 'rgba(52, 211, 153, 0.9)' }, // Emerald Green
  { stroke: '#fb7185', fill: 'rgba(251, 113, 133, 0.22)', glow: 'rgba(251, 113, 133, 0.9)' }, // Coral Red
  { stroke: '#fb923c', fill: 'rgba(251, 146, 60, 0.22)', glow: 'rgba(251, 146, 60, 0.92)' }, // Vibrant Orange
  { stroke: '#a78bfa', fill: 'rgba(167, 139, 250, 0.22)', glow: 'rgba(167, 139, 250, 0.9)' }, // Electric Violet
  { stroke: '#22d3ee', fill: 'rgba(34, 211, 238, 0.22)', glow: 'rgba(34, 211, 238, 0.92)' }, // Bright Aqua
  { stroke: '#4ade80', fill: 'rgba(74, 222, 128, 0.22)', glow: 'rgba(74, 222, 128, 0.9)' }, // Spring Mint
  { stroke: '#fbbf24', fill: 'rgba(251, 191, 36, 0.22)', glow: 'rgba(251, 191, 36, 0.92)' }, // Warm Amber
  { stroke: '#f472b6', fill: 'rgba(244, 114, 182, 0.22)', glow: 'rgba(244, 114, 182, 0.9)' }, // Neon Rose
  { stroke: '#60a5fa', fill: 'rgba(96, 165, 250, 0.22)', glow: 'rgba(96, 165, 250, 0.92)' }, // Soft Periwinkle
] as const

const HEX_UNIT_VERTICES: readonly { readonly x: number; readonly y: number }[] = Array.from(
  { length: 6 },
  (_, index) => {
    const theta = (index * Math.PI) / 3
    return { x: Math.cos(theta), y: Math.sin(theta) }
  },
)

let wasmModulePromise: Promise<WebAssembly.Module> | null = null

async function loadHexParticlesModule(): Promise<WebAssembly.Module> {
  if (!wasmModulePromise) {
    wasmModulePromise = (async () => {
      const response = await fetch(WASM_URL)
      if (!response.ok) {
        throw new Error(`Failed to fetch ${WASM_URL} (${response.status})`)
      }
      if (typeof WebAssembly.compileStreaming === 'function') {
        try {
          return await WebAssembly.compileStreaming(response.clone())
        } catch {
          // Fall back to ArrayBuffer compilation when MIME type is not application/wasm
        }
      }
      const bytes = await response.arrayBuffer()
      return WebAssembly.compile(bytes)
    })().catch((error: unknown) => {
      wasmModulePromise = null
      throw error
    })
  }
  return wasmModulePromise
}

function traceHexagonPath(ctx: CanvasRenderingContext2D, radius: number): void {
  ctx.beginPath()
  for (let i = 0; i < HEX_UNIT_VERTICES.length; i += 1) {
    const vertex = HEX_UNIT_VERTICES[i]
    const px = vertex.x * radius
    const py = vertex.y * radius
    if (i === 0) {
      ctx.moveTo(px, py)
    } else {
      ctx.lineTo(px, py)
    }
  }
  ctx.closePath()
}

/**
 * Packs all 20 glowing hexagon sprites (10 palette colors x 2 filled/hollow styles)
 * into ONE compact 1000x200 offscreen sprite sheet so runtime rendering uses zero
 * per-frame `shadowBlur` and allocates only 1 GPU texture instead of 20.
 */
function buildHexSpriteSheet(): HTMLCanvasElement {
  const sheet = document.createElement('canvas')
  sheet.width = HEX_COLOR_PALETTE.length * SPRITE_CELL_SIZE
  sheet.height = 2 * SPRITE_CELL_SIZE

  const sctx = sheet.getContext('2d')
  if (!sctx) return sheet

  sctx.lineJoin = 'round'

  for (let col = 0; col < HEX_COLOR_PALETTE.length; col += 1) {
    const tone = HEX_COLOR_PALETTE[col]
    const cx = col * SPRITE_CELL_SIZE + SPRITE_HALF_CELL

    // Row 0: Filled glowing crystalline hexagon
    sctx.save()
    sctx.translate(cx, SPRITE_HALF_CELL)
    sctx.shadowColor = tone.glow
    sctx.shadowBlur = 16
    traceHexagonPath(sctx, SPRITE_BASE_RADIUS)
    sctx.fillStyle = tone.fill
    sctx.fill()
    sctx.strokeStyle = tone.stroke
    sctx.lineWidth = 1.65
    sctx.stroke()
    sctx.restore()

    // Row 1: Hollow double-ring glowing hexagon
    sctx.save()
    sctx.translate(cx, SPRITE_CELL_SIZE + SPRITE_HALF_CELL)
    sctx.shadowColor = tone.glow
    sctx.shadowBlur = 16
    traceHexagonPath(sctx, SPRITE_BASE_RADIUS)
    sctx.strokeStyle = tone.stroke
    sctx.lineWidth = 1.9
    sctx.stroke()

    sctx.shadowBlur = 8
    sctx.globalAlpha = 0.48
    traceHexagonPath(sctx, SPRITE_BASE_RADIUS * 0.56)
    sctx.lineWidth = 1.05
    sctx.stroke()
    sctx.restore()
  }

  return sheet
}

function drawHexParticles(
  ctx: CanvasRenderingContext2D,
  renderScale: number,
  buffer: Float32Array,
  count: number,
  stride: number,
  spriteSheet: HTMLCanvasElement,
): void {
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)

  const paletteLength = HEX_COLOR_PALETTE.length

  for (let i = 0; i < count; i += 1) {
    const base = i * stride
    const x = buffer[base]
    const y = buffer[base + 1]
    const radius = buffer[base + 2]
    const angle = buffer[base + 3]
    const alpha = buffer[base + 4]
    const glow = buffer[base + 5]
    const rawIndex = Math.trunc(buffer[base + 6]) % paletteLength
    const colorIndex = rawIndex >= 0 ? rawIndex : 0
    const row = buffer[base + 7] >= 0.5 ? 1 : 0

    const scale = (radius / SPRITE_BASE_RADIUS) * renderScale
    const cos = Math.cos(angle) * scale
    const sin = Math.sin(angle) * scale
    const glowPulse = 0.85 + 0.15 * Math.min(1, Math.max(0, (glow - 10) / 18))

    ctx.setTransform(cos, sin, -sin, cos, x * renderScale, y * renderScale)
    ctx.globalAlpha = Math.min(1, alpha * glowPulse)
    ctx.drawImage(
      spriteSheet,
      colorIndex * SPRITE_CELL_SIZE,
      row * SPRITE_CELL_SIZE,
      SPRITE_CELL_SIZE,
      SPRITE_CELL_SIZE,
      -SPRITE_HALF_CELL,
      -SPRITE_HALF_CELL,
      SPRITE_CELL_SIZE,
      SPRITE_CELL_SIZE,
    )
  }

  ctx.setTransform(renderScale, 0, 0, renderScale, 0, 0)
  ctx.globalAlpha = 1
}

function scheduleDeferredBoot(callback: () => void): () => void {
  if (typeof window.requestIdleCallback === 'function') {
    const idleId = window.requestIdleCallback(callback, { timeout: 240 })
    return () => {
      window.cancelIdleCallback(idleId)
    }
  }
  const timerId = window.setTimeout(callback, 0)
  return () => {
    window.clearTimeout(timerId)
  }
}

/**
 * Rust WebAssembly–powered 20-particle glowing Hexagon background canvas.
 * - Zero synchronous layout reads on mount (sized strictly via ResizeObserver entries).
 * - Sprite-sheet rasterization and WASM boot run lazily off the initial paint/input frame.
 * - Pauses automatically during active scroll, hidden tabs, off-screen scroll, or reduced motion.
 */
export const HeaderHexParticles = memo(function HeaderHexParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let isDisposed = false
    let rafId: number | null = null
    let scrollResumeTimerId: number | null = null
    let lastRenderTimestamp = performance.now()
    let reducedMotion = prefersReducedMotion()
    let tabHidden = isDocumentHidden()
    let isInViewport = true
    let isScrolling = false

    let width = 0
    let height = 0
    let renderScale = 1
    let spriteSheet: HTMLCanvasElement | null = null

    let wasm: HexParticlesWasmExports | null = null
    let isWasmInitialized = false
    let particleCount = 0
    let particleStride = 0
    let renderPtr = 0
    let renderView: Float32Array | null = null

    const applyCanvasDimensions = (nextWidth: number, nextHeight: number) => {
      const safeWidth = Math.max(1, Math.round(nextWidth))
      const safeHeight = Math.max(1, Math.round(nextHeight))
      const area = safeWidth * safeHeight

      // Cap physical backing pixels at <= 921,600 (1x max) so HiDPI / 1080p+ displays stay memory-lean
      renderScale = area > MAX_CANVAS_PIXELS ? Math.sqrt(MAX_CANVAS_PIXELS / area) : 1
      width = safeWidth
      height = safeHeight
      canvas.width = Math.max(1, Math.floor(safeWidth * renderScale))
      canvas.height = Math.max(1, Math.floor(safeHeight * renderScale))
      ctx.setTransform(renderScale, 0, 0, renderScale, 0, 0)
    }

    const ensureWasmInitialized = () => {
      if (!wasm || width <= 0 || height <= 0) return false
      if (!isWasmInitialized) {
        const seed = (Date.now() ^ 0x9e3779b9) >>> 0
        wasm.init_particles(width, height, seed)
        isWasmInitialized = true
      }
      return true
    }

    const renderCurrentFrame = () => {
      if (!wasm || !spriteSheet || tabHidden || width <= 0 || height <= 0) return
      if (!ensureWasmInitialized()) return
      if (canvas.width <= 1 || canvas.height <= 1) {
        applyCanvasDimensions(width, height)
      }
      if (!renderView || renderView.buffer !== wasm.memory.buffer) {
        renderView = new Float32Array(
          wasm.memory.buffer,
          renderPtr,
          particleCount * particleStride,
        )
      }
      drawHexParticles(
        ctx,
        renderScale,
        renderView,
        particleCount,
        particleStride,
        spriteSheet,
      )
    }

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const tick = (now: number) => {
      if (isDisposed || !wasm || reducedMotion || tabHidden || !isInViewport || isScrolling) {
        rafId = null
        return
      }
      const elapsedMs = now - lastRenderTimestamp
      if (elapsedMs >= FRAME_INTERVAL_MS) {
        lastRenderTimestamp = now
        const dtSec = Math.min(0.05, Math.max(0, elapsedMs / 1000))
        wasm.step_particles(dtSec)
        renderCurrentFrame()
      }
      rafId = window.requestAnimationFrame(tick)
    }

    const syncLoopState = () => {
      if (!wasm || !spriteSheet || isDisposed || width <= 0 || height <= 0) return
      if (tabHidden) {
        stopLoop()
        // Release full-viewport GPU surface while tab is hidden; restored on visibility return
        canvas.width = 1
        canvas.height = 1
        return
      }
      if (isScrolling) {
        stopLoop()
        return
      }
      if (reducedMotion || !isInViewport) {
        stopLoop()
        renderCurrentFrame()
        return
      }
      if (canvas.width <= 1 || canvas.height <= 1) {
        applyCanvasDimensions(width, height)
        renderCurrentFrame()
      }
      if (rafId === null) {
        lastRenderTimestamp = performance.now()
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const handleScroll = () => {
      if (!isScrolling) {
        isScrolling = true
        stopLoop()
      }
      if (scrollResumeTimerId !== null) {
        window.clearTimeout(scrollResumeTimerId)
      }
      scrollResumeTimerId = window.setTimeout(() => {
        scrollResumeTimerId = null
        isScrolling = false
        syncLoopState()
      }, SCROLL_RESUME_DELAY_MS)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const box = entry.contentBoxSize?.[0]
      const nextWidth = box ? box.inlineSize : entry.contentRect.width
      const nextHeight = box ? box.blockSize : entry.contentRect.height
      if (nextWidth <= 0 || nextHeight <= 0) return

      applyCanvasDimensions(nextWidth, nextHeight)
      if (wasm) {
        if (isWasmInitialized) {
          wasm.resize_bounds(width, height)
        } else {
          ensureWasmInitialized()
        }
        renderCurrentFrame()
        syncLoopState()
      }
    })
    resizeObserver.observe(canvas)

    const intersectionObserver =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            (entries) => {
              const entry = entries[0]
              if (entry) {
                isInViewport = entry.isIntersecting
                syncLoopState()
              }
            },
            { threshold: 0.01 },
          )
    intersectionObserver?.observe(canvas)

    const stopVisibility = subscribeDocumentVisibility((hidden) => {
      tabHidden = hidden
      syncLoopState()
    })

    const stopReducedMotion = subscribeReducedMotion((reduced) => {
      reducedMotion = reduced
      syncLoopState()
    })

    const cancelDeferredBoot = scheduleDeferredBoot(() => {
      if (isDisposed) return
      spriteSheet = buildHexSpriteSheet()

      void loadHexParticlesModule()
        .then((module) => WebAssembly.instantiate(module))
        .then((instance) => {
          if (isDisposed) return
          const exports = instance.exports as unknown as HexParticlesWasmExports
          wasm = exports
          particleCount = exports.particle_count()
          particleStride = exports.particle_stride()
          renderPtr = exports.render_buffer_ptr()
          renderView = new Float32Array(
            exports.memory.buffer,
            renderPtr,
            particleCount * particleStride,
          )

          canvas.dataset.wasmEngine = 'rust'
          canvas.dataset.particleCount = String(particleCount)
          canvas.dataset.renderMode = 'sprite-sheet'

          if (width > 0 && height > 0) {
            ensureWasmInitialized()
            renderCurrentFrame()
            syncLoopState()
          }
        })
        .catch(() => {
          // Silently degrade if WebAssembly is unavailable in an older runtime
        })
    })

    return () => {
      isDisposed = true
      cancelDeferredBoot()
      stopLoop()
      if (scrollResumeTimerId !== null) {
        window.clearTimeout(scrollResumeTimerId)
      }
      window.removeEventListener('scroll', handleScroll)
      resizeObserver.disconnect()
      intersectionObserver?.disconnect()
      stopVisibility()
      stopReducedMotion()
      // Deterministically release GPU/Skia backing surfaces on unmount
      if (spriteSheet) {
        spriteSheet.width = 0
        spriteSheet.height = 0
      }
      canvas.width = 0
      canvas.height = 0
    }
  }, [])

  return <canvas ref={canvasRef} className="edunexus-home-header-particles" aria-hidden="true" />
})

export default HeaderHexParticles
