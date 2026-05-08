/**
 * In-process TTL cache — production-grade substitute when Redis is unavailable.
 * For multi-instance deployments, swap this for an ioredis client.
 */

interface Entry<T> {
  data: T;
  expiresAt: number;
  createdAt: number;
}

class TTLCache {
  private readonly store = new Map<string, Entry<unknown>>();
  private hits = 0;
  private misses = 0;

  /** Store a value with a TTL (milliseconds). */
  set<T>(key: string, data: T, ttlMs: number): void {
    this.store.set(key, { data, expiresAt: Date.now() + ttlMs, createdAt: Date.now() });
  }

  /** Return value or null if missing / expired. */
  get<T>(key: string): T | null {
    const entry = this.store.get(key);
    if (!entry) { this.misses++; return null; }
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      this.misses++;
      return null;
    }
    this.hits++;
    return entry.data as T;
  }

  /** Delete one key. */
  del(key: string): void { this.store.delete(key); }

  /** Delete all keys whose name starts with prefix. */
  invalidatePrefix(prefix: string): void {
    for (const key of this.store.keys()) {
      if (key.startsWith(prefix)) this.store.delete(key);
    }
  }

  /** Flush everything. */
  clear(): void { this.store.clear(); }

  stats() {
    return {
      size: this.store.size,
      hits: this.hits,
      misses: this.misses,
      hitRate: this.hits + this.misses === 0
        ? 0
        : Math.round((this.hits / (this.hits + this.misses)) * 100),
    };
  }
}

export const cache = new TTLCache();

/** 5 minutes — matches the Redis TTL spec. */
export const SEARCH_TTL_MS = 5 * 60 * 1000;
