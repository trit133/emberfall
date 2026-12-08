// Emberfall — Scenes Part 2: mine, desert, oasis, ruins, coast, ship, underwater, capital
(function(){
  var A = window.Art;

  // --- MINE ---
  A.scenes.mine = function(ctx, t) {
    ctx.fillStyle = '#0d0f1a';
    ctx.fillRect(0, 0, 160, 90);
    // wooden supports
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(20, 15, 4, 60);
    ctx.fillRect(60, 10, 4, 65);
    ctx.fillRect(100, 12, 4, 63);
    ctx.fillRect(140, 15, 4, 60);
    // cross beams
    ctx.fillRect(20, 15, 124, 4);
    ctx.fillRect(20, 50, 124, 3);
    // rails
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(0, 78, 160, 2);
    ctx.fillRect(0, 83, 160, 2);
    // ore veins (glinting)
    var glint = Math.sin(t * 4) * 0.4 + 0.6;
    ctx.globalAlpha = glint;
    ctx.fillStyle = '#f4a83d';
    ctx.fillRect(35, 30, 3, 3);
    ctx.fillRect(80, 25, 2, 4);
    ctx.fillRect(125, 35, 3, 2);
    ctx.fillStyle = '#29ADFF';
    ctx.fillRect(50, 55, 2, 3);
    ctx.fillRect(110, 60, 3, 2);
    ctx.globalAlpha = 1;
    // cart
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(65, 72, 20, 8);
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(67, 80, 4, 4);
    ctx.fillRect(79, 80, 4, 4);
    // lantern light
    var lflicker = Math.sin(t * 6) * 0.2 + 0.6;
    ctx.globalAlpha = lflicker * 0.3;
    ctx.fillStyle = '#FFEC27';
    ctx.fillRect(55, 20, 50, 50);
    ctx.globalAlpha = 1;
  };

  // --- DESERT ---
  A.scenes.desert = function(ctx, t) {
    // hot sky
    for (var y = 0; y < 45; y++) {
      var r = 200 + y * 0.5, g = 150 + y * 0.3, b = 50;
      ctx.fillStyle = 'rgb('+Math.round(r)+','+Math.round(g)+','+Math.min(255,Math.round(b+y))+')';
      ctx.fillRect(0, y, 160, 1);
    }
    // sand dunes
    ctx.fillStyle = '#f4a83d';
    ctx.fillRect(0, 45, 160, 45);
    // dune shapes
    A.tri(ctx, 0, 55, 40, 40, 80, 55, '#FFA300');
    A.tri(ctx, 60, 50, 110, 38, 160, 50, '#f4a83d');
    A.tri(ctx, 100, 55, 140, 42, 180, 55, '#FFA300');
    // sun
    ctx.fillStyle = '#FFEC27';
    ctx.fillRect(130, 8, 12, 12);
    ctx.fillStyle = '#FFA300';
    ctx.fillRect(132, 10, 8, 8);
    // heat shimmer
    for (var x = 0; x < 160; x += 6) {
      var shim = Math.sin(t * 4 + x * 0.2) * 1.5;
      ctx.globalAlpha = 0.15;
      ctx.fillStyle = '#FFF1E8';
      ctx.fillRect(x, 44 + shim, 4, 1);
      ctx.globalAlpha = 1;
    }
    // sand particles
    for (var i = 0; i < 8; i++) {
      var sx = ((i * 43 + Math.floor(t * 15)) % 160);
      var sy = 50 + ((i * 17) % 30);
      ctx.fillStyle = '#FFCCAA';
      ctx.fillRect(sx, sy, 1, 1);
    }
  };

  // --- OASIS ---
  A.scenes.oasis = function(ctx, t) {
    // sky
    ctx.fillStyle = '#29ADFF';
    ctx.fillRect(0, 0, 160, 40);
    // sand
    ctx.fillStyle = '#f4a83d';
    ctx.fillRect(0, 40, 160, 50);
    // water pool
    ctx.fillStyle = '#29ADFF';
    ctx.fillRect(50, 50, 60, 25);
    ctx.fillStyle = '#1D2B53';
    ctx.fillRect(55, 55, 50, 15);
    // water shimmer
    for (var x = 55; x < 105; x += 5) {
      var shim = Math.sin(t * 3 + x * 0.3) * 1;
      ctx.fillStyle = '#FFF1E8';
      ctx.globalAlpha = 0.4;
      ctx.fillRect(x, 58 + shim, 3, 1);
      ctx.globalAlpha = 1;
    }
    // palm trees
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(40, 20, 4, 30);
    ctx.fillRect(115, 25, 4, 25);
    // palm fronds
    ctx.fillStyle = '#008751';
    A.tri(ctx, 30, 20, 42, 8, 54, 20, '#008751');
    A.tri(ctx, 105, 25, 117, 12, 129, 25, '#008751');
    // cactus
    ctx.fillStyle = '#008751';
    ctx.fillRect(140, 35, 3, 15);
    ctx.fillRect(137, 40, 3, 2);
    ctx.fillRect(143, 38, 3, 2);
  };

  // --- RUINS ---
  A.scenes.ruins = function(ctx, t) {
    // overcast sky
    ctx.fillStyle = '#83769C';
    ctx.fillRect(0, 0, 160, 90);
    // ground
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(0, 60, 160, 30);
    // broken columns
    ctx.fillStyle = '#C2C3C7';
    ctx.fillRect(20, 30, 8, 30);
    ctx.fillRect(18, 28, 12, 4);
    ctx.fillRect(50, 40, 6, 20);
    ctx.fillRect(90, 25, 8, 35);
    ctx.fillRect(88, 23, 12, 4);
    ctx.fillRect(130, 35, 7, 25);
    // rubble
    ctx.fillStyle = '#83769C';
    ctx.fillRect(30, 58, 5, 3);
    ctx.fillRect(60, 57, 4, 4);
    ctx.fillRect(100, 59, 6, 2);
    ctx.fillRect(125, 56, 3, 5);
    // vines
    ctx.fillStyle = '#008751';
    ctx.fillRect(22, 30, 1, 20);
    ctx.fillRect(92, 25, 1, 25);
    ctx.fillRect(23, 35, 3, 1);
    ctx.fillRect(91, 40, 2, 1);
    // dust particles
    for (var i = 0; i < 6; i++) {
      var dx = ((i * 47 + Math.floor(t * 6)) % 160);
      var dy = ((i * 29 + Math.floor(t * 4)) % 50) + 10;
      ctx.globalAlpha = 0.4;
      ctx.fillStyle = '#C2C3C7';
      ctx.fillRect(dx, dy, 1, 1);
      ctx.globalAlpha = 1;
    }
  };

  // --- COAST ---
  A.scenes.coast = function(ctx, t) {
    // sky
    ctx.fillStyle = '#29ADFF';
    ctx.fillRect(0, 0, 160, 35);
    // ocean
    ctx.fillStyle = '#1D2B53';
    ctx.fillRect(0, 35, 160, 30);
    // waves
    for (var x = 0; x < 160; x += 8) {
      var wy = 35 + Math.sin(t * 2 + x * 0.15) * 2;
      ctx.fillStyle = '#29ADFF';
      ctx.fillRect(x, wy, 6, 2);
    }
    // foam line
    for (var x = 0; x < 160; x += 3) {
      var fy = 55 + Math.sin(t * 3 + x * 0.2) * 1.5;
      ctx.fillStyle = '#FFF1E8';
      ctx.fillRect(x, fy, 2, 1);
    }
    // beach/sand
    ctx.fillStyle = '#FFCCAA';
    ctx.fillRect(0, 58, 160, 32);
    // rocks
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(20, 55, 10, 6);
    ctx.fillRect(100, 53, 12, 8);
    ctx.fillRect(140, 56, 8, 5);
    // cliff edge
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(0, 30, 15, 30);
    ctx.fillRect(15, 35, 5, 25);
  };

  // --- SHIP ---
  A.scenes.ship = function(ctx, t) {
    // stormy sky
    ctx.fillStyle = '#1D2B53';
    ctx.fillRect(0, 0, 160, 90);
    // dark ocean
    ctx.fillStyle = '#0d0f1a';
    ctx.fillRect(0, 50, 160, 40);
    // big waves
    for (var x = 0; x < 160; x += 6) {
      var wy = 50 + Math.sin(t * 2.5 + x * 0.12) * 4;
      ctx.fillStyle = '#1D2B53';
      ctx.fillRect(x, wy, 5, 3);
    }
    // ship hull
    var bob = Math.sin(t * 2) * 2;
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(50, 40 + bob, 60, 15);
    ctx.fillStyle = '#6b5a3a';
    ctx.fillRect(55, 35 + bob, 50, 8);
    // mast
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(78, 10 + bob, 4, 30);
    // sail
    ctx.fillStyle = '#C2C3C7';
    ctx.fillRect(82, 12 + bob, 20, 22);
    // lightning flash
    if (Math.sin(t * 7) > 0.95) {
      ctx.globalAlpha = 0.3;
      ctx.fillStyle = '#FFF1E8';
      ctx.fillRect(0, 0, 160, 90);
      ctx.globalAlpha = 1;
    }
  };

  // --- UNDERWATER ---
  A.scenes.underwater = function(ctx, t) {
    // deep blue gradient
    for (var y = 0; y < 90; y++) {
      var b = 80 - y * 0.5;
      ctx.fillStyle = 'rgb(0,'+Math.round(b*0.3)+','+Math.round(b)+')';
      ctx.fillRect(0, y, 160, 1);
    }
    // seaweed
    ctx.fillStyle = '#008751';
    for (var i = 0; i < 5; i++) {
      var sx = 15 + i * 35;
      for (var y = 0; y < 20; y++) {
        var sway = Math.sin(t * 2 + y * 0.3 + i) * 2;
        ctx.fillRect(sx + sway, 70 + y, 2, 1);
      }
    }
    // bubbles rising
    for (var i = 0; i < 8; i++) {
      var bx = ((i * 43) % 140) + 10;
      var by = 85 - ((i * 23 + Math.floor(t * 15)) % 80);
      ctx.fillStyle = '#29ADFF';
      ctx.globalAlpha = 0.5;
      ctx.fillRect(bx, by, 2, 2);
      ctx.globalAlpha = 1;
    }
    // light rays from above
    ctx.globalAlpha = 0.08;
    ctx.fillStyle = '#29ADFF';
    ctx.fillRect(40, 0, 8, 90);
    ctx.fillRect(90, 0, 6, 90);
    ctx.fillRect(130, 0, 10, 90);
    ctx.globalAlpha = 1;
    // sandy bottom
    ctx.fillStyle = '#FFCCAA';
    ctx.fillRect(0, 82, 160, 8);
  };

  // --- CAPITAL ---
  A.scenes.capital = function(ctx, t) {
    // dark purple sky
    ctx.fillStyle = '#1a1028';
    ctx.fillRect(0, 0, 160, 90);
    // distant city silhouette
    ctx.fillStyle = '#1D2B53';
    ctx.fillRect(20, 25, 15, 40);
    ctx.fillRect(40, 20, 20, 45);
    ctx.fillRect(65, 15, 30, 50);
    ctx.fillRect(100, 22, 18, 43);
    ctx.fillRect(125, 28, 20, 37);
    // towers
    ctx.fillRect(50, 10, 6, 15);
    ctx.fillRect(75, 5, 8, 15);
    ctx.fillRect(130, 18, 5, 12);
    // windows (glowing)
    var glow = Math.sin(t * 1.5) * 0.2 + 0.7;
    ctx.globalAlpha = glow;
    ctx.fillStyle = '#FFA300';
    ctx.fillRect(45, 30, 3, 3);
    ctx.fillRect(55, 35, 3, 3);
    ctx.fillRect(70, 25, 3, 3);
    ctx.fillRect(80, 30, 3, 3);
    ctx.fillRect(105, 32, 3, 3);
    ctx.fillRect(130, 38, 3, 3);
    ctx.globalAlpha = 1;
    // ground
    ctx.fillStyle = '#0d0f1a';
    ctx.fillRect(0, 65, 160, 25);
    // gate
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(70, 50, 20, 20);
    ctx.fillStyle = '#1D2B53';
    ctx.fillRect(73, 53, 14, 17);
    // eerie glow from gate
    ctx.globalAlpha = Math.sin(t * 2) * 0.2 + 0.3;
    ctx.fillStyle = '#83769C';
    ctx.fillRect(73, 53, 14, 17);
    ctx.globalAlpha = 1;
  };
})();