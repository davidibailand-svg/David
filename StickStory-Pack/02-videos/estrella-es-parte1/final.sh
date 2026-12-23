set -e
for i in $(seq 0 900 18000); do [ -s p$i.ok ]; echo "file 'p$i.mp4'"; done > lista.txt
O=/home/user/stickstory/estrella_es_parte1_completa.mp4
ffmpeg -v error -y -f concat -safe 0 -i lista.txt -i audio.m4a -map 0:v -map 1:a -c copy -movflags +faststart $O
ffprobe -v error -count_packets -show_entries stream=codec_name,width,height,nb_read_packets,duration -of csv $O; ls -la $O
# decodificacion completa en 4 tramos paralelos
for k in 0 1 2 3; do ffmpeg -v error -ss $((k*153)) -t 154 -i $O -f null - 2> dec$k.txt & done
SC=/tmp/claude-0/-home-user/57f7ead9-6778-5921-b310-67281666be11/scratchpad; rm -rf $SC/v; mkdir -p $SC/v
wait
for k in 0 1 2 3 4 5 6 7; do (ffmpeg -v error -ss $((k*77)) -t 77 -i $O -vf "fps=1/2,scale=384:-1,tile=8x5" -q:v 3 $SC/v/s$k.jpg) & [ $((k%4)) = 3 ] && wait; done
wait; cat dec?.txt | wc -c; ls $SC/v; echo FIN
