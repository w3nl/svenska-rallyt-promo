#!/usr/bin/env node
// npm run build: makes the whole site in _site/: a page per language, and what is in site/. No packages needed.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const ROOT = path.join(__dirname, ".."), OUT = path.join(ROOT, "_site");
const texts = Object.values(require("../src/texts.js")), page = require("../src/page.js"), { SITE } = require("../src/links.js");
const stamp = crypto.createHash("sha256");
for (const f of ["css/page.css", "js/page.js"]) stamp.update(fs.readFileSync(path.join(ROOT, "site", f)));
const files = { ...require("../src/releases.json"), stamp: stamp.digest("hex").slice(0, 8) };

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(path.join(ROOT, "site"), OUT, { recursive: true });
for (const t of texts) {
  fs.mkdirSync(path.join(OUT, t.path), { recursive: true });
  fs.writeFileSync(path.join(OUT, t.path, "index.html"), page(t, texts, t.path ? "../" : "", files));
}
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${texts.map((t) => `<url><loc>${SITE + t.path}</loc></url>`).join("")}</urlset>\n`);
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
console.log("_site/ made for", SITE);
