// What moves on the page. Without this script every text, picture, film and download is still there.
(() => {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const D = JSON.parse($("#data").textContent), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const picture = (img, name, alt) => {
    img.srcset = `${D.rel}img/${name}-800.webp 800w, ${D.rel}img/${name}-1600.webp 1600w`; img.src = `${D.rel}img/${name}-1600.webp`; img.alt = alt;
  };
  const fetchSoon = (name, sizes) => { const i = new Image(); i.sizes = sizes; i.srcset = `${D.rel}img/${name}-800.webp 800w, ${D.rel}img/${name}-1600.webp 1600w`; };

  // The film behind the title: not for who wants less motion or saves data, and always with a button to stop it
  const loop = $(".hero video"), hold = $(".hold");
  const shown = () => { const on = !loop.paused; hold.classList.toggle("off", !on); hold.setAttribute("aria-label", on ? hold.dataset.pause : hold.dataset.play); };
  const roll = () => { if (!loop.src) loop.src = innerWidth * devicePixelRatio > 900 ? loop.dataset.big : loop.dataset.small; loop.play().catch(shown); };
  let stopped = calm || !!(navigator.connection && navigator.connection.saveData);
  hold.hidden = false; loop.addEventListener("play", shown); loop.addEventListener("pause", shown); shown();
  hold.addEventListener("click", () => { stopped = !loop.paused; if (stopped) loop.pause(); else roll(); });
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) loop.pause(); else if (!stopped) roll(); }).observe(loop);

  // The neighbours' cars through the years
  const box = $("#duel"), range = $("input", box), pair = $("[data-pair]", box);
  const stage = () => {
    const n = +range.value, d = D.duel[n - 1];
    picture(pair, "duel-" + d.key, D.both.replace("{a}", d.gustav.name).replace("{b}", d.arvid.name).replace("{place}", d.place));
    $("[data-stage]", box).textContent = n; $("[data-place]", box).textContent = d.place;
    for (const who of ["gustav", "arvid"]) {
      const el = $(`[data-who=${who}]`, box), c = d[who];
      $("[data-car]", el).textContent = c.name; $("[data-animal]", el).textContent = c.animal; $("[data-year]", el).textContent = c.year;
      $("[data-kmh]", el).textContent = c.kmh; $("[data-t100]", el).textContent = D.comma ? String(c.t100).replace(".", ",") : c.t100;
    }
    range.style.setProperty("--k", (n - 1) / (D.duel.length - 1));
    range.setAttribute("aria-valuetext", `${d.place}: ${d.gustav.name} ${d.gustav.year}, ${d.arvid.name} ${d.arvid.year}`);
    if (D.duel[n]) fetchSoon("duel-" + D.duel[n].key, pair.sizes);
  };
  range.value = 1; range.addEventListener("input", stage);

  // The tracks on the map
  const keys = Object.keys(D.tracks), photo = $("[data-track]"); let now = keys[0];
  const go = (key) => {
    now = key; const [name, desc, mood] = D.tracks[key];
    picture(photo, "track-" + key, `${name}: ${desc}`);
    $("[data-name]").textContent = name; $("[data-desc]").textContent = desc; $("[data-mood]").textContent = mood;
    for (const a of $$(".places a")) { if (a.dataset.key === key) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); }
    for (const g of $$("[data-spot]")) g.classList.toggle("on", g.dataset.spot === key);
    fetchSoon("track-" + keys[(keys.indexOf(key) + 1) % keys.length], photo.sizes);
  };
  $(".places").addEventListener("click", (e) => { const a = e.target.closest("a"); if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); go(a.dataset.key); } });
  $(".map").addEventListener("click", (e) => { const g = e.target.closest("[data-spot]"); if (g) go(g.dataset.spot); });
  $(".step").hidden = false;
  for (const b of $$("[data-step]")) b.addEventListener("click", () => go(keys[(keys.indexOf(now) + +b.dataset.step + keys.length) % keys.length]));

  // The films: nothing is asked of YouTube before you press play
  const start = (a) => {
    const el = document.createElement(a.dataset.youtube ? "iframe" : "video");
    if (a.dataset.youtube) Object.assign(el, { src: `https://www.youtube-nocookie.com/embed/${a.dataset.youtube}?autoplay=1&rel=0`, allow: "autoplay; encrypted-media; fullscreen; picture-in-picture", allowFullscreen: true, title: a.dataset.title, referrerPolicy: "strict-origin-when-cross-origin" });
    else Object.assign(el, { src: a.href, controls: true, autoplay: true, playsInline: true, poster: $("img", a).src });
    stopped = true; loop.pause(); a.replaceWith(el); el.focus();
  };
  for (const a of $$("a.start")) a.addEventListener("click", (e) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); start(a); });
  $("[data-watch]").addEventListener("click", () => { const a = $("#story-film a.start"); if (a) start(a); });
})();
