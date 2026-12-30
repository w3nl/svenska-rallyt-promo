// Where everything is. Films: a YouTube number, or a file in site/video/ for a language that has no film on YouTube yet.
module.exports = {
  // the workflow gives the address that GitHub Pages has, so also that of a domain of your own
  SITE: (process.env.SITE_URL || "https://rallyt.online").replace(/^http:/, "https:").replace(/\/*$/, "/"),
  GAME: "https://w3nl.github.io/svenska-rallyt/",
  REPO: "https://github.com/w3nl/svenska-rallyt",
  PLAY_STORE: "https://play.google.com/store/apps/details?id=nl.w3nl.svenskarallyt",
  SNAP_STORE: "https://snapcraft.io/svenska-rallyt",
  JOIN: "https://github.com/w3nl/svenska-rallyt/blob/main/CONTRIBUTING.md",
  EXAMPLES: "https://github.com/w3nl/svenska-rallyt/tree/main/examples",
  SUPPORT: [["GitHub Sponsors", "https://github.com/sponsors/w3nl"], ["Patreon", "https://www.patreon.com/w3news"]],
  YOUTUBE: "https://www.youtube.com/@w3news",
  FILM: { en: { youtube: "fJFR1GlGtSc" }, nl: { file: "film-nl.mp4" }, sv: { file: "film-sv.mp4" } },
  STORY: "fJFR1GlGtSc" // the story in English, linked under a film from a file
};
