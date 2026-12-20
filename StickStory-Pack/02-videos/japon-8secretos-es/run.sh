set -e
cd /home/user/stickstory/StickStory-Pack/00-setup/engine
V=/home/user/stickstory/StickStory-Pack/02-videos/japon-8secretos-es
bash ../tools/render_long.sh Japon8ES $V/japon_ES.mp4 $V/mix.wav 60
S=$(python3 -c "import json;print(json.load(open('src/videos/japon/warp_es.json'))['split'])")
ffmpeg -y -v error -i $V/japon_ES.mp4 -t $S -c:v libx264 -crf 20 -preset fast -c:a aac -b:a 192k /home/user/stickstory/japon_8secretos_ES_parte1.mp4
echo P1_OK
ffmpeg -y -v error -ss $S -i $V/japon_ES.mp4 -c:v libx264 -crf 20 -preset fast -c:a aac -b:a 192k /home/user/stickstory/japon_8secretos_ES_parte2.mp4
echo P2_OK
