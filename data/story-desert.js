// Emberfall — story: desert region
// Scenes: desert, oasis, ruins, crossroads, ending_good, ending_bad
// 27 nodes, 4 internal branches, fights: scorpion, mummy, sandwyrm (mini-boss), pharaoh (boss)
window.STORY = window.STORY || { start: "intro", nodes: {} };
var STORY_NODES = window.STORY.nodes;
Object.assign(STORY_NODES, {

  desert_start: {
    scene: "desert",
    text:
      "The eastern road ends at a wall of heat. Not winter-heat — the kind that makes the air wobble like it's shy. Beyond it: dunes, red-gold, stretching to a horizon that shimmers like a mirage of itself.\n\n" +
      "A signpost, half-buried: 'OASIS 2 DAYS. RUINS 3 DAYS. REGRET: IMMEDIATE.' Someone has added, in different ink: 'DRINK LESS WATER. TRUST MORE.'\n\n" +
      "The desert does not care whether you arrive. It only cares whether you continue.",
    choices: [
      { text: "Follow the caravan tracks west. People know where water is.", goto: "desert_caravan" },
      { text: "Climb the dune for a look. High ground, big view, classic mistake.", goto: "desert_dune" },
      { text: "Head straight for the shimmer on the horizon. Mirages are just promises.", goto: "desert_mirage" },
      { text: "The desert can keep its sand. Back to the Crossroads.", goto: "crossroads" }
    ]
  },

  desert_caravan: {
    scene: "desert",
    text:
      "The tracks belong to a caravan that stopped in a hurry — wheels sunk to axles in sand, crates split, one basket still intact and rolling in a slow circle like it has given up.\n\n" +
      "Nearby, a camel sits under a thorn acacia, chewing with the air of someone who has seen better days. Around its neck: a brass tag that reads 'DAWN — IF FOUND, REWARD'.\n\n" +
      "The tracks lead two ways: one toward a palm-fringed shimmer, one toward a column of stone that does not move.",
    choices: [
      { text: "Follow the tracks to the palms. Water first, questions later.", goto: "oasis_start" },
      { text: "Follow the stone column. Ruins don't run away. Usually.", goto: "ruins_start" },
      { text: "Ask the camel for directions. It's the only local who looks sane.", goto: "desert_camel" }
    ]
  },

  desert_dune: {
    scene: "desert",
    text:
      "The dune is a lie. You know it's a lie as you climb it — that's how dunes work — and yet you climb, because high ground is a promise the desert has not yet broken.\n\n" +
      "From the top: an oasis to the west, palms like a bad hand of cards. Ruins to the east, black stone against the gold. And between you and both, a valley of bone-white sand where something is moving.\n\n" +
      "It is moving toward you. With purpose. And legs. Too many legs.",
    choices: [
      { text: "Slide down the far side. Dignity is optional; survival is not.", goto: "desert_valley" },
      { text: "Stand your ground. You came this far to be scared by legs.", fight: { enemy: "scorpion", win: "desert_scorpion_win", lose: "desert_scorpion_lose" } },
      { text: "Unroll the ancient map. If it shows secret paths, this is where they'd be.", requires: { item: "ancient_map" }, goto: "desert_map_path" }
    ]
  },

  desert_mirage: {
    scene: "desert",
    text:
      "You walk toward the shimmer for an hour, and the shimmer walks away, which is rude of it.\n\n" +
      "Then the shimmer resolves into something real: a well, stone-lined, its rope still tied to a post. The bucket is full. The water is cold. And carved into the wellhead, in letters that scrape: 'DRINK. BUT LEAVE SOMETHING IN RETURN.'\n\n" +
      "The desert, it turns out, accepts currency. It's just picky about what.",
    choices: [
      { text: "Drink, and drop a gold coin in the bucket. Fair trade.", requires: { gold: 1 }, gold: -1, goto: "desert_well_drink" },
      { text: "Drink, and offer a memory instead. You have a spare — the part where you were scared.", goto: "desert_well_memory" },
      { text: "Don't drink. Wells in deserts are never this polite. Fill a skin and go.", gives: ["healing_potion"], goto: "desert_caravan" }
    ]
  },

  desert_camel: {
    scene: "desert",
    text:
      "The camel looks at you. The camel sighs — a long, deflating sound, like a tent giving up on wind.\n\n" +
      "'The caravan,' it says, 'went to the ruins. They found the door. They did not find the way out. I left because I am a camel and camels are cowards, which is a survival strategy in sand.'\n\n" +
      "It nods toward the palms. 'Water is west. Stone is east. And the thing in the valley — the sandwyrm — it is east of both. Choose your regret wisely.'",
    setFlag: "desert_camel_wisdom",
    choices: [
      { text: "Head for the oasis. Cowards were right about water.", goto: "oasis_start" },
      { text: "Head for the ruins. Doors are more interesting than drinks.", goto: "ruins_start" },
      { text: "Ask the camel what it fears most. Data is data.", goto: "desert_camel_fear" }
    ]
  },

  desert_camel_fear: {
    scene: "desert",
    text:
      "'What do I fear?' The camel considers this with the seriousness of a professional. 'The wyrm fears the bell. The pharaoh fears the flame. The door fears the key. And you,' it adds, 'fear nothing, which is why you are here and I am chewing.'\n\n" +
      "It spits. 'Take this. My cousin lost an eye to the wyrm's song, but I kept the bell from his saddlebag. It is brass, it is small, and it is the only thing in this desert that sings back.'\n\n" +
      "The bell is warm, which in this heat is either magic or bad luck.",
    gives: ["sand_bell"],
    setFlag: "desert_bell",
    choices: [
      { text: "Head for the ruins. The wyrm is between you and the door.", goto: "ruins_start" },
      { text: "Head for the oasis first. Bell, water, then the door.", goto: "oasis_start" }
    ]
  },

  desert_valley: {
    scene: "desert",
    text:
      "You slide, tuck, and roll down the far side of the dune, landing in a valley of bone-white sand in a cloud of grit.\n\n" +
      "The thing with too many legs is here: a dune scorpion the size of a cart, its tail arched over its back like a question mark with opinions. It has found your scent. It is unimpressed by your slide.\n\n" +
      "The sand around it is scored with old claw marks — a ring, like an arena. Something else has fought here. Something that left marks in a pattern.",
    choices: [
      { text: "Fight. It's a scorpion. You've handled worse at taverns.", fight: { enemy: "scorpion", win: "desert_scorpion_win", lose: "desert_scorpion_lose" } },
      { text: "Ring the sand bell. The camel said the wyrm fears it. Maybe arachnids do too.", requires: { flag: "desert_bell" }, goto: "desert_bell_ring" },
      { text: "Study the claw-mark ring first. Patterns are weapons.", goto: "desert_pattern" }
    ]
  },

  desert_bell_ring: {
    scene: "desert",
    text:
      "The bell rings — a small, bright, impossible sound — and the scorpion freezes mid-lunge, tail high, all eight eyes blinking in sync.\n\n" +
      "Then it does something no one has prepared you for: it bows. Slowly. Deliberately. And it turns, skitters away into the bone-sand, and disappears down a hole the size of a door.\n\n" +
      "Where it stood, the sand is packed smooth, and in the smooth sand: a claw case, split open, holding a single perfect stinger and a scrap of cloth printed with a map of the ruins.",
    gives: ["scorpion_stinger", "ruins_map"],
    setFlag: "desert_scorpion_bowed",
    choices: [
      { text: "Take the stinger and the map. Head for the ruins.", goto: "ruins_start" },
      { text: "Follow the scorpion's hole. It knew a way out. Probably.", goto: "desert_scorpion_hole" }
    ]
  },

  desert_pattern: {
    scene: "desert",
    text:
      "The claw marks are not random. They are a circle — a ring of warning, or a ring of containment — and at its centre, scratched deep: a symbol. A flame, but inverted, burning downward.\n\n" +
      "You know that symbol. You have seen it carved into the wellhead, and you will swear on your grandmother's soup that you have seen it in your dreams since the Ember went out.\n\n" +
      "The scorpion, meanwhile, has used your distraction to reposition. It is behind you now. It is always behind you.",
    choices: [
      { text: "Spin and fight. You know its symbol now. Knowledge is armor. Mostly.", fight: { enemy: "scorpion", win: "desert_scorpion_win", lose: "desert_scorpion_lose" } },
      { text: "Trace the inverted flame in the sand. See what answers.", goto: "desert_flame_trace" }
    ]
  },

  desert_flame_trace: {
    scene: "desert",
    text:
      "You trace the inverted flame with your boot. The sand drinks the line, and for a heartbeat the valley is silent — then the scorpion's hole exhales, and a second scorpion emerges, smaller, and bows to the first.\n\n" +
      "They regard you together. Then the larger one turns and walks — walks, not skitters — toward a crack in the bone-sand, and pauses, looking back. An invitation. Or a trap. In the desert, they are the same thing.\n\n" +
      "The smaller one waits by the crack, holding something in its pincers: a scrap of cloth, printed with a map.",
    choices: [
      { text: "Follow them. They know the way. You know the symbol. This is either destiny or Tuesday.", setFlag: "desert_scorpion_bowed", gives: ["ruins_map"], goto: "desert_scorpion_hole" },
      { text: "Take the map and decline the tour. You've seen the inside of a scorpion's hole in nightmares.", gives: ["ruins_map"], goto: "ruins_start" }
    ]
  },

  desert_scorpion_hole: {
    scene: "desert",
    text:
      "The hole is a tunnel, and the tunnel is cool, and the walls are scored with more inverted flames — hundreds of them, a gallery of the symbol, leading down.\n\n" +
      "It opens, eventually, into a buried hall: sand-swallowed columns, a dry fountain, and on the far wall, a mural. A king in gold, pouring a flame into a cup. A city drinking. And beneath it, carved small: 'THE CUP MUST NOT LEAK. — A.'\n\n" +
      "A. Aldric. The dead king's handwriting is, apparently, the same everywhere: possessive, and leaking.",
    setFlag: "desert_mural",
    gives: ["gold_coin"],
    choices: [
      { text: "Study the mural. It's a map of the Capital's problem.", goto: "desert_mural_study" },
      { text: "Take the gold from the fountain and leave. Graves are for the living to avoid.", gold: 5, goto: "ruins_start" }
    ]
  },

  desert_mural_study: {
    scene: "desert",
    text:
      "The mural tells it plain: Aldric died, but the court kept pouring. The Ember is the cup — the land's warmth, stolen and stored — and the Capital is the leak, drinking two hundred years and calling it rule.\n\n" +
      "Beneath the mural, a niche holds a single item: a bronze key, shaped like a flame. A note, in the same possessive hand: 'FOR THE ONE WHO READS. — THE LAST PRIEST.'\n\n" +
      "The key is warm. Of course it is. Everything in this desert is warm. It's showing off.",
    setFlag: "desert_key_found",
    gives: ["flame_key"],
    choices: [
      { text: "Take the key. The ruins have a door, and the door has a pharaoh.", goto: "ruins_start" },
      { text: "Leave the key. Tomb keys are how stories start going wrong.", goto: "ruins_start" }
    ]
  },

  desert_scorpion_win: {
    scene: "desert",
    text:
      "The scorpion goes down in a spray of sand and indignation, its tail curling one last time in what might be surprise or might be a very arachnid middle finger.\n\n" +
      "In its carapace, caught in the chitin: a stinger, perfect, and a scrap of cloth printed with a map of the ruins. It was carrying them. For someone. Or for you — the desert's gifts are never clearly addressed.\n\n" +
      "You pocket both. The valley is quiet now, and the bone-sand is just sand again.",
    gives: ["scorpion_stinger", "ruins_map"],
    setFlag: "desert_scorpion_bowed",
    choices: [
      { text: "Head for the ruins, map in hand.", goto: "ruins_start" },
      { text: "Detour to the oasis first. You've earned water.", goto: "oasis_start" }
    ]
  },

  desert_scorpion_lose: {
    scene: "desert",
    text:
      "The stinger finds the gap between your armour and your opinion of it. Poison floods your arm like a bad investment, and you go down in the bone-sand watching the tail arc down —\n\n" +
      "— and stop. The scorpion stands over you, tail high, and does not strike. It watches you watch it. Then it turns and skitters away, and you are left with a burning arm and a strange sense of being pardoned.\n\n" +
      "You drag yourself toward the caravan tracks. The desert, it seems, has decided you're not worth the meal. Yet.",
    hp: -8,
    choices: [
      { text: "Limp to the oasis. Water, shade, and maybe an antidote.", goto: "oasis_start" },
      { text: "Push on to the ruins. Pride is a painkiller.", goto: "ruins_start" }
    ]
  },

  desert_map_path: {
    scene: "desert",
    text:
      "The ancient map unrolls in your hands, and the desert — for once — matches it. A line of blue ink threads the bone-sand valley where no water shows, ending at a mark the map labels 'THE DROWNED STAIR'.\n\n" +
      "You follow it. The sand gives way to stone, stone to a staircase spiraling down into cool dark, and the scorpion's valley is left above, confused and legless of problem.\n\n" +
      "At the bottom: a door. Bronze, old, and shaped like a flame that refuses to burn.",
    setFlag: "desert_stair_found",
    choices: [
      { text: "Enter the drowned stair. The map said secret paths. This is one.", goto: "ruins_start" },
      { text: "Go back up and find the ruins the long way. Doors are better with context.", goto: "ruins_start" }
    ]
  },

  desert_well_drink: {
    scene: "desert",
    text:
      "The water is cold and tastes of stone and stars, and as you drink, the coin in the bucket glows briefly — then sinks, and the well sighs like it's been waiting centuries for a fare.\n\n" +
      "A voice from the dark, dry as sand: 'Toll accepted. Traveller, the ruins to the east hold a door. The door holds a king. The king holds a key — and the key holds a flame that should not be lost.'\n\n" +
      "The bucket is empty now. The well is just a well again. But the words hang in the heat like smoke.",
    setFlag: "desert_well_voice",
    gives: ["healing_potion"],
    choices: [
      { text: "Head for the ruins. The king, the door, the key. Got it.", goto: "ruins_start" },
      { text: "Head for the oasis first. The voice said 'traveller', not 'fool'. But close.", goto: "oasis_start" }
    ]
  },

  desert_well_memory: {
    scene: "desert",
    text:
      "You kneel, press your hand to the cold water, and think hard about the part where you were scared — the whole of it, the village square, the empty pedestal, the long road out.\n\n" +
      "The water ripples. The fear lifts out of you like steam, and the well drinks it, and for a moment the bucket is full of something that is not quite water.\n\n" +
      "'A fair trade,' says the voice, satisfied. 'Fear is currency here. Go — the ruins will be less scary without it.'",
    setFlag: "desert_fear_paid",
    hp: 4,
    choices: [
      { text: "Head for the ruins, lighter and less scared. Weird.", goto: "ruins_start" },
      { text: "Head for the oasis. You've paid the well. Now pay your respects to water.", goto: "oasis_start" }
    ]
  },

  // ---------- OASIS ----------
  oasis_start: {
    scene: "oasis",
    text:
      "The oasis is real, and it is not what the map promised. Palms yes, water yes — but the pool is terraced, stone upon stone, like a staircase built for someone who wanted to look at their reflection for a very long time.\n\n" +
      "A woman sits by the top terrace, winding thread into something that is not quite a net. She does not look up. 'Drink if you must,' she says. 'But the pool remembers every drop, and it is keeping score.'\n\n" +
      "Behind her, a path climbs to a shrine; ahead, the water goes down, down, down.",
    choices: [
      { text: "Drink from the top terrace. Polite, shallow, safe.", goto: "oasis_drink_top" },
      { text: "Climb to the shrine. Shrines in deserts are never just shrines.", goto: "oasis_shrine" },
      { text: "Descend toward the deep pool. The woman's scorekeeping is practically an invitation.", goto: "oasis_deep" }
    ]
  },

  oasis_drink_top: {
    scene: "oasis",
    text:
      "The water is good. Better than good — it tastes like the end of a argument you didn't know you were having, and your legs decide, on their own, to stop aching.\n\n" +
      "The woman finally looks up. 'You drank from the top. Good. Most drink from the deep and pay for it in dreams.' She studies you a moment longer. 'You're going to the Capital. Everyone in a hurry is. Take this — it's thread, but it's the right thread.'\n\n" +
      "It is a net. A small, strong, sand-colored net, and for some reason it feels like the smartest thing you own.",
    gives: ["sand_net"],
    setFlag: "oasis_net",
    choices: [
      { text: "Ask the woman about the ruins before leaving.", goto: "oasis_woman_lore" },
      { text: "Head for the ruins. The net is for later. The door is now.", goto: "ruins_start" },
      { text: "Climb to the shrine first. You're here, you might as well be holy.", goto: "oasis_shrine" }
    ]
  },

  oasis_woman_lore: {
    scene: "oasis",
    text:
      "'The ruins?' She smiles without warmth. 'A door, a king, and a flame that should not be lost. The king was a priest once — the last one — and he loved his god more than he loved dying. Now he loves his tomb more than he loves anything.'\n\n" +
      "She winds her thread. 'The flame is in the crypt below the door. It is the Ember's twin — a spark the Capital stole and the desert swallowed. Take it back, and the pour slows. Leave it, and the desert keeps its secret and the world keeps freezing.'\n\n" +
      "She looks at you. 'I am the pool's keeper. I have kept score for a thousand years. You, traveller, are a new line.'",
    setFlag: "oasis_keeper_lore",
    choices: [
      { text: "Head for the ruins. The flame, the door, the king.", goto: "ruins_start" },
      { text: "Ask what the pool's score means for you.", goto: "oasis_score" }
    ]
  },

  oasis_score: {
    scene: "oasis",
    text:
      "'The score is this,' she says, 'that every drop you drink, the pool lends you warmth. Not heat — warmth. The difference matters in the Capital. When you stand before the throne, remember the pool, and the cold will find you harder to kill.'\n\n" +
      "She presses a small clay vial into your hand. Inside, a drop of water that glows faintly, like it's remembering the sun.\n\n" +
      "'One drink,' she says. 'Make it count. And when you come back — if you come back — bring me a story. The pool is bored.'",
    gives: ["pool_vial"],
    setFlag: "oasis_blessing",
    choices: [
      { text: "Promise a story. Head for the ruins.", goto: "ruins_start" },
      { text: "Ask about the flame in the crypt. The keeper knows things.", goto: "oasis_flame_lore" }
    ]
  },

  oasis_flame_lore: {
    scene: "oasis",
    text:
      "'The Ember's twin,' the keeper says. 'A spark the Capital stole centuries ago, and the desert swallowed to hide it. The king's court could not drink it — too wild, too old — so they buried it under the door and forgot their own greed.'\n\n" +
      "'It is the only flame that can rekindle the Ember without consuming the cup. Break the pour with it, and the land stops bleeding warmth into a dead king's afterlife.'\n\n" +
      "She looks at you with something that is almost hope. 'Go. And bring me that story.'",
    setFlag: "oasis_flame_known",
    choices: [
      { text: "Head for the ruins. The flame waits below the door.", goto: "ruins_start" },
      { text: "Visit the shrine first. The keeper mentioned the pool. The shrine may know more.", goto: "oasis_shrine" }
    ]
  },

  oasis_shrine: {
    scene: "oasis",
    text:
      "The shrine is a circle of standing stones, each carved with an inverted flame, and at its centre a basin of water that does not evaporate despite the heat.\n\n" +
      "An offering plate sits beside it. On the rim, worn but legible: 'LEAVE WHAT WARMTH YOU CARRY. THE DESERT REMEMBERS.'\n\n" +
      "The basin is waiting. The plate is waiting. The desert, as always, is keeping score.",
    choices: [
      { text: "Offer the pool vial's warmth. Give the desert a taste of the keeper's gift.", requires: { item: "pool_vial" }, takes: ["pool_vial"], goto: "oasis_shrine_offer" },
      { text: "Offer a gold coin. The desert accepts currency. Probably.", requires: { gold: 1 }, gold: -1, goto: "oasis_shrine_coin" },
      { text: "Kneel and drink from the basin. Warmth or not, it's water.", goto: "oasis_shrine_drink" }
    ]
  },

  oasis_shrine_offer: {
    scene: "oasis",
    text:
      "You pour the vial's drop into the basin. The water does not mix — it hovers, a bead of borrowed sun, and then sinks, and the standing stones hum once, low and satisfied.\n\n" +
      "A voice from the basin, dry as the well's: 'Toll accepted. Traveller, the flame is below the door. The door is east. The king is patient, but the flame is not. Go.'\n\n" +
      "The basin is still again. The stones stand a little straighter, as if they've been noticed.",
    setFlag: "desert_well_voice",
    gives: ["healing_potion"],
    choices: [
      { text: "Head for the ruins. The flame, the door, the king.", goto: "ruins_start" },
      { text: "Return to the keeper. She's owed a story, and you've got one now.", goto: "oasis_keeper_return" }
    ]
  },

  oasis_shrine_coin: {
    scene: "oasis",
    text:
      "The coin drops into the basin with a sound like a bell underwater. The water ripples, then stills, and a voice — dry, ancient, amused — says: 'Currency. How modern. Very well, the desert accepts. Go — the ruins hold a door, and the door holds a king.'\n\n" +
      "The coin is gone. The basin is just water again. But the stones have shifted, barely, like they've leaned in to listen.\n\n" +
      "You are lighter by one coin and heavier by one promise: the desert remembers.",
    setFlag: "desert_well_voice",
    choices: [
      { text: "Head for the ruins.", goto: "ruins_start" },
      { text: "Return to the keeper. She'll want to know you paid the shrine.", goto: "oasis_keeper_return" }
    ]
  },

  oasis_shrine_drink: {
    scene: "oasis",
    text:
      "You drink. The water is warm — not hot, but warm, like it's been sitting in sunlight for a thousand years and enjoyed it.\n\n" +
      "For a moment you see it: a flame, wild and old, buried under a door, waiting. Then the vision fades, and you're kneeling in the sand with a full skin and a headache.\n\n" +
      "The basin is empty now. The stones stand guard. The desert, it seems, has given you just enough.",
    hp: 3,
    choices: [
      { text: "Head for the ruins. The vision said 'under a door'. That's a clue.", goto: "ruins_start" },
      { text: "Return to the keeper. You've drunk from her shrine. She'll want to talk.", goto: "oasis_keeper_return" }
    ]
  },

  oasis_keeper_return: {
    scene: "oasis",
    text:
      "The keeper is where you left her, winding thread into something that is not quite a net. She looks up. 'You've been to the shrine. The pool spoke.'\n\n" +
      "It's not a question. 'Then you know the flame is below the door. The king is below the flame. And you,' she says, 'are below neither, which makes you the most important person in the desert right now.'\n\n" +
      "She hands you the net. 'For the sandwyrm. It sings. The net catches the song. Use it well, and the door opens. Use it badly, and the desert keeps you.'",
    gives: ["sand_net"],
    setFlag: "oasis_net",
    choices: [
      { text: "Head for the ruins. Net, knowledge, and zero patience.", goto: "ruins_start" },
      { text: "Ask if she's got anything else. The keeper looks like she's saving something.", goto: "oasis_keeper_extra" }
    ]
  },

  oasis_keeper_extra: {
    scene: "oasis",
    text:
      "'Everything,' she says, 'is something. But if you must have more: the king was a priest before he was a pharaoh. He feared the flame he guarded. Carry that knowledge — a priest remembers ritual, and ritual is a door even kings cannot lock.'\n\n" +
      "She presses a small clay token into your hand, warm to the touch. 'A priest's token. It will open one door, once. After that, it's just clay.'\n\n" +
      "The token is shaped like an inverted flame. The desert, it seems, has a sense of symmetry.",
    gives: ["priest_token"],
    setFlag: "oasis_token",
    choices: [
      { text: "Head for the ruins. Token, net, and a priest's weakness.", goto: "ruins_start" },
      { text: "Ask one more thing: what happens if you fail?", goto: "oasis_keeper_fail" }
    ]
  },

  oasis_keeper_fail: {
    scene: "oasis",
    text:
      "'If you fail?' The keeper's hands stop winding. 'The flame stays buried. The pour continues. The world grows colder, and the desert keeps your story — it always keeps the stories of those who almost.'\n\n" +
      "She resumes winding. 'But you won't fail. You've paid the shrine, drunk the warm water, and carried the keeper's net. The desert does not like failures. They're bad for the score.'\n\n" +
      "It is, you realize, the closest thing to encouragement the desert offers. Take it.",
    choices: [
      { text: "Head for the ruins. The desert is watching. Don't disappoint the score.", goto: "ruins_start" },
      { text: "Drink from the pool one last time. For luck. For the story.", goto: "oasis_drink_top" }
    ]
  },

  oasis_deep: {
    scene: "oasis",
    text:
      "The terraces go down, down, down — seven pools, each colder and darker than the last, and by the seventh the water is black and the air is cold enough to see your breath.\n\n" +
      "Something glints at the bottom: a crown, gold, sun-shaped, resting on a stone pedestal like it's waiting for a head. The keeper's voice drifts up from somewhere: 'THE DEEP POOL KEEPS THE DEEPEST SCORE.'\n\n" +
      "The crown is beautiful. The crown is also the kind of thing that gets kings killed — twice.",
    choices: [
      { text: "Take the crown. Gold is gold, and dead kings don't spend it.", goto: "oasis_crown_take" },
      { text: "Leave it. Crowns in deep pools are traps. This is definitely a trap.", goto: "oasis_crown_leave" },
      { text: "Ring the sand bell at the pool's edge. See what answers. The camel said bells sing back.", requires: { flag: "desert_bell" }, goto: "oasis_crown_bell" }
    ]
  },

  oasis_crown_take: {
    scene: "oasis",
    text:
      "The crown is heavier than it looks — not physically, but in the way that regrets are heavy. As your fingers close around it, the seventh pool goes still, and a voice from the water says, very quietly: 'Score adjusted.'\n\n" +
      "You climb out with the crown under your arm. The keeper watches you pass and says nothing, which is worse than if she had.\n\n" +
      "The crown is gold. The crown is sun-shaped. The crown, you suspect, is going to be a problem.",
    gives: ["sun_crown"],
    setFlag: "oasis_crown_taken",
    choices: [
      { text: "Head for the ruins. The crown can wait. The door can't.", goto: "ruins_start" },
      { text: "Put the crown on. Just to see. Just once.", goto: "oasis_crown_wear" }
    ]
  },

  oasis_crown_wear: {
    scene: "oasis",
    text:
      "The crown settles onto your head like it was measured for you, which — you realize with a chill — it probably was.\n\n" +
      "For a heartbeat, you see the desert as the king saw it: vast, golden, yours. Then the vision flips, and you see it as the pool sees it: a grave, with you in it, already.\n\n" +
      "The crown comes off easier than it went on. The keeper is standing behind you. 'Now you know,' she says. 'The king wore it too. It does not fit the living. Go. Before it asks to be worn again.'",
    setFlag: "oasis_crown_seen",
    choices: [
      { text: "Leave the crown in the pool. Some gold is better left as score.", takes: ["sun_crown"], goto: "oasis_crown_return" },
      { text: "Keep the crown, wrapped. Someone in the Capital might pay for it. Or fear it.", goto: "ruins_start" }
    ]
  },

  oasis_crown_return: {
    scene: "oasis",
    text:
      "You carry the crown back down the terraces and set it on the pedestal in the black water. The pool accepts it. The seventh terrace sighs, and the air warms by one degree, and the keeper nods — once, barely.\n\n" +
      "'The pool keeps its score,' she says. 'And you, traveller, are in the black. That's not a debt. It's a credit.'\n\n" +
      "She presses a small clay vial into your hand. 'Warmth, bottled. One drink. Make it count in the Capital.'",
    gives: ["pool_vial"],
    setFlag: "oasis_blessing",
    choices: [
      { text: "Head for the ruins. The flame, the door, the king.", goto: "ruins_start" },
      { text: "Visit the shrine first. You're here, you might as well be holy.", goto: "oasis_shrine" }
    ]
  },

  oasis_crown_leave: {
    scene: "oasis",
    text:
      "You leave the crown. The pool, for its part, seems almost relieved — the water ripples once, then stills, and the cold retreats a degree like a held breath released.\n\n" +
      "The keeper, somewhere above, calls down: 'WISE. The crown is the king's regret. Regrets are heavy, and the deep pool is for light things. Mostly regrets.'\n\n" +
      "You climb back toward the light, and the terraces feel less like a staircase and more like a staircase you've been trusted to ignore.",
    setFlag: "oasis_crown_left",
    choices: [
      { text: "Head for the ruins. The door is east, the flame is below, the king is patient.", goto: "ruins_start" },
      { text: "Visit the shrine first. The keeper trusts you. The stones might too.", goto: "oasis_shrine" }
    ]
  },

  oasis_crown_bell: {
    scene: "oasis",
    text:
      "The bell rings over the black water, and the pool answers — not with a splash, but with a voice: the king's, dry and ancient and suddenly very tired. 'Someone remembers the bell. Someone remembers me.'\n\n" +
      "The crown rises from the pedestal, hovering, turning slowly. 'Take it or leave it. I no longer care. I wore it for a thousand years and it fit me like a grave. You are either braver orfoolisher than I was.'\n\n" +
      "The bell falls silent. The crown waits. The pool keeps score.",
    choices: [
      { text: "Take the crown. The king doesn't care. You should. Gold is gold.", gives: ["sun_crown"], setFlag: "oasis_crown_taken", goto: "oasis_crown_take" },
      { text: "Leave it. 'I'm here for the flame, not the regret.' Ring the bell again: 'Keep your crown. Your flame is below the door.'", setFlag: "oasis_crown_left", goto: "oasis_crown_leave" },
      { text: "Ask the king what the flame is. He guarded it. He should know.", goto: "oasis_crown_king_lore" }
    ]
  },

  oasis_crown_king_lore: {
    scene: "oasis",
    text:
      "The crown turns slower. 'The flame,' it says, 'is the Ember's twin. A spark the Capital stole, and the desert swallowed to hide it. My court could not drink it — too wild, too old — so I buried it under the door and forgot my own greed.'\n\n" +
      "'It is the only flame that can rekindle the Ember without consuming the cup. Break the pour with it, and the land stops bleeding warmth into my afterlife.'\n\n" +
      "The crown sinks back onto its pedestal. 'Go. End my reign. And when you stand in the throne room, remember: even dead kings are tired of ruling.'",
    setFlag: ["oasis_flame_known", "oasis_king_blessing"],
    choices: [
      { text: "Head for the ruins. The king has given up. Time to finish his reign.", goto: "ruins_start" },
      { text: "Leave the crown. The king's regret is not yours to carry.", takes: ["sun_crown"], goto: "oasis_crown_return" }
    ]
  },

  // ---------- RUINS ----------
  ruins_start: {
    scene: "ruins",
    text:
      "The ruins are not ruined so much as retired. Black stone columns stand in a grid that outlived its empire, and at the far end, a door — bronze, tall, shaped like a flame that refuses to burn.\n\n" +
      "The sand around the door is swept clean. Someone tends this place. Someone, or something, that wants the door kept shut.\n\n" +
      "Between you and the door: a valley of bone-sand, and in it, a shadow that moves like a wave. The sandwyrm. It has not noticed you. Yet.",
    choices: [
      { text: "Walk the ridge, loud and proud. Let it hear you coming.", goto: "ruins_wyrm_walk" },
      { text: "Cast the sand net over the sand. Catch the song before it catches you.", requires: { item: "sand_net" }, goto: "ruins_wyrm_net" },
      { text: "Ring the sand bell. The camel said the wyrm fears bells. Test it.", requires: { flag: "desert_bell" }, goto: "ruins_wyrm_bell" },
      { text: "Circle wide around the valley. The long way is the alive way.", goto: "ruins_wyrm_long" }
    ]
  },

  ruins_wyrm_walk: {
    scene: "ruins",
    text:
      "You walk the ridge, and the ridge walks you right into the wyrm's territory, and the wyrm — a sandwyrm the length of a caravan, scales like hammered bronze — rises out of the bone-sand with a shriek that rattles your teeth.\n\n" +
      "It sings. The song is not sound; it's a hole in your chest where your courage used to be. The sand around you begins to move, and not because of the wind.\n\n" +
      "This is the fight the camel warned you about. This is the song the net was for. But you didn't bring the net. You brought audacity.",
    choices: [
      { text: "Fight the wyrm. Singing or not, it's sand. Sand is beatable.", fight: { enemy: "sandwyrm", win: "ruins_wyrm_win", lose: "ruins_wyrm_lose" } },
      { text: "Cover your ears and charge. If you can't beat the song, out-muscle it.", fight: { enemy: "sandwyrm", win: "ruins_wyrm_win", lose: "ruins_wyrm_lose" } },
      { text: "Plug your ears with sand. It's dumb, but it might work.", hp: -4, goto: "ruins_wyrm_deaf" }
    ]
  },

  ruins_wyrm_net: {
    scene: "ruins",
    text:
      "You cast the net over the singing sand, and the song — which is not sound but a hole in the chest — tangles in the threads and stops.\n\n" +
      "The sandwyrm thrashes, bronze scales flashing, and the net holds. The keeper said the net catches the song. The keeper was right, and the keeper is always right, and you are very glad someone in this desert is.\n\n" +
      "The wyrm, muffled and furious, sinks back into the bone-sand. The path to the door is open. The net, you notice, is beginning to fray.",
    setFlag: "desert_wyrm_calm",
    choices: [
      { text: "Keep the frayed net. It still works. Walk to the door.", goto: "ruins_door" },
      { text: "Leave the net with the wyrm. It earned its freedom. Walk to the door.", takes: ["sand_net"], goto: "ruins_door" }
    ]
  },

  ruins_wyrm_bell: {
    scene: "ruins",
    text:
      "The bell rings, and the wyrm's song stutters — not stops, but stutters, like a choir losing its place — and the sandwyrm rises half-out of the sand, disoriented, singing off-key.\n\n" +
      "It looks at you. You look at it. The song falters again, and this time the wyrm sinks back, muttering something that might be 'rude' or might be 'finally'.\n\n" +
      "The camel said bells sing back. The camel was right, and the camel is a camel, and you are walking toward a door with a bell in your pocket and a wyrm that owes you a favour.",
    setFlag: "desert_wyrm_calm",
    choices: [
      { text: "Walk to the door. The wyrm is busy being embarrassed.", goto: "ruins_door" },
      { text: "Ring the bell again, louder. See if the ruins themselves answer.", goto: "ruins_bell_echo" }
    ]
  },

  ruins_bell_echo: {
    scene: "ruins",
    text:
      "The bell rings, and the ruins answer — not with sound, but with light. The inverted flames carved into every column glow briefly, amber, and point — all of them, together — toward the door.\n\n" +
      "The door, as if it heard, swings open a hand's width. Enough to see inside: a stair, down, warm air rising, and the smell of old fire.\n\n" +
      "The bell falls silent. The camel, somewhere, is probably smug. You walk toward the open door.",
    setFlag: "desert_door_opened",
    choices: [
      { text: "Enter the ruins. The door is open. The flame is below.", goto: "ruins_door" },
      { text: "Ring the bell one last time. For luck. For the story. For the keeper.", goto: "ruins_door" }
    ]
  },

  ruins_wyrm_long: {
    scene: "ruins",
    text:
      "The long way around is slower, drier, and considerably less loud, and the wyrm does not notice you — or pretends not to, which in the desert is the same thing.\n\n" +
      "You reach the door's valley at the hour when the light goes long and amber, and the door — bronze, flame-shaped — stands exactly where the map said it would.\n\n" +
      "It is closed. It is also, you notice, not locked. It is waiting. The desert, it seems, wants you to open it.",
    choices: [
      { text: "Push the door. It's waiting. You're waiting. This is ridiculous.", goto: "ruins_door" },
      { text: "Circle the door first. Doors this old have hinges worth understanding.", goto: "ruins_door_circle" }
    ]
  },

  ruins_wyrm_deaf: {
    scene: "ruins",
    text:
      "You plug your ears with sand. It is the dumbest thing you have ever done, and it works — the song hits sand instead of eardrums, and the wyrm, confused by its own echo, circles wide.\n\n" +
      "You walk toward the door with sand in your ears, nose, and boots, and the wyrm sings at your back until you're out of its valley.\n\n" +
      "The door is ahead. Your ears will ring for a week. Worth it.",
    setFlag: "desert_wyrm_calm",
    choices: [
      { text: "Enter the ruins. Ears full of sand, heart full of audacity.", goto: "ruins_door" },
      { text: "Stop. Dig the sand out of your ears first. Dignity, slowly.", goto: "ruins_door" }
    ]
  },

  ruins_wyrm_win: {
    scene: "ruins",
    text:
      "The wyrm goes down in a heap of bronze and bone-sand, its song cutting off mid-note like a choir dismissed early. The sand around you stills.\n\n" +
      "In its maw, caught between teeth: a key. Bronze, flame-shaped, warm to the touch. The camel's bell, you realize, was the wyrm's mother's. The wyrm was singing a lullaby. You interrupted it.\n\n" +
      "The key is the door's. The door is the flame's. The flame is the world's. Time to stop being late.",
    setFlag: "desert_key_found",
    gives: ["flame_key"],
    choices: [
      { text: "Take the key and walk to the door. No more detours.", goto: "ruins_door" },
      { text: "Bury the wyrm properly. It deserved better than sand.", goto: "ruins_wyrm_bury" }
    ]
  },

  ruins_wyrm_bury: {
    scene: "ruins",
    text:
      "You dig until your hands are blistered and the sun is low, and you lay the sandwyrm in the bone-sand it called home, and you ring the bell once — softly, for mourning.\n\n" +
      "The sand accepts it. The desert, for once, is quiet in the good way. When you finish, a single bronze scale glints where the wyrm's heart was. You take it. It's not much. It's exactly enough.\n\n" +
      "The walk to the door is quiet, and the quiet is the good kind.",
    gives: ["wyrm_scale"],
    setFlag: "desert_wyrm_buried",
    choices: [
      { text: "Head to the door. The wyrm is at rest. The flame is waiting.", goto: "ruins_door" },
      { text: "Rest a moment. The desert is quiet. The walk ahead is long.", goto: "ruins_door" }
    ]
  },

  ruins_wyrm_lose: {
    scene: "ruins",
    text:
      "The wyrm's tail sweeps you off your feet and into the bone-sand, and the song fills your chest until you can't remember your own name —\n\n" +
      "— and then it stops. The wyrm stands over you, singing the last note, and does not strike. It watches you watch it. Then it turns and sinks back into the sand, and you are left with a broken rib and a strange sense of being pardoned.\n\n" +
      "You drag yourself toward the door. The desert, it seems, has decided you're not worth the meal. Yet.",
    hp: -10,
    choices: [
      { text: "Limp to the door. The flame is worth the pain.", goto: "ruins_door" },
      { text: "Rest a moment. The sand is remarkably soft. The wind is remarkably quiet.", goto: "ruins_door" }
    ]
  },

  ruins_door: {
    scene: "ruins",
    text:
      "The door. Bronze, flame-shaped, and — you've circled it, pushed it, bell-rang at it — resolutely shut. Carved into its face, in the same possessive hand as the mural: 'THE CUP MUST NOT LEAK. — A.'\n\n" +
      "Beneath the carving, a keyhole shaped like an inverted flame. And beside it, worn nearly smooth by a thousand years of thumbs: a handprint, pressing inward, as if the king himself once leaned against this door and wished he hadn't.\n\n" +
      "The desert is watching. The door is waiting. The flame is below.",
    choices: [
      { text: "Use the flame key. The camel, the mural, the wyrm — they all pointed here.", requires: { item: "flame_key" }, takes: ["flame_key"], goto: "ruins_crypt" },
      { text: "Use the priest's token. The keeper said it opens one door, once.", requires: { item: "priest_token" }, takes: ["priest_token"], goto: "ruins_crypt" },
      { text: "Push with everything you have. Bronze is old. Old things tire.", goto: "ruins_door_push" },
      { text: "Read the mural's warning aloud. 'The cup must not leak.' See if the door agrees.", requires: { flag: "desert_mural" }, goto: "ruins_door_speak" }
    ]
  },

  ruins_door_push: {
    scene: "ruins",
    text:
      "You push. The door does not move. You push harder. The door, which has stood for a thousand years and ignored kings, remains unimpressed.\n\n" +
      "Then — a click. Not from the door. From the keyhole. Something inside the mechanism has shifted, and the door swings open a hand's width, exhaling warm air that smells of old fire.\n\n" +
      "It was never locked. It was waiting to be asked. You asked with your shoulder, which is not the polite way, but it worked.",
    setFlag: "desert_door_opened",
    choices: [
      { text: "Enter the crypt. The flame is below, and the king is patient.", goto: "ruins_crypt" },
      { text: "Step back. The door opened itself. That's either a good omen or a very old trap.", goto: "ruins_crypt" }
    ]
  },

  ruins_door_speak: {
    scene: "ruins",
    text:
      "You read the warning aloud: 'The cup must not leak.' The door — the bronze, the flame-shaped, the thousand-year-old door — swings open without being touched.\n\n" +
      "Warm air rolls out, smelling of old fire and older stone. From below, a voice: dry, ancient, tired. 'Someone read. Someone remembers. Enter, traveller, and end my reign. I am so tired of ruling.'\n\n" +
      "The door holds open. The desert, it seems, has a sense of theatre. You walk in.",
    setFlag: ["desert_door_opened", "desert_king_spoke"],
    choices: [
      { text: "Enter the crypt. The king is waiting. So is the flame.", goto: "ruins_crypt" },
      { text: "Step back. The door opened itself. That's either a good omen or a very old trap.", goto: "ruins_door_circle" }
    ]
  },

  ruins_door_circle: {
    scene: "ruins",
    text:
      "You circle the door. The hinges are on the inside — of course they are — and the keyhole is shaped like an inverted flame, and the handprint beside it is worn smooth by a thousand years of thumbs.\n\n" +
      "The king leaned here. The king waited. The king, you suspect, wanted to be found.\n\n" +
      "The door is shut. The keyhole is waiting. The desert is watching. Time to decide how you open it.",
    choices: [
      { text: "Use the flame key. It fits the keyhole's shape. Everything points here.", requires: { item: "flame_key" }, takes: ["flame_key"], goto: "ruins_crypt" },
      { text: "Use the priest's token. The keeper said one door, once. This is the door.", requires: { item: "priest_token" }, takes: ["priest_token"], goto: "ruins_crypt" },
      { text: "Push. Bronze is old. Old things tire.", goto: "ruins_door_push" }
    ]
  },

  ruins_crypt: {
    scene: "ruins",
    text:
      "The stair goes down, down, down, and opens into a crypt that is not dark — it is warm, amber-lit, and smells of a fire that has been burning for a thousand years without fuel.\n\n" +
      "At the centre, on a pedestal of black stone, a flame. Not a torch, not a candle — a flame, wild and old, the colour of sunrise, and it is the Ember's twin. You can feel it in your chest, in your teeth, in the part of you that remembers summer.\n\n" +
      "Before it stands a figure in gold: the pharaoh, the last priest, the dead king of the desert. He is not tall. He is not frightening. He is, above all, tired.",
    choices: [
      { text: "'You're the last priest. The flame is yours. I'm here to take it back to the Capital.'", goto: "ruins_pharaoh_talk" },
      { text: "Grab the flame and run. Fast feet, long legs, old desert trick.", fight: { enemy: "pharaoh", win: "ruins_pharaoh_win", lose: "ruins_pharaoh_lose" } },
      { text: "Offer the sun crown. The king's regret, returned. Maybe he'll stand aside.", requires: { item: "sun_crown" }, takes: ["sun_crown"], goto: "ruins_pharaoh_crown" },
      { text: "Read the mural's words again. 'The cup must not leak.' See if the priest remembers his ritual.", requires: { flag: "desert_mural" }, goto: "ruins_pharaoh_ritual" }
    ]
  },

  ruins_pharaoh_talk: {
    scene: "ruins",
    text:
      "The pharaoh looks at you with eyes like two cold coins — the same look Grimma Maren has, and you wonder if the dead all share a face.\n\n" +
      "'Take it back,' he says. 'I guarded it for a thousand years and I loved it, and loving it is why I could not let it go. The court stole the Ember. I hid the twin. And then I hid here, and forgot how to stop guarding.'\n\n" +
      "He steps aside. 'Take it. Rekindle the cup. And when the warmth returns — remember a priest who finally put down his flame.'",
    setFlag: "desert_pharaoh_spared",
    choices: [
      { text: "Take the flame. The priest has let go. You hold on for the world.", goto: "ruins_flame_take" },
      { text: "'Come with me. The Capital owes you an apology.'", goto: "ruins_pharaoh_come" }
    ]
  },

  ruins_pharaoh_come: {
    scene: "ruins",
    text:
      "The pharaoh blinks — a dry, papery sound, like parchment folding. 'Come with you. Into the Capital. Where I reigned, where I died, where I forgot how to stop.'\n\n" +
      "He is quiet for a long moment. Then: 'Very well. A priest's last duty is to carry the flame home. Walk with me, traveller, and tell the court their king is tired of ruling.'\n\n" +
      "He settles his shoulders like a man setting down a weight he's carried for a thousand years. The crypt feels warmer. The flame pulses, once, in recognition.",
    setFlag: "desert_pharaoh_ally",
    choices: [
      { text: "Take the flame. Walk together toward the Capital.", goto: "ruins_flame_take" },
      { text: "Ask the priest about the Capital's weakness. Knowledge before war.", goto: "ruins_pharaoh_ritual" }
    ]
  },

  ruins_pharaoh_crown: {
    scene: "ruins",
    text:
      "You hold out the sun crown. The pharaoh looks at it — looks at you — and for a moment the amber light in the crypt flickers, like a memory catching.\n\n" +
      "'My crown,' he says. 'I lost it to the deep pool. I thought the pool had stolen it. No — the pool was keeping it for me. For the one who would return it.'\n\n" +
      "He takes the crown, sets it on the pedestal beside the flame, and steps aside. 'Take the flame. Leave the crown. I am done with gold. I am done with ruling. I am, finally, done.'",
    setFlag: ["desert_pharaoh_spared", "desert_crown_returned"],
    choices: [
      { text: "Take the flame. The priest is at rest. The world needs the warmth.", goto: "ruins_flame_take" },
      { text: "Ask the priest to come with you. The Capital owes him an apology.", goto: "ruins_pharaoh_come" }
    ]
  },

  ruins_pharaoh_ritual: {
    scene: "ruins",
    text:
      "You read the words: 'The cup must not leak.' The pharaoh flinches — a dry, papery sound — and then laughs, a sound like sand running out of an hourglass.\n\n" +
      "'Ritual,' he says. 'Yes. The ritual. The flame may only be taken by one who reads the warning and understands it. The cup must not leak — and I was the leak. I was the priest who could not let go.'\n\n" +
      "He kneels, opens the pedestal with his hands, and offers the flame to you. 'Take it. The ritual is complete. My reign ends with a reader, not a conqueror.'",
    setFlag: ["desert_pharaoh_spared", "desert_ritual_done"],
    choices: [
      { text: "Take the flame. The ritual is done. The priest is free.", goto: "ruins_flame_take" },
      { text: "Ask the priest to come with you. A reader's reward is a companion.", goto: "ruins_pharaoh_come" }
    ]
  },

  ruins_pharaoh_win: {
    scene: "ruins",
    text:
      "The pharaoh is old, and tired, and a thousand years of guarding has made him slow. Your blow lands, and he staggers, and the amber light in the crypt dims like a candle in a draft.\n\n" +
      "'Well struck,' he says, and it sounds like relief. 'The flame is yours. Take it. End my reign. And when the warmth returns — remember a priest who finally put down his flame.'\n\n" +
      "He sinks to the pedestal's foot, and the flame pulses once, in recognition, and waits in your open hands.",
    setFlag: "desert_pharaoh_felled",
    choices: [
      { text: "Take the flame. The priest has fallen. The world needs the warmth.", goto: "ruins_flame_take" },
      { text: "Bury the priest properly. Even dead kings deserve rest.", goto: "ruins_wyrm_bury" }
    ]
  },

  ruins_pharaoh_lose: {
    scene: "ruins",
    text:
      "The pharaoh's staff sweeps you off your feet and into the pedestal, and the amber light closes over you like a warm tide —\n\n" +
      "— and then it stops. The pharaoh stands over you, staff raised, and does not strike. He watches you watch him. Then he turns, and the crypt grows cold, and you are left with a broken rib and a strange sense of being pardoned.\n\n" +
      "You drag yourself toward the stair. The desert, it seems, has decided you're not worth the flame. Yet.",
    hp: -10,
    choices: [
      { text: "Limp out. The flame can wait. You can't — not like this.", goto: "crossroads" },
      { text: "Push on. Pride is a painkiller. The flame is worth it.", goto: "ruins_crypt" },
      { text: "Stay. The sand is soft, the amber light is warm, and you are tired.", goto: "desert_ending_sands" }
    ]
  },

  ruins_flame_take: {
    scene: "ruins",
    text:
      "You lift the flame. It is warm — not hot, but warm, like it's been waiting in sunlight for a thousand years and enjoyed it — and it settles into your hands like it was measured for you.\n\n" +
      "The crypt sighs. The amber light fades. The pharaoh, somewhere behind you, says one word — 'thank' or 'finally' or 'go' — and then the crypt is just a crypt again.\n\n" +
      "The flame is the Ember's twin. The Capital is the leak. The world is the cup. And you are, apparently, the one holding the warmth.",
    setFlag: ["desert_flame_found", "desert_seal"],
    gives: ["ember_twin"],
    choices: [
      { text: "Climb out. The Crossroads awaits, and the gate road is closer now.", goto: "desert_ending_flame" },
      { text: "Rest a night in the crypt. Listen to the flame. Give it a name.", goto: "desert_ending_flame" }
    ]
  },

  // ---------- DESERT ENDINGS ----------
  desert_ending_flame: {
    scene: "ending_good",
    text:
      "You walk out of the ruins with the Ember's twin in your hands, and the desert parts for you like a curtain, and the camel — somewhere, chewing — pauses mid-chew and nods.\n\n" +
      "The flame is warm. The world is a little warmer. The gate road to the Capital is a little less frozen, and the seal on your hand — the desert's mark, the priest's blessing — itches like a promise.\n\n" +
      "The Ember is still stolen. The Capital is still drinking. But today, the desert is yours, and that's a place to start.",
    ending: { id: "ending_desert_flame", title: "The Desert's Flame", kind: "good" },
    choices: []
  },

  desert_ending_sands: {
    scene: "ending_bad",
    text:
      "The sand takes you. Not quickly — the desert is never quick — but surely, like a debt being paid in grains.\n\n" +
      "You sit down for a moment. The sand is remarkably soft. The wind is remarkably quiet. Somewhere, the camel is remarkably right about camels being cowards.\n\n" +
      "Emberfall grows colder. The flame stays in the crypt. The priest rules alone, and the world outside freezes, and the desert keeps your story — it always keeps the stories of those who almost.",
    ending: { id: "ending_desert_sands", title: "The Desert Keeps Score", kind: "bad" },
    choices: []
  },

  // ---------- EXTRA BRANCHES & ENDING HOOKS ----------
  desert_scorpion_win: {
    scene: "desert",
    text:
      "The scorpion goes down in a spray of sand and indignation, its tail curling one last time in what might be surprise or might be a very arachnid middle finger.\n\n" +
      "In its carapace, caught in the chitin: a stinger, perfect, and a scrap of cloth printed with a map of the ruins. It was carrying them. For someone. Or for you — the desert's gifts are never clearly addressed.\n\n" +
      "You pocket both. The valley is quiet now, and the bone-sand is just sand again.",
    gives: ["scorpion_stinger", "ruins_map"],
    setFlag: "desert_scorpion_bowed",
    choices: [
      { text: "Head for the ruins, map in hand.", goto: "ruins_start" },
      { text: "Detour to the oasis first. You've earned water.", goto: "oasis_start" }
    ]
  },

  desert_scorpion_lose: {
    scene: "desert",
    text:
      "The stinger finds the gap between your armour and your opinion of it. Poison floods your arm like a bad investment, and you go down in the bone-sand watching the tail arc down —\n\n" +
      "— and stop. The scorpion stands over you, tail high, and does not strike. It watches you watch it. Then it turns and skitters away, and you are left with a burning arm and a strange sense of being pardoned.\n\n" +
      "You drag yourself toward the caravan tracks. The desert, it seems, has decided you're not worth the meal. Yet.",
    hp: -8,
    choices: [
      { text: "Limp to the oasis. Water, shade, and maybe an antidote.", goto: "oasis_start" },
      { text: "Push on to the ruins. Pride is a painkiller.", goto: "ruins_start" }
    ]
  },

  desert_map_path: {
    scene: "desert",
    text:
      "The ancient map unrolls in your hands, and the desert — for once — matches it. A line of blue ink threads the bone-sand valley where no water shows, ending at a mark the map labels 'THE DROWNED STAIR'.\n\n" +
      "You follow it. The sand gives way to stone, stone to a staircase spiraling down into cool dark, and the scorpion's valley is left above, confused and legless of problem.\n\n" +
      "At the bottom: a door. Bronze, old, and shaped like a flame that refuses to burn.",
    setFlag: "desert_stair_found",
    choices: [
      { text: "Enter the drowned stair. The map said secret paths. This is one.", goto: "ruins_start" },
      { text: "Go back up and find the ruins the long way. Doors are better with context.", goto: "ruins_start" }
    ]
  },

  desert_well_drink: {
    scene: "desert",
    text:
      "The water is cold and tastes of stone and stars, and as you drink, the coin in the bucket glows briefly — then sinks, and the well sighs like it's been waiting centuries for a fare.\n\n" +
      "A voice from the dark, dry as sand: 'Toll accepted. Traveller, the ruins to the east hold a door. The door holds a king. The king holds a key — and the key holds a flame that should not be lost.'\n\n" +
      "The bucket is empty now. The well is just a well again. But the words hang in the heat like smoke.",
    setFlag: "desert_well_voice",
    gives: ["healing_potion"],
    choices: [
      { text: "Head for the ruins. The king, the door, the key. Got it.", goto: "ruins_start" },
      { text: "Head for the oasis first. The voice said 'traveller', not 'fool'. But close.", goto: "oasis_start" }
    ]
  },

  desert_well_memory: {
    scene: "desert",
    text:
      "You kneel, press your hand to the cold water, and think hard about the part where you were scared — the whole of it, the village square, the empty pedestal, the long road out.\n\n" +
      "The water ripples. The fear lifts out of you like steam, and the well drinks it, and for a moment the bucket is full of something that is not quite water.\n\n" +
      "'A fair trade,' says the voice, satisfied. 'Fear is currency here. Go — the ruins will be less scary without it.'",
    setFlag: "desert_fear_paid",
    hp: 4,
    choices: [
      { text: "Head for the ruins, lighter and less scared. Weird.", goto: "ruins_start" },
      { text: "Head for the oasis. You've paid the well. Now pay your respects to water.", goto: "oasis_start" }
    ]
  },

  // ---------- DESERT ENDING HOOKS ----------
  desert_ending_sands: {
    scene: "ending_bad",
    text:
      "The sand takes you. Not quickly — the desert is never quick — but surely, like a debt being paid in grains.\n\n" +
      "You sit down for a moment. The sand is remarkably soft. The wind is remarkably quiet. Somewhere, the camel is remarkably right about camels being cowards.\n\n" +
      "Emberfall grows colder. The flame stays in the crypt. The priest rules alone, and the world outside freezes, and the desert keeps your story — it always keeps the stories of those who almost.",
    ending: { id: "ending_desert_sands", title: "The Desert Keeps Score", kind: "bad" },
    choices: []
  },

  desert_ending_flame: {
    scene: "ending_good",
    text:
      "You walk out of the ruins with the Ember's twin in your hands, and the desert parts for you like a curtain, and the camel — somewhere, chewing — pauses mid-chew and nods.\n\n" +
      "The flame is warm. The world is a little warmer. The gate road to the Capital is a little less frozen, and the seal on your hand — the desert's mark, the priest's blessing — itches like a promise.\n\n" +
      "The Ember is still stolen. The Capital is still drinking. But today, the desert is yours, and that's a place to start.",
    ending: { id: "ending_desert_flame", title: "The Desert's Flame", kind: "good" },
    choices: []
  }
});