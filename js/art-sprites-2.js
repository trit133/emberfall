// Emberfall — Sprites Part 2: 11 enemies (bat, serpent, demon, crab, mummy, scorpion,
// treant, cultist, kraken, lich, witch). The showcase goblin is the quality bar.
// Maps are material keys; Art.defineSprite adds the ink outline and top-left shading.
// Enemies face LEFT. 3-6 materials, bright flat eyes, 2px+ limbs, bosses big + glowing.
(function(){
  var A = window.Art;

  // ---------------------------------------------------------------- bat
  // Cave bat, wings spread mid-flap, violet body, red eyes, tiny white fangs. Faces left.
  A.defineSprite('bat', {
    mat: { v: 'violet', d: 'violet', r: '#ff0044', f: '#ffffff' },
    map: [
      '..d..............d..',
      '..dd............dd..',
      '..ddd..........ddd..',
      '..ddddvvvvvvdddd....',
      '..ddddvvvvvvdddd....',
      '...ddvvrrvrrvvd.....',
      '...ddvvvvvvvvvd.....',
      '....dvvfvfvfvd......',
      '.....dvvvvvvvd......',
      '......dvvvvvd.......',
      '.......dvvvd........',
      '........dvd.........',
      '.........d..........'
    ]
  });

  // ---------------------------------------------------------------- serpent
  // Coiled bog serpent with raised head, green scales, forked tongue. Faces left.
  // Coiled body (2-3 loops), raised head with eye, forked red tongue. ~28x26.
  A.defineSprite('serpent', {
    mat: { g: 'leaf', b: '#fee761', t: '#e43b44', s: 'pine' },
    map: [
      '..........gg..............',
      '.........gggg.............',
      '........ggbggg............',
      '........gggggg............',
      '.........ggggg.ttt........',
      '..........gggg.ttt........',
      '...........ggggg..........',
      '............gggg..........',
      '...........ggggg..........',
      '..........ggggggg.........',
      '.........ggggggggg........',
      '........gggg...gggg.......',
      '.......gggg.....gggg......',
      '......gggg.......gggg.....',
      '.....gggg.........gggg....',
      '....gggg...........gggg...',
      '...gggg.............gggg..',
      '...ggg...............ggg..',
      '..gggg...............ggg..',
      '..ggg.................gg..',
      '..ggg.................gg..',
      '..sgg.................gg..',
      '..ssgg...............gg...',
      '...ssgg..............gg...',
      '....ssgg.............gg...',
      '.....ssggggggggggggggg....'
    ]
  });

  // ---------------------------------------------------------------- demon
  // Frost Reaver: horned ice demon, violet skin, ice horns, glowing eyes, claws. Faces left.
  // Big boss sprite (~34x36).
  A.defineSprite('demon', {
    mat: { i: 'ice', v: 'violet', e: '#2ce8f5', c: '#c0cbdc' },
    map: [
      '...ii.........ii...',
      '...iii.......iii...',
      '....iii.....iii....',
      '....vvvvvvvvvvv....',
      '...vvvvvvvvvvvvv...',
      '..vveevvvvveevvv...',
      '..vveevvvvveevvv...',
      '..vvvvvvvvvvvvvv...',
      '..vvvvvccccvvvvv...',
      '...vvvvvvvvvvvv....',
      '....vvvvvvvvvv.....',
      '...vvvvvvvvvvvv....',
      '..vvvvvvvvvvvvvv...',
      '..vv.vvvvvvvv.vv...',
      '..vv.vvvvvvvv.vv...',
      '..cc.vvvvvvvv.cc...',
      '..cc.vvvvvvvv.cc...',
      '..cc.vvvvvvvv.cc...',
      '..cc.vvvvvvvv.cc...',
      '..cc.vvvvvvvv.cc...',
      '.....vvvvvvvv......',
      '.....vvvvvvvv......',
      '.....vv....vv......',
      '.....vv....vv......',
      '.....vv....vv......',
      '....ccc....ccc.....'
    ]
  });

  // ---------------------------------------------------------------- crab
  // Chunky crab, rust/blood shell, raised claws, eye stalks. Faces left.
  A.defineSprite('crab', {
    mat: { r: 'rust', b: 'blood', e: '#fee761', k: '#181425' },
    map: [
      '..e..........e....',
      '..ee........ee....',
      '..rr........rr....',
      '.rrrrrrrrrrrrrr...',
      'rrrrrrrrrrrrrrrr..',
      'rrrrrrrrrrrrrrrr..',
      'rrrrrrrrrrrrrrrr..',
      '.rrrrrrrrrrrrrr...',
      'bb..rrrrrrrr..bb..',
      'bbb.rrrrrrrr.bbb..',
      'bbbbrrrrrrrrbbbb..',
      '.bbbrrrrrrrrbbb...',
      '..b.rrrrrrrr.b....',
      '....rr....rr......',
      '...rr......rr.....'
    ]
  });

  // ---------------------------------------------------------------- mummy
  // Wrapped mummy, bone/sand bandages, glowing eye, trailing wraps. Faces left.
  A.defineSprite('mummy', {
    mat: { b: 'bone', s: 'sand', e: '#2ce8f5', w: '#ead4aa' },
    map: [
      '...bbbbbb.....',
      '..bbbbbbbb....',
      '..bbsbsbbb....',
      '..bbebbbb.....',
      '..bbbbbbbb....',
      '...bbbbbb.....',
      '..ssssssss....',
      '.bbbbbbbbbbb..',
      '.bbssbbssbbb..',
      '.bbbbbbbbbbb..',
      '.ssbbssbbsss..',
      '.bbbbbbbbbbb..',
      '..bbbbbbbbb...',
      '..bb.....bb...',
      '..bb.....bb...',
      '..bb.....bb...',
      '.www.....www..',
      'ww.........ww.'
    ]
  });

  // ---------------------------------------------------------------- scorpion
  // Desert scorpion, sand/gold, tail curled over body, glowing stinger. Faces left.
  // Segmented body, two pincers forward, tail arching over back with glowing gold stinger. ~28x20.
  A.defineSprite('scorpion', {
    mat: { s: 'sand', g: 'gold', e: '#fee761' },
    map: [
      '...........gg...........',
      '..........gggg..........',
      '.........gg..gg.........',
      '........gg....gg........',
      '.......gg......gg.......',
      '......gg........gg......',
      '.....gg..........gg.....',
      '....gg............gg....',
      '...gg......ssss....gg...',
      '..gg......ssssss....gg..',
      '.gg......ssssssss....gg.',
      'gg......ssssssssss....gg',
      'g......ssesssssseess...g',
      '.......ssssssssssss.....',
      '........ssssssssss......',
      '..ss.....ssssssss....ss.',
      '.ssss....ss..ss.ss...sss',
      '.ssss...ss....ss.ss..sss',
      '..ss...ss.....ss..ss.ss.',
      '.......ss......ss...ss..'
    ]
  });

  // ---------------------------------------------------------------- treant
  // Rootwarden boss: bark body, leafy crown, glowing eyes, root feet. ~36x40. Faces left.
  A.defineSprite('treant', {
    mat: { w: 'wood', l: 'leaf', e: '#fee761', r: 'rust' },
    map: [
      '......llllllll......',
      '.....llllllllll.....',
      '....llllllllllll....',
      '...llllllllllllll...',
      '...llllllllllllll...',
      '....llllllllllll....',
      '.....wwwwwwwwww.....',
      '....wwwwwwwwwwww....',
      '...wweewwwwweeww....',
      '...wweewwwwweeww....',
      '...wwwwwwwwwwwww....',
      '...wwwrrrrrrrwww....',
      '....wwwwwwwwwww.....',
      '...wwwwwwwwwwwww....',
      '..wwwwwwwwwwwwwww...',
      '..ww.wwwwwwwww.ww...',
      '..ww.wwwwwwwww.ww...',
      '..ww.wwwwwwwww.ww...',
      '..ww.wwwwwwwww.ww...',
      '..ww.wwwwwwwww.ww...',
      '..rr.wwwwwwwww.rr...',
      '..rr.wwwwwwwww.rr...',
      '.rrr.wwwwwwwww.rrr..',
      '.rr..wwwwwwwww..rr..',
      'rrr...wwwwwww...rrr.'
    ]
  });

  // ---------------------------------------------------------------- cultist
  // Hooded robe, violet, hidden face with two glowing eyes, frost-blue staff orb. Faces left.
  // Wide hooded silhouette with hood peak and flared hem. ~22x30.
  A.defineSprite('cultist', {
    mat: { v: 'violet', e: '#2ce8f5', s: 'wood', o: '#2ce8f5' },
    map: [
      '.......vv.............',
      '......vvvv............',
      '.....vvvvvv...........',
      '....vvvvvvvv..........',
      '....vveevvee..........',
      '....vvvvvvvv..........',
      '....vvvvvvvv..........',
      '.....vvvvvv...........',
      '....vvvvvvvv..........',
      '...vvvvvvvvvv.........',
      '...vvvvvvvvvv.........',
      '...vvvvvvvvvv....ss...',
      '...vvvvvvvvvv....ss...',
      '...vvvvvvvvvv....ss...',
      '...vvvvvvvvvv....ss...',
      '...vvvvvvvvvv....ss...',
      '...vvvvvvvvvv....ss...',
      '...vvvvvvvvvv....ss...',
      '...vvvvvvvvvv....ss...',
      '...vvvvvvvvvv....ss...',
      '..vvvvvvvvvvvv...ss...',
      '..vvvvvvvvvvvv...ss...',
      '..vvvvvvvvvvvv...ss...',
      '..vvvvvvvvvvvv...ss...',
      '.vvvvvvvvvvvvvv..ss...',
      '.vvvvvvvvvvvvvv..ss...',
      'vvvvvvvvvvvvvvvv..oo..',
      'vvvvvvvvvvvvvvvv..oo..',
      'vvvvvvvvvvvvvvvv......',
      'vvvvvvvvvvvvvvvv......'
    ]
  });

  // ---------------------------------------------------------------- kraken
  // Coast Kraken boss: domed head, thick curling tentacles, huge gold eye. ~40x36. Faces left.
  A.defineSprite('kraken', {
    mat: { w: 'water', g: 'gold', e: '#fee761', b: 'bone' },
    map: [
      '..........wwwwww..........',
      '........wwwwwwwwww........',
      '.......wwwwwwwwwwww.......',
      '......wwwwwwwwwwwwww......',
      '.....wwwwwggggwwwwww......',
      '.....wwwwggggggwwwww......',
      '.....wwwggeegggwwwww......',
      '.....wwwwggggggwwwww......',
      '.....wwwwwggggwwwwww......',
      '......wwwwwwwwwwwwww......',
      '.......wwwwwwwwwwww.......',
      '........wwwwwwwwww........',
      '.........wwwwwwww.........',
      '...ww....wwwwww....ww.....',
      '..wwww...wwwwww...wwww....',
      '.wwwww...wwwwww...wwwww...',
      'wwwwww...wwwwww...wwwwww..',
      'wwwww.....wwww.....wwwww..',
      'wwww.......ww.......wwww..',
      'www........ww........www..',
      'ww.........ww.........ww..',
      'w...........ww.........ww.',
      '............ww..........w.'
    ]
  });

  // ---------------------------------------------------------------- lich
  // Frost Lich — FINAL boss. Skeletal king, frost crown, tattered robe, glowing ice eyes,
  // staff with cold ember. ~36x40. Most impressive sprite. Faces left.
  A.defineSprite('lich', {
    mat: { b: 'bone', v: 'violet', i: 'ice', e: '#2ce8f5', r: 'blood', s: 'wood' },
    map: [
      '....i...i...i.......',
      '....ii..ii..ii......',
      '....iiiiiiiiii......',
      '...bbbbbbbbbbbb.....',
      '..bbebbbbbbbbbb.....',
      '..bbbbebbebbbb......',
      '..bbbbbbbbbbbb......',
      '...bbbbbbbbbb.......',
      '....bbbbbbbb........',
      '...vvvvvvvvvv..ss...',
      '..vvvvvvvvvvvv.ss...',
      '.vvvvvvvvvvvvvv.ss..',
      '.vvvrrvvvvvvvvv.ss..',
      '.vvrrrvvvvvvvvv.ss..',
      '.vvvvvvvvvvvvvv.ss..',
      '.vvvvvvvvvvvvvv.ss..',
      '.vvvvvvvvvvvvvv.ss..',
      '.vvvvvvvvvvvvvv.ss..',
      '.vvvvvvvvvvvvvv.ss..',
      '.vvvvvvvvvvvvvv.ss..',
      '..vvvvvvvvvvvv..ss..',
      '..vvvvvvvvvvvv..ss..',
      '..vvvvvvvvvvvv..ss..',
      '..vvvvvvvvvvvv..ss..',
      '..vvvvvvvvvvvv..ss..',
      '...vvvvvvvvvv...ss..',
      '...vvvvvvvvvv...ss..',
      '....vvvvvvvv....ss..',
      '....vvvvvvvv....ss..',
      '.....vvvvvv.....ss..',
      '.....vvvvvv.....ss..',
      '......vvvv......ss..',
      '......vvvv......ss..',
      '.......vv.......ss..',
      '.......vv.......ss..',
      '........v.......ss..',
      '........v......eee..',
      '........v......eee..',
      '........v.......e...',
      '........v...........'
    ]
  });

  // ---------------------------------------------------------------- witch
  // Bog Witch: pointed hat, hunched pose, crooked staff with lantern, green-grey skin. Faces left.
  A.defineSprite('witch', {
    mat: { h: 'pine', s: 'skin', e: '#fee761', w: 'wood', l: '#feae34', r: 'rust' },
    map: [
      '......hh........',
      '.....hhhh.......',
      '....hhhhhh......',
      '...hhhhhhhh.....',
      '...hhhhhhhh.....',
      '..hhhhhhhhhh....',
      '..ssssssss......',
      '..seessse.......',
      '..sssssss.......',
      '...sssss........',
      '..rrrrrrr.......',
      '.rrrrrrrrr......',
      '.rrrrrrrrr..ww..',
      '.rrrrrrrrr..ww..',
      '.rrrrrrrrr..ww..',
      '.rrrrrrrrr..ww..',
      '.rrrrrrrrr..ww..',
      '.rrrrrrrrr..ww..',
      '..rrrrrrr...ww..',
      '..rrrrrr....ll..',
      '..rrrrrr....ll..',
      '..ss..ss...ll...',
      '..ss..ss........',
      '.www..www.......'
    ]
  });
})();