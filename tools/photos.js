#!/usr/bin/env node
// Photographs the game for this page, in the game itself: every track, and both neighbours' cars on every stage of
// their rally. The shots are those of tools/scenes.js in the game's own repository, at a higher resolution.
//   GAME=../svenska-rallyt node tools/photos.js [name ...]     (a name: smaland, or rally/smaland)
// Writes lossless PNGs into photos/ (not in git); tools/pictures.py makes the web pictures from them.
const path = require("path"), fs = require("fs"), { spawn } = require("child_process");
const { chromium } = require("playwright");
const GAME = path.resolve(process.env.GAME || path.join(__dirname, "..", "..", "svenska-rallyt"));
const OUT = path.join(__dirname, "..", "photos"), PORT = +process.env.PORT || 4300 + (process.pid % 500);
// Neither town comes first: the car nearest the camera is from Göteborg on half of the photos and from Trollhättan on the
// other half (swap: the two change places; cars, and the pair of a stage, are written Göteborg first).
const SHOTS = {
  smaland: { at: 0.31, cam: "front", when: 0.45 },
  varmland: { at: "bridge", lead: 2.4, cam: "front", cars: ["Svan", "Björn"], when: 0.45 },
  jamtland: { at: 0.5, cam: "chase", cars: ["Bäver", "Järv"], when: 0.5, swap: true },
  dalarna: { at: 0.35, cam: "chase", cars: ["Svan", "Björn"], when: 0.5 },
  abisko: { at: 0.1, cam: "front", cars: ["Falk", "Hermelin"], when: 0.45 },
  hogakusten: { at: "tunnel", lead: 3, cam: "portal", when: 0.45 },
  gotland: { at: 0.218, cam: "chase", cars: ["Älg", "Varg"], when: 0.5, swap: true },
  stekenjokk: { at: 0.774, cam: "chase", cars: ["Grönfink", "Rödhake"], when: 0.5 },
  trollhattan: { at: 0.0, cam: "side", camAt: 0.5, camOff: 7, cars: ["Hjort", "Mård"], when: 0.5 },
  goteborg: { at: 0.696, cam: "front", cars: ["Räv", "Uggla"], when: 0.5 },
  stockholm: { at: 0.004, cam: "chase", when: 0.4 },
  osterlen: { at: 0.0075, cam: "chase", when: 0.4, swap: true },
  tannforsen: { at: 0.192, cam: "chase", cars: ["Bäver", "Järv"], when: 0.6 },
  dalsland: { at: 0.234, cam: "chase", cars: ["Grävling", "Lodjur"], when: 0.6 },
  falun: { at: 0.551, cam: "chase", when: 0.6, swap: true },
  torsby: { at: 0.405, cam: "side", camAt: 0.4, camOff: -8, camUp: 2.6, cars: ["Gulsparv", "Säl"], when: 0.6, swap: true },
  bohuslan: { at: 0.384, cam: "side", camAt: 0.4, camOff: -7, camUp: 3, cars: ["Grävling", "Lodjur"], when: 0.6, wave: 1 },
  kiruna: { at: 0.2, cam: "side", camAt: 0.4, camOff: -8, camUp: 3.4, cars: ["Falk", "Hermelin"], when: 0.6 },
  oland: { at: 0.17, cam: "side", camAt: 0.45, camOff: 34, camUp: 2.5, cars: ["Älg", "Varg"], when: 0.72 },
  roslagen: { at: 0.012, cam: "chase", cars: ["Örn", "Svala"], when: 0.5, swap: true },
  gotakanal: { at: 0.533, cam: "chase", when: 0.5, boat: 59, swap: true },
  faro: { at: 0.553, cam: "chase", when: 0.5 },
  haparanda: { at: 0.424, cam: "chase", when: 0.5, ship: 232, swap: true },
  riksgransen: { at: 0.522, cam: "chase", when: 0.5 },
  granna: { at: 0.639, cam: "front", when: 0.5 },
  arjeplog: { at: 0.27, cam: "chase", when: 0.5 }
};
const STAGES = {
  smaland: { at: 0.31, yaw: 180 },
  goteborg: { at: 0.696, yaw: 180 },
  gotakanal: { at: 0.533, yaw: 0, ahead: 25, boat: 59 },
  granna: { at: 0.639, yaw: 180, ahead: 85 },
  osterlen: { at: 0.0075, yaw: 0, ahead: 60 },
  faro: { at: 0.553, yaw: 0, ahead: 20 },
  stockholm: { at: 0.004, yaw: 0 },
  falun: { at: 0.551, yaw: 0 },
  hogakusten: { at: "tunnel", lead: 3, yaw: 0 },
  arjeplog: { at: "jump", lead: 2.4, yaw: 0 },
  haparanda: { at: 0.424, yaw: 0, ahead: 20, ship: 232 },
  riksgransen: { at: 0.522, yaw: 0, ahead: 20 }
};
// The neighbours at their fence, the picture for sharing the page
SHOTS.feud = { lv: "smaland", at: "feud", cam: "still", from: [15, 4, 3], to: [12, 1.5, 2.6], eye: [-2, 0, 1.6], cars: ["\u00c4lg"], when: 0.7 };
// In the page, once the shot stands still: the two cars nose to the camera
function pose(shot) {
  const i0 = INTRO.plan.cars[0][0].i, i = ((Math.round(i0 + (shot.ahead || 0) / 2.5) % M) + M) % M, s = S[i], a = Math.atan2(s.tx, s.tz) + shot.yaw * Math.PI / 180;
  const f = [Math.sin(a), Math.cos(a)], at = (ahead, left) => { const x = s.x + f[0] * ahead + f[1] * left, z = s.z + f[1] * ahead - f[0] * left; return [x, heightAt(x, z, i), z]; };
  const off = shot.yaw % 180 ? -5 : 0; // looking across the road: then they stand in the middle of it
  INTRO.cars.forEach((c, k) => {
    const side = k ? -1 : 1, g = c.mesh.group, [x, y, z] = at(off + (k ? 5.6 : 4.8), side * 2.05); g.position.set(x, y, z); g.rotation.set(0, a + Math.PI + side * 0.6, 0); tiltCar(g, i, 1); // along the slope, as in a race
    c.mesh.body.rotation.set(0, 0, 0); c.mesh.wheels[0].rotation.y = c.mesh.wheels[1].rotation.y = side * -0.3; g.updateMatrixWorld(true);
  });
  const [x, y, z] = at(off - 4, 0), [u, , w] = at(20, 0); camera.position.set(x, y + 1.75, z); camera.fov = 36; camera.updateProjectionMatrix(); camera.lookAt(u, y + 1.9, w); camera.updateMatrixWorld(true);
  if (headLight.intensity) { const [hx, hy, hz] = at(3, 0), [tx, , tz] = at(-20, 0); headLight.position.set(hx, hy + 0.9, hz); headLight.target.position.set(tx, hy, tz); headLight.target.updateMatrixWorld(); }
  stepSight(); renderer.render(scene, camera); renderer.render(scene, camera);
}

// The caravan race, in the page: the opponents come towards the camera, their caravans behind them, and one is going over
async function caravans({ seed, level: lv, secs, ahead, side, up, fov, tip, hit, car }) {
  let x = seed; const chance = Math.random; Math.random = () => ((x = (x * 16807) % 2147483647) - 1) / 2147483646;
  try {
    if (mode !== "menu") toMenu();
    localStorage.removeItem("rallyt-garage"); setLevel(lv, true); setCar(CARS.findIndex((c) => c.name === car)); cupBegin("caravan"); cupNext = cupRead().run; await arrived(20000);
    beginRace(level, ["me"], ""); countdown = 0; st.running = true; pollInput = () => {}; run(Math.round(secs * 60));
    const order = [...RIVALS].sort((a, b) => b.s - a.s), q = order[tip], v = q.van; let n = 0;
    pushVan(q, Math.cos(v.h) * hit, -Math.sin(v.h) * hit, v.m * 11, v.x, v.z, 0); while (Math.abs(v.roll) < 0.5 && n++ < 60) run(1);
    render(1, 1 / 60); const f = order[0], i = f.i, s = S[(i + Math.round(ahead / Math.hypot(S[i + 1].x - S[i].x, S[i + 1].z - S[i].z))) % M];
    const X = s.x + s.nx * side, Z = s.z + s.nz * side; camera.position.set(X, heightAt(X, Z) + up, Z); camera.fov = fov; camera.updateProjectionMatrix();
    const m = order[1]; camera.lookAt((f.x + m.x) / 2, f.y + 1.2, (f.z + m.z) / 2); camera.updateMatrixWorld(true);
    document.querySelectorAll("#names").forEach((e) => { e.hidden = true; }); stepTreePics(); stepSight(); renderer.render(scene, camera); renderer.render(scene, camera);
    const url = renderer.domElement.toDataURL("image/png"); toMenu(); return url;
  } finally { Math.random = chance; }
}
const CARAVANS = { seed: 33, level: "smaland", secs: 6, ahead: 8, side: 3.9, up: 1.4, fov: 42, tip: 0, hit: 1, car: "Uggla" };

(async () => {
  const keys = process.argv.length > 2 ? process.argv.slice(2) : [...Object.keys(SHOTS), ...Object.keys(STAGES).map((k) => "rally/" + k), "caravan"];
  const server = spawn(process.execPath, [path.join(GAME, "tools", "serve.js"), String(PORT)], { stdio: "ignore" });
  try {
    fs.mkdirSync(path.join(OUT, "rally"), { recursive: true });
    const browser = await chromium.launch({ args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5, serviceWorkers: "block" });
    const base = `http://127.0.0.1:${PORT}/`;
    for (let n = 0; ; n++) { try { await page.goto(base + "manifest.webmanifest"); break; } catch (e) { if (n > 50) throw e; await new Promise((r) => setTimeout(r, 100)); } }
    await page.evaluate(() => localStorage.setItem("rallyt-settings", JSON.stringify({ quality: "low", smooth: false })));
    await page.goto(base + "?lang=en");
    await page.waitForFunction(() => mode === "menu" && figures && beasts, null, { timeout: 120000 });
    await page.evaluate(async () => { requestAnimationFrame = () => 0; SETTINGS.quality = "high"; applyQuality(true); Object.keys(SURFACES).forEach(surface); await arrived(20000); });
    for (const job of keys) {
      if (job === "caravan") {
        const url = await page.evaluate(`(${caravans})(${JSON.stringify(CARAVANS)})`);
        fs.writeFileSync(path.join(OUT, `${job}.png`), Buffer.from(url.split(",")[1], "base64")); console.log(job); continue;
      }
      const rally = job.startsWith("rally/"), key = job.replace("rally/", "");
      const url = await page.evaluate(async ([key, shot, pose]) => {
        if (!shot.cars) { const k = CUPS.duel.stages.indexOf(key === "trollhattan" ? "goteborg" : key); shot.cars = [DUEL.goteborg.cars[k], DUEL.trollhattan.cars[k]]; }
        if (shot.swap) shot.cars.reverse();
        openIntro(null, [Object.assign({ lv: key, secs: 4, cap: "intro1" }, shot)]); introReady(); await arrived(20000); await new Promise((r) => setTimeout(r, 300));
        if (shot.wave) { const u = (shot.at + 0.012) * M, w = surfSpots.reduce((b, w) => (Math.abs(w.i - u) < Math.abs(b.i - u) ? w : b)); surfTime = () => shot.wave - w.ph; }
        if (shot.ship) chanTime = () => shot.ship;
        if (shot.boat) canalTime = () => shot.boat;
        stepTreePics(); // the pictures of the trees in the distance are taken once: not while nothing is drawn
        const draw = renderer.render; renderer.render = () => {};
        for (let i = 0; i < shot.when * 240; i++) { stepIntro(); render(1, 1 / 60); }
        renderer.render = draw; render(1, 1 / 60); render(1, 0); // twice: pop-up lamps show from the next picture
        if (pose) (0, eval)(pose)(shot);
        const url = renderer.domElement.toDataURL("image/png"); endIntro(); return url;
      }, [key, rally ? { cam: "chase", when: 0.02, ...STAGES[key] } : SHOTS[key], rally ? `(${pose})` : ""]);
      fs.writeFileSync(path.join(OUT, job + ".png"), Buffer.from(url.split(",")[1], "base64"));
      console.log(job);
    }
    await browser.close();
  } finally { server.kill(); }
})().catch((e) => { console.error(e); process.exit(1); });
