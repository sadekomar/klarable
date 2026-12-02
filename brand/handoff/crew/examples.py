#!/usr/bin/env python3
"""Copy crew/examples/02, 04, 06 from system/mascot-role (one source for the layouts).

    node brand/system/mascot-role/build.mjs    # draws all five with the shipped kit (build/kit.mjs)
    python3 brand/handoff/crew/examples.py      # copies the three that ship in the kit

03 (owner dashboard, no crew) and 05 (onboarding form) stay in system/mascot-role; there is no 01 (removed in
v1.3: it was a web page); 08 (onboarding
first run) is drawn by moments.mjs. There is no 07: the crew is never on the owner's dashboard.
"""
import os, shutil

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.normpath(os.path.join(HERE, '..', '..', 'system', 'mascot-role'))
NAMES = ['02-deck-cover', '04-foreman-report', '06-whatsapp-stickers']

if __name__ == '__main__':
    os.makedirs(os.path.join(HERE, 'examples'), exist_ok=True)
    for n in NAMES:
        shutil.copyfile(os.path.join(SRC, n + '.png'), os.path.join(HERE, 'examples', n + '.png'))
    print('examples copied:', ', '.join(NAMES))
