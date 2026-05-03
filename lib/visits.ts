// Per-IP visit counter, in-memory, used by generators that "cold read" the
// caller. Same caveat as the rate limiter: per-process, dies on restart.
// That's intentional — we don't want this to be persistent surveillance.

type Visit = { count: number; firstSeen: number; lastSeen: number };

const store = new Map<string, Visit>();
let lastGc = 0;
const IDLE_TTL_MS = 60 * 60 * 1000; // 1h

export type VisitInfo = {
  count: number;
  firstSeen: number;
  lastSeen: number;
  isReturning: boolean;
};

export function recordVisit(ip: string): VisitInfo {
  const now = Date.now();
  if (now - lastGc > 5 * 60 * 1000) {
    lastGc = now;
    for (const [k, v] of store) {
      if (now - v.lastSeen > IDLE_TTL_MS) store.delete(k);
    }
  }
  let v = store.get(ip);
  const isReturning = !!v;
  if (!v) {
    v = { count: 0, firstSeen: now, lastSeen: now };
    store.set(ip, v);
  }
  v.count += 1;
  v.lastSeen = now;
  return { ...v, isReturning };
}
