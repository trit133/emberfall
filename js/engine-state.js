// Emberfall — Engine State: game state, save/load, node navigation, effects
(function(){
  var G = window.Emberfall = {};

  // --- State ---
  G.state = null;

  function newState() {
    return {
      hp: 20, maxHpBase: 20, atkBase: 3, defBase: 1, gold: 0,
      items: [], flags: [], nodeId: null, inCombat: false
    };
  }

  G.newState = newState;

  // --- Stats with item bonuses ---
  G.getStats = function() {
    var s = G.state;
    var atk = s.atkBase, def = s.defBase, maxHp = s.maxHpBase;
    for (var i = 0; i < s.items.length; i++) {
      var item = window.ITEMS && window.ITEMS[s.items[i]];
      if (!item) continue;
      if (item.atk) atk += item.atk;
      if (item.def) def += item.def;
      if (item.maxHp) maxHp += item.maxHp;
    }
    return { atk: atk, def: def, maxHp: maxHp };
  };

  // --- Item management ---
  G.hasItem = function(id) { return G.state.items.indexOf(id) !== -1; };

  G.addItem = function(id) {
    var item = window.ITEMS && window.ITEMS[id];
    if (!item) return false;
    // Non-consumables: don't duplicate
    if (item.type !== 'consumable' && G.hasItem(id)) return false;
    G.state.items.push(id);
    return true;
  };

  G.removeItem = function(id) {
    var idx = G.state.items.indexOf(id);
    if (idx === -1) return false;
    G.state.items.splice(idx, 1);
    return true;
  };

  // --- Flags ---
  G.hasFlag = function(f) { return G.state.flags.indexOf(f) !== -1; };
  G.setFlag = function(f) {
    if (Array.isArray(f)) {
      for (var i = 0; i < f.length; i++) {
        if (!G.hasFlag(f[i])) G.state.flags.push(f[i]);
      }
    } else {
      if (!G.hasFlag(f)) G.state.flags.push(f);
    }
  };

  // --- HP ---
  G.setHp = function(hp) {
    var stats = G.getStats();
    G.state.hp = Math.max(0, Math.min(stats.maxHp, hp));
  };
  G.modifyHp = function(delta) {
    G.setHp(G.state.hp + delta);
    // Don't trigger game over during combat - combat handles its own lose logic
    if (G.state.hp <= 0 && !G.state.inCombat) {
      G.showGameOver();
      return true;
    }
    return false;
  };

  // --- Requirements check ---
  G.checkRequires = function(req) {
    if (!req) return { ok: true, reason: '' };
    if (req.item && !G.hasItem(req.item)) {
      var item = window.ITEMS && window.ITEMS[req.item];
      return { ok: false, reason: 'Needs: ' + (item ? item.name : req.item) };
    }
    if (req.flag && !G.hasFlag(req.flag)) {
      // If flag name matches an item id, show that item's name
      var flagItem = window.ITEMS && window.ITEMS[req.flag];
      if (flagItem) {
        return { ok: false, reason: 'Needs: ' + flagItem.name };
      }
      return { ok: false, reason: 'Needs: something you haven\'t found yet' };
    }
    if (req.notFlag && G.hasFlag(req.notFlag)) {
      return { ok: false, reason: 'Cannot do this now' };
    }
    if (req.gold !== undefined && G.state.gold < req.gold) {
      return { ok: false, reason: 'Needs: ' + req.gold + ' gold' };
    }
    if (req.minHp !== undefined && G.state.hp < req.minHp) {
      return { ok: false, reason: 'Too hurt (needs ' + req.minHp + ' HP)' };
    }
    return { ok: true, reason: '' };
  };

  // --- Apply effects ---
  G.applyEffects = function(eff) {
    if (!eff) return;
    if (eff.gives) {
      for (var i = 0; i < eff.gives.length; i++) {
        var id = eff.gives[i];
        if (G.addItem(id)) {
          var item = window.ITEMS && window.ITEMS[id];
          G.toast('+ ' + (item ? item.name : id), 'positive');
        }
      }
    }
    if (eff.takes) {
      for (var i = 0; i < eff.takes.length; i++) {
        if (G.removeItem(eff.takes[i])) {
          var item = window.ITEMS && window.ITEMS[eff.takes[i]];
          G.toast('- ' + (item ? item.name : eff.takes[i]), 'negative');
        }
      }
    }
    if (eff.setFlag) G.setFlag(eff.setFlag); // setFlag now handles string or array
    if (eff.hp) {
      G.toast((eff.hp > 0 ? '+' : '') + eff.hp + ' HP', eff.hp > 0 ? 'positive' : 'negative');
      G.modifyHp(eff.hp);
    }
    if (eff.gold) {
      G.state.gold += eff.gold;
      G.toast((eff.gold > 0 ? '+' : '') + eff.gold + ' gold', eff.gold > 0 ? 'positive' : 'negative');
    }
  };

  // --- Node navigation ---
  G.goToNode = function(nodeId) {
    var story = window.STORY;
    if (!story || !story.nodes) { G.showUnknownPath(); return; }
    var node = story.nodes[nodeId];
    if (!node) {
      console.warn('Emberfall: unknown node id "' + nodeId + '"');
      G.showUnknownPath();
      return;
    }
    G.state.nodeId = nodeId;

    // Apply onEnter effects
    if (node.onEnter) G.applyEffects(node.onEnter);
    // Also handle top-level gives/takes/setFlag/hp/gold on node (some data files use this pattern)
    if (node.gives) G.applyEffects({ gives: node.gives });
    if (node.takes) G.applyEffects({ takes: node.takes });
    if (node.setFlag) G.applyEffects({ setFlag: node.setFlag });
    if (node.hp) G.applyEffects({ hp: node.hp });
    if (node.gold) G.applyEffects({ gold: node.gold });

    // Check death
    if (G.state.hp <= 0) { G.showGameOver(); return; }

    // Save
    G.save();

    // Check ending
    if (node.ending) {
      G.showEnding(node.ending);
      return;
    }

    // Render
    G.renderNode(node);
  };

  // --- Save / Load ---
  G.save = function() {
    try {
      localStorage.setItem('emberfall_save', JSON.stringify(G.state));
    } catch(e) { /* ignore */ }
  };

  G.load = function() {
    try {
      var data = localStorage.getItem('emberfall_save');
      if (data) {
        G.state = JSON.parse(data);
        return true;
      }
    } catch(e) { /* ignore */ }
    return false;
  };

  G.hasSave = function() {
    return !!localStorage.getItem('emberfall_save');
  };

  G.clearSave = function() {
    localStorage.removeItem('emberfall_save');
  };

  // --- Endings persistence ---
  G.unlockEnding = function(endingId) {
    var unlocked = [];
    try {
      unlocked = JSON.parse(localStorage.getItem('emberfall_endings') || '[]');
    } catch(e) {}
    if (unlocked.indexOf(endingId) === -1) {
      unlocked.push(endingId);
      localStorage.setItem('emberfall_endings', JSON.stringify(unlocked));
    }
  };

  G.getUnlockedEndings = function() {
    try {
      return JSON.parse(localStorage.getItem('emberfall_endings') || '[]');
    } catch(e) { return []; }
  };

  G.getAllEndings = function() {
    var story = window.STORY;
    if (!story || !story.nodes) return [];
    var endings = [];
    var ids = Object.keys(story.nodes);
    for (var i = 0; i < ids.length; i++) {
      var node = story.nodes[ids[i]];
      if (node.ending) endings.push(node.ending);
    }
    return endings;
  };

  // --- Unknown path ---
  G.showUnknownPath = function() {
    G.showScreen('screen-game');
    var panel = document.getElementById('story-panel');
    var textEl = document.getElementById('story-text');
    var choicesEl = document.getElementById('choices');
    textEl.textContent = '';
    choicesEl.innerHTML = '';
    var card = document.createElement('div');
    card.className = 'unknown-card';
    card.innerHTML = '<p>This path is still overgrown...</p>';
    var btn = document.createElement('button');
    btn.className = 'menu-btn';
    btn.textContent = 'Go to Crossroads';
    var startNode = (window.STORY && window.STORY.nodes && window.STORY.nodes.crossroads) ? 'crossroads' : (window.STORY ? window.STORY.start : 'intro');
    btn.onclick = function() { G.goToNode(startNode); };
    card.appendChild(btn);
    panel.appendChild(card);
  };
})();