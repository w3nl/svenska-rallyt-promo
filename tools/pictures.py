#!/usr/bin/env python3
"""Makes the page's pictures in site/img/ from photos/ (tools/photos.js and tools/screens.js) and the game's own artwork. Needs Pillow.
   GAME=../svenska-rallyt python3 tools/pictures.py"""
import os
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
GAME = Path(os.environ.get("GAME", ROOT.parent / "svenska-rallyt"))
OUT, SHOP = ROOT / "site" / "img", GAME / "docs" / "store-assets"


def web(src, name, quality=76):
    with Image.open(src) as im:
        im = im.convert("RGB")
        for w in (1600, 800):
            im.resize((w, w * 9 // 16), Image.LANCZOS).save(OUT / f"{name}-{w}.webp", quality=quality, method=6)


for f in sorted((ROOT / "photos").glob("*.png")):
    web(f, f.stem if f.stem in ("feud", "caravan") else f"track-{f.stem}")
for f in sorted((ROOT / "photos" / "rally").glob("*.png")):
    web(f, f"duel-{f.stem}")
hero = ROOT / "photos" / "loop" / "granna" / "0000.jpg"  # the loop's own first picture, so it starts without a jump
if hero.exists():
    web(hero, "hero")
for lang in ("en", "nl", "sv"):
    for name in ("rivals", "garage", "own", "trip", "photo"):
        if (ROOT / "photos" / "screens" / f"{name}-{lang}.png").exists():
            web(ROOT / "photos" / "screens" / f"{name}-{lang}.png", f"{name}-{lang}")
    Image.open(SHOP / "youtube" / f"thumbnail-duel-{lang}.jpg").save(OUT / f"film-{lang}.jpg", quality=84, optimize=True)
