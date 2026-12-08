// Emberfall — enemies (part 1)
// Schema: {name, sprite, hp, atk, def, gold?, drops?:[itemId], canFlee, special?}
// Damage = max(1, atk - def + rand 0..2). Bosses: canFlee false.
window.ENEMIES = window.ENEMIES || {};
var ENEMIES = window.ENEMIES;
Object.assign(ENEMIES, {
  // --- early (beatable with base stats) ---
  goblin:   { name: "Goblin",            sprite: "goblin",   hp: 8,  atk: 4,  def: 1, gold: 3,  drops: ["travelers_bread"], canFlee: true },
  wolf:     { name: "Wild Wolf",         sprite: "wolf",     hp: 9,  atk: 4,  def: 1, gold: 2,  drops: [], canFlee: true, special: "double" },
  slime:    { name: "Frost Slime",       sprite: "slime",    hp: 7,  atk: 3,  def: 0, gold: 1,  drops: [], canFlee: true },
  bat:      { name: "Cave Bat",          sprite: "bat",      hp: 6,  atk: 4,  def: 0, gold: 1,  drops: [], canFlee: true },
  spider:   { name: "Bog Spider",        sprite: "spider",   hp: 11, atk: 4,  def: 1, gold: 3,  drops: ["antidote_herb"], canFlee: true, special: "poison" },

  // --- mid (need 1-2 gear items or consumables) ---
  bandit:   { name: "Road Bandit",       sprite: "bandit",   hp: 14, atk: 6,  def: 2, gold: 8,  drops: ["gold_coin"], canFlee: true },
  skeleton: { name: "Restless Skeleton", sprite: "skeleton", hp: 11, atk: 4,  def: 1, gold: 4,  drops: [], canFlee: true },
  scorpion: { name: "Dune Scorpion",     sprite: "scorpion", hp: 13, atk: 6,  def: 2, gold: 5,  drops: [], canFlee: true, special: "poison" },
  troll:    { name: "Cave Troll",        sprite: "troll",    hp: 18, atk: 5,  def: 2, gold: 12, drops: ["healing_potion"], canFlee: true, special: "regen" },
  wraith:   { name: "Frost Wraith",      sprite: "wraith",   hp: 12, atk: 5,  def: 2, gold: 6,  drops: [], canFlee: true, special: "drain" },
  serpent:  { name: "Bog Serpent",       sprite: "serpent",  hp: 18, atk: 6,  def: 2, gold: 7,  drops: ["antidote_herb"], canFlee: true, special: "poison" },
  cultist:  { name: "Cultist of the Cold", sprite: "cultist", hp: 15, atk: 6, def: 2, gold: 9,  drops: ["rune_scroll"], canFlee: true },
  mummy:    { name: "Bound Mummy",       sprite: "mummy",    hp: 20, atk: 7,  def: 3, gold: 10, drops: [], canFlee: true },
  witch:    { name: "Bog Witch",         sprite: "witch",    hp: 18, atk: 7,  def: 2, gold: 11, drops: ["healing_potion"], canFlee: false },

  // --- boss-adjacent / heavy ---
  golem:    { name: "Stone Golem",       sprite: "golem",    hp: 26, atk: 7,  def: 3, gold: 15, drops: ["iron_helm"], canFlee: false },
  knight:   { name: "Shattered Knight",  sprite: "knight",   hp: 26, atk: 7,  def: 3, gold: 14, drops: ["gold_coin"], canFlee: false },

  // --- part 2 reserved bosses (defined here for the schema, spawned in part 2) ---
  kraken:   { name: "Coast Kraken",      sprite: "kraken",   hp: 26, atk: 7,  def: 3, gold: 30, drops: [], canFlee: false },
  lich:     { name: "Frost Lich",        sprite: "lich",     hp: 42, atk: 9,  def: 3, gold: 40, drops: [], canFlee: false },
  dragon:   { name: "Ember Dragon",      sprite: "dragon",   hp: 42, atk: 8,  def: 4, gold: 50, drops: [], canFlee: false },

  // --- part 1 bosses ---
  rootwarden:   { name: "Rootwarden",    sprite: "treant",   hp: 22, atk: 6,  def: 2, gold: 20, drops: ["hunters_axe"], canFlee: false, special: "regen" },
  bogmaw:       { name: "Bogmaw",        sprite: "troll",    hp: 22, atk: 6,  def: 2, gold: 25, drops: ["scale_mail"], canFlee: false, special: "regen" },
  frost_reaver: { name: "Frost Reaver",  sprite: "demon",    hp: 34, atk: 5,  def: 2, gold: 30, drops: ["frost_shard"], canFlee: false, special: "drain" },

  // --- part 2: desert ---
  sandwyrm:  { name: "Sandwyrm",         sprite: "serpent",     hp: 42, atk: 5,  def: 3, gold: 18, drops: ["sand_net"], canFlee: false, special: "double" },
  pharaoh:   { name: "Sand Pharaoh",     sprite: "mummy",    hp: 46, atk: 4,  def: 3, gold: 25, drops: ["ember_twin"], canFlee: false, special: "drain" },

  // --- part 2: coast ---
  drowned_sailor: { name: "Drowned Sailor", sprite: "skeleton", hp: 16, atk: 5, def: 2, gold: 12, drops: ["song_shell"], canFlee: true, special: "drain" }
});