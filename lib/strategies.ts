import { BOOK_STRATEGIES } from "@/lib/book-strategies";

export type StrategyCategory =
  | "Cycle"
  | "Bait"
  | "Beatdown"
  | "Control"
  | "Principles";

export const STRATEGY_FILTERS = [
  "All",
  "Cycle",
  "Bait",
  "Beatdown",
  "Control",
  "Principles",
] as const;

export type StrategyFilter = (typeof STRATEGY_FILTERS)[number];

export interface DeckCard {
  name: string;
  role: string;
  elixir: number;
}

export interface PlanStep {
  label: string;
  text: string;
}

export interface Matchup {
  opponent: string;
  verdict: "+" | "=" | "-";
  note: string;
}

export interface Strategy {
  number: number;
  name: string;
  tag: string;
  category: StrategyCategory;
  badge: string;
  difficulty?: number;
  idea: string;
  cards?: DeckCard[];
  lane?: string;
  plan?: PlanStep[];
  matchups?: Matchup[];
  dos?: string[];
  donts?: string[];
  whenToUse?: string;
  commonMistake?: string;
  proTip?: string[];
}

export function strategySlug(strategy: Pick<Strategy, "number" | "name">) {
  const name = strategy.name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${String(strategy.number).padStart(2, "0")}-${name}`;
}

const LEGACY_STRATEGIES: Strategy[] = [
  {
    number: 2,
    name: "Hog 2.6 Cycle",
    tag: "Cycle the Hog Rider faster than the opponent can build a defense.",
    category: "Cycle",
    badge: "Cycle",
    difficulty: 4,
    idea: "Cheap cards bring the Hog Rider back every few plays. Defend efficiently, counter-push with the Hog, and chip the towers down before the opponent can set up.",
    cards: [
      { name: "Hog Rider", role: "WIN", elixir: 4 },
      { name: "Musketeer", role: "Support", elixir: 4 },
      { name: "Ice Golem", role: "Defense", elixir: 2 },
      { name: "Ice Spirit", role: "Cycle", elixir: 1 },
      { name: "Skeletons", role: "Cycle", elixir: 1 },
      { name: "Cannon", role: "Building", elixir: 3 },
      { name: "Fireball", role: "Spell", elixir: 4 },
      { name: "The Log", role: "Spell", elixir: 2 },
    ],
    lane:
      " [P]   [K]   [P]\n" +
      "  |           |\n" +
      "~~~~ river ~~~~~~\n" +
      "  |  Hog goes down the\n" +
      "  |  lane that just lost\n" +
      "  |  its defenders\n" +
      " [P]   [K]   [P]",
    plan: [
      {
        label: "Start",
        text: "Play Ice Spirit or Skeletons behind the bridge. Keep the Hog ready.",
      },
      {
        label: "Defend",
        text: "Cannon pulls pushes in, Ice Golem and Log handle small units, Musketeer shoots from behind.",
      },
      {
        label: "Counter",
        text: "Send the Hog down the opposite lane right after a good defense.",
      },
      {
        label: "Finish",
        text: "In double elixir, pressure both lanes and use Fireball for chip damage.",
      },
    ],
    matchups: [
      { opponent: "Golem Beatdown", verdict: "+", note: "punish the slow start" },
      { opponent: "Log Bait", verdict: "=", note: "save Log and Fireball" },
      { opponent: "Lava Hound", verdict: "=", note: "Musketeer + Fireball on pups" },
    ],
    dos: ["Count the opponent's elixir", "Keep the cycle moving"],
    donts: ["Play the Hog into a full-elixir defense", "Fireball a single cheap troop"],
  },
  {
    number: 3,
    name: "Log Bait",
    tag: "Overload their small spells, then land the Goblin Barrel.",
    category: "Bait",
    badge: "Bait",
    difficulty: 3,
    idea: "Many cards die to the same spell. Force the opponent to spend The Log, then land the Goblin Barrel or Princess where they can't answer it in time.",
    cards: [
      { name: "Gob Barrel", role: "WIN", elixir: 3 },
      { name: "Princess", role: "Bait", elixir: 3 },
      { name: "Gob Gang", role: "Bait", elixir: 3 },
      { name: "Knight", role: "Defense", elixir: 3 },
      { name: "Inferno", role: "Building", elixir: 5 },
      { name: "Rocket", role: "Spell", elixir: 6 },
      { name: "Ice Spirit", role: "Cycle", elixir: 1 },
      { name: "The Log", role: "Spell", elixir: 2 },
    ],
    lane:
      " [P]   [K]   [P]\n" +
      "  ^           ^\n" +
      "  |  Barrel lands here\n" +
      "~~~~ river ~~~~~~\n" +
      "  |  Princess waits\n" +
      "  |  behind the tower\n" +
      " [P]   [K]   [P]",
    plan: [
      {
        label: "Start",
        text: "Send Goblin Gang or Princess across the bridge to see what they answer with.",
      },
      { label: "Defend", text: "Knight tanks, Inferno stops the big pushes." },
      {
        label: "Counter",
        text: "Drop the Barrel on the tower their spell can't cover.",
      },
      {
        label: "Finish",
        text: "Rocket plus Princess for chip damage in double elixir.",
      },
    ],
    matchups: [
      { opponent: "Hog Cycle", verdict: "=", note: "trade evenly, stay patient" },
      { opponent: "Golem Beatdown", verdict: "+", note: "Inferno and Rocket" },
      { opponent: "Spell-heavy decks", verdict: "-", note: "baits run out fast" },
    ],
    dos: [
      "Bait before you commit the Barrel",
      "Track which spell is in their hand",
    ],
    donts: ["Barrel when they hold the Log", "Spend Rocket on a single troop"],
  },
  {
    number: 4,
    name: "Golem Beatdown",
    tag: "Build a huge push behind one slow tank.",
    category: "Beatdown",
    badge: "Beatdown",
    difficulty: 3,
    idea: "Play the Golem in the back, stack support units behind it, and overwhelm the defense. Use the support cards and spells to defend while elixir builds.",
    cards: [
      { name: "Golem", role: "WIN", elixir: 8 },
      { name: "N. Witch", role: "Support", elixir: 4 },
      { name: "Baby Drag", role: "Support", elixir: 4 },
      { name: "Lumberjack", role: "Support", elixir: 4 },
      { name: "Mega Min", role: "Support", elixir: 3 },
      { name: "Tornado", role: "Spell", elixir: 3 },
      { name: "Lightning", role: "Spell", elixir: 6 },
      { name: "Barb Brl", role: "Spell", elixir: 2 },
    ],
    lane:
      " [P]   [K]   [P]\n" +
      "  |           |\n" +
      "~~~~ river ~~~~~~\n" +
      "  |  push moves up\n" +
      "  |  Golem -> Witch -> Dragon\n" +
      "  |  Golem starts behind the King\n" +
      " [P]   [K]   [P]",
    plan: [
      {
        label: "Start",
        text: "Defend with cheap units and build to a full bar before the Golem.",
      },
      {
        label: "Defend",
        text: "Lumberjack, Baby Dragon and Mega Minion answer most threats. Tornado pulls groups together.",
      },
      {
        label: "Counter",
        text: "Golem in the back, Night Witch behind it, then stack the rest.",
      },
      {
        label: "Finish",
        text: "Lightning on their defenses to break the tower in double elixir.",
      },
    ],
    matchups: [
      { opponent: "Hog Cycle", verdict: "-", note: "they punish the slow start" },
      { opponent: "Log Bait", verdict: "=", note: "depends on Inferno timing" },
      { opponent: "X-Bow", verdict: "+", note: "hard for siege decks to stop" },
    ],
    dos: ["Play the Golem behind the King", "Save Tornado for the big moment"],
    donts: ["Play the Golem at low elixir", "Lose the Night Witch to a spell"],
  },
  {
    number: 5,
    name: "X-Bow Siege",
    tag: "Lock the X-Bow onto a tower and protect it.",
    category: "Control",
    badge: "Siege",
    difficulty: 5,
    idea: "The X-Bow outranges most towers. Place it at the right distance, protect it with cheap defenders and a Tesla, and let it deal the damage.",
    cards: [
      { name: "X-Bow", role: "WIN", elixir: 6 },
      { name: "Tesla", role: "Defense", elixir: 4 },
      { name: "Archers", role: "Support", elixir: 3 },
      { name: "Knight", role: "Defense", elixir: 3 },
      { name: "Skeletons", role: "Cycle", elixir: 1 },
      { name: "Ice Spirit", role: "Cycle", elixir: 1 },
      { name: "Fireball", role: "Spell", elixir: 4 },
      { name: "The Log", role: "Spell", elixir: 2 },
    ],
    lane:
      " [P]   [K]   [P]\n" +
      "  |           |\n" +
      "~~~~ river ~~~~~~\n" +
      "  | X-Bow here --> hits tower\n" +
      "  | Tesla + Knight guard it\n" +
      " [P]   [K]   [P]",
    plan: [
      {
        label: "Start",
        text: "Cycle cheap cards and place the X-Bow only when they're low on elixir.",
      },
      {
        label: "Defend",
        text: "Tesla and Knight handle big units, Log clears small ones.",
      },
      {
        label: "Counter",
        text: "Drop the X-Bow across the river with Tesla and Ice Spirit ready.",
      },
      {
        label: "Finish",
        text: "Use Log and Fireball to keep the X-Bow alive in double elixir.",
      },
    ],
    matchups: [
      {
        opponent: "Golem Beatdown",
        verdict: "-",
        note: "big push arrives faster than the siege",
      },
      { opponent: "Hog Cycle", verdict: "=", note: "who cycles better wins" },
      { opponent: "Log Bait", verdict: "=", note: "watch the Princess range" },
    ],
    dos: ["Place the X-Bow when they're low", "Keep Tesla protected"],
    donts: ["Play the X-Bow at full enemy elixir", "Waste the Log on a single unit"],
  },
  {
    number: 1,
    name: "Reading the Arena",
    tag: "See the whole battlefield before you make a move.",
    category: "Principles",
    badge: "Principle",
    idea:
      "Great players don't rush in. They watch first, then act. Don't just react to what happens — predict what happens next.",
    whenToUse: "At the start of the match, to learn your opponent's plan.",
    commonMistake:
      "Attacking too fast, before you know what your opponent is playing.",
    proTip: [
      "Hold your strategy back. Let your opponent show theirs first.",
      "Every card they play is information. Use it.",
      "Wait for the right moment, then strike.",
    ],
  },
  {
    number: 6,
    name: "Positive Trades",
    tag: "Spend less elixir than your opponent to stop the same threat.",
    category: "Principles",
    badge: "Principle",
    idea:
      "Every card has an elixir price. Stop a five-elixir push with a two-elixir defender and you bank the difference. Stack those small savings and you will have more to spend when it matters.",
    whenToUse: "On defense, before you commit to a counter-push.",
    commonMistake:
      "Answering a cheap card with an expensive one out of panic.",
    proTip: [
      "Count what they spent, not just what you played.",
      "Defend with the cheapest card that does the job.",
      "Turn the leftover elixir into a counter-push in the other lane.",
    ],
  },
  {
    number: 7,
    name: "Bait Out Their Counters",
    tag: "Make them spend the answer before you play your win condition.",
    category: "Principles",
    badge: "Principle",
    idea:
      "Every threat has an answer. Show a cheaper version of your win condition first, force out the card that stops it, then play the real threat while they cannot reply.",
    whenToUse:
      "When their defense relies on one key card, such as a single building or spell.",
    commonMistake:
      "Leading with your win condition while all of their counters are still in hand.",
    proTip: [
      "Track the cards they have used, not just the cards in front of you.",
      "Bait the answer in one lane and strike in the other.",
      "Keep a second threat ready for when the first one is stopped.",
    ],
  },
  {
    number: 8,
    name: "Master the Double Elixir Phase",
    tag: "Save your biggest pushes for when elixir comes twice as fast.",
    category: "Principles",
    badge: "Principle",
    idea:
      "From 2:00 onward elixir regenerates at twice the rate of the opening minute. A heavy tank you could never afford before now fits behind a full defense — this is the phase where winning pushes are built.",
    whenToUse:
      "Once double elixir begins and you have a defense that can hold the line.",
    commonMistake:
      "Dripping elixir into small, isolated plays instead of building one decisive push.",
    proTip: [
      "Defend first, then spend the leftover elixir on your win condition.",
      "Save your spells for their defenders, not for chip damage.",
      "Force them to answer in both lanes at once.",
    ],
  },
  {
    number: 9,
    name: "Punish Overcommitment",
    tag: "When they dump elixir in one lane, attack the other.",
    category: "Principles",
    badge: "Principle",
    idea:
      "A big push in one lane leaves the other lane undefended. Hold a cheap, fast threat, defend just enough to survive, and send it the moment their elixir is committed elsewhere.",
    whenToUse:
      "Right after they commit a heavy tank or a large group to one lane.",
    commonMistake:
      "Overdefending a push you cannot stop and letting them keep the initiative.",
    proTip: [
      "Watch where their elixir goes, not just where their troops are.",
      "Counter-push the moment their defense is out of position.",
      "Make every defended card earn a second job on offense.",
    ],
  },
  {
    number: 10,
    name: "Master the Comeback Mindset",
    tag: "One tower down is not the match over.",
    category: "Principles",
    badge: "Principle",
    idea:
      "Losing a tower changes the math, not the plan. Stay calm, keep defending efficiently, and look for the one opened lane or spent counter that can bring you back into the game.",
    whenToUse: "After losing a tower, especially once double elixir starts.",
    commonMistake:
      "Throwing cards at the stronger lane out of frustration and losing the second tower.",
    proTip: [
      "Play the lane that is still winnable, not the one you already lost.",
      "Value every elixir trade more highly when you are behind.",
      "Wait for their mistake instead of forcing your own.",
    ],
  },
];

const CLASSIC_DECK_STRATEGIES: Strategy[] = LEGACY_STRATEGIES
  .filter((strategy) => strategy.category !== "Principles" && strategy.cards?.length === 8)
  .map((strategy, index) => ({ ...strategy, number: 101 + index }));

export const STRATEGIES: Strategy[] = [...BOOK_STRATEGIES, ...CLASSIC_DECK_STRATEGIES];

export function strategyPath(number: number) {
  const strategy = STRATEGIES.find((item) => item.number === number);
  return strategy ? `/strategies/${strategySlug(strategy)}` : "/strategies";
}

