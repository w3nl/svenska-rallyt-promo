#!/usr/bin/env node
// The page's pictures of the game's own screens, in the three languages: a race, the garage, your own tracks and cars,
// the journey card of the neighbours' rally, and photo mode. The game itself draws them; tools/pictures.py makes the web pictures.
//   GAME=../svenska-rallyt node tools/screens.js [rivals garage own trip photo]     (lossless, into photos/screens/, not in git)
//   LANGS=nl        only this language, to try something
const path = require("path"), fs = require("fs"), { spawn } = require("child_process");
const { chromium } = require("playwright");
const GAME = path.resolve(process.env.GAME || path.join(__dirname, "..", "..", "svenska-rallyt"));
const OUT = path.join(__dirname, "..", "photos", "screens"), PORT = +process.env.PORT || 4300 + (process.pid % 500);
const ONLY = process.argv.length > 2 ? process.argv.slice(2) : ["rivals", "garage", "own", "trip", "photo"];
// the examples in what the game tells an AI: a track and two cars (those described in every language)
const OWN = [...fs.readFileSync(path.join(GAME, "js/own-files.md"), "utf8").matchAll(/```json\n([\s\S]*?)```/g)].map((m) => m[1]).filter((x) => /"desc": *\{/.test(x));
const STAGE = 3; // the journey card of the fourth stage, Gränna

// in the page
async function show(name, { own, stage }) {
  if (photo) closePhoto(); if (mode !== "menu") toMenu();
  // the menu's camera goes round by the clock: `turn` from the car's nose. It settles in tiny pictures, the last one is full size.
  const settle = (turn) => {
    if (turn !== undefined) { const ms = (st.h + turn + 2 * Math.PI) * 4000; performance.now = () => ms; }
    const ratio = renderer.getPixelRatio(); renderer.setPixelRatio(0.1); for (let i = 0; i < 40; i++) render(1, 0.05);
    renderer.setPixelRatio(ratio); render(1, 0.05); render(1, 0.05); delete performance.now;
  };
  const car = (n) => setCar(CARS.findIndex((c) => c.name === n));
  if (name === "rivals" || name === "photo") {
    SETTINGS.rivalCount = 5; SETTINGS.camera = "chase"; setLevel("smaland", true); car(name === "photo" ? "Lodjur" : "Räv"); await arrived(20000);
    // the same race in every language; the photo's one with nobody before the camera
    let x = name === "photo" ? 909 : 7; Math.random = () => ((x = (x * 16807) % 2147483647) - 1) / 2147483646;
    dropRivalsAhead(); startRace(true); run(4 * 60); // (not the opponents the menu had already picked)
    run(7 * 60, () => { // aim at the road a little ahead
      const i = nearest(st.x, st.z, st.idx || 0, 40), s = S[(i + 14) % M]; let d = Math.atan2(s.x - st.x, s.z - st.z) - st.h; d = Math.atan2(Math.sin(d), Math.cos(d));
      input.steer = Math.max(-1, Math.min(1, d * 2.5)); input.gas = st.vf > 22 ? 0.4 : 1; input.brake = 0; input.hand = false;
    });
    if (name === "photo") { // stopped, the camera low beside the road ahead of the car
      input.gas = input.steer = 0; pause(); openPhoto(); photo.fov = 30; $("photoZoom").value = photoZoom(); const s = Math.sin(st.h), c = Math.cos(st.h), at = (a, l) => [st.x + s * a + c * l, st.z + c * a - s * l], [x, z] = at(9, -4.6), [u, w] = at(-1, 0.6);
      Object.assign(freeCam, { x, z, y: heightAt(x, z, st.idx) + 1.3, yaw: Math.atan2(u - x, w - z), pitch: -0.02 });
    }
    settle();
  }
  if (name === "garage") { setLevel("dalarna", true); car("Varg"); await arrived(20000); openGarage(); garageTab = "look"; buildGarage(); // the looks, with the camper top it has on
    const p = $("garagePanel"), row = p.querySelector('[data-toggle="camper"]').closest(".part"); p.scrollTop += row.getBoundingClientRect().top - p.getBoundingClientRect().top - p.clientHeight * 0.42; settle(2.35); }
  if (name === "own") {
    openOwn(); for (const x of own) if (!(await ownImport(x))) throw new Error("not imported: " + JSON.stringify(ownSay));
    setLevel(ownFiles.find((o) => o.key).key, true); car(ownFiles.find((o) => !o.key).def.name); await arrived(20000); ownSay = null; buildOwn(); $("ownPanel").scrollTop = 0; settle(0.75);
  }
  if (name === "trip") {
    setLevel("granna", true); cupBegin("duel", "goteborg"); const read = cupRead;
    cupRead = () => { const c = JSON.parse(JSON.stringify(read())); c.run.done = Array.from({ length: stage }, cupIds); return c; };
    SETTINGS.calm = true; openCup(); openTrip(); await arrived(20000); settle(0.75);
  }
  document.activeElement.blur(); await Promise.all([...document.images].filter((i) => i.getAttribute("src")).map((i) => i.decode().catch(() => {}))); await document.fonts.ready;
}

(async () => {
  const server = spawn(process.execPath, [path.join(GAME, "tools", "serve.js"), String(PORT)], { stdio: "ignore" }); let browser;
  try {
    browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
    const base = `http://127.0.0.1:${PORT}/`;
    for (let n = 0; ; n++) { try { await fetch(base + "manifest.webmanifest"); break; } catch (e) { if (n > 50) throw e; await new Promise((r) => setTimeout(r, 100)); } }
    fs.mkdirSync(OUT, { recursive: true });
    await Promise.all((process.env.LANGS || "en nl sv").split(" ").map(async (lang) => {
      const page = await browser.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 2, serviceWorkers: "block" }); page.setDefaultTimeout(300000);
      page.on("pageerror", (e) => console.error(lang, e.message));
      await page.goto(base + "manifest.webmanifest");
      await page.evaluate(() => {
        localStorage.setItem("rallyt-extraljus", "off"); localStorage.setItem("rallyt-intro", "1");
        localStorage.setItem("rallyt-garage", JSON.stringify({ points: 4200, cars: { Varg: { engine: 1, tyres: 2, camper: 1 } } }));
        localStorage.setItem("rallyt-settings", JSON.stringify({ quality: "high", autoQuality: false, smooth: false, fps: false, narrator: false, sound: false }));
      });
      await page.goto(base + "?lang=" + lang);
      await page.waitForFunction(() => typeof mode !== "undefined" && mode === "menu" && figures && beasts);
      await page.evaluate(async () => { const raf = requestAnimationFrame.bind(window); window.requestAnimationFrame = (fn) => (fn === tick ? 0 : raf(fn)); Object.keys(SURFACES).forEach(surface); await arrived(60000); });
      for (const name of ONLY) { await page.evaluate(`(${show})(${JSON.stringify(name)}, ${JSON.stringify({ own: OWN, stage: STAGE })})`); await page.screenshot({ path: path.join(OUT, `${name}-${lang}.png`) }); console.log(name, lang); }
      await page.close();
    }));
  } finally { if (browser) await browser.close(); server.kill(); }
})().catch((e) => { console.error(e); process.exitCode = 1; });
