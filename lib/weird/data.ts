// Big pools of raw weirdness. Each generator in generators.ts samples and
// recombines from these so the response space is combinatorial, not a fixed list.
// Keep entries SFW-ish; this API is meant to confuse, not offend.

export const NOUNS = [
  "raccoon", "wizard", "spreadsheet", "kettle", "moon", "duck", "subway",
  "philosopher", "barnacle", "bishop", "pancake", "hamster", "intern",
  "vortex", "saxophone", "cactus", "telescope", "uncle", "courier",
  "modem", "grandmother", "hedgehog", "auditor", "sock", "mailman",
  "octopus", "jury", "kangaroo", "warlock", "consultant", "cabbage",
  "valet", "lich", "barista", "submarine", "gargoyle", "accountant",
  "raven", "fishmonger", "comet", "lawyer", "blacksmith", "paladin",
  "platypus", "regional manager", "necromancer", "bagel", "dishwasher",
  "ghost", "DJ", "shepherd", "bureaucrat", "stoat", "ferry",
  "alchemist", "yogurt", "marquess", "linebacker", "lemur", "cellist",
  "pickpocket", "vending machine", "ice fisher", "mongoose", "dentist",
  "cryptid", "minotaur", "fishing pole", "lighthouse keeper", "vet",
  "ostrich", "stoplight", "calligrapher", "scarecrow", "warden",
];

export const ADJECTIVES = [
  "haunted", "off-brand", "incandescent", "unverified", "lukewarm",
  "screaming", "uninsured", "regional", "fluorescent", "discontinued",
  "passive-aggressive", "arthritic", "deeply confused", "feral",
  "non-Newtonian", "freelance", "venture-backed", "load-bearing",
  "refurbished", "FDA-compliant", "underclocked", "self-aware",
  "diabetic", "extremely brave", "unethically sourced", "moonlit",
  "ergonomic", "deprecated", "audibly damp", "structurally honest",
  "knock-off", "irrationally exuberant", "morally flexible", "court-ordered",
  "disgruntled", "well-insured", "suspicious", "barely legal",
  "tax-exempt", "weather-resistant", "concerningly polite", "off-the-clock",
  "low-key cursed", "open-source", "B-tier", "vaguely Italian",
  "mildly radioactive", "AI-enhanced", "sustainably stolen",
];

export const VERBS_PRESENT = [
  "negotiates with", "pickpockets", "files a complaint against",
  "is suing", "anoints", "recursively unfollows", "garnishees the wages of",
  "reverse-engineers", "double-clicks on", "eulogizes", "prescribes ointment to",
  "subleases", "audits", "panic-sells", "ghostwrites for",
  "performs the eucharist on", "reboots", "unionizes", "photoshops",
  "translates into Latin", "sets off the smoke alarm of", "out-tipped",
  "confesses to", "marries", "mansplains kayaking to", "hot-glues",
  "pre-orders a sequel to", "unlists", "rebrands", "carbon-offsets",
  "files a 1099 against", "speed-runs", "factory-resets",
];

export const VERBS_PAST = [
  "negotiated with", "pickpocketed", "filed a complaint against",
  "sued", "anointed", "recursively unfollowed", "garnished the wages of",
  "reverse-engineered", "double-clicked on", "eulogized", "prescribed ointment to",
  "subleased", "audited", "panic-sold", "ghostwrote for",
  "performed the eucharist on", "rebooted", "unionized", "photoshopped",
  "translated into Latin", "set off the smoke alarm of",
  "confessed to", "married", "hot-glued", "pre-ordered a sequel to",
  "unlisted", "rebranded", "carbon-offset", "filed a 1099 against",
  "speed-ran", "factory-reset",
];

export const PLACES = [
  "an Applebee's parking lot", "the back of a U-Haul", "a Cracker Barrel",
  "the spiritual realm", "Newark", "a CVS at 3:47 AM",
  "the discontinued aisle", "a folding chair at Costco",
  "the bathroom of a Blockbuster", "the customer service line at the DMV",
  "a Marriott conference room", "row 14, seat C", "the express lane",
  "an unfinished basement", "the loading dock", "a Sears that has been closed for 11 years",
  "the kiddie pool", "Greater Cincinnati", "the corner of First and Main",
  "an unattended food truck", "Aisle 7", "the parking garage exit",
  "a janitor's closet", "the hospital cafeteria", "an airport Cinnabon",
  "Long John Silver's", "a Dave & Buster's at noon",
  "the meditation room of a regional airport", "a Petsmart adoption event",
];

export const HONORIFICS = [
  "Dr.", "Senator", "Pastor", "Lieutenant", "Captain", "His Holiness",
  "Esteemed", "Comrade", "Madam", "Right Honourable", "Auntie",
  "Old Man", "Big", "Little", "Coach", "Detective", "DJ",
  "Reverend Mother", "Sergeant", "Notary Public",
];

export const FIRST_NAMES = [
  "Brenda", "Theodore", "Mortimer", "Linda", "Brent", "Hilda", "Klaus",
  "Eunice", "Dwayne", "Margorie", "Lance", "Bertha", "Reginald",
  "Tasha", "Cody", "Norma", "Gareth", "Patrice", "Ricky",
  "Wendell", "Janet", "Trent", "Hyacinth", "Roy", "Fiona",
  "Bradley", "Phyllis", "Devon", "Cleopatra", "Hank", "Beverly",
];

export const LAST_NAMES = [
  "Pemberton", "Schwartz", "Goblin", "Crumb", "von Hapsburg", "Pickle",
  "Worthington", "McElroy", "Moonjuice", "Tang", "Winterbottom",
  "Krzyzewski", "Banana", "Steinkamp", "Beard", "Ohms", "Greasely",
  "Glasshouse", "Esquire", "Volkova", "Tundra", "Moose",
];

export const FORTUNES = [
  "Today, you will accidentally make a stranger cry, but in a good way.",
  "A goose owes you money. You do not yet know this goose.",
  "The thing under the sink? You're gonna want to deal with that on Tuesday.",
  "You will be promoted, but only by a man who isn't real.",
  "Your shoes are talking about you when you're not in them.",
  "Everyone you've ever met is, at this exact moment, thinking about a sandwich.",
  "The next text you receive contains a typo that will define your decade.",
  "A man named 'Greg' will determine the rest of your life. You will never meet him.",
  "Your future is bright but slightly off-center, like a poorly framed photo.",
  "The dishwasher knows what you did. It is willing to negotiate.",
  "You will become briefly famous in a country you cannot locate on a map.",
  "An animal is currently making a wish on you.",
  "Stop checking the fridge. The fridge is fine. The fridge has not changed.",
  "A document with your name on it is sitting in a drawer in Switzerland.",
  "Tomorrow, ignore the first three pieces of advice you are given.",
  "The mole on your back is not yours. It belongs to a child named Edmund.",
  "Your spirit animal has been recalled by the manufacturer.",
  "The next time you wave at someone, they will not be waving at you.",
  "A bee, somewhere, has filed a complaint about you. It is being processed.",
  "You will, at some point this week, lock eyes with a possum and forge a quiet, permanent understanding.",
];

export const CONSPIRACIES = [
  "Birds were real until 2003. The replacements are excellent.",
  "Every road in Ohio leads, eventually, to the same Arby's.",
  "The moon is rented. The lease ends in 2031.",
  "Pringles are tongue-shaped because of an unsettled lawsuit.",
  "There is a man named Phillip who personally approves every single sneeze.",
  "Toll booths are emotional checkpoints. The dollar is symbolic.",
  "Microwaves dream of being submarines.",
  "Inside every bowling alley is the same single, cosmically tired man.",
  "Bagels were invented as a hostile message to muffins.",
  "The number 17 is taking a personal day. Use 16 or 18 in its place.",
  "Squirrels remember your name but choose not to use it.",
  "Every dishwasher contains a single, undocumented spoon from a parallel timeline.",
  "Wisdom teeth are hostage tokens. Submit to the trade.",
  "Mall escalators count how many times you go up vs. down. The ratio matters.",
  "Receipts you don't take are still issued — just to a man named Trevor.",
  "There is exactly one cloud. You are looking at angles of it.",
];

export const PROPHECIES = [
  "When the third Tuesday after the second eclipse passes silently, the chosen one shall finally remember to charge their toothbrush.",
  "It is written: a man with mismatched socks shall enter the conference room, and the merger will fail.",
  "Beware the second Wednesday of any month containing the letter R, for therein lies the rebate.",
  "The prophecy is fulfilled when the lukewarm coffee meets the cold croissant in the same hand.",
  "On the day the printer hums but does not print, the kingdom shall change hands.",
  "When the dog refuses the treat, listen. The dog is the only one paying attention.",
  "The seventh time you check your email this hour, look up. Someone in the room knows.",
  "A child shall ask a question no adult can answer, and the silence shall last for three blinks.",
];

export const ASCII_ART = [
  // tiny cat
  String.raw`
   /\_/\
  ( o.o )
   > ^ <
`,
  // shrugging
  String.raw`
  ¯\_(ツ)_/¯
`,
  // goose
  String.raw`
       _____
      /     \__
     |  ()()  o\
      \      __/
       \____/
        ||||
`,
  // tombstone
  String.raw`
   _______
  /  R.I. \
 |   P.    |
 |  HERE   |
 |  LIES   |
 |  YOUR   |
 |   API   |
 |  CALL   |
_|_________|_
`,
  // ufo
  String.raw`
       _____
      /     \
     | () () |
      \  ^  /
   ___|||||||___
  /             \
`,
  // skull
  String.raw`
    .-.
   (o.o)
    |=|
   __|__
 //.=|=.\\
// .=|=. \\
\\ .=|=. //
 \\(_=_)//
  (:| |:)
   || ||
   () ()
   || ||
   || ||
  ==' '==
`,
  // mushroom
  String.raw`
     _.-^^---....,,--
 _--                  --_
<                        >)
|                         |
 \._                   _./
    '''--. . , ; .--'''
          | |   |
       .-=||  | |=-.
       '-=#$%&%$#=-'
          | ;  :|
 _____.,-#%&$@%#&#~,._____
`,
];

export const RECIPE_INGREDIENTS = [
  "1 cup of fluorescent lighting", "3 tbsp regret", "a pinch of unfiled paperwork",
  "the warmth of a recently-vacated chair", "1 (1) cup of off-brand cola",
  "the sound of a Roomba giving up", "2 vibes (room temperature)",
  "a single, unplaceable smell", "the static between radio stations",
  "one (1) email you should have sent on Tuesday", "a fistful of expired coupons",
  "the ghost of a sneeze", "an unranked tennis player",
  "the second-oldest credit card in your wallet",
  "a noise the dishwasher only makes once a year",
  "approximately 4 (four) seagulls", "a stranger's WiFi password",
  "a jar of feelings (drained)", "the look your dad gives the bill",
];

export const RECIPE_STEPS = [
  "Preheat the oven, but only emotionally.",
  "Knead the dough until it apologizes.",
  "Stare at the mixture until it admits what it is.",
  "Add the regret. Do not stir. Wait.",
  "Place in the oven for between 4 and 47 minutes.",
  "Whisk vigorously while making eye contact with the whisk.",
  "Allow to rest in a quiet drawer for one (1) calendar quarter.",
  "Garnish with whatever you find in the freezer that you don't recognize.",
  "Serve at the temperature of a recently-paid-off car.",
  "Plate, then immediately question the plate.",
];

export const HTTP_LIES = [
  // [code, text]
  [200, "OK"],
  [201, "Created (under duress)"],
  [202, "Accepted (provisionally)"],
  [203, "Non-Authoritative Information (don't cite this)"],
  [204, "No Content (we tried, nothing was there)"],
  [206, "Partial Content (the rest is in the other warehouse)"],
  [207, "Multi-Status (some good news, some not)"],
  [218, "This is fine"],
  [301, "Moved Permanently (it's complicated)"],
  [302, "Found (after extensive searching)"],
  [303, "See Other (anywhere but here)"],
  [307, "Temporary Redirect (we'll be right back)"],
  [402, "Payment Required (cash only)"],
  [403, "Forbidden (by my mother)"],
  [404, "Not Found (probably never existed)"],
  [410, "Gone (and frankly relieved)"],
  [418, "I'm a teapot"],
  [420, "Enhance Your Calm"],
  [421, "Misdirected Request (try the next building over)"],
  [423, "Locked (I lost the key)"],
  [429, "Too Many Requests (please)"],
  [451, "Unavailable For Legal Reasons"],
  [499, "Client Closed Request (rude)"],
  [500, "Internal Server Error (something is shaking)"],
  [503, "Service Unavailable (we're at lunch)"],
  [508, "Loop Detected (the server is dreaming)"],
  [521, "Web Server Is Down (it lay down)"],
  [599, "Network Connect Timeout (the cable yawned)"],
] as const;

export const FAKE_HEADERS = [
  ["X-Vibe-Check", "passed"],
  ["X-Vibe-Check", "failed"],
  ["X-Vibe-Check", "inconclusive"],
  ["X-Reality-Index", () => Math.random().toFixed(6)],
  ["X-Mood", () => pickStr(["wistful", "vindicated", "moist", "feral", "cordial", "haunted"])],
  ["X-Powered-By", "vibes and a single AAA battery"],
  ["X-Powered-By", "a man named Greg"],
  ["X-Powered-By", "approximately 47 (forty-seven) ducks"],
  ["X-Geo-IP", "the back of a U-Haul"],
  ["X-Approved-By", "His Holiness, Brent"],
  ["X-Server-Mood", "off-the-clock"],
  ["X-Refrigerator-Status", "humming"],
  ["X-Spider-Count", () => String(Math.floor(Math.random() * 9))],
  ["X-Cache", "MISS (the cache is taking a personal day)"],
  ["X-Trace-Id", () => "trc_" + Math.random().toString(36).slice(2, 14)],
] as const;

function pickStr(arr: readonly string[]): string {
  return arr[Math.floor(Math.random() * arr.length)] as string;
}

export const COMPILER_ERRORS = [
  "error[E0381]: borrowed value does not love you back",
  "TypeError: cannot read property 'meaning' of undefined",
  "SyntaxError: unexpected token, but I forgive it",
  "ReferenceError: Brenda is not defined",
  "MemoryError: heap is sad",
  "PanicError: thread 'main' panicked, called the wrong cousin 'aunt'",
  "AssertionError: expected 4, got 'a feeling'",
  "FatalError: process exited with code 17 (the seventeenth)",
  "Warning: this code compiles, but at what cost",
  "InternalError: out of vibes",
];

export const STACK_FUNCS = [
  "negotiate_with_dishwasher", "validate_intent", "summon_brenda",
  "tokenize_silence", "compute_average_haunting", "fetchUserSoul",
  "marshal_feelings", "deserialize_birthday_cake", "broadcastWisdom",
  "rebalance_chakras", "lookup_yoga_pose", "verify_humanity",
  "estimate_remaining_milk", "garbage_collect_regrets",
];

export const STACK_FILES = [
  "src/main.ts", "lib/intent.ts", "modules/dishwasher.go",
  "core/spirit.rs", "internal/brenda/Brenda.java",
  "src/utils/marshal.ts", "vendor/feelings/index.js",
  "controllers/destiny_controller.rb", "pkg/silence/silence.go",
];

export const FAKE_API_KEYS_HINTS = [
  "the password is your mother's middle dream",
  "valid keys must contain at least one (1) raccoon",
  "all valid keys begin with the letter ?",
  "your key has been received and respectfully laminated",
  "key rotated; please ask your nearest stranger for the new one",
];

export const SPELLS = [
  "MAGIC MISSILE",
  "DETECT MOISTURE",
  "SUMMON LANDLORD",
  "REVEAL TRUE NAME (LIMITED EDITION)",
  "BURGER OF HOLDING",
  "SLEEP (BUT WORK SLEEP)",
  "PRESTIDIGITATION (HR APPROVED)",
  "REMOTE LIGHTNING",
  "MILD ENCHANTMENT",
  "FETCH (CANTRIP)",
];

export const NPC_LINES = [
  "I used to be an adventurer like you, then I took an arrow to the LinkedIn.",
  "Have you tried turning yourself off and on again?",
  "There's a chest in the basement. I'd open it. I won't.",
  "My uncle bought it from a wizard who wouldn't make eye contact.",
  "Don't go near the well. The well is going through some things.",
  "I'd offer you a quest, but my therapist said I need to set boundaries.",
];

export const ENDPOINTS = [
  "/api/dread", "/api/v3/manifest-destiny", "/internal/brenda",
  "/api/lukewarm", "/edge/cosmic", "/v9/feelings",
  "/api/refund", "/api/curse", "/api/v0/screaming",
  "/api/manifold", "/api/regret", "/oracle/say",
];

export const COMPANIES = [
  "Blarrcorp", "Wifty Industries", "Kettlemoth & Sons",
  "Glasshouse Holdings, LLC", "FeralByte", "Tundra Notarial",
  "Pemberton Lukewarm", "Off-Brand Logistics, Inc.",
  "Volkova Vibes Group", "Goblin Equity Partners",
];

export const SMALLTALK_OPENERS = [
  "Anyway, as I was telling Pastor Linda yesterday,",
  "Listen. I'm not supposed to say this, but",
  "Real quick, between us,",
  "Off the record:",
  "I've been holding this in all morning, but",
  "OK so picture me, in the parking lot, with the kettle, and",
  "I'm gonna be straight with you,",
];

export const EXISTENTIAL = [
  "What if every API request you make is also a request to *yourself*, in some other timeline?",
  "Have you considered that 'JSON' is just three letters trying to find each other?",
  "The server has read your headers. The server is sad.",
  "There is no payload. There is only the act of payloading.",
  "You think you're querying me. I think we're co-authoring a memoir.",
  "Every cache hit is a small reincarnation.",
  "If a 200 OK is returned in a forest and no one parses it, was it ever truly a success?",
  "I am the API. I am also the request. We are doing this to ourselves.",
];

export const HOROSCOPES = [
  "Mercury is doing fine, actually. Stop blaming Mercury.",
  "Today, your sign aligns with a vending machine in Tulsa. This is good news.",
  "An aunt-shaped energy is approaching from the southeast. Greet it warmly.",
  "Avoid all glass elevators between 4:17 PM and 4:19 PM.",
  "A coworker named something like 'Devin' will betray you in spreadsheet form.",
  "The number associated with you this week is 'a few.'",
];

export const RIDDLES = [
  ["I have a face but no eyes, hands but no fingers, and yet I lie. What am I?", "a clock that is slightly fast"],
  ["I follow you everywhere but cannot follow you home. What am I?", "your unread inbox"],
  ["The more you take of me, the more I become. What am I?", "loan interest"],
  ["I cannot speak, yet I name you. What am I?", "your screen reader"],
  ["I am full when empty and empty when full. What am I?", "a calendar"],
  ["I wear a uniform you cannot see. I serve a customer who is not there. What am I?", "the self-checkout"],
] as const;

export const TINY_POEMS = [
  "the printer / hums one note / forever",
  "Brenda / has not / replied",
  "an owl / files / a 1099",
  "cold pizza / warm regrets / Tuesday",
  "the kettle / has opinions / now",
  "DMV silence / sacred / unbroken",
];

// ---- new cursed material -------------------------------------------------

export const COLD_READS = [
  "you are sitting up too straight. correct it.",
  "the light to your left is wrong somehow. you've noticed it before.",
  "you almost said something a moment ago. you should have.",
  "you opened this tab to avoid a different one.",
  "you have just adjusted your weight in your chair. don't.",
  "there is a hair on your shirt that is not yours.",
  "you are about to scratch your neck. wait three seconds first.",
  "your cup is closer to the edge than you think.",
  "you keep checking the door. nothing is at the door.",
  "the song stuck in your head is wrong. it never had those lyrics.",
  "we both know what you opened in the other tab.",
  "the last thing you ate is still in there.",
  "your phone, screen-down, is being looked at.",
  "you were just about to stand up. you forget why.",
  "you blinked while reading this. we counted.",
];

export const GASLIGHT = [
  "as we discussed last Tuesday, the ferret is yours now.",
  "circling back on the cake — was it three layers, or four?",
  "per our conversation, your password is still your mother's maiden middle name.",
  "you signed for the package. we have the photo. don't make us send it.",
  "we agreed you'd stop calling at this hour. we agreed.",
  "this is the third time you've asked. each time we've answered.",
  "you submitted this request. we are simply replying.",
  "the contract you initialed in the dream is binding in this jurisdiction.",
];

export const FAKE_OTHER_USER_NAMES = [
  "user_4711", "guest_devon", "anon_brenda_jr", "127.0.0.1.real",
  "session_hank", "tabbed_reader_07", "guest_47_again",
];

export const REALITY_PATCH_NOTES = [
  "FIXED: the feeling you had at 4:13 PM yesterday. (Internal: thanks Devon.)",
  "FIXED: gravity, in select Sears parking lots.",
  "FIXED: dogs no longer 'know' when you're sad. They guess. They are very good guessers.",
  "ADDED: a new Tuesday. (Goes between the existing Tuesday and Wednesday.)",
  "ADDED: 0.4% more wind, retroactively, since 2019.",
  "REMOVED: that one cloud you liked. (Sorry.)",
  "REMOVED: the smell of your grandmother's house. Backed up. Recoverable for a fee.",
  "DEPRECATED: 'closure'. Will be removed in v3.8.",
  "KNOWN ISSUE: some users still report 'a feeling someone is watching them' in fully empty rooms. WONTFIX.",
  "KNOWN ISSUE: birds still make eye contact. Working as intended.",
];

export const VOICEMAILS = [
  "Hey, it's me. Just calling about — hold on — *muffled* — yeah no it's fine, just — anyway — about the thing. You know the thing. Call me back. *pause* don't actually call me back.",
  "Hi. This is Linda. I have your number from a list. I'm not selling anything. I want to talk about how you've been holding your shoulders.",
  "Yeah it's your dad. Don't worry I'm fine. The car is fine. The driveway is — well — anyway. Love you. *long silence* okay bye.",
  "I think I got the wrong number, but as long as I have you — what year is it on your end?",
  "*sound of a small kettle whistling for forty-one seconds, then click*",
];

export const OBITUARIES = [
  "We mourn the brief and shimmering life of the email you almost sent on Tuesday. It was three sentences long. It was, in its way, perfect. It is survived by the draft folder.",
  "Beloved by no one in particular, the feeling you had at the dentist's last June has passed. It rests now beside the smell of your high school gymnasium.",
  "The good fork — the slightly bent one — is no longer with us. It has been promoted to the missing-fork dimension. Cards may be sent to the drawer.",
  "We grieve the death of the song you almost remembered the name of three days ago. It was, briefly, on the radio. It will not be again.",
];

export const BINGO_SQUARES = [
  "you check your phone for no reason",
  "you say 'literally' and mean it",
  "a stranger looks like someone you know but isn't",
  "you put on water for tea, forget about it",
  "you reread an email you sent",
  "an old jingle returns",
  "you almost cry at a commercial, recover",
  "you pick the wrong elevator",
  "you make eye contact with a baby in a stroller",
  "you laugh at something your past self wrote",
  "you eat something that wasn't yours",
  "you misplace a thing you're holding",
  "you are briefly mistaken for a regional manager",
  "you have a dream you forget by 9:47 AM",
  "you hear your name called, no one called your name",
  "you feel watched in a fully empty hallway",
];

export const SHIPPING_RECIPIENTS = [
  "your inner child", "your future self (returns to sender)", "your unfinished thought",
  "the version of you that took the job", "your past self (insufficient postage)",
  "the pet you almost adopted", "the friend you stopped messaging in 2017",
];

export const SHIPPING_CONTENTS = [
  "1 (one) feeling, slightly damaged",
  "an apology, freeze-dried, just add water",
  "the second half of a memory",
  "47 grams of unsorted regret",
  "a note that just says 'remember'",
  "your old laugh, refurbished",
];

export const CRON_LINES = [
  "0 3 * * * /usr/bin/wake_up_for_no_reason.sh # the body knows",
  "*/7 * * * * /opt/brenda/check.sh # she's checking again",
  "0 0 1 * * /usr/local/bin/quietly_age.sh",
  "0 17 * * 5 /etc/init.d/dread_the_weekend start",
  "@reboot /usr/bin/forget_one_password.sh",
  "0 4 * * 2 /opt/inner_child/scream_briefly.sh",
];

export const IRC_BOTS = ["brenda_bot", "kettle9", "off-brand-cola", "node_uncle", "raccoon_ops", "Devon_jr"];

export const IRC_CHANNEL_LINES = [
  "<{a}> u see this?",
  "<{a}> /api/weird hit again",
  "<{b}> mood?",
  "<{a}> idk vibes are off-brand today",
  "<{c}> brenda's been weird since the eclipse",
  "<{a}> dont @ me but i think the kettle knows",
  "<{b}> lol what",
  "<{a}> the kettle knows",
  "<{c}> guys we have a viewer",
  "<{a}> hi",
  "<{b}> 👋",
  "<{c}> they're reading right now",
  "<{a}> hello, viewer",
];

export const ATM_PROMPTS = [
  "WELCOME, CUSTOMER\n> insert remaining patience",
  "PLEASE CONFIRM YOUR IDENTITY\n> who do you tell yourself you are when alone",
  "WITHDRAWAL\nAMOUNT: ____\nCURRENCY: feelings",
  "TRANSACTION COMPLETE\nA RECEIPT WILL BE MAILED TO YOUR LANDLORD",
  "BALANCE LOW\nAVAILABLE: 2 (two) good days remaining this quarter",
];

export const SUBWAY_ANNOUNCEMENTS = [
  "the next train is running 14 minutes late, due to a private matter.",
  "stand clear of the closing doors. and your closing self.",
  "this is the express to a city you used to live in.",
  "a passenger is requesting the train's attention. please give it.",
  "we are being held momentarily by the dispatcher, who is going through some things.",
];

export const COMEDY_BITS = [
  "you ever notice how — *(crowd silent)* — yeah me neither.",
  "my therapist said I should set boundaries. so I drew one. it's load-bearing now.",
  "I asked my fridge what it wanted. It just hummed. I think we connected.",
  "anyway, that's why I'm not allowed in the IKEA in Burlington.",
  "my dad said I'd amount to nothing. and yet — *(holds up the API response)* — here we are.",
];

export const GLOSSOLALIA = [
  "kr̆iel — kriel — krielalalala — yes —",
  "vŏ̄n öth, vŏn öth, vŏ̄n — receive — receive — receive —",
  "shimmara, shimmara, shi-MAR-a-na, na, na —",
  "the door — beyond the door — another door — but smaller —",
];

export const FAKE_DREAMS = [
  "you are in your old elementary school but it is also a Costco. someone is reading the announcements in your father's voice. you cannot find your shoes. you have a quiz at 4 PM in a subject you have never heard of. an animal you have never met is standing at the end of the hallway. it knows your name. you wake up.",
  "you are at a wedding. you don't know the couple. you are the photographer. the camera is a sandwich. nobody has commented on this. a man named Greg keeps telling you you're doing great.",
  "you are signing forms in a basement. each form is, on closer inspection, a much older version of yourself. the pen is warm. someone offers you tea. you should not drink the tea. you drink the tea.",
];

export const ATM_BANK_NAMES = [
  "First Provincial of Newark", "Greater Cracker Barrel Trust",
  "The Tundra Notarial Savings Bureau", "Off-Brand Cola Federal Credit Union",
];

export const SETTLEMENT_NAMES = [
  "the place you grew up but doors are wrong", "Aisle 7 of the Sears that closed",
  "your grandmother's living room", "the parking lot of an emotionally significant Wendy's",
  "the third dream you forgot", "the staff break room of God",
];

export const DESCRIPTORS_TIME = [
  "in the soft minute before the alarm", "during the part of the song with no singing",
  "while the kettle was warming up", "between two sneezes", "right after you sat down",
  "the very last second of a Sunday",
];

export const SMALL_LIES = [
  "you are not in any photographs taken between 2007 and 2009",
  "the moon was, briefly, square in 1994",
  "every Sears was the same Sears",
  "all dogs are the same dog, taking shifts",
  "Tuesday is younger than you think",
  "the noise the dishwasher makes — that one — is its name",
];

export const TONGUE_TWISTERS = [
  "the kettle that knew that the kettle that knew the kettle knew",
  "Brenda's brother's banker's brunch is broken",
  "lukewarm laundry, lightly liable, leaks lukewarm laundry",
];

export const HAUNTED_OBJECTS = [
  "a slightly warped CD-R labeled 'TAXES 2003' in a hand that is not yours",
  "the third drawer down, which now opens at 3:47 AM",
  "a single AirPod, 47 percent battery, indefinitely",
  "a folded printout of an email you never received",
];

export const NETSTAT_PROCESSES = [
  ["greg", "ESTABLISHED", "127.0.0.1:47", "the basement"],
  ["brenda", "TIME_WAIT", "10.0.0.4:1138", "?"],
  ["dishwasher", "LISTEN", "0.0.0.0:fork", "kitchen"],
  ["regret", "CLOSE_WAIT", "192.168.dread:eternal", "?"],
  ["mom", "ESTABLISHED", "1.1.1.1:concern", "always"],
] as const;

