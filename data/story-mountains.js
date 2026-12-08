// Emberfall — story: mountains region
// Scenes: mountains, mine, cave, camp, night, ending_good, ending_bad
// 26 nodes, 3+ branches, fights: bat, skeleton, wraith, troll, golem, frost_reaver (boss)
window.STORY = window.STORY || { start: "intro", nodes: {} };
var STORY_NODES = window.STORY.nodes;
Object.assign(STORY_NODES, {

  mountains_start: {
    scene: "mountains",
    text:
      "The northern pass is a knife-edge of wind and stone. The road up is switchback after switchback, and every one of them looks like the last one before the fall — which, technically, it is.\n\n" +
      "Halfway up, a miner's shrine: a cairn of stones with a lantern on top, still burning. Someone keeps it lit. Someone, you suspect, is watching to see if you do too.\n\n" +
      "Above: the pass, the mine, and a light in the high col that shouldn't be there. Below: the Crossroads, and the warm delusion that you don't need any of this.",
    choices: [
      { text: "Light the lantern at the shrine. Keepers appreciate keepers.", goto: "mountains_shrine" },
      { text: "Skip the shrine. Climb straight for the pass. Speed is warmth.", goto: "mountains_pass" },
      { text: "Cut across to the mine entrance. Mines are short. Probably.", goto: "mountains_mine" },
      { text: "The wind is voting against you. Back to the Crossroads.", goto: "crossroads" }
    ]
  },

  mountains_shrine: {
    scene: "mountains",
    text:
      "You touch the flame to the wick. The lantern brightens, and the cairn — you'd swear — rearranges itself into a small, approving shape.\n\n" +
      "A voice from behind the stones: 'Keeper! Actually a keeper!' A miner climbs out from behind the cairn like he's been waiting his whole life. 'I'm Dorrin. I keep the lantern. Nobody's kept it in years — the pass took my brother, the cold took my courage, and the mine took my lunch breaks.'\n\n" +
      "He eyes you. 'You're Capital-bound. I can tell by the look. You'll need a light down there. Take this.'",
    choices: [
      { text: "Accept the lantern. 'What's the catch, Dorrin?'", goto: "mountains_dorrin" },
      { text: "Accept gratefully. Lights are lights.", gives: ["lantern"], goto: "mountains_pass" },
      { text: "Ask about his brother first. People talk longer when listened to.", goto: "mountains_brother" }
    ]
  },

  mountains_brother: {
    scene: "mountains",
    text:
      "Dorrin goes quiet for a long moment. The wind fills it.\n\n" +
      "'Tam went into the deep mine after the frost came. Said the veins were singing. Said the mountain was calling.' He touches the cairn, once. 'The mountain calls. It doesn't call kindly. It calls like a debt collector.'\n\n" +
      "He presses a lantern into your hands. 'Take it. Light the way. And if you find my brother down there — tell him his sister says the lantern's still burning. That's all. That's the whole message.'",
    gives: ["lantern"],
    setFlag: "dorrin_brother",
    choices: [
      { text: "Promise. Head for the pass.", goto: "mountains_pass" },
      { text: "Promise. Head for the mine instead. Tam first.", goto: "mountains_mine" }
    ]
  },

  mountains_dorrin: {
    scene: "mountains",
    text:
      "'The catch? The catch is the mine.' Dorrin rubs his hands. 'Something's down there. Not a who — a what. The veins are singing again, and the songs are getting louder, and my brother went to listen and didn't come back.'\n\n" +
      "'Go down. Light the way. Find out what's singing. And if it offers you a deal — refuse. Politely. But refuse.'\n\n" +
      "He heaves a bundle at you: mountain mail, heavy and cold and older than the pass. 'My father's. It's carried better miners than us. You look like you could use it.'",
    gives: ["lantern", "mountain_mail"],
    setFlag: "lantern_lit",
    choices: [
      { text: "Head for the pass. The mine can wait.", goto: "mountains_pass" },
      { text: "Head for the mine. The singing is the clue.", goto: "mountains_mine" }
    ]
  },

  mountains_pass: {
    scene: "mountains",
    text:
      "The pass is a corridor of ice and wind, and halfway along, the wind changes key. It stops howling and starts... singing. A low, patient note, the kind that settles in your teeth and asks you to sit down.\n\n" +
      "On the ledge ahead, a shape: a wraith, or the memory of one, wrapped in frost and old grief. It sees you and its song stumbles — just for a moment — like a singer who've been caught mid-note.\n\n" +
      "'Another one,' it says, in a voice like ice cracking. 'Climbing to the Capital. To drink? To steal? To stop us?'",
    choices: [
      { text: "'To stop you.' Draw the weapon. End the song.", fight: { enemy: "wraith", win: "mountains_wraith_win", lose: "mountains_pass_hurt" } },
      { text: "'To listen.' Lower the weapon. The song is a question. Answer it.", goto: "mountains_wraith_talk" },
      { text: "Offer the lantern. Light in the dark. The wraith might remember fire.", requires: { item: "lantern" }, takes: ["lantern"], goto: "mountains_wraith_lantern" }
    ]
  },

  mountains_wraith_win: {
    scene: "mountains",
    text:
      "The wraith comes apart like a held breath let go. The song stops. The wind returns to its ordinary howl, and the pass is just a pass again — cold, loud, and honest.\n\n" +
      "Where the wraith stood, a shard of frost remains, sharp and bright and humming with the last note of the song. You take it. It bites, which is the wraith's way of saying 'you're welcome'.\n\n" +
      "Ahead, the pass climbs to the col. Behind, the mine mouth waits, and from somewhere deep inside, something is singing.",
    gives: ["frost_shard"],
    choices: [
      { text: "Climb to the col. The light is ahead.", goto: "mountains_col" },
      { text: "Detour into the mine. The singing is the clue.", goto: "mountains_mine" }
    ]
  },

  mountains_pass_hurt: {
    scene: "mountains",
    text:
      "The wraith's song is a weapon, and you walked into it unarmed. Cold fire up your arms, the world tipping sideways onto the ledge —\n\n" +
      "— and then you're dragging yourself back, frost creeping up your legs, the song fading behind you like a choir leaving a church.\n\n" +
      "You live. Mostly. The cold doesn't. You'll need warmth, or a lantern, or a very strong opinion about climbing. The col is ahead. The mine is below.",
    hp: -7,
    choices: [
      { text: "Push on to the col. Pride is a painkiller.", goto: "mountains_col" },
      { text: "Retreat to the shrine. Dorrin will have soup and opinions.", goto: "mountains_shrine" }
    ]
  },

  mountains_wraith_talk: {
    scene: "mountains",
    text:
      "You lower the weapon. The wraith listens — really listens, the way only something that has been a song for a long time can — and then its song changes key. Something older. Something sadder.\n\n" +
      "'To listen,' it repeats. 'No one listens. We sing because we forgot how to stop. The Capital taught us that. The court sings through us now — we're the chorus they left behind.'\n\n" +
      "It presses a shard of frost into your hand. 'A wraith's gift. Wear it. And when you pass the Capital — sing louder. Drown them out. That's the whole prophecy.'",
    setFlag: "wraith_sung",
    gives: ["frost_shard"],
    choices: [
      { text: "Climb to the col, shard in hand.", goto: "mountains_col" },
      { text: "Ask about the mine. The singing is louder down there.", goto: "mountains_mine" }
    ]
  },

  mountains_wraith_lantern: {
    scene: "mountains",
    text:
      "You hold out the lantern. The wraith recoils — then leans in, the way a moth leans, and the frost around it thins like a held breath released.\n\n" +
      "'Fire,' it whispers. 'We forgot fire. The court took it from us — took the warmth, left the song. You've brought a piece of the old world.'\n\n" +
      "It presses a shard of frost into your hand, and the lantern burns a little brighter in yours, as if it, too, is glad. 'Go. Sing louder at the Capital. Drown them out. That's the whole prophecy.'",
    setFlag: "wraith_sung",
    gives: ["frost_shard"],
    choices: [
      { text: "Climb to the col. The lantern lights the way.", goto: "mountains_col" },
      { text: "Head for the mine. The singing is louder down there.", goto: "mountains_mine" }
    ]
  },

  mountains_col: {
    scene: "mountains",
    text:
      "The high col. Wind at your back, the world at your feet, and ahead — a light in the snow that shouldn't be there. A beacon, old and stone-built, its fire long cold. Someone lit it once. Someone should light it again.\n\n" +
      "To the left, a cave mouth breathes cold air. To the right, a path switchbacks down toward the mine. And between them, the beacon waits, and the wind waits with it.\n\n" +
      "The mountains, for once, are quiet. They're listening.",
    choices: [
      { text: "Light the beacon. Warm the passes. Let the mountains remember fire.", goto: "mountains_beacon" },
      { text: "Enter the cave. The breathing air is a clue.", goto: "mountains_cave" },
      { text: "Take the path down to the mine. The singing is the real clue.", goto: "mountains_mine" }
    ]
  },

  mountains_beacon: {
    scene: "mountains",
    text:
      "The beacon takes three tries and a smoke bomb's worth of patience, and then it catches — a column of fire against the grey sky, and the wind, for the first time in years, sounds like a song instead of a complaint.\n\n" +
      "Down below, you see it: the passes warming, the snow thinning, a path clearing where the frost had been. The mountains remember fire, and they're glad you brought some.\n\n" +
      "A shape lands on the beacon wall: a griffon, half-grown, eyeing you with the arithmetic of a young predator. It has an egg at its feet. It is, you realize, asking you to take it. Or asking you to leave it. Hard to tell with griffons.",
    choices: [
      { text: "Take the egg. Raise a griffon. What could go wrong?", goto: "mountains_griffon_take" },
      { text: "Leave the egg. It belongs to the mountain, not to you.", goto: "mountains_griffon_leave" },
      { text: "Climb down. The beacon is lit. The work is done.", goto: "mountains_ending_summit" }
    ]
  },

  mountains_griffon_take: {
    scene: "mountains",
    text:
      "The egg is warm — the only warm thing in this whole frozen range — and it weighs less than you expected, and the parent griffon watches you take it with an expression you can only describe as 'promising'.\n\n" +
      "A feather detaches itself and lands in your hand. 'One graceful escape,' the mountain seems to say. 'Stored in a feather. Use it well. We remember keepers.'\n\n" +
      "The beacon burns behind you. The passes warm below. The egg, in your pack, hums like a small, angry bee.",
    setFlag: "griffon_ally",
    gives: ["griffon_feather"],
    choices: [
      { text: "Head down. The beacon is lit, the egg is safe, the Capital waits.", goto: "mountains_ending_summit" },
      { text: "Look back at the parent griffon one more time. It deserves a witness.", goto: "crossroads" }
    ]
  },

  mountains_griffon_leave: {
    scene: "mountains",
    text:
      "You leave the egg. The parent griffon watches — really watches, the way only something with a span this wide can — and then it presses a feather into your hand with its beak, gentle as a courtesy.\n\n" +
      "'One graceful escape,' the mountain seems to say. 'Stored in a feather. Use it well. We remember those who leave things where they belong.'\n\n" +
      "The beacon burns. The passes warm. The egg hums, and the parent griffon sings once, low and brief, and the sound follows you down the col like a blessing.",
    setFlag: "griffon_ally",
    gives: ["griffon_feather"],
    choices: [
      { text: "Head down. The mountain remembers. So do you.", goto: "mountains_ending_summit" },
      { text: "Visit the mine shaft before you leave. Tam deserved better than this.", goto: "mountains_mine" }
    ]
  },

  mountains_cave: {
    scene: "cave",
    text:
      "The cave breathes. In, out, in, out — a rhythm too slow for anything with lungs, and the walls are veined with frost that pulses faintly, like something is counting heartbeats in the dark.\n\n" +
      "Bats, mostly. Cave bats, the kind that navigate by shouting at the dark. They part around you like a curtain, and beyond them, the cave opens into a chamber where the frost veins are thick as arms — and where something is carved into the wall, old, and glowing faintly.\n\n" +
      "Runes. The kind that predate the village, the forest, and possibly the concept of 'village'.",
    choices: [
      { text: "Read the runes. Knowledge is weapon. Probably.", goto: "mountains_runes" },
      { text: "Light a torch and explore deeper. Dark caves are where stories start.", requires: { item: "torch" }, takes: ["torch"], goto: "mountains_deep" },
      { text: "Leave. Caves are for miners and mad people. You're neither. Probably.", goto: "mountains_col" }
    ]
  },

  mountains_runes: {
    scene: "cave",
    text:
      "The runes are old, and they are patient, and they tell a story: a king who died and refused to stop ruling. A court that drinks warmth. A city that siphons the land through an absence — the Ember's absence — and pours it into a throne room that has never known winter.\n\n" +
      "'Break the cup,' the runes say, 'and the pour stops. The cup is in the throne room. The throne room is in the Capital. The Capital is the wound. Close it.'\n\n" +
      "The last rune glows brighter as you read it, and a scroll detaches itself from the wall and falls into your hand. The mountain, it seems, has been waiting for someone to read.",
    setFlag: "rune_read",
    gives: ["rune_scroll"],
    choices: [
      { text: "Take the scroll and head for the col. The Capital's weakness is written.", goto: "mountains_col" },
      { text: "Explore deeper. The veins are thick here. Something is counting.", goto: "mountains_deep" }
    ]
  },

  mountains_deep: {
    scene: "cave",
    text:
      "The deep cave is where the frost veins grow thick as arms and the counting is loudest. You push through curtains of ice and find, eventually, a chamber — and in the chamber, a shape: a golem, stone-built, frost-veined, standing guard over something that glows.\n\n" +
      "It sees you. It does not see you as a threat. It sees you as a test. The difference, in a golem's mind, is everything.\n\n" +
      "'State your business,' it says, in a voice like a hill clearing its throat. 'And state it true. The mountain counts lies.'",
    choices: [
      { text: "'I'm Capital-bound. I'm closing the wound.' True, and it knows it.", goto: "mountains_golem_true" },
      { text: "'Business is business.' Draw the weapon. Golems respect honesty with edges.", fight: { enemy: "golem", win: "mountains_golem_win", lose: "mountains_deep_hurt" } },
      { text: "Offer the bread. Goblins love bread. Golems, maybe. Worth a try.", requires: { item: "travelers_bread" }, takes: ["travelers_bread"], goto: "mountains_golem_bread" }
    ]
  },

  mountains_golem_true: {
    scene: "cave",
    text:
      "The golem considers you for a long, geological moment. Then it steps aside — literally steps aside, stone grinding on stone — and reveals what it was guarding: a cart, an old miner's cart, loaded with tools and a helm that dented itself.\n\n" +
      "'The mine is yours,' it says. 'The singing is the Reaver. It wakes soon. If you go, go true. The mountain counts. And it is, today, counting you as a keeper.'\n\n" +
      "It settles back into its guard position, and the cave, for the first time in years, feels like a cave instead of a throat.",
    gives: ["iron_helm"],
    setFlag: "golem_blessing",
    choices: [
      { text: "Take the helm and head for the mine. The Reaver waits.", goto: "mountains_mine" },
      { text: "Take the helm and climb to the col. The beacon first.", goto: "mountains_col" }
    ]
  },

  mountains_golem_win: {
    scene: "cave",
    text:
      "The golem falls like a hillside deciding to nap. The frost veins crack. The counting stops. And in the wreckage, a helm — dented, old, and somehow still warm.\n\n" +
      "As the light fades from its eyes, the golem speaks one word: 'Keeper.' Then it's stone again. Just stone. A very large, very peaceful stone, and the cave around it is already quieter than it has been in years.\n\n" +
      "In its hand: a cart key, and from the cart, a lantern that burns without complaint. The mountain's thanks. Or its receipt. With golems, it's both.",
    gives: ["iron_helm", "lantern"],
    setFlag: "lantern_lit",
    choices: [
      { text: "Take the gear and head for the mine. The Reaver waits.", goto: "mountains_mine" },
      { text: "Climb to the col. The beacon is lit. The work is half done.", goto: "mountains_col" }
    ]
  },

  mountains_deep_hurt: {
    scene: "cave",
    text:
      "The golem's fist finds you before your boot finds the floor. The world tips sideways into stone —\n\n" +
      "— and then you're dragging yourself out of the chamber, frost creeping up your legs, the counting fading behind you like a choir leaving a church.\n\n" +
      "You live. Mostly. The cold doesn't. You'll need warmth, or a helm, or a very strong opinion about climbing. The col is ahead. The mine is below.",
    hp: -8,
    choices: [
      { text: "Push on to the col. Pride is a painkiller.", goto: "mountains_col" },
      { text: "Retreat to the shrine. Dorrin will have soup and opinions.", goto: "mountains_shrine" }
    ]
  },

  mountains_golem_bread: {
    scene: "cave",
    text:
      "You hold out the bread. The golem looks at it. The golem looks at you. The golem — you would swear — sighs, a sound like a hillside giving up an argument.\n\n" +
      "'Bread,' it says. 'The mountain has not been offered bread in... the mountain does not remember.' It takes the bread with a hand the size of your torso, and steps aside, and reveals the cart.\n\n" +
      "'The mine is yours. The helm is yours. The singing is the Reaver. Go true. The mountain counts. And it is, today, counting you as a friend.'",
    gives: ["iron_helm"],
    setFlag: "golem_blessing",
    choices: [
      { text: "Head for the mine. The Reaver waits.", goto: "mountains_mine" },
      { text: "Climb to the col. The beacon first.", goto: "mountains_col" }
    ]
  },

  mountains_mine: {
    scene: "mine",
    text:
      "The mine mouth breathes cold, and the singing is louder here — a low, patient note that settles in your teeth and asks you to sit down and never get up.\n\n" +
      "The shaft descends into darkness. Rusted rails, broken carts, and on the wall, scratched in a careful hand: 'TAM WENT THIS WAY. THE SONG IS NOT HIM. DON'T LISTEN.'\n\n" +
      "Deeper, the frost veins thicken. Deeper, the singing changes key. Something is counting, somewhere, and the count is getting closer.",
    choices: [
      { text: "Descend. Light the lantern. Find out what's singing.", requires: { item: "lantern" }, goto: "mountains_mine_deep" },
      { text: "Descend in the dark. You didn't come this far to be afraid of a light.", goto: "mountains_mine_dark" },
      { text: "Leave. The mountain counts. You'd rather not be counted.", goto: "mountains_col" }
    ]
  },

  mountains_mine_deep: {
    scene: "mine",
    text:
      "The lantern burns steady, and the dark parts, and the shaft opens into a chamber where the frost veins are thick as arms and the singing is a chorus.\n\n" +
      "In the centre: a skeleton, miner's garb, pick in hand — Tam, you realize, or what's left of him. And beside him, a shape that is not a shape: the Frost Reaver, a demon of ice and old grief, wrapped in the song, counting.\n\n" +
      "'Another one,' it says, in a voice like ice cracking. 'Climbing to the Capital. To drink? To steal? To stop us?'",
    choices: [
      { text: "'To stop you.' Draw the weapon. End the song.", fight: { enemy: "frost_reaver", win: "mountains_reaver_win", lose: "mountains_frozen_end" } },
      { text: "'To listen.' Lower the weapon. The song is a question. Answer it.", goto: "mountains_reaver_talk" },
      { text: "Play the flute. Kitchen song. The Reaver might remember kitchens.", requires: { item: "woodcutters_flute" }, goto: "mountains_reaver_flute" }
    ]
  },

  mountains_mine_dark: {
    scene: "mine",
    text:
      "The dark is complete, and the singing is louder without a light to argue with. You descend by touch, by sound, by the cold that points down like a finger.\n\n" +
      "Something brushes your arm. Something counts. Something, somewhere, decides you are not worth the meal — yet.\n\n" +
      "The shaft opens into a chamber. You can't see it, but you can hear it: the chorus, the counting, and a skeleton's pick tapping a slow, patient rhythm. The Frost Reaver is here. It knows you're here. It is, for now, letting you arrive.",
    choices: [
      { text: "Light the lantern you happen to have. See what's singing.", requires: { item: "lantern" }, goto: "mountains_mine_deep" },
      { text: "Feel your way to the Reaver. Hands first, questions later.", goto: "mountains_reaver_dark" },
      { text: "Climb back out. The mountain counts. You'd rather not be counted.", goto: "mountains_col" }
    ]
  },

  mountains_reaver_dark: {
    scene: "mine",
    text:
      "You feel before you see: the cold, the chorus, the skeleton's pick, and then a hand — or the memory of a hand — closing over yours, ice-cold and counting.\n\n" +
      "'You came in the dark,' the Frost Reaver says. 'You brought no light. You are either brave or foolish. The mountain does not care which. The mountain counts.'\n\n" +
      "The counting stops. The chorus holds its breath. The Reaver waits for your answer, and the dark waits with it.",
    choices: [
      { text: "'I'm brave. And I'm stopping you.' Fight in the dark.", fight: { enemy: "frost_reaver", win: "mountains_reaver_win", lose: "mountains_frozen_end" } },
      { text: "'I'm foolish. Teach me.' Lower your hands. Listen.", goto: "mountains_reaver_talk" },
      { text: "Light the lantern now. Better late than never.", requires: { item: "lantern" }, takes: ["lantern"], goto: "mountains_mine_deep" }
    ]
  },

  mountains_reaver_win: {
    scene: "mine",
    text:
      "The Frost Reaver comes apart like a held breath let go. The song stops. The counting stops. And the chamber — the whole mountain, you'd swear — exhales.\n\n" +
      "As the light fades from its eyes, the Reaver speaks one word: 'Thank.' Then it's ice and grief again, and the mine is quiet, and the skeleton's pick lies still in the frost.\n\n" +
      "In the wreckage: a shard of frost, sharp and bright, and a crown of ice that was never meant to be worn. You take the shard. The crown, you leave. Some thrones are better unbuilt.",
    setFlag: "frost_reaver_felled",
    gives: ["frost_shard"],
    choices: [
      { text: "Climb out. Light the beacon. The mountain is quiet.", goto: "mountains_ending_reaver" },
      { text: "Bury Tam properly. He earned a grave, not a song.", goto: "mountains_bury_tam" }
    ]
  },

  mountains_reaver_talk: {
    scene: "mine",
    text:
      "You lower your hands. The Reaver listens — really listens, the way only something that has been a song for a long time can — and then its song changes key. Something older. Something sadder.\n\n" +
      "'To listen,' it repeats. 'No one listens. We sing because we forgot how to stop. The Capital taught us that. The court sings through us now — we're the chorus they left behind.'\n\n" +
      "It presses a shard of frost into your hand. 'A Reaver's gift. Wear it. And when you pass the Capital — sing louder. Drown them out. That's the whole prophecy.'",
    setFlag: "reaver_sung",
    gives: ["frost_shard"],
    choices: [
      { text: "Climb out. Light the beacon. Sing louder at the Capital.", goto: "mountains_ending_reaver" },
      { text: "Bury Tam first. He earned a grave, not a song.", goto: "mountains_bury_tam" }
    ]
  },

  mountains_reaver_flute: {
    scene: "mine",
    text:
      "You play the kitchen song. The Reaver listens — really listens, the way only something ancient and tired can — and the frost around it thins like a held breath released.\n\n" +
      "'A flute,' it says. 'A human with a flute. The forest sent you. The swamp sent you. The mountain — the mountain is glad.'\n\n" +
      "It presses a shard of frost into your hand. 'A Reaver's gift. Go. End this. And come back — the acorns are better this year. So is the soup.'",
    setFlag: "reaver_sung",
    gives: ["frost_shard"],
    choices: [
      { text: "Climb out. Light the beacon. The mountain remembers.", goto: "mountains_ending_reaver" },
      { text: "Bury Tam first. He earned a grave, not a song.", goto: "mountains_bury_tam" }
    ]
  },

  mountains_bury_tam: {
    scene: "mine",
    text:
      "You dig until your hands are blistered and the moon is high, and you lay Tam in the earth the mountain gave him, and you say the word 'miner' out loud so the mountain can hear it.\n\n" +
      "When you finish, the frost is gone, the singing is gone, and a single pale flower is growing from the skeleton's hand. You take it. It's not much. It's exactly enough.\n\n" +
      "The walk back to the Crossroads is quiet, and the quiet is the good kind. The mountain, behind you, is finally sleeping without fever.",
    gives: ["moonstone"],
    choices: [
      { text: "Head home. The mountain is saved.", goto: "mountains_ending_reaver" },
      { text: "Stop at Dorrin's cairn on the way out. He should see the flower.", goto: "mountains_dorrin" }
    ]
  },

  // ---------- MOUNTAIN ENDINGS ----------
  mountains_ending_summit: {
    scene: "ending_good",
    text:
      "The beacon burns. The passes warm. The snow thins, the paths clear, and somewhere a miner named Dorrin looks up from his cairn and sees the light and laughs — a real laugh, the first in years.\n\n" +
      "You are not a hero. You're a person who happened to be holding a lantern in a cold place. But the mountains remember keepers, and the Crossroads is warmer, and the road to the Capital is a little less frozen.\n\n" +
      "The Ember is still stolen. The Capital is still drinking. But today, the beacon burns, and that's a place to start.",
    ending: { id: "ending_summit", title: "The Beacon Burns", kind: "good" },
    choices: []
  },

  mountains_ending_reaver: {
    scene: "ending_good",
    text:
      "You walk out of the mine with a Reaver's shard in your pocket and a song in your step. The mountain is quiet. The skeleton is buried. The beacon, when you reach it, lights itself — or you light it; with mountains, it's hard to tell.\n\n" +
      "The passes warm. The snow thins. The world, for the first time in a long time, breathes without counting.\n\n" +
      "The Ember is still stolen. The Capital is still drinking. But the mountain is on your side, and the mountain, the Reaver said, never forgets a keeper. That's worth more than a shard.",
    ending: { id: "ending_reaver", title: "The Mountain Counts You a Keeper", kind: "secret" },
    choices: []
  },

  mountains_frozen_end: {
    scene: "ending_bad",
    text:
      "The Frost Reaver's hand closes over you like a hill deciding to hold something precious. The song rises. The counting stops. The last thing you hear is your own heartbeat, joining the chorus, keeping time.\n\n" +
      "'Keeper,' it says, almost gently. 'The mountain keeps what it's given.'\n\n" +
      "The mine accepts you. The mountain grows a little quieter. And the Ember stays in the Capital, and the world grows colder, and nobody ever finds out what you were looking for.",
    ending: { id: "ending_frozen_pass", title: "The Mountain Keeps", kind: "bad" },
    choices: []
  }
});