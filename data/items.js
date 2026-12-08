// Emberfall — items (part 1)
// Schema: {name, desc, icon, type, atk?, def?, maxHp?, heal?, damage?}
// Non-consumables are passive bonuses while held. Consumables apply heal/damage instantly.
window.ITEMS = window.ITEMS || {};
var ITEMS = window.ITEMS;
Object.assign(ITEMS, {
  // --- weapons ---
  rusty_sword:   { name: "Rusty Sword",        desc: "It has seen better centuries. So have you.", icon: "sword",   type: "weapon", atk: 2 },
  hunters_axe:    { name: "Hunter's Axe",       desc: "Felled a blightwood treant. It remembers.", icon: "axe",     type: "weapon", atk: 3 },
  thorn_dagger:  { name: "Thorn Dagger",       desc: "Cut from a living thicket. It still drips.", icon: "dagger",  type: "weapon", atk: 1, def: 1 },
  witch_broom:   { name: "Witch's Broom",      desc: "She said 'fly straight'. You said 'what's flying?'.", icon: "feather", type: "weapon", atk: 2 },

  // --- armor ---
  oak_shield:    { name: "Oak Shield",         desc: "The woodcutter carved your name into it. Twice.", icon: "shield", type: "armor", def: 2 },
  hide_armor:    { name: "Hide Armor",         desc: "Blightwood leather. Smells faintly of regret.", icon: "armor", type: "armor", def: 1, maxHp: 3 },
  mountain_mail: { name: "Mountain Mail",      desc: "Heavy, cold, and older than the pass it was found on.", icon: "armor", type: "armor", def: 2, maxHp: 2 },
  scale_mail:    { name: "Scale Mail",         desc: "Shed from Bogmaw's own hide. It hisses at rain.", icon: "armor", type: "armor", def: 3, maxHp: 2 },
  leather_boots: { name: "Leather Boots",      desc: "Bought from Vess. 'Mostly stolen,' she said.", icon: "boots", type: "armor", maxHp: 2 },
  iron_helm:     { name: "Iron Helm",          desc: "Dented by something with more arms than a miner should meet.", icon: "helm", type: "armor", def: 1 },

  // --- trinkets ---
  ember_amulet:  { name: "Ember Amulet",       desc: "Warm to the touch. Grimma swears it's her own stubbornness.", icon: "amulet", type: "trinket", maxHp: 5 },
  lucky_ring:    { name: "Lucky Ring",         desc: "The fox spirit's promise, worn on a finger.", icon: "ring", type: "trinket", maxHp: 1 },
  wolf_fang:     { name: "Wolf Fang Amulet",   desc: "The pack's thanks. They do not forget kindness.", icon: "amulet", type: "trinket", atk: 1 },
  moonstone:     { name: "Moonstone",          desc: "Drunk from a moonlit spring. It hums at night.", icon: "gem", type: "trinket", maxHp: 3 },
  frost_shard:   { name: "Frost Shard",        desc: "A splinter of the Frost Reaver's crown. It bites.", icon: "gem", type: "trinket", atk: 2 },

  // --- consumables ---
  healing_potion:   { name: "Healing Potion",   desc: "Tastes of cherries and bad decisions.", icon: "potion", type: "consumable", heal: 10 },
  antidote_herb:    { name: "Antidote Herb",    desc: "Bitter, but it argues with poison and wins.", icon: "herb", type: "consumable", heal: 4 },
  travelers_bread:  { name: "Traveler's Bread", desc: "Hard enough to use as a weapon. Kind of is one.", icon: "bread", type: "consumable", heal: 3 },
  smoke_bomb:       { name: "Smoke Bomb",       desc: "Vess's specialty. Throws dust, not punches.", icon: "bomb", type: "consumable", damage: 6 },
  thieves_key:      { name: "Thief's Key",      desc: "Opens one lock. Vess won't say which.", icon: "key", type: "consumable" },
  ancient_map:      { name: "Ancient Map",      desc: "Marks a path that isn't there unless you believe.", icon: "map", type: "consumable" },
  torch:            { name: "Torch",            desc: "Light now, kindling later. Priorities.", icon: "torch", type: "consumable" },
  lantern:          { name: "Lantern",          desc: "The miner's gift. Burns without complaint.", icon: "lantern", type: "consumable" },
  griffon_feather:  { name: "Griffon Feather",  desc: "One graceful escape, stored in a feather.", icon: "feather", type: "consumable" },
  goblin_skull:     { name: "Goblin Chief's Skull", desc: "Goblins salute it. Mostly out of respect.", icon: "skull", type: "consumable" },
  gold_coin:        { name: "Gold Coin",        desc: "Currency. The capital will want it. Probably.", icon: "coin", type: "consumable" },
  rune_scroll:      { name: "Rune Scroll",      desc: "Describes the capital's weakness. In runes. Great runes.", icon: "scroll", type: "consumable", damage: 8 },
  village_map:      { name: "Village Map",      desc: "Shows the way home. You hope you won't need it.", icon: "map", type: "consumable" },
  woodcutters_flute:{ name: "Woodcutter's Flute", desc: "Calms beasts. And, allegedly, one treant.", icon: "flute", type: "consumable" },

  // --- part 2: desert ---
  sand_bell:         { name: "Sand Bell",          desc: "Brass, small, and the only thing in this desert that sings back.", icon: "amulet", type: "consumable" },
  scorpion_stinger:  { name: "Scorpion Stinger",   desc: "Perfect, curved, and still faintly humming with venom.", icon: "dagger", type: "weapon", atk: 2 },
  ruins_map:         { name: "Ruins Map",          desc: "Scrap of cloth printed with the buried halls beneath the sand.", icon: "map", type: "consumable" },
  pool_vial:         { name: "Pool Vial",          desc: "Water from the oasis shrine. It glows faintly blue.", icon: "potion", type: "consumable", heal: 6 },
  sun_crown:         { name: "Sun Crown",          desc: "Gold, radiant, and heavy with the weight of a forgotten king.", icon: "helm", type: "armor", def: 2, maxHp: 3 },
  sand_net:          { name: "Sand Net",           desc: "Woven from desert silk. Catch the invisible, or the fast.", icon: "scroll", type: "consumable" },
  flame_key:         { name: "Flame Key",          desc: "Bronze, shaped like a flame that refuses to burn. Opens the crypt.", icon: "key", type: "consumable" },
  priest_token:      { name: "Priest Token",       desc: "A coin from the priest's eye. It remembers the door.", icon: "coin", type: "consumable" },
  ember_twin:        { name: "Ember's Twin",       desc: "The desert's flame. Warm, ancient, and waiting to be relit.", icon: "torch", type: "trinket", maxHp: 4 },

  // --- part 2: coast ---
  whale_hook:        { name: "Whale Hook",         desc: "Carved from whale bone. Catches what shouldn't be caught.", icon: "dagger", type: "weapon", atk: 3 },
  song_shell:        { name: "Song Shell",         desc: "Spiral, blue, warm. The coast's memory, worn in a pocket.", icon: "gem", type: "trinket", maxHp: 2 },
  gull_feather:      { name: "Gull Feather",       desc: "Grey, strong, warm. The coast's way of saying you're welcome.", icon: "feather", type: "consumable" },
  kraken_scale:      { name: "Kraken Scale",       desc: "Vast, gold, ancient. The coast's burden, passed to you.", icon: "armor", type: "armor", def: 3, maxHp: 4 }
});