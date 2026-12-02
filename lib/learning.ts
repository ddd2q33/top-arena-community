import { STRATEGIES } from "@/lib/strategies";

export const LEARNING_TOOLS = [
  {
    title: "Deck Library",
    href: "/decks",
    eyebrow: "Build a game plan",
    text: "Explore complete decks, see what every card does, and learn a simple plan for each phase of a match.",
    action: "Explore the decks",
    icon: "layers",
  },
  {
    title: "Matchup Guides",
    href: "/matchups",
    eyebrow: "Read the opponent",
    text: "Know what to protect, when to pressure, and which matchup details can change your next decision.",
    action: "Study matchups",
    icon: "swords",
  },
  {
    title: "Card Catalog",
    href: "/cards",
    eyebrow: "Know every card",
    text: "Browse the full collection by rarity and find the Evolution or Hero forms available for each card.",
    action: "Browse all cards",
    icon: "layers",
  },
  {
    title: "Quick Rules",
    href: "/quick-rules",
    eyebrow: "Make cleaner decisions",
    text: "Short, practical rules for elixir, timing, lane pressure, patience, and staying in the game.",
    action: "Review quick rules",
    icon: "zap",
  },
  {
    title: "Card Interactions",
    href: "/interactions",
    eyebrow: "Understand the exchange",
    text: "Learn how cards work together on offense and defense, with the reason behind each pairing.",
    action: "See interactions",
    icon: "crosshair",
  },
  {
    title: "Decision Challenges",
    href: "/challenges",
    eyebrow: "Practice under pressure",
    text: "Pick a play in a realistic situation, then see why that decision gives you a better position.",
    action: "Try a challenge",
    icon: "brain",
  },
] as const;

export const DECKS = STRATEGIES.filter(
  (strategy) => strategy.category !== "Principles" && strategy.cards?.length === 8,
);

export const QUICK_RULES = STRATEGIES.filter(
  (strategy) => strategy.category === "Principles",
);

export const MATCHUPS = STRATEGIES.filter(
  (strategy) => strategy.category !== "Principles",
).flatMap((strategy) =>
  (strategy.matchups ?? []).map((matchup) => ({
    strategy,
    ...matchup,
  })),
);

export const CARD_INTERACTIONS = [
  {
    title: "Cannon + Hog Rider",
    cards: ["Cannon", "Hog Rider"],
    kind: "Defend, then counter",
    description:
      "Use the Cannon to pull a ground push toward the middle. If it survives, send the Hog in front of it so your defense can become counter-pressure.",
    lesson: "A good defense can pay for your next attack.",
    strategy: 2,
  },
  {
    title: "Ice Spirit + Hog Rider",
    cards: ["Ice Spirit", "Hog Rider"],
    kind: "Support a fast win condition",
    description:
      "The Ice Spirit is a low-cost way to cycle and briefly stop a defender. Pair it with a Hog push when that pause can help the Hog reach the tower.",
    lesson: "Use a cheap support card to create a small opening.",
    strategy: 2,
  },
  {
    title: "Tornado + Baby Dragon",
    cards: ["Tornado", "Baby Dragon"],
    kind: "Group troops for splash damage",
    description:
      "Pull nearby troops together with Tornado, then let Baby Dragon hit the grouped-up defense. Save the combination for a push where the pull changes the exchange.",
    lesson: "Positioning can make one defender answer several threats.",
    strategy: 4,
  },
  {
    title: "Golem + Night Witch",
    cards: ["Golem", "Night Witch"],
    kind: "Build a protected push",
    description:
      "Start the Golem in the back when you can afford to support it. Place the Night Witch behind the tank so the opponent must answer both the frontline and the support.",
    lesson: "A tank creates time for support to join the push.",
    strategy: 4,
  },
  {
    title: "X-Bow + Tesla",
    cards: ["X-Bow", "Tesla"],
    kind: "Protect a siege commitment",
    description:
      "The X-Bow demands an answer. Keep Tesla and a cheap defender ready so you can handle the counter-push while the X-Bow pressures the tower.",
    lesson: "Plan the defense before committing to your win condition.",
    strategy: 5,
  },
  {
    title: "Goblin Barrel + Princess",
    cards: ["Goblin Barrel", "Princess"],
    kind: "Bait out a spell",
    description:
      "Use Princess or Goblin Gang to draw out the opponent's small spell. Track that response, then send Goblin Barrel while the counter is out of hand.",
    lesson: "Make the opponent spend the answer before you commit.",
    strategy: 3,
  },
] as const;

export const DECISION_CHALLENGES = [
  {
    prompt: "Your opponent spends heavily on a Golem in the back. What is your first priority?",
    options: [
      "Pressure the other lane with a low-cost threat while preparing an efficient defense.",
      "Build an even larger push in front of your King Tower.",
      "Spend your whole hand trying to stop the Golem immediately.",
    ],
    correctIndex: 0,
    explanation:
      "A heavy commitment can leave the other lane open. Apply measured pressure, then defend with a plan instead of matching their full spend.",
    principle: "Punish overcommitment",
  },
  {
    prompt: "Their Log just stopped your Goblin Barrel. What should you track before sending another one?",
    options: [
      "Whether their key spell is back in hand and what can bait it out again.",
      "Only the damage your last Barrel dealt.",
      "Whether you can send two Barrels at once.",
    ],
    correctIndex: 0,
    explanation:
      "The key information is their spell cycle. Make them spend the counter on another threat, then use the opening for your win condition.",
    principle: "Bait out their counters",
  },
  {
    prompt: "You have a Golem deck, but your elixir is low and the opponent is ready to attack. What is the better play?",
    options: [
      "Wait for a safe opening and defend efficiently before building the push.",
      "Play Golem anyway and hope the opponent cannot punish it.",
      "Use every spell for tower damage before the opponent attacks.",
    ],
    correctIndex: 0,
    explanation:
      "A costly win condition needs enough elixir behind it. Stabilize first, then build when you can support the tank and respond to a counter-push.",
    principle: "Manage elixir before committing",
  },
  {
    prompt: "You defended a push and still have a surviving support troop. How can you get more value from it?",
    options: [
      "Add a win condition in front if the opponent has spent enough to make the counter-push safe.",
      "Let it walk alone every time, regardless of the opponent's elixir.",
      "Spend extra cards behind it before checking the opponent's response.",
    ],
    correctIndex: 0,
    explanation:
      "A surviving defender is already on the board. Support it only when the opponent's resources and remaining counters make the added commitment worthwhile.",
    principle: "Turn defense into a counter-push",
  },
] as const;
