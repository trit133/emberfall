// Simulates every enemy against three gear tiers using the engine's combat rules.
// Run from the project root: node tools/balance.js
// Player AI: drinks a healing_potion (+10) below 35% HP while it has one, otherwise attacks.
const vm = require("vm");
const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "..", "data");
const w = {};
w.window = w;
vm.createContext(w);
for (const f of fs.readdirSync(dataDir).filter((f) => f.endsWith(".js"))) {
  vm.runInContext(fs.readFileSync(path.join(dataDir, f), "utf8"), w, { filename: f });
}
const ITEMS = w.ITEMS, ENEMIES = w.ENEMIES;

// Gear a player plausibly holds at each stage. Edit these if the item list changes.
const TIERS = {
  early: [],
  mid: ["rusty_sword", "oak_shield", "hide_armor"],
  late: ["hunters_axe", "scale_mail", "mountain_mail", "ember_amulet"],
};
const POTIONS = { early: 1, mid: 2, late: 2 };

function stats(itemIds) {
  const p = { hp: 20, atk: 3, def: 1 };
  for (const id of itemIds) {
    const i = ITEMS[id];
    if (!i) { console.log("WARNING: unknown tier item " + id); continue; }
    p.atk += i.atk || 0;
    p.def += i.def || 0;
    p.hp += i.maxHp || 0;
  }
  return p;
}

const roll = () => Math.floor(Math.random() * 3);

function winRate(e, p, potions, runs = 4000) {
  let wins = 0;
  for (let n = 0; n < runs; n++) {
    let hp = p.hp, eh = e.hp, pots = potions, turn = 0, poison = 0;
    for (;;) {
      turn++;
      if (hp < p.hp * 0.35 && pots > 0) { hp = Math.min(p.hp, hp + 10); pots--; }
      else {
        eh -= Math.max(1, p.atk - e.def + roll());
        if (eh <= 0) { wins++; break; }
      }
      if (e.special === "regen") eh = Math.min(e.hp, eh + 2);
      const attacks = e.special === "double" && turn % 3 === 0 ? 2 : 1;
      for (let a = 0; a < attacks; a++) {
        const d = Math.max(1, e.atk - p.def + roll());
        hp -= d;
        if (e.special === "drain") eh = Math.min(e.hp, eh + d);
        if (e.special === "poison" && !poison) poison = 3;
      }
      if (poison > 0) { hp--; poison--; }
      if (hp <= 0 || turn > 200) break;
    }
  }
  return Math.round((wins / runs) * 100);
}

const tierStats = Object.fromEntries(Object.entries(TIERS).map(([t, ids]) => [t, stats(ids)]));
console.log("Tier stats:", JSON.stringify(tierStats));
console.log("enemy".padEnd(16) + "hp  atk def special  early  mid  late");
const rows = Object.entries(ENEMIES).sort((a, b) => a[1].hp * a[1].atk - b[1].hp * b[1].atk);
for (const [id, e] of rows) {
  const r = Object.keys(TIERS).map((t) => String(winRate(e, tierStats[t], POTIONS[t])).padStart(4) + "%");
  console.log(id.padEnd(16) + String(e.hp).padEnd(4) + String(e.atk).padEnd(4) + String(e.def).padEnd(4) + (e.special || "").padEnd(9) + r.join(" "));
}
