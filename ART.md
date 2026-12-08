# Emberfall — Art & UI Direction

Every worker touching visuals follows this file. The reference pieces in `js/art-showcase.js` (forest scene, goblin, sword icon) are the quality bar. Match or beat them.

## Mood

A cold, dying world where the only warm things are fire, gold and people. Cool night-blue and stone dominate. Warm ember orange and gold are rare accents, saved for light sources, the Ember, treasure and important UI. Think SNES-era JRPG meets a moody indie pixel game: readable silhouettes, layered depth and always something gently moving.

## Palette

Use only the colours in `Art.RAMPS` (Endesga 32). Each ramp runs dark to light: `night, wood, skin, flesh, ember, gold, leaf, pine, water, ice, sand, stone, iron, violet, blood, bone, rust`. `#181425` (ink) is the outline and darkest shadow colour. No other hex colours in new art.

## Toolkit (js/art-core.js)

| Call | Use |
|---|---|
| `Art.defineScene(id, fn(ctx,t))` | Register a scene. Draw in a **320x180** space. `t` = seconds, for animation. |
| `Art.gradient(ctx,x,y,w,h,[colors])` | Dithered vertical gradient, for skies, water and ground. |
| `Art.dither(ctx,x,y,w,h,a,b,amount)` | Ordered-dither blend of two colours. |
| `Art.ridge(ctx,{y,amp,seed,scale,color,rim})` | Noisy hill/mountain silhouette down to the bottom. Stack 3+ for depth. |
| `Art.pine / Art.tree / Art.rock` | Shaded scenery props, lit from the top-left. |
| `Art.disc(ctx,cx,cy,rx,ry,color)` | Pixel circle or ellipse. |
| `Art.glow(ctx,x,y,r,color,strength)` | Soft light. Draw after the scenery it lights. |
| `Art.stars(ctx,count,seed,t,maxY)` | Twinkling stars. |
| `Art.particles(ctx,kind,t,{count,seed,x,y,w,h})` | `embers, snow, fireflies, dust, bubbles, rain, leaves, motes`. |
| `Art.water(ctx,x,y,w,h,t)` | Shimmering water. |
| `Art.vignette(ctx,1)` | Dark edges. Call last in every scene. |
| `Art.rng(seed)`, `Art.noise(x,seed)` | Deterministic randomness. Never use Math.random in art; it flickers. |
| `Art.defineSprite(id,{mat,map})` | Sprite from a character map. Auto outline and top-left shading (see below). |
| `Art.defineIcon(id,{mat,map})` | Same for 14x14 icons (16x16 with the outline). |

## Scene rules (320x180)

1. **At least 5 depth layers**: sky, far silhouettes, mid layer, ground/floor, and foreground framing (trunks, pillars, rocks or arches at the edges). Back layers are darker and bluer; the foreground is darkest.
2. **A light source with `Art.glow`**: moon, torch, window, crystal, lava, the Ember.
3. **Ambient animation driven by `t`**: particles, flicker, water shimmer, swaying, drifting fog. Something always moves.
4. **Texture**: dither the large flat areas. No big single-colour rectangles.
5. **Horizon around y=100–125** and a clear, darker band at the bottom (y 150–180). The UI may overlap that band; keep important detail out of it.
6. Finish with `Art.vignette(ctx, 1)`.
7. Each scene must be recognisable at a glance: village = snowy houses with warm windows; tavern = interior, hearth and tables; swamp = murky water, dead trees, fog; and so on.

## Sprite rules

- Enemies are about **28–40 px tall** (map size up to 40x40). The hero is about 24x32, facing right. Enemies face left.
- Map characters are material keys. A ramp name (`leaf`, `rust`, `stone`…) gets automatic shading. A `#hex` value is a flat colour, for eyes, glints and mouths.
- Use **3–6 materials** per sprite. Give eyes a bright flat colour. Leave the outline to the pipeline (don't draw it).
- Clear silhouette first: big readable shapes, at least 2 px thick limbs, no single-pixel noise.
- Bosses are bigger (36–40 px) and have a glowing feature (eyes, core, crown).

## Icon rules

- 14x14 maps through `Art.defineIcon`, which adds the outline to make 16x16. One clear object, angled diagonally where it fits, with a highlight from the top-left.

## UI rules

- **Fonts** (self-hosted in `fonts/`, OFL licence): `Silkscreen` for labels, buttons, headings and numbers; `Pixelify Sans` for story text (17–19px, line-height 1.6).
- **Everything framed**: panels use pixel-art 9-slice frames (CSS `border-image` built from canvas data URLs), with an ink outline, a stone/wood border and gold corner studs. No plain CSS rounded rectangles.
- **Text panel**: dark parchment/stone panel with an inner bevel. Choices are pixel buttons with hover and pressed states, a small icon per type (sword = fight, lock = locked, footprints = travel, sparkle = gives an item), and an animated arrow cursor on hover or keyboard focus.
- **HUD**: hero portrait, heart HP bar, sword/shield/coin stat icons in pixel art, and a pixel backpack button (no emoji anywhere).
- **Feedback**: screen shake and white flash on hits, floating damage numbers, toasts with item icons, and fade/wipe transitions between scenes.
- **Colours**: UI uses the same palette. Gold `#feae34` for emphasis and the focused choice, ember `#f77622` for danger, ice `#c0cbdc` for body text on dark panels.
- **Phone first**: everything works at 390px wide, with 44px+ touch targets.
