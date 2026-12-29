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
const tracks = Object.entries(box.LEVELS).map(([key, l]) => {
  if (!PLACES[key]) throw new Error(`${key}: say where it lies in PLACES`);
  return { key, name: l.name, desc: l.desc, season: l.season, time: l.time || "dag", at: PLACES[key] };
});
const car = (name) => {
  const c = box.CARS.find((x) => x.name === name), a = ANIMALS[name];
  if (!a) throw new Error(`${name}: say what animal that is in ANIMALS`);
  return { name, year: c.year, kmh: c.kmh, t100: c.t100, animal: { en: a[0], nl: a[1] } };
};
const duel = box.CUPS.duel.stages.map((key, k) => ({ key, gustav: car(box.DUEL.goteborg.cars[k]), arvid: car(box.DUEL.trollhattan.cars[k]) }));
fs.writeFileSync(path.join(__dirname, "..", "src", "game.json"), JSON.stringify({ tracks, duel }, null, 1) + "\n");
console.log(tracks.length, "tracks,", duel.length, "stages");
