// Emberfall — UI art: runtime pixel-art 9-slice frames (CSS custom properties) + UI icons.
// Loaded after the art files, before the engine files. Nothing here touches Art.RAMPS or art-*.js.
(function(){
  var A = window.Art;
  if (!A) { console.warn('ui-art: Art not loaded'); return; }
  var INK = '#181425';

  function cv(w, h){
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
  }
  function px(ctx, x, y, col){ ctx.fillStyle = col; ctx.fillRect(x, y, 1, 1); }
  function rect(ctx, x, y, w, h, col){ ctx.fillStyle = col; ctx.fillRect(x, y, w, h); }

  // ---- shared building blocks -------------------------------------------------
  // Dithered stone fill with a few darker specks (no big flat rectangles).
  function stoneFill(ctx, x, y, w, h, base, mid, dark, seed){
    rect(ctx, x, y, w, h, base);
    ctx.fillStyle = mid;
    for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++)
      if (((xx + seed) * 7 + yy * 13) % 11 === 0) ctx.fillRect(x + xx, y + yy, 1, 1);
    ctx.fillStyle = dark;
    for (var j = 0; j < w * h / 9; j++) {
      var rx = (j * 31 + seed * 17) % w, ry = (j * 57 + seed * 7) % h;
      ctx.fillRect(x + rx, y + ry, 1, 1);
    }
  }
  // Wood grain: horizontal streaks of two tones.
  function woodFill(ctx, x, y, w, h, base, light, dark, seed){
    rect(ctx, x, y, w, h, base);
    for (var yy = 0; yy < h; yy++) {
      var n = ((yy * 5 + seed * 3) % 7);
      if (n < 2) rect(ctx, x, y + yy, w, 1, light);
      else if (n > 5) rect(ctx, x, y + yy, w, 1, dark);
      for (var k = 0; k < w / 6; k++) {
        var gx = (k * 13 + yy * 29 + seed) % w;
        px(ctx, x + gx, y + yy, dark);
      }
    }
  }
  // 1px bevel: light on top+left inner edge, dark on bottom+right inner edge.
  function bevel(ctx, x, y, w, h, light, dark){
    rect(ctx, x, y, w, 1, light);
    rect(ctx, x, y, 1, h, light);
    rect(ctx, x, y + h - 1, w, 1, dark);
    rect(ctx, x + w - 1, y, 1, h, dark);
  }
  // Gold corner stud: 3x3 with a bright top-left pixel and an ink rim.
  function stud(ctx, x, y){
    rect(ctx, x, y, 3, 3, '#733e39');
    rect(ctx, x, y, 2, 2, '#feae34');
    px(ctx, x, y, '#fee761');
    px(ctx, x + 2, y + 2, INK);
    px(ctx, x + 2, y, INK); px(ctx, x, y + 2, INK);
  }
  function setVar(name, canvas, slice){
    // Only the image goes in the variable: every CSS rule supplies its own slice/width.
    var url = 'url(' + canvas.toDataURL() + ')';
    document.documentElement.style.setProperty(name, url);
  }
  // Turn a canvas into a border-image slice string on :root.
  function frame(name, canvas, slice){
    setVar(name, canvas, slice);
  }

  // ---- 9-slice frame builders -------------------------------------------------
  // Every frame: 1px ink outline outside, a border band, a 1px inner bevel.
  // Corners carry gold studs so panels read as riveted plates.

  // Panel: dark stone plate with gold corner studs. size = canvas edge in px.
  function panelFrame(size, opts){
    opts = opts || {};
    var b = opts.border || 4, c = cv(size, size), x = c.getContext('2d');
    var stone = opts.stone || ['#262b44', '#3a4466', '#181425'];
    rect(x, 0, size, size, INK);                       // outer ink edge
    stoneFill(x, 1, 1, size - 2, size - 2, stone[0], stone[1], stone[2], 3);
    rect(x, b, b, size - b * 2, size - b * 2, '#1d2136'); // solid field so the frame never shows the browser's default background
    bevel(x, b - 1, b - 1, size - b * 2 + 2, size - b * 2 + 2, stone[1], INK);
    stud(x, 1, 1); stud(x, size - 4, 1); stud(x, 1, size - 4); stud(x, size - 4, size - 4);
    rect(x, b, b, size - b * 2, size - b * 2, '#1d2136'); // clean centre tile: no studs or dither repeated across the element
    return c;
  }

  // Scene frame: heavier, ornate wood + gold, with a double inner lip.
  function sceneFrame(size){
    var b = 6, c = cv(size, size), x = c.getContext('2d');
    rect(x, 0, size, size, INK);
    woodFill(x, 1, 1, size - 2, size - 2, '#733e39', '#b86f50', '#3e2731', 5);
    rect(x, 2, 2, size - 4, 1, '#feae34');             // gold rail, lit from top-left
    rect(x, 2, 2, 1, size - 4, '#feae34');
    rect(x, size - 3, 2, size - 4, 1, '#733e39');
    rect(x, 2, size - 3, 1, size - 4, '#733e39');
    x.clearRect(b, b, size - b * 2, size - b * 2);
    bevel(x, b - 1, b - 1, size - b * 2 + 2, size - b * 2 + 2, '#e4a672', INK);
    [[1,1],[size-5,1],[1,size-5],[size-5,size-5]].forEach(function(p){
      rect(x, p[0], p[1], 4, 4, '#3e2731');
      rect(x, p[0] + 1, p[1] + 1, 2, 2, '#feae34');
      px(x, p[0] + 1, p[1] + 1, '#fee761');
    });
    return c;
  }

  // Button frames: raised stone, gold rim on hover, inset when pressed, flat when disabled.
  function buttonFrame(kind){
    var size = 12, b = 3, c = cv(size, size), x = c.getContext('2d');
    var base = '#3a4466', light = '#5a6988', dark = '#262b44';
    if (kind === 'disabled') { light = '#4a5570'; }
    rect(x, 0, size, size, INK);
    stoneFill(x, 1, 1, size - 2, size - 2, base, light, dark, 2);
    if (kind === 'hover') {
      rect(x, 1, 1, size - 2, 1, '#feae34');
      rect(x, 1, 1, 1, size - 2, '#feae34');
      rect(x, size - 2, 1, 1, size - 2, '#733e39');
      rect(x, 1, size - 2, size - 2, 1, '#733e39');
    } else if (kind === 'pressed') {
      rect(x, 1, 1, size - 2, 1, INK);
      rect(x, 1, 1, 1, size - 2, INK);
      rect(x, size - 2, 1, 1, size - 2, light);
      rect(x, 1, size - 2, size - 2, 1, light);
    }
    rect(x, b, b, size - b * 2, size - b * 2, '#262b44'); // solid field so the frame never shows the browser's default background
    bevel(x, b - 1, b - 1, size - b * 2 + 2, size - b * 2 + 2, kind === 'pressed' ? INK : light, INK);
    stud(x, 1, 1); stud(x, size - 4, size - 4);
    rect(x, b, b, size - b * 2, size - b * 2, (kind === 'pressed' ? '#181425' : kind === 'disabled' ? '#1d2136' : '#262b44')); // clean centre tile: no studs or dither repeated across the element
    return c;
  }

  // Parchment-dark text panel: stone plate, warm inner field, gold hairline.
  function parchmentFrame(size){
    var b = 5, c = cv(size, size), x = c.getContext('2d');
    rect(x, 0, size, size, INK);
    woodFill(x, 1, 1, size - 2, size - 2, '#3e2731', '#733e39', '#262b44', 9);
    rect(x, 2, 2, size - 4, 1, '#733e39');
    rect(x, b, b, size - b * 2, size - b * 2, '#1c1a2b'); // solid field so the frame never shows the browser's default background
    bevel(x, b - 1, b - 1, size - b * 2 + 2, size - b * 2 + 2, '#5a6988', INK);
    rect(x, b, b, size - b * 2, 1, '#733e39');
    stud(x, 1, 1); stud(x, size - 4, 1); stud(x, 1, size - 4); stud(x, size - 4, size - 4);
    rect(x, b, b, size - b * 2, size - b * 2, '#1c1a2b'); // clean centre tile: no studs or dither repeated across the element
    return c;
  }

  // Inventory slot: dark recessed square with a thin stone rim and gold corner studs.
  function slotFrame(size){
    var b = 3, c = cv(size, size), x = c.getContext('2d');
    rect(x, 0, size, size, INK);
    stoneFill(x, 1, 1, size - 2, size - 2, '#1d2136', '#262b44', '#181425', 6);
    rect(x, 1, 1, size - 2, 1, '#3a4466');
    rect(x, 1, 1, 1, size - 2, '#3a4466');
    rect(x, size - 2, 1, 1, size - 2, INK);
    rect(x, 1, size - 2, size - 2, 1, INK);
    rect(x, b, b, size - b * 2, size - b * 2, '#181425'); // solid field so the frame never shows the browser's default background
    bevel(x, b - 1, b - 1, size - b * 2 + 2, size - b * 2 + 2, '#262b44', INK);
    stud(x, 1, 1); stud(x, size - 4, size - 4);
    rect(x, b, b, size - b * 2, size - b * 2, '#181425'); // clean centre tile: no studs or dither repeated across the element
    return c;
  }

  // Selected slot: same recess but with a gold rim.
  function slotFrameSelected(size){
    var b = 3, c = cv(size, size), x = c.getContext('2d');
    rect(x, 0, size, size, INK);
    stoneFill(x, 1, 1, size - 2, size - 2, '#1d2136', '#262b44', '#181425', 6);
    rect(x, 1, 1, size - 2, 1, '#feae34');
    rect(x, 1, 1, 1, size - 2, '#feae34');
    rect(x, size - 2, 1, 1, size - 2, '#733e39');
    rect(x, 1, size - 2, size - 2, 1, '#733e39');
    rect(x, b, b, size - b * 2, size - b * 2, '#262b44'); // solid field so the frame never shows the browser's default background
    bevel(x, b - 1, b - 1, size - b * 2 + 2, size - b * 2 + 2, '#3a4466', INK);
    stud(x, 1, 1); stud(x, size - 4, size - 4);
    rect(x, b, b, size - b * 2, size - b * 2, '#262b44'); // clean centre tile: no studs or dither repeated across the element
    return c;
  }

  // Toast: small plate with a coloured rim (gold / green / red).
  function toastFrame(kind){
    var size = 10, b = 3, c = cv(size, size), x = c.getContext('2d');
    rect(x, 0, size, size, INK);
    stoneFill(x, 1, 1, size - 2, size - 2, '#262b44', '#3a4466', '#181425', 4);
    var rim = kind === 'negative' ? '#a22633' : (kind === 'positive' ? '#3e8948' : '#feae34');
    rect(x, 1, 1, size - 2, 1, rim);
    rect(x, 1, 1, 1, size - 2, rim);
    rect(x, size - 2, 1, 1, size - 2, INK);
    rect(x, 1, size - 2, size - 2, 1, INK);
    rect(x, b, b, size - b * 2, size - b * 2, '#262b44'); // solid field so the frame never shows the browser's default background
    bevel(x, b - 1, b - 1, size - b * 2 + 2, size - b * 2 + 2, '#5a6988', INK);
    rect(x, b, b, size - b * 2, size - b * 2, '#262b44'); // clean centre tile: no studs or dither repeated across the element
    return c;
  }

  function buildFrames(){
    frame('--frame-panel', panelFrame(12), '6 fill / 12px / 0 stretch');
    frame('--frame-scene', sceneFrame(16), '8 fill / 16px / 0 stretch');
    frame('--frame-button', buttonFrame('normal'), '3 fill / 12px / 0 stretch');
    frame('--frame-button-hover', buttonFrame('hover'), '3 fill / 12px / 0 stretch');
    frame('--frame-button-pressed', buttonFrame('pressed'), '3 fill / 12px / 0 stretch');
    frame('--frame-button-disabled', buttonFrame('disabled'), '3 fill / 12px / 0 stretch');
    frame('--frame-parchment', parchmentFrame(12), '6 fill / 12px / 0 stretch');
    frame('--frame-slot', slotFrame(12), '3 fill / 12px / 0 stretch');
    frame('--frame-slot-selected', slotFrameSelected(12), '3 fill / 12px / 0 stretch');
    frame('--frame-toast', toastFrame('normal'), '3 fill / 10px / 0 stretch');
    frame('--frame-toast-positive', toastFrame('positive'), '3 fill / 10px / 0 stretch');
    frame('--frame-toast-negative', toastFrame('negative'), '3 fill / 10px / 0 stretch');
  }

  // ---- UI icons (14x14 maps through Art.defineIcon, outline makes them 16x16) ----
  // Materials are ramp names so the pipeline shades them; '#' values are flat.
  var UI_ICONS = {
    heart: {
      mat: { r: 'blood', h: '#ff0044', w: '#ffffff' },
      map: [
        '..............',
        '..rr....rr....',
        '.rwwr..rrrr...',
        'rwwwwrrrrrrr..',
        'rwwrrrrrrrrrr.',
        'rrrrrrrrrrrrr.',
        '.rrrrrrrrrrr..',
        '..rrrrrrrrr...',
        '...rrrrrrr....',
        '....rrrrr.....',
        '.....rrr......',
        '......r.......',
        '..............',
        '..............'
      ]
    },
    heart_half: {
      mat: { r: 'blood', e: 'stone', h: '#ff0044', w: '#ffffff' },
      map: [
        '..............',
        '..rr....ee....',
        '.rwwr..eeee...',
        'rwwwwr.eeeeee.',
        'rwwrrr.eeeeeee',
        'rrrrrr.eeeeeee',
        '.rrrrr.eeeeeee',
        '..rrrr.eeeeee.',
        '...rrr.eeeee..',
        '....rr.eeee...',
        '.....r.eee....',
        '......eeee....',
        '..............',
        '..............'
      ]
    },
    heart_empty: {
      mat: { e: 'stone', d: '#262b44' },
      map: [
        '..............',
        '..ee....ee....',
        '.eddd..dddd...',
        'dddddd.dddddd.',
        'ddddddd.dddddd',
        'ddddddd.dddddd',
        '.ddddd.dddddd.',
        '..dddd.ddddd..',
        '...ddd.dddd...',
        '....dd.ddd....',
        '.....d.dd.....',
        '......dd......',
        '..............',
        '..............'
      ]
    },
    coin: {
      mat: { g: 'gold', b: '#733e39', w: '#fee761' },
      map: [
        '..............',
        '....gggg......',
        '...gwwgg......',
        '..gwwgggg.....',
        '..ggggbbg.....',
        '.gggbbbgg.....',
        '.gggbbbgg.....',
        '.ggggbbbg.....',
        '..gggbbg......',
        '..bggggb......',
        '...bbbb.......',
        '..............',
        '..............',
        '..............'
      ]
    },
    stat_atk: {
      mat: { s: 'ice', h: 'gold', w: 'wood' },
      map: [
        '............s.',
        '...........sss',
        '..........sss.',
        '.........sss..',
        '........sss...',
        '.......sss....',
        '......sss.....',
        '..h..sss......',
        '...hsss.......',
        '....hs........',
        '...whh........',
        '..www.h.......',
        '.ww...........',
        'hw............'
      ]
    },
    stat_def: {
      mat: { m: 'stone', b: 'bone', g: 'gold' },
      map: [
        '..............',
        '.mmmmmmmmmm...',
        '.mbbbbbbbbm...',
        '.mbbgggbbbm...',
        '.mbbgwwgbbm...',
        '.mbbgwwgbbm...',
        '.mbbggggbbm...',
        '.mbbgbgbgbm...',
        '..mbbgbbgbm...',
        '..mmbbgbbm....',
        '...mmmbmm.....',
        '....mmm.......',
        '.....m........',
        '..............'
      ]
    },
    bag: {
      mat: { l: 'wood', d: 'rust', g: 'gold', s: 'sand' },
      map: [
        '..............',
        '.....llll.....',
        '....l....l....',
        '...llddddddll.',
        '..llssssssssll',
        '..lssggggsssl.',
        '..lssg..gssl..',
        '..lssggggsssl.',
        '..ldssssssssl.',
        '...lddddddll..',
        '....llllll....',
        '..............',
        '..............',
        '..............'
      ]
    },
    lock: {
      mat: { m: 'stone', g: 'gold', d: '#262b44' },
      map: [
        '..............',
        '....mmmm......',
        '...m....m.....',
        '..m......m....',
        '..m......m....',
        '..m......m....',
        '.mmmmmmmmmm...',
        '.mggggggggmm..',
        '.mggddddgggm..',
        '.mggddgddgmm..',
        '.mggddddgggm..',
        '.mggggggggmm..',
        '.mmmmmmmmmmm..',
        '..............'
      ]
    },
    // Two boot prints walking up-right: toe, sole, gap, heel.
    steps: {
      mat: { f: 'sand' },
      map: [
        '.........fff..',
        '........fffff.',
        '........fffff.',
        '.........fff..',
        '..fff....fff..',
        '.fffff........',
        '.fffff...ff...',
        '..fff...fff...',
        '..fff.........',
        '..............',
        '..ff..........',
        '.fff..........',
        '..............',
        '..............'
      ]
    },
    sparkle: {
      mat: { g: 'gold', w: '#fee761' },
      map: [
        '..............',
        '......w.......',
        '......w.......',
        '.w...ggg...w..',
        '..w.ggggg.w...',
        '...wggwwwgw...',
        '....ggwwwgg...',
        '...wggwwwgw...',
        '..w.ggggg.w...',
        '.w...ggg...w..',
        '......w.......',
        '......w.......',
        '..............',
        '..............'
      ]
    },
    crossed_swords: {
      mat: { s: 'ice', h: 'gold', w: 'wood' },
      map: [
        '.s..........s.',
        '.ss........ss.',
        '..ss......ss..',
        '..sss....sss..',
        '...ss....ss...',
        '...sss..sss...',
        '....ss..ss....',
        '....sshhhh....',
        '...ssh..hss...',
        '..wwh....hww..',
        '.www......www.',
        'ww....hh....ww',
        'w.....ww.....w',
        '..............'
      ]
    },
    arrow: {
      mat: { g: 'gold', w: '#fee761', d: '#733e39' },
      map: [
        '..............',
        '.gg...........',
        '.ggg..........',
        '.gwgw.........',
        '.gwwgw........',
        '.gwwwgw.......',
        '.gwwwwgw......',
        '.gwwwwwgw.....',
        '.gwwwwgw......',
        '.gwwwgw.......',
        '.gwwgw........',
        '.gwgw.........',
        '.gg...........',
        '.dd...........'
      ]
    },
    skull: {
      mat: { b: 'bone', d: '#262b44', k: '#181425' },
      map: [
        '..............',
        '....bbbb......',
        '...bbbbbb.....',
        '..bbbbbbbb....',
        '..bddbbddb....',
        '..bddbbddb....',
        '..bbbbbbbb....',
        '...bbddbb.....',
        '...bbbbbb.....',
        '....b.bb......',
        '....bbbb......',
        '..............',
        '..............',
        '..............'
      ]
    },
    x: {
      mat: { r: 'blood', d: '#a22633' },
      map: [
        '..............',
        '.rr........rr.',
        '.rrr......rrr.',
        '..rrr....rrr..',
        '...rrr..rrr...',
        '....rrrrrr....',
        '.....rrrr.....',
        '....rrrrrr....',
        '...rrr..rrr...',
        '..rrr....rrr..',
        '.rrr......rrr.',
        '.rr........rr.',
        '..............',
        '..............'
      ]
    },
    flame: {
      mat: { o: 'ember', y: 'gold', w: '#fee761' },
      map: [
        '..............',
        '......o.......',
        '.....ooo......',
        '....ooooo.....',
        '...ooooooo....',
        '...ooyyyoo....',
        '..ooyywyyoo...',
        '..ooyywwyyo...',
        '..ooyywwyyo...',
        '...oyywwyyo...',
        '...ooyyyoo....',
        '....ooooo.....',
        '..............',
        '..............'
      ]
    }
  };

  function buildIcons(){
    for (var id in UI_ICONS) {
      if (!A.icons[id]) A.defineIcon('ui_' + id, UI_ICONS[id]);
    }
    // Also register unprefixed aliases when the id is free, so Art.drawIcon('heart') works.
    for (var id2 in UI_ICONS) {
      if (!A.icons[id2]) A.defineIcon(id2, UI_ICONS[id2]);
    }
  }

  // ---- icon canvas helper ------------------------------------------------------
  var iconCache = {};
  function bakeIcon(id){
    if (iconCache[id]) return iconCache[id];
    var e = A.icons[id] || A.icons.__fallback;
    if (!e) return null;
    // Bake via the same pipeline as sprites: draw at 1x into a scratch canvas.
    var scratch = cv(32, 32);
    var sx = scratch.getContext('2d');
    A.drawIcon(sx, id, 0, 0, 1);
    // v2 icons are 16x16 (14x14 map + outline); legacy maps are 16x16 too.
    var out = cv(16, 16);
    var ox = out.getContext('2d');
    ox.drawImage(scratch, 0, 0);
    iconCache[id] = out;
    return out;
  }
  // Public: make an icon canvas element at a given display scale.
  A.uiIconCanvas = function(id, scale){
    scale = scale || 2;
    var src = bakeIcon(id);
    if (!src) return null;
    var c = cv(src.width * scale, src.height * scale);
    var x = c.getContext('2d');
    x.imageSmoothingEnabled = false;
    x.drawImage(src, 0, 0, c.width, c.height);
    c.style.imageRendering = 'pixelated';
    c.style.width = (src.width * scale) + 'px';
    c.style.height = (src.height * scale) + 'px';
    c.className = 'ui-icon';
    return c;
  };
  A.uiIconDataURL = function(id){
    var src = bakeIcon(id);
    return src ? src.toDataURL() : '';
  };

  // ---- boot --------------------------------------------------------------------
  function boot(){
    buildFrames();
    buildIcons();
    window.UIArt = {
      iconCanvas: A.uiIconCanvas,
      iconDataURL: A.uiIconDataURL,
      icons: UI_ICONS
    };
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();