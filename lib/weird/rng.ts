// Tiny RNG helpers used everywhere. Wraps Math.random so generators stay terse.

export function pick<T>(arr: readonly T[]): T {
  if (arr.length === 0) throw new Error("pick: empty array");
  return arr[Math.floor(Math.random() * arr.length)] as T;
}

export function pickN<T>(arr: readonly T[], n: number): T[] {
  const copy = arr.slice();
  const out: T[] = [];
  const take = Math.min(n, copy.length);
  for (let i = 0; i < take; i++) {
    const idx = Math.floor(Math.random() * copy.length);
    out.push(copy.splice(idx, 1)[0] as T);
  }
  return out;
}

export function chance(p: number): boolean {
  return Math.random() < p;
}

export function rangeInt(minInclusive: number, maxInclusive: number): number {
  return (
    Math.floor(Math.random() * (maxInclusive - minInclusive + 1)) +
    minInclusive
  );
}

export function rangeFloat(min: number, max: number, fixed = 4): number {
  return Number((Math.random() * (max - min) + min).toFixed(fixed));
}

// Weighted pick: items are [value, weight] pairs.
export function weighted<T>(items: ReadonlyArray<readonly [T, number]>): T {
  let total = 0;
  for (const [, w] of items) total += w;
  let r = Math.random() * total;
  for (const [v, w] of items) {
    r -= w;
    if (r <= 0) return v;
  }
  return items[items.length - 1]![0];
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j] as T, out[i] as T];
  }
  return out;
}
