// Emberfall — reference art. These three pieces set the quality bar described in ART.md.
// Loaded after the other art files, so they override older versions of the same ids.
(function(){
  var A = window.Art, R = A.RAMPS;

  // Reference scene: the forest. Layers back to front: sky, far ridge, distant pines,
  // mid pines, ground and path, framing foreground trunks, light, particles, vignette.
  A.defineScene('forest', function(ctx, t){
    A.gradient(ctx, 0, 0, 320, 110, ['#181425', '#262b44', '#3a4466', '#68386c']);
    A.stars(ctx, 40, 21, t, 60);
    A.disc(ctx, 250, 34, 9, 9, '#c0cbdc');
    A.disc(ctx, 253, 32, 8, 8, '#8b9bb4');
    A.glow(ctx, 250, 34, 22, '#8b9bb4', 0.35);
    A.ridge(ctx, { y: 104, amp: 22, seed: 4, scale: 0.02, color: '#262b44', rim: '#3a4466' });
    for (var i = 0; i < 22; i++) A.pine(ctx, i * 15 + (i * 7 % 9), 118, 26 + (i * 13 % 14), ['#181425', '#193c3e', '#193c3e', '#265c42']);
    A.rect(ctx, 0, 116, 320, 64, '#193c3e');
    for (var j = 0; j < 9; j++) A.pine(ctx, j * 38 + 10, 138, 46 + (j * 17 % 20), R.pine);
    A.gradient(ctx, 0, 134, 320, 46, ['#265c42', '#193c3e', '#181425']);
    // dirt path winding toward the viewer
    for (var y = 134; y < 180; y++) {
      var k = (y - 134) / 46, cx = 160 + Math.sin(k * 2.2) * 30, half = 6 + k * 38;
      A.rect(ctx, cx - half, y, half * 2, 1, '#3e2731');
      A.rect(ctx, cx - half + 2, y, half * 2 - 4, 1, '#733e39');
      if (y % 3 === 0) A.px(ctx, cx - half * 0.4 + (y * 7 % 11), y, '#b86f50');
    }
    // grass tufts along the path edges
    for (var g = 0; g < 40; g++) {
      var gy = 138 + (g * 37 % 40), gk = (gy - 134) / 46, gx = 160 + Math.sin(gk * 2.2) * 30 + (g % 2 ? 1 : -1) * (8 + gk * 40);
      A.px(ctx, gx, gy, '#3e8948'); A.px(ctx, gx + 1, gy - 1, '#63c74d'); A.px(ctx, gx - 1, gy - 1, '#3e8948');
    }
    // framing foreground trunks
    [[8, 10], [300, 12]].forEach(function(tr){
      A.rect(ctx, tr[0] - tr[1] / 2, 0, tr[1], 180, '#3e2731');
      A.rect(ctx, tr[0] - tr[1] / 2, 0, 3, 180, '#733e39');
      for (var b = 0; b < 180; b += 9) A.px(ctx, tr[0] + (b % 4) - 2, b, '#181425');
    });
    A.glow(ctx, 160, 128, 46, '#3e8948', 0.5);
    A.particles(ctx, 'fireflies', t, { count: 14, seed: 8, y: 90, h: 70 });
    A.vignette(ctx, 1);
  });

  // Reference sprite: goblin. Lowercase keys are materials; ramp names get auto-shading and an outline.
  A.defineSprite('goblin', {
    mat: { g: 'leaf', y: '#fee761', k: '#181425', r: 'rust', d: 'stone', w: 'wood', t: '#ead4aa' },
    map: [
      '.........gg.....gg......',
      '........ggg.....ggg.....',
      '.........ggggggggg......',
      '........ggggggggggg.....',
      '.......gggykgggykggg....',
      '.......ggggggggggggg....',
      '........gggtgtgtggg.....',
      '.........ggggggggg......',
      '..........ggggggg.......',
      '........rrrrrrrrrrr.....',
      '.......rrrrrrrrrrrrr....',
      '......grrrrrrrrrrrrrg...',
      '.....ggrrrrrrrrrrrrrgg..',
      '....gg.rrrrrrrrrrrrr.gd.',
      '....g..rrrrwwwwwrrrr..dd',
      '.......rrrrrrrrrrrrr..d.',
      '........rrrrrrrrrrr..w..',
      '........ggg.....ggg.....',
      '........ggg.....ggg.....',
      '........ggg.....ggg.....',
      '.......gggg.....gggg....',
      '......wwwww.....wwwww...'
    ]
  });

  // The hero, facing right: hood, face, ember scarf trailing behind, cloak over tunic, sword forward.
  A.defineSprite('hero', {
    mat: { h: 'rust', f: 'skin', e: '#181425', s: '#f77622', S: '#feae34', t: 'wood', l: '#3e2731', w: 'ice', g: 'gold', b: 'night', p: 'stone' },
    map: [
      '.........hhhhh..........',
      '........hhhhhhh.........',
      '.......hhhhhhhhh........',
      '.......hhhhffffff.......',
      '......hhhhfffffff.......',
      '......hhhhffefffef......',
      '......hhhhfffffffff.....',
      '.......hhhffffffff......',
      '..ss....hsSssssssh......',
      '.sss...hhsssssssshh.....',
      'ss....hhhtttttttthhh....',
      '.....hhhhttttttttthh....',
      '.....hhhhtttttttttffg...',
      '.....hhhhtttttttttffgg.w',
      '.....hhhhllllllllll..gww',
      '.....hhhhtttttttttt.www.',
      '....hhhhhtttttttttt.ww..',
      '....hhhhhtttttttttt.w...',
      '....hhhhhtttttttttt.....',
      '...hhhhhhtttttttttt.....',
      '...hhhhhh.ttt..ttt......',
      '...hhhhh..ttt..ttt......',
      '..hhhhh...ttt..ttt......',
      '..hhhh....ttt..ttt......',
      '..........bbb..bbb......',
      '..........bbb..bbb......',
      '.........bbbb.bbbbb.....',
      '.........bbbbbbbbbb.....'
    ]
  });

  // Troll, facing left: small head pushed forward with tusks, hunched mossy body, club over the shoulder.
  A.defineSprite('troll', {
    mat: { g: 'leaf', y: '#fee761', k: '#181425', t: '#ead4aa', r: 'rust', w: 'wood', n: 'skin' },
    map: [
      '..........................ww......',
      '.........................wwww.....',
      '........................wwwww.....',
      '.......................wwwww......',
      '......................wwwww.......',
      '.....gggggg..........wwww.........',
      '....gggggggg........wwww..........',
      '...ggykggykgg......wwww...........',
      '...gggggggggg.....gggg............',
      '...ggtggggtgggg..ggggg............',
      '....gtggggtggggggggggg............',
      '.....ggggggggggggggggggg..........',
      '......gggggggggggggggggggg........',
      '.....ggggggggggggggggggggggg......',
      '....gggggggggggggggggggggggg......',
      '...gggg.ggggggggggggggggggggg.....',
      '..gggg..gggggggggggggggggggggg....',
      '..ggg...gggggggggggggggggggggg....',
      '..ggg...ggggggggggggggggggggggg...',
      '..gggg..gggggggggggggggggggggg....',
      '...gggg.gggggggggggggggggggggg....',
      '....ggg..ggggggggggggggggggggg....',
      '.........rrrrrrrrrrrrrrrrrrrr.....',
      '.........rrrrrrrrrrrrrrrrrrrr.....',
      '..........rrrrrrrrrrrrrrrrrr......',
      '..........gggggg......gggggg......',
      '..........gggggg......gggggg......',
      '..........gggggg......gggggg......',
      '..........ggggg........ggggg......',
      '.........gggggg........gggggg.....',
      '........ggggggg........ggggggg....',
      '........gggggggg......gggggggg....'
    ]
  });

  // Stone golem: blocky body of stacked stones with dark seams, glowing rune crack and eyes, huge fists.
  A.defineSprite('golem', {
    mat: { s: 'stone', d: '#262b44', c: '#2ce8f5', C: '#0099db' },
    map: [
      '..............ssssssss..............',
      '..............ssssssss..............',
      '.............sscsssscss.............',
      '.............ssssssssss.............',
      '..............ssssssss..............',
      '......sssssssdssssssssdsssssss......',
      '....sssssssssdssssssssdsssssssss....',
      '...ssssssssssddddddddddssssssssss...',
      '...ssssssdssssssCsssssssssdssssss...',
      '...sssssssdsssssscsssssssdsssssss...',
      '...ssssssssddddddccddddddssssssss...',
      '...ssssss..sssssssscsssssss.sssss...',
      '...ssssss..ssssssssCcssssss.sssss...',
      '...ssssss..dddddddddcdddddd.sssss...',
      '...ssssss..sssssssssCsssss..sssss...',
      '...ssssss..ssssssscssssssss.sssss...',
      '...sssss...ddddddcCdddddddd..ssss...',
      '...sssss...sssssssssssssss...ssss...',
      '..ssssss...sssssssssssssss...sssss..',
      '..ssssss...ddddddddddddddd...sssss..',
      '.sssssss....sssssssssssss....ssssss.',
      'ssssssss....sssssssssssss....sssssss',
      'ssssssss....sssss...sssss....sssssss',
      'ssssssss....sssss...sssss....sssssss',
      '.ssssss.....sssss...sssss.....sssss.',
      '............sssss...sssss...........',
      '...........ssssss...ssssss..........',
      '..........sssssss...sssssss.........',
      '..........ddddddd...ddddddd.........'
    ]
  });

  // Ember dragon, facing left: horned head with fire in its jaw, neck, scaled body with gold belly,
  // bat wings raised behind, clawed legs and a spiked tail curling off to the right.
  A.defineSprite('dragon', {
    mat: { r: 'rust', b: 'gold', v: 'violet', e: '#fee761', f: '#f77622', F: '#fee761', k: '#181425', h: 'bone' },
    map: [
      '..........................v.......v.......',
      '.........................vv......vv.......',
      '........................vvv.....vvv.......',
      '.......................vvvv....vvvv.......',
      '......................vvvvv...vvvvv.......',
      '.....................vvvvvv..vvvvvv.......',
      '....................vvvvvvv.vvvvvvv.......',
      '...h..h............vvvvvvvvvvvvvvvv.......',
      '...hh.hh..........vvvvvvvvvvvvvvvvv.......',
      '....rrrrr........vvvvvvvvvvvvvvvvvv.......',
      '...rrrrrrr......vvvvvvvvvvvvvvvvvv........',
      '..rrekrrrrr.....vvvvvvvvvvvvvvvvv.........',
      '.rrrrrrrrrrr.....rrrrrrrrrrrrrr...........',
      'rrrrrrrrrrrrr...rrrrrrrrrrrrrrrr..........',
      'FfF.....rrrrr..rrrrrrrrrrrrrrrrrr.........',
      'fFff.rrrrrrrr.rrrrrrrrrrrrrrrrrrrr........',
      '.ffrrrrrrrrr..rrrrrrrrrrrrrrrrrrrrr.......',
      '..rrrrrrrrr..rrrrbbbbbbbbbbbrrrrrrr.......',
      '.........rrrrrrrbbbbbbbbbbbbbrrrrrrr......',
      '..........rrrrrbbbbbbbbbbbbbbrrrrrrrr.....',
      '...........rrrrbbbbbbbbbbbbbbrrrrrrrrr....',
      '............rrrbbbbbbbbbbbbbrrrrrrrrrrr...',
      '............rrrrbbbbbbbbbbbrrrrrrrr.rrrr..',
      '.............rrrrrrrrrrrrrrrrrrrr....rrrr.',
      '.............rrrr..rrrr...rrrr..rrr...rrr.',
      '.............rrrr..rrrr...rrrr..rrr....rr.',
      '............rrrr..rrrr...rrrr...rrr...rrr.',
      '............rrr...rrr....rrr....rrr..rrrr.',
      '...........hhh...hhh....hhh....hhh..rrrr..',
      '...........h.h...h.h....h.h....h.h.rrrrh..',
      '...................................rrhhh..'
    ]
  });

  // Bog serpent, facing left: raised hooded head with forked tongue over a thick coiled body.
  A.defineSprite('serpent', {
    mat: { g: 'leaf', b: 'sand', y: '#fee761', k: '#181425', t: '#e43b44' },
    map: [
      '......gggg..................',
      '.....gggggg.................',
      '....ggykgggg................',
      't..gggggggggg...............',
      '.ttggggggggggg..............',
      't...gggbbggggg..............',
      '.......gbbgggg..............',
      '.........gbggg..............',
      '.........ggbgg..............',
      '..........gbggg.............',
      '..........ggbgg.............',
      '...........gbggg............',
      '......ggggggbgggggggg.......',
      '....gggggggggbgggggggggg....',
      '...gggbbbbbbbbbbbbbbbbbgg...',
      '..gggbbggggggggggggggbbggg..',
      '..ggbbggg..........gggbbgg..',
      '..ggbbgg............ggbbgg..',
      '..gggbbgggg......ggggbbggg..',
      '...gggbbbbbbbbbbbbbbbbbggg..',
      '....gggggggggggggggggggggg..',
      '.ggggggggggggggggggggggg....',
      'gggbbbbbbbbbbbbbbbbbbbggg...',
      'gggggggggggggggggggggggg....'
    ]
  });

  // Desert scorpion, facing left: pincers forward, segmented body, tail arched over with a glowing stinger.
  A.defineSprite('scorpion', {
    mat: { s: 'sand', d: 'rust', y: '#fee761', Y: '#feae34', k: '#181425' },
    map: [
      '...............ssss.........',
      '.............ssssssss.......',
      '............ss......ss......',
      '...........yY........ss.....',
      '...........Y..........ss....',
      '.......................ss...',
      '.......................ss...',
      '......................sss...',
      '.....................sss....',
      'ss..ss..............sss.....',
      'sss.sss.....dddddddsss......',
      '.sssss....ssssssssssss......',
      '..sss....sssssssssssss......',
      '...ssssskskssssssssss.......',
      '....ssssssssdssdssdss.......',
      '......sssssssssssssss.......',
      '.....s.s.s.s.s.s.s.s........',
      '....s..s..s..s..s..s........'
    ]
  });

  // Reference icon: sword. Same pipeline as sprites; keep icons to 14x14 so the outline fits 16x16.
  A.defineIcon('sword', {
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
  });
})();
