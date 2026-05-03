"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Result = {
  status: number;
  contentType: string;
  body: string;
  headers: Record<string, string>;
};

const ROLL_VERBS = [
  "Roll the weird",
  "Consult",
  "Petition",
  "Wake it",
  "Knock once",
  "Re-summon",
  "Disturb",
  "Ask, again",
  "Disturb the kettle",
  "Annoy Brenda",
  "Press the button",
  "Sigh, then click",
  "Try once more",
  "Receive",
  "Manifest",
];

const PHANTOM_PHRASES = [
  "you said you'd stop",
  "the kettle is awake",
  "we kept count",
  "this is your idea",
  "Brenda asked about you",
  "the dog knows",
  "do not look up",
  "again?",
  "i can hear the room",
  "leave a window open",
  "soon.",
  "you are doing fine probably",
];

export default function Home() {
  const [result, setResult] = useState<Result | null>(null);
  const [typed, setTyped] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [visits, setVisits] = useState(0);
  const [verb, setVerb] = useState(ROLL_VERBS[0]!);
  const [hue, setHue] = useState(0);
  const [phantom, setPhantom] = useState<{ id: number; text: string; top: number; left: number; dur: number }[]>([]);
  const [eyeOpen, setEyeOpen] = useState(true);
  const [goose, setGoose] = useState({ x: 80, y: 80 });
  const targetRef = useRef({ x: 80, y: 80 });
  const phantomIdRef = useRef(0);

  // hydrate visit counter from localStorage (so it survives refreshes,
  // distinct from the server-side per-IP count that's also creepy).
  useEffect(() => {
    const raw = localStorage.getItem("weird_visits");
    const n = (raw ? parseInt(raw, 10) : 0) + 1;
    localStorage.setItem("weird_visits", String(n));
    setVisits(n);
  }, []);

  // verb morpher
  useEffect(() => {
    const id = setInterval(() => {
      setVerb(ROLL_VERBS[Math.floor(Math.random() * ROLL_VERBS.length)]!);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  // eye blinker
  useEffect(() => {
    let alive = true;
    const tick = () => {
      if (!alive) return;
      setEyeOpen(false);
      setTimeout(() => setEyeOpen(true), 110);
      setTimeout(tick, 1800 + Math.random() * 4500);
    };
    tick();
    return () => {
      alive = false;
    };
  }, []);

  // phantom phrase spawner
  useEffect(() => {
    let alive = true;
    const spawn = () => {
      if (!alive) return;
      const id = ++phantomIdRef.current;
      const ph = {
        id,
        text: PHANTOM_PHRASES[Math.floor(Math.random() * PHANTOM_PHRASES.length)]!,
        top: Math.random() * 80 + 5,
        left: Math.random() * 70 + 5,
        dur: 4 + Math.random() * 6,
      };
      setPhantom((p) => [...p, ph]);
      setTimeout(() => setPhantom((p) => p.filter((x) => x.id !== id)), ph.dur * 1000);
      setTimeout(spawn, 2500 + Math.random() * 5000);
    };
    spawn();
    return () => {
      alive = false;
    };
  }, []);

  // goose follows cursor with lag
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX + 18, y: e.clientY + 14 };
    };
    window.addEventListener("mousemove", onMove);
    let raf: number;
    const step = () => {
      setGoose((g) => ({
        x: g.x + (targetRef.current.x - g.x) * 0.06,
        y: g.y + (targetRef.current.y - g.y) * 0.06,
      }));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // typewriter effect on result body
  useEffect(() => {
    if (!result) {
      setTyped("");
      return;
    }
    setTyped("");
    const text = result.body;
    let i = 0;
    const speed = Math.max(2, Math.min(18, Math.floor(800 / Math.max(60, text.length))));
    const id = setInterval(() => {
      i += speed;
      setTyped(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, 16);
    return () => clearInterval(id);
  }, [result]);

  const roll = useCallback(async () => {
    setLoading(true);
    setErr(null);
    try {
      const res = await fetch("/api/weird", { cache: "no-store" });
      const headers: Record<string, string> = {};
      res.headers.forEach((v, k) => {
        headers[k] = v;
      });
      const body = await res.text();
      setResult({
        status: res.status,
        contentType: res.headers.get("content-type") ?? "",
        body,
        headers,
      });
      setHue((h) => (h + 23 + Math.floor(Math.random() * 47)) % 360);
    } catch (e) {
      setErr(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }, []);

  const isHtml = (result?.contentType ?? "").includes("text/html");
  const isSvg = (result?.contentType ?? "").includes("image/svg");

  return (
    <div
      className="relative flex flex-col flex-1 items-center font-mono text-zinc-100 select-none-on-eye"
      style={{
        minHeight: "100vh",
        background:
          `radial-gradient(1200px 600px at 50% 0%, hsl(${hue} 28% 9%) 0%, #0a0a0a 60%, #050505 100%)`,
        transition: "background 1.4s ease",
      }}
    >
      {/* CRT scanlines + breathing */}
      <div className="pointer-events-none fixed inset-0 z-0 mix-blend-overlay opacity-30 animate-breathe"
           style={{
             backgroundImage:
               "repeating-linear-gradient(0deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 3px)",
           }} />
      {/* vignette */}
      <div className="pointer-events-none fixed inset-0 z-0"
           style={{ background: "radial-gradient(120% 80% at 50% 50%, transparent 50%, rgba(0,0,0,0.7) 100%)" }} />

      {/* phantom drifting phrases */}
      {phantom.map((p) => (
        <div
          key={p.id}
          className="pointer-events-none fixed text-[11px] text-zinc-500/70 z-0"
          style={{
            top: `${p.top}vh`,
            left: `${p.left}vw`,
            animation: `phantom ${p.dur}s ease-in-out forwards`,
            textShadow: "0 0 12px rgba(255,180,180,0.15)",
          }}
        >
          {p.text}
        </div>
      ))}

      {/* corner eye */}
      <div className="fixed top-3 right-4 z-10 text-zinc-400 text-xs flex items-center gap-2">
        <span className="opacity-60">witnessed</span>
        <span aria-hidden className="inline-block w-5 text-center">{eyeOpen ? "👁" : "—"}</span>
      </div>

      {/* goose cursor follower */}
      <div
        className="fixed pointer-events-none z-20 text-2xl"
        style={{
          transform: `translate(${goose.x}px, ${goose.y}px)`,
          transition: "transform 30ms linear",
          textShadow: "0 0 8px rgba(255,255,255,0.15)",
        }}
        aria-hidden
      >
        🪿
      </div>

      <main className="relative z-[1] flex flex-1 w-full max-w-3xl flex-col gap-8 py-16 px-6 sm:px-10">
        <header className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold tracking-tight">
            <span className="opacity-90">/api/</span>
            <span className="text-rose-400 glitch" data-t="weird">weird</span>
          </h1>
          <p className="text-zinc-400 max-w-prose">
            a public, free, mildly haunted API. each call returns a different
            kind of weirdness — fortunes, gaslit follow-ups, ATM screens,
            cursed sigils, fake voicemails, leaked sessions you should not
            be seeing. sometimes it watches back.
          </p>
          <p className="text-xs text-zinc-500">
            you have been here {visits} time{visits === 1 ? "" : "s"} (locally).
            the server has its own count.
          </p>
        </header>

        <section className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-3 items-center">
            <button
              onClick={roll}
              disabled={loading}
              className="rounded-md bg-rose-500/90 hover:bg-rose-400 text-black px-4 py-2 text-sm font-semibold disabled:opacity-50 transition-colors shadow-[0_0_30px_rgba(244,63,94,0.35)]"
            >
              {loading ? "consulting…" : verb}
            </button>
            <code className="text-xs text-zinc-500">GET /api/weird</code>
            <span className="text-xs text-zinc-600">no auth · no schema · rate limited · vibes only</span>
          </div>

          {err && (
            <pre className="text-rose-400 text-sm whitespace-pre-wrap">{err}</pre>
          )}

          {result && (
            <article className="flex flex-col gap-3 rounded-lg border border-zinc-800 p-4 bg-zinc-950/80 backdrop-blur">
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500">
                <span>
                  status:{" "}
                  <strong className={statusClass(result.status)}>{result.status}</strong>
                </span>
                <span>
                  content-type:{" "}
                  <strong className="text-zinc-200">{result.contentType}</strong>
                </span>
                {result.headers["x-vibe-check"] && (
                  <span>
                    vibe:{" "}
                    <strong className="text-zinc-200">{result.headers["x-vibe-check"]}</strong>
                  </span>
                )}
                {result.headers["x-mood"] && (
                  <span>
                    mood:{" "}
                    <strong className="text-zinc-200">{result.headers["x-mood"]}</strong>
                  </span>
                )}
                {result.headers["x-ratelimit-remaining"] && (
                  <span>
                    bucket left:{" "}
                    <strong className="text-zinc-200">{result.headers["x-ratelimit-remaining"]}</strong>
                  </span>
                )}
              </div>

              {isSvg ? (
                <div
                  className="self-center"
                  // SVG is from our own backend; safe to inject.
                  dangerouslySetInnerHTML={{ __html: result.body }}
                />
              ) : isHtml ? (
                <iframe
                  // Sandbox: deny scripts to keep this safe even though we own the source.
                  sandbox=""
                  srcDoc={result.body}
                  className="w-full min-h-[280px] rounded bg-black border border-zinc-800"
                />
              ) : (
                <pre className="text-sm leading-relaxed text-zinc-100 overflow-x-auto whitespace-pre-wrap break-words font-mono">
                  {typed}
                  <span className="inline-block w-2 h-4 bg-rose-400 align-middle ml-0.5 animate-pulse" />
                </pre>
              )}
            </article>
          )}
        </section>

        <section className="flex flex-col gap-2 text-sm text-zinc-400">
          <h2 className="text-zinc-100 font-semibold">try it</h2>
          <pre className="rounded bg-zinc-900/70 border border-zinc-800 p-3 overflow-x-auto text-xs">
{`curl https://your-domain.example/api/weird
curl -X POST https://your-domain.example/api/weird
# rate limit: ~30 burst, ~40/min sustained, per IP`}
          </pre>
          <p className="text-zinc-500 text-xs">
            no api key. responses change content-type unpredictably. sometimes
            json. sometimes a single emoji. sometimes a small SVG with a sigil.
            sometimes the response is about you, specifically. don't read into
            it. (do.)
          </p>
        </section>

        <footer className="text-xs text-zinc-600 pt-4">
          rendered at {new Date().toISOString().replace("T", " ").slice(0, 19)} —
          you may close this tab. the kettle is fine.
        </footer>
      </main>

      <style jsx global>{`
        @keyframes breathe {
          0%, 100% { opacity: 0.22; transform: scale(1.0); }
          50%      { opacity: 0.34; transform: scale(1.005); }
        }
        .animate-breathe { animation: breathe 8s ease-in-out infinite; }

        @keyframes phantom {
          0%   { opacity: 0; transform: translateY(8px); }
          18%  { opacity: 0.7; }
          80%  { opacity: 0.7; }
          100% { opacity: 0; transform: translateY(-12px); }
        }

        .glitch { position: relative; display: inline-block; }
        .glitch::before, .glitch::after {
          content: attr(data-t);
          position: absolute; inset: 0;
          mix-blend-mode: screen;
        }
        .glitch::before {
          color: #f87171; transform: translate(-1.2px, 0);
          animation: g1 4.7s steps(2,end) infinite;
          clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
        }
        .glitch::after {
          color: #38bdf8; transform: translate(1.2px, 0);
          animation: g2 5.3s steps(2,end) infinite;
          clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
        }
        @keyframes g1 { 0%,92%{opacity:0} 95%{opacity:0.8} 96%{transform:translate(-3px,1px)} 97%{transform:translate(2px,-1px)} 100%{opacity:0} }
        @keyframes g2 { 0%,90%{opacity:0} 93%{opacity:0.8} 95%{transform:translate(3px,-1px)} 97%{transform:translate(-2px,1px)} 100%{opacity:0} }
      `}</style>
    </div>
  );
}

function statusClass(s: number): string {
  if (s < 300) return "text-emerald-400";
  if (s < 400) return "text-sky-400";
  if (s < 500) return "text-amber-400";
  return "text-rose-400";
}
