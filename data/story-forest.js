// Emberfall — story: forest region
// Scenes: forest, deepforest, camp, night, ending_good, ending_bad
// 26 nodes, 3+ internal branches, fights: goblin, wolf, spider, rootwarden (boss), + cross-region hooks
window.STORY = window.STORY || { start: "intro", nodes: {} };
var STORY_NODES = window.STORY.nodes;
Object.assign(STORY_NODES, {

  forest_start: {
    scene: "forest",
    text:
      "The Emberfall forest is too green for winter. That's the first wrong thing. The second is the silence — no birds, no wind in the tops, just the sound of your own boots deciding whether to keep going.\n\n" +
      "The western road splits beneath an arch of woven branches. Left, a hunter's trail smells of pine and woodsmoke. Right, the trees grow closer together, darker, their trunks veined with pale frost.\n\n" +
      "Somewhere ahead, something big is breathing in its sleep.",
    choices: [
      { text: "Take the hunter's trail. Smoke means people, and people mean soup.", goto: "forest_trail" },
      { text: "Cut into the dark trees. The frost veins are interesting. Probably.", goto: "forest_dark" },
      { text: "Climb the old oak for a better look first.", goto: "forest_oak" },
      { text: "This forest gives you the creeps. Head back to the Crossroads.", goto: "crossroads" },
      { text: "Forget the Crossroads. Go all the way home — the soup was better anyway.", goto: "forest_home_end" }
    ]
  },

  forest_trail: {
    scene: "forest",
    text:
      "The hunter's trail is wide, swept and obviously tended. Someone lives out here, and they keep a tidy forest.\n\n" +
      "Fresh tracks cross your own — boot prints, heavy, deliberate. And ahead, a wedge of red cloth flapping from a branch: a marker. A good one. The kind that says 'I was here, kindly, recently'.\n\n" +
      "The trail bends. To the left, smoke rises from a chimney you hadn't seen. To the right, the trees thicken into the blightwood's edge.",
    choices: [
      { text: "Follow the smoke. A woodcutter's chimney means a woodcutter.", goto: "forest_woodcutter" },
      { text: "Follow the red cloth marker. It's practically an invitation.", goto: "forest_marker" },
      { text: "Skirt the trail's edge toward the blightwood anyway.", goto: "forest_dark" }
    ]
  },

  forest_oak: {
    scene: "forest",
    text:
      "The old oak takes ten minutes of climbing and rewards you with a view: the forest canopy, the grey stitch of the mountains to the north, the swamp's glow to the south — and, far to the east, a column of pale light rising from somewhere beyond the horizon.\n\n" +
      "The Capital, you realize. Even from here, you can see where the warmth is going.\n\n" +
      "As you climb down, something lands on your shoulder: a fox with silver fur and too-clever eyes. 'You're the one going to the Capital,' it says. 'I'm the forest's memory. Shall we make a deal?'",
    choices: [
      { text: "'Deal.' Fox spirits never offer deals for free, but they always mean something.", goto: "forest_fox" },
      { text: "Shoo it off. Talking animals are how stories start going wrong.", goto: "forest_trail" },
      { text: "Ask the fox what it is first. Manners cost nothing.", goto: "forest_fox_polite" }
    ]
  },

  forest_fox_polite: {
    scene: "forest",
    text:
      "The fox blinks, delighted. 'Manners! From the Capital-bound! How novel. Very well: I am the forest's memory, and you are its guest. Guests who ask questions get gifts. Guests who don't get eaten by metaphor.'\n\n" +
      "It nuzzles your hand. 'Take this ring. Wear it well. And when the wood turns on you — and it will — remember that the fox helped a human once. That's worth something out here.'\n\n" +
      "The ring is warm, which is the forest's way of saying 'you're welcome'.",
    setFlag: "forest_ally",
    gives: ["lucky_ring"],
    choices: [
      { text: "Thank the fox and take the hunter's trail.", goto: "forest_trail" },
      { text: "Ask the fox about the blightwood.", goto: "forest_fox_lore" }
    ]
  },

  forest_fox: {
    scene: "forest",
    text:
      "'Straight to business. I like you.' The fox produces a ring from between one fur and another, as if it had been waiting to be asked. 'A promise, worn on a finger. Wear it, and the forest will make one mistake in your favour.'\n\n" +
      "'One mistake. Not two. The blightwood counts carefully.'\n\n" +
      "It melts back into the undergrowth without walking anywhere, which is somehow worse than if it had walked.",
    setFlag: "forest_ally",
    gives: ["lucky_ring"],
    choices: [
      { text: "Take the hunter's trail, ring on finger.", goto: "forest_trail" },
      { text: "Head for the dark trees while the fox is watching.", goto: "forest_dark" }
    ]
  },

  forest_fox_lore: {
    scene: "forest",
    text:
      "'The blightwood?' The fox's tail flattens. 'A wound with roots. Something is drinking the forest the way the Capital drinks the world — slowly, politely, and completely. At its heart stands a treant that used to be the forest's guardian. Now it just stands, and everything around it forgets how to be alive.'\n\n" +
      "'Kill it or wake it. Those are the options. The forest has run out of a third.'\n\n" +
      "It vanishes. You are fairly sure it was smiling.",
    setFlag: "forest_ally",
    gives: ["lucky_ring"],
    choices: [
      { text: "Head for the blightwood's edge. Time to meet the guardian.", goto: "forest_dark" },
      { text: "Prepare first — find the woodcutter. Allies before treants.", goto: "forest_woodcutter" }
    ]
  },

  forest_woodcutter: {
    scene: "forest",
    text:
      "The chimney belongs to a cottage the size of a boot, and the boot's owner is a woodcutter named Bram who has been waiting for you, apparently, his whole life.\n\n" +
      "'Took you long enough,' he says, before you've knocked. 'I've been hacking at that blightwood for twenty years. It grows back faster than I can cut. Yesterday it ate my shed.'\n\n" +
      "He eyes you like a man offering the last seat on a sinking boat. 'Help me, and the forest is yours. Ignore me, and the forest is everyone's problem. Choose fast — the soup's getting cold.'",
    choices: [
      { text: "'I'll help. What do you need?'", goto: "forest_bram_plan" },
      { text: "'Twenty years and you haven't fixed it? Maybe the shed deserved it.'", goto: "forest_bram_joke" },
      { text: "Decline. You're Capital-bound; detours are for tourists.", goto: "forest_dark" }
    ]
  },

  forest_bram_plan: {
    scene: "forest",
    text:
      "'Simple. The blightwood's heart is a grove at its centre — pale trees, frost in the veins, and a silence so loud it rings. Burn the grove or chop it down, and the wound closes. Leave it, and it spreads to the Crossroads by spring.'\n\n" +
      "He heaves a bundle at you: an oak shield, scarred and old. 'My father's. Took me ten years to carve it well enough to be worth carrying. You look like you could use it.'\n\n" +
      "Behind him, a flute hangs by the door, carved from white birch. 'Take that too. Beasts like it. Treants, allegedly.'",
    setFlag: "woodcutter_saved",
    gives: ["oak_shield", "woodcutters_flute"],
    choices: [
      { text: "Head for the blightwood grove, shield on arm.", goto: "forest_grove" },
      { text: "Ask Bram to come with you. He's fought this before.", goto: "forest_bram_come" }
    ]
  },

  forest_bram_joke: {
    scene: "forest",
    text:
      "Bram stares at you for a long, flat moment. Then he laughs so hard he has to sit down, and the cottage shakes gently like a dog drying off.\n\n" +
      "'Twenty years! And you're the first one to joke about the shed. Fine — you amuse me. Take the shield, joke-person. My father's. It's carried better woodcutters than us.'\n\n" +
      "He presses an oak shield and a white birch flute into your hands. 'Now go. And if that grove talks to you, be ruder than I was.'",
    setFlag: "woodcutter_saved",
    gives: ["oak_shield", "woodcutters_flute"],
    choices: [
      { text: "Head for the blightwood grove.", goto: "forest_grove" },
      { text: "One more joke first: 'So the shed... consensual?'", goto: "forest_bram_joke2" }
    ]
  },

  forest_bram_joke2: {
    scene: "forest",
    text:
      "'Consensual?' Bram wheezes. 'It ATE my shed. There was no consent form. There was a chewing phase.'\n\n" +
      "He wipes his eyes, straightens, and points at the dark trees with the seriousness of a man who has lost property to a vegetable. 'The grove's at the heart of it. Burn it or chop it. And take the flute — if the treant tries the 'I am the forest' speech, play something cheerful. It's been twenty years since anything cheerful came near it.'\n\n" +
      "The blightwood waits. It is very good at waiting. That's basically its whole personality.",
    choices: [
      { text: "Off to the grove. Shield, flute, and zero patience.", goto: "forest_grove" },
      { text: "Detour through the dark trees first. Sweep the perimeter.", goto: "forest_dark" }
    ]
  },

  forest_bram_come: {
    scene: "forest",
    text:
      "'Come with you?' Bram looks at his cottage, his axe rack, his twenty years of failed property damage. 'Someone should stay and guard the trail. If the grove spreads, someone should be out there with an axe and a head start.'\n\n" +
      "He grips your forearm, woodcutter to capital-bound, the oldest handshake there is. 'Clear it. I'll hold the trail. And when you come back through — there'll be soup. Real soup. With carrots.'\n\n" +
      "It is, you both understand, a promise you had better keep.",
    setFlag: "woodcutter_saved",
    gives: ["oak_shield", "woodcutters_flute"],
    choices: [
      { text: "Head for the grove. Carrots are motivation.", goto: "forest_grove" },
      { text: "Scout the dark trees first, then the grove.", goto: "forest_dark" }
    ]
  },

  forest_marker: {
    scene: "forest",
    text:
      "The red cloth leads you in a wide, deliberate loop — the kind of marker that says 'I know you're watching, and yes, I am still here'.\n\n" +
      "It ends at a clearing with a dead lookout post and a goblin camp beyond it. A goblin stands guard, sees you, and does the arithmetic: one human, one camp, four friends nearby.\n\n" +
      "He draws a club. 'City-scent! You're lost, and lost things get eaten.'",
    choices: [
      { text: "Fight. Clubs are meant to be dodged.", fight: { enemy: "goblin", win: "forest_marker_win", lose: "crossroads_road_end" } },
      { text: "Throw the bread. Goblins love bread. It's basically diplomacy.", requires: { item: "travelers_bread" }, takes: ["travelers_bread"], goto: "forest_marker_bread" },
      { text: "Bluff: 'The treant already ate the camp. I'm the seconds.'", goto: "forest_marker_bluff" }
    ]
  },

  forest_marker_win: {
    scene: "forest",
    text:
      "The goblin goes down in a cloud of dust and indignation. His friends arrive to find him pinned under a log, arguing with it.\n\n" +
      "In the camp: a smoke-stained pack, a stolen loaf, and a map — old, water-stained, with a circle drawn around the blightwood's centre and the word 'HEART' underneath, in a careful hand that does not belong to any goblin.\n\n" +
      "The other goblins watch you take it. One of them nods, slowly. It's the most respect you'll get from a goblin, and you'll take it.",
    gives: ["ancient_map", "travelers_bread"],
    setFlag: "forest_map_found",
    choices: [
      { text: "Study the map, then head for the grove.", goto: "forest_grove" },
      { text: "Pocket it and take the hunter's trail to the woodcutter.", goto: "forest_woodcutter" }
    ]
  },

  forest_marker_bread: {
    scene: "forest",
    text:
      "You toss the bread. The goblin catches it, stares at it, and then does something no one has prepared you for: he cries.\n\n" +
      "'Bread,' he whispers. 'Real bread. The camp's been eating bark and each other's confidence.' He wipes his eyes with the club. 'Take this. Found it on a dead scout — a map, with a circle around the bad place. We called it the Heart. Didn't know what it meant till now.'\n\n" +
      "He salutes you with the club. You salute back with the loaf wrapper. It is the most honest negotiation of your life.",
    gives: ["ancient_map"],
    setFlag: "forest_map_found",
    choices: [
      { text: "Head for the grove, map in hand.", goto: "forest_grove" },
      { text: "Ask the goblin about the treant first.", goto: "forest_goblin_lore" }
    ]
  },

  forest_marker_bluff: {
    scene: "forest",
    text:
      "The goblin's eyes go wide. 'The treant ATE the camp?!' He points his club at the sky, voice cracking. 'WE KNEW IT WAS WRONG, BUT NOBODY LISTENED!'\n\n" +
      "The camp erupts. Goblins pack in a panic, throwing bark and bad attitudes into sacks. The guard, still pointing skyward, waves you through. 'Go on, hero! Warn the woodcutter! He never listens either!'\n\n" +
      "You leave with your reputation intact and a free map falling out of someone's sack. You decide not to mention where it came from.",
    gives: ["ancient_map"],
    setFlag: "forest_map_found",
    choices: [
      { text: "Take the map to the woodcutter.", goto: "forest_woodcutter" },
      { text: "Head for the grove while the goblins are distracted.", goto: "forest_grove" }
    ]
  },

  forest_goblin_lore: {
    scene: "forest",
    text:
      "'The treant?' The goblin scratches his head with the club. 'Big. Old. Used to be friendly — used to give us acorns and warn us about storms. Then something got to it. Now it stands in the Heart and drinks, and everything it drinks dies so it doesn't have to.'\n\n" +
      "He shudders. 'Don't take acorns from it. Don't take anything from it. It counts. It always counts.'\n\n" +
      "The forest around you is very quiet, as if listening to confirm.",
    choices: [
      { text: "Head for the grove.", goto: "forest_grove" },
      { text: "Visit the woodcutter first — he's fought this before.", goto: "forest_woodcutter" }
    ]
  },

  forest_dark: {
    scene: "forest",
    text:
      "The dark trees close over you like a book being shut. The frost on the trunks is not frost. It's veins — pale, thin, running up the bark and into the canopy, and where they end, the leaves are grey and curling inward like hands.\n\n" +
      "Something watches from the gloom. Two lights, wolf-height, patient and hungry. Then another pair. Then a third.\n\n" +
      "A wolf, low to the ground, steps into what little light there is. Its fur is iced. Its eyes are not.",
    choices: [
      { text: "Fight the alpha wolf. Lead with the pack, end the problem.", fight: { enemy: "wolf", win: "forest_wolf_win", lose: "forest_wolf_hurt" } },
      { text: "Play the flute. The woodcutter said beasts like it. Treants, allegedly.", requires: { item: "woodcutters_flute" }, goto: "forest_wolf_flute" },
      { text: "Back away slowly. Wolves hunt the hurried.", goto: "forest_wolf_back" }
    ]
  },

  forest_wolf_win: {
    scene: "forest",
    text:
      "The alpha goes down, and the pack... does not attack. They circle, watch, and then the biggest one — the one with the scarred muzzle — steps forward and bows. Once. Deep.\n\n" +
      "Then it drops something at your feet: a fang, strung on sinew. A thank-you, or a warning. With wolves, it's both.\n\n" +
      "The pack falls in behind you as you walk, an escort of ice-fur and bad intentions toward anyone else. The dark trees part a little sooner now.",
    setFlag: "wolf_pack_spared",
    gives: ["wolf_fang"],
    choices: [
      { text: "Walk with the pack to the grove. An escort is an escort.", goto: "forest_grove" },
      { text: "Send them back. You didn't come this far to be walked anywhere.", goto: "forest_grove" }
    ]
  },

  forest_wolf_flute: {
    scene: "forest",
    text:
      "You play. It's not a brave song — it's a kitchen song, the kind you hum while chopping wood — and the wolves lower their heads, one by one, until the clearing is just you and a circle of listening shadows.\n\n" +
      "The alpha steps forward and presses a fang amulet into your hand with its nose. Then it turns, and the pack melts back into the dark, and the trees — you would swear to this — lean away from you as you pass.\n\n" +
      "The flute feels lighter. The forest feels like it's deciding about you.",
    setFlag: "wolf_pack_spared",
    gives: ["wolf_fang"],
    choices: [
      { text: "Head for the grove, flute still in hand.", goto: "forest_grove" },
      { text: "Explore the deep forest while the wolves are friendly.", goto: "forest_deep" }
    ]
  },

  forest_wolf_back: {
    scene: "forest",
    text:
      "You back away. The wolves do not follow — wolves don't hunt the hurried — but the alpha's eyes stay on you the whole time, and you feel counted, weighed, and filed away.\n\n" +
      "The dark trees spit you out at a fork: left to the grove, right to the deep forest where the frost veins grow thick as arms.\n\n" +
      "Behind you, somewhere, a wolf howls. It takes a while to decide whether it's a victory or a receipt.",
    choices: [
      { text: "Left, to the grove. Straight at the heart.", goto: "forest_grove" },
      { text: "Right, into the deep forest. The veins are the clue.", goto: "forest_deep" }
    ]
  },

  forest_wolf_hurt: {
    scene: "forest",
    text:
      "The pack is faster than you, and the alpha's jaws are colder than the frost. You go down in the leaves, the world going white at the edges —\n\n" +
      "— and then the alpha is standing over you, and not biting. It watches you watch it. Then it turns and pads away, and the pack follows, and you are left in the clearing with a broken rib and a strange sense of being pardoned.\n\n" +
      "You drag yourself toward the hunter's trail. The forest, it seems, has decided you're not worth the meal. Yet.",
    hp: -8,
    choices: [
      { text: "Limp to the woodcutter's. He'll have soup and opinions.", goto: "forest_woodcutter" },
      { text: "Push on to the grove. Pride is a painkiller.", goto: "forest_grove" }
    ]
  },

  forest_grove: {
    scene: "deepforest",
    text:
      "The blightwood grove. Pale trees, frost in every vein, and a silence so complete it has a texture — like the held breath of the whole forest.\n\n" +
      "At its centre stands the Rootwarden: a treant thirty feet tall, bark white as bone, roots sunk deep into something that used to be a heartwood. Its eyes are closed. Its chest opens and closes, slowly, and with every breath, the frost creeps a little further out.\n\n" +
      "It has not noticed you. Yet. Its roots are wrapped around a knot of pale wood — the wound itself, the place where something is drinking.",
    choices: [
      { text: "Burn the grove. Fire cleans. Fire is honest.", requires: { item: "torch" }, takes: ["torch"], setFlag: "blightwood_cleared", goto: "forest_burn" },
      { text: "Chop the wound-knot. Axe meets vein. Bram's way.", fight: { enemy: "rootwarden", win: "forest_rootwarden_win", lose: "forest_rootwarden_lose" } },
      { text: "Play the flute. Wake it, don't kill it. The fox said 'wake it'.", requires: { item: "woodcutters_flute" }, goto: "forest_wake" },
      { text: "Drink from the wound-knot. The fox said the forest makes mistakes. This is one.", requires: { flag: "forest_ally" }, setFlag: "heartwood_found", goto: "forest_heartwood" }
    ]
  },

  forest_burn: {
    scene: "deepforest",
    text:
      "The torch catches on the third pale tree, and the grove screams — not in pain, you realize, but in relief, like a fever breaking.\n\n" +
      "The Rootwarden's eyes open. They are amber, and warm, and they find you in the firelight. 'Twenty years,' it says, and its voice is the creak of old branches. 'Twenty years I've held it. Thank you.'\n\n" +
      "It steps aside as the fire takes the wound-knot, and with the last of its strength, it presses an axe from its own bark into your hands. 'His,' it says. 'The woodcutter's father's. He kept it for you. I kept it for him.'",
    gives: ["hunters_axe"],
    choices: [
      { text: "Take the axe. The forest is healing. Time to move.", goto: "forest_ending_green" },
      { text: "Stay and help the grove regrow. It'll take hours. You have hours.", goto: "forest_ending_green" }
    ]
  },

  forest_wake: {
    scene: "deepforest",
    text:
      "You play the kitchen song. The Rootwarden's eyes open — amber, warm, confused — and it listens for a long, long time.\n\n" +
      "'A human,' it says at last. 'With a flute. And manners.' The frost recedes from its bark like a tide going out. 'I was the guardian. Then the wound opened, and I held it, and holding became... this.'\n\n" +
      "It reaches down with a root-thick finger and touches your forehead. 'The forest remembers you. When you pass the Capital, it will too. Go. End this. And come back — the acorns are better this year.'",
    setFlag: "blightwood_cleared",
    choices: [
      { text: "Promise to come back. Head for the Crossroads.", goto: "forest_ending_green" },
      { text: "Ask it about the Capital first. It's old. It remembers.", goto: "forest_treant_lore" }
    ]
  },

  forest_treant_lore: {
    scene: "deepforest",
    text:
      "'The Capital,' the Rootwarden rumbles. 'I remember when it was a city of lanterns. King Aldric promised his court would keep the warmth flowing. Then he died, and the court forgot how to stop.'\n\n" +
      "'They drink through the absence. The Ember is the cup — without it, the land pours itself into them. Break the cup, and the pour stops. But the cup is in the throne room, and the throne room is in the Capital, and the Capital—'\n\n" +
      "It stops. Listens. 'Go now. The forest will hold the door behind you. That's what guardians are for.'",
    setFlag: "lore_capital_deep",
    choices: [
      { text: "Head for the Crossroads. The Capital waits, and so does the Ember.", goto: "forest_ending_green" },
      { text: "Ask one more thing: how do you close the wound for good?", goto: "forest_treant_lore2" }
    ]
  },

  forest_treant_lore2: {
    scene: "deepforest",
    text:
      "'For good?' The Rootwarden's branches creak — a sound like a forest laughing at a joke it told itself a century ago. 'You cannot close a wound by bandaging the air. You close it where the pour begins.'\n\n" +
      "'The cup is in the throne room. The throne room is in the Capital. The Capital is the wound. Break the cup, and the pour stops, and the land stops pouring itself into a dead king's afterlife.'\n\n" +
      "It settles its roots. 'Now go. I have held the door long enough. It is your turn to hold something.'",
    setFlag: "lore_capital_deep",
    choices: [
      { text: "Head for the Crossroads. The Capital waits, and so does the Ember.", goto: "forest_ending_green" },
      { text: "Return to the grove and finish what the Rootwarden started.", goto: "forest_grove" }
    ]
  },

  forest_rootwarden_win: {
    scene: "deepforest",
    text:
      "The Rootwarden falls like a cathedral deciding to nap. The frost breaks. The veins darken. And somewhere deep in the wreckage, the wound-knot cracks and bleeds sap the colour of sunrise.\n\n" +
      "As the light fades from its amber eyes, the treant speaks one last word: 'Thank—'\n\n" +
      "Then it's a tree again. Just a tree. A very large, very peaceful tree, and the forest around it is already greener than it has been in twenty years.\n\n" +
      "In its roots: an axe, bark-carved, old. The woodcutter's father's. You take it. It fits like an answer.",
    setFlag: "blightwood_cleared",
    gives: ["hunters_axe", "goblin_skull"],
    choices: [
      { text: "Take the axe and head for the Crossroads. The forest breathes.", goto: "forest_ending_green" },
      { text: "Bury the Rootwarden properly. It earned a grave, not a bonfire.", goto: "forest_bury" }
    ]
  },

  forest_rootwarden_lose: {
    scene: "deepforest",
    text:
      "The Rootwarden's branch sweeps you off your feet and into a root-wall that holds you like a parent holding a toddler. The frost creeps up your legs. The amber eyes open, and there is no gratitude in them — only an endless, patient hunger.\n\n" +
      "'Another one,' it says, almost kindly. 'Hold still. It only hurts for the counting.'\n\n" +
      "You count. It does not help.",
    ending: { id: "ending_blight", title: "The Counting", kind: "bad" },
    choices: []
  },

  forest_bury: {
    scene: "deepforest",
    text:
      "You dig until your hands are blistered and the sun is low, and you lay the Rootwarden in the earth it protected, and you say the word 'guardian' out loud so the forest can hear it.\n\n" +
      "When you finish, the sap is gone, the frost is gone, and a single pale flower is growing from the wound-knot. You take it. It's not much. It's exactly enough.\n\n" +
      "The walk back to the Crossroads is quiet, and the quiet is the good kind.",
    gives: ["moonstone"],
    choices: [
      { text: "Head home. The forest is saved.", goto: "forest_ending_green" },
      { text: "Rest a night in the grove first. Listen to it grow.", goto: "forest_ending_green" }
    ]
  },

  forest_heartwood: {
    scene: "deepforest",
    text:
      "You kneel at the wound-knot and drink. The sap is warm — the only warm thing in this whole frozen wood — and it tastes like every good summer you ever had, compressed into one mouthful.\n\n" +
      "The forest holds its breath. The fox, somewhere, is watching. The Rootwarden's eyes open, and in them you see not hunger but recognition: a guest, finally, at the table.\n\n" +
      "'The forest makes one mistake in your favour,' the fox said. This is it. This is the mistake. You are the forest's memory now, and the memory is warm.",
    setFlag: "heartwood_found",
    choices: [
      { text: "Rise. The forest has a new heart, and it beats for you.", goto: "forest_ending_heartwood" },
      { text: "Refuse the last drop. Pour it back into the roots. Be the guest, not the wound.", goto: "forest_heartwood_refuse" }
    ]
  },

  forest_heartwood_refuse: {
    scene: "deepforest",
    text:
      "You tip the knot and let the last warm drop fall back into the roots. 'I'm not your heart,' you say. 'I'm just the guest. And guests don't drink the house.'\n\n" +
      "The Rootwarden laughs — a sound like a forest deciding to grow — and the frost retreats one last time. 'Clever guest,' it says. 'Go. End this. And when you come back, the acorns will be better.'\n\n" +
      "The fox is waiting at the tree line, tail high. 'You refused,' it says, sounding delighted. 'Nobody's ever refused. The forest will remember that too.'",
    setFlag: "heartwood_refused",
    choices: [
      { text: "Head for the Crossroads. The forest is whole, and so are you.", goto: "forest_ending_green" },
      { text: "Ask the Rootwarden to guard the grove in your stead.", goto: "forest_ending_green" }
    ]
  },

  forest_deep: {
    scene: "deepforest",
    text:
      "The deep forest is where the frost veins grow thick as arms and the silence has opinions. You push through curtains of pale moss and find, eventually, a spring — moonlit even at noon, the water so clear it looks like an absence.\n\n" +
      "A stone at the spring's edge is carved with a single word in a language that predates the village, the forest, and possibly the concept of 'village'.\n\n" +
      "The water glows. The word says 'drink'. The fox, if you have its ring, is definitely watching.",
    choices: [
      { text: "Drink from the spring. It's moonlight. Moonlight is good for you. Probably.", setFlag: "moonstone_drunk", gives: ["moonstone"], goto: "forest_deep_win" },
      { text: "Fill a skin instead. Hydration without commitment.", gives: ["healing_potion"], goto: "forest_deep_win" },
      { text: "Leave it alone. Some springs are traps. This one is definitely a trap.", goto: "forest_deep_win" }
    ]
  },

  forest_deep_win: {
    scene: "deepforest",
    text:
      "The spring gives what it gives, and the deep forest lets you pass, and the frost veins — you'd swear — thin a little as you walk away.\n\n" +
      "Ahead, the trees part onto the blightwood grove. The Rootwarden waits at its centre, breathing its slow, stealing breath.\n\n" +
      "This is the heart of the forest's problem. Time to be the forest's answer.",
    choices: [
      { text: "Enter the grove.", goto: "forest_grove" },
      { text: "Circle back to the hunter's trail first. Prepare.", goto: "forest_trail" }
    ]
  },

  // ---------- FOREST ENDINGS ----------
  forest_ending_green: {
    scene: "ending_good",
    text:
      "The blightwood is cleared. The forest breathes. Bram's soup, when you find your way back to the cottage, is real soup with real carrots, and the fox watches from a fence post like it paid for dinner.\n\n" +
      "You are not a hero. You're a guest who happened to be holding an axe. But the forest remembers guests, and the Crossroads is warmer now, and the road to the Capital is a little less frozen.\n\n" +
      "The Ember is still stolen. The Capital is still drinking. But today, the forest is yours, and that's a place to start.",
    ending: { id: "ending_green", title: "The Forest Remembers", kind: "good" },
    choices: []
  },

  forest_ending_heartwood: {
    scene: "ending_good",
    text:
      "You walk out of the blightwood warm in a way nothing out here is warm, and the forest parts for you like a curtain, and the fox is waiting with a look you can only describe as 'promoted'.\n\n" +
      "'The heartwood chose you,' it says. 'That's not a gift. It's a job. The forest will be cold without a heart, and you're the only warm thing it's got.'\n\n" +
      "You are the forest's memory now. The Capital is drinking the world. The world has you. It's going to be a long winter, but you'll be warm, and so — a little — will everything else.",
    ending: { id: "ending_heartwood", title: "The Forest's Heart", kind: "secret" },
    choices: []
  },

  forest_home_end: {
    scene: "ending_bad",
    text:
      "You turn back. The Crossroads is a day's walk, the village is two, and the soup is right there, and the Capital is a monster, and you are one person with a half-eaten loaf.\n\n" +
      "Grimma Maren feeds you anyway. She always would. The village survives the winter, barely, and the frost keeps creeping, and every night you dream of pale trees and amber eyes and a flute you didn't play.\n\n" +
      "The Ember stays in the Capital. The world grows colder. And you grow old in a warm hut, wondering what you'd have found if you'd kept walking.",
    ending: { id: "ending_home", title: "The Warm Hut", kind: "neutral" },
    choices: []
  }
});