// Emberfall — Art Core: palette, helpers, and public API
(function(){
  // 24-colour palette (PICO-8 inspired)
  var PAL = [
    '#000000','#1D2B53','#7E2553','#008751', // 0-3
    '#AB5236','#5F574F','#C2C3C7','#FFF1E8', // 4-7
    '#FF004D','#FFA300','#FFEC27','#00E436', // 8-11
    '#29ADFF','#83769C','#FF77A8','#FFCCAA', // 12-15
    // extra dark-fantasy tones
    '#0d0f1a','#1a1028','#2a1a3a','#3b2a4a', // 16-19
    '#4a3b2a','#6b5a3a','#8b7a5a','#f4a83d'  // 20-23
  ];

  window.Art = { scenes:{}, sprites:{}, icons:{} };

  // Draw a pixel map from a string array. Each char maps to a palette index.
  // chars: 0-9,a-n map to palette 0-23; '.' = transparent
  function drawPixelMap(ctx, map, x, y, scale) {
    scale = scale || 1;
    for (var r = 0; r < map.length; r++) {
      var row = map[r];
      for (var c = 0; c < row.length; c++) {
        var ch = row[c];
        if (ch === '.' || ch === ' ') continue;
        var idx = charToIdx(ch);
        if (idx < 0) continue;
        ctx.fillStyle = PAL[idx];
        ctx.fillRect(x + c * scale, y + r * scale, scale, scale);
      }
    }
  }

  function charToIdx(ch) {
    var code = ch.charCodeAt(0);
    if (code >= 48 && code <= 57) return code - 48; // 0-9 => 0-9
    if (code >= 97 && code <= 110) return code - 97 + 10; // a-n => 10-23
    return -1;
  }

  // Public: draw scene
  Art.drawScene = function(ctx, id, t) {
    var fn = Art.scenes[id];
    if (!fn) { drawFallbackScene(ctx, t); return; }
    fn(ctx, t);
  };

  // Public: draw sprite
  Art.drawSprite = function(ctx, id, x, y, scale, opts) {
    scale = scale || 1;
    opts = opts || {};
    var map = Art.sprites[id];
    if (!map) { map = Art.sprites['__fallback']; }
    if (!map) return;
    // idle bob
    var bob = opts.bob !== false ? Math.round(Math.sin((opts.t || 0) * 3) * 1) * scale : 0;
    // flash white on hit
    if (opts.flash) {
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      drawPixelMap(ctx, map, x, y + bob, scale);
      // overlay white
      ctx.globalCompositeOperation = 'source-atop';
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.fillRect(x, y + bob, map[0].length * scale, map.length * scale);
      ctx.restore();
      return;
    }
    drawPixelMap(ctx, map, x, y + bob, scale);
  };

  // Public: draw icon
  Art.drawIcon = function(ctx, id, x, y, scale) {
    scale = scale || 1;
    var map = Art.icons[id];
    if (!map) { map = Art.icons['__fallback']; }
    if (!map) return;
    drawPixelMap(ctx, map, x, y, scale);
  };

  function drawFallbackScene(ctx, t) {
    // dark gradient with stars
    ctx.fillStyle = '#0d0f1a';
    ctx.fillRect(0, 0, 160, 90);
    for (var i = 0; i < 30; i++) {
      var sx = (i * 37 + 13) % 160;
      var sy = (i * 23 + 7) % 60;
      ctx.fillStyle = '#C2C3C7';
      ctx.fillRect(sx, sy, 1, 1);
    }
    // ground
    ctx.fillStyle = '#1a1028';
    ctx.fillRect(0, 70, 160, 20);
  }

  // Utility: draw a solid rect
  Art.rect = function(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };

  // Utility: draw pixel from palette
  Art.px = function(ctx, x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 1, 1);
  };

  // Utility: simple line
  Art.line = function(ctx, x1, y1, x2, y2, color) {
    ctx.fillStyle = color;
    var dx = Math.abs(x2-x1), dy = Math.abs(y2-y1);
    var sx = x1<x2?1:-1, sy = y1<y2?1:-1;
    var err = dx - dy;
    while (true) {
      ctx.fillRect(x1, y1, 1, 1);
      if (x1===x2 && y1===y2) break;
      var e2 = err*2;
      if (e2 > -dy) { err -= dy; x1 += sx; }
      if (e2 < dx) { err += dx; y1 += sy; }
    }
  };

  // Utility: fill triangle (simple)
  Art.tri = function(ctx, x1,y1,x2,y2,x3,y3,color) {
    ctx.fillStyle = color;
    var minY = Math.min(y1,y2,y3), maxY = Math.max(y1,y2,y3);
    for (var y = minY; y <= maxY; y++) {
      var xs = [];
      // edges
      if ((y>=y1&&y<=y2)||(y>=y2&&y<=y1)) xs.push(x1+(x2-x1)*(y-y1)/(y2-y1));
      if ((y>=y2&&y<=y3)||(y>=y3&&y<=y2)) xs.push(x2+(x3-x2)*(y-y2)/(y3-y2));
      if ((y>=y1&&y<=y3)||(y>=y3&&y<=y1)) xs.push(x1+(x3-x1)*(y-y1)/(y3-y1));
      if (xs.length >= 2) {
        xs.sort(function(a,b){return a-b;});
        ctx.fillRect(Math.round(xs[0]), y, Math.round(xs[xs.length-1]-xs[0])+1, 1);
      }
    }
  };

  // Expose palette and helpers for scene files
  Art.PAL = PAL;
  Art.drawPixelMap = drawPixelMap;
  Art.charToIdx = charToIdx;
})();