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
] as const;

export const DECKS = STRATEGIES.filter(
  (strategy) => strategy.category !== "Principles" && strategy.cards?.length === 8,
);

const QUICK_RULE_NUMBERS = new Set([1, 4, 6, 8, 9, 10]);
export const QUICK_RULES = STRATEGIES.filter((strategy) => QUICK_RULE_NUMBERS.has(strategy.number));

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
    strategy: 101,
  },
  {
    title: "Ice Spirit + Hog Rider",
    cards: ["Ice Spirit", "Hog Rider"],
    kind: "Support a fast win condition",
    description:
      "The Ice Spirit is a low-cost way to cycle and briefly stop a defender. Pair it with a Hog push when that pause can help the Hog reach the tower.",
    lesson: "Use a cheap support card to create a small opening.",
    strategy: 101,
  },
  {
    title: "Tornado + Baby Dragon",
    cards: ["Tornado", "Baby Dragon"],
    kind: "Group troops for splash damage",
    description:
      "Pull nearby troops together with Tornado, then let Baby Dragon hit the grouped-up defense. Save the combination for a push where the pull changes the exchange.",
    lesson: "Positioning can make one defender answer several threats.",
    strategy: 103,
  },
  {
    title: "Golem + Night Witch",
    cards: ["Golem", "Night Witch"],
    kind: "Build a protected push",
    description:
      "Start the Golem in the back when you can afford to support it. Place the Night Witch behind the tank so the opponent must answer both the frontline and the support.",
    lesson: "A tank creates time for support to join the push.",
    strategy: 103,
  },
  {
    title: "X-Bow + Tesla",
    cards: ["X-Bow", "Tesla"],
    kind: "Protect a siege commitment",
    description:
      "The X-Bow demands an answer. Keep Tesla and a cheap defender ready so you can handle the counter-push while the X-Bow pressures the tower.",
    lesson: "Plan the defense before committing to your win condition.",
    strategy: 104,
  },
  {
    title: "Goblin Barrel + Princess",
    cards: ["Goblin Barrel", "Princess"],
    kind: "Bait out a spell",
    description:
      "Use Princess or Goblin Gang to draw out the opponent's small spell. Track that response, then send Goblin Barrel while the counter is out of hand.",
    lesson: "Make the opponent spend the answer before you commit.",
    strategy: 102,
  },
] as const;
