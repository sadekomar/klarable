#!/usr/bin/env bash
# Proves the Tailwind 4 theme compiles and the default palette is gone.
# Usage: bash tokens/check-tailwind.sh   (needs npm; installs tailwindcss@4 in a temp dir)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
cp "$HERE/tokens.tailwind.css" "$T/"
cd "$T"
npm i --silent tailwindcss@4 @tailwindcss/cli@4 >/dev/null 2>&1
printf '@import "tailwindcss";\n@import "./tokens.tailwind.css";\n@source "./t.html";\n' > in.css
echo '<i class="bg-ground text-text bg-action text-on-action text-display rounded-lg shadow-md ease-set font-display font-mono animate-enter bg-green-500 text-gray-600 bg-white bg-slate-100 bg-black font-bold rounded-3xl shadow-2xl animate-bounce ease-in-out"></i>' > t.html
npx @tailwindcss/cli -i in.css -o out.css >/dev/null 2>&1
fail=0
for c in bg-ground bg-white text-text bg-action text-on-action text-display rounded-lg shadow-md ease-set font-display font-mono animate-enter; do
  grep -q "\.$c {" out.css || { echo "MISSING brand utility: $c"; fail=1; }
done
for c in bg-green-500 text-gray-600 bg-slate-100 bg-black font-bold rounded-3xl shadow-2xl animate-bounce ease-in-out; do
  grep -q "\.$c {" out.css && { echo "LEAKED default utility: $c"; fail=1; }
done
[ $fail = 0 ] && echo "Tailwind 4 theme OK: brand utilities compile, defaults are gone."
exit $fail
