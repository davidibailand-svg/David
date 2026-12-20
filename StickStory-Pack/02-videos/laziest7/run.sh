set -e
cd /home/user/stickstory/StickStory-Pack/00-setup/engine
V=/home/user/stickstory/StickStory-Pack/02-videos/laziest7
find /tmp -maxdepth 1 -name 'remotion-webpack-bundle-*' -type d -exec rm -rf {} +
find /tmp -maxdepth 1 -name 'remotion-webpack-bundle-*' -type d -exec rm -rf {} +
bash ../tools/render_long.sh Laziest7 $V/laziest_EN.mp4 $V/mix.wav 60
echo VIDEO_OK
