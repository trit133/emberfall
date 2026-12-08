// Emberfall — Scenes Part 2: mine, desert, oasis, ruins, coast, ship, underwater, capital
// 320x180 native scenes. Read ART.md before editing. Only Art.RAMPS colours, Art.rng/noise.
(function(){
  var A = window.Art, R = A.RAMPS;

  // ---------- MINE: timber-braced tunnel, rails into darkness, lantern, ore glints ----------
  A.defineScene('mine', function(ctx, t){
    // Layer 1: deep darkness with faint depth
    A.gradient(ctx, 0, 0, 320, 180, ['#181425', '#262b44', '#181425']);

    // Layer 2: far tunnel darkness
    A.disc(ctx, 160, 130, 60, 80, '#181425');
    A.disc(ctx, 160, 130, 55, 75, '#262b44');

    // Layer 3: rock walls with texture
    for (var y = 0; y < 180; y += 4) {
      var leftW = 50 + Math.sin(y * 0.08) * 15;
      var rightW = 50 + Math.cos(y * 0.09) * 12;
      A.dither(ctx, 0, y, leftW, 4, '#3a4466', '#5a6988', 0.35);
      A.dither(ctx, 320 - rightW, y, rightW, 4, '#3a4466', '#5a6988', 0.35);
    }

    // Layer 4: timber supports (vertical posts)
    var posts = [40, 100, 160, 220, 280];
    posts.forEach(function(px){
      A.rect(ctx, px - 3, 20, 6, 140, '#3e2731');
      A.rect(ctx, px - 2, 20, 4, 140, '#733e39');
      A.rect(ctx, px - 1, 20, 2, 140, '#3e2731');
      // wood grain
      for (var gy = 25; gy < 155; gy += 12) A.px(ctx, px, gy, '#181425');
    });

    // Layer 5: horizontal beams (ceiling and mid-level)
    A.rect(ctx, 30, 25, 260, 5, '#3e2731');
    A.rect(ctx, 30, 26, 260, 3, '#733e39');
    A.rect(ctx, 30, 80, 260, 4, '#3e2731');
    A.rect(ctx, 30, 81, 260, 2, '#733e39');

    // Layer 6: rails curving into darkness
    for (var ry = 145; ry < 180; ry++) {
      var k = (ry - 145) / 35, cx = 160 + Math.sin(k * 1.8) * 20, half = 8 + k * 25;
      A.rect(ctx, cx - half, ry, half * 2, 1, '#3a4466');
      A.rect(ctx, cx - half + 2, ry, half * 2 - 4, 1, '#5a6988');
      // rail tracks
      A.rect(ctx, cx - half * 0.6, ry, 2, 1, '#8b9bb4');
      A.rect(ctx, cx + half * 0.6 - 2, ry, 2, 1, '#8b9bb4');
    }

    // Layer 7: mine cart on rails
    A.rect(ctx, 130, 135, 30, 15, '#3e2731');
    A.rect(ctx, 132, 137, 26, 11, '#733e39');
    A.rect(ctx, 134, 139, 22, 7, '#3e2731');
    // wheels
    A.disc(ctx, 138, 152, 4, 4, '#5a6988');
    A.disc(ctx, 138, 152, 3, 3, '#8b9bb4');
    A.disc(ctx, 152, 152, 4, 4, '#5a6988');
    A.disc(ctx, 152, 152, 3, 3, '#8b9bb4');

    // Layer 8: hanging lantern with glow
    var lanternX = 160, lanternY = 60;
    A.rect(ctx, lanternX - 1, lanternY - 15, 2, 15, '#5a6988');
    A.rect(ctx, lanternX - 3, lanternY, 6, 8, '#3e2731');
    A.rect(ctx, lanternX - 2, lanternY + 1, 4, 6, '#feae34');
    var flicker = Math.sin(t * 5) * 0.3 + 0.7;
    A.glow(ctx, lanternX, lanternY + 4, 35, '#feae34', flicker * 0.6);

    // Layer 9: ore veins with glints
    var glint = Math.sin(t * 3) * 0.4 + 0.6;
    ctx.globalAlpha = glint;
    A.rect(ctx, 60, 50, 3, 4, '#feae34');
    A.rect(ctx, 240, 60, 2, 3, '#feae34');
    A.rect(ctx, 80, 100, 3, 3, '#0099db');
    A.rect(ctx, 200, 110, 2, 4, '#0099db');
    ctx.globalAlpha = 1;

    // Layer 10: dust motes in lantern light
    A.particles(ctx, 'dust', t, { count: 18, seed: 83, color: '#ead4aa', x: 120, y: 40, w: 80, h: 100 });

    A.vignette(ctx, 1);
  });

  // ---------- DESERT: rolling dunes, heat haze, skull, huge sun, drifting sand ----------
  A.defineScene('desert', function(ctx, t){
    // Layer 1: hot sky gradient
    A.gradient(ctx, 0, 0, 320, 100, ['#d77643', '#e4a672', '#ead4aa']);

    // Layer 2: huge sun
    A.disc(ctx, 240, 45, 28, 28, '#feae34');
    A.disc(ctx, 240, 45, 25, 25, '#fee761');
    A.glow(ctx, 240, 45, 45, '#feae34', 0.5);

    // Layer 3: heat haze (dithered bands)
    for (var hy = 95; hy < 105; hy++) {
      var haze = Math.sin(t * 2 + hy * 0.3) * 0.3 + 0.4;
      ctx.globalAlpha = haze * 0.3;
      A.dither(ctx, 0, hy, 320, 1, '#ead4aa', '#ffffff', 0.5);
      ctx.globalAlpha = 1;
    }

    // Layer 4: far dunes
    A.ridge(ctx, { y: 100, amp: 15, seed: 89, scale: 0.025, color: '#b86f50', rim: '#d77643' });
    A.ridge(ctx, { y: 110, amp: 12, seed: 97, scale: 0.03, color: '#d77643', rim: '#e4a672' });

    // Layer 5: mid dunes
    A.ridge(ctx, { y: 125, amp: 18, seed: 101, scale: 0.035, color: '#e4a672', rim: '#ead4aa' });

    // Layer 6: foreground dunes
    A.gradient(ctx, 0, 140, 320, 40, ['#ead4aa', '#e4a672', '#d77643']);

    // Layer 7: bleached skull in foreground
    var skullX = 80, skullY = 155;
    A.disc(ctx, skullX, skullY, 8, 10, '#ead4aa');
    A.disc(ctx, skullX, skullY - 1, 7, 9, '#c0cbdc');
    A.disc(ctx, skullX, skullY - 2, 6, 8, '#ead4aa');
    // eye sockets
    A.disc(ctx, skullX - 3, skullY - 2, 2, 2, '#181425');
    A.disc(ctx, skullX + 3, skullY - 2, 2, 2, '#181425');
    // nose
    A.tri(ctx, skullX - 1, skullY + 2, skullX, skullY + 4, skullX + 1, skullY + 2, '#181425');
    // jaw
    A.rect(ctx, skullX - 5, skullY + 5, 10, 4, '#ead4aa');
    A.rect(ctx, skullX - 4, skullY + 6, 8, 2, '#c0cbdc');

    // Layer 8: bones scattered
    A.rect(ctx, 120, 160, 12, 2, '#ead4aa');
    A.disc(ctx, 120, 161, 2, 2, '#ead4aa');
    A.disc(ctx, 132, 161, 2, 2, '#ead4aa');
    A.rect(ctx, 200, 165, 10, 2, '#ead4aa');

    // Layer 9: drifting sand particles
    A.particles(ctx, 'dust', t, { count: 30, seed: 103, color: '#ead4aa' });

    A.vignette(ctx, 1);
  });

  // ---------- OASIS: palms, turquoise pool, shrine, fireflies at dusk ----------
  A.defineScene('oasis', function(ctx, t){
    // Layer 1: dusk sky
    A.gradient(ctx, 0, 0, 320, 100, ['#3a4466', '#68386c', '#b55088']);
    A.stars(ctx, 20, 107, t, 50);

    // Layer 2: far dunes
    A.ridge(ctx, { y: 95, amp: 12, seed: 109, scale: 0.025, color: '#733e39', rim: '#b86f50' });

    // Layer 3: mid-ground sand
    A.gradient(ctx, 0, 105, 320, 75, ['#b86f50', '#d77643', '#e4a672']);

    // Layer 4: irregular organic pool shape (merged ellipses)
    var poolX = 160, poolY = 130;
    // Sand bank around pool
    A.disc(ctx, poolX, poolY + 5, 75, 28, '#d77643');
    A.disc(ctx, poolX - 15, poolY + 8, 65, 25, '#e4a672');
    // Main pool - irregular shape with multiple overlapping ellipses
    A.disc(ctx, poolX, poolY, 60, 22, '#262b44');
    A.disc(ctx, poolX - 20, poolY + 2, 45, 18, '#124e89');
    A.disc(ctx, poolX + 15, poolY - 2, 40, 16, '#124e89');
    A.disc(ctx, poolX, poolY, 55, 20, '#0099db');
    // Water shimmer animation
    A.water(ctx, poolX - 50, poolY - 15, 100, 30, t);
    // Pool edge highlight
    for (var px = -50; px < 50; px += 4) {
      var edgeY = poolY - 18 + Math.abs(px) * 0.15;
      A.px(ctx, poolX + px, edgeY, '#2ce8f5');
    }

    // Layer 5: palm trees with reflections
    function drawPalm(x, baseY, h){
      // curved trunk
      for (var ty = 0; ty < h; ty++) {
        var curve = Math.sin(ty * 0.08) * 8;
        A.rect(ctx, x + curve, baseY - ty, 5, 1, '#733e39');
        A.rect(ctx, x + curve + 1, baseY - ty, 3, 1, '#b86f50');
      }
      // fronds (simple triangles)
      var topY = baseY - h;
      A.tri(ctx, x - 15, topY, x, topY - 12, x + 15, topY, '#265c42');
      A.tri(ctx, x - 12, topY + 5, x, topY - 8, x + 12, topY + 5, '#3e8948');
      A.tri(ctx, x - 18, topY + 3, x - 5, topY - 5, x + 5, topY + 3, '#265c42');
      A.tri(ctx, x - 5, topY + 3, x + 5, topY - 5, x + 18, topY + 3, '#3e8948');
    }
    drawPalm(60, 125, 50);
    drawPalm(260, 125, 55);
    // Palm reflections in water (faint, wavy)
    ctx.globalAlpha = 0.3;
    for (var ry = 0; ry < 20; ry++) {
      var waveOffset = Math.sin(t * 2 + ry * 0.3) * 2;
      A.rect(ctx, 55 + waveOffset, poolY + ry, 4, 1, '#265c42');
      A.rect(ctx, 255 + waveOffset, poolY + ry, 4, 1, '#265c42');
    }
    ctx.globalAlpha = 1;

    // Layer 6: reeds at pool edge
    for (var r = 0; r < 8; r++) {
      var reedX = poolX - 55 + r * 15;
      var reedY = poolY + 15;
      var sway = Math.sin(t * 1.5 + r * 0.7) * 2;
      A.line(ctx, reedX, reedY, reedX + sway, reedY - 12, '#265c42');
      A.px(ctx, reedX + sway, reedY - 12, '#3e8948');
    }

    // Layer 7: small shrine at pool edge
    var shrineX = 220, shrineY = 125;
    A.dither(ctx, shrineX - 10, shrineY, 20, 15, '#5a6988', '#8b9bb4', 0.4);
    A.rect(ctx, shrineX - 8, shrineY - 2, 16, 3, '#8b9bb4');
    A.rect(ctx, shrineX - 6, shrineY - 4, 12, 2, '#c0cbdc');
    // ember glow inside shrine
    var pulse = Math.sin(t * 1.5) * 0.2 + 0.4;
    A.glow(ctx, shrineX, shrineY + 8, 15, '#f77622', pulse);

    // Layer 8: foreground sand texture
    for (var sy = 145; sy < 180; sy += 6) {
      for (var sx = 0; sx < 320; sx += 8) {
        if ((sx + sy) % 16 === 0) A.px(ctx, sx, sy, '#d77643');
      }
    }

    // Layer 9: fireflies at dusk
    A.particles(ctx, 'fireflies', t, { count: 16, seed: 113, y: 90, h: 60 });

    A.vignette(ctx, 1);
  });

  // ---------- RUINS: half-buried temple, broken columns, glowing doorway, sand ----------
  A.defineScene('ruins', function(ctx, t){
    // Layer 1: overcast sky
    A.gradient(ctx, 0, 0, 320, 100, ['#5a6988', '#8b9bb4', '#c0cbdc']);

    // Layer 2: distant ridge
    A.ridge(ctx, { y: 95, amp: 15, seed: 127, scale: 0.02, color: '#3a4466', rim: '#5a6988' });

    // Layer 3: sandstone temple (half-buried)
    var templeX = 160, templeY = 100;
    // main structure
    A.dither(ctx, templeX - 50, templeY, 100, 60, '#b86f50', '#d77643', 0.4);
    A.rect(ctx, templeX - 50, templeY, 100, 3, '#d77643');
    A.rect(ctx, templeX - 48, templeY + 2, 96, 2, '#e4a672');
    // broken roof
    A.tri(ctx, templeX - 50, templeY, templeX - 20, templeY - 20, templeX + 10, templeY, '#8b9bb4');
    A.tri(ctx, templeX - 45, templeY + 2, templeX - 20, templeY - 15, templeX + 5, templeY + 2, '#c0cbdc');

    // Layer 4: Large half-buried carved face/statue head (left side)
    var statueX = 80, statueY = 110;
    // Head shape
    A.disc(ctx, statueX, statueY, 20, 25, '#b86f50');
    A.disc(ctx, statueX, statueY - 2, 18, 23, '#d77643');
    A.disc(ctx, statueX, statueY - 4, 16, 20, '#e4a672');
    // Eyes (carved, dark)
    A.disc(ctx, statueX - 7, statueY - 5, 4, 3, '#733e39');
    A.disc(ctx, statueX + 7, statueY - 5, 4, 3, '#733e39');
    A.rect(ctx, statueX - 8, statueY - 6, 3, 2, '#3e2731');
    A.rect(ctx, statueX + 6, statueY - 6, 3, 2, '#3e2731');
    // Nose
    A.tri(ctx, statueX - 2, statueY + 2, statueX, statueY + 6, statueX + 2, statueY + 2, '#b86f50');
    // Mouth (carved line)
    A.rect(ctx, statueX - 6, statueY + 10, 12, 2, '#733e39');
    // Hair/headdress details
    for (var h = 0; h < 8; h++) {
      var hx = statueX - 15 + h * 4;
      A.rect(ctx, hx, statueY - 22, 2, 8, '#b86f50');
    }
    // Sand drifts against statue (dithered)
    A.dither(ctx, statueX - 22, statueY + 15, 44, 15, '#d77643', '#e4a672', 0.5);

    // Layer 5: doorway with stronger ember glow
    var doorX = templeX, doorY = templeY + 20;
    A.rect(ctx, doorX - 12, doorY, 24, 35, '#181425');
    A.rect(ctx, doorX - 10, doorY + 2, 20, 31, '#3e2731');
    // Stronger ember light inside
    var glow = Math.sin(t * 2) * 0.4 + 0.6;
    A.glow(ctx, doorX, doorY + 18, 35, '#f77622', glow * 0.9);
    A.glow(ctx, doorX, doorY + 18, 20, '#feae34', glow * 0.7);
    A.rect(ctx, doorX - 8, doorY + 5, 16, 25, '#a22633');
    A.rect(ctx, doorX - 6, doorY + 8, 12, 20, '#e43b44');
    // Ember particles rising from doorway
    A.particles(ctx, 'embers', t, { count: 8, seed: 137, x: doorX - 10, y: doorY, w: 20, h: 30 });

    // Layer 6: broken columns framing the view
    var columns = [
      {x: 60, h: 45, broken: false},
      {x: 100, h: 30, broken: true},
      {x: 220, h: 35, broken: true},
      {x: 260, h: 50, broken: false}
    ];
    columns.forEach(function(col){
      A.rect(ctx, col.x - 4, 145 - col.h, 8, col.h, '#8b9bb4');
      A.rect(ctx, col.x - 3, 145 - col.h, 6, col.h, '#c0cbdc');
      if (!col.broken) {
        A.rect(ctx, col.x - 5, 145 - col.h - 2, 10, 3, '#8b9bb4');
        A.rect(ctx, col.x - 4, 145 - col.h - 1, 8, 2, '#c0cbdc');
      }
      // column base
      A.rect(ctx, col.x - 5, 145, 10, 3, '#5a6988');
      // Sand drifts against columns (dithered)
      A.dither(ctx, col.x - 8, 148, 16, 8, '#d77643', '#e4a672', 0.4);
    });

    // Layer 7: sand ground
    A.gradient(ctx, 0, 145, 320, 35, ['#d77643', '#e4a672', '#ead4aa']);

    // Layer 8: rubble
    var rubble = [[80, 150], [140, 155], [180, 152], [240, 148]];
    rubble.forEach(function(r){
      A.disc(ctx, r[0], r[1], 4, 3, '#8b9bb4');
      A.disc(ctx, r[0], r[1] - 1, 3, 2, '#c0cbdc');
    });

    // Layer 9: blowing sand
    A.particles(ctx, 'dust', t, { count: 25, seed: 131, color: '#ead4aa' });

    A.vignette(ctx, 1);
  });

  // ---------- COAST: night sea, lighthouse on cliffs, waves, wet rocks, moon ----------
  A.defineScene('coast', function(ctx, t){
    // Layer 1: night sky
    A.gradient(ctx, 0, 0, 320, 90, ['#181425', '#262b44', '#3a4466']);
    A.stars(ctx, 35, 137, t, 60);

    // Layer 2: moon
    A.disc(ctx, 260, 30, 12, 12, '#c0cbdc');
    A.disc(ctx, 263, 27, 10, 10, '#8b9bb4');
    A.glow(ctx, 260, 30, 28, '#8b9bb4', 0.4);

    // Layer 3: ocean with waves
    A.water(ctx, 0, 85, 320, 50, t);
    // wave crests
    for (var wx = 0; wx < 320; wx += 12) {
      var wy = 85 + Math.sin(t * 2 + wx * 0.08) * 3;
      A.rect(ctx, wx, wy, 8, 2, '#2ce8f5');
    }
    // foam line
    for (var fx = 0; fx < 320; fx += 6) {
      var fy = 132 + Math.sin(t * 3 + fx * 0.12) * 2;
      A.rect(ctx, fx, fy, 4, 1, '#c0cbdc');
    }

    // Layer 4: cliffs on left
    A.dither(ctx, 0, 70, 60, 80, '#3a4466', '#5a6988', 0.4);
    A.rect(ctx, 55, 70, 5, 80, '#262b44');

    // Layer 5: lighthouse on cliff
    var lhX = 30, lhY = 50;
    A.rect(ctx, lhX - 6, lhY, 12, 35, '#5a6988');
    A.rect(ctx, lhX - 5, lhY, 10, 35, '#8b9bb4');
    A.rect(ctx, lhX - 7, lhY - 2, 14, 4, '#5a6988');
    // lighthouse light
    var beam = Math.sin(t * 1.5) * 0.3 + 0.7;
    A.glow(ctx, lhX, lhY + 5, 20, '#feae34', beam * 0.8);
    A.rect(ctx, lhX - 3, lhY + 2, 6, 6, '#feae34');

    // Layer 6: wet rocks in foreground
    var rocks = [[100, 145, 15, 10], [180, 150, 12, 8], [240, 148, 18, 12]];
    rocks.forEach(function(r){
      A.disc(ctx, r[0], r[1], r[2], r[3], '#3a4466');
      A.disc(ctx, r[0], r[1] - 1, r[2] - 1, r[3] - 1, '#5a6988');
      A.disc(ctx, r[0] - 1, r[1] - 2, r[2] - 3, r[3] - 3, '#8b9bb4');
    });

    // Layer 7: wet sand/beach
    A.gradient(ctx, 0, 135, 320, 45, ['#5a6988', '#8b9bb4', '#c0cbdc']);

    // Layer 8: sea spray particles
    A.particles(ctx, 'dust', t, { count: 20, seed: 139, color: '#c0cbdc' });

    A.vignette(ctx, 1);
  });

  // ---------- SHIP: deck at sea at night, mast, rigging, lantern, rolling waves, stormy sky ----------
  A.defineScene('ship', function(ctx, t){
    // Layer 1: stormy sky
    A.gradient(ctx, 0, 0, 320, 80, ['#181425', '#262b44', '#3a4466']);

    // Layer 2: rolling ocean waves
    A.water(ctx, 0, 75, 320, 105, t);
    // large wave crests
    for (var wx = 0; wx < 320; wx += 20) {
      var wy = 75 + Math.sin(t * 2.5 + wx * 0.06) * 5;
      A.rect(ctx, wx, wy, 12, 3, '#2ce8f5');
    }

    // Layer 3: ship hull
    var hullY = 90 + Math.sin(t * 1.8) * 2;
    A.rect(ctx, 80, hullY, 160, 25, '#3e2731');
    A.rect(ctx, 85, hullY + 3, 150, 19, '#733e39');
    A.rect(ctx, 90, hullY + 6, 140, 13, '#3e2731');

    // Layer 4: deck
    A.rect(ctx, 85, hullY - 2, 150, 4, '#b86f50');
    A.rect(ctx, 87, hullY - 1, 146, 2, '#e4a672');

    // Layer 5: mast
    var mastX = 160;
    A.rect(ctx, mastX - 2, hullY - 60, 4, 60, '#733e39');
    A.rect(ctx, mastX - 1, hullY - 60, 2, 60, '#b86f50');

    // Layer 6: rigging lines
    A.line(ctx, mastX, hullY - 55, 100, hullY + 5, '#5a6988');
    A.line(ctx, mastX, hullY - 55, 220, hullY + 5, '#5a6988');
    A.line(ctx, mastX, hullY - 40, 110, hullY, '#5a6988');
    A.line(ctx, mastX, hullY - 40, 210, hullY, '#5a6988');

    // Layer 7: lantern on mast
    var lanternY = hullY - 30;
    A.rect(ctx, mastX - 2, lanternY, 4, 6, '#3e2731');
    A.rect(ctx, mastX - 1, lanternY + 1, 2, 4, '#feae34');
    var flicker = Math.sin(t * 6) * 0.3 + 0.7;
    A.glow(ctx, mastX, lanternY + 3, 25, '#feae34', flicker * 0.7);

    // Layer 8: rain
    A.particles(ctx, 'rain', t, { count: 40, seed: 149 });

    // Layer 9: lightning flash (occasional)
    var flash = Math.sin(t * 8) > 0.97;
    if (flash) {
      ctx.globalAlpha = 0.2;
      A.rect(ctx, 0, 0, 320, 180, '#ffffff');
      ctx.globalAlpha = 1;
    }

    A.vignette(ctx, 1);
  });

  // ---------- UNDERWATER: deep blue, light shafts, kelp, sunken ruin, bubbles ----------
  A.defineScene('underwater', function(ctx, t){
    // Layer 1: deep blue gradient
    A.gradient(ctx, 0, 0, 320, 180, ['#0099db', '#124e89', '#262b44']);

    // Layer 2: light shafts from above
    for (var sx = 40; sx < 300; sx += 80) {
      ctx.globalAlpha = 0.15;
      A.rect(ctx, sx, 0, 12, 180, '#2ce8f5');
      ctx.globalAlpha = 1;
    }

    // Layer 3: sandy bottom
    A.gradient(ctx, 0, 150, 320, 30, ['#b86f50', '#d77643', '#e4a672']);

    // Layer 4: sunken ruin (columns and broken walls)
    var ruinX = 160, ruinY = 130;
    // broken column left
    A.rect(ctx, ruinX - 40, ruinY, 8, 25, '#8b9bb4');
    A.rect(ctx, ruinX - 39, ruinY, 6, 25, '#c0cbdc');
    // broken column right
    A.rect(ctx, ruinX + 32, ruinY + 5, 8, 20, '#8b9bb4');
    A.rect(ctx, ruinX + 33, ruinY + 5, 6, 20, '#c0cbdc');
    // fallen column
    A.rect(ctx, ruinX - 10, ruinY + 18, 25, 7, '#5a6988');
    A.rect(ctx, ruinX - 8, ruinY + 19, 21, 5, '#8b9bb4');

    // Layer 5: kelp swaying
    for (var k = 0; k < 8; k++) {
      var kx = 30 + k * 40, kbase = 150;
      for (var ky = 0; ky < 40; ky++) {
        var sway = Math.sin(t * 1.5 + ky * 0.1 + k) * 4;
        A.rect(ctx, kx + sway, kbase - ky, 3, 1, '#265c42');
        A.rect(ctx, kx + sway + 1, kbase - ky, 1, 1, '#3e8948');
      }
    }

    // Layer 6: bubbles rising
    A.particles(ctx, 'bubbles', t, { count: 20, seed: 151 });

    // Layer 7: distant fish silhouettes
    for (var f = 0; f < 5; f++) {
      var fx = (50 + f * 60 + t * 20) % 340 - 10;
      var fy = 60 + (f * 23) % 60;
      A.tri(ctx, fx, fy, fx + 8, fy + 3, fx, fy + 6, '#3a4466');
    }

    A.vignette(ctx, 1);
  });

  // ---------- CAPITAL: shattered city, frozen spires, cold violet sky, palace glow, snow/embers ----------
  A.defineScene('capital', function(ctx, t){
    // Layer 1: cold violet sky
    A.gradient(ctx, 0, 0, 320, 100, ['#181425', '#3e2731', '#68386c']);

    // Layer 2: FAR buildings (lighter violet, distant silhouettes)
    var farBuildings = [
      {x: 30, w: 20, h: 40, spire: true},
      {x: 65, w: 25, h: 55, spire: false},
      {x: 100, w: 22, h: 48, spire: true},
      {x: 195, w: 24, h: 52, spire: false},
      {x: 235, w: 28, h: 45, spire: true},
      {x: 280, w: 20, h: 38, spire: false}
    ];
    farBuildings.forEach(function(b){
      A.rect(ctx, b.x, 100 - b.h, b.w, b.h, '#3a4466');
      A.rect(ctx, b.x + 2, 100 - b.h + 2, b.w - 4, b.h - 4, '#5a6988');
      if (b.spire) {
        A.tri(ctx, b.x + b.w/2 - 6, 100 - b.h, b.x + b.w/2, 100 - b.h - 15, b.x + b.w/2 + 6, 100 - b.h, '#3a4466');
        A.tri(ctx, b.x + b.w/2 - 4, 100 - b.h, b.x + b.w/2, 100 - b.h - 12, b.x + b.w/2 + 4, 100 - b.h, '#5a6988');
      }
    });

    // Layer 3: MID buildings with character (broken tops, jagged edges)
    var midBuildings = [
      {x: 45, w: 28, h: 60, broken: true},
      {x: 85, w: 32, h: 68, broken: false},
      {x: 210, w: 30, h: 62, broken: true},
      {x: 255, w: 35, h: 72, broken: false}
    ];
    midBuildings.forEach(function(b){
      A.rect(ctx, b.x, 100 - b.h, b.w, b.h, '#262b44');
      A.rect(ctx, b.x + 2, 100 - b.h + 2, b.w - 4, b.h - 4, '#3a4466');
      if (b.broken) {
        // Jagged broken top
        for (var bx = 0; bx < b.w; bx += 4) {
          var jagH = 5 + Math.sin(bx * 0.5) * 8;
          A.rect(ctx, b.x + bx, 100 - b.h - jagH, 3, jagH, '#262b44');
        }
      } else {
        // Pointed spire top
        A.tri(ctx, b.x + b.w/2 - 8, 100 - b.h, b.x + b.w/2, 100 - b.h - 18, b.x + b.w/2 + 8, 100 - b.h, '#262b44');
        A.tri(ctx, b.x + b.w/2 - 6, 100 - b.h, b.x + b.w/2, 100 - b.h - 15, b.x + b.w/2 + 6, 100 - b.h, '#3a4466');
      }
      // Arched windows
      for (var wy = 0; wy < 2; wy++) {
        for (var wx = 0; wx < 2; wx++) {
          var winX = b.x + 6 + wx * 12, winY = 100 - b.h + 15 + wy * 18;
          A.rect(ctx, winX, winY, 5, 8, '#181425');
          A.rect(ctx, winX + 1, winY + 1, 3, 6, '#68386c');
        }
      }
    });

    // Layer 4: Palace with huge cracked dome in center
    var palaceX = 160, palaceY = 70;
    // Palace base
    A.rect(ctx, palaceX - 35, palaceY + 20, 70, 30, '#262b44');
    A.rect(ctx, palaceX - 33, palaceY + 22, 66, 26, '#3a4466');
    // Huge dome
    A.disc(ctx, palaceX, palaceY + 10, 30, 25, '#3a4466');
    A.disc(ctx, palaceX, palaceY + 12, 28, 23, '#5a6988');
    // Cracks in dome
    A.line(ctx, palaceX - 10, palaceY, palaceX - 5, palaceY + 15, '#181425');
    A.line(ctx, palaceX - 5, palaceY + 15, palaceX + 8, palaceY + 25, '#181425');
    A.line(ctx, palaceX + 15, palaceY + 5, palaceX + 10, palaceY + 20, '#181425');
    // Palace windows (arched)
    for (var wy = 0; wy < 2; wy++) {
      for (var wx = 0; wx < 5; wx++) {
        var winX = palaceX - 24 + wx * 12, winY = palaceY + 28 + wy * 12;
        A.rect(ctx, winX, winY, 6, 8, '#181425');
        A.rect(ctx, winX + 1, winY + 1, 4, 6, '#feae34');
        A.glow(ctx, winX + 3, winY + 4, 8, '#f77622', 0.4);
      }
    }
    // Ominous violet/ember glow from palace
    var pulse = Math.sin(t * 1.2) * 0.3 + 0.7;
    A.glow(ctx, palaceX, palaceY + 25, 50, '#f77622', pulse * 0.9);
    A.glow(ctx, palaceX, palaceY + 25, 35, '#feae34', pulse * 0.6);

    // Layer 5: NEAR buildings (darker, foreground)
    var nearBuildings = [
      {x: 10, w: 25, h: 50},
      {x: 285, w: 28, h: 55}
    ];
    nearBuildings.forEach(function(b){
      A.rect(ctx, b.x, 100 - b.h, b.w, b.h, '#181425');
      A.rect(ctx, b.x + 2, 100 - b.h + 2, b.w - 4, b.h - 4, '#262b44');
      // Frost/ice spikes on top
      for (var sx = 0; sx < b.w; sx += 8) {
        var spikeH = 8 + Math.sin(sx * 0.7) * 5;
        A.tri(ctx, b.x + sx, 100 - b.h, b.x + sx + 3, 100 - b.h - spikeH, b.x + sx + 6, 100 - b.h, '#5a6988');
        A.tri(ctx, b.x + sx + 1, 100 - b.h, b.x + sx + 3, 100 - b.h - spikeH + 3, b.x + sx + 5, 100 - b.h, '#8b9bb4');
      }
    });

    // Layer 6: foreground ground (snow and rubble)
    A.gradient(ctx, 0, 120, 320, 60, ['#3a4466', '#5a6988', '#8b9bb4']);

    // Layer 7: rubble and debris
    var debris = [[60, 140], [120, 145], [200, 142], [260, 138]];
    debris.forEach(function(d){
      A.disc(ctx, d[0], d[1], 6, 4, '#3a4466');
      A.disc(ctx, d[0], d[1] - 1, 5, 3, '#5a6988');
    });

    // Layer 8: snow and embers mixing
    A.particles(ctx, 'snow', t, { count: 35, seed: 157 });
    A.particles(ctx, 'embers', t, { count: 20, seed: 163 });

    A.vignette(ctx, 1);
  });

})();
