// Emberfall — Scenes Part 1: village, tavern, crossroads, forest, deepforest, swamp, cave, mountains
(function(){
  var A = window.Art;
  var P = A.PAL;

  // --- VILLAGE ---
  A.scenes.village = function(ctx, t) {
    // sky gradient
    for (var y = 0; y < 90; y++) {
      var r = 20 + y * 0.3, g = 15 + y * 0.2, b = 40 + y * 0.5;
      ctx.fillStyle = 'rgb('+Math.round(r)+','+Math.round(g)+','+Math.round(b)+')';
      ctx.fillRect(0, y, 160, 1);
    }
    // snow ground
    ctx.fillStyle = '#C2C3C7';
    ctx.fillRect(0, 60, 160, 30);
    ctx.fillStyle = '#FFF1E8';
    ctx.fillRect(0, 60, 160, 3);
    // houses
    drawHouse(ctx, 10, 35, 25, 25);
    drawHouse(ctx, 50, 30, 30, 30);
    drawHouse(ctx, 120, 38, 22, 22);
    // empty pedestal (scorched ring)
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(85, 55, 12, 8);
    ctx.fillStyle = '#FF004D';
    // flickering ember glow
    var flicker = Math.sin(t * 5) * 0.3 + 0.5;
    ctx.globalAlpha = flicker;
    ctx.fillStyle = '#FFA300';
    ctx.fillRect(87, 53, 8, 3);
    ctx.globalAlpha = 1;
    // snowflakes
    for (var i = 0; i < 15; i++) {
      var sx = ((i * 41 + Math.floor(t * 20)) % 160);
      var sy = ((i * 29 + Math.floor(t * 15)) % 90);
      ctx.fillStyle = '#FFF1E8';
      ctx.fillRect(sx, sy, 1, 1);
    }
  };

  function drawHouse(ctx, x, y, w, h) {
    // walls
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(x, y, w, h);
    // roof
    ctx.fillStyle = '#7E2553';
    A.tri(ctx, x-2, y, x+w/2, y-10, x+w+2, y, '#7E2553');
    // snow on roof
    A.tri(ctx, x, y, x+w/2, y-8, x+w, y, '#C2C3C7');
    // door
    ctx.fillStyle = '#1D2B53';
    ctx.fillRect(x + w/2 - 3, y + h - 10, 6, 10);
    // window with warm glow
    ctx.fillStyle = '#FFA300';
    ctx.fillRect(x + 3, y + 5, 4, 4);
  }

  // --- TAVERN ---
  A.scenes.tavern = function(ctx, t) {
    // dark interior
    ctx.fillStyle = '#1a1028';
    ctx.fillRect(0, 0, 160, 90);
    // wooden walls
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(0, 0, 160, 15);
    ctx.fillRect(0, 0, 8, 90);
    ctx.fillRect(152, 0, 8, 90);
    // floor
    ctx.fillStyle = '#6b5a3a';
    ctx.fillRect(0, 70, 160, 20);
    // fireplace
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(60, 30, 40, 40);
    ctx.fillStyle = '#1D2B53';
    ctx.fillRect(65, 40, 30, 25);
    // fire animation
    var fh = 8 + Math.sin(t * 8) * 3;
    ctx.fillStyle = '#FF004D';
    ctx.fillRect(70, 60 - fh, 20, fh);
    ctx.fillStyle = '#FFA300';
    ctx.fillRect(73, 60 - fh + 2, 14, fh - 3);
    ctx.fillStyle = '#FFEC27';
    ctx.fillRect(76, 60 - fh + 4, 8, fh - 5);
    // tables
    ctx.fillStyle = '#8b7a5a';
    ctx.fillRect(15, 55, 20, 3);
    ctx.fillRect(15, 58, 3, 12);
    ctx.fillRect(32, 58, 3, 12);
    ctx.fillRect(120, 50, 25, 3);
    ctx.fillRect(120, 53, 3, 17);
    ctx.fillRect(142, 53, 3, 17);
    // bar
    ctx.fillStyle = '#6b5a3a';
    ctx.fillRect(100, 35, 50, 5);
    // sign
    ctx.fillStyle = '#f4a83d';
    ctx.fillRect(20, 20, 50, 8);
    ctx.fillStyle = '#1a1028';
    ctx.fillRect(22, 22, 46, 4);
  };

  // --- CROSSROADS ---
  A.scenes.crossroads = function(ctx, t) {
    // sky
    for (var y = 0; y < 50; y++) {
      ctx.fillStyle = 'rgb('+(30+y)+','+(20+y)+','+(50+y)+')';
      ctx.fillRect(0, y, 160, 1);
    }
    // ground - dirt paths
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(0, 50, 160, 40);
    // paths (cross pattern)
    ctx.fillStyle = '#8b7a5a';
    ctx.fillRect(70, 50, 20, 40); // vertical
    ctx.fillRect(0, 62, 160, 12); // horizontal
    // signpost
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(78, 35, 4, 25);
    ctx.fillStyle = '#6b5a3a';
    ctx.fillRect(72, 35, 16, 4);
    ctx.fillRect(82, 40, 12, 3);
    // distant mountains
    A.tri(ctx, 0, 50, 30, 25, 60, 50, '#5F574F');
    A.tri(ctx, 100, 50, 140, 20, 160, 50, '#5F574F');
    // snow caps
    A.tri(ctx, 20, 30, 30, 25, 40, 30, '#C2C3C7');
    A.tri(ctx, 130, 25, 140, 20, 150, 25, '#C2C3C7');
    // snow particles
    for (var i = 0; i < 10; i++) {
      var sx = ((i * 37 + Math.floor(t * 12)) % 160);
      var sy = ((i * 23 + Math.floor(t * 8)) % 50);
      ctx.fillStyle = '#FFF1E8';
      ctx.fillRect(sx, sy, 1, 1);
    }
  };

  // --- FOREST ---
  A.scenes.forest = function(ctx, t) {
    // dark green canopy
    ctx.fillStyle = '#008751';
    ctx.fillRect(0, 0, 160, 90);
    // darker layers
    ctx.fillStyle = '#1D2B53';
    ctx.globalAlpha = 0.3;
    ctx.fillRect(0, 0, 160, 90);
    ctx.globalAlpha = 1;
    // tree trunks
    var trees = [10, 30, 55, 80, 105, 130, 150];
    for (var i = 0; i < trees.length; i++) {
      var tx = trees[i];
      ctx.fillStyle = '#4a3b2a';
      ctx.fillRect(tx, 20, 5, 70);
      // canopy
      ctx.fillStyle = '#008751';
      A.tri(ctx, tx-8, 30, tx+2, 5, tx+12, 30, '#008751');
      A.tri(ctx, tx-6, 20, tx+2, 0, tx+10, 20, '#00E436');
    }
    // forest floor
    ctx.fillStyle = '#1a1028';
    ctx.fillRect(0, 75, 160, 15);
    // leaves/particles drifting
    for (var i = 0; i < 8; i++) {
      var lx = ((i * 43 + Math.floor(t * 10)) % 160);
      var ly = ((i * 31 + Math.floor(t * 7)) % 70) + 5;
      ctx.fillStyle = '#00E436';
      ctx.fillRect(lx, ly, 2, 1);
    }
    // light beams
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = '#FFEC27';
    ctx.fillRect(40, 0, 3, 90);
    ctx.fillRect(100, 0, 2, 90);
    ctx.globalAlpha = 1;
  };

  // --- DEEPFOREST (blightwood) ---
  A.scenes.deepforest = function(ctx, t) {
    // very dark, pale trees
    ctx.fillStyle = '#0d0f1a';
    ctx.fillRect(0, 0, 160, 90);
    // pale trees with frost veins
    var trees = [15, 40, 65, 90, 115, 140];
    for (var i = 0; i < trees.length; i++) {
      var tx = trees[i];
      // pale trunk
      ctx.fillStyle = '#C2C3C7';
      ctx.fillRect(tx, 10, 6, 80);
      // frost veins (animated pulse)
      var pulse = Math.sin(t * 2 + i) * 0.3 + 0.5;
      ctx.globalAlpha = pulse;
      ctx.fillStyle = '#29ADFF';
      ctx.fillRect(tx+2, 15, 2, 70);
      ctx.fillRect(tx+1, 30, 1, 20);
      ctx.fillRect(tx+4, 50, 1, 15);
      ctx.globalAlpha = 1;
      // dead canopy
      ctx.fillStyle = '#5F574F';
      A.tri(ctx, tx-5, 20, tx+3, 2, tx+11, 20, '#5F574F');
    }
    // ground - dead leaves
    ctx.fillStyle = '#1a1028';
    ctx.fillRect(0, 78, 160, 12);
    // eerie particles
    for (var i = 0; i < 6; i++) {
      var px = ((i * 47 + Math.floor(t * 5)) % 160);
      var py = ((i * 37 + Math.floor(t * 3)) % 70);
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = '#83769C';
      ctx.fillRect(px, py, 1, 1);
      ctx.globalAlpha = 1;
    }
  };

  // --- SWAMP ---
  A.scenes.swamp = function(ctx, t) {
    // murky sky
    ctx.fillStyle = '#1D2B53';
    ctx.fillRect(0, 0, 160, 40);
    // sickly green water
    ctx.fillStyle = '#008751';
    ctx.fillRect(0, 40, 160, 50);
    // water shimmer animation
    for (var x = 0; x < 160; x += 4) {
      var shimmer = Math.sin(t * 3 + x * 0.1) * 2;
      ctx.fillStyle = '#00E436';
      ctx.globalAlpha = 0.3;
      ctx.fillRect(x, 45 + shimmer, 3, 1);
      ctx.globalAlpha = 1;
    }
    // dead trees
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(20, 15, 4, 40);
    ctx.fillRect(18, 15, 2, 15);
    ctx.fillRect(24, 20, 3, 10);
    ctx.fillRect(100, 10, 5, 45);
    ctx.fillRect(98, 12, 2, 12);
    ctx.fillRect(105, 15, 3, 8);
    // lily pads
    ctx.fillStyle = '#008751';
    ctx.fillRect(50, 55, 6, 3);
    ctx.fillRect(70, 60, 5, 3);
    ctx.fillRect(130, 52, 7, 3);
    // bubbles
    for (var i = 0; i < 5; i++) {
      var bx = ((i * 53 + Math.floor(t * 8)) % 140) + 10;
      var by = 70 - ((i * 17 + Math.floor(t * 12)) % 30);
      ctx.fillStyle = '#83769C';
      ctx.fillRect(bx, by, 2, 2);
    }
    // fog layer
    ctx.globalAlpha = 0.15;
    ctx.fillStyle = '#83769C';
    ctx.fillRect(0, 35, 160, 15);
    ctx.globalAlpha = 1;
  };

  // --- CAVE ---
  A.scenes.cave = function(ctx, t) {
    // dark background
    ctx.fillStyle = '#0d0f1a';
    ctx.fillRect(0, 0, 160, 90);
    // cave walls (irregular top)
    ctx.fillStyle = '#5F574F';
    for (var x = 0; x < 160; x += 4) {
      var h = 10 + Math.sin(x * 0.15) * 5 + Math.cos(x * 0.08) * 3;
      ctx.fillRect(x, 0, 4, h);
    }
    // cave floor
    ctx.fillStyle = '#5F574F';
    for (var x = 0; x < 160; x += 4) {
      var h = 80 + Math.sin(x * 0.12) * 4;
      ctx.fillRect(x, h, 4, 90 - h);
    }
    // stalactites
    ctx.fillStyle = '#C2C3C7';
    ctx.fillRect(30, 12, 2, 10);
    ctx.fillRect(70, 8, 2, 14);
    ctx.fillRect(110, 14, 2, 8);
    ctx.fillRect(140, 10, 2, 12);
    // crystal glow
    var glow = Math.sin(t * 2) * 0.3 + 0.5;
    ctx.globalAlpha = glow;
    ctx.fillStyle = '#29ADFF';
    ctx.fillRect(45, 72, 3, 5);
    ctx.fillRect(120, 75, 4, 4);
    ctx.globalAlpha = 1;
    // torch on wall
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(80, 25, 2, 8);
    var flicker = Math.sin(t * 10) * 2;
    ctx.fillStyle = '#FFA300';
    ctx.fillRect(79, 22 + flicker, 4, 4);
    ctx.fillStyle = '#FFEC27';
    ctx.fillRect(80, 23 + flicker, 2, 2);
  };

  // --- MOUNTAINS ---
  A.scenes.mountains = function(ctx, t) {
    // grey sky
    ctx.fillStyle = '#83769C';
    ctx.fillRect(0, 0, 160, 90);
    // mountain layers
    A.tri(ctx, -20, 90, 40, 15, 100, 90, '#5F574F');
    A.tri(ctx, 60, 90, 120, 5, 180, 90, '#5F574F');
    A.tri(ctx, 100, 90, 150, 25, 200, 90, '#5F574F');
    // snow caps
    A.tri(ctx, 30, 25, 40, 15, 50, 25, '#FFF1E8');
    A.tri(ctx, 110, 15, 120, 5, 130, 15, '#FFF1E8');
    A.tri(ctx, 142, 32, 150, 25, 158, 32, '#FFF1E8');
    // foreground rocky ground
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(0, 70, 160, 20);
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(20, 68, 8, 4);
    ctx.fillRect(80, 66, 12, 6);
    ctx.fillRect(130, 69, 6, 3);
    // wind particles
    for (var i = 0; i < 12; i++) {
      var wx = ((i * 31 + Math.floor(t * 25)) % 180) - 10;
      var wy = ((i * 19 + Math.floor(t * 5)) % 60) + 5;
      ctx.fillStyle = '#FFF1E8';
      ctx.fillRect(wx, wy, 2, 1);
    }
  };
})();