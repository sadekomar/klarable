"""Bake the two paintings for lab B: tone light at build time (no runtime filters).
Run from the worktree root: python3 docs/landing/design/prototypes/b/tools/bake-art.py"""
from PIL import Image, ImageEnhance

SRC = "apps/website/public/art/candidates/"
OUT = "apps/website/public/lab/b/"


def tone(im, lift, sat, contrast):
    im = im.convert("RGB")
    im = ImageEnhance.Color(im).enhance(sat)
    im = ImageEnhance.Contrast(im).enhance(contrast)
    white = Image.new("RGB", im.size, (255, 255, 255))
    return Image.blend(im, white, lift)


# Hero: Roland Holst's sunlit pit, toned light so the PDF reads on top.
a05 = Image.open(SRC + "a05-roland-holst-building-site-amsterdam-1891.jpg")
tone(a05, 0.16, 0.82, 0.92).save(OUT + "a05-holst-light.jpg", quality=84, optimize=True, progressive=True)

# Plate above the close: Breitner's Lunchtime, lightly toned, kept as a painting.
a02 = Image.open(SRC + "a02-breitner-lunchtime-building-site-1897.jpg")
tone(a02, 0.06, 0.9, 0.96).save(OUT + "a02-breitner-lunchtime.jpg", quality=82, optimize=True, progressive=True)
print("baked")
