export type CardRarity = "Common" | "Rare" | "Epic" | "Legendary" | "Champion" | "Tower Troop";

const cardRows: [CardRarity, string][] = [
  ["Common", "Electro Spirit"], ["Common", "Fire Spirit"], ["Common", "Ice Spirit"], ["Common", "Skeletons"], ["Common", "Bats"], ["Common", "Berserker"], ["Common", "Bomber"], ["Common", "Giant Snowball"], ["Common", "Goblins"], ["Common", "Spear Goblins"], ["Common", "Zap"], ["Common", "Archers"], ["Common", "Arrows"], ["Common", "Cannon"], ["Common", "Firecracker"], ["Common", "Goblin Gang"], ["Common", "Knight"], ["Common", "Minions"], ["Common", "Royal Delivery"], ["Common", "Skeleton Barrel"], ["Common", "Mortar"], ["Common", "Skeleton Dragons"], ["Common", "Tesla"], ["Common", "Barbarians"], ["Common", "Minion Horde"], ["Common", "Rascals"], ["Common", "Elite Barbarians"], ["Common", "Royal Giant"], ["Common", "Royal Recruits"],
  ["Rare", "Heal Spirit"], ["Rare", "Ice Golem"], ["Rare", "Suspicious Bush"], ["Rare", "Dart Goblin"], ["Rare", "Earthquake"], ["Rare", "Elixir Golem"], ["Rare", "Mega Minion"], ["Rare", "Tombstone"], ["Rare", "Battle Healer"], ["Rare", "Battle Ram"], ["Rare", "Bomb Tower"], ["Rare", "Fireball"], ["Rare", "Flying Machine"], ["Rare", "Furnace"], ["Rare", "Goblin Cage"], ["Rare", "Goblin Demolisher"], ["Rare", "Goblin Hut"], ["Rare", "Hog Rider"], ["Rare", "Mini P.E.K.K.A"], ["Rare", "Minion Giant"], ["Rare", "Musketeer"], ["Rare", "Valkyrie"], ["Rare", "Zappies"], ["Rare", "Giant"], ["Rare", "Inferno Tower"], ["Rare", "Royal Hogs"], ["Rare", "Wizard"], ["Rare", "Barbarian Hut"], ["Rare", "Elixir Collector"], ["Rare", "Rocket"], ["Rare", "Three Musketeers"],
  ["Epic", "Barbarian Barrel"], ["Epic", "Goblin Curse"], ["Epic", "Rage"], ["Epic", "Wall Breakers"], ["Epic", "Clone"], ["Epic", "Goblin Barrel"], ["Epic", "Guards"], ["Epic", "Skeleton Army"], ["Epic", "Tornado"], ["Epic", "Vines"], ["Epic", "Baby Dragon"], ["Epic", "Dark Prince"], ["Epic", "Freeze"], ["Epic", "Goblin Drill"], ["Epic", "Hunter"], ["Epic", "Poison"], ["Epic", "Rune Giant"], ["Epic", "Balloon"], ["Epic", "Bowler"], ["Epic", "Cannon Cart"], ["Epic", "Electro Dragon"], ["Epic", "Executioner"], ["Epic", "Prince"], ["Epic", "Void"], ["Epic", "Witch"], ["Epic", "Giant Skeleton"], ["Epic", "Goblin Giant"], ["Epic", "Lightning"], ["Epic", "X-Bow"], ["Epic", "Electro Giant"], ["Epic", "P.E.K.K.A"], ["Epic", "Golem"], ["Epic", "Mirror"],
  ["Legendary", "The Log"], ["Legendary", "Bandit"], ["Legendary", "Fisherman"], ["Legendary", "Ice Wizard"], ["Legendary", "Miner"], ["Legendary", "Princess"], ["Legendary", "Royal Ghost"], ["Legendary", "Electro Wizard"], ["Legendary", "Inferno Dragon"], ["Legendary", "Lumberjack"], ["Legendary", "Magic Archer"], ["Legendary", "Mother Witch"], ["Legendary", "Night Witch"], ["Legendary", "Phoenix"], ["Legendary", "Goblin Machine"], ["Legendary", "Graveyard"], ["Legendary", "Ram Rider"], ["Legendary", "Ronin"], ["Legendary", "Sparky"], ["Legendary", "Spirit Empress"], ["Legendary", "Lava Hound"], ["Legendary", "Mega Knight"],
  ["Champion", "Little Prince"], ["Champion", "Golden Knight"], ["Champion", "Mighty Miner"], ["Champion", "Skeleton King"], ["Champion", "Archer Queen"], ["Champion", "Goblinstein"], ["Champion", "Monk"], ["Champion", "Boss Bandit"],
  ["Tower Troop", "Cannoneer"], ["Tower Troop", "Dagger Duchess"], ["Tower Troop", "Royal Chef"], ["Tower Troop", "Tower Princess"],
];

export const CARD_CATALOG = cardRows.map(([rarity, name]) => ({ rarity, name }));

export const CARD_RARITIES: CardRarity[] = ["Common", "Rare", "Epic", "Legendary", "Champion", "Tower Troop"];

export const EVOLUTIONS = [
  "Ice Spirit", "Skeletons", "Bats", "Bomber", "Giant Snowball", "Zap", "Archers", "Cannon", "Firecracker", "Knight", "Skeleton Barrel", "Mortar", "Tesla", "Barbarians", "Minion Horde", "Elite Barbarians", "Royal Giant", "Royal Recruits",
  "Dart Goblin", "Battle Ram", "Furnace", "Goblin Cage", "Giant", "Royal Hogs", "Wizard", "Musketeer", "Valkyrie",
  "Wall Breakers", "Goblin Barrel", "Skeleton Army", "Baby Dragon", "Goblin Drill", "Hunter", "Electro Dragon", "Executioner", "Witch", "Goblin Giant", "Electro Giant", "P.E.K.K.A", "Mirror",
  "Princess", "Royal Ghost", "Inferno Dragon", "Lumberjack", "Mega Knight",
];

export const HEROES = [
  "Berserker", "Goblins", "Knight", "Ice Golem", "Mega Minion", "Tombstone", "Mini P.E.K.K.A", "Musketeer", "Valkyrie", "Giant", "Wizard", "Barbarian Barrel", "Dark Prince", "Balloon", "Bowler", "Ice Wizard", "Electro Wizard", "Magic Archer",
];

export const TOWER_TROOPS = CARD_CATALOG.filter((card) => card.rarity === "Tower Troop");
