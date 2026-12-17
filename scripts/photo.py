"""Prepare a photo for the site: crop it to the right shape and save it as WebP in three sizes.

    python scripts/photo.py restaurants "C:\\my photo.jpg"
    python scripts/photo.py restaurants "C:\\my photo.jpg" --at 0.5 0.3

--at: where to keep the crop, from 0 to 1 (left to right, top to bottom). 0.5 0.5 is the middle.
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

SECTORS = ["restaurants", "shops", "clinics", "real-estate", "salons", "companies"]
SERVICES = ["social-media-management", "photography", "video-production", "motion-graphics", "branding", "paid-ads"]
# name -> width, height
SHAPES = {**{n: (1600, 1280) for n in SECTORS}, **{n: (1280, 1600) for n in SERVICES}, "studio": (2400, 1200), "amman": (1280, 1600), **{f"tmp-{n}": (900, 1120) for n in range(1, 7)}}
OUT = Path(__file__).resolve().parent.parent / "public" / "photos"


def make(name, source, at=(0.5, 0.5), shape=None, zoom=1.0):
    w, h = shape or SHAPES[name]
    im = ImageOps.exif_transpose(Image.open(source)).convert("RGB")
    if zoom > 1:
        cw, ch = im.width / zoom, im.height / zoom
        x, y = (im.width - cw) * at[0], (im.height - ch) * at[1]
        im = im.crop((round(x), round(y), round(x + cw), round(y + ch)))
    im = ImageOps.fit(im, (w, h), Image.LANCZOS, centering=at)
    OUT.mkdir(parents=True, exist_ok=True)
    im.save(OUT / f"{name}.webp", quality=80, method=6)
    im.resize((w // 2, h // 2), Image.LANCZOS).save(OUT / f"{name}-s.webp", quality=78, method=6)
    im.resize((w // 4, h // 4), Image.LANCZOS).save(OUT / f"{name}-xs.webp", quality=76, method=6)


if __name__ == "__main__":
    args = sys.argv[1:]
    if len(args) < 2 or args[0] not in SHAPES:
        sys.exit(__doc__ + "\nNames: " + ", ".join(SHAPES))
    at = (float(args[3]), float(args[4])) if len(args) >= 5 and args[2] == "--at" else (0.5, 0.5)
    make(args[0], args[1], at)
    print("done:", args[0])
