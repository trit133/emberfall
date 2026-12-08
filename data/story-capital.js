// Emberfall — story: capital region (part 2 finale)
// Scenes: capital, castle, throne, crypt, tower, ending_good, ending_bad
// 32 nodes, 4 internal branches, fights: knight, lich (boss), dragon (boss)
// Allies: forest_ally, griffon_ally, witch_spared, woodcutter_saved, coast_ally, desert_pharaoh_ally
window.STORY = window.STORY || { start: "intro", nodes: {} };
var STORY_NODES = window.STORY.nodes;
Object.assign(STORY_NODES, {

  // ---------- CAPITAL GATE ----------
  capital_gate: {
    scene: "capital",
    text:
      "The gate road ends at a wall of black stone, thirty feet high, carved with a thousand faces — and every one of them is screaming.\n\n" +
      "The gate itself is iron, rusted, and locked with a lock that has no keyhole. It is, you suspect, locked by opinion. By centuries of opinion.\n\n" +
      "But the seal on your hand — the desert's mark, the coast's blessing, the mountains' frost — it itches, and the wall, you realize, is listening.",
    choices: [
      { text: "Press your sealed hand to the gate. The wilds answered. The gate should too.", requires: { flag: "capital_unsealed" }, goto: "capital_start" },
      { text: "Turn back. The gate is locked, and you are one person with a half-eaten loaf.", goto: "crossroads" },
      { text: "Search for another way in. Walls have seams, and seams have doors.", goto: "capital_seam" }
    ]
  },

  capital_seam: {
    scene: "capital",
    text:
      "You walk the wall. It is long, it is black, and it is — as you suspected — seamless. Not a crack, not a gap, not a drainage grate. Just wall.\n\n" +
      "Then you find it: a seam, not in the wall, but in the air. A shimmer, like heat off sand, and when you touch it, your hand passes through, and the cold that greets you on the other side is the cold of a world without warmth.\n\n" +
      "You step through. The wall is behind you. The gate, you realize, was never the way in. The gate was the way in for the gate's idea of you.",
    setFlag: "capital_seam_found",
    choices: [
      { text: "Walk into the Capital. The wall accepted you. The city should too.", goto: "capital_start" },
      { text: "Look around first. Seams are traps, and traps are seams.", goto: "capital_seam_trap" }
    ]
  },

  capital_seam_trap: {
    scene: "capital",
    text:
      "You circle the seam. It is, you realize, a mirror — not of your face, but of your doubt. In it, you see yourself turning back, and the turning-back is so much easier than the walking-in.\n\n" +
      "But you walked in. The seam, it seems, was a test. The wall, you suspect, wanted to be sure you were the kind of person who looks before leaping.\n\n" +
      "The seam holds. The Capital waits. And you are, apparently, the kind of person who passes tests.",
    setFlag: "capital_test_passed",
    choices: [
      { text: "Walk into the Capital. You passed. The city should notice.", goto: "capital_start" },
      { text: "Turn back. You passed a test you didn't know you were taking. That's either good or very, very bad.", goto: "crossroads" }
    ]
  },

  // ---------- CAPITAL START ----------
  capital_start: {
    scene: "capital",
    text:
      "The Shattered Capital is not shattered. It is — worse — intact. Intact and cold, and wrong in the way a doll is wrong when it blinks.\n\n" +
      "The streets are empty. The shops are open. The food on the tables is warm. And every face you pass is a face from the gate wall: screaming, frozen, and unaware it is screaming.\n\n" +
      "A signpost, half-melted: 'CASTLE — THRONE — CRYPT — TOWER. ALL ROADS LEAD TO THE KING. THE KING IS TIRED OF RULING.'",
    choices: [
      { text: "Head for the castle. The king is the problem. Problems have addresses.", goto: "castle_start" },
      { text: "Head for the crypt. The desert priest said the flame was below. Below is below.", goto: "crypt_start" },
      { text: "Head for the tower. Towers have secrets, and secrets have stairs.", goto: "tower_start" },
      { text: "Explore the streets first. The Capital is intact, and intact is suspicious.", goto: "capital_streets" }
    ]
  },

  capital_streets: {
    scene: "capital",
    text:
      "You walk the streets. They are clean, they are warm, and they are empty — not abandoned-empty, but paused-empty, like a play between acts.\n\n" +
      "In a square, a fountain runs. The water is warm. Around it, people sit, and eat, and laugh, and do not look at you, and do not blink. You watch one for a full minute. She does not blink.\n\n" +
      "Then a voice behind you: 'They're the court. They drink the warmth. They don't see the rest of us. You, Capital-bound — you see. That's rare. That's dangerous.'",
    choices: [
      { text: "Turn and face the voice. 'Who are you?'", goto: "capital_resistance" },
      { text: "Keep walking. Voices in empty cities are traps, and traps are voices.", goto: "castle_start" },
      { text: "Ask about the court. 'They drink the warmth' is a clue, and clues are currency.", goto: "capital_court_lore" }
    ]
  },

  capital_court_lore: {
    scene: "capital",
    text:
      "'The court,' the voice says, and you turn to find a figure in a grey cloak, face hidden, hands warm. 'They were the king's advisors. Then they were his servants. Then they were his cup — drinking the warmth, siphoning it, keeping the city comfortable while the world outside freezes.'\n\n" +
      "'The king — Aldric the Hoarder — died two hundred years ago. Refused to stop ruling. His court keeps him comfortable. The Ember — the sacred flame — is their cup. They drink it through stolen warmth-magic.'\n\n" +
      "She looks at you. 'The castle holds the throne. The throne holds the king. The king holds the leak. Decide.'",
    setFlag: "capital_court_known",
    choices: [
      { text: "Head for the castle. The king, the throne, the leak. Got it.", goto: "castle_start" },
      { text: "Ask about the resistance. 'You see' is a clue, and clues have allies.", goto: "capital_resistance" }
    ]
  },

  capital_resistance: {
    scene: "capital",
    text:
      "'The resistance,' the figure says, and the grey cloak shifts, and for a moment you see a face — young, tired, and familiar. 'We are the ones the court forgot. The ones who still blink. The ones who remember warmth.'\n\n" +
      "She presses something into your hand: a token, warm, shaped like a flame. 'Wear it. The court will not see you. The castle will open. The king will wait.'\n\n" +
      "The token pulses once, in recognition. The resistance, it seems, has a memory. And a memory is warm.",
    setFlag: "capital_resistance_ally",
    gives: ["resistance_token"],
    choices: [
      { text: "Head for the castle. The token is warm. The king is waiting.", goto: "castle_start" },
      { text: "Ask about the crypt. The desert priest said the flame was below.", goto: "crypt_start" }
    ]
  },

  castle_start: {
    scene: "castle",
    text:
      "The castle is not a castle. It is a cage — a cage of black stone and cold iron, and the door is open, and the open door is an invitation, and the invitation is a trap.\n\n" +
      "Inside: a hall, long and cold, and at its end, a throne. And on the throne, a figure in gold: King Aldric the Hoarder, dead two hundred years, and ruling anyway.\n\n" +
      "He looks at you with eyes like two cold coins. 'You're the one bringing the warmth,' he says. 'Everyone in a hurry is. The court drinks. The world freezes. The cup leaks. Choose.'",
    choices: [
      { text: "'I'm here to stop the leak. The Ember goes home. The court drinks its last.'", goto: "throne_start" },
      { text: "'The court drinks. The world freezes. What's in it for me?'", goto: "throne_deal" },
      { text: "Attack. It's a dead king on a throne. Dead kings are for hitting.", fight: { enemy: "knight", win: "throne_knight_win", lose: "throne_knight_lose" } }
    ]
  },

  throne_start: {
    scene: "throne",
    text:
      "The king blinks — a slow, cold sound, like ice cracking. 'Stop the leak. Yes. The leak is me. The leak is the court. The leak is the Ember, stolen and siphoned and drunk by people who forgot what warmth is for.'\n\n" +
      "He rises, and he is not frightening. He is, above all, tired. 'The Ember is in the tower. The tower is my cup. The cup is leaking. Stop the leak, and the world warms. Let the leak run, and the world freezes.'\n\n" +
      "He looks at you. 'The tower is high. The court is hungry. The choice is yours. Decide.'",
    setFlag: "throne_king_met",
    choices: [
      { text: "'I'll stop the leak. Where's the tower?'", goto: "tower_start" },
      { text: "'The court. The resistance. Tell me about them.'", goto: "throne_court_lore" },
      { text: "'The Ember. The flame. Where is it?'", goto: "throne_ember_lore" }
    ]
  },

  throne_deal: {
    scene: "throne",
    text:
      "The king laughs — a dry, cold sound, like parchment folding. 'What's in it for you? Everything. The warmth returns. The crops grow. The village thaws. And you — you are the one who stopped the leak. You are the hero.'\n\n" +
      "He leans forward. 'Or — you join the court. Drink the warmth. Stay comfortable. The world can freeze. It's your choice. The court is hungry, and the cup is full, and the seat is warm.'\n\n" +
      "The offer hangs in the cold air like smoke. The king waits. The court watches.",
    choices: [
      { text: "'I'll stop the leak. The warmth goes home. The court drinks its last.'", goto: "throne_start" },
      { text: "'The court. The seat. The warmth. Tell me more.'", goto: "throne_court_offer" },
      { text: "Attack. It's a dead king offering a seat. Dead kings are for hitting.", fight: { enemy: "knight", win: "throne_knight_win", lose: "throne_knight_lose" } }
    ]
  },

  throne_court_lore: {
    scene: "throne",
    text:
      "'The court,' the king says, 'was my advisor. Then my servant. Then my cup. They drink the warmth — the Ember's warmth — and they keep the city comfortable while the world outside freezes.'\n\n" +
      "'The resistance — the ones who still blink — they are the ones I forgot. The ones who remember warmth. They are in the streets, in the squares, in the seams of the wall. They see. They remember. They wait.'\n\n" +
      "He looks at you. 'The tower is high. The court is hungry. The resistance is patient. Decide.'",
    setFlag: "throne_court_known",
    choices: [
      { text: "'I'll stop the leak. The tower. The Ember. Got it.'", goto: "tower_start" },
      { text: "'The resistance. The token. The seam. Tell me more.'", goto: "capital_resistance" }
    ]
  },

  throne_ember_lore: {
    scene: "throne",
    text:
      "'The Ember,' the king says, 'is in the tower. My cup. My throne. My leak. The flame is the warmth of the world, and I — I could not let it go. I reigned, I died, and I forgot how to stop.'\n\n" +
      "He rises, and he is not frightening. He is, above all, tired. 'The tower is high. The court is hungry. The Ember is waiting. Stop the leak, and the world warms. Let the leak run, and the world freezes.'\n\n" +
      "He looks at you. 'The tower. The flame. The choice. Decide.'",
    setFlag: "throne_ember_known",
    choices: [
      { text: "'I'll stop the leak. The tower. The Ember. Got it.'", goto: "tower_start" },
      { text: "'The court. The leak. What happens if I stop it?'", goto: "throne_leak_lore" }
    ]
  },

  throne_leak_lore: {
    scene: "throne",
    text:
      "'If you stop the leak,' the king says, 'the warmth returns. The court drinks its last. The city thaws. The world warms. And I — I rest. I stop ruling. I am, finally, done.'\n\n" +
      "'If you let the leak run — the court drinks, the city stays comfortable, and the world freezes. The Ember stays stolen. The village stays cold. And I stay on this throne, ruling a kingdom of ghosts.'\n\n" +
      "He looks at you. 'The choice. The leak. The world. Decide.'",
    setFlag: "throne_leak_known",
    choices: [
      { text: "'I'll stop the leak. The tower. The Ember. The world warms.'", goto: "tower_start" },
      { text: "'The court. The seat. The warmth. I'm listening.'", goto: "throne_court_offer" }
    ]
  },

  throne_court_offer: {
    scene: "throne",
    text:
      "'The seat,' the king says, 'is warm. The court is hungry. The cup is full. You — you are tired, and cold, and the world is freezing, and the seat is here.'\n\n" +
      "He gestures at the throne beside his. 'Sit. Drink. Stay. The world can freeze. It's your choice. The court is hungry, and the seat is warm, and the leak is yours to keep or to stop.'\n\n" +
      "The throne beside his is warm. The court watches. The king waits. The choice is yours.",
    choices: [
      { text: "Sit. Drink. Stay. The world can freeze. It's easier this way.", goto: "ending_final_bad" },
      { text: "'No. The leak stops. The warmth goes home. The court drinks its last.'", goto: "tower_start" },
      { text: "Attack. It's a dead king offering a seat. Dead kings are for hitting.", fight: { enemy: "knight", win: "throne_knight_win", lose: "throne_knight_lose" } }
    ]
  },

  throne_knight_win: {
    scene: "throne",
    text:
      "The knight — the king's guard, the court's shield — goes down in a spray of cold iron and frost, and the hall goes silent.\n\n" +
      "The king watches. He does not rise. He does not defend. He waits, and when you reach the throne, he says: 'Well struck. The leak is mine. The court is mine. The tower is mine. Stop it, and the world warms.'\n\n" +
      "He steps aside. The tower waits. The Ember waits. The choice is yours.",
    setFlag: "throne_knight_felled",
    choices: [
      { text: "Head for the tower. The king has stepped aside. The Ember waits.", goto: "tower_start" },
      { text: "Ask the king about the leak. Knowledge before war.", goto: "throne_leak_lore" }
    ]
  },

  throne_knight_lose: {
    scene: "throne",
    text:
      "The knight's blade sweeps you off your feet and into the throne, and the cold closes over you like a tide —\n\n" +
      "— and then it stops. The knight stands over you, blade raised, and does not strike. He watches you watch him. Then he turns, and the hall grows cold, and you are left with a broken rib and a strange sense of being pardoned.\n\n" +
      "The king watches. 'The leak is mine,' he says. 'The court is mine. The tower is mine. Stop it, and the world warms. Decide.'",
    hp: -10,
    choices: [
      { text: "Head for the tower. The king has waited. The Ember waits.", goto: "tower_start" },
      { text: "Rest a moment. The throne is warm. The hall is cold. The choice is hard.", goto: "throne_start" }
    ]
  },

  crypt_start: {
    scene: "crypt",
    text:
      "The crypt is below the castle, below the throne, below the city — and it is warm. Amber-lit. Smelling of a fire that has been burning for a thousand years without fuel.\n\n" +
      "At the centre, on a pedestal of black stone: a flame. Not a torch, not a candle — a flame, wild and old, the colour of sunrise. The Ember's twin. The desert's flame.\n\n" +
      "Before it stands a figure in gold: the pharaoh, the last priest, the dead king of the desert. He is not tall. He is not frightening. He is, above all, tired.",
    choices: [
      { text: "'You're the last priest. The flame is yours. I'm here to take it back to the Capital.'", goto: "crypt_pharaoh_talk" },
      { text: "Grab the flame and run. Fast feet, long legs, old desert trick.", fight: { enemy: "pharaoh", win: "crypt_pharaoh_win", lose: "crypt_pharaoh_lose" } },
      { text: "'The court drinks. The world freezes. What's in it for me?'", goto: "crypt_pharaoh_deal" }
    ]
  },

  crypt_pharaoh_talk: {
    scene: "crypt",
    text:
      "The pharaoh looks at you with eyes like two cold coins — the same look Grimma Maren has, and you wonder if the dead all share a face.\n\n" +
      "'Take it back,' he says. 'I guarded it for a thousand years and I loved it, and loving it is why I could not let it go. The court stole the Ember. I hid the twin. And then I hid here, and forgot how to stop guarding.'\n\n" +
      "He steps aside. 'Take it. Rekindle the cup. And when the warmth returns — remember a priest who finally put down his flame.'",
    setFlag: "crypt_pharaoh_spared",
    choices: [
      { text: "Take the flame. The priest has let go. You hold on for the world.", goto: "crypt_flame_take" },
      { text: "'Come with me. The Capital owes you an apology.'", goto: "crypt_pharaoh_come" }
    ]
  },

  crypt_pharaoh_deal: {
    scene: "crypt",
    text:
      "The pharaoh blinks — a dry, papery sound. 'What's in it for you? Everything. The warmth returns. The crops grow. The village thaws. And you — you are the one who stopped the leak. You are the hero.'\n\n" +
      "He steps aside. 'Take the flame. Rekindle the cup. The court drinks its last. The world warms. And you — you are the hero the village remembers.'\n\n" +
      "The flame pulses once, in recognition. The priest waits. The choice is yours.",
    setFlag: "crypt_pharaoh_spared",
    choices: [
      { text: "Take the flame. The priest has stepped aside. The world needs the warmth.", goto: "crypt_flame_take" },
      { text: "'Come with me. The Capital owes you an apology.'", goto: "crypt_pharaoh_come" }
    ]
  },

  crypt_pharaoh_come: {
    scene: "crypt",
    text:
      "The pharaoh blinks — a dry, papery sound, like parchment folding. 'Come with you. Into the Capital. Where I reigned, where I died, where I forgot how to stop.'\n\n" +
      "He is quiet for a long moment. Then: 'Very well. A priest's last duty is to carry the flame home. Walk with me, traveller, and tell the court their king is tired of ruling.'\n\n" +
      "He settles his shoulders like a man setting down a weight he's carried for a thousand years. The crypt feels warmer. The flame pulses, once, in recognition.",
    setFlag: "crypt_pharaoh_ally",
    choices: [
      { text: "Take the flame. Walk together toward the throne.", goto: "crypt_flame_take" },
      { text: "Ask the priest about the court. Knowledge before war.", goto: "crypt_pharaoh_lore" }
    ]
  },

  crypt_pharaoh_lore: {
    scene: "crypt",
    text:
      "'The court,' the pharaoh says, 'drinks the warmth. They were the king's advisors, then his servants, then his cup. They siphon the Ember's warmth, keep the city comfortable, and let the world freeze.'\n\n" +
      "'The king — Aldric — died two hundred years ago. Refused to stop ruling. His court keeps him comfortable. The Ember is their cup. They drink it through stolen warmth-magic.'\n\n" +
      "He looks at you. 'The tower holds the flame. The throne holds the king. The court holds the leak. Decide.'",
    setFlag: "crypt_pharaoh_lore",
    choices: [
      { text: "Take the flame. Head for the tower. The court drinks its last.", goto: "crypt_flame_take" },
      { text: "Ask about the tower. The flame, the court, the leak. Tell me more.", goto: "tower_start" }
    ]
  },

  crypt_pharaoh_win: {
    scene: "crypt",
    text:
      "The pharaoh is old, and tired, and a thousand years of guarding has made him slow. Your blow lands, and he staggers, and the amber light in the crypt dims like a candle in a draft.\n\n" +
      "'Well struck,' he says, and it sounds like relief. 'The flame is yours. Take it. End my reign. And when the warmth returns — remember a priest who finally put down his flame.'\n\n" +
      "He sinks to the pedestal's foot, and the flame pulses once, in recognition, and waits in your open hands.",
    setFlag: "crypt_pharaoh_felled",
    choices: [
      { text: "Take the flame. The priest has fallen. The world needs the warmth.", goto: "crypt_flame_take" },
      { text: "Bury the priest properly. Even dead kings deserve rest.", goto: "crypt_pharaoh_bury" }
    ]
  },

  crypt_pharaoh_bury: {
    scene: "crypt",
    text:
      "You dig until your hands are blistered and the amber light is low, and you lay the pharaoh in the sand he called home, and you ring the bell once — softly, for mourning.\n\n" +
      "The crypt accepts it. The desert, for once, is quiet in the good way. When you finish, the flame pulses once, in recognition, and waits in your open hands.\n\n" +
      "The walk to the tower is quiet, and the quiet is the good kind.",
    setFlag: "crypt_pharaoh_buried",
    choices: [
      { text: "Take the flame. Head for the tower. The priest is at rest.", goto: "crypt_flame_take" },
      { text: "Rest a moment. The crypt is warm. The tower is high. The choice is hard.", goto: "crypt_flame_take" }
    ]
  },

  crypt_pharaoh_lose: {
    scene: "crypt",
    text:
      "The pharaoh's staff sweeps you off your feet and into the pedestal, and the amber light closes over you like a warm tide —\n\n" +
      "— and then it stops. The pharaoh stands over you, staff raised, and does not strike. He watches you watch him. Then he turns, and the crypt grows cold, and you are left with a broken rib and a strange sense of being pardoned.\n\n" +
      "You drag yourself toward the stair. The desert, it seems, has decided you're not worth the flame. Yet.",
    hp: -10,
    choices: [
      { text: "Push on. Pride is a painkiller. The flame is worth it.", goto: "crypt_pharaoh_talk" },
      { text: "Rest a moment. The crypt is warm. The stair is long. The choice is hard.", goto: "capital_start" }
    ]
  },

  crypt_flame_take: {
    scene: "crypt",
    text:
      "You lift the flame. It is warm — not hot, but warm, like it's been waiting in sunlight for a thousand years and enjoyed it — and it settles into your hands like it was measured for you.\n\n" +
      "The crypt sighs. The amber light fades. The pharaoh, somewhere behind you, says one word — 'thank' or 'finally' or 'go' — and then the crypt is just a crypt again.\n\n" +
      "The flame is the Ember's twin. The Capital is the leak. The world is the cup. And you are, apparently, the one holding the warmth.",
    setFlag: "crypt_flame_taken",
    gives: ["ember_twin"],
    choices: [
      { text: "Head for the tower. The flame is yours. The court drinks its last.", goto: "tower_start" },
      { text: "Head for the throne. The king waits. The leak waits.", goto: "throne_start" }
    ]
  },

  // ---------- TOWER (FINAL BOSS) ----------
  tower_start: {
    scene: "tower",
    text:
      "The tower is high — higher than the castle, higher than the wall, higher than the idea of walls. The stair spirals up, up, up, and the air grows cold, and the cold is the cold of a world without warmth.\n\n" +
      "At the top: a door. Black iron. Carved with a flame that burns downward. And beyond it, the cup — the court's cup, the king's cup, the leak.\n\n" +
      "The door opens before you touch it. The court is waiting. The king is waiting. The leak is waiting. And you are, apparently, the one holding the warmth.",
    choices: [
      { text: "Enter the tower. The court drinks. The king rules. The leak waits.", goto: "tower_court" },
      { text: "Light the Ember's twin at the door. Let the court see what warmth looks like.", requires: { item: "ember_twin" }, takes: ["ember_twin"], goto: "tower_flame_door" },
      { text: "Turn back. The tower is high. The stair is long. The world can freeze.", goto: "ending_final_bad" }
    ]
  },

  tower_court: {
    scene: "tower",
    text:
      "The court is here — the king's advisors, the king's servants, the king's cup — and they are drinking. Not from cups. From the air. From the walls. From the warmth that is not theirs.\n\n" +
      "They see you. They do not blink. They do not stop drinking. And as they drink, the tower grows colder, and the cold is the cold of a world without warmth.\n\n" +
      "A voice — the king's voice, or the court's voice, or the leak's voice: 'The cup is full. The leak is us. The warmth is yours. Decide.'",
    choices: [
      { text: "Fight the court. They drink the warmth. They are the leak. They are for hitting.", fight: { enemy: "cultist", win: "tower_court_win", lose: "tower_court_lose" } },
      { text: "Light the Ember's twin. Let the court see what warmth looks like. Let them remember.", requires: { item: "ember_twin" }, takes: ["ember_twin"], goto: "tower_flame_court" },
      { text: "Call the allies. The fox, the griffon, the witch, the woodcutter — they remember warmth too.", requires: { flag: "forest_ally" }, goto: "tower_allies" }
    ]
  },

  tower_allies: {
    scene: "tower",
    text:
      "You call. Not with voice — with the seal on your hand, the desert's mark, the coast's blessing, the mountains' frost. You call the ones who remember warmth.\n\n" +
      "And they come. The fox spirit, swift and sly. The griffon, feathered and fierce. The witch, broom and bargain. The woodcutter, axe and shield. They gather at the tower's foot, and the court watches, and the court does not blink.\n\n" +
      "The fox looks at you. 'The court drinks. The king rules. The leak waits. We are here. Decide.'",
    setFlag: "tower_allies_called",
    choices: [
      { text: "Fight with allies. The court drinks. The allies remember. Together, you are the warmth.", fight: { enemy: "cultist", win: "tower_allies_win", lose: "tower_allies_lose" } },
      { text: "Light the Ember's twin. The allies watch. The court remembers. The leak stops.", requires: { item: "ember_twin" }, takes: ["ember_twin"], goto: "tower_flame_allies" }
    ]
  },

  tower_flame_door: {
    scene: "tower",
    text:
      "You lift the Ember's twin. The flame — wild, old, the colour of sunrise — catches on the black iron, and the door glows, and the court inside flinches.\n\n" +
      "The door opens. The court sees. The king sees. The leak sees. And for a moment, the tower is warm — not hot, but warm, like it's been waiting in sunlight for a thousand years and enjoyed it.\n\n" +
      "The court does not blink. The king does not rise. The leak waits. And you are, apparently, the one holding the warmth.",
    setFlag: "tower_flame_lit",
    choices: [
      { text: "Enter the tower. The flame is lit. The court remembers. The leak stops.", goto: "tower_court" },
      { text: "Light the flame at the heart of the tower. The court drinks. The king rules. The leak is the cup.", goto: "tower_heart" }
    ]
  },

  tower_flame_court: {
    scene: "tower",
    text:
      "You lift the Ember's twin. The flame — wild, old, the colour of sunrise — fills the tower, and the court flinches, and for a moment they remember: warmth. Summer. The village. The square. The Ember.\n\n" +
      "They do not stop drinking. But they stop. The cups lower. The siphons pause. The court looks at you, and for the first time in two hundred years, they see.\n\n" +
      "The king watches. The leak waits. The court remembers. And you are, apparently, the one holding the warmth.",
    setFlag: "tower_court_remembered",
    choices: [
      { text: "Fight the court. They remember, but they are still the leak. The leak is for stopping.", fight: { enemy: "cultist", win: "tower_court_win", lose: "tower_court_lose" } },
      { text: "Head for the heart of the tower. The king. The cup. The leak. Stop it.", goto: "tower_heart" }
    ]
  },

  tower_flame_allies: {
    scene: "tower",
    text:
      "You lift the Ember's twin. The flame — wild, old, the colour of sunrise — fills the tower, and the allies gather, and the court watches, and the court flinches.\n\n" +
      "The fox spirit sings. The griffon screeches. The witch chants. The woodcutter strikes the ground with his axe. And the tower — the court, the king, the leak — trembles.\n\n" +
      "The court does not blink. The king does not rise. The leak waits. And you are, apparently, the one holding the warmth — and the allies, and the flame.",
    setFlag: "tower_flame_allies_lit",
    choices: [
      { text: "Fight with allies and flame. The court drinks. The allies remember. Together, you stop the leak.", fight: { enemy: "cultist", win: "tower_allies_win", lose: "tower_allies_lose" } },
      { text: "Head for the heart of the tower. The king. The cup. The leak. Stop it — together.", goto: "tower_heart" }
    ]
  },

  tower_court_win: {
    scene: "tower",
    text:
      "The court falls — one by one, cup by cup, siphon by siphon — and the tower grows warm, and the warmth is the warmth of a world remembering.\n\n" +
      "The king watches. He does not rise. He does not defend. He waits, and when you reach the heart of the tower, he says: 'The leak is me. The cup is me. The tower is me. Stop it, and the world warms.'\n\n" +
      "The heart of the tower: a pedestal, a flame, a cup. The Ember's twin, waiting to be relit. The court, fallen. The king, tired. The leak, yours to stop.",
    setFlag: "tower_court_felled",
    choices: [
      { text: "Relight the Ember. The cup is full. The leak stops. The world warms.", goto: "tower_ember_relight" },
      { text: "Ask the king about the leak. Knowledge before the end.", goto: "tower_king_leak" }
    ]
  },

  tower_allies_win: {
    scene: "tower",
    text:
      "The court falls — one by one, cup by cup, siphon by siphon — and the allies stand beside you, and the tower grows warm, and the warmth is the warmth of a world remembering.\n\n" +
      "The fox spirit sings. The griffon screeches. The witch chants. The woodcutter strikes the ground with his axe. And the king — tired, cold, two hundred years of ruling — watches, and does not rise.\n\n" +
      "The heart of the tower: a pedestal, a flame, a cup. The Ember's twin, waiting to be relit. The court, fallen. The allies, standing. The leak, yours to stop.",
    setFlag: "tower_allies_won",
    choices: [
      { text: "Relight the Ember. The cup is full. The leak stops. The world warms.", goto: "tower_ember_relight" },
      { text: "Ask the allies about the leak. Knowledge before the end.", goto: "tower_allies_leak" }
    ]
  },

  tower_court_lose: {
    scene: "tower",
    text:
      "The court's siphons sweep you off your feet and into the wall, and the cold closes over you like a tide —\n\n" +
      "— and then it stops. The court stands over you, siphons raised, and does not strike. They watch you watch them. Then they turn, and the tower grows cold, and you are left with a broken rib and a strange sense of being pardoned.\n\n" +
      "The king watches. 'The leak is me,' he says. 'The cup is me. The tower is me. Stop it, and the world warms. Decide.'",
    hp: -10,
    choices: [
      { text: "Push on. Pride is a painkiller. The leak is worth it.", goto: "tower_heart" },
      { text: "Rest a moment. The tower is cold. The stair is long. The choice is hard.", goto: "tower_court" }
    ]
  },

  tower_allies_lose: {
    scene: "tower",
    text:
      "The court's siphons sweep you off your feet and into the wall, and the cold closes over you like a tide —\n\n" +
      "— and then the allies arrive. The fox spirit sings. The griffon screeches. The witch chants. The woodcutter strikes the ground with his axe. And the court flinches, and the siphons pause, and the cold retreats.\n\n" +
      "The king watches. 'The leak is me,' he says. 'The cup is me. The tower is me. Stop it, and the world warms. Decide.'",
    hp: -8,
    choices: [
      { text: "Push on. The allies are here. The leak is worth it.", goto: "tower_heart" },
      { text: "Rest a moment. The allies are tired. The tower is cold. The choice is hard.", goto: "tower_court" }
    ]
  },

  tower_heart: {
    scene: "tower",
    text:
      "The heart of the tower: a pedestal, a flame, a cup. The Ember's twin, waiting to be relit. The court, fallen or drinking. The king, tired or ruling. The leak, yours to stop.\n\n" +
      "The king rises — slowly, coldly, two hundred years of ruling made flesh — and he looks at you with eyes like two cold coins. 'The cup is full,' he says. 'The leak is us. The warmth is yours. Decide.'\n\n" +
      "The flame pulses once, in recognition. The cup waits. The leak waits. And you are, apparently, the one holding the warmth.",
    choices: [
      { text: "Relight the Ember. The cup is full. The leak stops. The world warms.", goto: "tower_ember_relight" },
      { text: "Fight the king. He is the leak. The leak is for stopping.", fight: { enemy: "lich", win: "tower_king_win", lose: "tower_king_lose" } },
      { text: "Drink. The cup is full. The seat is warm. The world can freeze.", goto: "ending_final_bad" }
    ]
  },

  tower_king_leak: {
    scene: "tower",
    text:
      "'The leak,' the king says, 'is me. I died two hundred years ago. Refused to stop ruling. My court drinks the warmth — the Ember's warmth — and keeps the city comfortable while the world outside freezes.'\n\n" +
      "'The Ember is in the cup. The cup is in the tower. The tower is me. Stop the leak, and the world warms. Let the leak run, and the world freezes. The choice. The leak. The world. Decide.'\n\n" +
      "The flame pulses once, in recognition. The cup waits. The king waits. And you are, apparently, the one holding the warmth.",
    setFlag: "tower_king_leak_known",
    choices: [
      { text: "Relight the Ember. The cup is full. The leak stops. The world warms.", goto: "tower_ember_relight" },
      { text: "Fight the king. He is the leak. The leak is for stopping.", fight: { enemy: "lich", win: "tower_king_win", lose: "tower_king_lose" } }
    ]
  },

  tower_allies_leak: {
    scene: "tower",
    text:
      "'The leak,' the fox spirit says, 'is the king. He died two hundred years ago. Refused to stop ruling. His court drinks the warmth — the Ember's warmth — and keeps the city comfortable while the world outside freezes.'\n\n" +
      "'The Ember is in the cup. The cup is in the tower. The tower is the king. Stop the leak, and the world warms. Let the leak run, and the world freezes. The choice. The leak. The world. Decide.'\n\n" +
      "The flame pulses once, in recognition. The cup waits. The allies wait. And you are, apparently, the one holding the warmth.",
    setFlag: "tower_allies_leak_known",
    choices: [
      { text: "Relight the Ember. The cup is full. The leak stops. The world warms.", goto: "tower_ember_relight" },
      { text: "Fight the king with allies. He is the leak. The leak is for stopping.", fight: { enemy: "lich", win: "tower_king_win", lose: "tower_king_lose" } }
    ]
  },

  tower_king_win: {
    scene: "tower",
    text:
      "The king falls — slowly, coldly, two hundred years of ruling made flesh — and the tower grows warm, and the warmth is the warmth of a world remembering.\n\n" +
      "'Well struck,' he says, and it sounds like relief. 'The leak is mine. The cup is mine. The tower is mine. Stop it, and the world warms.'\n\n" +
      "He sinks to the pedestal's foot, and the flame pulses once, in recognition, and waits in your open hands.",
    setFlag: "tower_king_felled",
    choices: [
      { text: "Relight the Ember. The cup is full. The leak stops. The world warms.", goto: "tower_ember_relight" },
      { text: "Bury the king properly. Even dead kings deserve rest.", goto: "tower_king_bury" }
    ]
  },

  tower_king_bury: {
    scene: "tower",
    text:
      "You dig until your hands are blistered and the tower is warm, and you lay the king in the sand he called home, and you ring the bell once — softly, for mourning.\n\n" +
      "The tower accepts it. The desert, for once, is quiet in the good way. When you finish, the flame pulses once, in recognition, and waits in your open hands.\n\n" +
      "The walk to the heart is quiet, and the quiet is the good kind.",
    setFlag: "tower_king_buried",
    choices: [
      { text: "Relight the Ember. The cup is full. The leak stops. The world warms.", goto: "tower_ember_relight" },
      { text: "Rest a moment. The tower is warm. The heart is here. The choice is hard.", goto: "tower_ember_relight" }
    ]
  },

  tower_king_lose: {
    scene: "tower",
    text:
      "The king's staff sweeps you off your feet and into the pedestal, and the cold closes over you like a tide —\n\n" +
      "— and then it stops. The king stands over you, staff raised, and does not strike. He watches you watch him. Then he turns, and the tower grows cold, and you are left with a broken rib and a strange sense of being pardoned.\n\n" +
      "You drag yourself toward the heart. The king, it seems, has decided you're not worth the leak. Yet.",
    hp: -12,
    choices: [
      { text: "Push on. Pride is a painkiller. The leak is worth it.", goto: "tower_heart" },
      { text: "Rest a moment. The tower is cold. The heart is here. The choice is hard.", goto: "tower_ember_relight" }
    ]
  },

  tower_ember_relight: {
    scene: "tower",
    text:
      "You lift the Ember's twin. The flame — wild, old, the colour of sunrise — catches on the dry wick, and the cup roars to life, and the tower fills with warmth.\n\n" +
      "The court flinches. The king sighs. The leak — the leak stops. The warmth returns. The world warms. And you are, apparently, the one who stopped the leak.\n\n" +
      "The Ember is relit. The Ember is home. The world is the cup. And you are, finally, done.",
    setFlag: ["ember_kindled"],
    choices: [
      { text: "The Ember is relit. The world warms. The story ends — or begins.", goto: "ending_final_good" },
      { text: "Stay. The tower is warm. The court is fallen. The king is tired. Maybe you are the keeper.", goto: "ending_final_secret" },
      { text: "Walk out with the allies. The Capital is yours. The warmth is yours. The story is complete.", goto: "ending_final_ally" },
      { text: "Claim the Capital. The court is fallen. The king is tired. The city is yours.", goto: "ending_final_capital" }
    ]
  },

  // ---------- CAPITAL ENDINGS ----------
  ending_final_good: {
    scene: "ending_good",
    text:
      "The Ember burns in the tower. The court drinks its last. The king rests. The leak stops. The world warms.\n\n" +
      "You walk out of the Capital into a city that remembers warmth. The streets are warm. The squares are warm. The people — the ones who still blink — they see you, and they smile, and they remember.\n\n" +
      "The village is warm. The crops grow. The world is the cup. And you are, finally, the one who stopped the leak. The Ember is home. The story is yours.",
    ending: { id: "ending_final_good", title: "The Ember Returns", kind: "good" },
    choices: []
  },

  ending_final_bad: {
    scene: "ending_bad",
    text:
      "The cup is full. The seat is warm. The world can freeze. You drink — not from a cup, but from the air, from the walls, from the warmth that is not yours.\n\n" +
      "The court watches. The king watches. The leak — the leak is you. The warmth is yours. The world freezes. And you are, finally, comfortable.\n\n" +
      "Emberfall grows colder. The Ember stays stolen. The village freezes. The court drinks. And the world — the world is the cup, and the cup is leaking, and you are, finally, part of the leak.",
    ending: { id: "ending_final_bad", title: "The Leak Runs Dry", kind: "bad" },
    choices: []
  },

  ending_final_secret: {
    scene: "ending_good",
    text:
      "You stay. The tower is warm. The court is fallen. The king is tired. And you are, apparently, the one who holds the warmth.\n\n" +
      "The Ember burns in the cup. The tower is your throne. The court is your cup. The king is your memory. And the world — the world is the cup, and the cup is full, and you are the keeper.\n\n" +
      "Emberfall grows warmer. The village thaws. The crops grow. The people remember. And you — you are the keeper of the tower, the holder of the flame, the one who stopped the leak and stayed.\n\n" +
      "The story is yours. The Ember is yours. The world is yours. And the tower — the tower is warm, and the keeper is you, and the leak is stopped, and the story is, finally, complete.",
    ending: { id: "ending_final_secret", title: "The Keeper of the Tower", kind: "secret" },
    choices: []
  },

  ending_final_capital: {
    scene: "ending_good",
    text:
      "The Ember burns in the tower. The court drinks its last. The king rests. The leak stops. The world warms.\n\n" +
      "You walk out of the Capital into a city that remembers warmth. The streets are warm. The squares are warm. The people — the ones who still blink — they see you, and they smile, and they remember.\n\n" +
      "The village is warm. The crops grow. The world is the cup. And you are, finally, the one who stopped the leak. The Ember is home. The story is yours. The Capital is yours. And the warmth — the warmth is yours, and the world is yours, and the story is, finally, complete.",
    ending: { id: "ending_final_capital", title: "The Capital's Champion", kind: "good" },
    choices: []
  },

  ending_final_ally: {
    scene: "ending_good",
    text:
      "The Ember burns in the tower. The court drinks its last. The king rests. The leak stops. The world warms.\n\n" +
      "And the allies — the fox, the griffon, the witch, the woodcutter — they stand beside you, and they smile, and they remember.\n\n" +
      "The village is warm. The crops grow. The world is the cup. And you are, finally, the one who stopped the leak — and the allies, and the flame, and the warmth.\n\n" +
      "The Ember is home. The story is yours. The allies are yours. And the warmth — the warmth is yours, and the world is yours, and the story is, finally, complete.",
    ending: { id: "ending_final_ally", title: "The Alliance's Victory", kind: "good" },
    choices: []
  }
});