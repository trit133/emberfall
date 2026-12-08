// Emberfall — Engine UI: rendering, screens, typewriter, input, init
(function(){
  var G = window.Emberfall;

  // --- Screen management ---
  G.currentScreen = 'screen-title';
  G.showScreen = function(id) {
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) screens[i].classList.remove('active');
    var el = document.getElementById(id);
    if (el) el.classList.add('active');
    G.currentScreen = id;
  };

  // --- Toast ---
  G.toast = function(msg, type) {
    var container = document.getElementById('toast-container');
    if (!container) return;
    var el = document.createElement('div');
    el.className = 'toast' + (type ? ' ' + type : '');
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(function(){ if (el.parentNode) el.parentNode.removeChild(el); }, 2500);
  };

  // --- HUD ---
  G.updateHUD = function() {
    var stats = G.getStats();
    var hpFill = document.getElementById('hp-fill');
    var hpText = document.getElementById('hp-text');
    if (hpFill) hpFill.style.width = Math.max(0, (G.state.hp / stats.maxHp) * 100) + '%';
    if (hpText) hpText.textContent = G.state.hp + '/' + stats.maxHp;
    var atkEl = document.getElementById('stat-atk');
    var defEl = document.getElementById('stat-def');
    var goldEl = document.getElementById('stat-gold');
    if (atkEl) atkEl.textContent = stats.atk;
    if (defEl) defEl.textContent = stats.def;
    if (goldEl) goldEl.textContent = G.state.gold;
  };

  // --- Typewriter ---
  var typewriterTimer = null;
  var typewriterDone = true;
  var typewriterFullText = '';
  var typewriterIdx = 0;
  var typewriterEl = null;
  var typewriterCallback = null;

  function startTypewriter(el, text, callback) {
    if (typewriterTimer) clearInterval(typewriterTimer);
    typewriterEl = el;
    typewriterFullText = text;
    typewriterIdx = 0;
    typewriterDone = false;
    typewriterCallback = callback;
    el.textContent = '';
    typewriterTimer = setInterval(function(){
      if (typewriterIdx >= typewriterFullText.length) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
        typewriterDone = true;
        if (typewriterCallback) typewriterCallback();
        return;
      }
      typewriterIdx++;
      el.textContent = typewriterFullText.substring(0, typewriterIdx);
    }, 20);
  }

  function skipTypewriter() {
    if (typewriterTimer) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
    if (typewriterEl && typewriterFullText) {
      typewriterEl.textContent = typewriterFullText;
    }
    typewriterDone = true;
    if (typewriterCallback) { typewriterCallback(); typewriterCallback = null; }
  }
  G.skipTypewriter = skipTypewriter;

  // --- Scene rendering ---
  var sceneCanvas, sceneCtx, enemyCanvas, enemyCtx;
  var currentSceneId = '';
  var currentEnemyId = '';
  var animFrame = 0;

  function initCanvases() {
    sceneCanvas = document.getElementById('scene-canvas');
    sceneCtx = sceneCanvas ? sceneCanvas.getContext('2d') : null;
    enemyCanvas = document.getElementById('enemy-canvas');
    enemyCtx = enemyCanvas ? enemyCanvas.getContext('2d') : null;
  }

  function renderLoop() {
    animFrame++;
    var t = animFrame / 60;
    if (sceneCtx && currentSceneId) {
      Art.drawScene(sceneCtx, currentSceneId, t);
    }
    if (enemyCtx && currentEnemyId) {
      enemyCtx.clearRect(0, 0, 32, 32);
      Art.drawSprite(enemyCtx, currentEnemyId, 0, 0, 1, { t: t });
    }
    requestAnimationFrame(renderLoop);
  }

  // --- Title screen canvas ---
  function renderTitleCanvas() {
    var tc = document.getElementById('title-canvas');
    if (!tc) return;
    var ctx = tc.getContext('2d');
    var frame = 0;
    function titleLoop() {
      frame++;
      var t = frame / 60;
      Art.drawScene(ctx, 'night', t);
      // Title text on canvas
      ctx.fillStyle = '#f4a83d';
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('EMBERFALL', 160, 100);
      requestAnimationFrame(titleLoop);
    }
    titleLoop();
  }

  // --- Render node ---
  G.renderNode = function(node) {
    G.showScreen('screen-game');
    initCanvases();

    // Scene
    currentSceneId = node.scene || 'crossroads';
    sceneCanvas.style.display = '';

    // Enemy
    var enemyCanvasEl = document.getElementById('enemy-canvas');
    if (node.enemy) {
      currentEnemyId = node.enemy;
      if (enemyCanvasEl) enemyCanvasEl.classList.add('visible');
    } else {
      currentEnemyId = '';
      if (enemyCanvasEl) enemyCanvasEl.classList.remove('visible');
    }

    // HUD
    G.updateHUD();

    // Story text with typewriter
    var textEl = document.getElementById('story-text');
    var choicesEl = document.getElementById('choices');
    choicesEl.innerHTML = '';

    // Remove any unknown-path card
    var card = document.querySelector('.unknown-card');
    if (card) card.parentNode.removeChild(card);

    startTypewriter(textEl, node.text, function(){
      G.renderChoices(node);
    });
  };

  // --- Render choices ---
  G.renderChoices = function(node) {
    var choicesEl = document.getElementById('choices');
    choicesEl.innerHTML = '';
    if (!node.choices || node.choices.length === 0) {
      // Ending node with no choices
      return;
    }

    var visibleIdx = 0;
    for (var i = 0; i < node.choices.length; i++) {
      var choice = node.choices[i];
      var req = G.checkRequires(choice.requires);
      var showLocked = choice.showLocked && !req.ok;

      if (!req.ok && !showLocked) continue; // hidden

      visibleIdx++;
      var btn = document.createElement('button');
      btn.className = 'choice-btn' + (!req.ok ? ' locked' : '');
      btn.setAttribute('data-idx', visibleIdx);

      var keySpan = '<span class="choice-key">' + visibleIdx + '.</span> ';
      var text = keySpan + choice.text;
      if (!req.ok) {
        text += '<span class="lock-reason">🔒 ' + req.reason + '</span>';
      }
      btn.innerHTML = text;

      if (req.ok) {
        (function(c){
          btn.onclick = function(){ G.pickChoice(c); };
        })(choice);
      } else {
        btn.disabled = true;
      }
      choicesEl.appendChild(btn);
    }
  };

  // --- Pick choice ---
  G.pickChoice = function(choice) {
    // Apply choice effects
    G.applyEffects(choice);
    if (G.state.hp <= 0) return;

    // Fight?
    if (choice.fight) {
      G.startCombat(choice.fight.enemy, choice.fight.win, choice.fight.lose);
      return;
    }

    // Goto
    if (choice.goto) {
      G.goToNode(choice.goto);
    }
  };

  // --- Ending screen ---
  G.showEnding = function(ending) {
    G.unlockEnding(ending.id);
    G.clearSave();

    G.showScreen('screen-ending');
    var banner = document.getElementById('ending-banner');
    var title = document.getElementById('ending-title');
    var count = document.getElementById('ending-count');

    if (banner) {
      banner.className = 'ending-banner ' + ending.kind;
    }
    if (title) title.textContent = ending.title;

    var allEndings = G.getAllEndings();
    var unlocked = G.getUnlockedEndings();
    if (count) count.textContent = 'Endings found: ' + unlocked.length + ' / ' + allEndings.length;
  };

  // --- Game over ---
  G.showGameOver = function() {
    G.clearSave();
    G.showScreen('screen-gameover');
  };

  // --- Journal ---
  function showJournal() {
    G.showScreen('screen-journal');
    var list = document.getElementById('endings-list');
    if (!list) return;
    list.innerHTML = '';
    var allEndings = G.getAllEndings();
    var unlocked = G.getUnlockedEndings();
    for (var i = 0; i < allEndings.length; i++) {
      var e = allEndings[i];
      var card = document.createElement('div');
      var isUnlocked = unlocked.indexOf(e.id) !== -1;
      card.className = 'ending-card' + (isUnlocked ? ' unlocked' : '');
      card.innerHTML = '<div class="ending-kind ' + (isUnlocked ? e.kind : '') + '">' +
        (isUnlocked ? e.kind : '???') + '</div><div>' +
        (isUnlocked ? e.title : '???') + '</div>';
      list.appendChild(card);
    }
  }

  // --- Inventory ---
  function showInventory() {
    var modal = document.getElementById('modal-inventory');
    var grid = document.getElementById('inventory-grid');
    if (!modal || !grid) return;

    grid.innerHTML = '';
    if (G.state.items.length === 0) {
      grid.innerHTML = '<div class="inv-empty">Your bag is empty.</div>';
    } else {
      for (var i = 0; i < G.state.items.length; i++) {
        var id = G.state.items[i];
        var item = window.ITEMS && window.ITEMS[id];
        if (!item) continue;
        var div = document.createElement('div');
        div.className = 'inv-item';
        var canvas = document.createElement('canvas');
        canvas.width = 16;
        canvas.height = 16;
        var ctx = canvas.getContext('2d');
        Art.drawIcon(ctx, item.icon || '__fallback', 0, 0, 1);
        div.appendChild(canvas);
        var name = document.createElement('div');
        name.className = 'inv-name';
        name.textContent = item.name;
        div.appendChild(name);

        // Tooltip on hover
        (function(itemId, itemData){
          div.onmouseenter = function(e) {
            var tt = document.createElement('div');
            tt.className = 'inv-tooltip';
            tt.id = 'active-tooltip';
            var statsHtml = '';
            if (itemData.atk) statsHtml += 'ATK +' + itemData.atk + ' ';
            if (itemData.def) statsHtml += 'DEF +' + itemData.def + ' ';
            if (itemData.maxHp) statsHtml += 'MaxHP +' + itemData.maxHp + ' ';
            if (itemData.heal) statsHtml += 'Heals ' + itemData.heal + ' ';
            if (itemData.damage) statsHtml += 'Deals ' + itemData.damage + ' ';
            tt.innerHTML = '<div class="tt-name">' + itemData.name + '</div>' +
              '<div class="tt-desc">' + itemData.desc + '</div>' +
              '<div class="tt-stats">' + statsHtml + '</div>';
            document.body.appendChild(tt);
            tt.style.left = (e.clientX + 10) + 'px';
            tt.style.top = (e.clientY - 10) + 'px';
          };
          div.onmouseleave = function() {
            var tt = document.getElementById('active-tooltip');
            if (tt) tt.parentNode.removeChild(tt);
          };
        })(id, item);

        grid.appendChild(div);
      }
    }
    modal.classList.remove('hidden');
  }

  function hideInventory() {
    var modal = document.getElementById('modal-inventory');
    if (modal) modal.classList.add('hidden');
  }

  // --- Combat item picker ---
  function showCombatItemPicker() {
    var consumables = [];
    for (var i = 0; i < G.state.items.length; i++) {
      var id = G.state.items[i];
      var item = window.ITEMS && window.ITEMS[id];
      if (item && item.type === 'consumable' && (item.heal || item.damage)) {
        consumables.push(id);
      }
    }
    if (consumables.length === 0) {
      G.combatLog('No usable items!', 'system');
      return;
    }
    // Show in combat log as clickable
    var logEl = document.getElementById('combat-log');
    if (!logEl) return;
    var pickDiv = document.createElement('div');
    pickDiv.id = 'combat-item-pick';
    for (var i = 0; i < consumables.length; i++) {
      var id = consumables[i];
      var item = window.ITEMS[id];
      var btn = document.createElement('button');
      btn.className = 'combat-btn';
      btn.style.margin = '0.2rem';
      btn.textContent = item.name;
      (function(itemId){
        btn.onclick = function() {
          var pick = document.getElementById('combat-item-pick');
          if (pick) pick.parentNode.removeChild(pick);
          G.combatItem(itemId);
        };
      })(id);
      pickDiv.appendChild(btn);
    }
    var cancelBtn = document.createElement('button');
    cancelBtn.className = 'combat-btn';
    cancelBtn.textContent = 'Cancel';
    cancelBtn.onclick = function() {
      var pick = document.getElementById('combat-item-pick');
      if (pick) pick.parentNode.removeChild(pick);
    };
    pickDiv.appendChild(cancelBtn);
    logEl.appendChild(pickDiv);
    logEl.scrollTop = logEl.scrollHeight;
  }

  // --- Keyboard input ---
  function handleKey(e) {
    // Skip typewriter with space or click
    if (e.key === ' ' || e.key === 'Enter') {
      if (!typewriterDone) {
        e.preventDefault();
        skipTypewriter();
        return;
      }
    }
    // Number keys for choices
    var num = parseInt(e.key);
    if (num >= 1 && num <= 9) {
      var btns = document.querySelectorAll('.choice-btn:not(.locked):not([disabled])');
      if (btns[num - 1]) {
        btns[num - 1].click();
      }
    }
  }

  // --- Init ---
  function init() {
    // Title screen
    var btnContinue = document.getElementById('btn-continue');
    var btnNew = document.getElementById('btn-new');
    var btnJournal = document.getElementById('btn-journal');
    var btnJournalBack = document.getElementById('btn-journal-back');
    var btnRestart = document.getElementById('btn-restart');
    var btnGameoverRestart = document.getElementById('btn-gameover-restart');
    var btnBag = document.getElementById('btn-bag');
    var btnCloseInv = document.getElementById('btn-close-inventory');

    if (btnContinue) {
      btnContinue.disabled = !G.hasSave();
      btnContinue.onclick = function() {
        if (G.load()) {
          G.showScreen('screen-game');
          initCanvases();
          var node = window.STORY && window.STORY.nodes && window.STORY.nodes[G.state.nodeId];
          if (node) G.renderNode(node);
          else G.goToNode(window.STORY ? window.STORY.start : 'intro');
        }
      };
    }
    if (btnNew) {
      btnNew.onclick = function() {
        G.state = G.newState();
        G.clearSave();
        var startNode = (window.STORY && window.STORY.start) ? window.STORY.start : 'intro';
        G.goToNode(startNode);
      };
    }
    if (btnJournal) btnJournal.onclick = showJournal;
    if (btnJournalBack) btnJournalBack.onclick = function(){ G.showScreen('screen-title'); };
    if (btnRestart) btnRestart.onclick = function(){ G.showScreen('screen-title'); };
    if (btnGameoverRestart) btnGameoverRestart.onclick = function(){ G.showScreen('screen-title'); };
    if (btnBag) btnBag.onclick = showInventory;
    if (btnCloseInv) btnCloseInv.onclick = hideInventory;

    // Combat action buttons
    var combatBtns = document.querySelectorAll('.combat-btn[data-action]');
    for (var i = 0; i < combatBtns.length; i++) {
      (function(btn){
        var action = btn.getAttribute('data-action');
        btn.onclick = function() {
          if (!G.combat) return;
          switch(action) {
            case 'attack': G.combatAttack(); break;
            case 'defend': G.combatDefend(); break;
            case 'item': showCombatItemPicker(); break;
            case 'flee': G.combatFlee(); break;
          }
        };
      })(combatBtns[i]);
    }

    // Click to skip typewriter
    var storyText = document.getElementById('story-text');
    if (storyText) {
      storyText.style.cursor = 'pointer';
      storyText.onclick = function(){ if (!typewriterDone) skipTypewriter(); };
    }

    // Keyboard
    document.addEventListener('keydown', handleKey);

    // Start render loop
    initCanvases();
    renderLoop();
    renderTitleCanvas();

    // Show title
    G.showScreen('screen-title');
  }

  // Boot
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();