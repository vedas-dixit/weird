import { clientIpFromHeaders, createLeakyBucket } from "@/lib/rateLimit";
import { rollWeird, type WeirdContext } from "@/lib/weird/generators";
import { FAKE_HEADERS } from "@/lib/weird/data";
import { recordVisit } from "@/lib/visits";

// Force this handler to run on every request (no caching) so each call rerolls.
export const dynamic = "force-dynamic";

// One bucket per process, shared across all requests in this server instance.
// Capacity 30 burst, drains at 1 token / 1.5s = ~40 req/min sustained.
const limiter = createLeakyBucket({
  capacity: 30,
  leakPerSec: 1 / 1.5,
});

const MAX_BODY_BYTES = 16 * 1024;

function corsHeaders(): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
}

function rollFakeHeaders(): Record<string, string> {
  // Pick 2-4 random fake headers. Resolve any function values.
  const out: Record<string, string> = {};
  const shuffled = [...FAKE_HEADERS].sort(() => Math.random() - 0.5);
  const count = 2 + Math.floor(Math.random() * 3);
  for (const [k, v] of shuffled.slice(0, count)) {
    out[k] = typeof v === "function" ? (v as () => string)() : (v as string);
  }
  return out;
}

async function handle(request: Request): Promise<Response> {
  // Reject oversize bodies before reading them.
  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    return new Response(
      JSON.stringify({ error: "payload_too_large", limit_bytes: MAX_BODY_BYTES }),
      {
        status: 413,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
          ...corsHeaders(),
        },
      },
    );
  }

  const ip = clientIpFromHeaders(request.headers);
  const limit = limiter.take(ip);

  if (!limit.ok) {
    const retrySec = Math.max(1, Math.ceil(limit.retryAfterMs / 1000));
    return new Response(
      JSON.stringify({
        error: "rate_limited",
        message:
          "the bucket overflows. please find your center and try again in a moment.",
        retry_after_seconds: retrySec,
      }),
      {
        status: 429,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Cache-Control": "no-store",
          "Retry-After": String(retrySec),
          "X-RateLimit-Limit": "30",
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset-Ms": String(limit.resetMs),
          ...corsHeaders(),
        },
      },
    );
  }

  // Drain (and discard) any incoming body so connections close cleanly,
  // but cap at MAX_BODY_BYTES even if Content-Length lied.
  if (request.method !== "GET" && request.method !== "HEAD") {
    try {
      const reader = request.body?.getReader();
      if (reader) {
        let total = 0;
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          total += value?.byteLength ?? 0;
          if (total > MAX_BODY_BYTES) {
            try {
              await reader.cancel();
            } catch {}
            return new Response(
              JSON.stringify({ error: "payload_too_large", limit_bytes: MAX_BODY_BYTES }),
              {
                status: 413,
                headers: {
                  "Content-Type": "application/json; charset=utf-8",
                  "Cache-Control": "no-store",
                  ...corsHeaders(),
                },
              },
            );
          }
        }
      }
    } catch {
      // Body was unreadable; we don't actually care about its contents.
    }
  }

  const visit = recordVisit(ip);
  const tz = request.headers.get("x-vercel-ip-timezone") ?? request.headers.get("cf-timezone");
  const now = new Date();
  let hourLocalGuess = now.getUTCHours();
  let weekday = now.getUTCDay();
  if (tz) {
    try {
      const fmt = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        hour: "numeric",
        weekday: "short",
        hour12: false,
      });
      const parts = fmt.formatToParts(now);
      const h = parts.find(p => p.type === "hour")?.value;
      const wd = parts.find(p => p.type === "weekday")?.value;
      if (h) hourLocalGuess = Number(h) % 24;
      if (wd) weekday = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(wd);
    } catch {
      // bad tz from header; fall through with UTC
    }
  }

  const ctx: WeirdContext = {
    userAgent: request.headers.get("user-agent"),
    acceptLanguage: request.headers.get("accept-language"),
    visitCount: visit.count,
    isReturning: visit.isReturning,
    ip,
    hourLocalGuess,
    weekday,
    nowMs: now.getTime(),
  };
  const weird = rollWeird(ctx);

  return new Response(weird.body, {
    status: weird.status,
    headers: {
      "Content-Type": weird.contentType,
      "Cache-Control": "no-store",
      "X-RateLimit-Limit": "30",
      "X-RateLimit-Remaining": String(limit.remaining),
      "X-RateLimit-Reset-Ms": String(limit.resetMs),
      ...rollFakeHeaders(),
      ...corsHeaders(),
    },
  });
}

export async function GET(request: Request) {
  return handle(request);
}

export async function POST(request: Request) {
  return handle(request);
}

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: corsHeaders(),
  });
}
