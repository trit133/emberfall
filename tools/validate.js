// Validates the Emberfall story data. Run from the project root: node tools/validate.js
const vm = require("vm");
const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "..", "data");
const w = {};
w.window = w;
vm.createContext(w);

for (const f of fs.readdirSync(dataDir).filter((f) => f.endsWith(".js"))) {
  try {
    vm.runInContext(fs.readFileSync(path.join(dataDir, f), "utf8"), w, { filename: f });
  } catch (e) {
    console.log("LOAD ERROR in data/" + f + ": " + e.message);
  }
}

const N = w.STORY.nodes, I = w.ITEMS, E = w.ENEMIES;
const keys = Object.keys(N);
const missing = new Set(), bad = [];
let endings = 0;

for (const k of keys) {
  const n = N[k];
  if (n.ending) { endings++; continue; }
  if ((n.choices || []).length < 2) bad.push(k + ": fewer than 2 choices");
  for (const c of n.choices || []) {
    for (const t of [c.goto, c.fight && c.fight.win, c.fight && c.fight.lose]) if (t && !N[t]) missing.add(t);
    if (c.fight && !E[c.fight.enemy]) bad.push(k + ": unknown enemy " + c.fight.enemy);
    const items = [...(c.gives || []), ...(c.takes || []), c.requires && c.requires.item].filter(Boolean);
    for (const i of items) if (!I[i]) bad.push(k + ": unknown item " + i);
  }
}

const seen = new Set(), queue = [w.STORY.start || "intro"];
while (queue.length) {
  const k = queue.pop();
  if (!k || seen.has(k) || !N[k]) continue;
  seen.add(k);
  for (const c of N[k].choices || []) queue.push(c.goto, c.fight && c.fight.win, c.fight && c.fight.lose);
}

console.log(JSON.stringify({
  nodes: keys.length,
  endings,
  items: Object.keys(I).length,
  enemies: Object.keys(E).length,
  missing: [...missing],
  unreachable: keys.filter((k) => !seen.has(k)),
  bad,
}, null, 1));
