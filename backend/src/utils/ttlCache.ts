interface CacheEntry<T> {
  value: T
  expiresAt: number
}

export interface CacheLoadResult<T> {
  value: T
  hit: boolean
}

/**
 * Lightweight bounded in-memory LRU+TTL cache with in-flight request coalescing to minimize
 * Turso remote read rows, network RTT, and cache-stampede duplicate queries under concurrent traffic.
 */
export class TtlCache<T> {
  private readonly store = new Map<string, CacheEntry<T>>()
  private readonly inFlight = new Map<string, Promise<T>>()
  private readonly ttlMs: number
  private readonly maxEntries: number

  constructor(ttlMs: number, maxEntries = 64) {
    this.ttlMs = ttlMs
    this.maxEntries = maxEntries
  }

  get(key: string): T | undefined {
    if (this.ttlMs <= 0) return undefined
    const entry = this.store.get(key)
    if (!entry) return undefined

    if (Date.now() > entry.expiresAt) {
      this.store.delete(key)
      return undefined
    }

    // Refresh insertion order for LRU recency
    this.store.delete(key)
    this.store.set(key, entry)
    return entry.value
  }

  set(key: string, value: T): void {
    if (this.ttlMs <= 0) return
    const now = Date.now()

    // Delete existing key first so in-place updates refresh recency without triggering eviction
    this.store.delete(key)

    if (this.store.size >= this.maxEntries) {
      for (const [entryKey, entry] of this.store) {
        if (now > entry.expiresAt) {
          this.store.delete(entryKey)
        }
      }
      if (this.store.size >= this.maxEntries) {
        const oldestKey = this.store.keys().next().value
        if (oldestKey !== undefined) {
          this.store.delete(oldestKey)
        }
      }
    }

    this.store.set(key, {
      value,
      expiresAt: now + this.ttlMs,
    })
  }

  /**
   * Returns a cached value or coalesces concurrent misses onto a single in-flight loader promise.
   * Failed promises are never cached and are evicted immediately upon settlement.
   */
  async getOrLoad(key: string, loader: () => Promise<T>): Promise<CacheLoadResult<T>> {
    const cached = this.get(key)
    if (cached !== undefined) {
      return { value: cached, hit: true }
    }

    const existing = this.inFlight.get(key)
    if (existing) {
      const value = await existing
      return { value, hit: true }
    }

    const promise = loader()
      .then((value) => {
        this.set(key, value)
        return value
      })
      .finally(() => {
        this.inFlight.delete(key)
      })

    this.inFlight.set(key, promise)
    const value = await promise
    return { value, hit: false }
  }

  clear(): void {
    this.store.clear()
    this.inFlight.clear()
  }
}
