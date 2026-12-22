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

export const CARD_PREVIEWS: Record<string, string> = {
  "Dagger Duchess": "/cards/dagger-duchess-preview.webp",
  "Archer Queen": "/cards/archer-queen-preview.webp",
  Monk: "/cards/monk-preview.webp",
  Tombstone: "/cards/tombstone-preview.webp",
  "Cannon Cart": "/cards/cannon-cart-preview.gif",
  Furnace: "/cards/furnace-preview.webp",
  Guards: "/cards/guards-preview.webp",
  "Skeleton Army": "/cards/skeleton-army-preview.gif",
  Tornado: "/cards/tornado-preview.webp",
  Vines: "/cards/vines-preview.webp",
  "Baby Dragon": "/cards/baby-dragon-preview.webp",
  "Dark Prince": "/cards/dark-prince-preview.webp",
  Hunter: "/cards/hunter-preview.webp",
  Poison: "/cards/poison-preview.webp",
  Berserker: "/cards/berserker-preview.webp",
  "Goblin Giant": "/cards/goblin-giant-preview.webp",
  "P.E.K.K.A": "/cards/pekka-preview.webp",
  "Mega Minion": "/cards/Mega_Minion_Preview.webp",
  "Battle Healer": "/cards/Battle_Healet_Preview.webp",
};

export const CARD_ARTWORK: Record<string, string> = {
  "Dagger Duchess": "/cards/dagger-duchess.webp",
  Tombstone: "/cards/tombstone.webp",
  "Golden Knight": "/cards/golden-knight.webp",
  "Goblin Giant": "/cards/goblin-giant.webp",
  Lightning: "/cards/lightning.webp",
  "X-Bow": "/cards/x-bow.webp",
  "Electro Giant": "/cards/electro-giant.webp",
  "P.E.K.K.A": "/cards/pekka.webp",
  Golem: "/cards/golem.webp",
  Mirror: "/cards/mirror.webp",
  Freeze: "/cards/freeze.webp",
  "Goblin Drill": "/cards/goblin-drill.webp",
  Hunter: "/cards/hunter.webp",
  Poison: "/cards/poison.webp",
  Berserker: "/cards/berserker.webp",
  Vines: "/cards/vines.webp",
  "Baby Dragon": "/cards/baby-dragon.webp",
  "Dark Prince": "/cards/dark-prince.webp",
  Guards: "/cards/guards.webp",
  "Skeleton Army": "/cards/skeleton-army.webp",
  Tornado: "/cards/tornado.webp",
  Giant: "/cards/giant.webp",
  "Inferno Tower": "/cards/inferno-tower.webp",
  "Royal Hogs": "/cards/royal-hogs.webp",
  Wizard: "/cards/wizard.webp",
  "Cannon Cart": "/cards/cannon-cart.webp",
  "Furnace": "/cards/furnace.webp",
  "Royal Recruits": "/cards/royal-recruits.webp",
  "Heal Spirit": "/cards/heal-spirit.webp",
  "Ice Golem": "/cards/ice-golem.webp",
  "Suspicious Bush": "/cards/suspicious-bush.webp",
  "Dart Goblin": "/cards/dart-goblin.webp",
  "Elixir Collector": "/cards/elixir-collector.webp",
  "Elixir Golem": "/cards/elixir-golem.webp",
  "Mega Minion": "/cards/MegaMinionCard.webp",
  "Royal Giant": "/cards/RoyalGiantCard.webp",
  "Battle Healer": "/cards/BattleHealerCard.webp",
  "Bomb Tower": "/cards/Bomb_Tower13.webp",
  "Battle Ram": "/cards/BattleRamCard.webp",
};

export const CARD_HERO_ARTWORK: Record<string, string> = {
  "Archer Queen": "/cards/archer-queen-hero.webp",
  Monk: "/cards/monk-hero.webp",
  Berserker: "/cards/berserker-hero.webp",
};


