set -e
cd /home/user/stickstory/StickStory-Pack/00-setup/engine
V=/home/user/stickstory/StickStory-Pack/02-videos/laziest7-es
find /tmp -maxdepth 1 -name 'remotion-webpack-bundle-*' -type d -exec rm -rf {} +
bash ../tools/render_long.sh Laziest7ES $V/laziest_ES_p12.mp4 $V/mix.wav 60
echo VIDEO_OK
ffmpeg -y -v error -i $V/laziest_ES_p12.mp4 -t 620.48 -c:v libx264 -crf 20 -preset fast -c:a aac -b:a 192k /home/user/stickstory/laziest7_ES_parte1.mp4
echo P1_OK
ffmpeg -y -v error -ss 620.48 -i $V/laziest_ES_p12.mp4 -c:v libx264 -crf 20 -preset fast -c:a aac -b:a 192k /home/user/stickstory/laziest7_ES_parte2.mp4
echo P2_OK
