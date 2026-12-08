// Emberfall — story: core (intro → village → tavern → crossroads)
// Scene ids: village, tavern, crossroads, night, camp, ending_good, ending_bad
// Part-2 reserved gotos (showLocked placeholders): desert_start, coast_start, capital_gate
window.STORY = window.STORY || { start: "intro", nodes: {} };
var STORY_NODES = window.STORY.nodes;
Object.assign(STORY_NODES, {

  // ---------- INTRO ----------
  intro: {
    scene: "village",
    text:
      "Emberfall used to be the warmest place in the world. The Ember — a sacred flame the size of a hay bale — burned in the village square, and the snow politely stayed in the mountains.\n\n" +
      "This morning the square was empty. Just a scorched ring of stone, and old Grimma Maren sitting beside it eating cold soup and muttering about 'young fools with buckets'.\n\n" +
      "You are nobody in particular. You have a family hut, a half-eaten loaf, and the village's last hope, which is you, because everyone else is already shivering.",
    choices: [
      { text: "March to the village square and stare at the empty pedestal.", goto: "village_square" },
      { text: "Visit Grimma Maren first. She knows everything, and she knows it while eating.", goto: "village_maren" },
      { text: "Pack a bag and head straight for the tavern to ask around.", goto: "tavern_door" }
    ]
  },

  village_square: {
    scene: "village",
    text:
      "The pedestal is cold. The stone ring around it is warm, which is somehow worse — like the Ember was dragged away rather than blown out.\n\n" +
      "A single charred feather lies in the ring. It is the colour of sunrise. A villager spits into the frost. 'Capital's way,' she says. 'Carts been going missing all winter. Something's drinking the warmth.'\n\n" +
      "The Crossroads is a day's walk. The forest, the swamp and the mountains lie between. You could also just... stay. Nobody would blame you. Everyone would, quietly, forever.",
    onEnter: { gives: ["village_map"] },
    choices: [
      { text: "Take the charred feather. Evidence is evidence.", setFlag: "feather_kept", gives: ["gold_coin"], goto: "village_maren" },
      { text: "Leave it. Sacred flame crime scenes are not for souvenirs.", goto: "village_maren" },
      { text: "Head to the tavern immediately.", goto: "tavern_door" }
    ]
  },

  village_maren: {
    scene: "village",
    text:
      "Grimma Maren's hut smells of soup and old arguments. She is ninety if she is a day, and she is feeding you soup before you've said a word.\n\n" +
      "'The Ember,' she says, reading your face like a shopping list. 'Stolen. Something in the Shattered Capital is drinking the world's warmth. Bold of them, really. Rent's due there too.'\n\n" +
      "She wipes her hands. 'You can have my amulet — it's barely magic, mostly stubbornness — but only if you promise to come back and eat a real dinner. Or you can go now, and I'll pretend I wasn't your grandmother figure. I was not, for the record.'",
    choices: [
      { text: "Promise to come back and eat dinner. Take the Ember Amulet.", requires: {}, setFlag: "maren_blessing", gives: ["ember_amulet"], goto: "tavern_door" },
      { text: "Decline gently. You don't want her magic, her soup, or her guilt.", goto: "tavern_door" },
      { text: "Ask about the Capital before leaving.", goto: "village_capital_lore" }
    ]
  },

  village_capital_lore: {
    scene: "village",
    text:
      "'The Shattered Capital,' Maren says, and the soup goes quiet. 'King Aldric the Hoarder. Died two hundred years ago, refused to stop ruling. His court drinks warmth-magic now — steals it, actually, siphons it from the land through the Ember's absence.'\n\n" +
      "'The frost isn't winter coming. It's winter being poured somewhere else. Your village is just the cup nearest the tap.'\n\n" +
      "She fixes you with eyes like two cold coins. 'The gate to the Capital answers to old magic. Three wilds, three seals, one key. Don't ask. You'll know the day you earn it.'",
    setFlag: "lore_capital",
    choices: [
      { text: "Ask for the amulet after all. Stubbornness sounds useful.", setFlag: "maren_blessing", gives: ["ember_amulet"], goto: "tavern_door" },
      { text: "Thank her and head to the tavern.", goto: "tavern_door" }
    ]
  },

  tavern_door: {
    scene: "tavern",
    text:
      "The Embersprite tavern is half frozen and fully stubborn. A sign out front reads 'WARM DRINKS, COLD TRUTHS'. A cat by the door watches you with the expression of a tax collector.\n\n" +
      "Inside: a fire that's trying its best, a barmaid named Vess who is polishing a glass that will never be clean, and an old sword-rack holding one genuinely terrible sword.\n\n" +
      "Three ways out of town, three kinds of preparation. Or you can leave with nothing but audacity, which the forest historically rewards.",
    choices: [
      { text: "Talk to Vess. Information costs, but she takes payment plans.", goto: "tavern_vess" },
      { text: "Examine the sword-rack. That sword is an insult to metal.", goto: "tavern_sword" },
      { text: "Buy supplies from the barter board.", goto: "tavern_board" },
      { text: "Say nothing, take nothing, walk straight out. Legend.", goto: "crossroads" }
    ]
  },

  tavern_vess: {
    scene: "tavern",
    text:
      "Vess slides onto the stool beside you like she's been waiting. 'You're the one going to the Capital. Everyone in a hurry is.'\n\n" +
      "She produces a key from somewhere impossible. 'Thief's Key. Opens one lock, anywhere. My price: you don't ask what I stole, and if I ask you for it back, you pretend not to hear.'\n\n" +
      "The cat, which has been listening this whole time, visibly leans in.",
    choices: [
      { text: "Take the deal. 'I hear no keys, I ask no questions.'", setFlag: "vess_debt", gives: ["thieves_key"], goto: "tavern_sword" },
      { text: "Decline. You'd rather earn your locks than borrow them.", goto: "tavern_sword" },
      { text: "Ask the cat for a second opinion.", goto: "tavern_cat" }
    ]
  },

  tavern_cat: {
    scene: "tavern",
    text:
      "You look at the cat. The cat looks at you.\n\n" +
      "Then the cat says, in a voice like a door opening in a tomb: 'Take the key. I have seventeen hiding places and she has used six. The debt is worse than the theft.'\n\n" +
      "Vess drops the glass. 'YOU CAN TALK.'\n\n" +
      "'I could always talk,' says the cat. 'Nobody listened. I'm going with you. I eat well and I judge silently. It's a good arrangement.'",
    setFlag: "cat_ally",
    choices: [
      { text: "Take the key AND the cat. Chaos wins.", setFlag: "vess_debt", gives: ["thieves_key"], goto: "tavern_sword" },
      { text: "Take the key, leave the cat. It's judged you enough.", setFlag: "vess_debt", gives: ["thieves_key"], goto: "tavern_sword" },
      { text: "Decline both. This is a lot of talking for a tavern.", goto: "tavern_sword" }
    ]
  },

  tavern_sword: {
    scene: "tavern",
    text:
      "The sword-rack holds one sword. It is rusted, notched, and hangs like it's disappointing its ancestors.\n\n" +
      "A note is tied to the hilt: 'FREE TO ANY BRAVE SOUL. — M.' It is, you suspect, a challenge, a warning, or both.\n\n" +
      "Vess watches you from across the room, polishing that forever-clean glass.",
    choices: [
      { text: "Take the Rusty Sword. At this point, anything is better than hands.", setFlag: "sword_taken", gives: ["rusty_sword"], goto: "tavern_board" },
      { text: "Leave it. Some insults are best unanswered.", goto: "tavern_board" },
      { text: "Take the sword AND ask Vess about the note.", goto: "tavern_note" }
    ]
  },

  tavern_note: {
    scene: "tavern",
    text:
      "'That's Maren's,' Vess says without looking up. 'She kept it for forty years. Said it was for 'the first fool brave enough'. You're either that fool, or the next one.'\n\n" +
      "She slides you a wrapped parcel. 'Traveler's Bread. On the house. If you die out there, at least don't die hungry — it's undignified.'\n\n" +
      "The fire crackles. Outside, the wind practice-scales for a blizzard.",
    gives: ["travelers_bread"],
    choices: [
      { text: "Check the barter board before leaving.", goto: "tavern_board" },
      { text: "Head straight for the Crossroads.", goto: "crossroads" }
    ]
  },

  tavern_board: {
    scene: "tavern",
    text:
      "The barter board is a mess of notes, IOUs and one drawing of a turnip with strong opinions.\n\n" +
      "Available today: a Healing Potion (10 gold — 'tastes of cherries'), a Smoke Bomb (6 gold — 'Vess's special'), a pair of Leather Boots (4 gold — 'mostly stolen'), and a Traveler's Bread (2 gold).\n\n" +
      "You have 12 gold to your name, which in this economy is 'a lunch and a hope'.",
    onEnter: { gold: 12 },
    choices: [
      { text: "Buy the Healing Potion. Cherries or not, it's insurance.", requires: { gold: 10 }, gold: -10, gives: ["healing_potion"], goto: "tavern_board" },
      { text: "Buy the Smoke Bomb. Dust is a weapon too.", requires: { gold: 6 }, gold: -6, gives: ["smoke_bomb"], goto: "tavern_board" },
      { text: "Buy the Leather Boots. Feet first, always.", requires: { gold: 4 }, gold: -4, setFlag: "boots_bought", gives: ["leather_boots"], goto: "tavern_board" },
      { text: "Buy the Bread. It's hard, but so are you.", requires: { gold: 2 }, gold: -2, gives: ["travelers_bread"], goto: "tavern_board" },
      { text: "Done spending. Off to the Crossroads.", goto: "crossroads" }
    ]
  },

  // ---------- CROSSROADS (HUB) ----------
  crossroads: {
    scene: "crossroads",
    text:
      "The Crossroads: four dirt roads meeting under a signpost that has been robbed of most of its letters. What remains reads '...FALL ...P ...NS ...LS'.\n\n" +
      "North, the mountains stand grey and patient. West, the forest breathes in shades too green for this winter. South, the swamp glows faintly, like it's plotting. East, the desert shimmer — a heat that has no business existing this far from the Ember.\n\n" +
      "And beyond the eastern ridge, half-buried in snow: the gate road to the Shattered Capital. It is locked. It has always been locked. The sign beneath it reads 'BY ANCIENT MAGIC ONLY'.",
    choices: [
      { text: "Take the western road into the forest.", goto: "forest_start" },
      { text: "Take the southern road toward the glowing mires.", goto: "swamp_start" },
      { text: "Climb the northern pass into the mountains.", goto: "mountains_start" },
      { text: "Follow the impossible heat east, toward the desert.", goto: "desert_start" },
      { text: "Take the cliff road down to the coast.", goto: "coast_start" },
      { text: "Walk the gate road to the Shattered Capital.", goto: "capital_gate", showLocked: true, requires: { flag: "capital_unsealed" } },
      { text: "Visit the Seal Stone. The wilds have answered. The gate should listen.", goto: "seal_stone" },
      { text: "Make camp here in the open. The stars look close enough to touch.", goto: "night_camp" },
      { text: "Scout the ridge first — a quick peek over the edge of the world.", goto: "crossroads_frost_end" }
    ]
  },

  // ---------- SEAL STONE (capital_unsealed chain: any 3 of 5 seals) ----------
  seal_stone: {
    scene: "crossroads",
    text:
      "The Seal Stone stands at the crossroads' heart: a slab of black granite, waist-high, carved with five empty circles in a ring. Each circle is the size of a handprint. Each circle is waiting.\n\n" +
      "A voice — the stone's voice, or the wilds' voice, or the gate's voice: 'The wilds have answered. The gate should listen. Press three seals, and the gate opens.'\n\n" +
      "Five circles. Five regions. Three seals needed. The stone waits. The gate waits.",
    choices: [
      { text: "Press the forest seal. The blightwood's gratitude — they remember warmth.", requires: { flag: "blightwood_cleared", notFlag: "pressed_forest" }, goto: "seal_press_forest" },
      { text: "Press the swamp seal. The bogmaw's fall — they remember warmth.", requires: { flag: "bogmaw_felled", notFlag: "pressed_swamp" }, goto: "seal_press_swamp" },
      { text: "Press the mountain seal. The lantern's light — they remember warmth.", requires: { flag: "lantern_lit", notFlag: "pressed_mountain" }, goto: "seal_press_mountain" },
      { text: "Press the desert seal. The priest's flame — they remember warmth.", requires: { flag: "desert_seal", notFlag: "pressed_desert" }, goto: "seal_press_desert" },
      { text: "Press the coast seal. The keeper's song — they remember warmth.", requires: { flag: "coast_seal", notFlag: "pressed_coast" }, goto: "seal_press_coast" },
      { text: "Step away. The stone is patient. The gate is locked. The world can freeze.", goto: "crossroads" }
    ]
  },

  seal_press_forest: {
    scene: "crossroads",
    text:
      "You press the forest's mark to the circle. The stone accepts it — a warmth, like a memory catching. The circle glows. One seal set.\n\n" +
      "The stone hums. Two more seals will open the gate. The wilds remember. The gate listens.",
    choices: [
      { text: "Press another seal. Count one.", requires: { notFlag: "seal_count_1" }, setFlag: ["pressed_forest", "seal_count_1"], goto: "seal_stone" },
      { text: "Press another seal. Count two.", requires: { flag: "seal_count_1", notFlag: "seal_count_2" }, setFlag: ["pressed_forest", "seal_count_2"], goto: "seal_stone" },
      { text: "Three seals. The gate should listen now.", requires: { flag: "seal_count_2" }, setFlag: ["pressed_forest", "capital_unsealed"], goto: "seal_stone_complete" },
      { text: "Step back to the Crossroads.", goto: "crossroads" }
    ]
  },

  seal_press_swamp: {
    scene: "crossroads",
    text:
      "You press the swamp's mark to the circle. The stone accepts it — a warmth, like a memory catching. The circle glows. One seal set.\n\n" +
      "The stone hums. Two more seals will open the gate. The wilds remember. The gate listens.",
    choices: [
      { text: "Press another seal. Count one.", requires: { notFlag: "seal_count_1" }, setFlag: ["pressed_swamp", "seal_count_1"], goto: "seal_stone" },
      { text: "Press another seal. Count two.", requires: { flag: "seal_count_1", notFlag: "seal_count_2" }, setFlag: ["pressed_swamp", "seal_count_2"], goto: "seal_stone" },
      { text: "Three seals. The gate should listen now.", requires: { flag: "seal_count_2" }, setFlag: ["pressed_swamp", "capital_unsealed"], goto: "seal_stone_complete" },
      { text: "Step back to the Crossroads.", goto: "crossroads" }
    ]
  },

  seal_press_mountain: {
    scene: "crossroads",
    text:
      "You press the mountain's mark to the circle. The stone accepts it — a warmth, like a memory catching. The circle glows. One seal set.\n\n" +
      "The stone hums. Two more seals will open the gate. The wilds remember. The gate listens.",
    choices: [
      { text: "Press another seal. Count one.", requires: { notFlag: "seal_count_1" }, setFlag: ["pressed_mountain", "seal_count_1"], goto: "seal_stone" },
      { text: "Press another seal. Count two.", requires: { flag: "seal_count_1", notFlag: "seal_count_2" }, setFlag: ["pressed_mountain", "seal_count_2"], goto: "seal_stone" },
      { text: "Three seals. The gate should listen now.", requires: { flag: "seal_count_2" }, setFlag: ["pressed_mountain", "capital_unsealed"], goto: "seal_stone_complete" },
      { text: "Step back to the Crossroads.", goto: "crossroads" }
    ]
  },

  seal_press_desert: {
    scene: "crossroads",
    text:
      "You press the desert's mark to the circle. The stone accepts it — a warmth, like a memory catching. The circle glows. One seal set.\n\n" +
      "The stone hums. Two more seals will open the gate. The wilds remember. The gate listens.",
    choices: [
      { text: "Press another seal. Count one.", requires: { notFlag: "seal_count_1" }, setFlag: ["pressed_desert", "seal_count_1"], goto: "seal_stone" },
      { text: "Press another seal. Count two.", requires: { flag: "seal_count_1", notFlag: "seal_count_2" }, setFlag: ["pressed_desert", "seal_count_2"], goto: "seal_stone" },
      { text: "Three seals. The gate should listen now.", requires: { flag: "seal_count_2" }, setFlag: ["pressed_desert", "capital_unsealed"], goto: "seal_stone_complete" },
      { text: "Step back to the Crossroads.", goto: "crossroads" }
    ]
  },

  seal_press_coast: {
    scene: "crossroads",
    text:
      "You press the coast's mark to the circle. The stone accepts it — a warmth, like a memory catching. The circle glows. One seal set.\n\n" +
      "The stone hums. Two more seals will open the gate. The wilds remember. The gate listens.",
    choices: [
      { text: "Press another seal. Count one.", requires: { notFlag: "seal_count_1" }, setFlag: ["pressed_coast", "seal_count_1"], goto: "seal_stone" },
      { text: "Press another seal. Count two.", requires: { flag: "seal_count_1", notFlag: "seal_count_2" }, setFlag: ["pressed_coast", "seal_count_2"], goto: "seal_stone" },
      { text: "Three seals. The gate should listen now.", requires: { flag: "seal_count_2" }, setFlag: ["pressed_coast", "capital_unsealed"], goto: "seal_stone_complete" },
      { text: "Step back to the Crossroads.", goto: "crossroads" }
    ]
  },

  seal_stone_complete: {
    scene: "crossroads",
    text:
      "Three seals. Three regions. The wilds have answered. The gate listens.\n\n" +
      "The stone glows — not with warmth, but with recognition. The gate road to the Capital is a little less frozen, and the gate — the gate is unlocked.\n\n" +
      "The Capital awaits. And you are, apparently, the one who stopped the leak.",
    choices: [
      { text: "Walk the gate road to the Shattered Capital.", goto: "capital_gate" },
      { text: "Turn back. The gate is unlocked. The Capital can wait.", goto: "crossroads" }
    ]
  },

  // ---------- EARLY BAD ENDINGS (reckless choices) ----------
  crossroads_road_end: {
    scene: "crossroads",
    text:
      "You could charge the road bandits. You know you could. They're only bandits, and you're only one person with a half-eaten loaf and delusions of grandeur.\n\n" +
      "The first arrow finds you before the second one's still nocked. The bandits take your boots, your dignity, and the loaf. One of them writes in the snow with a stick: 'BRAVE. DUMB. SAME THING.'\n\n" +
      "The frost closes over you before the ink freezes.",
    ending: { id: "ending_reckless_road", title: "Brave, Dumb, Same Thing", kind: "bad" },
    choices: []
  },

  crossroads_frost_end: {
    scene: "crossroads",
    text:
      "The blizzard arrives like a debt collector. You were going to 'just peek' over the ridge. The ridge, it turns out, was a decision.\n\n" +
      "You sit down for a moment. The snow is remarkably soft. The wind is remarkably quiet. Somewhere, Grimma Maren is remarkably right about soup.\n\n" +
      "Emberfall grows colder. The Ember stays in the Capital. Nobody eats dinner with anybody ever again.",
    ending: { id: "ending_frostbite", title: "A Moment's Rest", kind: "bad" },
    choices: []
  },

  // ---------- NIGHT FLAVOUR (optional detour) ----------
  night_camp: {
    scene: "camp",
    text:
      "You make camp in the lee of a boulder. The fire is small, the sky is enormous, and the cat — if it came — judges you from a safe distance.\n\n" +
      "You think about the Ember. About the village. About how small you are next to all of this. Then you eat the bread, because bread is the great equaliser, and sleep takes you anyway.",
    choices: [
      { text: "Sleep. The roads will keep.", goto: "crossroads" },
      { text: "Stay awake and watch the stars. Count them. Give up at forty.", goto: "crossroads" }
    ]
  }
});