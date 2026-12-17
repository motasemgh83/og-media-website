"""Prepare the pictures of a film: its cover and the one frame we chose from it, each in two sizes.

    python scripts/film.py my-film "C:\\cover.png" "C:\\frame.png"

The cover is cut to 9:16 and the frame to a square, both from the middle.
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

OUT = Path(__file__).resolve().parent.parent / "public" / "films"

if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    slug, cover, frame = sys.argv[1:]
    for source, name, sizes in ((cover, slug, [(864, 1536), (540, 960)]), (frame, f"{slug}-still", [(1280, 1280), (720, 720)])):
        im = Image.open(source).convert("RGB")
        for size, end in zip(sizes, ("", "-s")):
            ImageOps.fit(im, size, Image.LANCZOS).save(OUT / f"{name}{end}.webp", quality=80, method=6)
    print("done:", slug)
