set -e
seg(){ [ -s p$1.ok ] && return; python3 cuadros.py $1 $2 | ffmpeg -v error -y -f rawvideo -framerate 30 -pixel_format bgra -video_size 1920x1080 -i - -vf "scale=out_color_matrix=bt709,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -crf 18 -preset fast -threads 1 p$1.mp4 && echo ok > p$1.ok; }
export -f seg
for i in $(seq 0 900 16200); do echo $i $(( i+900>16653 ? 16653 : i+900 )); done | xargs -P 4 -L 1 bash -c 'seg $0 $1'
echo RENDER_OK
