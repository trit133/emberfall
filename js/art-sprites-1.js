// Emberfall — Sprites Part 1: hero + 10 enemies (wolf, skeleton, slime, bandit,
// troll, wraith, spider, golem, dragon, knight). The showcase goblin is the bar.
// Maps are material keys; Art.defineSprite adds the ink outline and top-left shading.
// Enemies face LEFT, the hero faces RIGHT.
(function(){
  var A = window.Art;

  // ---------------------------------------------------------------- hero
  // Young traveller: hooded rust cloak, ember scarf, short sword, boots. Faces right.
  A.defineSprite('hero', {
    mat: { c: 'rust', h: 'skin', e: '#fee761', s: '#f77622', b: 'night', i: 'ice', g: 'gold', w: 'wood' },
    map: [
      '.......cccc.......',
      '......cccccc......',
      '.....cccccccc.....',
      '.....cchhhhcc.....',
      '.....chhhhhhc.....',
      '.....chehhehc.....',
      '.....chhhhhec.....',
      '......chhhhc......',
      '.....ssssssss.....',
      '....cccccccccc....',
      '...cccccccccccc...',
      '...cccccccccccci..',
      '...cccccccccccci..',
      '...cccccccccccci..',
      '...cccccccccccbi..',
      '...cccccccccccc...',
      '....cccccccccc....',
      '....cccccccccc....',
      '....ccc....ccc....',
      '....bbb....bbb....',
      '....bbb....bbb....',
      '...bbbb....bbbb...'
    ]
  });

  // ---------------------------------------------------------------- wolf
  // Lean grey wolf, low stance, readable head/ears/legs/tail, yellow eyes, white fangs. Faces left. ~30x20.
  A.defineSprite('wolf', {
    mat: { w: 'stone', k: '#181425', y: '#fee761', f: '#ffffff', d: '#262b44' },
    map: [
      'ww........................',
      'ww..................ww....',
      '.w..................ww....',
      '.w.................www....',
      '.ww...............wwww....',
      '..wwwwwwwwwwwwwwwwwww.....',
      '..wwwwwwwwwwwwwwwwwwww....',
      '.wwwwwwwwwwwwwwwwwwwwww...',
      '.wwwwwwwwwwwwwwwwwwwwww...',
      'wwwwwwwwwwwwwwwwwwwwww....',
      'wwwwwwwwwwwwwwwwwwww......',
      '.wwwwwwwwwwwwwwww.........',
      '..wwwwwwwwwwwwww..........',
      '..wwwwwwwwwwww............',
      '..www..www..www...........',
      '..www..www..www...........',
      '..www..www..www...........',
      '..www..www..www...........',
      '..www..www..www...........',
      '..www..www..www...........'
    ]
  });

  // ---------------------------------------------------------------- slime
  // Frosty blue slime with glossy highlight, cute but menacing face, drips. Faces left.
  A.defineSprite('slime', {
    mat: { b: 'ice', h: '#ffffff', e: '#fee761', m: '#181425' },
    map: [
      '.....bbbb.....',
      '....bbbbbb....',
      '...bbbbbbbb...',
      '..bbhbbbbbbb..',
      '..bhbbbbbbbb..',
      '.bbbbbbbbbbbb.',
      '.bbebbbbbebbb.',
      '.bbebbbbbebbb.',
      '.bbbbbbbbbbbb.',
      '.bbbbmmmmbbbb.',
      '.bbbbbbbbbbbb.',
      '..bbbbbbbbbb..',
      '..bbbbbbbbbb..',
      '...bbbbbbbb...',
      '....b..b..b...'
    ]
  });

  // ---------------------------------------------------------------- bandit
  // Hooded bandit with mask, leather gear, dagger, coin pouch. Faces left.
  A.defineSprite('bandit', {
    mat: { l: 'wood', m: '#181425', e: '#fee761', d: 'ice', g: 'gold' },
    map: [
      '.....llll.....',
      '....llllll....',
      '....llllll....',
      '....mllllm....',
      '....lellelm...',
      '....llllll....',
      '.....llll.....',
      '....llllll....',
      '...llllllll...',
      '..llllllllll..',
      '..ll.ll.ll.l..',
      '..ll.ll.ll.ld.',
      '..ll.ll.ll.ld.',
      '..gg.ll.ll.ld.',
      '..gg.ll.ll....',
      '..gg.ll.ll....',
      '.....ll.ll....',
      '.....ll.ll....',
      '.....ll.ll....',
      '.....ll.ll....'
    ]
  });

  // ---------------------------------------------------------------- troll
  // Hulking mossy troll with club and tusks. Faces left. ~34x36.
  A.defineSprite('troll', {
    mat: { g: 'leaf', e: '#fee761', t: '#ffffff', c: 'wood', r: 'rust' },
    map: [
      '..........gggg..........',
      '.........gggggg.........',
      '........ggeeegg.........',
      '........ggggggg.........',
      '.........ggggg..........',
      '........ggggggg.........',
      '.......ggggggggg........',
      '......ggggggggggg.......',
      '.....ggggggggggggg......',
      '....ggggggggggggggg.....',
      '...ggggggggggggggggg....',
      '...ggggggggggggggggg....',
      '..ggggggggggggggggggg...',
      '..ggggggggggggggggggg...',
      '..ggggggggggggggggggg...',
      '..ggggggggggggggggggg...',
      '..ggggggggggggggggggg...',
      '..ggggggggggggggggggg...',
      '..ggggggggggggggggggg...',
      '..ggggggggggggggggggg...',
      '..ggggggggggggggggggg...',
      '...gggggggggggggggggg...',
      '...ggggggggggggggggg....',
      '....ggggggggggggggg.....',
      '.....ggggggggggggg......',
      '......ggggggggggg.......',
      '.......ggggggggg........',
      '........ggggggg.........',
      '.........ggggg..........',
      '..........ggg...........',
      '...........g............'
    ]
  });

  // ---------------------------------------------------------------- wraith
  // Tattered violet ghost with glowing eyes, wispy tail (no legs). Faces left.
  A.defineSprite('wraith', {
    mat: { v: 'violet', e: '#2ce8f5', h: '#ffffff' },
    map: [
      '.....vvvv.....',
      '....vvvvvv....',
      '...vvvvvvvv...',
      '..vvevvevvv...',
      '..vvvvvvvvv...',
      '..vvvhhhhvv...',
      '...vvvvvvv....',
      '....vvvvv.....',
      '...vvvvvvv....',
      '..vvvvvvvvv...',
      '..vvvvvvvvv...',
      '..vvvvvvvvv...',
      '...vvvvvvv....',
      '....vvvvv.....',
      '.....vvv......',
      '......v.......'
    ]
  });

  // ---------------------------------------------------------------- spider
  // Big bog spider with 8 legs, many red eyes, dark violet body. Faces left.
  A.defineSprite('spider', {
    mat: { v: 'violet', d: '#181425', r: '#ff0044' },
    map: [
      'd..............d',
      'dd............dd',
      '.dd..........dd.',
      '..ddvvvvvvvvdd..',
      '..dvvvvvvvvvvd..',
      '...vvrrvrrvvv...',
      '...vvvvvvvvvv...',
      '...vvrrrrrrvv...',
      '...vvvvvvvvvv...',
      '..dvvvvvvvvvvd..',
      '.dd.vvvvvvvv.dd.',
      'dd...vvvvvv...dd',
      'd.....vvvv.....d'
    ]
  });

  // ---------------------------------------------------------------- golem
  // Stone golem with glowing blue rune cracks. Big silhouette ~36x38. Faces left.
  A.defineSprite('golem', {
    mat: { s: 'stone', b: '#2ce8f5', e: '#fee761', d: '#181425' },
    map: [
      '..........ssss..........',
      '.........ssssss.........',
      '........ssssssss........',
      '........sbssbss........',
      '........ssssssss........',
      '.........ssssss.........',
      '........ssssssss........',
      '.......ssssssssss.......',
      '......ssssssssssss......',
      '.....ssssssssssssss.....',
      '....ssssssssssssssss....',
      '...ssssssssssssssssss...',
      '..ssssssssssssssssssss..',
      '..ssssssssssssssssssss..',
      '..ssssssssssssssssssss..',
      '..ssssssssssssssssssss..',
      '..ssssssssssssssssssss..',
      '..ssssssssssssssssssss..',
      '..ssssssssssssssssssss..',
      '..ssssssssssssssssssss..',
      '..ssssssssssssssssssss..',
      '...ssssssssssssssssss...',
      '...ssssssssssssssssss...',
      '....ssssssssssssssss....',
      '.....ssssssssssssss.....',
      '......ssssssssssss......',
      '.......ssssssssss.......',
      '........ssssssss........',
      '.........ssssss.........',
      '..........ssss..........'
    ]
  });

  // ---------------------------------------------------------------- dragon
  // Biggest sprite 40x40. Ember/rust scales, wings up, glowing eyes, fire in jaw. Faces left.
  A.defineSprite('dragon', {
    mat: { r: 'rust', g: 'gold', e: 'ember', f: '#fee761', y: '#fee761', w: 'violet' },
    map: [
      '.....rr.........................',
      '....rrrr.......................',
      '...rrrrrr......................',
      '..rrrrrrrr.....................',
      '..rrrrrrrrr....................',
      '.rrrrrrrrrrr...................',
      '.rrrrrrrrrrrr..................',
      'rrrrrrrrrrrrrr.................',
      'rrrrrrrrrrrrrrr................',
      '.rrrrrrrrrrrrrr...............',
      '..rrrrrrrrrrrrr................',
      '...rrrrrrrrrrrr...............',
      '....rrrrrrrrrrr................',
      '.....rrrrrrrrrr...............',
      '......rrrrrrrrr................',
      '.......rrrrrrrr................',
      '........rrrrrrr.................',
      '.........rrrrr..................',
      '..........rrr...................',
      '...........r....................',
      '............y...................',
      '...........fff..................',
      '..........fffff.................',
      '.........fffffff................',
      '........fffffffff...............',
      '.......fff.fff.fff..............',
      '......rr...rr...rr..............',
      '.....rr.....rr.....rr............',
      '....rr.......rr.......rr.........',
      '...rr.........rr.........rr......',
      '..rr...........rr...........rr...',
      '.rr.............rr...........rr..',
      'rr...............rr...........rr.',
      'r.................rr...........r.',
      '...................rr..........',
      '....................rr.........',
      '.....................rr........',
      '........................rr.....',
      '..........................rr...',
      '............................rr.'
    ]
  });

  // ---------------------------------------------------------------- knight
  // Shattered armour with broken cape, greatsword, glowing visor slit. Faces left.
  A.defineSprite('knight', {
    mat: { s: 'stone', c: 'blood', g: '#2ce8f5', w: 'ice' },
    map: [
      '.....ssss.....',
      '....ssssss....',
      '....ssssss....',
      '....sggggs....',
      '....ssssss....',
      '.....ssss.....',
      '....ssssss....',
      '...ssssssss...',
      '..ssssssssss..',
      '..ssssssssss..',
      '..cc.ssss.cc..',
      '..cc.ssss.cc..',
      '..cc.ssss.cc..',
      '..cc.ssss.cc..',
      '..cc.ssss.cc..',
      '..cc.ssss.cc..',
      '..cc.ssss.cc..',
      '..cc.ssss.cc..',
      '.....ssss.....',
      '.....ssss.....',
      '.....ssss.....',
      '.....ssss.....',
      '....ss..ss....',
      '....ss..ss....',
      '....ss..ss....',
      '....ss..ss....'
    ]
  });

  // ---------------------------------------------------------------- skeleton
  // Bone frame, visible ribs, rusted blade, ember pupils. Faces left.
  A.defineSprite('skeleton', {
    mat: { b: 'bone', k: '#181425', e: '#f77622', r: 'rust' },
    map: [
      '.....bbbb.....',
      '....bbbbbb....',
      '....bkbbkb....',
      '....bebbeb....',
      '....bbbbbb....',
      '.....bbbb.....',
      '....bbbbbb....',
      '...bbbbbbbb...',
      '...b.bbbb.b.r.',
      '...bbbbbbbbrr.',
      '...b.bbbb.brr.',
      '...bbbbbbbb...',
      '....bbbbbb....',
      '....bb..bb....',
      '....bb..bb....',
      '....bb..bb....',
      '....bb..bb....',
      '...bbb..bbb...'
    ]
  });
})();