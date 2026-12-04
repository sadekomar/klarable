# Slices a full-page phone screenshot into 667 px screens and lays them out as a numbered strip.
# Usage: python3 strip.py mock-strategy-375.png out.png
import sys
from PIL import Image, ImageDraw
src = Image.open(sys.argv[1]); dpr = 2; H = 667*dpr; W = src.width
n = -(-src.height // H); cols = 8; scale = 0.25
tw, th = int(W*scale), int(H*scale); pad = 24
rows = -(-n // cols)
out = Image.new('RGB', (cols*(tw+pad)+pad, rows*(th+pad+20)+pad), 'white')
d = ImageDraw.Draw(out)
for i in range(n):
    tile = src.crop((0, i*H, W, min((i+1)*H, src.height))).resize((tw, int(min(H, src.height-i*H)*scale)))
    x = pad + (i % cols)*(tw+pad); y = pad + (i//cols)*(th+pad+20)
    d.text((x, y), f'Screen {i+1}', fill='black'); out.paste(tile, (x, y+16))
    d.rectangle((x-1, y+15, x+tw, y+16+th), outline='#999')
out.save(sys.argv[2]); print(n, 'screens', out.size)
