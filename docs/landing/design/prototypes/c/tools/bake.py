# Bakes the lab C art plates: ink duotone, light grain, WebP at 640 and 1280 px.
# python3 bake.py (run from the repo root)
import random
from PIL import Image, ImageOps, ImageFilter
SRC = "apps/website/public/art/candidates/"
OUT = "apps/website/public/lab/c/"
INK = (29, 43, 69); PAPER = (247, 246, 243)
ART = {
  "talbot-1844": ("b01-talbot-nelsons-column-construction-1844.jpg", (0.06, 0.06, 0.94, 0.94)),
  "woolworth-1912": ("b04-woolworth-ironwork-april-4-1912.jpg", (0.10, 0.04, 0.90, 0.96)),
  "rizzuto-1959": ("b08-rizzuto-cranes-tall-building-1959.jpg", (0.10, 0.05, 0.90, 0.95)),
  "heliopolis-1934": ("b09-heliopolis-sharia-masr-1934.jpg", (0.04, 0.06, 0.94, 0.94)),
}
random.seed(7)
for name, (f, (l, t, r, b)) in ART.items():
    im = Image.open(SRC + f).convert("L")
    w, h = im.size
    im = im.crop((int(l * w), int(t * h), int(r * w), int(b * h)))
    im = ImageOps.autocontrast(im, cutoff=1)
    im = ImageOps.colorize(im, INK, PAPER, mid=(120, 128, 142))
    for width in (640, 1280):
        hh = round(im.height * width / im.width)
        out = im.resize((width, hh), Image.LANCZOS)
        noise = Image.effect_noise((width, hh), 10).convert("L").filter(ImageFilter.GaussianBlur(0.4))
        out = Image.blend(out, Image.merge("RGB", (noise, noise, noise)), 0.04)
        out.save(f"{OUT}{name}-{width}.webp", "WEBP", quality=72, method=6)
        print(name, width, hh)
