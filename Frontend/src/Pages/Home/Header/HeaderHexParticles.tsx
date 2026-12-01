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
const SPRITE_BASE_RADIUS = 28
const SPRITE_PADDING = 30
const SPRITE_LOGICAL_SIZE = (SPRITE_BASE_RADIUS + SPRITE_PADDING) * 2
const SPRITE_HALF_SIZE = SPRITE_LOGICAL_SIZE / 2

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

function createHexSprite(tone: HexColorTone, isHollow: boolean, dpr: number): HTMLCanvasElement {
  const sprite = document.createElement('canvas')
  const backingSize = Math.round(SPRITE_LOGICAL_SIZE * dpr)
  sprite.width = backingSize
  sprite.height = backingSize

  const sctx = sprite.getContext('2d')
  if (!sctx) return sprite

  sctx.setTransform(dpr, 0, 0, dpr, SPRITE_HALF_SIZE * dpr, SPRITE_HALF_SIZE * dpr)
  sctx.shadowColor = tone.glow
  sctx.shadowBlur = 18 * dpr
  sctx.lineJoin = 'round'

  traceHexagonPath(sctx, SPRITE_BASE_RADIUS)

  if (isHollow) {
    sctx.strokeStyle = tone.stroke
    sctx.lineWidth = 1.9
    sctx.stroke()

    // Subtle inner crystalline accent ring baked once into the sprite
    sctx.shadowBlur = 9 * dpr
    sctx.globalAlpha = 0.48
    traceHexagonPath(sctx, SPRITE_BASE_RADIUS * 0.56)
    sctx.lineWidth = 1.05
    sctx.stroke()
  } else {
    sctx.fillStyle = tone.fill
    sctx.fill()
    sctx.strokeStyle = tone.stroke
    sctx.lineWidth = 1.65
    sctx.stroke()
  }

  return sprite
}

/**
 * Pre-bakes 20 offscreen glowing hexagon sprites (10 palette colors x 2 filled/hollow styles)
 * so 60fps animation uses hardware-accelerated `drawImage` with zero per-frame `shadowBlur`.
 */
function buildHexSpriteAtlas(dpr: number): readonly HTMLCanvasElement[] {
  const sprites: HTMLCanvasElement[] = []
  for (const tone of HEX_COLOR_PALETTE) {
    sprites.push(createHexSprite(tone, false, dpr))
    sprites.push(createHexSprite(tone, true, dpr))
  }
  return sprites
}

function drawHexParticles(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  dpr: number,
  buffer: Float32Array,
  count: number,
  stride: number,
  spriteAtlas: readonly HTMLCanvasElement[],
): void {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, width, height)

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
    const isHollowOffset = buffer[base + 7] >= 0.5 ? 1 : 0
    const sprite = spriteAtlas[colorIndex * 2 + isHollowOffset]

    const scale = radius / SPRITE_BASE_RADIUS
    const cos = Math.cos(angle) * scale
    const sin = Math.sin(angle) * scale
    const glowPulse = 0.85 + 0.15 * Math.min(1, Math.max(0, (glow - 10) / 18))

    ctx.setTransform(cos * dpr, sin * dpr, -sin * dpr, cos * dpr, x * dpr, y * dpr)
    ctx.globalAlpha = Math.min(1, alpha * glowPulse)
    ctx.drawImage(
      sprite,
      -SPRITE_HALF_SIZE,
      -SPRITE_HALF_SIZE,
      SPRITE_LOGICAL_SIZE,
      SPRITE_LOGICAL_SIZE,
    )
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.globalAlpha = 1
}

/**
 * Rust WebAssembly–powered 20-particle glowing Hexagon background canvas.
 * - Physics, motion, rotation, and breathing glow pulse are computed in Rust (`hex_particles.wasm`).
 * - Pre-bakes glowing hexagon sprites once per DPR and blits zero-copy from WASM linear memory
 *   with zero per-frame `shadowBlur` or typed-array GC allocations.
 * - Pauses automatically on hidden tabs, off-screen scroll, or `prefers-reduced-motion: reduce`.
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
    let lastTimestamp = performance.now()
    let reducedMotion = prefersReducedMotion()
    let tabHidden = isDocumentHidden()
    let isInViewport = true

    let width = Math.max(1, canvas.clientWidth)
    let height = Math.max(1, canvas.clientHeight)
    let currentDpr = Math.min(window.devicePixelRatio || 1, 2)
    let spriteAtlas = buildHexSpriteAtlas(currentDpr)

    let wasm: HexParticlesWasmExports | null = null
    let particleCount = 0
    let particleStride = 0
    let renderPtr = 0
    let renderView: Float32Array | null = null

    const syncCanvasDimensions = () => {
      const nextWidth = Math.max(1, canvas.clientWidth)
      const nextHeight = Math.max(1, canvas.clientHeight)
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2)

      if (nextDpr !== currentDpr) {
        currentDpr = nextDpr
        spriteAtlas = buildHexSpriteAtlas(currentDpr)
      }

      width = nextWidth
      height = nextHeight
      canvas.width = Math.round(nextWidth * currentDpr)
      canvas.height = Math.round(nextHeight * currentDpr)
      ctx.setTransform(currentDpr, 0, 0, currentDpr, 0, 0)
    }

    const renderCurrentFrame = () => {
      if (!wasm) return
      if (!renderView || renderView.buffer !== wasm.memory.buffer) {
        renderView = new Float32Array(
          wasm.memory.buffer,
          renderPtr,
          particleCount * particleStride,
        )
      }
      drawHexParticles(
        ctx,
        width,
        height,
        currentDpr,
        renderView,
        particleCount,
        particleStride,
        spriteAtlas,
      )
    }

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const tick = (now: number) => {
      if (isDisposed || !wasm || reducedMotion || tabHidden || !isInViewport) {
        rafId = null
        return
      }
      const dtSec = Math.min(0.05, Math.max(0, (now - lastTimestamp) / 1000))
      lastTimestamp = now
      wasm.step_particles(dtSec)
      renderCurrentFrame()
      rafId = window.requestAnimationFrame(tick)
    }

    const syncLoopState = () => {
      if (!wasm || isDisposed) return
      if (reducedMotion || tabHidden || !isInViewport) {
        stopLoop()
        renderCurrentFrame()
        return
      }
      if (rafId === null) {
        lastTimestamp = performance.now()
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const resizeObserver = new ResizeObserver(() => {
      syncCanvasDimensions()
      if (wasm) {
        wasm.resize_bounds(width, height)
        renderCurrentFrame()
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

    syncCanvasDimensions()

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

        const seed = (Date.now() ^ 0x9e3779b9) >>> 0
        exports.init_particles(width, height, seed)

        canvas.dataset.wasmEngine = 'rust'
        canvas.dataset.particleCount = String(particleCount)
        canvas.dataset.renderMode = 'sprite-atlas'

        renderCurrentFrame()
        syncLoopState()
      })
      .catch(() => {
        // Silently degrade if WebAssembly is unavailable in an older runtime
      })

    return () => {
      isDisposed = true
      stopLoop()
      resizeObserver.disconnect()
      intersectionObserver?.disconnect()
      stopVisibility()
      stopReducedMotion()
    }
  }, [])

  return <canvas ref={canvasRef} className="edunexus-home-header-particles" aria-hidden="true" />
})

export default HeaderHexParticles
