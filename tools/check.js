#!/usr/bin/env node
// npm run check: every text in every language, and every file and place the built pages point to exists.
const fs = require("fs"), path = require("path");
const OUT = path.join(__dirname, "..", "_site"), T = require("../src/texts.js"), { tracks, duel } = require("../src/game.json");
const wrong = [];
const keys = (o, p = "") => (o && typeof o === "object" ? Object.entries(o).flatMap(([k, v]) => keys(v, `${p}.${k}`)) : [p]);
const all = new Set(Object.values(T).flatMap((t) => keys(t)));
for (const t of Object.values(T)) { const has = new Set(keys(t)); for (const k of all) if (!has.has(k)) wrong.push(`${t.lang}: no text ${k}`); }
const there = (from, to) => { const f = path.join(OUT, path.dirname(from), to.replace(/[?#].*$/, "")); if (!fs.existsSync(f)) wrong.push(`${from}: no file ${to}`); };
for (const t of Object.values(T)) {
  const file = t.path + "index.html", html = fs.readFileSync(path.join(OUT, file), "utf8"), ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  if (/undefined|NaN|\[object/.test(html)) wrong.push(`${file}: a value is missing`);
  for (const [, to] of html.matchAll(/ (?:href|src|poster|data-big|data-small)="([^"]+)"/g)) {
    if (/^https:/.test(to)) continue;
    if (to[0] === "#") { if (!ids.has(to.slice(1))) wrong.push(`${file}: no place ${to}`); } else there(file, to);
  }
  for (const [, set] of html.matchAll(/ srcset="([^"]+)"/g)) for (const s of set.split(", ")) there(file, s.split(" ")[0]);
}
for (const w of [800, 1600]) { // the pictures the script asks for
  for (const x of tracks) there("index.html", `img/track-${x.key}-${w}.webp`);
  for (const x of duel) there("index.html", `img/duel-${x.key}-${w}.webp`);
}
if (wrong.length) { console.error([...new Set(wrong)].join("\n")); process.exit(1); }
console.log("All texts, files and places are there.");
