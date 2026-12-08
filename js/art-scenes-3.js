// Emberfall — Scenes Part 3: castle, throne, crypt, tower, camp, night, ending_good, ending_bad
// 320x180 native scenes. Read ART.md before editing. Only Art.RAMPS colours, Art.rng/noise.
(function(){
  var A = window.Art, R = A.RAMPS;

  // ---------- CASTLE: frozen palace gate, portcullis, torn banners, braziers, icicles ----------
  A.defineScene('castle', function(ctx, t){
    // Layer 1: Cold overcast sky
    A.gradient(ctx, 0, 0, 320, 100, ['#262b44', '#3a4466', '#5a6988']);
    A.stars(ctx, 12, 101, t, 40);

    // Layer 2: Distant frozen mountains
    A.ridge(ctx, { y: 95, amp: 20, seed: 103, scale: 0.025, color: '#3a4466', rim: '#8b9bb4' });

    // Layer 3: Castle walls - massive stone structure
    A.dither(ctx, 40, 60, 240, 100, '#3a4466', '#5a6988', 0.4);
    // Stone block texture
    for (var wy = 65; wy < 155; wy += 18) {
      for (var wx = 45; wx < 275; wx += 24) {
        A.rect(ctx, wx, wy, 20, 14, '#262b44');
        A.rect(ctx, wx + 1, wy + 1, 18, 12, '#3a4466');
      }
    }

    // Battlements along top
    for (var bx = 40; bx < 280; bx += 20) {
      A.rect(ctx, bx, 50, 12, 15, '#3a4466');
      A.rect(ctx, bx + 2, 52, 8, 13, '#5a6988');
    }

    // Layer 4: Towers on sides
    [[20, 100], [280, 100]].forEach(function(tower){
      A.dither(ctx, tower[0] - 15, tower[1], 30, 80, '#3a4466', '#5a6988', 0.4);
      // Tower battlements
      for (var tx = tower[0] - 15; tx < tower[0] + 15; tx += 8) {
        A.rect(ctx, tx, tower[1] - 8, 5, 10, '#3a4466');
      }
      // Tower roof
      A.tri(ctx, tower[0] - 18, tower[1], tower[0], tower[1] - 25, tower[0] + 18, tower[1], '#68386c');
      // Icicles hanging from roof
      for (var ix = tower[0] - 12; ix < tower[0] + 12; ix += 6) {
        var icLen = 8 + (ix * 7 % 8);
        A.tri(ctx, ix, tower[1], ix + 1, tower[1] + icLen, ix + 2, tower[1], '#c0cbdc');
      }
    });

    // Layer 5: Central gatehouse with portcullis
    A.rect(ctx, 130, 80, 60, 80, '#262b44');
    A.rect(ctx, 132, 82, 56, 78, '#3a4466');
    // Portcullis - vertical bars
    for (var px = 138; px < 182; px += 8) {
      A.rect(ctx, px, 85, 2, 60, '#5a6988');
      A.rect(ctx, px + 1, 85, 1, 60, '#8b9bb4');
    }
    // Horizontal bar
    A.rect(ctx, 135, 100, 50, 3, '#5a6988');

    // Layer 6: Torn banners hanging from walls
    [[80, 70], [160, 70], [240, 70]].forEach(function(ban, i){
      var wave = Math.sin(t * 2 + i * 1.3) * 3;
      // Banner pole
      A.rect(ctx, ban[0] - 1, ban[1], 2, 30, '#733e39');
      // Torn banner cloth
      A.tri(ctx, ban[0], ban[1] + 5, ban[0] + 12 + wave, ban[1] + 15, ban[0], ban[1] + 25, '#a22633');
      A.tri(ctx, ban[0] + 1, ban[1] + 8, ban[0] + 10 + wave, ban[1] + 15, ban[0] + 1, ban[1] + 22, '#e43b44');
      // Torn edge
      A.px(ctx, ban[0] + 12 + wave, ban[1] + 15, '#262b44');
    });

    // Layer 7: Braziers with fire
    [[70, 130], [250, 130]].forEach(function(braz, i){
      // Brazier stand
      A.rect(ctx, braz[0] - 4, braz[1], 8, 15, '#5a6988');
      A.rect(ctx, braz[0] - 6, braz[1] - 2, 12, 4, '#8b9bb4');
      // Flames
      var flicker = Math.sin(t * 7 + i * 2) * 2;
      A.tri(ctx, braz[0] - 5, braz[1], braz[0], braz[1] - 12 + flicker, braz[0] + 5, braz[1], '#f77622');
      A.tri(ctx, braz[0] - 3, braz[1], braz[0], braz[1] - 8 + flicker, braz[0] + 3, braz[1], '#feae34');
      A.tri(ctx, braz[0] - 1, braz[1], braz[0], braz[1] - 5 + flicker, braz[0] + 1, braz[1], '#fee761');
      // Glow
      A.glow(ctx, braz[0], braz[1] - 6, 25, '#f77622', 0.6);
    });

    // Layer 8: Icicles on walls
    for (var icx = 45; icx < 275; icx += 15) {
      var icH = 6 + (icx * 11 % 10);
      A.tri(ctx, icx, 60, icx + 1, 60 + icH, icx + 2, 60, '#8b9bb4');
    }

    // Layer 9: Snow-covered ground
    A.gradient(ctx, 0, 145, 320, 35, ['#5a6988', '#8b9bb4', '#c0cbdc']);
    // Snow texture
    for (var sx = 0; sx < 320; sx += 8) {
      for (var sy = 150; sy < 175; sy += 6) {
        A.px(ctx, sx + (sy % 4), sy, '#ffffff');
      }
    }

    // Layer 10: Falling snow
    A.particles(ctx, 'snow', t, { count: 35, seed: 107 });

    A.vignette(ctx, 1);
  });

  // ---------- THRONE: icy throne room, carpet, pillars, cold light from windows ----------
  A.defineScene('throne', function(ctx, t){
    // Layer 1: Dark vaulted ceiling
    A.gradient(ctx, 0, 0, 320, 180, ['#181425', '#262b44', '#3a4466']);

    // Layer 2: High windows with cold light
    [[80, 20], [240, 20]].forEach(function(win){
      A.rect(ctx, win[0] - 12, win[1], 24, 40, '#3a4466');
      A.rect(ctx, win[0] - 10, win[1] + 2, 20, 36, '#5a6988');
      // Window panes
      A.rect(ctx, win[0] - 8, win[1] + 4, 16, 32, '#8b9bb4');
      A.rect(ctx, win[0] - 6, win[1] + 6, 12, 28, '#c0cbdc');
      // Cold light beam
      ctx.globalAlpha = 0.15;
      A.tri(ctx, win[0] - 8, win[1] + 36, win[0], win[1] + 100, win[0] + 8, win[1] + 36, '#c0cbdc');
      ctx.globalAlpha = 1;
      // Glow
      A.glow(ctx, win[0], win[1] + 20, 30, '#8b9bb4', 0.5);
    });

    // Layer 3: Stone pillars framing the view
    [[50, 40], [270, 40]].forEach(function(pil){
      A.dither(ctx, pil[0] - 10, pil[1], 20, 140, '#3a4466', '#5a6988', 0.4);
      // Pillar capital
      A.rect(ctx, pil[0] - 12, pil[1], 24, 8, '#5a6988');
      A.rect(ctx, pil[0] - 10, pil[1] + 2, 20, 4, '#8b9bb4');
      // Pillar base
      A.rect(ctx, pil[0] - 12, pil[1] + 132, 24, 8, '#5a6988');
    });

    // Layer 4: Stone floor
    A.gradient(ctx, 0, 140, 320, 40, ['#3a4466', '#5a6988', '#262b44']);
    // Floor tile pattern
    for (var fy = 145; fy < 175; fy += 10) {
      for (var fx = 20; fx < 300; fx += 20) {
        A.rect(ctx, fx, fy, 18, 8, '#262b44');
        A.rect(ctx, fx + 1, fy + 1, 16, 6, '#3a4466');
      }
    }

    // Layer 5: Long carpet leading to throne
    for (var cy = 135; cy < 180; cy++) {
      var k = (cy - 135) / 45, cx = 160, half = 20 + k * 15;
      A.rect(ctx, cx - half, cy, half * 2, 1, '#68386c');
      A.rect(ctx, cx - half + 2, cy, half * 2 - 4, 1, '#b55088');
    }
    // Carpet pattern
    for (var py = 140; py < 175; py += 8) {
      A.rect(ctx, 140, py, 40, 2, '#f6757a');
    }

    // Layer 6: Icy throne on raised platform
    // Platform steps
    A.rect(ctx, 120, 115, 80, 8, '#5a6988');
    A.rect(ctx, 122, 117, 76, 4, '#8b9bb4');
    A.rect(ctx, 110, 123, 100, 8, '#5a6988');
    A.rect(ctx, 112, 125, 96, 4, '#8b9bb4');

    // Throne base
    A.rect(ctx, 140, 90, 40, 25, '#3a4466');
    A.rect(ctx, 142, 92, 36, 21, '#5a6988');

    // Throne back - tall and imposing
    A.rect(ctx, 145, 50, 30, 45, '#5a6988');
    A.rect(ctx, 147, 52, 26, 41, '#8b9bb4');

    // Ice crystal formation on throne
    A.tri(ctx, 148, 50, 152, 30, 156, 50, '#c0cbdc');
    A.tri(ctx, 160, 50, 165, 25, 170, 50, '#ffffff');
    A.tri(ctx, 174, 50, 178, 32, 182, 50, '#c0cbdc');

    // Throne glow - cold ethereal light
    var pulse = Math.sin(t * 1.5) * 0.2 + 0.5;
    A.glow(ctx, 160, 70, 45, '#8b9bb4', pulse);

    // Layer 7: Frost creeping on walls and floor
    for (var frx = 30; frx < 290; frx += 25) {
      for (var fry = 140; fry < 160; fry += 8) {
        var frostSize = 2 + (frx * 7 % 3);
        ctx.globalAlpha = 0.4;
        A.disc(ctx, frx, fry, frostSize, frostSize, '#c0cbdc');
        ctx.globalAlpha = 1;
      }
    }

    // Layer 8: Ambient frost particles
    A.particles(ctx, 'dust', t, { count: 12, seed: 109, color: '#c0cbdc' });

    A.vignette(ctx, 1);
  });

  // ---------- CRYPT: stone vaults, coffins, candles, cobwebs, violet ghost light ----------
  A.defineScene('crypt', function(ctx, t){
    // Layer 1: Deep darkness
    A.gradient(ctx, 0, 0, 320, 180, ['#181425', '#262b44', '#181425']);

    // Layer 2: Stone vaulted ceiling with arches
    for (var ax = 0; ax < 320; ax += 80) {
      A.tri(ctx, ax, 0, ax + 40, 35, ax + 80, 0, '#3a4466');
      A.tri(ctx, ax + 5, 0, ax + 40, 30, ax + 75, 0, '#5a6988');
    }

    // Layer 3: Stone walls with texture
    A.dither(ctx, 0, 35, 320, 145, '#262b44', '#3a4466', 0.35);
    // Stone block pattern
    for (var sy = 40; sy < 175; sy += 20) {
      for (var sx = 5; sx < 315; sx += 28) {
        A.rect(ctx, sx, sy, 24, 16, '#181425');
        A.rect(ctx, sx + 1, sy + 1, 22, 14, '#262b44');
      }
    }

    // Layer 4: Stone floor
    A.gradient(ctx, 0, 150, 320, 30, ['#3a4466', '#5a6988', '#262b44']);

    // Layer 5: Sarcophagi along walls
    [[60, 130], [160, 130], [260, 130]].forEach(function(sarc){
      // Coffin body
      A.rect(ctx, sarc[0] - 20, sarc[1], 40, 20, '#5a6988');
      A.rect(ctx, sarc[0] - 18, sarc[1] + 2, 36, 16, '#8b9bb4');
      // Coffin lid detail
      A.rect(ctx, sarc[0] - 15, sarc[1] + 5, 30, 2, '#c0cbdc');
      A.rect(ctx, sarc[0] - 12, sarc[1] + 10, 24, 2, '#c0cbdc');
      // Skull carving
      A.disc(ctx, sarc[0], sarc[1] + 8, 4, 5, '#ead4aa');
      A.rect(ctx, sarc[0] - 2, sarc[1] + 7, 1, 2, '#181425');
      A.rect(ctx, sarc[0] + 1, sarc[1] + 7, 1, 2, '#181425');
    });

    // Layer 6: Candles with glow
    [[40, 100], [120, 95], [200, 100], [280, 95]].forEach(function(cand, i){
      // Candle holder
      A.rect(ctx, cand[0] - 2, cand[1], 4, 12, '#5a6988');
      // Candle
      A.rect(ctx, cand[0] - 1, cand[1] - 15, 2, 15, '#ead4aa');
      // Flame
      var flicker = Math.sin(t * 6 + i * 1.5) * 1.5;
      A.tri(ctx, cand[0] - 2, cand[1] - 15, cand[0], cand[1] - 20 + flicker, cand[0] + 2, cand[1] - 15, '#feae34');
      A.tri(ctx, cand[0] - 1, cand[1] - 15, cand[0], cand[1] - 18 + flicker, cand[0] + 1, cand[1] - 15, '#fee761');
      // Glow
      A.glow(ctx, cand[0], cand[1] - 18, 20, '#feae34', 0.5);
    });

    // Layer 7: Cobwebs in corners
    [[10, 35], [310, 35]].forEach(function(web){
      ctx.globalAlpha = 0.25;
      // Radial lines
      for (var wl = 0; wl < 5; wl++) {
        var angle = (web[0] < 160 ? 0 : Math.PI) + wl * 0.4;
        A.line(ctx, web[0], web[1], web[0] + Math.cos(angle) * 25, web[1] + Math.sin(angle) * 25, '#c0cbdc');
      }
      // Cross threads
      for (var cr = 8; cr < 25; cr += 6) {
        A.disc(ctx, web[0], web[1], cr, cr, '#c0cbdc');
      }
      ctx.globalAlpha = 1;
    });

    // Layer 8: Violet ghost light - floating ethereal presence
    var ghostX = 160 + Math.sin(t * 0.8) * 20;
    var ghostY = 90 + Math.cos(t * 1.1) * 10;
    var ghostPulse = Math.sin(t * 2) * 0.3 + 0.6;
    A.disc(ctx, ghostX, ghostY, 8, 10, '#68386c');
    A.disc(ctx, ghostX, ghostY - 2, 6, 8, '#b55088');
    A.disc(ctx, ghostX - 1, ghostY - 3, 4, 5, '#f6757a');
    A.glow(ctx, ghostX, ghostY, 35, '#b55088', ghostPulse);

    // Layer 9: Ambient dust motes
    A.particles(ctx, 'dust', t, { count: 15, seed: 113, color: '#8b9bb4' });

    A.vignette(ctx, 1);
  });

  // ---------- TOWER: climax location, Ember on pedestal, swirling wind, open sky ----------
  A.defineScene('tower', function(ctx, t){
    // Layer 1: Stormy sky with cold clouds
    A.gradient(ctx, 0, 0, 320, 180, ['#262b44', '#3a4466', '#5a6988']);
    A.stars(ctx, 20, 127, t, 50);

    // Layer 2: Swirling clouds
    for (var cl = 0; cl < 6; cl++) {
      var clx = (cl * 60 + t * 15) % 340 - 10;
      var cly = 30 + cl * 20;
      ctx.globalAlpha = 0.3;
      A.disc(ctx, clx, cly, 25 + cl * 3, 12, '#8b9bb4');
      ctx.globalAlpha = 1;
    }

    // Layer 3: Tower platform - open to sky
    A.gradient(ctx, 0, 120, 320, 60, ['#5a6988', '#8b9bb4', '#c0cbdc']);
    // Stone floor texture
    for (var fy = 125; fy < 175; fy += 8) {
      for (var fx = 20; fx < 300; fx += 16) {
        A.rect(ctx, fx, fy, 14, 6, '#3a4466');
        A.rect(ctx, fx + 1, fy + 1, 12, 4, '#5a6988');
      }
    }

    // Layer 4: Broken tower walls and pillars
    [[40, 100], [280, 100]].forEach(function(wall){
      A.dither(ctx, wall[0] - 12, wall[1], 24, 80, '#3a4466', '#5a6988', 0.4);
      // Broken top
      A.rect(ctx, wall[0] - 10, wall[1], 8, 15, '#3a4466');
      A.rect(ctx, wall[0] + 2, wall[1] - 8, 8, 23, '#3a4466');
    });

    // Layer 5: Central pedestal with the Ember
    // Pedestal base
    A.rect(ctx, 140, 135, 40, 15, '#5a6988');
    A.rect(ctx, 142, 137, 36, 11, '#8b9bb4');
    // Pedestal column
    A.rect(ctx, 150, 110, 20, 30, '#8b9bb4');
    A.rect(ctx, 152, 112, 16, 26, '#c0cbdc');

    // THE EMBER - blazing on the pedestal
    var emberPulse = Math.sin(t * 3) * 0.4 + 0.8;
    var emberFlicker = Math.sin(t * 8) * 3;
    // Outer flame
    A.tri(ctx, 145, 110, 160, 70 + emberFlicker, 175, 110, '#f77622');
    A.tri(ctx, 148, 110, 160, 75 + emberFlicker, 172, 110, '#feae34');
    A.tri(ctx, 152, 110, 160, 80 + emberFlicker, 168, 110, '#fee761');
    A.tri(ctx, 155, 110, 160, 85 + emberFlicker, 165, 110, '#ffffff');

    // Massive glow
    A.glow(ctx, 160, 90, 80, '#f77622', emberPulse);
    A.glow(ctx, 160, 90, 50, '#feae34', emberPulse);

    // Layer 6: Embers rising from the flame
    A.particles(ctx, 'embers', t, { count: 25, seed: 131, x: 130, y: 70, w: 60, h: 60 });

    // Layer 7: Swirling wind particles
    for (var w = 0; w < 20; w++) {
      var wx = (w * 17 + t * 40) % 340 - 10;
      var wy = 60 + (w * 23 % 100);
      ctx.globalAlpha = 0.4;
      A.line(ctx, wx, wy, wx + 12, wy + 2, '#c0cbdc');
      ctx.globalAlpha = 1;
    }

    // Layer 8: Lightning flash (occasional)
    var lightning = Math.sin(t * 4) > 0.95;
    if (lightning) {
      ctx.globalAlpha = 0.3;
      A.rect(ctx, 0, 0, 320, 180, '#ffffff');
      ctx.globalAlpha = 1;
      // Lightning bolt
      A.line(ctx, 200, 10, 195, 45, '#ffffff');
      A.line(ctx, 195, 45, 200, 50, '#ffffff');
      A.line(ctx, 200, 50, 190, 80, '#ffffff');
    }

    A.vignette(ctx, 1);
  });

  // ---------- CAMP: night campfire, tent, log seat, starry sky, trees ----------
  A.defineScene('camp', function(ctx, t){
    // Layer 1: Night sky
    A.gradient(ctx, 0, 0, 320, 100, ['#181425', '#262b44', '#3a4466']);
    A.stars(ctx, 60, 137, t, 80);

    // Layer 2: Distant tree line silhouette
    A.ridge(ctx, { y: 95, amp: 15, seed: 139, scale: 0.03, color: '#262b44' });

    // Layer 3: Mid-ground trees framing the camp
    [[30, 110], [290, 110]].forEach(function(tree){
      A.pine(ctx, tree[0], tree[1], 50, ['#181425', '#193c3e', '#193c3e', '#265c42']);
    });

    // Layer 4: Ground - forest floor
    A.gradient(ctx, 0, 115, 320, 65, ['#3e2731', '#733e39', '#b86f50']);
    // Dirt texture
    for (var dx = 0; dx < 320; dx += 12) {
      for (var dy = 120; dy < 175; dy += 8) {
        A.px(ctx, dx + (dy % 6), dy, '#3e2731');
      }
    }

    // Layer 5: Tent - triangular shelter
    A.tri(ctx, 200, 140, 230, 95, 260, 140, '#733e39');
    A.tri(ctx, 205, 140, 230, 100, 255, 140, '#b86f50');
    // Tent opening
    A.rect(ctx, 225, 115, 10, 25, '#3e2731');
    // Tent poles
    A.rect(ctx, 228, 95, 2, 45, '#733e39');
    A.rect(ctx, 230, 95, 2, 45, '#b86f50');

    // Layer 6: Log seat
    A.rect(ctx, 140, 145, 30, 8, '#733e39');
    A.rect(ctx, 142, 147, 26, 4, '#b86f50');
    // Log texture
    for (var lx = 145; lx < 165; lx += 6) {
      A.px(ctx, lx, 149, '#3e2731');
    }

    // Layer 7: Campfire - central light source
    var fireX = 100, fireY = 150;
    // Fire ring - stones
    for (var sr = 0; sr < 8; sr++) {
      var angle = sr * 0.785;
      var sx = fireX + Math.cos(angle) * 12;
      var sy = fireY + Math.sin(angle) * 6;
      A.disc(ctx, sx, sy, 4, 3, '#5a6988');
    }
    // Logs in fire
    A.rect(ctx, fireX - 8, fireY, 6, 8, '#3e2731');
    A.rect(ctx, fireX + 2, fireY + 2, 6, 6, '#3e2731');
    A.rect(ctx, fireX - 3, fireY + 4, 6, 4, '#733e39');

    // Flames - animated
    var flameH = 25 + Math.sin(t * 7) * 5;
    A.tri(ctx, fireX - 10, fireY, fireX, fireY - flameH, fireX + 10, fireY, '#a22633');
    A.tri(ctx, fireX - 7, fireY, fireX, fireY - flameH + 5, fireX + 7, fireY, '#e43b44');
    A.tri(ctx, fireX - 4, fireY, fireX, fireY - flameH + 10, fireX + 4, fireY, '#f77622');
    A.tri(ctx, fireX - 2, fireY, fireX, fireY - flameH + 15, fireX + 2, fireY, '#feae34');

    // Fire glow - lights the scene
    A.glow(ctx, fireX, fireY - 10, 60, '#f77622', 0.7);
    A.glow(ctx, fireX, fireY - 15, 35, '#feae34', 0.6);

    // Layer 8: Embers rising
    A.particles(ctx, 'embers', t, { count: 15, seed: 149, x: fireX - 15, y: fireY - 20, w: 30, h: 40 });

    // Layer 9: Smoke rising
    for (var sm = 0; sm < 6; sm++) {
      var smY = fireY - 30 - sm * 12 - (t * 8 % 30);
      var smX = fireX + Math.sin(t * 0.7 + sm * 0.8) * 8;
      if (smY > 50) {
        ctx.globalAlpha = 0.25 - sm * 0.03;
        A.disc(ctx, smX, smY, 5 + sm * 0.8, 3 + sm * 0.5, '#8b9bb4');
        ctx.globalAlpha = 1;
      }
    }

    // Layer 10: Foreground trees and bushes
    A.pine(ctx, 15, 170, 60, R.pine);
    A.pine(ctx, 305, 170, 55, R.pine);

    A.vignette(ctx, 1);
  });

  // ---------- NIGHT: peaceful starry landscape, moon, rolling hills, lone tree ----------
  A.defineScene('night', function(ctx, t){
    // Layer 1: Deep night sky
    A.gradient(ctx, 0, 0, 320, 100, ['#181425', '#262b44', '#3a4466', '#5a6988']);
    A.stars(ctx, 80, 151, t, 90);

    // Layer 2: Moon - bright and beautiful
    A.disc(ctx, 250, 40, 18, 18, '#c0cbdc');
    A.disc(ctx, 253, 37, 16, 16, '#ffffff');
    // Moon craters
    A.disc(ctx, 245, 42, 3, 3, '#8b9bb4');
    A.disc(ctx, 255, 35, 2, 2, '#8b9bb4');
    A.disc(ctx, 248, 32, 2, 2, '#8b9bb4');
    // Moon glow
    A.glow(ctx, 250, 40, 40, '#c0cbdc', 0.5);

    // Layer 3: Distant mountains
    A.ridge(ctx, { y: 95, amp: 25, seed: 157, scale: 0.02, color: '#3a4466', rim: '#5a6988' });

    // Layer 4: Rolling hills - gentle curves
    A.ridge(ctx, { y: 110, amp: 15, seed: 163, scale: 0.03, color: '#3a4466', rim: '#5a6988' });
    A.ridge(ctx, { y: 125, amp: 12, seed: 167, scale: 0.04, color: '#262b44' });

    // Layer 5: Foreground ground
    A.gradient(ctx, 0, 135, 320, 45, ['#262b44', '#3a4466', '#181425']);

    // Layer 6: Lone tree - silhouette against the sky
    A.tree(ctx, 80, 145, 70, ['#181425', '#193c3e', '#193c3e', '#265c42'], ['#3e2731', '#733e39', '#3e2731'], 173);

    // Layer 7: Grass tufts
    for (var gx = 0; gx < 320; gx += 15) {
      var gy = 150 + (gx * 7 % 20);
      A.px(ctx, gx, gy, '#193c3e');
      A.px(ctx, gx + 1, gy - 1, '#265c42');
      A.px(ctx, gx - 1, gy - 1, '#193c3e');
    }

    // Layer 8: Fireflies - gentle ambient life
    A.particles(ctx, 'fireflies', t, { count: 12, seed: 179, y: 100, h: 60 });

    // Layer 9: Occasional shooting star
    var shootPhase = (t * 0.3) % 8;
    if (shootPhase < 0.5) {
      var shootX = 50 + shootPhase * 400;
      var shootY = 20 + shootPhase * 100;
      ctx.globalAlpha = 0.8;
      A.line(ctx, shootX, shootY, shootX - 15, shootY - 8, '#ffffff');
      A.px(ctx, shootX, shootY, '#ffffff');
      ctx.globalAlpha = 1;
    }

    A.vignette(ctx, 1);
  });

  // ---------- ENDING GOOD: dawn returning, warm sunrise, snow melting, village, birds ----------
  A.defineScene('ending_good', function(ctx, t){
    // Layer 1: Warm sunrise sky
    A.gradient(ctx, 0, 0, 320, 100, ['#f77622', '#feae34', '#fee761', '#e4a672']);

    // Layer 2: Rising sun
    var sunY = 50 - t * 2;
    A.disc(ctx, 160, sunY, 35, 35, '#feae34');
    A.disc(ctx, 160, sunY, 30, 30, '#fee761');
    A.glow(ctx, 160, sunY, 60, '#feae34', 0.7);

    // Layer 3: Sun rays
    for (var ray = 0; ray < 8; ray++) {
      var angle = ray * 0.785 + t * 0.2;
      var rx = 160 + Math.cos(angle) * 50;
      var ry = sunY + Math.sin(angle) * 50;
      ctx.globalAlpha = 0.3;
      A.line(ctx, 160, sunY, rx, ry, '#fee761');
      ctx.globalAlpha = 1;
    }

    // Layer 4: Hills - now green and warm
    A.ridge(ctx, { y: 100, amp: 20, seed: 181, scale: 0.025, color: '#3e8948', rim: '#63c74d' });
    A.ridge(ctx, { y: 115, amp: 15, seed: 191, scale: 0.03, color: '#265c42' });

    // Layer 5: Village - houses with warm glow
    var houses = [
      {x: 60, y: 110, w: 30, h: 35},
      {x: 110, y: 105, w: 35, h: 40},
      {x: 165, y: 108, w: 32, h: 37},
      {x: 220, y: 112, w: 28, h: 33}
    ];

    houses.forEach(function(h, i){
      // House body - warm wood
      A.dither(ctx, h.x, h.y + 10, h.w, h.h - 10, '#733e39', '#b86f50', 0.3);
      // Roof - now without snow
      A.tri(ctx, h.x - 2, h.y + 10, h.x + h.w/2, h.y, h.x + h.w + 2, h.y + 10, '#3e2731');
      A.tri(ctx, h.x, h.y + 10, h.x + h.w/2, h.y + 2, h.x + h.w, h.y + 10, '#733e39');
      // Windows - glowing warm
      var wx = h.x + 6, wy = h.y + 18;
      A.rect(ctx, wx, wy, 8, 10, '#181425');
      A.rect(ctx, wx + 1, wy + 1, 6, 8, '#feae34');
      A.glow(ctx, wx + 4, wy + 5, 18, '#f77622', 0.6);
      // Door
      A.rect(ctx, h.x + h.w/2 - 4, h.y + h.h - 12, 8, 12, '#3e2731');
      A.rect(ctx, h.x + h.w/2 - 3, h.y + h.h - 11, 6, 10, '#733e39');
    });

    // Layer 6: Ground - grass and flowers
    A.gradient(ctx, 0, 140, 320, 40, ['#3e8948', '#63c74d', '#265c42']);
    // Flowers
    for (var fl = 0; fl < 20; fl++) {
      var flx = (fl * 17) % 320, fly = 145 + (fl * 23 % 30);
      A.px(ctx, flx, fly, '#f6757a');
      A.px(ctx, flx + 1, fly, '#feae34');
    }

    // Layer 7: Melting snow patches - small white spots
    for (var sn = 0; sn < 15; sn++) {
      var snx = (sn * 23) % 320, sny = 142 + (sn * 19 % 35);
      ctx.globalAlpha = 0.4;
      A.disc(ctx, snx, sny, 3, 2, '#c0cbdc');
      ctx.globalAlpha = 1;
    }

    // Layer 8: Birds flying
    for (var bd = 0; bd < 5; bd++) {
      var bdX = (bd * 60 + t * 20) % 340 - 10;
      var bdY = 40 + bd * 8 + Math.sin(t * 2 + bd) * 5;
      ctx.globalAlpha = 0.7;
      A.line(ctx, bdX, bdY, bdX + 3, bdY - 2, '#181425');
      A.line(ctx, bdX + 3, bdY - 2, bdX + 6, bdY, '#181425');
      ctx.globalAlpha = 1;
    }

    // Layer 9: Golden particles rising - hope and renewal
    A.particles(ctx, 'motes', t, { count: 20, seed: 193, color: '#fee761' });

    A.vignette(ctx, 1);
  });

  // ---------- ENDING BAD: everything frozen, dark sky, dead village, dying ember ----------
  A.defineScene('ending_bad', function(ctx, t){
    // Layer 1: Dark violet-ink sky
    A.gradient(ctx, 0, 0, 320, 100, ['#181425', '#262b44', '#3e2731', '#68386c']);

    // Layer 2: Distant dead mountains
    A.ridge(ctx, { y: 95, amp: 25, seed: 197, scale: 0.02, color: '#3e2731', rim: '#68386c' });

    // Layer 3: Dead village - frozen houses
    var houses = [
      {x: 50, y: 105, w: 32, h: 38},
      {x: 100, y: 100, w: 38, h: 43},
      {x: 155, y: 103, w: 35, h: 40},
      {x: 210, y: 107, w: 30, h: 36},
      {x: 255, y: 102, w: 34, h: 41}
    ];

    houses.forEach(function(h, i){
      // House body - dark and frozen
      A.dither(ctx, h.x, h.y + 12, h.w, h.h - 12, '#3e2731', '#733e39', 0.25);
      // Roof - covered in ice
      A.tri(ctx, h.x - 3, h.y + 12, h.x + h.w/2, h.y, h.x + h.w + 3, h.y + 12, '#262b44');
      A.tri(ctx, h.x - 1, h.y + 12, h.x + h.w/2, h.y + 2, h.x + h.w + 1, h.y + 12, '#5a6988');
      // Icicles hanging from roof
      for (var ix = h.x; ix < h.x + h.w; ix += 8) {
        var icLen = 5 + (ix * 7 % 6);
        A.tri(ctx, ix, h.y + 12, ix + 1, h.y + 12 + icLen, ix + 2, h.y + 12, '#8b9bb4');
      }
      // Dark windows - no light
      var wx = h.x + 8, wy = h.y + 20;
      A.rect(ctx, wx, wy, 6, 8, '#181425');
      A.rect(ctx, wx + 1, wy + 1, 4, 6, '#262b44');
      // Door
      A.rect(ctx, h.x + h.w/2 - 4, h.y + h.h - 14, 8, 14, '#181425');
      A.rect(ctx, h.x + h.w/2 - 3, h.y + h.h - 13, 6, 12, '#3e2731');
    });

    // Layer 4: Frozen ground
    A.gradient(ctx, 0, 140, 320, 40, ['#3a4466', '#5a6988', '#8b9bb4']);
    // Ice texture
    for (var ix = 0; ix < 320; ix += 10) {
      for (var iy = 145; iy < 175; iy += 8) {
        ctx.globalAlpha = 0.3;
        A.disc(ctx, ix + (iy % 5), iy, 2, 2, '#c0cbdc');
        ctx.globalAlpha = 1;
      }
    }

    // Layer 5: The last ember - tiny dying glow
    var emberX = 160, emberY = 135;
    var emberPulse = Math.sin(t * 1.2) * 0.15 + 0.25;
    // Tiny ember
    A.disc(ctx, emberX, emberY, 3, 3, '#a22633');
    A.disc(ctx, emberX, emberY - 1, 2, 2, '#e43b44');
    // Faint glow - barely alive
    A.glow(ctx, emberX, emberY, 20, '#f77622', emberPulse);

    // Layer 6: Dead tree - skeletal remains
    A.rect(ctx, 280, 110, 5, 35, '#3e2731');
    A.rect(ctx, 281, 112, 3, 33, '#733e39');
    // Bare branches
    A.line(ctx, 280, 120, 270, 115, '#3e2731');
    A.line(ctx, 285, 125, 295, 120, '#3e2731');
    A.line(ctx, 282, 135, 275, 132, '#3e2731');

    // Layer 7: Heavy snowfall - the world is dying
    A.particles(ctx, 'snow', t, { count: 50, seed: 199 });

    // Layer 8: Cold wind streaks
    for (var ws = 0; ws < 15; ws++) {
      var wsx = (ws * 23 + t * 30) % 340 - 10;
      var wsy = 80 + (ws * 17 % 80);
      ctx.globalAlpha = 0.25;
      A.line(ctx, wsx, wsy, wsx + 10, wsy + 1, '#8b9bb4');
      ctx.globalAlpha = 1;
    }

    A.vignette(ctx, 1);
  });

})();
