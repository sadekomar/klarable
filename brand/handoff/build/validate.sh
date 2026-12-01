#!/usr/bin/env bash
# Validate the handoff package: token build, Tailwind, manifest, SVG rules, fonts and renders in Chromium,
# TypeScript + next build + next/font/google + OG card in a real Next.js 16 app, banned words.
# bash build/validate.sh [next-app-dir]   (from anywhere; needs network for npm and Google Fonts)
set -uo pipefail
HO="$(cd "$(dirname "$0")/.." && pwd)"; cd "$HO"; fail=0
step() { echo; echo "== $1"; }
step "token build";      python3 tokens/build.py || fail=1
step "tailwind";         bash tokens/check-tailwind.sh || fail=1
step "manifest";         python3 build/manifest.py >/dev/null && python3 - <<'PY' || fail=1
import json, os, sys
m = json.load(open('manifest.json')); miss = [f['file'] for f in m['files'] if not os.path.isfile(f['file'])]
listed = {f['file'] for f in m['files']} | {e['file'] for e in m['excluded']}
unlisted = [os.path.relpath(os.path.join(r, f)) for r, d, fs in os.walk('.') if '__pycache__' not in r for f in fs
            if not f.startswith('.') and os.path.relpath(os.path.join(r, f)) not in listed]
print(len(m['files']), 'files listed;', 'missing:', miss or 'none', '; unlisted:', unlisted or 'none')
sys.exit(1 if miss or unlisted else 0)
PY
step "logo SVGs";        python3 - <<'PY' || fail=1
import glob, re, sys
bad = []
for f in glob.glob('logo/**/*.svg', recursive=True):
    s = open(f).read(); root = re.search(r'<svg[^>]*>', s).group(0)
    if '<text' in s or re.search(r'\s(width|height)=', root) or ' id=' in s or 'fill="#' in s or 'currentColor' not in s: bad.append(f)
print(len(glob.glob('logo/**/*.svg', recursive=True)), 'logo SVGs (wordmark, lockups, symbol); bad:', bad or 'none'); sys.exit(1 if bad else 0)
PY
step "fonts, images and device checks in Chromium"; node build/shoot.mjs 2>&1 | grep -v -i "warning\|trace-warn\|reparsing\|eliminate" || fail=1
step "TypeScript, next build, next/font/google, header wordmark, wall colours, OG card (Next.js 16)"
node build/next-check.mjs ${1:-} 2>&1 | grep -E "files copied|next check|FAIL|MISSING|WRONG|error|Error" || fail=1
[ -f social/og-default.png ] || fail=1
step "no TBD, finalist or slot wording in any text file"
# word match, so base64 data in the motion pages doesn't count. motion/reference/html is excluded from the
# "slot" check only: there it is a code name for a dashed, not-yet-sent unit of the wall, not a placeholder.
hits=$(grep -rIl -P '(?<![A-Za-z0-9+/])(TBD|[Ff]inalists?)(?![A-Za-z0-9+/=])' --exclude-dir=__pycache__ --exclude=validate.sh . || true)
hits="$hits $(grep -rIl -i -w -E 'slots?|WordmarkSlot' --exclude-dir=__pycache__ --exclude=validate.sh --exclude-dir=html . || true)"
hits=$(echo $hits)
if [ -n "$hits" ]; then echo "found in: $hits"; fail=1; else echo "none"; fi
step "no Klarable Sans file left in the package"
left=$(find . -iname '*klarable*sans*' -o -iname 'FONTLOG.txt' | head); [ -n "$left" ] && { echo "$left"; fail=1; } || echo "none"
echo; [ $fail = 0 ] && echo "ALL CHECKS PASS" || echo "CHECKS FAILED"; exit $fail
