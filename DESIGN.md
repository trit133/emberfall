# Emberfall — Design Document

## Part 1: Core Game Design

### Pillars
- **Branching narrative**: Every choice matters. 111 nodes, 12 endings in Part 1.
- **Warm, wry, slightly absurd fantasy tone**: Humour is a relief valve, never a substitute for danger.
- **Meaningful combat**: Fights are short, tactical, and rewarded with gear or story progress.
- **Cross-region payoffs**: Flags and items from earlier regions unlock new paths and allies later.

### Tone
Emberfall is a world that has forgotten warmth. The Ember — a sacred flame — was stolen, and winter is pouring in. The tone is warm despite the cold: people are stubborn, jokes are bad, and hope is ridiculous but necessary. Grimma Maren is right about soup. The camel is right about camels. The keeper is right about the song.

### Region Map
- **Village/Tavern/Crossroads**: Hub area. Intro, supplies, and the Seal Stone.
- **Forest** (26 nodes): blightwood, woodcutter, fox spirit, griffon, witch. Boss: rootwarden.
- **Swamp** (28 nodes): bog, hag, bargain, Bogmaw. Boss: bogmaw.
- **Mountains** (29 nodes): frost mines, giant, lantern, peak. Boss: frost_reaver.
- **Desert** (27 nodes): dunes, oasis, ruins, pharaoh. Boss: pharaoh.
- **Coast** (28 nodes): harbour, lighthouse, island, kraken. Boss: kraken.
- **Capital** (47 nodes): gate, castle, throne, crypt, tower. Boss: lich.

### Stats & Balance
- **Player**: Base hp 20, atk 3, def 1. Gear adds stats. Consumables heal or damage.
- **Damage formula**: max(1, atk - def + rand 0..2).
- **Bosses**: hp 25–45, atk 6–10, def 4–6. Beatable with gear and consumables.
- **Early enemies**: hp 6–14, atk 3–6, def 0–2. Beatable with base stats.
- **Mid enemies**: hp 13–22, atk 5–8, def 2–3. Need 1–2 gear items or consumables.

### Items (Part 1)
**Weapons**: rusty_sword (+2 atk), hunters_axe (+3 atk), thorn_dagger (+1 atk, +1 def), witch_broom (+2 atk)  
**Armor**: oak_shield (+2 def), hide_armor (+1 def, +3 hp), mountain_mail (+2 def, +2 hp), scale_mail (+3 def, +2 hp), leather_boots (+2 hp), iron_helm (+1 def)  
**Trinkets**: ember_amulet (+5 hp), lucky_ring (+1 hp), wolf_fang (+1 atk), moonstone (+3 hp), frost_shard (+2 atk)  
**Consumables**: healing_potion (heal 10), antidote_herb (heal 4), travelers_bread (heal 3), smoke_bomb (damage 6), thieves_key, ancient_map, torch, lantern, griffon_feather, goblin_skull, gold_coin, rune_scroll (damage 8), village_map, woodcutters_flute

### Enemies (Part 1)
**Early**: goblin (hp 8, atk 4, def 1), wolf (hp 9, atk 4, def 1, double), slime (hp 7, atk 3, def 0), bat (hp 6, atk 4, def 0), spider (hp 11, atk 4, def 1, poison)  
**Mid**: bandit (hp 14, atk 6, def 2), skeleton (hp 11, atk 4, def 1), scorpion (hp 13, atk 6, def 2, poison), troll (hp 18, atk 5, def 2, regen), wraith (hp 12, atk 5, def 2, drain), serpent (hp 18, atk 6, def 2, poison), cultist (hp 15, atk 6, def 2), mummy (hp 20, atk 7, def 3), witch (hp 18, atk 7, def 2)  
**Boss-adjacent**: golem (hp 26, atk 7, def 3), knight (hp 26, atk 7, def 3)  
**Bosses**: rootwarden (hp 22, atk 6, def 2, regen), bogmaw (hp 22, atk 6, def 2, regen), frost_reaver (hp 34, atk 5, def 2, drain)

### Flags (Part 1)
- `feather_kept` — took the charred feather from the village square
- `maren_blessing` — Grimma gave you the Ember Amulet
- `lore_capital` — learned about the Capital from Maren
- `vess_debt` — took Vess's key deal
- `cat_ally` — the talking cat joined you
- `sword_taken` — took the Rusty Sword
- `boots_bought` — bought Leather Boots
- `blightwood_cleared` — defeated the rootwarden
- `forest_ally` — the fox spirit helps you
- `griffon_ally` — the griffon joins you
- `witch_spared` — let the witch live
- `woodcutter_saved` — rescued the woodcutter
- `bogmaw_felled` — defeated Bogmaw
- `swamp_bargain` — made the hag's bargain
- `lantern_lit` — lit the mountain lantern
- `mountain_ally` — the giant helps you

### Endings (Part 1)
- **ending_reckless_road** (bad) — charged the bandits
- **ending_frostbite** (bad) — sat down in the blizzard
- **ending_forest_home** (bad) — went home instead of saving the world
- **ending_forest_ally** (good) — the forest's champion
- **ending_forest_blight** (bad) — the blightwood consumed you
- **ending_swamp_bargain** (bad) — the hag's deal
- **ending_swamp_felled** (good) — the swamp's liberator
- **ending_swamp_lost** (bad) — the bog keeps you
- **ending_mountain_peak** (good) — the mountain's heir
- **ending_mountain_frost** (bad) — the frost takes you
- **ending_mountain_lantern** (good) — the lantern's keeper

### Hooks for Part 2
- **Cross-region payoffs**: forest_ally, griffon_ally, witch_spared, woodcutter_saved help in the Capital.
- **Part 1 items**: ember_shard, heartwood_seed, witch_bargain, griffon_feather pay off in Part 2.
- **Seal Stone**: The gate to the Capital requires seals from the wilds. Part 2 builds the chain.
- **Capital gate**: Locked behind capital_unsealed. Part 2 unlocks it.

---

# Part 2: Desert, Coast, Capital Finale

## 1. Region summaries

### Desert (27 nodes)
- **Scenes**: desert, oasis, ruins, crossroads, ending_good, ending_bad
- **Path**: Crossroads → desert_start → oasis (well, camel, singer) → ruins (mural, wyrm, crypt) → pharaoh → flame → ending
- **Branches**: 4 internal (oasis path, camel bargain, mural reading, crypt approach)
- **Fights**: scorpion (mini), sandwyrm (mini-boss), pharaoh (boss)
- **Key items**: song_shell, sand_net, flame_key, priest_token, sun_crown, ember_twin, wyrm_scale
- **Key flags**: desert_mural, desert_bell, desert_wyrm_buried, desert_pharaoh_spared, desert_flame_found, desert_seal
- **Endings**: ending_desert_flame (good), ending_desert_sands (bad)
- **Regional seal**: desert_seal (set at ruins_flame_take)

### Coast (28 nodes)
- **Scenes**: coast, ship, underwater, crossroads, ending_good, ending_bad
- **Path**: Crossroads → coast_start → harbour (ferrywoman, singer, Tam) → lighthouse (keeper, lamp) → island → kraken → ending
- **Branches**: 4 internal (ferry vs swim, singer path, lighthouse approach, kraken resolution)
- **Fights**: crab (mini), reefshark (mini), drowned_sailor (mini), kraken (boss)
- **Key items**: whale_hook, gull_feather, song_shell, kraken_scale, lantern_oil
- **Key flags**: coast_ally, coast_singer_buried, coast_kraken_known, coast_kraken_calm, coast_lamp_lit, coast_seal
- **Endings**: ending_coast_lamp (good), ending_coast_keeper (secret), ending_coast_drowned (bad), ending_coast_promise (bad)
- **Regional seal**: coast_seal (set at coast_lamp_light or coast_lamp_shell)

### Capital (47 nodes)
- **Scenes**: capital, castle, throne, crypt, tower, ending_good, ending_bad
- **Path**: capital_gate → capital_start → castle/throne/crypt/tower → final boss → ending
- **Branches**: 4 internal (gate entry, castle approach, throne resolution, tower path)
- **Fights**: knight (mini), pharaoh (mini), cultist (mini), lich (boss)
- **Key items**: ember_twin, resistance_token
- **Key flags**: capital_seam_found, capital_test_passed, capital_resistance_ally, throne_king_met, tower_allies_called, tower_court_felled, tower_king_felled, ember_kindled, capital_unsealed
- **Endings**: ending_final_good (good), ending_final_bad (bad), ending_final_secret (secret), ending_final_capital (good), ending_final_ally (good)
- **Final boss**: lich (the king, the leak, the cup)
- **Allies**: forest_ally, griffon_ally, witch_spared, woodcutter_saved, coast_ally, desert_pharaoh_ally

---

## 2. New flags (Part 2)

### Desert flags
- `desert_mural` — read the mural's warning
- `desert_bell` — rang the sand bell
- `desert_wyrm_buried` — buried the sandwyrm properly
- `desert_pharaoh_spared` — let the pharaoh step aside
- `desert_pharaoh_ally` — the pharaoh joins you
- `desert_pharaoh_felled` — defeated the pharaoh
- `desert_flame_found` — found the Ember's twin
- `desert_seal` — regional seal (required for Seal Stone)

### Coast flags
- `coast_ally` — the gull feather ally
- `coast_singer_buried` — buried the singer properly
- `coast_kraken_known` — learned the kraken's story
- `coast_kraken_calm` — calmed the kraken with song or bell
- `coast_kraken_buried` — buried the kraken properly
- `coast_lamp_lit` — lit the lighthouse lamp
- `coast_seal` — regional seal (required for Seal Stone)

### Capital flags
- `capital_seam_found` — found the wall's seam
- `capital_test_passed` — passed the seam's test
- `capital_resistance_ally` — the resistance token
- `throne_king_met` — met King Aldric
- `throne_court_known` — learned about the court
- `throne_ember_known` — learned about the Ember
- `throne_leak_known` — learned about the leak
- `tower_allies_called` — called the allies
- `tower_court_felled` — defeated the court
- `tower_allies_won` — won with allies
- `tower_king_felled` — defeated the king
- `ember_kindled` — relit the Ember (required for secret ending)
- `capital_unsealed` — the gate is unlocked (required for capital_gate)

---

## 3. New items (Part 2)

### Desert items
- `song_shell` — a spiral shell that hums with the singer's note (icon: gem)
- `sand_net` — a net woven from desert sand (icon: scroll, +atk)
- `flame_key` — a key shaped like an inverted flame (icon: key)
- `priest_token` — the last priest's token (icon: coin)
- `sun_crown` — the pharaoh's crown, lost to the deep pool (icon: helm, +def)
- `ember_twin` — the Ember's twin, the desert's flame (icon: torch, +maxHp)
- `wyrm_scale` — a bronze scale from the sandwyrm (icon: armor, +atk)

### Coast items
- `whale_hook` — a hook that catches krakens (icon: dagger, +atk)
- `gull_feather` — a feather from the gull ally (icon: feather)
- `kraken_scale` — a gold scale from the kraken (icon: armor, +def)
- `lantern_oil` — oil for the lighthouse lamp (icon: potion)

### Capital items
- `resistance_token` — the resistance's token, warm and shaped like a flame (icon: coin)

---

## 4. New enemies (Part 2)

### Desert enemies
- `scorpion` — a giant desert scorpion (hp: 13, atk: 6, def: 2, poison)
- `sandwyrm` — a sandwyrm that sings (hp: 42, atk: 5, def: 3, double, boss)
- `pharaoh` — the last priest, the dead king (hp: 46, atk: 4, def: 3, drain, boss)

### Coast enemies
- `crab` — a giant crab (hp: 10, atk: 3, def: 3)
- `reefshark` — a reef shark (hp: 14, atk: 5, def: 2)
- `drowned_sailor` — a drowned sailor (hp: 16, atk: 5, def: 2, drain)
- `kraken` — the kraken, the sea's child (hp: 26, atk: 7, def: 3, boss)

### Capital enemies
- `knight` — the king's guard (hp: 26, atk: 7, def: 3)
- `cultist` — the court's siphon (hp: 15, atk: 6, def: 2)
- `lich` — King Aldric the Hoarder, the leak (hp: 42, atk: 9, def: 3, boss)
- `dragon` — the Ember Dragon (hp: 42, atk: 8, def: 4, boss)

---

## 5. Seal Stone design (capital_unsealed chain)

The engine's `requires` checks only ONE flag/item per choice, so `capital_unsealed` is built as a chain:

1. **Crossroads** gets a "Seal Stone" node with five circles (forest, swamp, mountain, desert, coast).
2. Each circle requires one regional seal flag (`blightwood_cleared`, `bogmaw_felled`, `lantern_lit`, `desert_seal`, `coast_seal`).
3. Pressing a seal sets a `pressed_*` flag and increments a counter (`seal_count_1`, `seal_count_2`).
4. After three seals are pressed, a choice sets `capital_unsealed` and leads to `seal_stone_complete`.
5. `seal_stone_complete` unlocks the gate road to the Capital.

**Design note**: The player needs seals from at least 3 of the 5 regions. Part 1 regions check existing flags (forest = blightwood_cleared, swamp = bogmaw_felled, mountains = lantern_lit). Desert and coast each set a seal flag (`desert_seal`, `coast_seal`). The Seal Stone accepts any combination of three seals.

---

## 6. Endings list (Part 2)

### Desert endings
- **ending_desert_flame** (good) — found the Ember's twin, the desert's flame. Reach: complete the desert path, take the flame from the pharaoh.
- **ending_desert_sands** (bad) — the sand takes you. Reach: lose to the pharaoh and stay in the crypt.

### Coast endings
- **ending_coast_lamp** (good) — lit the lighthouse lamp, the coast is safe. Reach: light the lamp with the Ember's twin or the song shell.
- **ending_coast_keeper** (secret) — stay as the keeper. Reach: light the lamp and decide to stay.
- **ending_coast_drowned** (bad) — the sea takes you. Reach: lose to the kraken and let the tide take you.
- **ending_coast_promise** (bad) — the sea keeps your story. Reach: promise to return with the flame but don't.

### Capital endings
- **ending_final_good** (good) — the Ember returns, the world warms. Reach: relight the Ember, stop the leak.
- **ending_final_bad** (bad) — the leak runs dry, the world freezes. Reach: drink from the cup, stay comfortable.
- **ending_final_secret** (secret) — the keeper of the tower. Reach: relight the Ember and stay as the keeper. Requires `ember_kindled`.
- **ending_final_capital** (good) — the Capital's champion. Reach: relight the Ember and claim the Capital.
- **ending_final_ally** (good) — the alliance's victory. Reach: relight the Ember with allies and walk out together.

---

## 7. Cross-region payoffs (Part 1 → Part 2)

Part 2 uses flags and items from Part 1:

- **forest_ally** — the fox spirit helps in the capital (tower_allies).
- **griffon_ally** — the griffon helps in the capital (tower_allies).
- **witch_spared** — the witch helps in the capital (tower_allies).
- **woodcutter_saved** — the woodcutter helps in the capital (tower_allies).
- **coast_ally** — the gull feather helps in the coast (kraken_fight).
- **desert_pharaoh_ally** — the pharaoh helps in the capital (crypt_pharaoh_come).

Part 1 items that pay off in Part 2:
- **ember_shard** — a shard of the Ember, helps in the capital.
- **heartwood_seed** — the heartwood's seed, helps in the capital.
- **witch_bargain** — the witch's bargain, helps in the capital.
- **griffon_feather** — the griffon's feather, helps in the capital.

---

## 8. Design notes

### Tone
Part 2 maintains Part 1's warm, wry, slightly absurd fantasy tone. The desert is ancient and tired. The coast is cold and patient. The capital is intact and wrong. Humour is a relief valve, never a substitute for danger.

### Balance
- Desert boss (pharaoh): hp 46, atk 4, def 3 — beatable with gear and consumables.
- Coast boss (kraken): hp 26, atk 7, def 3 — beatable with gear and consumables.
- Capital boss (lich): hp 42, atk 9, def 3 — tough but beatable with gear and consumables.
- Final boss (dragon): hp 42, atk 8, def 4 — climactic but fair.

### Balance pass
All enemies were rebalanced against three gear tiers with `node tools/balance.js` (it simulates the engine combat rules). Gear tiers: early = no gear; mid = rusty_sword + oak_shield + hide_armor; late = hunters_axe + scale_mail + mountain_mail + ember_amulet; 1–2 healing potions.

Targets (all met):
- Early enemies: ≥ 80% win at early.
- Common mid enemies: ≥ 80% win at mid.
- Regional/elite bosses: 55–85% at mid (currently 67–73%), 100% at late.
- Final bosses: lich 60%, dragon 71% at late; 0% at mid, so the finale needs real gear.
- Drainers (wraith, drowned_sailor, frost_reaver, pharaoh) have low atk and high hp, so their healing cannot outpace the player.

Final enemy stats (source of truth: data/enemies.js):

| enemy | hp | atk | def | special |
|---|---|---|---|---|
| `slime` | 7 | 3 | 0 |  |
| `bat` | 6 | 4 | 0 |  |
| `goblin` | 8 | 4 | 1 |  |
| `wolf` | 9 | 4 | 1 | double |
| `spider` | 11 | 4 | 1 | poison |
| `skeleton` | 11 | 4 | 1 |  |
| `wraith` | 12 | 5 | 2 | drain |
| `scorpion` | 13 | 6 | 2 | poison |
| `drowned_sailor` | 16 | 5 | 2 | drain |
| `bandit` | 14 | 6 | 2 |  |
| `troll` | 18 | 5 | 2 | regen |
| `cultist` | 15 | 6 | 2 |  |
| `serpent` | 18 | 6 | 2 | poison |
| `witch` | 18 | 7 | 2 |  |
| `rootwarden` | 22 | 6 | 2 | regen |
| `bogmaw` | 22 | 6 | 2 | regen |
| `mummy` | 20 | 7 | 3 |  |
| `frost_reaver` | 34 | 5 | 2 | drain |
| `golem` | 26 | 7 | 3 |  |
| `knight` | 26 | 7 | 3 |  |
| `kraken` | 26 | 7 | 3 |  |
| `pharaoh` | 46 | 4 | 3 | drain |
| `sandwyrm` | 42 | 5 | 3 | double |
| `dragon` | 42 | 8 | 4 |  |
| `lich` | 42 | 9 | 3 |  |

### Branching
- Desert: 4 internal branches, 2 endings.
- Coast: 4 internal branches, 4 endings.
- Capital: 4 internal branches, 5 endings.

### Reachability
All nodes are reachable from `intro`. The validator confirms: `missing [], unreachable [], bad []`.

---

## 9. Totals after Part 2

- **Nodes**: 279 (≥ 200 required)
- **Endings**: 23 (≥ 22 required)
- **Items**: 42
- **Enemies**: 25

---

*End of design doc. Content data lives in `data/items.js`, `data/enemies.js`, `data/story-core.js`, `data/story-desert.js`, `data/story-coast.js`, `data/story-capital.js`.*