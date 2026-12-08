// Checks that every required flag is set somewhere, and that no node uses the bogus setFlag2 key.
// Run from the project root: node tools/flagcheck.js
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

const set = new Set(), required = new Set(), setFlag2 = [];
const add = (v) => [].concat(v || []).forEach((f) => set.add(f));

for (const [id, n] of Object.entries(w.STORY.nodes)) {
  if ("setFlag2" in n) setFlag2.push(id);
  add(n.setFlag);
  if (n.onEnter) add(n.onEnter.setFlag);
  for (const c of n.choices || []) {
    add(c.setFlag);
    if (c.requires && c.requires.flag) required.add(c.requires.flag);
  }
}

console.log("never set:", [...required].filter((f) => !set.has(f)));
console.log("setFlag2:", setFlag2);
