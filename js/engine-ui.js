// Emberfall — Engine UI: rendering, screens, typewriter, input, init
(function(){
  var G = window.Emberfall;

  // --- Combat FX: arena rendering, hit feedback, floating numbers ---
  var CombatFx = (function(){
    var arena = null;
    var sceneId = 'crossroads';
    var animFrame = 0;
    var animTimer = null;
    var shake = 0;
    var floats = [];
    var bannerTimer = null;
    var enemySpriteId = 'goblin';
    
    var combatants = {
      player: { x: 80, y: 0, flash: 0, shake: 0, dead: false },
      enemy: { x: 240, y: 0, flash: 0, shake: 0, dead: false }
    };

    function init() {
      var cv = document.getElementById('combat-scene-canvas');
      if (!cv) return;
      arena = { cv: cv, ctx: cv.getContext('2d') };
      startAnim();
    }

    function startAnim() {
      if (animTimer) clearInterval(animTimer);
      animTimer = setInterval(function(){
        animFrame++;
        drawArena();
      }, 1000 / 30);
    }

    function drawArena() {
      if (!arena || !G.combat) return;
      var ctx = arena.ctx;
      ctx.save();
      if (shake > 0) {
        var sx = (Math.random() - 0.5) * shake;
        var sy = (Math.random() - 0.5) * shake;
        ctx.translate(sx, sy);
        shake *= 0.85;
        if (shake < 0.5) shake = 0;
      }
      Art.drawScene(ctx, sceneId, animFrame / 60);
      drawFighter(ctx, combatants.player, 'hero', false);
      drawFighter(ctx, combatants.enemy, enemySpriteId, true);
      drawFloats(ctx);
      ctx.restore();
    }

    function drawFighter(ctx, c, spriteId, flip) {
      if (c.dead) return;
      var size = Art.spriteSize(spriteId);
      var scale = Math.max(1, Math.floor(60 / Math.max(size.w, size.h)));
      var w = size.w * scale, h = size.h * scale;
      var groundY = 130;
      var cx = c.x, cy = groundY + c.y;
      var shakeX = 0, shakeY = 0;
      if (c.shake > 0) {
        shakeX = (Math.random() - 0.5) * 4;
        shakeY = (Math.random() - 0.5) * 2;
        c.shake *= 0.8;
        if (c.shake < 0.3) c.shake = 0;
      }
      // Shadow
      ctx.save();
      ctx.globalAlpha = 0.35;
      Art.disc(ctx, cx, groundY + 2, w * 0.4, 4, '#181425');
      ctx.restore();
      // Sprite
      var opts = { t: animFrame / 60, flash: c.flash > 0, flip: flip };
      if (c.flash > 0) c.flash--;
      Art.drawSprite(ctx, spriteId, cx - w / 2 + shakeX, cy - h + shakeY, scale, opts);
    }

    function drawFloats(ctx) {
      for (var i = floats.length - 1; i >= 0; i--) {
        var f = floats[i];
        f.life--;
        f.y -= 0.8;
        if (f.life <= 0) { floats.splice(i, 1); continue; }
        var alpha = Math.min(1, f.life / 20);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = 'bold 12px Silkscreen';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#181425';
        ctx.fillText(f.text, f.x + 1, f.y + 1);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
        ctx.restore();
      }
    }

    return {
      init: init,
      setScene: function(id) { sceneId = id; },
      setEnemy: function(id) { enemySpriteId = id; },
      shake: function(amount) { shake = amount; },
      float: function(x, y, text, color) {
        floats.push({ x: x, y: y, text: text, color: color, life: 40 });
      },
      flashEnemy: function() { combatants.enemy.flash = 8; },
      flashPlayer: function() { combatants.player.flash = 8; },
      shakeEnemy: function() { combatants.enemy.shake = 6; },
      shakePlayer: function() { combatants.player.shake = 6; },
      killEnemy: function() { combatants.enemy.dead = true; },
      reset: function() {
        combatants.player = { x: 80, y: 0, flash: 0, shake: 0, dead: false };
        combatants.enemy = { x: 240, y: 0, flash: 0, shake: 0, dead: false };
        floats = [];
        shake = 0;
      },
      showBanner: function(text) {
        var el = document.getElementById('combat-banner');
        var txt = document.getElementById('combat-banner-text');
        if (!el || !txt) return;
        txt.textContent = text;
        el.classList.remove('hidden');
        if (bannerTimer) clearTimeout(bannerTimer);
        bannerTimer = setTimeout(function(){ el.classList.add('hidden'); }, 2000);
      }
    };
  })();
  window.CombatFx = CombatFx;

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
    // Icon: item icon for item toasts, heart for HP, coin for gold, sparkle otherwise.
    var iconId = null;
    var m = /^\+ (.+)$/.exec(msg) || /^- (.+)$/.exec(msg);
    if (m && window.ITEMS) {
      for (var id in window.ITEMS) {
        if (window.ITEMS[id].name === m[1]) { iconId = window.ITEMS[id].icon || 'sparkle'; break; }
      }
    }
    if (!iconId && /HP/.test(msg)) iconId = 'heart';
    if (!iconId && /gold/i.test(msg)) iconId = 'coin';
    if (!iconId) iconId = 'sparkle';
    if (window.UIArt) {
      var c = window.UIArt.iconCanvas(iconId, 2);
      if (c) el.appendChild(c);
    }
    var span = document.createElement('span');
    span.textContent = msg;
    el.appendChild(span);
    container.appendChild(el);
    setTimeout(function(){ if (el.parentNode) el.parentNode.removeChild(el); }, 2600);
  };

  // --- HUD ---
  function renderHearts() {
    var wrap = document.getElementById('hearts');
    if (!wrap || !window.UIArt) return;
    var stats = G.getStats();
    var hp = G.state.hp, max = stats.maxHp;
    var total = Math.ceil(max / 4);
    // Cap the row at 10 hearts; beyond that show a numeric tail.
    var shown = Math.min(total, 10);
    wrap.innerHTML = '';
    for (var i = 0; i < shown; i++) {
      var filled = hp - i * 4;
      var id = filled >= 4 ? 'heart' : (filled >= 2 ? 'heart_half' : 'heart_empty');
      var c = window.UIArt.iconCanvas(id, 2);
      if (c) wrap.appendChild(c);
    }
    if (total > shown) {
      var more = document.createElement('span');
      more.className = 'hp-text';
      more.textContent = '+' + (total - shown);
      wrap.appendChild(more);
    }
  }

  G.updateHUD = function() {
    var stats = G.getStats();
    var hpText = document.getElementById('hp-text');
    if (hpText) hpText.textContent = 'HP ' + G.state.hp + '/' + stats.maxHp;
    renderHearts();
    var atkEl = document.getElementById('stat-atk');
    var defEl = document.getElementById('stat-def');
    var goldEl = document.getElementById('stat-gold');
    if (atkEl) atkEl.textContent = stats.atk;
    if (defEl) defEl.textContent = stats.def;
    if (goldEl) goldEl.textContent = G.state.gold;
  };

  // --- Paint the static HUD canvases (portrait + stat/bag icons) ---
  function paintHudCanvases() {
    var portrait = document.getElementById('hud-portrait-canvas');
    if (portrait) {
      var pctx = portrait.getContext('2d');
      pctx.clearRect(0, 0, 32, 32);
      Art.drawSprite(pctx, 'hero', 0, 0, 1, { t: 0, bob: false });
    }
    var icons = document.querySelectorAll('canvas[data-icon]');
    for (var i = 0; i < icons.length; i++) {
      var cv = icons[i], id = cv.getAttribute('data-icon');
      var ctx = cv.getContext('2d');
      ctx.clearRect(0, 0, cv.width, cv.height);
      Art.drawIcon(ctx, id, 0, 0, 1);
    }
  }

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
    // Split into paragraphs; each gets its own line element.
    var paras = text.split('\n');
    el.innerHTML = '';
    var lineEls = [];
    for (var p = 0; p < paras.length; p++) {
      var line = document.createElement('div');
      line.className = 'tw-line';
      el.appendChild(line);
      lineEls.push(line);
    }
    var totalChars = text.length;
    // Map each char index to its paragraph
    var paraOf = [];
    var idx = 0;
    for (var p2 = 0; p2 < paras.length; p2++) {
      for (var c = 0; c < paras[p2].length; c++) {
        paraOf[idx] = p2;
        idx++;
      }
      paraOf[idx] = p2;
      idx++; // the newline itself belongs to the paragraph
    }
    typewriterTimer = setInterval(function(){
      if (typewriterIdx >= totalChars) {
        clearInterval(typewriterTimer);
        typewriterTimer = null;
        typewriterDone = true;
        if (typewriterCallback) typewriterCallback();
        return;
      }
      typewriterIdx++;
      // Rebuild visible text up to typewriterIdx
      var shown = 0;
      for (var p3 = 0; p3 < lineEls.length; p3++) {
        var take = 0;
        for (var c2 = 0; c2 < paras[p3].length; c2++) {
          if (shown + c2 < typewriterIdx) take = c2 + 1;
          else break;
        }
        lineEls[p3].textContent = paras[p3].substring(0, take);
        shown += paras[p3].length + 1;
      }
    }, 20);
  }

  function skipTypewriter() {
    if (typewriterTimer) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
    if (typewriterEl && typewriterFullText) {
      var paras = typewriterFullText.split('\n');
      typewriterEl.innerHTML = '';
      for (var p = 0; p < paras.length; p++) {
        var line = document.createElement('div');
        line.className = 'tw-line';
        line.textContent = paras[p];
        typewriterEl.appendChild(line);
      }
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

  // --- Full-screen animated scene canvases (title / game over) ---
  // Cover-scaled 320x180 scene + drifting ember particles on top.
  var screenSceneTimer = null;
  function startScreenScene(canvasId, sceneId) {
    var cv = document.getElementById(canvasId);
    if (!cv) return;
    var ctx = cv.getContext('2d');
    var frame = 0;
    function loop() {
      frame++;
      var t = frame / 60;
      Art.drawScene(ctx, sceneId, t);
      // Ember particles drifting up (own rng stream, no Math.random)
      var r = Art.rng(7);
      for (var i = 0; i < 26; i++) {
        var sx = r() * 320, speed = 6 + r() * 10, phase = r() * 100;
        var y = 180 - ((t * speed + phase * 3) % 200);
        if (y < -4) continue;
        var x = sx + Math.sin(t * 1.4 + phase) * 5;
        var bright = 1 - y / 200;
        ctx.fillStyle = bright > 0.55 ? '#fee761' : (bright > 0.3 ? '#feae34' : '#f77622');
        ctx.fillRect(x | 0, y | 0, 1 + (bright > 0.7 ? 1 : 0), 1 + (bright > 0.7 ? 1 : 0));
      }
    }
    loop();
    if (screenSceneTimer) clearInterval(screenSceneTimer);
    screenSceneTimer = setInterval(loop, 1000 / 30);
  }

  // --- Render node ---
  G.renderNode = function(node) {
    G.showScreen('screen-game');
    initCanvases();
    paintHudCanvases();

    // Scene with fade-through-ink transition when the id changes
    var newSceneId = node.scene || 'crossroads';
    var container = document.getElementById('scene-container');
    if (newSceneId !== currentSceneId && container) {
      container.classList.remove('fading');
      // force reflow so the animation restarts
      void container.offsetWidth;
      container.classList.add('fading');
      setTimeout(function(){ container.classList.remove('fading'); }, 260);
    }
    currentSceneId = newSceneId;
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
    // Restore the story panel if an unknown-path card hid it
    var panel = document.getElementById('story-panel');
    if (panel) panel.style.display = '';

    // Text panel fades/slides in
    if (textEl) {
      textEl.classList.remove('reveal');
      void textEl.offsetWidth;
      textEl.classList.add('reveal');
    }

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
      currentChoices = [];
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

      // Number badge
      var key = document.createElement('span');
      key.className = 'choice-key';
      key.textContent = visibleIdx;
      btn.appendChild(key);

      // Type icon: fight → crossed_swords, locked → lock, gives item → sparkle, else steps
      var iconId = 'steps';
      if (!req.ok) iconId = 'lock';
      else if (choice.fight) iconId = 'crossed_swords';
      else if (choice.gives && choice.gives.length) iconId = 'sparkle';
      if (window.UIArt) {
        var ic = window.UIArt.iconCanvas(iconId, 2);
        if (ic) {
          ic.classList.add('choice-icon');
          if (!req.ok) ic.style.filter = 'grayscale(0.8) brightness(0.7)';
          btn.appendChild(ic);
        }
      }

      var body = document.createElement('span');
      body.className = 'choice-body';
      body.textContent = choice.text;
      if (!req.ok) {
        var reason = document.createElement('span');
        reason.className = 'lock-reason';
        reason.textContent = req.reason;
        body.appendChild(reason);
      }
      btn.appendChild(body);

      // Animated gold arrow cursor beside the hovered/focused choice
      if (window.UIArt) {
        var cur = window.UIArt.iconCanvas('arrow', 2);
        if (cur) {
          cur.classList.add('choice-cursor');
          btn.appendChild(cur);
        }
      }

      if (req.ok) {
        (function(c){
          btn.onclick = function(){ G.pickChoice(c); };
        })(choice);
      } else {
        btn.disabled = true;
      }
      choicesEl.appendChild(btn);
    }
    currentChoices = node.choices;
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
  var endingSceneId = '';
  // engine-state.js calls showEnding(ending); the node id is recovered by matching
  // the ending id in STORY.nodes, so the ending screen can show the node's scene + text.
  G.showEnding = function(ending) {
    G.unlockEnding(ending.id);
    G.clearSave();
    // Find the story node for this ending so we can render its scene + text.
    var node = null;
    if (window.STORY && window.STORY.nodes) {
      var ids = Object.keys(window.STORY.nodes);
      for (var i = 0; i < ids.length; i++) {
        var n = window.STORY.nodes[ids[i]];
        if (n.ending && n.ending.id === ending.id) { node = n; break; }
      }
    }
    endingSceneId = (node && node.scene) || 'ending_good';

    // Restart the fade-in animation
    var content = document.querySelector('#screen-ending .ending-content');
    if (content) {
      content.style.animation = 'none';
      void content.offsetWidth;
      content.style.animation = '';
    }

    G.showScreen('screen-ending');
    var ribbon = document.getElementById('ending-ribbon');
    var title = document.getElementById('ending-title');
    var count = document.getElementById('ending-count');
    var kindLabel = document.getElementById('ending-kind-label');
    var kindIcon = document.getElementById('ending-ribbon-icon');

    if (ribbon) ribbon.className = 'pixel-ribbon ' + ending.kind;
    if (kindLabel) kindLabel.textContent =
      ending.kind === 'good' ? 'A Good Ending' :
      ending.kind === 'bad' ? 'A Bad Ending' :
      ending.kind === 'secret' ? 'A Secret Ending' : 'An Ending';
    if (kindIcon && window.UIArt) {
      var iconId = ending.kind === 'good' ? 'flame' : ending.kind === 'bad' ? 'skull' :
                   ending.kind === 'secret' ? 'sparkle' : 'steps';
      var src = window.UIArt.iconCanvas(iconId, 1);
      if (src) {
        var kctx = kindIcon.getContext('2d');
        kctx.clearRect(0, 0, 16, 16);
        Art.drawIcon(kctx, iconId, 0, 0, 1);
      }
    }
    if (title) title.textContent = ending.title;

    // Ending text in the framed panel
    var textEl = document.getElementById('ending-text');
    if (textEl) {
      textEl.innerHTML = '';
      var body = (node && node.text) ? node.text : 'The road ends here.';
      var paras = body.split('\n');
      for (var p = 0; p < paras.length; p++) {
        var pe = document.createElement('p');
        pe.textContent = paras[p];
        textEl.appendChild(pe);
      }
    }

    var allEndings = G.getAllEndings();
    var unlocked = G.getUnlockedEndings();
    // De-duplicate endings that share an id (some regions define the same ending twice)
    var seenE = {};
    var uniqE = [];
    for (var ei = 0; ei < allEndings.length; ei++) {
      if (!seenE[allEndings[ei].id]) { seenE[allEndings[ei].id] = true; uniqE.push(allEndings[ei]); }
    }
    var uniqU = [];
    for (var ui = 0; ui < unlocked.length; ui++) {
      if (seenE[unlocked[ui]]) uniqU.push(unlocked[ui]);
    }
    if (count) count.textContent = 'Endings found: ' + uniqU.length + ' / ' + uniqE.length;
    var fill = document.getElementById('ending-progress-fill');
    if (fill) fill.style.width = Math.round(100 * uniqU.length / Math.max(1, uniqE.length)) + '%';

    // Animate the scene in the ornate frame
    var ec = document.getElementById('ending-scene-canvas');
    if (ec) {
      var ectx = ec.getContext('2d');
      var eframe = 0;
      if (endingSceneTimer) clearInterval(endingSceneTimer);
      endingSceneTimer = setInterval(function(){
        eframe++;
        Art.drawScene(ectx, endingSceneId, eframe / 60);
      }, 1000 / 30);
    }
  };
  var endingSceneTimer = null;

  // --- Game over ---
  G.showGameOver = function() {
    G.clearSave();
    G.showScreen('screen-gameover');
    // Restart the dying-ember animation
    var core = document.querySelector('.dying-ember-core');
    if (core) {
      core.style.animation = 'none';
      void core.offsetWidth;
      core.style.animation = '';
    }
    var skull = document.getElementById('gameover-skull');
    if (skull) {
      var sctx = skull.getContext('2d');
      sctx.clearRect(0, 0, 16, 16);
      Art.drawIcon(sctx, 'skull', 0, 0, 1);
    }
    startScreenScene('gameover-canvas', 'ending_bad');
  };

  // --- Journal ---
  var journalSceneTimer = null;
  function showJournal() {
    G.showScreen('screen-journal');
    var list = document.getElementById('endings-list');
    if (!list) return;
    list.innerHTML = '';
    var allEndings = G.getAllEndings();
    // De-duplicate endings that share an id (some regions define the same ending twice)
    var seen = {};
    var endings = [];
    for (var i = 0; i < allEndings.length; i++) {
      if (!seen[allEndings[i].id]) { seen[allEndings[i].id] = true; endings.push(allEndings[i]); }
    }
    var unlocked = G.getUnlockedEndings();

    // Progress bar
    var ptext = document.getElementById('journal-progress-text');
    var pfill = document.getElementById('journal-progress-fill');
    if (ptext) ptext.textContent = unlocked.length + ' / ' + endings.length + ' endings';
    if (pfill) pfill.style.width = Math.round(100 * unlocked.length / Math.max(1, endings.length)) + '%';

    // Find the story node for an ending (for its scene id)
    function nodeForEnding(eid) {
      var nodes = window.STORY && window.STORY.nodes;
      if (!nodes) return null;
      var ids = Object.keys(nodes);
      for (var i = 0; i < ids.length; i++) {
        var n = nodes[ids[i]];
        if (n.ending && n.ending.id === eid) return n;
      }
      return null;
    }

    var thumbCanvases = [];
    for (var j = 0; j < endings.length; j++) {
      var e = endings[j];
      var isUnlocked = unlocked.indexOf(e.id) !== -1;
      var card = document.createElement('div');
      card.className = 'ending-card' + (isUnlocked ? '' : ' locked');

      // Mini render of the ending node's scene (locked cards render it too, dimmed by CSS)
      var cv = document.createElement('canvas');
      cv.className = 'card-scene';
      cv.width = 320;
      cv.height = 180;
      var node = nodeForEnding(e.id);
      var sceneId = (node && node.scene) || 'ending_good';
      var cctx = cv.getContext('2d');
      Art.drawScene(cctx, sceneId, 1.5);
      card.appendChild(cv);
      thumbCanvases.push({ ctx: cctx, scene: sceneId });

      if (isUnlocked) {
        var ribbon = document.createElement('div');
        ribbon.className = 'card-ribbon ' + e.kind;
        ribbon.textContent = e.kind;
        card.appendChild(ribbon);
        var t = document.createElement('div');
        t.className = 'card-title';
        t.textContent = e.title;
        card.appendChild(t);
      } else {
        var lock = document.createElement('canvas');
        lock.className = 'lock-badge';
        lock.width = 16;
        lock.height = 16;
        var lctx = lock.getContext('2d');
        Art.drawIcon(lctx, 'lock', 0, 0, 1);
        card.appendChild(lock);
        var q = document.createElement('div');
        q.className = 'card-title';
        q.textContent = '???';
        card.appendChild(q);
      }
      list.appendChild(card);
    }

    // Animate the thumbnails gently
    if (journalSceneTimer) clearInterval(journalSceneTimer);
    var jframe = 0;
    journalSceneTimer = setInterval(function(){
      jframe++;
      var t = jframe / 60;
      for (var k = 0; k < thumbCanvases.length; k++) {
        Art.drawScene(thumbCanvases[k].ctx, thumbCanvases[k].scene, t);
      }
    }, 1000 / 12);
  }

  // --- Inventory ---
  var INV_SLOTS = 12;
  var selectedItemId = null;

  function chip(iconId, label, cls) {
    var chipEl = document.createElement('span');
    chipEl.className = 'stat-chip ' + (cls || '');
    var c = document.createElement('canvas');
    c.width = 16; c.height = 16;
    var ctx = c.getContext('2d');
    Art.drawIcon(ctx, iconId, 0, 0, 1);
    chipEl.appendChild(c);
    var s = document.createElement('span');
    s.textContent = label;
    chipEl.appendChild(s);
    return chipEl;
  }

  function showItemDetail(id) {
    var empty = document.getElementById('inv-detail-empty');
    var cardEl = document.getElementById('inv-detail-card');
    var item = window.ITEMS && window.ITEMS[id];
    if (!item) {
      if (empty) empty.classList.remove('hidden');
      if (cardEl) cardEl.classList.add('hidden');
      return;
    }
    if (empty) empty.classList.add('hidden');
    if (cardEl) cardEl.classList.remove('hidden');

    var iconCv = document.getElementById('inv-detail-icon');
    if (iconCv) {
      var ictx = iconCv.getContext('2d');
      ictx.clearRect(0, 0, 16, 16);
      Art.drawIcon(ictx, item.icon || '__fallback', 0, 0, 1);
    }
    var nameEl = document.getElementById('inv-detail-name');
    if (nameEl) nameEl.textContent = item.name;
    var typeEl = document.getElementById('inv-detail-type');
    if (typeEl) typeEl.textContent = item.type === 'consumable' ? 'Consumable' : 'Equipment';
    var descEl = document.getElementById('inv-detail-desc');
    if (descEl) descEl.textContent = item.desc;

    // Stat chips with icons
    var chips = document.getElementById('inv-detail-chips');
    if (chips) {
      chips.innerHTML = '';
      if (item.atk) chips.appendChild(chip('stat_atk', '+' + item.atk + ' ATK', 'atk'));
      if (item.def) chips.appendChild(chip('stat_def', '+' + item.def + ' DEF', 'def'));
      if (item.maxHp) chips.appendChild(chip('heart', '+' + item.maxHp + ' HP', 'hp'));
      if (item.heal) chips.appendChild(chip('heart', 'Heal ' + item.heal, 'hp'));
      if (item.damage) chips.appendChild(chip('bomb', 'Deal ' + item.damage, 'atk'));
    }

    // Use button for consumables with a heal/damage effect
    var useBtn = document.getElementById('btn-inv-use');
    if (useBtn) {
      var usable = item.type === 'consumable' && (item.heal || item.damage);
      useBtn.classList.toggle('hidden', !usable);
      if (usable) {
        useBtn.textContent = item.heal ? 'Use (Heal)' : 'Use';
        useBtn.onclick = function(){ useItemOutsideCombat(id); };
      }
    }
  }

  // Use a consumable outside combat: heals HP (damage items only make sense in fights)
  function useItemOutsideCombat(id) {
    var item = window.ITEMS && window.ITEMS[id];
    if (!item || item.type !== 'consumable') return;
    if (item.heal) {
      G.removeItem(id);
      G.modifyHp(item.heal);
      G.toast('Used ' + item.name + '. Healed ' + item.heal + ' HP.', 'positive');
      G.updateHUD();
    } else if (item.damage) {
      G.toast(item.name + ' can only be used in a fight.', 'negative');
      return;
    }
    selectedItemId = null;
    showInventory(true);
  }

  function showInventory(keepSelection) {
    var modal = document.getElementById('modal-inventory');
    var grid = document.getElementById('inventory-grid');
    if (!modal || !grid) return;
    if (!keepSelection) selectedItemId = null;

    grid.innerHTML = '';
    var items = G.state ? G.state.items : [];
    for (var i = 0; i < INV_SLOTS; i++) {
      var slot = document.createElement('button');
      slot.className = 'inv-slot';
      slot.type = 'button';
      var id = items[i];
      var item = id && window.ITEMS && window.ITEMS[id];
      if (item) {
        slot.classList.add('filled');
        if (id === selectedItemId) slot.classList.add('selected');
        var cv = document.createElement('canvas');
        cv.width = 16; cv.height = 16;
        var ctx = cv.getContext('2d');
        Art.drawIcon(ctx, item.icon || '__fallback', 0, 0, 1);
        slot.appendChild(cv);
        slot.title = item.name;
        slot.setAttribute('aria-label', item.name);
        (function(itemId){
          slot.onclick = function(){
            selectedItemId = itemId;
            var all = grid.querySelectorAll('.inv-slot');
            for (var k = 0; k < all.length; k++) all[k].classList.remove('selected');
            slot.classList.add('selected');
            showItemDetail(itemId);
          };
        })(id);
      } else {
        slot.disabled = true;
        slot.setAttribute('aria-label', 'Empty slot');
      }
      grid.appendChild(slot);
    }
    // Show the detail of the selected item, or the first filled slot
    if (!selectedItemId && items.length) selectedItemId = items[0];
    showItemDetail(selectedItemId);
    modal.classList.remove('hidden');
  }

  function hideInventory() {
    var modal = document.getElementById('modal-inventory');
    if (modal) modal.classList.add('hidden');
    selectedItemId = null;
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
    
    var picker = document.getElementById('combat-item-picker');
    var list = document.getElementById('combat-picker-list');
    if (!picker || !list) return;
    
    list.innerHTML = '';
    for (var j = 0; j < consumables.length; j++) {
      var itemId = consumables[j];
      var item = window.ITEMS[itemId];
      var row = document.createElement('div');
      row.className = 'picker-item';
      
      var icon = document.createElement('canvas');
      icon.className = 'picker-item-icon';
      icon.width = 16;
      icon.height = 16;
      var ictx = icon.getContext('2d');
      Art.drawIcon(ictx, item.icon || '__fallback', 0, 0, 1);
      row.appendChild(icon);
      
      var info = document.createElement('div');
      info.className = 'picker-item-info';
      var name = document.createElement('div');
      name.className = 'picker-item-name';
      name.textContent = item.name;
      info.appendChild(name);
      var desc = document.createElement('div');
      desc.className = 'picker-item-desc';
      desc.textContent = item.desc;
      info.appendChild(desc);
      row.appendChild(info);
      
      (function(id){
        row.onclick = function() {
          picker.classList.add('hidden');
          G.combatItem(id);
        };
      })(itemId);
      
      list.appendChild(row);
    }
    
    picker.classList.remove('hidden');
  }
  
  function hideCombatItemPicker() {
    var picker = document.getElementById('combat-item-picker');
    if (picker) picker.classList.add('hidden');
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
    
    // Combat hotkeys 1-4
    if (G.state && G.state.inCombat && G.combat && !G.combat.busy) {
      var num = parseInt(e.key);
      if (num >= 1 && num <= 4) {
        e.preventDefault();
        var actions = ['attack', 'defend', 'item', 'flee'];
        var action = actions[num - 1];
        switch(action) {
          case 'attack': G.combatAttack(); break;
          case 'defend': G.combatDefend(); break;
          case 'item': showCombatItemPicker(); break;
          case 'flee': G.combatFlee(); break;
        }
        return;
      }
    }
    
    // Number keys for choices
    var num = parseInt(e.key);
    if (num >= 1 && num <= 9 && G.currentScreen === 'screen-game') {
      var btns = document.querySelectorAll('.choice-btn:not(.locked):not([disabled])');
      if (btns[num - 1]) {
        btns[num - 1].click();
      }
    }
    // Escape closes the inventory modal
    if (e.key === 'Escape') {
      var modal = document.getElementById('modal-inventory');
      if (modal && !modal.classList.contains('hidden')) {
        hideInventory();
        return;
      }
    }
    // Arrow keys: move focus between choices; Enter picks the focused one
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      var all = document.querySelectorAll('.choice-btn:not([disabled])');
      if (!all.length) return;
      e.preventDefault();
      var cur = document.activeElement;
      var idx = -1;
      for (var i = 0; i < all.length; i++) if (all[i] === cur) { idx = i; break; }
      var next;
      if (e.key === 'ArrowDown') next = all[(idx + 1) % all.length];
      else next = all[(idx - 1 + all.length) % all.length];
      next.focus();
    }
    if (e.key === 'Enter' && typewriterDone) {
      var focused = document.activeElement;
      if (focused && focused.classList && focused.classList.contains('choice-btn') && !focused.disabled) {
        e.preventDefault();
        focused.click();
      }
    }
  }

  // --- Unknown Path Card: framed card with a deepforest thumbnail ---
  // engine-state.js has a plain version; this richer one overrides it at boot.
  var unknownSceneTimer = null;
  G.showUnknownPath = function() {
    G.showScreen('screen-game');
    var panel = document.getElementById('story-panel');
    var textEl = document.getElementById('story-text');
    var choicesEl = document.getElementById('choices');
    textEl.textContent = '';
    choicesEl.innerHTML = '';
    var old = document.querySelector('.unknown-card');
    if (old) old.parentNode.removeChild(old);
    var card = document.createElement('div');
    card.className = 'unknown-card';
    // Mini render of the deepforest scene
    var cv = document.createElement('canvas');
    cv.className = 'card-scene';
    cv.width = 320;
    cv.height = 180;
    card.appendChild(cv);
    var ribbon = document.createElement('div');
    ribbon.className = 'card-ribbon neutral';
    ribbon.textContent = 'Uncharted';
    card.appendChild(ribbon);
    var p = document.createElement('p');
    p.textContent = 'This path is still overgrown...';
    card.appendChild(p);
    var btn = document.createElement('button');
    btn.className = 'menu-btn';
    btn.textContent = 'Go to Crossroads';
    var startNode = (window.STORY && window.STORY.nodes && window.STORY.nodes.crossroads) ? 'crossroads' : (window.STORY ? window.STORY.start : 'intro');
    btn.onclick = function() { G.goToNode(startNode); };
    card.appendChild(btn);
    panel.appendChild(card);
    // Animate the thumbnail
    var ctx = cv.getContext('2d');
    var frame = 0;
    if (unknownSceneTimer) clearInterval(unknownSceneTimer);
    unknownSceneTimer = setInterval(function(){
      frame++;
      Art.drawScene(ctx, 'deepforest', frame / 60);
    }, 1000 / 12);
  };

  // --- Init ---
  function init() {
    // Title screen
    var btnContinue = document.getElementById('btn-continue');
    var btnNew = document.getElementById('btn-new');
    var btnJournal = document.getElementById('btn-journal');
    var btnJournalBack = document.getElementById('btn-journal-back');
    var btnRestart = document.getElementById('btn-restart');
    var btnEndingJournal = document.getElementById('btn-ending-journal');
    var btnGameoverRestart = document.getElementById('btn-gameover-restart');
    var btnGameoverTitle = document.getElementById('btn-gameover-title');
    var btnBag = document.getElementById('btn-bag');
    var btnCloseInv = document.getElementById('btn-close-inventory');

    // Arrow cursors on the title menu buttons
    var menuBtns = document.querySelectorAll('.menu-btn');
    for (var mb = 0; mb < menuBtns.length; mb++) {
      if (window.UIArt && !menuBtns[mb].querySelector('.menu-cursor')) {
        var cur = window.UIArt.iconCanvas('arrow', 2);
        if (cur) { cur.classList.add('menu-cursor'); menuBtns[mb].appendChild(cur); }
      }
    }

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
    if (btnJournalBack) btnJournalBack.onclick = function(){ G.showScreen('screen-title'); updateTitleFooter(); };
    if (btnEndingJournal) btnEndingJournal.onclick = showJournal;
    if (btnRestart) btnRestart.onclick = function(){
      // Play Again: start a fresh run
      G.state = G.newState();
      G.clearSave();
      var startNode = (window.STORY && window.STORY.start) ? window.STORY.start : 'intro';
      G.goToNode(startNode);
    };
    if (btnGameoverRestart) btnGameoverRestart.onclick = function(){
      G.state = G.newState();
      G.clearSave();
      var startNode = (window.STORY && window.STORY.start) ? window.STORY.start : 'intro';
      G.goToNode(startNode);
    };
    if (btnGameoverTitle) btnGameoverTitle.onclick = function(){ G.showScreen('screen-title'); updateTitleFooter(); };
    if (btnBag) btnBag.onclick = function(){ showInventory(); };
    if (btnCloseInv) btnCloseInv.onclick = hideInventory;
    // Close the inventory modal by clicking the backdrop
    var invModal = document.getElementById('modal-inventory');
    if (invModal) invModal.onclick = function(e){ if (e.target === invModal) hideInventory(); };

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

  // Combat action buttons: paint icons
  var combatBtnIcons = {
    attack: 'sword',
    defend: 'shield',
    item: 'potion',
    flee: 'steps'
  };
  for (var i = 0; i < combatBtns.length; i++) {
    var btn = combatBtns[i];
    var action = btn.getAttribute('data-action');
    var iconId = combatBtnIcons[action];
    if (iconId) {
      var iconCv = btn.querySelector('.cb-icon');
      if (iconCv) {
        var ictx = iconCv.getContext('2d');
        Art.drawIcon(ictx, iconId, 0, 0, 1);
      }
    }
  }

  // Combat item picker close button
  var pickerClose = document.getElementById('combat-picker-close');
  if (pickerClose) {
    pickerClose.onclick = function() {
      var picker = document.getElementById('combat-item-picker');
      if (picker) picker.classList.add('hidden');
    };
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
    startScreenScene('title-canvas', 'night');

    // Paint the static canvases that live outside the game screen
    paintStaticCanvases();
    updateTitleFooter();

    // Show title
    G.showScreen('screen-title');
  }

  // Footer: "Endings found: X / Y" with a small flame icon
  function updateTitleFooter() {
    var el = document.getElementById('title-endings');
    if (!el) return;
    var all = G.getAllEndings();
    var unlocked = G.getUnlockedEndings();
    var seen = {};
    var count = 0;
    for (var i = 0; i < all.length; i++) {
      if (!seen[all[i].id]) { seen[all[i].id] = true; if (unlocked.indexOf(all[i].id) !== -1) count++; }
    }
    var total = Object.keys(seen).length;
    el.innerHTML = '';
    if (window.UIArt) {
      var ic = window.UIArt.iconCanvas('flame', 1);
      if (ic) el.appendChild(ic);
    }
    var s = document.createElement('span');
    s.textContent = count + ' / ' + total + ' endings found';
    el.appendChild(s);
  }

  // Static canvases: HUD stat icons, bag icon, inventory close X
  function paintStaticCanvases() {
    var icons = document.querySelectorAll('canvas[data-icon]');
    for (var i = 0; i < icons.length; i++) {
      var cv = icons[i], id = cv.getAttribute('data-icon');
      var ctx = cv.getContext('2d');
      ctx.clearRect(0, 0, cv.width, cv.height);
      Art.drawIcon(ctx, id, 0, 0, 1);
    }
    var closeIcon = document.getElementById('inv-close-icon');
    if (closeIcon) {
      var cctx = closeIcon.getContext('2d');
      cctx.clearRect(0, 0, 16, 16);
      Art.drawIcon(cctx, 'x', 0, 0, 1);
    }
  }

  // Boot
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();