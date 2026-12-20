set -e
cd /home/user/stickstory/StickStory-Pack/00-setup/engine
V=/home/user/stickstory/StickStory-Pack/02-videos/laziest7-es; D=$V/.chunks_Laziest7ES; B=$V/.bundle_Laziest7ES
find /tmp -maxdepth 1 -name 'remotion-webpack-bundle-*' -type d -exec rm -rf {} +
rm -rf $B; npx remotion bundle --out-dir=$B --log=error >/dev/null; echo BUNDLED
for i in 17 18 19 20 21 22 23 24; do s=$((i*1800)); e=$((s+1799)); f=$D/part_$(printf %03d $i).mp4
  [ -s $f ] || npx remotion render $B Laziest7ES $f --frames=$s-$e --concurrency=$(nproc) --crf=23 --muted --log=error; echo CHUNK_$i; done
: > $D/l3.txt; for i in 17 18 19 20 21 22 23 24; do echo "file '$D/part_$(printf %03d $i).mp4'" >> $D/l3.txt; done
ffmpeg -y -v error -f concat -safe 0 -i $D/l3.txt -c copy $V/p3_raw.mp4
# part 3 = ES 1050.0 -> 1466.47 ; chunk 17 starts at 1020.0
ffmpeg -y -v error -ss 30.0 -i $V/p3_raw.mp4 -ss 1050.0 -i $V/vo_es.wav -t 416.47 -map 0:v -map 1:a -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -c:v libx264 -crf 20 -preset fast -c:a aac -b:a 192k /home/user/stickstory/laziest7_ES_parte3.mp4
echo P3_OK
