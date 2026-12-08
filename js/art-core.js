// Emberfall — Art Core: palette, drawing toolkit, sprite pipeline and public API.
// Read ART.md before adding art. Scenes are 320x180, sprites are pixel maps that get
// an automatic outline and top-left lighting, icons are 16x16 pixel maps.
(function(){
  // Legacy 24-colour palette, still used by old digit/letter pixel maps.
  var PAL = [
    '#000000','#1D2B53','#7E2553','#008751',
    '#AB5236','#5F574F','#C2C3C7','#FFF1E8',
    '#FF004D','#FFA300','#FFEC27','#00E436',
    '#29ADFF','#83769C','#FF77A8','#FFCCAA',
    '#0d0f1a','#1a1028','#2a1a3a','#3b2a4a',
    '#4a3b2a','#6b5a3a','#8b7a5a','#f4a83d'
  ];

  // Endesga 32, grouped into named ramps (dark -> light). Use ONLY these colours in new art.
  var RAMPS = {
    ink:    ['#181425'],
    night:  ['#181425','#262b44','#3a4466','#5a6988','#8b9bb4','#c0cbdc','#ffffff'],
    wood:   ['#3e2731','#733e39','#b86f50','#e4a672'],
    skin:   ['#733e39','#b86f50','#e4a672','#ead4aa'],
    flesh:  ['#3e2731','#c28569','#e8b796'],
    ember:  ['#3e2731','#a22633','#e43b44','#f77622','#feae34','#fee761'],
    gold:   ['#733e39','#f77622','#feae34','#fee761'],
    leaf:   ['#193c3e','#265c42','#3e8948','#63c74d'],
    pine:   ['#181425','#193c3e','#265c42','#3e8948'],
    water:  ['#262b44','#124e89','#0099db','#2ce8f5'],
    ice:    ['#3a4466','#5a6988','#8b9bb4','#c0cbdc','#ffffff'],
    sand:   ['#733e39','#b86f50','#d77643','#e4a672','#ead4aa'],
    stone:  ['#262b44','#3a4466','#5a6988','#8b9bb4','#c0cbdc'],
    iron:   ['#181425','#262b44','#3a4466','#5a6988'],
    violet: ['#181425','#3e2731','#68386c','#b55088','#f6757a'],
    blood:  ['#3e2731','#a22633','#e43b44','#ff0044'],
    bone:   ['#5a6988','#8b9bb4','#c0cbdc','#ead4aa','#ffffff'],
    rust:   ['#3e2731','#733e39','#be4a2f','#d77643']
  };
  var C = { ink:'#181425', white:'#ffffff', black:'#181425' };

  window.Art = { scenes:{}, sprites:{}, icons:{}, PAL:PAL, RAMPS:RAMPS, C:C, W:320, H:180 };
  var Art = window.Art;

  // ---------- randomness and noise (deterministic, so scenes don't flicker) ----------
  Art.rng = function(seed){
    var s = (seed >>> 0) || 1;
    return function(){ s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; };
  };
  function hash(n){ n = Math.sin(n * 127.1) * 43758.5453; return n - Math.floor(n); }
  Art.noise = function(x, seed){
    var i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
    return hash(i + seed * 31.7) * (1 - u) + hash(i + 1 + seed * 31.7) * u;
  };

  // ---------- primitives ----------
  Art.rect = function(ctx, x, y, w, h, color){ ctx.fillStyle = color; ctx.fillRect(x|0, y|0, w|0, h|0); };
  Art.px = function(ctx, x, y, color){ ctx.fillStyle = color; ctx.fillRect(x|0, y|0, 1, 1); };
  Art.line = function(ctx, x1, y1, x2, y2, color){
    x1|=0; y1|=0; x2|=0; y2|=0; ctx.fillStyle = color;
    var dx = Math.abs(x2-x1), dy = Math.abs(y2-y1), sx = x1<x2?1:-1, sy = y1<y2?1:-1, err = dx - dy;
    for (;;) {
      ctx.fillRect(x1, y1, 1, 1);
      if (x1 === x2 && y1 === y2) break;
      var e2 = err * 2;
      if (e2 > -dy) { err -= dy; x1 += sx; }
      if (e2 < dx) { err += dx; y1 += sy; }
    }
  };
  Art.tri = function(ctx, x1,y1,x2,y2,x3,y3,color){
    ctx.fillStyle = color;
    var minY = Math.min(y1,y2,y3)|0, maxY = Math.max(y1,y2,y3)|0;
    for (var y = minY; y <= maxY; y++) {
      var xs = [];
      if ((y>=y1&&y<=y2)||(y>=y2&&y<=y1)) if (y2!==y1) xs.push(x1+(x2-x1)*(y-y1)/(y2-y1));
      if ((y>=y2&&y<=y3)||(y>=y3&&y<=y2)) if (y3!==y2) xs.push(x2+(x3-x2)*(y-y2)/(y3-y2));
      if ((y>=y1&&y<=y3)||(y>=y3&&y<=y1)) if (y3!==y1) xs.push(x1+(x3-x1)*(y-y1)/(y3-y1));
      if (xs.length >= 2) { xs.sort(function(a,b){return a-b;}); ctx.fillRect(Math.round(xs[0]), y, Math.round(xs[xs.length-1]-xs[0])+1, 1); }
    }
  };
  // Filled pixel circle / ellipse.
  Art.disc = function(ctx, cx, cy, rx, ry, color){
    ry = ry || rx; ctx.fillStyle = color;
    for (var y = -ry; y <= ry; y++) {
      var w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y*y)/(ry*ry))));
      ctx.fillRect((cx - w)|0, (cy + y)|0, w * 2 + 1, 1);
    }
  };

  // ---------- dithering ----------
  var BAYER = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  // Fill a rect with colour a, sprinkling colour b in an ordered-dither pattern. amount 0..1 = share of b.
  Art.dither = function(ctx, x, y, w, h, a, b, amount){
    Art.rect(ctx, x, y, w, h, a);
    if (amount <= 0) return;
    ctx.fillStyle = b;
    var t = amount * 16;
    for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) {
      if (BAYER[((y+yy)&3)*4 + ((x+xx)&3)] < t) ctx.fillRect(x+xx, y+yy, 1, 1);
    }
  };
  // Vertical gradient through a list of colours, with dithered bands between them.
  Art.gradient = function(ctx, x, y, w, h, colors){
    var n = colors.length - 1;
    if (n < 1) { Art.rect(ctx, x, y, w, h, colors[0]); return; }
    var seg = h / n;
    for (var i = 0; i < n; i++) {
      var y0 = Math.round(y + i * seg), y1 = Math.round(y + (i + 1) * seg), sh = y1 - y0;
      var steps = 4;
      for (var s = 0; s < steps; s++) {
        var sy = y0 + Math.round(sh * s / steps), ey = y0 + Math.round(sh * (s + 1) / steps);
        Art.dither(ctx, x, sy, w, ey - sy, colors[i], colors[i + 1], s / steps);
      }
    }
  };
  // Darken the frame edges with a dithered vignette (call last).
  Art.vignette = function(ctx, strength){
    var W = Art.W, H = Art.H, s = strength || 1, bands = 4;
    for (var i = 0; i < bands; i++) {
      var amt = (bands - i) / bands * 0.6 * s, d = i * 3;
      ditherOverlay(ctx, d, d, W - d * 2, 3, amt);
      ditherOverlay(ctx, d, H - d - 3, W - d * 2, 3, amt);
      ditherOverlay(ctx, d, d, 3, H - d * 2, amt);
      ditherOverlay(ctx, W - d - 3, d, 3, H - d * 2, amt);
    }
  };
  function ditherOverlay(ctx, x, y, w, h, amount){
    ctx.fillStyle = C.ink;
    var t = amount * 16;
    for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++)
      if (BAYER[((y+yy)&3)*4 + ((x+xx)&3)] < t) ctx.fillRect(x+xx, y+yy, 1, 1);
  }
  Art.ditherOverlay = ditherOverlay;

  // ---------- landscape generators ----------
  // Silhouette ridge: fills from a noisy skyline down to `bottom`. Use 3+ ridges, dark at the front, for depth.
  Art.ridge = function(ctx, o){
    var w = o.w || Art.W, bottom = o.bottom || Art.H, x0 = o.x || 0;
    ctx.fillStyle = o.color;
    for (var x = 0; x < w; x++) {
      var n = Art.noise((x + (o.offset || 0)) * (o.scale || 0.03), o.seed || 1) * 0.7 +
              Art.noise((x + (o.offset || 0)) * (o.scale || 0.03) * 3, (o.seed || 1) + 9) * 0.3;
      var top = Math.round(o.y - n * (o.amp || 20));
      ctx.fillRect(x0 + x, top, 1, bottom - top);
      if (o.rim && top < bottom) { ctx.fillStyle = o.rim; ctx.fillRect(x0 + x, top, 1, 1); ctx.fillStyle = o.color; }
    }
  };
  // Shaded pine tree. ramp e.g. Art.RAMPS.pine. Lit from the top-left.
  Art.pine = function(ctx, x, baseY, h, ramp, trunk){
    ramp = ramp || RAMPS.pine; x |= 0; baseY |= 0;
    var tw = Math.max(1, Math.round(h / 12));
    Art.rect(ctx, x - (tw >> 1), baseY - Math.round(h * 0.25), tw, Math.round(h * 0.25), trunk || RAMPS.wood[1]);
    var tiers = Math.max(2, Math.round(h / 10)), top = baseY - h;
    for (var i = 0; i < tiers; i++) {
      var ty = top + Math.round(i * h * 0.72 / tiers), tb = ty + Math.round(h * 0.38);
      var half = Math.round((i + 1) * h * 0.38 / tiers) + 1;
      for (var y = ty; y < tb; y++) {
        var w = Math.round(half * (y - ty) / (tb - ty));
        Art.rect(ctx, x - w, y, w * 2 + 1, 1, ramp[1]);
        Art.rect(ctx, x - w, y, Math.max(1, w), 1, ramp[2]);
        if (w > 1) Art.px(ctx, x - w, y, ramp[Math.min(3, ramp.length - 1)]);
      }
      Art.rect(ctx, x - half, tb - 1, half * 2 + 1, 1, ramp[0]);
    }
  };
  // Round broadleaf tree with clustered, shaded canopy.
  Art.tree = function(ctx, x, baseY, h, ramp, trunk, seed){
    ramp = ramp || RAMPS.leaf; trunk = trunk || RAMPS.wood; x |= 0; baseY |= 0;
    var r = Math.max(3, Math.round(h * 0.32)), cy = baseY - h + r;
    Art.rect(ctx, x - 1, cy, 3, baseY - cy, trunk[1]);
    Art.px(ctx, x - 1, cy + 2, trunk[2]);
    var rnd = Art.rng(seed || (x * 7 + h));
    var blobs = [[0,0,r]];
    for (var i = 0; i < 4; i++) blobs.push([Math.round((rnd() - 0.5) * r * 1.4), Math.round((rnd() - 0.6) * r), Math.round(r * (0.5 + rnd() * 0.3))]);
    blobs.forEach(function(b){ Art.disc(ctx, x + b[0], cy + b[1] + 1, b[2], b[2], ramp[0]); });
    blobs.forEach(function(b){ Art.disc(ctx, x + b[0], cy + b[1], b[2] - 1, b[2] - 1, ramp[1]); });
    blobs.forEach(function(b){ Art.disc(ctx, x + b[0] - 1, cy + b[1] - 1, Math.max(1, b[2] - 3), Math.max(1, b[2] - 3), ramp[2]); });
    blobs.forEach(function(b){ if (b[2] > 3) Art.disc(ctx, x + b[0] - 2, cy + b[1] - 2, 1, 1, ramp[3] || ramp[2]); });
  };
  // Shaded boulder.
  Art.rock = function(ctx, x, y, w, h, ramp){
    ramp = ramp || RAMPS.stone;
    Art.disc(ctx, x, y, w, h, ramp[0]);
    Art.disc(ctx, x, y - 1, w - 1, h - 1, ramp[1]);
    Art.disc(ctx, x - 1, y - 2, Math.max(1, w - 3), Math.max(1, h - 3), ramp[2]);
    Art.px(ctx, x - Math.round(w / 2), y - h + 1, ramp[3] || ramp[2]);
  };

  // ---------- light and atmosphere ----------
  // Soft stepped glow (torches, windows, the Ember, moonlight). Draw AFTER the scenery it lights.
  // Four pixel-edged rings of translucent light, brightest in the middle.
  Art.glow = function(ctx, x, y, r, color, strength){
    var s = strength == null ? 0.6 : strength;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 4; i >= 1; i--) {
      ctx.globalAlpha = s * 0.09;
      Art.disc(ctx, x, y, Math.max(1, Math.round(r * i / 4)), Math.max(1, Math.round(r * i / 4)), color);
    }
    ctx.restore();
  };
  // Twinkling stars in the top part of the frame.
  Art.stars = function(ctx, count, seed, t, maxY){
    var rnd = Art.rng(seed || 7), my = maxY || Art.H * 0.5;
    for (var i = 0; i < count; i++) {
      var sx = (rnd() * Art.W)|0, sy = (rnd() * my)|0, ph = rnd() * 6.28, big = rnd() > 0.9;
      var b = Math.sin(t * 2 + ph);
      if (b < -0.6) continue;
      Art.px(ctx, sx, sy, b > 0.6 ? '#ffffff' : '#8b9bb4');
      if (big && b > 0.3) { Art.px(ctx, sx-1, sy, '#5a6988'); Art.px(ctx, sx+1, sy, '#5a6988'); Art.px(ctx, sx, sy-1, '#5a6988'); Art.px(ctx, sx, sy+1, '#5a6988'); }
    }
  };
  // Ambient particles. kind: 'embers' | 'snow' | 'fireflies' | 'dust' | 'bubbles' | 'rain' | 'leaves' | 'motes'
  Art.particles = function(ctx, kind, t, o){
    o = o || {};
    var n = o.count || 24, rnd = Art.rng(o.seed || 3), W = o.w || Art.W, H = o.h || Art.H, x0 = o.x || 0, y0 = o.y || 0;
    for (var i = 0; i < n; i++) {
      var bx = rnd() * W, by = rnd() * H, sp = 0.5 + rnd(), ph = rnd() * 6.28, px, py, col;
      if (kind === 'embers') { py = (by - t * 18 * sp) % H; if (py < 0) py += H; px = bx + Math.sin(t * 2 + ph) * 3; col = (i % 3) ? '#f77622' : '#fee761'; }
      else if (kind === 'snow') { py = (by + t * 10 * sp) % H; px = (bx + Math.sin(t + ph) * 6) % W; col = (i % 4) ? '#c0cbdc' : '#ffffff'; }
      else if (kind === 'rain') { py = (by + t * 120 * sp) % H; px = (bx - t * 20) % W; if (px < 0) px += W; col = '#5a6988'; Art.line(ctx, x0 + px, y0 + py, x0 + px - 1, y0 + py + 3, col); continue; }
      else if (kind === 'fireflies') { px = bx + Math.sin(t * 0.7 + ph) * 8; py = by + Math.cos(t * 0.9 + ph) * 5; if (Math.sin(t * 3 + ph) < 0) continue; col = '#fee761'; Art.glow(ctx, x0 + px, y0 + py, 3, '#63c74d', 0.5); }
      else if (kind === 'bubbles') { py = (by - t * 14 * sp) % H; if (py < 0) py += H; px = bx + Math.sin(t * 3 + ph) * 2; col = '#2ce8f5'; }
      else if (kind === 'leaves') { py = (by + t * 12 * sp) % H; px = (bx + t * 8 + Math.sin(t * 2 + ph) * 5) % W; col = (i % 2) ? '#f77622' : '#feae34'; }
      else { px = bx + Math.sin(t * 0.5 + ph) * 4; py = by + Math.sin(t * 0.3 + ph) * 3; col = o.color || '#ead4aa'; if (Math.sin(t + ph) < 0.2) continue; }
      Art.px(ctx, x0 + px, y0 + py, o.color || col);
    }
  };
  // Shimmering water band with highlight streaks.
  Art.water = function(ctx, x, y, w, h, t, ramp){
    ramp = ramp || RAMPS.water;
    Art.gradient(ctx, x, y, w, h, [ramp[1], ramp[0]]);
    var rnd = Art.rng(11);
    for (var i = 0; i < w * h / 60; i++) {
      var sx = x + rnd() * w, sy = y + rnd() * h, len = 2 + (rnd() * 5)|0, ph = rnd() * 6.28;
      var shift = Math.round(Math.sin(t * 1.5 + ph) * 2);
      Art.rect(ctx, sx + shift, sy, len, 1, Math.sin(t * 2 + ph) > 0.3 ? ramp[3] : ramp[2]);
    }
  };

  // ---------- sprite pipeline ----------
  // defineSprite(id, { map: [...rows], mat: { a:'leaf', b:'#e43b44', ... }, outline: '#181425' | false })
  // Each map char is '.' (empty) or a key in `mat`. A ramp name gives automatic shading:
  // pixels with open space up/left get lighter shades, pixels with open space down/right get darker ones.
  // You may also force a shade with an uppercase key bound to a single colour.
  var cache = {};
  function isFilled(map, x, y){ return y >= 0 && y < map.length && x >= 0 && x < map[y].length && map[y][x] !== '.' && map[y][x] !== ' '; }
  function shadeFor(map, x, y, ramp){
    var lit = (!isFilled(map, x, y - 1) ? 1 : 0) + (!isFilled(map, x - 1, y) ? 1 : 0) + (!isFilled(map, x - 1, y - 1) ? 0.5 : 0);
    var dark = (!isFilled(map, x, y + 1) ? 1 : 0) + (!isFilled(map, x + 1, y) ? 1 : 0) + (!isFilled(map, x + 1, y + 1) ? 0.5 : 0);
    var base = Math.round((ramp.length - 1) * 0.6);
    var idx = base + (lit >= 1.5 ? 1 : 0) + (lit >= 2.5 ? 1 : 0) - (dark >= 1.5 ? 1 : 0) - (dark >= 2.5 ? 1 : 0);
    return ramp[Math.max(0, Math.min(ramp.length - 1, idx))];
  }
  function bake(spec, white){
    var map = spec.map, h = map.length, w = 0;
    for (var r = 0; r < h; r++) w = Math.max(w, map[r].length);
    var cv = document.createElement('canvas'); cv.width = w + 2; cv.height = h + 2;
    var cx = cv.getContext('2d');
    var outline = spec.outline === false ? null : (spec.outline || C.ink);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      if (!isFilled(map, x, y)) {
        if (outline && (isFilled(map, x-1, y) || isFilled(map, x+1, y) || isFilled(map, x, y-1) || isFilled(map, x, y+1))) Art.px(cx, x + 1, y + 1, white ? '#ffffff' : outline);
        continue;
      }
      var m = spec.mat[map[y][x]], col;
      if (!m) col = '#ff00ff';
      else if (m.charAt(0) === '#') col = m;
      else col = shadeFor(map, x, y, RAMPS[m] || RAMPS.stone);
      Art.px(cx, x + 1, y + 1, white ? '#ffffff' : col);
    }
    // outer outline row/col for pixels touching the map edge
    if (outline) for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) if (isFilled(map, xx, yy)) {
      if (xx === 0) Art.px(cx, 0, yy + 1, white ? '#ffffff' : outline);
      if (xx === w - 1) Art.px(cx, w + 1, yy + 1, white ? '#ffffff' : outline);
      if (yy === 0) Art.px(cx, xx + 1, 0, white ? '#ffffff' : outline);
      if (yy === h - 1) Art.px(cx, xx + 1, h + 1, white ? '#ffffff' : outline);
    }
    return cv;
  }
  Art.defineSprite = function(id, spec){ Art.sprites[id] = { v2: true, spec: spec }; delete cache['s:' + id]; };
  Art.defineIcon = function(id, spec){ Art.icons[id] = { v2: true, spec: spec }; delete cache['i:' + id]; };
  function baked(kind, id, entry, white){
    var key = kind + ':' + id + (white ? ':w' : '');
    if (!cache[key]) cache[key] = bake(entry.spec, white);
    return cache[key];
  }
  // Size in source pixels (including the 1px outline for v2 sprites).
  Art.spriteSize = function(id){
    var e = Art.sprites[id] || Art.sprites.__fallback;
    if (!e) return { w: 32, h: 32 };
    if (e.v2) { var c = baked('s', id in Art.sprites ? id : '__fallback', e); return { w: c.width, h: c.height }; }
    return { w: e[0].length, h: e.length };
  };

  // ---------- legacy pixel maps ----------
  function charToIdx(ch){
    var code = ch.charCodeAt(0);
    if (code >= 48 && code <= 57) return code - 48;
    if (code >= 97 && code <= 110) return code - 97 + 10;
    return -1;
  }
  function drawPixelMap(ctx, map, x, y, scale){
    scale = scale || 1;
    for (var r = 0; r < map.length; r++) for (var c = 0; c < map[r].length; c++) {
      var ch = map[r][c];
      if (ch === '.' || ch === ' ') continue;
      var idx = charToIdx(ch);
      if (idx < 0) continue;
      ctx.fillStyle = PAL[idx];
      ctx.fillRect(x + c * scale, y + r * scale, scale, scale);
    }
  }
  Art.drawPixelMap = drawPixelMap;
  Art.charToIdx = charToIdx;

  // ---------- public drawing API ----------
  // Scenes: register with Art.defineScene(id, fn(ctx, t)) and draw in a 320x180 space.
  // Old scenes registered directly in Art.scenes were drawn at 160x90 and are scaled up 2x.
  Art.defineScene = function(id, fn){ fn.native = true; Art.scenes[id] = fn; };
  Art.drawScene = function(ctx, id, t){
    var fn = Art.scenes[id] || drawFallbackScene;
    var res = fn.native ? 320 : 160;
    var k = ctx.canvas.width / res;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (k !== 1) ctx.scale(k, k);
    fn(ctx, t || 0);
    ctx.restore();
  };
  // opts: { t, bob (default true), flash, flip }
  Art.drawSprite = function(ctx, id, x, y, scale, opts){
    scale = scale || 1; opts = opts || {};
    var e = Art.sprites[id] || Art.sprites.__fallback;
    if (!e) return;
    var bob = opts.bob !== false ? Math.round(Math.sin((opts.t || 0) * 3)) * scale : 0;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (e.v2) {
      var cv = baked('s', id in Art.sprites ? id : '__fallback', e, !!opts.flash);
      if (opts.flip) { ctx.translate(x + cv.width * scale, y + bob); ctx.scale(-1, 1); ctx.drawImage(cv, 0, 0, cv.width * scale, cv.height * scale); }
      else ctx.drawImage(cv, x, y + bob, cv.width * scale, cv.height * scale);
    } else {
      drawPixelMap(ctx, e, x, y + bob, scale);
      if (opts.flash) { ctx.globalCompositeOperation = 'source-atop'; ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillRect(x, y + bob, e[0].length * scale, e.length * scale); }
    }
    ctx.restore();
  };
  Art.drawIcon = function(ctx, id, x, y, scale){
    scale = scale || 1;
    var e = Art.icons[id] || Art.icons.__fallback;
    if (!e) return;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (e.v2) { var cv = baked('i', id in Art.icons ? id : '__fallback', e); ctx.drawImage(cv, x, y, cv.width * scale, cv.height * scale); }
    else drawPixelMap(ctx, e, x, y, scale);
    ctx.restore();
  };

  function drawFallbackScene(ctx, t){
    Art.gradient(ctx, 0, 0, 320, 120, ['#181425', '#262b44', '#3a4466']);
    Art.stars(ctx, 60, 5, t, 100);
    Art.ridge(ctx, { y: 120, amp: 25, seed: 2, color: '#262b44' });
    Art.ridge(ctx, { y: 150, amp: 15, seed: 5, color: '#181425' });
  }
  drawFallbackScene.native = true;
})();
