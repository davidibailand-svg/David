#!/usr/bin/env bash
# One-time setup (idempotent). Run from the kit root: bash tools/setup.sh
set -e
command -v ffmpeg >/dev/null || { sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg; } || true
PIPF=""; python3 -m pip install --help 2>/dev/null | grep -q break-system-packages && PIPF="--break-system-packages"
python3 -c "import numpy, scipy, PIL, pocketsphinx" 2>/dev/null || python3 -m pip install -q $PIPF numpy scipy pillow pocketsphinx
cd engine && npm install --no-audit --no-fund --loglevel=error && npx tsc --noEmit -p . && echo "SETUP OK"
