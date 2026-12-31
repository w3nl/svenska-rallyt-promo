# Svenska Rallyt: the promo page

The page that introduces [Svenska Rallyt](https://github.com/w3nl/svenska-rallyt), a free rally game through Sweden: the story of the two neighbours, their cars through the years, the tracks on a map, films and downloads. In English (`/`), Dutch (`/nl/`) and Swedish (`/sv/`).

Plain HTML, CSS and JavaScript. A small script without packages makes one page per language.

```bash
npm start        # build and look: http://127.0.0.1:4180/
npm run check    # build, and check that every text, file and place is there
npm run releases # look up the game's newest Linux and Android release
```

## Where things are

| Path | What |
|---|---|
| `src/texts.js` | every text, in three languages |
| `src/links.js` | the addresses: game, films, Google Play |
| `src/page.js` | the page |
| `src/game.json` | tracks, cars and the facts under the map, taken from the game by `tools/data.js` |
| `src/releases.json` | the downloads; the workflow looks them up again at every build |
| `site/` | styles, script, fonts, pictures and films |

## Publishing

`.github/workflows/pages.yml` publishes on GitHub Pages after every push to `main`, and once a day so the downloads follow the newest release. Once, for that:

1. The repository is public (*Settings → General → Danger zone*); on GitHub's free plan a private one has no Pages.
2. *Settings → Pages → Source*: **GitHub Actions**.
3. *Actions → Publish the page → Run workflow*.

It stands on <https://rallyt.online/>; <https://w3nl.github.io/svenska-rallyt-promo/> leads there.

### A domain of your own

1. At the domain's provider: for `www.example.se` a `CNAME` record to `w3nl.github.io`; for `example.se` itself four `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
2. *Settings → Pages → Custom domain*: fill in the domain, and tick *Enforce HTTPS* once GitHub has made the certificate.
3. *Actions → Publish the page → Run workflow*: the addresses for search engines and shared links then follow. Nothing in the code needs to change.

## Keeping it up to date

- **A new film on YouTube:** put its number in `FILM` in `src/links.js` (`{ youtube: "…" }`). For a language without one, put the film in `site/video/` and use `{ file: "…" }`.
- **New tracks or cars:** with the game's repository beside this one (or `GAME=/path/to/it`), Playwright, Pillow and ffmpeg:

  ```bash
  node tools/data.js                            # tracks and cars; a new track needs its place on the map there
  node tools/photos.js                          # photographs the game, into photos/ (or only: node tools/photos.js kiruna)
  node tools/screens.js                         # the game's own screens: race, garage, own tracks and cars, journey card
  node tools/loop.js && node tools/loop.js join # the film behind the title
  python3 tools/pictures.py                     # the pictures for the page
  ```

- **We take no side.** Göteborg and Trollhättan get as much of everything on the page, also as the car nearest the camera (`swap` in `tools/photos.js`). Only the player chooses a town.
- As in the game: no real car brands, and no exact number of tracks or cars, since both keep growing.

## Licence

GPL-3.0-or-later (`LICENSE`), copyright © 2026 Pieter Wigboldus. The font is Rubik (SIL Open Font License, `site/fonts/OFL.txt`); the outline of Sweden comes from Natural Earth (public domain).
