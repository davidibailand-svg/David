set -e
cd /home/user/stickstory/StickStory-Pack/00-setup/engine
V=/home/user/stickstory/StickStory-Pack/02-videos/laziest7-es; D=$V/.chunks_Laziest7ES; B=$V/.bundle_Laziest7ES
find /tmp -maxdepth 1 -name 'remotion-webpack-bundle-*' -type d -exec rm -rf {} +
rm -rf $B; npx remotion bundle --out-dir=$B --log=error >/dev/null; echo BUNDLED
TOTAL=$(npx remotion compositions $B 2>/dev/null | awk '$1=="Laziest7ES"{print $4}'); echo TOTAL $TOTAL
: > $D/l4.txt; i=24
while [ $((i*1800)) -lt $TOTAL ]; do s=$((i*1800)); e=$((s+1799)); [ $e -ge $TOTAL ] && e=$((TOTAL-1)); f=$D/part_$(printf %03d $i).mp4
  [ -s $f ] || npx remotion render $B Laziest7ES $f --frames=$s-$e --concurrency=$(nproc) --crf=23 --muted --log=error; echo CHUNK_$i
  echo "file '$f'" >> $D/l4.txt; i=$((i+1)); done
ffmpeg -y -v error -f concat -safe 0 -i $D/l4.txt -c copy $V/p4_raw.mp4
ffmpeg -y -v error -ss 26.47 -i $V/p4_raw.mp4 -ss 1466.47 -i $V/vo_es.wav -map 0:v -map 1:a -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -shortest -c:v libx264 -crf 20 -preset fast -c:a aac -b:a 192k /home/user/stickstory/laziest7_ES_parte4.mp4
echo P4_OK
