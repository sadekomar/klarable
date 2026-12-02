#!/usr/bin/env python3
"""Copy the interim graded photos (concepts/R13-photo, r13-26 regraded in R14) into handoff/photography/.
Then redraw the contact sheet: python3 -I photography/grade.py ../concepts/R13-photo/originals photography/interim --sheet-only"""
import csv, os, shutil
HERE = os.path.dirname(os.path.abspath(__file__)); HO = os.path.dirname(HERE); BR = os.path.dirname(HO)
OUT = os.path.join(HO, 'photography')
if os.path.isdir(os.path.join(OUT, 'interim')): shutil.rmtree(os.path.join(OUT, 'interim'))
shutil.copytree(os.path.join(BR, 'concepts/R13-photo/graded'), os.path.join(OUT, 'interim'))
shutil.copy(os.path.join(BR, 'concepts/R14-world/build/photo-credits-r14.csv'), os.path.join(OUT, 'credits.csv'))
# v1.2: photography/grade.py and shoot-brief.md are edited in the handoff now (Plex contact sheet, current paths); not copied.
rows = list(csv.DictReader(open(os.path.join(OUT, 'credits.csv'))))
o = ['# Photo credits (interim set)', '',
     'Generated from `credits.csv` by `build/photography.py`. Every published use of a photo carries its line.',
     'All files in `interim/` are graded and cropped, so they are adaptations: say "graded and cropped by Klarable".',
     '', '| File | Licence | Credit line to publish | Where |', '| --- | --- | --- | --- |']
for r in rows:
    base = r['file'].removesuffix('.jpg')
    line = r['attribution'] or 'No credit required (CC0); credit as a courtesy: "Photo: ' + r['author'] + ', Wikimedia Commons, CC0"'
    sa = ' Share-alike: the graded file is offered under the same licence.' if 'SA' in r['licence'] else ''
    o.append(f"| `{base}*.jpg` | [{r['licence']}]({r['licence_url']}) | {line}, graded and cropped by Klarable.{sa} | {r['location']} |")
open(os.path.join(OUT, 'CREDITS.md'), 'w').write('\n'.join(o) + '\n')
print(len(rows), 'photos ->', OUT)
