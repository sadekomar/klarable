# Bakes the lab A art plates: ink duotone (ink #1D2B45 to white) with the paper lifted, WebP at 640/1280/1920.
# Run from the repo root: python3 docs/landing/design/prototypes/a/tools/bake-art.py
from PIL import Image, ImageOps, ImageEnhance
import os
SRC = "apps/website/public/art/candidates"
OUT = "apps/website/public/lab/a"
INK = (29, 43, 69)
JOBS = {
    "c08-wheelbarrow": ("c08-breitner-two-workers-wheelbarrow-drawing.jpg", None, 1.25),
    "c01-account-book": ("c01-lachaise-account-book-of-hours-1846.jpg", None, 1.1),
}
os.makedirs(OUT, exist_ok=True)
for name, (src, crop, contrast) in JOBS.items():
    im = Image.open(os.path.join(SRC, src)).convert("L")
    if crop: im = im.crop(crop)
    im = ImageOps.autocontrast(im, cutoff=1)
    im = ImageEnhance.Contrast(im).enhance(contrast)
    duo = ImageOps.colorize(im, black=INK, white=(255, 255, 255), mid=(118, 126, 140))
    for w in (1280, 1920):
        if w > duo.width: continue
        h = round(duo.height * w / duo.width)
        duo.resize((w, h), Image.LANCZOS).save(f"{OUT}/{name}-{w}.webp", "WEBP", quality=72, method=6)
    print(name, duo.size)
