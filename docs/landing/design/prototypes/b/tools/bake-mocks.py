"""Bake the art used only by the taste-call variants (?art=photo).
Run from the worktree root: python3 docs/landing/design/prototypes/b/tools/bake-mocks.py"""
from PIL import Image, ImageEnhance

SRC = "apps/website/public/art/candidates/"
OUT = "apps/website/public/lab/b/"


def k_crop(im, box, base):
    k = im.width / base
    return im.crop(tuple(round(v * k) for v in box))


# ?art=photo: Heliopolis, Sharia Masr, 1934 (Library of Congress, no known restrictions). Stand-in for a shot or
# licensed Cairo wall photo. The negative's black border and handwriting are cropped off; toned a little lighter.
b09 = Image.open(SRC + "b09-heliopolis-sharia-masr-1934.jpg").convert("RGB")
ph = k_crop(b09, (40, 40, 555, 370), 600)
ph = ImageEnhance.Contrast(ph).enhance(0.92)
ph = Image.blend(ph, Image.new("RGB", ph.size, (255, 255, 255)), 0.08)
d = ph.copy()
d.thumbnail((1600, 1600))
d.save(OUT + "b09-heliopolis.jpg", quality=80, optimize=True, progressive=True)
m = k_crop(b09, (40, 120, 555, 330), 600)
m = ImageEnhance.Contrast(m).enhance(0.92)
m = Image.blend(m, Image.new("RGB", m.size, (255, 255, 255)), 0.08)
m.thumbnail((800, 800))
m.save(OUT + "b09-heliopolis-m.jpg", quality=78, optimize=True, progressive=True)

