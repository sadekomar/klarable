#!/usr/bin/env bash
# Validate the brand kit: token build (fails on cream), Tailwind, manifest, logo SVGs, fonts and renders in
# Chromium (IBM Plex only), the reusable components type-check, see-through eyes, no cream pixels in any
# render, no photography, no website or landing-page build guidance, banned wording.
# bash build/validate.sh   (from anywhere; needs npm for the Tailwind and component checks)
set -uo pipefail
HO="$(cd "$(dirname "$0")/.." && pwd)"; cd "$HO"; fail=0
step() { echo; echo "== $1"; }
step "token build (white ground; fails on cream #F8F2E8 and close relatives)"; python3 tokens/build.py || fail=1
step "tailwind";         bash tokens/check-tailwind.sh || fail=1
step "manifest";         python3 build/manifest.py >/dev/null && python3 - <<'PY' || fail=1
import json, os, sys
m = json.load(open('manifest.json')); miss = [f['file'] for f in m['files'] if not os.path.isfile(f['file'])]
listed = {f['file'] for f in m['files']} | {e['file'] for e in m['excluded']}
unlisted = [os.path.relpath(os.path.join(r, f)) for r, d, fs in os.walk('.') if '__pycache__' not in r for f in fs
            if not f.startswith('.') and os.path.relpath(os.path.join(r, f)) not in listed]
dest = [f['file'] for f in m['files'] if 'destination' in f]
print(len(m['files']), 'files listed;', 'missing:', miss or 'none', '; unlisted:', unlisted or 'none', '; app destinations:', dest or 'none')
sys.exit(1 if miss or unlisted or dest else 0)
PY
step "logo SVGs";        python3 - <<'PY' || fail=1
import glob, re, sys
bad = []
for f in glob.glob('logo/**/*.svg', recursive=True):
    s = open(f).read(); root = re.search(r'<svg[^>]*>', s).group(0)
    if '<text' in s or re.search(r'\s(width|height)=', root) or ' id=' in s or 'fill="#' in s or 'currentColor' not in s: bad.append(f)
    if re.search(r'color="#(?!1D2B45|FFFFFF)', root): bad.append(f + ' (colourway not ink or white)')
    if 'cream' in f: bad.append(f + ' (cream file)')
print(len(glob.glob('logo/**/*.svg', recursive=True)), 'logo SVGs (wordmark, cuts, lockups, symbol); bad:', bad or 'none'); sys.exit(1 if bad else 0)
PY
step "fonts, images and device checks in Chromium"; node build/shoot.mjs 2>&1 | grep -v -i "warning\|trace-warn\|reparsing\|eliminate" || fail=1
step "components: Logo.tsx, Icon.tsx, Wall.tsx, wall.js, tokens.ts (TypeScript strict, React 19)"
node build/components-check.mjs 2>&1 | grep -v -i "warning\|trace-warn" | tail -3; [ ${PIPESTATUS[0]} = 0 ] || fail=1
step "the eyes are see-through holes";  python3 build/eyes-check.py || fail=1
step "no cream pixels in any render";   python3 build/no-cream.py || fail=1
step "no photography"
left=$(find . -type d -name photography -o -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.webp' -o -iname 'CREDITS.md' -o -iname 'credits.csv' -o -iname 'grade.py' \) | head)
left="$left$(grep -rIl -i -E 'photography/|interim photo|CREDITS\.md|credits\.csv|grade\.py|Wikimedia' --exclude-dir=__pycache__ --exclude=validate.sh --exclude=CHANGELOG.md --exclude=AUDIT-2dec.md . || true)"
[ -n "$left" ] && { echo "$left"; fail=1; } || echo "none"
step "no website or landing-page build guidance"
# CHANGELOG and AUDIT record what was removed, so they may name it.
hits=$(grep -rIn -i -E 'website|landing[ -]page|apps/website|opengraph|og card|og image|above the fold|hero (headline|band|photo|lockup)|what to build first|page layout' \
  --exclude-dir=__pycache__ --exclude=validate.sh --exclude=CHANGELOG.md --exclude=AUDIT-2dec.md . || true)
[ -n "$hits" ] && { echo "$hits" | cut -c1-200; fail=1; } || echo "none"
step "no TBD, finalist or slot wording in any text file"
# word match, so base64 data in the motion pages doesn't count. motion/reference/html is excluded from the
# "slot" check only: there it is a code name for a dashed, not-yet-sent unit of the wall, not a placeholder.
hits=$(grep -rIl -P '(?<![A-Za-z0-9+/])(TBD|[Ff]inalists?)(?![A-Za-z0-9+/=])' --exclude-dir=__pycache__ --exclude=validate.sh . || true)
hits="$hits $(grep -rIl -i -w -E 'slots?|WordmarkSlot' --exclude-dir=__pycache__ --exclude=validate.sh --exclude-dir=html . || true)"
hits=$(echo $hits)
if [ -n "$hits" ]; then echo "found in: $hits"; fail=1; else echo "none"; fi
step "no Klarable Sans file left in the kit"
left=$(find . -iname '*klarable*sans*' -o -iname 'FONTLOG.txt' | head); [ -n "$left" ] && { echo "$left"; fail=1; } || echo "none"
echo; [ $fail = 0 ] && echo "ALL CHECKS PASS" || echo "CHECKS FAILED"; exit $fail
