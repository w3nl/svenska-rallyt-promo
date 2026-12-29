#!/usr/bin/env node
// npm run releases: looks up the newest Linux and Android release of the game and keeps them in src/releases.json.
// When GitHub does not answer, the ones we have stay: their links go on working.
const fs = require("fs"), path = require("path");
const TO = path.join(__dirname, "..", "src", "releases.json"), API = "https://api.github.com/repos/w3nl/svenska-rallyt/releases";
const headers = { accept: "application/vnd.github+json", "user-agent": "svenska-rallyt-promo", ...(process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) };
const NEED = "svenska-rallyt-x86_64.AppImage";
const pick = (list) => {
  const linux = list.find((r) => r.tag_name.startsWith("linux-v") && r.assets.some((a) => a.name === NEED));
  const android = list.find((r) => r.tag_name.startsWith("android-v") && r.assets.some((a) => a.name === "svenska-rallyt.apk"));
  return { linux, android };
};
const file = (a) => ({ name: a.name, url: a.browser_download_url, size: a.size });
(async () => {
  let list = [], got = {};
  for (let page = 1; page <= 5 && !(got.linux && got.android); page++) {
    const r = await fetch(`${API}?per_page=100&page=${page}`, { headers });
    if (!r.ok) throw new Error(`GitHub answered ${r.status}`);
    const more = (await r.json()).filter((x) => !x.draft && !x.prerelease);
    list = list.concat(more); got = pick(list);
  }
  if (!got.linux || !got.android) throw new Error("no release found");
  const apk = got.android.assets.find((a) => a.name === "svenska-rallyt.apk");
  fs.writeFileSync(TO, JSON.stringify({
    linux: { version: got.linux.tag_name.replace("linux-v", ""), files: got.linux.assets.map(file) },
    android: { version: got.android.tag_name.replace("android-v", ""), ...file(apk) }
  }, null, 1) + "\n");
  console.log(got.linux.tag_name, got.android.tag_name);
})().catch((e) => { console.warn(`::warning::The newest releases could not be looked up (${e.message}); keeping src/releases.json`); });
