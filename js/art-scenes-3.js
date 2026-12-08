// Emberfall — Scenes Part 3: castle, throne, crypt, tower, camp, night, ending_good, ending_bad
(function(){
  var A = window.Art;

  // --- CASTLE ---
  A.scenes.castle = function(ctx, t) {
    // dark sky
    ctx.fillStyle = '#1a1028';
    ctx.fillRect(0, 0, 160, 90);
    // castle walls
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(30, 30, 100, 50);
    // battlements
    for (var x = 30; x < 130; x += 10) {
      ctx.fillRect(x, 25, 6, 8);
    }
    // towers
    ctx.fillRect(20, 20, 15, 60);
    ctx.fillRect(125, 20, 15, 60);
    // tower tops
    A.tri(ctx, 18, 20, 27, 8, 37, 20, '#7E2553');
    A.tri(ctx, 123, 20, 132, 8, 142, 20, '#7E2553');
    // gate
    ctx.fillStyle = '#1D2B53';
    ctx.fillRect(65, 50, 30, 30);
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(67, 52, 26, 28);
    // portcullis
    ctx.fillStyle = '#5F574F';
    for (var x = 69; x < 93; x += 5) {
      ctx.fillRect(x, 52, 1, 28);
    }
    // torches on gate
    var fl = Math.sin(t * 8) * 1;
    ctx.fillStyle = '#FFA300';
    ctx.fillRect(62, 48 + fl, 3, 4);
    ctx.fillRect(95, 48 + fl, 3, 4);
    // ground
    ctx.fillStyle = '#0d0f1a';
    ctx.fillRect(0, 80, 160, 10);
  };

  // --- THRONE ---
  A.scenes.throne = function(ctx, t) {
    // dark hall
    ctx.fillStyle = '#1a1028';
    ctx.fillRect(0, 0, 160, 90);
    // stone floor
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(0, 70, 160, 20);
    // pillars
    ctx.fillStyle = '#83769C';
    ctx.fillRect(15, 10, 8, 60);
    ctx.fillRect(137, 10, 8, 60);
    ctx.fillRect(45, 15, 6, 55);
    ctx.fillRect(109, 15, 6, 55);
    // throne (center, raised)
    ctx.fillStyle = '#7E2553';
    ctx.fillRect(68, 25, 24, 40);
    ctx.fillStyle = '#f4a83d';
    ctx.fillRect(72, 20, 16, 8);
    // throne back
    ctx.fillStyle = '#f4a83d';
    ctx.fillRect(70, 10, 20, 12);
    // gem on throne
    ctx.fillStyle = '#FF004D';
    ctx.fillRect(78, 14, 4, 4);
    // red carpet
    ctx.fillStyle = '#7E2553';
    ctx.fillRect(72, 65, 16, 25);
    // eerie glow
    var glow = Math.sin(t * 1.5) * 0.15 + 0.2;
    ctx.globalAlpha = glow;
    ctx.fillStyle = '#FF004D';
    ctx.fillRect(60, 5, 40, 65);
    ctx.globalAlpha = 1;
    // chandelier
    ctx.fillStyle = '#f4a83d';
    ctx.fillRect(75, 0, 10, 3);
    ctx.fillRect(77, 3, 6, 2);
  };

  // --- CRYPT ---
  A.scenes.crypt = function(ctx, t) {
    // very dark
    ctx.fillStyle = '#0d0f1a';
    ctx.fillRect(0, 0, 160, 90);
    // stone walls
    ctx.fillStyle = '#1D2B53';
    ctx.fillRect(0, 0, 160, 20);
    ctx.fillRect(0, 0, 10, 90);
    ctx.fillRect(150, 0, 10, 90);
    // floor
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(0, 75, 160, 15);
    // sarcophagi
    ctx.fillStyle = '#83769C';
    ctx.fillRect(25, 55, 30, 15);
    ctx.fillRect(105, 55, 30, 15);
    ctx.fillStyle = '#C2C3C7';
    ctx.fillRect(27, 57, 26, 2);
    ctx.fillRect(107, 57, 26, 2);
    // skull decorations
    ctx.fillStyle = '#C2C3C7';
    ctx.fillRect(78, 30, 4, 4);
    ctx.fillRect(77, 34, 6, 2);
    // ghostly blue flames
    var flicker = Math.sin(t * 5) * 2;
    ctx.globalAlpha = 0.6;
    ctx.fillStyle = '#29ADFF';
    ctx.fillRect(50, 20 + flicker, 3, 6);
    ctx.fillRect(110, 22 + flicker, 3, 5);
    ctx.fillStyle = '#FFF1E8';
    ctx.fillRect(51, 22 + flicker, 1, 2);
    ctx.fillRect(111, 24 + flicker, 1, 2);
    ctx.globalAlpha = 1;
    // cobwebs
    ctx.fillStyle = '#C2C3C7';
    ctx.globalAlpha = 0.3;
    ctx.fillRect(10, 5, 15, 1);
    ctx.fillRect(10, 5, 1, 12);
    ctx.fillRect(135, 5, 15, 1);
    ctx.fillRect(149, 5, 1, 12);
    ctx.globalAlpha = 1;
  };

  // --- TOWER ---
  A.scenes.tower = function(ctx, t) {
    // stormy sky
    ctx.fillStyle = '#1D2B53';
    ctx.fillRect(0, 0, 160, 90);
    // clouds
    ctx.fillStyle = '#83769C';
    ctx.fillRect(10, 10, 30, 8);
    ctx.fillRect(60, 5, 40, 10);
    ctx.fillRect(120, 12, 35, 7);
    // tower (tall, center)
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(60, 20, 40, 70);
    // tower top
    A.tri(ctx, 55, 20, 80, 2, 105, 20, '#7E2553');
    // windows
    ctx.fillStyle = '#FFA300';
    ctx.fillRect(72, 30, 6, 8);
    ctx.fillRect(72, 50, 6, 8);
    ctx.fillRect(72, 70, 6, 8);
    // lightning
    if (Math.sin(t * 5) > 0.9) {
      ctx.fillStyle = '#FFF1E8';
      ctx.fillRect(80, 2, 2, 18);
      ctx.fillRect(78, 10, 2, 8);
      ctx.globalAlpha = 0.2;
      ctx.fillRect(0, 0, 160, 90);
      ctx.globalAlpha = 1;
    }
    // ground
    ctx.fillStyle = '#0d0f1a';
    ctx.fillRect(0, 85, 160, 5);
  };

  // --- CAMP ---
  A.scenes.camp = function(ctx, t) {
    // night sky
    ctx.fillStyle = '#0d0f1a';
    ctx.fillRect(0, 0, 160, 90);
    // stars
    for (var i = 0; i < 20; i++) {
      var sx = (i * 37 + 11) % 160;
      var sy = (i * 19 + 3) % 40;
      ctx.fillStyle = '#FFF1E8';
      ctx.fillRect(sx, sy, 1, 1);
    }
    // ground
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(0, 60, 160, 30);
    // tent
    ctx.fillStyle = '#7E2553';
    A.tri(ctx, 100, 60, 120, 35, 140, 60, '#7E2553');
    ctx.fillStyle = '#1D2B53';
    ctx.fillRect(117, 45, 6, 15);
    // campfire
    ctx.fillStyle = '#5F574F';
    ctx.fillRect(55, 62, 10, 4);
    var fh = 6 + Math.sin(t * 7) * 2;
    ctx.fillStyle = '#FF004D';
    ctx.fillRect(57, 62 - fh, 6, fh);
    ctx.fillStyle = '#FFA300';
    ctx.fillRect(58, 62 - fh + 1, 4, fh - 2);
    ctx.fillStyle = '#FFEC27';
    ctx.fillRect(59, 62 - fh + 2, 2, fh - 3);
    // log seats
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(45, 64, 8, 3);
    ctx.fillRect(68, 64, 8, 3);
    // fire glow
    ctx.globalAlpha = 0.1;
    ctx.fillStyle = '#FFA300';
    ctx.fillRect(40, 40, 40, 30);
    ctx.globalAlpha = 1;
  };

  // --- NIGHT ---
  A.scenes.night = function(ctx, t) {
    // deep night
    ctx.fillStyle = '#0d0f1a';
    ctx.fillRect(0, 0, 160, 90);
    // stars (twinkling)
    for (var i = 0; i < 30; i++) {
      var sx = (i * 31 + 7) % 160;
      var sy = (i * 17 + 2) % 55;
      var twinkle = Math.sin(t * 3 + i * 1.7) > 0;
      if (twinkle) {
        ctx.fillStyle = '#FFF1E8';
        ctx.fillRect(sx, sy, 1, 1);
      }
    }
    // moon
    ctx.fillStyle = '#C2C3C7';
    ctx.fillRect(120, 10, 12, 12);
    ctx.fillStyle = '#0d0f1a';
    ctx.fillRect(123, 10, 9, 12);
    // dark landscape
    ctx.fillStyle = '#1a1028';
    ctx.fillRect(0, 55, 160, 35);
    // silhouette trees
    ctx.fillStyle = '#0d0f1a';
    A.tri(ctx, 10, 55, 20, 35, 30, 55, '#0d0f1a');
    A.tri(ctx, 50, 55, 65, 30, 80, 55, '#0d0f1a');
    A.tri(ctx, 100, 55, 110, 38, 120, 55, '#0d0f1a');
    // fireflies
    for (var i = 0; i < 5; i++) {
      var fx = ((i * 43 + Math.floor(t * 8)) % 140) + 10;
      var fy = 50 + ((i * 23 + Math.floor(t * 5)) % 20);
      var on = Math.sin(t * 4 + i * 2) > 0;
      if (on) {
        ctx.fillStyle = '#FFEC27';
        ctx.fillRect(fx, fy, 2, 2);
      }
    }
  };

  // --- ENDING GOOD ---
  A.scenes.ending_good = function(ctx, t) {
    // warm golden sky
    for (var y = 0; y < 50; y++) {
      var r = 200 + y, g = 150 + y * 0.5, b = 50;
      ctx.fillStyle = 'rgb('+Math.min(255,Math.round(r))+','+Math.round(g)+','+Math.round(b)+')';
      ctx.fillRect(0, y, 160, 1);
    }
    // sun rays
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = '#FFEC27';
    for (var a = 0; a < 8; a++) {
      var ax = 80 + Math.cos(a * 0.8) * 40;
      ctx.fillRect(ax, 10, 3, 40);
    }
    ctx.globalAlpha = 1;
    // green hills
    A.tri(ctx, -10, 90, 40, 50, 90, 90, '#008751');
    A.tri(ctx, 60, 90, 110, 45, 170, 90, '#00E436');
    // flowers
    ctx.fillStyle = '#FF77A8';
    ctx.fillRect(30, 68, 2, 2);
    ctx.fillRect(60, 62, 2, 2);
    ctx.fillRect(100, 58, 2, 2);
    ctx.fillRect(130, 65, 2, 2);
    // golden particles rising
    for (var i = 0; i < 10; i++) {
      var px = ((i * 37) % 150) + 5;
      var py = 80 - ((i * 19 + Math.floor(t * 10)) % 70);
      ctx.fillStyle = '#f4a83d';
      ctx.globalAlpha = 0.6;
      ctx.fillRect(px, py, 2, 2);
      ctx.globalAlpha = 1;
    }
  };

  // --- ENDING BAD ---
  A.scenes.ending_bad = function(ctx, t) {
    // dark red sky
    for (var y = 0; y < 90; y++) {
      var r = 40 + y * 0.5;
      ctx.fillStyle = 'rgb('+Math.round(r)+','+Math.round(y*0.2)+','+Math.round(y*0.3)+')';
      ctx.fillRect(0, y, 160, 1);
    }
    // dead ground
    ctx.fillStyle = '#1a1028';
    ctx.fillRect(0, 65, 160, 25);
    // dead tree
    ctx.fillStyle = '#4a3b2a';
    ctx.fillRect(75, 30, 5, 35);
    ctx.fillRect(70, 30, 3, 15);
    ctx.fillRect(80, 35, 4, 12);
    ctx.fillRect(68, 30, 2, 8);
    // ash falling
    for (var i = 0; i < 12; i++) {
      var ax = ((i * 31 + Math.floor(t * 5)) % 160);
      var ay = ((i * 23 + Math.floor(t * 8)) % 80);
      ctx.fillStyle = '#5F574F';
      ctx.globalAlpha = 0.5;
      ctx.fillRect(ax, ay, 1, 1);
      ctx.globalAlpha = 1;
    }
    // dim red glow on horizon
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = '#FF004D';
    ctx.fillRect(0, 60, 160, 8);
    ctx.globalAlpha = 1;
  };
})();