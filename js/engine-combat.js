// Emberfall — Engine Combat: turn-based combat system
(function(){
  var G = window.Emberfall;

  G.combat = null;

  function newCombat(enemyId, winNode, loseNode) {
    var eData = window.ENEMIES && window.ENEMIES[enemyId];
    if (!eData) { console.warn('Unknown enemy: ' + enemyId); return null; }
    return {
      enemyId: enemyId,
      enemy: JSON.parse(JSON.stringify(eData)),
      enemyHp: eData.hp,
      winNode: winNode,
      loseNode: loseNode,
      turn: 0,
      playerDefending: false,
      playerAtkBonus: 0,
      busy: false,
      log: []
    };
  }

  G.startCombat = function(enemyId, winNode, loseNode) {
    G.combat = newCombat(enemyId, winNode, loseNode);
    if (!G.combat) { G.goToNode(winNode); return; }
    G.state.inCombat = true;
    G.showCombatUI();
    G.combatLog('A ' + G.combat.enemy.name + ' appears!', 'system');
  };

  // Guard: ignore actions while an enemy turn / win delay is pending
  function canAct() {
    return G.combat && !G.combat.busy;
  }

  function setBusy(v) {
    if (!G.combat) return;
    G.combat.busy = v;
    var btns = document.querySelectorAll('.combat-btn[data-action]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('busy', v);
      btns[i].disabled = v;
    }
    if (!v) G.updateCombatButtons();
  }
  G.setCombatBusy = setBusy;

  G.combatLog = function(msg, type) {
    if (!G.combat) return;
    G.combat.log.push({ msg: msg, type: type || '' });
    var logEl = document.getElementById('combat-log');
    if (logEl) {
      var p = document.createElement('p');
      p.textContent = msg;
      if (type) p.className = type;
      logEl.appendChild(p);
      logEl.scrollTop = logEl.scrollHeight;
    }
  };

  function calcDamage(atk, def) {
    return Math.max(1, atk - def + Math.floor(Math.random() * 3));
  }

  G.combatAttack = function() {
    if (!canAct()) return;
    setBusy(true);
    var c = G.combat;
    var stats = G.getStats();
    var dmg = calcDamage(stats.atk + c.playerAtkBonus, c.enemy.def);
    var crit = dmg >= stats.atk + c.playerAtkBonus - c.enemy.def + 2;
    c.playerAtkBonus = 0; // reset bonus after use
    c.enemyHp -= dmg;
    G.combatLog('You hit for ' + dmg + ' damage!', 'player-action');

    // Flash enemy and show damage
    if (window.CombatFx) {
      CombatFx.shake(8);
      CombatFx.flashEnemy();
      CombatFx.shakeEnemy();
      var color = crit ? '#feae34' : '#f77622';
      var text = crit ? 'CRIT!' : ('-' + dmg);
      CombatFx.float(240, 90, text, color);
    }
    G.flashEnemy();

    if (c.enemyHp <= 0) {
      if (window.CombatFx) CombatFx.killEnemy();
      G.combatWin();
      return;
    }
    // Enemy turn
    setTimeout(function(){ G.combatEnemyTurn(); setBusy(false); }, 400);
  };

  G.combatDefend = function() {
    if (!canAct()) return;
    setBusy(true);
    var c = G.combat;
    c.playerDefending = true;
    c.playerAtkBonus += 1;
    G.combatLog('You brace for the next attack. (+1 ATK next hit)', 'player-action');
    setTimeout(function(){ G.combatEnemyTurn(); setBusy(false); }, 400);
  };

  G.combatItem = function(itemId) {
    if (!canAct()) return;
    setBusy(true);
    var c = G.combat;
    var item = window.ITEMS && window.ITEMS[itemId];
    if (!item) { setBusy(false); return; }
    G.removeItem(itemId);

    if (item.heal) {
      G.modifyHp(item.heal);
      G.combatLog('Used ' + item.name + '. Healed ' + item.heal + ' HP!', 'player-action');
    }
    if (item.damage) {
      c.enemyHp -= item.damage;
      G.combatLog('Used ' + item.name + '! ' + item.damage + ' damage!', 'player-action');
      G.flashEnemy();
      if (c.enemyHp <= 0) { G.combatWin(); return; }
    }
    G.updateCombatUI();
    setTimeout(function(){ G.combatEnemyTurn(); setBusy(false); }, 400);
  };

  G.combatFlee = function() {
    if (!canAct()) return;
    var c = G.combat;
    if (!c.enemy.canFlee) {
      G.combatLog('Cannot flee from this enemy!', 'system');
      return;
    }
    if (Math.random() < 0.5) {
      G.combatLog('You fled successfully!', 'system');
      setBusy(true);
      setTimeout(function() {
        G.endCombat();
        // Re-render current node WITHOUT re-applying onEnter effects
        var node = window.STORY && window.STORY.nodes && window.STORY.nodes[G.state.nodeId];
        if (node) G.renderNode(node);
        else G.goToNode(G.state.nodeId);
      }, 400);
    } else {
      G.combatLog('Failed to flee!', 'system');
      setBusy(true);
      setTimeout(function(){ G.combatEnemyTurn(true); setBusy(false); }, 400);
    }
  };

  G.combatEnemyTurn = function(freeHit) {
    if (!G.combat) return;
    var c = G.combat;
    c.turn++;

    // Handle specials
    if (c.enemy.special === 'regen' && c.enemyHp < c.enemy.hp) {
      c.enemyHp = Math.min(c.enemy.hp, c.enemyHp + 2);
      G.combatLog(c.enemy.name + ' regenerates 2 HP!', 'enemy-action');
    }

    // Double attack on every 3rd turn
    var attacks = 1;
    if (c.enemy.special === 'double' && c.turn % 3 === 0) {
      attacks = 2;
    }

    for (var i = 0; i < attacks; i++) {
      var stats = G.getStats();
      var dmg = calcDamage(c.enemy.atk, stats.def);
      if (c.playerDefending) {
        dmg = Math.max(1, Math.floor(dmg / 2));
        c.playerDefending = false;
      }
      G.modifyHp(-dmg);
      G.combatLog(c.enemy.name + ' hits you for ' + dmg + '!', 'enemy-action');

      // Show damage to player
      if (window.CombatFx) {
        CombatFx.shake(6);
        CombatFx.flashPlayer();
        CombatFx.shakePlayer();
        CombatFx.float(80, 90, '-' + dmg, '#a22633');
      }

      // Drain special
      if (c.enemy.special === 'drain') {
        c.enemyHp = Math.min(c.enemy.hp, c.enemyHp + dmg);
        G.combatLog(c.enemy.name + ' drains ' + dmg + ' HP!', 'enemy-action');
      }

      // Poison special (use combat state, not G.state)
      if (c.enemy.special === 'poison' && !c.poisonTurns) {
        c.poisonTurns = 3;
        G.combatLog('You are poisoned!', 'enemy-action');
      }

      if (G.state.hp <= 0) {
        G.combatLose();
        return;
      }
    }

    // Poison tick
    if (c.poisonTurns && c.poisonTurns > 0) {
      G.modifyHp(-1);
      c.poisonTurns--;
      G.combatLog('Poison deals 1 damage! (' + c.poisonTurns + ' turns left)', 'enemy-action');
      if (G.state.hp <= 0) { G.combatLose(); return; }
    }

    G.updateCombatUI();
  };

  G.combatWin = function() {
    var c = G.combat;
    G.combatLog('Defeated ' + c.enemy.name + '!', 'system');
    setBusy(true);

    // Gold and drops
    if (c.enemy.gold) {
      G.state.gold += c.enemy.gold;
      G.toast('+' + c.enemy.gold + ' gold', 'positive');
    }
    if (c.enemy.drops) {
      for (var i = 0; i < c.enemy.drops.length; i++) {
        var dropId = c.enemy.drops[i];
        if (G.addItem(dropId)) {
          var item = window.ITEMS && window.ITEMS[dropId];
          G.toast('+ ' + (item ? item.name : dropId), 'positive');
        }
      }
    }

    setTimeout(function() {
      G.endCombat();
      G.goToNode(c.winNode);
    }, 1000);
  };

  G.combatLose = function() {
    var c = G.combat;
    setBusy(true);
    if (c.loseNode && window.STORY && window.STORY.nodes && window.STORY.nodes[c.loseNode]) {
      G.combatLog('You have been defeated...', 'system');
      setTimeout(function() {
        G.endCombat();
        // Lose nodes are story content ("you wake up robbed") — must display.
        // Set hp to 1 so goToNode's death check doesn't trigger game over.
        G.state.hp = 1;
        G.goToNode(c.loseNode);
      }, 1000);
    } else {
      G.combatLog('You have fallen...', 'system');
      setTimeout(function() {
        G.endCombat();
        G.showGameOver();
      }, 1000);
    }
  };

  G.endCombat = function() {
    G.state.inCombat = false;
    G.combat = null;
    var panel = document.getElementById('combat-panel');
    if (panel) panel.classList.add('hidden');
  };

  G.flashEnemy = function() {
    // Flash the combat enemy sprite if in combat, otherwise the main enemy canvas
    if (G.state.inCombat) {
      if (window.CombatFx) CombatFx.flashEnemy();
    } else {
      var canvas = document.getElementById('enemy-canvas');
      if (canvas) {
        canvas.style.filter = 'brightness(3)';
        setTimeout(function(){ canvas.style.filter = ''; }, 150);
      }
    }
  };

  G.showCombatUI = function() {
    var panel = document.getElementById('combat-panel');
    if (panel) panel.classList.remove('hidden');
    var logEl = document.getElementById('combat-log');
    if (logEl) logEl.innerHTML = '';
    var nameEl = document.getElementById('combat-enemy-name');
    if (nameEl && G.combat) nameEl.textContent = G.combat.enemy.name;
    
    // Start combat animation
    if (window.CombatFx) {
      CombatFx.init();
      CombatFx.reset();
      CombatFx.setEnemy(G.combat.enemy.sprite || G.combat.enemyId);
      var node = window.STORY && window.STORY.nodes && window.STORY.nodes[G.state.nodeId];
      var sceneId = (node && node.scene) || 'crossroads';
      CombatFx.setScene(sceneId);
      var banner = 'A ' + G.combat.enemy.name + ' blocks the way';
      CombatFx.showBanner(banner);
    }
    
    G.updateCombatUI();
    G.updateCombatButtons();
    setBusy(false); // ensure buttons are enabled at combat start
  };

  G.updateCombatUI = function() {
    if (!G.combat) return;
    var stats = G.getStats();
    
    // Player HP bar with color coding
    var pFill = document.getElementById('combat-player-hp');
    var pNum = document.getElementById('combat-player-hp-num');
    if (pFill) {
      var pct = Math.max(0, (G.state.hp / stats.maxHp) * 100);
      pFill.style.width = pct + '%';
      if (pct < 30) pFill.style.background = 'var(--accent-red)';
      else if (pct < 60) pFill.style.background = 'var(--accent-gold)';
      else pFill.style.background = 'var(--accent-green)';
    }
    if (pNum) pNum.textContent = G.state.hp + '/' + stats.maxHp;
    
    // Enemy HP bar with color coding
    var eFill = document.getElementById('combat-enemy-hp');
    var eNum = document.getElementById('combat-enemy-hp-num');
    if (eFill) {
      var ePct = Math.max(0, (G.combat.enemyHp / G.combat.enemy.hp) * 100);
      eFill.style.width = ePct + '%';
      if (ePct < 30) eFill.style.background = 'var(--accent-red)';
      else if (ePct < 60) eFill.style.background = 'var(--accent-gold)';
      else eFill.style.background = 'var(--accent-green)';
    }
    if (eNum) eNum.textContent = G.combat.enemyHp + '/' + G.combat.enemy.hp;
    
    // Poison icons
    var playerPoison = document.getElementById('combat-player-poison');
    if (playerPoison) {
      if (G.combat.poisonTurns && G.combat.poisonTurns > 0) {
        playerPoison.classList.remove('hidden');
        var pctx = playerPoison.getContext('2d');
        pctx.clearRect(0, 0, 16, 16);
        Art.drawIcon(pctx, 'herb', 0, 0, 1);
      } else {
        playerPoison.classList.add('hidden');
      }
    }
    
    G.updateHUD();
  };

  G.updateCombatButtons = function() {
    if (!G.combat) return;
    var fleeBtn = document.querySelector('[data-action="flee"]');
    if (fleeBtn) fleeBtn.disabled = G.combat.busy || !G.combat.enemy.canFlee;
  };
})();