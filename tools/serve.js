#!/usr/bin/env node
// npm start: the built page on http://127.0.0.1:4180/
const http = require("http"), fs = require("fs"), path = require("path");
const DIR = path.join(__dirname, "..", "_site"), PORT = +process.argv[2] || 4180;
const TYPE = { html: "text/html; charset=utf-8", css: "text/css", js: "text/javascript", json: "application/json", webp: "image/webp", png: "image/png", jpg: "image/jpeg", mp4: "video/mp4", woff2: "font/woff2", xml: "application/xml", txt: "text/plain" };
http.createServer((q, r) => {
  let f = path.join(DIR, path.normalize(decodeURIComponent(new URL(q.url, "http://x").pathname)));
  if (f.endsWith(path.sep)) f = path.join(f, "index.html");
  if (!f.startsWith(DIR) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end("Not found"); }
  const size = fs.statSync(f).size, m = /^bytes=(\d+)-(\d*)$/.exec(q.headers.range || ""), head = { "content-type": TYPE[path.extname(f).slice(1)] || "application/octet-stream", "accept-ranges": "bytes" };
  const a = m ? +m[1] : 0, b = m && m[2] ? Math.min(+m[2], size - 1) : size - 1; // browsers ask for films in pieces
  if (a > b) { r.writeHead(416); return r.end(); }
  r.writeHead(m ? 206 : 200, { ...head, "content-length": b - a + 1, ...(m ? { "content-range": `bytes ${a}-${b}/${size}` } : {}) });
  fs.createReadStream(f, { start: a, end: b }).pipe(r);
}).listen(PORT, "127.0.0.1", () => console.log(`http://127.0.0.1:${PORT}/`));
