export const CATEGORIES = [
  "Fundamentals",
  "Tempo",
  "Deck Building",
  "Mindset",
] as const;

export type ArticleCategory = (typeof CATEGORIES)[number];

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type CoverTone = "navy" | "blue" | "sky" | "gold" | "red";

export type Article = {
  slug: string;
  title: string;
  category: ArticleCategory;
  date: string;
  readTime: string;
  excerpt: string;
  glyph: string;
  tone: CoverTone;
  sections: ArticleSection[];
};

export const ARTICLES: Article[] = [
  {
    slug: "reading-the-arena",
    title: "Reading the Arena: See the Whole Board Before You Move",
    category: "Fundamentals",
    date: "2026-10-18",
    readTime: "7 min read",
    excerpt:
      "Great players do not rush in. They watch first, then act. Learn how to turn observation into better decisions from the first card to the final tower.",
    glyph: "🔍",
    tone: "blue",
    sections: [
      {
        heading: "Start with information, not impulse",
        paragraphs: [
          "The most common habit in the lower arenas is playing a card the moment it appears in hand. It feels active, but it gives your opponent a free read on your deck while you learn nothing about theirs. The first few seconds of a match are worth more than any single elixir point.",
          "Let the opponent reveal first when you can afford to. Their opening card, the lane they choose, and what they use to defend your first push all describe the shape of their deck. Every card they play is information, and information is what lets you make a deliberate choice instead of a hopeful one.",
        ],
        bullets: [
          "Note the first card your opponent plays and remember which lane it came from.",
          "Hold your win condition back until you know what answer they are saving for it.",
          "If nothing threatens a tower, it is fine to wait and bank elixir.",
        ],
      },
      {
        heading: "Scan three layers, in order",
        paragraphs: [
          "A useful scan takes about two seconds and follows the same order every time. First look at the board: which of your troops are alive, what is heading toward each tower, and which units can still be played defensively. Then look at elixir: roughly how much you have, and roughly how much the opponent has spent. Finally, look at the cycle: which key cards are in your hand and which are still queued.",
          "Doing this in a fixed order stops you from fixating on the most dramatic thing happening on screen. A big push is tempting to stare at, but the decision that saves the tower often lives in the quieter layer: an unanswered cheap card crossing the bridge on the other lane.",
        ],
      },
      {
        heading: "Find the weak lane",
        paragraphs: [
          "A lane is weak when the opponent has fewer good answers there. That can be because their building is committed elsewhere, their air defense has been cycled away, or they simply have less elixir on that side of the arena. Attack the lane that is weak right now, not the lane you planned to attack before the match started.",
          "Weakness is temporary. Once you spend elixir to punish it, the lane will close again. The skill is recognizing the window while it is open and being willing to switch sides when it closes.",
        ],
      },
      {
        heading: "Make the scan a habit",
        paragraphs: [
          "Reading the arena becomes automatic when you attach it to a trigger. Take one scan whenever a troop crosses the bridge, whenever a tower takes damage, and every time the timer passes a minute. You are not trying to calculate perfectly; you are trying to stop reacting blindly.",
        ],
        bullets: [
          "Before you play anything, ask: what am I answering, and what will they play in response?",
          "If you cannot name the threat you are answering, wait a beat.",
          "After each match, replay one moment where you played on instinct and decide what you would do differently.",
        ],
      },
    ],
  },
  {
    slug: "elixir-trades",
    title: "Elixir Trades: Win the Resource Game",
    category: "Fundamentals",
    date: "2026-10-25",
    readTime: "8 min read",
    excerpt:
      "Positive trades are how you turn a defended tower into a winning push. Here is how to count elixir, defend cheaply, and stop paying more than a threat is worth.",
    glyph: "⚡",
    tone: "gold",
    sections: [
      {
        heading: "What a positive trade actually means",
        paragraphs: [
          "A trade is positive when you spend less elixir than the opponent spent on the threat you stopped. If they commit eight elixir to a push and you answer with four, you are up four elixir even though nothing you played dealt tower damage. That spare elixir is what pays for your next offense.",
          "The mistake is judging a defense only by whether the tower survived. Surviving with a ten-elixir answer to a four-elixir threat is not a successful defense; it is a lost resource game that will show up twenty seconds later when you cannot afford to protect your counter-push.",
        ],
      },
      {
        heading: "Count elixir like a habit",
        paragraphs: [
          "You do not need to track every point to the decimal. Start with a rough running count: elixir regenerates at one per 2.8 seconds in single elixir and one per 1.4 seconds in double elixir, starting from five. Watch what the opponent plays and subtract it. After a few matches the arithmetic becomes background noise and you can feel when they are low.",
          "The payoff is knowing when you are safe to invest. If you know the opponent just spent seven elixir, you can play your expensive support card without fearing an immediate punishment in the other lane.",
        ],
        bullets: [
          "Spend 10 elixir on defense and you will have almost nothing left to attack with.",
          "A cheap troop that pulls a building for a few seconds is often a better answer than a spell.",
          "Do not fireball a single cheap troop just because it is in range; that is elixir donated to the opponent.",
        ],
      },
      {
        heading: "Defend cheap, counter expensive",
        paragraphs: [
          "The cleanest defense uses the smallest card that gets the job done. A well-placed cheap swarm, a building that pulls a tank across the river, or a single ranged troop behind the tower can often stop a push that cost far more than the answer. Placement matters as much as card choice: pulling a tank toward the center gives both towers time to shoot it.",
          "Once the push is neutralized, your surviving defenders are already on the board. Support them with your win condition and the same push that just cost the opponent eight elixir becomes damage at the other tower. Defense and offense are one continuous sequence, not two separate turns.",
        ],
      },
      {
        heading: "When a bad trade is correct",
        paragraphs: [
          "Positive trades are a principle, not a law. Sometimes you must overpay to keep a tower alive, because losing a tower is worse than any elixir deficit. The point is to know that you are paying a cost and to plan the recovery: defend now, accept the deficit, then wait for the opponent to overcommit before you spend again.",
        ],
      },
    ],
  },
  {
    slug: "double-elixir-phase",
    title: "Mastering the Double Elixir Phase",
    category: "Tempo",
    date: "2026-11-02",
    readTime: "6 min read",
    excerpt:
      "At two minutes the whole game changes. Learn how to build one big push, bait the defense, and finish on your own terms instead of drifting into overtime.",
    glyph: "⏱️",
    tone: "red",
    sections: [
      {
        heading: "What changes at two minutes",
        paragraphs: [
          "In double elixir the regeneration rate doubles and the elixir bar caps at ten. Cheap cycling stops being an advantage on its own, because the opponent can refill almost as fast as you can spend. The phase rewards big, committed pushes and punishes players who keep making small, harmless plays.",
          "This is also the moment to stop defending threats that cannot kill your tower. If a two-elixir troop is crossing the bridge with a full health tower in front of it, ignore it and build your own push. Letting a small unit chip the tower is cheaper than spending a card you need for the win condition.",
        ],
      },
      {
        heading: "Build toward one decisive push",
        paragraphs: [
          "Think of the final minute as one investment rather than many small purchases. Wait until your key defensive cards and your win condition are both in hand, then start the push from the back so support units line up behind the tank as they cross the bridge. A single well-stacked push usually does more than three scattered attempts.",
          "The timing matters more than the size. Starting a big push while the opponent still has a full bar invites a fresh defense. Starting it just after they commit elixir elsewhere means their first answer is weak and your support can clean up the rest.",
        ],
        bullets: [
          "Hold your spell until you can see both the defender and the tower in its radius.",
          "Wait for your opponent to spend before you place a tank behind the king tower.",
          "If your win condition is not in hand, defend efficiently and cycle toward it instead of forcing a random attack.",
        ],
      },
      {
        heading: "Bait the defense before you commit",
        paragraphs: [
          "Most defenses rely on one specific answer: an inferno for tanks, a building for Hog Rider, a small spell for swarms. Send a cheap threat first to pull that answer out, then commit the real push once the card is out of cycle. This is why bait decks feel so strong in the final minute; they make the opponent spend their only reliable defense on something that never intended to deal damage.",
        ],
      },
      {
        heading: "Finish on your terms",
        paragraphs: [
          "If you are ahead on tower damage, your job in double elixir is to deny the opponent a clean opening rather than to chase a second tower. Play defensively, keep your win condition ready, and let them spend first. If you are behind, you must force the issue: build one large push in the lane where their defense is weakest and commit your spells to breaking it.",
        ],
      },
    ],
  },
  {
    slug: "deck-building-basics",
    title: "Deck Building: Six Cards, One Clear Plan",
    category: "Deck Building",
    date: "2026-11-09",
    readTime: "9 min read",
    excerpt:
      "A strong deck is not eight good cards. It is one win condition, a cheap cycle, answers to the threats you will face, and an average cost you can actually support.",
    glyph: "🃏",
    tone: "navy",
    sections: [
      {
        heading: "Pick one win condition",
        paragraphs: [
          "Every deck needs a repeatable way to damage a tower. Hog Rider, Goblin Barrel, Golem, X-Bow and similar cards fill that role, but you should bring exactly one primary win condition. Two half-supported win conditions share the same support cards and the same elixir, and neither ever gets enough help to break a tower.",
          "Choose the one whose style matches how you like to play. Cycle decks reward patience and fast decisions, beatdown decks reward building a large push, and siege decks reward precise placement. There is no objectively best option; there is only the one you can execute consistently.",
        ],
      },
      {
        heading: "Build a cheap cycle around it",
        paragraphs: [
          "Your remaining cards should rotate quickly enough that your win condition comes back before the opponent has rebuilt a full defense. As a rough target, keep the average elixir cost near or below four and make sure your four cheapest non-win cards add up to a small number. Two or three cards costing one or two elixir usually keep the hand moving.",
          "Cheap cards are not just filler. They pull tanks, clear swarms, and cycle you back to the cards that matter. A deck whose cheapest card costs three elixir will feel sluggish no matter how strong the individual cards are.",
        ],
        bullets: [
          "One win condition, supported by the whole deck.",
          "At least two cards that cost one or two elixir.",
          "Two spells or spells-like cards so you are never locked out of an answer.",
          "At least three cards that can hit air units.",
        ],
      },
      {
        heading: "Cover the matchups you will actually face",
        paragraphs: [
          "Look at the decks common in your arena and list the threats that beat your current build. If you cannot stop a large air push, add a ranged answer. If swarms overwhelm your single-target defense, add a spell or a splash troop. Do not try to beat every possible deck; build a clear plan for the archetypes you see most often and accept that a few matchups will remain difficult.",
        ],
      },
      {
        heading: "Test, track, and trim",
        paragraphs: [
          "Play ten matches with a new deck before changing anything. Most losses early on come from unfamiliarity, not from the list itself. Track which card felt useless and which matchup felt hopeless, then change one slot at a time. If you swap four cards at once you will not know which change helped.",
        ],
        bullets: [
          "Record the reason for each loss: wrong card, wrong timing, or bad matchup.",
          "Change one card, then play another ten matches before judging it.",
          "Check card costs and balance changes each season before trusting an old list.",
        ],
      },
    ],
  },
  {
    slug: "counter-pushes",
    title: "Counter Pushes: Turn Defense Into Damage",
    category: "Tempo",
    date: "2026-11-16",
    readTime: "7 min read",
    excerpt:
      "The best offense usually starts on defense. Learn how to survive a push, keep your defenders alive, and immediately send your win condition at the opposite tower.",
    glyph: "🔁",
    tone: "sky",
    sections: [
      {
        heading: "Why defense creates offense",
        paragraphs: [
          "When you stop a push efficiently, two good things happen at once. The opponent has spent elixir on units that are now dead, and your defenders are still standing on your side of the arena. Those surviving troops are a free escort for your next attack. If you clear the board completely and then start from scratch, you throw away both advantages.",
          "A counter push is simply the decision to keep that escort and add your win condition in front of it. The opponent is low on elixir, their key defensive card may be out of cycle, and they are mentally still thinking about the push that just failed.",
        ],
      },
      {
        heading: "The counter-push window",
        paragraphs: [
          "The window opens the moment the last threat dies and closes when the opponent has rebuilt enough elixir to answer. In single elixir it can be very short, so you often need to pre-place your win condition behind the surviving defenders before the push is fully cleared. In double elixir the window is wider, but so is the opponent's ability to answer.",
        ],
        bullets: [
          "Place your defensive troop so it survives and walks toward the attacked tower.",
          "Add the win condition behind the defender, not in front of it.",
          "Use your spell on the defender's answer, not on a troop that is already dying.",
          "Stop the counter-push if the opponent has a full bar and a hard counter in hand.",
        ],
      },
      {
        heading: "Choose the opposite lane",
        paragraphs: [
          "Attacking down the same lane you just defended invites a second wave into your surviving defenders. The opposite lane is usually better: it forces the opponent to split their remaining elixir and gives your escort time to walk across. Switch lanes especially when their building or main defensive card is still committed on the side you defended.",
          "The exception is a low-health tower. If one more push will take it, finish the job in the same lane even if the counter-push is less elegant. Winning the tower ends the debate about which lane was theoretically better.",
        ],
      },
      {
        heading: "Do not force it",
        paragraphs: [
          "A counter push is an opportunity, not an obligation. If your defenders died, your win condition is not in hand, or the opponent clearly has a full-elixir answer, reset and defend again. Forcing a weak counter push into a ready defense is the fastest way to turn a positive trade into a lost match.",
        ],
      },
    ],
  },
  {
    slug: "comeback-mindset",
    title: "The Comeback Mindset: Winning From Behind",
    category: "Mindset",
    date: "2026-11-23",
    readTime: "6 min read",
    excerpt:
      "One tower down is not the end of the match. Stay calm, slow the pace, and play for the single opening that brings you back into the game.",
    glyph: "🛡️",
    tone: "red",
    sections: [
      {
        heading: "A tower lead is not a win",
        paragraphs: [
          "It is easy to treat the first lost tower as the result. It is not. Matches stay live until the timer expires, and a player who panics after conceding usually loses the second tower far faster than the first. The opponent also has a lead to protect, which changes how they play: they become cautious, save their win condition, and wait for you to make a mistake.",
          "Your job after conceding is to make them uncomfortable with that lead. You do not need to take both towers at once. You need one clean opening that removes their advantage.",
        ],
      },
      {
        heading: "Slow the game down",
        paragraphs: [
          "The instinct after a lost tower is to attack immediately and often. That plays directly into the opponent's hands, because they can defend from a position of strength and cycle their answers back quickly. Instead, defend efficiently, let small chip damage go, and bank elixir until you have the cards you need for a real push.",
        ],
        bullets: [
          "Ignore chip damage that cannot take your tower; every saved card matters.",
          "Keep your best defensive card in hand until you know what is coming.",
          "Play in the lane where their tower is healthier and their defense is thinner.",
          "Take a breath between matches instead of queuing instantly after a loss.",
        ],
      },
      {
        heading: "Play for one opening",
        paragraphs: [
          "A comeback rarely comes from a long perfect sequence. It usually comes from one moment when the opponent overcommits, misplaces a building, or runs out of their key answer. Your entire plan from behind is to stay alive until that moment and then commit everything to it. Save your spell for the defender, not for chip damage, and send your win condition as soon as their expensive card is out of cycle.",
        ],
      },
      {
        heading: "Reset between matches",
        paragraphs: [
          "The tilt that costs players arenas is not a single bad game; it is the next three games played while still thinking about the first one. After a tough loss, take a short break, name one decision you would change, and start the next match with a clean slate. Improvement comes from repeating good decisions, not from forcing a win in the same sitting.",
        ],
      },
    ],
  },
  {
    slug: "how-to-build-a-clash-royale-deck",
    title: "How to Build a Clash Royale Deck That Makes Sense",
    category: "Deck Building",
    date: "2026-12-01",
    readTime: "4 min read",
    excerpt:
      "Build a balanced Clash Royale deck around one win condition, reliable defense and a cycle you can afford. Use this quick checklist before your next match.",
    glyph: "🃏",
    tone: "blue",
    sections: [
      {
        heading: "Choose one way to take a tower",
        paragraphs: [
          "Start with one win condition: the card or combination you expect to damage the opponent's tower. Build the other seven cards to help it connect, defend the threats that stop it and get it back into your hand. Two unrelated win conditions often compete for the same elixir.",
          "Ask yourself what the deck does after the opponent spends their main counter. If you cannot describe the next play in one sentence, simplify the deck before changing individual cards.",
        ],
        bullets: [
          "One clear win condition, such as Hog Rider, Goblin Barrel or X-Bow.",
          "At least one answer to air troops and one answer to swarms.",
          "A building or sturdy defender for enemy win conditions.",
          "A spell that helps your win condition get through its counter.",
        ],
      },
      {
        heading: "Check the elixir cost and test one change at a time",
        paragraphs: [
          "A deck that is too expensive can leave you unable to answer a fast attack. A very cheap deck can struggle to stop a large push. Play several matches, note which threat caused trouble, and change one card to address that specific problem.",
          "For a practical example, the Hog 2.6 deck pairs Hog Rider with cheap cycle cards, a Cannon and ranged support. Browse the strategy library to see how those jobs fit together.",
        ],
      },
    ],
  },
  {
    slug: "how-to-defend-hog-rider",
    title: "How to Defend Hog Rider Without Overspending",
    category: "Fundamentals",
    date: "2026-12-01",
    readTime: "3 min read",
    excerpt:
      "Learn where to place a building, when a cheap troop is enough and why panicking with a big spell can lose you the next exchange in Clash Royale.",
    glyph: "🛡️",
    tone: "sky",
    sections: [
      {
        heading: "Pull the Hog toward the middle",
        paragraphs: [
          "A building placed near the center can pull Hog Rider away from your Princess Tower. That changes its path and lets both towers help defend. Place it early enough for the Hog to retarget, and avoid dropping it so far to the side that it cannot pull the Hog inward.",
          "If your building is out of hand, use a troop that can distract or kite the Hog. The goal is to reduce tower hits while keeping enough elixir to respond to the next play.",
        ],
        bullets: [
          "Check whether your building is in your starting hand before the match begins.",
          "Use a small spell to support a defense only when it gets clear value.",
          "After defending, check your elixir before adding a counter-push.",
        ],
      },
      {
        heading: "Avoid the expensive panic response",
        paragraphs: [
          "Using Fireball on Hog Rider alone usually spends more elixir than necessary. Save spells for situations where they also hit a tower or another valuable troop. A clean, low-cost defense leaves you with more options when your opponent attacks again.",
          "The Strategy 01 training arena lets you compare waiting, a Cannon pull, a kite and a spell response visually.",
        ],
      },
    ],
  },
  {
    slug: "elixir-advantage-clash-royale",
    title: "Elixir Advantage in Clash Royale: A Simple Guide",
    category: "Fundamentals",
    date: "2026-12-01",
    readTime: "3 min read",
    excerpt:
      "Understand positive trades, track what your opponent spends and turn a cheap defense into a stronger next attack in Clash Royale.",
    glyph: "⚡",
    tone: "gold",
    sections: [
      {
        heading: "What is an elixir trade?",
        paragraphs: [
          "Compare the elixir each player spends to resolve one threat. If your opponent spends five and you stop it with three, you have a two-elixir advantage for the next exchange, assuming your defense succeeds.",
          "You do not need perfect accounting. Remember the big costs: when the opponent spends a tank, a spell or a building, they may have fewer options for a few seconds.",
        ],
        bullets: [
          "Defend with the cheapest reliable answer, not simply the first card in hand.",
          "Avoid adding support troops when your defense already has the threat under control.",
          "Use the leftover elixir to pressure once their counter is out of cycle.",
        ],
      },
      {
        heading: "Turn the advantage into a safe counter-push",
        paragraphs: [
          "After a successful defense, look at your surviving troops and your opponent's remaining elixir. Add your win condition only if the opponent cannot answer efficiently. Otherwise, keep the advantage and prepare to defend again.",
          "A positive trade is useful because it gives you choices. Spending every saved point immediately can hand that advantage back.",
        ],
      },
    ],
  },
];

export function getAllArticles(): Article[] {
  return ARTICLES;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function getFeaturedArticle(): Article {
  return ARTICLES[0];
}

export function getRelatedArticles(slug: string, limit = 3): Article[] {
  const current = getArticleBySlug(slug);
  if (!current) return ARTICLES.slice(0, limit);

  const sameCategory = ARTICLES.filter(
    (article) => article.slug !== slug && article.category === current.category
  );
  const others = ARTICLES.filter(
    (article) => article.slug !== slug && article.category !== current.category
  );

  return [...sameCategory, ...others].slice(0, limit);
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
