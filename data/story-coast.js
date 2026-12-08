// Emberfall — story: coast region
// Scenes: coast, ship, underwater, crossroads, ending_good, ending_bad
// 28 nodes, 4 internal branches, fights: crab, reefshark, drowned_sailor, kraken (boss)
window.STORY = window.STORY || { start: "intro", nodes: {} };
var STORY_NODES = window.STORY.nodes;
Object.assign(STORY_NODES, {

  coast_start: {
    scene: "coast",
    text:
      "The cliff road ends at a grey sea that does not freeze, which is the second wrong thing about this winter. The first is the gulls: they scream like they're being paid by the syllable.\n\n" +
      "Below, a harbour of broken boats and mended nets. A jetty stretches out into the water like an invitation. And out past the breakers, something the size of a hill is sleeping on its side, because islands are for people who plan to stay.\n\n" +
      "A signpost, salt-blasted: 'FERRY — SCHEDULE UNCERTAIN. KRACKEN — SCHEDULED NEVER. (OFFICIALLY.)'",
    choices: [
      { text: "Walk down to the harbour. Boats, people, information. In that order.", goto: "coast_harbour" },
      { text: "Climb the sea stack for a view of the 'hill' on the water.", goto: "coast_stack" },
      { text: "Follow the fisher's path along the cliffs. Coastal walks are never just walks.", goto: "coast_cliffpath" },
      { text: "The sea gives you the creeps. Back to the Crossroads.", goto: "crossroads" }
    ]
  },

  coast_harbour: {
    scene: "coast",
    text:
      "The harbour is half frozen and fully stubborn, like the tavern back home but with more salt and fewer opinions about soup.\n\n" +
      "An old fisherwoman mends a net with the efficiency of someone who has outlived three husbands and two fleets. Her boat — 'THE SECOND THOUGHT' — is the only one that looks seaworthy. Her dog watches you with the same expression as the tavern cat.\n\n" +
      "'You're the Capital-bound,' she says, before you've spoken. 'Everyone in a hurry is. The ferry runs at low tide, if it runs. The kraken sleeps past the breakers. And the lighthouse has been dark for a month, which is how ships get lost.'",
    choices: [
      { text: "Ask about the ferry. You need to get past the breakers.", goto: "coast_ferry_ask" },
      { text: "Ask about the lighthouse. Dark lighthouses are how stories start going wrong.", goto: "coast_lighthouse_ask" },
      { text: "Offer to help mend nets. Work first, questions later. The desert camel would approve.", goto: "coast_help_nets" }
    ]
  },

  coast_help_nets: {
    scene: "coast",
    text:
      "You sit beside the fisherwoman and mend. Your knots are terrible. Her knots are the knots of someone who has tied every knot there is and several that should not exist.\n\n" +
      "After an hour, she sighs — the sigh of a woman who has adopted someone without asking. 'You're hopeless. Fine. Take this.' She presses a hook into your hand, carved from whale bone, older than the harbour.\n\n" +
      "'My father's. It catches what shouldn't be caught. The kraken, allegedly. Use it well, and the sea owes you one. Use it badly, and the sea keeps the hook.'",
    gives: ["whale_hook"],
    setFlag: "coast_hook",
    choices: [
      { text: "Ask about the ferry. The sea owes you one; the ferry should too.", goto: "coast_ferry_ask" },
      { text: "Ask about the lighthouse. Dark lighthouses are how ships get lost.", goto: "coast_lighthouse_ask" },
      { text: "Ask about the kraken. The hook was 'allegedly' for it. You want details.", goto: "coast_kraken_ask" }
    ]
  },

  coast_ferry_ask: {
    scene: "coast",
    text:
      "'The ferry,' she says, 'runs at low tide. If it runs. The boy who rows it — his name's Tam, he's seventeen, and he's afraid of exactly one thing, which is the deep. The deep is where the kraken sleeps.'\n\n" +
      "She spits into the grey water. 'The island past the breakers has a lighthouse. It's been dark for a month. Ships don't come back from behind it. Neither do fishers. Neither do excuses.'\n\n" +
      "She looks at you. 'You can hire THE SECOND THOUGHT for a crossing. Or you can swim. I don't recommend swimming. I recommend the ferry. I am recommending the ferry very hard.'",
    setFlag: "coast_ferry_known",
    choices: [
      { text: "Hire the ferry. Tam, the deep, and a hook that catches krakens. Sounds fine.", goto: "coast_ferry" },
      { text: "Ask about the lighthouse first. What's behind it?", goto: "coast_lighthouse_ask" },
      { text: "Swim. You've been in worse pools than a grey sea.", goto: "coast_swim" }
    ]
  },

  coast_lighthouse_ask: {
    scene: "coast",
    text:
      "'The lighthouse,' the fisherwoman says, and her hands stop mending. 'Was lit for a hundred years. Then a month ago, dark. No storm, no fog, no reason. Just... off.'\n\n" +
      "She resumes mending, faster. 'My brother rowed out to look. He didn't come back. His boat came back. Rowing empty, oars lashed, and a note in the bow: \"THE KEEPER SINGS. DO NOT LISTEN.\"' \n\n" +
      "She looks at you. 'Ships don't come back from behind the lighthouse. Neither do fishers. Neither do excuses. The ferry runs at low tide. Decide.'",
    setFlag: "coast_lighthouse_known",
    choices: [
      { text: "Hire the ferry. The note said 'do not listen'. You'll practice.", goto: "coast_ferry" },
      { text: "Swim. The note said 'do not listen'. Swimming is mostly not listening.", goto: "coast_swim" },
      { text: "Ask about the kraken. The island, the keeper, the song — it's all connected.", goto: "coast_kraken_ask" }
    ]
  },

  coast_kraken_ask: {
    scene: "coast",
    text:
      "'The kraken,' she says, 'is old. Older than the harbour, older than the lighthouse, older than the idea of harbours. It sleeps past the breakers, and the keeper — whatever the keeper is — sings it to sleep.'\n\n" +
      "She cuts her thread with her teeth. 'The song stopped a month ago. That's why the lighthouse is dark. That's why ships don't come back. Without the song, the kraken doesn't sleep, and without the kraken sleeping, the sea doesn't keep its side of the bargain.'\n\n" +
      "She looks at you. 'The sea's bargain is simple: it keeps the coast safe, if the coast keeps the song. Break the song, and the sea takes back the harbour. You see the problem.'",
    setFlag: "coast_song_known",
    choices: [
      { text: "Hire the ferry. You'll find the keeper and restart the song.", goto: "coast_ferry" },
      { text: "Ask what the keeper is. 'Whatever the keeper is' is not a comfort.", goto: "coast_keeper_what" }
    ]
  },

  coast_keeper_what: {
    scene: "coast",
    text:
      "'The keeper,' she says slowly, 'is the lighthouse's keeper. A person. Was a person. Has been keeping the light for a hundred years, which is longer than any person keeps anything.'\n\n" +
      "She shrugs, the shrug of a woman who has outlived three husbands and two fleets. 'Could be a curse. Could be a job. Could be both — the sea's jobs are always both. My brother went to find out. His boat came back. The note said the keeper sings.'\n\n" +
      "She looks at you. 'The ferry runs at low tide. The song is the coast's side of the bargain. Decide, Capital-bound.'",
    setFlag: "coast_keeper_known",
    choices: [
      { text: "Hire the ferry. Find the keeper. Restart the song.", goto: "coast_ferry" },
      { text: "Swim. The note said 'do not listen'. You'll practice.", goto: "coast_swim" }
    ]
  },

  coast_stack: {
    scene: "coast",
    text:
      "The sea stack is a finger of rock poking out of the grey water, and from its top you can see everything: the harbour, the jetty, the breakers — and the 'hill' on the water.\n\n" +
      "It is not a hill. It is a back. A back the size of a cathedral, scaled in barnacles, rising and falling with a breath that takes a minute per cycle. The kraken. Sleeping. Or pretending to.\n\n" +
      "As you climb down, something lands on your shoulder: a gull with one good eye and a voice like a docker. 'You're the one going to the Capital,' it says. 'I'm the coast's memory. Shall we make a deal?'",
    choices: [
      { text: "'Deal.' Gull spirits never offer deals for free, but they always mean something.", goto: "coast_gull_deal" },
      { text: "Shoo it off. Talking birds are how stories start going wrong.", goto: "coast_harbour" },
      { text: "Ask the gull what it is first. Manners cost nothing.", goto: "coast_gull_polite" }
    ]
  },

  coast_gull_polite: {
    scene: "coast",
    text:
      "The gull blinks, delighted. 'Manners! From the Capital-bound! How novel. Very well: I am the coast's memory, and you are its guest. Guests who ask questions get gifts. Guests who don't get eaten by metaphor.'\n\n" +
      "It nuzzles your hand with a beak that smells of fish. 'Take this feather. Wear it well. And when the sea turns on you — and it will — remember that the gull helped a human once. That's worth something out here.'\n\n" +
      "The feather is grey, strong, and warm, which is the coast's way of saying 'you're welcome'.",
    setFlag: "coast_ally",
    gives: ["gull_feather"],
    choices: [
      { text: "Thank the gull and head for the harbour.", goto: "coast_harbour" },
      { text: "Ask the gull about the lighthouse.", goto: "coast_gull_lore" }
    ]
  },

  coast_gull_deal: {
    scene: "coast",
    text:
      "'Straight to business. I like you.' The gull produces a feather from between one wing and another, as if it had been waiting to be asked. 'A promise, worn on a finger. Wear it, and the sea will make one mistake in your favour.'\n\n" +
      "'One mistake. Not two. The kraken counts carefully.'\n\n" +
      "It melts back into the sky without flying anywhere, which is somehow worse than if it had flown.",
    setFlag: "coast_ally",
    gives: ["gull_feather"],
    choices: [
      { text: "Take the feather and head for the harbour.", goto: "coast_harbour" },
      { text: "Head for the cliffs while the gull is watching.", goto: "coast_cliffpath" }
    ]
  },

  coast_gull_lore: {
    scene: "coast",
    text:
      "'The lighthouse?' The gull's one good eye narrows. 'A wound with a tower. Something is drinking the coast the way the Capital drinks the world — slowly, politely, and completely. At its heart stands a keeper that used to be a person. Now it just stands, and everything around it forgets how to sing.'\n\n" +
      "'Kill it or wake it. Those are the options. The coast has run out of a third.'\n\n" +
      "It vanishes into the sky. You are fairly sure it was smiling.",
    setFlag: "coast_ally",
    gives: ["gull_feather"],
    choices: [
      { text: "Head for the harbour. Time to meet the keeper.", goto: "coast_harbour" },
      { text: "Prepare first — find the fisherwoman. Allies before lighthouses.", goto: "coast_harbour" }
    ]
  },

  coast_cliffpath: {
    scene: "coast",
    text:
      "The fisher's path clings to the cliff like a barnacle with opinions, and the sea below throws spray that tastes of salt and bad decisions.\n\n" +
      "Halfway along, a cave mouth yawns — dark, damp, and smelling of fish. From inside: a sound. Not waves. Not gulls. Something between a song and a cough, repeated with the dedication of a lighthouse keeper who has run out of everything else.\n\n" +
      "The path continues. The cave waits. The song, you suspect, is the keeper's.",
    choices: [
      { text: "Enter the cave. The song is the coast's problem. Time to meet it.", goto: "coast_cave" },
      { text: "Keep walking. The harbour has answers, and answers have soup.", goto: "coast_harbour" },
      { text: "Throw a rock into the cave. See what sings back. Science.", goto: "coast_cave_rock" }
    ]
  },

  coast_cave_rock: {
    scene: "coast",
    text:
      "You throw a rock into the cave. It echoes, bounces, and lands in water with a splash that sounds suspiciously like 'oi'.\n\n" +
      "A voice from the dark, wet and tired: 'If that's a fish, I'm not interested. If that's a person, bring a light. If that's the Capital, bring an excuse.'\n\n" +
      "The song resumes — off-key, coughing, and unmistakably lonely.",
    choices: [
      { text: "Enter the cave with your hands up. 'Person. Capital-bound. Brought an excuse.'", goto: "coast_cave" },
      { text: "Keep walking. The harbour has answers, and answers have soup.", goto: "coast_harbour" }
    ]
  },

  coast_cave: {
    scene: "coast",
    text:
      "The cave is a throat of wet stone, and at its end, a pool lit by something that is not light — a glow, blue and cold, rising from the water like the sea is breathing.\n\n" +
      "In the pool: a figure. Not a keeper. Not a person. Something between — scaled, gilled, with eyes like two cold coins and a mouth that does not move when it sings.\n\n" +
      "'You're the Capital-bound,' it says, and the song stops. 'Everyone in a hurry is. The lighthouse is dark. The kraken is waking. The sea is keeping score. Choose.'",
    choices: [
      { text: "'I'm here to restart the song. What do you need?'", goto: "coast_singer_help" },
      { text: "'The keeper. The lighthouse. The song. Explain. Fast.'", goto: "coast_singer_lore" },
      { text: "Attack. It's a monster in a pool. Monsters are for hitting.", fight: { enemy: "drowned_sailor", win: "coast_singer_win", lose: "coast_singer_lose" } }
    ]
  },

  coast_singer_help: {
    scene: "coast",
    text:
      "'The song?' The figure in the pool blinks — a slow, wet sound, like a boat pulling anchor. 'The song is mine. I sang it for a hundred years. Then the lighthouse went dark, and the kraken woke, and the song... stuck.'\n\n" +
      "It rises from the water, and it is not frightening. It is, above all, tired. 'The lighthouse needs a flame. The harbour needs a ferry. The coast needs a song. You can bring all three, or you can bring none, and the sea will keep its side of the bargain either way.'\n\n" +
      "It looks at you. 'The bargain is simple: the coast keeps the sea safe, if the coast keeps the song. Break the song, and the sea takes back the harbour.'",
    setFlag: "coast_singer_met",
    choices: [
      { text: "'I'll bring the flame. Where's the lighthouse?'", goto: "coast_singer_flame" },
      { text: "'The ferry. Tam. He's seventeen and afraid of the deep. He can row.'", goto: "coast_singer_ferry" },
      { text: "'The song. Teach it to me. I'll sing it myself.'", goto: "coast_singer_teach" }
    ]
  },

  coast_singer_lore: {
    scene: "coast",
    text:
      "'The keeper,' the figure says, 'was me. A person. Then the sea took me — not cruelly, but completely. I am the coast's memory now, and the memory is wet.'\n\n" +
      "It gestures at the pool. 'The lighthouse is my job. The song is my lullaby. The kraken is my child. And the Capital —' it flinches, a wet sound, like a boat hitting a rock — 'the Capital is drinking the warmth, and the warmth is what keeps the song warm.'\n\n" +
      "It looks at you. 'The bargain is simple: the coast keeps the sea safe, if the coast keeps the song. Break the song, and the sea takes back the harbour. You see the problem.'",
    setFlag: ["coast_singer_met", "coast_singer_lore"],
    choices: [
      { text: "'I'll restart the song. What do you need?'", goto: "coast_singer_help" },
      { text: "'The flame. The lighthouse. Where?'", goto: "coast_singer_flame" }
    ]
  },

  coast_singer_flame: {
    scene: "coast",
    text:
      "'The flame,' the singer says, 'is in the lighthouse. Or was. A month ago, the keeper — me — went dark, and the flame went with me. Now the lighthouse is just a tower, and the tower is just a target.'\n\n" +
      "It rises from the pool, and it is not frightening. It is, above all, tired. 'The flame is the coast's warmth. Without it, the song is cold. Without the song, the kraken wakes. Without the kraken sleeping, the sea doesn't keep its side of the bargain.'\n\n" +
      "It looks at you. 'The ferry runs at low tide. The lighthouse is past the breakers. The flame is... somewhere. Decide.'",
    setFlag: "coast_flame_known",
    choices: [
      { text: "Hire the ferry. The lighthouse, the flame, the song. Got it.", goto: "coast_ferry" },
      { text: "Swim. The note said 'do not listen'. You'll practice.", goto: "coast_swim" }
    ]
  },

  coast_singer_ferry: {
    scene: "coast",
    text:
      "'Tam,' the singer says, and the name comes out like a prayer. 'He rows. He's afraid. He's seventeen. He's exactly the kind of brave that breaks.'\n\n" +
      "It sinks back into the pool, and the glow dims. 'The ferry runs at low tide. The lighthouse is past the breakers. The kraken sleeps — or doesn't. The song is stuck. The sea is keeping score.'\n\n" +
      "It looks at you with eyes like two cold coins. 'The bargain is simple. The coast keeps the sea safe, if the coast keeps the song. Decide, Capital-bound.'",
    setFlag: "coast_ferry_known",
    choices: [
      { text: "Hire the ferry. Tam, the deep, and a hook that catches krakens.", goto: "coast_ferry" },
      { text: "Swim. The note said 'do not listen'. You'll practice.", goto: "coast_swim" }
    ]
  },

  coast_singer_teach: {
    scene: "coast",
    text:
      "'Teach it to you?' The singer blinks — a slow, wet sound. 'The song is not taught. It is remembered. The coast remembers it, the sea remembers it, and the kraken remembers it. You —' it looks at you, really looks — 'you are not of the coast. But you could learn.'\n\n" +
      "It sings. One note. The cave hums. The pool ripples. The note is not beautiful — it is old, and tired, and it carries the weight of a hundred years of keeping.\n\n" +
      "'Remember it,' the singer says. 'When the lighthouse is dark, and the kraken is waking, and the sea is keeping score — remember the note.'",
    setFlag: "coast_song_learned",
    gives: ["song_shell"],
    choices: [
      { text: "Hire the ferry. The note, the lighthouse, the song. Got it.", goto: "coast_ferry" },
      { text: "Swim. The note said 'do not listen'. You'll practice — by remembering.", goto: "coast_swim" }
    ]
  },

  coast_singer_win: {
    scene: "coast",
    text:
      "The singer goes down in a spray of pool water and blue glow, and the cave goes silent — not the good kind of silent, the kind that means something has stopped.\n\n" +
      "In the pool, where the singer floated: a shell. Spiral, blue, warm to the touch. And a voice, fading: 'The song... was mine... now it's... yours... the lighthouse... the flame...'\n\n" +
      "The shell pulses once, in recognition. The coast's memory, it seems, has passed to you. The weight of it is wet.",
    setFlag: "coast_singer_felled",
    gives: ["song_shell"],
    choices: [
      { text: "Take the shell and head for the harbour. The coast is yours now.", goto: "coast_harbour" },
      { text: "Bury the singer properly. It deserved better than a cave.", goto: "coast_singer_bury" }
    ]
  },

  coast_singer_bury: {
    scene: "coast",
    text:
      "You dig until your hands are blistered and the tide is low, and you lay the singer in the sand it called home, and you sing the note — the one note, the old one, the tired one.\n\n" +
      "The sand accepts it. The sea, for once, is quiet in the good way. When you finish, a single blue shell glints where the singer's heart was. You take it. It's not much. It's exactly enough.\n\n" +
      "The walk to the harbour is quiet, and the quiet is the good kind.",
    gives: ["song_shell"],
    setFlag: "coast_singer_buried",
    choices: [
      { text: "Head to the harbour. The singer is at rest. The coast is waiting.", goto: "coast_harbour" },
      { text: "Head for the lighthouse. The singer is at rest, but the lamp is dark.", goto: "coast_lighthouse" }
    ]
  },

  coast_singer_lose: {
    scene: "coast",
    text:
      "The singer's hand sweeps you off your feet and into the pool, and the water closes over you like a cold tide —\n\n" +
      "— and then it stops. The singer stands over you, and does not strike. It watches you watch it. Then it turns, and the cave grows cold, and you are left with a bruised rib and a strange sense of being pardoned.\n\n" +
      "You drag yourself toward the path. The coast, it seems, has decided you're not worth the song. Yet.",
    hp: -8,
    choices: [
      { text: "Limp to the harbour. The coast can wait. You can't — not like this.", goto: "coast_harbour" },
      { text: "Push on. Pride is a painkiller. The song is worth it.", goto: "coast_cave" }
    ]
  },

  // ---------- FERRY / SWIM / SEA ----------
  coast_ferry: {
    scene: "coast",
    text:
      "THE SECOND THOUGHT is a fishing boat with a patched hull and a painted eye on the bow, and its owner, Tam, is seventeen, broad-shouldered, and afraid of exactly one thing: the deep.\n\n" +
      "'Low tide's in an hour,' he says, coiling a rope with more care than the rope has earned. 'Fare's five gold, or a reason. The island's a day's row each way. The lighthouse's been dark a month. My cousin rowed out to look. His boat came back. The note said the keeper sings.'\n\n" +
      "He looks at you. 'So. Five gold, a reason, or you can swim. I don't recommend swimming. I recommend the ferry. I am recommending the ferry very hard.'",
    choices: [
      { text: "Pay the fare. Five gold, no questions, one boat.", requires: { gold: 5 }, gold: -5, goto: "coast_row" },
      { text: "Give him a reason: 'The Ember's stolen. The world's freezing. I'm going to the Capital. Your cousin's boat came back — because it wanted to.'", goto: "coast_tam_reason" },
      { text: "Offer the whale hook. 'My father's. It catches what shouldn't be caught.'", requires: { item: "whale_hook" }, takes: ["whale_hook"], goto: "coast_tam_hook" },
      { text: "Swim instead. The ferry is for people who plan to come back.", goto: "coast_swim" }
    ]
  },

  coast_tam_reason: {
    scene: "coast",
    text:
      "Tam listens. He coils the rope. He looks at the sea, then at you, then at the sea again.\n\n" +
      "'My cousin didn't come back,' he says. 'But his boat did. And the note said the keeper sings. So either the keeper sings and the boat came back empty, or the keeper doesn't sing and the boat came back... for a reason.'\n\n" +
      "He stands, and the fear in him does not vanish, but it sits down and shuts up. 'Free passage. I'm coming with you. Someone should row, and someone should be brave, and I'm neither, but I'm persistent.'",
    setFlag: "coast_tam_ally",
    gives: ["healing_potion"],
    choices: [
      { text: "Row out at low tide. Tam, the deep, and a boat named THE SECOND THOUGHT.", goto: "coast_row" },
      { text: "Ask Tam to wait. You'll swim. He's afraid of the deep; you understand.", goto: "coast_swim" }
    ]
  },

  coast_tam_hook: {
    scene: "coast",
    text:
      "Tam takes the hook. He turns it over. He holds it up to the light, and for a moment the fear in him does not vanish, but it sits down and shuts up.\n\n" +
      "'My father's,' he says softly. 'He lost it the winter the fleets didn't come back. I thought it was gone.' He looks at you. 'Free passage. And I'm coming with you. Someone should row, and someone should have the hook, and I'm neither, but I'm persistent.'\n\n" +
      "The hook, in your hand a moment ago, feels lighter. The coast, it seems, has passed it on.",
    setFlag: ["coast_tam_ally", "coast_hook_returned"],
    gives: ["healing_potion"],
    choices: [
      { text: "Row out at low tide. Tam, the deep, and a boat named THE SECOND THOUGHT.", goto: "coast_row" },
      { text: "Ask Tam to wait. You'll swim. He's afraid of the deep; you understand.", goto: "coast_swim" }
    ]
  },

  coast_row: {
    scene: "coast",
    text:
      "THE SECOND THOUGHT cuts through grey water, and the harbour shrinks, and the breakers rise — and then the breakers are behind you, and you are past them, and the sea out here is darker and older and keeps better scores.\n\n" +
      "Tam rows. The deep yawns below. And ahead, the island: black rock, a white tower, and a lighthouse dark for a month.\n\n" +
      "Something vast moves under the surface between you and the island. Not toward you. Not yet. But waking. The breath of it ripples the water in slow, cathedral-sized waves.",
    choices: [
      { text: "Row hard for the island. Past the wake, before it wakes.", goto: "coast_island" },
      { text: "Sing the note. The singer taught it. The shell hums in your pocket. Try it.", requires: { item: "song_shell" }, goto: "coast_row_song" },
      { text: "Ring the sand bell. The camel said bells sing back. Maybe the sea remembers bells.", requires: { flag: "desert_bell" }, goto: "coast_row_bell" }
    ]
  },

  coast_row_song: {
    scene: "coast",
    text:
      "You sing the note. One note. The old one, the tired one. The shell in your pocket hums, and the note comes out wrong — human, flat, a landlubber's attempt at a hundred years of keeping —\n\n" +
      "— and the water goes still. The vast shape below stops moving. Not waking. Not sleeping. Listening.\n\n" +
      "Tam stops rowing. 'Was that —' 'The song,' you say. 'The coast's side of the bargain.' He looks at you like you've grown a second head, and then he rows, quietly, past the listening deep.",
    setFlag: "coast_kraken_calm",
    choices: [
      { text: "Row to the island. The kraken is listening. The lighthouse waits.", goto: "coast_island" },
      { text: "Row back. The coast has heard enough songs for one day.", goto: "coast_harbour" }
    ]
  },

  coast_row_bell: {
    scene: "coast",
    text:
      "The bell rings — a small, bright, impossible sound — and the sea answers. Not with a wave, but with a stillness: the vast shape below stops moving, and the water around THE SECOND THOUGHT goes flat as glass.\n\n" +
      "Tam stops rowing. 'What was that?' 'A bell,' you say. 'The desert's. It sings back.' He looks at you like you've grown a second head, and then he rows, quietly, past the listening deep.\n\n" +
      "The bell falls silent. The sea, it seems, has a sense of symmetry.",
    setFlag: "coast_kraken_calm",
    choices: [
      { text: "Row to the island. The kraken is listening. The lighthouse waits.", goto: "coast_island" },
      { text: "Row back. The desert's bell has sung enough for one day.", goto: "coast_harbour" }
    ]
  },

  coast_swim: {
    scene: "coast",
    text:
      "You swim. The water is cold — not winter-cold, but deep-cold, the kind that remembers being ice and is disappointed about it.\n\n" +
      "Halfway out, something brushes your leg. Not aggressive. Curious. A ridge of barnacle, a slope of scale, a back the size of a cathedral moving past in the grey — and then it's gone, and you're alone with the sound of your own heartbeat and the island ahead.\n\n" +
      "You reach the shingle of the island coughing brine and alive. The lighthouse rises above you, white and dark, and the door at its base is open. Open, and waiting.",
    setFlag: "coast_swam",
    choices: [
      { text: "Enter the lighthouse. The door is open. The keeper sings. Probably.", goto: "coast_lighthouse" },
      { text: "Circle the tower first. Lighthouses have secrets, and secrets have stairs.", goto: "coast_lighthouse_circle" },
      { text: "Dive back into the deep. The kraken brushed your leg. Meet it properly.", goto: "coast_kraken_fight" }
    ]
  },

  coast_island: {
    scene: "coast",
    text:
      "THE SECOND THOUGHT grounds on the island's shingle, and Tam stares at the lighthouse with the expression of someone who has decided not to row back just yet.\n\n" +
      "'I'll wait,' he says. 'One hour. If you're not back in an hour, I'm rowing, and I'm not saying goodbye, I'm just rowing.' He doesn't need to say more. The deep is behind you. The tower is ahead. The hour is ticking.\n\n" +
      "The lighthouse door is open. Open, and waiting. The keeper sings. Or sang. Or is the song.",
    choices: [
      { text: "Enter the lighthouse. The door is open. The hour is ticking.", goto: "coast_lighthouse" },
      { text: "Circle the tower first. Lighthouses have secrets, and secrets have stairs.", goto: "coast_lighthouse_circle" }
    ]
  },

  coast_lighthouse_circle: {
    scene: "coast",
    text:
      "You circle the tower. The stone is barnacled at the base, salt-crusted above, and the door — open, waiting — has a keyhole shaped like a spiral shell.\n\n" +
      "Around the base, carved into the rock: a spiral, repeated, hundreds of times, each one slightly different. A gallery of spirals. A map of songs. And at the centre, worn nearly smooth: a handprint, pressing inward.\n\n" +
      "The keeper leaned here. The keeper waited. The keeper, you suspect, wanted to be found.",
    choices: [
      { text: "Enter the lighthouse. The handprint is an invitation.", goto: "coast_lighthouse" },
      { text: "Use the song shell. Hold it to the keyhole. See if the spiral answers.", requires: { item: "song_shell" }, goto: "coast_lighthouse_shell" }
    ]
  },

  coast_lighthouse_shell: {
    scene: "coast",
    text:
      "You hold the shell to the keyhole. The spiral in the rock glows — blue, cold, and familiar — and the door swings open without being touched.\n\n" +
      "Warm air rolls out. Not warm — cool, but the kind of cool that remembers being warm. From above, a voice: wet, tired, and singing. The note. The one note. The coast's side of the bargain.\n\n" +
      "The door holds open. The coast, it seems, has a sense of theatre. You walk in.",
    setFlag: "coast_lighthouse_opened",
    choices: [
      { text: "Enter the lighthouse. The keeper is singing. The hour is ticking.", goto: "coast_lighthouse" },
      { text: "Circle the tower first. The shell opened the door, but the walls have secrets.", goto: "coast_lighthouse_circle" }
    ]
  },

  // ---------- LIGHTHOUSE / KRAKEN ----------
  coast_lighthouse: {
    scene: "coast",
    text:
      "The lighthouse is a spiral of wet stone going up and up, and the song is louder with every turn — one note, held, the note the singer taught you, and beneath it something else: a second voice, deeper, older, singing the note back.\n\n" +
      "At the top, the lamp room. The great lamp is dark, its lens cracked, its wick dry. And beside it, slumped against the glass, a figure: the keeper. Not a person. Not a monster. Something the sea kept for a hundred years and is finally, slowly, letting go.\n\n" +
      "It looks at you with eyes like two cold coins. 'You're the Capital-bound,' it says. 'Everyone in a hurry is. The lamp is dark. The kraken is waking. The song is stuck. Choose.'",
    choices: [
      { text: "'I'm here to relight the lamp. What do you need?'", goto: "coast_keeper_help" },
      { text: "'The flame. The Ember's twin. The desert has it. I can bring it.'", requires: { flag: "desert_flame_found" }, goto: "coast_keeper_flame" },
      { text: "Attack. It's a monster in a lamp room. Monsters are for hitting.", fight: { enemy: "drowned_sailor", win: "coast_keeper_win", lose: "coast_keeper_lose" } }
    ]
  },

  coast_keeper_help: {
    scene: "coast",
    text:
      "'The lamp?' The keeper blinks — a slow, wet sound, like a boat pulling anchor. 'The lamp needs flame. The flame needs warmth. The warmth —' it flinches, a wet sound, like a boat hitting a rock — 'the Capital is drinking it.'\n\n" +
      "It rises, and it is not frightening. It is, above all, tired. 'The song is my lullaby. The kraken is my child. Without the lamp, the song is cold. Without the song, the kraken wakes. Without the kraken sleeping, the sea doesn't keep its side of the bargain.'\n\n" +
      "It looks at you. 'The flame is in the desert. The Ember's twin. If you have it — light the lamp. If you don't — the coast keeps its side of the bargain, and the sea takes back the harbour.'",
    setFlag: "coast_keeper_met",
    choices: [
      { text: "'I have the flame. The desert gave it to me.' Light the lamp with the Ember's twin.", requires: { item: "ember_twin" }, takes: ["ember_twin"], goto: "coast_lamp_light" },
      { text: "'I don't have it yet. But I'll come back. I promise.'", goto: "coast_keeper_promise" },
      { text: "'The song shell. The singer's shell. Can that light the lamp?'", requires: { item: "song_shell" }, takes: ["song_shell"], goto: "coast_lamp_shell" }
    ]
  },

  coast_keeper_flame: {
    scene: "coast",
    text:
      "'The Ember's twin,' the keeper says, and the note it has been holding wavers. 'The desert has it. The priest hid it. The Capital stole the Ember, and the desert swallowed the twin to keep it safe.'\n\n" +
      "It looks at you with eyes like two cold coins. 'If you have it — light the lamp. The song restarts. The kraken sleeps. The sea keeps its side of the bargain. The coast is safe, and the harbour is safe, and the world is a little warmer.'\n\n" +
      "It slumps against the glass. 'The lamp is dark. The kraken is waking. The hour is ticking. Choose.'",
    setFlag: "coast_keeper_met",
    choices: [
      { text: "Light the lamp with the Ember's twin. The coast's side of the bargain.", requires: { item: "ember_twin" }, takes: ["ember_twin"], goto: "coast_lamp_light" },
      { text: "'I don't have it yet. But I'll come back. I promise.'", goto: "coast_keeper_promise" }
    ]
  },

  coast_keeper_promise: {
    scene: "coast",
    text:
      "'Come back,' the keeper says, and the note it has been holding wavers. 'Everyone says that. The sea keeps promises. The sea keeps scores. And the sea keeps the coast safe — if the coast keeps the song.'\n\n" +
      "It presses a shell into your hand. Spiral, blue, warm to the touch. 'My voice. My lullaby. Take it. When the lamp is dark and the kraken is waking and the sea is keeping score — remember the note.'\n\n" +
      "The shell pulses once, in recognition. The coast's memory, it seems, has passed to you. The weight of it is wet.",
    gives: ["song_shell"],
    setFlag: "coast_keeper_promise",
    choices: [
      { text: "Promise to return. Head for the Crossroads. The flame, the lamp, the song.", goto: "coast_ending_promise" },
      { text: "Ask the keeper about the kraken. Your child. Your lullaby. Your problem.", goto: "coast_keeper_kraken_lore" }
    ]
  },

  coast_keeper_kraken_lore: {
    scene: "coast",
    text:
      "'The kraken,' the keeper says, 'is my child. The sea's child. Old, old as the harbour, old as the idea of harbours. It sleeps when I sing. It wakes when I don't. And when it wakes —' it flinches, a wet sound — 'the sea doesn't keep its side of the bargain.'\n\n" +
      "It looks at you. 'The bargain is simple: the coast keeps the sea safe, if the coast keeps the song. Break the song, and the sea takes back the harbour. You see the problem.'\n\n" +
      "The lamp is dark. The hour is ticking. The choice is yours.",
    setFlag: "coast_kraken_known",
    choices: [
      { text: "Promise to return with the flame. The kraken, the lamp, the song. Got it.", goto: "coast_ending_promise" },
      { text: "Ask how to reach the kraken. The deep, the trench, the fight.", goto: "coast_kraken_fight" }
    ]
  },

  coast_lamp_light: {
    scene: "coast",
    text:
      "You lift the Ember's twin. The flame — wild, old, the colour of sunrise — catches on the dry wick, and the lamp roars to life, and the lens throws a beam of amber light out across the grey sea.\n\n" +
      "The keeper sighs — a wet, tired, relieved sound — and the note it has been holding resolves into a song. The song fills the tower. The song fills the island. The song rolls out across the water in waves of warmth.\n\n" +
      "Below, the vast shape stirs. Not waking. Settling. The breath slows. The cathedral-sized waves smooth. The kraken, sung to sleep, sleeps.",
    setFlag: ["coast_lamp_lit", "coast_seal"],
    choices: [
      { text: "Watch the beam sweep the sea. The coast is safe. The song is restarted.", goto: "coast_ending_lamp" },
      { text: "Give the flame to the lamp and stay. The coast needs a keeper. Maybe you.", goto: "coast_ending_keeper" }
    ]
  },

  coast_lamp_shell: {
    scene: "coast",
    text:
      "You hold the shell to the lamp's wick. The spiral glows — blue, cold, and familiar — and the lamp catches. Not with flame, but with song. The note fills the tower. The note fills the island. The note rolls out across the water in waves of blue light.\n\n" +
      "The keeper sighs — a wet, tired, relieved sound — and the song resolves. Below, the vast shape stirs. Not waking. Settling. The kraken, sung to sleep, sleeps.\n\n" +
      "The lamp burns with the singer's voice. The coast's side of the bargain, kept by a shell and a song. It's not much. It's exactly enough.",
    setFlag: ["coast_lamp_lit", "coast_seal"],
    choices: [
      { text: "Watch the beam sweep the sea. The coast is safe. The song is restarted.", goto: "coast_ending_lamp" },
      { text: "Stay. The coast needs a keeper. The shell needs a voice. Maybe you.", goto: "coast_ending_keeper" }
    ]
  },

  coast_keeper_win: {
    scene: "coast",
    text:
      "The keeper goes down in a spray of pool water and blue glow, and the tower goes silent — not the good kind of silent, the kind that means something has stopped.\n\n" +
      "In the lamp room, where the keeper slumped: a shell. Spiral, blue, warm to the touch. And a voice, fading: 'The song... was mine... now it's... yours... the lamp... the flame...'\n\n" +
      "The shell pulses once, in recognition. The coast's memory, it seems, has passed to you. The weight of it is wet.",
    setFlag: "coast_keeper_felled",
    gives: ["song_shell"],
    choices: [
      { text: "Take the shell and head for the harbour. The coast is yours now.", goto: "coast_harbour" },
      { text: "Bury the keeper properly. It deserved better than a lamp room.", goto: "coast_keeper_bury" }
    ]
  },

  coast_keeper_bury: {
    scene: "coast",
    text:
      "You dig until your hands are blistered and the tide is low, and you lay the keeper in the sand it called home, and you sing the note — the one note, the old one, the tired one.\n\n" +
      "The sand accepts it. The sea, for once, is quiet in the good way. When you finish, a single blue shell glints where the keeper's heart was. You take it. It's not much. It's exactly enough.\n\n" +
      "The walk to the harbour is quiet, and the quiet is the good kind.",
    gives: ["song_shell"],
    setFlag: "coast_keeper_buried",
    choices: [
      { text: "Head to the harbour. The keeper is at rest. The coast is waiting.", goto: "coast_harbour" },
      { text: "Head for the lighthouse. The keeper is at rest, but the lamp is dark.", goto: "coast_lighthouse" }
    ]
  },

  coast_keeper_lose: {
    scene: "coast",
    text:
      "The keeper's hand sweeps you off your feet and into the lamp room's cold stone, and the song closes over you like a tide —\n\n" +
      "— and then it stops. The keeper stands over you, and does not strike. It watches you watch it. Then it turns, and the tower grows cold, and you are left with a bruised rib and a strange sense of being pardoned.\n\n" +
      "You drag yourself toward the stair. The coast, it seems, has decided you're not worth the song. Yet.",
    hp: -8,
    choices: [
      { text: "Limp down the stair. The coast can wait. You can't — not like this.", goto: "coast_island" },
      { text: "Push on. Pride is a painkiller. The song is worth it.", goto: "coast_lighthouse" }
    ]
  },

  // ---------- KRAKEN FIGHT (underwater / boss) ----------
  coast_kraken_fight: {
    scene: "underwater",
    text:
      "The kraken wakes. Not slowly — all at once, like a tide turning, like a cathedral deciding to walk. The water around you goes black, and the black is tentacles, and the tentacles are the size of masts.\n\n" +
      "It does not sing. It does not wait. It reaches for the boat, for the island, for the lamp room, for the coast's side of the bargain — and the sea, without the song, is keeping no scores at all.\n\n" +
      "This is the fight the fisherwoman warned you about. This is the hook that catches krakens. This is the coast's problem, and you are the coast's answer.",
    choices: [
      { text: "Fight the kraken. Hook, feather, and audacity. The coast's answer.", fight: { enemy: "kraken", win: "coast_kraken_win", lose: "coast_kraken_lose" } },
      { text: "Sing the note. The shell hums. The singer taught it. The kraken is the singer's child. Try it mid-fight.", requires: { item: "song_shell" }, goto: "coast_kraken_song" },
      { text: "Ring the sand bell. The camel said bells sing back. The sea remembers bells. Try it.", requires: { flag: "desert_bell" }, goto: "coast_kraken_bell" }
    ]
  },

  coast_kraken_song: {
    scene: "underwater",
    text:
      "You sing the note. One note. The old one, the tired one. The shell in your pocket hums, and the note comes out wrong — human, flat, a landlubber's attempt at a hundred years of keeping —\n\n" +
      "— and the kraken stops. Not attacking. Not sleeping. Listening. The tentacles freeze mid-reach, and one eye — vast, gold, ancient — opens, and looks at you, and recognizes the song.\n\n" +
      "It is the singer's song. It is the coast's song. It is the child's lullaby, and the child, finally, is tired of waking.",
    setFlag: ["coast_kraken_calm", "coast_seal"],
    choices: [
      { text: "Sing the whole song. The shell, the note, the coast's side of the bargain.", goto: "coast_kraken_lullaby" },
      { text: "Stop singing. The kraken is listening. Let it decide.", goto: "coast_kraken_listen" }
    ]
  },

  coast_kraken_bell: {
    scene: "underwater",
    text:
      "The bell rings — a small, bright, impossible sound — and the kraken's reach freezes. The eye — vast, gold, ancient — opens, and looks at you, and the bell's song is the song the sea remembers.\n\n" +
      "The desert's bell. The coast's sea. The symmetry is not lost on you. The camel said bells sing back. The sea, it seems, has a sense of symmetry.\n\n" +
      "The tentacles settle. The eye watches. The child, finally, is tired of waking.",
    setFlag: ["coast_kraken_calm", "coast_seal"],
    choices: [
      { text: "Ring the bell again. Louder. For the coast. For the song. For the child.", goto: "coast_kraken_lullaby" },
      { text: "Stop ringing. The kraken is listening. Let it decide.", goto: "coast_kraken_listen" }
    ]
  },

  coast_kraken_lullaby: {
    scene: "underwater",
    text:
      "You sing. The shell hums. The note becomes a song, the song becomes a lullaby, and the lullaby fills the water like warmth filling a cup.\n\n" +
      "The kraken — the singer's child, the sea's child, the coast's old problem — settles. The tentacles coil. The eye closes. The breath slows. The cathedral-sized waves smooth, and the kraken sleeps.\n\n" +
      "The sea, sung to sleep, keeps its side of the bargain. The coast is safe. The harbour is safe. The world is a little warmer. And you are, apparently, the coast's answer.",
    setFlag: ["coast_seal", "coast_kraken_slept"],
    choices: [
      { text: "Swim to the island. The lamp, the keeper, the song. Finish it.", goto: "coast_lighthouse" },
      { text: "Rest in the water. The kraken sleeps. The coast is safe. You earned this.", goto: "coast_ending_lamp" }
    ]
  },

  coast_kraken_listen: {
    scene: "underwater",
    text:
      "You stop. The kraken listens. The eye watches. The child, finally, is tired of waking — and the tiredness, you realize, is the same tiredness the keeper has, the same tiredness the singer has, the same tiredness the desert's priest has.\n\n" +
      "The kraken settles. Not because you sang. Not because you rang. Because you listened. The coast's side of the bargain, kept by silence.\n\n" +
      "The tentacles coil. The eye closes. The kraken sleeps. The sea keeps its side. And you are, apparently, the coast's answer.",
    setFlag: ["coast_seal", "coast_kraken_slept"],
    choices: [
      { text: "Swim to the island. The lamp, the keeper, the song. Finish it.", goto: "coast_lighthouse" },
      { text: "Rest in the water. The kraken sleeps. The coast is safe.", goto: "coast_ending_lamp" }
    ]
  },

  coast_kraken_win: {
    scene: "underwater",
    text:
      "The kraken goes down in a spray of black water and barnacle dust, and the sea goes still — not the good kind of still, the kind that means something has stopped.\n\n" +
      "In the water, where the kraken floated: a scale. Vast, gold, ancient, warm to the touch. And a voice, fading: 'The song... was mine... now it's... yours... the lamp... the flame...'\n\n" +
      "The scale pulses once, in recognition. The coast's memory, it seems, has passed to you. The weight of it is wet.",
    setFlag: ["coast_kraken_felled", "coast_seal"],
    gives: ["kraken_scale"],
    choices: [
      { text: "Take the scale and swim to the island. The coast is yours now.", goto: "coast_lighthouse" },
      { text: "Bury the kraken properly. It deserved better than the deep.", goto: "coast_kraken_bury" }
    ]
  },

  coast_kraken_bury: {
    scene: "underwater",
    text:
      "You sink until your lungs are blistered and the pressure is a weight, and you lay the kraken in the trench it called home, and you sing the note — the one note, the old one, the tired one.\n\n" +
      "The trench accepts it. The sea, for once, is quiet in the good way. When you finish, a single gold scale glints where the kraken's heart was. You take it. It's not much. It's exactly enough.\n\n" +
      "The swim to the island is quiet, and the quiet is the good kind.",
    gives: ["kraken_scale"],
    setFlag: "coast_kraken_buried",
    choices: [
      { text: "Swim to the island. The kraken is at rest. The coast is waiting.", goto: "coast_lighthouse" },
      { text: "Swim back to the harbour. The kraken is at rest. The coast is safe.", goto: "coast_harbour" }
    ]
  },

  coast_kraken_lose: {
    scene: "underwater",
    text:
      "The kraken's tentacle sweeps you into the black, and the water closes over you like a cold tide —\n\n" +
      "— and then it stops. The kraken hovers over you, and does not strike. It watches you watch it. Then it turns, and the deep grows cold, and you are left with a bruised rib and a strange sense of being pardoned.\n\n" +
      "You drag yourself toward the island. The coast, it seems, has decided you're not worth the song. Yet.",
    hp: -12,
    choices: [
      { text: "Limp to the island. The coast can wait. You can't — not like this.", goto: "coast_island" },
      { text: "Push on. Pride is a painkiller. The song is worth it.", goto: "coast_kraken_fight" },
      { text: "Let the tide take you. The deep is soft, and quiet, and final.", goto: "coast_ending_drowned" }
    ]
  },

  // ---------- COAST ENDINGS ----------
  coast_ending_lamp: {
    scene: "ending_good",
    text:
      "The lamp burns. The song restarts. The kraken sleeps, and the sea keeps its side of the bargain, and the harbour is safe, and the coast is a little warmer.\n\n" +
      "You walk out of the lighthouse with the coast's seal on your hand — the sea's mark, the keeper's blessing — and the gate road to the Capital is a little less frozen.\n\n" +
      "The Ember is still stolen. The Capital is still drinking. But today, the coast is yours, and that's a place to start.",
    ending: { id: "ending_coast_lamp", title: "The Coast's Lamp", kind: "good" },
    choices: []
  },

  coast_ending_keeper: {
    scene: "ending_good",
    text:
      "You stay. The coast needs a keeper. The lamp needs a flame. The song needs a voice. And you — tired, salt-crusted, and Capital-bound — decide that some promises are worth keeping.\n\n" +
      "The keeper, somewhere, sighs — a wet, tired, relieved sound — and the note it has been holding resolves into a song. The song is yours now. The coast is safe. The harbour is safe.\n\n" +
      "The Ember is still stolen. The Capital is still drinking. But today, the coast has a keeper, and the keeper is you.",
    ending: { id: "ending_coast_keeper", title: "The Coast's Keeper", kind: "secret" },
    choices: []
  },

  coast_ending_promise: {
    scene: "ending_bad",
    text:
      "You promise to return. The sea keeps promises. The sea keeps scores. And the sea keeps the coast safe — if the coast keeps the song.\n\n" +
      "But you don't return. The lamp stays dark. The kraken stays awake. The sea takes back the harbour, one boat at a time, and the coast grows colder, and the world outside freezes.\n\n" +
      "Emberfall grows colder. The song stays stuck. The keeper rules alone, and the sea keeps your story — it always keeps the stories of those who almost.",
    ending: { id: "ending_coast_promise", title: "The Sea Keeps Score", kind: "bad" },
    choices: []
  },

  coast_ending_drowned: {
    scene: "ending_bad",
    text:
      "The sea takes you. Not quickly — the coast is never quick — but surely, like a debt being paid in grains of sand.\n\n" +
      "You sit down for a moment. The water is remarkably soft. The tide is remarkably quiet. Somewhere, the fisherwoman is remarkably right about swimming.\n\n" +
      "Emberfall grows colder. The lamp stays dark. The keeper rules alone, and the world outside freezes, and the sea keeps your story — it always keeps the stories of those who almost.",
    ending: { id: "ending_coast_drowned", title: "The Sea Keeps Score", kind: "bad" },
    choices: []
  }
});