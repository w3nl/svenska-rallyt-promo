#!/usr/bin/env node
// Films the silent loop at the top of the page in the game itself: a few shots by the intro's cameras, without texts.
//   GAME=../svenska-rallyt node tools/loop.js [shot ...]     frames into photos/loop/<shot>/ (not in git)
//   node tools/loop.js join                                  site/video/loop.mp4 from all the frames (needs ffmpeg)
const path = require("path"), fs = require("fs"), { spawn, execFileSync } = require("child_process");
const GAME = path.resolve(process.env.GAME || path.join(__dirname, "..", "..", "svenska-rallyt"));
const OUT = path.join(__dirname, "..", "photos", "loop"), PORT = +process.env.PORT || 4800 + (process.pid % 500);
const FPS = 30, SECS = 2.8;
// a shot as in INTRO_SHOTS (js/intro.js in the game); skip: seconds of it that are not filmed; boat, ship: the clock of what passes by
const SHOTS = {
  granna: { at: 0.639, cam: "front", skip: 1.8 },
  gotakanal: { at: 0.533, cam: "chase", skip: 0.4, boat: 57 },
  goteborg: { at: 0.696, cam: "front", skip: 0.6, cars: ["R\u00e4v", "Uggla"] },
  arjeplog: { at: "jump", lead: 2.4, cam: "side", camAt: 0.62, camOff: 13.5, camUp: 2.6, skip: 0.9 },
  abisko: { at: 0.1, cam: "chase", skip: 0.6, cars: ["Falk", "Hermelin"] },
  riksgransen: { at: 0.522, cam: "crane", skip: 0.4 }
};

function join() {
  const names = Object.keys(SHOTS), n = Math.round(FPS * SECS), fade = 0.3, args = ["-v", "error", "-y"];
  for (const k of names) args.push("-framerate", String(FPS), "-i", path.join(OUT, k, "%04d.jpg"));
  let last = "[0]", f = "";
  names.slice(1).forEach((k, i) => { f += `${last}[${i + 1}]xfade=duration=${fade}:offset=${((i + 1) * (n / FPS - fade)).toFixed(3)}[x${i}];`; last = `[x${i}]`; });
  const to = path.join(__dirname, "..", "site", "video"); fs.mkdirSync(to, { recursive: true });
  for (const [name, h, crf] of [["loop.mp4", 720, 31], ["loop-small.mp4", 480, 32]])
    execFileSync("ffmpeg", [...args, "-filter_complex", `${f}${last}scale=-2:${h},format=yuv420p[v]`, "-map", "[v]", "-c:v", "libx264", "-preset", "veryslow", "-crf", String(crf), "-movflags", "+faststart", "-an", path.join(to, name)], { stdio: "inherit" });
}

async function film(keys) {
  const { chromium } = require("playwright");
  const server = spawn(process.execPath, [path.join(GAME, "tools", "serve.js"), String(PORT)], { stdio: "ignore" });
  try {
    const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, serviceWorkers: "block" }), base = `http://127.0.0.1:${PORT}/`;
    for (let n = 0; ; n++) { try { await page.goto(base + "manifest.webmanifest"); break; } catch (e) { if (n > 50) throw e; await new Promise((r) => setTimeout(r, 100)); } }
    await page.evaluate(() => localStorage.setItem("rallyt-settings", JSON.stringify({ quality: "low", smooth: false })));
    await page.goto(base + "?lang=en");
    await page.waitForFunction(() => mode === "menu" && figures && beasts, null, { timeout: 120000 });
    await page.evaluate(async () => { requestAnimationFrame = () => 0; SETTINGS.quality = "high"; applyQuality(true); Object.keys(SURFACES).forEach(surface); await arrived(20000); });
    for (const key of keys) {
      const dir = path.join(OUT, key); fs.mkdirSync(dir, { recursive: true });
      await page.evaluate(async ([key, shot, secs]) => {
        if (!shot.cars) { const k = CUPS.duel.stages.indexOf(key); shot.cars = [DUEL.goteborg.cars[k], DUEL.trollhattan.cars[k]]; }
        openIntro(null, [Object.assign({ lv: key, secs, cap: "intro1" }, shot)]); introReady(); await arrived(20000); await new Promise((r) => setTimeout(r, 300));
        window.filmed = 0;
        if (shot.boat) canalTime = () => shot.boat + window.filmed / 60;
        stepTreePics(); // the pictures of the trees in the distance are taken once: not while nothing is drawn
        window.realDraw = renderer.render; renderer.render = () => {};
        for (let i = 0; i < shot.skip * 60; i++) { stepIntro(); render(1, 1 / 60); }
        renderer.render = window.realDraw;
      }, [key, SHOTS[key], SHOTS[key].skip + SECS + 1]);
      for (let n = 0; n < Math.round(FPS * SECS); n++) {
        const url = await page.evaluate((steps) => { for (let i = 0; i < steps; i++) { stepIntro(); window.filmed++; } render(1, steps / 60); return renderer.domElement.toDataURL("image/jpeg", 0.95); }, 60 / FPS);
        fs.writeFileSync(path.join(dir, String(n).padStart(4, "0") + ".jpg"), Buffer.from(url.split(",")[1], "base64"));
      }
      await page.evaluate(() => endIntro()); // or the next shot is filmed on the menu's track
      console.log(key);
    }
    await browser.close();
  } finally { server.kill(); }
}

const names = process.argv.slice(2);
if (names[0] === "join") join();
else film(names.length ? names : Object.keys(SHOTS)).catch((e) => { console.error(e); process.exit(1); });
