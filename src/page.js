// The page itself, as one HTML document per language. t: its texts (texts.js), rel: the way back to the top folder.
const L = require("./links.js"), { tracks, duel, facts } = require("./game.json"), SE = require("./sweden.json");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const fill = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
const data = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const CARET = '<svg class="caret" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5"/></svg>';
const ARROW = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}"/></svg>`;
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="solid" d="M8 5v14l11-7z"/></svg>';

module.exports = function page(t, all, rel, files) {
  const at = L.SITE + t.path, num = (n) => String(n).replace(".", t.lang === "en" ? "." : ","), mb = (n) => `${Math.round(n / 1e6)} MB`;
  // the pictures come in two widths
  const img = (name, alt, sizes, more = "") => `<img src="${rel}img/${name}-1600.webp" srcset="${rel}img/${name}-800.webp 800w, ${rel}img/${name}-1600.webp 1600w" sizes="${sizes}" width="1600" height="900" alt="${esc(alt)}" ${more}>`;
  const mood = (x) => `${t.tracks[x.season]}, ${t.tracks[x.time]}, ${x.laps > 1 ? `${x.laps} ${t.facts.laps} ` : ""}${num(x.km)} km`;
  const spot = ([lat, lon]) => [((lon - SE.lon) * SE.squeeze * SE.k).toFixed(1), ((SE.lat - lat) * SE.k).toFixed(1)];
  const first = tracks[0], place = (k) => tracks.find((x) => x.key === k).name;

  const track = (k) => tracks.find((x) => x.key === k), F = t.facts, clock = (m) => (m < 60 ? fill(F.min, { m }) : fill(F.hour, { h: Math.floor(m / 60), m: m % 60 }));
  const known = {
    km: facts.km, crow: facts.crow.toLocaleString(t.lang === "en" ? "en-GB" : t.lang === "nl" ? "nl-NL" : "sv-SE"), slow: clock(facts.slow.minutes), fast: clock(facts.fast.minutes), slowCar: facts.slow.name, fastCar: facts.fast.name,
    snow: facts.snow, up: track(facts.steep).up, low: track(facts.flat).up, steep: place(facts.steep), flat: place(facts.flat), ove: num(facts.ove)
  };
  const most = Math.max(...facts.cups.map((c) => c.km));

  const driver = (who, town, c) => `<div class="driver ${who}" data-who="${who}">
        <p class="who">${who === "rune" ? "Rune" : "Ove"}, ${town}</p>
        <p class="plate" lang="sv"><b data-car>${c.name}</b></p>
        <p class="animal" data-animal${t.lang === "sv" ? " hidden" : ""}>${esc(t.duel.animal(c.animal[t.lang]))}</p>
        <p class="figures"><span><b data-year>${c.year}</b></span><span><b data-kmh>${c.kmh}</b> ${t.duel.top}</span><span><b data-t100>${num(c.t100)}</b> ${t.duel.to100}</span></p>
      </div>`;
  const film = (id, src, poster, h, p) => `<article class="film" id="${id}">
        <div class="screen"><a class="start" href="${src.file ? rel + "video/" + src.file : "https://www.youtube.com/watch?v=" + src.youtube}" ${src.file ? "data-file" : `data-youtube="${src.youtube}"`} data-title="${esc(h)}" aria-label="${esc(t.film.play)}: ${esc(h)}"><img src="${rel}img/${poster}" width="1280" height="720" alt="" loading="lazy"><i>${PLAY}</i></a></div>
        <h3>${esc(h)}</h3><p>${esc(p)}</p>
      </article>`;
  const { linux, android } = files, deb = (n) => linux.files.find((f) => f.name === n);
  const also = (n, label) => (deb(n) ? `<li><a href="${deb(n).url}">${label}</a> <small>${mb(deb(n).size)}</small></li>` : "");

  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
<meta name="theme-color" content="#0b1d33">
<link rel="canonical" href="${at}">
${all.map((o) => `<link rel="alternate" hreflang="${o.lang}" href="${L.SITE + o.path}">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${L.SITE}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Svenska Rallyt">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.description)}">
<meta property="og:url" content="${at}">
<meta property="og:image" content="${L.SITE}img/film-${t.lang}.jpg">
<meta property="og:image:width" content="1280"><meta property="og:image:height" content="720">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${rel}img/icon-32.png" sizes="32x32"><link rel="icon" href="${rel}img/icon-192.png" sizes="192x192">
<link rel="apple-touch-icon" href="${rel}img/apple-touch-icon.png">
<link rel="preload" href="${rel}fonts/rubik-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${rel}css/page.css?v=${files.stamp}">
<script type="application/ld+json">${data({ "@context": "https://schema.org", "@type": "VideoGame", name: "Svenska Rallyt", description: t.description, url: at, image: `${L.SITE}img/film-${t.lang}.jpg`, genre: "Racing", inLanguage: all.map((o) => o.lang), gamePlatform: ["Web browser", "Android", "Linux"], operatingSystem: "Any, Android, Linux", applicationCategory: "GameApplication", playMode: ["SinglePlayer", "MultiPlayer"], license: "https://www.gnu.org/licenses/gpl-3.0.html", offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" }, author: { "@type": "Person", name: "Pieter Wigboldus" } })}</script>
</head>
<body>
<a class="skip" href="#story">${t.skip}</a>
<header class="bar">
  <a class="home" href="#top"><img src="${rel}img/icon-192.png" width="36" height="36" alt=""><b>Svenska Rallyt</b></a>
  <nav aria-label="Svenska Rallyt">${["story", "tracks", "race", "film", "download"].map((k) => `<a href="#${k}">${t.menu[k]}</a>`).join("")}</nav>
  <div class="langs" role="group" aria-label="${t.langs}">${all.map((o) => `<a href="${rel + o.path || "./"}" lang="${o.lang}" hreflang="${o.lang}" aria-label="${o.name}"${o === t ? ' aria-current="page"' : ""}>${o.lang.toUpperCase()}</a>`).join("")}</div>
  <a class="go small" href="${L.GAME}?lang=${t.lang}">${t.play}</a>
</header>

<main id="top">
<section class="hero">
  <video muted loop playsinline preload="none" poster="${rel}img/hero-1600.webp" data-big="${rel}video/loop.mp4" data-small="${rel}video/loop-small.mp4" aria-hidden="true" tabindex="-1"></video>
  <div class="wrap">
    <h1>Svenska<br>Rallyt</h1>
    <p class="tagline">${esc(t.tagline)}</p>
    <p class="doors"><a class="go" href="${L.GAME}?lang=${t.lang}">${t.playIn}</a><a class="line" href="#download">${t.download}</a><a class="line" href="#film" data-watch>${t.watch}</a></p>
    <p class="free">${esc(t.free)}</p>
  </div>
  <button class="hold" type="button" hidden data-pause="${esc(t.pause)}" data-play="${esc(t.resume)}" aria-label="${esc(t.pause)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="solid stop" d="M7 5h4v14H7zM13 5h4v14h-4z"/><path class="solid run" d="M8 5v14l11-7z"/></svg></button>
</section>

<section class="story" id="story">
  <div class="wrap">
    <h2>${esc(t.story.h)}</h2>
    <p class="lead">${esc(t.story.p)}</p>
  </div>
  <figure class="wrap fence">
    ${img("feud", t.story.alt, "(min-width: 1240px) 1180px, 100vw", 'loading="lazy"')}
    <figcaption><p class="rune"><b>Rune</b> ${esc(t.story.rune)}</p><p class="ove"><b>Ove</b> ${esc(t.story.ove)}</p></figcaption>
  </figure>

  <div class="wrap duel" id="duel">
    <h3>${esc(t.duel.h)}</h3>
    <p>${esc(fill(t.duel.p, { from: duel[0].rune.year, to: duel.at(-1).rune.year }))}</p>
    <div class="versus">
      ${driver("rune", "Göteborg", duel[0].rune)}
      <figure>${img("duel-" + duel[0].key, fill(t.duel.both, { a: duel[0].rune.name, b: duel[0].ove.name, place: place(duel[0].key) }), "(min-width: 1240px) 1180px, 100vw", 'loading="lazy" data-pair')}<figcaption>${t.duel.stage} <b data-stage>1</b>: <b data-place>${place(duel[0].key)}</b></figcaption></figure>
      ${driver("ove", "Trollhättan", duel[0].ove)}
    </div>
    <div class="years"><span aria-hidden="true">${duel[0].rune.year}</span><input type="range" min="1" max="${duel.length}" value="1" step="1" aria-label="${esc(t.duel.years)}"><span aria-hidden="true">${duel.at(-1).rune.year}</span></div>
    <p class="aside">${esc(t.duel.own)}</p>
    <div class="pair wide"><figure>${img(`trip-${t.lang}`, t.duel.tripAlt, "(min-width: 900px) 760px, 100vw", 'loading="lazy"')}</figure><div><h3>${esc(t.duel.trip[0])}</h3><p>${esc(t.duel.trip[1])}</p></div></div>
  </div>
</section>

<section class="tracks" id="tracks">
  <div class="wrap">
    <h2>${esc(t.tracks.h)}</h2>
    <p class="lead">${esc(t.tracks.p)}</p>
    <div class="atlas">
      <svg class="map" viewBox="0 0 ${SE.box.join(" ")}" role="group" aria-label="${esc(t.tracks.map)}">
        <path class="land" d="${SE.d}"/>
        <polyline class="route" points="${tracks.map((x) => spot(x.at).join(",")).join(" ")}"/>
        ${tracks.map((x) => { const [a, b] = spot(x.at); return `<g data-spot="${x.key}"${x === first ? ' class="on"' : ""}><circle class="hit" cx="${a}" cy="${b}" r="6"/><circle class="dot" cx="${a}" cy="${b}" r="2.6"/><title>${esc(x.name)}</title></g>`; }).join("")}
      </svg>
      <div class="view">
        <figure><div class="photo">${img("track-" + first.key, `${first.name}: ${first.desc[t.lang]}`, "(min-width: 1240px) 900px, 100vw", 'loading="lazy" data-track')}</div>
          <figcaption aria-live="polite"><h3 data-name>${esc(first.name)}</h3><p data-desc>${esc(first.desc[t.lang])}</p><p class="mood" data-mood>${mood(first)}</p></figcaption>
        </figure>
        <p class="step" hidden><button type="button" data-step="-1" aria-label="${esc(t.tracks.prev)}">${ARROW(-1)}</button><button type="button" data-step="1" aria-label="${esc(t.tracks.next)}">${ARROW(1)}</button></p>
        <ul class="places" aria-label="${esc(t.tracks.list)}">${tracks.map((x) => `<li><a href="${rel}img/track-${x.key}-1600.webp" data-key="${x.key}"${x === first ? ' aria-current="true"' : ""}>${esc(x.name)}</a></li>`).join("")}</ul>
      </div>
    </div>
    <div class="facts">
      <h3>${esc(F.h)}</h3>
      <ul>${["road", "pace", "snow", "steep", "ove"].map((k) => `<li><b>${esc(fill(F[k][0], known))}</b> ${esc(fill(F[k][1], known))}</li>`).join("")}</ul>
      <h4>${esc(F.cups)}</h4>
      <dl>${facts.cups.map((c) => `<div><dt>${esc(F[c.key])}</dt><dd style="--k:${(c.km / most).toFixed(3)}"><i></i>${c.km} km</dd></div>`).join("")}</dl>
    </div>
  </div>
</section>

<section class="race" id="race">
  <div class="wrap">
    <h2>${esc(t.race.h)}</h2>
    <p class="lead">${esc(t.race.p)}</p>
    <div class="pair wide"><figure>${img(`rivals-${t.lang}`, t.race.rivalsAlt, "(min-width: 900px) 760px, 100vw", 'loading="lazy"')}</figure><div><h3>${esc(t.race.rivals[0])}</h3><p>${esc(t.race.rivals[1])}</p></div></div>
    <div class="pair"><div><h3>${esc(t.race.caravan[0])}</h3><p>${esc(t.race.caravan[1])}</p></div><figure>${img("caravan", t.race.caravanAlt, "(min-width: 900px) 640px, 100vw", 'loading="lazy"')}</figure></div>
    <div class="pair wide"><figure>${img(`own-${t.lang}`, t.race.ownAlt, "(min-width: 900px) 760px, 100vw", 'loading="lazy"')}</figure><div><h3>${esc(t.race.own[0])}</h3><p>${esc(t.race.own[1])}</p><p><a href="${L.EXAMPLES}">${esc(t.race.own[2])}</a></p></div></div>
    <div class="pair"><div><h3>${esc(t.race.garage[0])}</h3><p>${esc(t.race.garage[1])}</p></div><figure>${img(`garage-${t.lang}`, t.race.garageAlt, "(min-width: 900px) 640px, 100vw", 'loading="lazy"')}</figure></div>
    <div class="pair wide"><figure>${img(`photo-${t.lang}`, t.race.photoAlt, "(min-width: 900px) 760px, 100vw", 'loading="lazy"')}</figure><div><h3>${esc(t.race.photo[0])}</h3><p>${esc(t.race.photo[1])}</p></div></div>
    <dl class="more">${t.race.more.map(([h, p]) => `<div><dt>${esc(h)}</dt><dd>${esc(p)}</dd></div>`).join("")}</dl>
  </div>
</section>

<section class="films" id="film">
  <div class="wrap">
    <h2>${esc(t.film.h)}</h2>
    ${film("story-film", L.FILM[t.lang], `film-${t.lang}.jpg`, t.film.main, t.film.mainP)}${L.FILM[t.lang].youtube ? `
    <p class="aside">${esc(t.film.note)}</p>` : ""}
  </div>
</section>

<section class="get" id="download">
  <div class="wrap">
    <h2>${esc(t.get.h)}</h2>
    <p class="lead">${esc(t.get.p)}</p>
    <div class="ways">
      <article class="web"><h3>${t.get.web[0]}</h3><p>${esc(t.get.web[1])}</p><p><a class="go dark" href="${L.GAME}?lang=${t.lang}">${t.play}</a></p><p class="tip">${esc(t.get.web[2])}</p></article>
      <article><h3>${t.get.android[0]}</h3><p>${esc(t.get.android[1])}</p><p><a class="go dark" href="${L.PLAY_STORE}&amp;hl=${t.lang}">${t.get.store}</a></p><details><summary>${t.get.apk}${CARET}</summary><p><a href="${android.url}">${t.get.android[2]}</a> <small>${mb(android.size)}, ${t.get.version.toLowerCase()} ${android.version}</small></p><ol>${t.get.android[3].map((x) => `<li>${esc(x)}</li>`).join("")}</ol></details></article>
      <article><h3>${t.get.linux[0]}</h3><p>${esc(t.get.linux[1])}</p><p><a class="go dark" href="${L.SNAP_STORE}">${t.get.snap}</a></p><p class="tip">${esc(t.get.snapCli)} <code>sudo snap install svenska-rallyt</code></p>
        <details><summary>${t.get.nosnap}${CARET}</summary><p><a href="${deb("svenska-rallyt-x86_64.AppImage").url}">${t.get.linux[2]}</a> <small>${mb(deb("svenska-rallyt-x86_64.AppImage").size)}, ${t.get.version.toLowerCase()} ${linux.version}</small></p><ol>${t.get.linux[3].map((x) => `<li>${esc(x)}</li>`).join("")}</ol><p>${esc(t.get.linux[4])}</p></details>
        <details><summary>${t.get.other}${CARET}</summary><ul>${also("svenska-rallyt-x86_64.flatpak", "Flatpak")}${also("svenska-rallyt-amd64.snap", "Snap")}</ul><p>${t.get.arm}</p><ul>${also("svenska-rallyt-arm64.AppImage", "AppImage")}${also("svenska-rallyt-aarch64.flatpak", "Flatpak")}${also("svenska-rallyt-arm64.snap", "Snap")}</ul>${deb("SHA256SUMS") ? `<p><a href="${deb("SHA256SUMS").url}">${t.get.sums}</a></p>` : ""}</details></article>
    </div>
  </div>
</section>
</main>

<footer><div class="wrap">
  <p class="links"><a href="${L.REPO}">${t.foot.source}</a><a href="${L.REPO}/issues">${t.foot.bug}</a><a href="${L.GAME}privacy.html">${t.foot.privacy}</a><a href="${L.YOUTUBE}">YouTube</a></p>
  <p>${esc(t.foot.help)} ${[[t.foot.join, L.JOIN], ...L.SUPPORT].map(([name, to]) => `<a href="${to}">${name}</a>`).join(" · ")}</p>
  <p>${esc(t.foot.made)}</p><p>© 2026 Pieter Wigboldus</p>
</div></footer>
<script id="data" type="application/json">${data({
    rel, comma: t.lang !== "en", both: t.duel.both,
    tracks: Object.fromEntries(tracks.map((x) => [x.key, [x.name, x.desc[t.lang], mood(x)]])),
    duel: duel.map((d) => ({ key: d.key, place: place(d.key), ...Object.fromEntries(["rune", "ove"].map((w) => [w, { ...d[w], animal: t.duel.animal(d[w].animal[t.lang]) }])) }))
  })}</script>
<script src="${rel}js/page.js?v=${files.stamp}" defer></script>
</body>
</html>
`;
};
