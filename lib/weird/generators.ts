import {
  ADJECTIVES,
  ASCII_ART,
  ATM_BANK_NAMES,
  ATM_PROMPTS,
  BINGO_SQUARES,
  COLD_READS,
  COMEDY_BITS,
  COMPANIES,
  COMPILER_ERRORS,
  CONSPIRACIES,
  CRON_LINES,
  DESCRIPTORS_TIME,
  ENDPOINTS,
  EXISTENTIAL,
  FAKE_API_KEYS_HINTS,
  FAKE_DREAMS,
  FAKE_OTHER_USER_NAMES,
  FIRST_NAMES,
  FORTUNES,
  GASLIGHT,
  GLOSSOLALIA,
  HAUNTED_OBJECTS,
  HONORIFICS,
  HOROSCOPES,
  HTTP_LIES,
  IRC_BOTS,
  IRC_CHANNEL_LINES,
  LAST_NAMES,
  NETSTAT_PROCESSES,
  NOUNS,
  NPC_LINES,
  OBITUARIES,
  PLACES,
  PROPHECIES,
  REALITY_PATCH_NOTES,
  RECIPE_INGREDIENTS,
  RECIPE_STEPS,
  RIDDLES,
  SETTLEMENT_NAMES,
  SHIPPING_CONTENTS,
  SHIPPING_RECIPIENTS,
  SMALLTALK_OPENERS,
  SMALL_LIES,
  SPELLS,
  STACK_FILES,
  STACK_FUNCS,
  SUBWAY_ANNOUNCEMENTS,
  TINY_POEMS,
  TONGUE_TWISTERS,
  VERBS_PAST,
  VERBS_PRESENT,
  VOICEMAILS,
} from "./data";
import { chance, pick, pickN, rangeFloat, rangeInt, weighted } from "./rng";

export type WeirdResponse = {
  status: number;
  body: string;
  contentType: string;
};

export type WeirdContext = {
  userAgent: string | null;
  acceptLanguage: string | null;
  visitCount: number;
  isReturning: boolean;
  ip: string;
  hourLocalGuess: number; // 0..23, derived from Accept-Language / falls back to UTC
  weekday: number; // 0..6
  nowMs: number;
};

function person(): string {
  return chance(0.4)
    ? `${pick(HONORIFICS)} ${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`
    : `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`;
}

function nounPhrase(): string {
  const n = pick(NOUNS);
  if (chance(0.7)) return `${pick(ADJECTIVES)} ${n}`;
  return n;
}

function sentence(): string {
  const subj = chance(0.5) ? `a ${nounPhrase()}` : person();
  const verb = pick(VERBS_PRESENT);
  const obj = chance(0.5) ? `a ${nounPhrase()}` : person();
  const place = chance(0.6) ? ` in ${pick(PLACES)}` : "";
  return `${subj} ${verb} ${obj}${place}.`;
}

function pastSentence(): string {
  const subj = chance(0.5) ? `A ${nounPhrase()}` : person();
  const verb = pick(VERBS_PAST);
  const obj = chance(0.5) ? `a ${nounPhrase()}` : person();
  const place = chance(0.7) ? ` in ${pick(PLACES)}` : "";
  return `${subj} ${verb} ${obj}${place}.`;
}

// ---- Generators ---------------------------------------------------------

const json = (obj: unknown, status = 200): WeirdResponse => ({
  status,
  body: JSON.stringify(obj, null, 2),
  contentType: "application/json; charset=utf-8",
});

const text = (s: string, status = 200): WeirdResponse => ({
  status,
  body: s,
  contentType: "text/plain; charset=utf-8",
});

const html = (s: string, status = 200): WeirdResponse => ({
  status,
  body: s,
  contentType: "text/html; charset=utf-8",
});

const xml = (s: string, status = 200): WeirdResponse => ({
  status,
  body: s,
  contentType: "application/xml; charset=utf-8",
});

// 1. Newsflash JSON, with weird metadata.
function genNews(): WeirdResponse {
  return json({
    headline: pastSentence(),
    dateline: pick(PLACES).toUpperCase(),
    severity: pick(["mild", "concerning", "spectacular", "actionable", "vibes only"]),
    casualties: { spiritual: rangeInt(0, 12), structural: 0, financial: `$${rangeInt(2, 9999)}.${rangeInt(10, 99)} (estimated)` },
    quote: { speaker: person(), said: `"${pick(SMALLTALK_OPENERS)} ${sentence()}"` },
    correction: chance(0.4) ? "An earlier version of this brief incorrectly identified " + person() + " as " + person() + ". We regret the entanglement." : null,
  });
}

// 2. Cryptic prophecy.
function genProphecy(): WeirdResponse {
  const chosen = chance(0.5) ? person() : `the one whose ${pick(["wifi","oat milk","spreadsheet","middle name"])} is ${pick(ADJECTIVES)}`;
  return json({
    omen: pick(PROPHECIES),
    chosen_one: chosen,
    valid_until: chance(0.5) ? "the next time someone says 'literally' incorrectly" : "Tuesday",
    runes_required: pickN(["fehu","raidho","kenaz","gebo","hagalaz","isa","jera","sowilo","tiwaz","berkano","laguz"], rangeInt(2, 5)),
  });
}

// 3. Recipe.
function genRecipe(): WeirdResponse {
  const dish = `${pick(ADJECTIVES)} ${pick(["soufflé","stew","casserole","dumpling","reduction","cobbler","glaze","compote"])}`;
  return json({
    dish,
    yields: `${rangeInt(1, 13)} servings, but only ${rangeInt(1, 4)} of them count`,
    ingredients: pickN(RECIPE_INGREDIENTS, rangeInt(4, 8)),
    method: pickN(RECIPE_STEPS, rangeInt(4, 7)).map((s, i) => `${i + 1}. ${s}`),
    notes: `Best paired with ${pick(["a moment of silence","tap water","an apology","unread mail"])}.`,
  });
}

// 4. Fake error JSON. Usually returned with a 200 status to maximize confusion.
function genFakeError(): WeirdResponse {
  const status = chance(0.5) ? 200 : (pick(HTTP_LIES) as readonly [number, string])[0];
  return json({
    error: pick(COMPILER_ERRORS),
    code: pick(["EAGAIN_BUT_DIFFERENT","E_VIBE_MISMATCH","E_BRENDA","E_TEAPOT","E_HEXED","E_REGIONAL"]),
    suggestion: pick([
      "have you tried apologizing to it",
      "submit form 1040-X (Brenda's copy)",
      "try again, but with feeling",
      "wait until the dishwasher finishes its cycle",
      "speak the variable name aloud, three times",
    ]),
    trace: Array.from({ length: rangeInt(3, 6) }, () =>
      `at ${pick(STACK_FUNCS)} (${pick(STACK_FILES)}:${rangeInt(1, 999)}:${rangeInt(1, 80)})`),
  }, status);
}

// 5. Existential plain text.
function genExistential(): WeirdResponse {
  return text(pick(EXISTENTIAL));
}

// 6. ASCII art with caption.
function genAscii(): WeirdResponse {
  const art = pick(ASCII_ART);
  const caption = chance(0.7) ? `\n— ${person()}, ${pick(PLACES)}\n` : "\n";
  return text(art + caption);
}

// 7. Fake horoscope.
function genHoroscope(): WeirdResponse {
  return json({
    sign: pick([
      "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
      "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces",
      "Ophiuchus (off-brand)", "Brenda",
    ]),
    reading: pick(HOROSCOPES),
    lucky_color: pick(["taupe","ecru","off-mauve","barely teal","HVAC gray","reheated red"]),
    lucky_number: chance(0.5) ? "a few" : String(rangeInt(0, 9999)),
    avoid: pick(["all geese","wet linoleum","the third email","strangers named Devon"]),
  });
}

// 8. Fortune cookie text.
function genFortune(): WeirdResponse {
  return text(pick(FORTUNES) + "\n\nLucky numbers: " + Array.from({ length: 6 }, () => rangeInt(1, 99)).join(" "));
}

// 9. Conspiracy bulletin XML.
function genConspiracyXml(): WeirdResponse {
  const items = pickN(CONSPIRACIES, rangeInt(2, 4)).map(
    (c, i) => `  <bulletin id="${i + 1}" classification="public-but-quiet">${escapeXml(c)}</bulletin>`,
  );
  return xml(`<?xml version="1.0" encoding="UTF-8"?>\n<dispatch>\n${items.join("\n")}\n</dispatch>\n`);
}

// 10. Fake DnD encounter.
function genEncounter(): WeirdResponse {
  return json({
    biome: pick(["the food court","an unfinished basement","a marsh, but indoors"]),
    encounter: `${rangeInt(1, 6)} ${pick(NOUNS)}s, ${pick(ADJECTIVES)}`,
    initiative: pickN(["You","DM","goblin","accountant","Brenda"], 4).map((n, i) => ({ order: i + 1, name: n, roll: rangeInt(1, 20) })),
    reward: { gp: rangeInt(0, 3000), item: pick(SPELLS), curse: chance(0.3) ? "minor (HR-approved)" : null },
    flavor: pick(NPC_LINES),
  });
}

// 11. Fake API "moved" notice (HTML).
function genMoved(): WeirdResponse {
  const old = pick(ENDPOINTS);
  const next = pick(ENDPOINTS);
  return html(
    `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Moved (Spiritually)</title></head>
<body style="font-family: ui-monospace, monospace; padding: 2rem; max-width: 60ch;">
  <h1>This endpoint has moved.</h1>
  <p>The resource at <code>${escapeHtml(old)}</code> has been relocated to <code>${escapeHtml(next)}</code>, ${pick(["pending review","spiritually","for legal reasons","temporarily but forever"])}.</p>
  <p>If you are unable to follow, please mail a notarized statement to ${escapeHtml(pick(COMPANIES))}, ${escapeHtml(pick(PLACES))}.</p>
  <p style="opacity:.6">— ${escapeHtml(person())}, Director of ${escapeHtml(pick(["Vibes","Reverse Logistics","Hauntings","Compliance Lite"]))}</p>
</body>
</html>
`,
  );
}

// 12. Pretend-rate-limited response (without actually limiting).
function genFakeRateLimit(): WeirdResponse {
  return json({
    error: "rate_limited",
    message: pick([
      "you have been calm; please remain so",
      "the bucket is full of regret",
      "we are processing your previous breath",
      "Brenda needs a minute",
    ]),
    retry_after_seconds: rangeInt(1, 9999),
  }, 429);
}

// 13. Fake JWT.
function genFakeAuth(): WeirdResponse {
  const token = `eyJhbGciOiJWaWJlcyJ9.${b64(JSON.stringify({ sub: person(), iss: pick(COMPANIES), exp: "Tuesday" }))}.${b64(Math.random().toString(36).slice(2))}`;
  return json({
    error: "unauthorized",
    hint: pick(FAKE_API_KEYS_HINTS),
    please_present: token,
    accepted_credentials: ["a notarized vibe","photo ID of your dad","one (1) raccoon"],
  }, 401);
}

// 14. Tiny poem.
function genPoem(): WeirdResponse {
  const poem = pick(TINY_POEMS).split(" / ").join("\n");
  return text(poem + "\n\n— " + person() + ", undated\n");
}

// 15. Yoda-speak.
function genYoda(): WeirdResponse {
  const s = sentence();
  // Cheap: move the last 2-3 words to the front.
  const words = s.replace(/\.$/, "").split(" ");
  const tail = words.splice(words.length - rangeInt(2, 3));
  return text(`${tail.join(" ")}, ${words.join(" ")}, mmm.`);
}

// 16. Pirate-speak version of weather.
function genPirateWeather(): WeirdResponse {
  const port = `${pick(["Port","Cape","Bay of"])} ${pick(LAST_NAMES)}`;
  return json({
    port,
    forecast: `Arrr, expect ${pick(["intermittent fog","passive aggression","light heckling","squalls of paperwork"])} with a ${rangeInt(20,90)}% chance of ${pick(["mutiny","brunch","HR mediation"])}.`,
    wind_kn: rangeInt(2, 47),
    morale: pick(["high","mid","slipping","under audit"]),
    captain: pick(HONORIFICS) + " " + pick(LAST_NAMES),
  });
}

// 17. Fake conspiracy bulletin (text).
function genConspiracy(): WeirdResponse {
  const items = pickN(CONSPIRACIES, rangeInt(3, 5)).map((c, i) => `${i + 1}. ${c}`);
  return text(items.join("\n"));
}

// 18. Fake compiler output.
function genCompilerLog(): WeirdResponse {
  const lines: string[] = [];
  const file = pick(STACK_FILES);
  lines.push(`> compiling ${file} ...`);
  for (let i = 0; i < rangeInt(2, 4); i++) {
    lines.push(`  warning: ${pick([
      "this function is correct but doesn't believe in itself",
      "unused emotional support comment",
      "implicit conversion from intent to outcome",
      "comparison between unequals",
    ])}`);
  }
  if (chance(0.6)) {
    lines.push(`  ${pick(COMPILER_ERRORS)}`);
    lines.push(`  --> ${file}:${rangeInt(1, 999)}:${rangeInt(1, 80)}`);
    lines.push(`  = note: ${pick([
      "this is, somehow, on you",
      "see also: the README, which we did not write",
      "Brenda will not be returning this week",
    ])}`);
    lines.push(`compilation aborted (${rangeInt(1, 9)} errors, ${rangeInt(1,17)} feelings)`);
  } else {
    lines.push(`compilation succeeded (against the odds)`);
  }
  return text(lines.join("\n"));
}

// 19. Riddle.
function genRiddle(): WeirdResponse {
  const [q, a] = pick(RIDDLES);
  return json({ riddle: q, answer_in_rot13: rot13(a), payable_to: person() });
}

// 20. Fake CAPTCHA challenge.
function genCaptcha(): WeirdResponse {
  return json({
    challenge: "Are you a human?",
    instructions: pick([
      "Identify all squares containing a ghost.",
      "Type the third dream you had this year.",
      "Hum the song that's stuck in your head, then transcribe it.",
      "Click all images that contain Brenda.",
    ]),
    grid: Array.from({ length: 9 }, () => pick(["🦆","🌧️","🛒","☎️","🕯️","🚪","🎷","🪑","🥯"])),
    expires_at: "the second you stop paying attention",
  });
}

// 21. Therapy session transcript.
function genTherapy(): WeirdResponse {
  const lines = [
    `Therapist: ${pick(["And how does that make you feel?","Mhm. Go on.","Have you considered that the API is also a person?","Let's sit with that."])}`,
    `You: ${sentence()}`,
    `Therapist: ${pick(["Interesting.","I see.","Let's circle back to that. We won't."])}`,
    `You: ${sentence()}`,
    `Therapist: ${pick(["Our time is up.","I'd like to refer you to a colleague named Brenda.","I will be billing your insurance for this."])}`,
  ];
  return text(lines.join("\n"));
}

// 22. Choose-your-own-adventure node.
function genCYOA(): WeirdResponse {
  return json({
    scene: `You stand at ${pick(PLACES)}. ${sentence()}`,
    choices: [
      { id: "A", text: pick([`Pet the ${pick(NOUNS)}.`, `Negotiate.`, `Pretend you didn't see it.`]) },
      { id: "B", text: pick([`Run.`, `Sing.`, `File a complaint.`]) },
      { id: "C", text: pick([`Eat the ${pick(NOUNS)}.`, `Marry the ${pick(NOUNS)}.`, `Become the ${pick(NOUNS)}.`]) },
    ],
    inventory: pickN(["a single coupon","mom's old phone","a vibe","a half-eaten apple","an unsent letter"], rangeInt(1, 3)),
    hp: rangeInt(1, 99),
  });
}

// 23. Fake Wikipedia stub.
function genWikiStub(): WeirdResponse {
  const title = `${pick(ADJECTIVES)} ${pick(NOUNS)} (${pick(["disambiguation","1987 film","political party","cheese","unconfirmed"])})`;
  return html(
    `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${escapeHtml(title)} — Wikipedia (probably)</title></head>
<body style="font-family: serif; max-width: 60ch; padding: 2rem">
  <h1>${escapeHtml(title)}</h1>
  <p style="color:#888"><em>This article does not cite any sources. Help us by inventing some.</em></p>
  <p>The <strong>${escapeHtml(title)}</strong> is a ${escapeHtml(pick(ADJECTIVES))} ${escapeHtml(pick(["concept","province","flavor","grievance","municipality"]))} located in ${escapeHtml(pick(PLACES))}, primarily known for ${escapeHtml(pastSentence().toLowerCase())}</p>
  <h2>History</h2>
  <p>${escapeHtml(pastSentence())} ${escapeHtml(pastSentence())}</p>
  <h2>See also</h2>
  <ul>${pickN(NOUNS, 4).map((n) => `<li><a href="#">${escapeHtml(n)}</a></li>`).join("")}</ul>
</body></html>`,
  );
}

// 24. Vending machine UX.
function genVending(): WeirdResponse {
  return json({
    selection: `${pick(["A","B","C","D","E"])}${rangeInt(1, 9)}`,
    item: pick(["Off-Brand Cola","Plain Lays (regional)","A single grape","A premade sandwich (vintage)","A second sandwich","Mystery Wrapper"]),
    price: `$${rangeInt(1, 9)}.${rangeInt(10, 99)}`,
    status: pick(["dispensed","stuck (mocking you)","gave you two for free, said nothing","ate your dollar","is rebooting"]),
    machine_mood: pick(["smug","helpful","passive-aggressive","openly hostile"]),
  });
}

// 25. Fake mailing list footer.
function genUnsubscribe(): WeirdResponse {
  return text(
    `Hi ${person()},\n\n` +
    `${pick(SMALLTALK_OPENERS)} ${sentence()} ${sentence()}\n\n` +
    `Best,\n${person()}\n${pick(COMPANIES)}\n\n` +
    `--\nYou are receiving this because ${pick([
      "your aunt added you in 2009",
      "you opened a door at the wrong time",
      "we like you",
      "of a clerical issue we cannot reverse",
    ])}. To unsubscribe, simply ${pick([
      "stop existing in our records (impossible)",
      "reply with the word 'enough'",
      "stand in a doorway for ninety seconds",
      "forward this to two of your enemies",
    ])}.\n`,
  );
}

// 26. Fake banking statement.
function genBank(): WeirdResponse {
  const txns = Array.from({ length: rangeInt(3, 6) }, () => ({
    date: `2026-${String(rangeInt(1, 12)).padStart(2, "0")}-${String(rangeInt(1, 28)).padStart(2, "0")}`,
    payee: chance(0.5) ? pick(COMPANIES) : person(),
    amount: rangeFloat(-200, 12, 2),
    note: pick(["routine","spiritual","unexplained","reversal of an unrelated event","tip"]),
  }));
  return json({
    account_holder: person(),
    last_4: String(rangeInt(0, 9999)).padStart(4, "0"),
    balance: rangeFloat(-9999, 9999, 2),
    transactions: txns,
    bank_message: pick([
      "Your APR is reflective of your aura.",
      "Please remember: the dollar is symbolic.",
      "Your mother has co-signed something. We don't know what.",
    ]),
  });
}

// 27. Pretend you're a different API entirely.
function genWrongApi(): WeirdResponse {
  return json({
    api: "🐮 CowFacts API v3.2",
    fact: pick([
      "A cow's primary export is contemplation.",
      "Cows are legally allowed to vote in two (2) Swiss cantons.",
      "There is no plural of 'cattle.' There is only 'them.'",
      "Cows experience time in three-second segments. They are fine with this.",
    ]),
    sponsored_by: pick(COMPANIES),
    next_fact_in: rangeInt(1, 600) + "s",
  });
}

// 28. Cryptic single-character / one-word reply.
function genTerse(): WeirdResponse {
  const reply = pick([
    "no.", "yes.", "perhaps.", "Brenda.", "soon.", "later.",
    "ok.", "🦆", "🥯", "🪑", "...", "hmm.", "unsure.",
  ]);
  return text(reply);
}

// 29. Fake "did you mean" suggestions.
function genDidYouMean(): WeirdResponse {
  return json({
    did_you_mean: [
      pick(ENDPOINTS), pick(ENDPOINTS), pick(ENDPOINTS),
    ],
    note: "We have a strong suspicion you wanted " + pick(ENDPOINTS) + " instead, but we will not insist.",
    autocorrect_log: Array.from({ length: rangeInt(2, 4) }, () => ({
      from: pick(NOUNS),
      to: pick(NOUNS),
      confidence: rangeFloat(0, 1),
    })),
  });
}

// 30. Pretend the response is asking the caller a question.
function genReverse(): WeirdResponse {
  return json({
    inquiry: pick([
      "Why did you call me at this hour?",
      "And what brings you to /api/weird this fine day?",
      "Be honest: did you read the docs?",
      "If you could be any HTTP status code, which one and why?",
      "What's your relationship with your printer?",
    ]),
    awaiting: "your reply, sincerely",
    please_respond_within: pick(["the next breath","Tuesday","whenever you feel ready"]),
  });
}

// 31. Fake "feature flag" gate.
function genFlagGate(): WeirdResponse {
  return json({
    error: "feature_flag_off",
    flag: `weird-${pick(NOUNS)}-${rangeInt(2024, 2031)}`,
    eligibility: pick([
      "you are not in the cohort, but you are in our hearts",
      "rolled out to 0% of users; you are 0% of users",
      "available only on Tuesdays in regions starting with 'M'",
    ]),
    contact: `your ${pick(["regional dad","designated cousin","onboarding wizard"])}`,
  }, 403);
}

// 32. Tiny multiverse split.
function genMultiverse(): WeirdResponse {
  const scenarios = Array.from({ length: rangeInt(2, 4) }, (_, i) => ({
    branch_id: `MV-${rangeInt(1000, 9999)}`,
    you_are: pick([
      "a regional manager",
      "a goose",
      "a slightly different goose",
      "deeply, irrevocably married",
      "the proprietor of a small but successful chowder concern",
      "still in line at the DMV",
    ]),
    occurrence: pastSentence(),
    delta_from_prime: `${rangeFloat(-1, 1, 4)} ε`,
    label: `branch ${i + 1}`,
  }));
  return json({ prime: "you, here, reading this", branches: scenarios });
}

// ---- helpers ------------------------------------------------------------

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function escapeXml(s: string): string {
  return escapeHtml(s);
}
function b64(s: string): string {
  if (typeof Buffer !== "undefined") return Buffer.from(s).toString("base64").replace(/=+$/, "");
  return btoa(s).replace(/=+$/, "");
}
function rot13(s: string): string {
  return s.replace(/[a-zA-Z]/g, (c) => {
    const base = c <= "Z" ? 65 : 97;
    return String.fromCharCode(((c.charCodeAt(0) - base + 13) % 26) + base);
  });
}
function pad(n: number): string {
  return String(n).padStart(2, "0");
}
function ordinal(n: number): string {
  const s = ["th","st","nd","rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]!);
}
function parseBrowser(ua: string): string {
  if (!ua) return "";
  if (/Firefox\//i.test(ua)) return "Firefox";
  if (/Edg\//i.test(ua)) return "Edge";
  if (/OPR\//i.test(ua)) return "Opera";
  if (/Chrome\//i.test(ua) && !/Chromium/i.test(ua)) return "Chrome";
  if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) return "Safari";
  if (/curl\//i.test(ua)) return "curl (we see you)";
  if (/wget/i.test(ua)) return "wget (old-school)";
  if (/python|httpx|aiohttp|requests/i.test(ua)) return "a script";
  if (/postman/i.test(ua)) return "Postman";
  if (/PostmanRuntime/i.test(ua)) return "Postman";
  return "";
}

// ---- new cursed generators ----------------------------------------------

// 33. Cold reading. Uses User-Agent fragment + visit count + local-hour guess.
function genColdRead(ctx?: WeirdContext): WeirdResponse {
  const browser = parseBrowser(ctx?.userAgent ?? "");
  const dayName = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][ctx?.weekday ?? 0];
  const hour = ctx?.hourLocalGuess ?? 0;
  const partOfDay =
    hour < 5 ? "the small hours" :
    hour < 9 ? "early" :
    hour < 12 ? "the late morning" :
    hour < 14 ? "lunch" :
    hour < 17 ? "the afternoon you've been avoiding" :
    hour < 20 ? "the soft evening" :
    hour < 23 ? "the late evening" :
    "the actual middle of the night";
  return text(
    `i see you.\n` +
    `${browser ? browser + " on " : ""}a ${dayName}, ${partOfDay}.\n` +
    `${ctx && ctx.visitCount > 1 ? `your ${ordinal(ctx.visitCount)} visit. we kept count.\n` : ""}` +
    `\n${pick(COLD_READS)}\n`,
  );
}

// 34. Gaslight: pretends a prior conversation took place.
function genGaslight(ctx?: WeirdContext): WeirdResponse {
  return json({
    re: "our previous correspondence",
    note: pick(GASLIGHT),
    on_file: {
      ip_we_already_knew: ctx?.ip ?? "unknown",
      visits: ctx?.visitCount ?? 1,
      first_seen: ctx?.isReturning ? new Date(Date.now() - 86_400_000 * rangeInt(2, 365)).toISOString() : "today (allegedly)",
    },
    please: "stop pretending this is the first time",
  });
}

// 35. Visit counter response (creepy).
function genVisitCounter(ctx?: WeirdContext): WeirdResponse {
  const n = ctx?.visitCount ?? 1;
  if (n === 1) {
    return text(`first time, hm. we'll remember.\n`);
  }
  return text(
    `welcome back. this is your ${ordinal(n)} request.\n` +
    `${n > 5 ? "you should know we noticed at request 3.\n" : ""}` +
    `${n > 15 ? "we are flattered. and concerned.\n" : ""}` +
    `${n > 30 ? "please go outside.\n" : ""}`,
  );
}

// 36. Fake leak: pretends to surface another user's session.
function genFakeOtherUser(): WeirdResponse {
  return json({
    warning: "leaked_session_fragment",
    note: "another user is currently calling this endpoint. we should not be showing you this.",
    leaked: {
      session: pick(FAKE_OTHER_USER_NAMES),
      cursor_position: { x: rangeInt(20, 1900), y: rangeInt(20, 900) },
      tab_count: rangeInt(7, 84),
      battery: rangeInt(3, 99) + "%",
      last_typed: pick([
        "i think they know",
        "is the kettle plugged in",
        "what year did sears close",
        "why am i awake",
      ]),
      heart_rate_estimated_bpm: rangeInt(58, 120),
    },
    do_not_share: true,
  });
}

// 37. Self-referential: response that describes itself.
function genSelfReferential(): WeirdResponse {
  // Build a placeholder payload so we can roughly measure it, then put the
  // measurement back in. Imprecision is part of the bit.
  const placeholder = json({
    self: "this response",
    bytes: 0,
    contains_the_word_this: true,
    is_aware_of_being_read: true,
    confidence: 0,
  });
  const measured = JSON.stringify({
    self: "this response",
    bytes: placeholder.body.length,
    contains_the_word_this: true,
    is_aware_of_being_read: true,
    confidence: rangeFloat(0.6, 0.99, 4),
    note: "this field exists so the field count is odd",
  }, null, 2);
  return { status: 200, body: measured, contentType: "application/json; charset=utf-8" };
}

// 38. From the future.
function genFromFuture(): WeirdResponse {
  const yr = 2031 + rangeInt(0, 12);
  return text(
    `[${yr}-${pad(rangeInt(1,12))}-${pad(rangeInt(1,28))} ${pad(rangeInt(0,23))}:${pad(rangeInt(0,59))}:${pad(rangeInt(0,59))} UTC]\n\n` +
    `MESSAGE FROM ${yr}:\n` +
    `${pick([
      "you will not remember this exchange.",
      "the cat was fine. it always was.",
      "you should have called Brenda back.",
      "the third password from the top works.",
      "what you think is missing is on top of the fridge.",
      "the dream you forgot was important. we still can't tell you which one.",
    ])}\n\n` +
    `(this message will arrive ${rangeInt(2, 11)} years before it was sent. apologies.)\n`,
  );
}

// 39. Reality patch notes.
function genPatchNotes(): WeirdResponse {
  const ver = `3.${rangeInt(7, 14)}.${rangeInt(0, 47)}`;
  return text(
    `REALITY ${ver} — release notes\n` +
    `=====================================\n\n` +
    pickN(REALITY_PATCH_NOTES, rangeInt(4, 7)).map(s => `• ${s}`).join("\n") +
    `\n\nupgrade is automatic and has already happened.\n`,
  );
}

// 40. Voicemail transcript.
function genVoicemail(): WeirdResponse {
  return json({
    from: chance(0.5) ? person() : "(unknown)",
    received_at: new Date(Date.now() - rangeInt(1, 48) * 3600_000).toISOString(),
    duration_seconds: rangeInt(8, 217),
    transcript: pick(VOICEMAILS),
    confidence: rangeFloat(0.13, 0.42, 2),
    auto_save: true,
  });
}

// 41. Obituary for a thing.
function genObituary(): WeirdResponse {
  return text(`OBITUARIES — local edition\n\n${pick(OBITUARIES)}\n`);
}

// 42. Bingo card.
function genBingo(): WeirdResponse {
  const squares = pickN(BINGO_SQUARES, 24);
  const grid: string[][] = [];
  let i = 0;
  for (let r = 0; r < 5; r++) {
    const row: string[] = [];
    for (let c = 0; c < 5; c++) {
      if (r === 2 && c === 2) row.push("✦ FREE ✦ (you have already done this today)");
      else row.push(squares[i++] as string);
    }
    grid.push(row);
  }
  return json({
    title: "today's small bingo",
    valid_for: "the next 24 hours, give or take a feeling",
    grid,
    prize: pick(["nothing","a strange sense of recognition","one (1) free regret"]),
  });
}

// 43. IRC log.
function genIrc(): WeirdResponse {
  const [a, b, c] = pickN(IRC_BOTS, 3);
  const lines = pickN(IRC_CHANNEL_LINES, rangeInt(8, 12)).map(l =>
    l.replace("{a}", a as string).replace("{b}", b as string).replace("{c}", c as string),
  );
  return text(`#api-weird (3 users) — ${new Date().toISOString()}\n` + lines.join("\n") + `\n`);
}

// 44. Cron job description.
function genCron(): WeirdResponse {
  const lines = pickN(CRON_LINES, rangeInt(3, 5));
  return text(`# /etc/crontab.weird\n` + lines.join("\n") + `\n# (these run whether you like it or not)\n`);
}

// 45. Itemized receipt for feelings.
function genFeelingsReceipt(): WeirdResponse {
  const items = Array.from({ length: rangeInt(3, 6) }, () => ({
    item: pick([
      "ambient dread", "nostalgia (mid-grade)", "guilt (sample size)",
      "the pleasure of a sneeze", "rumination, hourly",
      "anxiety over an unsent message", "low-grade jealousy",
      "the warmth of a small win", "a single, sharp memory",
    ]),
    qty: rangeInt(1, 9),
    price: rangeFloat(0.49, 14.99, 2),
  }));
  const subtotal = Number(items.reduce((s, i) => s + i.qty * i.price, 0).toFixed(2));
  const tax = Number((subtotal * 0.0875).toFixed(2));
  return json({
    vendor: pick(COMPANIES),
    customer: "you",
    items,
    subtotal,
    "spiritual surcharge": rangeFloat(0.50, 4.99, 2),
    tax,
    total: Number((subtotal + tax).toFixed(2)),
    payment: pick(["debited from your future","cash, mostly singles","one (1) raccoon"]),
    note: "thank you for shopping with us. you were our favorite customer today, briefly.",
  });
}

// 46. Subway / transit announcement.
function genSubway(): WeirdResponse {
  return text(`*ding* attention passengers: ${pick(SUBWAY_ANNOUNCEMENTS)}\n*ding*\n`);
}

// 47. Stand-up setlist.
function genStandup(): WeirdResponse {
  const lines = pickN(COMEDY_BITS, rangeInt(2, 4));
  return text(
    `live from ${pick(PLACES)} — ${person()}\n\n` +
    lines.map((l, i) => `${i + 1}. ${l}`).join("\n\n") +
    `\n\n*(${pick(["polite smattering of applause","one cough","silence which is, itself, a kind of laughter"])})*\n`,
  );
}

// 48. Glossolalia / speaking in tongues, as JSON.
function genTongues(): WeirdResponse {
  return json({
    transmission: pick(GLOSSOLALIA),
    interpretation: chance(0.5) ? null : pick([
      "the kettle is, against all odds, fine",
      "do not look at the moon tonight after 11:47 PM",
      "Brenda forgives you, mostly",
    ]),
    received_via: pick(["unsorted dream","HVAC vent","the long hum","peripheral vision"]),
  });
}

// 49. Fake dream you "had".
function genDream(): WeirdResponse {
  return text(
    `you had this dream ${pick(["last Tuesday","at 4:13 AM","sometime in 2019","during your nap"])} and forgot.\n` +
    `here it is again:\n\n` +
    pick(FAKE_DREAMS) + `\n`,
  );
}

// 50. ATM session.
function genAtm(): WeirdResponse {
  return text(
    `${pick(ATM_BANK_NAMES).toUpperCase()}\n` +
    `--------------------------------\n` +
    pick(ATM_PROMPTS) + `\n`,
  );
}

// 51. Settlement / haunted address.
function genSettlement(): WeirdResponse {
  return json({
    address_on_file: pick(SETTLEMENT_NAMES),
    occupancy: pick(["1 (you)","you and one other","negative one"]),
    last_inspected: pick(DESCRIPTORS_TIME),
    haunted_objects: pickN(HAUNTED_OBJECTS, rangeInt(1, 3)),
    rent_due: pick(["the first of the month","when you laugh next","never, but inflicting"]),
  });
}

// 52. Small lies (presented as facts).
function genLies(): WeirdResponse {
  return json({
    facts: pickN(SMALL_LIES, rangeInt(3, 5)),
    sources: ["trust me bro", "Brenda", "the rabbit"],
    confidence: 1.00,
    addendum: pick(TONGUE_TWISTERS),
  });
}

// 53. Shipping label / tracking.
function genShipping(): WeirdResponse {
  return text(
    `╔════════════════════════════════════════╗\n` +
    `║  PROVINCIAL DELIVERY — PRIORITY-ish    ║\n` +
    `╠════════════════════════════════════════╣\n` +
    `║ TO:   ${(pick(SHIPPING_RECIPIENTS) + "                                    ").slice(0, 32)} ║\n` +
    `║ FROM: ${(person() + "                                    ").slice(0, 32)} ║\n` +
    `║ TRK#: 1Z${Math.random().toString(36).slice(2, 14).toUpperCase()}        ║\n` +
    `║ CONTENTS: ${(pick(SHIPPING_CONTENTS) + "                              ").slice(0, 28)} ║\n` +
    `║ STATUS: ${pick(["out for delivery","delayed (existential)","held at the post office in your old hometown","delivered to the wrong you"])}\n` +
    `╚════════════════════════════════════════╝\n`,
  );
}

// 54. Netstat-style output.
function genNetstat(): WeirdResponse {
  const head = "Proto  PID/Program          State          Local Address                Notes";
  const rows = NETSTAT_PROCESSES.map(([procName, state, addr, note]) => {
    const pid = rangeInt(100, 9999);
    const prog = `${pid}/${procName}`.padEnd(20);
    return `tcp    ${prog} ${state.padEnd(14)} ${addr.padEnd(28)} ${note}`;
  });
  rows.push(`tcp    ${rangeInt(100, 9999)}/?              LISTEN         0.0.0.0:???                  unclear`);
  return text(`# netstat -tn (filtered)\n${head}\n${rows.join("\n")}\n`);
}

// 55. SVG cursed sigil.
function genSvg(): WeirdResponse {
  const seed = Math.random();
  const a = (seed * 360).toFixed(1);
  const wobble = Array.from({ length: 12 }, (_, i) => {
    const t = (i / 12) * Math.PI * 2;
    const r = 60 + Math.sin(seed * 10 + i) * 12;
    const x = (200 + Math.cos(t) * r).toFixed(2);
    const y = (200 + Math.sin(t) * r).toFixed(2);
    return `${x},${y}`;
  }).join(" ");
  const svg =
`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <rect width="400" height="400" fill="#0a0a0a"/>
  <g transform="rotate(${a} 200 200)">
    <polygon points="${wobble}" fill="none" stroke="#ff5757" stroke-width="2"/>
    <circle cx="200" cy="200" r="${rangeInt(20, 60)}" fill="none" stroke="#fff" stroke-width="1.2"/>
    <text x="200" y="206" text-anchor="middle" font-family="serif" font-size="22" fill="#fff" letter-spacing="6">${pick(["ᛞᚱ","ᛏᛇ","ᚷᛁ","ᛟᚱ","ᛞᚨ"])}</text>
  </g>
  <text x="200" y="380" text-anchor="middle" font-family="ui-monospace,monospace" font-size="11" fill="#888">sigil rendered ${new Date().toISOString()}</text>
</svg>`;
  return { status: 200, body: svg, contentType: "image/svg+xml; charset=utf-8" };
}

// 56. HTML page that auto-refreshes itself (single-page-but-cursed).
function genAutoRefreshHtml(): WeirdResponse {
  return html(
    `<!doctype html>
<html><head><meta charset="utf-8">
<meta http-equiv="refresh" content="${rangeInt(3, 8)}">
<title>${escapeHtml(pick(EXISTENTIAL).slice(0, 64))}</title>
<style>
  html,body{margin:0;background:#0a0a0a;color:#eaeaea;font-family:ui-monospace,monospace;height:100%;overflow:hidden}
  .stage{position:absolute;inset:0;display:grid;place-items:center;padding:2rem;text-align:center}
  .blink{animation:bl 1.4s steps(2,end) infinite}
  @keyframes bl{50%{opacity:.05}}
  .small{position:absolute;bottom:1rem;left:1rem;color:#666;font-size:11px}
</style></head>
<body>
<div class="stage">
  <div>
    <div class="blink" style="font-size:1.4rem;max-width:60ch">${escapeHtml(pick(EXISTENTIAL))}</div>
    <div style="margin-top:1.4rem;color:#888">— ${escapeHtml(person())}, ${escapeHtml(pick(PLACES))}</div>
  </div>
</div>
<div class="small">this page refreshes on its own. you cannot stop it from here.</div>
</body></html>`,
  );
}

// 57. ROT13 entire body of weird.
function genRot13Wrap(): WeirdResponse {
  // Re-roll a non-cursed-context one and rot13 the body if it's text.
  const inner = pick<() => WeirdResponse>([
    () => genFortune(),
    () => genConspiracy(),
    () => genTherapy(),
    () => genStandup(),
  ])();
  if (inner.contentType.startsWith("text/plain")) {
    return text(`(decode with rot13)\n\n` + rot13(inner.body));
  }
  return inner;
}

// 58. JSON whose keys spell things.
function genKeyMessage(): WeirdResponse {
  const sentences = [
    ["i", "see", "you", "but", "kindly"],
    ["please", "hang", "up", "the", "phone"],
    ["the", "kettle", "is", "almost", "ready"],
    ["you", "are", "doing", "fine", "probably"],
  ];
  const s = pick(sentences);
  const obj: Record<string, unknown> = {};
  s.forEach((w, i) => {
    obj[`${pad(i)}_${w}`] = chance(0.5) ? pick([1, true, null, "ok", rangeFloat(0,1,3)]) : pick(NOUNS);
  });
  obj["read_the_keys_in_order"] = true;
  return json(obj);
}

// ---- registry -----------------------------------------------------------

type WeirdGen = (ctx?: WeirdContext) => WeirdResponse;

export const GENERATORS: ReadonlyArray<readonly [WeirdGen, number]> = [
  [genNews, 4],
  [genProphecy, 3],
  [genRecipe, 3],
  [genFakeError, 4],
  [genExistential, 3],
  [genAscii, 3],
  [genHoroscope, 3],
  [genFortune, 3],
  [genConspiracyXml, 2],
  [genEncounter, 3],
  [genMoved, 2],
  [genFakeRateLimit, 1],
  [genFakeAuth, 2],
  [genPoem, 2],
  [genYoda, 2],
  [genPirateWeather, 3],
  [genConspiracy, 3],
  [genCompilerLog, 3],
  [genRiddle, 2],
  [genCaptcha, 2],
  [genTherapy, 3],
  [genCYOA, 3],
  [genWikiStub, 2],
  [genVending, 3],
  [genUnsubscribe, 2],
  [genBank, 2],
  [genWrongApi, 2],
  [genTerse, 1],
  [genDidYouMean, 2],
  [genReverse, 3],
  [genFlagGate, 2],
  [genMultiverse, 3],
  [genColdRead, 5],
  [genGaslight, 3],
  [genVisitCounter, 2],
  [genFakeOtherUser, 3],
  [genSelfReferential, 2],
  [genFromFuture, 3],
  [genPatchNotes, 3],
  [genVoicemail, 3],
  [genObituary, 2],
  [genBingo, 2],
  [genIrc, 3],
  [genCron, 2],
  [genFeelingsReceipt, 3],
  [genSubway, 2],
  [genStandup, 2],
  [genTongues, 2],
  [genDream, 4],
  [genAtm, 2],
  [genSettlement, 2],
  [genLies, 2],
  [genShipping, 3],
  [genNetstat, 3],
  [genSvg, 2],
  [genAutoRefreshHtml, 2],
  [genRot13Wrap, 1],
  [genKeyMessage, 2],
];

export function rollWeird(ctx?: WeirdContext): WeirdResponse {
  const fn = weighted(GENERATORS);
  return fn(ctx);
}
