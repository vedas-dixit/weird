// Leaky bucket rate limiter, per-key, in-memory.
// Each key has a bucket of `capacity` tokens that leak at `leakPerSec` tokens/sec.
// One incoming request consumes 1 token. If the bucket is full, the request is rejected.
// In-memory state means each server process keeps its own buckets; for a single-region
// deployment that's fine. For multi-region you'd swap this for Redis or Upstash.

type Bucket = {
  level: number; // current tokens used (0..capacity)
  updatedAt: number; // ms timestamp of last update
};

export type RateLimitResult =
  | { ok: true; remaining: number; resetMs: number }
  | { ok: false; retryAfterMs: number; resetMs: number };

export type RateLimiter = {
  take(key: string): RateLimitResult;
};

export function createLeakyBucket(opts: {
  capacity: number;
  leakPerSec: number;
  // optional GC: prune buckets idle for this long
  idleTtlMs?: number;
}): RateLimiter {
  const { capacity, leakPerSec, idleTtlMs = 10 * 60 * 1000 } = opts;
  const buckets = new Map<string, Bucket>();
  let lastGc = Date.now();

  function gc(now: number) {
    if (now - lastGc < 60_000) return;
    lastGc = now;
    for (const [k, b] of buckets) {
      if (now - b.updatedAt > idleTtlMs) buckets.delete(k);
    }
  }

  return {
    take(key: string): RateLimitResult {
      const now = Date.now();
      gc(now);

      let b = buckets.get(key);
      if (!b) {
        b = { level: 0, updatedAt: now };
        buckets.set(key, b);
      }

      // Leak tokens that should have drained since last update.
      const elapsedSec = (now - b.updatedAt) / 1000;
      b.level = Math.max(0, b.level - elapsedSec * leakPerSec);
      b.updatedAt = now;

      if (b.level + 1 > capacity) {
        // How long until at least one token drains?
        const overflow = b.level + 1 - capacity;
        const retryAfterMs = Math.ceil((overflow / leakPerSec) * 1000);
        const resetMs = Math.ceil((b.level / leakPerSec) * 1000);
        return { ok: false, retryAfterMs, resetMs };
      }

      b.level += 1;
      const remaining = Math.max(0, Math.floor(capacity - b.level));
      const resetMs = Math.ceil((b.level / leakPerSec) * 1000);
      return { ok: true, remaining, resetMs };
    },
  };
}

// Best-effort client IP from request headers. Falls back to a constant string
// (so we still rate-limit, just collectively) when no proxy headers are present.
export function clientIpFromHeaders(headers: Headers): string {
  const xff = headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const real = headers.get("x-real-ip");
  if (real) return real.trim();
  const cf = headers.get("cf-connecting-ip");
  if (cf) return cf.trim();
  return "unknown";
}
