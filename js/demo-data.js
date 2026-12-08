// Emberfall — Demo data (loaded with ?demo=1)
// Tiny 5-node story using all features: items, locked choices, combat, endings
(function(){
  // Only load if demo mode is enabled
  if (new URLSearchParams(location.search).get('demo') !== '1') return;
  
  window.STORY = window.STORY || { start: "intro", nodes: {} };
  window.ITEMS = window.ITEMS || {};
  window.ENEMIES = window.ENEMIES || {};

  // Demo items
  Object.assign(window.ITEMS, {
    demo_sword: { name: "Demo Sword", desc: "A test blade.", icon: "sword", type: "weapon", atk: 5 },
    demo_shield: { name: "Demo Shield", desc: "Test protection.", icon: "shield", type: "armor", def: 3 },
    demo_potion: { name: "Test Potion", desc: "Restores health.", icon: "potion", type: "consumable", heal: 8 },
    demo_bomb: { name: "Test Bomb", desc: "Hurts enemies.", icon: "bomb", type: "consumable", damage: 10 },
    demo_key: { name: "Demo Key", desc: "Opens demo doors.", icon: "key", type: "consumable" }
  });

  // Demo enemies
  Object.assign(window.ENEMIES, {
    demo_goblin: { name: "Practice Goblin", sprite: "goblin", hp: 10, atk: 3, def: 1, gold: 5, drops: ["demo_potion"], canFlee: true },
    demo_wolf: { name: "Test Wolf", sprite: "wolf", hp: 15, atk: 5, def: 2, gold: 8, drops: [], canFlee: true, special: "double" }
  });

  // Demo story nodes
  Object.assign(window.STORY.nodes, {
    demo_start: {
      scene: "village",
      text: "Welcome to the Emberfall demo!\n\nThis is a short test story to verify all engine features work correctly.\n\nYou can test: items, locked choices, combat (win and lose), and endings.",
      choices: [
        { text: "Explore the demo village.", goto: "demo_village" },
        { text: "Go straight to combat.", goto: "demo_fight_intro" },
        { text: "Try the locked path (needs Demo Key).", goto: "demo_secret", showLocked: true, requires: { item: "demo_key" } }
      ]
    },

    demo_village: {
      scene: "village",
      text: "You're in the demo village. Here you can pick up some test items.\n\nThe Demo Sword gives +5 ATK. The Demo Shield gives +3 DEF. Both are useful for combat!",
      onEnter: { gives: ["demo_sword", "demo_shield", "demo_potion"] },
      choices: [
        { text: "Fight the Practice Goblin (win path).", goto: "demo_fight_intro" },
        { text: "Fight the Test Wolf (lose path test).", fight: { enemy: "demo_wolf", win: "demo_win", lose: "demo_lose" } },
        { text: "Use an item from inventory (open bag).", goto: "demo_village" },
        { text: "See the good ending.", goto: "demo_good_end" }
      ]
    },

    demo_fight_intro: {
      scene: "forest",
      text: "A Practice Goblin blocks your path!\n\nThis tests the combat system: Attack, Defend, Item, and Flee.\n\nIf you win, you'll get gold and a Test Potion drop.",
      enemy: "demo_goblin",
      choices: [
        { text: "Fight the goblin!", fight: { enemy: "demo_goblin", win: "demo_win", lose: "demo_lose" } },
        { text: "Back away.", goto: "demo_start" }
      ]
    },

    demo_win: {
      scene: "forest",
      text: "Victory! You defeated the enemy and earned gold and items.\n\nThis proves the combat win path works correctly.",
      choices: [
        { text: "Return to start.", goto: "demo_start" },
        { text: "See the good ending.", goto: "demo_good_end" }
      ]
    },

    demo_lose: {
      scene: "forest",
      text: "You were defeated in combat!\n\nThis proves the combat lose path works. The engine should have taken you to the lose node or shown game over.",
      ending: { id: "demo_lose_end", title: "Test Defeat", kind: "bad" },
      choices: []
    },

    demo_secret: {
      scene: "cave",
      text: "You used the Demo Key to unlock the secret area!\n\nThis proves that locked choices work correctly with the requires system.",
      onEnter: { gold: 20 },
      choices: [
        { text: "Return to start.", goto: "demo_start" },
        { text: "See a secret ending.", goto: "demo_secret_end" }
      ]
    },

    demo_good_end: {
      scene: "ending_good",
      text: "Congratulations! You've reached a good ending.\n\nThe ending screen should show the kind-coloured banner, title, and endings count.\n\nThis ending is now unlocked in the Journal.",
      ending: { id: "demo_good", title: "Demo Victory", kind: "good" },
      choices: []
    },

    demo_secret_end: {
      scene: "ending_good",
      text: "You found the secret ending!\n\nSecret endings are marked with a special colour in the Journal.",
      ending: { id: "demo_secret", title: "Secret Discovery", kind: "secret" },
      choices: []
    }
  });

  // Override start for demo mode
  window.STORY.start = "demo_start";
})();