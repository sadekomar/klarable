#!/usr/bin/env bash
# Render the frames to PNG with headless Chrome. Run from this folder after `node gen.mjs`.
set -e
cd "$(dirname "$0")"
shot() { google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --force-device-scale-factor=1 --window-size="$2" --screenshot="$PWD/$3" "file://$PWD/$1" >/dev/null 2>&1; }
shot crew-body.html 1600,1290 crew-body.png
shot hero.html 1880,900 hero.png
