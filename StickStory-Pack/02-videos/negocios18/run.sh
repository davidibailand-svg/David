set -e
V=/home/user/stickstory/StickStory-Pack/02-videos/negocios18; B=$V/.bundle; D=$V/.chunks; mkdir -p $D; cd /home/user/stickstory/StickStory-Pack/00-setup/engine
rm -rf $B; npx remotion bundle --public-dir=$V/pub --out-dir=$B --log=error >/dev/null
read F1 END <<< $(python3 -c "
import json;d=json.load(open('src/videos/neg18_shots.json'));print(round([s['a'] for s in d['shots'] if s['id']==56][0]*30),round(d['end']*30))")
part(){ n=$1; s=$2; e=$3; t0=$(python3 -c "print($s/30)"); dur=$(python3 -c "print(($e-$s)/30)"); : > $D/l$n.txt; i=0; a=$s
  while [ $a -lt $e ]; do b=$((a+1799)); [ $b -ge $((e-60)) ] && b=$((e-1)); f=$D/p${n}_$(printf %02d $i).mp4
    [ -s $f ] || { npx remotion render $B Negocios18 $D/tmp.mp4 --frames=$a-$b --concurrency=4 --crf=19 --muted --log=error; mv $D/tmp.mp4 $f; }; echo "P${n} CHUNK $i"; echo "file '$f'" >> $D/l$n.txt; a=$((b+1)); i=$((i+1)); done
  ffmpeg -y -v error -f concat -safe 0 -i $D/l$n.txt -ss $t0 -t $dur -i $V/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart /home/user/stickstory/negocios18_EN_parte$n.mp4; echo "P${n}_OK"; }
part 1 0 $F1; part 2 $F1 $END
