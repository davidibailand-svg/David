set -e
cd /home/user/stickstory/StickStory-Pack/00-setup/engine
V=/home/user/stickstory/StickStory-Pack/02-videos/whatif-moneda-es
find /tmp -maxdepth 1 -name 'remotion-webpack-bundle-*' -type d -exec rm -rf {} +
find /tmp -maxdepth 1 -name 'remotion-webpack-bundle-*' -type d -exec rm -rf {} +
bash ../tools/render_long.sh WhatIfMonedaES $V/whatif_moneda_ES.mp4 $V/mix.wav 60
S=$(python3 -c "import json;print(json.load(open('src/videos/whatif/warp_es.json'))['split'])")
ffmpeg -y -v error -i $V/whatif_moneda_ES.mp4 -t $S -c:v libx264 -crf 18 -preset fast -c:a aac -b:a 192k /home/user/stickstory/whatif_una_moneda_ES_parte1.mp4
ffmpeg -y -v error -ss $S -i $V/whatif_moneda_ES.mp4 -c:v libx264 -crf 18 -preset fast -c:a aac -b:a 192k /home/user/stickstory/whatif_una_moneda_ES_parte2.mp4
echo SPLIT_OK
