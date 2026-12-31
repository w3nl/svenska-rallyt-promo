#!/usr/bin/env node
// Takes the tracks and the neighbours' cars from the game's own data into src/game.json: run it when either changes.
//   GAME=../svenska-rallyt node tools/data.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const GAME = path.resolve(process.env.GAME || path.join(__dirname, "..", "..", "svenska-rallyt"));
const box = {}; vm.createContext(box);
vm.runInContext(fs.readFileSync(path.join(GAME, "js/data.js"), "utf8") + ";this.LEVELS=LEVELS;this.CARS=CARS", box);
const cup = fs.readFileSync(path.join(GAME, "js/cup.js"), "utf8");
vm.runInContext(cup.match(/const CUPS = \{[\s\S]*?\n\};/)[0] + cup.match(/const DUEL = \{[\s\S]*?\n\};/)[0] + ";this.CUPS=CUPS;this.DUEL=DUEL", box);

// Where each track lies in Sweden: [latitude, longitude]. A new track needs a line here.
const PLACES = {
  smaland: [57.1, 14.4], goteborg: [57.7, 11.97], trollhattan: [58.28, 12.29], bohuslan: [58.4, 11.3], dalsland: [58.95, 12.2],
  gotakanal: [58.48, 15.53], granna: [58.02, 14.47], osterlen: [55.55, 14.2], oland: [56.75, 16.65], gotland: [57.35, 18.45],
  faro: [57.95, 19.2], stockholm: [59.33, 18.07], roslagen: [59.95, 18.75], dalarna: [60.95, 14.6], falun: [60.6, 15.63],
  varmland: [59.6, 13.4], torsby: [60.14, 13.0], hogakusten: [62.95, 18.5], jamtland: [63.0, 13.9], tannforsen: [63.44, 12.74],
  stekenjokk: [65.1, 14.45], arjeplog: [66.05, 17.89], haparanda: [65.83, 24.1], kiruna: [67.86, 20.22], abisko: [68.35, 18.83], riksgransen: [68.43, 18.13]
};
// The cars are called after Swedish animals; what those are called elsewhere
const ANIMALS = {
  Igelkott: ["hedgehog", "egel"], Uggla: ["owl", "uil"], "Räv": ["fox", "vos"], Fasan: ["pheasant", "fazant"], Vildsvin: ["wild boar", "wild zwijn"],
  "Örn": ["eagle", "arend"], Svan: ["swan", "zwaan"], Gulsparv: ["yellowhammer", "geelgors"], "Bäver": ["beaver", "bever"], "Grönfink": ["greenfinch", "groenling"],
  Ejder: ["eider", "eidereend"], Vessla: ["weasel", "wezel"], Groda: ["frog", "kikker"], Lodjur: ["lynx", "lynx"], "Mård": ["marten", "marter"],
  Hjort: ["deer", "hert"], "Tjäder": ["capercaillie", "auerhoen"], Varg: ["wolf", "wolf"], Fiskgjuse: ["osprey", "visarend"], Svala: ["swallow", "zwaluw"],
  "Björn": ["bear", "beer"], "Järv": ["wolverine", "veelvraat"], "Säl": ["seal", "zeehond"], "Duvhök": ["goshawk", "havik"]
};
// How long and how high each track is: the game works that out itself, for its table in docs/levels.md
const TABLE = {};
for (const row of fs.readFileSync(path.join(GAME, "docs/levels.md"), "utf8").split("\n")) {
  const c = row.split("|").map((x) => x.trim()), m = /maps\/(\w+)\.webp/.exec(c[2] || "");
  if (m) TABLE[m[1]] = { km: parseFloat(c[4]), laps: +c[5], up: parseFloat(c[10]) };
}
const tracks = Object.entries(box.LEVELS).map(([key, l]) => {
  if (!PLACES[key]) throw new Error(`${key}: say where it lies in PLACES`);
  if (!TABLE[key] || !(TABLE[key].km > 0)) throw new Error(`${key}: not in the game's docs/levels.md (npm run levels there)`);
  return { key, ...TABLE[key], name: l.name, desc: l.desc, season: l.season, time: l.time || "dag", at: PLACES[key] };
});
const car = (name) => {
  const c = box.CARS.find((x) => x.name === name), a = ANIMALS[name];
  if (!a) throw new Error(`${name}: say what animal that is in ANIMALS`);
  return { name, year: c.year, kmh: c.kmh, t100: c.t100, animal: { en: a[0], nl: a[1] } };
};
const duel = box.CUPS.duel.stages.map((key, k) => ({ key, rune: car(box.DUEL.goteborg.cars[k]), ove: car(box.DUEL.trollhattan.cars[k]) }));

// The facts under the map
const sum = (list, f) => list.reduce((n, x) => n + f(x), 0), by = (key) => tracks.find((t) => t.key === key), RAD = Math.PI / 180;
const long = vm.runInContext(cup.match(/CUP_LONG = (\d+)/)[1], box) / 1000; // a longer lap is driven twice in a championship
const run = (key, tow) => { const t = by(key); return t.km * (t.laps === 1 ? 1 : tow || t.km > long ? 2 : t.laps); }; // (with a caravan always twice)
const crow = ([a, b], [c, d]) => 6371 * Math.acos(Math.min(1, Math.sin(a * RAD) * Math.sin(c * RAD) + Math.cos(a * RAD) * Math.cos(c * RAD) * Math.cos((d - b) * RAD)));
const km = sum(tracks, (t) => t.km), cars = [...box.CARS].sort((a, b) => a.kmh - b.kmh), high = [...tracks].sort((a, b) => a.up - b.up);
const pace = (c) => ({ name: c.name, minutes: Math.round(km / c.kmh * 60) });
const facts = {
  km: Math.round(km), crow: Math.round(sum(tracks.slice(1), (t) => crow(tracks[tracks.indexOf(t) - 1].at, t.at)) / 100) * 100,
  slow: pace(cars[0]), fast: pace(cars.at(-1)), steep: high.at(-1).key, flat: high[0].key,
  snow: Math.round(sum(tracks.filter((t) => t.season === "vinter"), (t) => t.km)),
  ove: +(run("goteborg") - run("trollhattan")).toFixed(1), // so much shorter is his rally: the stage in his own town
  cups: Object.entries(box.CUPS).map(([key, c]) => ({ key, km: Math.round(sum(c.stages, (k) => run(k, c.tow))) }))
};
if (facts.ove <= 0) throw new Error("Ove's rally is no longer the shorter one: change that fact in src/texts.js");
fs.writeFileSync(path.join(__dirname, "..", "src", "game.json"), JSON.stringify({ tracks, duel, facts }, null, 1) + "\n");
console.log(tracks.length, "tracks,", duel.length, "stages");
