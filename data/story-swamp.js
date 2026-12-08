// Emberfall — story: swamp region
// Scenes: swamp, cave, night, ending_good, ending_bad
// 26 nodes, 3+ branches, fights: spider, serpent, witch, bogmaw (boss)
window.STORY = window.STORY || { start: "intro", nodes: {} };
var STORY_NODES = window.STORY.nodes;
Object.assign(STORY_NODES, {

  swamp_start: {
    scene: "swamp",
    text:
      "The southern road ends at a boardwalk that disappears into green glow. The swamp doesn't reflect the sky — it reflects something else, something slower and older, and the mist between the trees moves against the wind.\n\n" +
      "A signpost, half-sunk, reads: 'MIRE AHEAD. MIND THE MIST. MIND THE WITCH. ESPECIALLY THE WITCH.' Someone has added, in a different hand: 'SHE BITES.'\n\n" +
      "The boardwalk splits: left toward a cluster of lights that blink like eyes, right toward a hut on stilts with a cauldron you can hear bubbling from a mile away.",
    choices: [
      { text: "Left, toward the blinking lights. They're probably fireflies. Probably.", goto: "swamp_lights" },
      { text: "Right, to the witch's hut. The sign says mind her. You'll mind her. From a distance.", goto: "swamp_hut" },
      { text: "Follow the boardwalk straight into the mires. Bold. Wet. Bold.", goto: "swamp_mires" },
      { text: "The swamp is glowing at you funny. Back to the Crossroads.", goto: "crossroads" }
    ]
  },

  swamp_lights: {
    scene: "swamp",
    text:
      "The lights are moths — huge, pale, drifting between the black trees like lanterns that forgot to be electric. They gather around you as you walk, curious, testing the air, and where they pass, the mist thins.\n\n" +
      "One lands on your hand. It weighs nothing and burns gently, like a coal that decided to be friendly. The others follow, and soon a path of moths lights the boardwalk ahead.\n\n" +
      "Ahead: a sunken shrine, half-swallowed by roots, and beyond it, the glade where the mist is thickest.",
    setFlag: "swamp_light",
    choices: [
      { text: "Follow the moths to the shrine.", goto: "swamp_shrine" },
      { text: "Let the moths lead you through the glade. They know the way.", goto: "swamp_glade" },
      { text: "Shoo the moths. Glowing bugs are how stories turn into warnings.", goto: "swamp_mires" }
    ]
  },

  swamp_hut: {
    scene: "swamp",
    text:
      "The hut on stilts is older than the swamp around it, which is saying something. The cauldron bubbles. The door is open. A voice calls from inside: 'Come in, capital-bound. I've got the kettle on and the verdicts boiling.'\n\n" +
      "The witch is small, sharp-featured, and wearing a hat that has definitely achieved sentience. She stirs the cauldron without looking up.\n\n" +
      "'Sit. Drink. I'll tell you what's in the water, what's in the mist, and what's in the Capital — for a price. The price is a story. A true one. Yours.'",
    choices: [
      { text: "Tell her a true story. You have exactly one, and it's embarrassing.", goto: "swamp_witch_tale" },
      { text: "'No deals with hags.' Leave.", goto: "swamp_mires" },
      { text: "Offer a trade instead: a story AND a service.", goto: "swamp_witch_trade" }
    ]
  },

  swamp_witch_tale: {
    scene: "swamp",
    text:
      "You tell her about the village — the empty pedestal, Grimma's soup, the cat that talks. She listens the way a cauldron listens: quietly, and then all at once.\n\n" +
      "'Honest,' she says. 'Rare. The price is paid.' She dips a ladle, and the soup inside is the colour of the Ember itself. 'Drink. It's not the Ember. It's the recipe for it. Warmth you can carry. The Capital won't know what hit it.'\n\n" +
      "The soup is the best thing you've ever tasted. The second best thing is the broom she hands you after.",
    setFlag: "witch_spared",
    gives: ["witch_broom", "healing_potion"],
    choices: [
      { text: "Ask about the Bogmaw before leaving.", goto: "swamp_witch_lore" },
      { text: "Thank her and take the boardwalk to the glade.", goto: "swamp_glade" }
    ]
  },

  swamp_witch_trade: {
    scene: "swamp",
    text:
      "The witch raises an eyebrow. 'A service? How transactional. Fine: a story, AND you do one thing for me. Small thing. You'll know it when you see it.'\n\n" +
      "You tell your story. She listens, ladles, and hands you soup that tastes like the Ember's idea of a joke. 'Done. The thing you'll do? You'll know. When the time comes, don't overthink it. Overthinking is how hags win.'\n\n" +
      "She presses a broom into your hands — 'for the road, it flies straight' — and a potion. 'For the bites. There will be bites.'",
    setFlag: "witch_spared",
    gives: ["witch_broom", "healing_potion"],
    choices: [
      { text: "Ask what the 'thing' is.", goto: "swamp_witch_vague" },
      { text: "Take the broom and head for the glade.", goto: "swamp_glade" }
    ]
  },

  swamp_witch_vague: {
    scene: "swamp",
    text:
      "'You'll know,' she says, for the third time, which is apparently her entire personality. 'When the bog opens, and the water stands up, and the thing in the deep wants a bargain — you'll know. And you'll do the small thing. That's all. That's the whole prophecy.'\n\n" +
      "She shooes you out the door with the broom and a smile that says she's already forgotten the conversation, which is either mercy or a very long game.\n\n" +
      "The boardwalk creaks behind you. The mist ahead glows a little less than it did. The moths, if you have them, approve.",
    choices: [
      { text: "Head for the glade. The 'small thing' can wait.", goto: "swamp_glade" },
      { text: "Ask about the Bogmaw on the way out.", goto: "swamp_witch_lore" }
    ]
  },

  swamp_witch_lore: {
    scene: "swamp",
    text:
      "'The Bogmaw?' The witch's smile goes thin. 'That's not a bog beast. That's a symptom. Something in the Capital reached into the water and pulled something up — grew it, maybe. It's the swamp's fever, and the fever's getting worse.'\n\n" +
      "She stirs the cauldron. 'Kill it, and the swamp cools. Spare it — and I mean genuinely spare it, not the clever kind — and it becomes a guardian instead of a growth. The bog remembers both. Choose like someone who wants to keep their memory.'\n\n" +
      "The cauldron bubbles. It sounds like it's laughing.",
    setFlag: "lore_bogmaw",
    choices: [
      { text: "Head for the glade. Time to meet the fever.", goto: "swamp_glade" },
      { text: "Ask where the Bogmaw lairs.", goto: "swamp_deep" }
    ]
  },

  swamp_shrine: {
    scene: "swamp",
    text:
      "The shrine is a ring of stones sunk to their shoulders in black water, and the moths settle on them one by one until the whole thing is a crown of pale light.\n\n" +
      "In the centre, on a pedestal that was never meant to be wet, sits a spring — not water, exactly, but the idea of water, moonlit and cool. The carved word on the stone is the same one you saw in the deep forest. 'Drink.'\n\n" +
      "The moths watch. The mist waits. The swamp, for once, is quiet.",
    choices: [
      { text: "Drink. The moths approved. The word says drink. Drink.", setFlag: "moonstone_drunk", gives: ["moonstone"], goto: "swamp_shrine_drink" },
      { text: "Fill a skin. Take the moonlight home.", gives: ["healing_potion"], goto: "swamp_glade" },
      { text: "Leave an offering instead. Bread for the spring. Fair trade.", requires: { item: "travelers_bread" }, takes: ["travelers_bread"], goto: "swamp_shrine_offer" }
    ]
  },

  swamp_shrine_drink: {
    scene: "swamp",
    text:
      "The moonlight goes down cool and clean, and for a moment you are not a person but a place — a still pool in a dark wood, a place where the mist settles and the moths rest.\n\n" +
      "Then you're a person again, holding a moonstone that hums against your palm, and the swamp has cleared around you like a curtain drawn back.\n\n" +
      "The boardwalk ahead leads to the glade. The mist is thinner there. The witch's cauldron, somewhere, bubbles approval.",
    choices: [
      { text: "Walk the boardwalk to the glade.", goto: "swamp_glade" },
      { text: "Detour to the witch's hut. You owe her a story anyway.", goto: "swamp_hut" }
    ]
  },

  swamp_shrine_offer: {
    scene: "swamp",
    text:
      "You drop the bread into the spring. The water accepts it the way the ocean accepts rain — without comment, and with the implicit understanding that this is how things work now.\n\n" +
      "The spring rises, and a single moonstone lifts from the water to your hand, cool and humming. The moths brighten. The shrine, for the first time in a long time, feels like a shrine instead of a wound.\n\n" +
      "The swamp, it seems, accepts offerings. Remember that. It might matter later.",
    setFlag: "swamp_offering",
    gives: ["moonstone"],
    choices: [
      { text: "Head for the glade, moonstone in pocket.", goto: "swamp_glade" },
      { text: "Visit the witch. She'll want to hear about this.", goto: "swamp_hut" }
    ]
  },

  swamp_mires: {
    scene: "swamp",
    text:
      "The boardwalk ends. The mires begin. Black water, standing trees, and a mist that moves like it has errands. Every step is a negotiation with something that wants you slightly deeper.\n\n" +
      "Something moves under the surface — a wake, slow and deliberate, heading your way. Then another. The water is not empty. The water was never empty.",
    choices: [
      { text: "Fight what surfaces. Serpents first, questions later.", fight: { enemy: "serpent", win: "swamp_serpent_win", lose: "swamp_mires_hurt" } },
      { text: "Climb a tree and wait it out. Patience beats predators.", goto: "swamp_tree_wait" },
      { text: "Turn back. The Crossroads called. It was right.", goto: "crossroads" }
    ]
  },

  swamp_serpent_win: {
    scene: "swamp",
    text:
      "The serpent thrashes, coils, and then goes still — a long green rope of bad decisions and bad attitude. You stand on its head, breathing hard, and the mire goes quiet.\n\n" +
      "Too quiet. The wakes you saw earlier were a school. The serpent was the scout. And now something much bigger is moving toward the disturbance, and it is not a scout.\n\n" +
      "The boardwalk leads on. The glade is ahead. The deep water is behind. Choose.",
    gives: ["antidote_herb"],
    choices: [
      { text: "Press on to the glade. Speed is safety.", goto: "swamp_glade" },
      { text: "Double back to the witch. You'd rather be armed than fast.", goto: "swamp_hut" }
    ]
  },

  swamp_mires_hurt: {
    scene: "swamp",
    text:
      "The serpent's fangs find you before your boot finds the boardwalk. Cold fire up the leg, the world tipping sideways into black water —\n\n" +
      "— and then you're dragging yourself onto a root-mat, poison creeping up your calf, the serpent's wake already fading.\n\n" +
      "You live. Mostly. The poison doesn't. You'll need an antidote, or a witch, or a very strong opinion about surviving. The glade is somewhere ahead. The hut is somewhere else.",
    hp: -6,
    setFlag: "swamp_poisoned",
    choices: [
      { text: "Chew the antidote herb you happen to have.", requires: { item: "antidote_herb" }, takes: ["antidote_herb"], goto: "swamp_glade" },
      { text: "Drag yourself to the witch's hut. Hags are good at poison. Probably.", goto: "swamp_hut" },
      { text: "Push through to the glade. Pride is a painkiller.", goto: "swamp_glade" }
    ]
  },

  swamp_tree_wait: {
    scene: "swamp",
    text:
      "You climb. The wakes pass beneath you — three serpents, a shape too long to name, and something that brushes the roots and goes back down without comment.\n\n" +
      "From up here, the swamp is almost beautiful: the mist lit from below by the glow, the trees standing like patients in a waiting room. A spider the size of a shield watches you from a branch opposite, unbothered.\n\n" +
      "The boardwalk is visible from here. So is the hut. So is the glade, glowing faintly, like it's waiting.",
    choices: [
      { text: "Climb down and take the boardwalk to the glade.", goto: "swamp_glade" },
      { text: "Climb down and visit the spider first. It looks like it knows something.", fight: { enemy: "spider", win: "swamp_spider_win", lose: "swamp_mires_hurt" } },
      { text: "Climb down and head for the witch's hut.", goto: "swamp_hut" }
    ]
  },

  swamp_spider_win: {
    scene: "swamp",
    text:
      "The spider is fast, and the poison is worse, but you are faster and the poison is slower. It goes down in a tangle of legs and attitude.\n\n" +
      "In its web, wrapped and waiting: a pouch of antidote herbs, and a key — not a thief's key, an older one, the kind that opens doors that were locked before the Capital fell.\n\n" +
      "The web, you notice, is not for catching prey. It's a map. The threads point, all of them, toward the deep water. Toward the Bogmaw.",
    gives: ["antidote_herb", "thieves_key"],
    choices: [
      { text: "Take the key and head for the glade.", goto: "swamp_glade" },
      { text: "Follow the web-threads into the deep water.", goto: "swamp_deep" }
    ]
  },

  swamp_glade: {
    scene: "swamp",
    text:
      "The glade is a bowl of still water ringed by black trees, and in the centre, the water stands up. Not a wave — a column, knee-deep and rising, holding the shape of something that used to be a person.\n\n" +
      "'Visitor,' it says, in a voice like water draining. 'The bog is fevered. The fever has a name. Will you hear it, or will you cut it out?'\n\n" +
      "The mist circles. The moths, if you have them, dim. The swamp is holding its breath, and so are you.",
    choices: [
      { text: "'Hear it.' The swamp talks. Listen.", goto: "swamp_glade_listen" },
      { text: "'Cut it out.' Draw the weapon. End the conversation.", goto: "swamp_glade_fight" },
      { text: "Offer the moonstone. Trade, don't fight. The swamp accepts offerings.", requires: { item: "moonstone" }, takes: ["moonstone"], goto: "swamp_glade_trade" }
    ]
  },

  swamp_glade_listen: {
    scene: "swamp",
    text:
      "'The fever is the Bogmaw,' the column says. 'It was a guardian once. The Capital's reach found it, and the reach grew it, and now it drinks the water the way the court drinks the world. Kill it, and the swamp cools. Spare it — truly spare it — and it becomes a guardian again.'\n\n" +
      "'But be warned: the bog remembers. Spare it wrong, and the mires keep you. Spare it right, and the mires become a road.'\n\n" +
      "The column settles. The water levels. Ahead, the boardwalk leads to the deep water where the fever lairs.",
    setFlag: "lore_bogmaw",
    choices: [
      { text: "Head for the deep water. Time to meet the fever.", goto: "swamp_deep" },
      { text: "Visit the witch first. She owes you a verdict.", goto: "swamp_hut" }
    ]
  },

  swamp_glade_fight: {
    scene: "swamp",
    text:
      "The column collapses into a wave, and the wave becomes a shape — eight feet of standing water and bad intentions, the Bogmaw's herald, a thing of mist and mud and hunger.\n\n" +
      "It doesn't speak. It doesn't need to. The fight is short, loud, and mostly underwater, and when it's over the glade is still, and the water is draining, and something in the deep is screaming.",
    choices: [
      { text: "Fight the herald. Mist and mud first, questions later.", fight: { enemy: "troll", win: "swamp_herald_win", lose: "swamp_mires_hurt" } },
      { text: "Stand your ground but hold back. Maybe it just wants to talk.", setFlag: "herald_parley", goto: "swamp_herald_win" }
    ]
  },

  swamp_herald_win: {
    scene: "swamp",
    text:
      "The herald falls apart into mist and mud, and the glade is quiet, and the deep water is screaming — a sound like a fever breaking wrong.\n\n" +
      "The Bogmaw knows you're here. The Bogmaw has known since you stepped on the boardwalk. The question is whether you go to it as a guest or as a weapon.\n\n" +
      "The boardwalk leads to the deep water. The mist parts. The swamp waits.",
    choices: [
      { text: "Head for the deep water. Guest or weapon, it's meeting you.", goto: "swamp_deep" },
      { text: "Visit the witch. She said the bog remembers. You want to be remembered well.", goto: "swamp_hut" }
    ]
  },

  swamp_glade_trade: {
    scene: "swamp",
    text:
      "You hold out the moonstone. The column considers it — really considers it, the way only something made of water can — and then the water rises to meet it, and the moonstone dissolves into the column like a word into a sentence.\n\n" +
      "'An offering,' the column says, and for the first time it sounds almost warm. 'The bog accepts. The bog remembers. Go to the deep water. Tell the fever that the glade sent you. It will listen. It must.'\n\n" +
      "The mist parts. The boardwalk leads on. The swamp, for once, is on your side.",
    setFlag: "swamp_blessing",
    choices: [
      { text: "Head for the deep water, blessed and unafraid.", goto: "swamp_deep" },
      { text: "Visit the witch first. You have a story she'll want.", goto: "swamp_hut" }
    ]
  },

  swamp_deep: {
    scene: "swamp",
    text:
      "The deep water is a lake that forgot it was a lake — black, still, and ringed with stumps like broken teeth. In the centre, something enormous is sleeping, and the water around it moves in slow, deliberate circles, like a clock winding down.\n\n" +
      "The Bogmaw. Thirty feet of moss and mud and bad temper, and wrapped around its arms, roots that don't belong to any tree — the Capital's reach, still feeding it, still growing it.\n\n" +
      "It opens one eye. The eye is the colour of the Ember, or the absence of it. 'Guest,' it says. 'Or weapon. Choose.'",
    choices: [
      { text: "'Weapon.' Fight the Bogmaw. End the fever.", fight: { enemy: "bogmaw", win: "swamp_bogmaw_win", lose: "swamp_mires_end" } },
      { text: "'Guest.' Sit. Talk. The witch said spare it right.", requires: { flag: "witch_spared" }, goto: "swamp_bogmaw_talk" },
      { text: "Play the flute. Calm beasts. Treants, allegedly. Bogmaws, maybe.", requires: { item: "woodcutters_flute" }, goto: "swamp_bogmaw_flute" },
      { text: "Back away slowly. This is above your pay grade.", goto: "swamp_deep_back" }
    ]
  },

  swamp_bogmaw_win: {
    scene: "swamp",
    text:
      "The Bogmaw falls like a hill deciding to lie down. The roots wither. The water stills. And the fever — you feel it leave the swamp like a breath held for twenty years, finally let go.\n\n" +
      "As the light fades from the great eye, the Bogmaw speaks one word: 'Thank.' Then it's moss and mud again, and the swamp is cooling, and the mist is thinning, and the boardwalk — you'd swear — is rising a little out of the water.\n\n" +
      "In the wreckage: a scale the size of your shield, still warm. The swamp's thanks. Or its receipt. With bog beasts, it's both.",
    setFlag: "bogmaw_felled",
    gives: ["scale_mail"],
    choices: [
      { text: "Take the scale and head for the Crossroads. The swamp is cool.", goto: "swamp_ending_cleanse" },
      { text: "Bury the Bogmaw properly. It earned a grave, not a bonfire.", goto: "swamp_bury" }
    ]
  },

  swamp_bury: {
    scene: "swamp",
    text:
      "You dig until your hands are blistered and the moon is high, and you lay the Bogmaw in the earth it protected, and you say the word 'guardian' out loud so the swamp can hear it.\n\n" +
      "When you finish, the water is clear, the mist is gone, and a single pale flower is growing from the Bogmaw's chest. You take it. It's not much. It's exactly enough.\n\n" +
      "The walk back to the Crossroads is quiet, and the quiet is the good kind. The swamp, behind you, is finally sleeping without fever.",
    gives: ["moonstone"],
    choices: [
      { text: "Head home. The swamp is saved.", goto: "swamp_ending_cleanse" },
      { text: "Stop at the witch's hut on the way. She'll want to see the flower.", goto: "swamp_hut" }
    ]
  },

  swamp_bogmaw_talk: {
    scene: "swamp",
    text:
      "You sit. The Bogmaw watches. And then — slowly, like a glacier deciding to be polite — it talks.\n\n" +
      "'I was a guardian,' it says. 'Then the reach came. It grew in me. I held it. Holding became... this.' The great eye finds you. 'The witch sent you. She says you listen. Most don't.'\n\n" +
      "You listen. You ask about the Capital, the reach, the Ember. The Bogmaw tells you everything, and when it's done, it presses a scale from its own arm into your hand. 'A guardian's gift. Wear it. And when you pass the Capital — remember the swamp. We remember guests.'",
    setFlag: "bogmaw_spared",
    gives: ["scale_mail"],
    choices: [
      { text: "Thank the guardian. Head for the Crossroads.", goto: "swamp_ending_bargain" },
      { text: "Ask it to come with you. The Capital needs remembering.", goto: "swamp_bogmaw_come" }
    ]
  },

  swamp_bogmaw_come: {
    scene: "swamp",
    text:
      "'Come?' The Bogmaw's laugh is a landslide. 'I am the swamp. The swamp does not come. The swamp holds.'\n\n" +
      "It settles back into the deep water, and the water settles around it, and the fever — you can feel it — is already cooling. 'Go. End this. And when you come back, the mires will be a road, and the boardwalk will hold your weight, and the moths will light your way. That's the swamp's thanks. That's the whole prophecy.'\n\n" +
      "It's not nothing. It's a road home. Take it.",
    choices: [
      { text: "Head for the Crossroads. The swamp will remember.", goto: "swamp_ending_bargain" },
      { text: "Ask it about the reach — what exactly grew inside it?", goto: "swamp_bogmaw_talk" }
    ]
  },

  swamp_bogmaw_flute: {
    scene: "swamp",
    text:
      "You play the kitchen song. The Bogmaw listens — really listens, the way only something ancient and tired can — and the great eye softens, and the roots around its arms wither not from violence but from neglect.\n\n" +
      "'A flute,' it says. 'A human with a flute. The forest sent you. The glade sent you. The swamp — the swamp is glad.'\n\n" +
      "It presses a scale from its own arm into your hand. 'A guardian's gift. Go. End this. And come back — the acorns are better this year. So is the soup.'",
    setFlag: "bogmaw_spared",
    gives: ["scale_mail"],
    choices: [
      { text: "Head for the Crossroads. The swamp remembers guests.", goto: "swamp_ending_bargain" },
      { text: "Ask what the swamp needs from the Capital.", goto: "swamp_bogmaw_talk" }
    ]
  },

  swamp_deep_back: {
    scene: "swamp",
    text:
      "You back away. The Bogmaw watches you go with an eye that is not angry, exactly — just tired, and old, and used to guests who leave.\n\n" +
      "The boardwalk is behind you. The glade is ahead. The witch's cauldron bubbles, somewhere, approval or impatience — it's hard to tell with hags.\n\n" +
      "The swamp, it seems, will wait. It's very good at waiting. That's basically its whole personality.",
    choices: [
      { text: "Return to the glade. Face the fever after all.", goto: "swamp_glade" },
      { text: "Visit the witch. She has verdicts, and you need one.", goto: "swamp_hut" },
      { text: "Leave. The Crossroads is calling, and the Capital can wait.", goto: "crossroads" }
    ]
  },

  // ---------- SWAMP ENDINGS ----------
  swamp_ending_cleanse: {
    scene: "ending_good",
    text:
      "The swamp is cool. The mist is thin. The boardwalk holds your weight, and the moths light your way, and somewhere a cauldron bubbles a toast to a guest who kept their promise.\n\n" +
      "You are not a hero. You're a person who happened to be holding an axe in a fever dream. But the swamp remembers, and the Crossroads is warmer, and the road to the Capital is a little less frozen.\n\n" +
      "The Ember is still stolen. The Capital is still drinking. But today, the swamp is cool, and that's a place to start.",
    ending: { id: "ending_cleanse", title: "The Swamp Cools", kind: "good" },
    choices: []
  },

  swamp_ending_bargain: {
    scene: "ending_good",
    text:
      "You walk out of the deep water with a guardian's scale in your pocket and a road home in your step. The witch, at her door, raises her ladle. 'You spared it,' she says. 'Truly spared it. The bog will remember that longer than you.'\n\n" +
      "The mires are a road now. The boardwalk is dry. The moths, if you have them, fly escort to the Crossroads and back.\n\n" +
      "The Ember is still stolen. The Capital is still drinking. But the swamp is on your side, and the swamp, the witch says, never forgets a guest. That's worth more than a broom.",
    ending: { id: "ending_bargain", title: "The Bog Remembers", kind: "secret" },
    choices: []
  },

  swamp_mires_end: {
    scene: "ending_bad",
    text:
      "The Bogmaw's hand closes over you like a hill deciding to hold something precious. The water rises. The mist closes. The last thing you see is the great eye, watching, and not unkindly — just the way a fever watches a shiver.\n\n" +
      "'Guest,' it says, almost gently. 'The bog keeps what it's given.'\n\n" +
      "The mires accept you. The swamp grows a little greener. And the Ember stays in the Capital, and the world grows colder, and nobody ever finds out what you were looking for.",
    ending: { id: "ending_mires", title: "The Bog Keeps", kind: "bad" },
    choices: []
  }
});