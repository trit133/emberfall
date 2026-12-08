// Emberfall — Scenes Part 1: village, tavern, crossroads, deepforest, swamp, cave, mountains
(function(){
  var A = window.Art, R = A.RAMPS;

  // --- VILLAGE: Emberfall in deep winter at night ---
  A.defineScene('village', function(ctx, t){
    // Layer 1: Night sky with stars and moon
    A.gradient(ctx, 0, 0, 320, 90, ['#181425', '#262b44', '#3a4466']);
    A.stars(ctx, 50, 11, t, 70);
    A.disc(ctx, 260, 28, 10, 10, '#c0cbdc');
    A.disc(ctx, 263, 25, 9, 9, '#8b9bb4');
    A.glow(ctx, 260, 28, 24, '#8b9bb4', 0.3);
    
    // Layer 2: Distant frozen hills
    A.ridge(ctx, { y: 88, amp: 18, seed: 15, scale: 0.025, color: '#262b44', rim: '#3a4466' });
    
    // Layer 3: Mid-ground snow bank
    A.gradient(ctx, 0, 95, 320, 85, ['#3a4466', '#5a6988', '#8b9bb4']);
    
    // Layer 4: Houses with snowy roofs and warm windows
    var houses = [
      {x: 35, y: 80, w: 32, h: 38},
      {x: 80, y: 72, w: 38, h: 46},
      {x: 135, y: 76, w: 34, h: 42},
      {x: 185, y: 82, w: 30, h: 36},
      {x: 230, y: 78, w: 36, h: 40}
    ];
    
    houses.forEach(function(h, i){
      // House body - dark wood
      A.dither(ctx, h.x, h.y + 12, h.w, h.h - 12, '#3e2731', '#733e39', 0.3);
      // Roof - dark with snow
      A.tri(ctx, h.x - 3, h.y + 12, h.x + h.w/2, h.y, h.x + h.w + 3, h.y + 12, '#262b44');
      A.tri(ctx, h.x - 1, h.y + 12, h.x + h.w/2, h.y + 2, h.x + h.w + 1, h.y + 12, '#c0cbdc');
      // Snow on roof edges
      for (var sx = h.x; sx < h.x + h.w; sx += 3) {
        var roofY = h.y + 12 - Math.abs(sx - (h.x + h.w/2)) * 12 / (h.w/2);
        A.px(ctx, sx, roofY, '#ffffff');
        A.px(ctx, sx, roofY + 1, '#c0cbdc');
      }
      // Warm glowing windows
      var wx = h.x + 8, wy = h.y + 20;
      A.rect(ctx, wx, wy, 6, 8, '#181425');
      A.rect(ctx, wx + 1, wy + 1, 4, 6, '#feae34');
      A.glow(ctx, wx + 3, wy + 4, 14, '#f77622', 0.5);
      // Second window
      if (h.w > 32) {
        var wx2 = h.x + h.w - 14;
        A.rect(ctx, wx2, wy, 6, 8, '#181425');
        A.rect(ctx, wx2 + 1, wy + 1, 4, 6, '#feae34');
        A.glow(ctx, wx2 + 3, wy + 4, 12, '#f77622', 0.4);
      }
      // Door
      A.rect(ctx, h.x + h.w/2 - 4, h.y + h.h - 14, 8, 14, '#181425');
      A.rect(ctx, h.x + h.w/2 - 3, h.y + h.h - 13, 6, 12, '#3e2731');
    });
    
    // Layer 5: Central shrine where the Ember used to burn
    var shrineX = 160, shrineY = 125;
    A.dither(ctx, shrineX - 12, shrineY, 24, 18, '#3a4466', '#5a6988', 0.4);
    A.rect(ctx, shrineX - 10, shrineY - 2, 20, 4, '#5a6988');
    A.rect(ctx, shrineX - 8, shrineY - 4, 16, 2, '#8b9bb4');
    // Scorched mark - where ember once burned
    A.disc(ctx, shrineX, shrineY + 8, 6, 4, '#181425');
    A.disc(ctx, shrineX, shrineY + 8, 4, 3, '#3e2731');
    // Faint lingering glow
    var emberPulse = Math.sin(t * 1.5) * 0.15 + 0.2;
    A.glow(ctx, shrineX, shrineY + 8, 16, '#f77622', emberPulse);
    
    // Smoke rising from shrine
    for (var s = 0; s < 8; s++) {
      var smokeY = shrineY - 10 - s * 8 - (t * 12 % 20);
      var smokeX = shrineX + Math.sin(t * 0.8 + s * 0.7) * 6;
      if (smokeY > 0) {
        ctx.globalAlpha = 0.3 - s * 0.03;
        A.disc(ctx, smokeX, smokeY, 3 + s * 0.5, 2 + s * 0.3, '#5a6988');
        ctx.globalAlpha = 1;
      }
    }
    
    // Layer 6: Snow-covered ground in foreground
    A.gradient(ctx, 0, 140, 320, 40, ['#8b9bb4', '#c0cbdc', '#ffffff']);
    // Snow texture
    for (var i = 0; i < 60; i++) {
      var sx = (i * 47) % 320, sy = 142 + (i * 23) % 35;
      A.px(ctx, sx, sy, '#ffffff');
    }
    
    // Falling snow
    A.particles(ctx, 'snow', t, { count: 40, seed: 19 });
    
    A.vignette(ctx, 1);
  });

  // --- TAVERN: Interior with hearth, tables, warm/cool contrast ---
  A.defineScene('tavern', function(ctx, t){
    // Layer 1: Dark interior background
    A.gradient(ctx, 0, 0, 320, 180, ['#181425', '#262b44', '#3e2731']);
    
    // Layer 2: Wooden beam ceiling
    for (var bx = 0; bx < 320; bx += 45) {
      A.rect(ctx, bx, 0, 8, 25, '#3e2731');
      A.rect(ctx, bx + 1, 0, 6, 25, '#733e39');
      A.rect(ctx, bx + 2, 0, 4, 25, '#3e2731');
    }
    // Cross beams
    for (var cx = 20; cx < 320; cx += 60) {
      A.rect(ctx, cx, 8, 3, 12, '#3e2731');
    }
    
    // Layer 3: Stone walls
    A.dither(ctx, 0, 25, 80, 100, '#3a4466', '#5a6988', 0.35);
    A.dither(ctx, 240, 25, 80, 100, '#3a4466', '#5a6988', 0.35);
    // Wall texture - stones
    for (var wy = 30; wy < 120; wy += 18) {
      for (var wx = 5; wx < 75; wx += 22) {
        A.rect(ctx, wx, wy, 18, 14, '#262b44');
        A.rect(ctx, wx + 1, wy + 1, 16, 12, '#3a4466');
      }
      for (var wx2 = 245; wx2 < 315; wx2 += 22) {
        A.rect(ctx, wx2, wy, 18, 14, '#262b44');
        A.rect(ctx, wx2 + 1, wy + 1, 16, 12, '#3a4466');
      }
    }
    
    // Layer 4: Central hearth with roaring fire
    var hearthX = 160, hearthY = 90;
    // Stone hearth frame
    A.dither(ctx, hearthX - 35, hearthY - 10, 70, 50, '#3a4466', '#5a6988', 0.4);
    A.rect(ctx, hearthX - 33, hearthY - 8, 66, 46, '#262b44');
    // Fire opening
    A.rect(ctx, hearthX - 28, hearthY - 5, 56, 40, '#181425');
    
    // Roaring flames - animated
    var flameH = 28 + Math.sin(t * 8) * 4;
    A.tri(ctx, hearthX - 20, hearthY + 30, hearthX, hearthY + 30 - flameH, hearthX + 20, hearthY + 30, '#a22633');
    A.tri(ctx, hearthX - 15, hearthY + 30, hearthX, hearthY + 30 - flameH + 6, hearthX + 15, hearthY + 30, '#e43b44');
    A.tri(ctx, hearthX - 10, hearthY + 30, hearthX, hearthY + 30 - flameH + 12, hearthX + 10, hearthY + 30, '#f77622');
    A.tri(ctx, hearthX - 6, hearthY + 30, hearthX, hearthY + 30 - flameH + 18, hearthX + 6, hearthY + 30, '#feae34');
    // Embers rising
    A.particles(ctx, 'embers', t, { count: 12, seed: 23, x: hearthX - 20, y: hearthY - 10, w: 40, h: 30 });
    // Hearth glow
    A.glow(ctx, hearthX, hearthY + 15, 80, '#f77622', 0.7);
    A.glow(ctx, hearthX, hearthY + 10, 40, '#feae34', 0.5);
    
    // Logs in hearth
    A.rect(ctx, hearthX - 18, hearthY + 32, 12, 6, '#3e2731');
    A.rect(ctx, hearthX + 6, hearthY + 32, 12, 6, '#3e2731');
    A.rect(ctx, hearthX - 8, hearthY + 34, 16, 4, '#733e39');
    
    // Layer 5: Tables and mugs
    // Left table
    A.rect(ctx, 40, 125, 45, 4, '#733e39');
    A.rect(ctx, 42, 129, 4, 20, '#3e2731');
    A.rect(ctx, 79, 129, 4, 20, '#3e2731');
    A.rect(ctx, 45, 122, 8, 3, '#b86f50');
    A.rect(ctx, 62, 122, 8, 3, '#b86f50');
    
    // Right table
    A.rect(ctx, 235, 130, 50, 4, '#733e39');
    A.rect(ctx, 238, 134, 4, 18, '#3e2731');
    A.rect(ctx, 278, 134, 4, 18, '#3e2731');
    A.rect(ctx, 248, 127, 8, 3, '#b86f50');
    A.rect(ctx, 268, 127, 8, 3, '#b86f50');
    
    // Barrels against walls
    A.disc(ctx, 20, 145, 12, 14, '#733e39');
    A.disc(ctx, 20, 143, 10, 12, '#b86f50');
    A.rect(ctx, 12, 138, 16, 2, '#3e2731');
    A.rect(ctx, 12, 148, 16, 2, '#3e2731');
    
    A.disc(ctx, 300, 148, 10, 12, '#733e39');
    A.disc(ctx, 300, 146, 8, 10, '#b86f50');
    A.rect(ctx, 294, 142, 12, 2, '#3e2731');
    A.rect(ctx, 294, 150, 12, 2, '#3e2731');
    
    // Layer 6: Wooden floor
    A.dither(ctx, 0, 150, 320, 30, '#733e39', '#b86f50', 0.3);
    for (var fy = 152; fy < 180; fy += 8) {
      A.line(ctx, 0, fy, 320, fy, '#3e2731');
    }
    
    // Ambient dust motes in firelight
    A.particles(ctx, 'dust', t, { count: 15, seed: 31, color: '#feae34' });
    
    A.vignette(ctx, 1);
  });

  // --- CROSSROADS: Lonely signpost, split roads, distant regions ---
  A.defineScene('crossroads', function(ctx, t){
    // Layer 1: Vast dramatic sky
    A.gradient(ctx, 0, 0, 320, 100, ['#262b44', '#3a4466', '#5a6988', '#8b9bb4']);
    A.stars(ctx, 30, 37, t, 50);
    
    // Layer 2: Distant horizon regions
    // Mountains on the left
    A.ridge(ctx, { y: 85, amp: 25, seed: 41, scale: 0.035, color: '#3a4466', rim: '#5a6988', x: 0, w: 120 });
    // Forest silhouette in center
    for (var i = 0; i < 15; i++) {
      var tx = 120 + i * 6, th = 12 + (i * 13 % 8);
      A.tri(ctx, tx, 95, tx + 3, 95 - th, tx + 6, 95, '#262b44');
    }
    // Desert haze on the right
    A.gradient(ctx, 240, 88, 80, 12, ['#5a6988', '#8b9bb4', '#c0cbdc']);
    
    // Layer 3: Mid-ground rolling hills
    A.ridge(ctx, { y: 105, amp: 15, seed: 43, scale: 0.04, color: '#3a4466', rim: '#5a6988' });
    
    // Layer 4: Ground - split roads
    A.dither(ctx, 0, 115, 320, 65, '#3e2731', '#733e39', 0.35);
    
    // Roads converging toward signpost
    for (var y = 115; y < 180; y++) {
      var k = (y - 115) / 65;
      // Left road
      var leftCenter = 80 - k * 30;
      var leftWidth = 12 + k * 25;
      A.rect(ctx, leftCenter - leftWidth/2, y, leftWidth, 1, '#733e39');
      A.rect(ctx, leftCenter - leftWidth/2 + 2, y, leftWidth - 4, 1, '#b86f50');
      
      // Right road
      var rightCenter = 240 + k * 30;
      var rightWidth = 12 + k * 25;
      A.rect(ctx, rightCenter - rightWidth/2, y, rightWidth, 1, '#733e39');
      A.rect(ctx, rightCenter - rightWidth/2 + 2, y, rightWidth - 4, 1, '#b86f50');
      
      // Center path to signpost
      var centerWidth = 8 + k * 15;
      A.rect(ctx, 160 - centerWidth/2, y, centerWidth, 1, '#733e39');
      A.rect(ctx, 160 - centerWidth/2 + 1, y, centerWidth - 2, 1, '#b86f50');
    }
    
    // Dirt texture on roads
    for (var d = 0; d < 80; d++) {
      var dx = (d * 43) % 320, dy = 120 + (d * 29) % 55;
      A.px(ctx, dx, dy, '#3e2731');
    }
    
    // Layer 5: Central signpost
    var postX = 160, postY = 105;
    // Wooden post
    A.rect(ctx, postX - 3, postY, 6, 45, '#3e2731');
    A.rect(ctx, postX - 2, postY, 4, 45, '#733e39');
    // Sign boards pointing in different directions
    A.rect(ctx, postX - 25, postY + 8, 22, 8, '#733e39');
    A.rect(ctx, postX - 24, postY + 9, 20, 6, '#b86f50');
    A.rect(ctx, postX + 3, postY + 14, 24, 8, '#733e39');
    A.rect(ctx, postX + 4, postY + 15, 22, 6, '#b86f50');
    A.rect(ctx, postX - 20, postY + 22, 18, 7, '#733e39');
    A.rect(ctx, postX - 19, postY + 23, 16, 5, '#b86f50');
    
    // Wind-blown flag/cloth on top
    var flagWave = Math.sin(t * 3) * 2;
    A.tri(ctx, postX, postY - 2, postX + 15 + flagWave, postY + 2, postX, postY + 6, '#a22633');
    A.tri(ctx, postX + 1, postY, postX + 12 + flagWave, postY + 2, postX + 1, postY + 4, '#e43b44');
    
    // Layer 6: Foreground rocks and grass tufts
    A.rock(ctx, 50, 165, 14, 10, R.stone);
    A.rock(ctx, 280, 168, 12, 8, R.stone);
    A.rock(ctx, 120, 172, 10, 7, R.stone);
    
    // Sparse grass
    for (var g = 0; g < 30; g++) {
      var gx = (g * 41) % 320, gy = 160 + (g * 23) % 18;
      A.px(ctx, gx, gy, '#265c42');
      A.px(ctx, gx + 1, gy - 1, '#3e8948');
    }
    
    // Blowing dust/snow particles
    A.particles(ctx, 'dust', t, { count: 20, seed: 47, color: '#8b9bb4' });
    
    A.vignette(ctx, 1);
  });

  // --- DEEPFOREST: Darker, denser, ancient with frost veins ---
  A.defineScene('deepforest', function(ctx, t){
    // Layer 1: Very dark sky barely visible through canopy
    A.gradient(ctx, 0, 0, 320, 80, ['#181425', '#262b44']);
    
    // Layer 2: Background trunk silhouettes for depth (darkest, thinnest)
    for (var i = 0; i < 35; i++) {
      var tx = (i * 11) % 320, th = 40 + (i * 19 % 25);
      A.rect(ctx, tx, 80 - th, 2, th, '#181425');
      if (i % 3 === 0) {
        A.line(ctx, tx, 80 - th + 12, tx - 6, 80 - th + 8, '#181425');
        A.line(ctx, tx + 2, 80 - th + 18, tx + 8, 80 - th + 15, '#181425');
      }
    }
    
    // Layer 3: Distant ghostly tree silhouettes (mid-dark)
    for (var i = 0; i < 20; i++) {
      var tx = (i * 17) % 320, th = 45 + (i * 13 % 20);
      A.rect(ctx, tx, 80 - th, 3, th, '#262b44');
      A.line(ctx, tx, 80 - th + 10, tx - 8, 80 - th + 5, '#262b44');
      A.line(ctx, tx + 3, 80 - th + 15, tx + 10, 80 - th + 12, '#262b44');
    }
    
    // Layer 4: Mid-ground twisted trunks with moss
    var trunks = [
      {x: 40, twist: -8}, {x: 95, twist: 5}, {x: 150, twist: -3},
      {x: 210, twist: 7}, {x: 275, twist: -6}
    ];
    
    trunks.forEach(function(trunk, i){
      var baseY = 140, trunkH = 80;
      // Twisted trunk
      for (var y = 0; y < trunkH; y++) {
        var offset = Math.sin(y * 0.08 + i) * trunk.twist;
        A.rect(ctx, trunk.x + offset, baseY - y, 8, 1, '#3e2731');
        A.rect(ctx, trunk.x + offset + 1, baseY - y, 6, 1, '#733e39');
        A.rect(ctx, trunk.x + offset + 2, baseY - y, 4, 1, '#3e2731');
        // Moss on trunks
        if (y % 12 === 0 && y > 20 && y < 60) {
          A.rect(ctx, trunk.x + offset, baseY - y, 3, 4, '#265c42');
          A.px(ctx, trunk.x + offset + 2, baseY - y + 2, '#3e8948');
        }
      }
      // Thick gnarled roots at base
      A.line(ctx, trunk.x - 2, baseY, trunk.x - 15, baseY + 10, '#3e2731');
      A.line(ctx, trunk.x - 15, baseY + 10, trunk.x - 18, baseY + 12, '#3e2731');
      A.line(ctx, trunk.x + 8, baseY, trunk.x + 20, baseY + 10, '#3e2731');
      A.line(ctx, trunk.x + 20, baseY + 10, trunk.x + 22, baseY + 13, '#3e2731');
      A.line(ctx, trunk.x + 4, baseY, trunk.x + 4, baseY + 12, '#3e2731');
      A.line(ctx, trunk.x + 4, baseY + 12, trunk.x + 6, baseY + 15, '#3e2731');
      
      // Frost veins - glowing blue cracks
      var pulse = Math.sin(t * 1.8 + i * 0.8) * 0.3 + 0.4;
      ctx.globalAlpha = pulse;
      for (var fy = 20; fy < trunkH - 10; fy += 15) {
        var fx = trunk.x + 2 + Math.sin(fy * 0.15) * 2;
        A.rect(ctx, fx, baseY - fy, 2, 8, '#2ce8f5');
        A.px(ctx, fx - 1, baseY - fy + 4, '#0099db');
        A.px(ctx, fx + 2, baseY - fy + 6, '#0099db');
      }
      ctx.globalAlpha = 1;
      
      // Gnarled branches
      A.line(ctx, trunk.x, baseY - trunkH + 15, trunk.x - 20, baseY - trunkH + 8, '#3e2731');
      A.line(ctx, trunk.x + 8, baseY - trunkH + 25, trunk.x + 25, baseY - trunkH + 20, '#3e2731');
      A.line(ctx, trunk.x + 4, baseY - trunkH + 35, trunk.x - 15, baseY - trunkH + 30, '#3e2731');
    });
    
    // Layer 5: Ground layer with gnarled roots
    A.gradient(ctx, 0, 135, 320, 45, ['#262b44', '#193c3e', '#181425']);
    // Exposed gnarled roots
    for (var r = 0; r < 15; r++) {
      var rx = (r * 23) % 320, ry = 142 + (r * 19) % 22;
      A.line(ctx, rx, ry, rx + 18, ry + 6, '#3e2731');
      A.line(ctx, rx + 4, ry + 2, rx + 12, ry + 9, '#3e2731');
      A.line(ctx, rx + 8, ry + 4, rx + 16, ry + 3, '#3e2731');
    }
    
    // Layer 6: Fog bands (dithered, drifting)
    for (var m = 0; m < 4; m++) {
      var mistY = 90 + m * 22;
      var drift = Math.sin(t * 0.4 + m * 1.2) * 10;
      ctx.globalAlpha = 0.18;
      A.dither(ctx, drift, mistY, 320, 14, '#3a4466', '#5a6988', 0.35);
      ctx.globalAlpha = 1;
    }
    
    // Layer 7: Ghostly lights - will-o-wisps
    for (var w = 0; w < 5; w++) {
      var wispX = 60 + w * 55 + Math.sin(t * 0.6 + w * 1.5) * 12;
      var wispY = 95 + Math.cos(t * 0.8 + w * 1.3) * 8;
      var intensity = Math.sin(t * 2.5 + w * 2) * 0.3 + 0.5;
      A.disc(ctx, wispX, wispY, 2, 2, '#63c74d');
      A.glow(ctx, wispX, wispY, 10, '#3e8948', intensity * 0.6);
    }
    
    // Eerie particles
    A.particles(ctx, 'motes', t, { count: 18, seed: 53, color: '#8b9bb4' });
    
    A.vignette(ctx, 1);
  });

  // --- SWAMP: Murky water, dead trees, fog, will-o-wisps ---
  A.defineScene('swamp', function(ctx, t){
    // Layer 1: Murky sickly sky
    A.gradient(ctx, 0, 0, 320, 95, ['#262b44', '#3a4466', '#5a6988']);
    
    // Layer 2: Distant dead tree line
    for (var i = 0; i < 20; i++) {
      var tx = (i * 17) % 320, th = 20 + (i * 11 % 15);
      A.rect(ctx, tx, 95 - th, 2, th, '#262b44');
      // Sparse dead branches
      A.line(ctx, tx, 95 - th + 5, tx - 6, 95 - th + 3, '#262b44');
      A.line(ctx, tx + 2, 95 - th + 10, tx + 7, 95 - th + 8, '#262b44');
    }
    
    // Layer 3: Mid-ground dead trees with hanging moss
    var deadTrees = [
      {x: 45, h: 55}, {x: 120, h: 65}, {x: 200, h: 60}, {x: 280, h: 58}
    ];
    
    deadTrees.forEach(function(tree, i){
      var baseY = 130;
      // Twisted trunk
      A.rect(ctx, tree.x, baseY - tree.h, 5, tree.h, '#3e2731');
      A.rect(ctx, tree.x + 1, baseY - tree.h, 3, tree.h, '#733e39');
      // Gnarled branches
      A.line(ctx, tree.x, baseY - tree.h + 10, tree.x - 18, baseY - tree.h + 5, '#3e2731');
      A.line(ctx, tree.x + 5, baseY - tree.h + 18, tree.x + 22, baseY - tree.h + 14, '#3e2731');
      A.line(ctx, tree.x + 2, baseY - tree.h + 28, tree.x - 14, baseY - tree.h + 24, '#3e2731');
      
      // Hanging moss strands
      for (var m = 0; m < 6; m++) {
        var mx = tree.x - 12 + m * 6, my = baseY - tree.h + 8 + m * 4;
        var sway = Math.sin(t * 1.2 + m * 0.8 + i) * 2;
        A.line(ctx, mx + sway, my, mx + sway, my + 12, '#265c42');
        A.px(ctx, mx + sway, my + 12, '#193c3e');
      }
    });
    
    // Layer 4: Murky reflective water
    A.water(ctx, 0, 125, 320, 55, t, ['#193c3e', '#262b44', '#124e89', '#0099db']);
    // Murky overlay
    ctx.globalAlpha = 0.3;
    A.dither(ctx, 0, 125, 320, 55, '#193c3e', '#262b44', 0.4);
    ctx.globalAlpha = 1;
    
    // Lily pads
    var pads = [[60, 145], [140, 150], [220, 148], [290, 152]];
    pads.forEach(function(pad){
      A.disc(ctx, pad[0], pad[1], 8, 5, '#193c3e');
      A.disc(ctx, pad[0], pad[1], 6, 4, '#265c42');
      A.px(ctx, pad[0] - 2, pad[1] - 1, '#3e8948');
    });
    
    // Layer 5: Fog bands drifting across
    for (var f = 0; f < 4; f++) {
      var fogY = 120 + f * 12;
      var fogDrift = Math.sin(t * 0.3 + f * 1.5) * 15;
      ctx.globalAlpha = 0.2;
      A.dither(ctx, fogDrift, fogY, 320, 8, '#5a6988', '#8b9bb4', 0.25);
      ctx.globalAlpha = 1;
    }
    
    // Layer 6: Will-o-wisps and lantern
    var wispPositions = [[80, 115], [180, 110], [260, 118]];
    wispPositions.forEach(function(wisp, i){
      var wx = wisp[0] + Math.sin(t * 0.7 + i * 2) * 10;
      var wy = wisp[1] + Math.cos(t * 0.9 + i * 1.8) * 6;
      var pulse = Math.sin(t * 3 + i * 2.5) * 0.3 + 0.6;
      A.disc(ctx, wx, wy, 2, 2, '#fee761');
      A.glow(ctx, wx, wy, 12, '#feae34', pulse * 0.7);
    });
    
    // Bubbles rising from water
    A.particles(ctx, 'bubbles', t, { count: 10, seed: 59 });
    
    A.vignette(ctx, 1);
  });

  // --- CAVE: Rock walls, stalactites, glowing crystals, dark tunnel ---
  A.defineScene('cave', function(ctx, t){
    // Layer 1: Deep dark background
    A.gradient(ctx, 0, 0, 320, 180, ['#181425', '#262b44', '#181425']);
    
    // Layer 2: Distant cave walls with texture
    A.dither(ctx, 0, 0, 320, 180, '#262b44', '#3a4466', 0.3);
    
    // Layer 3: Cave ceiling with stalactites
    for (var x = 0; x < 320; x += 8) {
      var ceilH = 25 + Math.sin(x * 0.08) * 8 + Math.cos(x * 0.15) * 5;
      A.dither(ctx, x, 0, 8, ceilH, '#3a4466', '#5a6988', 0.4);
      // Stalactites
      if (x % 32 === 0) {
        var stalH = 15 + (x * 7 % 12);
        A.tri(ctx, x + 2, ceilH, x + 4, ceilH + stalH, x + 6, ceilH, '#5a6988');
        A.tri(ctx, x + 3, ceilH, x + 4, ceilH + stalH - 3, x + 5, ceilH, '#8b9bb4');
      }
    }
    
    // Layer 4: Cave walls framing the view
    // Left wall
    for (var y = 0; y < 180; y += 6) {
      var leftW = 45 + Math.sin(y * 0.12) * 12;
      A.dither(ctx, 0, y, leftW, 6, '#3a4466', '#5a6988', 0.35);
      A.rect(ctx, leftW - 2, y, 2, 6, '#262b44');
    }
    // Right wall
    for (var y = 0; y < 180; y += 6) {
      var rightW = 45 + Math.cos(y * 0.1) * 10;
      A.dither(ctx, 320 - rightW, y, rightW, 6, '#3a4466', '#5a6988', 0.35);
      A.rect(ctx, 320 - rightW, y, 2, 6, '#262b44');
    }
    
    // Layer 5: Cave floor with rocks
    A.gradient(ctx, 0, 145, 320, 35, ['#3a4466', '#5a6988', '#262b44']);
    A.rock(ctx, 80, 155, 18, 12, R.stone);
    A.rock(ctx, 240, 158, 15, 10, R.stone);
    A.rock(ctx, 160, 160, 12, 8, R.stone);
    
    // Layer 6: Dark tunnel with depth (concentric rings)
    A.disc(ctx, 160, 120, 35, 45, '#181425');
    A.disc(ctx, 160, 120, 30, 40, '#262b44');
    A.disc(ctx, 160, 120, 25, 35, '#181425');
    A.disc(ctx, 160, 120, 20, 28, '#262b44');
    A.disc(ctx, 160, 120, 15, 22, '#181425');
    
    // Layer 7: Bigger, multi-faceted crystal clusters with glow
    var crystals = [
      {x: 100, y: 140, color: '#2ce8f5', glow: '#0099db', size: 1.5},
      {x: 180, y: 145, color: '#f6757a', glow: '#b55088', size: 1.3},
      {x: 220, y: 138, color: '#2ce8f5', glow: '#0099db', size: 1.4},
      {x: 140, y: 150, color: '#f6757a', glow: '#b55088', size: 1.2}
    ];
    
    crystals.forEach(function(crystal, i){
      var pulse = Math.sin(t * 2 + i * 1.3) * 0.3 + 0.7;
      var s = crystal.size;
      // Multi-faceted crystal cluster (3 crystals per cluster)
      for (var c = 0; c < 3; c++) {
        var cx = crystal.x + (c - 1) * 4;
        var cy = crystal.y;
        var h = 12 + c * 3;
        // Outer crystal body
        A.tri(ctx, cx, cy, cx + 3 * s, cy - h * s, cx + 6 * s, cy, crystal.glow);
        // Inner crystal highlight
        A.tri(ctx, cx + 1, cy, cx + 3 * s, cy - h * s + 3, cx + 5 * s, cy, crystal.color);
        // Facet highlight
        A.line(ctx, cx + 2, cy, cx + 3 * s, cy - h * s + 2, '#ffffff');
      }
      // Stronger glow
      A.glow(ctx, crystal.x + 6, crystal.y - 8, 25, crystal.glow, pulse * 0.9);
    });
    
    // Layer 8: Reflective puddle on cave floor
    var puddleX = 200, puddleY = 155;
    A.disc(ctx, puddleX, puddleY, 20, 8, '#124e89');
    A.disc(ctx, puddleX, puddleY - 1, 18, 7, '#0099db');
    // Reflection shimmer
    for (var px = -15; px < 15; px += 3) {
      var shimmer = Math.sin(t * 2.5 + px * 0.2) * 0.3 + 0.5;
      ctx.globalAlpha = shimmer * 0.4;
      A.rect(ctx, puddleX + px, puddleY - 2, 2, 1, '#2ce8f5');
      ctx.globalAlpha = 1;
    }
    
    // Layer 9: Dripping water animation
    for (var d = 0; d < 6; d++) {
      var dripX = 60 + d * 45;
      var dripY = 40 + (t * 25 + d * 15) % 80;
      if (dripY < 130) {
        A.px(ctx, dripX, dripY, '#0099db');
        A.px(ctx, dripX, dripY + 1, '#2ce8f5');
      }
      // Splash at bottom
      if (dripY > 125 && dripY < 135) {
        A.px(ctx, dripX - 2, 135, '#0099db');
        A.px(ctx, dripX + 2, 135, '#0099db');
      }
    }
    
    // Ambient dust particles
    A.particles(ctx, 'dust', t, { count: 20, seed: 61, color: '#8b9bb4' });
    
    A.vignette(ctx, 1);
  });

  // --- MOUNTAINS: Layered snowy peaks, narrow pass, blowing snow, beacon tower ---
  A.defineScene('mountains', function(ctx, t){
    // Layer 1: Cold sky with high altitude feel
    A.gradient(ctx, 0, 0, 320, 80, ['#262b44', '#3a4466', '#5a6988']);
    A.stars(ctx, 25, 67, t, 40);
    
    // Layer 2: Far distant peaks with rim light
    A.ridge(ctx, { y: 75, amp: 35, seed: 71, scale: 0.02, color: '#3a4466', rim: '#8b9bb4' });
    
    // Layer 3: Mid-ground mountain range with snow caps
    var peaks = [
      {x: 60, h: 55, w: 50},
      {x: 150, h: 65, w: 60},
      {x: 250, h: 58, w: 55}
    ];
    
    peaks.forEach(function(peak){
      // Mountain body
      A.tri(ctx, peak.x - peak.w/2, 95, peak.x, 95 - peak.h, peak.x + peak.w/2, 95, '#3a4466');
      // Snow cap
      var snowH = peak.h * 0.4;
      A.tri(ctx, peak.x - peak.w/4, 95 - peak.h + snowH, peak.x, 95 - peak.h, peak.x + peak.w/4, 95 - peak.h + snowH, '#c0cbdc');
      A.tri(ctx, peak.x - peak.w/5, 95 - peak.h + snowH - 5, peak.x, 95 - peak.h, peak.x + peak.w/5, 95 - peak.h + snowH - 5, '#ffffff');
      // Rim light on left side
      for (var y = 0; y < peak.h; y++) {
        var rimX = peak.x - peak.w/2 + (peak.w/2) * (y / peak.h);
        A.px(ctx, rimX, 95 - y, '#8b9bb4');
      }
    });
    
    // Layer 4: Narrow mountain pass
    A.gradient(ctx, 0, 90, 320, 90, ['#5a6988', '#8b9bb4', '#c0cbdc']);
    // Rocky ground texture
    for (var i = 0; i < 100; i++) {
      var rx = (i * 31) % 320, ry = 95 + (i * 23) % 80;
      A.px(ctx, rx, ry, '#3a4466');
      if (i % 3 === 0) A.px(ctx, rx + 1, ry, '#5a6988');
    }
    
    // Narrow path through the pass
    for (var y = 95; y < 180; y++) {
      var k = (y - 95) / 85;
      var pathW = 15 + k * 40;
      var pathX = 160 + Math.sin(k * 1.5) * 10;
      A.rect(ctx, pathX - pathW/2, y, pathW, 1, '#5a6988');
      A.rect(ctx, pathX - pathW/2 + 2, y, pathW - 4, 1, '#8b9bb4');
      // Rocky texture on path
      if (y % 4 === 0) {
        A.px(ctx, pathX - pathW/3, y, '#3a4466');
        A.px(ctx, pathX + pathW/3, y, '#3a4466');
      }
    }
    
    // Layer 5: Foreground rocky cliffs
    A.dither(ctx, 0, 130, 60, 50, '#3a4466', '#5a6988', 0.4);
    A.dither(ctx, 260, 130, 60, 50, '#3a4466', '#5a6988', 0.4);
    A.rock(ctx, 30, 155, 20, 14, R.stone);
    A.rock(ctx, 290, 158, 18, 12, R.stone);
    
    // Layer 6: Distant beacon tower on a peak
    var towerX = 250, towerY = 60;
    A.rect(ctx, towerX - 4, towerY, 8, 25, '#3a4466');
    A.rect(ctx, towerX - 3, towerY, 6, 25, '#5a6988');
    A.rect(ctx, towerX - 5, towerY - 2, 10, 4, '#3a4466');
    // Beacon flame at top
    var flicker = Math.sin(t * 6) * 1.5;
    A.tri(ctx, towerX - 3, towerY - 4, towerX, towerY - 12 + flicker, towerX + 3, towerY - 4, '#f77622');
    A.tri(ctx, towerX - 2, towerY - 4, towerX, towerY - 10 + flicker, towerX + 2, towerY - 4, '#feae34');
    A.glow(ctx, towerX, towerY - 8, 20, '#feae34', 0.6);
    
    // Blowing snow - horizontal wind effect
    A.particles(ctx, 'snow', t, { count: 50, seed: 73 });
    // Additional wind-blown snow streaks
    for (var s = 0; s < 30; s++) {
      var sx = (s * 37 + t * 40) % 340 - 10;
      var sy = 50 + (s * 23) % 120;
      A.line(ctx, sx, sy, sx + 8, sy + 2, '#c0cbdc');
      A.px(ctx, sx + 8, sy + 2, '#ffffff');
    }
    
    A.vignette(ctx, 1);
  });

})();