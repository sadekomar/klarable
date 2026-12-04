"""Bake the two paintings for lab B: crop and tone light at build time (no runtime filters).
Run from the worktree root: python3 docs/landing/design/prototypes/b/tools/bake-art.py"""
import base64, io
from PIL import Image, ImageEnhance, ImageFilter

SRC = "apps/website/public/art/candidates/"
OUT = "apps/website/public/lab/b/"


def tone(im, lift, sat, contrast, bright=1.0):
    im = im.convert("RGB")
    im = ImageEnhance.Color(im).enhance(sat)
    im = ImageEnhance.Contrast(im).enhance(contrast)
    im = ImageEnhance.Brightness(im).enhance(bright)
    white = Image.new("RGB", im.size, (255, 255, 255))
    return Image.blend(im, white, lift)


def crop(im, box1400):
    # boxes are given on the 1400 px wide preview; scale to the source
    k = im.width / 1400
    return im.crop(tuple(round(v * k) for v in box1400))


def blur_uri(im):
    t = im.copy()
    t.thumbnail((24, 24))
    buf = io.BytesIO()
    t.filter(ImageFilter.GaussianBlur(0.6)).save(buf, "JPEG", quality=60)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()


# Hero: Roland Holst's sunlit pit, untoned apart from a small lift (round 2: the round 1 bake read as a sepia filter).
# Desktop (round 3): the plank, the struts and the barrow man on the right, so the PDF can stand left of him and leave him in view.
def sun(im):
    im = ImageEnhance.Brightness(im.convert("RGB")).enhance(1.05)
    return ImageEnhance.Color(im).enhance(1.06)


a05 = Image.open(SRC + "a05-roland-holst-building-site-amsterdam-1891.jpg")
sun(a05.crop((220, 430, 2000, 1135))).save(OUT + "a05-holst-pit.jpg", quality=82, optimize=True, progressive=True)
# Phone band: the street and the two figures on the slope, 2.33:1.
sun(a05.crop((100, 0, 1500, 600))).resize((840, 360)).save(OUT + "a05-holst-sun-m.jpg", quality=82, optimize=True, progressive=True)

# Close: Breitner's Lunchtime, edge to edge under the founders' letter. Round 2: warmer and lighter, toward noon sun.
def warm(im):
    r, g, b = im.split()
    return Image.merge("RGB", (r.point(lambda v: min(255, int(v * 1.04))), g, b.point(lambda v: int(v * 0.94))))


a02 = Image.open(SRC + "a02-breitner-lunchtime-building-site-1897.jpg")
plate = warm(tone(a02, 0.22, 0.85, 0.92, 1.32))
plate.save(OUT + "a02-breitner-noon.jpg", quality=82, optimize=True, progressive=True)
print("plate blur:", blur_uri(plate))
print("baked")
